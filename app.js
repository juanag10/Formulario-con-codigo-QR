document.getElementById("photo").addEventListener("change", function (e) {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = function () {
        document.getElementById("previewImg").src = reader.result;
    };

    if (file) {
        reader.readAsDataURL(file);
    }
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;

    // vCard sin imagen (compatible con todos los celulares)
    const vCard = `BEGIN:VCARD
VERSION:3.0
FN:${name}
TEL;CELL:${phone}
EMAIL:${email}
END:VCARD`;

    const qrContainer = document.getElementById("qrcode");
    qrContainer.innerHTML = "";
    qrContainer.style.display = "block";

    new QRCode(qrContainer, {
        text: vCard,
        width: 230,
        height: 230
    });
});
