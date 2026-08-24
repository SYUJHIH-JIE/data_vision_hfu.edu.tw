const GEMINI_API_KEY = '請在此貼上您的_GEMINI_API_KEY';

// ==========================================
// 極限海量精選詞庫 (對應你指定的 4 張輪播圖檔名)
// ==========================================
const vocabDB = [
    { en: "Comprehensive", ch: "全面的；綜合的", desc: "包含所有細節。例句：Huafan offers a comprehensive interdisciplinary program.", img: "3889_0.jpg" },
    { en: "Implement", ch: "實施；貫徹", desc: "將計畫付諸實行。例句：The IT team will implement the new software next week.", img: "3890_0.jpg" },
    { en: "Paradigm", ch: "典範；範例", desc: "典型的模式。例句：There is a paradigm shift in modern education.", img: "3891_0.jpg" },
    { en: "Mitigate", ch: "減輕；緩和", desc: "使某事變得不嚴重。例句：We need a strategy to mitigate environmental risks.", img: "3888_0.jpg" },
    { en: "Ubiquitous", ch: "無所不在的", desc: "形容事物隨處可見。例句：Smartphones have become ubiquitous in our daily lives.", img: "3889_0.jpg" },
    { en: "Profound", ch: "深刻的；深遠的", desc: "具有極大深度的。例句：The professor gave a profound analysis of the poem.", img: "3890_0.jpg" },
    { en: "Algorithm", ch: "演算法", desc: "電腦解決問題的程序。例句：The AI uses a complex algorithm to generate images.", img: "3891_0.jpg" },
    { en: "Aesthetic", ch: "美學的；審美的", desc: "與美感有關的。例句：The new product has a very modern aesthetic design.", img: "3888_0.jpg" },
    { en: "Automation", ch: "自動化", desc: "使用機器代替人力。例句：Smart home automation makes daily life much easier.", img: "3889_0.jpg" },
    { en: "Enlightenment", ch: "啟發；開悟", desc: "獲得深刻的精神覺醒。例句：The monk spent years seeking enlightenment in the mountains.", img: "3890_0.jpg" },
    { en: "Compassion", ch: "慈悲；同情", desc: "對他人苦難的深刻同情。例句：Compassion is a core principle of Buddhist philosophy.", img: "3891_0.jpg" },
    { en: "Immersion", ch: "沉浸感", desc: "讓人感覺身歷其境的狀態。例句：Virtual reality provides a deep sense of immersion.", img: "3888_0.jpg" }
];

const dialogueDB = [
    {
        title: "職場專案會議 (Business Meeting)",
        desc: "學習如何在會議中精準表達意見與片語應用。",
        chat: [
            { pos: "left", en: "Let's <strong>get down to business</strong>. We need to <strong>take into account</strong> the new budget cuts.", ch: "我們言歸正傳吧。我們必須把新的預算刪減考慮進去。" },
            { pos: "right", en: "I agree. It's crucial that we <strong>mitigate</strong> the risks before moving forward.", ch: "我同意。在進行下一步之前，減輕風險是至關重要的。" },
            { pos: "left", en: "Exactly. If we can <strong>pull this off</strong>, it will be a huge success.", ch: "沒錯。如果我們能成功辦到，這將是巨大的成功。" }
        ],
        question: "Question: What is the main concern of the speakers?",
        options: ["Hiring new staff", "Handling budget cuts and risks", "Moving to a new office", "Organizing a team party"],
        correctIndex: 1
    },
    {
        title: "華梵語言中心預約 (Language Center)",
        desc: "校園實用英語對話練習。",
        chat: [
            { pos: "left", en: "Hi, I'd like to make an appointment for an English <strong>consultation</strong>.", ch: "嗨，我想預約一次英文諮詢。" },
            { pos: "right", en: "Sure! Are you looking to improve your <strong>speaking proficiency</strong> or writing skills?", ch: "沒問題！你是想要提升口說流利度還是寫作技巧？" },
            { pos: "left", en: "I need help with my IELTS speaking test. Is there any <strong>available slot</strong> this Friday?", ch: "我需要雅思口說測驗的協助。這禮拜五有空檔嗎？" }
        ],
        question: "Question: What does the student want to improve?",
        options: ["Math skills", "Writing skills", "IELTS speaking skills", "Computer programming"],
        correctIndex: 2
    }
];

