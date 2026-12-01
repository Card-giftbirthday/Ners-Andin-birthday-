document.addEventListener("DOMContentLoaded", function () {
  
  const backgroundMusic =
        document.getElementById("backgroundMusic");

    if (backgroundMusic) {
        backgroundMusic.volume = 0.35;
    } else {
        console.warn("Elemen audio belum ditemukan!");
    }

const opening = document.getElementById("opening");

const birthday = document.getElementById("birthday");

const personalMessage = document.getElementById("personal-message");

const visitorResponse = document.getElementById("visitor-response");

const startButton = document.getElementById("startButton");

const nextButton = document.getElementById("nextButton");

const responseButton = document.getElementById("responseButton");

const messageForm = document.getElementById("messageForm");

const visitorName = document.getElementById("visitorName");

const visitorMessage = document.getElementById("visitorMessage");

const successMessage = document.getElementById("successMessage");

if (
    !opening ||
    !birthday ||
    !personalMessage ||
    !visitorResponse ||
    !startButton ||
    !nextButton ||
    !responseButton ||
    !messageForm ||
    !visitorName ||
    !visitorMessage ||
    !successMessage
) {

    console.error("Ada elemen HTML yang tidak ditemukan!");

    return;
}
opening.hidden = false;

birthday.hidden = true;

personalMessage.hidden = true;

visitorResponse.hidden = true;

startButton.addEventListener("click", function () {

    opening.hidden = true;
    birthday.hidden = false;

  if (backgroundMusic) {
    backgroundMusic.play();
  }

    personalMessage.hidden = true;
    visitorResponse.hidden = true;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

nextButton.addEventListener("click", function () {

    opening.hidden = true;

    birthday.hidden = true;

    personalMessage.hidden = false;

    visitorResponse.hidden = true;


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

responseButton.addEventListener("click", function () {

    opening.hidden = true;

    birthday.hidden = true;

    personalMessage.hidden = true;

    visitorResponse.hidden = false;


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
  
messageForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = visitorName.value.trim();
    const message = visitorMessage.value.trim();

    if (name === "" || message === "") {
        alert("Nama dan pesan harus diisi!");
        return;
    }

    const submitButton = messageForm.querySelector(
        'button[type="submit"]'
    );

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Mengirim...";
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("message", message);
    formData.append("_subject", "Pesan Ulang Tahun dari " + name);

    try {
        const response = await fetch(
            "https://formspree.io/f/xeagblla",
            {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("Pengiriman gagal");
        }

        messageForm.hidden = true;
        successMessage.textContent =
            "Terima kasih! Pesanmu berhasil dikirim. 🌷";
        successMessage.hidden = false;

    } catch (error) {
        alert("Pesan gagal dikirim. Periksa koneksi internet dan coba lagi.");

    } finally {
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "Kirim Pesan";
        }
    }
});
});