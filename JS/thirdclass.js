        let activeCalculatedTotal = 0.00;

        function handleSelection(radioNode) {
            const parentContainer = radioNode.closest('.grid') || radioNode.closest('.space-y-2.5');
            if (parentContainer) {
                parentContainer.querySelectorAll('label').forEach(lbl => {
                    lbl.classList.remove('border-green-600', 'bg-green-50/20');
                    lbl.classList.add('border-gray-200');
                });
            }
            const selectedLabel = radioNode.closest('label');
            if (selectedLabel) {
                selectedLabel.classList.remove('border-gray-200');
                selectedLabel.classList.add('border-green-600', 'bg-green-50/20');
            }
            updateSidebarItems();
        }

        function handleRadioGroup(name, radioNode) {
            document.querySelectorAll(`input[name="${name}"]`).forEach(input => {
                const lbl = input.closest('label');
                if (lbl) {
                    lbl.classList.remove('border-green-600', 'bg-green-50/20');
                    lbl.classList.add('border-gray-200');
                }
            });
            const selectedLabel = radioNode.closest('label');
            if (selectedLabel) {
                selectedLabel.classList.remove('border-gray-200');
                selectedLabel.classList.add('border-green-600', 'bg-green-50/20');
            }
            updateSidebarItems();
        }

        function updateSidebarItems() {
            // Using querySelector with fallbacks (?.) to prevent code from breaking if elements are missing
            const term = parseInt(document.querySelector('input[name="term"]:checked')?.value || 3);
            const reg = parseFloat(document.querySelector('input[name="region"]:checked')?.value || 0);
            const sto = parseFloat(document.querySelector('input[name="storage"]:checked')?.value || 0);
            const img = parseFloat(document.querySelector('input[name="image"]:checked')?.value || 0);
            const net = parseFloat(document.querySelector('input[name="net"]:checked')?.value || 0);

            let termCost = 0; let saveAmount = 0; let label = "";

            if (term === 3) { termCost = 11.97; saveAmount = 0.00; label = "3Months"; }
            else if (term === 6) { termCost = 23.94; saveAmount = 2.22; label = "6Months"; }
            else if (term === 12) { termCost = 47.88; saveAmount = 5.50; label = "Year"; }

            if (document.getElementById('sTerm')) document.getElementById('sTerm').innerText = "$" + termCost.toFixed(2);
            if (document.getElementById('sReg')) document.getElementById('sReg').innerText = "$" + (reg * term).toFixed(2);
            if (document.getElementById('sSto')) document.getElementById('sSto').innerText = "$" + (sto * term).toFixed(2);
            if (document.getElementById('sImg')) document.getElementById('sImg').innerText = "$" + (img * term).toFixed(2);
            if (document.getElementById('sNet')) document.getElementById('sNet').innerText = "$" + (net * term).toFixed(2);

            // Explicitly update Setup Fee to 0.00 in the UI
            if (document.getElementById('sSetup')) document.getElementById('sSetup').innerText = "$0.00";

            if (document.getElementById('sSave')) {
                if (saveAmount > 0) {
                    document.getElementById('sSave').innerHTML = "Latest Offer - <span class='text-[#76b503]'>SAVE $" + saveAmount.toFixed(2) + "</span>";
                } else {
                    document.getElementById('sSave').innerHTML = "Latest Offer -";
                }
            }
        }

        function calcTotal() {
            // Fallbacks prevent errors during calculation execution
            const term = parseInt(document.querySelector('input[name="term"]:checked')?.value || 3);
            const reg = parseFloat(document.querySelector('input[name="region"]:checked')?.value || 0);
            const sto = parseFloat(document.querySelector('input[name="storage"]:checked')?.value || 0);
            const img = parseFloat(document.querySelector('input[name="image"]:checked')?.value || 0);
            const net = parseFloat(document.querySelector('input[name="net"]:checked')?.value || 0);

            const setup = 0.00; // Set to 0.00 as requested

            let termCost = (term === 3) ? 11.97 : (term === 6) ? 23.94 : 47.88;
            let label = (term === 3) ? "3Months" : (term === 6) ? "6Months" : "Year";

            activeCalculatedTotal = termCost + (reg * term) + (sto * term) + (img * term) + (net * term) + setup;

            const totalEl = document.getElementById('sTotal');
            if (totalEl) {
                totalEl.innerHTML = "$" + activeCalculatedTotal.toFixed(2) + `<span class="text-sm font-normal text-gray-500 ml-1">/ ${label}</span>`;
            }
        }





        // MODAL CONTROLLER WORKFLOW ENGINE
        function openPaymentModal() {
            if (activeCalculatedTotal === 0) {
                alert("Please calculate your order price before checking out!");
                return;
            }
            document.getElementById('modalInvoiceTotal').innerText = "$" + activeCalculatedTotal.toFixed(2);

            // Reset views
            document.getElementById('providerSelectionList').classList.remove('hidden');
            document.getElementById('qrEngineWindow').classList.add('hidden');

            const modal = document.getElementById('paymentModal');
            modal.classList.remove('hidden');
            setTimeout(() => { document.getElementById('modalCard').classList.remove('scale-95'); }, 50);
        }

        function closePaymentModal() {
            document.getElementById('modalCard').classList.add('scale-95');
            setTimeout(() => { document.getElementById('paymentModal').classList.add('hidden'); }, 200);
        }

        function selectProvider(bank) {
            document.getElementById('providerSelectionList').classList.add('hidden');
            document.getElementById('qrEngineWindow').classList.remove('hidden');

            if (bank === 'ABA') {
                document.getElementById('qrInstruction').innerText = "Scan KHQR to Pay via ABA";
                document.getElementById('merchantTag').innerText = "SABAYHOST ABA GATEWAY";
            } else {
                document.getElementById('qrInstruction').innerText = "Scan KHQR to Pay via Wing Bank";
                document.getElementById('merchantTag').innerText = "SABAYHOST WING GATEWAY";
            }
        }

        function backToProviders() {
            document.getElementById('qrEngineWindow').classList.add('hidden');
            document.getElementById('providerSelectionList').classList.remove('hidden');
        }

        function triggerQrDownload() {
            alert("Downloading Merchant KHQR Target Image File stream for value: $" + activeCalculatedTotal.toFixed(2));
        }

        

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