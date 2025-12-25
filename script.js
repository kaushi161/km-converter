document.getElementById("converter-form").addEventListener("submit", function(e) {
  e.preventDefault();

  let km = document.getElementById("kilometers").value;
  let resultDiv = document.getElementById("result");

  if (km === "" || isNaN(km)) {
    resultDiv.innerHTML = " Please enter a valid number!";
    resultDiv.style.color = "red";
    return;
  }

  let miles = km * 0.621371;
  resultDiv.style.color = "#185a9d";
  resultDiv.innerHTML = `${km} km = ${miles.toFixed(2)} miles`;
});
