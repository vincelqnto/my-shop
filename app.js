
const productContainer = document.getElementById('product-container');
const modal = document.getElementById('productModal');
const modalImg = document.getElementById('modalImg');
const modalName = document.getElementById('modalName');
const modalPrice = document.getElementById('modalPrice');
const closeBtn = document.querySelector('.close');

const productLists = [
    { productImg: 'assets/1.jpg', productName: 'Minimal Oak Sofa', productPrice: 55.99 },
    { productImg: 'assets/2.jpg', productName: 'Oak Accent Chair', productPrice: 129.99 },
    { productImg: 'assets/3.jpg', productName: 'Classic Dining Table', productPrice: 399.99 },
    { productImg: 'assets/sofa.jpg', productName: 'Minimal Oak Sofa', productPrice: 899.65 },
    { productImg: 'assets/4.jpg', productName: '3-door Wood Wardrobe', productPrice: 699.99 }
];

productLists.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';

    productCard.innerHTML = `
        <div class="img-wrap">
            <img src="${product.productImg}" alt="${product.productName}">
            <div class="viewContainer">
                <button class="viewBtn" aria-label="View ${product.productName}">View</button>
            </div>
        </div>
        <p class='product-name'>${product.productName}</p>
        <p class='product-price'>$${product.productPrice}</p>
        <button class='product-btn'>Buy now</button>
    `;

    productContainer.appendChild(productCard);

    // attach click handler to view button
    const viewBtn = productCard.querySelector('.viewBtn');
    viewBtn.addEventListener('click', () => {
        modalImg.src = product.productImg;
        modalImg.alt = product.productName;
        modalName.textContent = product.productName;
        modalPrice.textContent = `$${product.productPrice}`;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
});

// modal close handlers
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
});

// close when clicking outside the modal content
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
});

// close on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
});

// VIEW IMAGES

// NAV TOGGLE (mobile)
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        navLinks.classList.toggle('show');

        // swap icon: bars <> x
        const icon = navToggle.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-xmark');
        }
    });

    // close menu when a nav link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('show');
            navToggle.setAttribute('aria-expanded', 'false');
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });
}


