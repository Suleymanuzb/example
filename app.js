const table = document.getElementById("usersTable");
const pageInfo = document.getElementById("pageInfo");

let allUsers = [];

let currentPage = 1;
let itemsPerPage = 10;

function renderUsers(users) {
    const totalPages = Math.max(1, Math.ceil(users.length / itemsPerPage));

    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    const paginated = users.slice(start, end);

    let usersHTML = "";

    paginated.forEach((user) => {
        usersHTML += `
            <tr>
                <td class="flex items-center gap-2 mt-3">
                    <img class="w-8 h-8 rounded-full object-cover" src="${user.avatar}" />
                    <span>${user.username || "-"}</span>
                </td>

                <td class="px-3 py-2 text-center font-semibold">
                    ${(user.lastName || "") + " " + (user.firstName || "")}
                </td>

                <td class="px-3 py-2 text-center font-semibold">🌏</td>
                <td class="px-3 py-2 text-center font-semibold">-</td>
                <td class="px-3 py-2 text-center font-semibold">100</td>

                <td class="px-3 py-2 text-center font-semibold">${user.skillsRating}</td>

                <td class="px-3 py-2 text-center font-semibold">🏆</td>
                <td class="px-3 py-2 text-center font-semibold">⚔️</td>

                <td class="px-3 py-2 text-center font-semibold">🔥 ${user.streak}</td>
                <td class="px-3 py-2 text-center font-semibold">💰 ${user.kepcoin}</td>
                <td class="px-3 py-2 text-center font-semibold">${user.lastSeen}</td>
            </tr>
        `;
    });

    table.innerHTML = usersHTML;

    pageInfo.innerText = `${currentPage} / ${totalPages}`;
}

async function getUsers() {
    const res = await fetch("https://kep.uz/api/users");

    if (res.ok) {
        const data = await res.json();

        allUsers = data.data;

        currentPage = 1;
        renderUsers(allUsers);
    }
}

getUsers();

function inputValue(e) {
    const value = e.target.value.toLowerCase();

    const filteredUsers = allUsers.filter((user) => {
        return (
            (user.username || "").toLowerCase().includes(value) ||
            (user.lastName || "").toLowerCase().includes(value) ||
            (user.firstName || "").toLowerCase().includes(value)
        );
    });

    currentPage = 1;
    renderUsers(filteredUsers);
}

function sortBySkills(order) {
    const sortedUsers = [...allUsers].sort((a, b) => {
        const aValue = Number(a.skillsRating || 0);
        const bValue = Number(b.skillsRating || 0);

        return order === "asc" ? aValue - bValue : bValue - aValue;
    });

    currentPage = 1;
    renderUsers(sortedUsers);
}

function sortByStreak() {
    const sorted = [...allUsers].sort((a, b) => b.streak - a.streak);
    currentPage = 1;
    renderUsers(sorted);
}

function nextPage() {
    const totalPages = Math.ceil(allUsers.length / itemsPerPage);

    if (currentPage < totalPages) {
        currentPage++;
        renderUsers(allUsers);
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderUsers(allUsers);
    }
}

function changePageSize(e) {
    itemsPerPage = Number(e.target.value);
    currentPage = 1;
    renderUsers(allUsers);
}