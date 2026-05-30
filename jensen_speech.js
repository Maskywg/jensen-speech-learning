/* jensen_speech.js - Interactive Learning Application Logic */

// ==========================================
// 1. Core Learning Data Structure
// ==========================================
const patternsData = [
    {
        id: 1,
        formula: "I don't know how to... except for I hope...",
        meaning: "我不知道該如何...，除了希望...",
        theme: "痛苦磨難",
        explanation: "黃仁勳在史丹佛演講中勉勵學生時使用的獨特「雙重否定與逆境祝願」句型，用來強調只有經歷逆境才能學會特定的人生道理，具有極強的情感感染力。",
        illustration: "assets/images/resilience_mountain.png",
        examples: {
            original: {
                en: "I don't know how to teach it to you except for I hope suffering happens to you.",
                zh: "我不知道該如何教你們，除了希望痛苦發生在你們身上。"
            },
            practice1: {
                en: "I don't know how to encourage him except for I hope he overcomes this challenge.",
                zh: "我不知道該如何鼓勵他，除了希望他能克服這個挑戰。"
            },
            practice2: {
                en: "I don't know how to make you understand except for I hope you experience it yourself.",
                zh: "我不知道該如何讓你明白，除了希望你親自去體驗它。"
            }
        },
        // Quiz words generated from practice1
        quizWords: ["except", "I", "how", "overcomes", "him", "hope", "don't", "to", "for", "he", "know", "challenge", "encourage", "this"],
        quizAnswer: "I don't know how to encourage him except for I hope he overcomes this challenge",
        quizTranslation: "我不知道該如何鼓勵他，除了希望他能克服這個挑戰。",
        inspirationSample: {
            en: "I don't know how to build character in you except for I hope you experience setbacks.",
            zh: "我不知道該如何培養你的性格，除了希望你經歷挫折。"
        }
    },
    {
        id: 2,
        formula: "One of my great advantages is that...",
        meaning: "我最巨大的優勢之一是...",
        theme: "韌性思維",
        explanation: "用於簡潔、有力地表達個人或企業的核心競爭力。`is that` 後面接完整子句（主詞 + 動詞）作為主詞補語，讓陳述顯得清晰又有架構感。",
        illustration: "assets/images/jensen_inspired_speech.png",
        examples: {
            original: {
                en: "One of my great advantages is that I have very low expectations.",
                zh: "我最巨大的優勢之一就是我的期望值非常低（因而能維持高韌性）。"
            },
            practice1: {
                en: "One of his best traits is that he always keeps learning.",
                zh: "他最好的特質之一是他總是保持學習。"
            },
            practice2: {
                en: "One of our team's strength is that we communicate effectively.",
                zh: "我們團隊的優勢之一是我們溝通非常高效。"
            }
        },
        quizWords: ["he", "always", "traits", "is", "keeps", "best", "that", "One", "learning", "his", "of"],
        quizAnswer: "One of his best traits is that he always keeps learning",
        quizTranslation: "他最好的特質之一是他總是保持學習。",
        inspirationSample: {
            en: "One of the key factors to success is that you must remain resilient.",
            zh: "成功的關鍵因素之一是，你必須保持韌性。"
        }
    },
    {
        id: 3,
        formula: "Greatness comes from..., and it isn't formed out of... it's formed out of...",
        meaning: "偉大源於...，它並非由...塑造，而是由...塑造的",
        theme: "韌性思維",
        explanation: "這是一個高度結構化且富有哲理的平行對比句型，適合用於演講或論述，強烈說明事物的真實本質與來源，用「不是 A 而是 B」形成鮮明對比。",
        illustration: "assets/images/resilience_mountain.png",
        examples: {
            original: {
                en: "Greatness comes from character, and character isn't formed out of smart people, it's formed out of people who suffered.",
                zh: "偉大源於性格，而性格並非由聰明人塑造，而是由受過苦難的人塑造。"
            },
            practice1: {
                en: "Wisdom comes from experience, and experience isn't formed out of books, it's formed out of mistakes.",
                zh: "智慧源自經驗，而經驗並非由書本塑造成的，而是由錯誤塑造的。"
            },
            practice2: {
                en: "Trust comes from consistency, and consistency isn't formed out of words, it's formed out of actions.",
                zh: "信任源自一致性，而一致性並非由言語塑造成的，而是由行動塑造的。"
            }
        },
        quizWords: ["experience", "Wisdom", "from", "books", "out", "isn't", "formed", "comes", "and", "of", "mistakes", "it's", "formed", "out", "of", "experience"],
        quizAnswer: "Wisdom comes from experience and experience isn't formed out of books it's formed out of mistakes",
        quizTranslation: "智慧源自經驗，而經驗並非由書本塑造成的，而是由錯誤塑造的。",
        inspirationSample: {
            en: "Success comes from persistence, and persistence isn't formed out of ease, it's formed out of struggles.",
            zh: "成功源於堅持，而堅持並非誕生於安逸，而是塑造於掙扎中。"
        }
    },
    {
        id: 4,
        formula: "To this day, I trick my brain into thinking...",
        meaning: "直到今天，我依然欺騙我的大腦去想...",
        theme: "行動意志",
        explanation: "`trick someone into doing/thinking something` 意思是「欺騙/引導某人做或想某事」。黃仁勳藉此說明如何克服對未知與極端困難任務的恐懼，在心理上先將任務簡單化以跨出第一步。",
        illustration: "assets/images/running_forward.png",
        examples: {
            original: {
                en: "To this day, I trick my brain into thinking: how hard can it be?",
                zh: "直到今天，我依然欺騙我的大腦去想：這能有多難？"
            },
            practice1: {
                en: "She tricks her mind into believing that exercise is a form of play.",
                zh: "她欺騙自己的心靈，讓自己相信運動是一種遊戲。"
            },
            practice2: {
                en: "They trick their brains into seeing challenges as opportunities.",
                zh: "他們欺騙自己的大腦，將挑戰視為新機遇。"
            }
        },
        quizWords: ["tricks", "play", "believing", "into", "She", "that", "exercise", "mind", "is", "a", "form", "of", "her"],
        quizAnswer: "She tricks her mind into believing that exercise is a form of play",
        quizTranslation: "她欺騙自己的心靈，讓自己相信運動是一種遊戲。",
        inspirationSample: {
            en: "To this day, he tricks his brain into thinking that failure is just a game.",
            zh: "直到今天，他依然欺騙大腦去認為失敗只是一場遊戲。"
        }
    },
    {
        id: 5,
        formula: "Either way,...",
        meaning: "無論如何 / 無論哪種情況...",
        theme: "行動意志",
        explanation: "用於簡明地總結兩種截然不同甚至相反的情況，並指出不論發生哪一種，最終的結論、結果或行動都保持不變，展現決策者的堅定魄力。",
        illustration: "assets/images/running_forward.png",
        examples: {
            original: {
                en: "Either way, we would be out of business. So, either way, run.",
                zh: "無論如何，我們都會倒閉。所以，無論如何，奔跑吧。"
            },
            practice1: {
                en: "We can take the bus or walk. Either way, we will get there in time.",
                zh: "我們可以搭公車或走路，無論哪種方式我們都會及時抵達。"
            },
            practice2: {
                en: "The project might succeed or fail. Either way, we will learn a lot.",
                zh: "這個專案可能成功也可能失敗，但無論如何，我們都會學到很多。"
            }
        },
        quizWords: ["will", "in", "Either", "we", "time", "get", "there", "way"],
        quizAnswer: "Either way we will get there in time",
        quizTranslation: "無論哪種方式，我們都會及時抵達。",
        inspirationSample: {
            en: "They might agree or refuse. Either way, we must try.",
            zh: "他們可能會同意或拒絕。不論如何，我們都必須試一試。"
        }
    },
    {
        id: 6,
        formula: "You have no choice but to...",
        meaning: "你別無選擇，只能...",
        theme: "思維革新",
        explanation: "`have no choice but to + 原形動詞` 用於強調某個行動是當前形勢下唯一可行且必須採取的應對措施，語氣非常果斷，常在呼籲變革與引領趨勢時使用。",
        illustration: "assets/images/jensen_inspired_speech.png",
        examples: {
            original: {
                en: "You have no choice but to get engaged as quickly as you can.",
                zh: "你別無選擇，只能儘快參與其中（在AI革命的浪潮下）。"
            },
            practice1: {
                en: "We have no choice but to adapt to the new policy.",
                zh: "我們別無選擇，只能適應新的政策。"
            },
            practice2: {
                en: "He has no choice but to face his fears.",
                zh: "他別無選擇，只能直面他的恐懼。"
            }
        },
        quizWords: ["choice", "to", "We", "adapt", "policy", "no", "the", "have", "but", "to", "new"],
        quizAnswer: "We have no choice but to adapt to the new policy",
        quizTranslation: "我們別無選擇，只能適應新的政策。",
        inspirationSample: {
            en: "In the era of AI, we have no choice but to learn how to prompt.",
            zh: "在AI時代，我們別無選擇，只能學習如何進行提示工程。"
        }
    },
    {
        id: 7,
        formula: "Either you are... or you are...",
        meaning: "要麼你在...，要麼你在...",
        theme: "思維革新",
        explanation: "`Either A or B` 結構的極致口語應用。黃仁勳用這個強烈的二分法句型，來警醒聽眾在面對重大產業變革時不能停滯不前，必須隨時保持行動狀態。",
        illustration: "assets/images/running_forward.png",
        examples: {
            original: {
                en: "Either you're running for food, or you are running from becoming food.",
                zh: "你要麼是為了尋找食物而奔跑，要麼是為了避免成為食物而奔跑。"
            },
            practice1: {
                en: "Either you are moving forward or you are falling behind.",
                zh: "你若不是在前進，就是在落後。"
            },
            practice2: {
                en: "Either you are leading the change or you are being swept away by it.",
                zh: "你要麼是引導變革，要麼是被變革席捲而去。"
            }
        },
        quizWords: ["moving", "are", "behind", "or", "falling", "you", "forward", "you", "Either", "are"],
        quizAnswer: "Either you are moving forward or you are falling behind",
        quizTranslation: "你若不是在前進，就是在落後。",
        inspirationSample: {
            en: "Either you are creating the future or you are waiting for it to happen.",
            zh: "要麼你正在創造未來，要麼你正在等待它發生。"
        }
    },
    {
        id: 8,
        formula: "Instead of..., think of it as...",
        meaning: "與其...，不如將其視為...",
        theme: "信念追尋",
        explanation: "用於引導思維扭轉，讓人們從一個更正面、更宏觀的視角來重新定義眼前的繁瑣工作或巨大困難。`Instead of` 後面通常接動名詞 (V-ing) 或名詞。",
        illustration: "assets/images/jensen_inspired_speech.png",
        examples: {
            original: {
                en: "Instead of working for a living, think of it as your life's work.",
                zh: "與其為了生計而工作，不如將其視為你一生的事業。"
            },
            practice1: {
                en: "Instead of seeing failure as a setback, think of it as a stepping stone.",
                zh: "與其把失敗看作挫折，不如把它看作墊腳石。"
            },
            practice2: {
                en: "Instead of fearing changes, think of it as an exciting adventure.",
                zh: "與其害怕改變，不如把它看作一場刺激的冒險。"
            }
        },
        quizWords: ["setback", "seeing", "think", "failure", "stepping", "Instead", "as", "it", "a", "of", "as", "stone", "a", "of"],
        quizAnswer: "Instead of seeing failure as a setback think of it as a stepping stone",
        quizTranslation: "與其把失敗看作挫折，不如把它看作墊腳石。",
        inspirationSample: {
            en: "Instead of worrying about AI, think of it as a superpower tool.",
            zh: "與其擔心AI，不如將其視為一項超能力工具。"
        }
    }
];

