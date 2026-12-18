let Saves=["email","python"]
const inputEl=document.getElementById("input-el")
const inputButton=document.getElementById("input-button")
const ulEl=document.getElementById("ul-el")


inputButton.addEventListener("click", function() {
    Saves.push(inputEl.value)
    console.log(Saves)
    
})
for (let i=0; i<Saves.length; i++) {
   ulEl.innerHTML+="<li>"+Saves[i]+"</li>"
}
