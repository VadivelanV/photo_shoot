
// =================================
// 1. GALLERY FILTER
// =================================

let filterButtons = document.querySelectorAll(".filter-btn");

let galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach((button) => {

    button.addEventListener("click", function() {

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        let category = this.getAttribute("data-category");

        galleryItems.forEach((item) => {

            let itemCategory = item.getAttribute("data-category");

            if (category === "all" || category === itemCategory) {
                item.classList.remove("hide");
            }
            else {
                item.classList.add("hide");
            }

        });

    });

});


// =================================
// 2. SET MINIMUM BOOKING DATE
// =================================

let shootDate = document.getElementById("shootDate");

let currentDate = new Date();

let year = currentDate.getFullYear();

let month = String(currentDate.getMonth() + 1).padStart(2, "0");

let day = String(currentDate.getDate()).padStart(2, "0");

shootDate.min = `${year}-${month}-${day}`;


// =================================
// 3. BOOKING FORM
// =================================

let bookingForm = document.getElementById("bookingForm");

let bookingResult = document.getElementById("bookingResult");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let customerName = document.getElementById("customerName").value.trim();

    let phone = document.getElementById("phone").value.trim();

    let shootType = document.getElementById("shootType").value;

    let packageName = document.getElementById("package").value;

    let date = document.getElementById("shootDate").value;

    let location = document.getElementById("location").value.trim();

    let message = document.getElementById("message").value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10 digit phone number");
        return;
    }

    if (date < shootDate.min) {
        alert("Please select a valid future date");
        return;
    }

    let bookings = [];

    try {
        bookings = JSON.parse(localStorage.getItem("studioBookings")) || [];
        if (!Array.isArray(bookings)) bookings = [];
    } catch {
        bookings = [];
    }

    let bookingId = bookings.reduce((max, booking) => {
        return Math.max(max, Number(booking.id) || 0);
    }, 0) + 1;

    let booking = {

        id: bookingId,

        customerName: customerName,

        phone: phone,

        shootType: shootType,

        packageName: packageName,

        date: date,

        location: location,

        message: message,

        status: "Pending",

        bookingDate: new Date().toLocaleString()

    };

    bookings.push(booking);

    localStorage.setItem("studioBookings", JSON.stringify(bookings));

    bookingResult.innerHTML = `
        <h4>Booking Enquiry Saved Successfully!</h4>
        <p>Booking ID: ${booking.id}</p>
        <p>Customer: ${booking.customerName}</p>
        <p>Service: ${booking.shootType}</p>
        <p>Package: ${booking.packageName}</p>
        <p>Date: ${booking.date}</p>
        <p>Status: Pending</p>
    `;

    bookingForm.reset();

    shootDate.min = `${year}-${month}-${day}`;

    alert("Your booking enquiry has been saved!");

});


// =================================
// 4. NAVBAR AUTO CLOSE
// =================================

let navLinks = document.querySelectorAll(".nav-link, .navbar-brand");

navLinks.forEach((link) => {

    link.addEventListener("click", function() {

        let navbar = document.getElementById("navbarNav");

        if (navbar.classList.contains("show")) {

            bootstrap.Collapse.getOrCreateInstance(navbar).hide();

        }

    });

});
