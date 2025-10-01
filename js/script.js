// MAIN SECTION

// Get input handler
const travelLenghtInputHandler = document.getElementById("travelLenght");
const travelerAgeInputHandler = document.getElementById("travelerAge");
const ticketSubmitBtnInputHandler = document.getElementById("ticketSubmitBtn");

// Form
const trainTicketFormHandler = document.getElementById("trainTicketForm");

// Get Output Element handler
const ticketResultElemHandler = document.getElementById("ticketResult");

// Execution: cal ticket cost (with or without discount)

trainTicketFormHandler.addEventListener("submit", function (event) {
    event.preventDefault(); // non ricarti, rimani in pagina

    const ITEur = new Intl.NumberFormat('it-IT', {
        style: "currency",
        currency: 'EUR'
    })
    const messagePrice = "Il prezzo del tuo biglietto è";
    const messageDiscount = "Lo sconto applicato è pari a";
    const kmCost = 0.21;
    const travelerAge = travelerAgeInputHandler.value;
    const travelLenght = travelLenghtInputHandler.value;

    let discountPercentage = 0;
    if (travelerAge > 65) {
        discountPercentage = 40
    } else if (travelerAge < 18) {
        discountPercentage = 20
    }

    const basePrice = travelLenght * kmCost;
    const discount = basePrice * discountPercentage / 100;
    const finalPrice = basePrice - discount;

    // Print the ticket in the page
    ticketResultElemHandler.innerHTML = `
    <p>${messagePrice} ${ITEur.format(finalPrice)}</p>
    <p>${messageDiscount} ${ITEur.format(discount)}</p>
    `;

    // Input Reset
    trainTicketFormHandler.reset();
})

// FUNCTION SECTION
