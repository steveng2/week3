let count = 0;

const plusButton = document.getElementById("plusBtn");
const plus5Button = document.getElementById("plus5Btn")
const minusButton = document.getElementById("minusBtn");
const countDisplay = document.getElementById("count");
const resetbutton = document.getElementById("resetBtn")

let counterArray = []




plusButton.addEventListener("click", function () {
  count = count + 1;
  countDisplay.innerText = count;
  if (count >= -1 || count === 0) {
    countDisplay.style.color = "blue";
    countDisplay.style.fontSize = "100px";
    console.log(count, "pressed from  push function")

  }



});

plus5Button.addEventListener("click", function () {
  count = count + 5;
  countDisplay.innerText = count;
  countDisplay.style.color = "blue";
  countDisplay.style.fontSize = "100px";
  console.log(count, "pressed +5 from  push function", `${count}`)
  if (counterArray.length >= 5) {


    countArr.innerHTML = [counterArray]

    counterArray.push(countArr(count))
  }
  countArr.innerHTML = counterArray
  countArr.innerHTML = counterArray.length

  counterArray.push(count)
  console.log("-----------------NUMBER PUSHED IN 5---------------", counterArray)
});

minusButton.addEventListener("click", function () {
  count = count - 1;

  countDisplay.innerText = count;

  if (count >= -1) {
    countDisplay.style.color = "red";
    countDisplay.style.fontSize = "100px";
    console.log("The total is", `${count}`)
  }
  if (count === 0) {
    countDisplay.style.color = "blue";
    countDisplay.style.fontSize = "100px";

  }


});
resetbutton.addEventListener("click", function () {


  countDisplay.textContent = 0
  console.log("The total is", `${count}`, "Reset was pushed",)



});


