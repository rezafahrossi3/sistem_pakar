const storageKey = 'sistem_pakar_tinea_v1';
    let app = loadData();
    let consultIndex = 0;
    let answers = [];
    let lastResult = [];

    function defaultData() {
      return {
        diagnosa: [
          ['P001', 'Tinea corporis (kurap badan)', 'Jaga area tetap kering, hindari berbagi handuk/pakaian, dan pertimbangkan antijamur topikal sesuai anjuran. Periksa ke dokter bila luas, berulang, bernanah, atau tidak membaik.'],
          ['P002', 'Tinea cruris (kurap selangkangan)', 'Jaga lipatan paha tetap kering, gunakan pakaian longgar, ganti pakaian setelah berkeringat, dan hindari krim steroid tanpa arahan dokter.'],
          ['P003', 'Tinea pedis (kutu air/athlete foot)', 'Keringkan sela jari kaki, ganti kaus kaki, gunakan alas kaki di area umum basah, dan gunakan antijamur sesuai arahan bila diperlukan.'],
          ['P004', 'Tinea capitis (jamur kulit kepala)', 'Perlu evaluasi dokter karena sering memerlukan obat antijamur oral. Hindari berbagi sisir/topi dan periksa kontak serumah bila ada keluhan.'],
          ['P005', 'Tinea unguium/onychomycosis (jamur kuku)', 'Jaga kuku pendek dan kering. Jamur kuku sering butuh terapi lebih lama dan sebaiknya diperiksa tenaga kesehatan.'],
          ['P006', 'Tinea manuum (jamur tangan)', 'Jaga tangan kering, hindari kontak sumber jamur, dan cek kemungkinan tinea pedis karena dapat muncul bersamaan.'],
          ['P007', 'Tinea faciei/barbae (wajah/jenggot)', 'Hindari penggunaan steroid sembarangan di wajah. Periksa ke dokter bila mengenai area wajah, jenggot, atau dekat mata.'],
          ['P008', 'Tinea incognito (tinea tersamarkan steroid)', 'Curigai bila ruam jamur berubah bentuk, makin luas, atau tidak khas setelah pemakaian krim steroid. Hentikan penggunaan obat sembarangan dan periksa ke dokter.']
        ].map(([kode, nama, solusi]) => ({ kode, nama, solusi })),
        gejala: [
          ['G001', 'Ruam berbentuk cincin atau melingkar', 'Lesi tampak seperti lingkaran/oval.'],
          ['G002', 'Tepi ruam lebih merah/menonjol dan bersisik', 'Bagian tepi tampak aktif, kasar, atau bersisik.'],
          ['G003', 'Bagian tengah ruam tampak lebih tenang/lebih bersih', 'Sering disebut central clearing.'],
          ['G004', 'Ruam terasa gatal', 'Gatal dapat ringan sampai berat.'],
          ['G005', 'Ruam berada di badan, lengan, atau tungkai', 'Lokasi khas tinea corporis.'],
          ['G006', 'Ruam berada di selangkangan atau paha bagian dalam', 'Lokasi khas tinea cruris.'],
          ['G007', 'Gatal makin terasa saat berkeringat atau memakai pakaian ketat', 'Sering muncul pada area lipatan lembap.'],
          ['G008', 'Kulit sela jari kaki mengelupas/pecah-pecah', 'Lokasi khas tinea pedis.'],
          ['G009', 'Telapak kaki bersisik atau terasa terbakar', 'Bisa disertai kulit kering dan perih.'],
          ['G010', 'Kaki sering lembap atau memakai sepatu tertutup lama', 'Faktor risiko tinea pedis.'],
          ['G011', 'Kulit kepala bersisik seperti ketombe tebal', 'Gejala yang dapat muncul pada tinea capitis.'],
          ['G012', 'Rambut patah atau ada area botak setempat', 'Dapat terjadi pada infeksi kulit kepala.'],
          ['G013', 'Ada benjolan/kerak/bernanah di kulit kepala', 'Perlu perhatian karena bisa inflamasi berat.'],
          ['G014', 'Kuku menebal, rapuh, atau mudah hancur', 'Ciri yang sering muncul pada jamur kuku.'],
          ['G015', 'Kuku berubah warna kekuningan/keputihan/cokelat', 'Perubahan warna dapat terjadi pada onychomycosis.'],
          ['G016', 'Satu tangan kering, bersisik, atau pecah-pecah', 'Dapat mengarah ke tinea manuum.'],
          ['G017', 'Ruam berada di wajah atau area jenggot', 'Lokasi khas tinea faciei/barbae.'],
          ['G018', 'Area jenggot nyeri, berkerak, atau rambut mudah rontok', 'Dapat terjadi pada tinea barbae.'],
          ['G019', 'Ruam makin melebar setelah memakai krim steroid', 'Mengarah ke tinea incognito.'],
          ['G020', 'Batas ruam menjadi tidak jelas setelah pemakaian salep campuran', 'Gambaran jamur bisa tersamarkan.'],
          ['G021', 'Ada riwayat kontak dengan hewan, orang, atau barang yang terinfeksi', 'Misalnya handuk, sisir, pakaian, atau hewan peliharaan.'],
          ['G022', 'Keluhan berulang di area lembap', 'Jamur mudah kambuh bila area sering lembap.']
        ].map(([kode, nama, keterangan]) => ({ kode, nama, keterangan })),
        relasi: [
          ['P001','G001',.9], ['P001','G002',.8], ['P001','G003',.8], ['P001','G004',.7], ['P001','G005',.9], ['P001','G021',.4],
          ['P002','G002',.6], ['P002','G004',.8], ['P002','G006',.9], ['P002','G007',.8], ['P002','G022',.5],
          ['P003','G004',.5], ['P003','G008',.9], ['P003','G009',.8], ['P003','G010',.7], ['P003','G022',.5],
          ['P004','G011',.8], ['P004','G012',.9], ['P004','G013',.8], ['P004','G021',.5],
          ['P005','G014',.9], ['P005','G015',.9], ['P005','G010',.4], ['P005','G022',.4],
          ['P006','G001',.4], ['P006','G002',.5], ['P006','G016',.9], ['P006','G008',.4],
          ['P007','G002',.5], ['P007','G004',.5], ['P007','G017',.9], ['P007','G018',.8],
          ['P008','G019',.9], ['P008','G020',.9], ['P008','G004',.5], ['P008','G022',.5]
        ].map(([kode_diagnosa, kode_gejala, cf], i) => ({ id: Date.now() + i, kode_diagnosa, kode_gejala, cf })),
        history: []
      };
    }

    function loadData() {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return defaultData();
      try { return JSON.parse(raw); } catch { return defaultData(); }
    }

    function saveData() {
      localStorage.setItem(storageKey, JSON.stringify(app));
    }

    function showPage(id, btn) {
      document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
      document.getElementById(id).classList.add('active');
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      render();
    }

    function render() {
      countDiagnosa.textContent = app.diagnosa.length;
      countGejala.textContent = app.gejala.length;
      countRelasi.textContent = app.relasi.length;
      renderDiagnosa();
      renderGejala();
      renderRelasi();
      renderSelects();
      renderAnswers();
      renderHistory();
      showQuestion();
    }

    function renderDiagnosa() {
      diagnosaRows.innerHTML = app.diagnosa.map(d => `
        <tr><td>${d.kode}</td><td>${d.nama}</td><td>${d.solusi}</td>
        <td><button class="primary" onclick="editDiagnosa('${d.kode}')">Edit</button><button class="danger" onclick="deleteDiagnosa('${d.kode}')">Hapus</button></td></tr>
      `).join('');
    }

    function renderGejala() {
      gejalaRows.innerHTML = app.gejala.map(g => `
        <tr><td>${g.kode}</td><td>${g.nama}</td><td>${g.keterangan || ''}</td>
        <td><button class="primary" onclick="editGejala('${g.kode}')">Edit</button><button class="danger" onclick="deleteGejala('${g.kode}')">Hapus</button></td></tr>
      `).join('');
    }

    function renderRelasi() {
      relasiRows.innerHTML = app.relasi.map((r, i) => {
        const d = app.diagnosa.find(x => x.kode === r.kode_diagnosa);
        const g = app.gejala.find(x => x.kode === r.kode_gejala);
        return `<tr><td>${i + 1}</td><td>[${r.kode_diagnosa}] ${d ? d.nama : '-'}</td><td>[${r.kode_gejala}] ${g ? g.nama : '-'}</td><td>${r.cf}</td><td><button class="danger" onclick="deleteRelasi(${r.id})">Hapus</button></td></tr>`;
      }).join('');
    }

    function renderSelects() {
      rDiagnosa.innerHTML = app.diagnosa.map(d => `<option value="${d.kode}">[${d.kode}] ${d.nama}</option>`).join('');
      rGejala.innerHTML = app.gejala.map(g => `<option value="${g.kode}">[${g.kode}] ${g.nama}</option>`).join('');
    }

    function saveDiagnosa(e) {
      e.preventDefault();
      const item = { kode: dKode.value.trim().toUpperCase(), nama: dNama.value.trim(), solusi: dSolusi.value.trim() };
      const idx = app.diagnosa.findIndex(d => d.kode === item.kode);
      if (idx >= 0) app.diagnosa[idx] = item; else app.diagnosa.push(item);
      saveData(); clearDiagnosaForm(); render();
    }

    function editDiagnosa(kode) {
      const d = app.diagnosa.find(x => x.kode === kode);
      dKode.value = d.kode; dNama.value = d.nama; dSolusi.value = d.solusi;
    }

    function deleteDiagnosa(kode) {
      if (!confirm('Hapus diagnosa ini? Relasi terkait juga ikut terhapus.')) return;
      app.diagnosa = app.diagnosa.filter(d => d.kode !== kode);
      app.relasi = app.relasi.filter(r => r.kode_diagnosa !== kode);
      saveData(); render();
    }

    function clearDiagnosaForm() { dKode.value = ''; dNama.value = ''; dSolusi.value = ''; }

    function saveGejala(e) {
      e.preventDefault();
      const item = { kode: gKode.value.trim().toUpperCase(), nama: gNama.value.trim(), keterangan: gKet.value.trim() };
      const idx = app.gejala.findIndex(g => g.kode === item.kode);
      if (idx >= 0) app.gejala[idx] = item; else app.gejala.push(item);
      saveData(); clearGejalaForm(); resetConsult(); render();
    }

    function editGejala(kode) {
      const g = app.gejala.find(x => x.kode === kode);
      gKode.value = g.kode; gNama.value = g.nama; gKet.value = g.keterangan || '';
    }

    function deleteGejala(kode) {
      if (!confirm('Hapus gejala ini? Relasi terkait juga ikut terhapus.')) return;
      app.gejala = app.gejala.filter(g => g.kode !== kode);
      app.relasi = app.relasi.filter(r => r.kode_gejala !== kode);
      saveData(); resetConsult(); render();
    }

    function clearGejalaForm() { gKode.value = ''; gNama.value = ''; gKet.value = ''; }

    function saveRelasi(e) {
      e.preventDefault();
      const item = { id: Date.now(), kode_diagnosa: rDiagnosa.value, kode_gejala: rGejala.value, cf: Number(rCf.value) };
      if (item.cf < 0 || item.cf > 1) return alert('Nilai CF harus 0 sampai 1.');
      const idx = app.relasi.findIndex(r => r.kode_diagnosa === item.kode_diagnosa && r.kode_gejala === item.kode_gejala);
      if (idx >= 0) app.relasi[idx] = { ...app.relasi[idx], cf: item.cf }; else app.relasi.push(item);
      rCf.value = '';
      saveData(); render();
    }

    function deleteRelasi(id) {
      app.relasi = app.relasi.filter(r => r.id !== id);
      saveData(); render();
    }

    function showQuestion() {
      const g = app.gejala[consultIndex];
      if (!g) {
        qCode.textContent = 'Selesai';
        qText.textContent = 'Semua pertanyaan selesai. Klik Lihat Hasil.';
        return;
      }
      qCode.textContent = g.kode;
      qText.textContent = `Apakah ${g.nama.toLowerCase()}?`;
    }

    function answer(value) {
      const g = app.gejala[consultIndex];
      if (!g) return;
      answers.push({ kode: g.kode, nama: g.nama, jawaban: value });
      consultIndex += 1;
      render();
    }

    function renderAnswers() {
      answerRows.innerHTML = answers.map((a, i) => `
        <tr><td>${i + 1}</td><td>[${a.kode}] ${a.nama}</td><td>${a.jawaban ? 'Ya' : 'Tidak'}</td></tr>
      `).join('');
    }

    function finishConsult() {
      const yes = answers.filter(a => a.jawaban).map(a => a.kode);
      lastResult = app.diagnosa.map(d => {
        const rel = app.relasi.filter(r => r.kode_diagnosa === d.kode);
        const match = rel.filter(r => yes.includes(r.kode_gejala));
        const max = rel.reduce((s, r) => s + Number(r.cf), 0);
        const score = match.reduce((s, r) => s + Number(r.cf), 0);
        return { ...d, persen: max ? score / max * 100 : 0 };
      }).filter(d => d.persen > 0).sort((a, b) => b.persen - a.persen);

      renderResult();
      if (lastResult[0]) {
        app.history.unshift({
          waktu: new Date().toLocaleString('id-ID'),
          diagnosa: `[${lastResult[0].kode}] ${lastResult[0].nama}`,
          persen: lastResult[0].persen,
          hasil: lastResult.map(d => ({ kode: d.kode, nama: d.nama, solusi: d.solusi, persen: d.persen })),
          gejalaYa: answers.filter(a => a.jawaban).map(a => ({ kode: a.kode, nama: a.nama })),
          semuaJawaban: answers.map(a => ({ kode: a.kode, nama: a.nama, jawaban: a.jawaban }))
        });
        app.history = app.history.slice(0, 30);
        saveData();
      }
      document.querySelector('nav button[onclick*="hasil"]').click();
    }

    function renderResult() {
      if (!lastResult.length) {
        resultBox.innerHTML = 'Tidak ada hasil yang cocok. Coba pilih gejala lain atau tambah relasi.';
        return;
      }
      resultBox.innerHTML = buildResultHtml(lastResult, answers.filter(a => a.jawaban));
    }

    function buildResultHtml(result, gejalaYa = [], title = 'Diagnosa Utama') {
      if (!result.length) return 'Tidak ada hasil yang cocok.';
      const top = result[0];
      const level = top.persen >= 70 ? 'Kemungkinan kuat' : top.persen >= 40 ? 'Kemungkinan sedang' : 'Perlu pemeriksaan tambahan';
      const gejalaList = gejalaYa.length
        ? `<h3>Gejala yang Dijawab Ya</h3><ul>${gejalaYa.map(g => `<li>[${g.kode}] ${g.nama}</li>`).join('')}</ul>`
        : '';
      return `
        <h3>${title}</h3>
        <p><span class="pill">${level}</span></p>
        <p><strong>[${top.kode}] ${top.nama}</strong> - ${Number(top.persen).toFixed(1)}%</p>
        <p>${top.solusi || '-'}</p>
        <h3>Kemungkinan Lain</h3>
        <ol>${result.map(d => `<li>[${d.kode}] ${d.nama} - ${Number(d.persen).toFixed(1)}%</li>`).join('')}</ol>
        ${gejalaList}
        <div class="warning"><b>Peringatan:</b> hasil ini bukan diagnosis pasti. Hindari penggunaan krim steroid sembarangan dan konsultasikan ke tenaga kesehatan bila keluhan berat, luas, bernanah, mengenai kepala/wajah/kuku, atau tidak membaik.</div>
      `;
    }

    function viewHistory(index) {
      const item = app.history[index];
      if (!item) return;
      if (!item.hasil || !item.hasil.length) {
        resultBox.innerHTML = `<h3>Detail Riwayat</h3><p><strong>${item.diagnosa}</strong> - ${Number(item.persen).toFixed(1)}%</p><p class="muted">Riwayat ini hanya menyimpan ringkasan.</p>`;
        return;
      }
      resultBox.innerHTML = buildResultHtml(item.hasil, item.gejalaYa || [], `Detail Riwayat - ${item.waktu}`);
    }

    function deleteHistory(index) {
      if (!confirm('Hapus riwayat hasil ini?')) return;
      app.history.splice(index, 1);
      saveData();
      renderHistory();
      resultBox.innerHTML = 'Riwayat berhasil dihapus.';
    }

    function resetConsult() {
      consultIndex = 0;
      answers = [];
      lastResult = [];
      render();
    }

    function renderHistory() {
      historyRows.innerHTML = app.history.map((h, i) => `
        <tr>
          <td>${i + 1}</td>
          <td>${h.waktu}</td>
          <td>${h.diagnosa}</td>
          <td>${Number(h.persen).toFixed(1)}%</td>
          <td><button class="primary" onclick="viewHistory(${i})">Lihat Detail</button><button class="danger" onclick="deleteHistory(${i})">Hapus</button></td>
        </tr>
      `).join('');
    }

    function exportData() {
      const blob = new Blob([JSON.stringify(app, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'backup-sistem-pakar-tinea.json';
      a.click();
      URL.revokeObjectURL(url);
    }

    function importData(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (!data.diagnosa || !data.gejala || !data.relasi) throw new Error('Format tidak cocok');
          app = data;
          saveData();
          resetConsult();
          alert('Data berhasil diimport.');
        } catch (err) {
          alert('File backup tidak valid.');
        }
      };
      reader.readAsText(file);
    }

    function resetAllData() {
      if (!confirm('Reset semua data ke bawaan awal?')) return;
      app = defaultData();
      saveData();
      resetConsult();
    }

    saveData();
    render();
