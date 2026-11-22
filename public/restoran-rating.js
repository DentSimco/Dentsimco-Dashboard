// DentSimco — Restoran rating tahmini (M4, 11 Kasım 2026)
//
// Arayüzsüz, saf fonksiyonlar. Oyunun rating formülü sunucuda olduğu için model oyuncu verisinden (Ekim–Kasım 2026, 117 rating adımı)
// ve oyunun rehberinden kuruldu; kesin değil, tahmindir. Kanıt düzeyi:
//   [oyun]    oyunun rehberi ya da ekranıyla doğrulandı
//   [ölçüm]   oyuncu verisinden uydurma; yeni veriyle güncellenebilir
//   [karar]   kullanıcı kararı
//
//   Hedef = [ ort q(Q) + 0,09375 × N + B (+ 3,94 profesyonel) ] × L        (0–10 ile sınırlı)
//   q(Q)  ürünün kalite puanı (tablo); çeşitten ve yöneticiden bağımsız. Menü puanı ürünlerin q ortalaması.
//         Q0 −20,3 · Q1 −5,75 · Q2 0,21 · Q3 1,22 · Q4 3,65 · Q5 4,06 · Q6 4,22 · Q8 4,32 · Q12 4,34. Düşük kalite ratingi eksiye çeker
//         (oyun ekibi: "not merely a smaller positive bonus"), Q4'ten sonrası neredeyse düz, Q2 → Q4 dik çıkış. Q2, Q3 (kullanıcı kararı, 22 Kasım Dentium)
//         ve Q5–Q12 ölçüldü; Q4 kullanıcı kararı (LUX2); Q0–Q1 yalnız "hedef sıfır ya da altı" bilgisi veriyor (rating 0'da sınırlı), değerleri uzantı [ölçüm]
//   N     menüdeki toplam ürün sayısı; çeşit puanı 1,5 × N/16 = ürün başına 0,09375, toplanan [Çin oyuncu formülü; verimizle tutarlı, doğrulanmadı]
//   B     yönetici bonusu: 0,01 × etkin CMO iletişimi + 0,02 × ekip dışı satış hızı % [oyun]; eksi olabilir
//   L     oturma çarpanı: eko 1, lüks 1,25 [karar; ölçüm 1,17–1,25 (en iyi 1,207); oyun: lüks ratingi çarpar]
//   Profesyonel personel lüks çarpanının içinde +3,94 (lüks sonrası +4,75) [ölçüm]; maaş ×5
//   Rating her döngü hedefin %27'si kadar yaklaşır: r' = r + 0,27 × (hedef − r), gürültü ≈ ±0,19 [ölçüm]
// Ürün maliyetinin, bina seviyesinin ve doluluğun ratinge etkisi görülmedi. Araştırma: araclar/veri/restoran-rating-notlari.md

export const MODEL = {
  cesitEk: 1.5 / 16, // çeşit: ürün başına
  luks: 1.25, // lüks oturma çarpanı
  profesyonel: 3.94, // profesyonel personel (lüks içinde, toplanan)
  yaklasma: 0.27, // döngü başına hedefe yaklaşma oranı k
  hata: 0.5, // tahmin aralığının yarı genişliği (rating puanı; eko) ≈ modelin ölçümlerle uyum hatası
};
// Kalite puanı tablosu q(Q), Q0–Q12 (kaynak: Dentium, QUAL, Sky, ANARCHY ölçümleri; Q4 ve Q3 kullanıcı kararı). Q5–Q12 üstel eğriden (−20,30 + 24,64 (1 − e^(−Q/1,12))),
// Q3 son Dentium ölçümünden (hedef 2,06 − bonus 0,28 − çeşit 0,5625 = 1,22; eski eğri 2,65 veriyordu). Q2 → Q4 arası dışbükey: eğri artık içbükey değil.
export const KALITE_TABLO = [-20.3, -5.7497, 0.2084, 1.22, 3.65, 4.0563, 4.2238, 4.2924, 4.3205, 4.332, 4.3367, 4.3387, 4.3395];
export const RATING_MAX = 10;
const fin = (x) => typeof x === 'number' && Number.isFinite(x);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/** Bir ürünün kalite puanı q(Q) (tablo; kesirli Q'da doğrusal ara değer). Q0–Q1 negatiftir (rating 0'da sınırlı olduğu için ölçülemez, eğri uzantısı). */
export function kalitePuani(q) {
  if (!fin(q)) return null;
  const x = Math.min(12, Math.max(0, q)), i = Math.floor(x), f = x - i;
  return i >= 12 ? KALITE_TABLO[12] : KALITE_TABLO[i] + f * (KALITE_TABLO[i + 1] - KALITE_TABLO[i]);
}
/** Çeşit puanı (toplanan): 1,5 × N/16 = 0,09375 × N; N menüdeki toplam ürün sayısı. */
export const cesitPuani = (urunSayisi) => MODEL.cesitEk * urunSayisi;
export const tipCarpani = (tip) => (tip === 'luks' ? MODEL.luks : 1);

/**
 * Menü ratingi (0–10): (ürün kalite puanlarının ortalaması + çeşit + bonus [+ profesyonel]) × oturma.
 * Bonus 1:1 eklenir (satış hızı eksiyse bonus eksi olabilir).
 */
export function menuRatingi({ puanOrt, urunSayisi, bonus = 0, tip = 'eko', profesyonel = false }) {
  if (!fin(puanOrt) || !(urunSayisi >= 1)) return null;
  const b = fin(bonus) ? bonus : 0;
  return clamp((puanOrt + cesitPuani(urunSayisi) + b + (profesyonel ? MODEL.profesyonel : 0)) * tipCarpani(tip), 0, RATING_MAX);
}

/** Hedef ve ± hata payıyla aralık { alt, orta, ust }; lüksde hata çarpanla büyür. */
export function ratingAraligi(o) {
  const orta = menuRatingi(o);
  if (orta == null) return null;
  const h = MODEL.hata * tipCarpani(o.tip);
  return { alt: clamp(orta - h, 0, RATING_MAX), orta, ust: clamp(orta + h, 0, RATING_MAX) };
}

// Hedefin verilen oranına (0–1) yaklaşmak için gereken döngü sayısı (12 saat)
export const yaklasmaDongusu = (oran) => (oran > 0 && oran < 1 ? Math.ceil(Math.log(1 - oran) / Math.log(1 - MODEL.yaklasma) - 1e-9) : null);
