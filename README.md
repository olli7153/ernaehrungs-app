# Ernährungsplan & Rezeptbuch – App

Installierbare Web-App (PWA). Synchronisiert über Google Apps Script mit der gemeinsamen Google-Tabelle.

- `index.html`, `manifest.webmanifest`, `sw.js`, `icons/` – die App (über GitHub Pages ausgeliefert)
- `apps-script/AppApi.gs` – Zusatzdatei fürs Apps-Script-Projekt (Schnittstelle für die App)

Bei Änderungen an `index.html` in `sw.js` die `VERSION` erhöhen, damit installierte Apps das Update laden.
