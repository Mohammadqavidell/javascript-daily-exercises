// تمرین ۱: مبانی متغیرها و رشته‌ها
"use strict";

// متغیرهای پایه
let js = 'amazing';
if (js === 'amazing') 
    alert('javascript is fun!');

// محاسبات ریاضی
console.log(-5 - 10 + 25);

// اطلاعات شخصی
const firstName = 'Mohammad';
const lastName = 'Qavidell';
let job = 'teacher';
let birthYear = 1994;
let currentYear = 2025;

// رشته‌های معمولی
let message1 = "I'm " + firstName + ' ' + lastName + ' a ' + (currentYear - birthYear) + ' years old ' + job;
console.log(message1);

// Template Literals
let message2 = `I'm ${firstName} ${lastName} a ${currentYear - birthYear} years old ${job}`;
console.log(message2);

// دریافت ورودی از کاربر
const favouriteNumber = prompt('What is your favourite number?');
console.log('Your favourite number is:', favouriteNumber);