// console.log("hello world");
// console.warn('this is warning');
// console.error("error");
// console.table(['harsh','adarsh','sarthack']);


// primitiive and non-primitive
// -primitive-> Number,String,Boolean,Undefined(kisi value ko declare kiya par initialize nhi kiya)
// null(empty) ,BigInt(2^53-1/),Symbol(unique values)
// non-primitve-array,object ,functions

// alert("this is message");
// confirm("are you 18+");
// prompt("enter you name");
// var a='hello';
// var b=10;
// console.log(a-b);

// binary operations





// console.log("hello Javascript");
// console.log("Kirtan",19,"karnal");
// console.warn("this is warning");
// console.error("this is error");
// console.table(['Kirtan','Komal','Shalu','Manisha','Vibha']);

// let studentName='Kirtan';
// let age=19;
// console.log(age);

// let a=10;
// let b=20;
// let c=b;
//    //

// const PI =3.1413;
// console.log(PI);

// let x;
// console.log(x);

// var score =1;
// score +=10;

// let firstName, lastNmae, fullName;

// // data types
// let z='kirtan';
// let num= 98;
// let bool= true;
// let k=null;
// let d;

// console.log(typeof(z,num,bool,k,d));

// let mobileNumber=9729604104;
// console.log(typeof(mobileNumber));

// const e =null;
// console.log(typeof(e));

// const check= 10023030030202022n;
// console.log(check);

// // type conversion & coercion

// let character=Number('50');
// console.log(typeof(character));

// let characters=String(100);
// console.log(typeof(characters));

// let myString=true;
// let myBool=Boolean(myString); // return true

// console.log("5"+2);
// console.log("5"-2);
// console.log(true+1);

// const abc=Number('123abc');
// console.log(abc);

// const prse=parseInt("500px");
// console.log(prse);

// // operators
// console.log(5+3);
// console.log(25/4);

// let square = 5**2;
// console.log(square);

// let y=5;
//  y++;
//  console.log(y);
//  y--;
//  console.log(y);

// let p=12;
// p += 20;
// console.log(p);

// let a4=12;
// let a5=18;
// if(a5>=a4){
//     console.log("greater number");
// }
// else{
//     console.log("smaller");
// }

// let b5=10;
// let b6=10;
// if(b5===b6){
//    console.log("true");
// }
// else{
//     console.log("false");
// }

// let b7="10";
// let b8=10;
// if(b7===b8){
//     console.log("tight bounding occurs");
// }
// else {
//     console.log("not occurs");
// }

// let b2="10";
// let b9=10;
// if(b2==b9){
//     console.log("loosely bounding occurs");
// }
// else {
//     console.log("not occurs");
// }

// let mybool1=true;
// let mybool2=false;

// console.log(mybool1 && mybool2);
// console.log(mybool1 || mybool2);
// console.log(!mybool1);
// console.log(!mybool2);

// // strings
//   let str="hello world";
//   console.log(str.length);
//   console.log(str.toLowerCase());
//   console.log(str.toUpperCase());
//   console.log(str.includes("javascript"));
//   console.log(str.substring(6,11));
//   console.log(str.replace("world","apple"));
//   console.log(str.split(","));
//   console.log("hi".repeat(3));
//   console.log(str.charAt(0));
//   let nme='aman';
//   let ages='20';
//   console.log(`My name is ${nme} and i am ${ages} years old`);

//   console.log(Math.round(4.7));
//   console.log(Math.sqrt(81));
//   console.log(Math.max(10,25,5,99));
//   console.log(parseInt(99.99));

  // conditionals
 //loops

//  let num=5;
//  if(num>0){
//   console.log('positive number');
//  }
//  else if(num<0){
//   console.log('negative number');
//  }
//  else{
//   console.log('zero');
//  }


//  let number=22;
//  if(number%2==0){
//   console.log('even number');
//  }
//  else{
//   console.log('negative number');
//  }


//  let person=19;
//  if (person>18) {
//   console.log('person is eligible');
  
//  } else {
//   console.log('not eligible to vote');
//  }


//  let num1=13;
//  let num2=15;
//  if (num1>num2) {
//   console.log('num1 is largest');
  
//  } else {
//   console.log('num2 is largest');
//  }

//  let a1=13;
//  let b1=14;
//  let c1=16;
//  if(a1>=b1 && a1>=c1){
//    console.log(a1,'is largest');
//  }
//  else if(b1>=c1 && b1>=a1){
//   console.log(b1,'is largest');
//  }
//  else{
//   console.log(c1,'is largest');
//  }

