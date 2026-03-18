// ====================================
// BIRTHDAY WEBSITE - JAVASCRIPT
// Countdown, confetti, and guestbook
// ====================================

// ===== COUNTDOWN TIMER =====
// Calculate and update the countdown every second

function updateCountdown() {
    // Birthday date: March 21, 2026
    const birthdayDate = new Date('2026-03-21T00:00:00').getTime();
    const now = new Date().getTime();
    const timeRemaining = birthdayDate - now;

    // Calculate time units
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

    // Update the DOM with countdown values
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

    // If birthday has arrived, show special message
    if (timeRemaining < 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        document.querySelector('.countdown-section h2').textContent = '🎉 It\'s My Birthday! 🎉';
        createConfetti(); // Trigger confetti celebration
    }
}

// Update countdown on page load
updateCountdown();

// Update countdown every second
setInterval(updateCountdown, 1000);

// ===== CONFETTI ANIMATION =====
// Create celebratory confetti effect

function createConfetti() {
    const container = document.getElementById('confetti-container');

    // Define confetti emojis and colors
    const confettiEmojis = ['🎉', '🎊', '🎈', '🎁', '💝', '✨', '🌟', '⭐', '💫', '🎂', '🍰'];

    // Create 50 confetti pieces
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.textContent = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];

        // Random horizontal position
        const x = Math.random() * window.innerWidth;
        confetti.style.left = x + 'px';
        confetti.style.top = '-50px';

        // Random animation duration for variety
        const duration = 2 + Math.random() * 2;
        confetti.style.animationDuration = duration + 's';

        // Random rotation
        const rotation = Math.random() * 360;
        confetti.style.transform = `rotate(${rotation}deg)`;

        container.appendChild(confetti);

        // Remove confetti element after animation completes
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

// Trigger confetti on page load for celebration
window.addEventListener('load', () => {
    createConfetti();
});

// ===== GUESTBOOK FUNCTIONALITY =====
// Handle form submission and display messages

// Load guestbook messages from localStorage on page load
function loadGuestbookMessages() {
    const messagesContainer = document.getElementById('guestbookMessages');
    const savedMessages = JSON.parse(localStorage.getItem('birthdayMessages')) || [];

    // Display each saved message
    savedMessages.forEach(message => {
        displayMessage(message.name, message.text, message.timestamp);
    });
}

// Display a single guestbook message
function displayMessage(name, text, timestamp) {
    const messagesContainer = document.getElementById('guestbookMessages');

    const messageElement = document.createElement('div');
    messageElement.classList.add('guest-message');

    // Format the timestamp for display
    const displayTime = new Date(timestamp).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    messageElement.innerHTML = `
        <div class="guest-name">❤️ ${name}</div>
        <div class="guest-message-text">${text}</div>
        <div class="guest-time">${displayTime}</div>
    `;

    // Add message to the top of the list
    messagesContainer.insertBefore(messageElement, messagesContainer.firstChild);
}

// Handle guestbook form submission
document.getElementById('guestbookForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page reload

    // Get form values
    const name = document.getElementById('visitorName').value.trim();
    const message = document.getElementById('visitorMessage').value.trim();

    // Validate inputs
    if (name === '' || message === '') {
        alert('Please fill in both fields!');
        return;
    }

    // Create message object with timestamp
    const newMessage = {
        name: name,
        text: message,
        timestamp: new Date().toISOString()
    };

    // Get existing messages from localStorage
    const savedMessages = JSON.parse(localStorage.getItem('birthdayMessages')) || [];

    // Add new message to the beginning of array
    savedMessages.unshift(newMessage);

    // Save to localStorage (limit to 100 messages to prevent storage issues)
    if (savedMessages.length > 100) {
        savedMessages.pop();
    }
    localStorage.setItem('birthdayMessages', JSON.stringify(savedMessages));

    // Display the new message
    displayMessage(name, message, newMessage.timestamp);

    // Clear form fields
    document.getElementById('visitorName').value = '';
    document.getElementById('visitorMessage').value = '';
    document.getElementById('charCount').textContent = '0';

    // Show success message
    alert('Thank you for your birthday message! 💝');

    // Trigger confetti to celebrate the message
    createConfetti();
});

// ===== CHARACTER COUNT FOR TEXTAREA =====
// Update character count as user types

document.getElementById('visitorMessage').addEventListener('input', function() {
    const charCount = this.value.length;
    document.getElementById('charCount').textContent = charCount;
});

