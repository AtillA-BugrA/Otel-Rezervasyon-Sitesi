const otel=JSON.parse(localStorage.getItem("secilenOtel"));
const otelResim=document.querySelector("#otelResim");
const otelIsim=document.querySelector("#otelIsim");
const otelSehir=document.querySelector("#otelSehir");

otelIsim.textContent=otel.isim;
otelSehir.textContent=otel.sehir;
otelResim.src=otel.resim;