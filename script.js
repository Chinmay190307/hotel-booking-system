/* ==========================================================
   HOTEL BOOKING MANAGEMENT SYSTEM - JAVASCRIPT (script.js)
   Simple, clean JavaScript divided into 4 modular sections.
   ========================================================== */

// Shared State Data
const ROOMS = [
  { id: 101, name: "Standard Single Room", type: "Standard", price: 1200, capacity: 1, desc: "Cozy room with single bed, high-speed Wi-Fi, and AC." },
  { id: 102, name: "Standard Double Room", type: "Standard", price: 1800, capacity: 2, desc: "Comfortable room with queen-sized bed, TV, and mini fridge." },
  { id: 201, name: "Deluxe Ocean View", type: "Deluxe", price: 2800, capacity: 2, desc: "Spacious room with private balcony, king bed, and sea view." },
  { id: 202, name: "Deluxe Family Room", type: "Deluxe", price: 3500, capacity: 4, desc: "Two queen beds, modern bath, lounge seating, and breakfast included." },
  { id: 301, name: "Executive Suite", type: "Suite", price: 5000, capacity: 3, desc: "Luxury suite with private living room, jacuzzi, and 24/7 room service." },
  { id: 302, name: "Presidential Royal Suite", type: "Suite", price: 8500, capacity: 4, desc: "Top floor panoramic view, dining area, butler service, and complimentary spa." }
];

let bookings = [
  {
    id: "BK101",
    guestName: "Rohan Sharma",
    phone: "9876543210",
    email: "rohan@example.com",
    roomName: "Standard Double Room",
    roomPrice: 1800,
    checkIn: "2026-11-20",
    checkOut: "2026-11-22",
    nights: 2,
    totalBill: 3600,
    status: "Confirmed"
  },
  {
    id: "BK102",
    guestName: "Priya Patel",
    phone: "9123456780",
    email: "priya@example.com",
    roomName: "Deluxe Ocean View",
    roomPrice: 2800,
    checkIn: "2026-11-25",
    checkOut: "2026-11-26",
    nights: 1,
    totalBill: 2800,
    status: "Confirmed"
  }
];

let reviews = [
  {
    name: "Amit Verma",
    rating: 5,
    comment: "Excellent hospitality and clean rooms. Checking in was super fast!"
  },
  {
    name: "Sneha Kulkarni",
    rating: 4,
    comment: "The Deluxe Ocean View room was lovely. Food service was prompt."
  }
];

// Navigation Tab Switcher
function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

  const targetTab = document.getElementById(tabId);
  if (targetTab) {
    targetTab.classList.add('active');
  }

  // Set active nav button
  const buttons = document.querySelectorAll('.nav-btn');
  const tabs = ['module1', 'module2', 'module3', 'module4'];
  const index = tabs.indexOf(tabId);
  if (index !== -1 && buttons[index]) {
    buttons[index].classList.add('active');
  }
}

/* ==========================================================
   MODULE 1: ROOM CATALOG & AVAILABILITY
   Author: Arav Singh
   ========================================================== */
