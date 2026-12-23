const observer = new IntersectionObserver(
    entries => { // Cada elemento observado pelo observer, gera um objeto entry
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible'); // Para cada elemento observado, adiciona a classe 'visible'
                observer.unobserve(entry.target); // observer observa esse elemento apenas uma vez
            }
        });
    },
    {
        threshold: 0.05 // Anima quando 5% do elemento estiver visível
    }
);

document.querySelectorAll('header').forEach(el => observer.observe(el)); // Encontra todos os elementos que possuem a classe 'header', por exemplo
document.querySelectorAll('.welcome-section').forEach(el => observer.observe(el)); // e registra cada um deles no IntersectionObserver
document.querySelectorAll('.links-rapidos').forEach(el => observer.observe(el));
document.querySelectorAll('.programas').forEach(el => observer.observe(el));
document.querySelectorAll('.lideranca').forEach(el => observer.observe(el));
document.querySelectorAll('.cipa').forEach(el => observer.observe(el));
document.querySelectorAll('.report').forEach(el => observer.observe(el));
document.querySelectorAll('.calendar-app').forEach(el => observer.observe(el));
document.querySelectorAll('.membros').forEach(el => observer.observe(el));
document.querySelectorAll('footer').forEach(el => observer.observe(el));
document.querySelectorAll('.licencas').forEach(el => observer.observe(el));
document.querySelectorAll('.seguranca').forEach(el => observer.observe(el));

function openMenu() {
    const nav = document.getElementById("nav");
    if (nav.classList.contains("nav-container")) {
        nav.classList.toggle("visible");
    }
}

document.addEventListener("click", async (event) => {
    const button = event.target.closest(".copy-btn");
    if (!button.dataset.originalHtml) {
        button.dataset.originalHtml = button.innerHTML;
    }

    clearTimeout(button.copyTimeout);
    button.textContent = "✓";
    button.copyTimeout = setTimeout(() => {
        button.innerHTML = button.dataset.originalHtml;
    }, 10000);

    if (!button) return;
    const container = button.closest(".footer-contact-section-line");
    if (!container) return;
    const link = container.querySelector("a");
    const message = container.querySelector(".copy-message");
    if (!link) return;
    let texto = link.href;
    if (texto.startsWith("mailto:")) {
        texto = texto.replace(/^mailto:/, "").split("?")[0];
    }
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(texto);
        } else {
            copiarAlternativo(texto);
        }
        if (message) {
            message.textContent = "✓";
            clearTimeout(message.copyTimeout);
        }
        console.log("Copiado:", texto);
    } catch (error) {
        console.error("Erro ao copiar:", error);
        if (message) {
            message.textContent = "Erro ao copiar!";
        }
    }
});

function copiarAlternativo(texto) {
    const input = document.createElement("textarea");
    input.value = texto;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.focus();
    input.select();
    const copiou = document.execCommand("copy");
    document.body.removeChild(input);
    if (!copiou) {
        throw new Error("Não foi possível copiar o texto.");
    }
}

const calendarGrid = document.getElementById("calendar-grid");
const calendarTitle = document.getElementById("calendar-title");

const previousMonthButton = document.getElementById("previous-month");
const nextMonthButton = document.getElementById("next-month");
const todayButton = document.getElementById("today-button");

const eventForm = document.getElementById("event-form");
const eventTitleInput = document.getElementById("event-title");
const eventStartInput = document.getElementById("event-start");
const eventEndInput = document.getElementById("event-end");
const eventColorInput = document.getElementById("event-color");

const clearEventsButton = document.getElementById("clear-events");
const formMessage = document.getElementById("form-message");

/*
 * Data atualmente exibida pelo calendário.
 */
let currentDate = new Date();

/*
 * Data selecionada pelo usuário.
 */
let selectedDate = formatDate(new Date());

/*
 * Carrega os eventos salvos no navegador.
 *
 * Se você não quiser salvar os eventos, substitua por:
 *
 * let events = [];
 */
let events = loadEvents();


/*
 * Evento inicial utilizado como exemplo.
 */
if (events.length === 0) {
    events = [
        {
            id: generateId(),
            title: "Inspeção HSE",
            start: formatDate(new Date()),
            end: formatDate(new Date()),
            color: "#2878d0"
        }
    ];

    saveEvents();
}


/*
 * Converte uma data para YYYY-MM-DD.
 *
 * Essa função usa o horário local para evitar que a data
 * seja alterada por causa do fuso horário.
 */
