const currentCount = document.querySelector("#current");
const intialCount = document.querySelector("#initial");
const description = document.querySelector("#des");
const buttons = document.querySelectorAll(".btn");
let count = 0;

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const currentId = e.currentTarget.id;

    if (currentId === "+1") {
      count++;
      intialCount.style.display = "none";
      currentCount.style.display = "inline";
      currentCount.innerText = `Count:${count}`;
      description.style.display = "block";
    } else if (currentId === "-1") {
      count--;
      intialCount.style.display = "none";
      currentCount.style.display = "inline";
      currentCount.innerText = `Count:${count}`;
      description.style.display = "block";
      description.style.display = "block";
    } else if (currentId === "reset") {
      count = 0;
      intialCount.style.display = "inline";
      currentCount.style.display = "none";
      description.style.display = "none";
    }

    // totalCount.textContent = count;
    description.textContent = `Your count is ${count}`;
    currentCount.classList.add("animate");
    setTimeout(() => {
      currentCount.classList.remove("animate");
    }, 200);
  });
});
