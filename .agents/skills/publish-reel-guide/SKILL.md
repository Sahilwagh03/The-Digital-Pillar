---
name: publish-reel-guide
description: Publish or update Instagram Reel guides, Markdown content, and thumbnails on the live website via the Google Apps Script Reels API (POST). Use whenever creating a new reel guide or updating an existing one.
---

# Publish Reel Guide (POST API)

Use this skill to create or update a Reel guide in the live Google Sheet CMS (`Reels` tab) and optionally upload a thumbnail image to Google Drive in a single `POST` request.

## Endpoint & Authentication

- **Method:** `POST`
- **URL:** Use the deployed Google Apps Script Web App URL (stored in `.env` as `NEXT_PUBLIC_REELS_API_URL`, ending in `/exec`).
- **Auth:** Pass `"secret"` in the JSON body matching `SECRET_TOKEN` in `scripts/google-apps-script-reels.js`.

> **Important:** Do **not** use `curl -X POST -L` together—forcing `-X POST` causes `curl` to re-send `POST` to Google's `302` redirect URL (which fails). Use `curl -sL -H "Content-Type: application/json" -d @payload.json "<URL>"` (without `-X POST`), or Python `requests.post(url, json=payload)`.

## Request Payload (JSON)

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `secret` | string | **Yes** | Must match `SECRET_TOKEN` in Apps Script. |
| `id` | string | **Yes** | Unique URL slug (lowercase, e.g. `"agent"`, `"edits"`). Used for `/reels/?reel=<id>`. |
| `keyword` | string | Recommended | Short uppercase Instagram DM keyword (e.g. `"AGENT"`). |
| `title` | string | Recommended | Display title for the card and guide page. |
| `tags` | string | Optional | Comma-separated search keywords (e.g. `"ai, agent, automation"`). |
| `reel_url` | string | Optional | Original Instagram Reel URL. |
| `md_content` | string | Recommended | Full Markdown guide content (rendered safely with GFM support). |
| `thumb_base64` | string | Optional | Base64-encoded image (raw base64 or `data:image/jpeg;base64,...`). Auto-uploaded to Google Drive. |
| `thumb_name` | string | Optional | Filename for the uploaded thumbnail (e.g. `"agent.jpg"`). Defaults to `<id>.jpg`. |
| `thumb` | string | Optional | Direct image URL (use only if not sending `thumb_base64`). |
| `status` | string | Optional | `"published"` (default) or `"draft"`. Only `"published"` rows appear on `/reels`. |

### Upsert Behavior
- If `id` **already exists** in the sheet, the row is **updated** in place (omitted fields keep their existing values).
- If `id` **does not exist**, a new row is **inserted at row 2** (newest first).

---

## Example 1: Python (Recommended)

```python
import base64
import os
import requests

API_URL = os.environ["NEXT_PUBLIC_REELS_API_URL"]
SECRET = os.environ["REELS_API_SECRET"]

# Optional: encode local thumbnail
thumb_b64 = ""
thumb_path = "thumbs/agent.jpg"
if os.path.exists(thumb_path):
    with open(thumb_path, "rb") as f:
        thumb_b64 = base64.b64encode(f.read()).decode("utf-8")

payload = {
    "secret": SECRET,
    "id": "agent",
    "keyword": "AGENT",
    "title": "Instagram Agent Skill: Claude se Instagram chalao",
    "tags": "instagram, claude, agent, skills, viral reels",
    "reel_url": "https://www.instagram.com/reel/XXXX/",
    "md_content": "# Instagram Agent Skill\n\nStep-by-step setup guide...\n",
    "thumb_base64": thumb_b64,
    "thumb_name": "agent.jpg",
    "status": "published",
}

resp = requests.post(API_URL, json=payload, timeout=30)
resp.raise_for_status()
print(resp.json())
```

## Example 2: `curl`

```bash
curl -sL \
  -H "Content-Type: application/json" \
  -d '{
    "secret": "YOUR_SECRET_TOKEN",
    "id": "agent",
    "keyword": "AGENT",
    "title": "Instagram Agent Skill",
    "tags": "instagram, claude, agent",
    "reel_url": "https://www.instagram.com/reel/XXXX/",
    "md_content": "# Guide\n\nContent here...",
    "status": "published"
  }' \
  "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
```

---

## Responses & Troubleshooting

**Success:**
```json
{
  "ok": true,
  "action": "created",
  "id": "agent",
  "thumb": "https://lh3.googleusercontent.com/d/FILE_ID"
}
```

**Common Errors:**
- `{"ok": false, "error": "Unauthorized"}` → `secret` does not match `SECRET_TOKEN` in Apps Script.
- `{"ok": false, "error": "Missing required field: id"}` → Include a non-empty `id`.
- **HTML Sign-In Page returned instead of JSON** → In Apps Script, redeploy with **Execute as = `Me`** and **Who has access = `Anyone`**.
