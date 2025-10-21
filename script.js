// Spotify Clone JavaScript

class SpotifyPlayer {
    constructor() {
        this.isPlaying = false;
        this.currentTrack = 0;
        this.volume = 0.7;
        this.currentTime = 0;
        this.duration = 225; // 3:45 in seconds
        this.tracks = [
            {
                title: "Blinding Lights",
                artist: "The Weeknd",
                duration: 225,
                image: "https://via.placeholder.com/56x56/1DB954/ffffff?text=Now"
            },
            {
                title: "Dance Monkey",
                artist: "Tones and I",
                duration: 210,
                image: "https://via.placeholder.com/56x56/1DB954/ffffff?text=Now"
            },
            {
                title: "Shape of You",
                artist: "Ed Sheeran",
                duration: 235,
                image: "https://via.placeholder.com/56x56/1DB954/ffffff?text=Now"
            }
        ];
        
        this.initializePlayer();
        this.bindEvents();
        this.updatePlayerDisplay();
    }

    initializePlayer() {
        // Initialize volume
        const volumeSlider = document.querySelector('.volume-range');
        if (volumeSlider) {
            volumeSlider.value = this.volume * 100;
        }
        
        // Initialize progress
        this.updateProgress();
    }

    bindEvents() {
        // Play/Pause button
        const playPauseBtn = document.querySelector('.play-pause-btn');
        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', () => this.togglePlayPause());
        }

        // Previous button
        const prevBtn = document.querySelector('.prev-btn');
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.previousTrack());
        }

        // Next button
        const nextBtn = document.querySelector('.next-btn');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextTrack());
        }

        // Progress bar
        const progressBar = document.querySelector('.progress-bar');
        if (progressBar) {
            progressBar.addEventListener('click', (e) => this.seekTo(e));
        }

        // Volume control
        const volumeSlider = document.querySelector('.volume-range');
        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));
        }

        // Track play buttons
        const trackPlayBtns = document.querySelectorAll('.track-item .play-btn');
        trackPlayBtns.forEach((btn, index) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.playTrack(index);
            });
        });

        // Track item clicks
        const trackItems = document.querySelectorAll('.track-item');
        trackItems.forEach((item, index) => {
            item.addEventListener('click', () => this.playTrack(index));
        });

        // Like button
        const likeBtn = document.querySelector('.like-btn');
        if (likeBtn) {
            likeBtn.addEventListener('click', () => this.toggleLike());
        }

        // Playlist cards
        const playlistCards = document.querySelectorAll('.playlist-card');
        playlistCards.forEach(card => {
            card.addEventListener('click', () => this.showPlaylist(card));
        });

        // Navigation buttons
        const navBtns = document.querySelectorAll('.nav-btn');
        navBtns.forEach(btn => {
            btn.addEventListener('click', () => this.handleNavigation(btn));
        });
    }

    togglePlayPause() {
        const playPauseBtn = document.querySelector('.play-pause-btn');
        const icon = playPauseBtn.querySelector('i');
        
        if (this.isPlaying) {
            this.pause();
            icon.className = 'fas fa-play';
        } else {
            this.play();
            icon.className = 'fas fa-pause';
        }
        
        this.isPlaying = !this.isPlaying;
    }

    play() {
        this.isPlaying = true;
        this.startProgress();
        this.updatePlayerDisplay();
    }

    pause() {
        this.isPlaying = false;
        this.stopProgress();
        this.updatePlayerDisplay();
    }

    playTrack(trackIndex) {
        this.currentTrack = trackIndex;
        this.isPlaying = true;
        this.currentTime = 0;
        this.duration = this.tracks[trackIndex].duration;
        
        const playPauseBtn = document.querySelector('.play-pause-btn');
        const icon = playPauseBtn.querySelector('i');
        icon.className = 'fas fa-pause';
        
        this.updatePlayerDisplay();
        this.startProgress();
    }

    previousTrack() {
        this.currentTrack = (this.currentTrack - 1 + this.tracks.length) % this.tracks.length;
        this.currentTime = 0;
        this.duration = this.tracks[this.currentTrack].duration;
        this.updatePlayerDisplay();
    }

    nextTrack() {
        this.currentTrack = (this.currentTrack + 1) % this.tracks.length;
        this.currentTime = 0;
        this.duration = this.tracks[this.currentTrack].duration;
        this.updatePlayerDisplay();
    }

    seekTo(event) {
        const progressBar = event.currentTarget;
        const rect = progressBar.getBoundingClientRect();
        const clickX = event.clientX - rect.left;
        const progressWidth = rect.width;
        const seekTime = (clickX / progressWidth) * this.duration;
        
        this.currentTime = Math.max(0, Math.min(seekTime, this.duration));
        this.updateProgress();
    }

    setVolume(value) {
        this.volume = value / 100;
        // In a real app, you would set the actual audio volume here
    }

    toggleLike() {
        const likeBtn = document.querySelector('.like-btn');
        const icon = likeBtn.querySelector('i');
        
        if (icon.className.includes('far')) {
            icon.className = 'fas fa-heart';
            icon.style.color = '#1DB954';
        } else {
            icon.className = 'far fa-heart';
            icon.style.color = '#b3b3b3';
        }
    }

    showPlaylist(card) {
        const title = card.querySelector('h3').textContent;
        console.log(`Opening playlist: ${title}`);
        // In a real app, this would navigate to the playlist page
        this.showNotification(`Opening ${title}`);
    }

    handleNavigation(btn) {
        const icon = btn.querySelector('i');
        if (icon.className.includes('chevron-left')) {
            this.showNotification('Go back');
        } else if (icon.className.includes('chevron-right')) {
            this.showNotification('Go forward');
        }
    }

    startProgress() {
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
        }
        
        this.progressInterval = setInterval(() => {
            if (this.isPlaying) {
                this.currentTime += 1;
                if (this.currentTime >= this.duration) {
                    this.nextTrack();
                } else {
                    this.updateProgress();
                }
            }
        }, 1000);
    }

    stopProgress() {
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
        }
    }

    updateProgress() {
        const progressFill = document.querySelector('.progress-fill');
        const currentTimeSpan = document.querySelector('.current-time');
        const totalTimeSpan = document.querySelector('.total-time');
        
        if (progressFill) {
            const progress = (this.currentTime / this.duration) * 100;
            progressFill.style.width = `${progress}%`;
        }
        
        if (currentTimeSpan) {
            currentTimeSpan.textContent = this.formatTime(this.currentTime);
        }
        
        if (totalTimeSpan) {
            totalTimeSpan.textContent = this.formatTime(this.duration);
        }
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    updatePlayerDisplay() {
        const track = this.tracks[this.currentTrack];
        const trackTitle = document.querySelector('.track-title');
        const trackArtist = document.querySelector('.track-artist');
        const nowPlayingImg = document.querySelector('.now-playing-img');
        
        if (trackTitle) trackTitle.textContent = track.title;
        if (trackArtist) trackArtist.textContent = track.artist;
        if (nowPlayingImg) nowPlayingImg.src = track.image;
    }

    showNotification(message) {
        // Create a simple notification
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #1DB954;
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: 500;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 2000);
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the player when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const player = new SpotifyPlayer();
    
    // Add some additional interactive features
    addHoverEffects();
    addKeyboardControls(player);
});

