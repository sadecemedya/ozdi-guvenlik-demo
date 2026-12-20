const WA = "905452606555";
const wa = (metin) => `https://wa.me/${WA}?text=${encodeURIComponent(metin)}`;

/* menü */
const baslik = document.getElementById("baslik");
const menuAc = document.getElementById("menuAc");
menuAc.addEventListener("click", () => {
  const acik = baslik.classList.toggle("menu-acik");
  menuAc.setAttribute("aria-expanded", acik);
});
document.querySelectorAll("#menu a").forEach((a) =>
  a.addEventListener("click", () => {
    baslik.classList.remove("menu-acik");
    menuAc.setAttribute("aria-expanded", false);
  })
);

/* eğitim verisi */
const TEMEL_BELGE = ["Kimlik fotokopisi", "3 adet biyometrik fotoğraf", "Diploma veya mezuniyet belgesi fotokopisi", "“Silahlı/Silahsız Özel Güvenlik Olur” sağlık kurulu raporu"];
const KART = "Özel güvenlik görevlisi (ÖGG) kartı veya sertifikası";
const EGITIMLER = [
  { id: "silahli", ad: "Silahlı temel eğitim", baslik: "Silahlı Özel Güvenlik Eğitimi",
    metin: "Silah taşıyarak görev yapmak isteyenler için temel eğitim. Güvenlik hukuku, kriz yönetimi ve uygulamalı atış eğitiminin ardından yazılı ve atış sınavına girersiniz.",
    kim: "22 yaş üstü, en az lise mezunu", sinav: "Yazılı sınav + atış", belge: TEMEL_BELGE,
    link: "https://ozdiguvenlik.com/silahli-ozel-guvenlik-kurs-basvurusu/" },
  { id: "silahsiz", ad: "Silahsız temel eğitim", baslik: "Silahsız Özel Güvenlik Eğitimi",
    metin: "AVM, hastane, site ve organizasyonlarda silahsız görev yapmak için temel eğitim. Kursu tamamlayıp yazılı sınavı geçtiğinizde silahsız sertifika alırsınız.",
    kim: "19 yaş üstü, en az ortaokul mezunu", sinav: "Yazılı sınav", belge: TEMEL_BELGE,
    link: "https://ozdiguvenlik.com/silahsiz-ozel-guvenlik-kurs-basvurusu/" },
  { id: "silahli-yenileme", ad: "Silahlı yenileme", baslik: "Silahlı Özel Güvenlik Yenileme Eğitimi",
    metin: "Silahlı sertifikasının süresi dolan ya da dolmak üzere olan görevliler için. Mevzuat ve atış becerileri güncellenir, sertifikanız yenilenir.",
    kim: "Silahlı sertifika sahipleri", sinav: "Yazılı sınav + atış", belge: [...TEMEL_BELGE.slice(0, 3), KART, TEMEL_BELGE[3]],
    link: "https://ozdiguvenlik.com/silahli-ozel-guvenlik-yenileme-egitimi/" },
  { id: "silahsiz-yenileme", ad: "Silahsız yenileme", baslik: "Silahsız Özel Güvenlik Yenileme Eğitimi",
    metin: "Silahsız sertifikasının süresi dolan görevliler için yenileme programı. Görevinize kesintisiz devam edebilmeniz için sertifikanızı zamanında yenileyin.",
    kim: "Silahsız sertifika sahipleri", sinav: "Yazılı sınav", belge: [...TEMEL_BELGE.slice(0, 3), KART, TEMEL_BELGE[3]],
    link: "https://ozdiguvenlik.com/silahsiz-ozel-guvenlik-yenileme-egitimi/" },
  { id: "gecis", ad: "Silahsızdan silahlıya", baslik: "Silahsızdan Silahlıya Geçiş Fark Eğitimi",
    metin: "Silahsız sertifikası olup silahlı görev almak isteyenler için fark eğitimi. Silah kullanımı, güvenliği ve silahlı müdahale prosedürleri işlenir; atış sınavıyla tamamlanır.",
    kim: "Silahsız sertifika sahipleri", sinav: "Yazılı sınav + atış", belge: [...TEMEL_BELGE.slice(0, 3), KART, TEMEL_BELGE[3]],
    link: "https://ozdiguvenlik.com/silahsizdan-silahliya-gecis-egitimi/" },
];

