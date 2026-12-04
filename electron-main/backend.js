/**
 * Backend del proceso main de Electron — wrapper fino.
 *
 * TODA la lógica de negocio vive en src/shared/backend.mjs (única fuente de
 * verdad, compartida con la app móvil/web vía src/platform.js). Este archivo
 * solo la reexporta (require síncrono de ESM, soportado por el Node >= 22.12
 * embebido en Electron).
 *
 * ⚠️ No añadas lógica de negocio aquí: hazlo en src/shared/backend.mjs para
 * que PC y móvil se comporten igual.
 */
const path = require('path');

module.exports = require(path.join(__dirname, '..', 'src', 'shared', 'backend.mjs'));
