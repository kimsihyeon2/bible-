// English Games and Interactive Activities
class EnglishGames {
    constructor() {
        this.currentSentence = [];
        this.storyIndex = 0;
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Word card interactions
        document.addEventListener('click', (e) => {
            if (e.target.closest('.word-card')) {
                this.handleWordCardClick(e.target.closest('.word-card'));
            }
            
            if (e.target.closest('.color-btn')) {
                this.handleColorButtonClick(e.target.closest('.color-btn'));
            }
            
            if (e.target.closest('.animal-btn')) {
                this.handleAnimalButtonClick(e.target.closest('.animal-btn'));
            }
            
            if (e.target.closest('.word-part')) {
                this.handleWordPartClick(e.target.closest('.word-part'));
            }
        });
    }

    handleWordCardClick(wordCard) {
        const word = wordCard.dataset.word;
        const meaning = wordCard.querySelector('.meaning').textContent;
        
        // Add animation
        wordCard.classList.add('active');
        
        // Show notification
        if (window.bibleApp) {
            window.bibleApp.showNotification(`${word} = ${meaning}`, 'success');
        }
        
        // Play pronunciation sound (if available)
        this.playWordSound(word);
        
        // Remove active class after animation
        setTimeout(() => {
            wordCard.classList.remove('active');
        }, 1000);
    }

    handleColorButtonClick(colorBtn) {
        const color = colorBtn.dataset.color;
        
        // Add animation
        gsap.to(colorBtn, {
            scale: 1.2,
            duration: 0.2,
            yoyo: true,
            repeat: 1
        });
        
        // Show instruction
        const instruction = document.querySelector('.color-instruction');
        if (instruction) {
            instruction.textContent = `Say: "I see something ${color}!"`;
            instruction.style.color = '#f9ca24';
            
            setTimeout(() => {
                instruction.textContent = 'Say: "I see something [color]!"';
                instruction.style.color = 'white';
            }, 3000);
        }
        
        // Show notification
        if (window.bibleApp) {
            window.bibleApp.showNotification(`Great! You found something ${color}!`, 'success');
        }
    }

    handleAnimalButtonClick(animalBtn) {
        const animal = animalBtn.dataset.animal;
        
        // Add animation
        gsap.to(animalBtn, {
            scale: 1.2,
            duration: 0.2,
            yoyo: true,
            repeat: 1
        });
        
        // Show instruction
        const instruction = document.querySelector('.animal-instruction');
        if (instruction) {
            instruction.textContent = `Say: "I am a ${animal}!"`;
            instruction.style.color = '#f9ca24';
            
            setTimeout(() => {
                instruction.textContent = 'Say: "I am a [animal]!"';
                instruction.style.color = 'white';
            }, 3000);
        }
        
        // Show notification
        if (window.bibleApp) {
            window.bibleApp.showNotification(`Great! You're a ${animal}!`, 'success');
        }
        
        // Play animal sound (if available)
        this.playAnimalSound(animal);
    }

    handleWordPartClick(wordPart) {
        const word = wordPart.dataset.part;
        
        // Toggle selection
        wordPart.classList.toggle('selected');
        
        if (wordPart.classList.contains('selected')) {
            this.currentSentence.push(word);
        } else {
            const index = this.currentSentence.indexOf(word);
            if (index > -1) {
                this.currentSentence.splice(index, 1);
            }
        }
        
        // Update sentence display
        this.updateSentenceDisplay();
    }

    updateSentenceDisplay() {
        const sentenceElement = document.getElementById('current-sentence');
        if (sentenceElement) {
            if (this.currentSentence.length > 0) {
                sentenceElement.textContent = this.currentSentence.join(' ');
            } else {
                sentenceElement.textContent = 'Click words to build!';
            }
        }
    }

    // Game functions
    startWordMatchingGame() {
        if (window.bibleApp) {
            window.bibleApp.showNotification('Word Matching Game started! Match English words with Korean meanings.', 'info');
        }
        
        // Add game logic here
        this.animateGameStart('word-match');
    }

    startCreationOrderGame() {
        if (window.bibleApp) {
            window.bibleApp.showNotification('Creation Order Game started! Put God\'s creation in the right order.', 'info');
        }
        
        // Add game logic here
        this.animateGameStart('creation-order');
    }

    startStoryReading() {
        const storyLines = document.querySelectorAll('.story-line');
        this.storyIndex = 0;
        
        // Reset all lines
        storyLines.forEach(line => {
            line.classList.remove('active');
        });
        
        // Start reading animation
        this.readStoryLine(storyLines);
    }

    readStoryLine(storyLines) {
        if (this.storyIndex < storyLines.length) {
            const currentLine = storyLines[this.storyIndex];
            
            // Animate line appearance
            gsap.to(currentLine, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power2.out",
                onComplete: () => {
                    currentLine.classList.add('active');
                    
                    // Auto-scroll to keep line visible
                    currentLine.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                    // Wait before next line
                    setTimeout(() => {
                        this.storyIndex++;
                        this.readStoryLine(storyLines);
                    }, 2000);
                }
            });
        } else {
            // Story finished
            if (window.bibleApp) {
                window.bibleApp.showNotification('Great job reading the story!', 'success');
            }
        }
    }

    animateGameStart(gameType) {
        const gameCard = document.querySelector(`[data-game="${gameType}"]`);
        if (gameCard) {
            gsap.to(gameCard, {
                scale: 1.05,
                duration: 0.3,
                ease: "power2.out",
                yoyo: true,
                repeat: 1
            });
        }
    }

    // Audio functions (placeholder for actual audio files)
    playWordSound(word) {
        // This would play pronunciation audio
        console.log(`Playing sound for: ${word}`);
    }

    playAnimalSound(animal) {
        // This would play animal sound
        console.log(`Playing sound for: ${animal}`);
    }

    // Utility functions
    clearSentence() {
        this.currentSentence = [];
        this.updateSentenceDisplay();
        
        // Remove all selected classes
        document.querySelectorAll('.word-part.selected').forEach(part => {
            part.classList.remove('selected');
        });
        
        if (window.bibleApp) {
            window.bibleApp.showNotification('Sentence cleared!', 'info');
        }
    }
}

// Global functions for onclick handlers
window.startWordMatchingGame = function() {
    if (window.englishGames) {
        window.englishGames.startWordMatchingGame();
    }
};

window.startCreationOrderGame = function() {
    if (window.englishGames) {
        window.englishGames.startCreationOrderGame();
    }
};

window.startStoryReading = function() {
    if (window.englishGames) {
        window.englishGames.startStoryReading();
    }
};

window.clearSentence = function() {
    if (window.englishGames) {
        window.englishGames.clearSentence();
    }
};

// Initialize English games when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.englishGames = new EnglishGames();
});
