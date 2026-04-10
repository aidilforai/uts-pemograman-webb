// ==================== FORM VALIDATION ====================
const purchaseForm = document.getElementById('purchaseForm');
const successMessage = document.getElementById('successMessage');

// Get all form inputs
const fullname = document.getElementById('fullname');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const bookCategory = document.getElementById('bookCategory');
const password = document.getElementById('password');
const budget = document.getElementById('budget');
const shippingOptions = document.getElementsByName('shipping');
const checkboxes = document.querySelectorAll('input[name="wrapping"], input[name="insurance"], input[name="bookmark"]');

// Email validasi
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Add event listeners for real-time validation
fullname.addEventListener('blur', validateFullname);
email.addEventListener('blur', validateEmail);
phone.addEventListener('blur', validatePhone);
bookCategory.addEventListener('blur', validateCategory);
password.addEventListener('blur', validatePassword);
budget.addEventListener('blur', validateBudget);
checkboxes.forEach(checkbox => checkbox.addEventListener('change', validateCheckboxes));

function validateFullname() {
    const value = fullname.value.trim();
    if (value === '') {
        fullname.parentElement.classList.add('error');
        return false;
    } else {
        fullname.parentElement.classList.remove('error');
        return true;
    }
}

function validateEmail() {
    const value = email.value.trim();
    if (!emailRegex.test(value)) {
        email.parentElement.classList.add('error');
        return false;
    } else {
        email.parentElement.classList.remove('error');
        return true;
    }
}

function validatePhone() {
    const value = phone.value.trim();
    const phoneNum = parseFloat(value);
    if (value === '' || isNaN(phoneNum) || phoneNum <= 0) {
        phone.parentElement.classList.add('error');
        return false;
    } else {
        phone.parentElement.classList.remove('error');
        return true;
    }
}

function validateCategory() {
    if (bookCategory.value === '') {
        bookCategory.parentElement.classList.add('error');
        return false;
    } else {
        bookCategory.parentElement.classList.remove('error');
        return true;
    }
}

function validatePassword() {
    const value = password.value;
    if (value.length < 6) {
        password.parentElement.classList.add('error');
        return false;
    } else {
        password.parentElement.classList.remove('error');
        return true;
    }
}

function validateBudget() {
    const value = budget.value.trim();
    const budgetNum = parseFloat(value);
    if (value === '' || isNaN(budgetNum) || budgetNum <= 0) {
        budget.parentElement.classList.add('error');
        return false;
    } else {
        budget.parentElement.classList.remove('error');
        return true;
    }
}

function validateShipping() {
    const isChecked = Array.from(shippingOptions).some(option => option.checked);
    const shippingGroup = document.querySelector('input[name="shipping"]').parentElement.parentElement.parentElement;
    if (!isChecked) {
        shippingGroup.classList.add('error');
        return false;
    } else {
        shippingGroup.classList.remove('error');
        return true;
    }
}

function validateCheckboxes() {
    const isChecked = Array.from(checkboxes).some(checkbox => checkbox.checked);
    const checkboxGroup = document.querySelectorAll('input[name="wrapping"]')[0].parentElement.parentElement.parentElement;
    if (!isChecked) {
        checkboxGroup.classList.add('error');
        return false;
    } else {
        checkboxGroup.classList.remove('error');
        return true;
    }
}

// Submit form handler
purchaseForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Validate all fields
    const validations = [
        validateFullname(),
        validateEmail(),
        validatePhone(),
        validateCategory(),
        validatePassword(),
        validateBudget(),
        validateShipping(),
        validateCheckboxes()
    ];

    // Check if all validations pass
    if (validations.every(v => v === true)) {
        // Show success message
        successMessage.classList.add('show');
        
        // Get form data
        const formData = {
            fullname: fullname.value,
            email: email.value,
            phone: phone.value,
            category: bookCategory.value,
            shipping: Array.from(shippingOptions).find(option => option.checked).value
        };

        console.log('Form Data:', formData);
        
        // Reset form after 2 seconds
        setTimeout(() => {
            purchaseForm.reset();
            successMessage.classList.remove('show');
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('error');
            });
        }, 2000);
    } else {
        console.log('Validasi gagal');
    }
});

// ==================== DYNAMIC ITEMS LIST ====================
let bookCatalog = [
    {
        id: 1,
        title: 'Harry Potter dan Batu Bertuah',
        author: 'J.K. Rowling',
        year: 2024
    },
    {
        id: 2,
        title: 'Laskar Pelangi',
        author: 'Andrea Hirata',
        year: 2024
    },
    {
        id: 3,
        title: 'Ayat-Ayat Cinta',
        author: 'Habiburrahman El Shirazy',
        year: 2024
    },
    {
        id: 4,
        title: 'Negeri Lima Menara',
        author: 'Ahmad Fuadi',
        year: 2024
    }
];

let nextId = 5;

// Display items on page load
window.addEventListener('DOMContentLoaded', function() {
    displayItems();
});

function displayItems() {
    const itemsList = document.getElementById('itemsList');
    
    if (bookCatalog.length === 0) {
        itemsList.innerHTML = '<div class="empty-state">Tidak ada buku dalam katalog. Tambahkan buku pertama Anda!</div>';
        return;
    }

    itemsList.innerHTML = bookCatalog.map(book => `
        <div class="item">
            <div class="item-content">
                <div class="item-title">${book.title}</div>
                <div class="item-meta">Penulis: ${book.author} | Tahun: ${book.year}</div>
            </div>
            <button class="delete-btn" onclick="deleteItem(${book.id})">Hapus</button>
        </div>
    `).join('');
}

function addItem() {
    const titleInput = document.getElementById('newItemTitle');
    const authorInput = document.getElementById('newItemAuthor');

    const title = titleInput.value.trim();
    const author = authorInput.value.trim();

    if (title === '' || author === '') {
        alert('Mohon isi judul dan penulis buku');
        return;
    }

    const newBook = {
        id: nextId++,
        title: title,
        author: author,
        year: new Date().getFullYear()
    };

    bookCatalog.push(newBook);
    titleInput.value = '';
    authorInput.value = '';
    titleInput.focus();

    displayItems();
}

function deleteItem(id) {
    if (confirm('Apakah Anda yakin ingin menghapus buku ini?')) {
        bookCatalog = bookCatalog.filter(book => book.id !== id);
        displayItems();
    }
}

// Allow adding item with Enter key
document.getElementById('newItemTitle').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addItem();
    }
});

document.getElementById('newItemAuthor').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addItem();
    }
});
