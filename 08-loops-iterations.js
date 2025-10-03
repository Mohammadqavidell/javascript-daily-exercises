// تمرین ۸: حلقه‌ها و تکرار
const mohammad = [
    'mohammad',
    'qavidell',
    2025 - 1994,
    ['qasem', 'danial', 'mami'],
    true
];

// حلقه for برای بررسی نوع داده‌ها
const types = [];
for (let i = 0; i < mohammad.length; i++) {
    console.log(mohammad[i], typeof mohammad[i]);
    types.push(typeof mohammad[i]);
}
console.log('📊 انواع داده‌ها:', types);

// محاسبه سن از سال‌های تولد
const years = [1373, 1379, 1342, 1347];
const ages = [];
for (let i = 0; i < years.length; i++) {
    ages.push(1404 - years[i]);
}
console.log('👴 سن‌ها:', ages);

// حلقه با break
console.log('--- حلقه با break ---');
for (let i = 0; i < mohammad.length; i++) {
    if (typeof mohammad[i] === 'number') break;
    console.log(mohammad[i]);
}

// حلقه معکوس
console.log('--- حلقه معکوس ---');
for (let i = mohammad.length - 1; i >= 0; i--) {
    console.log(mohammad[i]);
}

// حلقه while
console.log('--- حلقه while ---');
let counter = 3;
while (counter > 0) {
    console.log(`شمارش معکوس: ${counter}`);
    counter--;
}

// حلقه با continue
console.log('--- حلقه با continue ---');
for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) continue; // فقط اعداد فرد
    console.log(i);
}
