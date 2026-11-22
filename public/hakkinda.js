import { esc } from './esc.js';
// DentSimco — Hakkımızda: Nedir, Güncellemeler, Kaynakça.
// Metin ve güncelleme listesi bu dosyanın başındadır; yeni güncelleme eklemek için UPDATES listesinin EN ÜSTÜNE yeni kayıt yazın.
// Metin Türkçedir; diğer dillerdeki karşılıkları dil-en.js ve dil-xx.js sözlüklerindedir. Yeni bir madde eklerseniz
// sözlüklere de yazın; dil-xx.js'de olmayan madde İngilizce, dil-en.js'de de olmayan madde Türkçe görünür.

const TABS = [['nedir', 'Nedir'], ['guncellemeler', 'Güncellemeler'], ['kaynakca', 'Kaynakça']];

// En yeni en üstte. { date: 'gün ay yıl', items: ['...', '...'] }
export const UPDATES = [
  {
    date: '11 Kasım 2026',
    items: [
      'Perakende › Restoran: rating modeli güncellendi (11 Kasım ölçümleri). Kalite puanı eksiye inebilir ve Q3 ile Q4 arasında dik çıkar: Q2 yaklaşık 0,2, Q3 1,2, Q4 3,7, Q5 4,1, Q12 4,3; Q0 ve Q1 eksi (Rating sekmesinde sayısız, \'eksi\' bandında). Çeşit ayrı ve toplanan: ürün başına +0,09375. Lüks çarpanı 1,25, profesyonel personel +3,94. Yönetici bonusu kalite puanından bağımsız eklenir. Menü Seç, Isı Haritası ve gizli Tavsiye bu modele geçti; hedefler eskisinden düşüktür (eko menü bonussuz en çok yaklaşık 5,1 + çeşit).',
    ],
  },
  {
    date: '6 Kasım 2026',
    items: [
      'Perakende › Restoran: doluluk tahmini ve Isı Haritası\'nda fiyat dilimleri düzeltildi. Oyunun gazetesi menü fiyatını $30\'un en yakın katına yuvarlar: $60 dilimi $60–74, $90 dilimi $75–104 … $360 dilimi $345–350. Önceki sürüm dilimi alt sınır sanıyordu ($60–89); bu yüzden $75–100 arası fiyatlarda doluluğu 15–20 puan fazla, Isı Haritası\'nda geliri dilim başına $15 fazla gösteriyordu. En yüksek fiyat dilimi ($345–350) de artık haritada.',
      'Perakende › Restoran: rating bonusu eksi olabilir. Oyunda ekip dışı satış hızı eksiyse (örneğin −%3) Yönetim ekranı restoran derecesini eksi gösterir (−0,06). Kurulum\'daki satış hızına artık eksi değer girilebilir; Menü Seç ve hedef rating eksi bonusu hesaba katar.',
    ],
  },
  {
    date: '5 Kasım 2026',
    items: [
      'Perakende › Restoran › Analiz: Isı Haritası sekmesi eklendi (Menü Seç\'in sağında). Oyunun gazetesindeki restoran ısı haritasını, seçtiğiniz gazete sayılarının toplamı olarak gösterir; bir sayıyı ya da bir aralığı seçebilirsiniz. Önce Kâr ya da Doluluk seçilir. Doluluk: rating ve menü fiyatına göre ortalama doluluk. Kâr: eko ya da lüks (ve isteğe bağlı bir restoran) seçilir; hücre, seviye başına 12 saatlik döngü kârıdır: fiyat × koltuk × doluluk − malzeme − maaş. Malzeme, o dönemin SimcoTools fiyatlarıyla hedef ratinge ulaşan en ucuz menüdür (Menü Seç ile aynı arama); rating bonusu Yönetim ve Kurulum\'dan, yönetim gideri ve maaş Perakende\'den okunur, ayrıca girilmez. Rating dilimi başına en iyi fiyat tablosu da eklendi. Fiyat verisi 382. sayıdan itibaren var.',
      'Perakende › Restoran › Analiz: Harita kaldırıldı. Grafik sekmesinin adı Rating oldu ve ürün seçimi yok: rating her üründe aynı olduğu için yalnız kaliteye göre rating eğrisi gösterilir. Maliyet tablosundaki hücreler artık tıklanmaz.',
      'Perakende › Restoran › Analiz: Menü Seç sekmesi eklendi (Maliyet\'in sağında). Her kategoride kaç çeşit olacağını (salata barı, ana yemek, içecek) ve hedef ratingi siz seçersiniz; hedefe ulaşan en ucuz menüyü, hangi ürünlerin ve hangi kalitelerin seçileceğine ayrı ayrı karar vererek önerir. Yönetici bonusu hesaba katılır: 0,01 × etkin iletişim + 0,02 × ekip dışı satış hızı. Rating, Kasım ölçümleriyle kurulan modelle tahmin edilir; aynı hedefe daha ucuz ulaşan çeşit dağılımları da listelenir.',
      'Perakende › Restoran › Analiz: Harita ve Grafik artık yalnız rating gösterir; yorum, açıklama, fiyat ve maliyet kaldırıldı. Harita\'da her hücre ürünün o kalitedeki rating puanıdır; Grafik ürünün kaliteye göre rating eğrisini çizer.',
      'Perakende › Restoran › Analiz: Harita artık rating başına maliyeti gösterir, kâr göstermez. Her hücre, bir alt kaliteden bu kaliteye çıkmanın menüde +0,01 rating için maliyetidir; renk bu maliyetin tüm adımlar arasındaki sırasıdır. Kalite puanı yeni ölçümlerle güncellendi: ilk kalite adımları çok, Q9\'dan sonrakiler çok az rating kazandırır. Grafik fiyatı, ürün kalite puanını ve adımın rating artışıyla maliyetini gösterir. Kâr hesabı ayrı gelecek: rating\'in kâra etkisi doluluğa bağlıdır.',
      'Perakende › Restoran › Analiz: eşik yeni ölçümlerle güncellendi. Kalite puanı artık içbükey: ilk kalite adımları çok, Q8\'den sonrakiler az kazandırır; bu yüzden eşik düşük kalitelerde daha yüksek. Harita ve Grafik her ürünün en kârlı kalitesini gösterir (Harita\'da ★, Grafik\'te halka); Grafik\'teki karar ve yorum da en kârlı kaliteye göre.',
    ],
  },
  {
    date: '29 Ekim 2026',
    items: [
      'Perakende › Restoran: Analiz sekmesi eklendi. Harita, borsa fiyatını ürünün referans maliyetinden hesaplanan eşikle karşılaştırır (ürün × Q0–Q12, kademeli yeşil ve kırmızı); hücreye dokunmak ürünün Grafik\'ini açar. Grafik, kalitelere göre fiyatı ve eşiği ile botun kayıtlarından 7, 14 ya da 30 günlük fiyat geçmişini gösterir. Maliyetler sekmesi Analiz\'in altına, Maliyet adıyla taşındı.',
    ],
  },
  {
    date: '28 Ekim 2026',
    items: [
      'Perakende › Restoran: Maliyetler sekmesi eklendi. Seviye 1 restoranda her ürünün her kalitedeki döngü maliyeti tablo olarak görünür; kategoride aynı kalitenin en ucuz ürünü mavi işaretlenir.',
      'Perakende › Restoran: Tavsiye sekmesi eklendi. Hedef ratinge ulaşan en ucuz menüyü, her ürün için ayrı kalite önererek bulur: rating menüdeki kalite ortalamasından hesaplandığı için kalite en ucuza yükseltilebilen ürünlere verilir. Otomatik ürün sayısını da kendisi belirler ya da her kategorideki ürün sayısını kendiniz seçersiniz; önerilen kalite aralığı sınırlanabilir. Bina seviyesi girilebilir; yalnız tahmini rating aralığı ve döngü başına yemek maliyeti verilir (doluluk ve kâr yok). Rating, rehber ve ölçümlerle kurulmuş doğrusal bir modelle tahmin edilir: kalite ve çeşit (toplam ürün sayısı) ratingi artırır, Yönetim ekibinin bonusu eklenir.',
      'Restoran: eski menü önerisi bağlantısı kaldırıldı; yerini Tavsiye sekmesi aldı.',
    ],
  },
  {
    date: '22 Ekim 2026',
    items: [
      'Piyasa › İndeks eklendi (Canlı Borsa ile Sinyaller arasında): borsanın toplam indeksi, grafiği ve gün gün hesabı (seviye, değişim, puan, yükselen ve düşen ürün sayısı, işlem tutarı). Her gün ve her hafta için indeksin neden yükseldiği ya da düştüğü değerlendirilir: en çok yukarı ve aşağı çeken ürünler, bina türlerine göre katkı, hareketin genişliği ve büyüklüğü, işlem hacmi, ekonomi evresi değişimi ve üretim hızı olayları. İndeks her gece sinyallerle birlikte hesaplanır; grafikte ya da tabloda bir güne dokununca o günün değerlendirmesi açılır.',
    ],
  },
  {
    date: '21 Ekim 2026',
    items: [
      'Government Order › İstenen ürünler: ürün listesi açılır kapanır oldu; ürün adı ya da ID yazarak ya da listeden dokunarak bir ya da birkaç ürün seçilir (× ile kaldırılır), seçilen ürünün kalite dağılımı, toplam gereken miktarı, borsa değeri ve onu isteyen siparişler ayrıntılı gösterilir. Aylık GO sertifikası kartı Government Order sayfasından kaldırıldı; yalnız Sertifikalar bölümünde.',
      'Şirketler: şirket ayrıntısında binaları görünüyor (bina türleri, seviyeler, o anki işi; şirket seviyesi, kredi notu, GO seviyesi, yönetim gideri). Diğer › Binalar\'da bina türü başına sahip şirket, toplam seviye ve en büyük sahipler; Government Order\'da şirketlerin GO seviyesi dağılımı.',
      'Yeni bölüm: Diğer. Government Order (ilandaki, yürüyen ve geçmiş tüm devlet siparişleri; gereken miktar, verilen çarpan ve anlık borsa fiyatıyla değeri; en çok istenen ürünler), Binalar (bina türlerinin sayısı, toplam bina geçmişi, açık bina açık artırmaları), Ekonomik Evreler (şu anki evre, 2022\'den bu yana evre geçmişi, realm özeti, üretim olayları, yarışmalar) ve Sertifikalar (tüm türler, nadirlik, kazananlar). Veri saatte bir güncellenir.',
      'Restoran: beklenen rating formülü ölçümlerle güncellendi (düşük kalite menüde daha yüksek, yüksek kalitede daha düşük hedef) ve rating eşiğin altındayken doluluk artık ratingle birlikte yükselen bir eğriyle hesaplanır.',
    ],
  },
  {
    date: '20 Ekim 2026',
    items: [
      'Dil seçimi oyunun desteklediği 13 dile genişledi: Türkçe, İngilizce, Almanca, Fransızca, Portekizce, İtalyanca, İspanyolca, Çekçe, Çince (basitleştirilmiş ve geleneksel), Lehçe, Rusça ve Japonca. Ürün ve bina adları her dilde oyunun kendi adlarıyla görünür; haber metinleri Türkçe dışındaki dillerde İngilizcedir.',
    ],
  },
  {
    date: '19 Ekim 2026',
    items: [
      'Kâr Hesaplayıcı › Perakende: restoran binaları eklendi (test sürümü). Menü fiyatı, seviye, rating, son doluluk ve menü girilir; kâr Perakende özetinde beklenen rating ve doluluğa göre hesaplanır. Yönetim gideri ve satış hızı mağazalarla ortaktır.',
      'Canlı Borsa: anlık borsa fiyatı ve satış arzı eklendi; veri 20 dakikadan eskiyse ne kadar önce ölçüldüğü yazılıyor.',
      "Canlı Borsa: Sim Companies'in anlık borsa fiyatı eklendi. Büyük fiyat ve grafikteki yeni (basamaklı) çizgi, kalite ve üstü satış ilanlarının en ucuzunu gösterir; son işlem fiyatı ayrı çizgi ve satırdır. Günlük kapanış hâlâ son işlem fiyatıdır.",
      'Canlı Borsa: Satış Arzı artık doluyor (kalitedeki toplam satış ilanı adedi). Kalite tablosuna Borsa fiyatı sütunu eklendi.',
      'Kâr Hesaplayıcı: maliyet ve fiyatlar son işlem yerine anlık borsa fiyatından hesaplanıyor; anlık veri yoksa son işlem fiyatı kullanılır.',
      'Perakende: PPHPL Max artık Binalar sekmesinin altında. Restoranlar kendi sekmesine taşındı (Restoran › Binalar ve Tüketimler); Tüketimler, restoranlarda satılan tüm ürünlerin günlük tüketimini gösterir.',
      'Perakende › Restoran: birden fazla restoran eklenebilir; tüm binalara aynı menü ya da her binaya ayrı menü seçilir. Maliyet borsadan, kontrat indirimiyle ya da elle girilir.',
    ],
  },
  {
    date: '15 Ekim 2026',
    items: [
      'Şirketler: Sıralama, Kıyas ve Liste sekmeleri eklendi. Bir şirkete dokununca son 30 günün grafiği ve gün gün tablosu (sıra, EVA, değer, bina, patent, işçi, bono) açılır. Geçmiş bugünden itibaren günde bir kez birikir; ilk günlerde geçmiş doldurma sürerken bazı şirketlerin geçmişi kısa olabilir.',
      'Şirketler › Kıyas: en çok 5 şirketin geçmişi aynı grafikte; değer ya da ilk güne göre yüzde değişim.',
      'Şirketler › Liste: izleme listeleri oluşturun, şirket ekleyin; "Sıralamada gör" ve "Kıyasla" ile açın. Listeler bu tarayıcıda saklanır.',
      'Üretim ve Perakende: yönetici girilmediyse ya da öteki bölümde bina varsa üstte uyarı çıkar; ilgili bölüme gidebilir ya da o bölümün binalarını (geri alınabilir şekilde) kaldırabilirsiniz.',
    ],
  },
  {
    date: '13 Ekim 2026',
    items: [
      "Optimum Seviye sayfası eklendi (Piyasa ile Kâr Hesaplayıcı arasında; şimdilik R1): iki sekmesi var, Üretim ve Perakende. Öneriler şirketinize göre hesaplanır: doğru sonuç için Yönetim › Ekip ve Üretim bölümlerini doldurun.",
      "Optimum Seviye › Üretim: bina, ürün ve kalite seçince şirketinizin bugünkü binalarının üstüne eklenecek en kârlı seviye çıkar (satış sınırsız, 28 günlük borsa fiyatıyla). Seçili ürünün en kârlı kalitesi yıldızla (★) işaretlenir. Yeni bina olarak ekle ya da Mevcut binaya ekle ile doğrudan Üretim'e yazılır.",
      "Optimum Seviye › Perakende: mağaza, ürün ve kalite seçince ideal seviye çıkar (satış ve alım sınırsız; en kârlı fiyat ve borsanın güncel maliyeti kullanılır). En kârlı kalite yıldızla işaretlenir; Yeni mağaza olarak ekle ya da Mevcut mağazaya ekle ile doğrudan Perakende'ye yazılır.",
    ],
  },
  {
    date: '11 Ekim 2026',
    items: [
      'Haberler: İngilizce dilde canlı şeritteki ve grafik başlığındaki ürün adları artık İngilizce görünüyor (önceden Türkçe kalıyordu).',
      'Yönetim: Ekip listesinin altına Tümünü sil düğmesi eklendi; tüm yöneticileri tek dokunuşla siler. Yanlışlıkla basarsanız 8 saniye içinde Geri al ile listeyi geri getirebilirsiniz.',
      'Şirketler: Sıralama, Kıyas ve Liste sekmeleri var. Sıralamada şirket numarası (ID) adın altında görünür; bir şirkete dokununca ayrıntı paneli açılır (son 30 günün grafiği ve gün gün tablosu, sıra, EVA, değer, günlük değişim, bina, patent, işçi, bono) ve numara kopyalanabilir. Kıyas en çok 5 şirketin geçmişini aynı grafikte gösterir. Liste, şirketleri izleme listelerine toplar (bu tarayıcıda saklanır).',
      'Şirketler: Ad (A-Z) sıralaması ve İşçi sütunu kaldırıldı; işçi sayısı şirketin ayrıntı panelinde görünür.',
      'Şirketler: "Sıra" ölçütü kaldırıldı; Simcotools sırası şirket değerine göre olduğu için Şirket değeri ölçütüyle aynıydı. Sayfa artık şirket değerine göre açılıyor, sıra numarası tabloda duruyor.',
      'Şirketler: Tahvil sütunu Bono oldu.',
      'Haberler: kayan borsa şeridinde en çok yükselen ve düşen ürünler öne alındı; yükselenlerin fiyatı ve değişimi yeşil, düşenlerinki kırmızı.',
      'Sinyaller artık gün içinde saatte bir yenileniyor (önce iki saatte birdi). Fiyat hedefe ulaşır, son 20 günün zirvesini yukarı ya da dibini aşağı kırarsa sinyal o saatte beklemeden yeniden hesaplanır; kartta "Yeni sinyal" etiketi çıkar.',
      'Sinyaller: +%2 ile +%4 arasındaki zayıf yükseliş beklentileri artık nötr (SAT / AL) gösteriliyor; geçmiş sınamada bu aralığın isabeti düşüktü.',
      'Sinyaller › Karne: gün içinde yenilenen sinyaller de karneye giriyor (Gün içi sütunu). Bir gece hesabı kaçarsa o günün karnesi sonraki gece tamamlanıyor.',
      'Sinyaller: R2\'de geçmiş veri az olduğu için sinyallerin sınırlı olduğu ve piyasa genelinin hesaba katılmadığı açıkça yazılıyor.',
      'Haberler bölümü eklendi (menüde en solda): manşet, iki sütun haber ve köşe yazısı haber masası tarafından DentSimco verileriyle her sabah 08:00\'de (TR) yazılır. En üstte borsadan rastgele ürünlerin canlı fiyatları kayar; sağ sütunun altında şirket değeri ve EVA sıralamasının ilk 3\'ü var, tıklayınca Şirketler o sıralamayla açılır.',
      'Şirketler: EVA sırasına göre sıralama 1\'den (en çok değer katan şirket) başlar; EVA\'sı hesaplanmamış şirketler sonda. Haberler\'deki En iyi EVA kutusu da buna göre.',
      'Borsa menüsünün adı Piyasa oldu. Piyasa altında iki sekme var: Canlı Borsa ve Sinyaller.',
    ],
  },
  {
    date: '10 Ekim 2026',
    items: [
      'Şirketler bölümü eklendi (Kâr Hesaplayıcı\'nın yanında): Simcotools sıralamasındaki tüm şirketler listelenir; sıra, şirket değeri, değişim, EVA sırası, bina, patent, işçi, tahvil ya da ada göre sıralanır ve ada göre aranır. Veri günde bir kez güncellenir.',
    ],
  },
  {
    date: '8 Ekim 2026',
    items: [
      'Dil seçimi eklendi: sağ üstteki TR düğmesine dokununca açılan menüden İngilizceye geçilir. Ürün ve bina adları oyunun İngilizce adlarıyla görünür, sayılar seçili dilin biçimiyle yazılır.',
      'Sinyaller: 14 günlük beklentinin yanında Hedef fiyat gösteriliyor (hesap fiyatı × beklenti).',
      'Sinyaller: likit ürünlerde sinyal gün içinde iki saatte bir canlı fiyatla yeniden hesaplanıyor. Son işlem eskiyse ya da fiyat hesap fiyatından %5 oynadıysa kart soluklaşır ve uyarı çıkar.',
      'Yönetim › Ekip: oyundaki "Ekibinizin etkisi" tablosu eklendi. Ekip puanının yanında etkili beceri gösteriliyor (örneğin 66 → 63).',
      'Üretim › Özet: planda araştırma binası varsa bilimin (CTO) kazandırdığı dolar olarak yazıyor.',
      'Kurulum, Binalar, Alım-Satım ve Özet arasında geçiş düğmeleri eklendi.',
      'Telefonda Üretim › Binalar sayfasının yana taşması düzeltildi.',
    ],
  },
  {
    date: '7 Ekim 2026',
    items: [
      'Sinyaller: Üretim ile Takvim arasına Perakende sekmesi eklendi. Borsadan al, perakende binasında en kârlı fiyatla sat: net marj ve KÂR / ZARAR ayrımı. Yönetim gideri ve satış bonusu hesaba katılmaz; kendi sonucun için Kâr Hesaplayıcı › Perakende\'yi kullan.',
      'Sinyaller: Mevsim ve Olaylar tek bir Takvim sekmesinde birleşti. Tüccar sinyalleri Resell adını aldı.',
      'Sinyaller: en güçlü (üç çubuklu) sinyaller hafifçe yanıp söner; çerçeve rengi aynı kalır. Cihazında hareket azaltma açıksa yanıp sönmez.',
      'Üretim ve Perakende: bina kartlarına İnşaatta düğmesi eklendi. İnşaattaki bina üretmez ya da satmaz ve maaş ödemez; seviyesi yönetim giderine girer, yani diğer binaların kârını etkiler.',
      'Yönetim: bilimin (CTO) günlük katkısı artık Üretim\'deki araştırma binalarının hız artışından hesaplanıyor. Simülasyon › Araştırma altındaki Araştırma üretimi kartı kaldırıldı.',
      'Açılır menüler: açıkken aynı kutuya ya da dışarıya dokunmak menüyü kapatır.',
      'Büyük sayılar kutuya yazılırken binlik noktayla ayrılıyor (20.000.000).',
      'Bina ve ürün adları oyundaki Türkçe adlarla eşleştirildi.',
      'Borsa: araştırma, Taşıma ve İnşaat gereci gibi kalitesi olmayan ürünlerde kalite seçimi gösterilmiyor.',
      'Tema: yalnız Gündüz ve Gece kaldı; Otomatik seçenek kaldırıldı.',
    ],
  },
  {
    date: '6 Ekim 2026',
    items: [
      'Yönetim ayrı bir bölüm oldu (Kâr Hesaplayıcı altında en solda): Ekip ve Simülasyon. Simülasyon altında Araştırma, İnşaat ve Muhasebe var; Satış ve Şirket kaldırıldı.',
      'İnşaat simülatörü eklendi: yeni bina, bina yükseltme, hurda ve seviye düşürme için malzeme, maliyet, süre, bitiş tarihi ve nakit karşılaştırması.',
      'Yönetim gideri artık Üretim ve Perakende binalarının toplamından hesaplanıyor; yönetici değerleri bu bölümlerden otomatik alınıyor. İki bölümü birlikte kullanırken sonuçlar değişebilir.',
      'Göz yormaması için tema güncellendi; gündüz ve gece modu eklendi. Sağ üstten ikisi arasında geçiş yapılır. Gece temasında neon hafifletildi.',
      'Sinyal kartı sadeleştirildi: fiyat yönü ve üretim marjı ayrı başlıklarda; KÂR, ZARAR, AL, SAT adları; belirsiz cümleler düzeltildi.',
      'Perakende: mevsimlik pazarlar ve diğer binalar Türkçe adlarıyla görünüyor.',
      'Hakkımızda bölümü eklendi.',
      'Canlı borsa verisi 5 dakikada bir güncelleniyor (Realm 1 ve Realm 2).',
      'Borsa: fiyat, kalitedeki son işlemin fiyatıdır. Her kalitede son işlemin ne kadar önce olduğu gösteriliyor.',
      'Borsa: Satış Arzı verisi şu an veri kaynağında bulunmadığı için "—" görünür.',
      'Yönetim ve Perakende sekmelerinde iletişim (CMO) yöneticisinin değeri artık aynı formülle hesaplanıyor.',
      'Büyük sayılar (örneğin 225,000) yazı kutularında doğru okunuyor.',
      'Eski tabletlerde bina paneli ve "Olayları yönet" düğmesi düzeltildi.',
    ],
  },
];


