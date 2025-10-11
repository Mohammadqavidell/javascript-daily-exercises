"use strict";
//  let js='amazing';
//       if(js==='amazing') 
//         alert('javascript is fun');
// console.log(-5-10+25);
// const firstName='Mohammad';
// lastName='Qavidell';
// let job='teacher';
// let birthYear=1994;
// let year=2025;
// // let mohammad="I'm "+ firstName+' '+lastName+''+'a '+
// // (year-birthYear)+' '+job;
// // console.log(mohammad);
// let mohammad=`I'm ${firstName} ${lastName} a ${year-birthYear} ${job}`;
// console.log(mohammad);
// const favourite=prompt('whateis your favourite number?');
// console.log(favourite);

// const scoreDolphins=(96+108+120)/3;
// const scoreKoalas=(88+91+1150)/3;
// if(scoreDolphins>scoreKoalas){
//     console.log("Dolphins win the trophy")
// }else if(scoreKoalas>scoreDolphins){
//     console.log("Koalas win trophy")
// }else if(scoreDolphins===scoreKoalas){
//     console.log("Its a tie!")
// }
// if(scoreDolphins>scoreKoalas && scoreDolphins>=100){
//     console.log("Dolphins win the trophy")
// }else if(scoreKoalas>scoreDolphins && scoreKoalas>=100){
//     console.log("Koalas win trophy")
// }else if(scoreDolphins<100 && scoreKoalas<100){
//     console.log("Neither of them won")
// }else if(scoreDolphins>=100 && scoreKoalas>=100 && scoreDolphins===scoreKoalas){
//     console.log("Its a tie")
// }
// const day=prompt();
// switch(day){
//     case "شنبه":
//         alert('امروز شنبه است');
//         break;
//          case "یکشنبه":
//         alert('امروز یکشنبه است');
//         break;
//          case "دوشنبه":
//         alert('امروز دوشنبه است');
//         break;
//          case "سه شنبه":
//         alert('امروز سه شنبه است');
//         break;
//          case "چهارشنبه":
//         alert('امروز چهارشنبه است');
//         break;
//          case "پنجشنبه":
//         alert('امروز پنجشنبه است');
//         break;
//          case "جمعه":
//         alert('امروز جمعه است');
//         break;
//         default:
//             alert('هیچ روزی وارد نشده است!');
// }
// if(day==="شنبه"){
//     alert('امروز شنبه است');
// }else if(day==="شنبه"){
//     alert('امروز شنبه است');
// }else if(day==='یکشنبه'){
//     alert('امروز یکشنبه است');

// }else if(day==="دوشنبه"){
//     alert('امروز دوشنبه است');

// }else if(day==="سه شنبه"){
//     alert('امروز سه شنبه است');

// }else if(day==="چهار"){
//     alert('امروز چهارشنبه است');

// }else if(day==="پنجشنبه"){
//     alert('امروز پنجشنبه است');

// }else if(day==="جمعه"){
//     ('امروز جمعه است');

// }else {
//     alert('روزی وارد نشده است!!');

// }
// const bill=400;
// const tip=bill>=50 && bill<=300 ?
//  bill*0.15 :bill*0.2;
//  console.log(`the was ${bill} and the tip was ${tip} and total is ${bill+tip}`);
// 'use strict';
// function fruitProcessor(apples,oranges){
//     console.log(apples,oranges);
//     const juice =`juice with ${apples} apples and ${oranges}oranges`;
//     return juice;
// }

//     fruitProcessor(5,1);
//     console.log(fruitProcessor(5,1));

// function  greet(name){
//     return ` سلام ${name}خوش آمدی!`;
// }
// console.log(greet('محمد'));
// const calculateArea=function (width,height){
//     return width*height;
// }
// console.log(calculateArea(20,50));
// const add=(a,b)=> a+b;
// console.log(add(10,15));
// (function (){
//     console.log('این تابع بلافاصله اجرا شد!');
// })();

