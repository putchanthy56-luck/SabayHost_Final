



// Global Variable
// window.currentBaseValuePrice = 0;

// // --- INITIALIZATION ---
// document.addEventListener('DOMContentLoaded', () => {
//     // 1. Retrieve data
//     const name = localStorage.getItem('planName');
//     const price = parseFloat(localStorage.getItem('planPrice'));
//     const cpu = localStorage.getItem('planCPU');
//     const ram = localStorage.getItem('planRAM');
//     const storage = localStorage.getItem('planStorage');

//     // 2. Validate and Update UI
//     if (name && !isNaN(price)) {
//         document.getElementById('selected-instance-title').innerText = `Configure your ${name}`;
//         document.getElementById('summary-instance-title').innerText = name;
//         document.getElementById('base-price-display').innerText = `$${price.toFixed(2)}`;
//         document.getElementById('spec-cpu').innerText = `vCPU: ${cpu}`;
//         document.getElementById('spec-ram').innerText = `RAM: ${ram}`;
//         document.getElementById('spec-storage').innerText = storage;
//         window.currentBaseValuePrice = price; 
//         document.querySelectorAll('input[name="term"]').forEach(checkbox => {
//     checkbox.addEventListener('change', function() {
//         if (this.checked) {
//             document.querySelectorAll('input[name="term"]').forEach(other => {
//                 if (other !== this) other.checked = false;
//             });
//         }
//         updateLiveLedger();
//     });
// });
//     } else {
//         console.warn("No plan data found. Please select a plan from the home page.");
//     }
// });

// // --- CALCULATION LOGIC ---
// function getDynamicBasePrice() {
//     return window.currentBaseValuePrice || 0;
// }




// // New


// function updateLiveLedger() {
//     const termEl = document.querySelector('input[name="term"]:checked');
//     const termFactor = termEl ? parseInt(termEl.value) : 1;
//     const basePrice = window.currentBaseValuePrice || 0;

//     // Calculate totals
//     const totalBase = basePrice * termFactor;
    
//     // Update labels based on term
//     const termLabel = document.getElementById('duration-notation');
//     if (termFactor === 12) {
//         termLabel.innerText = "for 1 Year term";
//     } else {
//         termLabel.innerText = `for ${termFactor} Months term`;
//     }

//     document.getElementById('bill-term').innerText = `$${totalBase.toFixed(2)}`;
//     // ... update other fields (region, storage, etc.) similarly
// }
// document.querySelectorAll('input[name="term"]').forEach(checkbox => {
//     checkbox.addEventListener('change', function() {
//         if (this.checked) {
//             document.querySelectorAll('input[name="term"]').forEach(other => {
//                 if (other !== this) other.checked = false;
//             });
//         }
//         updateLiveLedger();
//     });
// });

// function handleTermSelection(clickedCheckbox) {
//     // Only proceed if the user is checking the box (not unchecking)
//     if (clickedCheckbox.checked) {
//         // Find all other checkboxes in the 'term' group and uncheck them
//         document.querySelectorAll('input[name="term"]').forEach(checkbox => {
//             if (checkbox !== clickedCheckbox) {
//                 checkbox.checked = false;
//             }
//         });
//     }
//     // Update the math and the UI labels immediately
//     updateLiveLedger();
//     calculateInvoiceGrandTotal();
// }





// function calculateInvoiceGrandTotal() {
//     const termEl = document.querySelector('input[name="term"]:checked');
//     const termFactor = termEl ? parseInt(termEl.value) : 1;
    
//     // Calculate total based on your existing logic
//     const basePrice = window.currentBaseValuePrice || 0;
//     const getVal = (name) => parseFloat(document.querySelector(`input[name="${name}"]:checked`)?.value || 0);
    
//     const total = (basePrice + getVal('region') + getVal('storage') + getVal('image') + getVal('networking')) * termFactor;

//     // Update Display
//     document.getElementById('grand-total-val').innerText = total.toFixed(2);
    
