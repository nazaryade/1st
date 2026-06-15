const themeToggle = document.querySelector('.theme-toggle');
const year = document.querySelector('#year');
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme === 'dark') {
  document.body.classList.add('dark');
  themeToggle.querySelector('span').textContent = '🌙';
}

year.textContent = new Date().getFullYear();

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
  themeToggle.querySelector('span').textContent = isDark ? '🌙' : '☀️';
});