function formatDate(date) {
    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


/*
 * Converte YYYY-MM-DD em um objeto Date local.
 */
function parseDate(dateString) {
    const [year, month, day] = dateString
        .split("-")
        .map(Number);

    return new Date(
        year,
        month - 1,
        day
    );
}


/*
 * Adiciona uma quantidade de dias a uma data.
 */
function addDays(date, amount) {
    const newDate = new Date(date);

    newDate.setDate(
        newDate.getDate() + amount
    );

    return newDate;
}


/*
 * Gera um identificador para cada evento.
 */
function generateId() {
    return `${Date.now()}-${Math.random()
        .toString(16)
        .slice(2)}`;
}


/*
 * Salva os eventos no localStorage.
 */
function saveEvents() {
    localStorage.setItem(
        "calendarEvents",
        JSON.stringify(events)
    );
}


/*
 * Recupera os eventos do localStorage.
 */
function loadEvents() {
    try {
        const savedEvents = localStorage.getItem(
            "calendarEvents"
        );

        return savedEvents
            ? JSON.parse(savedEvents)
            : [];
    } catch (error) {
        console.error(
            "Não foi possível carregar os eventos:",
            error
        );

        return [];
    }
}


/*
 * Exibe mensagens no formulário.
 */
function showMessage(message, type = "") {
    formMessage.textContent = message;
    formMessage.className = "form-message";

    if (type) {
        formMessage.classList.add(type);
    }
}


/*
 * Verifica se duas datas representam o mesmo dia.
 */
function isSameDate(firstDate, secondDate) {
    return (
        firstDate.getFullYear() === secondDate.getFullYear() &&
        firstDate.getMonth() === secondDate.getMonth() &&
        firstDate.getDate() === secondDate.getDate()
    );
}


/*
 * Retorna os eventos presentes em um determinado dia.
 */
function getEventsForDate(date) {
    const selectedDay = parseDate(
        formatDate(date)
    );

    return events
        .filter((event) => {
            const eventStart = parseDate(event.start);
            const eventEnd = parseDate(event.end);

            return (
                selectedDay >= eventStart &&
                selectedDay <= eventEnd
            );
        })
        .sort((firstEvent, secondEvent) => {
            return firstEvent.start.localeCompare(
                secondEvent.start
            );
        });
}


/*
 * Define a classe visual do evento:
 *
 * event-single: começa e termina no mesmo dia
 * event-start: primeiro dia
 * event-middle: dias intermediários
 * event-end: último dia
 */
function getEventPositionClass(event, date) {
    const dateString = formatDate(date);

    const startsToday = event.start === dateString;
    const endsToday = event.end === dateString;

    if (startsToday && endsToday) {
        return "event-single";
    }

    if (startsToday) {
        return "event-start";
    }

    if (endsToday) {
        return "event-end";
    }

    return "event-middle";
}


/*
 * Cria visualmente um retângulo de evento.
 */
function createEventElement(event, date) {
    const eventButton = document.createElement("button");

    eventButton.type = "button";
    eventButton.className = "calendar-event";

    eventButton.classList.add(
        getEventPositionClass(event, date)
    );

    eventButton.style.backgroundColor = event.color;
    eventButton.dataset.eventId = event.id;

    /*
     * O nome aparece no primeiro dia do evento.
     * Nos dias seguintes é utilizada uma seta de continuidade.
     */
    if (event.start === formatDate(date)) {
        eventButton.textContent = event.title;
    } else {
        eventButton.textContent = `↳ ${event.title}`;
    }

    eventButton.title =
        `${event.title}\n` +
        `${formatDateForDisplay(event.start)} até ` +
        `${formatDateForDisplay(event.end)}\n` +
        "Clique para remover";

    eventButton.setAttribute(
        "aria-label",
        `Evento ${event.title}. Clique para remover.`
    );

    return eventButton;
}


/*
 * Formata uma data para exibição no padrão brasileiro.
 */
function formatDateForDisplay(dateString) {
    const date = parseDate(dateString);

    return new Intl.DateTimeFormat(
        "pt-BR"
    ).format(date);
}


/*
 * Renderiza o calendário.
 */
function renderCalendar() {
    calendarGrid.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDayOfMonth = new Date(
        year,
        month,
        1
    );

    /*
     * getDay():
     *
     * Domingo = 0
     * Segunda = 1
     * ...
     * Sábado = 6
     */
    const firstWeekday = firstDayOfMonth.getDay();

    /*
     * Primeiro dia que será mostrado na grade.
     * Pode pertencer ao mês anterior.
     */
    const gridStartDate = new Date(
        year,
        month,
        1 - firstWeekday
    );

    /*
     * Atualiza o título do calendário.
     */
    calendarTitle.textContent =
        new Intl.DateTimeFormat(
            "pt-BR",
            {
                month: "long",
                year: "numeric"
            }
        ).format(firstDayOfMonth);

    /*
     * São criadas 42 células:
     * 7 colunas x 6 semanas.
     */
    for (let index = 0; index < 42; index++) {
        const cellDate = addDays(
            gridStartDate,
            index
        );

        const dayElement = document.createElement("article");
        dayElement.className = "calendar-day";

        const cellDateString = formatDate(cellDate);

        /*
         * Identifica dias de outros meses.
         */
        if (cellDate.getMonth() !== month) {
            dayElement.classList.add("other-month");
        }

        /*
         * Destaca o dia atual.
         */
        if (isSameDate(cellDate, new Date())) {
            dayElement.classList.add("today");
        }

        /*
         * Destaca o dia selecionado.
         */
        if (cellDateString === selectedDate) {
            dayElement.classList.add("selected");
        }

        /*
         * Botão com o número do dia.
         */
        const dayNumberButton =
            document.createElement("button");

        dayNumberButton.type = "button";
        dayNumberButton.className = "day-number";
        dayNumberButton.textContent = cellDate.getDate();
        dayNumberButton.dataset.date = cellDateString;

        dayNumberButton.setAttribute(
            "aria-label",
            `Selecionar ${formatDateForDisplay(cellDateString)}`
        );

        /*
         * Área que recebe os retângulos.
         */
        const eventsContainer =
            document.createElement("div");

        eventsContainer.className = "day-events";

        /*
         * Insere os eventos daquele dia.
         */
        const dayEvents = getEventsForDate(cellDate);

        dayEvents.forEach((event) => {
            eventsContainer.appendChild(
                createEventElement(event, cellDate)
            );
        });

        dayElement.appendChild(dayNumberButton);
        dayElement.appendChild(eventsContainer);

        calendarGrid.appendChild(dayElement);
    }
}


/*
 * Seleção de dias e remoção de eventos.
 *
 * É utilizado event delegation para evitar a criação
 * de um listener separado para cada célula.
 */
calendarGrid.addEventListener("click", (clickEvent) => {
    const eventElement = clickEvent.target.closest(
        "[data-event-id]"
    );

    const dateElement = clickEvent.target.closest(
        "[data-date]"
    );

    /*
     * Se o usuário clicou em um evento.
     */
    if (eventElement) {
        const eventId = eventElement.dataset.eventId;

        removeEvent(eventId);

        return;
    }

    /*
     * Se o usuário clicou no número de um dia.
     */
    if (dateElement) {
        selectedDate = dateElement.dataset.date;

        eventStartInput.value = selectedDate;
        eventEndInput.value = selectedDate;

        renderCalendar();

        eventTitleInput.focus();
    }
});


/*
 * Remove um evento.
 */
function removeEvent(eventId) {
    const selectedEvent = events.find(
        (event) => event.id === eventId
    );

    if (!selectedEvent) {
        return;
    }

    const shouldRemove = window.confirm(
        `Deseja remover o evento "${selectedEvent.title}"?`
    );

    if (!shouldRemove) {
        return;
    }

    events = events.filter(
        (event) => event.id !== eventId
    );

    saveEvents();
    renderCalendar();

    showMessage(
        "Evento removido com sucesso.",
        "success"
    );
}


/*
 * Adiciona um evento.
 */
eventForm.addEventListener("submit", (submitEvent) => {
    submitEvent.preventDefault();

    const title = eventTitleInput.value.trim();
    const start = eventStartInput.value;
    const end = eventEndInput.value;
    const color = eventColorInput.value;

    if (!title) {
        showMessage(
            "Informe o título do evento.",
            "error"
        );

        eventTitleInput.focus();

        return;
    }

    if (!start || !end) {
        showMessage(
            "Informe as datas inicial e final.",
            "error"
        );

        return;
    }

    if (parseDate(end) < parseDate(start)) {
        showMessage(
            "A data final não pode ser anterior à data inicial.",
            "error"
        );

        eventEndInput.focus();

        return;
    }

    const event = {
        id: generateId(),
        title,
        start,
        end,
        color
    };

    events.push(event);

    saveEvents();

    /*
     * Abre automaticamente o mês do evento criado.
     */
    currentDate = parseDate(start);
    selectedDate = start;

    renderCalendar();

    eventTitleInput.value = "";

    /*
     * Mantém as datas e a cor para facilitar
     * o cadastro de outro evento semelhante.
     */
    showMessage(
        "Evento adicionado com sucesso.",
        "success"
    );

    eventTitleInput.focus();
});


/*
 * Quando a data inicial mudar, a data final é corrigida
 * caso esteja vazia ou seja anterior à data inicial.
 */
eventStartInput.addEventListener("change", () => {
    if (
        !eventEndInput.value ||
        parseDate(eventEndInput.value) <
            parseDate(eventStartInput.value)
    ) {
        eventEndInput.value = eventStartInput.value;
    }
});


/*
 * Mês anterior.
 */
previousMonthButton.addEventListener("click", () => {
    currentDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - 1,
        1
    );

    renderCalendar();
});


/*
 * Próximo mês.
 */
nextMonthButton.addEventListener("click", () => {
    currentDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        1
    );

    renderCalendar();
});


/*
 * Retorna para o mês atual.
 */
todayButton.addEventListener("click", () => {
    currentDate = new Date();
    selectedDate = formatDate(currentDate);

    eventStartInput.value = selectedDate;
    eventEndInput.value = selectedDate;

    renderCalendar();
});


/*
 * Remove todos os eventos.
 */
clearEventsButton.addEventListener("click", () => {
    if (events.length === 0) {
        showMessage(
            "Não existem eventos para remover."
        );

        return;
    }

    const shouldClear = window.confirm(
        "Deseja remover todos os eventos do calendário?"
    );

    if (!shouldClear) {
        return;
    }

    events = [];

    saveEvents();
    renderCalendar();

    showMessage(
        "Todos os eventos foram removidos.",
        "success"
    );
});


/*
 * Configuração inicial.
 */
eventStartInput.value = selectedDate;
eventEndInput.value = selectedDate;

renderCalendar();