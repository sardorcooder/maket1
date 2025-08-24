const openButton = document.querySelector('.open')
const bg = document.querySelector('.bg')
const overlay = document.querySelector('.overlay')
const closeButton = document.querySelector('.close')
const categoriesBtn = document.getElementById('categoriesBtn');
const dropdown = document.getElementById('dropdown');
const closeBtn = document.getElementById('closeBtn');
const arrow = document.getElementById('arrow');
const modeToggle = document.getElementById('korinmasMode');

openButton.addEventListener('click', () => {
    bg.classList.add('bg--show')
    overlay.classList.add('overlay--show')
})
closeButton.addEventListener('click', () => {
    bg.classList.remove('bg--show')
    overlay.classList.remove('overlay--show')
})
categoriesBtn.addEventListener('click', () => {
  if (dropdown.classList.contains('show')) {
    dropdown.classList.remove('show');
    arrow.classList.remove('rotate');
  } else {
    dropdown.classList.add('show');
    arrow.classList.add('rotate');
  }
});
