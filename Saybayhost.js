// Telegram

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


// Core State Management

        
        function switchView(viewId) {
            const views = document.querySelectorAll('.app-view');
            views.forEach(view => view.classList.add('hidden'));
            
            const targetedView = document.getElementById(viewId);
            if (targetedView) {
                targetedView.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                window.location.href = 'FirstClass.html';
            }
        }

        function scrollToSection(sectionId) {
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        function savePlan(name, price, core, ram, storage) {
            const planData = { name, price, core, ram, storage };
            localStorage.setItem('selectedPlan', JSON.stringify(planData));
            window.location.href = 'FirstClass.html';
        }

        function savePlanF(name, price, cpu, ram, storage) {
            setPlanStorage(name, price, cpu, ram, storage);
            window.location.href = 'FirstClass.html';
        }

        function savePlanS(name, price, cpu, ram, storage) {
            setPlanStorage(name, price, cpu, ram, storage);
            window.location.href = 'SecondClass.html';
        }

        function savePlanT(name, price, cpu, ram, storage) {
            setPlanStorage(name, price, cpu, ram, storage);
            window.location.href = 'ThirdClass.html';
        }

        function savePlanP(name, price, cpu, ram, storage) {
            setPlanStorage(name, price, cpu, ram, storage);
            window.location.href = 'PrivateShareHosting.html';
        }

        function savePlanPP(name, price, cpu, ram, storage) {
            setPlanStorage(name, price, cpu, ram, storage);
            window.location.href = 'PrivateShareHosting2.html';
        }

        function savePlanPPP(name, price, cpu, ram, storage) {
            setPlanStorage(name, price, cpu, ram, storage);
            window.location.href = 'PrivateShareHosting3.html';
        }

        function savePlanAndRedirect(name, price, cpu, ram, storage) {
            setPlanStorage(name, price, cpu, ram, storage);
            window.location.href = 'vpsconfiggure.html';
        }

        // Helper to keep storage setting dry
        function setPlanStorage(name, price, cpu, ram, storage) {
            localStorage.setItem('planName', name);
            localStorage.setItem('planPrice', price);
            localStorage.setItem('planCPU', cpu);
            localStorage.setItem('planRAM', ram);
            localStorage.setItem('planStorage', storage);
        }