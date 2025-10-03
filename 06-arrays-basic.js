// تم// تمرین ۶: کار با آرایه‌ها
const friends = ['mohammad', 'reza', 'hasan'];
const years = new Array(1373, 1379, 1342);

console.log(friends[0]);
console.log(friends.length);
console.log(friends[friends.length - 1]);

friends[1] = 'alireza';
console.log(friends);

// اضافه و حذف از آرایه
friends.push('qasem');
friends.unshift('caber');
friends.pop();
console.log(friends);
