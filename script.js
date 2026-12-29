
const stock = {
    "A+": 25,
    "A-": 10,
    "B+": 20,
    "B-": 8,
    "O+": 30,
    "O-": 12,
    "AB+": 15,
    "AB-": 5
};

function getSavedData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
        return [];
    }
}

let donors = getSavedData("bloodDonors");
let requests = getSavedData("bloodRequests");

function saveData() {
    localStorage.setItem("bloodDonors", JSON.stringify(donors));
    localStorage.setItem("bloodRequests", JSON.stringify(requests));
}

// DONOR REGISTRATION

document.getElementById("donorForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const donor = {
        id: Date.now(),
        name: document.getElementById("donorName").value.trim(),
        age: Number(document.getElementById("donorAge").value),
        gender: document.getElementById("donorGender").value,
        blood: document.getElementById("donorBlood").value,
        phone: document.getElementById("donorPhone").value,
        city: document.getElementById("donorCity").value.trim()
    };

    if (donor.age < 18 || donor.age > 65) {
        alert("Enter an age between 18 and 65.");
        return;
    }

    donors.push(donor);
    saveData();

    alert("Donor registered successfully!");
    this.reset();
    updateDashboard();
    displayDonors();
});

// BLOOD STOCK

function displayStock() {
    const container = document.getElementById("stockContainer");
    container.innerHTML = "";

    for (const group in stock) {
        const card = document.createElement("div");
        card.className = "blood-card";

        const heading = document.createElement("h3");
        heading.textContent = group;

        const units = document.createElement("p");
        units.textContent = stock[group] + " Demo Units";

        card.append(heading, units);
        container.appendChild(card);
    }
}

// BLOOD REQUEST

document.getElementById("requestForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const request = {
        id: Date.now(),
        patient: document.getElementById("patientName").value.trim(),
        hospital: document.getElementById("hospitalName").value.trim(),
        blood: document.getElementById("requestBlood").value,
        units: Number(document.getElementById("requestUnits").value),
        phone: document.getElementById("requestPhone").value,
        status: "Pending"
    };

    requests.push(request);
    saveData();

    alert("Blood request submitted successfully!");
    this.reset();
    updateDashboard();
    displayRequests();
});

// DISPLAY DONORS

function displayDonors() {
    const table = document.getElementById("donorTable");
    const search = document.getElementById("searchDonor").value.toLowerCase();

    table.innerHTML = "";

    const filtered = donors.filter(donor =>
        donor.name.toLowerCase().includes(search) ||
        donor.blood.toLowerCase().includes(search)
    );

    filtered.forEach(donor => {
        const row = document.createElement("tr");

        [donor.name, donor.age, donor.blood, donor.phone, donor.city]
        .forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteDonor(donor.id);

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);
        table.appendChild(row);
    });

    if (filtered.length === 0) {
        table.innerHTML = '<tr><td colspan="6">No donors found</td></tr>';
    }
}

// DELETE DONOR

function deleteDonor(id) {
    if (!confirm("Are you sure you want to delete this donor?")) return;

    donors = donors.filter(donor => donor.id !== id);

    saveData();
    displayDonors();
    updateDashboard();
}

// DISPLAY REQUESTS

function displayRequests() {
    const table = document.getElementById("requestTable");
    table.innerHTML = "";

    requests.forEach(request => {
        const row = document.createElement("tr");

        [
            request.patient,
            request.hospital,
            request.blood,
            request.units,
            request.status
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteRequest(request.id);

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);
        table.appendChild(row);
    });

    if (requests.length === 0) {
        table.innerHTML = '<tr><td colspan="6">No requests found</td></tr>';
    }
}

// DELETE REQUEST

function deleteRequest(id) {
    if (!confirm("Delete this request?")) return;

    requests = requests.filter(request => request.id !== id);

    saveData();
    displayRequests();
    updateDashboard();
}

// UPDATE DASHBOARD

function updateDashboard() {
    document.getElementById("donorCount").textContent = donors.length;
    document.getElementById("requestCount").textContent = requests.length;
}

// SEARCH DONOR

document.getElementById("searchDonor").addEventListener("input", displayDonors);

// INITIALIZE WEBSITE

displayStock();
displayDonors();
displayRequests();
updateDashboard();
