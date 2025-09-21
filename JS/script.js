const container  = document.querySelector(".container");
const qrCodeBtn = document.querySelector("#qr-form button");

const qrCodeInput = document.querySelector("#qr-form input");
const qrCodeImg = document.querySelector("#qr-code img")
//Eventos
function generateQrCode() {

    const qrCodeinputValue = qrCodeInput.value; 

    if (!qrCodeinputValue) return;

    qrCodeBtn.innerHTML = "Gerando Código..."

    qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrCodeinputValue}`;

    qrCodeImg.addEventListener("load", () => {
        container.classList.add("active");
        qrCodeBtn.innerText = "Código criado!"
    });

}

qrCodeBtn.addEventListener("click", () => {
    generateQrCode();
})

qrCodeInput.addEventListener("keidown", (e) => {
    if (e.code === "Enter") {
        generateQrCode();
    }
    generateQrCode();
});

//Limpar área di código

qrCodeInput.addEventListener("keyup", () => {
   if (!qrCodeInput.value) {
    container.classList.remove("active");
    qrCodeBtn.innerText = "Gerar QR Code"
   } 
});