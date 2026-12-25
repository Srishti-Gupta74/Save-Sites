let Saves=[]
const inputEl=document.getElementById("input-el")
const inputButton=document.getElementById("input-button")
const ulEl=document.getElementById("ul-el")
const savesFromLocalStorage=JSON.parse(localStorage.getItem("Saves"))

if (savesFromLocalStorage) {
    Saves=savesFromLocalStorage
    renderSaves(Saves)
}

inputButton.addEventListener("click", function() {
    Saves.push(inputEl.value)
    inputEl.value=""
    localStorage.setItem("Saves",JSON.stringify(Saves)) 
    renderSaves(Saves)
})

// function renderSave() {
//     let listItem="<li>"+inputEl.value+"</li>"
//     ulEl.innerHTML+=listItem
// }

function renderSaves(mySaves) {
    let listItems = ""
    for (let i = 0; i < mySaves.length; i++) {
        listItems += `<li>
        <a target='_blank' href='${mySaves[i]}'>${mySaves[i]}
        </a>
        </li>`
    }
    ulEl.innerHTML = listItems
}

const deleteButton=document.getElementById("delete-button")

deleteButton.addEventListener("dblclick", function() {
    localStorage.clear()
    Saves=[]
    renderSaves(Saves)
})

const tabButton=document.getElementById("tab-button")

tabButton.addEventListener("click",function() {
    // chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
    //     let activeTab=tabs[0]
    //     let activeTabId=activeTab.id
    // });
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
 Saves.push(tabs[0].url)
    localStorage.setItem("Saves",JSON.stringify(Saves))
    renderSaves(Saves)
    })
   
})