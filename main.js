// Global configurations
const COMPANY_CONFIG = {
  name: "Sri Properties",
  owner: "Owner Pavithra",
  phone: "+91 9566750694",
  rawPhone: "919566750694",
  email: "contact@sriproperties.com",
  address: "Sri Property, Hosur, Tamil Nadu, India",
  googleMapsUrl: "https://maps.google.com/maps?q=Hosur,Tamil+Nadu,India&t=&z=13&ie=UTF8&iwloc=&output=embed"
};

// UI Toast Notification helper
function showToast(message) {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// Generate Property Card HTML
function createPropertyCard(prop) {
  const bedroomText = prop.bedrooms > 0 ? `${prop.bedrooms} BHK / Beds` : "Commercial / Open";
  const bathText = prop.bathrooms > 0 ? `${prop.bathrooms} Baths` : "Restrooms Avail.";

  return `
    <article class="property-card" data-id="${prop.id}" data-category="${prop.category}" data-purpose="${prop.purpose}" data-city="${prop.city}">
      <div class="card-media">
        <img src="${prop.images[0]}" alt="${prop.title} in ${prop.location}" loading="lazy">
        <div class="card-badges">
          <span class="badge-tag">${prop.tag}</span>
          <span class="badge-purpose">${prop.purpose.toUpperCase()}</span>
        </div>
        <div class="card-price-overlay">${prop.priceFormatted}</div>
      </div>
      <div class="card-body">
        <div class="card-location">
          <i class="fas fa-map-marker-alt"></i> ${prop.location}
        </div>
        <h3 class="card-title">${prop.title}</h3>
        <p class="text-muted" style="font-size: 0.88rem; margin-bottom: 8px;">
          ${prop.description.substring(0, 85)}...
        </p>
        <div class="card-specs">
          <div class="spec-item" title="Bedrooms">
            <i class="fas fa-bed"></i> <span>${bedroomText}</span>
          </div>
          <div class="spec-item" title="Bathrooms">
            <i class="fas fa-bath"></i> <span>${bathText}</span>
          </div>
          <div class="spec-item" title="Built-up Area">
            <i class="fas fa-vector-square"></i> <span>${prop.areaSqFt} sq.ft</span>
          </div>
        </div>
        <div class="card-footer">
          <a href="property-details.html?id=${prop.id}" class="btn btn-navy" style="font-size: 0.88rem; padding: 10px 18px;">
            <i class="fas fa-eye"></i> View Details
          </a>
          <a href="https://wa.me/${COMPANY_CONFIG.rawPhone}?text=${encodeURIComponent('Hello Owner Pavithra, I am interested in ' + prop.title + ' (' + prop.priceFormatted + ') in ' + prop.location + '.')}" target="_blank" class="btn btn-whatsapp" style="padding: 10px 14px;" title="WhatsApp Enquiry">
            <i class="fab fa-whatsapp" style="font-size: 1.1rem;"></i>
          </a>
        </div>
      </div>
    </article>
  `;
}

// Mobile Nav Toggle
document.addEventListener('DOMContentLoaded', () => {
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });
  }

  // Sticky Navbar shadow on scroll
  const navbar = document.querySelector('.site-navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }
});
