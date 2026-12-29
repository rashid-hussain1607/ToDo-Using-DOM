let h1 = document.querySelector('h1');
h1.innerText = "To Do Application";

let inp = document.querySelector('input');
let btn = document.querySelector('button');
let ul = document.querySelector('ul');

btn.addEventListener("click",()=>{
    let text = inp.value;
    let li = document.createElement('li');
    li.innerText = text;
    let delBtn = document.createElement('button');
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete");
    li.append(delBtn);
    ul.append(li);
    inp.value = "";
});

let delBtns = document.querySelectorAll('.delete');
for(delbtn of delBtns){
    delbtn.addEventListener("click",()=>{   // page pe jo event listener add karte hai wo sirf existing element ke liye add hotei hai naye element par apply nhi hote issliye naye button se 'Hii' console pe print nhi ho paa rha hai
        console.log("Hii");
    });
};


// naye element par event listener ko apply karna hai to event delegation ka use karna padega

ul.addEventListener("click",(event)=>{
    if(event.target.nodeName == 'BUTTON'){
        let li = event.target.parentElement;
        li.remove();
    }
})