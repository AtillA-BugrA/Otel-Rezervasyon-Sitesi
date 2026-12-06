const button=document.querySelector("#dark");
const body=document.querySelector("#body");
let backround=true;

button.addEventListener("click",function(){
    if (backround==true){
        body.classList.add("karanlik");
        backround=false;
    }
    else{
        body.classList.remove("karanlik");
        backround=true;
    }

})