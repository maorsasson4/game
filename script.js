const rollButton = document.querySelector("#roll-button");
const result = document.querySelector("#result");

rollButton.addEventListener("click", () => {
  const roll = Math.floor(Math.random() * 20) + 1;
  result.textContent = `התוצאה: ${roll}`;
});
