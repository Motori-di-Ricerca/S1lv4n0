// JavaScript source code

// Array di link corrispondenti ai pulsanti della sidebar
const linkPulsanti = [
    "trieste/trieste.html", // Indirizzi utili di Trieste
    "meteo/meteo.html", // Meteo
    "auto/auto.html", // Auto
    "f1_2027/formula1.html", // Calendario Formula 1 2027
    "elettrodomestici/elettrodomestici.html", // Audio TV Elettrodomestici
    "computer/computer.html", // Computer e Telefonia
    "astronomia/astronomia.html", // Astronomia
];

// Event listener sui pulsanti della sidebar
document.querySelectorAll(".sidebar button").forEach((button, index) => {
    button.addEventListener("click", () => {
        const url = linkPulsanti[index];
        if (url) {
            window.location.href = url;
        }
    });
});

const immagini = [
    { src: "img/alice.jpg", href: "https://www.tim.it/fisso-e-mobile/servizi/tim-mail", alt: "Immagine 1" },
    { src: "img/yahoo.jpg", href: "http://www.yahoo.it/", alt: "Immagine 2" },
    { src: "img/libero.gif", href: "http://www.libero.it/", alt: "Immagine 3" },
    { src: "img/tiscali.gif", href: "http://www.tiscali.it/", alt: "Immagine 4" },
    { src: "img/google.gif", href: "http://www.google.it/", alt: "Immagine 5" },
    { src: "img/youtube.gif", href: "http://www.youtube.com/", alt: "Immagine 6" },
    { src: "img/amazon.jpg", href: "http://www.amazon.it/", alt: "Immagine 7" },
    { src: "img/gpt.gif", href: "https://chatgpt.com", alt: "Immagine 8" },
    { src: "img/ask.gif", href: "http://it.ask.com/", alt: "Immagine 9" },
    { src: "img/bing.jpg", href: "http://www.bing.com/", alt: "Immagine 10" },
    { src: "img/istella.gif", href: "http://www.istella.it/", alt: "Immagine 11" },
    { src: "img/gemini.jpg", href: "https://gemini.google.com", alt: "Immagine 12" },
];

aggiungiImmaginiConLink(immagini);

function aggiungiImmaginiConLink(listaImmagini) {
    const griglia = document.querySelector(".image-grid");
    if (!griglia) return;

    griglia.innerHTML = "";

    listaImmagini.forEach((item) => {
        const link = document.createElement("a");
        link.href = item.href;

        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt || "immagine";

        link.appendChild(img);
        griglia.appendChild(link);
    });
}

function populateFooterGIFs(gifA, gifB) {
    const footer = document.getElementById("footer-gif-bar");
    if (!footer) return;

    footer.innerHTML = "";

    const screenWidth = window.innerWidth;
    const gifWidth = 40;
    const numGifs = Math.ceil(screenWidth / gifWidth);
    const passa = document.getElementById("passa");
    const passaimg = document.getElementById("passaimg");

    if (passa) passa.volume = 0.3;
    if (passaimg) passaimg.volume = 0.3;

    for (let i = 0; i < numGifs; i++) {
        const gif = document.createElement("img");
        gif.src = i % 2 === 0 ? gifA : gifB;
        gif.alt = "Decorazione";
        footer.appendChild(gif);
    }
}

let ultimoHoverBtn = null;

document.addEventListener("mouseover", (e) => {
    const passa = document.getElementById("passa");
    const passaimg = document.getElementById("passaimg");

    if (e.target.closest(".sidebar button")) {
        if (passa) playSound(passa);
        return;
    }

    const bottomBtn = e.target.closest(".bottom-btn");
    if (bottomBtn && bottomBtn !== ultimoHoverBtn) {
        ultimoHoverBtn = bottomBtn;
        if (passaimg) playSound(passaimg);
        return;
    }

    if (
        (e.target.matches(".image-grid img") || e.target.matches(".bottom-images img")) &&
        passaimg
    ) {
        playSound(passaimg);
    }
});

document.addEventListener("mouseout", (e) => {
    const bottomBtn = e.target.closest(".bottom-btn");
    if (bottomBtn && !bottomBtn.contains(e.relatedTarget)) {
        ultimoHoverBtn = null;
    }
});

window.addEventListener("load", () => {
    populateFooterGIFs("img/gif06.gif", "img/gif07.gif");
});

window.addEventListener("resize", () => {
    populateFooterGIFs("img/gif06.gif", "img/gif07.gif");
});

function playSound(audio) {
    audio.currentTime = 0;
    audio.play().catch(() => { });
}
