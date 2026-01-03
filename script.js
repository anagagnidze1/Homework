const showUserBtn = document.getElementById('showUsersBtn')
const usersList = document.getElementById('usersList')

async function getUsers(){
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
            throw new Error('user not found');
        }

        const users = await response.json();

        usersList.innerHTML = '';

        users.forEach(user => {
            const userCard = document.createElement('div');
            userCard.classList.add('user-card');

            userCard.innerHTML = `
                <h3 style="text-align: center;">${user.name} (${user.username})</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
                <p><strong>Website:</strong> ${user.website}</p>
                <h4>Address:</h4>
                <p>${user.address.street}, ${user.address.suite}</p>
                <p>${user.address.city}, ${user.address.zipcode}</p>
                <p>Geo: Lat ${user.address.geo.lat}, Lng ${user.address.geo.lng}</p>
                <h4>Company:</h4>
                <p><strong>Name:</strong> ${user.company.name}</p>
                <p><strong>Catch Phrase:</strong> ${user.company.catchPhrase}</p>
                <p><strong>BS:</strong> ${user.company.bs}</p>
            `;

            usersList.appendChild(userCard);
        });

    } catch (error) {
            usersList.innerHTML = `Error: ${error.message}`;
    }
}

showUserBtn.addEventListener('click', getUsers);
