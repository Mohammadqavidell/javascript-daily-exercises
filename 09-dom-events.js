// تمرین ۱۰: مسائل تمرینی ترکیبی

// مسئله ۱: محاسبه انعام و مجموع
const calcTip = function(bill) {
    return bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
}

const bills = [29, 48, 259, 104, 408, 18, 50, 300];
const tips = [];
const totals = [];

for (let i = 0; i < bills.length; i++) {
    const tip = calcTip(bills[i]);
    tips.push(tip);
    totals.push(tip + bills[i]);
}

console.log('💵 صورتحساب‌ها:', bills);
console.log('💰 انعام‌ها:', tips);
console.log('💳 مجموع‌ها:', totals);

// مسئله ۲: محاسبه میانگین
const calcAverage = function(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum / arr.length;
}

console.log('📊 میانگین انعام‌ها:', calcAverage(tips).toFixed(2));
console.log('📊 میانگین صورتحساب‌ها:', calcAverage(bills).toFixed(2));
console.log('📊 میانگین مجموع‌ها:', calcAverage(totals).toFixed(2));

// مسئله ۳: پیدا کردن بزرگترین عدد
const findMax = function(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log('🔝 بزرگترین عدد:', findMax([5, 12, 3, 99, 27]));

// مسئله ۴: جمع اعداد زوج
const sumEven = function(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            sum += arr[i];
        }
    }
    return sum;
}
console.log('➕ جمع اعداد زوج:', sumEven([1, 2, 3, 4, 5, 6]));

// مسئله ۵: تبدیل سانتیگراد به فارنهایت
const toFahrenheit = function(centigrade) {
    let fahrenheit = [];
    for (let i = 0; i < centigrade.length; i++) {
        fahrenheit.push(centigrade[i] * 9/5 + 32);
    }
    return fahrenheit;
}
console.log('🌡️ تبدیل دما:', toFahrenheit([0, 20, 30]));

// مسئله ۶: بررسی قبولی در امتحان
const checkPass = function(scores) {
    let sum = 0;
    for (let i = 0; i < scores.length; i++) {
        sum += scores[i];
    }
    let average = sum / scores.length;
    
    if (average >= 12) {
        console.log("✅ You passed the test!");
    } else {
        console.log("❌ You failed the test.");
    }
    return average;
}

console.log('🎯 نمره میانگین:', checkPass([10, 15, 18, 12]).toFixed(2));
console.log('🎯 نمره میانگین:', checkPass([8, 9, 7]).toFixed(2));

// مسئله ۷: تشخیص زوج یا فرد
const number = Number(prompt("لطفاً یک عدد وارد کنید:"));
if (number % 2 === 0) {
    alert('✅ عدد شما زوج است');
} else {
    alert('❌ عدد شما فرد است');
}

// مسئله ۸: محاسبه سن
const birthYear = Number(prompt('📅 سال تولد خود را وارد کنید:'));
const age = 1404 - birthYear;
alert(`👴 شما ${age} سال سن دارید`);
