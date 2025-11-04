

// Get HTML elements
let textArea = document.getElementById("userText");
let upperBtn = document.getElementById("upperBtn");
let lowerBtn = document.getElementById("lowerBtn");
let result = document.getElementById("result");

// Convert to Uppercase
upperBtn.addEventListener("click", () => {
  let userText = textArea.value;
  result.textContent = userText.toUpperCase();
});

// Convert to Lowercase
lowerBtn.addEventListener("click", () => {
  let userText = textArea.value;
  result.textContent = userText.toLowerCase();
});
