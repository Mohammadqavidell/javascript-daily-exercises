// تمرین ۳: دستور switch برای روزهای هفته
const day = prompt("لطفاً نام روز هفته را به فارسی وارد کنید:");

switch(day) {
    case "شنبه":
        alert('📅 امروز شنبه است');
        break;
    case "یکشنبه":
        alert('📅 امروز یکشنبه است');
        break;
    case "دوشنبه":
        alert('📅 امروز دوشنبه است');
        break;
    case "سه شنبه":
        alert('📅 امروز سه شنبه است');
        break;
    case "چهارشنبه":
        alert('📅 امروز چهارشنبه است');
        break;
    case "پنجشنبه":
        alert('📅 امروز پنجشنبه است');
        break;
    case "جمعه":
        alert('📅 امروز جمعه است');
        break;
    default:
        alert('❌ روز معتبر وارد نشده است!');
}

// مقایسه با if/else
if (day === "شنبه") {
    alert('امروز شنبه است');
} else if (day === "یکشنبه") {
    alert('امروز یکشنبه است');
} else if (day === "جمعه") {
    alert('امروز جمعه است');
} else {
    alert('روز دیگری است');
}