const CSS = `
.hk { max-width: 760px; margin: 0 auto; padding: 8px 14px 40px; display: flex; flex-direction: column; gap: 12px; }
.hk-tabs { display: flex; border-bottom: 1px solid var(--line); position: sticky; top: 0; z-index: 5; background: var(--bg); margin: 0 -14px; padding: 0 14px; }
.hk-tabs a { flex: 1 1 0; display: flex; align-items: center; justify-content: center; min-height: 48px; color: var(--muted); font: 600 16px var(--font-c); text-decoration: none; border-bottom: 3px solid transparent; white-space: nowrap; }
.hk-tabs a[aria-current="page"] { color: var(--accent); border-bottom-color: var(--accent); }
.hk h1 { font: 600 22px/1.2 var(--font-c); margin: 0; }
.hk h2 { font: 600 19px/1.2 var(--font-c); margin: 0; }
.hk p { margin: 0; line-height: 1.55; font-size: 16px; }
.hk-card { background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
.hk-card.warn { border-color: var(--late-line); }
.hk-chip { align-self: flex-start; font-size: 12px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--late); border: 1px solid var(--late-line); border-radius: 999px; padding: 2px 9px; }
.hk-note { color: var(--muted); font-size: 14px; }
.hk-date { color: var(--accent); font: 600 15px var(--font-c); letter-spacing: .02em; }
.hk ul { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; line-height: 1.5; }
.hk a.hk-link { color: var(--accent); }
.hk dl { margin: 0; display: flex; flex-direction: column; gap: 12px; }
.hk dt { color: var(--muted); font-size: 13px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; }
.hk dd { margin: 2px 0 0; line-height: 1.5; }
`;