function renderRoomCards(roomList) {
  const container = document.getElementById('roomGrid');
  if (!container) return;
  container.innerHTML = '';

  roomList.forEach(room => {
    const card = document.createElement('div');
    card.className = 'room-card';
    card.innerHTML = `
      <div class="room-card-header">
        <h3>${room.name}</h3>
        <span class="room-type-tag">${room.type}</span>
      </div>
      <div class="room-card-body">
        <p><strong>Max Capacity:</strong> ${room.capacity} Guest(s)</p>
        <p>${room.desc}</p>
        <div class="room-price">₹ ${room.price} <span style="font-size:0.8rem; color:#64748b; font-weight:normal;">/ night</span></div>
      </div>
      <div class="room-card-footer">
        <button class="btn btn-primary btn-small" onclick="quickSelectRoom(${room.id})">Book This Room</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function filterRooms() {
  const filterVal = document.getElementById('roomTypeFilter').value;
  if (filterVal === 'All') {
    renderRoomCards(ROOMS);
  } else {
    const filtered = ROOMS.filter(r => r.type === filterVal);
    renderRoomCards(filtered);
  }
}

function quickSelectRoom(roomId) {
  switchTab('module2');
  const select = document.getElementById('selectedRoom');
  if (select) {
    select.value = roomId;
    updatePricePreview();
  }
}

/* ==========================================================
   MODULE 2: BOOKING & GUEST REGISTRATION
   Author: Bharat Motwani
   ========================================================== */
function populateRoomDropdown() {
  const select = document.getElementById('selectedRoom');
  if (!select) return;
  select.innerHTML = '';

  ROOMS.forEach(room => {
    const opt = document.createElement('option');
    opt.value = room.id;
    opt.textContent = `${room.name} (₹ ${room.price}/night)`;
    select.appendChild(opt);
  });
}

function calculateNights() {
  const checkIn = document.getElementById('checkInDate').value;
  const checkOut = document.getElementById('checkOutDate').value;
  if (!checkIn || !checkOut) return 1;

  const d1 = new Date(checkIn);
  const d2 = new Date(checkOut);
  const diffTime = d2 - d1;
  const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return nights > 0 ? nights : 1;
}

function calculateEstimatedTotal() {
  const roomId = parseInt(document.getElementById('selectedRoom').value);
  const room = ROOMS.find(r => r.id === roomId);
  const nights = calculateNights();

  if (room) {
    const total = room.price * nights;
    document.getElementById('estimatedAmount').textContent = `₹ ${total} (${nights} night${nights > 1 ? 's' : ''})`;
  }
}

function updatePricePreview() {
  calculateEstimatedTotal();
}

function handleBookingSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('guestName').value.trim();
  const phone = document.getElementById('guestPhone').value.trim();
  const email = document.getElementById('guestEmail').value.trim();
  const roomId = parseInt(document.getElementById('selectedRoom').value);
  const checkIn = document.getElementById('checkInDate').value;
  const checkOut = document.getElementById('checkOutDate').value;

  if (new Date(checkOut) <= new Date(checkIn)) {
    alert("Check-Out date must be after Check-In date!");
    return;
  }

  const room = ROOMS.find(r => r.id === roomId);
  const nights = calculateNights();
  const total = room.price * nights;
  const bookingId = "BK" + (100 + bookings.length + 1);

  const newBooking = {
    id: bookingId,
    guestName: name,
    phone: phone,
    email: email,
    roomName: room.name,
    roomPrice: room.price,
    checkIn: checkIn,
    checkOut: checkOut,
    nights: nights,
    totalBill: total,
    status: "Confirmed"
  };

  bookings.push(newBooking);
  alert(`Booking Confirmed Successfully!\nBooking ID: ${bookingId}\nTotal Bill: ₹ ${total}`);

  // Reset form
  document.getElementById('bookingForm').reset();
  calculateEstimatedTotal();

  // Refresh Table and switch to Module 3
  renderBookingsTable();
  switchTab('module3');
}

/* ==========================================================
   MODULE 3: BOOKINGS RECORDS & BILLING MANAGEMENT
   Author: Bhavya Soni
   ========================================================== */
function renderBookingsTable() {
  const tbody = document.getElementById('bookingsTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  if (bookings.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:#94a3b8;">No bookings found.</td></tr>`;
    return;
  }

  bookings.forEach(bk => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${bk.id}</strong></td>
      <td>
        ${bk.guestName}<br>
        <span style="font-size:0.8rem; color:#64748b;">${bk.phone}</span>
      </td>
      <td>${bk.roomName}</td>
      <td>
        ${bk.checkIn} to ${bk.checkOut}<br>
        <span style="font-size:0.8rem; color:#64748b;">(${bk.nights} night${bk.nights > 1 ? 's' : ''})</span>
      </td>
      <td><strong>₹ ${bk.totalBill}</strong></td>
      <td>
        <span class="status-badge ${bk.status === 'Confirmed' ? 'status-confirmed' : 'status-cancelled'}">
          ${bk.status}
        </span>
      </td>
      <td>
        ${bk.status === 'Confirmed' 
          ? `<button class="btn btn-danger" onclick="cancelBooking('${bk.id}')">Cancel</button>` 
          : `<span style="font-size:0.8rem; color:#94a3b8;">N/A</span>`}
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function cancelBooking(id) {
  if (confirm(`Are you sure you want to cancel booking ${id}?`)) {
    const booking = bookings.find(b => b.id === id);
    if (booking) {
      booking.status = "Cancelled";
      renderBookingsTable();
    }
  }
}

/* ==========================================================
   MODULE 4: CUSTOMER FEEDBACK & REVIEWS
   Author: Chinmay Vijayvargiya
   ========================================================== */
function renderReviewsList() {
  const container = document.getElementById('reviewsList');
  if (!container) return;
  container.innerHTML = '';

  reviews.forEach(rev => {
    const card = document.createElement('div');
    card.className = 'review-card';
    const stars = "★".repeat(rev.rating) + "☆".repeat(5 - rev.rating);
    card.innerHTML = `
      <div class="review-header">
        <span>${rev.name}</span>
        <span class="review-stars">${stars}</span>
      </div>
      <p class="review-comment">"${rev.comment}"</p>
    `;
    container.appendChild(card);
  });
}

function handleFeedbackSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('reviewerName').value.trim();
  const rating = parseInt(document.getElementById('reviewRating').value);
  const comment = document.getElementById('reviewComment').value.trim();

  reviews.unshift({
    name: name,
    rating: rating,
    comment: comment
  });

  alert("Thank you for your feedback!");
  document.getElementById('feedbackForm').reset();
  renderReviewsList();
}

/* ==========================================================
   INITIALIZATION
   ========================================================== */
window.addEventListener('DOMContentLoaded', () => {
  // Set default check-in date to today, check-out to tomorrow
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const formatDate = (d) => d.toISOString().split('T')[0];

  const inDate = document.getElementById('checkInDate');
  const outDate = document.getElementById('checkOutDate');
  if (inDate && outDate) {
    inDate.value = formatDate(today);
    outDate.value = formatDate(tomorrow);
  }

  // Initialize all modules
  renderRoomCards(ROOMS);
  populateRoomDropdown();
  calculateEstimatedTotal();
  renderBookingsTable();
  renderReviewsList();
});