//  let year=2024;
//  if((year%4===0 && year%100!==0)|| (year%400===0)){
//   console.log(year,'is leap year');
//  }
//  else{
//   console.log(year,'is not leap year');  
//  }

//  let num=15;
//  if(num%3==0 && num%5===0){
//   console.log('divisible by 3 and 5');
//  }
//  else{
//   console.log('not divisible by 3 and 5');
//  }

//  let marks=98;
//  if(marks>=90){
//   console.log('A grade');
//  }
//  else if(marks>=75){
//   console.log('B grade');
//  }
//  else if(marks>=50){
//   console.log('C grade')
//  }
//  else{
//   console.log('Fail');
//  }



//  let ch='a';

//  if(ch==='a'||ch==='e'||ch==='i'|| ch==='o'|| ch==='u'||
//   ch==='A'|| ch==='E'||ch==='I'||ch==='O'||ch==='U'){
//     console.log(ch,'is a vowel');
//   }
//   else{
//     console.log(ch,'is not vowel');
//   }

  let num1=12;
  let num2=4;
  let operator='+';
  switch(operator){
    case '+':
      console.log(num1+num2);
      break;

    case '-':
      console.log(num1-num2);
      break;
  
    case '*':
      console.log(num1*num2);
      break;
  
    case '/':
      console.log(num1/num2);
      break;
  }
    
  let day=1;
  switch(day){
    case 1:
      console.log('monday');
      break;
    case 2:
      console.log('tuesday');
      break;
    case 3:
      console.log('wed');
      break;
    case 4:
      console.log('thur');
      break;
    case 5:
      console.log('fri');
      break;
    case 6:
      console.log('sat');
      break;
    case 7:
      console.log('sun');
      break;
    
      default:
        console.log("invalid number");
  }
  
// truthy & falsy value
// ternary operators

// mixed practice questions

   
 //  var num=Number(prompt("enter number"));
//  var a=1;
//  while (a<=num) {
//       if(a%2==0){
//         console.log(a);
//       }
//       a++;
//  }


// tables
// var num=Number(prompt("enter number"));

// var a=1;

// while(a<=10){
//   console.log(num+ 'X' ,a+'=',num*a);
//   a++;
// }

// do{
//   var pass=prompt('enter password');
// }while(pass!='123')

//   console.log('welcome');

// for(var a=0;a<10;a++){
//   console.log(a);
// }

// functions-accessable,reusable,systematic block of code
// array 
// object

// function abc(){
//   console.log("hello");
// }
// abc();

// function greet(user,age){
//   console.log("good evening",user);
//   if(age>=18){
//     console.log("welcome");
//   }
//   else{
//     console.log("not welcome");
//   }
// }
// greet("kiki",34);
// // types of functions
  
// function a1(){
//   console.log("hello");// funcn declaration and hositing is possible
// }
// a1();

// var b1=function(){
//   console.log('hello');// func expression and hositing is not possible
// }
// b1();

// var c1=()=>{
//   console.log('hello 3');// arrow function
// }
// c1();

// var c2=(a)=>console.log('hello 4',a);
  
// c2('jhanvi');

// var ccc=()=>{
//   console.log('helloooollo');
// }

// var eee=a=>console.log("holololol");

// //IIFE= immediatley invoked function expression
// (function(){
//   console.log('i am immdidiately invoked func');
// })();

// function abc(){
//   console.log('hahahah');
//   return 'hihihi';
// }
// var a=abc();
// console.log(a);

// function permission(gen){
//   if(gen=='F'){
//     return 'welcome to female washroom';
//   }
//   else{
//     return 'welcome to male and gay washroom';
//   }
// }
// console.log(permission('M'));

// var b=function(){
// return 20;
// }
// console.log(b());

// var c=()=>{
//   return 30;
// }

// var d=()=>{return 40};// one liner cannot work

// console.log(c());
// console.log(d());

// var a=10;
// function abc(){// impure function
//   a++;
//   return a;
// }
// console.log(abc());
// console.log(abc());

// function abc(a,b){
//   console.log("hello0",a,b);
// }
// abc(10,20,30);

// function greet(user='sir',age=20){
//    console.log("welcome",user,age);
   
// }
// greet();
// greet('harsh',54);
// greet(undefined,20);

// function sayHi(u='Mam'){
//   console.log('hello',u);
  
// }
// sayHi('shreya');
// sayHi();

// // first class function
// function abc(){
//   return 20;
// }
// abc();

// callback function
// function hero(){
//   console.log('i am hero function');
  
// }
// function main(cb){
//   console.log("this is main function");
//   console.log(cb);
// }
// main(hero)