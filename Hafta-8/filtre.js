const filtre=document.querySelector("#filtre-butonu");
const sehir=document.querySelector("#sehir-sec");
const fiyat=document.querySelector("#fiyat-sec")
const otel1=document.querySelector("#otel1");
const otel2=document.querySelector("#otel2");
const otel3=document.querySelector("#otel3");
const otel4=document.querySelector("#otel4");
const otel5=document.querySelector("#otel5");
filtre.addEventListener("click",function(){
    if (sehir.value==="hepsi"){
        otel1.classList.remove("gizli");
        otel2.classList.remove("gizli");
        otel3.classList.remove("gizli");
        otel4.classList.remove("gizli");
        otel5.classList.remove("gizli");
    }
    else if(sehir.value==="istanbul"){
        otel1.classList.remove("gizli");
        otel2.classList.add("gizli");
        otel3.classList.add("gizli");
        otel4.classList.add("gizli");
        otel5.classList.remove("gizli");
    }
    else if(sehir.value==="antalya"){
        otel1.classList.add("gizli");
        otel2.classList.remove("gizli");
        otel3.classList.add("gizli");
        otel4.classList.add("gizli");
        otel5.classList.add("gizli");
    }
    else if(sehir.value==="izmir"){
        otel1.classList.add("gizli");
        otel2.classList.add("gizli");
        otel3.classList.remove("gizli");
        otel4.classList.add("gizli");
        otel5.classList.add("gizli");
    }
    else{
        otel1.classList.add("gizli");
        otel2.classList.add("gizli");
        otel3.classList.add("gizli");
        otel4.classList.remove("gizli");
        otel5.classList.add("gizli");
    }
})

/*-------------otelleri rezervasyona bağlama--------------------*/
otel1.addEventListener("click",function(){
    const secilen={
        isim:"Bosphorus Palace",
        sehir:"İstanbul",
        fiyat:4500,
        resim:"574373976.jpg"
    };
    localStorage.setItem("secilenOtel",JSON.stringify(secilen));
})

otel2.addEventListener("click",function(){
    const secilen={
        isim:"Lara Resort",
        sehir:"Antalya",
        fiyat:5200,
        resim:"ilica-otel-spa-thermal.jpg"
    };
    localStorage.setItem("secilenOtel",JSON.stringify(secilen));
})

otel3.addEventListener("click",function(){
    const secilen={
        isim:"Aegean Blue",
        sehir:"İzmir",
        fiyat:3400,
        resim:"a4d90038.webp"
    };
    localStorage.setItem("secilenOtel",JSON.stringify(secilen));
})

otel4.addEventListener("click",function(){
    const secilen={
        isim:"Lena Resort",
        sehir:"Fethiye",
        fiyat:4750,
        resim:"6bd80ae4.avif"
    };
    localStorage.setItem("secilenOtel",JSON.stringify(secilen));
})

otel5.addEventListener("click",function(){
    const secilen={
        isim:"Bluesky Luxury Resort",
        sehir:"İstanbul",
        fiyat:8500,
        resim:"caption.jpg"
    };
    localStorage.setItem("secilenOtel",JSON.stringify(secilen));
})