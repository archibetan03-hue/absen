
const year = 2026;
const month = 11; // Desember (Januari = 0)

const calendarDays = document.getElementById("calendarDays");

let markedDays = JSON.parse(
    localStorage.getItem("badHabitsDecember2026")
) || [];

function createCalendar() {
    calendarDays.innerHTML = "";

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    // Membuat ruang kosong sebelum tanggal 1
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        calendarDays.appendChild(empty);
    }

    // Membuat tanggal kalender
    for (let day = 1; day <= totalDays; day++) {
        const date = document.createElement("div");

        date.className = "date";
        date.textContent = day;

        if (markedDays.includes(day)) {
            date.classList.add("bad");
        }

        date.addEventListener("click", function() {
            toggleDate(day);
        });

        calendarDays.appendChild(date);
    }

    updateStatistics();
}

function toggleDate(day) {
    if (markedDays.includes(day)) {
        markedDays = markedDays.filter(d => d !== day);

        document.getElementById("message").textContent =
            "Tanda tanggal " + day + " berhasil dihapus.";
    } else {
        markedDays.push(day);

        document.getElementById("message").textContent =
            "Tanggal " + day + " diberi tanda merah.";
    }

    saveData();
    createCalendar();
}

function saveData() {
    localStorage.setItem(
        "badHabitsDecember2026",
        JSON.stringify(markedDays)
    );
}

function updateStatistics() {
    const totalDays = 31;

    document.getElementById("badCount").textContent =
        markedDays.length;

    document.getElementById("goodCount").textContent =
        totalDays - markedDays.length;
}

function resetCalendar() {
    const confirmReset = confirm(
        "Apakah kamu yakin ingin menghapus semua tanda?"
    );

    if (confirmReset) {
        markedDays = [];
        saveData();
        createCalendar();

        document.getElementById("message").textContent =
            "Semua tanda berhasil direset.";
    }
}

createCalendar();
