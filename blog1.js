/* ================= GALLERY FILTER ================= */
function filterGallery(category) {
  const cards = document.querySelectorAll('.gallery-card');

  cards.forEach(card => {
    if (category === 'all' || card.classList.contains(category)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

/* ================= IMAGE MODAL ================= */
const modal = document.getElementById('imgModal');
const modalImg = document.getElementById('modalImg');

/* Open modal */
document.querySelectorAll('.gallery-card').forEach(card => {
  card.addEventListener('click', () => {
    modal.style.display = 'flex';
    modalImg.src = card.querySelector('img').src;
    document.body.style.overflow = 'hidden'; // stop background scroll
  });
});

/* Close modal function */
function closeModal() {
  modal.style.display = 'none';
  modalImg.src = '';
  document.body.style.overflow = 'auto'; // restore scroll
}

/* Click outside image closes modal */
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

/* ESC key closes modal */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});

/* ================= NAVIGATION FIX ================= */
/* Close modal when clicking nav links */
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    closeModal(); // close image if open
  });
});
