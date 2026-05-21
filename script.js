const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach((element) => revealObserver.observe(element));

document.getElementById('year').textContent = new Date().getFullYear();

const galleryData = {
  cottages: {
    title: 'Cottages & Rooms',
    images: [
      ['Beach cottage tucked into tropical garden shade', 'https://images.unsplash.com/photo-1570213489059-0aac6626cade?auto=format&fit=crop&w=1400&q=85'],
      ['Bright resort bedroom with warm island textures', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85'],
      ['Private veranda made for quiet coffee mornings', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=85'],
      ['Simple tropical room with clean resort comfort', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85'],
      ['Garden pathway leading to island cottages', 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=85'],
      ['Relaxed beachfront stay close to the water', 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1400&q=85']
    ]
  },
  beach: {
    title: 'Beach & Island',
    images: [
      ['Calm turquoise shoreline for slow beach days', 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1400&q=85'],
      ['Palm-lined tropical coastline', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85'],
      ['Quiet island sand and clear water', 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1400&q=85'],
      ['Golden sunset by the beach', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85'],
      ['Siquijor-style coastal road mood', 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=1400&q=85'],
      ['Island lounge moment near the shore', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=85']
    ]
  },
  diving: {
    title: 'Diving & Reefs',
    images: [
      ['Diver exploring clear tropical water', 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=85'],
      ['Colorful coral garden beneath the surface', 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&w=1400&q=85'],
      ['Sea turtle passing over the reef', 'https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&w=1400&q=85'],
      ['Reef fish in bright blue water', 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1400&q=85'],
      ['Snorkeling and reef discovery mood', 'https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1400&q=85'],
      ['Clear ocean water for beginner-friendly dives', 'https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?auto=format&fit=crop&w=1400&q=85']
    ]
  },
  food: {
    title: 'Food & Slow Mornings',
    images: [
      ['Fresh tropical breakfast near the beach', 'https://images.unsplash.com/photo-1496412705862-e0088f16f791?auto=format&fit=crop&w=1400&q=85'],
      ['Island seafood meal after a beach day', 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=85'],
      ['Coffee and calm morning table setting', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85'],
      ['Tropical fruit and refreshing island flavors', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=85'],
      ['Relaxed outdoor dining atmosphere', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85'],
      ['Simple resort dining with a coastal feel', 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1400&q=85']
    ]
  }
};

const viewer = document.getElementById('galleryViewer');
const viewerTitle = document.getElementById('viewerTitle');
const viewerCounter = document.getElementById('viewerCounter');
const viewerPhoto = document.getElementById('viewerPhoto');
const viewerCaption = document.getElementById('viewerCaption');
const viewerThumbs = document.getElementById('viewerThumbs');
let activeGallery = null;
let activeIndex = 0;

function openGallery(categoryKey, startIndex = 0) {
  activeGallery = galleryData[categoryKey];
  activeIndex = startIndex;
  if (!activeGallery) return;

  viewerTitle.textContent = activeGallery.title;
  viewerThumbs.innerHTML = activeGallery.images.map(([caption, src], index) => `
    <button class="thumb-button" type="button" data-thumb-index="${index}" aria-label="View ${caption}">
      <img src="${src}" alt="" loading="lazy">
      <span>${caption}</span>
    </button>
  `).join('');

  viewer.classList.add('open');
  viewer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('gallery-open');
  updateGalleryPhoto();
}

function closeGallery() {
  viewer.classList.remove('open');
  viewer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('gallery-open');
}

function updateGalleryPhoto() {
  if (!activeGallery) return;
  const [caption, src] = activeGallery.images[activeIndex];
  viewerPhoto.src = src;
  viewerPhoto.alt = caption;
  viewerCaption.textContent = caption;
  viewerCounter.textContent = `${activeIndex + 1} of ${activeGallery.images.length}`;

  viewerThumbs.querySelectorAll('.thumb-button').forEach((button, index) => {
    button.classList.toggle('active', index === activeIndex);
    if (index === activeIndex) button.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
}

function moveGallery(direction) {
  if (!activeGallery) return;
  activeIndex = (activeIndex + direction + activeGallery.images.length) % activeGallery.images.length;
  updateGalleryPhoto();
}

document.querySelectorAll('[data-gallery]').forEach((button) => {
  button.addEventListener('click', () => openGallery(button.dataset.gallery));
});

viewerThumbs?.addEventListener('click', (event) => {
  const thumb = event.target.closest('[data-thumb-index]');
  if (!thumb) return;
  activeIndex = Number(thumb.dataset.thumbIndex);
  updateGalleryPhoto();
});

document.querySelector('[data-gallery-prev]')?.addEventListener('click', () => moveGallery(-1));
document.querySelector('[data-gallery-next]')?.addEventListener('click', () => moveGallery(1));
document.querySelectorAll('[data-close-gallery]').forEach((button) => button.addEventListener('click', closeGallery));

document.addEventListener('keydown', (event) => {
  if (!viewer.classList.contains('open')) return;
  if (event.key === 'Escape') closeGallery();
  if (event.key === 'ArrowLeft') moveGallery(-1);
  if (event.key === 'ArrowRight') moveGallery(1);
});
