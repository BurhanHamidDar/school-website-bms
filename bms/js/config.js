// Configuration file for BMS Website
// Update these settings as needed

window.APP_CONFIG = {
    // OpenRouter API Configuration
    OPENROUTER: {
        API_URL: 'https://openrouter.ai/api/v1/chat/completions',
        DEFAULT_MODEL: 'anthropic/claude-3.5-sonnet',
        // OpenRouter API key
        API_KEY: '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'
    },
    
    // Chatbot Settings
    CHATBOT: {
        MAX_MESSAGES: 50,
        TYPING_DELAY: 1000,
        MAX_INPUT_LENGTH: 500,
        ENABLE_DEMO_MODE: true
    },
    
    // School Information
    SCHOOL: {
        NAME: 'Government Boys Middle School Kakran',
        LOCATION: 'Nillow road, Kakran Kulgam, 192231',
        PHONE: '+91 7006714349',
        EMAIL: 'bmskakran@gmail.com',
        HEADMASTER: 'Mr. Mudasir Ahmad Dar',
        ESTABLISHED: 'Over 50 years',
        OFFICE_HOURS: 'Monday - Saturday: 8:00 AM - 3:30 PM'
    },
    
    // Developer Information
    DEVELOPER: {
        NAME: 'Burhan Hamid Dar',
        PHONE: '8491063500',
        EMAIL: 'burhanhamid912@gmail.com',
        INSTAGRAM: '@darburhan_18',
        GITHUB: 'burhanhamid'
    },
    
    // Features
    FEATURES: {
        DARK_THEME: true,
        ANIMATIONS: true,
        RESPONSIVE: true,
        AI_CHATBOT: true
    }
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = window.APP_CONFIG;
} 