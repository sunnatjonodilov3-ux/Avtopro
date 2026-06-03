// Mock Ma'lumotlar
let cars = [
    { id: 1, model: "Chevrolet Malibu 2", year: 2024, price: 31800, status: "Sotuvda" },
    { id: 2, model: "BYD Song Plus", year: 2024, price: 34500, status: "Bron" },
    { id: 3, model: "Kia K5 GT-Line", year: 2023, price: 37200, status: "Sotuvda" }
];

// DOM Elementlari
const views = document.querySelectorAll('.view');
const navLinks = document.querySelectorAll('.nav-link');
const addCarBtn = document.getElementById('addCarBtn');
const addCarModal = document.getElementById('addCarModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const addCarForm = document.getElementById('addCarForm');
const toast = document.getElementById('toast');

// 1. Hash Navigatsiya (SPA)
function switchView() {
    const hash = window.location.hash || '#dashboard';
    
    views.forEach(view => view.classList.remove('active'));
    navLinks.forEach(link => link.classList.remove('active'));

    const activeView = document.querySelector(hash.replace('#', '#view-'));
    const activeLink = document.querySelector(`a[href="${hash}"]`);

    if (activeView) activeView.classList.add('active');
    if (activeLink) activeLink.classList.add('active');

    // Kerakli bo'lim ochilganda ma'lumotlarni render qilish
    if (hash === '#cars') renderCars();
    updateDashboardStats();
}

window.addEventListener('hashchange', switchView);
window.addEventListener('load', switchView);

// 2. Avtomobillar Renderi
function renderCars(filter = 'all', searchQuery = '') {
    const grid = document.getElementById('carsGrid');
    grid.innerHTML = '';

    const filteredCars = cars.filter(car => {
        const matchFilter = filter === 'all' || car.status === filter;
        const matchSearch = car.model.toLowerCase().includes(searchQuery.toLowerCase());
        return matchFilter && matchSearch;
    });

    filteredCars.forEach(car => {
        grid.innerHTML += `
            <div class="car-card">
                <h3>${car.model}</h3>
                <p>Yil: ${car.year}</p>
                <p>Narx: $${car.price.toLocaleString()}</p>
                <span class="badge ${car.status}">${car.status}</span>
            </div>
        `;
    });
}

// 3. Filterlar
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderCars(e.target.dataset.filter, document.getElementById('searchInput').value);
    });
});

// Qidiruv
document.getElementById('searchInput').addEventListener('input', (e) => {
    window.location.hash = '#cars';
    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    renderCars(activeFilter, e.target.value);
});

// 4. Modal va Yangi Avto qo'shish
addCarBtn.addEventListener('click', () => addCarModal.showModal());
closeModalBtn.addEventListener('click', () => addCarModal.close());

addCarForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newCar = {
        id: Date.now(),
        model: document.getElementById('carModel').value,
        price: parseInt(document.getElementById('carPrice').value),
        year: parseInt(document.getElementById('carYear').value),
        status: document.getElementById('carStatus').value
    };

    cars.unshift(newCar); // Massiv boshiga qo'shish
    addCarModal.close();
    addCarForm.reset();
    
    window.location.hash = '#cars';
    renderCars();
    showToast("Yangi avtomobil katalogga qo'shildi!");
});

// 5. Toast Bildirishnomasi
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
}

// 6. Dashboard statistikasini yangilash
function updateDashboardStats() {
    document.getElementById('totalCarsStat').textContent = cars.length;
    document.getElementById('bookedCarsStat').textContent = cars.filter(c => c.status === 'Bron').length;
}