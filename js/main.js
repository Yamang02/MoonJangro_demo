// Product Data (from Figma)
const products = [
  {
    id: 1,
    name: 'Aurora Ring',
    price: 125.28,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400'
  },
  {
    id: 2,
    name: 'Reflections Necklace',
    price: 620.73,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400'
  },
  {
    id: 3,
    name: 'Luxury Gems Necklace',
    price: 168.76,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400'
  },
  {
    id: 4,
    name: 'Dreamy Infinity Ring',
    price: 327.71,
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400'
  },
  {
    id: 5,
    name: 'Luxury Charms Ring',
    price: 620.73,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400'
  },
  {
    id: 6,
    name: 'Elegant Pearl Earrings',
    price: 245.00,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400'
  },
  {
    id: 7,
    name: 'Diamond Studded Bracelet',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=400'
  },
  {
    id: 8,
    name: 'Sapphire Drop Pendant',
    price: 450.50,
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400'
  }
];

// Render products to grid
function renderProducts(containerId, limit = products.length) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const productsToRender = products.slice(0, limit);

  container.innerHTML = productsToRender.map(product => `
    <a href="product-detail.html" class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">$${product.price.toFixed(2)}</p>
      </div>
    </a>
  `).join('');
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Header scroll effect (optional)
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (!header) return;

  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    header.style.background = 'rgba(255, 255, 255, 0.95)';
    header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
  } else {
    if (!header.classList.contains('header-dark')) {
      header.style.background = 'transparent';
      header.style.boxShadow = 'none';
    }
  }

  lastScroll = currentScroll;
});
