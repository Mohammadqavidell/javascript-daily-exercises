// تمرین ۷: آبجکت‌ها و متدها
const mohammad = {
    firstName: 'Mohammad',
    lastName: 'Qavidell',
    birthYear: 1373,
    job: 'teacher',
    friends: ['Qasem', 'Milad', 'Alireza'],
    hasDriversLicense: false,
    
    // متد محاسبه سن
    calcAge: function() {
        this.age = 1404 - this.birthYear;
        return this.age;
    },
    
    // متد گرفتن خلاصه اطلاعات
    getSummary: function() {
        return `${this.firstName} ${this.lastName} is a ${this.calcAge()}-year old ${this.job}, and he has ${this.hasDriversLicense ? 'a' : 'no'} driver's license.`;
    }
};

// فراخوانی متدها
console.log('🎯 سن محمد:', mohammad.calcAge());
console.log('📝 خلاصه اطلاعات:', mohammad.getSummary());

// محاسبه BMI
const mohammadQv = {
    firstName: 'محمد',
    lastName: 'قویدل',
    height: 1.76,
    mass: 90,
    
    calcBMI: function() {
        this.bmi = this.mass / (this.height ** 2);
        return this.bmi;
    }
};

mohammadQv.calcBMI();
console.log(`📊 BMI محمد: ${mohammadQv.bmi.toFixed(1)}`);

// آرایه از آبجکت‌ها
const mostafa = [
    'Mostafa',
    'Qavidell',
    2025 - 2000,
    ['mahdi', 'farzad', 'yasin'],
    true
];
console.log('👤 اطلاعات مصطفی:', mostafa);
