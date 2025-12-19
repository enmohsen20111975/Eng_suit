// Theme Manager
const Theme = {
    init: () => {
        const savedTheme = Storage.get('theme', 'light');
        Theme.apply(savedTheme);
        
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', Theme.toggle);
            Theme.updateIcon();
        }
    },
    
    apply: (theme) => {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
        }
        Storage.set('theme', theme);
        Theme.updateIcon();
    },
    
    toggle: () => {
        const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        Theme.apply(newTheme);
    },
    
    updateIcon: () => {
        const icon = document.querySelector('.theme-icon');
        if (icon) {
            icon.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
        }
    }
};
