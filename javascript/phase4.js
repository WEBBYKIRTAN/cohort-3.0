// var fun=function(){
//     console.log('hello');
    
// }
// fun();

// var arr=[10,20,30,40];

// console.log(this);

// function abc(){
//     console.log(this);
    
// }
// abc();

'use strict'

var a=10;
console.log(this);

function abc(){
   console.log(this);
    
}
var obj={
    firstName:'sarthak',
    lastName:'sharma',
    age:33,
    getIntro:function(){
 console.log(this.firstName);
    }
}

obj.getIntro();

var obj={
    firstName:'sarthak',
    lastName:'sharma',
    age:33,
    getIntro:function(){
   this.firstName='Harsh'
    }
}
obj.getIntro();
console.log(obj);

var obj={
    name:'Sarthak',
    age:20,
    company:{
        name:'Shreyians',
        isGood:true,
        greet:function(){
            console.log(this.name);
                    }
    }
}
obj.company.greet();

//function sharing
//call
//apply
//bind

var student1={
    firstName:'Sarthak',
    lastName:'Sharma',
    getIntro:function(){
    console.log(this.firstName+" "+this.lastName);

    }
}
student1.getIntro();

var student2={
    firstName:'kirtan',
    lastName:'Sharma'
}

var student3={
    firstName:'kiran',
    lastName:'Sharma'
}
student1.getIntro.call(student2);
student1.getIntro.call(student3);




 var getIntro=function(){
    console.log("i am "+this.firstName+" "+this.lastName);
    }

    getIntro.call(student2);
    getIntro.call(student3);


    var student3={
    firstName:'kiran',
    lastName:'Sharma',
    maths:85,
    computer:55
}

    var student2={
    firstName:'kirtan',
    lastName:'Sharma',
    maths:25,
    computer:5
}

var tellResult=function(){
   console.log(`${this.firstName} ${this.lastName},you got ${(this.maths+this.computer)/3}`);
}

tellResult.call(student2);
tellResult.call(student3);

var student1={
    firstName:'kirtan',
    lastName:'sharma',
    getIntro:function(city,state){
        console.log(`${this.firstName} ${this.lastName}, ${city} (${state})`);
        
    }
}

var student2={
    firstName:'Kiran',
    lastName:'deep'
}

var student3={
    firstName:'Karn',
    lastName:'deep'
}
student1.getIntro.call(student2,'patna','bh');
student1.getIntro.call(student3,'bengaluru','karnataka');

// apply
student1.getIntro.apply(student2,['patna','bh']);
student1.getIntro.apply(student3,['bengaluru','karnataka']);

// bind
 var opt=student1.getIntro.bind(student3,'goa','gh');
 opt()

 // prototypes
 var arr=[10,20,30,40]

 var obj={
    name:'Sarthak',
    age:20
 }

 function hero(){

 }

 console.log(arr.__proto__.__proto__);
 console.log(hero.__proto__.__proto__);


 console.log(Array.prototype);
 console.log(Object.prototype);
 console.log(Function.prototype);

 console.log(Array.prototype.__proto__);
 console.log(Object.prototype);
 console.log(Function.prototype);


 var company={
    name:'shreyians',
    foundingYear:2022,
    students:'very good',
    saySlogan:function(){
        console.log('we teach,what matters');
    }
 }

 var user={
    name:'sarthak',
    age:33
 }

 // dont use this 
 user.__proto__=company;
 user.saySlogan();
 console.log(user.foundingYear);


  

 var college={
    title:'IIT Bombay',
    Rating:'A+',
    students:5000,
    saySlogan:function(){
        console.log('we are best');
    }
 }
 
 var branch={
    title:'CSE',
    Rating:'A+',
    students:500,
    subjects:['TOC','SD','CD']
 }

 var user={
    name:'raja',
    age:30,
    marks:98
 }
 
 user.__proto__=branch;
 branch.__proto__=college;
console.log(user.subjects);
console.log(user.saySlogan());

