// Placeholder for Firebase data
let appointments = [
    { id: 1, name: 'João Silva', service: 'Corte Masculino', time: '14:00', status: 'pending' },
    { id: 2, name: 'Maria Oliveira', service: 'Combo Completo', time: '15:30', status: 'confirmed' }
];

function renderAppointments() {
    const list = document.getElementById('appointments-list');
    if (!list) return;
    
    list.innerHTML = '';

    appointments.forEach(app => {
        const card = document.createElement('div');
        card.className = 'appointment-card';
        card.innerHTML = `
            <div>
                <h3 style="font-size: 1.1rem; margin-bottom: 0.25rem;">${app.name}</h3>
                <p style="font-size: 0.9rem; color: var(--text-muted);">
                    ${app.service} • ${app.time}
                </p>
            </div>
            <div style="display: flex; gap: 0.5rem; align-items: center;">
                <span class="status-badge status-${app.status}">${app.status === 'pending' ? 'Pendente' : 'Confirmado'}</span>
                ${app.status === 'pending' ? 
                    `<button class="btn btn-outline btn-icon" onclick="updateStatus(${app.id}, 'confirmed')" title="Confirmar"><i class="fa-solid fa-check"></i></button>` : 
                    `<button class="btn btn-outline btn-icon" title="Finalizar"><i class="fa-solid fa-check-double"></i></button>`
                }
                <button class="btn btn-outline btn-icon" onclick="deleteAppointment(${app.id})" title="Cancelar" style="color: #ef4444;"><i class="fa-solid fa-xmark"></i></button>
            </div>
        `;
        list.appendChild(card);
    });
}

function updateStatus(id, newStatus) {
    const app = appointments.find(a => a.id === id);
    if (app) {
        app.status = newStatus;
        renderAppointments();
    }
}

function deleteAppointment(id) {
    if (confirm("Deseja realmente cancelar este agendamento?")) {
        appointments = appointments.filter(a => a.id !== id);
        renderAppointments();
    }
}

// Initial render
document.addEventListener('DOMContentLoaded', renderAppointments);