const sekme = document.getElementById("egitimSekme");
const detay = document.getElementById("egitimDetay");
function egitimGoster(id) {
  const e = EGITIMLER.find((x) => x.id === id);
  sekme.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b.dataset.id === id));
  detay.innerHTML = `
    <div>
      <h3>${e.baslik}</h3>
      <p>${e.metin}</p>
      <dl class="egitim-ozet">
        <div><dt>Kimler için</dt><dd>${e.kim}</dd></div>
        <div><dt>Sınav</dt><dd>${e.sinav}</dd></div>
      </dl>
    </div>
    <div class="egitim-belge">
      <h4>Gerekli belgeler</h4>
      <ul>${e.belge.map((b) => `<li>${b}</li>`).join("")}</ul>
      <div class="cta-btnlar">
        <a class="btn btn-kirmizi" href="${wa(`Merhaba, ${e.baslik} için kayıt olmak istiyorum.`)}" target="_blank" rel="noopener">Bu eğitime başvur</a>
        <a class="btn btn-cizgi" style="border-color:#fff;color:#fff" href="${e.link}">Detaylar</a>
      </div>
    </div>`;
}
EGITIMLER.forEach((e, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.role = "tab";
  b.dataset.id = e.id;
  b.textContent = e.ad;
  b.addEventListener("click", () => egitimGoster(e.id));
  sekme.appendChild(b);
});
egitimGoster("silahli");

/* sertifika uygunluk */
function yasHesapla(dogum, bugun) {
  let yas = bugun.getFullYear() - dogum.getFullYear();
  const m = bugun.getMonth() - dogum.getMonth();
  if (m < 0 || (m === 0 && bugun.getDate() < dogum.getDate())) yas--;
  return yas;
}
function yasGunu(dogum, yas) {
  return new Date(dogum.getFullYear() + yas, dogum.getMonth(), dogum.getDate());
}
const tarihYaz = (d) => d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