// ===== LOAD GUESTBOOK ON PAGE LOAD =====
window.addEventListener('DOMContentLoaded', loadGuestbookMessages);

// ===== SMOOTH SCROLLING ENHANCEMENT =====
// Add smooth scroll-into-view for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== OPTIONAL: ADDITIONAL CELEBRATION FEATURES =====
// Trigger confetti when user clicks on celebration elements

// Create confetti on hero section emoji click
document.querySelectorAll('.emoji').forEach(emoji => {
    emoji.addEventListener('click', createConfetti);
});

// Create confetti when hovering over gallery items (optional fun effect)
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        // Only trigger if user has scrolled past initial load
        if (window.scrollY > window.innerHeight) {
            // Small chance to create confetti (20%)
            if (Math.random() < 0.2) {
                createConfetti();
            }
        }
    });
});

// ===== DEBUG MODE (OPTIONAL) =====
// Uncomment below to test confetti and countdown with a closer date

// For testing purposes - change this line to test with a date closer to today
// const testDate = new Date();
// testDate.setSeconds(testDate.getSeconds() + 30); // Test with 30 seconds
// Uncomment above for testing

// ===== MEDIA UPLOAD FUNCTIONALITY =====
// Handle file uploads, storage, and display

// Load uploaded media from localStorage on page load
function loadUploadedMedia() {
    const uploadedMediaGrid = document.getElementById('uploadedMediaGrid');
    const savedMedia = JSON.parse(localStorage.getItem('uploadedMedia')) || [];

    // Clear existing content except for empty message
    uploadedMediaGrid.innerHTML = '';

    if (savedMedia.length === 0) {
        uploadedMediaGrid.innerHTML = '<p class="empty-message">No memories shared yet. Be the first to upload! 💝</p>';
        return;
    }

    // Display each uploaded media item
    savedMedia.forEach((mediaItem, index) => {
        displayMediaItem(mediaItem, index);
    });
}

// Display a single media item in the gallery
function displayMediaItem(mediaItem, index) {
    const uploadedMediaGrid = document.getElementById('uploadedMediaGrid');

    const mediaElement = document.createElement('div');
    mediaElement.classList.add('media-item');

    const isVideo = mediaItem.type.startsWith('video');
    const mediaTag = isVideo ? 'video' : 'img';
    const medioBadge = isVideo ? '🎥' : '📸';

    // Create media element (img or video)
    const mediaContent = document.createElement(mediaTag);
    mediaContent.src = mediaItem.data;
    mediaContent.alt = 'Shared memory';
    if (isVideo) {
        mediaContent.controls = false;
    }

    // Create badge
    const badge = document.createElement('div');
    badge.classList.add('media-badge');
    badge.textContent = medioBadge;

    // Create remove button
    const removeBtn = document.createElement('button');
    removeBtn.classList.add('media-remove');
    removeBtn.textContent = '✕';
    removeBtn.onclick = (e) => {
        e.preventDefault();
        removeMedia(index);
    };

    mediaElement.appendChild(mediaContent);
    mediaElement.appendChild(badge);
    mediaElement.appendChild(removeBtn);

    uploadedMediaGrid.appendChild(mediaElement);
}

// Handle file uploads
document.getElementById('uploadForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const fileInput = document.getElementById('mediaInput');
    const files = fileInput.files;

    if (files.length === 0) {
        alert('Please select files to upload!');
        return;
    }

    // Get existing media from localStorage
    const savedMedia = JSON.parse(localStorage.getItem('uploadedMedia')) || [];

    // Process each selected file
    let uploadCount = 0;
    Array.from(files).forEach(file => {
        // Limit total uploads to 50 to prevent storage issues
        if (savedMedia.length < 50) {
            const reader = new FileReader();

            reader.onload = function(event) {
                // Create media object
                const mediaItem = {
                    data: event.target.result, // Base64 encoded data
                    type: file.type,
                    name: file.name,
                    timestamp: new Date().toISOString()
                };

                // Add to beginning of array (newest first)
                savedMedia.unshift(mediaItem);
                uploadCount++;

                // Save to localStorage
                localStorage.setItem('uploadedMedia', JSON.stringify(savedMedia));
            };

            // Read file as data URL (base64)
            reader.readAsDataURL(file);
        }
    });

    // Clear file input
    fileInput.value = '';

    // Give a brief timeout for all files to be read before reloading
    setTimeout(() => {
        loadUploadedMedia();
        alert(`Successfully uploaded ${uploadCount} file(s)! Thank you for sharing! 📸🎥`);
        createConfetti(); // Celebrate the upload
    }, 500);
});

