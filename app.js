// State management
let bookingData = {
    service: '',
    price: '',
    date: '',
    time: '',
    name: '',
    phone: ''
};

// Wizard Flow
function goToStep(step) {
    // Hide all steps
    document.querySelectorAll('.step-content').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.step').forEach(d => d.classList.remove('active'));

    // Show current step
    document.getElementById(`step-${step}`).classList.add('active');
    document.getElementById(`step-dot-${step}`).classList.add('active');

    // Update summary on step 3
    if (step === 3) {
        updateSummary();
    }
}

// Step 1: Selection
function selectService(name, price, element) {
    bookingData.service = name;
    bookingData.price = price;

    // Highlight selection
    document.querySelectorAll('#services-list .selection-item').forEach(item => item.classList.remove('active'));
    element.classList.add('active');

    // Enable next button
    document.getElementById('next-to-2').disabled = false;
}

// Step 2: Date & Time
function loadAvailableTimes() {
    const date = document.getElementById('date-picker').value;
    bookingData.date = date;
    
    // In a real app, this would fetch from Firebase
}

function selectTime(time, element) {
    bookingData.time = time;

    // Highlight selection
    document.querySelectorAll('#times-list .selection-item').forEach(item => item.classList.remove('active'));
    element.classList.add('active');

    // Enable next button
    document.getElementById('next-to-3').disabled = false;
}

// Step 3: Contact
function validateStep3() {
    const name = document.getElementById('client-name').value;
    const phone = document.getElementById('client-phone').value;

    bookingData.name = name;
    bookingData.phone = phone;

    const isValid = name.trim().length > 2 && phone.trim().length >= 10;
    document.getElementById('confirm-booking').disabled = !isValid;
    
    updateSummary();
}

function updateSummary() {
    const summaryText = document.getElementById('summary-text');
    const formattedDate = new Date(bookingData.date + 'T00:00:00').toLocaleDateString('pt-BR');
    
    summaryText.innerHTML = `
        <strong>${bookingData.service}</strong><br>
        <i class="fa-regular fa-calendar"></i> ${formattedDate} às ${bookingData.time}<br>
        <i class="fa-solid fa-tag"></i> ${bookingData.price}
    `;
}

// Final Action: WhatsApp Redirect
function confirmBooking() {
    const businessPhone = "5511999999999"; // TODO: OWNER PHONE HERE
    const formattedDate = new Date(bookingData.date + 'T00:00:00').toLocaleDateString('pt-BR');
    
    const message = `Olá! Gostaria de confirmar meu agendamento:
📌 *Serviço:* ${bookingData.service}
📅 *Data:* ${formattedDate}
⏰ *Horário:* ${bookingData.time}
👤 *Cliente:* ${bookingData.name}
💰 *Valor:* ${bookingData.price}

Aguardo confirmação!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${businessPhone}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    console.log("Saving booking to database...", bookingData);
    alert("Agendamento enviado! Você será redirecionado para o WhatsApp.");
}

// Initialize: Set min date to today
document.addEventListener('DOMContentLoaded', () => {
    const datePicker = document.getElementById('date-picker');
    if (datePicker) {
        const today = new Date().toISOString().split('T')[0];
        datePicker.setAttribute('min', today);
    }
});
