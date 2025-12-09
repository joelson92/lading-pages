// ANIMAÇÃO DE SCROLL
const sections = document.querySelectorAll(".fade-section");

function revealOnScroll() {
    sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100)
            sec.classList.add("visible");
    });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// WHATSAPP
document.getElementById("sendWhatsapp").addEventListener("click", () => {
    const text = document.getElementById("whatsappMessage").value;

    const link =
        "https://wa.me/5591982921050?text=" +
        encodeURIComponent(text || "Olá! Tenho interesse no OperaFood.");

    window.open(link, "_blank");
});

// EMAIL VIA MAILTO
function sendEmailMessage() {
    const name = document.getElementById("emailName").value;
    const email = document.getElementById("emailAddress").value;
    const subject = document.getElementById("emailSubject").value;
    const message = document.getElementById("emailMessage").value;

    const mailto =
        "mailto:iadevs815@gmail.com"
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(
            `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`
        );

    window.location.href = mailto;
}