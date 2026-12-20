const buton=document.querySelector("#tus");
const mesaj1=document.querySelector("#mesaj1");
const mesaj2=document.querySelector("#mesaj2");
const mesaj3=document.querySelector("#mesaj3");
const mesaj4=document.querySelector("#mesaj4");
const mesaj5=document.querySelector("#mesaj5");
const mesaj6=document.querySelector("#mesaj6");
const mesaj7=document.querySelector("#mesaj7");
const mesaj8=document.querySelector("#mesaj8");
const mesaj9=document.querySelector("#mesaj9");
const mesaj10=document.querySelector("#mesaj10");
const mesaj11=document.querySelector("#mesaj11");

/*-----Kullanıcı Bilgileri------*/
const isim=document.querySelector("#isim");
const soyad=document.querySelector("#soyad");
const mail=document.querySelector("#mail");
const dogum=document.querySelector("#dogum");
const erkek=document.querySelector("#erkek");
const kadin=document.querySelector("#kadin");
const belirtmiyor=document.querySelector("#belirtmiyor");

/*-----Ödeme Bilgileri------*/
const kartSahibi=document.querySelector("#kartSahibi");
const kartNo=document.querySelector("#kartNo");
const sonKullanma=document.querySelector("#sonKullanma");
const guvenlikKodu=document.querySelector("#guvenlikKodu");

/*-----Şifre------*/
const sifre=document.querySelector("#sifre");
const sifreTekrar=document.querySelector("#sifreTekrar");

buton.addEventListener("click",function(){
    /*-----İsim------*/
    if(isim.value===""){
        mesaj1.textContent="Lütfen isminizi girin.";
        mesaj1.classList.add("hataliForm2");
    }
    else if(/[^a-zA-ZçğıöşüÇĞİÖŞÜ ]/.test(isim.value)){
        mesaj1.textContent="İsim Sadece Harflerden Oluşmalıdır!";
        mesaj1.classList.add("hataliForm2");
    }
    else{
        mesaj1.textContent="";
    }
    /*-----Soyad------*/
    if(soyad.value===""){
        mesaj2.textContent="Lütfen soyadınızı girin.";
        mesaj2.classList.add("hataliForm2");
    }
    else if(/[^a-zA-ZçğıöşüÇĞİÖŞÜ ]/.test(soyad.value)){
        mesaj2.textContent="Soyad Sadece Harflerden Oluşmalıdır!";
        mesaj2.classList.add("hataliForm2");
    }
    else{
        mesaj2.textContent="";
    }
    /*-----Email------*/
    if(mail.value===""){
        mesaj3.textContent="Lütfen email adresinizi girin.";
        mesaj3.classList.add("hataliForm2");
    }
    else if(mail.value.includes("@")===false){
        mesaj3.textContent="Lütfen email adresinizi doğru formda girin.";
        mesaj3.classList.add("hataliForm2");
    }
    else{
        mesaj3.textContent="";
    }
    /*-----Doğum Tarihi------*/
    if(dogum.value===""){
        mesaj4.textContent="Lütfen doğum tarihinizi seçin.";
        mesaj4.classList.add("hataliForm2");
    }
    else{
        mesaj4.textContent="";
    }
    /*-----Cinsiyet------*/
    if(erkek.checked===false && kadin.checked===false && belirtmiyor.checked===false){
        mesaj5.textContent="Lütfen bir seçenek işaretleyin.";
        mesaj5.classList.add("hataliForm2");
    }
    else{
        mesaj5.textContent="";
    }
    /*-----Kart Sahibi------*/
    if(kartSahibi.value===""){
        mesaj6.textContent="Lütfen kart sahibinin adını girin.";
        mesaj6.classList.add("hataliForm2");
    }
    else if(/[^a-zA-ZçğıöşüÇĞİÖŞÜ ]/.test(kartSahibi.value)){
        mesaj6.textContent="Kart Sahibi Sadece Harflerden Oluşmalıdır!";
        mesaj6.classList.add("hataliForm2");
    }
    else{
        mesaj6.textContent="";
    }
    /*-----Kart Numarası------*/
    if(kartNo.value===""){
        mesaj7.textContent="Lütfen kart numaranızı girin.";
        mesaj7.classList.add("hataliForm2");
    }
    else if(kartNo.value.length!==16){
        mesaj7.textContent="Kart numarası 16 haneli olmalıdır.";
        mesaj7.classList.add("hataliForm2");
    }
    else{
        mesaj7.textContent="";
    }
    /*-----Son Kullanma Tarihi------*/
    if(sonKullanma.value===""){
        mesaj8.textContent="Lütfen son kullanma tarihini seçin.";
        mesaj8.classList.add("hataliForm2");
    }
    else{
        mesaj8.textContent="";
    }
    /*-----Güvenlik Kodu------*/
    if(guvenlikKodu.value===""){
        mesaj9.textContent="Lütfen güvenlik kodunu girin.";
        mesaj9.classList.add("hataliForm2");
    }
    else if(guvenlikKodu.value.length!==3){
        mesaj9.textContent="Güvenlik kodu 3 haneli olmalıdır.";
        mesaj9.classList.add("hataliForm2");
    }
    else{
        mesaj9.textContent="";
    }
    /*-----Şifre------*/
    if(sifre.value===""){
        mesaj10.textContent="Lütfen bir şifre belirleyin.";
        mesaj10.classList.add("hataliForm2");
    }
    else if(sifre.value.length<8){
        mesaj10.textContent="Şifreniz en az 8 karakterden oluşmalı.";
        mesaj10.classList.add("hataliForm2");
    }
    else{
        mesaj10.textContent="";
    }
    /*-----Şifre Tekrarı------*/
    if(sifreTekrar.value===""){
        mesaj11.textContent="Lütfen şifrenizi tekrar girin.";
        mesaj11.classList.add("hataliForm2");
    }
    else if(sifreTekrar.value!==sifre.value){
        mesaj11.textContent="Şifreler birbiriyle uyuşmuyor.";
        mesaj11.classList.add("hataliForm2");
    }
    else{
        mesaj11.textContent="";
    }
    if(mesaj1.textContent==="" && mesaj2.textContent==="" && mesaj3.textContent==="" && mesaj4.textContent==="" && mesaj5.textContent==="" && mesaj6.textContent==="" && mesaj7.textContent==="" && mesaj8.textContent==="" && mesaj9.textContent==="" && mesaj10.textContent==="" && mesaj11.textContent===""){
        localStorage.setItem("isim",isim.value);
        localStorage.setItem("mail",mail.value);
        localStorage.setItem("sifre",sifre.value);
        location.href="login.html";
    }
})