// ==========================================
// 2. Global State Variable
// ==========================================
let currentPatternIndex = 0;
let selectedWords = [];
let speechRate = 0.9;
let selectedVoiceLang = 'en-US';

// ==========================================
// 3. Three.js 3D Dynamic Animated Background
// ==========================================
function initThreeJSBackground() {
    const container = document.getElementById('canvas-container');
    
    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Particle field parameters
    const particleCount = 650;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // HSL-derived warm palette for light-orange background
    // Deep Orange: rgb(230, 95, 43), Coral: rgb(255, 138, 80), Gold: rgb(255, 179, 0), Cream: rgb(255, 248, 242)
    const colorChoices = [
        new THREE.Color(0.90, 0.37, 0.17), // Deep orange
        new THREE.Color(1.00, 0.54, 0.31), // Coral
        new THREE.Color(1.00, 0.70, 0.00), // Gold
        new THREE.Color(1.00, 0.97, 0.95), // Warm cream
        new THREE.Color(1.00, 0.85, 0.70)  // Peach
    ];

    for (let i = 0; i < particleCount; i++) {
        // Spread particles across coordinate space
        positions[i * 3] = (Math.random() - 0.5) * 80;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 60;

        // Assign random warm colors
        const randomColor = colorChoices[Math.floor(Math.random() * colorChoices.length)];
        colors[i * 3] = randomColor.r;
        colors[i * 3 + 1] = randomColor.g;
        colors[i * 3 + 2] = randomColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom circular particle texture using canvas
    function createCircleTexture() {
        const size = 32;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        // Draw soft glowing radial gradient circle
        const grad = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.3, 'rgba(255,255,255,0.8)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);
        
        return new THREE.CanvasTexture(canvas);
    }

    // Material with transparent texture map and blending for light environments
    const material = new THREE.PointsMaterial({
        size: 0.6,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.75,
        map: createCircleTexture(),
        depthWrite: false
    });

    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    // Dynamic mouse parallax behavior
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    document.addEventListener('mousemove', (event) => {
        // Normalize mouse coordinates (-1 to 1)
        mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
        mouseY = -(event.clientY / window.innerHeight - 0.5) * 2;
    });

    // Resize listener
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Animation Loop
    const clock = new THREE.Clock();
    
    function animate() {
        requestAnimationFrame(animate);

        const delta = clock.getDelta();
        const time = clock.getElapsedTime();

        // Slow rotation of particles
        particleSystem.rotation.y = time * 0.02;
        particleSystem.rotation.x = time * 0.01;

        // Gentle floating up animation for particles
        const posAttr = geometry.attributes.position;
        for (let i = 0; i < particleCount; i++) {
            let y = posAttr.getY(i);
            y += delta * 1.5; // Rise up
            if (y > 40) y = -40; // Wrap around to bottom
            posAttr.setY(i, y);
        }
        posAttr.needsUpdate = true;

        // Smooth mouse camera lerp
        targetX += (mouseX * 8 - targetX) * 0.05;
        targetY += (mouseY * 8 - targetY) * 0.05;
        
        camera.position.x = targetX;
        camera.position.y = targetY;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }
    
    animate();
}

// ==========================================
// 4. Web Speech Synthesis TTS Controller
// ==========================================
function speakText(text) {
    if ('speechSynthesis' in window) {
        // Cancel active readings
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = selectedVoiceLang;
        utterance.rate = speechRate;
        
        // Pick an English voice based on language code
        const voices = window.speechSynthesis.getVoices();
        let targetVoice = null;
        
        if (selectedVoiceLang === 'en-GB') {
            // Find a British voice
            targetVoice = voices.find(v => v.lang.startsWith('en-GB') && v.name.includes('Google'));
            if (!targetVoice) targetVoice = voices.find(v => v.lang.startsWith('en-GB'));
        } else {
            // Default: Find a US voice
            targetVoice = voices.find(v => v.lang.startsWith('en-US') && v.name.includes('Google'));
            if (!targetVoice) targetVoice = voices.find(v => v.lang.startsWith('en-US'));
        }
        
        if (targetVoice) {
            utterance.voice = targetVoice;
        }
        
        window.speechSynthesis.speak(utterance);
    } else {
        alert("抱歉，您的瀏覽器不支援 Web Speech 音訊發音。");
    }
}

// Initial load voices triggers once browser API ready
if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        // Can be logged or updated if needed, standard browser setup
    };
}

