const galleryItems = document.querySelectorAll('.gallery-item');
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const closeBtn = document.querySelector('.close');

// Open modal
galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('.overlay').textContent;
        
        modalImage.src = img.src;
        modalCaption.textContent = title;
        modal.classList.add('show');
    });
});

// Close modal
function closeModal() {
    modal.classList.remove('show');
}

closeBtn.addEventListener('click', closeModal);

// Close when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// Close with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});