// Remove a media item
function removeMedia(index) {
    const savedMedia = JSON.parse(localStorage.getItem('uploadedMedia')) || [];

    if (confirm('Remove this memory?')) {
        savedMedia.splice(index, 1);
        localStorage.setItem('uploadedMedia', JSON.stringify(savedMedia));
        loadUploadedMedia();
    }
}

// ===== DRAG AND DROP FUNCTIONALITY =====
// Add drag and drop support for file uploads

const mediaInput = document.getElementById('mediaInput');
const uploadLabel = document.querySelector('.upload-label');

// Prevent default drag behaviors
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    uploadLabel.addEventListener(eventName, preventDefaults, false);
    document.body.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

// Highlight drop area when item is dragged over it
['dragenter', 'dragover'].forEach(eventName => {
    uploadLabel.addEventListener(eventName, highlight, false);
});

['dragleave', 'drop'].forEach(eventName => {
    uploadLabel.addEventListener(eventName, unhighlight, false);
});

function highlight(e) {
    uploadLabel.classList.add('drag-active');
}

function unhighlight(e) {
    uploadLabel.classList.remove('drag-active');
}

// Handle dropped files
uploadLabel.addEventListener('drop', handleDrop, false);

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    mediaInput.files = files;
}

// ===== LOAD UPLOADED MEDIA ON PAGE LOAD =====
window.addEventListener('DOMContentLoaded', loadUploadedMedia);

// ===== REMINDER & NOTIFICATION SYSTEM =====
// Handle notifications and reminders for the birthday

// Request notification permission
document.getElementById('notificationBtn').addEventListener('click', function() {
    // Check if browser supports notifications
    if (!('Notification' in window)) {
        alert('Your browser does not support notifications. Reminders will still show as banners!');
        startReminders();
        return;
    }

    // If already permitted, start reminders
    if (Notification.permission === 'granted') {
        alert('Notifications already enabled! 🔔');
        startReminders();
        return;
    }

    // If denied, ask user to enable manually
    if (Notification.permission === 'denied') {
        alert('Notifications are blocked. Please enable them in your browser settings.');
        startReminders();
        return;
    }

    // Request permission
    Notification.requestPermission().then(function(permission) {
        if (permission === 'granted') {
            alert('Notifications enabled! You\'ll get reminders about the birthday! 🎉');
            startReminders();
        } else {
            alert('Notifications not granted. Reminders will show as banners.');
            startReminders();
        }
    });
});

// Start the reminder system
function startReminders() {
    // Change button text
    document.getElementById('notificationBtn').textContent = '✓ Notifications Enabled';
    document.getElementById('notificationBtn').disabled = true;
    document.getElementById('notificationBtn').style.opacity = '0.7';

    // Save preference
    localStorage.setItem('remindersEnabled', 'true');

    // Start checking countdown
    checkAndRemind();
}

// Check countdown and send reminders at specific intervals
function checkAndRemind() {
    const birthdayDate = new Date('2026-03-21T00:00:00').getTime();
    const now = new Date().getTime();
    const timeRemaining = birthdayDate - now;

    // Get reminder settings
    const soundEnabled = document.getElementById('reminderSound').checked;
    const vibrationEnabled = document.getElementById('reminderVibration').checked;
    const browserEnabled = document.getElementById('reminderBrowser').checked;
    const promptEnabled = document.getElementById('reminderPrompt').checked;

    // Calculate time units
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));

    // Array of milestone reminders
    const milestones = [
        { days: 365, message: "🎉 One year until my birthday! Mark your calendar!" },
        { days: 100, message: "🎊 Only 100 days until my birthday! Get excited!" },
        { days: 30, message: "🎈 One month left! My birthday is coming soon!" },
        { days: 7, message: "🎁 One week until my birthday! Can't wait to celebrate!" },
        { days: 1, message: "🎂 Tomorrow is my birthday! Let's celebrate! 🎉🎉" },
        { days: 0, message: "🎉 IT'S MY BIRTHDAY TODAY! Let's celebrate together! 🎂💝✨" }
    ];

    // Check each milestone
    milestones.forEach(milestone => {
        const inRange = days === milestone.days && hours < 1;

        if (inRange) {
            const reminderKey = `reminder_${milestone.days}_shown`;

            // Only show reminder once per milestone
            if (!localStorage.getItem(reminderKey)) {
                localStorage.setItem(reminderKey, 'true');

                // Send notifications
                if (browserEnabled && Notification.permission === 'granted') {
                    new Notification('Birthday Reminder! 🎉', {
                        body: milestone.message,
                        icon: '🎂',
                        tag: 'birthday-reminder',
                        requireInteraction: false
                    });
                }

                // Play sound
                if (soundEnabled) {
                    playReminderSound();
                }

                // Vibrate device
                if (vibrationEnabled && navigator.vibrate) {
                    navigator.vibrate([200, 100, 200, 100, 200]);
                }

                // Show banner prompt
                if (promptEnabled) {
                    showBirthdayBanner(milestone.message);
                }

                // Trigger confetti
                createConfetti();
            }
        }
    });

    // Check every minute for updates
    setTimeout(checkAndRemind, 60000);
}