// ==========================================
// 5. Interface State Manager
// ==========================================

// Build Sidebar Navigation list
function renderSidebar() {
    const listContainer = document.getElementById('patterns-list');
    listContainer.innerHTML = '';
    
    patternsData.forEach((pattern, index) => {
        const item = document.createElement('button');
        item.classList.add('pattern-nav-item');
        if (index === currentPatternIndex) {
            item.classList.add('active');
        }
        
        item.innerHTML = `
            <span class="nav-id">PATTERN #0${pattern.id}</span>
            <span class="nav-formula">${pattern.formula}</span>
            <span class="nav-meaning">${pattern.meaning}</span>
        `;
        
        item.addEventListener('click', () => {
            if (currentPatternIndex !== index) {
                // Remove active class from old item
                document.querySelector('.pattern-nav-item.active')?.classList.remove('active');
                // Set active class on new item
                item.classList.add('active');
                // Switch detail panel
                switchPattern(index);
            }
        });
        
        listContainer.appendChild(item);
    });
}

// Switch detail view and render appropriate data
function switchPattern(index) {
    currentPatternIndex = index;
    const data = patternsData[index];
    
    // 1. Text Details
    document.getElementById('detail-number').textContent = `Pattern #0${data.id}`;
    document.getElementById('detail-formula').textContent = data.formula;
    document.getElementById('detail-meaning').textContent = data.meaning;
    document.getElementById('detail-theme-tag').textContent = data.theme;
    document.getElementById('detail-explanation').textContent = data.explanation;
    
    // 2. Examples Content
    document.getElementById('original-text').textContent = data.examples.original.en;
    document.getElementById('original-zh').textContent = data.examples.original.zh;
    
    document.getElementById('practice-1-text').textContent = data.examples.practice1.en;
    document.getElementById('practice-1-zh').textContent = data.examples.practice1.zh;
    
    document.getElementById('practice-2-text').textContent = data.examples.practice2.en;
    document.getElementById('practice-2-zh').textContent = data.examples.practice2.zh;
    
    // 3. Hero Update & Illustration transition
    document.getElementById('visual-illustration').style.opacity = 0;
    setTimeout(() => {
        document.getElementById('visual-illustration').src = data.illustration;
        document.getElementById('visual-illustration').style.opacity = 1;
    }, 200);
    
    document.getElementById('featured-quote-en').textContent = `"${data.examples.original.en}"`;
    document.getElementById('featured-quote-zh').textContent = `「${data.examples.original.zh}」`;
    
    // 4. Reset Sandbox Areas
    document.getElementById('sandbox-textarea').value = '';
    document.getElementById('sandbox-compare-area').style.display = 'none';
    
    // Assemble structural prompts for sandbox help
    document.getElementById('sandbox-formula-structure').textContent = data.formula;
    document.getElementById('sandbox-sample-en').textContent = `"${data.inspirationSample.en}"`;
    document.getElementById('sandbox-sample-zh').textContent = `(${data.inspirationSample.zh})`;
    
    // 5. Initialize the Quiz Game
    initInteractiveQuiz();
}

