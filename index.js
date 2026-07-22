

let h=document.getElementById("heading");
let a=document.getElementById("add");
let d=document.getElementById("delete");
let i=document.getElementById("input");
let l=document.getElementById("list");
let array=[];


a.addEventListener("click",()=>{
    if (i.value.trim() === "") return;
    const newl=document.createElement("li");
    newl.innerText=i.value;
    const newc=document.createElement("input");
    newc.type="checkbox";
    newc.class="check";
    array.push(i.value);
    localStorage.setItem("todoArray", JSON.stringify(array));
    newl.appendChild(newc);
    l.appendChild(newl);
    i.value="";

});

d.addEventListener("click",()=>{
    const index = array.indexOf(i.value);
    if(index > -1){
        array.splice(index, 1);
        localStorage.setItem("todoArray", JSON.stringify(array));
        l.innerHTML = "";
        array.forEach(item => {
            const newl = document.createElement("li");
            newl.innerText = item;
            l.appendChild(newl);
        });
        i.value = "";
    }
})

// Load saved data when page loads
if(localStorage.getItem("todoArray")){
    array = JSON.parse(localStorage.getItem("todoArray"));
    array.forEach(item => {
        const newl = document.createElement("li");
        newl.innerText = item;
        const newc = document.createElement("input");
        newc.type = "checkbox";
        newl.appendChild(newc);
        l.appendChild(newl);
    });
}


