// // part-1
// function greet(){
//     console.log("hello world");   
// }
// greet();

// function add(a,b){
//     return a+b;
// }
// add(2,3);

// function square(x){
//     return x*x;
// }
// square(5);

// function oddoreven(a){
//     if(a%2==0){
//         return even;
//     }
//     else{
//         return odd;
//     }
// }
// oddoreven(24);


// function temp(celsius){
//     let fahrenheit=(9/5)*celsius +32;
//     return fahrenheit;
// };
// temp(32);


// function user(name='guest'){
//     console.log("hello,"+name);
// }
// user();

// function greater(a,b){
//     if (a>b) {
//         return a;
//     } else {
//         return b;
//     }
// }
// greater(3,7);

// function area(l,b){
//     let areaofrectangle=(l*b);
//     return areaofrectangle;
// }
// area(5,3);

// function eligible(age){
//     if (age>=18) {
//         return "Adult";
//     } else {
//         return "Minor";
//     }
// }
// eligible(19);

// function reverse(str){
//     let reversestr=str.split("").reverse().join("");
//     return reversestr;
// }
// reverse('hello');

// //intermediate level
// var multiplication=function(a,b){
//    return a*b;
// }
// multiplication(2,3);

// let multiplication= (a,b) =>{
//   return a*b;
// }

// // 3,4,5

// function callback(){
//     return 'hello'
// }
// setTimeout(callback,3000);



// function greet() {
//     console.log("Hello");
// }

// function execute(callback) {
//     callback();
// }

// execute(greet);


// function add(a, b) {
//     return a + b;
// }



// let total = 0;
// function addToTotal(n) {
//     total += n;       // side effect — changes outer variable
//     return total;
// }

// // advanced functions


// arrays
// var a=[10,20,30,40,50];

// a.push(99);
// a.push('hello');

// console.log(a);

// a.pop();
// a.pop();
// a.pop();

// console.log(a);

// a.unshift(1);//  starting m element add 
// a.unshift(2);
// console.log(a);

// a.shift();// starttine se element remove
// a.shift();
// console.log(a);

// //1 67 99 78 89 89
// var arr=[11,21,121,1,12,2,3,1];

// // arr.splice(startindx,deletecount)

// arr.splice(2,3);
// console.log(arr);

// // arr.splice(startindx,deletecount,newItem)
// arr.splice(1,0,99,98);


// var arr1=['aman','bijoy','shandu','dev','akansh'];
// arr1.splice(3,2,'nandu','swaraj');
// console.log(arr[arr.length-1]);

// var arr2 = new Array(5);
// console.log(arr2);

// var arr3=[10,20,30,'helli',[10,20]];
// console.log(arr3);

// var arr4=[
//     [10,24,234,25],
//     [23,44,32,23],
//     [23,322,32]
// ];
// console.log(arr[0][0]);

// var arr=[10,20,30];
// arr.reverse();
// console.log(arr);

// var arr4=[1,2,5,3,25,3,2]; 

// arr.sort((a,b)=>a-b);//sort two digits number
// arr.sort((a,b)=>b-a);// sort in reverse order

// arr4.sort();
// console.lo(arr4); 

//  var arr5=[55,88,22,99,11];

 // 33,55,88,22,99,11,77,88
 // 88 77 11 99 22 88 55 33 
 // 11 22 33 55 77 88 88 99
 // 99 88 88 77 55 33 22 11 

//  var arr=[10,20,30,40];
//  for(let a=0;a<arr.length;a++){
//     console.log(arr[a]);
//  }

//  for(value of arr){
//     console.log(value);
//  }



//  var arr=[];
 
//  for(let a=0;a<100;a++){
//     if(a%2==0){
//         arr.push(a);// even number
//     }
//  }


//  var arr=[10,23,23];
//  var arr2=[20,3,2];
 
//  var brr=arr.concat(arr2);

//  console.log(brr);

  
//  var arr6=[10,20,30,40];
//  var a=arr6.includes(30);
//  console.log(a);


// var str='Kirtan sharma'
// var arr=str.split(' ');
// console.log(arr);

// var arr=['aman','kirtan','sharma'];
// var str=arr.join('--');
// console.log(str);


// array practice question 
let arr=['money heist','chichore','fara','hostel daze','www3'];
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);
console.log(arr[3]);
console.log(arr[4]);

let arr1=[29,'hello',true,[12,2,13]];
console.log(arr1[3][0]);
console.log(arr1[3][1]);
console.log(arr1[3][2]);

// indexing
let arr2=[23,21,34,22,43];
console.log(arr2[0]);
console.log(arr2[arr2.length- 1]);

