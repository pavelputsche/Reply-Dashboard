// Component loader for shared HTML components
async function loadComponent(elementId, componentPath) {
    try {
        const response = await fetch(componentPath);
        if (!response.ok) throw new Error(`Failed to load ${componentPath}`);
        const html = await response.text();
        const element = document.getElementById(elementId);
        if (element) {
            element.innerHTML = html;
        }
    } catch (error) {
        console.error('Error loading component:', error);
    }
}

// Load shared components on page load
document.addEventListener('DOMContentLoaded', async () => {
    console.log('Loading components...');
    await loadComponent('sidebar-container', './components/sidebar.html');
    await loadComponent('header-container', './components/header.html');
    
    // Initialize sidebar toggle after components are loaded
    console.log('Initializing sidebar toggle...');
    initializeSidebarToggle();
    setActiveMenuItem();
});

function initializeSidebarToggle() {
    const sidebar = document.getElementById('sidebar');
    const burgerMenu = document.getElementById('burgerMenu');
    const closeSidebar = document.getElementById('closeSidebar');
    const mainContent = document.querySelector('.main-content');

    console.log('Sidebar elements:', { sidebar, burgerMenu, closeSidebar, mainContent });

    if (burgerMenu) {
        burgerMenu.addEventListener('click', () => {
            console.log('Burger menu clicked');
            sidebar?.classList.add('open');
            mainContent?.classList.add('sidebar-open');
        });
    }

    if (closeSidebar) {
        closeSidebar.addEventListener('click', () => {
            console.log('Close sidebar clicked');
            sidebar?.classList.remove('open');
            mainContent?.classList.remove('sidebar-open');
        });
    }
}

// Helper to set active menu item based on current page
function setActiveMenuItem() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('#sidebar a');
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.parentElement.classList.add('active');
        } else {
            link.parentElement.classList.remove('active');
        }
    });
}

// Call after sidebar is loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(setActiveMenuItem, 100);
});
