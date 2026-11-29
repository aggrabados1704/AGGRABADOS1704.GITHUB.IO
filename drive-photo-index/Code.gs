/**
 * Devuelve un índice público de imágenes de una carpeta de Drive como JSONP.
 * Desplegar como Web app, ejecutar como propietario y permitir acceso público.
 * Los nombres de archivo se relacionan por código, sin exigir extensión:
 * COM-001, COM-001.jpg o COM-001.png -> clave COM-001.
 */
const DRIVE_FOLDER_ID = '1VMgFb3Su1f2pZaEJrpbJLjm7Q0QRoJoA';

function doGet(e) {
  const callback = String((e && e.parameter && e.parameter.callback) || '');
  if (!/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/.test(callback)) {
    return ContentService.createTextOutput('Invalid callback')
      .setMimeType(ContentService.MimeType.TEXT);
  }

  const folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
  const files = folder.getFiles();
  const photos = {};
  while (files.hasNext()) {
    const file = files.next();
    if (!file.getMimeType().startsWith('image/')) continue;
    const name = file.getName().trim();
    const code = name.replace(/\.[^.]+$/, '').trim().toUpperCase();
    if (!code) continue;
    if (!photos[code]) photos[code] = [];
    photos[code].push('https://drive.google.com/thumbnail?id=' + file.getId() + '&sz=w700');
  }

  const json = JSON.stringify(photos).replace(/</g, '\\u003c');
  return ContentService.createTextOutput(callback + '(' + json + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
