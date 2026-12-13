# Rotiva - Otel Rezervasyon Sitesi

| | |
|---|---|
| **Ders** | BLM2537 Ağ Tabanlı Programlamaya Giriş |
| **Öğrenci** | Atilla Buğra Özgen |
| **Numara** | 24290754 |

## Proje Hakkında

Rotiva, kullanıcıların Türkiye'nin farklı şehirlerindeki otelleri tek bir yerden inceleyip karşılaştırabildiği ve kolayca rezervasyon yapabildiği bir otel rezervasyon sitesidir. "Her Yolculuğa Doğru Konaklama" sloganıyla yola çıkan proje, tatil planlayan kullanıcılara sade ve anlaşılır bir deneyim sunmayı amaçlamaktadır.

Kullanıcılar sitede otelleri şehre ve fiyata göre listeleyebilir, her otelin konumunu, yıldızını ve gecelik fiyatını görebilir. Rezervasyon sayfasında giriş ve çıkış tarihlerini seçerek konaklama süresini belirleyebilir; kahvaltı, otopark ve temizlik gibi ek hizmetleri ekleyerek toplam ücreti anında görebilir. Bunların yanında kullanıcı kayıt ve giriş işlemleri, şikayet ve geri bildirim formu, karanlık mod gibi kullanıcı deneyimini destekleyen özellikler de bulunmaktadır.

Proje, ders kapsamında öğrenilen konular doğrultusunda dönem boyunca haftalık olarak geliştirilmektedir. Sayfaların yapısı **HTML**, tasarımı **CSS**, etkileşimleri ve hesaplamaları ise **JavaScript** ile hazırlanmıştır. Herhangi bir hazır kütüphane ya da framework kullanılmamıştır.

## Özellikler

- Otellerin listelenmesi ve filtrelenmesi
- Rezervasyon oluşturma ve fiyat hesaplama
- Kullanıcı kayıt ve giriş işlemleri
- Şikayet ve geri bildirim formu
- Form doğrulama ve kullanıcıya anlık uyarılar
- Karanlık mod

## Sayfalar

| Sayfa | Açıklama |
|---|---|
| `taslak.html` | Ana sayfa. Sitenin tanıtımı, arama alanı ve öne çıkan oteller |
| `oteller.html` | Tüm otellerin listelendiği ve filtrelenebildiği sayfa |
| `lokasyonlar.html` | Otel bulunan şehirlerin tanıtıldığı sayfa |
| `rezervasyon.html` | Rezervasyon formu ve rezervasyon özeti |
| `hakkımızda.html` | Rotiva'nın vizyonu, misyonu ve özellikleri |
| `sikayet.html` | Kullanıcıların şikayet ve görüşlerini iletebildiği form |
| `login.html` | Kullanıcı giriş sayfası |
| `Kullanıcı.html` | Kullanıcı kayıt sayfası |

## Dosya Yapısı

```
hafta1/
├── *.html            → Sitenin sayfaları
├── renk.css          → Bütün sayfaların ortak stil dosyası
├── karanlik.js       → Karanlık mod (bütün sayfalarda)
├── filtre.js         → Oteller sayfasındaki filtreleme
├── rezervasyon.js    → Rezervasyon sayfasındaki hesaplamalar ve form kontrolü
├── login.js          → Giriş formu kontrolü
├── Kullanıcı.js      → Kayıt formu kontrolü
├── sikayet.js        → Şikayet formu kontrolü
└── *.jpg / *.png ... → Görseller
```

Her sayfanın kendi JavaScript dosyası vardır ve bu dosya yalnızca o sayfanın işlemlerinden sorumludur. Bütün sayfalar aynı CSS dosyasını kullandığı için site genelinde tutarlı bir görünüm sağlanır.

## Kullanılan Teknolojiler

- **HTML** – Sayfa yapısı
- **CSS** – Tasarım ve görünüm
- **JavaScript** – Etkileşimler, hesaplamalar ve form kontrolleri

## Çalıştırma

Herhangi bir kurulum gerekmez. Proje klasöründeki `taslak.html` dosyasını tarayıcıda açmanız veya Visual Studio Code ile çalıştırmanız yeterlidir.
