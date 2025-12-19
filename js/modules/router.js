// Router Manager
const Router = {
    routes: {},
    currentRoute: 'dashboard',

    register: (path, handler) => {
        Router.routes[path] = handler;
    },

    navigate: (path, ...args) => {
        Router.currentRoute = path;
        const handler = Router.routes[path];

        // Handle View Switching
        const dashboardView = document.getElementById('dashboard-view');
        const consoleView = document.getElementById('console-view');

        if (path === 'dashboard') {
            dashboardView.classList.remove('hidden');
            consoleView.classList.add('hidden');
        } else {
            dashboardView.classList.add('hidden');
            consoleView.classList.remove('hidden');
        }

        if (handler) {
            handler(...args);
            Router.updateBreadcrumb(path);
        } else {
            console.error(`Route not found: ${path}`);
        }
    },

    updateBreadcrumb: (path) => {
        const breadcrumb = document.getElementById('breadcrumb');
        if (!breadcrumb) return;

        const parts = path.split('/');
        let html = '<a href="#" onclick="Router.navigate(\'dashboard\')">🏠 Dashboard</a>';

        if (path !== 'dashboard') {
            html += ' > ';
            if (parts[0] !== 'dashboard') {
                html += `<span>${parts[0]}</span>`;
            }
            if (parts[1]) {
                html += ` > <span>${parts[1]}</span>`;
            }
        }

        breadcrumb.innerHTML = html;
    }
};
