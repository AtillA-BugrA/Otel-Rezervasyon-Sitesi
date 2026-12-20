const button=document.querySelector("#dark");
const body=document.querySelector("#body");
let backround=true;


if (localStorage.getItem("tema") === "karanlik") {
    body.classList.add("karanlik");
    backround=false;
}

button.addEventListener("click",function(){
    if (backround==true){
        body.classList.add("karanlik");
        localStorage.setItem("tema", "karanlik");
        backround=false;
    }
    else{
        body.classList.remove("karanlik");
        localStorage.setItem("tema", "aydinlik");
        backround=true;
    }

})