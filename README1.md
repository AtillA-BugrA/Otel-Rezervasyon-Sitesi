ROTIVA - Otel Rezervasyon Sitesi
================================

Ders      : BLM2537 Ağ Tabanlı Programlamaya Giriş
Öğrenci   : Atilla Buğra Özgen
Numara    : 24290754


PROJE HAKKINDA
--------------
Rotiva, kullanıcıların Türkiye'deki otelleri inceleyip rezervasyon
yapabildiği bir otel rezervasyon sitesidir. Proje HTML, CSS ve
JavaScript kullanılarak hazırlanmıştır.


SAYFALAR
--------
taslak.html       : Ana sayfa
oteller.html      : Otel listesi (otel kartları, fiyatlar)
rezervasyon.html  : Rezervasyon formu ve rezervasyon özeti
hakkımızda.html   : Vizyon, misyon ve özellikler
sikayet.html      : Şikayet formu
login.html        : Giriş sayfası
Kullanıcı.html    : Kullanıcı kayıt sayfası


JAVASCRIPT ÖZELLİKLERİ
----------------------
rezervasyon.js
  - Ekstra hizmetler (Kahvaltı, Otopark, Temizlik) seçildiğinde
    ücretleri özet kartına eklenir, toplam fiyat anlık güncellenir.
  - "Rezervasyon Oluştur" butonuna basıldığında tarih, kişi sayısı
    ve iletişim bilgileri kontrol edilir. Eksik bilgi varsa kırmızı
    uyarı, her şey doğruysa başarı mesajı gösterilir.

karanlik.js
  - Butona tıklanınca sayfa karanlık moda geçer, tekrar tıklanınca
    açık moda döner.

Kullanılan JavaScript konuları:
  querySelector, addEventListener, textContent, classList,
  if/else, let/const, değişkenler ve karşılaştırma operatörleri.


DOSYA YAPISI
------------
*.html          : Sayfalar
renk.css        : Tüm sayfaların ortak stil dosyası
rezervasyon.js  : Rezervasyon sayfası işlemleri
karanlik.js     : Karanlık mod


ÇALIŞTIRMA
----------
Visual Studio Code ile çalıştırarak veya taslak.html dosyasını tarayıcıda
açmanız yeterlidir.


PLANLANAN GELİŞTİRMELER
-----------------------
- Otel arama ve filtreleme
- Form doğrulamanın geliştirilmesi
- localStorage ile rezervasyonların kaydedilmesi
- Rezervasyon listeleme, düzenleme ve silme
