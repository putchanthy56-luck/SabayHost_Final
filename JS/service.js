
// telegram


      
function toggleTelegramWidget() {
    const btn = document.getElementById('widget-toggle-btn');
    const panel = document.getElementById('telegram-panel');
    
    // Toggling 'open' on btn will pause/resume animation automatically via CSS
    btn.classList.toggle('open');
    const isOpen = btn.classList.contains('open');

    if (isOpen) {
        // Reveal panel
        panel.classList.remove('opacity-0', 'scale-75', 'translate-y-8', 'pointer-events-none');
    } else {
        // Hide panel
        panel.classList.add('opacity-0', 'scale-75', 'translate-y-8', 'pointer-events-none');
    }
}