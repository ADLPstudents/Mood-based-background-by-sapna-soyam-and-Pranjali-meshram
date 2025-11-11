// Get all mood buttons
const moodButtons = document.querySelectorAll('.mood-btn');
const currentMoodText = document.querySelector('.current-mood');
const body = document.body;

// Add click event to each button
moodButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Get the mood from the button's data attribute
        const selectedMood = this.getAttribute('data-mood');
        
        // Remove all mood classes from body
        body.className = '';
        
        // Add the selected mood class to body
        body.classList.add(selectedMood);
        
        // Update the text to show current mood
        const moodNames = {
            happy: 'Happy 😊',
            sad: 'Sad 😢',
            calm: 'Calm 😌',
            energetic: 'Energetic ⚡',
            romantic: 'Romantic 💕',
            focused: 'Focused 🎯'
        };
        
        currentMoodText.textContent = `Current mood: ${moodNames[selectedMood]}`;
    });
});

