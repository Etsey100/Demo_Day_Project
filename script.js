document.getElementById("findFood").onclick = function () {
  let zip = document.getElementById("zip").value.trim();
  let results = document.getElementById("results");

  // Clear old results
  results.innerHTML = "";

  // If no ZIP code entered
  if (zip === "") {
    results.innerHTML = "<p>Please enter a ZIP code.</p>";
    return;
  }

  // Load the JSON file
  fetch("locations.json")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      let found = false;

      // Go through each location
      data.forEach(function (place) {
        if (place.zip === zip) {
          found = true;

          // Create a new card for each match
          let card = document.createElement("div");
          card.className = "card";
          card.innerHTML =
            "<h3>" + place.name + "</h3>" +
            "<p>" + place.address + "</p>" +
            "<p><strong>Hours:</strong> " + place.hours + "</p>" +
            "<p><strong>Type:</strong> " + place.type + "</p>";

          results.appendChild(card);
        }
      });

      // If no match was found
      if (!found) {
        results.innerHTML = "<p>No locations found for ZIP code " + zip + ".</p>";
      }
    });
};

