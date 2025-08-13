// Load the JSON file
fetch("locations.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {


        // Go through each location
        data.forEach(function (place) {

            // Create a new card for each match
            let card = document.createElement("div");
            card.className = "card";
            card.innerHTML =
                `<h3> ${place.name} </h3> <a href="${place.link}">Visit their website</a>`

            results.appendChild(card);

        });

    });


