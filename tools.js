/* İnternetHarita ortak araç kodu: hız ihtiyacı, fiber dilekçesi, THH dilekçesi, VDSL analizi, cayma bedeli.
   rehber.html, harita.html ve tekil araç sayfaları bu dosyayı kullanır (HTML onclick'leri global fonksiyonlara bağlı).
   Her fonksiyon ilgili öğeler sayfada yoksa sessizce çıkar. Formlara girilen hiçbir veri saklanmaz/gönderilmez. */

function ihEl(id) { return document.getElementById(id); }
function ihVal(id, def) { var el = ihEl(id); return ((el && el.value) || def || '').trim(); }

/* ---------- Ortak: panoya kopyalama ve yazdırma ---------- */
function ihMarkCopied(btn) {
  if (typeof showToast === 'function') showToast('📋 Dilekçe metni panoya kopyalandı!', 'ok');
  if (!btn) return;
  if (!btn.dataset.origText) btn.dataset.origText = btn.textContent;
  if (btn._copyTimer) clearTimeout(btn._copyTimer);
  btn.textContent = 'Kopyalandı! ✓';
  btn._copyTimer = setTimeout(function () { btn.textContent = btn.dataset.origText; btn._copyTimer = null; }, 2000);
}

function ihFallbackCopy(text, btn) {
  var ok = false;
  var ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.focus(); ta.select();
  try { ok = document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
  if (ok) ihMarkCopied(btn);
  else if (typeof showToast === 'function') showToast('Metin kopyalanamadı, lütfen metni seçip kopyalayın.', 'warn');
}

function ihCopyText(text, btn) {
  // onclick="fn()" ile çağrıldığında butonu tıklama olayından bul
  if (!btn && window.event) {
    var t = window.event.currentTarget || window.event.target;
    btn = (t && t.closest) ? t.closest('button') : null;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () { ihMarkCopied(btn); })
      .catch(function () { ihFallbackCopy(text, btn); });
  } else {
    ihFallbackCopy(text, btn);
  }
}

