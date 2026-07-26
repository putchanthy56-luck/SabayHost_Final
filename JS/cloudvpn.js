
function savePlanF(name, price, cpu, ram, storage) {
    localStorage.setItem('planName', name);
    localStorage.setItem('planPrice', price);
    localStorage.setItem('planCPU', cpu);
    localStorage.setItem('planRAM', ram);
    localStorage.setItem('planStorage', storage);
    
        window.location.href = 'FirstClass.html';
  
}
function savePlanS(name, price, cpu, ram, storage) {
    localStorage.setItem('planName', name);
    localStorage.setItem('planPrice', price);
    localStorage.setItem('planCPU', cpu);
    localStorage.setItem('planRAM', ram);
    localStorage.setItem('planStorage', storage);
    
       window.location.href = 'SecondClass.html';
  
}
function savePlanT(name, price, cpu, ram, storage) {
    localStorage.setItem('planName', name);
    localStorage.setItem('planPrice', price);
    localStorage.setItem('planCPU', cpu);
    localStorage.setItem('planRAM', ram);
    localStorage.setItem('planStorage', storage);
     window.location.href = 'ThirdClass.html';
  
}
function savePlanP(name, price, cpu, ram, storage) {
    localStorage.setItem('planName', name);
    localStorage.setItem('planPrice', price);
    localStorage.setItem('planCPU', cpu);
    localStorage.setItem('planRAM', ram);
    localStorage.setItem('planStorage', storage);
       
    window.location.href = 'PrivateShareHosting.html';
  
}
function savePlanPP(name, price, cpu, ram, storage) {
    localStorage.setItem('planName', name);
    localStorage.setItem('planPrice', price);
    localStorage.setItem('planCPU', cpu);
    localStorage.setItem('planRAM', ram);
    localStorage.setItem('planStorage', storage);
       
   
    window.location.href = 'PrivateShareHosting2.html';
  
}
function savePlanPPP(name, price, cpu, ram, storage) {
    localStorage.setItem('planName', name);
    localStorage.setItem('planPrice', price);
    localStorage.setItem('planCPU', cpu);
    localStorage.setItem('planRAM', ram);
    localStorage.setItem('planStorage', storage);
       
 window.location.href = 'PrivateShareHosting3.html';
  
}



// function savePlanAndRedirect(name, price, cpu, ram, storage) {
//     localStorage.setItem('planName', name);
//     localStorage.setItem('planPrice', price);
//     localStorage.setItem('planCPU', cpu);
//     localStorage.setItem('planRAM', ram);
//     localStorage.setItem('planStorage', storage);
    
//     // Redirect to configure page
  
  

//     window.location.href = 'PrivateShareHosting3.html';
// }
// function savePlanAndRedirect(name, price, cpu, ram, storage) {
//     localStorage.setItem('planName', name);
//     localStorage.setItem('planPrice', price);
//     localStorage.setItem('planCPU', cpu);
//     localStorage.setItem('planRAM', ram);
//     localStorage.setItem('planStorage', storage);
    
//     // Redirect to configure page
//     window.location.href = 'FirstClass.html';
//     window.location.href = 'SecondClass.html';
//     window.location.href = 'ThirdClass.html';
//     window.location.href = 'PrivateShareHosting.html';
//     window.location.href = 'PrivateShareHosting2.html';
   
// }
// function savePlanAndRedirect(name, price, cpu, ram, storage) {
//     localStorage.setItem('planName', name);
//     localStorage.setItem('planPrice', price);
//     localStorage.setItem('planCPU', cpu);
//     localStorage.setItem('planRAM', ram);
//     localStorage.setItem('planStorage', storage);
    
//     // Redirect to configure page
//     window.location.href = 'FirstClass.html';
//     window.location.href = 'SecondClass.html';
//     window.location.href = 'ThirdClass.html';
//     window.location.href = 'PrivateShareHosting.html';
//     window.location.href = 'PrivateShareHosting2.html';
//     window.location.href = 'PrivateShareHosting3.html';
// }
// function savePlanAndRedirect(name, price, cpu, ram, storage) {
//     localStorage.setItem('planName', name);
//     localStorage.setItem('planPrice', price);
//     localStorage.setItem('planCPU', cpu);
//     localStorage.setItem('planRAM', ram);
//     localStorage.setItem('planStorage', storage);
    
//     // Redirect to configure page
//     window.location.href = 'FirstClass.html';
//     window.location.href = 'SecondClass.html';
//     window.location.href = 'ThirdClass.html';
//     window.location.href = 'PrivateShareHosting.html';
//     window.location.href = 'PrivateShareHosting2.html';
//     window.location.href = 'PrivateShareHosting3.html';
// }
// function savePlanAndRedirect(name, price, cpu, ram, storage) {
//     localStorage.setItem('planName', name);
//     localStorage.setItem('planPrice', price);
//     localStorage.setItem('planCPU', cpu);
//     localStorage.setItem('planRAM', ram);
//     localStorage.setItem('planStorage', storage);
    
//     // Redirect to configure page
//     window.location.href = 'FirstClass.html';
//     window.location.href = 'SecondClass.html';
//     window.location.href = 'ThirdClass.html';
//     window.location.href = 'PrivateShareHosting.html';
//     window.location.href = 'PrivateShareHosting2.html';
//     window.location.href = 'PrivateShareHosting3.html';
// }