// ==========================================
// 6. Interactive Game Engine (Scrambled Words)
// ==========================================
function initInteractiveQuiz() {
    const data = patternsData[currentPatternIndex];
    selectedWords = [];
    
    // Reset feedback display
    const feedback = document.getElementById('game-feedback-message');
    feedback.className = 'game-feedback';
    feedback.innerHTML = '';
    
    // Set Chinese prompt
    document.getElementById('game-chinese-prompt').textContent = `翻譯句子：${data.quizTranslation}`;
    
    // Generate scrambled word blocks
    const palette = document.getElementById('words-palette');
    palette.innerHTML = '';
    
    // Clone and shuffle quiz words
    const shuffledWords = [...data.quizWords].sort(() => Math.random() - 0.5);
    
    shuffledWords.forEach((word, idx) => {
        const wordTile = document.createElement('div');
        wordTile.classList.add('word-tile');
        wordTile.textContent = word;
        wordTile.dataset.word = word;
        wordTile.dataset.index = idx;
        
        wordTile.addEventListener('click', () => {
            if (!wordTile.classList.contains('used')) {
                // Mark as used in palette
                wordTile.classList.add('used');
                // Add to selected slot array
                addWordToSlots(word, wordTile);
            }
        });
        
        palette.appendChild(wordTile);
    });
    
    // Render slots container placeholder
    renderSlots();
}