document.getElementById("uygunForm").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const deger = document.getElementById("dogum").value;
  if (!deger) return;
  const dogum = new Date(deger + "T00:00:00");
  const bugun = new Date();
  const yas = yasHesapla(dogum, bugun);
  const egitim = document.querySelector("input[name=egitim]:checked").value;
  const liseUstu = egitim === "lise" || egitim === "universite";
  let rozet, sinif, baslikM, aciklama, egitimId;

  if (egitim === "ilkokul") {
    rozet = "Uygun değil"; sinif = "yok";
    baslikM = "İlkokul mezunları sertifika alamaz";
    aciklama = "Silahsız sertifika için en az ortaokul, silahlı sertifika için en az lise mezunu olmanız gerekiyor. Açık öğretimle eğitiminizi tamamladığınızda başvurabilirsiniz.";
  } else if (yas < 19) {
    rozet = "Henüz erken"; sinif = "yok";
    baslikM = `${tarihYaz(yasGunu(dogum, 19))} tarihinden itibaren başvurabilirsiniz`;
    aciklama = `Silahsız sertifika için 19 yaşını doldurmuş olmanız gerekiyor. Şu an ${yas} yaşındasınız.`;
  } else if (liseUstu && yas >= 22) {
    rozet = "Silahlı sertifikaya uygunsunuz"; sinif = "ok"; egitimId = "silahli";
    baslikM = "Silahlı sertifika alabilirsiniz";
    aciklama = "Yaşınız ve eğitim durumunuz silahlı özel güvenlik eğitimi için uygun. Atış eğitimine katılmazsanız sertifikanız silahsız düzenlenir.";
  } else if (liseUstu) {
    rozet = "Silahsız sertifikaya uygunsunuz"; sinif = "kismi"; egitimId = "silahsiz";
    baslikM = "Şimdilik silahsız sertifika alabilirsiniz";
    aciklama = `Silahlı sertifika için 22 yaşını doldurmanız gerekiyor: ${tarihYaz(yasGunu(dogum, 22))}. O tarihten sonra silahsızdan silahlıya geçiş eğitimiyle silahlı sertifika alabilirsiniz.`;
  } else {
    rozet = "Silahsız sertifikaya uygunsunuz"; sinif = "kismi"; egitimId = "silahsiz";
    baslikM = "Silahsız sertifika alabilirsiniz";
    aciklama = "Ortaokul mezunları silahsız sertifika alabilir. Silahlı sertifika için en az lise mezunu olmanız gerekiyor.";
  }

  const e = egitimId && EGITIMLER.find((x) => x.id === egitimId);
  document.getElementById("sonuc").innerHTML = `
    <div class="sonuc">
      <span class="sonuc-rozet ${sinif}">${rozet}</span>
      <h3>${baslikM}</h3>
      <p>${aciklama}</p>
      ${e ? `<div><strong>Getirmeniz gerekenler</strong><ul style="margin-top:10px">${e.belge.map((b) => `<li>${b}</li>`).join("")}</ul></div>
      <a class="btn btn-kirmizi" href="${wa(`Merhaba, sertifika kontrolünü yaptım (${yas} yaş, ${egitim}). ${e.baslik} için kayıt olmak istiyorum.`)}" target="_blank" rel="noopener">${e.baslik.replace(" Özel Güvenlik", "")} için başvur</a>`
      : `<a class="btn btn-kirmizi" href="${wa("Merhaba, özel güvenlik eğitimi hakkında bilgi almak istiyorum.")}" target="_blank" rel="noopener">Bize sorun</a>`}
      <p class="sonuc-not">Ön bilgilendirmedir. Kesin uygunluk kayıt sırasında belgelerinizle kontrol edilir.</p>
    </div>`;
  if (window.innerWidth < 960) document.getElementById("sonuc").scrollIntoView({ behavior: "smooth", block: "start" });
});

/* belge kontrol listesi */
const belgeKutu = document.querySelectorAll("#belgeler input");
const belgeDurum = document.getElementById("belgeDurum");
belgeKutu.forEach((k) =>
  k.addEventListener("change", () => {
    const n = [...belgeKutu].filter((x) => x.checked).length;
    belgeDurum.textContent = n === 4 ? "Tüm belgeleriniz hazır, kaydınızı başlatabilirsiniz." : `${n} / 4 belge hazır`;
    belgeDurum.classList.toggle("tamam", n === 4);
  })
);

/* referanslar */
const REF = [
  ["samsunspor", "Samsunspor"], ["genclik-spor", "Gençlik ve Spor Bakanlığı"], ["ailevesosyalhizmetler", "Aile ve Sosyal Hizmetler Bakanlığı"],
  ["kultur", "Kültür ve Turizm Bakanlığı"], ["dsi", "DSİ"], ["tapukadastro", "Tapu ve Kadastro"], ["samsunkultur-transparent", "Samsun Büyükşehir Belediyesi Samsun Kültür"],
  ["tuyap", "TÜYAP"], ["yurtici", "Yurtiçi Kargo"], ["mengerler", "Mengerler"], ["adeka", "Adeka"], ["firat", "Fırat Elektrik"],
  ["rio2016", "Rio 2016"],
];
document.getElementById("refIzgara").innerHTML = REF.map(
  ([d, ad]) => `<div><img src="img/ref/${d}.png" alt="${ad}" loading="lazy"></div>`
).join("");

/* teklif formu */
document.getElementById("teklifForm").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const v = (id) => document.getElementById(id).value;
  const metin = `Merhaba, güvenlik hizmeti için teklif almak istiyorum.\nAlan: ${v("tAlan")}\nPersonel: ${v("tKisi")} kişi\nSüre: ${v("tSure")}\nŞehir: ${v("tSehir")}`;
  window.open(wa(metin), "_blank", "noopener");
});
