// تمرین ۵: توابع Arrow و محاسبات
// تابع معمولی
const calculateArea = function (width, height) {
    return width * height;
}
console.log(`مساحت: ${calculateArea(20, 50)}`);

// توابع Arrow
const add = (a, b) => a + b;
const multiply = (x, y) => x * y;
const square = n => n * n;

console.log(`جمع: ${add(10, 15)}`);
console.log(`ضرب: ${multiply(5, 8)}`);
console.log(`مربع: ${square(9)}`);

// Immediately Invoked Function Expression (IIFE)
(function() {
    console.log('🚀 این تابع بلافاصله اجرا شد!');
})();

// مسابقه دلفین‌ها و کوالاها
const calcAverage = (a, b, c) => (a + b + c) / 3;

let scoreDolphins = calcAverage(80, 101, 98);
let scoreKoalas = calcAverage(200, 300, 500);

const checkWinner = function(avgDolphins, avgKoalas) {
    if (avgDolphins >= avgKoalas * 2) {
        console.log(`🎉 Dolphins win! (${avgDolphins} vs ${avgKoalas})`);
    } else if (avgKoalas >= avgDolphins * 2) {
        console.log(`🎉 Koalas win! (${avgKoalas} vs ${avgDolphins})`);
    } else {
        console.log(`🤷‍♂️ No team wins...`);
    }
}

checkWinner(scoreDolphins, scoreKoalas);
