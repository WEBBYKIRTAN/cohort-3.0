const btn=document.querySelector("#add");
const todoBox=document.querySelector(".todo-list");
const inp=document.querySelector("input");
btn.addEventListener("click",()=>{
    const value=inp.value;
    if(value.trim()==="") return;
     const div=document.createElement('div');
     div.classList.add('li');

     const h3=document.createElement('h3');
     h3.innerHTML=value;

     const editbtn=document.createElement('button');
     editbtn.textContent="Edit";
     editbtn.classList.add('btn','edit');

     const deletebtn=document.createElement('button');
     deletebtn.textContent="Delete";
     deletebtn.classList.add('btn','delete');

     deletebtn.addEventListener('click',()=>{
       div.remove();
     });

     editbtn.addEventListener('click',()=>{
        const newtask=prompt("enter new task");
        h3.innerHTML=newtask;
     });
     div.appendChild(h3);
     div.appendChild(editbtn);
     div.appendChild(deletebtn);
     todoBox.appendChild(div);
     inp.value="";
});