//     // Dynamic suffix as per your requirement
//     const suffix = (termFactor === 12) ? "/ Year" : `/ ${termFactor}Months`;
//     document.getElementById('checkout-total-val').innerHTML = `$${total.toFixed(2)}<span class="text-sm">${suffix}</span>`;
    
//     document.getElementById('pricing-result-container').classList.remove('hidden');
// }


// function calculateInvoiceGrandTotal() {
//     const termEl = document.querySelector('input[name="term"]:checked');
//     const termFactor = termEl ? parseInt(termEl.value) : 1;
    
//     const basePrice = window.currentBaseValuePrice || 0;
    
//     // Get values from other checkboxes (simplified logic)
//     const getVal = (name) => {
//         const el = document.querySelector(`input[name="${name}"]:checked`);
//         return el ? parseFloat(el.value) : 0;
//     };

//     const total = (basePrice + getVal('region') + getVal('storage') + getVal('image') + getVal('networking')) * termFactor;

//     document.getElementById('grand-total-val').innerText = total.toFixed(2);
    
//     // Update the visual footer with correct suffix
//     const suffix = termFactor === 12 ? "/ Year" : `/ ${termFactor}Months`;
//     document.getElementById('checkout-total-val').innerHTML = `$${total.toFixed(2)}<span class="text-sm">${suffix}</span>`;
    
//     document.getElementById('pricing-result-container').classList.remove('hidden');
// }






// function openQRLightbox() {
//     console.log("Lightbox triggered!"); // Check if this appears in F12 Console
//     const lightbox = document.getElementById('qr-lightbox-modal');
//     const card = document.getElementById('qr-lightbox-card');
    
//     if (!lightbox) {
//         console.error("Lightbox element not found!");
//         return;
//     }
    
//     lightbox.classList.remove('hidden');
//     setTimeout(() => {
//         lightbox.classList.remove('opacity-0');
//         card.classList.remove('scale-95', 'translate-y-8');
//     }, 10);
// }

// // --- UI & UTILITIES ---
// function triggerCheckoutFlow() { document.getElementById('checkout-gateway-modal').classList.remove('hidden'); }
// function hideCheckoutModal() { document.getElementById('checkout-gateway-modal').classList.add('hidden'); }





// window.currentBaseValuePrice = 0;

// // --- INITIALIZATION ---
// document.addEventListener('DOMContentLoaded', () => {
//     // 1. Retrieve data
//     const name = localStorage.getItem('planName');
//     const price = parseFloat(localStorage.getItem('planPrice'));
//     const cpu = localStorage.getItem('planCPU');
//     const ram = localStorage.getItem('planRAM');
//     const storage = localStorage.getItem('planStorage');

//     // 2. Validate and Update UI
//     if (name && !isNaN(price)) {
//         document.getElementById('selected-instance-title').innerText = `Configure your ${name}`;
//         document.getElementById('summary-instance-title').innerText = name;
//         document.getElementById('base-price-display').innerText = `$${price.toFixed(2)}`;
//         document.getElementById('spec-cpu').innerText = `vCPU: ${cpu}`;
//         document.getElementById('spec-ram').innerText = `RAM: ${ram}`;
//         document.getElementById('spec-storage').innerText = storage;
//         window.currentBaseValuePrice = price; 
//     } else {
//         console.warn("No plan data found. Please select a plan from the home page.");
//     }
// });

// // --- TERM SELECTION LOGIC ---
// // This function is triggered by the onchange="handleTermSelection(this)" in your HTML
// function handleTermSelection(clickedCheckbox) {
//     if (clickedCheckbox.checked) {
//         document.querySelectorAll('input[name="term"]').forEach(checkbox => {
//             if (checkbox !== clickedCheckbox) {
//                 checkbox.checked = false;
//             }
//         });
//     }
//     updateLiveLedger();
//     calculateInvoiceGrandTotal();
// }

