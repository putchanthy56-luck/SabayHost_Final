


/**
 * SABAYHOST Unified Core Logic
 */


// Helper to get the price, defaulting to 2.99 if nothing is found
function getDynamicBasePrice() {
    return window.currentBaseValuePrice || 2.99;
}

    // Load the plan name and specs into the header
    document.addEventListener('DOMContentLoaded', () => {
        document.getElementById('selected-instance-title').innerText = localStorage.getItem('planName') || "Configure Server";
        document.getElementById('summary-instance-title').innerText = localStorage.getItem('planName') || "Cloud VPS";
        document.getElementById('spec-cpu').innerText = "vCPU: " + (localStorage.getItem('planCPU') || "N/A");
        document.getElementById('spec-ram').innerText = "RAM: " + (localStorage.getItem('planRAM') || "N/A");
        document.getElementById('spec-storage').innerText = localStorage.getItem('planStorage') || "N/A";
    });

// 1. Ledger Calculation (Used for UI updates)
function updateLiveLedger() {
    const termEl = document.querySelector('input[name="term"]:checked');
    if (!termEl) return;

    const termFactor = parseInt(termEl.value);
    const getVal = (name) => parseFloat(document.querySelector(`input[name="${name}"]:checked`)?.value || 0);

    const basePrice = getDynamicBasePrice(); // Use the helper

    // Update UI items
    document.getElementById('bill-term').innerText = `$${(basePrice * termFactor).toFixed(2)}`;
    document.getElementById('bill-region').innerText = `$${(getVal('region') * termFactor).toFixed(2)}`;
    document.getElementById('bill-storage').innerText = `$${(getVal('storage') * termFactor).toFixed(2)}`;
    document.getElementById('bill-image').innerText = `$${(getVal('image') * termFactor).toFixed(2)}`;
    document.getElementById('bill-networking').innerText = `$${(getVal('networking') * termFactor).toFixed(2)}`;
}

// 2. Grand Total Logic
function calculateInvoiceGrandTotal() {
    const termFactor = parseInt(document.querySelector('input[name="term"]:checked').value);
    const getVal = (name) => parseFloat(document.querySelector(`input[name="${name}"]:checked`)?.value || 0);
    
    const basePrice = getDynamicBasePrice(); // Use the helper
    const total = (basePrice + getVal('region') + getVal('storage') + getVal('image') + getVal('networking')) * termFactor;

    document.getElementById('grand-total-val').innerText = total.toFixed(2);
    document.getElementById('checkout-total-val').innerText = `$${total.toFixed(2)}`;
    document.getElementById('pricing-result-container').classList.remove('hidden');
}

// 3. Checkout Modal Logic
function triggerCheckoutFlow() {
    document.getElementById('checkout-gateway-modal').classList.remove('hidden');
}

function hideCheckoutModal() {
    document.getElementById('checkout-gateway-modal').classList.add('hidden');
}

// 4. QR Logic (Using explicit If/Else)
function initiateQRGeneration(vendorCode) {
    const qrBox = document.getElementById('dynamic-qr-box');
    const qrImg = document.getElementById('dynamic-qr-img');
    const lightboxImg = document.getElementById('lightbox-qr-img');
    const qrHeader = document.getElementById('qr-header-title');
    const qrLabel = document.getElementById('qr-target-label');

    // Explicit If/Else logic
    if (vendorCode === 'aba') {
        qrImg.src = "../image/aba.jpg";
        lightboxImg.src = "../image/aba.jpg";
        qrHeader.innerText = "Scan KHQR to Pay via ABA";
        qrLabel.innerText = "ABA KHQR SECURE GATEWAY";
    } else {
        qrImg.src = "../image/wing.jpg";
        lightboxImg.src = "../image/wing.jpg";
        qrHeader.innerText = "Scan to Pay via Wing";
        qrLabel.innerText = "WING BANK SECURE GATEWAY";
    }

    qrBox.classList.remove('hidden');
    // Force transition
    setTimeout(() => {
        qrBox.classList.remove('opacity-0', 'translate-y-8');
    }, 10);
}

// 5. Lightbox Logic
function openQRLightbox() {
    const lightbox = document.getElementById('qr-lightbox-modal');
    const card = document.getElementById('qr-lightbox-card');
    lightbox.classList.remove('hidden');
    setTimeout(() => {
        lightbox.classList.remove('opacity-0');
        card.classList.remove('scale-95', 'translate-y-8');
    }, 10);
}

function closeQRLightbox() {
    const lightbox = document.getElementById('qr-lightbox-modal');
    const card = document.getElementById('qr-lightbox-card');
    lightbox.classList.add('opacity-0');
    card.classList.add('scale-95', 'translate-y-8');
    setTimeout(() => {
        lightbox.classList.add('hidden');
    }, 300);
}









document.addEventListener('DOMContentLoaded', () => {
    // Check if we are on the configure page and have saved data
    if (window.location.pathname.includes('configure.html')) {
        const name = localStorage.getItem('planName');
        const price = parseFloat(localStorage.getItem('planPrice'));
        const cpu = localStorage.getItem('planCPU');
        const ram = localStorage.getItem('planRAM');
        const storage = localStorage.getItem('planStorage');

        if (name) {
            // Update the UI
            // document.getElementById('selected-instance-title').innerText = `Configure your ${name}`;
            document.getElementById('summary-instance-title').innerText = name;
            document.getElementById('base-price-display').innerText = `$${price.toFixed(2)}`;
            document.getElementById('spec-cpu').innerText = `vCPU: ${cpu}`;
            document.getElementById('spec-ram').innerText = `RAM: ${ram}`;
            document.getElementById('spec-storage').innerText = storage;
            
            // Set the global price variable used by your calculator
            window.currentBaseValuePrice = price; 
            updateLiveLedger();
        }
    }
});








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

