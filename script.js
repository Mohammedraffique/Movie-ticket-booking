const container = document.querySelector('.booking-container');
const seats = document.querySelectorAll('.row .seat:not(.occupied)');
const count = document.getElementById('count');
const total = document.getElementById('total');
const movieSelect = document.getElementById('movie');
const checkoutBtn = document.getElementById('checkout');

populateUI();

let ticketPrice = +movieSelect.value;

// Save selected movie index and price
function setMovieData(movieIndex, moviePrice) {
    localStorage.setItem('selectedMovieIndex', movieIndex);
    localStorage.setItem('selectedMoviePrice', moviePrice);
}

// Update total and count
function updateSelectedCount() {
    const selectedSeats = document.querySelectorAll('.row .seat.selected');

    const seatsIndex = [...selectedSeats].map(seat => [...seats].indexOf(seat));

    localStorage.setItem('selectedSeats', JSON.stringify(seatsIndex));

    const selectedSeatsCount = selectedSeats.length;
    
    count.innerText = selectedSeatsCount;
    total.innerText = selectedSeatsCount * ticketPrice;
}

// Get data from localstorage and populate UI
function populateUI() {
    const selectedSeats = JSON.parse(localStorage.getItem('selectedSeats'));

    if (selectedSeats !== null && selectedSeats.length > 0) {
        seats.forEach((seat, index) => {
            if (selectedSeats.indexOf(index) > -1) {
                seat.classList.add('selected');
            }
        });
    }

    const selectedMovieIndex = localStorage.getItem('selectedMovieIndex');

    if (selectedMovieIndex !== null) {
        movieSelect.selectedIndex = selectedMovieIndex;
    }
}

// Movie select event
movieSelect.addEventListener('change', e => {
    ticketPrice = +e.target.value;
    setMovieData(e.target.selectedIndex, e.target.value);
    updateSelectedCount();
});

// Seat click event
container.addEventListener('click', e => {
    if (e.target.classList.contains('seat') && !e.target.classList.contains('occupied')) {
        e.target.classList.toggle('selected');
        
        // Add a tiny animation effect on click
        e.target.style.transform = 'scale(0.9)';
        setTimeout(() => {
            e.target.style.transform = '';
        }, 150);

        updateSelectedCount();
    }
});

// Checkout event
checkoutBtn.addEventListener('click', () => {
    const selectedSeats = document.querySelectorAll('.row .seat.selected');
    if (selectedSeats.length === 0) {
        alert("Please select at least one seat to proceed.");
        return;
    }

    // Visual feedback for checkout
    checkoutBtn.innerText = "Processing...";
    checkoutBtn.style.opacity = '0.8';
    
    setTimeout(() => {
        alert(`Successfully booked ${selectedSeats.length} seats. Enjoy the movie!`);
        
        // Reset selections
        selectedSeats.forEach(seat => seat.classList.remove('selected'));
        updateSelectedCount();
        
        checkoutBtn.innerText = "Proceed to Checkout";
        checkoutBtn.style.opacity = '1';
    }, 1500);
});

// Initial count and total set
updateSelectedCount();