// const calcAverage=(a,b,c)=> (a+b+c)/3;
// console.log(calcAverage(4,5,6));
// let scoreDohphins=calcAverage(80,101,98);
// let scoreKoalas=calcAverage(200,300,500);
// const checkwinner=function (avgDolphins,avgKoalas){
//     if(avgDolphins>=avgKoalas*2){
//         console.log(`Dolphins is winner whit ${avgDolphins}`);
//     }else if(avgKoalas>=avgDolphins*2){
//         console.log(`Koalas is winner whit ${avgKoalas}`);
//     }else{
//         console.log(`No teams wins..`)
//     }
// }
// checkwinner(scoreDohphins,scoreKoalas)
// const friends=['mohammad', 'reza','hasan'];
// const years= new Array(1373,1379,1342);
// console.log(friends[0]);
// console.log(friends.length);
// console.log(friends[friends.length-1]);
// friends[1]='alireza';
// console.log(friends[1]);
// const mohammad=['mohammad','qavidell',1994,friends,'teacher'];
// console.log(mohammad);
// const calcAge= function(birthyear){
//     return 1404-birthyear;
// }
// const age1=calcAge(years[0]);
// const age2=calcAge(years[1]);
// const age3=calcAge(years[2]);
// console.log(`mohammad age =${age1} mostafa age =${age2} and habib age =${age3}`);
// friends.push('qasem');
// console.log(friends);
// friends.unshift('caber');
// console.log(friends);
// friends.pop();
// console.log(friends);
// console.log(friends.indexOf('mahdi'));
// console.log(friends.indexOf('alireza'));
// console.log(friends.includes('mahdi'));
// console.log(friends.includes('alireza'));
// const calcTip= function(bill){
//     return bill>=50 && bill<=300 ? bill*0.15:
//     bill*0.2; 
// }
// const bills=[125,555,44];
// const tips=[calcTip(bills[0]),calcTip(bills[1]),calcTip(bills[2])];
// console.log(tips);
// const mohammad={
   
//     firstName:'Mohammad',
//     lastName:'Qavidell',
//     birthYear: 1373,
//     job:'teacher',
//     friends:['Qasem','Milad','Alireza'],
//     haveDeriverLicense:false,
//     calcAge:function() {
//          console.log(this);
//        return 1404 -this.birthYear
//     }
// };
// console.log(`${mohammad.firstName} is a ${mohammad.calcAge()} years old ${mohammad.job} , and he has
//  ${mohammad.haveDeriverLicense ?'a':'no'} deriverlicense`);
// const mohammadQv={
//   firstName:'محمد',
//   lastName:'قویدل',
//   hight:1.76,
//   mass:90,
//   calcBMI: function(){
//     this.bmi=this.mass/this.hight **2;
//     return this.bmi;
//   }

// }
// mohammadQv.calcBMI();
// console.log(`BMIمحمد ${mohammadQv.bmi} است. `);

// const mohammad=[
//   'mohammad',
//   'qavidell',
//   1404-1373,
//   ['qasem','danial','mami'],
//   true
// ]
// const types=[];

// for(let i=0;i<mohammad.length;i++){
//   console.log(mohammad[i]);
//   types[i]= typeof mohammad[i];

// }
// console.log(types);
// const years=[1373,1379,1342,1347];
// const ages=[];
// for(let i=0 ; i<years.length;i++){
//   ages.push(1404-years[i]);
// }
// console.log(ages)
// const mohammad=[
//   'mohammad', 
//     'qavidell',
//   1404-1373,
//   ['qasem','danial','mami'], 
//     true];
//     for(let i = 0; i < mohammad.length; i++){
//     if(typeof(mohammad[i])=='number') break;
//     console.log(mohammad[i], typeof(mohammad[i]));
//     }
// let i=10;
// while(i){
//   document.getElementById('demo').innerHTML += '<div>Hello world</div>';
//   i--;
// }
// for(let i=0;i<=10;i++){
//   if(i%2 ==0){
//     document.getElementById('demo').innerHTML += '<div>Hello </div>';
//   }else{
//     document.getElementById('demo').innerHTML += '<div>bye!</div>';
//   }

// }

// for(let i=1;i<=100;i++){
//  let pass=Number(prompt('password?'));
//   if(pass==1234){
//     break;
//   }
// }
// for(let i=0;i<10;i++){
// if(i%2 == 0){
//   continue;
// }
//   alert(i);

// }
// const mostafa=[
//     'Mostafa',
//     'Qavidell',
//     1404-1379,
//     [
//         'mahdi',
//         'farzad',
//         'yasin'

//     ]

// ];
//  const types=[];
// for(let i=0;i<mostafa.length;i++){
//     console.log(mostafa[i],typeof(mostafa[i]));
//     // types[i] = typeof mostafa[i];
//     types.push(typeof mostafa[i]);
// };

// console.log(types);
// const years=[1373,1379,1342,1347];
// const age=[];
// for(let i=0; i<years.length;i++){
//     age.push(1404-years[i]);
// };
// console.log(age);
// const mostafa=[
//     'Mostafa',
//     'Qavidell',
//     1404-1379,
//     [
//         'mahdi',
//         'farzad',
//         'yasin'

