/**
 * Google Apps Script for Unified Website Leads & Category-Wise Division
 * (Google Sheets + Optional Email Alerts)
 *
 * SETUP:
 * 1. Open or create your Leads Google Sheet.
 * 2. Extensions -> Apps Script -> paste this entire file.
 * 3. SECRET_TOKEN matches the Reels Apps Script secret by default
 *    (override here or in Project Settings -> Script Properties if desired).
 * 4. Optional: Set NOTIFY_EMAIL to receive instant category-tagged lead emails.
 * 5. Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Copy the Web App URL into .env as NEXT_PUBLIC_LEADS_API_URL
 *    and the secret as NEXT_PUBLIC_LEADS_SECRET.
 */

const SECRET_TOKEN = "tdp_reels_9f4c2a8e7b1d6035a9e2c4f8";
const NOTIFY_EMAIL = ""; // e.g. "info@thedigitalpillar.com"

const MASTER_SHEET_NAME = "All_Leads";

const CATEGORY_TO_TAB = {
  "Creators & Talent": "Creators_Talent",
  "Growth Marketing": "Growth_Marketing",
  "Content, Video & UGC": "Content_Video_UGC",
  "Influencer Campaigns": "Influencer_Campaigns",
  "Web, AI & Branding": "Web_AI_Tech",
  "General Enquiries": "General_Enquiries",
};

const HEADERS = [
  "lead_id",
  "submitted_at",
  "status",
  "category",
  "audience",
  "service",
  "plan_tier",
  "budget",
  "name",
  "email",
  "phone",
  "business_type",
  "goal",
  "timeline",
  "website_or_handle",
  "sample_clip",
  "message",
  "source_page",
];

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getOrCreateTab(sheetName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight("bold");
  }
  return sheet;
}

function resolveCategoryServerSide(payload) {
  const explicit = String(payload.category || "").trim();
  if (explicit && CATEGORY_TO_TAB[explicit]) {
    return explicit;
  }

  const audience = String(payload.audience || "").trim().toLowerCase();
  const service = String(payload.service || "").trim().toLowerCase();

  if (audience === "creator") {
    return "Creators & Talent";
  }

  if (
    service.includes("influencer") ||
    service.includes("creator-management")
  ) {
    return "Influencer Campaigns";
  }

  if (
    service.includes("social-media") ||
    service.includes("performance") ||
    service.includes("paid-ads") ||
    service.includes("meta-google-ads") ||
    service.includes("local-seo") ||
    service.includes("gmb")
  ) {
    return "Growth Marketing";
  }

  if (
    service.includes("video") ||
    service.includes("ugc") ||
    service.includes("content") ||
    service.includes("personal-branding")
  ) {
    return "Content, Video & UGC";
  }

  if (
    service.includes("website") ||
    service.includes("web-design") ||
    service.includes("ai-automation") ||
    service.includes("branding")
  ) {
    return "Web, AI & Branding";
  }

  return "General Enquiries";
}

function generateLeadId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return "TDP-" + y + m + d + "-" + rand;
}

function insertLeadRow(sheet, rowValues) {
  sheet.insertRowAfter(1);
  sheet.getRange(2, 1, 1, HEADERS.length).setValues([rowValues]);
}

function doGet() {
  return jsonResponse({
    ok: true,
    service: "The Digital Pillar Leads API",
    masterTab: MASTER_SHEET_NAME,
    categoryTabs: Object.keys(CATEGORY_TO_TAB).map((k) => CATEGORY_TO_TAB[k]),
  });
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Empty request body" });
    }

    const payload = JSON.parse(e.postData.contents);
    const propsSecret =
      PropertiesService.getScriptProperties().getProperty("SECRET_TOKEN") ||
      SECRET_TOKEN;

    if (!payload.secret || payload.secret !== propsSecret) {
      return jsonResponse({ ok: false, error: "Unauthorized" });
    }

    const name = String(payload.name || "").trim();
    const email = String(payload.email || "").trim();
    const phone = String(payload.phone || payload.contact || payload.whatsapp || "").trim();

    if (!name && !email && !phone) {
      return jsonResponse({ ok: false, error: "Missing contact details" });
    }

    const category = resolveCategoryServerSide(payload);
    const targetTab = CATEGORY_TO_TAB[category] || "General_Enquiries";
    const leadId = generateLeadId();
    const submittedAt = String(payload.submittedAt || new Date().toISOString());

    const rowMap = {
      lead_id: leadId,
      submitted_at: submittedAt,
      status: "New",
      category: category,
      audience: String(payload.audience || "brands"),
      service: String(payload.service || ""),
      plan_tier: String(payload.planTier || payload.tier || ""),
      budget: String(payload.budget || ""),
      name: name,
      email: email,
      phone: phone,
      business_type: String(payload.businessType || ""),
      goal: String(payload.goal || ""),
      timeline: String(payload.timeline || payload.projectTimeline || ""),
      website_or_handle: String(payload.websiteOrHandle || ""),
      sample_clip: payload.sampleClipRequested ? "Yes" : "",
      message: String(payload.message || ""),
      source_page: String(payload.sourcePage || payload.source || ""),
    };

    const rowValues = HEADERS.map((h) => (rowMap[h] !== undefined ? rowMap[h] : ""));

    const masterSheet = getOrCreateTab(MASTER_SHEET_NAME);
    insertLeadRow(masterSheet, rowValues);

    const categorySheet = getOrCreateTab(targetTab);
    insertLeadRow(categorySheet, rowValues);

    if (NOTIFY_EMAIL) {
      const subject =
        "[" +
        category +
        "] New Lead: " +
        (name || "Unnamed") +
        (rowMap.plan_tier ? " — " + rowMap.plan_tier : rowMap.service ? " — " + rowMap.service : "");

      const bodyLines = HEADERS.filter((h) => rowMap[h]).map(
        (h) => h + ": " + rowMap[h]
      );
      MailApp.sendEmail(NOTIFY_EMAIL, subject, bodyLines.join("\n"));
    }

    return jsonResponse({
      ok: true,
      result: "success",
      leadId: leadId,
      category: category,
      tab: targetTab,
    });
  } catch (err) {
    return jsonResponse({ ok: false, result: "error", error: String(err) });
  }
}
