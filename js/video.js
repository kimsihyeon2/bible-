// Video Management System
class VideoManager {
    constructor() {
        this.videoDirectory = 'worship/video/';
        this.currentVideoSource = null;
        this.init();
    }

    init() {
        this.updateVideoSource();
        this.setupVideoEventListeners();
    }

    // Update video source based on current month
    updateVideoSource() {
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth() + 1; // 1-12
        const currentYear = currentDate.getFullYear();
        
        // Try to find the current month's video
        this.currentVideoSource = this.findCurrentMonthVideo(currentMonth, currentYear);
        
        console.log('Current video source:', this.currentVideoSource);
    }

    // Find the appropriate video file for the current month
    findCurrentMonthVideo(month, year) {
        // For now, we'll use the existing video file
        // In the future, this can be updated to look for month-specific files
        // like: `chant_${year}_${month.toString().padStart(2, '0')}.mp4`
        
        const videoFiles = [
            'KakaoTalk_20250803_161201440.mp4', // Current video
            // Add more video files here as they become available
        ];
        
        // Return the first available video (you can implement more sophisticated logic)
        return videoFiles[0];
    }

    // Get the full video path
    getVideoPath() {
        return this.videoDirectory + this.currentVideoSource;
    }

    // Update video source in all chant videos
    updateChantVideos() {
        const chantVideos = document.querySelectorAll('.chant-video');
        const videoPath = this.getVideoPath();
        
        chantVideos.forEach(video => {
            const source = video.querySelector('source');
            if (source) {
                source.src = videoPath;
                // Reload the video
                video.load();
            }
        });
    }

    // Setup video event listeners
    setupVideoEventListeners() {
        // Listen for video load events
        document.addEventListener('DOMContentLoaded', () => {
            this.updateChantVideos();
        });
    }

    // Play video with error handling
    playVideo(videoElement) {
        if (!videoElement) return;
        
        const playPromise = videoElement.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                console.log('Video started playing successfully');
            }).catch(error => {
                console.error('Error playing video:', error);
                this.showVideoError(videoElement);
            });
        }
    }

    // Show video error message
    showVideoError(videoElement) {
        const container = videoElement.closest('.video-container');
        if (container) {
            const errorMessage = document.createElement('div');
            errorMessage.className = 'video-error-message';
            errorMessage.innerHTML = `
                <p>⚠️ 영상을 재생할 수 없습니다. 파일을 확인해주세요.</p>
                <button class="btn-secondary retry-video">다시 시도</button>
            `;
            
            container.appendChild(errorMessage);
            
            // Add retry functionality
            const retryButton = errorMessage.querySelector('.retry-video');
            retryButton.addEventListener('click', () => {
                this.retryVideo(videoElement, errorMessage);
            });
        }
    }

    // Retry video playback
    retryVideo(videoElement, errorMessage) {
        if (errorMessage && errorMessage.parentNode) {
            errorMessage.parentNode.removeChild(errorMessage);
        }
        
        // Reload and try to play again
        videoElement.load();
        this.playVideo(videoElement);
    }

    // Check if video file exists
    async checkVideoExists(videoPath) {
        try {
            const response = await fetch(videoPath, { method: 'HEAD' });
            return response.ok;
        } catch (error) {
            console.error('Error checking video file:', error);
            return false;
        }
    }

    // Get video information
    getVideoInfo(videoElement) {
        if (!videoElement) return null;
        
        return {
            duration: videoElement.duration,
            currentTime: videoElement.currentTime,
            paused: videoElement.paused,
            ended: videoElement.ended,
            readyState: videoElement.readyState
        };
    }

    // Format time in MM:SS format
    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    // Add video progress tracking
    setupVideoProgress(videoElement, progressBar) {
        if (!videoElement || !progressBar) return;
        
        videoElement.addEventListener('timeupdate', () => {
            const progress = (videoElement.currentTime / videoElement.duration) * 100;
            progressBar.style.width = `${progress}%`;
        });
    }

    // Seek video to specific time
    seekVideo(videoElement, time) {
        if (!videoElement) return;
        
        videoElement.currentTime = time;
    }

    // Toggle video mute
    toggleMute(videoElement) {
        if (!videoElement) return;
        
        videoElement.muted = !videoElement.muted;
        return videoElement.muted;
    }

    // Set video volume
    setVolume(videoElement, volume) {
        if (!videoElement) return;
        
        videoElement.volume = Math.max(0, Math.min(1, volume));
    }
}

// Initialize video manager
window.videoManager = new VideoManager();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = VideoManager;
}