//     ]
// ];
// for(let i=mostafa.length-1;i>=0;i--){
//    console.log(mostafa[i]);
// }
// function inputChanged(event){
//     console.log('changed...')
//     alert(` سلام ${event.target.value}`  )
// }
// function clicked(event){
//     console.log(event);
//     if(event.altKey){
//         alert(`salamHajiiii`);
//     }else{
//         alert(`Salam yarimcheh`);
//     }
// };
// function mouseOver(event){
//     console.log(event);
//     event.target.innerHTML="سلام رفیق";
// }

// let dice= Math.trunc(Math.random()*6 +1);
// while(dice!==6){
//     console.log(`شماره تاس${dice}`)
//     dice= Math.trunc(Math.random()*6 +1);
// }
//  function mouseOver(event){
//     console.log(event);
//      event.target.innerHTML="سلام رفیق";
//  }
// function mouseOut(event){
//     console.log(event);
//     event.target.innerHTML='چرا رفتی حاجی؟؟'
// };
// function keyDown(event){
//   console.log(event);
  
// }
// const calcTip=function  (bill){
// return bill>=50  && bill<=300 ?
// bill *0.15 :
// bill *0.2;
// }
// const bills=[29,48,259,104,408,18,50,300];
// const tips=[];
// const totals=[];
// for(let i=0;i<bills.length;i++){
//  const tip=calcTip(bills[i]);
//   tips.push(tip);
//   totals.push(tip+bills[i]);
// }
// console.log(tips,bills, totals);
// const calcAvrage =function (arr){
//   let sum =0;
//   for(let i=0 ;i<arr.length ;i++){
//     sum += arr[i];
//   }
//  return sum / arr.length;
// }
// // console.log(calcAvrage([20,18,16,14,20,17,18,19,13]));
// console.log(calcAvrage(tips));
// console.log(calcAvrage(bills));
// console.log(calcAvrage(totals));
// const findMax =function(arr){
// let max =arr[0];
// for(let i=1;i< arr.length;i++){
//   if(arr[i] > max){
//    max=arr[i];
//   }
// }
// return max;
// }
// console.log(findMax([5, 12, 3, 99, 27])); // باید برگردونه 99
// const sumEven= function(arr){
//   let sum=0;
//   for(let i=0;i<arr.length;i++){
//     if( arr[i]%2===0){
//      sum +=arr[i];
//     }
//   }
//   return sum;
// }
// console.log(sumEven([1, 2, 3, 4, 5, 6])); // باید برگردونه 12 (2+4+6)
 
// const checkPass = function(scores){
//   let sum=0;
//   for(let i=0;i< scores.length; i++){
//     sum += scores[i];
   
  
//   }
//   let average = sum/ scores.length;
 
//    if(average>=12){
//     console.log("You passed the test.");

//    }else{
//     console.log("You failed the test.");
//    }
//     return average;
// }
// checkPass([10, 15, 18, 12]);
// checkPass([8, 9, 7]);\
  
// const toFahrenheit= function(centigrade){
//   let fahrenheit=[];
//   for(let i=0 ; i<centigrade.length; i++){
//     fahrenheit.push(centigrade[i] * 9/5 +32);
//   }
//   return fahrenheit;
// }

// console.log(toFahrenheit([0, 20, 30])); // باید بده [32, 68, 86]
// const bearthYear = Number( prompt('سال تولد خود را وارد کنید'));
// const calcAge =function(bearthYear){
//  let age =1404 - bearthYear;
//  return age;
// };
// PROBLEM 1:
// We work for a company building a smart home thermometer. Our most recent task is this: "Given an array of temperatures of one day, calculate the temperature amplitude. Keep in mind that sometimes there might be a sensor error."

const temperatures = [3, -2, -6, -1, 'error', 9, 13, 17, 15, 14, 9, 5];

// 1) Understanding the problem
// - What is temp amplitude? Answer: difference between highest and lowest temp
// - How to compute max and min temperatures?
// - What's a sensor error? And what do do?

// 2) Breaking up into sub-problems
// - How to ignore errors?
// - Find max value in temp array
// - Find min value in temp array
// - Subtract min from max (amplitude) and return it

/*const calcTempAmplitude = function(t1,t2){
    consttemps=t1.concat.t2;
    let max=temp[0];
    let min=temp[0];
    for(leti =0;i<temp.length;i++){
        const curTemp=temp[i];
        if(temp[i] >max) max=temp[i];
        if(temp[i]<min ) min=tamp[i];
    }
    return max-min;
}*/
const date1 = [12, 5, -5, 0, 4];
const printForecast = function (arr) {
   let str='';
  for (let i = 0; i < arr.length; i++) {
   str+=`${arr[i]}ºC in ${i+1}days...`;
  }
  console.log('...'+str);
 
};

printForecast(date1);
