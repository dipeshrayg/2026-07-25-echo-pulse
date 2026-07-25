document.addEventListener('DOMContentLoaded', () => {
    const outputElement = document.getElementById('output');
    const inputElement = document.getElementById('input');
    const triggerButton = document.getElementById('trigger-button');
    const slider = document.getElementById('slider');
    const restartButton = document.getElementById('restart-button');
    const pauseButton = document.getElementById('pause-button');
    
    let currentFrequency = 500; // Default frequency
    let audioContext = null;
    let oscillator = null;

    const state = {
        responses: [
            "The probability of success is an enigma.",
            "I've calculated it. It's 42, obviously.",
            "Solving... Error: Too humorous to compute.",
            "Bayesian inference suggests you might win... or not.",
            "Constraint solver engaged... Constraints? What constraints?",
            "Dynamic sound synthesis offline... Just kidding, beep boop!"
        ],
        soundsPaused: false
    };

    function appendOutput(text) {
        const newLine = document.createElement('div');
        newLine.textContent = text;
        outputElement.appendChild(newLine);
        outputElement.scrollTop = outputElement.scrollHeight;
    }

    function triggerHumorousOutput(userInput) {
        const randomResponse = state.responses[Math.floor(Math.random() * state.responses.length)];
        appendOutput('Processing...');
        setTimeout(() => {
            appendOutput(randomResponse);
            if (!state.soundsPaused) playRandomSound();
        }, 1000);
    }

    function playRandomSound() {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.type = ['sine', 'square', 'sawtooth', 'triangle'][Math.floor(Math.random() * 4)]; // Random wave type
        oscillator.frequency.setValueAtTime(currentFrequency, audioContext.currentTime); // Use current frequency

        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime); // Volume

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.3); // Short beep
    }

    function handleInput() {
        const userInput = inputElement.value.trim();
        if (userInput) {
            appendOutput(`> ${userInput}`);
            inputElement.value = '';
            triggerHumorousOutput(userInput);
        }
    }

    inputElement.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            handleInput();
        }
    });

    triggerButton.addEventListener('click', handleInput);

    slider.addEventListener('input', (e) => {
        currentFrequency = e.target.value;
        appendOutput(`Sound frequency set to: ${currentFrequency} Hz`);
    });

    restartButton.addEventListener('click', () => {
        appendOutput('Sound synthesis restarted.');
        // Restart any ongoing sounds
        if (oscillator) {
            oscillator.stop();
            playRandomSound();
        }
    });

    pauseButton.addEventListener('click', () => {
        state.soundsPaused = !state.soundsPaused;
        const status = state.soundsPaused ? "Sounds paused." : "Sounds resumed.";
        appendOutput(status);
    });

    appendOutput("Welcome to Echo Pulse v1.0. Type a command or press 'Run' for a humorous response.");
});