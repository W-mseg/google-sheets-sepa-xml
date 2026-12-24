# LocalFinKit SEPA XML Add-on for Google Sheets (ISO 20022 pain.001 & pain.008)

Native Google Apps Script sidebar converting Google Sheets rows directly into bank-ready **ISO 20022 SEPA XML** files (`pain.001.001.03` Credit Transfers and `pain.008.001.02` Direct Debits).

- Zero cloud server storing your payroll or supplier IBANs (XML generation runs locally in the sidebar).
- Auto-detects French, English, and German column headers.
- Exact integer-cent `<CtrlSum>` arithmetic and ISO 13616 Modulo-97 IBAN verification across 36 SEPA countries.

## Direct Downloads & Live Links
- **Download Free Add-on Package (.zip)**: https://localfinkit.marco-segretario2705.workers.dev/downloads/localfinkit-google-sheets-sepa.zip
- **Live Client-Side SEPA XML & IBAN Validator (FR / EN / DE)**: https://localfinkit.marco-segretario2705.workers.dev/
- **Google Sheets Integration Guide**: https://localfinkit.marco-segretario2705.workers.dev/integrations/google-sheets
- **Get Perpetual Pro License Key (29 EUR one-time, unlimited rows + SEPA Vault Offline Pro app)**: https://localfinkit.marco-segretario2705.workers.dev/buy?pack=sheets

## 30-Second Setup in Google Sheets
1. Open your Google Sheet.
2. Click **Extensions -> Apps Script**.
3. Replace `Code.gs` with the provided `Code.gs`.
4. Add a new HTML file named `Sidebar` and paste `Sidebar.html`.
5. Save, reload your sheet, and open **LocalFinKit SEPA -> Ouvrir le Guichet SEPA XML**.

## Free vs Pro
- **Free**: Export up to 3 rows per batch to verify acceptance with your business bank.
- **Pro (29 EUR one-time perpetual license)**: Unlimited rows inside Google Sheets + full standalone SEPA Vault Offline Pro desktop-browser app.