function ihPrintText(title, text, extraHtml, fontSize) {
  var win = window.open('', '_blank', 'width=800,height=900');
  if (!win) {
    var msg = 'Açılır pencere engellendi. Lütfen açılır pencerelere izin verin veya metni kopyalayın.';
    if (typeof showToast === 'function') showToast(msg, 'warn'); else alert(msg);
    return;
  }
  var safe = (text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  win.document.write(
    '<!DOCTYPE html><html lang="tr"><head><meta charset="UTF-8"><title>' + title + '</title>' +
    '<style>body{font-family:"Times New Roman",serif;padding:40px 50px;color:#000;line-height:1.65;font-size:' + (fontSize || '12pt') + ';}pre{white-space:pre-wrap;font-family:inherit;margin:0;}table{width:100%;border-collapse:collapse;margin-top:24px;font-size:10.5pt;}th,td{border:1px solid #333;padding:8px;text-align:left;}</style></head><body>' +
    '<pre>' + safe + '</pre>' + (extraHtml || '') +
    '<script>window.onload=function(){window.print();};<\/script></body></html>'
  );
  win.document.close();
}

/* ---------- Hız ihtiyacı hesaplayıcı ---------- */
var _calcHousehold = 2;

function setCalcHousehold(num) {
  _calcHousehold = num;
  document.querySelectorAll('.calc-hh-btn').forEach(function (btn) {
    var isAct = parseInt(btn.getAttribute('data-hh'), 10) === num;
    btn.classList.toggle('active', isAct);
    btn.setAttribute('aria-pressed', String(isAct));
  });
  updateSpeedCalculator();
}

function toggleCalcActivity(btn) {
  if (!btn) return;
  var isAct = btn.classList.toggle('active');
  btn.setAttribute('aria-pressed', String(isAct));
  updateSpeedCalculator();
}

function updateSpeedCalculator() {
  var dlEl = ihEl('calcRecDL');
  if (!dlEl) return;
  var acts = [];
  document.querySelectorAll('#calcActivities .calc-chip.active').forEach(function (el) {
    acts.push(el.getAttribute('data-act'));
  });
  var has = function (a) { return acts.indexOf(a) !== -1; };

  var hh = _calcHousehold;
  var baseDL = hh === 1 ? 25 : hh === 2 ? 40 : hh === 4 ? 75 : 120;
  var baseUL = hh === 1 ? 5 : hh === 2 ? 8 : hh === 4 ? 15 : 25;
  var maxPing = 35;

  if (has('stream4k')) baseDL += (hh >= 4 ? 50 : 25);
  if (has('gaming')) { baseDL += 25; baseUL += 5; maxPing = Math.min(maxPing, 18); }
  if (has('remoteWork')) { baseDL += 20; baseUL += 10; maxPing = Math.min(maxPing, 25); }
  if (has('cloudBackup')) { baseDL += 60; baseUL += 20; }
  if (has('liveStream')) { baseDL += 35; baseUL += 25; maxPing = Math.min(maxPing, 15); }
  if (has('smartHome')) { baseDL += 15; baseUL += 10; }

  // Türkiye paket kademelerine yuvarla
  var tiers = [24, 35, 50, 100, 200, 500, 1000];
  var recDL = 1000;
  for (var i = 0; i < tiers.length; i++) {
    if (tiers[i] >= baseDL) { recDL = tiers[i]; break; }
  }
  var recUL = Math.max(5, Math.ceil(baseUL / 5) * 5);
  var techLabel = recDL >= 200 || recUL >= 25 || maxPing <= 15
    ? '🟢 Önerilen: Eve Kadar Fiber (FTTH)'
    : recDL >= 100 ? '🟢 Önerilen: Fiber (FTTH) / İyi VDSL2' : '🔵 Önerilen: VDSL2 / Fiber / Kablonet';
  var hhLabel = hh === 1 ? '1 kişilik kullanımda' : hh === 2 ? '2–3 kişilik hanede' : hh === 4 ? '4–5 kişilik hanede' : '6+ kişilik yoğun kullanımda';

  dlEl.textContent = recDL + ' Mbps';
  var sumEl = ihEl('calcRecSummary'), ulEl = ihEl('calcRecUL'), pingEl = ihEl('calcRecPing'), techEl = ihEl('calcRecTech');
  if (sumEl) sumEl.innerHTML = hhLabel + ' seçilen aktivitelerin aynı anda kesintisiz yürütülmesi ve gecikme artışı (bufferbloat) yaşanmaması için en az <b>' + recDL + ' Mbps</b> indirme ve <b>' + recUL + ' Mbps</b> yükleme hızı önerilir.';
  if (ulEl) ulEl.textContent = '↑ Min. ' + recUL + ' Mbps Upload';
  if (pingEl) pingEl.textContent = '⚡ Maks. ' + maxPing + ' ms Ping';
  if (techEl) techEl.textContent = techLabel;
}

/* ---------- Fiber talep dilekçesi ---------- */
function updateFiberPetition() {
  var preview = ihEl('petitionPreviewText');
  if (!preview) return;
  var kurum = ihVal('petKurum', 'Türk Telekomünikasyon A.Ş. İl / Bölge Müdürlüğü');
  var il = ihVal('petIl', '[İL ADI]');
  var ilce = ihVal('petIlce', '[İLÇE ADI]');
  var mah = ihVal('petMahalle', '[MAHALLE ADI]');
  var sokak = ihVal('petSokak', '[CADDE / SOKAK VE BİNA NO]');
  var bina = ihVal('petBinaAdi', '[APARTMAN / SİTE ADI]');
  var mevcut = ihVal('petMevcut', 'eski bakır VDSL/ADSL altyapısı');
  var today = new Date().toLocaleDateString('tr-TR');
  var up = function (s) { return s.toLocaleUpperCase('tr-TR'); };

  preview.textContent =
    'T.C.\n' + up(kurum) + 'NE\n' + '(' + up(il) + ' / ' + up(ilce) + ')\n\n' +
    'KONU: ' + mah + ' ' + sokak + ' (' + bina + ') Adresi İçin Fiber İnternet (FTTH) Altyapı Dönüşüm ve Yatırım Talebi\n' +
    'TARİH: ' + today + '\n\n' +
    'Sayın Yetkili,\n\n' +
    il + ' ili, ' + ilce + ' ilçesi, ' + mah + ', ' + sokak + ' adresinde bulunan ' + bina + ' sakinleri ve malikleri olarak; binamızda halihazırda yaşanan ' + mevcut + ' nedeniyle uzaktan çalışma, çevrimiçi eğitim ve günlük yüksek hızlı internet ihtiyaçlarımızı karşılamakta ciddi mağduriyet yaşamaktayız.\n\n' +
    'Bölgemizdeki çevre sokaklarda yüksek hızlı fiber internet altyapısı bulunmasına karşın binamızda eve kadar fiber (FTTH / GPON) sonlandırma kutusu bulunmamaktadır. Binamızdaki daire sakinleri olarak yüksek hızlı fiber internet aboneliğine geçiş yapmaya hazır olduğumuzu ve bina içi kablo geçiş/montaj işlemlerine tam muvafakat verdiğimizi beyan ederiz.\n\n' +
    'Adı geçen adresimizin fiber optik altyapı yatırım ve dönüşüm planına dahil edilerek binamıza fiber internet altyapısının tesis edilmesi hususunda gereğini arz ederiz.\n\n' +
    'Saygılarımızla,\n' + bina + ' Sakinleri / Yönetimi\n\n' +
    'ADRES: ' + mah + ' ' + sokak + ' ' + bina + ' ' + ilce + ' / ' + il + '\n' +
    'EKLER: Bina Sakinleri İmza Çizelgesi (Ad-Soyad, Daire No, İletişim, İmza)';
}

function copyFiberPetition(btn) {
  var preview = ihEl('petitionPreviewText');
  if (!preview) return;
  if (!preview.textContent) updateFiberPetition();
  ihCopyText(preview.textContent, btn);
}

function printFiberPetition() {
  var preview = ihEl('petitionPreviewText');
  if (!preview) return;
  if (!preview.textContent) updateFiberPetition();
  var rows = '';
  for (var i = 1; i <= 8; i++) rows += '<tr><td>' + i + '</td><td></td><td></td><td></td></tr>';
  ihPrintText('Fiber Altyapı Talep Dilekçesi', preview.textContent,
    '<table><thead><tr><th>Daire No</th><th>Ad Soyad</th><th>Telefon</th><th>İmza</th></tr></thead><tbody>' + rows + '</tbody></table>');
}

/* ---------- Tüketici Hakem Heyeti (cayma bedeli) itiraz dilekçesi ---------- */
function updateThhPetition() {
  var preview = ihEl('thhPetitionPreview');
  if (!preview) return;
  var heyet = ihVal('thhHeyet', '[İLÇE ADI] KAYMAKAMLIĞI').toLocaleUpperCase('tr-TR');
  var op = ihVal('thhOperator', 'İnternet Servis Sağlayıcı İşletmeci');
  var adSoyad = ihVal('thhAdSoyad', '[ADINIZ SOYADINIZ]');
  var tc = ihVal('thhTc', '').replace(/\D/g, ''); // isteğe bağlı; boşsa satır hiç yazılmaz
  var aboneNo = ihVal('thhAboneNo', '[ABONE / HİZMET NUMARANIZ]');
  var tutar = ihVal('thhTutar', '[YANSITILAN CAYMA BEDELİ]');
  var gerekce = ihVal('thhGerekce', '1_yil');
  var today = new Date().toLocaleDateString('tr-TR');

  var gerekceMetni;
  if (gerekce === '1_yil') {
    gerekceMetni =
      '3. 6502 sayılı Tüketicinin Korunması Hakkında Kanun\'un 52. maddesinin 4. fıkrası; "Tüketici, süresi bir yıldan daha uzun olan belirli süreli abonelik sözleşmesini herhangi bir gerekçe göstermeksizin ve cezai şart ödemeksizin istediği zaman feshetme hakkına sahiptir" amir hükmünü içermektedir.\n' +
      '4. Sözleşmem 1 yılı (12 ayı) aşmış bulunmakta olup işletmeci firmanın "indirim geri alımı" adı altında talep ettiği bedel, emsal Yargıtay ve Tüketici Mahkemesi içtihatları doğrultusunda açık bir cezai şarttır ve 1 yılı aşan sözleşmelerde tüketiciden tahsil edilmesi kanunen yasaktır.';
  } else if (gerekce === 'lehe_tutar') {
    gerekceMetni =
      '3. Abonelik Sözleşmeleri Yönetmeliği\'nin 22. maddesinin 1. fıkrası uyarınca; taahhütlü aboneliklerin süresinden önce feshedilmesi durumunda tüketiciden talep edilebilecek azami bedel, sağlanan indirimlerin toplamı ile taahhüdün kalan süresinde ödenecek aylık ücretler toplamından HANGİSİ TÜKETİCİ LEHİNE İSE (HANGİSİ DAHA DÜŞÜKSE) sadece o tutarla sınırlandırılmak zorundadır.\n' +
      '4. Şikayet edilen işletmeci kanunun amir hükmüne aykırı hareket ederek aleyhime olan fahiş tutarı yansıtmış, tüketici lehine olan düşük bedel kuralını kasten uygulamayarak haksız kazanç temin etmeye çalışmıştır.';
  } else {
    gerekceMetni =
      '3. Aboneliğim süresince taahhüt edilen internet hızı ve kesintisiz bağlantı kalitesi işletmeci firma tarafından sağlanamamış, sürekli bağlantı kopmaları ve hız düşüklükleri yaşanmıştır. Arıza kayıtları oluşturulmasına rağmen ayıplı hizmet giderilmemiştir.\n' +
      '4. 6502 sayılı Kanun\'un 13. ve 15. maddeleri gereğince taahhüt edilen nitelikleri taşımayan ayıplı hizmet nedeniyle sözleşmeyi haklı nedenle feshetme hakkım doğmuş olup, kusurlu hizmet veren işletmecinin tarafıma herhangi bir cayma bedeli veya cezai şart yansıtma hakkı bulunmamaktadır.';
  }

  preview.textContent =
    '                                                        TARİH: ' + today + '\n\n' +
    'T.C.\n' + heyet + ' TÜKETİCİ HAKEM HEYETİ BAŞKANLIĞI\'NA\n\n' +
    'ŞİKAYET EDEN (TÜKETİCİ) :\n' +
    'Adı Soyadı       : ' + adSoyad + '\n' +
    (tc ? 'T.C. Kimlik No   : ' + tc + '\n' : '') +
    'Hizmet / Abone No: ' + aboneNo + '\n\n' +
    'ŞİKAYET EDİLEN (FİRMA)  :\n' +
    'Unvanı           : ' + op + '\n\n' +
    'ŞİKAYET KONUSU   : Abonelik feshi neticesinde tahakkuk ettirilen ' + tutar + ' TL tutarındaki haksız taahhüt cayma bedelinin / cezai şart faturasının İPTALİ (ödenmiş ise yasal faiziyle İADESİ) talebidir.\n\n' +
    'AÇIKLAMALAR      :\n' +
    '1. Şikayet edilen işletmeci firma ile akdetmiş olduğum ev/iş internet aboneliğimi ilgili mevzuat hükümleri uyarınca feshetmiş bulunmaktayım.\n' +
    '2. Fesih işlemi sonrasında tarafıma hukuka ve hakkaniyete aykırı biçimde ' + tutar + ' TL tutarında fahiş bir taahhüt cayma bedeli fatura edilmiştir.\n' +
    gerekceMetni + '\n' +
    '5. İşletmeci müşteri hizmetleri nezdinde yapılan şifahi itirazlarım sonuçsuz kalmış, haksız fatura tahsil edilmek istenmiştir.\n\n' +
    'HUKUKİ DELİLLER  : Abonelik sözleşmesi, fesih talebi/bildirimi, haksız fatura sureti, ödeme dekontu (ödenmişse) ve emsal Hakem Heyeti kararları.\n\n' +
    'HUKUKİ SEBEPLER  : 6502 Sayılı Tüketicinin Korunması Hakkında Kanun (Md. 13, 15, 52/4), Abonelik Sözleşmeleri Yönetmeliği (Md. 22) ve ilgili mevzuat.\n\n' +
    'NETİCE VE TALEP  : Yukarıda arz ve izah edilen yasal gerekçeler doğrultusunda;\n' +
    'Şahsıma haksız ve hukuka aykırı olarak tahakkuk ettirilen ' + tutar + ' TL tutarındaki fatura bedelinin İPTALİNE (ödenmiş ise ödeme tarihinden itibaren işletilecek yasal faiziyle birlikte tarafıma İADESİNE) karar verilmesini saygılarımla arz ve talep ederim.\n\n' +
    '                                                      ŞİKAYET EDEN (TÜKETİCİ)\n' +
    '                                                      ' + adSoyad + '\n' +
    '                                                      İmza: .........................';
}

function copyThhDilekce(btn) {
  var preview = ihEl('thhPetitionPreview');
  if (!preview) return;
  if (!preview.textContent) updateThhPetition();
  ihCopyText(preview.textContent, btn);
}

function printThhDilekce() {
  var preview = ihEl('thhPetitionPreview');
  if (!preview) return;
  if (!preview.textContent) updateThhPetition();
  ihPrintText('Tüketici Hakem Heyeti İtiraz Dilekçesi', preview.textContent, '', '11pt');
}

/* ---------- VDSL hat analizi ---------- */
function analyzeVdslLine() {
  var resBox = ihEl('vdslAnalysisResult');
  if (!resBox) return;
  var snr = parseFloat(ihVal('inputSnr'));
  var att = parseFloat(ihVal('inputAtt'));
  var speed = parseFloat(ihVal('inputSpeed')) || 0;
  resBox.style.display = 'block';

  if (isNaN(snr) || isNaN(att) || snr < 0 || att < 0) {
    resBox.innerHTML = '<span style="color:var(--danger);font-weight:600;">⚠️ Lütfen 0 veya daha büyük geçerli bir SNR ve Hat Zayıflaması değeri girin.</span>';
    return;
  }

  var estMeters = Math.max(30, Math.round((att / 13.8) * 1000));
  // Eşikler vdsl-hat-analizi.html referans tablosuyla aynı olmalı
  var snrStatus, snrColor;
  if (snr < 6) { snrStatus = 'Kritik Riskli (Hattınız sık sık kopar, modem senkronizasyon kaybeder)'; snrColor = 'var(--danger)'; }
  else if (snr <= 10) { snrStatus = 'Sınırda (Hassas hat, akşam yoğunluğunda veya yağışlı havalarda kopabilir)'; snrColor = 'var(--warn)'; }
  else if (snr <= 15) { snrStatus = 'İyi & Stabil (Kopmasız, sağlıklı standart VDSL sinyali)'; snrColor = 'var(--success)'; }
  else { snrStatus = 'Mükemmel (Çok yüksek sinyal payı, sıfır parazit)'; snrColor = 'var(--accent)'; }

  var maxRecSpeed = att > 30 ? 24 : att > 20 ? 35 : att > 14 ? 50 : att > 9 ? 75 : 100;
  var speedNote = '';
  if (speed > 0) {
    speedNote = speed > maxRecSpeed
      ? '<div style="margin-top:10px;padding:10px 12px;background:rgba(239,68,68,0.1);border-left:3px solid var(--danger);border-radius:6px;font-size:12px;color:var(--text);line-height:1.5;">' +
        '<strong style="color:var(--danger);">⚠️ Aşırı Hız Uyarısı:</strong> Tanımlı hızınız (' + speed + ' Mbps), hattınızın zayıflamasına göre önerilen kararlı hız sınırının (' + maxRecSpeed + ' Mbps) üzerinde. Yaşadığınız kopmaların ana sebebi modeme aşırı hız zorlanması olabilir. Profilinizi ' + maxRecSpeed + ' Mbps\'ye sabitleterek kopmaları azaltabilirsiniz.</div>'
      : '<div style="margin-top:10px;padding:10px 12px;background:rgba(34,197,94,0.1);border-left:3px solid var(--success);border-radius:6px;font-size:12px;color:var(--text);line-height:1.5;">' +
        '<strong style="color:var(--success);">✅ Hız Uyumu:</strong> Tanımlı hızınız (' + speed + ' Mbps) hattınızın fiziksel kapasitesi ve saha dolabı mesafesiyle uyumlu.</div>';
  }

  var card = function (label, valueHtml) {
    return '<div style="background:var(--surface);padding:10px 12px;border-radius:8px;border:1px solid var(--border);">' +
      '<div style="font-size:11px;color:var(--text3);font-weight:700;">' + label + '</div>' + valueHtml + '</div>';
  };
  resBox.innerHTML =
    '<div style="font-size:14px;font-weight:700;margin-bottom:10px;color:var(--text);">🔬 Hat Değerlendirme Raporu</div>' +
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;font-size:12.5px;">' +
      card('SNR MARGIN DURUMU', '<div style="font-weight:700;color:' + snrColor + ';margin-top:3px;">' + snr + ' dB — ' + snrStatus + '</div>') +
      card('TAHMİNİ SAHA DOLABI MESAFESİ', '<div style="font-weight:700;color:var(--accent);margin-top:3px;">~' + estMeters + ' Metre (Zayıflama: ' + att + ' dB)</div>') +
      card('ÖNERİLEN STABİL HIZ SINIRI', '<div style="font-weight:700;color:var(--text);margin-top:3px;">Maks. ' + maxRecSpeed + ' Mbps</div>') +
    '</div>' + speedNote;
}

/* ---------- Cayma bedeli hesaplayıcı ---------- */
function onTaahhutChange() {
  var len = parseInt(ihVal('calcCommitmentLength'), 10);
  var usedInput = ihEl('calcUsedMonths');
  if (usedInput && len) {
    usedInput.max = len;
    if (parseInt(usedInput.value, 10) > len) usedInput.value = len;
  }
}

function calculateCaymaBedeli() {
  var resBox = ihEl('caymaResultBox');
  if (!resBox) return;
  var totalMonths = parseInt(ihVal('calcCommitmentLength'), 10) || 24;
  var usedMonths = parseInt(ihVal('calcUsedMonths'), 10) || 0;
  var paidPrice = parseFloat(ihVal('calcPaidPrice')) || 0;
  var normalPrice = parseFloat(ihVal('calcNormalPrice')) || 0;
  var deviceFee = Math.max(0, parseFloat(ihVal('calcDeviceFee')) || 0);
  // Kayan nokta artıklarını (49.90999…) önlemek için tutarlar kuruşa yuvarlanır
  var kurus = function (v) { return Math.round(v * 100) / 100; };
  var tl = function (v) { return v.toLocaleString('tr-TR', { maximumFractionDigits: 2 }); };
  var warn = function (msg, color) {
    resBox.style.display = 'block';
    resBox.innerHTML = '<span style="color:' + (color || 'var(--danger)') + ';font-weight:600;">⚠️ ' + msg + '</span>';
  };

  if (usedMonths < 1 || usedMonths > totalMonths) return warn('Lütfen kullanılan ay sayısını 1 ile ' + totalMonths + ' arasında girin.');
  if (paidPrice <= 0 || normalPrice <= 0) return warn('Lütfen ödediğiniz fatura tutarını ve paketinizin indirimsiz (liste) fiyatını girin.');
  if (paidPrice > normalPrice) return warn('İndirimli ödediğiniz fatura tutarı (' + tl(paidPrice) + ' TL), indirimsiz liste fiyatından (' + tl(normalPrice) + ' TL) yüksek olamaz. Lütfen iki tutarı kontrol edin.', 'var(--warn)');

  var remainingMonths = totalMonths - usedMonths;
  var monthlyDiscount = kurus(Math.max(0, normalPrice - paidPrice));
  var totalBenefit = kurus((usedMonths * monthlyDiscount) + deviceFee);
  var totalRemaining = kurus(remainingMonths * paidPrice);
  var legalMaxFee = Math.min(totalBenefit, totalRemaining);
  var advantageRule = (totalBenefit < totalRemaining) ? 'Yararlanılan İndirimler Toplamı' : 'Kalan Faturalar Toplamı';

  var alert12 = '';
  if (totalMonths > 12 && usedMonths >= 12) {
    alert12 =
      '<div style="margin-top:14px;padding:12px 14px;background:rgba(34,197,94,0.12);border:1px solid rgba(34,197,94,0.3);border-radius:8px;color:var(--text);font-size:12.5px;line-height:1.6;">' +
        '<strong style="color:var(--success);">🛡️ 1 Yılı Aşan Taahhüt Hakkınız (6502 SK. Md. 52/4):</strong> ' +
        'Taahhüdünüz 12 aydan uzun (' + totalMonths + ' ay) ve siz halihazırda <strong>' + usedMonths + '. ayınızı doldurmuş</strong> durumdasınız. Kanun gereğince 1 yıldan uzun sözleşmelerde tüketici <u>herhangi bir cezai şart ve cayma bedeli ödemeksizin</u> sözleşmeyi feshetme hakkına sahiptir; operatör cayma bedeli yansıtırsa aşağıdaki dilekçeyle Tüketici Hakem Heyeti\'ne itiraz edebilirsiniz.' +
        '<div style="margin-top:6px;font-size:11px;color:var(--text2);opacity:0.9;">⚠️ <em>Not: Emsal kararlar bağlayıcı kanun hükmü olmayıp heyetlere göre farklılık gösterebilir; somut uyuşmazlıklarda tüketici kanunu ve yönetmelik hükümleri esastır.</em></div>' +
      '</div>';
  }

  var option = function (title, amount, detail, isChosen) {
    return '<div style="background:var(--surface);padding:12px;border-radius:8px;border:1px solid ' + (isChosen ? 'var(--accent)' : 'var(--border)') + ';">' +
      '<div style="font-size:11px;color:var(--text3);font-weight:700;">' + title + '</div>' +
      '<div style="font-size:18px;font-weight:800;color:' + (isChosen ? 'var(--accent)' : 'var(--text2)') + ';margin:4px 0;">' + tl(amount) + ' TL</div>' +
      '<div style="font-size:11.5px;color:var(--text2);">' + detail + '</div>' +
      (isChosen ? '<div style="margin-top:6px;font-size:11px;color:var(--accent);font-weight:700;">✓ Tüketici Lehine (Uygulanacak)</div>' : '') +
    '</div>';
  };

  resBox.style.display = 'block';
  resBox.innerHTML =
    '<div style="font-size:15px;font-weight:800;color:var(--text);margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">' +
      '<span>Yasal Hesaplama Özeti</span>' +
      '<span class="badge" style="background:rgba(34,197,94,0.15);color:var(--success);font-size:12px;border:1px solid rgba(34,197,94,0.3);padding:4px 10px;">Yasal Üst Tavan: ' + tl(legalMaxFee) + ' TL</span>' +
    '</div>' +
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;font-size:13px;margin-bottom:12px;">' +
      option('1. SEÇENEK: YARARLANILAN İNDİRİMLER', totalBenefit,
        usedMonths + ' ay × ' + tl(monthlyDiscount) + ' TL indirim' + (deviceFee > 0 ? ' + ' + tl(deviceFee) + ' TL cihaz/kurulum' : ''),
        totalBenefit === legalMaxFee) +
      option('2. SEÇENEK: KALAN AYLARIN FATURALARI', totalRemaining,
        remainingMonths + ' ay × ' + tl(paidPrice) + ' TL aylık fatura',
        totalRemaining === legalMaxFee && totalBenefit !== legalMaxFee) +
    '</div>' +
    '<div style="font-size:12.5px;color:var(--text2);line-height:1.5;background:var(--surface);padding:12px;border-radius:8px;border:1px solid var(--border);">' +
      '📌 <strong>Hukuki Sonuç:</strong> Abonelik Sözleşmeleri Yönetmeliği Md. 22 gereği operatörün sizden talep edebileceği yasal azami cayma bedeli <strong>' + tl(legalMaxFee) + ' TL</strong> tutarıdır (' + advantageRule + '). Operatör bu tutarın üzerinde fatura çıkarırsa aradaki fark için Tüketici Hakem Heyeti\'ne başvurabilirsiniz.' +
    '</div>' + alert12;
}

/* ---------- Otomatik başlangıç: sayfada bulunan önizlemeleri doldur ---------- */
(function () {
  function init() { updateSpeedCalculator(); updateFiberPetition(); updateThhPetition(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
