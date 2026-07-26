
// telegram
function toggleTelegramWidget() {
    const btn = document.getElementById('widget-toggle-btn');
    const panel = document.getElementById('telegram-panel');
    
    // Toggle the 'open' state on the button
    btn.classList.toggle('open');
    
    // Check if the button is now 'open'
    const isOpen = btn.classList.contains('open');

    if (isOpen) {
        // Show panel
        panel.classList.remove('opacity-0', 'scale-75', 'translate-y-8', 'pointer-events-none');
    } else {
        // Hide panel
        panel.classList.add('opacity-0', 'scale-75', 'translate-y-8', 'pointer-events-none');
    }
}

function switchView(viewId) {
    // Hide all sections with class 'app-view'
    document.querySelectorAll('.app-view').forEach(view => view.classList.add('hidden'));
    // Show the target section
    document.getElementById(viewId).classList.remove('hidden');
}
  