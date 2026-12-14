/**
 * App-Schnittstelle für die installierbare Ernährungs-App.
 * Diese Datei ZUSÄTZLICH zu deinem bestehenden Code ins Apps-Script-Projekt legen.
 * Sie ruft deine vorhandenen Funktionen (getDataset, saveDataset, ...) auf – an denen ändert sich nichts.
 *
 * 1. Unten APP_TOKEN auf einen eigenen, langen Code ändern (wie ein Passwort).
 * 2. Bereitstellen > Neue Bereitstellung > Web-App
 *      Ausführen als: Ich   ·   Zugriff: Jeder
 * 3. Die /exec-URL + den Code in der App unter „Sync einrichten“ eintragen.
 */
const APP_TOKEN = 'HIER-EINEN-EIGENEN-LANGEN-CODE-EINTRAGEN';

const APP_FUNCTIONS = {
  getDataset: (...a) => getDataset(...a),
  saveDataset: (...a) => saveDataset(...a),
  getNutritionData: (...a) => getNutritionData(...a),
  saveNutritionData: (...a) => saveNutritionData(...a),
  lookupFoodBarcode: (...a) => lookupFoodBarcode(...a),
  analyzeMealPhoto: (...a) => analyzeMealPhoto(...a),
};

function doPost(e) {
  let out;
  try {
    const req = JSON.parse(e.postData.contents);
    if (!APP_TOKEN || APP_TOKEN.indexOf('HIER-') === 0) throw new Error('APP_TOKEN im Script noch nicht gesetzt');
    if (req.token !== APP_TOKEN) throw new Error('Falscher Zugangscode');
    const fn = APP_FUNCTIONS[req.fn];
    if (!fn) throw new Error('Unbekannte Funktion: ' + req.fn);
    out = { ok: true, result: fn.apply(null, req.args || []) };
  } catch (err) {
    out = { ok: false, error: String(err && err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
