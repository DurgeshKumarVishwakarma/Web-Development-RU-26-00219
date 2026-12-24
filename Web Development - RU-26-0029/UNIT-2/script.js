const form = document.querySelector("#registration-form");
const message = document.querySelector("#message");

// Runs only after the browser's built-in validation has passed.
form.addEventListener("submit", (event) => {
  event.preventDefault(); // demo page: there is no server to receive the data
  const name = form.elements["name"].value.trim();
  const category = form.elements["category"].value;
  form.reset();
  message.textContent = `Thank you, ${name}! Your entry for ${category} is noted (demo only).`;
});

form.addEventListener("reset", () => {
  message.textContent = "";
});
