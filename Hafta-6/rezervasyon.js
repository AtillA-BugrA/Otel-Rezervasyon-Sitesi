
const kahvaltiFiyati = 1200;
const otoparkFiyati = 4500;
const temizlikFiyati = 2500;

let toplam = 4500;            

let kahvaltiSecildi = false;  
let otoparkSecildi = false;
let temizlikSecildi = false;



const kahvalti = document.querySelector("#kahvalti-hizmeti");
const otopark = document.querySelector("#otopark-hizmeti");
const temizlik = document.querySelector("#temizlik-hizmeti");

const ozetKahvalti = document.querySelector("#ozet-kahvalti");
const ozetOtopark = document.querySelector("#ozet-otopark");
const ozetTemizlik = document.querySelector("#ozet-temizlik");
const ozetToplam = document.querySelector("#ozet-toplam");



kahvalti.addEventListener("click", function () {
    if (kahvaltiSecildi === false) {
        toplam = toplam + kahvaltiFiyati;
        kahvaltiSecildi = true;
        ozetKahvalti.textContent ="+"+kahvaltiFiyati + " TL";
    } else {
        toplam = toplam - kahvaltiFiyati;
        kahvaltiSecildi = false;
        ozetKahvalti.textContent = "-";
    }
    ozetToplam.textContent = +toplam + " TL";
});



otopark.addEventListener("click", function () {
    if (otoparkSecildi === false) {
        toplam = toplam + otoparkFiyati;
        otoparkSecildi = true;
        ozetOtopark.textContent = "+"+otoparkFiyati + " TL";
    } else {
        toplam = toplam - otoparkFiyati;
        otoparkSecildi = false;
        ozetOtopark.textContent = "-";
    }
    ozetToplam.textContent = toplam + " TL";
});



temizlik.addEventListener("click", function () {
    if (temizlikSecildi === false) {
        toplam = toplam + temizlikFiyati;
        temizlikSecildi = true;
        ozetTemizlik.textContent = "+"+temizlikFiyati + " TL";
    } else {
        toplam = toplam - temizlikFiyati;
        temizlikSecildi = false;
        ozetTemizlik.textContent = "-";
    }
    ozetToplam.textContent = toplam + " TL";
});



const girisTarihi = document.querySelector("#giris-tarihi");
const cikisTarihi = document.querySelector("#cikis-tarihi");
const kisiSayisi = document.querySelector("#kisi-bar");
const mesaj = document.querySelector("#mesaj");
const rezervasyonButonu = document.querySelector("#rezervasyon-butonu");
const adSoyad=document.querySelector("#ad-bar");
const telefonNumarasi=document.querySelector("#tel-bar");
const mail=document.querySelector("#mail-bar");

rezervasyonButonu.addEventListener("click", function () {

    mesaj.classList.remove("hata");
    mesaj.classList.remove("basarili");

    if (girisTarihi.value === "" || cikisTarihi.value === "") {
        mesaj.textContent = "Lütfen giriş ve çıkış tarihlerini seçin.";
        mesaj.classList.add("hata");
    } else if (kisiSayisi.value === "" || Number(kisiSayisi.value) < 1) {
        mesaj.textContent = "Lütfen kişi sayısını girin (en az 1).";
        mesaj.classList.add("hata");
    } else if(adSoyad.value==="" || telefonNumarasi.value==="" || mail.value===""){
        mesaj.textContent="Lütfen iletişim bilgilerini doldurunuz";
        mesaj.classList.add("hata");
    } else {
        mesaj.textContent = "Rezervasyonunuz oluşturuldu! Toplam: " + toplam + " TL";
        mesaj.classList.add("basarili");
    }
    
});