// Renders currently assembled sentence in slots
function renderSlots() {
    const slotsContainer = document.getElementById('sentence-slots');
    slotsContainer.innerHTML = '';
    
    if (selectedWords.length === 0) {
        slotsContainer.innerHTML = '<div class="placeholder-text">點選下方單字方塊拼裝句子...</div>';
        return;
    }
    
    selectedWords.forEach((item, index) => {
        const slotWord = document.createElement('div');
        slotWord.classList.add('slot-word');
        slotWord.textContent = item.word;
        
        slotWord.addEventListener('click', () => {
            // Remove from selected list
            selectedWords.splice(index, 1);
            // Re-enable target word block in palette
            item.tileElement.classList.remove('used');
            // Re-render
            renderSlots();
        });
        
        slotsContainer.appendChild(slotWord);
    });
}

// Adds word to selected list
function addWordToSlots(word, tileElement) {
    selectedWords.push({ word, tileElement });
    renderSlots();
}

// Verify Sentence Assembled
function verifyGameAnswer() {
    const data = patternsData[currentPatternIndex];
    const userSentence = selectedWords.map(w => w.word).join(" ");
    
    // Convert to lowercase, remove periods and spaces for clean evaluation
    const cleanUser = userSentence.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").replace(/\s+/g, " ").trim();
    const cleanAnswer = data.quizAnswer.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").replace(/\s+/g, " ").trim();
    
    const feedback = document.getElementById('game-feedback-message');
    feedback.className = 'game-feedback show';
    
    if (cleanUser === cleanAnswer) {
        feedback.classList.add('success');
        feedback.innerHTML = `<i class="fa-solid fa-circle-check"></i> <b>太棒了！拼裝完全正確！</b><br>聽聽發音：`;
        
        // Add voice speaking play link inside feedback
        const soundBtn = document.createElement('button');
        soundBtn.className = 'play-btn';
        soundBtn.style.padding = '4px 10px';
        soundBtn.style.fontSize = '11px';
        soundBtn.style.display = 'inline-flex';
        soundBtn.style.marginLeft = '10px';
        soundBtn.innerHTML = `<i class="fa-solid fa-volume-high"></i> 播放發音`;
        soundBtn.onclick = () => speakText(data.quizAnswer);
        feedback.appendChild(soundBtn);
        
        // Speak automatically
        speakText(data.quizAnswer);
    } else {
        feedback.classList.add('error');
        if (selectedWords.length === 0) {
            feedback.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> 請點選單字拼裝答案後再行檢查！`;
        } else {
            feedback.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> <b>拼法順序有些不對喔！</b> 再檢查看看有沒有拼錯的地方。`;
        }
    }
}

