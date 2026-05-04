const durations = [
    { y: 8, mo: 8, d: 0, h: 22, mi: 10, s: 22 },
    { y: 6, mo: 5, d: 22, h: 3, mi: 2, s: 30 },
    { y: 10, mo: 2, d: 1, h: 22, mi: 6, s: 4 },
    { y: 15, mo: 4, d: 20, h: 8, mi: 10, s: 50 }
];

const SECOND = 1000, MINUTE = 60000, HOUR = 3600000, DAY = 86400000;
const MONTH = DAY * 30.44, YEAR = DAY * 365.25;

const targetDates = durations.map(t => {
    return Date.now() + (t.y * YEAR) + (t.mo * MONTH) + (t.d * DAY) + (t.h * HOUR) + (t.mi * MINUTE) + (t.s * SECOND);
});

function update() {
    targetDates.forEach((date, i) => {
        const diff = date - Date.now();
        const el = document.getElementById(`timer${i+1}`);

        const yrs = Math.floor(diff / YEAR);
        const mos = Math.floor((diff % YEAR) / MONTH);
        const days = Math.floor((diff % MONTH) / DAY);
        const hrs = Math.floor((diff % DAY) / HOUR);
        const mins = Math.floor((diff % HOUR) / MINUTE);
        const secs = Math.floor((diff % MINUTE) / SECOND);

        el.innerHTML = `${yrs}a ${mos}m ${days}d ${hrs}h ${mins}m ${secs}s`;
    });
}

setInterval(update, 1000);
update();