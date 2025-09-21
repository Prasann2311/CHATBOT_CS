// Theme management functionality
document.addEventListener('DOMContentLoaded', function() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle.querySelector('i');
  
  // Check for saved theme preference or respect OS preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme) {
    document.body.className = savedTheme + '-theme';
  } else if (systemPrefersDark) {
    document.body.className = 'dark-theme';
  } else {
    document.body.className = 'light-theme';
  }
  
  updateThemeIcon();
  
  themeToggle.addEventListener('click', function() {
    if (document.body.classList.contains('light-theme')) {
      document.body.classList.replace('light-theme', 'dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.replace('dark-theme', 'light-theme');
      localStorage.setItem('theme', 'light');
    }
    updateThemeIcon();
  });
  
  function updateThemeIcon() {
    if (document.body.classList.contains('light-theme')) {
      themeIcon.classList.replace('fa-sun', 'fa-moon');
    } else {
      themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
  }
  
  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('theme')) {
      document.body.className = e.matches ? 'dark-theme' : 'light-theme';
      updateThemeIcon();
    }
  });
});