// Reset Game
function resetGameQuiz() {
    initInteractiveQuiz();
}

// Get Hint
function getGameHint() {
    const data = patternsData[currentPatternIndex];
    const feedback = document.getElementById('game-feedback-message');
    feedback.className = 'game-feedback show hint';
    
    // Show correct words count or starting words
    const answerWords = data.quizAnswer.split(" ");
    const hintStr = `句子開頭是：<b>"${answerWords[0]} ${answerWords[1]} ${answerWords[2]}..."</b>`;
    feedback.innerHTML = `<i class="fa-solid fa-lightbulb"></i> 提示：${hintStr}`;
}

// ==========================================
// 7. Event Binding & Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial Render
    renderSidebar();
    switchPattern(0);
    
    // 2. Initialize Three.js 3D Background
    initThreeJSBackground();
    
    // 3. Audio & Voice Select controls binding
    const voiceSelect = document.getElementById('voice-select');
    const rateRange = document.getElementById('rate-range');
    const rateValue = document.getElementById('rate-value');
    
    voiceSelect.addEventListener('change', (e) => {
        selectedVoiceLang = e.target.value;
    });
    
    rateRange.addEventListener('input', (e) => {
        speechRate = parseFloat(e.target.value);
        rateValue.textContent = `${speechRate.toFixed(1)}x`;
    });
    
    // Play button in Hero section
    document.getElementById('btn-play-featured').addEventListener('click', () => {
        const textToSpeak = patternsData[currentPatternIndex].examples.original.en;
        speakText(textToSpeak);
    });
    
    // Dynamic Speak Buttons for examples
    document.querySelectorAll('.speak-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Find target element containing English text
            e.stopPropagation();
            const targetId = btn.getAttribute('data-target');
            const elementText = document.getElementById(targetId).textContent;
            speakText(elementText);
        });
    });
    
    // Examples block highlight selection
    document.querySelectorAll('.example-item').forEach(item => {
        item.addEventListener('click', () => {
            document.querySelector('.example-item.active-example')?.classList.remove('active-example');
            item.classList.add('active-example');
        });
    });

    // 4. Interactive Quiz Game bindings
    document.getElementById('btn-verify-sentence').addEventListener('click', verifyGameAnswer);
    document.getElementById('btn-reset-game').addEventListener('click', resetGameQuiz);
    document.getElementById('btn-hint-game').addEventListener('click', getGameHint);
    
    // 5. Sandbox writing actions
    document.getElementById('btn-sandbox-check').addEventListener('click', () => {
        const compareArea = document.getElementById('sandbox-compare-area');
        compareArea.style.display = 'flex';
    });
    
    document.getElementById('btn-sandbox-clear').addEventListener('click', () => {
        document.getElementById('sandbox-textarea').value = '';
        document.getElementById('sandbox-compare-area').style.display = 'none';
    });
});
