

function savePlan(name, price, cpu, ram, storage) {
    localStorage.setItem('planName', name);
    localStorage.setItem('planPrice', price);
    localStorage.setItem('planCPU', cpu);
    localStorage.setItem('planRAM', ram);
    localStorage.setItem('planStorage', storage);
    
  
      window.location.href = './CloudVDS.html';
  
}
function savePlanM(name, price, cpu, ram, storage) {
    localStorage.setItem('planName', name);
    localStorage.setItem('planPrice', price);
    localStorage.setItem('planCPU', cpu);
    localStorage.setItem('planRAM', ram);
    localStorage.setItem('planStorage', storage);
    
   

     window.location.href = './CloudVDSM.html';
  
  
}
function savePlanL(name, price, cpu, ram, storage) {
    localStorage.setItem('planName', name);
    localStorage.setItem('planPrice', price);
    localStorage.setItem('planCPU', cpu);
    localStorage.setItem('planRAM', ram);
    localStorage.setItem('planStorage', storage);
    
    window.location.href = './CloudVDSL.html';

   
  
  
}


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