/**
 * SABAYHOST Unified Core Logic
 * 
 */

// // Add these at the top of your script
// let activeInstanceName = '';
// let currentBaseValuePrice = 0;


// document.addEventListener('DOMContentLoaded', () => {
//     // Retrieve the price from localStorage
//     const savedPrice = parseFloat(localStorage.getItem('planPrice')) || 0;
    
//     // Update the UI with the plan details
//     const titleEl = document.getElementById('base-price-display');
//     if (titleEl) {
//         titleEl.innerText = `$${savedPrice.toFixed(2)}`;
//     }
    
//     // Set the initial calculation
//     updateLiveLedger();
// });

// function getBasePrice() {
//     return parseFloat(localStorage.getItem('planPrice')) || 0;
// }

// function updateLiveLedger() {
//     const termEl = document.querySelector('input[name="term"]:checked');
//     if (!termEl) return;

//     const termFactor = parseInt(termEl.value);
//     const getVal = (name) => parseFloat(document.querySelector(`input[name="${name}"]:checked`)?.value || 0);

//     // Ensure we get the price from storage every time
//     const basePrice = parseFloat(localStorage.getItem('planPrice')) || 0;

//     // Update UI items - We multiply the base price by the term factor here
//     document.getElementById('bill-term').innerText = `$${(basePrice * termFactor).toFixed(2)}`;
//     document.getElementById('bill-region').innerText = `$${(getVal('region') * termFactor).toFixed(2)}`;
//     document.getElementById('bill-storage').innerText = `$${(getVal('storage') * termFactor).toFixed(2)}`;
//     document.getElementById('bill-image').innerText = `$${(getVal('image') * termFactor).toFixed(2)}`;
//     document.getElementById('bill-networking').innerText = `$${(getVal('networking') * termFactor).toFixed(2)}`;
// }

// function calculateInvoiceGrandTotal() {
//     const termFactor = parseInt(document.querySelector('input[name="term"]:checked').value);
//     const getVal = (name) => parseFloat(document.querySelector(`input[name="${name}"]:checked`)?.value || 0);
    
//     const basePrice = parseFloat(localStorage.getItem('planPrice')) || 0;
    
//     // Total = (Base + Extras) * Term
//     const total = (basePrice + getVal('region') + getVal('storage') + getVal('image') + getVal('networking')) * termFactor;

//     document.getElementById('grand-total-val').innerText = total.toFixed(2);
//     document.getElementById('checkout-total-val').innerText = `$${total.toFixed(2)}`;
//     // If you have a container to show the result, ensure it's unhidden
//     const resultContainer = document.getElementById('pricing-result-container');
//     if (resultContainer) resultContainer.classList.remove('hidden');
// }

// // 3. Checkout Modal Logic
// function triggerCheckoutFlow() {
//     document.getElementById('checkout-gateway-modal').classList.remove('hidden');
// }

// function hideCheckoutModal() {
//     document.getElementById('checkout-gateway-modal').classList.add('hidden');
// }

// // 4. QR Logic (Using explicit If/Else)
// function initiateQRGeneration(vendorCode) {
//     const qrBox = document.getElementById('dynamic-qr-box');
//     const qrImg = document.getElementById('dynamic-qr-img');
//     const lightboxImg = document.getElementById('lightbox-qr-img');
//     const qrHeader = document.getElementById('qr-header-title');
//     const qrLabel = document.getElementById('qr-target-label');

//     // Explicit If/Else logic
//     if (vendorCode === 'aba') {
//         qrImg.src = "../image/aba.jpg";
//         lightboxImg.src = "../image/aba.jpg";
//         qrHeader.innerText = "Scan KHQR to Pay via ABA";
//         qrLabel.innerText = "ABA KHQR SECURE GATEWAY";
//     } else {
//         qrImg.src = "../image/wing.jpg";
//         lightboxImg.src = "../image/wing.jpg";
//         qrHeader.innerText = "Scan to Pay via Wing";
//         qrLabel.innerText = "WING BANK SECURE GATEWAY";
//     }

//     qrBox.classList.remove('hidden');
//     // Force transition
//     setTimeout(() => {
//         qrBox.classList.remove('opacity-0', 'translate-y-8');
//     }, 10);
// }

// // 5. Lightbox Logic
// function openQRLightbox() {
//     const lightbox = document.getElementById('qr-lightbox-modal');
//     const card = document.getElementById('qr-lightbox-card');
//     lightbox.classList.remove('hidden');
//     setTimeout(() => {
//         lightbox.classList.remove('opacity-0');
//         card.classList.remove('scale-95', 'translate-y-8');
//     }, 10);
// }

// function closeQRLightbox() {
//     const lightbox = document.getElementById('qr-lightbox-modal');
//     const card = document.getElementById('qr-lightbox-card');
//     lightbox.classList.add('opacity-0');
//     card.classList.add('scale-95', 'translate-y-8');
//     setTimeout(() => {
//         lightbox.classList.add('hidden');
//     }, 300);
// }

// New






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
  