// // --- CALCULATION LOGIC ---
// function updateLiveLedger() {
//     const termEl = document.querySelector('input[name="term"]:checked');
//     const termFactor = termEl ? parseInt(termEl.value) : 1;
//     const basePrice = window.currentBaseValuePrice || 0;

//     const totalBase = basePrice * termFactor;
    
//     const termLabel = document.getElementById('duration-notation');
//     if (termLabel) {
//         termLabel.innerText = (termFactor === 12) ? "for 1 Year term" : `for ${termFactor} Months term`;
//     }

//     const billTerm = document.getElementById('bill-term');
//     if (billTerm) billTerm.innerText = `$${totalBase.toFixed(2)}`;
// }

// function calculateInvoiceGrandTotal() {
//     const termEl = document.querySelector('input[name="term"]:checked');
//     const termFactor = termEl ? parseInt(termEl.value) : 1;
//     const basePrice = window.currentBaseValuePrice || 0;
    
//     const getVal = (name) => {
//         const el = document.querySelector(`input[name="${name}"]:checked`);
//         return el ? parseFloat(el.value) : 0;
//     };

//     const total = (basePrice + getVal('region') + getVal('storage') + getVal('image') + getVal('networking')) * termFactor;

//     document.getElementById('grand-total-val').innerText = total.toFixed(2);
    
//     // Update the visual footer with correct suffix
//     const suffix = (termFactor === 12) ? "/ Year" : `/ ${termFactor}Months`;
//     document.getElementById('checkout-total-val').innerHTML = `$${total.toFixed(2)}<span class="text-sm">${suffix}</span>`;
    
//     document.getElementById('pricing-result-container').classList.remove('hidden');
// }

// // --- UTILITIES ---
// function openQRLightbox() {
//     const lightbox = document.getElementById('qr-lightbox-modal');
//     const card = document.getElementById('qr-lightbox-card');
    
//     if (lightbox) {
//         lightbox.classList.remove('hidden');
//         setTimeout(() => {
//             lightbox.classList.remove('opacity-0');
//             card.classList.remove('scale-95', 'translate-y-8');
//         }, 10);
//     }
// }

// function triggerCheckoutFlow() { 
//     document.getElementById('checkout-gateway-modal').classList.remove('hidden'); 
// }

// function hideCheckoutModal() { 
//     document.getElementById('checkout-gateway-modal').classList.add('hidden'); 
// }






// window.currentBaseValuePrice = parseFloat(localStorage.getItem('planPrice')) || 0;

// function updateLiveLedger() {
//     const basePrice = window.currentBaseValuePrice;
    
//     // ១. ពិនិត្យមើល Term (ដោយប្រើ if...else)
//     const termEl = document.querySelector('input[name="term"]:checked');
//     let termFactor = 1;
//     if (termEl) {
//         termFactor = parseInt(termEl.value);
//     } else {
//         termFactor = 1; // លំនាំដើមបើមិនបានជ្រើសរើស
//     }

//     // ២. ទាញតម្លៃ Region, Storage, Image, Networking
//     const getVal = (name) => parseFloat(document.querySelector(`input[name="${name}"]:checked`)?.value || 0);

//     // ៣. គណនា
//     const total = (basePrice + getVal('region') + getVal('storage') + getVal('image') + getVal('networking')) * termFactor;

//     // ៤. បង្ហាញលទ្ធផលដោយប្រើ if...else សម្រាប់ Suffix
//     let suffix = "";
//     if (termFactor === 12) {
//         suffix = "/ Year";
//     } else {
//         suffix = `/ ${termFactor} Months`;
//     }

//     // បង្ហាញក្នុង HTML
//     document.getElementById('checkout-total-val').innerHTML = `$${total.toFixed(2)}<span class="text-sm">${suffix}</span>`;
    
//     // បង្ហាញ Container លទ្ធផល
//     const container = document.getElementById('pricing-result-container');
//     if (container) {
//         container.classList.remove('hidden');
//     }

