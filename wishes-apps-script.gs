/**
 * Wishes Wall backend for A.P. Amira's Baptism invite.
 * Appends guest wishes to a private Google Sheet and returns the latest ones.
 * Deploy steps: see wishes-setup.md
 */
var SHEET_ID = '1xou18EVKg2D3SWiN-mtYpMHZuueTrqSgeNYE8G0fNLc';
var MAX_NAME = 40, MAX_WISH = 200, LATEST = 30;

function sheet_() { return SpreadsheetApp.openById(SHEET_ID).getSheets()[0]; }

// The page POSTs text/plain JSON: {"name": "...", "wish": "..."}
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var name = String(d.name || '').replace(/[<>]/g, '').trim().slice(0, MAX_NAME);
    var wish = String(d.wish || '').replace(/[<>]/g, '').trim().slice(0, MAX_WISH);
    if (!name || !wish) return json_({ ok: false });
    // a leading = + - @ would be run as a formula by Sheets; force plain text
    var safe = function (s) { return /^[=+\-@]/.test(s) ? "'" + s : s; };
    sheet_().appendRow([new Date(), safe(name), safe(wish)]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false });
  }
}

// Returns [{n: name, w: wish, t: ms}] newest first
function doGet() {
  var s = sheet_(), last = s.getLastRow();
  if (last < 1) return json_([]);
  var from = Math.max(1, last - LATEST + 1);
  var rows = s.getRange(from, 1, last - from + 1, 3).getValues();
  var out = rows.filter(function (r) { return r[1] && r[2]; }).map(function (r) {
    return { n: String(r[1]).replace(/^'/, ''), w: String(r[2]).replace(/^'/, ''), t: r[0] instanceof Date ? r[0].getTime() : 0 };
  }).reverse();
  return json_(out);
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
