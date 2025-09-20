// Simulation data for tables occupied
const tableOccupancy = {
    table1: [3, 7, 11, 15, 19, 23, 27],
    table2: [1, 5, 9, 13, 17, 21, 25, 29],
    table3: [2, 6, 10, 14, 18, 22, 26, 30],
    table4: [4, 8, 12, 16, 20, 24, 28],
    table5: [1, 3, 9, 11, 17, 19, 25, 27]
};

let selectedTable = null;
let selectedDate = null;

const month = 8;
const year = new Date().getFullYear();
const tb = document.getElementById('tb');
const reserveBtn = document.getElementById('reserveBtn');
const firstDay = new Date(year, month, 1).getDay();
const total = 30;

function checkReservationValidity() {
    if (selectedTable && selectedDate) {
        reserveBtn.style.display = 'block';
    } else {
        reserveBtn.style.display = 'none';
    }
}

function createCalendar() {
    tb.innerHTML = '';

    let day = 1;
    for (let r = 0; r < 6; r++) {
        const tr = document.createElement('tr');
        for (let c = 0; c < 7; c++) {
            const td = document.createElement('td');
            if (r === 0 && c < firstDay || day > total) {
                td.innerHTML = '<div class="day empty"></div>';
            } else {
                const d = document.createElement('div');
                d.className = 'day';
                d.tabIndex = 0;
                d.textContent = day;
                d.dataset.date = `${year}-09-${String(day).padStart(2, '0')}`;

                if (selectedTable && tableOccupancy[selectedTable].includes(day)) {
                    d.classList.add('occupied');
                } else {
                    d.addEventListener('click', () => {
                        document.querySelectorAll('.day.selected').forEach(x => x.classList.remove('selected'));
                        d.classList.add('selected');
                        selectedDate = day;
                        checkReservationValidity();
                    });
                    d.addEventListener('keydown', e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            d.click();
                        }
                    });
                }

                td.appendChild(d);
                day++;
            }
            tr.appendChild(td);
        }
        tb.appendChild(tr);
        if (day > total) break;
    }
}

document.querySelectorAll('.table').forEach(table => {
    table.addEventListener('click', () => {
        document.querySelectorAll('.table').forEach(t => t.classList.remove('selected'));

        table.classList.add('selected');
        selectedTable = table.id;
        selectedDate = null;
        createCalendar();
        checkReservationValidity();
    });
});

createCalendar();

reserveBtn.addEventListener('click', () => {
    if (selectedTable && selectedDate) {
        const tableNumber = selectedTable.replace('table', '');
        const formattedDate = `September ${selectedDate}, ${year}`;

        alert(`Reservation confirmed!\n\nTable: ${tableNumber}\nDate: ${formattedDate}\n\nThank you for your reservation!`);

        selectedTable = null;
        selectedDate = null;
        document.querySelectorAll('.table.selected').forEach(t => t.classList.remove('selected'));
        document.querySelectorAll('.day.selected').forEach(d => d.classList.remove('selected'));
        checkReservationValidity();
        createCalendar();
    }
});

