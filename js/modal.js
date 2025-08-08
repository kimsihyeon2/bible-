// Modal Management
class ModalManager {
    constructor() {
        this.modal = document.getElementById('modal');
        this.modalTitle = document.getElementById('modal-title');
        this.modalBody = document.getElementById('modal-body');
        this.currentContent = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadContentData();
    }

    setupEventListeners() {
        // Close modal on backdrop click
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });

        // Close modal on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.closeModal();
            }
        });
    }

    loadContentData() {
        // Get current month name
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                       'July', 'August', 'September', 'October', 'November', 'December'];
        const currentMonth = months[new Date().getMonth()];
        
        // Content data structure
        this.contentData = {
            'chant-01': {
                title: `🎵 ${currentMonth} 챈트`,
                content: this.getChant01Content()
            },
            'sermon-01': {
                title: '📖 하나님께서 만드신 아름다운 세상',
                content: this.getSermon01Content()
            },
            'activity-01': {
                title: '🎨 창조 이야기 활동',
                content: this.getActivity01Content()
            },
            'week-01-review': {
                title: '📚 1주차 복습 자료',
                content: this.getWeek01ReviewContent()
            },
            'parent-guide-01': {
                title: '👨‍👩‍👧‍👦 신앙 교육 가이드',
                content: this.getParentGuide01Content()
            },
            'lesson-01': {
                title: '🌍 God\'s Beautiful Creation',
                content: this.getLesson01Content()
            },
            'english-activity-01': {
                title: '🎯 Fun with God\'s Creation',
                content: this.getEnglishActivity01Content()
            },
            'checklist': {
                title: '✅ 종합 체크리스트',
                content: this.getChecklistContent()
            }
        };
    }

    openModal(contentId) {
        const content = this.contentData[contentId];
        if (!content) {
            console.error('Content not found:', contentId);
            return;
        }

        this.modalTitle.textContent = content.title;
        this.modalBody.innerHTML = content.content;
        this.currentContent = contentId;

        // Show modal with animation
        this.modal.classList.add('active');
        
        // Animate modal content
        gsap.fromTo(this.modal.querySelector('.modal-content'),
            {
                opacity: 0,
                scale: 0.8,
                y: -50
            },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.4,
                ease: "back.out(1.7)"
            }
        );

        // Add interactive elements
        this.setupModalInteractions();
    }

    closeModal() {
        // Stop any playing videos when modal closes
        const videos = this.modalBody.querySelectorAll('video');
        videos.forEach(video => {
            if (!video.paused) {
                video.pause();
                video.currentTime = 0;
            }
        });

        gsap.to(this.modal.querySelector('.modal-content'), {
            opacity: 0,
            scale: 0.8,
            y: -50,
            duration: 0.3,
            ease: "power2.in",
            onComplete: () => {
                this.modal.classList.remove('active');
                this.currentContent = null;
            }
        });
    }

    setupModalInteractions() {
        // Add click handlers for interactive elements
        const interactiveElements = this.modalBody.querySelectorAll('.interactive-element');
        interactiveElements.forEach(element => {
            element.addEventListener('click', (e) => {
                this.handleInteractiveClick(e);
            });
        });

        // Add audio play buttons
        const audioButtons = this.modalBody.querySelectorAll('.audio-play');
        audioButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleAudioPlay(e);
            });
        });

        // Add video player functionality
        this.setupVideoPlayer();
    }

    handleInteractiveClick(e) {
        const element = e.currentTarget;
        element.classList.add('active');
        
        // Add success animation
        gsap.to(element, {
            scale: 1.1,
            duration: 0.2,
            ease: "power2.out",
            yoyo: true,
            repeat: 1,
            onComplete: () => {
                element.classList.remove('active');
            }
        });
    }

    handleAudioPlay(e) {
        const button = e.currentTarget;
        const audioId = button.dataset.audio;
        
        // Show audio player
        if (window.audioPlayer) {
            window.audioPlayer.playAudio(audioId);
        }
    }

    setupVideoPlayer() {
        // Add video play buttons
        const videoPlayButtons = this.modalBody.querySelectorAll('.video-play');
        videoPlayButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleVideoPlay(e);
            });
        });

        // Add video fullscreen buttons
        const videoFullscreenButtons = this.modalBody.querySelectorAll('.video-fullscreen');
        videoFullscreenButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleVideoFullscreen(e);
            });
        });

        // Update video sources using video manager
        if (window.videoManager) {
            window.videoManager.updateChantVideos();
        }

        // Auto-play video when modal opens (for chants)
        const video = this.modalBody.querySelector('.chant-video');
        if (video && this.currentContent && this.currentContent.includes('chant')) {
            // Add a small delay to ensure modal is fully visible
            setTimeout(() => {
                this.autoPlayVideo(video);
            }, 500);
        }
    }

    handleVideoPlay(e) {
        const button = e.currentTarget;
        const videoId = button.dataset.video;
        const video = this.modalBody.querySelector(`#${videoId}`);
        
        if (video) {
            if (video.paused) {
                video.play();
                button.innerHTML = '<i class="fas fa-pause"></i> 영상 일시정지';
            } else {
                video.pause();
                button.innerHTML = '<i class="fas fa-play"></i> 영상 재생';
            }
        }
    }

    handleVideoFullscreen(e) {
        const button = e.currentTarget;
        const videoId = button.dataset.video;
        const video = this.modalBody.querySelector(`#${videoId}`);
        
        if (video) {
            if (video.requestFullscreen) {
                video.requestFullscreen();
            } else if (video.webkitRequestFullscreen) {
                video.webkitRequestFullscreen();
            } else if (video.msRequestFullscreen) {
                video.msRequestFullscreen();
            }
        }
    }

    autoPlayVideo(video) {
        // Use video manager to play video with error handling
        if (window.videoManager) {
            window.videoManager.playVideo(video);
        } else {
            // Fallback to direct play
            const playPromise = video.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    console.log('Video autoplay started');
                }).catch(error => {
                    console.log('Video autoplay prevented:', error);
                    this.showVideoAutoplayMessage();
                });
            }
        }
    }

    showVideoAutoplayMessage() {
        const videoContainer = this.modalBody.querySelector('.video-container');
        if (videoContainer) {
            const message = document.createElement('div');
            message.className = 'video-autoplay-message';
            message.innerHTML = `
                <p>🎬 영상을 재생하려면 "영상 재생" 버튼을 클릭하세요!</p>
            `;
            videoContainer.appendChild(message);
            
            // Remove message after 5 seconds
            setTimeout(() => {
                if (message.parentNode) {
                    message.parentNode.removeChild(message);
                }
            }, 5000);
        }
    }

    // Content generation methods
    getChant01Content() {
        return `
            <div class="chant-content">
                <h3>🎬 이번 달 챈트 영상</h3>
                <div class="video-container">
                    <video id="chant-video" controls preload="metadata" class="chant-video">
                        <source src="worship/video/KakaoTalk_20250803_161201440.mp4" type="video/mp4">
                        <p>브라우저가 비디오를 지원하지 않습니다.</p>
                    </video>
                    <div class="video-controls">
                        <button class="btn-secondary video-play" data-video="chant-video">
                            <i class="fas fa-play"></i> 영상 재생
                        </button>
                        <button class="btn-secondary video-fullscreen" data-video="chant-video">
                            <i class="fas fa-expand"></i> 전체화면
                        </button>
                    </div>
                </div>
                
                <h3>📝 가사</h3>
                <div class="lyrics">
                    <div class="verse">
                        <h4>1절</h4>
                        <p>예수님을 사랑해요 (사랑해요)<br>
                        예수님을 사랑해요 (사랑해요)<br>
                        예수님을 사랑해요 (사랑해요)<br>
                        예수님을 사랑해요</p>
                    </div>
                    <div class="verse">
                        <h4>2절</h4>
                        <p>하나님이 우리를 사랑해요 (사랑해요)<br>
                        하나님이 우리를 사랑해요 (사랑해요)<br>
                        하나님이 우리를 사랑해요 (사랑해요)<br>
                        하나님이 우리를 사랑해요</p>
                    </div>
                </div>
                
                <h3>🎼 멜로디</h3>
                <p>간단한 3음계 멜로디 (도-미-솔)<br>
                반복적인 리듬으로 구성<br>
                아이들이 쉽게 따라할 수 있는 템포</p>
                
                <h3>🎯 교육 목표</h3>
                <ul>
                    <li>하나님과 예수님에 대한 사랑 표현하기</li>
                    <li>음악을 통한 신앙 감정 표현</li>
                    <li>언어 발달 촉진</li>
                </ul>
                
                <h3>💡 활동 방법</h3>
                <div class="activity-methods">
                    <div class="method">
                        <h5>0-2세</h5>
                        <p>부모가 부르는 것을 듣고 따라하기</p>
                    </div>
                    <div class="method">
                        <h5>3-4세</h5>
                        <p>가사와 동작을 함께 하기</p>
                    </div>
                    <div class="method">
                        <h5>동작</h5>
                        <p>"사랑해요" 할 때 가슴에 손을 얹기</p>
                    </div>
                </div>
                
                <button class="btn-primary audio-play" data-audio="chant-01">
                    <i class="fas fa-play"></i> 챈트 듣기
                </button>
            </div>
        `;
    }



    getSermon01Content() {
        return `
            <div class="sermon-content">
                <h3>📖 성경 구절</h3>
                <p class="highlight">창세기 1:1 - "태초에 하나님이 천지를 창조하시니라"</p>
                
                <h3>🎯 설교 목표</h3>
                <ul>
                    <li>하나님이 세상을 만드셨다는 것을 알기</li>
                    <li>하나님의 창조물을 사랑하는 마음 기르기</li>
                    <li>감사하는 마음 표현하기</li>
                </ul>
                
                <h3>📚 이야기 내용</h3>
                <div class="story-content">
                    <p>아주 오래전에, 아무것도 없었어요. 어둡고 조용했어요. 그런데 하나님께서 "빛이 있으라"고 말씀하시자, 세상에 빛이 생겼어요!</p>
                    
                    <p>하나님께서는 하늘과 땅, 바다를 만드셨어요. 그리고 예쁜 꽃들과 나무들, 동물들도 만드셨어요. 마지막으로 사람도 만드셨어요.</p>
                    
                    <p>하나님께서 만드신 모든 것이 아름답고 좋았어요. 우리가 사는 세상은 하나님께서 우리를 위해 만드신 선물이에요!</p>
                </div>
                
                <h3>💭 질문</h3>
                <ul>
                    <li>하나님께서 만드신 것 중에 무엇이 가장 예쁘니?</li>
                    <li>우리가 하나님께 감사해야 할 것은 무엇이 있을까?</li>
                    <li>우리도 하나님의 창조물을 어떻게 보호할 수 있을까?</li>
                </ul>
                
                <h3>🙏 기도</h3>
                <p class="highlight">"하나님 아버지, 아름다운 세상을 만들어 주셔서 감사해요. 우리가 하나님의 선물을 소중히 여기고 보호할 수 있도록 도와주세요. 아멘."</p>
            </div>
        `;
    }

    getActivity01Content() {
        return `
            <div class="activity-content">
                <h3>🎨 활동 목록</h3>
                
                <div class="activity-item">
                    <h5>1. 창조 순서 맞추기</h5>
                    <div class="materials">
                        <h6>준비물:</h6>
                        <ul>
                            <li>창조 순서 카드 (빛, 하늘, 땅, 식물, 동물, 사람)</li>
                            <li>자석판 또는 벨크로</li>
                        </ul>
                    </div>
                    <p>아이들이 창조 순서에 맞게 카드를 붙이는 활동</p>
                </div>
                
                <div class="activity-item">
                    <h5>2. 나만의 창조물 그리기</h5>
                    <div class="materials">
                        <h6>준비물:</h6>
                        <ul>
                            <li>색종이, 크레파스</li>
                            <li>그림 도안</li>
                        </ul>
                    </div>
                    <p>하나님이 만드신 것을 그려보는 활동</p>
                </div>
                
                <div class="activity-item">
                    <h5>3. 동물 소리 놀이</h5>
                    <div class="materials">
                        <h6>준비물:</h6>
                        <ul>
                            <li>동물 카드</li>
                            <li>동물 소리 음성</li>
                        </ul>
                    </div>
                    <p>동물 소리를 듣고 맞추는 놀이</p>
                </div>
                
                <h3>💡 부모님 팁</h3>
                <ul>
                    <li>아이의 눈높이에 맞춰 설명하기</li>
                    <li>긍정적인 격려 많이 하기</li>
                    <li>아이의 창의성 존중하기</li>
                </ul>
            </div>
        `;
    }

    getWeek01ReviewContent() {
        return `
            <div class="review-content">
                <h3>📚 복습 목표</h3>
                <ul>
                    <li>하나님이 세상을 만드셨다는 것을 기억하기</li>
                    <li>감사하는 마음 표현하기</li>
                    <li>창조 이야기를 가족과 나누기</li>
                </ul>
                
                <h3>🏠 가정 활동</h3>
                <div class="home-activities">
                    <div class="activity-item">
                        <h5>그림 그리기</h5>
                        <p>하나님이 만드신 것을 그려보세요</p>
                    </div>
                    <div class="activity-item">
                        <h5>감사 나무 만들기</h5>
                        <p>감사한 것들을 나뭇잎에 그려 붙이기</p>
                    </div>
                    <div class="activity-item">
                        <h5>동작 놀이</h5>
                        <p>동물 동작을 따라하며 놀기</p>
                    </div>
                </div>
                
                <h3>🙏 기도</h3>
                <p class="highlight">"하나님 아버지, 오늘도 하나님의 아름다운 세상에서 살 수 있어서 감사해요. 우리 가족이 하나님을 더욱 사랑하게 해주세요. 아멘."</p>
            </div>
        `;
    }

    getParentGuide01Content() {
        return `
            <div class="parent-guide-content">
                <h3>👨‍👩‍👧‍👦 연령별 발달 특징</h3>
                
                <div class="age-group">
                    <h4>0-2세</h4>
                    <ul>
                        <li>부모의 목소리와 표정에 반응</li>
                        <li>간단한 단어와 동작 따라하기</li>
                        <li>반복적인 활동 선호</li>
                    </ul>
                </div>
                
                <div class="age-group">
                    <h4>3-4세</h4>
                    <ul>
                        <li>호기심이 많고 질문을 많이 함</li>
                        <li>상상력이 풍부하고 창의적</li>
                        <li>친구들과의 상호작용 증가</li>
                    </ul>
                </div>
                
                <h3>🏠 가정에서의 신앙 교육 방법</h3>
                <ul>
                    <li>매일 기도하기</li>
                    <li>자연스러운 신앙 대화하기</li>
                    <li>가족 신앙 활동 참여하기</li>
                </ul>
                
                <h3>💡 효과적인 교육 팁</h3>
                <ul>
                    <li>아이의 눈높이에 맞춰 설명하기</li>
                    <li>긍정적인 격려 많이 하기</li>
                    <li>일상생활에서 신앙 연결하기</li>
                </ul>
            </div>
        `;
    }

    getLesson01Content() {
        return `
            <div class="english-lesson-content">
                <h3>🌍 Learning Objectives</h3>
                <ul>
                    <li>Learn basic English words about creation</li>
                    <li>Practice simple English phrases</li>
                    <li>Sing English songs about God's creation</li>
                    <li>Interactive storytelling and games</li>
                </ul>
                
                <h3>📚 Interactive Vocabulary</h3>
                <div class="vocabulary-game">
                    <h4>🎯 Click to Learn Words:</h4>
                    <div class="word-cards">
                        <div class="word-card interactive-element" data-word="God">
                            <span class="word">God</span>
                            <span class="meaning">하나님</span>
                        </div>
                        <div class="word-card interactive-element" data-word="light">
                            <span class="word">Light</span>
                            <span class="meaning">빛</span>
                        </div>
                        <div class="word-card interactive-element" data-word="sky">
                            <span class="word">Sky</span>
                            <span class="meaning">하늘</span>
                        </div>
                        <div class="word-card interactive-element" data-word="earth">
                            <span class="word">Earth</span>
                            <span class="meaning">땅</span>
                        </div>
                        <div class="word-card interactive-element" data-word="sun">
                            <span class="word">Sun</span>
                            <span class="meaning">태양</span>
                        </div>
                        <div class="word-card interactive-element" data-word="moon">
                            <span class="word">Moon</span>
                            <span class="meaning">달</span>
                        </div>
                        <div class="word-card interactive-element" data-word="stars">
                            <span class="word">Stars</span>
                            <span class="meaning">별들</span>
                        </div>
                        <div class="word-card interactive-element" data-word="trees">
                            <span class="word">Trees</span>
                            <span class="meaning">나무들</span>
                        </div>
                        <div class="word-card interactive-element" data-word="flowers">
                            <span class="word">Flowers</span>
                            <span class="meaning">꽃들</span>
                        </div>
                        <div class="word-card interactive-element" data-word="animals">
                            <span class="word">Animals</span>
                            <span class="meaning">동물들</span>
                        </div>
                    </div>
                </div>
                
                <h3>🎵 Interactive Songs</h3>
                <div class="song-section">
                    <div class="song interactive-element" data-song="creation-song">
                        <h4>🎤 "God Made Everything" (Click to Sing!)</h4>
                        <div class="song-lyrics">
                            <p class="lyric-line">God made the sun, God made the moon</p>
                            <p class="lyric-line">God made the stars that shine so bright</p>
                            <p class="lyric-line">God made the trees, God made the flowers</p>
                            <p class="lyric-line">God made everything so right!</p>
                        </div>
                        <button class="btn-secondary audio-play" data-audio="creation-song">
                            <i class="fas fa-play"></i> Sing Along!
                        </button>
                    </div>
                    
                    <div class="song interactive-element" data-song="thank-you-song">
                        <h4>🎤 "Thank You, God" (Click to Sing!)</h4>
                        <div class="song-lyrics">
                            <p class="lyric-line">Thank you, God, for the beautiful world</p>
                            <p class="lyric-line">Thank you, God, for the sky so blue</p>
                            <p class="lyric-line">Thank you, God, for the flowers and trees</p>
                            <p class="lyric-line">Thank you, God, for me and you!</p>
                        </div>
                        <button class="btn-secondary audio-play" data-audio="thank-you-song">
                            <i class="fas fa-play"></i> Sing Along!
                        </button>
                    </div>
                </div>
                
                <h3>📖 Interactive Story</h3>
                <div class="story-section">
                    <div class="story-card interactive-element" data-story="creation-story">
                        <h4>📚 "God's Beautiful Creation" (Click to Read!)</h4>
                        <div class="story-content">
                            <p class="story-line">Once upon a time, there was nothing but darkness...</p>
                            <p class="story-line">Then God said, "Let there be light!" And there was light!</p>
                            <p class="story-line">God made the sky and the earth, the sun and the moon...</p>
                            <p class="story-line">God made beautiful trees and colorful flowers...</p>
                            <p class="story-line">God made all the animals - big and small...</p>
                            <p class="story-line">And finally, God made people to take care of His creation!</p>
                        </div>
                        <button class="btn-secondary" onclick="startStoryReading()">
                            <i class="fas fa-book-open"></i> Read Story
                        </button>
                    </div>
                </div>
                
                <h3>🎮 Fun Games</h3>
                <div class="games-section">
                    <div class="game-card interactive-element" data-game="word-match">
                        <h4>🎯 Word Matching Game</h4>
                        <p>Match English words with their meanings!</p>
                        <button class="btn-primary" onclick="startWordMatchingGame()">
                            <i class="fas fa-puzzle-piece"></i> Start Game
                        </button>
                    </div>
                    
                    <div class="game-card interactive-element" data-game="creation-order">
                        <h4>🎯 Creation Order Game</h4>
                        <p>Put God's creation in the right order!</p>
                        <button class="btn-primary" onclick="startCreationOrderGame()">
                            <i class="fas fa-sort"></i> Start Game
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    getEnglishActivity01Content() {
        return `
            <div class="english-activity-content">
                <h3>🎯 Interactive English Activities</h3>
                
                <div class="activity-section">
                    <h4>🎨 Interactive Color Hunt</h4>
                    <div class="color-hunt-game interactive-element" data-game="color-hunt">
                        <p>Click on the colors you see around you!</p>
                        <div class="color-buttons">
                            <button class="color-btn" data-color="red" style="background-color: #ff6b6b;">Red</button>
                            <button class="color-btn" data-color="blue" style="background-color: #4ecdc4;">Blue</button>
                            <button class="color-btn" data-color="green" style="background-color: #45b7d1;">Green</button>
                            <button class="color-btn" data-color="yellow" style="background-color: #f9ca24;">Yellow</button>
                            <button class="color-btn" data-color="purple" style="background-color: #a55eea;">Purple</button>
                            <button class="color-btn" data-color="orange" style="background-color: #fd79a8;">Orange</button>
                        </div>
                        <p class="color-instruction">Say: "I see something [color]!"</p>
                    </div>
                </div>
                
                <div class="activity-section">
                    <h4>🐾 Animal Action Game</h4>
                    <div class="animal-game interactive-element" data-game="animal-actions">
                        <p>Click on animals and do their actions!</p>
                        <div class="animal-buttons">
                            <button class="animal-btn" data-animal="bird">🐦 Bird (Flap wings!)</button>
                            <button class="animal-btn" data-animal="fish">🐠 Fish (Swim!)</button>
                            <button class="animal-btn" data-animal="lion">🦁 Lion (Roar!)</button>
                            <button class="animal-btn" data-animal="elephant">🐘 Elephant (Stomp!)</button>
                            <button class="animal-btn" data-animal="butterfly">🦋 Butterfly (Fly!)</button>
                            <button class="animal-btn" data-animal="frog">🐸 Frog (Jump!)</button>
                        </div>
                        <p class="animal-instruction">Say: "I am a [animal]!"</p>
                    </div>
                </div>
                
                <div class="activity-section">
                    <h4>🎵 Sing & Dance</h4>
                    <div class="sing-dance-section">
                        <div class="dance-song interactive-element" data-song="creation-dance">
                            <h5>🎤 "God's Creation Dance"</h5>
                            <div class="dance-lyrics">
                                <p>🎵 God made the sun (make circle with arms)</p>
                                <p>🎵 God made the moon (make crescent shape)</p>
                                <p>🎵 God made the stars (twinkle fingers)</p>
                                <p>🎵 God made the trees (grow tall)</p>
                                <p>🎵 God made the flowers (bloom like flowers)</p>
                                <p>🎵 God made everything good!</p>
                            </div>
                            <button class="btn-primary audio-play" data-audio="creation-dance">
                                <i class="fas fa-music"></i> Sing & Dance!
                            </button>
                        </div>
                    </div>
                </div>
                
                <div class="activity-section">
                    <h4>🎮 Word Building Game</h4>
                    <div class="word-building-game interactive-element" data-game="word-building">
                        <p>Build words about God's creation!</p>
                        <div class="word-parts">
                            <div class="word-part" data-part="God">God</div>
                            <div class="word-part" data-part="made">made</div>
                            <div class="word-part" data-part="the">the</div>
                            <div class="word-part" data-part="sun">sun</div>
                            <div class="word-part" data-part="moon">moon</div>
                            <div class="word-part" data-part="stars">stars</div>
                            <div class="word-part" data-part="trees">trees</div>
                            <div class="word-part" data-part="flowers">flowers</div>
                        </div>
                        <div class="sentence-builder">
                            <p>Build a sentence: <span id="current-sentence">Click words to build!</span></p>
                            <button class="btn-secondary" onclick="clearSentence()">Clear</button>
                        </div>
                    </div>
                </div>
                
                <h3>💡 Learning Tips</h3>
                <ul>
                    <li>🎯 Keep it fun and playful</li>
                    <li>🔄 Use lots of repetition</li>
                    <li>👏 Praise and encourage</li>
                    <li>🎨 Use actions and movements</li>
                    <li>🎵 Sing and dance together</li>
                </ul>
            </div>
        `;
    }

    getChecklistContent() {
        return `
            <div class="checklist-content">
                <h3>✅ 주간 준비사항</h3>
                <ul>
                    <li>📚 학습 자료 준비</li>
                    <li>🎨 활동 재료 준비</li>
                    <li>🎵 음악 및 오디오 준비</li>
                    <li>📋 수업 계획 세우기</li>
                </ul>
                
                <h3>📅 일일 업무</h3>
                <ul>
                    <li>🌅 출석 확인</li>
                    <li>📖 성경 이야기</li>
                    <li>🎵 찬양 및 챈트</li>
                    <li>🎨 활동 및 놀이</li>
                    <li>🙏 기도 시간</li>
                </ul>
                
                <h3>📊 학습 진도</h3>
                <ul>
                    <li>✅ 성경 이야기 이해도</li>
                    <li>✅ 찬양 참여도</li>
                    <li>✅ 활동 참여도</li>
                    <li>✅ 언어 발달</li>
                </ul>
                
                <h3>🎯 월간 목표</h3>
                <ul>
                    <li>하나님에 대한 기본 개념 이해</li>
                    <li>간단한 기도 습관 형성</li>
                    <li>친구들과의 상호작용 증진</li>
                    <li>언어 및 인지 발달 촉진</li>
                </ul>
            </div>
        `;
    }
}

// Global modal functions
window.openModal = function(contentId) {
    if (window.modalManager) {
        window.modalManager.openModal(contentId);
    }
};

window.closeModal = function() {
    if (window.modalManager) {
        window.modalManager.closeModal();
    }
};

// Initialize modal manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.modalManager = new ModalManager();
});