function addHoverEffects() {
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('.playlist-card, .track-item, .control-btn');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.transform = 'scale(1.02)';
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'scale(1)';
        });
    });
}

function addKeyboardControls(player) {
    document.addEventListener('keydown', (e) => {
        switch(e.code) {
            case 'Space':
                e.preventDefault();
                player.togglePlayPause();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                player.previousTrack();
                break;
            case 'ArrowRight':
                e.preventDefault();
                player.nextTrack();
                break;
            case 'ArrowUp':
                e.preventDefault();
                const volumeSlider = document.querySelector('.volume-range');
                if (volumeSlider) {
                    volumeSlider.value = Math.min(100, parseInt(volumeSlider.value) + 10);
                    player.setVolume(volumeSlider.value);
                }
                break;
            case 'ArrowDown':
                e.preventDefault();
                const volumeSliderDown = document.querySelector('.volume-range');
                if (volumeSliderDown) {
                    volumeSliderDown.value = Math.max(0, parseInt(volumeSliderDown.value) - 10);
                    player.setVolume(volumeSliderDown.value);
                }
                break;
        }
    });
}

// Add smooth scrolling for better UX
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Add loading states for better UX
function showLoadingState(element) {
    element.style.opacity = '0.6';
    element.style.pointerEvents = 'none';
}

function hideLoadingState(element) {
    element.style.opacity = '1';
    element.style.pointerEvents = 'auto';
}

// Simulate loading for playlist cards
document.addEventListener('DOMContentLoaded', () => {
    const playlistCards = document.querySelectorAll('.playlist-card');
    
    playlistCards.forEach((card, index) => {
        // Simulate loading delay
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        }, index * 100);
    });
});
