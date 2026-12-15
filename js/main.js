(() => {
//1. Navigatie
        const $nav = document.getElementById("nav");

    function generateHTMLForNavigation(navigation) {

        let navTarget;
        if (navigation.type == "external") {
            navTarget = "_blank";
        } else {
            navTarget = "_self";
        }

        return `
            <a href=${navigation.link} type=${navigation.type} target=${navTarget}>${navigation.name}</a>
        `;
    }

    function generateHTMLForNavigations(navigation) {
        let html = "";
    for (const navCard of navigation) {
        html += generateHTMLForNavigation(navCard);
    }
        return html;
    }

    $nav.innerHTML = generateHTMLForNavigations(navigation);


//2. Event kolommen
    const $list = document.getElementById("list");
    const $modal = document.getElementById('modal');

    function generateHTMLForEvent(event) {
        return `
            <div class='card' data-id="${event.id}">
                <img src="${event.event.image}" />
                <h2>${event.event.name}</h2>
                <p>${event.stage} | ${timeEvents(event)}</p>
            </div>
        `;
    }

    function generateHTMLForEvents(events) {
        let html = "";
        for (const event of events) {
            html += generateHTMLForEvent(event);
        }
        return html;
    }

    $list.innerHTML = generateHTMLForEvents(events);

function timeEvents(event) {
    const pad = (n) => String(n).padStart(2, "0");

    const fromDate = new Date(event.from);
    const toDate = new Date(event.to);

    const fromTime = `${pad(fromDate.getHours())}:${pad(fromDate.getMinutes())}`;
    const toTime = `${pad(toDate.getHours())}:${pad(toDate.getMinutes())}`;

    return `${pad(fromDate.getDate())}/${pad(fromDate.getMonth() + 1)}/${fromDate.getFullYear()} 
        ${fromTime} - ${toTime}`;
}

//4 Details Event
function generateModalForEvent(event) {
        return `
            <div class="modal-content">
                <img src="${event.event.image}"/>
                <p>${event.stage} | ${timeEvents(event)}</p>
                <h2 id="modalContent">${event.event.name}</h2>
                <div>
                    <a href="${event.event.socials.instagram}">Instagram</a>
                    <a href="${event.event.socials.twitter}">Twitter</a>
                    <a href="${event.event.socials.website}">Website</a>
                    <a href="${event.event.socials.youtube}">Youtube</a>
                    <p id="modalContent">${event.event.description}</p>
                </div>
                <button id="closeModal">Close</button>
            </div>
        `
        ;
    }
    
    const $cards = document.getElementsByClassName('card');
    for ($card of $cards) {
        $card.addEventListener("click", (e) => {
            const id = e.currentTarget.dataset.id;
            let clickedEvent;
            for (const card of events) {
                if (card.id == id) {
                    clickedEvent = card;
                    break;
                }
            }
            if (clickedEvent) {
                $modal.innerHTML = generateModalForEvent(clickedEvent);
                $modal.classList.add("visible");
                $modal.classList.remove("hidden");
            }
        });
    }
    
    $modal.addEventListener("click", (e) => {
        if (e.target.id === "closeModal" || e.target === $modal) {
            $modal.classList.remove("visible");
            $modal.classList.add("hidden");
            $modal.innerHTML = "";
        }
    });

//3. Aftelklok
    const $countdown = document.getElementById("countdown");

    function generateHTMLForCountdown() {
        const eventDate = 1787731200000;
        const today = Date.now();
        const countdownDate = eventDate - today;

        const days = Math.floor(countdownDate / (1000 * 60 * 60 * 24));
        const hours = Math.floor((countdownDate % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((countdownDate % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((countdownDate % (1000 * 60)) / 1000);

        return `
            <p>${days}days ${hours}h ${minutes}m ${seconds}s till next edition</p>
        `;
    }

    $countdown.innerHTML = generateHTMLForCountdown();

    setInterval(() => {
    $countdown.innerHTML = generateHTMLForCountdown();
    }, 1000);
})();