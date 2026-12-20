const mail=document.querySelector("#mail");
const sifre=document.querySelector("#sifre");
const buton=document.querySelector("#tus");
const mesaj1=document.querySelector("#mesaj1");
const mesaj2=document.querySelector("#mesaj2");

buton.addEventListener("click",function(){

    if(mail.value===""){
        mesaj1.textContent = "Lütfen email adresinizi girin.";
        mesaj1.classList.add("hataliForm");
    }
    else if(mail.value.includes("@")===false){
        mesaj1.textContent = "Lütfen email adresinizi doğru formda girin.";
        mesaj1.classList.add("hataliForm");
    }
    else{
        mesaj1.textContent="";
    }

    if(sifre.value===""){
        mesaj2.textContent = "Lütfen şifrenizi girin.";
        mesaj2.classList.add("hataliForm");
    }
    else{
        mesaj2.textContent="";
    }

    if(mesaj1.textContent==="" && mesaj2.textContent===""){
        if(localStorage.getItem("mail")===mail.value && localStorage.getItem("sifre")===sifre.value){
            localStorage.setItem("girisYapildi","evet");
            location.href="taslak.html";
        }
        else{
            mesaj2.textContent="Email veya şifre yanlış.";
            mesaj2.classList.add("hataliForm");
        }
        
    }
})

mail.addEventListener("input",function(){
    mesaj1.textContent="";
})

sifre.addEventListener("input", function(){
    mesaj2.textContent="";
})
