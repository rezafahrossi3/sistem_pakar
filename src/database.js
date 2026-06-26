/*
  Data aplikasi disimpan memakai localStorage di browser/aplikasi.
  File ini disediakan agar struktur proyek tetap menyerupai aplikasi desktop:
  src/app.js, src/database.js, src/index.html, src/main.js, src/preload.js, src/style.css.
*/

class DatabaseService {
  constructor() {
    this.storageKey = 'sistem_pakar_tinea_v1';
  }
}

module.exports = DatabaseService;
