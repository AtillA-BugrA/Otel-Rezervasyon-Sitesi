

const kahvaltiFiyati = 1200;
const otoparkFiyati = 4500;
const temizlikFiyati = 2500;

let toplam = 0;            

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
const girisTarihi = document.querySelector("#giris-tarihi");
const cikisTarihi = document.querySelector("#cikis-tarihi");
const gece=document.querySelector("#gece");
const fiyat=document.querySelector("#fiyat");

let odaFiyati=0;   

function gece_say(){
    if(girisTarihi.value==="" || cikisTarihi.value===""){
        gece.textContent="Tarih Seçilmedi";   
    }
    else{
        const giris=new Date(girisTarihi.value);
        const cikis=new Date(cikisTarihi.value);
        const fark=(cikis-giris)/(1000*60*60*24);

        toplam=toplam-odaFiyati;   

        if(fark<=0){
            gece.textContent="0 Gece";
            fiyat.textContent="0 TL";
            odaFiyati=0;
        }
        else{
            gece.textContent=fark+ " Gece";
            odaFiyati=otel.fiyat*fark;
            fiyat.textContent=odaFiyati+" TL";
        }

        toplam=toplam+odaFiyati;   
        ozetToplam.textContent = +toplam + " TL";
    }
}

girisTarihi.addEventListener("change",gece_say)
cikisTarihi.addEventListener("change",gece_say)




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


const kisiSayisi = document.querySelector("#kisi-bar");
const mesaj = document.querySelector("#mesaj");
const rezervasyonButonu = document.querySelector("#rezervasyon-butonu");
const adSoyad=document.querySelector("#ad-bar");
const telefonNumarasi=document.querySelector("#tel-bar");
const mail=document.querySelector("#mail-bar");

const mesajI=document.querySelector("#isimMesaj")
const mesajM=document.querySelector("#mailMesaj")
const mesajT=document.querySelector("#telMesaj")
const mesajG=document.querySelector("#girisMesaj")
const mesajC=document.querySelector("#cikisMesaj")
const mesajK=document.querySelector("#kisiMesaj")

rezervasyonButonu.addEventListener("click", function () {

    mesaj.textContent="";
    mesaj.classList.remove("hata");
    mesaj.classList.remove("basarili");

    /*-----Giriş Tarihi------*/
    if(girisTarihi.value===""){
        mesajG.textContent="Lütfen giriş tarihini seçin.";
        mesajG.classList.add("hataliForm2");
    }
    else{
        mesajG.textContent="";
    }
    /*-----Çıkış Tarihi------*/
    if(cikisTarihi.value===""){
        mesajC.textContent="Lütfen çıkış tarihini seçin.";
        mesajC.classList.add("hataliForm2");
    }
    else if(girisTarihi.value!=="" && cikisTarihi.value<=girisTarihi.value){
        mesajC.textContent="Çıkış tarihi giriş tarihinden sonra olmalıdır.";
        mesajC.classList.add("hataliForm2");
    }
    else{
        mesajC.textContent="";
    }
    /*-----Kişi Sayısı------*/
    if(kisiSayisi.value==="" || Number(kisiSayisi.value)<1){
        mesajK.textContent="Lütfen kişi sayısını girin (en az 1).";
        mesajK.classList.add("hataliForm2");
    }
    else{
        mesajK.textContent="";
    }
    /*-----Ad Soyad------*/
    if(adSoyad.value===""){
        mesajI.textContent="Lütfen adınızı ve soyadınızı girin.";
        mesajI.classList.add("hataliForm2");
    }
    else if(/[^a-zA-ZçğıöşüÇĞİÖŞÜ ]/.test(adSoyad.value)){
        mesajI.textContent="Ad Soyad Sadece Harflerden Oluşmalıdır!";
        mesajI.classList.add("hataliForm2");
    }
    else{
        mesajI.textContent="";
    }
    /*-----Telefon------*/
    if(telefonNumarasi.value===""){
        mesajT.textContent="Lütfen telefon numaranızı girin.";
        mesajT.classList.add("hataliForm2");
    }
    else if(telefonNumarasi.value.length<10){
        mesajT.textContent="Telefon numarası en az 10 haneli olmalıdır.";
        mesajT.classList.add("hataliForm2");
    }
    else{
        mesajT.textContent="";
    }
    /*-----Email------*/
    if(mail.value===""){
        mesajM.textContent="Lütfen email adresinizi girin.";
        mesajM.classList.add("hataliForm2");
    }
    else if(mail.value.includes("@")===false){
        mesajM.textContent="Lütfen email adresinizi doğru formda girin.";
        mesajM.classList.add("hataliForm2");
    }
    else{
        mesajM.textContent="";
    }
    
    if(mesajG.textContent==="" && mesajC.textContent==="" && mesajK.textContent==="" && mesajI.textContent==="" && mesajT.textContent==="" && mesajM.textContent===""){
        mesaj.textContent = "Rezervasyonunuz oluşturuldu! Toplam: " + toplam + " TL";
        mesaj.classList.add("basarili");
        const rezervasyon={
            otel:otel.isim,
            resim:otel.resim,
            giris:girisTarihi.value,
            cikis:cikisTarihi.value,
            kisi:kisiSayisi.value,
            ad_soyad:adSoyad.value,
            tel:telefonNumarasi.value,
            eMail:mail.value,
            top:toplam
        };

        /*-----Rezervasyonu Listeye Ekleme------*/
        let liste=JSON.parse(localStorage.getItem("rezervasyonlar"));
        if(liste===null){
            liste=[];
        }
        liste.push(rezervasyon);
        localStorage.setItem("rezervasyonlar",JSON.stringify(liste));
    }
});

