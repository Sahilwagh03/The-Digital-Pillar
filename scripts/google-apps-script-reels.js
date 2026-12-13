/**
 * Google Apps Script for Live Reels & Guides CMS (Google Sheets + Google Drive)
 *
 * SETUP:
 * 1. Create a Google Sheet with a tab named "Reels".
 * 2. Put these exact headers in Row 1 (A1:I1):
 *    id | keyword | title | tags | thumb | reel_url | md_content | status | updated_at
 * 3. Create a Google Drive folder for reel thumbnails and copy its Folder ID from the URL.
 * 4. In Google Sheet: Extensions -> Apps Script -> paste this file.
 * 5. Set your SECRET_TOKEN and DRIVE_FOLDER_ID below (or in Script Properties).
 * 6. Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 7. Copy the Web App URL into .env as NEXT_PUBLIC_REELS_API_URL.
 */

const SHEET_NAME = "Reels";
const SECRET_TOKEN = "tdp_reels_9f4c2a8e7b1d6035a9e2c4f8";
const DRIVE_FOLDER_ID = "1rwL88qGCOBquXmr-g3O2spOrOt4nJYd1";

const HEADERS = [
  "id",
  "keyword",
  "title",
  "tags",
  "thumb",
  "reel_url",
  "md_content",
  "status",
  "updated_at",
];

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
  }
  return sheet;
}

/**
 * Public read-only endpoint for the Next.js /reels page.
 * Returns only rows where status === "published".
 */
function doGet(e) {
  try {
    const sheet = getOrCreateSheet();
    const values = sheet.getDataRange().getValues();
    if (values.length <= 1) {
      return jsonResponse({ reels: [] });
    }

    const headers = values[0].map((h) => String(h).trim().toLowerCase());
    const reels = [];

    for (let i = 1; i < values.length; i++) {
      const row = values[i];
      const item = {};
      for (let j = 0; j < headers.length; j++) {
        item[headers[j]] = row[j] !== undefined ? String(row[j]) : "";
      }

      const status = (item.status || "").trim().toLowerCase();
      if (item.id && status === "published") {
        reels.push(item);
      }
    }

    const requestedId = e && e.parameter && e.parameter.id ? String(e.parameter.id).trim() : "";
    if (requestedId) {
      const found = reels.find((r) => r.id === requestedId) || null;
      return jsonResponse({ reel: found });
    }

    return jsonResponse({ reels });
  } catch (err) {
    return jsonResponse({ error: String(err) });
  }
}

/**
 * Protected write endpoint for Claude / AI agents.
 * Supports optional `thumb_base64` + `thumb_name` to auto-upload thumbnails to Google Drive.
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Empty request body" });
    }

    const payload = JSON.parse(e.postData.contents);
    if (!payload.secret || payload.secret !== SECRET_TOKEN) {
      return jsonResponse({ ok: false, error: "Unauthorized" });
    }

    const id = String(payload.id || "").trim();
    if (!id) {
      return jsonResponse({ ok: false, error: "Missing required field: id" });
    }

    let thumbUrl = payload.thumb ? String(payload.thumb).trim() : "";

    if (payload.thumb_base64) {
      thumbUrl = saveThumbnailToDrive(
        String(payload.thumb_base64),
        String(payload.thumb_name || id + ".jpg")
      );
    }

    const sheet = getOrCreateSheet();
    const values = sheet.getDataRange().getValues();
    const headers = values[0].map((h) => String(h).trim().toLowerCase());
    const idCol = headers.indexOf("id");

    let existingRowIndex = -1;
    for (let i = 1; i < values.length; i++) {
      if (String(values[i][idCol]).trim() === id) {
        existingRowIndex = i + 1; // 1-based sheet row
        break;
      }
    }

    const now = new Date().toISOString();
    const existingRow = existingRowIndex > 0 ? values[existingRowIndex - 1] : [];

    const getVal = (key, fallbackCol) => {
      if (payload[key] !== undefined && payload[key] !== null) {
        return String(payload[key]);
      }
      if (existingRowIndex > 0 && fallbackCol >= 0 && existingRow[fallbackCol] !== undefined) {
        return String(existingRow[fallbackCol]);
      }
      return "";
    };

    const rowData = {
      id: id,
      keyword: getVal("keyword", headers.indexOf("keyword")),
      title: getVal("title", headers.indexOf("title")),
      tags: getVal("tags", headers.indexOf("tags")),
      thumb: thumbUrl || (existingRowIndex > 0 ? String(existingRow[headers.indexOf("thumb")] || "") : ""),
      reel_url: getVal("reel_url", headers.indexOf("reel_url")),
      md_content: getVal("md_content", headers.indexOf("md_content")),
      status: getVal("status", headers.indexOf("status")) || "published",
      updated_at: now,
    };

    const orderedRow = headers.map((h) => (rowData[h] !== undefined ? rowData[h] : ""));

    if (existingRowIndex > 0) {
      sheet.getRange(existingRowIndex, 1, 1, headers.length).setValues([orderedRow]);
      return jsonResponse({ ok: true, action: "updated", id: id, thumb: rowData.thumb });
    } else {
      // Insert right below header so newest reels appear first
      sheet.insertRowAfter(1);
      sheet.getRange(2, 1, 1, headers.length).setValues([orderedRow]);
      return jsonResponse({ ok: true, action: "created", id: id, thumb: rowData.thumb });
    }
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function saveThumbnailToDrive(base64Input, fileName) {
  let cleanBase64 = base64Input.trim();
  let mimeType = "image/jpeg";

  const dataUriMatch = cleanBase64.match(/^data:([^;]+);base64,(.+)$/);
  if (dataUriMatch) {
    mimeType = dataUriMatch[1];
    cleanBase64 = dataUriMatch[2];
  } else if (fileName.toLowerCase().endsWith(".png")) {
    mimeType = "image/png";
  } else if (fileName.toLowerCase().endsWith(".webp")) {
    mimeType = "image/webp";
  }

  const bytes = Utilities.base64Decode(cleanBase64);
  const blob = Utilities.newBlob(bytes, mimeType, fileName);
  const folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);

  // Remove older file with the same name to keep Drive clean
  const existing = folder.getFilesByName(fileName);
  while (existing.hasNext()) {
    existing.next().setTrashed(true);
  }

  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  return "https://lh3.googleusercontent.com/d/" + file.getId();
}