// Play a reminder sound (using Web Audio API)
function playReminderSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        // Happy tune: C major chord
        oscillator.frequency.value = 523.25; // C5
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        console.log('Could not play sound:', e);
    }
}

// Show birthday banner at the top
function showBirthdayBanner(message) {
    // Remove existing banner
    const existingBanner = document.querySelector('.birthday-banner');
    if (existingBanner) {
        existingBanner.remove();
    }

    // Create new banner
    const banner = document.createElement('div');
    banner.classList.add('birthday-banner');
    banner.innerHTML = `
        <div class="banner-content">
            <span class="banner-message">${message}</span>
            <button class="banner-close">✕</button>
        </div>
    `;

    document.body.insertBefore(banner, document.body.firstChild);

    // Close button functionality
    banner.querySelector('.banner-close').addEventListener('click', function() {
        banner.classList.add('closing');
        setTimeout(() => banner.remove(), 500);
    });

    // Auto-close after 10 seconds
    setTimeout(() => {
        if (banner.parentNode) {
            banner.classList.add('closing');
            setTimeout(() => banner.remove(), 500);
        }
    }, 10000);
}

// Load reminders on page load if previously enabled
window.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('remindersEnabled') === 'true') {
        document.getElementById('notificationBtn').textContent = '✓ Notifications Enabled';
        document.getElementById('notificationBtn').disabled = true;
        document.getElementById('notificationBtn').style.opacity = '0.7';
    }
    checkAndRemind();
});

// ===== VISITOR COUNTER =====
// Track page visits and display counter

function initializeVisitorCounter() {
    // Get current visitor count from localStorage
    let visitorCount = localStorage.getItem('visitorCount');
    visitorCount = visitorCount ? parseInt(visitorCount) + 1 : 1;

    // Save updated count
    localStorage.setItem('visitorCount', visitorCount);

    // Get unique visitors (by browser/device)
    let uniqueVisitors = localStorage.getItem('uniqueVisitors');
    if (!uniqueVisitors) {
        uniqueVisitors = 1;
    } else {
        // Only increment once per session (using sessionStorage)
        if (!sessionStorage.getItem('visitedBefore')) {
            uniqueVisitors = parseInt(uniqueVisitors) + 1;
        }
    }
    localStorage.setItem('uniqueVisitors', uniqueVisitors);
    sessionStorage.setItem('visitedBefore', 'true');

    // Display visitor count in footer or create counter element
    updateVisitorDisplay(visitorCount, uniqueVisitors);
}

// Update the visitor counter display
function updateVisitorDisplay(totalVisits, uniqueVisitors) {
    // Find or create visitor counter element
    let counterElement = document.getElementById('visitorCounter');

    if (!counterElement) {
        // Create new counter element in footer
        const footer = document.querySelector('.footer');
        counterElement = document.createElement('p');
        counterElement.id = 'visitorCounter';
        counterElement.style.fontSize = '0.85rem';
        counterElement.style.marginTop = '0.5rem';
        counterElement.style.opacity = '0.8';
        footer.appendChild(counterElement);
    }

    // Update text
    counterElement.innerHTML = `👥 <strong>${totalVisits}</strong> visits | <strong>${uniqueVisitors}</strong> unique visitors`;
}

// Initialize counter on page load
window.addEventListener('load', initializeVisitorCounter);

console.log('🎉 Birthday website loaded successfully!');
console.log('📅 Countdown active for: March 21, 2026');
console.log('💫 Confetti ready to celebrate!');
console.log('📸 Media upload feature enabled!');
console.log('⏰ Reminder system ready!');
console.log('👥 Visitor tracking enabled!');
