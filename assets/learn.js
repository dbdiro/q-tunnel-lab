/* Q-Tunnel Lab — kuis (latihan/pretes/postes), tugas terstruktur, dan catatan pembaruan */
(() => {
  const $ = (id) => document.getElementById(id);
  const VERSION = '1.4.0';
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nowStr = () => new Date().toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' });
  function download(name, rows) {
    const csv = rows.map((r) => r.map((c) => '"' + String(c ?? '').replace(/"/g, '""') + '"').join(',')).join('\r\n');
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
    const l = document.createElement('a'); l.href = URL.createObjectURL(blob); l.download = name; l.click();
  }
  function deviceInfo() {
    const ua = navigator.userAgent;
    const br = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Lainnya';
    const touch = matchMedia('(pointer: coarse)').matches;
    const dev = /iPad|Tablet/i.test(ua) || (touch && Math.min(screen.width, screen.height) >= 600) ? 'Tablet' : touch ? 'Ponsel' : 'Komputer';
    return { dev, br, w: innerWidth };
  }
  const DEV = deviceInfo();

  // ---------- kode responden (dipakai bersama oleh Kuis dan Tugas) ----------
  // Unduhan berisi data kode responden aktif (atau semua data bila kode kosong); nama berkas memuat kode dan tanggal.
  const forCode = (rows) => { const c = getCode(); return c ? rows.filter((r) => r.code === c) : rows; };
  const fileName = (kind) => `qtunnel_${kind}_${(getCode() || 'semua').replace(/[^\w-]/g, '_')}_${new Date().toISOString().slice(0, 10)}.csv`;
  window.addEventListener('beforeunload', (e) => { if (store.get('qtl-dirty', false)) { e.preventDefault(); e.returnValue = ''; } });
  const getCode = () => (store.get('qtl-resp', '') || '').trim();
  const setCode = (v) => store.set('qtl-resp', v.trim());

  // ================= KUIS =================
  // Dua paket paralel: soal ke-n pada paket A dan B mengukur indikator yang sama.
  // Pretes = paket A, Postes = paket B, Latihan = paket A. Opsi pertama = kunci; urutan soal dan opsi diacak.
  const QUIZ_A = [
    { q: 'Menurut mekanika klasik, apa yang terjadi pada partikel dengan E < V₀ yang menumbuk penghalang?', o: ['Selalu terpantul (T = 0)', 'Sebagian kecil dapat menembus bila penghalangnya tipis', 'Menembus dengan energi yang berkurang', 'Berhenti di dalam penghalang'], e: 'Secara klasik energi kinetik di dalam penghalang akan negatif, jadi partikel pasti terpantul: T = 0, berapa pun lebarnya.' },
    { q: 'Untuk E < V₀, bagaimana bentuk fungsi gelombang di dalam penghalang?', o: ['Kombinasi e^(κx) dan e^(−κx): meluruh, tetapi tidak nol', 'Berosilasi dengan panjang gelombang lebih panjang', 'Nol, karena partikel tidak boleh berada di sana', 'Berosilasi dengan amplitudo lebih kecil karena partikel kehilangan energi'], e: 'k′ menjadi imajiner (k′ = iκ), sehingga ψ = Ce^(κx) + De^(−κx). Amplitudonya meluruh tetapi tidak nol.' },
    { q: 'Sebuah elektron berenergi 3 eV berhasil menembus penghalang 5 eV. Berapa energinya setelah keluar dari penghalang?', o: ['Tetap 3 eV', 'Kurang dari 3 eV karena sebagian energi terpakai di penghalang', '5 eV, sama dengan tinggi penghalang', 'Nol, karena hanya peluangnya yang menembus'], e: 'Penghalang statis tidak menyerap energi; yang berkurang adalah amplitudo (peluang), bukan energi. Panjang gelombang di kiri dan kanan penghalang sama.' },
    { q: 'Untuk penghalang tebal (κa ≫ 1), jika lebar a dijadikan dua kali semula, T akan…', o: ['Turun sangat drastis, kira-kira sebanding e^(−2κa)', 'Menjadi setengahnya', 'Tidak berubah karena energi partikel tetap', 'Naik karena partikel punya waktu lebih lama untuk menembus'], e: 'Pendekatan penghalang tebal: T ≈ 16(E/V₀)(1−E/V₀)e^(−2κa). Menggandakan a mengkuadratkan faktor eksponensialnya.' },
    { q: 'Untuk E > V₀, apa prediksi mekanika kuantum?', o: ['Umumnya ada pantulan (T < 1); T = 1 hanya pada energi resonansi', 'Seluruh partikel lolos, sama seperti klasik', 'Seluruh partikel terpantul', 'Partikel lolos, tetapi energinya berkurang sebesar V₀'], e: 'Perubahan bilangan gelombang di tepi penghalang menimbulkan pantulan. T = 1 hanya saat k′a = nπ. Energi partikel yang lolos tetap E.' },
    { q: 'Pada E < V₀ dan penghalang yang sama, apa pengaruh massa partikel yang lebih besar terhadap T?', o: ['T berkurang karena κ ∝ √m', 'T bertambah karena momentum lebih besar menembus lebih kuat', 'T tidak bergantung pada massa', 'T berosilasi naik-turun tanpa pola'], e: 'κ = √(2m(V₀−E))/ħ bertambah dengan massa, sehingga e^(−2κa) mengecil. Inilah mengapa benda makroskopis berperilaku klasik.' },
    { q: 'Syarat apa yang dipakai untuk menyambungkan solusi pada tiga daerah?', o: ['ψ dan dψ/dx kontinu di x = 0 dan x = a', 'ψ = 0 di kedua tepi penghalang', 'Energi kinetik sama di ketiga daerah', 'Hanya ψ yang kontinu; turunannya boleh melompat'], e: 'Karena potensial berhingga, ψ dan turunannya harus kontinu. Keempat syarat ini menentukan r, C, D, dan t.' },
    { q: 'Hubungan apa yang selalu berlaku antara koefisien transmisi T dan refleksi R?', o: ['T + R = 1', 'T + R < 1 karena sebagian partikel tertahan di dalam penghalang', 'T + R < 1 karena sebagian energi partikel hilang di dalam penghalang', 'T dan R tidak berhubungan karena keduanya hanya bergantung pada lebar penghalang'], e: 'Kekekalan peluang (arus): setiap partikel datang pasti diteruskan atau dipantulkan; tidak ada yang tertahan dan tidak ada energi yang hilang.' },
    { q: 'Elektron dengan E = 3 eV menumbuk penghalang V₀ = 5 eV selebar 0,4 nm. Nilai T paling dekat dengan…', o: ['1,2 %', '0 %', '60 %', '100 %'], e: 'κ = √((V₀−E)/0,0381) ≈ 7,25 nm⁻¹, jadi κa ≈ 2,90 dan T ≈ 1,16 %. Periksa di halaman Simulasi.' },
    { q: 'Untuk E > V₀, kapan penghalang menjadi “transparan” (T = 1)?', o: ['Saat k′a = nπ, yaitu lebar penghalang kelipatan setengah panjang gelombang di dalamnya', 'Saat E sedikit di atas V₀, karena partikel tepat dapat melewati puncak', 'Saat κa = nπ dengan E < V₀', 'Saat energi partikel jauh lebih besar daripada V₀, tidak sebelumnya'], e: 'Bila k′a = nπ, sin(k′a) = 0 sehingga pers. (3) memberi T = 1: pantulan dari kedua tepi saling meniadakan. Tepat di atas V₀, T justru kecil.' },
    { q: 'Pada E < V₀ dan lebar tetap, apa yang terjadi pada T jika V₀ dinaikkan?', o: ['T berkurang karena κ bertambah', 'T bertambah karena penghalang lebih kuat memantulkan gelombang balik', 'T tidak berubah karena hanya lebar yang berpengaruh', 'T menjadi nol tepat saat V₀ = 2E'], e: 'κ ∝ √(V₀−E): menaikkan V₀ memperbesar κ dan mengecilkan T secara eksponensial.' },
    { q: 'Untuk E < V₀, seperti apa |ψ|² di sebelah kanan penghalang (x > a)?', o: ['Konstan dan sebanding dengan T', 'Terus meluruh eksponensial', 'Nol', 'Berosilasi lebih besar daripada gelombang datang'], e: 'Di x > a hanya ada gelombang yang diteruskan, t·e^(ikx), sehingga |ψ|² = |t|² = T, konstan.' },
    { q: 'Pada mikroskop penerowongan (STM), κ ≈ 11 nm⁻¹. Jika celah jarum–sampel bertambah 0,1 nm, arus penerowongan menjadi sekitar…', o: ['1/9 kali semula', '1/2 kali semula', 'Hampir tetap, karena 0,1 nm sangat kecil', '9 kali lebih besar, karena celah lebih lebar'], e: 'Arus ∝ T ∝ e^(−2κa). Faktornya e^(−2·11·0,1) = e^(−2,2) ≈ 1/9. Kepekaan inilah yang membuat STM mampu memetakan atom.' },
    { q: 'Elektron (E = 3 eV, V₀ = 5 eV). Saat lebar a dinaikkan dari 0,4 nm menjadi 0,8 nm, T turun dari 1,16 % menjadi sekitar 0,0035 %. Mengapa penurunannya jauh lebih besar daripada dua kali?', o: ['Karena T ≈ e^(−2κa): menambah a sebesar 0,4 nm mengalikan T dengan e^(−2κ·0,4) ≈ 1/330', 'Karena T sebanding dengan 1/a, sehingga T turun tepat setengahnya', 'Karena elektron kehilangan lebih banyak energi di penghalang yang lebih lebar', 'Karena κ ikut bertambah ketika lebar penghalang bertambah'], e: 'κ hanya bergantung pada m dan V₀ − E, bukan pada a. Karena T bergantung eksponensial pada κa, menambah a mengalikan T dengan faktor e^(−2κΔa).' },
  ];
  const QUIZ_B = [
    { q: 'Sebuah bola menggelinding menuju bukit yang puncaknya lebih tinggi daripada energi bola. Menurut mekanika klasik, apa yang terjadi?', o: ['Bola selalu kembali dan tidak pernah melewati puncak', 'Bola kadang-kadang melewati puncak bila bukitnya sempit', 'Bola melewati puncak dengan energi yang berkurang', 'Bola berhenti tepat di puncak bukit'], e: 'Secara klasik partikel tidak dapat berada di daerah dengan V > E, sehingga selalu berbalik: T = 0.' },
    { q: 'Untuk E < V₀, bagaimana bentuk fungsi gelombang di dalam penghalang?', o: ['Gabungan dua fungsi eksponensial e^(κx) dan e^(−κx); amplitudonya berkurang ke arah kanan, tetapi tidak nol', 'Berosilasi dengan panjang gelombang yang sama seperti di luar penghalang', 'Nol, karena energi kinetiknya negatif', 'Naik ke arah sisi kanan karena partikel menumpuk di sana'], e: 'Di dalam penghalang ψ = Ce^(κx) + De^(−κx). Amplitudonya berkurang ke arah kanan tetapi tidak nol.' },
    { q: 'Elektron berenergi 2 eV berhasil menembus penghalang setinggi 4 eV. Berapa energinya setelah keluar dari penghalang?', o: ['Tetap 2 eV', 'Kurang dari 2 eV karena sebagian energi terpakai di penghalang', '4 eV, sama dengan tinggi penghalang', 'Nol, karena hanya peluangnya yang menembus'], e: 'Penghalang statis tidak menyerap energi; yang berkurang adalah amplitudo (peluang), bukan energi.' },
    { q: 'Pada penghalang dengan κa ≈ 3, jika lebar a dijadikan setengahnya, T akan…', o: ['Naik sangat besar, kira-kira dengan faktor e^(κa)', 'Menjadi dua kali semula', 'Tidak berubah karena tinggi penghalang tetap', 'Turun karena gelombang lebih sering terpantul'], e: 'T ≈ 16(E/V₀)(1−E/V₀)e^(−2κa). Mengurangi a menjadi a/2 mengubah faktor e^(−2κa) menjadi e^(−κa), naik dengan faktor e^(κa) ≈ 20.' },
    { q: 'Elektron berenergi 8 eV menumbuk penghalang setinggi 5 eV. Pernyataan mana yang benar menurut mekanika kuantum?', o: ['Umumnya sebagian elektron terpantul; T = 1 hanya pada energi resonansi', 'Semua elektron pasti lolos, sama seperti klasik', 'Semua elektron terpantul karena ada penghalang', 'Elektron lolos, tetapi energinya berkurang sebesar 5 eV'], e: 'Untuk E > V₀, pers. (3) umumnya memberi T < 1. Pantulan hanya hilang pada resonansi k′a = nπ.' },
    { q: 'Muon (207 mₑ) dan elektron memiliki E, V₀, dan a yang sama dengan E < V₀. Bagaimana T muon dibandingkan T elektron?', o: ['T muon jauh lebih kecil', 'T muon lebih besar karena partikel berat menembus lebih kuat', 'Keduanya sama karena energinya sama', 'T muon tepat nol'], e: 'κ ∝ √m, sehingga κ muon sekitar √207 ≈ 14 kali κ elektron dan e^(−2κa) jauh lebih kecil, tetapi tidak nol.' },
    { q: 'Saat menyambungkan solusi di tepi penghalang (x = 0 dan x = a), besaran apa yang harus kontinu?', o: ['ψ dan dψ/dx', 'Hanya ψ; turunannya boleh melompat', 'Energi kinetik partikel', 'ψ harus bernilai nol di kedua tepi'], e: 'Karena potensial berhingga, ψ dan turunannya harus kontinu. Keempat syarat ini menentukan r, C, D, dan t.' },
    { q: 'Pada setiap energi, berapa nilai T + R untuk penghalang persegi?', o: ['Tepat 1', 'Kurang dari 1 karena sebagian partikel tertahan di dalam penghalang', 'Kurang dari 1 karena sebagian energi hilang di dalam penghalang', 'Bergantung pada lebar penghalang'], e: 'Kekekalan peluang: setiap partikel datang pasti diteruskan atau dipantulkan, jadi T + R = 1 pada semua energi.' },
    { q: 'Elektron dengan E = 2 eV menumbuk penghalang V₀ = 4 eV selebar 0,3 nm. Nilai T paling dekat dengan…', o: ['5,0 %', '0 %', '40 %', '100 %'], e: 'κ = √((V₀−E)/0,0381) ≈ 7,25 nm⁻¹, jadi κa ≈ 2,17 dan T ≈ 5,0 %. Periksa di halaman Simulasi.' },
    { q: 'Untuk E > V₀, mengapa pada energi tertentu tidak ada pantulan sama sekali (T = 1)?', o: ['Karena k′a = nπ sehingga gelombang pantul dari kedua tepi saling meniadakan', 'Karena energinya sedikit di atas V₀ sehingga partikel tepat melewati puncak', 'Karena κa = nπ dengan E < V₀', 'Karena energi partikel jauh lebih besar daripada V₀'], e: 'Saat k′a = nπ, sin(k′a) = 0 dan pers. (3) memberi T = 1: interferensi destruktif gelombang pantul.' },
    { q: 'Pada E < V₀ dan lebar tetap, jika selisih (V₀ − E) dijadikan empat kali semula, κ menjadi…', o: ['Dua kali semula, sehingga T turun drastis', 'Empat kali semula, sehingga T turun empat kali', 'Tetap, karena E tidak berubah', 'Setengahnya, sehingga T naik'], e: 'κ = √(2m(V₀−E))/ħ ∝ √(V₀−E), jadi menjadi √4 = 2 kali. Karena T ≈ e^(−2κa), penurunannya eksponensial.' },
    { q: 'Untuk E < V₀ dan amplitudo gelombang datang 1, seperti apa |ψ|² di sebelah kanan penghalang (x > a)?', o: ['Konstan dan sama dengan T', 'Terus meluruh eksponensial', 'Nol', 'Berosilasi lebih besar daripada gelombang datang'], e: 'Di x > a hanya ada gelombang yang diteruskan, t·e^(ikx), sehingga |ψ|² = |t|² = T, konstan.' },
    { q: 'Data pada memori flash bertahan bertahun-tahun karena lapisan oksida (penghalang ~3 eV) dibuat setebal beberapa nm. Jika oksida ditipiskan, apa akibatnya?', o: ['Elektron lebih mudah menerowong keluar sehingga data lebih cepat hilang', 'Data lebih awet karena elektron lebih sulit lolos', 'Tidak berpengaruh karena energi elektron tetap', 'Elektron kehilangan energi lebih banyak di oksida'], e: 'T ∝ e^(−2κa): oksida lebih tipis memperbesar T, sehingga muatan di gerbang mengambang bocor lebih cepat.' },
    { q: 'Elektron (E = 3 eV, a = 0,4 nm). Saat tinggi V₀ dinaikkan dari 5 eV menjadi 6 eV, T turun dari 1,16 % menjadi sekitar 0,33 %. Mengapa T turun?', o: ['Karena κ ∝ √(V₀ − E) bertambah, sehingga faktor e^(−2κa) mengecil', 'Karena elektron harus “melompat” lebih tinggi sehingga energinya habis', 'Karena T sebanding dengan E/V₀ saja', 'Karena lebar penghalang ikut bertambah ketika V₀ dinaikkan'], e: 'V₀ − E naik dari 2 eV ke 3 eV, sehingga κ naik dengan faktor √1,5. Karena T bergantung eksponensial pada κa, kenaikan kecil κ menurunkan T beberapa kali lipat.' },
  ];
  const PACK = { Latihan: { name: 'A', items: QUIZ_A }, Pretes: { name: 'A', items: QUIZ_A }, Postes: { name: 'B', items: QUIZ_B } };
  const QUIZ = QUIZ_A;
  let quiz = null;
  function renderQuizStart() {
    $('quizBar').style.width = '0%';
    $('quizProg').textContent = QUIZ.length + ' soal';
    $('quizBody').innerHTML = `
      <p class="muted">Pilih mode. <b>Pretes</b> (paket A) dan <b>Postes</b> (paket B) berisi soal setara yang berbeda; kunci dan pembahasan tidak ditampilkan, dan skornya disimpan bersama kode responden. <b>Latihan</b> memakai paket A dengan pembahasan per soal, jadi kerjakan setelah pretes.</p>
      <div class="resp-row"><label for="quizCode">Kode responden</label><input id="quizCode" class="inp" placeholder="contoh: R07" maxlength="20" autocomplete="off" value="${esc(getCode())}"></div>
      <div class="mode-row">
        <button class="btn" data-mode="Latihan">Latihan</button>
        <button class="btn primary" data-mode="Pretes">Mulai Pretes</button>
        <button class="btn primary" data-mode="Postes">Mulai Postes</button>
      </div>
      <p class="muted small" id="quizWarn" aria-live="polite"></p>`;
    $('quizBody').querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
      const code = $('quizCode').value.trim(); setCode(code); syncCode();
      if (b.dataset.mode !== 'Latihan' && !code) { $('quizWarn').textContent = 'Isi kode responden terlebih dahulu untuk pretes atau postes.'; $('quizCode').focus(); return; }
      const prev = store.get('qtl-quiz', []).filter((h) => h.code === code && h.mode === b.dataset.mode).length;
      if (b.dataset.mode !== 'Latihan' && prev && !confirm(`Kode ${code} sudah pernah mengerjakan ${b.dataset.mode}. Hanya percobaan pertama yang dihitung. Tetap lanjutkan?`)) return;
      startQuiz(b.dataset.mode, code);
    }));
  }
  function startQuiz(mode, code) {
    quiz = {
      mode, code, pack: PACK[mode].name, i: 0, score: 0, t0: Date.now(), answers: [],
      items: shuffle(PACK[mode].items.map((q, idx) => ({ ...q, id: idx + 1, opts: shuffle(q.o.map((t, k) => ({ t, ok: k === 0 }))) }))),
    };
    renderQ();
  }
  function renderQ() {
    const Z = quiz, N = Z.items.length, body = $('quizBody');
    $('quizBar').style.width = (Z.i / N) * 100 + '%';
    if (Z.i >= N) return finishQuiz();
    const Q = Z.items[Z.i]; let done = false;
    $('quizProg').textContent = `${Z.mode} (paket ${Z.pack}) · Soal ${Z.i + 1} / ${N}` + (Z.mode === 'Latihan' ? ` · Skor ${Z.score}` : '');
    body.innerHTML = `<div class="qtext">${esc(Q.q)}</div><div class="opts" role="group">${Q.opts.map((o, k) => `<button class="opt" data-k="${k}">${'ABCD'[k]}. ${esc(o.t)}</button>`).join('')}</div><div id="qExp" aria-live="polite"></div><div class="quiz-nav"><button class="btn primary hidden" id="qNext">${Z.i + 1 < N ? 'Lanjut →' : 'Selesai'}</button></div>`;
    body.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
      if (done) return; done = true;
      const k = +b.dataset.k, ok = Q.opts[k].ok;
      if (ok) Z.score++;
      Z.answers.push({ id: Q.id, pick: Q.opts[k].t, ok });
      body.querySelectorAll('.opt').forEach((x) => { x.disabled = true; });
      if (Z.mode === 'Latihan') {
        body.querySelectorAll('.opt').forEach((x) => { if (Q.opts[+x.dataset.k].ok) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        $('qExp').innerHTML = `<div class="explain"><b>${ok ? 'Benar.' : 'Kurang tepat.'}</b> ${esc(Q.e)}</div>`;
      } else b.classList.add('picked');
      $('qNext').classList.remove('hidden'); $('qNext').focus();
      $('qNext').onclick = () => { Z.i++; renderQ(); };
    }));
  }
  function finishQuiz() {
    const Z = quiz, N = Z.items.length, pct = Math.round((Z.score / N) * 100), dur = Math.round((Date.now() - Z.t0) / 1000);
    $('quizBar').style.width = '100%'; $('quizProg').textContent = Z.mode + ' · selesai';
    if (Z.mode !== 'Latihan') {
      const hist = store.get('qtl-quiz', []);
      const attempt = hist.filter((h) => h.code === Z.code && h.mode === Z.mode).length + 1;
      hist.push({ time: new Date().toISOString(), code: Z.code, mode: Z.mode, pack: Z.pack, attempt, score: Z.score, total: N, dur, device: DEV.dev, browser: DEV.br, answers: Z.answers.map((a) => `S${a.id}:${a.ok ? 1 : 0}`).join(' ') });
      store.set('qtl-quiz', hist); store.set('qtl-dirty', true); renderHist();
    }
    const review = Z.items.map((Q, n) => {
      const a = Z.answers[n];
      return `<li class="${a.ok ? 'ok' : 'no'}"><b>${a.ok ? '✓' : '✗'} ${esc(Q.q)}</b><br><span class="muted small">Kunci: ${esc(Q.o[0])}</span><br><span class="small">${esc(Q.e)}</span></li>`;
    }).join('');
    $('quizBody').innerHTML = `<div class="score"><div class="big">${pct}</div><p>Benar ${Z.score} dari ${N} soal · ${Math.floor(dur / 60)} menit ${dur % 60} detik.${Z.mode !== 'Latihan' ? ' Skor tersimpan untuk kode <b>' + esc(Z.code) + '</b>.' : ''}</p><button class="btn primary" id="qRestart">Kembali ke pilihan mode</button></div>` +
      (Z.mode === 'Latihan' ? `<details class="review"><summary>Lihat pembahasan semua soal</summary><ol>${review}</ol></details>`
        : `<p class="note">Kunci dan pembahasan ${Z.mode.toLowerCase()} tidak ditampilkan agar hasil tes tetap sahih. Jangan lupa menekan <b>Unduh CSV</b> di bawah sebelum menutup halaman.</p>`);
    $('qRestart').onclick = renderQuizStart;
  }
  function renderHist() {
    const tb = $('quizHist').querySelector('tbody'), hist = store.get('qtl-quiz', []);
    tb.innerHTML = hist.length ? hist.slice().reverse().map((h) => `<tr><td>${new Date(h.time).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })}</td><td>${esc(h.code)}</td><td>${h.mode} ${h.pack ? '(' + h.pack + ')' : ''}${(h.attempt || 1) > 1 ? ' · percobaan ' + h.attempt : ''}</td><td>${h.score}/${h.total}</td><td>${Math.round(h.dur / 60)} mnt</td></tr>`).join('') : '<tr><td colspan="5" class="muted">Belum ada pretes atau postes yang tersimpan.</td></tr>';
  }
  $('btnQuizCSV').addEventListener('click', () => {
    const hist = forCode(store.get('qtl-quiz', []));
    download(fileName('kuis'), [['waktu', 'kode_responden', 'mode', 'paket', 'percobaan_ke', 'dihitung(1=percobaan_pertama)', 'skor', 'jumlah_soal', 'persen', 'durasi_detik', 'perangkat', 'peramban', 'jawaban_per_soal(1=benar)']]
      .concat(hist.map((h) => [h.time, h.code, h.mode, h.pack || 'A', h.attempt || 1, (h.attempt || 1) === 1 ? 1 : 0, h.score, h.total, Math.round(h.score / h.total * 100), h.dur, h.device, h.browser, h.answers])));
    store.set('qtl-dirty', false);
  });

  // ================= TUGAS TERSTRUKTUR =================
  const TASKS = [
    { id: 'TG1', title: 'Menentukan koefisien transmisi', prompt: 'Atur elektron dengan E = 3 eV, V₀ = 5 eV, dan a = 0,4 nm di halaman Simulasi. Berapa nilai T kuantum (dalam persen)?', type: 'num', unit: '%', check: (v) => Math.abs(v - 1.16) <= 0.05, key: '≈ 1,16 %', how: 'κ = √((V₀ − E)/0,0381) = √(2/0,0381) ≈ 7,25 nm⁻¹, jadi κa ≈ 2,90. Pers. (2): T = [1 + 25·sinh²(2,90)/(4·3·2)]⁻¹ ≈ 0,0116 = 1,16 %.' },
    { id: 'TG2', title: 'Menemukan energi resonansi pertama', prompt: 'Untuk elektron dengan V₀ = 5 eV dan a = 0,4 nm, tentukan energi E > V₀ terkecil yang memberi T = 100 %. Gunakan grafik T(E) di halaman Analisis, atau isian angka di samping penggeser energi.', type: 'num', unit: 'eV', check: (v) => Math.abs(v - 7.35) <= 0.1, key: '≈ 7,35 eV (k′a = π)', how: 'Resonansi pertama saat k′a = π: E = V₀ + 0,0381·(π/a)² = 5 + 0,0381·(π/0,4)² ≈ 7,35 eV.' },
    { id: 'TG3', title: 'Membandingkan elektron dan proton', prompt: 'Dengan E = 3 eV, V₀ = 5 eV, dan a = 0,4 nm, bandingkan T untuk elektron dan proton. Pernyataan mana yang benar?', type: 'choice',
      opts: ['T elektron jauh lebih besar daripada T proton', 'T proton lebih besar karena momentumnya lebih besar', 'Keduanya sama karena energinya sama', 'Keduanya tepat nol, sama seperti prediksi klasik'], key: 'T elektron ≈ 1,2 %, T proton ≈ 5×10⁻¹⁰⁶ %', how: 'κ ∝ √m: κ proton ≈ √1836 ≈ 43 kali κ elektron, sehingga κa ≈ 124 dan T ≈ e^(−248), sangat kecil tetapi bukan nol.' },
    { id: 'TG5', title: 'Prediksi–Amati–Jelaskan: pengaruh massa', prompt: 'Prediksi dulu dalam hati: bila elektron diganti muon (207 mₑ) pada E = 3 eV, V₀ = 5 eV, a = 0,4 nm, apa yang terjadi pada T? Lalu amati di halaman Simulasi (atau simpan kedua kondisi di panel Bandingkan Kondisi). Pilih penjelasan yang paling sesuai dengan hasil pengamatan.', type: 'choice',
      opts: ['T turun drastis (dari 1,16 % ke sekitar 10⁻³⁴ %) karena κ ∝ √m naik sekitar 14 kali, dan T bergantung eksponensial pada κa', 'T naik karena muon lebih berat sehingga lebih kuat menembus penghalang', 'T tidak berubah karena energi dan penghalangnya sama', 'T turun tepat 207 kali karena T sebanding dengan 1/m'], key: 'T muon ≈ 2,4×10⁻³⁴ %', how: 'κ = √(m(V₀ − E)/0,0381): untuk muon √207 ≈ 14,4 kali κ elektron, sehingga κa naik dari 2,90 menjadi sekitar 41,7 dan T ≈ 3,8·e^(−83,4), bukan sekadar 207 kali lebih kecil.' },
    { id: 'TG4', title: 'Penerapan: kepekaan arus STM', prompt: 'Pada STM, elektron menembus celah vakum dengan V₀ − E ≈ 4,5 eV. Hitung κ, lalu tentukan berapa kali arus berkurang bila celah bertambah 0,1 nm (arus ∝ T ∝ e^(−2κa)). Tuliskan faktor pengurangannya.', type: 'num', unit: 'kali', check: (v) => v >= 8 && v <= 10, key: '≈ 8,8 kali', how: 'κ = √(4,5/0,0381) ≈ 10,9 nm⁻¹. Faktor = e^(2κ·0,1) = e^(2,17) ≈ 8,8.' },
  ];
  const taskState = {}; // id -> {t0, tries}
  function syncCode() { const c = getCode(); if ($('respCode') && $('respCode').value !== c) $('respCode').value = c; const qc = $('quizCode'); if (qc && qc.value !== c) qc.value = c; }
  function renderTasks() {
    const res = store.get('qtl-task', []), code = getCode();
    const doneIds = new Set(res.filter((r) => r.code === code).map((r) => r.task));
    $('taskProg').textContent = `${[...doneIds].length} / ${TASKS.length} selesai`;
    $('taskList').innerHTML = TASKS.map((t, n) => {
      const mine = res.filter((r) => r.code === code && r.task === t.id).pop();
      const opts = t.type === 'choice' ? shuffle(t.opts.map((o, k) => ({ o, k }))) : null;
      return `<div class="task ${mine ? 'done' : ''}" data-id="${t.id}">
        <div class="task-head"><span class="tnum">${n + 1}</span><h4>${t.title}</h4>${mine ? `<span class="chip">${mine.correct ? '✓ benar' : '✗ belum tepat'} · ${mine.seconds} detik</span>` : ''}</div>
        <p>${t.prompt}</p>
        <div class="task-body" ${taskState[t.id] ? '' : 'hidden'}>
          ${t.type === 'num' ? `<div class="resp-row"><input class="inp" inputmode="decimal" placeholder="jawaban" aria-label="Jawaban ${t.title}"> <span>${t.unit}</span></div>`
            : `<div class="opts">${opts.map((x) => `<label class="opt-radio"><input type="radio" name="r${t.id}" value="${x.k}"> ${esc(x.o)}</label>`).join('')}</div>`}
          <button class="btn primary sm send">Kirim jawaban</button>
          <span class="tfeed small" aria-live="polite"></span>
        </div>
        <button class="btn sm start" ${taskState[t.id] ? 'hidden' : ''}>${mine ? 'Kerjakan ulang' : 'Mulai'}</button>
      </div>`;
    }).join('');
    $('taskList').querySelectorAll('.task').forEach((el) => {
      const t = TASKS.find((x) => x.id === el.dataset.id);
      el.querySelector('.start').addEventListener('click', () => {
        if (!getCode()) { $('respMsg').textContent = 'Isi kode responden terlebih dahulu.'; $('respCode').focus(); return; }
        taskState[t.id] = { t0: Date.now(), tries: 0 }; renderTasks();
        const inp = $('taskList').querySelector(`[data-id="${t.id}"] .inp, [data-id="${t.id}"] input[type=radio]`); if (inp) inp.focus();
      });
      const send = el.querySelector('.send');
      if (send) send.addEventListener('click', () => {
        const st = taskState[t.id]; st.tries++;
        let ans, ok;
        if (t.type === 'num') {
          const raw = el.querySelector('.inp').value.replace(',', '.').replace(/[^\d.\-eE]/g, '');
          const v = parseFloat(raw);
          if (!isFinite(v)) { el.querySelector('.tfeed').textContent = 'Masukkan angka.'; return; }
          ans = v; ok = t.check(v);
        } else {
          const r = el.querySelector('input[type=radio]:checked');
          if (!r) { el.querySelector('.tfeed').textContent = 'Pilih salah satu jawaban.'; return; }
          ans = t.opts[+r.value]; ok = +r.value === 0;
        }
        const seconds = Math.round((Date.now() - st.t0) / 1000);
        const res = store.get('qtl-task', []);
        const attempt = res.filter((r) => r.code === getCode() && r.task === t.id).length + 1;
        res.push({ attempt, time: new Date().toISOString(), code: getCode(), task: t.id, answer: ans, correct: ok, seconds, tries: st.tries, device: DEV.dev, browser: DEV.br, width: DEV.w });
        store.set('qtl-task', res); store.set('qtl-dirty', true);
        delete taskState[t.id];
        renderTasks();
        const fb = $('taskList').querySelector(`[data-id="${t.id}"]`);
        fb.insertAdjacentHTML('beforeend', `<div class="explain">${ok ? '<b>Tepat.</b>' : '<b>Belum tepat.</b>'} Jawaban acuan: ${t.key}.<br><span class="small">Langkah: ${t.how}</span></div>`);
      });
    });
  }
  $('respCode').addEventListener('input', (e) => { setCode(e.target.value); $('respMsg').textContent = ''; renderTasks(); });
  $('deviceInfo').textContent = `Perangkat: ${DEV.dev} · ${DEV.br} · lebar layar ${DEV.w} px`;
  $('btnTaskCSV').addEventListener('click', () => {
    const res = forCode(store.get('qtl-task', []));
    download(fileName('tugas'), [['waktu', 'kode_responden', 'tugas', 'percobaan_ke', 'dihitung(1=percobaan_pertama)', 'jawaban', 'benar(1/0)', 'waktu_detik', 'jumlah_kirim', 'perangkat', 'peramban', 'lebar_layar_px']]
      .concat(res.map((r) => [r.time, r.code, r.task, r.attempt || 1, (r.attempt || 1) === 1 ? 1 : 0, r.answer, r.correct ? 1 : 0, r.seconds, r.tries, r.device, r.browser, r.width])));
    store.set('qtl-dirty', false);
  });
  $('btnTaskClear').addEventListener('click', () => {
    if (!confirm('Hapus semua hasil tugas dan kuis yang tersimpan di peramban ini? Unduh CSV terlebih dahulu bila diperlukan.')) return;
    store.set('qtl-task', []); store.set('qtl-quiz', []); store.set('qtl-dirty', false); renderTasks(); renderHist();
  });

  // ================= CATATAN PEMBARUAN =================
  const dlg = $('changelog');
  const openCL = () => { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); store.set('qtl-seen-ver', VERSION); $('toast').hidden = true; };
  $('verBtn').addEventListener('click', openCL);
  $('toastOpen').addEventListener('click', openCL);
  $('clClose').addEventListener('click', () => dlg.close ? dlg.close() : dlg.removeAttribute('open'));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  $('toastClose').addEventListener('click', () => { $('toast').hidden = true; store.set('qtl-seen-ver', VERSION); });
  if (store.get('qtl-seen-ver', '') !== VERSION) setTimeout(() => { $('toast').hidden = false; setTimeout(() => { $('toast').hidden = true; }, 10000); }, 1200);

  // init
  syncCode(); renderQuizStart(); renderHist(); renderTasks();
})();