let arr3=[12,21,32,43,44];
let a=arr3[1];
arr3[1]=arr3[arr3.length-2];
arr3[arr3.length-2]=a;
console.log(arr3[1]);
console.log(arr3[arr3.length-2]);

// multidimensional arrays
let arr4=[[10,20,30],[23,43,54],[25,43,24]];
console.log(arr4[0][0]);
console.log(arr4[1][0]);
console.log(arr4[2][0]);

let matrix=[[1,2,3],[4,5,6],[7,8,9]];
let sum=0;
for(let a=0;a<matrix.length;a++){
   sum+=matrix[a][a];
}
console.log(sum);

// length
let arr4=[20,34,2,4,43,2,1,3,44,3,2,2,4];
console.log(arr4.length);

let arr=[1,2,4,5,6,4];
function check(arr){
   if(arr.length%2===0){
      console.log('even');
   }
   else{
      console.log('odd');
      
   }
} 
check (arr);

// push
let arr=[12,2,3];
push(20);
push(32);
push(32);

// Add elements dynamically inside loop from another array.

// **Hint:** Loop + push
let arr=[12,2,3];
let arr2=[];
for(let a=0;a<arr.length;a++){
   arr2.push(arr[i]);
}
console.log(arr2);

// pop
let arr=[12,2,3];
pop();
console.log(arr);

let arr=[12,2,3];
while(arr.length>0){
   arr.pop();
}
// unshift()
let arr=[12,2,3];
arr.unshift('kiki');

let arr=[12,2,3];


// shift();
let arr=[12,2,3];
arr.shift();

let arr=[12,2,3];
while(arr.length>2){
   arr.shift();
}
console.log(arr);

// splice()
let arr=[12,2,3,4,76,32];
arr.splice(2,2);
console.log(arr);

let arr=[12,2,3,4,76,32];
arr.splice(2,3,34,32,12,34,23);

// reverse
let arr=[12,2,3,4,76,32];
arr.reverse();

let arr=[12,2,3,4,76,32];
arr[0]=arr[arr.length-1];
arr[1]=arr[arr.length-2];
arr[2]=arr[arr.length-3];

//sort


// slice
let arr=[12,2,3,4,76,32];
let newArr=arr.slice(0,4);
console.log(newArr);


// Arrays2
var arr=[10,20,30,40];

arr.forEach(function(){
   console.log('helio');
});

arr.forEach(function(elem){
   console.log(elem);
})

var arr=['ajay','bishnoi','kiki','ankit'];

arr.forEach(function(val){
   console.log(val);
})

var arr=[10,20,30,40]; 

arr.forEach(function(elem,idx){
   console.log(elem,idx);
})


var arr=[10,20,30,40]; 
var sum=0;
arr.forEach(function(elem){
   sum+=elem;
});
console.log(sum);


var arr=[10,20,30,40]; 

var arr2=arr.map(function(elem){
   return elem*elem;
});
console.log(arr2);


var users=['sarthak','Rohit','Kirtan','Komal'];

var new2=users.map(function(elem){
   return elem+'sharma';
})
console.log(new2);



var arr=[11,22,33,44,55];
var arr2=arr.map(function(elem){
   if(elem%2==0){
      return elem;
  }
  else{
   return elem+1;
  }
});
console.log(arr2);

// filter
var arr=[11,-22,33,-44,55];
var arr2=arr.filter(function(elem){
 return elem>0;
});
console.log(arr2);

var arr=['kiki','dev','komi','bchu'];

// iteration-forEach
arr.forEach(function(elem){
   console.log(elem);
});

// transformation-map
var out1=arr.map(function(elem){
   return elem.toUpperCase;
})

// filteration-filter
var out2=arr.filter(function(elem){
   return elem.includes('a');
});
console.log(out2);


var arr=[56,78,44,35,89];

var arr2=arr.filter(function(elem){
   return elem>50
})
console.log(arr2);

var arr2=arr.map(function(elem){
   return elem>50// return true aur false
})
console.log(arr2);


//reduce-give me single value
var arr=[10,20,30,40];

// step1= 0 + 10
// step2= 10 + 20
// step3= 30 + 30
// step4= 60 + 40

// final=100

arr.reduce(function(acc,val){
    return acc+val
},0);

// step1= 0 + 10
// step2= 10 + 20
// step3= 30 + 30
// step4= 60 + 40

// final=100

