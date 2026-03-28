// Data Arrays (Mock Data included for demonstration)
const bloodGroupsList = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

let donorsData = [
    { name: "akshay", age: 40, gender: "Male", bg: "O+", location: "Scranton", phone: "1234567890" },
    { name: "sathwik", age: 30, gender: "Female", bg: "A-", location: "Scranton", phone: "0987654321" },
    { name: "Jim Halpert", age: 32, gender: "Male", bg: "B+", location: "Philadelphia", phone: "5556667777" },
    { name: "Dwight Schrute", age: 38, gender: "Male", bg: "AB+", location: "Schrute Farms", phone: "1112223333" }
];

let requestsData = [
    { name: "Stanley Hudson", bg: "O+", units: 2, hospital: "Scranton General", phone: "9998887777" },
    { name: "Angela Martin", bg: "A-", units: 1, hospital: "Mercy Hospital", phone: "4445556666" }
];

// DOM Elements
const donorsTableBody = document.getElementById('donorsTableBody');
const requestsTableBody = document.getElementById('requestsTableBody');
const filterSelect = document.getElementById('filterSelect');

// Render Functions

function renderDonors() {
    const filterValue = filterSelect.value;
    const filteredDonors = filterValue === 'All'
        ? donorsData
        : donorsData.filter(d => d.bg === filterValue);

    donorsTableBody.innerHTML = filteredDonors.map(d => `
        <tr>
            <td><strong>${d.name}</strong></td>
            <td><span class="blood-badge">${d.bg}</span></td>
            <td>${d.location}</td>
            <td>${d.phone}</td>
        </tr>
    `).join('');
}

function renderRequests() {
    requestsTableBody.innerHTML = requestsData.map(r => `
        <tr>
            <td><strong>${r.name}</strong></td>
            <td><span class="blood-badge">${r.bg}</span></td>
            <td>${r.units} Units</td>
            <td>${r.hospital}</td>
            <td>${r.phone}</td>
        </tr>
    `).join('');
}

// Form Submit Handlers
document.getElementById('donorForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const newDonor = {
        name: document.getElementById('dName').value,
        age: document.getElementById('dAge').value,
        gender: document.getElementById('dGender').value,
        bg: document.getElementById('dBlood').value,
        location: document.getElementById('dLocation').value,
        phone: document.getElementById('dPhone').value
    };

    donorsData.push(newDonor);
    this.reset();

    renderDonors();
    alert("Thank you! You have been successfully registered as a donor.");
});

document.getElementById('requestForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const newRequest = {
        name: document.getElementById('rName').value,
        bg: document.getElementById('rBlood').value,
        units: document.getElementById('rUnits').value,
        hospital: document.getElementById('rHospital').value,
        phone: document.getElementById('rPhone').value
    };

    requestsData.push(newRequest);
    this.reset();

    renderRequests();
    alert("Blood request submitted successfully. We will display your request in the portal.");
});

document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    this.reset();
    alert("Your message has been sent to our team!");
});

// Filter Event Listener
filterSelect.addEventListener('change', renderDonors);

// Initial Render
renderDonors();
renderRequests();
