const button = document.getElementById("btn");
const buton = document.getElementById("bttn");
const bt = document.querySelector(".bt");


    button.addEventListener("click", () => {
      document.body.style.backgroundColor = "green"
    });
    buton.addEventListener("click", () => {
      document.body.style.backgroundColor = "orange"
    })
    const newButton = document.createElement("button");
    newButton.innerText = "red";
     newButton.classList.add("red-btn");
    bt.appendChild(newButton);
    newButton.addEventListener("click",()=>{
       document.body.style.backgroundColor = "red"
    })



