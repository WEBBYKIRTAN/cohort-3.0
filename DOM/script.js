// selection of an element/first tag
//  const h1=document.querySelector('h1');
//  h1.textContent='hey';
//  console.dir(h1);


 // for selecting all tags
//  const h1=document.querySelectorAll('h1');

//  const h1=document.getElementsByTagName('h1');


//  const h1=document.getElementById('');

// day2
// console.log(document.childNodes);

// const body=document.body;

// console.log(body.childNodes);// nodelist
// console.log(body.children);//html collection


// const main=document.querySelector('main');
// console.log(main.childNodes);
// console.log(main.children);

// changing
// const h1=document.querySelector('h1');

// const body=document.body;

// body.style.backgroundColor='red';
// h1.style.color='blue';


// const h1=document.querySelector("#head1");
// h1.textContent='hey i m changed';
// h1.style.color="red";

// classes
// const Isclass=h1.classList.contains('heading');
// console.log(Isclass);

// h1.classList.replace('heading','heading2');

// h1.classList.toggle('heading');

// const bulb=document.querySelector('.bulb');
// const btn=document.querySelector('button');
// let flag=true;
// btn.addEventListener("click",()=>{
//  if(flag){
//     bulb.style.backgroundColor="yellow";
//     btn.textContent="OFF";
//     flag =false;
//  }
//  else{
//      bulb.style.backgroundColor="transparent";
//     btn.textContent="ON";
//     flag =true;
//  }
// });

// btn.addEventListener("click",()=>{
//  if(bulb.classList.toggle("lightup")){
//     btn.textContent="OFF";
//  }
//  else{
//     btn.textContent="ON"
//  }
// });



// day 3
// const h3=document.querySelector("#onetwo");

// let res=h3.getAttribute("class");
// console.log(res);

// h3.setAttribute("width","200px");
// console.dir(h3.setAttribute("width","200px"));

// h3.removeAttribute("class");

// console.log(h3.hasAttribute("class"));
// console.log(h3.hasAttribute("width"));

// // with data-* name
// const userCard=document.querySelector("#user_card");
// console.log(userCard.getAttribute("data-user-id"));

// userCard.dataset.userId="567";//like wise setAttribute
// console.log(userCard.getAttribute("data-user-id"));

// input.value vs input.getAttribute('value')
//  const inp=document.querySelector("input");
//  const btn=document.querySelector("button");

//  btn.addEventListener("click",()=>{
//     console.log(inp.value);// this is inp.value
//     console.log(inp.getAttribute("value"));// this is via attribute
    
//      })

//creating inserting and removing elements from dom

// 1. createElement

// **Old API (still runs everywhere):**

// - `appendChild()` / `insertBefore()` / `removeChild()`

// **Modern API (know both):**

// - `append()` — multiple nodes + strings in one call
// - `prepend()` / `before()` / `after()` / `replaceWith()`

// 1.createElement
// appendChild-old
// append-new

// let footer=document.createElement("footer");
// document.body.appendChild(footer);

// const main =document.querySelector("#main_1");
// let span=document.createElement("span");
// span.innerHTML="hi i am <i>dynamic type</i>";

// main.appendChild(span);
// main.appendChild(footer);
// main.append(footer,span);

// main.removeChild(span);

// insert before---------
 
// const main=document.querySelector("main");

// const box1=document.querySelector(".box1");
// const box2=document.querySelector(".box2");
// const box3=document.querySelector(".box3");

// box2.style.backgroundColor="yellow";
// box3.style.backgroundColor="blue";

// main.insertBefore(box2,box1);


// - `prepend()` / `before()` / `after()` / `replaceWith()`-----

// const main=document.querySelector("main");

// const box1=document.createElement('div');
// const box2=document.createElement('div');
// const box3=document.createElement('div');

// box2.style.backgroundColor="yellow";
// box3.style.backgroundColor="blue";
// box1.classList.add("box");
// box2.classList.add("box");
// box3.classList.add("box");

// main.append(box1,box2);
// main.prepend(box3); sabse pehle add krdo

// box1.before(box2);

