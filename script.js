let Saves=[]
const inputEl=document.getElementById("input-el")
const inputButton=document.getElementById("input-button")
const ulEl=document.getElementById("ul-el")

inputButton.addEventListener("click", function() {
    Saves.push(inputEl.value)
    renderSave()
    inputEl.value=""
})

function renderSave() {
    let listItem="<li>"+inputEl.value+"</li>"
    ulEl.innerHTML+=listItem
}

// function renderSaves() {
//     let listItems = ""
//     for (let i = 0; i < Saves.length; i++) {
//         listItems += "<li>" + Saves[i] + "</li>"
//     }
//     ulEl.innerHTML = listItems
// }

