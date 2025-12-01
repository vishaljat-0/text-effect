let para = document.querySelector("p");
console.log(para);
let text = para.textContent;
let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
let intervalId = null;
let increment = 0;

function scramble() {
  let str = text
    .split("")
    .map((char , index) => {
      if(index<increment){
        return char
      }
      return alphabet[Math.floor(Math.random() * alphabet.length)];
    })
    .join("");
    increment += 1;
  para.innerText = str;

}
para.addEventListener("mouseenter", () => {
  increment=0
  if (!intervalId) {
    intervalId = setInterval(scramble, 100);
  }
});
