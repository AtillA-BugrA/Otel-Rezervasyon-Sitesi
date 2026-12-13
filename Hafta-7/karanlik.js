const button=document.querySelector("#dark");
const body=document.querySelector("#body");
let backround=true;
body.classList.remove("aydinlik");
body.classList.remove("karanlik");
button.addEventListener("click",function(){
    if (backround==true){
        body.classList.add("karanlik");
        body.classList.remove("aydinlik");
        backround=false;
    }
    else{
        body.classList.add("aydinlik");
        body.classList.remove("karanlik");
        backround=true;
    }

})