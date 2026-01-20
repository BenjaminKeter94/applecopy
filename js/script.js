document.addEventListener('DOMContentLoaded', () => {
    // Basic interaction for mobile menu (placeholder logic)
    const menuIcon = document.querySelector('.mobile-menu-icon');
    const navItems = document.querySelector('.nav-items');

    if(menuIcon) {
        menuIcon.addEventListener('click', () => {
            // Toggle menu visibility logic would go here
            console.log('Menu clicked');
            // For now, we didn't implement the full mobile drawer, but this prevents errors.
        });
    }
});
