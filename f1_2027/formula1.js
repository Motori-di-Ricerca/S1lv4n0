window.addEventListener("DOMContentLoaded", function () {
    const calendarData = [
        {
            id: 24,
            logo: "img/abudhabi.jpg",
            gp: "GP Abu Dhabi",
            data: "10 - 12 dicembre 2027",
            luogo: "Yas Marina Circuit",
            sprint: true
        },
        {
            id: 2,
            logo: "img/arabiasaudita.jpg",
            gp: "GP Arabia Saudita",
            data: "19 - 21 marzo 2027",
            luogo: "Jeddah Street Circuit",
        },
        {
            id: 3,
            logo: "img/australia.jpg",
            gp: "GP Australia",
            data: "2 - 4 aprile 2027",
            luogo: "Albert Park Circuit",
            sprint: true
        },
        {
            id: 11,
            logo: "img/austria.jpg",
            gp: "GP Austria",
            data: "9 - 11 luglioo 2027",
            luogo: "Red Bull Ring"
        },
        {
            id: 16,
            logo: "img/azerbaijan.jpg",
            gp: "GP Azerbaijan",
            data: "24 - 26 settembre 2027",
            luogo: "Baku street circuit"
        },
        {
            id: 1,
            logo: "img/bahrain.jpg",
            gp: "GP Bahrain",
            data: "12 - 14 marzo 2027",
            luogo: "Bahrain International Circuit",
            sprint: true
        },
        {
            id: 12,
            logo: "img/belgio.jpg",
            gp: "GP Belgio",
            data: "23 - 25 luglio 2027",
            luogo: "Spa-Francorchamps Circuit"
        },
        {
            id: 21,
            logo: "img/brasile.jpg",
            gp: "GP Brasile ",
            data: "5 - 7 novembre 2027",
            luogo: "Autodromo Interlagos",
            sprint: true
        },
        {
            id: 7,
            logo: "img/canada.jpg",
            gp: "GP Canada ",
            data: "20 - 23 maggio 2027",
            luogo: "Circuit Gilles Villeneuve",
            sprint: true
        },
        {
            id: 5,
            logo: "img/cina.jpg",
            gp: "GP Cina",
            data: "16 - 18 aprile 2027",
            luogo: "Shanghai International Circuit"
        },
        {
            id: 4,
            logo: "img/giappone.jpg",
            gp: "GP Giappone",
            data: "9 - 11 aprile 2027",
            luogo: "Suzuka Circuit",
            sprint: true
        },
        {
            id: 10,
            logo: "img/granbretagna.jpg",
            gp: "GP Gran Bretagna",
            data: "2 - 4 luglio 2027",
            luogo: "Silverstone Circuit",
            sprint: true
        },
        {
            id: 14,
            logo: "img/italia.jpg",
            gp: "GP Italia",
            data: "3 - 5 settembre 2027",
            luogo: "Autodromo Nazionale Monza",
            sprint: true
        },
        {
            id: 22,
            logo: "img/lasvegas.jpg",
            gp: "GP Las Vegas",
            data: "18 - 20 novembre 2027",
            luogo: "Las Vegas Strip Circuit"
        },
        {
            id: 15,
            logo: "img/spagna.jpg",
            gp: "GP Madrid",
            data: "10 - 12 settembre 2027",
            luogo: "Circuito de Madring"
        },
        {
            id: 6,
            logo: "img/maiami.jpg",
            gp: "GP Miami",
            data: "30 aprile - 2 maggio 2027",
            luogo: "Miami International Autodrome"
        },
        {
            id: 20,
            logo: "img/messico.jpg",
            gp: "GP Messico",
            data: "29 - 31 ottobre 2027",
            luogo: "Autodromo Hermanos Rodriguez"
        },
        {
            id: 8,
            logo: "img/monaco.jpg",
            gp: "GP Monaco ",
            data: "4 - 6 giugno 2027",
            luogo: "Monaco Circuit",
            sprint: true
        },
           {
            id: 23,
            logo: "img/qatar.jpg",
            gp: "GP Qatar",
            data: "3 - 5 dicembre 2027",
            luogo: "Lusail International Circuit",
            sprint: true
        },
        {
            id: 18,
            logo: "img/singapore.jpg",
            gp: "GP Singapore",
            data: "8 -10 ottobre 2027",
            luogo: "Singapore Circuit"
        },
         {
            id: 13,
            logo: "img/ungheria.jpg",
            gp: "GP Ungheria",
            data: "30 luglio - 1 agosto 2027",
            luogo: "Hungaroring"
        },
        {
            id: 19,
            logo: "img/usa.jpg",
            gp: "GP Usa",
            data: "22 - 24 ottobre 2027",
            luogo: "Circuit of The Americas"
        },
        {
            id: 17,
            logo: "img/turchia.jpg",
            gp: "GP Turchia",
            data: "1 -3 ottobre 2027",
            luogo: "Istanbul Park",
        },
        {
            id: 9,
            logo: "img/portogallo.jpg",
            gp: "GP Portogallo",
            data: "18 -20 giugno 2027",
            luogo: "Autodromo Internacional do Algarve",
        }
    ];

    calendarData.sort((a, b) => a.id - b.id);

    const container = document.querySelector(".calendar-container");

    const leftTable = document.createElement("table");
    const rightTable = document.createElement("table");

    const createHeader = () => {
        const thead = document.createElement("thead");
        thead.innerHTML = `
            <tr>
                <th>Stato</th>
                <th>Gran Premio</th>
                <th>Data</th>
                <th>Tracciato</th>
            </tr>
        `;
        return thead;
    };

    leftTable.appendChild(createHeader());
    rightTable.appendChild(createHeader());

    const leftBody = document.createElement("tbody");
    const rightBody = document.createElement("tbody");

    calendarData.forEach((item, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><img src="${item.logo}" alt="Bandiera ${item.gp}" style="height:25px;"/></td>
     <td>
    ${item.gp}
    ${item.sprint ? `<img src="img/sprint.jpg" alt="Sprint" style="height:14px; margin-left:2px; vertical-align:middle;">` : ""}
</td>

            <td>${item.data}</td>
            <td><a href="#" onclick="showImagePopup('${getImageFilenameFromGP(item.gp)}', '${item.luogo}'); return false;">
                ${item.luogo}
            </a></td>
        `;

        if (index < calendarData.length / 2) {
            leftBody.appendChild(tr);
        } else {
            rightBody.appendChild(tr);
        }
    });

    leftTable.appendChild(leftBody);
    rightTable.appendChild(rightBody);

    container.appendChild(leftTable);
    container.appendChild(rightTable);
});
    function getImageFilenameFromGP(gpName) {
        return "img/" + "t" + gpName.toLowerCase().replace("gp ", "").replace(/\s+/g, "") + ".jpg";
    }


function getImageFilenameFromGP(gpName) {
    return "img/t" + gpName.toLowerCase().replace("gp ", "").replace(/\s+/g, "") + ".jpg";
}


function showImagePopup(imgSrc, title) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modal-image");
    const modalTitle = document.getElementById("modal-title");

    modalImg.src = imgSrc;
    modalTitle.textContent = title;
    modal.style.display = "flex";
}

// Chiusura modale al click sulla X
document.querySelector(".close-button").addEventListener("click", () => {
    document.getElementById("imageModal").style.display = "none";
});

// Chiusura modale cliccando fuori dal contenuto
window.addEventListener("click", function (event) {
    const modal = document.getElementById("imageModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
});



// GIF footer dinamico
function populateFooterGIFs(gifA, gifB) {
    const footer = document.getElementById('footer-gif-bar');
    footer.innerHTML = '';

    const screenWidth = window.innerWidth;
    const gifWidth = 40;
    const numGifs = Math.ceil(screenWidth / gifWidth);

    for (let i = 0; i < numGifs; i++) {
        const gif = document.createElement('img');
        gif.src = i % 2 === 0 ? gifA : gifB;
        gif.alt = 'Decorazione';
        footer.appendChild(gif);
    }
}

window.addEventListener('load', () => {
    populateFooterGIFs('img/gif06.gif', 'img/gif07.gif');
});

window.addEventListener('resize', () => {
    populateFooterGIFs('img/gif06.gif', 'img/gif07.gif');
});
