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
        // Content data structure
        this.contentData = {
            'chant-01': {
                title: '🎵 예수님을 사랑해요 (챈트)',
                content: this.getChant01Content()
            },
            'chant-02': {
                title: '🎵 하나님께 감사해요 (챈트)',
                content: this.getChant02Content()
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

    // Content generation methods
    getChant01Content() {
        return `
            <div class="chant-content">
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

    getChant02Content() {
        return `
            <div class="chant-content">
                <h3>📝 가사</h3>
                <div class="lyrics">
                    <div class="verse">
                        <h4>1절</h4>
                        <p>하나님께 감사해요 (감사해요)<br>
                        하나님께 감사해요 (감사해요)<br>
                        하나님께 감사해요 (감사해요)<br>
                        하나님께 감사해요</p>
                    </div>
                    <div class="verse">
                        <h4>2절</h4>
                        <p>맛있는 음식 감사해요 (감사해요)<br>
                        예쁜 꽃들 감사해요 (감사해요)<br>
                        친구들도 감사해요 (감사해요)<br>
                        하나님께 감사해요</p>
                    </div>
                </div>
                
                <h3>🎼 멜로디</h3>
                <p>4음계 멜로디 (도-레-미-솔)<br>
                감사하는 마음을 표현하는 밝은 곡조<br>
                중간 템포로 부드럽게</p>
                
                <h3>🎯 교육 목표</h3>
                <ul>
                    <li>감사하는 마음 기르기</li>
                    <li>주변의 아름다운 것들 발견하기</li>
                    <li>하나님의 선물에 대한 인식</li>
                </ul>
                
                <button class="btn-primary audio-play" data-audio="chant-02">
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
                </ul>
                
                <h3>📚 Vocabulary</h3>
                <div class="vocabulary">
                    <h4>Basic Words:</h4>
                    <p>God, love, thank you, beautiful, good</p>
                    
                    <h4>Creation Words:</h4>
                    <p>light, sky, earth, water, sun, moon, stars, trees, flowers, animals</p>
                    
                    <h4>Colors:</h4>
                    <p>red, blue, green, yellow, white, black</p>
                </div>
                
                <h3>🎵 English Songs</h3>
                <div class="song">
                    <h4>Song 1: "God Made Everything"</h4>
                    <p>God made the sun, God made the moon<br>
                    God made the stars that shine so bright<br>
                    God made the trees, God made the flowers<br>
                    God made everything so right!</p>
                </div>
                
                <h3>🎯 Activities</h3>
                <ul>
                    <li>Word matching game</li>
                    <li>Color identification</li>
                    <li>Animal sound game</li>
                </ul>
            </div>
        `;
    }

    getEnglishActivity01Content() {
        return `
            <div class="english-activity-content">
                <h3>🎯 Fun Activities</h3>
                
                <div class="activity-item">
                    <h5>1. English Color Hunt</h5>
                    <p>Find objects of different colors and say their names in English</p>
                </div>
                
                <div class="activity-item">
                    <h5>2. English Animal Dance</h5>
                    <p>Move like different animals while saying their English names</p>
                </div>
                
                <div class="activity-item">
                    <h5>3. English Word Matching</h5>
                    <p>Match pictures with English words</p>
                </div>
                
                <h3>💡 Tips for Success</h3>
                <ul>
                    <li>Keep it fun and playful</li>
                    <li>Use lots of repetition</li>
                    <li>Praise and encourage</li>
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
