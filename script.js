const items = document.querySelectorAll('.carousel-item');
const dots = document.querySelectorAll('.dot');
const title = document.getElementById('carousel-title');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

const titles = ["Experiencia", "Formación", "Sobre mí"];
let index = 0;

function showSlide(n) {
  items.forEach((item, i) => {
    item.classList.remove('active');
    dots[i].classList.remove('active');
    if (i === n) {
      item.classList.add('active');
      dots[i].classList.add('active');
    }
  });
  title.textContent = titles[n];
}

prevBtn.addEventListener('click', () => {
  index = (index - 1 + items.length) % items.length;
  showSlide(index);
});
nextBtn.addEventListener('click', () => {
  index = (index + 1) % items.length;
  showSlide(index);
});
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    index = i;
    showSlide(i);
  });
});
