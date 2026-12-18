let Saves=[]
const inputEl=document.getElementById("input-el")
const inputButton=document.getElementById("input-button")
const ulEl=document.getElementById("ul-el")


inputButton.addEventListener("click", function() {
    Saves.push(inputEl.value)
    console.log(Saves)
    renderSaves()
})

function renderSaves() {
let listItems=""
for (let i=0; i<Saves.length; i++) {
   listItems+="<li>"+Saves[i]+"</li>"
}
ulEl.innerHTML=listItems
}