const mockDict = {
    "apple": { ch: "蘋果", desc: "基礎名詞。但在商務情境中常指代 Apple Inc. (蘋果公司)；片語 'the apple of my eye' 意為掌上明珠。" },
    "big data management": { ch: "大數據管理", desc: "智慧生活科技領域核心術語，涉及海量資料的收集、儲存、處理與分析，為現代科技與商業決策的重要基礎。" },
    "book": { ch: "書本；預訂", desc: "作為動詞時非常實用，例如多益常見考點 'book a flight/hotel' (預訂航班/飯店)。" },
    "student": { ch: "學生；學者", desc: "在學術情境中常指學習者或對某事物有深入研究的人。" },
    "university": { ch: "大學", desc: "高等教育機構。例句：Huafan University integrates technology and humanities." }
};

const app = {
    currentUser: null,
    cardIndex: 0,
    currentDialogueIndex: 0,
    currentCaptcha: { login: 0, reg: 0 },
    slideInterval: null,

    initSlider: function() {
        const slides = document.querySelectorAll('.hero-section .slide');
        let currentSlide = 0;
        if(slides.length === 0) return;
        
        clearInterval(this.slideInterval);
        this.slideInterval = setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 5000); 
    },

    generateCaptcha: function(type) {
        const num1 = Math.floor(Math.random() * 10) + 1;
        const num2 = Math.floor(Math.random() * 10) + 1;
        if(type === 'login') {
            document.getElementById('login-captcha-q').textContent = `${num1} + ${num2} = ?`;
            this.currentCaptcha.login = num1 + num2;
        } else {
            document.getElementById('reg-captcha-q').textContent = `${num1} + ${num2} = ?`;
            this.currentCaptcha.reg = num1 + num2;
        }
    },
    
    showLoading: function(callback) {
        const loader = document.getElementById('hfu-loader');
        loader.style.display = 'flex';
        loader.style.opacity = '1';
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
                if(callback) callback();
            }, 600);
        }, 1200); 
    },

    initAuth: function() {
        this.showLoading(() => {
            const savedUser = localStorage.getItem('hf_current_user');
            if (savedUser) {
                this.currentUser = JSON.parse(savedUser);
                this.showApp();
            } else {
                document.getElementById('app-container').style.display = 'none';
                document.getElementById('auth-container').style.display = 'flex';
                this.generateCaptcha('login');
                this.generateCaptcha('reg');
                const rememberedAcc = localStorage.getItem('hf_remember_acc');
                if(rememberedAcc) { document.getElementById('login-account').value = rememberedAcc; }
            }
        });
    },

    toggleAuth: function() {
        const loginForm = document.getElementById('login-form');
        const regForm = document.getElementById('register-form');
        if(loginForm.style.display === 'none') {
            loginForm.style.display = 'block'; regForm.style.display = 'none';
            this.generateCaptcha('login');
        } else {
            loginForm.style.display = 'none'; regForm.style.display = 'block';
            this.generateCaptcha('reg');
        }
    },

    showError: function(id, displayId) {
        document.getElementById(id).classList.add('input-error');
        document.getElementById(displayId).style.display = 'block';
    },
    clearError: function(element) {
        element.classList.remove('input-error');
        element.nextElementSibling.style.display = 'none';
    },

    register: function() {
        let hasError = false;
        const nameInput = document.getElementById('reg-name');
        const accInput = document.getElementById('reg-account');
        const pwdInput = document.getElementById('reg-pwd');
        
        const name = nameInput.value.trim();
        const acc = accInput.value.trim().toLowerCase();
        const pwd = pwdInput.value;
        const ans = parseInt(document.getElementById('reg-captcha-a').value);
        
        const nameRegex = /^[\u4e00-\u9fa5a-zA-Z\s]+$/;
        const pwdRegex = /^(?=.*[a-z])(?=.*[A-Z]).{8,12}$/;

        if(!name || !nameRegex.test(name)) { this.showError('reg-name', 'err-name'); hasError = true; }
        if(!acc) { this.showError('reg-account', 'err-account'); hasError = true; }
        if(!pwd || !pwdRegex.test(pwd)) { this.showError('reg-pwd', 'err-pwd'); hasError = true; }
        
        if(hasError) return;
        if(ans !== this.currentCaptcha.reg) { alert("驗證碼錯誤！"); this.generateCaptcha('reg'); return; }
        
        let usersDB = JSON.parse(localStorage.getItem('hf_users_db')) || {};
        if(usersDB[acc]) { alert("此帳號已被註冊！請直接登入。"); this.toggleAuth(); return; }

        this.currentUser = { name: name, account: acc, pwd: pwd, joinDate: new Date().getTime(), viewed: 0, bestScore: 0, quizzesTaken: 0, history: ["成功註冊系統"] };
        usersDB[acc] = this.currentUser;
        localStorage.setItem('hf_users_db', JSON.stringify(usersDB));
        localStorage.setItem('hf_current_user', JSON.stringify(this.currentUser));
        localStorage.setItem('hf_remember_acc', acc); 
        this.showLoading(() => this.showApp());
    },

    login: function() {
        const acc = document.getElementById('login-account').value.trim().toLowerCase();
        const pwd = document.getElementById('login-pwd').value;
        const ans = parseInt(document.getElementById('login-captcha-a').value);
        
        if(!acc || !pwd) { alert("請輸入帳號與密碼！"); return; }
        if(ans !== this.currentCaptcha.login) { alert("驗證碼錯誤，請重新輸入！"); this.generateCaptcha('login'); return; }
        
        let usersDB = JSON.parse(localStorage.getItem('hf_users_db')) || {};
        if(usersDB[acc] && usersDB[acc].pwd === pwd) {
            this.currentUser = usersDB[acc];
            localStorage.setItem('hf_current_user', JSON.stringify(this.currentUser));
            localStorage.setItem('hf_remember_acc', acc); 
            this.logHistory("系統登入成功");
            this.showLoading(() => this.showApp());
        } else {
            alert("帳號或密碼錯誤，請重新確認！");
            this.generateCaptcha('login');
        }
    },

    logout: function() {
        this.showLoading(() => {
            this.currentUser = null;
            localStorage.removeItem('hf_current_user');
            clearInterval(this.slideInterval); 
            document.getElementById('app-container').style.display = 'none';
            document.getElementById('auth-container').style.display = 'flex';
            document.getElementById('login-pwd').value = '';
            document.getElementById('login-captcha-a').value = '';
            this.generateCaptcha('login');
        });
    },

    showApp: function() {
        document.getElementById('auth-container').style.display = 'none';
        document.getElementById('app-container').style.display = 'block'; 
        document.getElementById('display-name').textContent = this.currentUser.name;
        this.initNav();
        this.updateDashboard();
        this.renderCard();
        this.loadScenario(0); 
        this.initSlider(); 
    },
    
    initNav: function() {
        const menuItems = document.querySelectorAll('.nav-menu li');
        const sections = document.querySelectorAll('.page-section');
        menuItems.forEach(item => {
            item.addEventListener('click', () => {
                menuItems.forEach(i => i.classList.remove('active'));
                sections.forEach(s => s.classList.remove('active-section'));
                item.classList.add('active');
                document.getElementById(item.getAttribute('data-target')).classList.add('active-section');
                if(item.getAttribute('data-target') === 'ir-analysis') { app.renderIRAnalysis(); }
                window.scrollTo({ top: document.querySelector('.main-content').offsetTop - 100, behavior: 'smooth' });
            });
        });
    },

    logHistory: function(action) {
        if(!this.currentUser) return;
        const time = new Date().toLocaleTimeString('zh-TW', {hour: '2-digit', minute:'2-digit'});
        this.currentUser.history.unshift(`[${time}] ${action}`); 
        if(this.currentUser.history.length > 8) this.currentUser.history.pop();
        this.saveUser();
        this.updateDashboard();
    },

    saveUser: function() {
        let usersDB = JSON.parse(localStorage.getItem('hf_users_db')) || {};
        usersDB[this.currentUser.account] = this.currentUser;
        localStorage.setItem('hf_users_db', JSON.stringify(usersDB));
        localStorage.setItem('hf_current_user', JSON.stringify(this.currentUser));
    },

    updateDashboard: function() {
        if(!this.currentUser) return;
        const days = Math.max(1, Math.ceil((new Date().getTime() - this.currentUser.joinDate) / (1000 * 3600 * 24)));
        document.getElementById('stat-days').innerHTML = `${days}`;
        document.getElementById('stat-cards').innerHTML = `${this.currentUser.viewed}`;
        document.getElementById('stat-score').innerHTML = `${this.currentUser.bestScore}`;
        const logEl = document.getElementById('history-log');
        logEl.innerHTML = this.currentUser.history.map(h => `<li>${h}</li>`).join('');
    },

    renderIRAnalysis: function() {
        let viewed = this.currentUser.viewed || 0;
        let quizzes = this.currentUser.quizzesTaken || 0;
        let best = this.currentUser.bestScore || 0;

        let vocabScore = Math.min(100, 30 + (viewed * 2));
        let phraseScore = Math.min(100, 20 + (quizzes * 8));
        let compScore = Math.min(100, best > 0 ? best - 5 : 25);

        setTimeout(() => {
            document.getElementById('bar-vocab').style.width = vocabScore + '%';
            document.getElementById('bar-vocab').textContent = vocabScore + '%';
            document.getElementById('bar-phrase').style.width = phraseScore + '%';
            document.getElementById('bar-phrase').textContent = phraseScore + '%';
            document.getElementById('bar-comp').style.width = compScore + '%';
            document.getElementById('bar-comp').textContent = compScore + '%';
        }, 200);

        let advice = "";
        let minScore = Math.min(vocabScore, phraseScore, compScore);
        if(minScore === vocabScore) {
            advice = "【系統分析】：您的字彙記憶指標尚需提升。建議每日進入「海量圖解庫」學習至少 10 組核心字彙，以影像聯結強化記憶深度。";
        } else if (minScore === phraseScore) {
            advice = "【系統分析】：您的片語應用力偏弱。片語掌握度是多益與雅思得高分的關鍵，建議多使用 AI 翻轉翻譯功能，請求系統生成情境故事以幫助理解。";
        } else {
            advice = "【系統分析】：您的情境綜合理解力不足。建議頻繁進入「情境對話」區塊進行實戰模擬，加強對長篇學術與商務情境的語感與邏輯推演。";
        }
        document.getElementById('ir-advice').textContent = advice;
    },

    renderCard: function() {
        const card = vocabDB[this.cardIndex];
        document.getElementById('word-en').textContent = card.en;
        document.getElementById('word-ch').textContent = card.ch;
        document.getElementById('word-desc').textContent = card.desc;
        document.getElementById('word-img').src = card.img; 
        if(this.currentUser) { this.currentUser.viewed += 1; this.saveUser(); this.updateDashboard(); }
    },
    nextCard: function() { this.flipBack('flashcard', () => { this.cardIndex = (this.cardIndex + 1) % vocabDB.length; this.renderCard(); }); },
    prevCard: function() { this.flipBack('flashcard', () => { this.cardIndex = (this.cardIndex - 1 + vocabDB.length) % vocabDB.length; this.renderCard(); }); },
    flipBack: function(cardId, callback) {
        const card = document.getElementById(cardId);
        if(card.classList.contains('is-flipped')) { card.classList.remove('is-flipped'); setTimeout(callback, 400); } else { callback(); }
    },

    loadScenario: function(index) {
        this.currentDialogueIndex = index;
        const data = dialogueDB[index];
        document.getElementById('scenario-title').innerHTML = `<i class="fa-solid fa-comments"></i> ${data.title}`;
        document.getElementById('scenario-desc').textContent = data.desc;
        
        const chatHTML = data.chat.map(msg => `
            <div class="chat-msg ${msg.pos}">
                <div class="chat-bubble"><p class="en">${msg.en}</p><p class="ch">${msg.ch}</p></div>
            </div>
        `).join('');
        document.getElementById('chat-container').innerHTML = chatHTML;
        
        document.getElementById('scenario-question').textContent = data.question;
        const optionsHTML = data.options.map((opt, i) => `
            <button class="quiz-option" onclick="app.checkDialogueQuiz(${i})">${String.fromCharCode(65+i)}. ${opt}</button>
        `).join('');
        document.getElementById('dialogue-options').innerHTML = optionsHTML;
        document.getElementById('scenario-feedback').style.display = 'none';
    },
    checkDialogueQuiz: function(selectedIndex) {
        const data = dialogueDB[this.currentDialogueIndex];
        const feedback = document.getElementById('scenario-feedback');
        feedback.style.display = 'block';
        if(selectedIndex === data.correctIndex) {
            feedback.style.color = '#28a745';
            feedback.innerHTML = '<i class="fa-solid fa-circle-check"></i> 答對了！您已成功掌握此情境。';
            this.logHistory(`完成情境對話測驗`);
        } else {
            feedback.style.color = '#dc3545';
            feedback.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> 答錯了。請再看一次對話內容中的粗體關鍵字。';
        }
    },
    loadNextScenario: function() {
        let nextIndex;
        do { nextIndex = Math.floor(Math.random() * dialogueDB.length); } while (nextIndex === this.currentDialogueIndex);
        this.loadScenario(nextIndex);
    },

    quizScore: 0, quizIndex: 0, quizPool: [],
    startQuiz: function() {
        this.quizScore = 0; this.quizIndex = 0;
        this.quizPool = [...vocabDB].sort(() => 0.5 - Math.random()).slice(0, 4);
        document.getElementById('quiz-start').style.display = 'none';
        document.getElementById('quiz-result').style.display = 'none';
        document.getElementById('quiz-content').style.display = 'block';
        
        if(this.currentUser) { this.currentUser.quizzesTaken = (this.currentUser.quizzesTaken || 0) + 1; this.saveUser(); }
        this.logHistory("開始綜合知識檢核測驗");
        this.showQuizQuestion();
    },
    showQuizQuestion: function() {
        if(this.quizIndex >= this.quizPool.length) { this.endQuiz(); return; }
        const q = this.quizPool[this.quizIndex];
        document.getElementById('quiz-q').textContent = `請問「${q.en}」的意思是？`;
        
        let options = [q.ch];
        let wrongs = vocabDB.filter(w => w.ch !== q.ch).sort(() => 0.5 - Math.random());
        options.push(wrongs[0].ch, wrongs[1].ch, wrongs[2].ch); 
        options = options.sort(() => 0.5 - Math.random());
        
        const optsDiv = document.getElementById('quiz-options');
        optsDiv.innerHTML = '';
        options.forEach(opt => {
            let btn = document.createElement('button');
            btn.className = 'quiz-option'; btn.textContent = opt;
            btn.onclick = () => { 
                if(opt === q.ch) {
                    btn.classList.add('correct');
                    this.quizScore += 25; 
                } else { btn.classList.add('wrong'); }
                setTimeout(() => { this.quizIndex++; this.showQuizQuestion(); }, 800);
            };
            optsDiv.appendChild(btn);
        });
    },
    endQuiz: function() {
        document.getElementById('quiz-content').style.display = 'none';
        document.getElementById('quiz-result').style.display = 'block';
        document.getElementById('quiz-final-score').textContent = this.quizScore;
        this.logHistory(`測驗結束，獲得：${this.quizScore} 分`);
        if(this.quizScore > this.currentUser.bestScore) { this.currentUser.bestScore = this.quizScore; this.saveUser(); }
        this.updateDashboard();
    },

    generateAI: function() {
        const inputWord = document.getElementById('ai-input').value.trim();
        if(!inputWord) { alert("請輸入單字或句子！"); return; }
        
        const resultArea = document.getElementById('ai-result-area');
        const frontText = document.getElementById('ai-word-front');
        const chPreview = document.getElementById('ai-word-ch-preview');
        const backContent = document.getElementById('ai-content-back');
        const card = document.getElementById('ai-flashcard');
        
        card.classList.remove('is-flipped');
        resultArea.style.display = 'block';
        frontText.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;
        chPreview.textContent = "高階運算中...";
        backContent.innerHTML = "";
        
        this.logHistory(`使用 AI 解析: ${inputWord}`);

        setTimeout(() => {
            frontText.textContent = inputWord;
            const lowerInput = inputWord.toLowerCase();
            
            let parsedCh = "專業術語 / 進階字彙";
            let parsedDesc = "此字彙常見於進階雅思閱讀、托福學術文章，或是專業商務與跨領域科技文獻中。精準掌握此字能大幅提升您的閱讀理解速度與寫作深度。";

            for(let key in mockDict) {
                if(lowerInput.includes(key)) {
                    parsedCh = mockDict[key].ch;
                    parsedDesc = mockDict[key].desc;
                    break;
                }
            }

            chPreview.textContent = parsedCh;

            backContent.innerHTML = `
                <h3 class="serif-text hf-gold-text" style="font-size:2.2rem; margin-bottom:15px; text-align:center;">【 ${parsedCh} 】</h3>
                <div style="font-size:1.2rem; text-align:left; line-height:1.8;">
                    <p><strong><i class="fa-solid fa-lightbulb"></i> 深度考點解析：</strong><br>${parsedDesc}</p>
                    <hr style="border: 0; height: 1px; background: rgba(255,255,255,0.3); margin: 20px 0;">
                    <p><strong><i class="fa-solid fa-book-open"></i> 情境記憶法：</strong><br>想像在華梵大學的創新共學工坊中，當您將科技與人文知識融合時，就能體會到「${inputWord}」所帶來的深刻意涵。將抽象概念與實際應用結合，大腦便會建立起長久的記憶連結！</p>
                </div>`;
        }, 1500);
    }
};

document.getElementById('flashcard').addEventListener('click', function() { this.classList.toggle('is-flipped'); });
document.getElementById('ai-flashcard').addEventListener('click', function() { this.classList.toggle('is-flipped'); });
window.onload = () => { app.initAuth(); };