// box2.after(box1);

// box2.replaceWith(box3);

// day 4------------
// console.log("hello");


// events propogation
// const btn=document.querySelector('button');
// const div=document.querySelector("div");
// const main=document.querySelector("main");
// const body=document.body;
// event bubbling occurs after capturing
// but capturing become false and never show

// btn.addEventListener("click",(events)=>{
// console.log("button triggered");
// });
// main.addEventListener("click",(events)=>{
// console.log("main triggered");
// });
// body.addEventListener("click",(events)=>{
// console.log("body triggered");
// });
// div.addEventListener("click",(events)=>{
// console.log(" div triggered");
// });


// event capturing

// btn.addEventListener("click",(events)=>{
// console.log("button triggered");
// },{capture:true});
// main.addEventListener("click",(events)=>{
// console.log("main triggered");
// },{capture:true});
// body.addEventListener("click",(events)=>{
// console.log("body triggered");
// },{capture:true});
// div.addEventListener("click",(events)=>{
// console.log(" div triggered");
// },{capture:true});


const form=document.querySelector("form");
const inp1=document.querySelector("#name");
const inp2=document.querySelector("#email");
const users = document.querySelector(".users");
const url=document.querySelector("#url");

let usersData=[
{
      "name": "John Doe",
      "email": "john.doe@example.com",
      "imageUrl": "https://randomuser.me/api/portraits/men/1.jpg",
      "dob": "1995-03-15"
    },
    {
      "name": "Emma Wilson",
      "email": "emma.wilson@example.com",
      "imageUrl": "https://randomuser.me/api/portraits/women/2.jpg",
      "dob": "1998-07-22"
    },
    {
      "name": "Michael Brown",
      "email": "michael.brown@example.com",
      "imageUrl": "https://randomuser.me/api/portraits/men/3.jpg",
      "dob": "1992-11-08"
    },
    {
      "name": "Sophia Taylor",
      "email": "sophia.taylor@example.com",
      "imageUrl": "https://randomuser.me/api/portraits/women/4.jpg",
      "dob": "2000-01-30"
    },
    {
      "name": "David Johnson",
      "email": "david.johnson@example.com",
      "imageUrl": "https://randomuser.me/api/portraits/men/5.jpg",
      "dob": "1994-05-18"
    },
    {
      "name": "Olivia Martinez",
      "email": "olivia.martinez@example.com",
      "imageUrl": "https://randomuser.me/api/portraits/women/6.jpg",
      "dob": "1997-09-12"
    },
    {
      "name": "James Anderson",
      "email": "james.anderson@example.com",
      "imageUrl": "https://randomuser.me/api/portraits/men/7.jpg",
      "dob": "1991-12-03"
    },
    {
      "name": "Ava Thomas",
      "email": "ava.thomas@example.com",
      "imageUrl": "https://randomuser.me/api/portraits/women/8.jpg",
      "dob": "1999-04-27"
    },
    {
      "name": "William Garcia",
      "email": "william.garcia@example.com",
      "imageUrl": "https://randomuser.me/api/portraits/men/9.jpg",
      "dob": "1993-08-14"
    },
    {
      "name": "Mia Clark",
      "email": "mia.clark@example.com",
      "imageUrl": "https://randomuser.me/api/portraits/women/10.jpg",
      "dob": "2001-06-09"
    }
];

const ui=()=>{
users.innerHTML="";
usersData.forEach((elems)=>{
 users.innerHTML +=`<div class="user_card">
          <div class="img_box">
            <img src="${elems.imageUrl}">
            </div>
            <div class="text">
                <h3>Name-${elems.name}</h3>
                <p>Email-${elems.email}</p>
            </div>
        </div>`;
});
};

form.addEventListener("submit",(events)=>{
events.preventDefault();
// console.log(events);
// console.log("form event");
let name=inp1.value ;
let email=inp2.value ;
let imageUrl=url.value;
// console.log(name,email);
if(name.trim()==="" && email.trim()==="" && imageUrl.trim()==="") return;

usersData.push({
  name,email,imageUrl,
});
ui();
form.reset();

});



