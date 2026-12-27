const rezListesi=document.querySelector("#rezListesi");
const bosMesaj=document.querySelector("#bosMesaj");

const liste=JSON.parse(localStorage.getItem("rezervasyonlar"));

if(liste===null || liste.length===0){
    bosMesaj.textContent="Henüz rezervasyonunuz yok.";
}
else{
    for(let i=0;i<liste.length;i++){
        rezListesi.innerHTML = rezListesi.innerHTML +
            "<div class='rez-kart'>" +
                "<img src='" + liste[i].resim + "'>" +
                "<h3>" + liste[i].otel + "</h3>" +
                "<p>Giriş: " + liste[i].giris + "</p>" +
                "<p>Çıkış: " + liste[i].cikis + "</p>" +
                "<p>Kişi Sayısı: " + liste[i].kisi + "</p>" +
                "<p>Toplam: " + liste[i].top + " TL</p>" +
                "<button class='iptal' onclick='iptalEt(" + i + ")'>İptal Et</button>" +
            "</div>";
    }
}

/*-----Rezervasyon İptali------*/
function iptalEt(sira){
    liste.splice(sira,1);
    localStorage.setItem("rezervasyonlar",JSON.stringify(liste));
    location.reload();
}
