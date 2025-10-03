
// تمرین ۲: منطق شرطی پیشرفته
const scoreDolphins = (96 + 108 + 120) / 3;
const scoreKoalas = (88 + 91 + 1150) / 3;

console.log(`Dolphins average: ${scoreDolphins}`);
console.log(`Koalas average: ${scoreKoalas}`);

// شرط‌های پیچیده
if (scoreDolphins > scoreKoalas && scoreDolphins >= 100) {
    console.log("🏆 Dolphins win the trophy!");
} else if (scoreKoalas > scoreDolphins && scoreKoalas >= 100) {
    console.log("🏆 Koalas win the trophy!");
} else if (scoreDolphins < 100 && scoreKoalas < 100) {
    console.log("❌ No team wins the trophy");
} else if (scoreDolphins >= 100 && scoreKoalas >= 100 && scoreDolphins === scoreKoalas) {
    console.log("🤝 It's a tie!");
}

// محاسبه انعام با Ternary Operator
const bill = 400;
const tip = bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
console.log(`💰 The bill was ${bill}, the tip was ${tip}, and total value is ${bill + tip}`);