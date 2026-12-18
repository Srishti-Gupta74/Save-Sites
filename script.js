let Saves=[]
const inputEl=document.getElementById("input-el")
const inputButton=document.getElementById("input-button")

inputButton.addEventListemer("click", function() {
    Saves.push(inputEl.value)
    console.log(Saves)
})

for (let i=0; i<Saves.length; i++) {
    console.log(Saves[i])
}