var arr=[10,20,30,40];
let ans=arr.reduce(function(acc,val){
    return acc*val;
},1);
console.log(ans);

  
var arr=[32,98,67,355,20,12];
var ans=arr.reduce(function(acc,value){
 if(value>acc){
   return value; 
 }
 else{
   return acc;
 }
},0);
// step1=0,32
// step2=32,98
// step3=98,67
// step4=98,355
// step5=350,20
// out-350


console.log(ans);



// objects
var arr={
   name: 'Kirtan Sharma',
   city:'delhi',
   age:19,
   isGood:true
}
 console.log(arr.name);
 console.log(arr.city);
 console.log(arr.age);
 console.log(arr.isGood);


 //CRUD
   var user={
      name:'kiki',
      batch:'cohort 3',
      marks:78
   }
   console.log(user.marks);

   user.city='las vegas';

   //delete
   delete user.marks
   delete user.batch


   //keys of objects
   console.log(Object.keys(user));
    

   var phone={
      model:"samsung s25",
      color:"red",
      price:78000
   }
   console.log(Object.values(phone));
   console.log(Object.keys(phone));
   console.log(Object.entries(phone));

   phone.city='mumbai';
   console.log(obj);

   delete phone.model

   var username=prompt('enter name');
   var age=prompt('enter age');
   var city=prompt('enter city');

   var obj={username,age,city}
   console.log(obj);

   //  
   var user={
      name:'Virat Kohli',
      age:36,
      team:'india',
      skills:['Batting','Dancing','Fielding'],
      spouse:{
           name:'Anushka Sharma',
           age:30
      }
   }
   console.log(user);
   
var obj={
   name:'chitti',
   ram:'20mb',
   skills:['fight','work','dance'],
   creator:{
      name:'vashi',
      age:30,
      isIntelligent:true
   },
   sayHi:function(){// func inside obj=method
      console.log('hey i am chitti');

      return 20
   }
}
console.log(obj.sayHi());

var maths={
   add:(a,b)=>{
      return a+b
   },
   square:(a)=>{
      return a*a
   },
   multiply:(a,b)=>{
      return a*b
   },
   cube:(a)=>{
      return a*a*a
   }
}
console.log(maths.add(20,30));



var myage=40

var obj={
   name:'sarthak',
   age:myage>40 ? myage : 33
}

console.log(obj);


var user={
   name:'Harsh',
   city:'Bhopal'
}
user['name']='Aditya';
console.log(user);


const groom={
   name:'Selmom',
   age:60
}

const bride={
   name:'Kat',
   age=42
}

groom.name='vicky'
console.log(groom.name,'weds',bride.name);


const user={
   name:'aditya',
   age:20,
   city:'mumbai'
}
Object.seal(user);// we can update
Object.freeze(user);// we cant create update delete  

// destructuring
var arr=[11,22,33,44];
var [a,b,c,d ]=arr;

var arr=['aman','kiki','rahh','shant'];
var[a,b,...c]=arr;// rest operators
console.log(b);

var obj={
   name:'akash',
   age:20,
   batch:'cohort 3'
}
var{name,...b}=obj; // destructuring the object
console.log(b);


// spread operator on right side
var arr=[10,20,30,40];
var arr2=[...arr];
arr2.push(23);
console.log(arr2);


// shallow copy
var obj={
   name:'harsh',
   age:20,
   marks:35
}
var obj2={...obj};
obj2.name='aditya';
console.log(obj2);

var obj={
   name:'harsh',
   age:20,
   marks:35,
   college:{
      name:'lnct',
      student:2000
   },
   skills:['html','css']
}
var obj2={...obj}
obj2.college.name='IIT';// shallow copy
console.log(obj);
console.log(obj2);

obj2.skills.push('js');// shallow copy
console.log(obj);
console.log(obj2);

// deep copy 
var obj={
   name:'harsh',
   age:20,
   marks:35,
   college:{
      name:'lnct',
      student:2000
   },
   skills:['html','css']
}

var str=JSON.stringify(obj);
var obj2=JSON.parse(str);

obj2.name='kishan';
console.log(obj2);
console.log(obj);

obj2.college.name='IIT'; // deep copy
console.log(obj2);
console.log(obj);

// sheet-4
var obj={
   name:'Kirtan Sharma',
   age:19,
   course:'BCA'
}
console.log(obj.age);
console.log(obj.name);
console.log(obj.course);


const car={
   brand:'BMW',
   model:'M4',
   year:2022
}
console.log(car.brand);
console.log(car.model);

console.log(car['brand']);
console.log(car['model']);

const user={
   name:'Anubhav',
   age:20
}
user.isadmin=true;

const account={
   username:'john',
   password:'12345'
}