function viewNedir() {
  return `
    <h1>Nedir?</h1>
    <section class="hk-card"><p>DentSimco, Sim Companies oyunu için geliştirilen yardımcı araçtır. Hâlâ geliştirme aşamasındadır.</p></section>
    <section class="hk-card" aria-labelledby="hk-kul"><h2 id="hk-kul">Kullanım şekli</h2>
      <p>Bu aracın önemli özelliği, tüm sistemlerin entegre çalışmasıdır. En iyi sonucu almak için şirketinizin tüm bilgilerini, binalarınızı ve özellikle Yönetim bölümünü eksiksiz doldurun. Şirket özetinden çok verim alacaksınız, detaylı incelemeyi unutmayın.</p></section>
    <section class="hk-card" aria-labelledby="hk-sin"><h2 id="hk-sin">Borsa al-sat sinyalleri</h2>
      <p>Borsa al-sat sinyalleri deney aşamasındadır, ancak beklenen doğruluk tahminleri %50 ile %75 arasındadır. Formül özel olarak geliştirilmiştir.</p>
      <p class="hk-note">Tahmin doğruluğu oranı, reel kârın o oranda artacağı anlamına gelmez.</p></section>`;
}

function viewGuncellemeler() {
  return `
    <h1>Güncellemeler</h1>
    ${UPDATES.map((u) => `<section class="hk-card"><span class="hk-date">${esc(u.date)}</span><ul>${u.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></section>`).join('')}`;
}

function viewKaynakca() {
  return `
    <h1>Kaynakça</h1>
    <section class="hk-card"><dl>
      <div><dt>Canlı borsa veri kaynağı</dt><dd>Açık kaynak olarak paylaşılan Simcotools API · <a class="hk-link" href="https://simcotools.com" target="_blank" rel="noopener noreferrer">simcotools.com</a></dd></div>
      <div><dt>Sinyaller</dt><dd>DentSimco formülü ile hesaplanır.</dd></div>
      <div><dt>Optimum Seviye</dt><dd>DentSimco formülü ile hesaplanır.</dd></div>
      <div><dt>Kâr Hesaplayıcı</dt><dd>Sim Companies API verileriyle tarafımızca hesaplanır.</dd></div>
    </dl></section>`;
}

export function mountHakkinda(root) {
  let tab = 'nedir'; // üst menüden girince hep "Nedir" açılır
  const fromHash = location.hash.split('/')[1];
  if (TABS.some(([k]) => k === fromHash)) tab = fromHash;
  if (!TABS.some(([k]) => k === tab)) tab = 'nedir';

  const style = document.createElement('style');
  style.dataset.module = 'hakkinda';
  style.textContent = CSS;
  document.head.append(style);
  root.innerHTML = '<div class="hk"></div>';
  const view = root.querySelector('.hk');

  function render() {
    const nav = `<nav class="hk-tabs" aria-label="Hakkımızda bölümleri">${TABS.map(([k, t]) => `<a href="#hakkinda/${k}" ${k === tab ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
    view.innerHTML = nav + (tab === 'guncellemeler' ? viewGuncellemeler() : tab === 'kaynakca' ? viewKaynakca() : viewNedir());
  }

  function onHash() {
    const [key, sub] = location.hash.slice(1).split('/');
    if (key !== 'hakkinda') return;
    const next = TABS.some(([k]) => k === sub) ? sub : tab;
    if (next === tab) return;
    tab = next;
    render();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', onHash);
  if (location.hash.split('/')[1] !== tab) { try { window.history.replaceState(null, '', `#hakkinda/${tab}`); } catch { /* yok */ } }
  render();

  return {
    setRealm() { /* bu bölüm realm'e bağlı değil */ },
    destroy() {
      window.removeEventListener('hashchange', onHash);
      style.remove();
      root.replaceChildren();
    },
  };
}