//     // បង្ហាញក្នុង Ledger
//     document.getElementById('bill-term').innerText = `$${(basePrice * termFactor).toFixed(2)}`;
// }

// // មុខងារសម្រាប់បិទ/បើក checkbox (បើនៅតែប្រើ checkbox)
// function handleTermSelection(clickedCheckbox) {
//     if (clickedCheckbox.checked) {
//         const allTerms = document.querySelectorAll('input[name="term"]');
//         // ប្រើ if ដើម្បីត្រួតពិនិត្យ
//         allTerms.forEach(cb => {
//             if (cb !== clickedCheckbox) {
//                 cb.checked = false;
//             } else {
//                 cb.checked = true;
//             }
//         });
//     } else {
//         // បើ Uncheck ទាំងអស់ អាចកំណត់តម្លៃត្រឹម 1
//     }
//     updateLiveLedger();
// }



// // old

// function initiateQRGeneration(vendorCode) {
//     const qrBox = document.getElementById('dynamic-qr-box');
//     const qrImg = document.getElementById('dynamic-qr-img');
//     const lightboxImg = document.getElementById('lightbox-qr-img');
//     const qrHeader = document.getElementById('qr-header-title');
//     const qrLabel = document.getElementById('qr-target-label');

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
//     setTimeout(() => { qrBox.classList.remove('opacity-0', 'translate-y-8'); }, 10);
// }
// function openQRLightbox() {
//     console.log("Lightbox triggered!"); // Check if this appears in F12 Console
//     const lightbox = document.getElementById('qr-lightbox-modal');
//     const card = document.getElementById('qr-lightbox-card');
    
//     if (!lightbox) {
//         console.error("Lightbox element not found!");
//         return;
//     }
    
//     lightbox.classList.remove('hidden');
//     setTimeout(() => {
//         lightbox.classList.remove('opacity-0');
//         card.classList.remove('scale-95', 'translate-y-8');
//     }, 10);
// }
// function closeQRLightbox() {
//     const lightbox = document.getElementById('qr-lightbox-modal');
//     const card = document.getElementById('qr-lightbox-card');

//     if (!lightbox || !card) return;

//     // Start fade-out effect
//     lightbox.classList.add('opacity-0');
//     card.classList.add('scale-95', 'translate-y-8');

//     // Wait for the animation to finish (300ms matches your CSS transition)
//     setTimeout(() => {
//         lightbox.classList.add('hidden');
//     }, 300);
// }
// --- 1. INITIALIZATION ---
window.currentBaseValuePrice = parseFloat(localStorage.getItem('planPrice')) || 0;

document.addEventListener('DOMContentLoaded', () => {
    updateLiveLedger(); // គណនាភ្លាមៗពេលផ្ទុកទំព័រ
});

// --- 2. LOGIC គណនា (ប្រើ if...else) ---
function updateLiveLedger() {
    const basePrice = window.currentBaseValuePrice || 0;
    
    // Term Calculation
    const termEl = document.querySelector('input[name="term"]:checked');
    let termFactor = termEl ? parseInt(termEl.value) : 1;

    // ការគណនាបូកសរុប
    const getVal = (name) => {
        const el = document.querySelector(`input[name="${name}"]:checked`);
        return el ? parseFloat(el.value) : 0;
    };

    const total = (basePrice + getVal('region') + getVal('storage') + getVal('image') + getVal('networking')) * termFactor;

    // បង្ហាញ Suffix
    let suffix = (termFactor === 12) ? "/ Year" : `/ ${termFactor} Months`;

    // អាប់ដេត HTML
    const totalValEl = document.getElementById('checkout-total-val');
    if (totalValEl) totalValEl.innerHTML = `$${total.toFixed(2)}<span class="text-sm">${suffix}</span>`;

    const billTermEl = document.getElementById('bill-term');
    if (billTermEl) billTermEl.innerText = `$${(basePrice * termFactor).toFixed(2)}`;

    const container = document.getElementById('pricing-result-container');
    if (container) container.classList.remove('hidden');
}

