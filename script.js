const usersContainer = document.getElementById("usersContainer");
const reloadBtn = document.getElementById("reloadBtn");

async function fetchUsers() {
    usersContainer.innerHTML = "<p>Loading...</p>"; // Show loading state

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const users = await response.json();
        displayUsers(users);

    } catch (error) {
        usersContainer.innerHTML = `<p style="color:red;">Error fetching data: ${error.message}</p>`;
    }
}

function displayUsers(users) {
    usersContainer.innerHTML = ""; // Clear container

    users.forEach(user => {
        const card = document.createElement("div");
        card.classList.add("user-card");

        card.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
        `;

        usersContainer.appendChild(card);
    });
}

// Event listener for reload button
reloadBtn.addEventListener("click", fetchUsers);

// Fetch data on page load
fetchUsers();
