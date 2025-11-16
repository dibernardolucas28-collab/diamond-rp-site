document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const closeSidebar = document.getElementById('closeSidebar');
    const container = document.querySelector('.container');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');

    // Funzione per aprire la sidebar
    function openSidebar() {
        container.classList.add('sidebar-open');
         if (window.innerWidth > 900) {
             document.addEventListener('click', closeSidebarOutside);
         }
    }

    // Funzione per chiudere la sidebar
    function closeSidebar() {
        container.classList.remove('sidebar-open');
        document.removeEventListener('click', closeSidebarOutside);
    }

    // Funzione per chiudere la sidebar cliccando all'esterno (solo desktop)
    function closeSidebarOutside(event) {
        const sidebar = document.getElementById('sidebar'); // Riscopro la sidebar
        const isClickInsideSidebar = sidebar.contains(event.target);
        const isClickOnToggle = menuToggle.contains(event.target);

        // Chiude se il click non è né sulla sidebar né sul toggle
        if (!isClickInsideSidebar && !isClickOnToggle && window.innerWidth > 900) {
            closeSidebar();
        }
    }

    // Event Listeners per il toggle del menu
    menuToggle.addEventListener('click', function(event) {
        event.stopPropagation();
        if (container.classList.contains('sidebar-open')) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    closeSidebar.addEventListener('click', closeSidebar);

    // Chiudi la sidebar dopo aver cliccato un link (utile su mobile)
    sidebarLinks.forEach(link => {
        link.addEventListener('click', closeSidebar);
    });

    // Gestione Carrello (Placeholder)
    const cartToggle = document.getElementById('cartToggle');
    cartToggle.addEventListener('click', function() {
        alert('Hai cliccato sul carrello! Funzionalità in sviluppo.');
    });

    // Rimuove l'overlay se si ridimensiona da mobile a desktop con il menu aperto
    window.addEventListener('resize', function() {
        if (window.innerWidth > 900 && container.classList.contains('sidebar-open')) {
             document.addEventListener('click', closeSidebarOutside);
        } else {
             document.removeEventListener('click', closeSidebarOutside);
        }
    });
});