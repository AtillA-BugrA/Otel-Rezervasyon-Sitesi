const buton=document.querySelector("#tus");
const mesaj1=document.querySelector("#mesaj1");
const mesaj2=document.querySelector("#mesaj2");
const mesaj3=document.querySelector("#mesaj3");
const mesaj4=document.querySelector("#mesaj4");

const isim=document.querySelector("#isim");
const mail=document.querySelector("#mail");
const sikayet=document.querySelector("#sikayet");

buton.addEventListener("click",function(){
    if (isim.value===""){
        mesaj1.textContent="Lütfen isim-soyisim bilgilerinizi doldurun";
        mesaj1.classList.add("hataliForm2");
    }
    /*-----Regex------*/
    else if(/[^a-zA-ZçğıöşüÇĞİÖŞÜ ]/.test(isim.value)){
        mesaj1.textContent="İsim ve Soyisim Sadece Harflerden Oluşmalıdır!";
        mesaj1.classList.add("hataliForm2");
    }
    else{
        mesaj1.textContent="";
    }
    if(mail.value===""){
        mesaj2.textContent="Lütfen email adresinizi girin.";
        mesaj2.classList.add("hataliForm2");
    }
    else if(mail.value.includes("@")===false){
        mesaj2.textContent = "Lütfen email adresinizi doğru formda girin.";
        mesaj2.classList.add("hataliForm2");
    }
    else{
        mesaj2.textContent="";
    }
    if(sikayet.value===""){
        mesaj3.textContent="Lütfen şikayet formunu doldurun.";
        mesaj3.classList.add("hataliForm2");
    }
    else if(sikayet.value.length<50){
        mesaj3.textContent = "Şikayetiniz en az 50 karakterden oluşmalı";
        mesaj3.classList.add("hataliForm2");
    }
    else{
        mesaj3.textContent="";
    }
    if(mesaj1.textContent==="" && mesaj2.textContent==="" && mesaj3.textContent===""){
        mesaj4.textContent="Şikayetiniz Kayda Alınmıştır. Mağduriyetiniz En Kısa Sürede Giderilecektir."
        mesaj4.classList.add("basariliForm")
    }
})