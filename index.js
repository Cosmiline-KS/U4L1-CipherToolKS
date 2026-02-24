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
  let input = document.getElementsByTagName("div")[46];
  if (id == "spacebar") {
    input.textContent = input.textContent + " "
  } 
  else {
    input.textContent = input.textContent + id
  }
}
function Swap(id) {
  console.log("!!!!", encrypt)
  let div = document.getElementById(id);
  if (encrypt == true) {
    div.textContent = "Encrypt Text"
    encrypt = false 
    console.log("hello", encrypt)
  }
  else {
    div.textContent = "Decrypt Text"
    encrypt = true
    console.log("goobye", encrypt)
  }
}
function Submit() {
  console.log("hello")
  let input = document.getElementsByTagName("div")[46]
  let output = document.getElementsByTagName("div")[50]
  let normaltext = "abcdefghijklmnopqrstuvwxyz"
  

  let counter = 0
  let newtext = ""

  for (let i = 0; i < input.length; i++) {
    while (normaltext[counter] != input.length[i]) {
      console.log(counter)
      counter ++
    }
    if (counter + 7 >= 26) {
      textadd = (counter + 7)-26 
    }
    else {
      textadd = counter + 7
    }
    
    newtext = newtext + normaltext[textadd]
    textadd = 0
    counter = 0
  }
  output.textContent = input.textContent
  input.textContent = ""
}
