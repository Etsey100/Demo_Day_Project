
document.getElementById("findFood").onclick = function () {
  // Get ZIP code from input and then trim any spaces
  let zip = document.getElementById("zip").value.trim();

  // Get the containers for results
  let exactResults = document.getElementById("exactResults");
  let nearbyResults = document.getElementById("nearbyResults");

  // Clear old results in locations
  exactResults.innerHTML = "";
  nearbyResults.innerHTML = "";

  // If input is empty, show this message
  if (zip === "") {
    exactResults.innerHTML = "<p>Please enter a ZIP code.</p>";
    return;
  }

  // Load the locations data from JSON
  fetch("locations.json")
    .then(function(response) { return response.json(); })
    .then(function(data) {
      let exactMatches = [];
      let  nearbyMatches = [];
      let enteredZip = Number(zip); // Convert input to number

      // Check each location for matches 
      for (var i = 0; i < data.length; i++) {
        var place = data[i];
        var placeZip = Number(place.zip); // Convert place ZIP to number

        if (place.zip === zip) {
          exactMatches.push(place); // Exact match
        } else if (Math.abs(placeZip - enteredZip) <= 3) {
          nearbyMatches.push(place); // Nearby match
        }
      }

      // Show exact matches
      if (exactMatches.length > 0) {
        for (var i = 0; i < exactMatches.length; i++) {
          exactResults.innerHTML += createCardHTML(exactMatches[i]);
        }
      } else {
        exactResults.innerHTML = "<p>No exact matches for " + zip + ".</p>";
      }

      // Show nearby matches
      if (nearbyMatches.length > 0) {
        for (var i = 0; i < nearbyMatches.length; i++) {
          nearbyResults.innerHTML += createCardHTML(nearbyMatches[i]);
        }
      } else {
        nearbyResults.innerHTML = "<p>No nearby locations found.</p>";
      }
    });
};

// Function to make card HTML
function createCardHTML(place) {
  return "<div class='card'>" +
           "<h3>" + place.name + "</h3>" +
           "<p>" + place.address + "</p>" +
           "<p><strong>Hours:</strong> " + place.hours + "</p>" +
           "<p><strong>Type:</strong> " + place.type + "</p>" +
         "</div>";
}





