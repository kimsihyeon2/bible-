// Audio Player Management
class AudioPlayer {
    constructor() {
        this.audioPlayer = document.getElementById('audio-player');
        this.playPauseBtn = document.getElementById('play-pause');
        this.audioTitle = document.getElementById('audio-title');
        this.audioClose = document.getElementById('audio-close');
        this.progressFill = document.querySelector('.audio-progress-fill');
        this.currentAudio = null;
        this.isPlaying = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadAudioData();
    }

    setupEventListeners() {
        // Play/Pause button
        this.playPauseBtn.addEventListener('click', () => {
            this.togglePlayPause();
        });

        // Close button
        this.audioClose.addEventListener('click', () => {
            this.hidePlayer();
        });

        // Progress bar click
        const progressBar = document.querySelector('.audio-progress-bar');
        progressBar.addEventListener('click', (e) => {
            this.seekTo(e);
        });

        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (this.currentAudio) {
                switch(e.code) {
                    case 'Space':
                        e.preventDefault();
                        this.togglePlayPause();
                        break;
                    case 'ArrowLeft':
                        this.seek(-10);
                        break;
                    case 'ArrowRight':
                        this.seek(10);
                        break;
                }
            }
        });
    }

    loadAudioData() {
        // Audio data structure (placeholder for actual audio files)
        this.audioData = {
            'chant-01': {
                title: '예수님을 사랑해요',
                url: 'assets/audio/chant-01.mp3',
                duration: 120
            },

            'sermon-01': {
                title: '하나님께서 만드신 아름다운 세상',
                url: 'assets/audio/sermon-01.mp3',
                duration: 300
            },
            
            // English songs and activities
            'creation-song': {
                title: 'God Made Everything',
                url: 'assets/audio/creation-song.mp3',
                duration: 90
            },
            
            'thank-you-song': {
                title: 'Thank You, God',
                url: 'assets/audio/thank-you-song.mp3',
                duration: 75
            },
            
            'creation-dance': {
                title: 'God\'s Creation Dance',
                url: 'assets/audio/creation-dance.mp3',
                duration: 120
            }
        };
    }

    playAudio(audioId) {
        const audioInfo = this.audioData[audioId];
        if (!audioInfo) {
            console.error('Audio not found:', audioId);
            return;
        }

        // Create audio element if it doesn't exist
        if (!this.currentAudio) {
            this.currentAudio = new Audio();
            this.setupAudioEventListeners();
        }

        // Load and play audio
        this.currentAudio.src = audioInfo.url;
        this.audioTitle.textContent = audioInfo.title;
        
        this.currentAudio.load();
        this.currentAudio.play().then(() => {
            this.isPlaying = true;
            this.updatePlayPauseButton();
            this.showPlayer();
        }).catch(error => {
            console.error('Error playing audio:', error);
            // Fallback: show notification that audio is not available
            this.showAudioUnavailableMessage();
        });
    }

    setupAudioEventListeners() {
        this.currentAudio.addEventListener('timeupdate', () => {
            this.updateProgress();
        });

        this.currentAudio.addEventListener('ended', () => {
            this.isPlaying = false;
            this.updatePlayPauseButton();
        });

        this.currentAudio.addEventListener('error', (e) => {
            console.error('Audio error:', e);
            this.showAudioUnavailableMessage();
        });
    }

    togglePlayPause() {
        if (!this.currentAudio) return;

        if (this.isPlaying) {
            this.currentAudio.pause();
            this.isPlaying = false;
        } else {
            this.currentAudio.play();
            this.isPlaying = true;
        }

        this.updatePlayPauseButton();
    }

    updatePlayPauseButton() {
        const icon = this.playPauseBtn.querySelector('i');
        if (this.isPlaying) {
            icon.className = 'fas fa-pause';
        } else {
            icon.className = 'fas fa-play';
        }
    }

    updateProgress() {
        if (!this.currentAudio) return;

        const progress = (this.currentAudio.currentTime / this.currentAudio.duration) * 100;
        this.progressFill.style.width = `${progress}%`;
    }

    seekTo(e) {
        if (!this.currentAudio) return;

        const progressBar = document.querySelector('.audio-progress-bar');
        const rect = progressBar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const progressBarWidth = rect.width;
        const seekTime = (clickX / progressBarWidth) * this.currentAudio.duration;
        
        this.currentAudio.currentTime = seekTime;
    }

    seek(seconds) {
        if (!this.currentAudio) return;

        const newTime = this.currentAudio.currentTime + seconds;
        this.currentAudio.currentTime = Math.max(0, Math.min(newTime, this.currentAudio.duration));
    }

    showPlayer() {
        gsap.to(this.audioPlayer, {
            y: 0,
            opacity: 1,
            duration: 0.3,
            ease: "power2.out"
        });
        this.audioPlayer.classList.add('active');
    }

    hidePlayer() {
        if (this.currentAudio) {
            this.currentAudio.pause();
            this.isPlaying = false;
            this.updatePlayPauseButton();
        }

        gsap.to(this.audioPlayer, {
            y: 100,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in"
        });
        this.audioPlayer.classList.remove('active');
    }

    showAudioUnavailableMessage() {
        // Show a notification that audio is not available
        if (window.bibleApp) {
            window.bibleApp.showNotification('🎵 오디오 파일이 준비되지 않았습니다. 곧 추가될 예정입니다!', 'info');
        }
        
        // Hide the audio player since audio is not available
        this.hidePlayer();
    }

    // Utility methods
    getCurrentTime() {
        return this.currentAudio ? this.currentAudio.currentTime : 0;
    }

    getDuration() {
        return this.currentAudio ? this.currentAudio.duration : 0;
    }

    setVolume(volume) {
        if (this.currentAudio) {
            this.currentAudio.volume = Math.max(0, Math.min(1, volume));
        }
    }

    getVolume() {
        return this.currentAudio ? this.currentAudio.volume : 1;
    }
}

// Initialize audio player when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.audioPlayer = new AudioPlayer();
});