function handleTermSelection(clickedCheckbox) {
    if (clickedCheckbox.checked) {
        document.querySelectorAll('input[name="term"]').forEach(cb => {
            if (cb !== clickedCheckbox) cb.checked = false;
        });
    }
    updateLiveLedger();
}

// --- 3. QR LIGHTBOX FIX (កូដនេះនឹងធ្វើឱ្យបិទបាន) ---
function openQRLightbox() {
    const lightbox = document.getElementById('qr-lightbox-modal');
    const card = document.getElementById('qr-lightbox-card');
    
    if (lightbox) {
        lightbox.classList.remove('hidden');
        // ប្រើ setTimeout ដើម្បីឱ្យ Transition ដំណើរការ
        setTimeout(() => {
            lightbox.classList.remove('opacity-0');
            if(card) card.classList.remove('scale-95');
        }, 10);
    }
}

function closeQRLightbox() {
    const lightbox = document.getElementById('qr-lightbox-modal');
    const card = document.getElementById('qr-lightbox-card');

    if (lightbox) {
        lightbox.classList.add('opacity-0');
        if(card) card.classList.add('scale-95');
        
        // រង់ចាំ 300ms តាមរយៈ transition ទើបលាក់ div
        setTimeout(() => {
            lightbox.classList.add('hidden');
        }, 300);
    }
}
// ការគណនាតម្លៃ
function updateLiveLedger() {
    const basePrice = parseFloat(localStorage.getItem('planPrice')) || 0;
    
    // ទាញតម្លៃដែលបានជ្រើសរើស
    const getVal = (name) => {
        const el = document.querySelector(`input[name="${name}"]:checked`);
        return el ? parseFloat(el.value) : 0;
    };

    const termFactor = getVal('term') || 1;
    const total = (basePrice + getVal('region') + getVal('storage') + getVal('image') + getVal('networking')) * termFactor;

    // អាប់ដេត UI
    document.getElementById('checkout-total-val').innerHTML = `$${total.toFixed(2)}`;
    document.getElementById('pricing-result-container').classList.remove('hidden');
    document.getElementById('bill-term').innerText = `$${(basePrice * termFactor).toFixed(2)}`;
}

// គ្រប់គ្រង QR Modal
function initiateQRGeneration(vendorCode) {
    const qrBox = document.getElementById('dynamic-qr-box');
    const qrImg = document.getElementById('dynamic-qr-img');
    const lightboxImg = document.getElementById('lightbox-qr-img');

    const src = (vendorCode === 'aba') ? "../image/aba.jpg" : "../image/wing.jpg";
    qrImg.src = src;
    lightboxImg.src = src;

    qrBox.classList.remove('hidden');
    setTimeout(() => { qrBox.classList.remove('opacity-0', 'translate-y-8'); }, 10);
}

function openQRLightbox() {
    const lightbox = document.getElementById('qr-lightbox-modal');
    lightbox.classList.remove('hidden');
    setTimeout(() => { lightbox.classList.remove('opacity-0'); }, 10);
}

function closeQRLightbox() {
    const lightbox = document.getElementById('qr-lightbox-modal');
    lightbox.classList.add('opacity-0');
    setTimeout(() => { lightbox.classList.add('hidden'); }, 300);
}

function triggerCheckoutFlow() {
    document.getElementById('checkout-gateway-modal').classList.remove('hidden');
}

function hideCheckoutModal() {
    document.getElementById('checkout-gateway-modal').classList.add('hidden');
}





function toggleTelegramWidget() {
    const btn = document.getElementById('widget-toggle-btn');
    const panel = document.getElementById('telegram-panel');
    btn.classList.toggle('open');
    if (btn.classList.contains('open')) {
        panel.classList.remove('opacity-0', 'scale-75', 'translate-y-8', 'pointer-events-none');
    } else {
        panel.classList.add('opacity-0', 'scale-75', 'translate-y-8', 'pointer-events-none');
    }
}