async function loadRestaurants() {
    try {
        let response = await fetch("./restaurants.json");

        if (!response.ok) {
            throw new Error("Data not found");
        }

        let data = await response.json();

        let list = document.getElementById("restaurantList");

        list.innerHTML = "";

        data.forEach(restaurant => {
            let div = document.createElement("div");

            div.innerHTML = `
                <h3>${restaurant.name}</h3>
                <p>Category: ${restaurant.category}</p>
                <p>Location: ${restaurant.location}</p>
                <hr>
            `;

            list.appendChild(div);
        });

    } catch (error) {
        console.error("Error loading restaurant details:", error);
        document.getElementById("restaurantList").innerHTML =
            "Error loading restaurant details!";
    }
}