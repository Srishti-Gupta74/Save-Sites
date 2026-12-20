let Saves=[]
const inputEl=document.getElementById("input-el")
const inputButton=document.getElementById("input-button")
const ulEl=document.getElementById("ul-el")
let savesFromLocalStorage=JSON.parse(localStorage.getItem("Saves"))

if (savesFromLocalStorage) {
    Saves=savesFromLocalStorage
    renderSaves()
}

inputButton.addEventListener("click", function() {
    Saves.push(inputEl.value)
    inputEl.value=""
    localStorage.setItem("Saves",JSON.stringify(Saves)) 
    renderSaves()
})

// function renderSave() {
//     let listItem="<li>"+inputEl.value+"</li>"
//     ulEl.innerHTML+=listItem
// }

function renderSaves() {
    let listItems = ""
    for (let i = 0; i < Saves.length; i++) {
        listItems += `<li>
        <a target='_blank' href='${Saves[i]}'>${Saves[i]}
        </a>
        </li>`
    }
    ulEl.innerHTML = listItems
}

