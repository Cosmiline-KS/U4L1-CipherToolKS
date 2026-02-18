const alpha = "1234567890*qwertyuiop*asdfghjkl*zxcvbnm";
const bodytag = document.getElementsByTagName("body")[0];
var encrypt = true
var counter = 0

function genKeyboard(){
  for (let i=0; i < 5; i++){
    let newRow = document.createElement("div");
    newRow.className = "row";
    bodytag.appendChild(newRow);
    while (alpha[counter] != "*" && counter < alpha.length){
      let newkey = document.createElement("div");
      newkey.className = "key";
      newkey.id = alpha[counter]
      newkey.setAttribute("onclick", "keyPress(id)")
      newkey.textContent = alpha[counter].toUpperCase();
      newRow.appendChild(newkey);
      counter++
    }
    counter++
    if (i >= 4) {
      newRow.className = "row";
      bodytag.appendChild(newRow);
      let space = document.createElement("div");
      space.className = "key";
      space.id = "spacebar";
      space.setAttribute("onclick", "keyPress(id)");
      space.textContent = " ";
      newRow.appendChild(space);
      
    }
  }

}
function keyPress(id) {
  let input = document.getElementsByTagName("div")[44];
  if (id == "spacebar") {
    input.textContent = input.textContent + " "
  } 
  else {
    input.textContent = input.textContent + id
  }
}
function Submit() {
  console.log("hello")
  let input = document.getElementsByTagName("div")[44]
  let output = document.getElementsByTagName("div")[49]
  let normaltext = "abcdefghijklmnopqrstuvwxyz"
  let cipher = "hijklmnopqrstuvwxyzabcdefg"
  let counter = 0
  let newtext = ""
  console.log(input, input.lenght)
  for (let i = 0; i < input.length; i++) {
    while (normaltext[counter] != input[i]) {
      console.log(counter)
      counter ++
    }
    if (counter + 7 >= 26) {
      textadd = (counter + 7)-26 
    }
    else {
      textadd = counter + 7
    }
    console.log(newtext)
    newtext = newtext + cipher[textadd]
    textadd = 0
    counter = 0
  }
  output.textContent = input.textContent
  input.textContent = ""
}
