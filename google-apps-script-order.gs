const ORDER_SHEET_NAME = 'Orders';
const COMMENT_SHEET_NAME = 'GuestComments';

function doPost(e) {
  const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  const recordType = String(data.type || 'order').toLowerCase();

  if (recordType === 'comment') {
    appendRecord(COMMENT_SHEET_NAME, getCommentHeaders(), data);
    return jsonResponse({ ok: true, type: 'comment' });
  }

  appendRecord(ORDER_SHEET_NAME, getOrderHeaders(), data);
  return jsonResponse({ ok: true, type: 'order' });
}

function doGet() {
  return jsonResponse({ ok: true, message: 'SHIHAD_Project endpoint active' });
}

function appendRecord(sheetName, headers, data) {
  const sheet = getSheet(sheetName);
  ensureHeaders(sheet, headers);
  sheet.appendRow(headers.map((key) => data[key] || ''));
}

function getSheet(sheetName) {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  return spreadsheet.getSheetByName(sheetName) || spreadsheet.insertSheet(sheetName);
}

function getOrderHeaders() {
  return [
    'submittedAt',
    'pageUrl',
    'buyerName',
    'buyerPhone',
    'selectedPackage',
    'selectedTemplate',
    'brideName',
    'groomName',
    'brideParents',
    'groomParents',
    'weddingDate',
    'eventTime',
    'venueName',
    'venueAddress',
    'mapsLink',
    'coverPhoto',
    'galleryPhotos',
    'driveLink',
    'musicRequest',
    'digitalEnvelope',
    'bankAccount',
    'dressCode',
    'domainRequest',
    'loveStory',
    'designNotes'
  ];
}

function getCommentHeaders() {
  return [
    'submittedAt',
    'pageUrl',
    'templateName',
    'guestName',
    'commentMessage'
  ];
}

function ensureHeaders(sheet, headers) {
  const current = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  const isEmpty = current.every((value) => value === '');

  if (isEmpty) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
