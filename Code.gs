/**
 * LocalFinKit — Native Google Sheets Sidebar Add-on (Code.gs)
 * Converts active Google Sheet rows directly into ISO 20022 SEPA XML (pain.001 Credit Transfers & pain.008 Direct Debits)
 * Free up to 3 rows per batch — Unlimited Perpetual Pro Mode unlocked via LocalFinKit License Key (€29 one-time).
 */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('LocalFinKit SEPA')
    .addItem('Ouvrir le Guichet SEPA XML (pain.001 / pain.008)', 'showLocalFinKitSidebar')
    .addToUi();
}

function showLocalFinKitSidebar() {
  var html = HtmlService.createHtmlOutputFromFile('Sidebar')
    .setTitle('LocalFinKit — SEPA XML ISO 20022');
  SpreadsheetApp.getUi().showSidebar(html);
}

function getActiveSheetCsvData() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var values = sheet.getDataRange().getDisplayValues();
  return values.map(function(row) {
    return row.map(function(cell) {
      var s = String(cell || '').trim();
      return s.indexOf(';') !== -1 ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(';');
  }).join('\n');
}

function saveUserSetting(key, val) {
  PropertiesService.getUserProperties().setProperty(key, String(val || ''));
  return true;
}

function getUserSettings() {
  var props = PropertiesService.getUserProperties().getProperties();
  return {
    companyName: props.lfk_name || 'Ma Societe SAS',
    iban: props.lfk_iban || '',
    bic: props.lfk_bic || '',
    ics: props.lfk_ics || '',
    licenseKey: props.lfk_key || '',
    isPro: props.lfk_pro === 'true'
  };
}

function activateLicenseKey(rawKey) {
  var key = String(rawKey || '').trim().toUpperCase();
  if (!key) {
    PropertiesService.getUserProperties().setProperty('lfk_pro', 'false');
    return { valid: false };
  }
  var resp = UrlFetchApp.fetch('https://localfinkit.marco-segretario2705.workers.dev/api/verify-license', {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({ key: key, product: 'sheets' }),
    muteHttpExceptions: true
  });
  var data = JSON.parse(resp.getContentText() || '{}');
  var ok = Boolean(data && data.valid);
  PropertiesService.getUserProperties().setProperties({
    lfk_key: key,
    lfk_pro: ok ? 'true' : 'false'
  });
  return { valid: ok, tier: data.tier || '' };
}
