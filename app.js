import players from "./data.js";

const container = document.getElementById("playerContainer");
const buttons = document.querySelectorAll(".buttons button");

function displayPlayers(position) {
  container.innerHTML = "";

  const filtered =
    position === "All"
      ? players
      : players.filter((p) => p.position === position);

  filtered.forEach((player) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${player.name}</h3>
      <p>age: ${player.age}</p>
      <p>position: ${player.position}</p>
    `;
    container.appendChild(card);
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    const position = button.getAttribute("data-position");
    displayPlayers(position);
  });
});

displayPlayers("All");
