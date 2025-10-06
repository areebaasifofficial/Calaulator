let input = document.querySelector("input");
let buttons = document.querySelectorAll("button");
let string = "";
//   Array on buttons
let arr = Array.from(buttons);
    //  Loop on Array
arr.forEach(button => {
  button.addEventListener("click", (e) => {
    let btnValue = e.target.innerHTML;
        // = button clicked
    if (btnValue === "=") {
      try {
        string = eval(string); // evaluate expression
        input.value = string;
      } 
      catch {
        input.value = "Error";
        string = "";
      }
        //  AC button Clicked
    } else if (btnValue === "AC") {
      string = "";
      input.value = "";
    }
        //  DELL button Clicked
     else if (btnValue === "DELL") {
      string = string.slice(0, -1);
      input.value = string;
    } else {
      string += btnValue;
      input.value = string;
    }
  });
});

