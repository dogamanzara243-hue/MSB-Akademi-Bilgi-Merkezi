# MSB Akademi – Bilgi Merkezi

MSB Akademi'nin bağımsız Bilgi Merkezi modülünün ilk statik sürümüdür.

## Özellikler
- Mobil uyumlu ana sayfa
- Kategori filtreleri ve Türkçe karakter uyumlu metin araması
- Başlık ve kategori sıralaması
- İçerik detay penceresi
- Kaynak adı, yayın/sürüm bilgisi ve isteğe bağlı HTTPS kaynak bağlantısı

## Dosya yapısı
- index.html: Arayüz
- assets/css/style.css: Tasarım ve mobil uyum
- assets/js/resources.js: İçerik ve kategori kataloğu
- assets/js/app.js: Arama, filtreleme, sıralama ve detay davranışları

## Yerel test
index.html dosyasını tarayıcıda açabilirsiniz. Harici kütüphane veya derleme adımı gerekmez.

## GitHub Pages
Settings > Pages bölümüne gidin. Deploy from a branch seçerek main ve /(root) ayarlarını kaydedin. PR birleştirildikten sonra yayın akışını etkinleştirebilirsiniz.

## İçerik ekleme
assets/js/resources.js içindeki window.MSB_RESOURCES dizisine kayıt ekleyin. Her kayıtta benzersiz id, title, category, summary, body, source, sourceUrl, date ve tags alanlarını kullanın. Kategori adları kaynak kayıtlarından otomatik oluşturulur.

## Yayın ve güvenlik ilkeleri
- Mevcut Eğitim Modülü ve ana portal bu depodan bağımsızdır.
- İlk sürüm statik bir katalogdur; kullanıcı girişi, yönetim paneli, dosya yükleme veya veritabanı içermez.
- Örnek içerikler temsili olup resmî talimat veya mevzuat yerine geçmez.
- Kurumsal, kişisel, gizli veya operasyonel hassas bilgiler kamuya açık depoya eklenmemelidir.
- Kaynak bağlantısı eklenmeden önce adres ve yayın geçerliliği kontrol edilmelidir.
- İçeriklerin kurumsal yayına alınması yetkili incelemesine tabidir.

## Durum
v1 prototipi. İçerik yönetim ekranı ve merkezi veri deposu sonraki aşamada değerlendirilebilir.
