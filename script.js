
const qrBox = document.getElementById("imgBox");
const qrImage = document.getElementById("qrImage") 
const qrText = document.getElementById("qrText");
const btn = document.getElementById("btn");
const p = document.getElementById("err");

function generateQR(){
    if(qrText.value.length>0){
        p.innerHTML = "";   
        qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="+ qrText.value;

    }
    else{
        p.innerHTML = "*please Enter Your Text";
    }
    

    

}

btn.addEventListener("click",()=>{
    generateQR()
});