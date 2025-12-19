// Script for Executive Hotel Website

document.addEventListener('DOMContentLoaded', () => {
    console.log('Executive Hotel Website Loaded');

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Mobile Menu Toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Set default dates
    const today = new Date().toISOString().split('T')[0];
    const checkinEl = document.getElementById('checkin');
    const checkoutEl = document.getElementById('checkout');

    if (checkinEl && checkoutEl) {
        checkinEl.value = today;
        
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        checkoutEl.value = tomorrow.toISOString().split('T')[0];
    }
});

// Booking Modal Logic
let currentRoomPrice = 0;

function openBooking(roomName, price) {
    const modal = document.getElementById('booking-modal');
    const nameEl = document.getElementById('modal-room-name');
    const priceEl = document.getElementById('modal-price');
    
    if (modal && nameEl && priceEl) {
        nameEl.textContent = roomName;
        currentRoomPrice = price;
        priceEl.textContent = '$' + price;
        modal.classList.remove('hidden');
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    }
}

function closeBooking() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Restore scroll
    }
}

function confirmBooking() {
    const name = document.getElementById('name').value;
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    
    if (!name || !checkin || !checkout) {
        alert('Please fill in all required fields.');
        return;
    }
    
    alert(`Thank you, ${name}! \nYour booking for the has been confirmed.\nWe look forward to welcoming you.`);
    closeBooking();
    document.getElementById('booking-form').reset();
}

