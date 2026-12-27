const yazi=document.querySelector("#merhaba");
const sembol=document.querySelector("#loginButton");
const cikisButonu=document.querySelector("#cikis");

if(localStorage.getItem("girisYapildi")==="evet"){
    yazi.textContent="Merhaba " + localStorage.getItem("isim");
    sembol.classList.add("gizli");
    cikisButonu.classList.remove("gizli");
}
cikisButonu.addEventListener("click",function(){
    localStorage.removeItem("girisYapildi");
    yazi.textContent="";
    sembol.classList.remove("gizli");
    cikisButonu.classList.add("gizli");
})