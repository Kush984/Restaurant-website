const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");
const bookingList = document.getElementById("bookingList");

// Load previous bookings
let bookings = [];

try {
    const savedBookings = JSON.parse(
        localStorage.getItem("moonbiteBookings") || "[]"
    );

    if (Array.isArray(savedBookings)) {
        bookings = savedBookings;
    }
} catch (error) {
    bookings = [];
}

// Display all bookings
function displayBookings() {
    bookingList.replaceChildren();

    bookings.forEach((booking, index) => {
        const card = document.createElement("div");
        card.className = "booking-record";

        const heading = document.createElement("h3");
        heading.textContent = `Booking No. ${index + 1}`;
        card.appendChild(heading);

        const details = [
            ["Name", booking.name],
            ["Phone", booking.phone],
            ["Email", booking.email],
            ["Date", booking.date],
            ["Time", booking.time],
            ["Guests", booking.guests],
            ["Special Request", booking.request || "None"]
        ];

        details.forEach(([label, value]) => {
            const p = document.createElement("p");
            p.textContent = `${label}: ${value}`;
            card.appendChild(p);
        });

        bookingList.appendChild(card);
    });
}

// Submit booking
bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const booking = {
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        guests: document.getElementById("guests").value,
        request: document.getElementById("request").value
    };

    bookings.push(booking);

    try {
        localStorage.setItem(
            "moonbiteBookings",
            JSON.stringify(bookings)
        );
    } catch (error) {
        bookings.pop();
        bookingMessage.textContent = "Unable to save booking.";
        return;
    }

    displayBookings();

    bookingMessage.textContent =
        `Booking No. ${bookings.length} submitted successfully!`;

    bookingForm.reset();
});

// Show saved bookings when page opens
displayBookings();
document.getElementById("clearBookings").addEventListener("click", function() {

    if (confirm("Are you sure you want to delete all bookings?")) {

        bookings = [];

        localStorage.removeItem("moonbiteBookings");

        displayBookings();

       
    }
});