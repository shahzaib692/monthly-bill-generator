MONTHLY BILL GENERATOR — PATCHED PWA PACKAGE

PACKAGE CONTENTS
- index.html: bill generator app with security, validation and bug fixes.
- manifest.webmanifest: Android/desktop install metadata.
- sw.js: app-shell caching and offline navigation fallback.
- icons/: valid PNG icons at the declared sizes; icon.svg is optional.
- FIXES_AND_TESTS.txt: applied fixes, known limitations and device test checklist.

DEPLOYMENT
1. Extract this ZIP.
2. Upload the CONTENTS of the Monthly_Bill_Generator_FIXED folder to an HTTPS static host, keeping icons/ as a folder.
3. Open the HTTPS URL in Android Chrome while online.
4. Test manual bill creation, gallery/camera, OCR, save, PDF, WhatsApp and backup/restore.
5. After first successful online load, test airplane mode/offline launch.
6. Install from Chrome menu > Install app / Add to Home screen.
7. Only after the PWA works on the phone should it be packaged with PWABuilder/TWA.

DATA WARNING
Bills and photos are stored in IndexedDB on this browser origin. A different domain/protocol has a separate database. Export a backup before changing hosting domain or clearing browser data. Backup restore validates records and does not overwrite matching IDs.

LIMITATIONS
- Gemini OCR requires internet and a valid Gemini API key. The key remains in browser localStorage; restrict it to the Generative Language API and set a quota.
- PDF generation still uses the pinned html2pdf.js CDN. The service worker caches it when available, but first use requires internet.
- Camera access requires HTTPS and permission.
- Real-device camera, OCR network calls, installability, offline behavior and WhatsApp handoff must be tested on the target Android phone.
