// Show selected section only
function showSection(id) {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
    });
    const activeSection = document.getElementById(id);
    if (activeSection) {
        activeSection.style.display = 'block';
        setTimeout(() => {
            activeSection.classList.add('active');
        }, 50);
    }
}

// Display Home section on page load
document.addEventListener('DOMContentLoaded', () => {
    showSection('home');

    // Mobile menu toggle
    const toggle = document.querySelector('.menu-toggle');
    const navUl = document.querySelector('nav ul');
    if (toggle && navUl) {
        toggle.addEventListener('click', () => {
            navUl.classList.toggle('show');
        });
    }

    // Play sound on booking and contact buttons
    const bookingBtn = document.querySelector('#booking button');
    const contactBtn = document.querySelector('#contact button');

    if (bookingBtn) {
        bookingBtn.addEventListener('click', (e) => {
            e.preventDefault(); // prevent form reload
            const bookingAudio = document.getElementById('bookingSound');
            if (bookingAudio) {
                bookingAudio.currentTime = 0;
                bookingAudio.play();
            }
            const form = bookingBtn.closest('form');
            if (form) form.reset();
        });
    }

    if (contactBtn) {
        contactBtn.addEventListener('click', (e) => {
            e.preventDefault(); // prevent form reload
            const contactAudio = document.getElementById('contactSound');
            if (contactAudio) {
                contactAudio.currentTime = 0;
                contactAudio.play();
            }
            const form = contactBtn.closest('form');
            if (form) form.reset();
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {
    // Create a fixed speaker button at the top-right of the page
    const speakerBtn = document.createElement('button');
    speakerBtn.textContent = '🔊';
    speakerBtn.style.position = 'fixed';
    speakerBtn.style.top = '10px';
    speakerBtn.style.left = '20px';
    speakerBtn.style.fontSize = '30px';
    speakerBtn.style.padding = '10px';
    speakerBtn.style.zIndex = '9999';
    speakerBtn.style.cursor = 'pointer';
    speakerBtn.style.borderRadius = '8px';
    speakerBtn.style.border = 'none';
    speakerBtn.style.backgroundColor = '#27ae60';
    speakerBtn.style.color = 'white';
    document.body.appendChild(speakerBtn);

    // Variable to track if speech is active
    let isSpeaking = false;
    let currentUtterance = null;

    // Function to stop current speech
    const stopSpeech = () => {
        if (speechSynthesis.speaking) {
            speechSynthesis.cancel();
        }
        isSpeaking = false;
        speakerBtn.style.backgroundColor = '#27ae60'; // back to original
    };

    // Function to read all visible text in the current active section
    const readActiveSection = () => {
        const activeSection = document.querySelector('section.active');
        if (!activeSection) return;

        // Collect all readable text from headers, paragraphs, list items, buttons, labels
        const textElements = activeSection.querySelectorAll('h1, h2, h3, p, li, button, label');
        const fullText = Array.from(textElements)
            .map(el => el.textContent.trim())
            .filter(text => text !== '')
            .join('. '); // separate sentences with a period

        if (fullText) {
            currentUtterance = new SpeechSynthesisUtterance(fullText);
            currentUtterance.onend = () => {
                isSpeaking = false;
                speakerBtn.style.backgroundColor = '#27ae60'; // reset button color
            };
            speechSynthesis.speak(currentUtterance);
            isSpeaking = true;
            speakerBtn.style.backgroundColor = '#1b3b6f'; // change color when speaking
        }
    };

    // Toggle speech on button click
    speakerBtn.addEventListener('click', () => {
        if (isSpeaking) {
            stopSpeech();
        } else {
            stopSpeech(); // ensure any previous speech is stopped
            readActiveSection();
        }
    });

    // Stop speech and read new section if user navigates
    const observer = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
            if (isSpeaking && mutation.type === 'attributes' && mutation.attributeName === 'class') {
                const target = mutation.target;
                if (target.classList.contains('active')) {
                    stopSpeech();
                    readActiveSection();
                }
            }
        });
    });

    // Observe all sections for class changes
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section, { attributes: true });
    });
});
// Ensure DOM is loaded before attaching event listeners
document.addEventListener('DOMContentLoaded', () => {
    const helpBtn = document.getElementById('helpBtn');       // Quick Help button
    const helpMenu = document.getElementById('helpMenu');     // Pop-up menu
    const closeHelp = document.getElementById('closeHelpMenu'); // Close (X) button
    const contactBtnMenu = document.getElementById('contactBtnMenu'); // Contact button inside menu

    // Toggle the visibility of the help menu
    helpBtn.addEventListener('click', () => {
        helpMenu.style.display = helpMenu.style.display === 'block' ? 'none' : 'block';
    });

    // Close the menu when X is clicked
    closeHelp.addEventListener('click', () => {
        helpMenu.style.display = 'none';
    });

    // Navigate to the Contact section when Contact button is clicked
    contactBtnMenu.addEventListener('click', () => {
        helpMenu.style.display = 'none';
        const contactSection = document.getElementById('contact');
        if(contactSection){
            // Hide all sections first
            const sections = document.querySelectorAll('section');
            sections.forEach(s => { s.classList.remove('active'); s.style.display='none'; });
            // Show the Contact section
            contactSection.style.display='block';
            setTimeout(()=>{ contactSection.classList.add('active'); },50);
            // Scroll smoothly to the Contact section
            window.scrollTo({ top: contactSection.offsetTop - 60, behavior: 'smooth' });
        }
    });
});
// ==============================
// Text Resize Drag/Touch Feature
// Allows users to drag or swipe text to increase or decrease font size
// Works on desktop (mouse) and mobile/tablet (touch)
// ==============================

const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, span'); // Select all text elements
let currentFontSizes = []; // Store current font size for each element

// Initialize each element's font size
textElements.forEach((el, idx) => {
    el.style.fontSize = window.getComputedStyle(el).fontSize;
    currentFontSizes[idx] = parseFloat(el.style.fontSize);

    // ===== Mouse Events for Desktop =====
    el.addEventListener('mousedown', (e) => {
        let startY = e.clientY; // Starting Y position on mouse down

        const moveHandler = (eMove) => {
            let delta = eMove.clientY - startY; // Calculate vertical movement
            el.style.fontSize = Math.max(8, currentFontSizes[idx] + delta / 2) + 'px'; // Apply new font size
        };

        const upHandler = () => {
            currentFontSizes[idx] = parseFloat(el.style.fontSize); // Save new size
            document.removeEventListener('mousemove', moveHandler);
            document.removeEventListener('mouseup', upHandler);
        };

        document.addEventListener('mousemove', moveHandler);
        document.addEventListener('mouseup', upHandler);
    });

    // ===== Touch Events for Mobile/Tablet =====
    el.addEventListener('touchstart', (e) => {
        el.startY = e.touches[0].clientY; // Record initial touch Y position
    });

    el.addEventListener('touchmove', (e) => {
        e.preventDefault(); // Prevent scrolling while resizing
        let delta = e.touches[0].clientY - el.startY; // Calculate movement
        el.style.fontSize = Math.max(8, currentFontSizes[idx] + delta / 2) + 'px'; // Apply new font size
    });

    el.addEventListener('touchend', () => {
        currentFontSizes[idx] = parseFloat(el.style.fontSize); // Save final size after touch
    });
});
