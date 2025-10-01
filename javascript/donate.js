 // DOM Elements
        const donationModal = document.getElementById('donationModal');
        const donateButtons = document.querySelectorAll('.donate-btn');
        const closeModal = document.querySelector('.close-modal');
        const modalTabs = document.querySelectorAll('.modal-tab');
        const tabContents = document.querySelectorAll('.tab-content');
        const smsForm = document.getElementById('sms-form');
        const successMessage = document.getElementById('success-message');
        const copyButtons = document.querySelectorAll('.copy-btn');
        
        // Open modal when donate button is clicked
        donateButtons.forEach(button => {
            button.addEventListener('click', () => {
                const type = button.getAttribute('data-type');
                donationModal.style.display = 'flex';
                
                // Switch to the appropriate tab
                if (type === 'bank') {
                    switchTab('bank');
                } else {
                    switchTab('sms');
                }
            });
        });
        
        // Close modal
        closeModal.addEventListener('click', () => {
            donationModal.style.display = 'none';
            // Reset form and hide success message
            smsForm.reset();
            successMessage.style.display = 'none';
            document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
            document.querySelector(`#sms-tab`).style.display = 'block';
            document.querySelector(`[data-tab="sms"]`).classList.add('active');
        });
        
        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === donationModal) {
                donationModal.style.display = 'none';
                // Reset form and hide success message
                smsForm.reset();
                successMessage.style.display = 'none';
                document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
                document.querySelector(`#sms-tab`).style.display = 'block';
                document.querySelector(`[data-tab="sms"]`).classList.add('active');
            }
        });
        
        // Tab switching functionality
        modalTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabId = tab.getAttribute('data-tab');
                switchTab(tabId);
            });
        });
        
        function switchTab(tabId) {
            // Update active tab
            modalTabs.forEach(tab => {
                if (tab.getAttribute('data-tab') === tabId) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });
            
            // Show active tab content
            tabContents.forEach(content => {
                if (content.id === `${tabId}-tab`) {
                    content.style.display = 'block';
                } else {
                    content.style.display = 'none';
                }
            });
            
            // Hide success message when switching tabs
            successMessage.style.display = 'none';
        }
        
        // SMS Form Submission
        smsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const phoneNumber = document.getElementById('phone').value;
            
            // Simple validation
            if (!phoneNumber || phoneNumber.length < 11) {
                alert('Please enter a valid phone number');
                return;
            }
            
            // Simulate form submission
            setTimeout(() => {
                // Hide form and show success message
                smsForm.style.display = 'none';
                successMessage.style.display = 'block';
                
                // Simulate sending SMS (in a real scenario, this would call an API)
                console.log(`SMS would be sent to ${phoneNumber} with instructions to subscribe`);
            }, 1000);
        });
        
        // Copy account number functionality
        copyButtons.forEach(button => {
            button.addEventListener('click', () => {
                const textToCopy = button.getAttribute('data-copy');
                
                // Use the Clipboard API if available
                if (navigator.clipboard) {
                    navigator.clipboard.writeText(textToCopy)
                        .then(() => {
                            // Change button text temporarily
                            const originalText = button.textContent;
                            button.textContent = 'Copied!';
                            setTimeout(() => {
                                button.textContent = originalText;
                            }, 2000);
                        })
                        .catch(err => {
                            console.error('Failed to copy: ', err);
                        });
                } else {
                    // Fallback for older browsers
                    const textArea = document.createElement('textarea');
                    textArea.value = textToCopy;
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                    
                    // Change button text temporarily
                    const originalText = button.textContent;
                    button.textContent = 'Copied!';
                    setTimeout(() => {
                        button.textContent = originalText;
                    }, 2000);
                }
            });
        });