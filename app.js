/* ============================================================
   英语乐园 - 主应用逻辑
   包含：导航、页面渲染、各模块交互、进度追踪
   ============================================================ */

const App = (function() {
    'use strict';

    // ==================== 状态管理 ====================
    const state = {
        currentPage: 'home',
        currentSubTab: 'learn',     // 'learn' | 'practice'
        // 各模块内部状态
        words: {
            currentCategory: 'all',
            quizIndex: 0,
            quizScore: 0,
            quizAnswered: false
        },
        grammar: {
            currentTopic: null,
            exerciseIndex: 0,
            exerciseScore: 0,
            exerciseAnswered: false
        },
        phrases: {
            currentCategory: 'all',
            searchQuery: ''
        },
        collocations: {
            exerciseIndex: 0,
            exerciseScore: 0,
            exerciseAnswered: false
        },
        reading: {
            currentPassage: null,
            answers: {},
            score: 0,
            submitted: false
        },
        writing: {
            currentTemplate: null,
            draftText: '',
            draftSaved: false
        }
    };

    // ==================== 进度追踪 (localStorage) ====================
    const STORAGE_KEY = 'english_乐园_progress';

    function loadProgress() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : getDefaultProgress();
        } catch (e) {
            return getDefaultProgress();
        }
    }

    function getDefaultProgress() {
        return {
            wordsLearned: 0,
            wordsCorrect: 0,
            wordsTotal: 0,
            grammarCorrect: 0,
            grammarTotal: 0,
            phrasesViewed: 0,
            collocationsCorrect: 0,
            collocationsTotal: 0,
            readingCompleted: 0,
            readingCorrect: 0,
            readingTotal: 0,
            writingSubmitted: 0
        };
    }

    function saveProgress(updates) {
        const progress = loadProgress();
        Object.assign(progress, updates);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
        } catch (e) {
            // localStorage 可能已满
        }
        return progress;
    }

    function getProgress() {
        return loadProgress();
    }

    // ==================== 导航系统 ====================
    function navigate(page) {
        state.currentPage = page;
        state.currentSubTab = 'learn';

        // 重置各模块状态
        resetModuleStates();

        // 更新导航高亮
        document.querySelectorAll('.nav-item').forEach(el => {
            el.classList.toggle('active', el.dataset.page === page);
        });
        document.querySelectorAll('.mobile-nav-item').forEach(el => {
            el.classList.toggle('active', el.dataset.page === page);
        });

        // 渲染页面
        renderPage(page);

        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // 关闭移动菜单
        if (document.getElementById('mobileMenu').classList.contains('show')) {
            toggleMobileMenu();
        }
    }

    function resetModuleStates() {
        state.words.quizIndex = 0;
        state.words.quizScore = 0;
        state.words.quizAnswered = false;
        state.grammar.currentTopic = null;
        state.grammar.exerciseIndex = 0;
        state.grammar.exerciseScore = 0;
        state.grammar.exerciseAnswered = false;
        state.reading.currentPassage = null;
        state.reading.answers = {};
        state.reading.score = 0;
        state.reading.submitted = false;
        state.collocations.exerciseIndex = 0;
        state.collocations.exerciseScore = 0;
        state.collocations.exerciseAnswered = false;
    }

    function toggleMobileMenu() {
        const menu = document.getElementById('mobileMenu');
        const overlay = document.getElementById('mobileMenuOverlay');
        const isOpen = menu.classList.contains('show');
        if (isOpen) {
            menu.classList.remove('show');
            overlay.classList.remove('show');
        } else {
            menu.classList.add('show');
            overlay.classList.add('show');
        }
    }

    // ==================== 页面渲染入口 ====================
    function renderPage(page) {
        const main = document.getElementById('mainContent');
        switch (page) {
            case 'home':        main.innerHTML = renderHome(); break;
            case 'words':       main.innerHTML = renderWordsModule(); break;
            case 'grammar':     main.innerHTML = renderGrammarModule(); break;
            case 'phrases':     main.innerHTML = renderPhrasesModule(); break;
            case 'collocations':main.innerHTML = renderCollocationsModule(); break;
            case 'reading':     main.innerHTML = renderReadingModule(); break;
            case 'writing':     main.innerHTML = renderWritingModule(); break;
            default:            main.innerHTML = renderHome();
        }
        // 绑定事件
        bindModuleEvents(page);
    }

    // ==================== 工具函数 ====================
    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    /** 使用浏览器语音合成朗读单词 */
    function speakWord(word) {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel(); // 取消之前的朗读
            const utterance = new SpeechSynthesisUtterance(word);
            utterance.lang = 'en-US';
            utterance.rate = 0.85;   // 稍慢，适合学习
            utterance.pitch = 1.0;
            utterance.volume = 1.0;
            window.speechSynthesis.speak(utterance);
        } else {
            alert('你的浏览器不支持语音朗读功能。');
        }
    }

    /** 洗牌算法 */
    function shuffle(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    // ==================== 首页渲染 ====================
    function renderHome() {
        const progress = getProgress();
        const wordsPct = progress.wordsTotal > 0 ? Math.round(progress.wordsCorrect / progress.wordsTotal * 100) : 0;
        const grammarPct = progress.grammarTotal > 0 ? Math.round(progress.grammarCorrect / progress.grammarTotal * 100) : 0;

        return `
        <div class="home-hero">
            <h1>🌟 欢迎来到英语乐园！</h1>
            <p>快乐学英语，每天进步一点点！适合初中生的英语学习平台</p>
        </div>

        <div class="progress-overview">
            <div class="progress-card" onclick="App.navigate('words')">
                <div class="icon">📝</div>
                <div class="number">${progress.wordsLearned || 0}</div>
                <div class="label">已学单词</div>
            </div>
            <div class="progress-card" onclick="App.navigate('grammar')">
                <div class="icon">📖</div>
                <div class="number">${grammarPct}%</div>
                <div class="label">语法测验正确率</div>
            </div>
            <div class="progress-card" onclick="App.navigate('phrases')">
                <div class="icon">💬</div>
                <div class="number">${progress.phrasesViewed || 0}</div>
                <div class="label">浏览短语</div>
            </div>
            <div class="progress-card" onclick="App.navigate('reading')">
                <div class="icon">📰</div>
                <div class="number">${progress.readingCompleted || 0}</div>
                <div class="label">阅读篇数</div>
            </div>
            <div class="progress-card" onclick="App.navigate('writing')">
                <div class="icon">✏️</div>
                <div class="number">${progress.writingSubmitted || 0}</div>
                <div class="label">写作练习</div>
            </div>
        </div>

        <h2 style="margin-bottom:16px;">📚 选择学习模块</h2>
        <div class="module-grid">
            <div class="module-card words" onclick="App.navigate('words')">
                <span class="card-icon">📝</span>
                <h3>单词学习</h3>
                <p>按主题分类学习单词，支持发音朗读和配套测验，轻松积累词汇量！</p>
            </div>
            <div class="module-card grammar" onclick="App.navigate('grammar')">
                <span class="card-icon">📖</span>
                <h3>语法学习</h3>
                <p>分知识点讲解语法规则，配有正反例句和常见错误提示，语法不再难！</p>
            </div>
            <div class="module-card phrases" onclick="App.navigate('phrases')">
                <span class="card-icon">💬</span>
                <h3>短语学习</h3>
                <p>收录初中常见短语，分类浏览，支持搜索，让你的表达更地道！</p>
            </div>
            <div class="module-card collocations" onclick="App.navigate('collocations')">
                <span class="card-icon">🔗</span>
                <h3>词组学习</h3>
                <p>掌握固定词组和习惯用语，辨析相似词组，搭配填空练习巩固！</p>
            </div>
            <div class="module-card reading" onclick="App.navigate('reading')">
                <span class="card-icon">📰</span>
                <h3>阅读练习</h3>
                <p>分级短文阅读理解，点击生词查看释义，在阅读中提升语感！</p>
            </div>
            <div class="module-card writing" onclick="App.navigate('writing')">
                <span class="card-icon">✏️</span>
                <h3>作文指导</h3>
                <p>常见作文模板+范文+好词好句，写作练习区支持字数统计！</p>
            </div>
        </div>`;
    }

    // ==================== 1. 单词模块 ====================
    function renderWordsModule() {
        const categories = LearningData.words.categories;
        const cat = state.words.currentCategory;

        return `
        <div class="module-page">
            <div class="module-banner banner-words">
                <span class="banner-icon">📝</span>
                <div>
                    <h2>单词学习</h2>
                    <p>按主题分类学习，听发音看例句，还有趣味测验等你挑战！</p>
                </div>
            </div>

            <div class="sub-tabs">
                <button class="sub-tab ${state.currentSubTab === 'learn' ? 'active' : ''}" onclick="App.switchWordsTab('learn')">📚 学习单词</button>
                <button class="sub-tab ${state.currentSubTab === 'practice' ? 'active' : ''}" onclick="App.switchWordsTab('practice')">🎯 单词测验</button>
            </div>

            ${state.currentSubTab === 'learn' ? renderWordsLearn(categories, cat) : renderWordsQuiz()}
        </div>`;
    }

    function renderWordsLearn(categories, currentCat) {
        let html = `
        <div class="category-filters">
            <button class="cat-filter ${currentCat === 'all' ? 'active' : ''}" onclick="App.filterWords('all')">全部</button>
            ${categories.map(c => `
                <button class="cat-filter ${currentCat === c.id ? 'active' : ''}" onclick="App.filterWords('${c.id}')">${c.name}</button>
            `).join('')}
        </div>
        <div id="wordsList">`;

        const catList = currentCat === 'all'
            ? categories
            : categories.filter(c => c.id === currentCat);

        catList.forEach(cat => {
            html += `<h3 style="margin:16px 0 10px;color:var(--text-secondary);">${cat.name}</h3>`;
            cat.words.forEach(w => {
                html += `
                <div class="learn-card word-card" onclick="App.speakWord('${escapeHtml(w.word)}')">
                    <div style="flex:1;min-width:200px;">
                        <div class="word-main">
                            <span class="word-en">${escapeHtml(w.word)}</span>
                            <span class="word-phonetic">${escapeHtml(w.phonetic)}</span>
                            <span class="word-cn">${escapeHtml(w.meaning)}</span>
                        </div>
                        <div class="word-example">${escapeHtml(w.example)}</div>
                        <div class="word-example-cn">${escapeHtml(w.exampleCn)}</div>
                    </div>
                    <button class="speak-btn" onclick="event.stopPropagation();App.speakWord('${escapeHtml(w.word)}')" title="点击朗读">🔊</button>
                </div>`;
            });
        });

        html += `</div>`;
        return html;
    }

    function renderWordsQuiz() {
        const quiz = LearningData.words.quiz;
        const idx = state.words.quizIndex;

        if (idx >= quiz.length) {
            // 测验完成
            const pct = Math.round(state.words.quizScore / quiz.length * 100);
            saveProgress({
                wordsCorrect: (getProgress().wordsCorrect || 0) + state.words.quizScore,
                wordsTotal: (getProgress().wordsTotal || 0) + quiz.length
            });
            return `
            <div class="quiz-container">
                <div class="quiz-score">
                    <div class="big-score">${pct}分</div>
                    <p style="font-size:18px;margin:8px 0;">
                        ✅ ${state.words.quizScore} / ${quiz.length} 题正确
                    </p>
                    <p style="color:var(--text-secondary);">
                        ${pct >= 80 ? '🏆 太棒了！你掌握得很好！' : pct >= 60 ? '👍 不错，继续加油！' : '💪 还需要多练习哦，再来一次吧！'}
                    </p>
                    <button class="btn btn-primary" onclick="App.retryWordsQuiz()" style="margin-top:16px;">🔄 再来一次</button>
                    <button class="btn btn-outline" onclick="App.switchWordsTab('learn')" style="margin-top:16px;margin-left:8px;">📚 回去学习</button>
                </div>
            </div>`;
        }

        const q = quiz[idx];
        const progressPct = Math.round((idx) / quiz.length * 100);

        let questionHtml = '';
        if (q.type === 'choice') {
            const opts = shuffle(q.options.map((o, i) => ({ text: o, originalIndex: i })));
            questionHtml = `
            <div class="quiz-question">${idx + 1}. ${escapeHtml(q.question)}</div>
            <div class="quiz-options">
                ${opts.map((o, oi) => `
                    <button class="quiz-option" data-idx="${oi}" data-answer="${o.originalIndex}" onclick="App.answerWordsQuiz(this, ${o.originalIndex})">
                        ${String.fromCharCode(65 + oi)}. ${escapeHtml(o.text)}
                    </button>
                `).join('')}
            </div>`;
        } else if (q.type === 'fill') {
            questionHtml = `
            <div class="quiz-question">${idx + 1}. ${escapeHtml(q.question)}</div>
            <input type="text" class="quiz-input" id="fillInput" placeholder="请输入你的答案..." onkeydown="if(event.key==='Enter')App.submitWordsFill()">
            <button class="btn btn-primary btn-sm" onclick="App.submitWordsFill()">提交</button>`;
        }

        return `
        <div class="quiz-container">
            <div class="quiz-progress">
                <span>第 ${idx + 1}/${quiz.length} 题</span>
                <div class="progress-bar"><div class="progress-fill" style="width:${progressPct}%"></div></div>
                <span>✅ ${state.words.quizScore}</span>
            </div>
            ${questionHtml}
            <div class="quiz-feedback" id="quizFeedback"></div>
            ${!state.words.quizAnswered && q.type === 'choice' ? '' : (state.words.quizAnswered ? `<button class="btn btn-primary" onclick="App.nextWordsQuiz()" style="margin-top:12px;">下一题 ➡️</button>` : '')}
        </div>`;
    }

    function switchWordsTab(tab) {
        state.currentSubTab = tab;
        state.words.quizIndex = 0;
        state.words.quizScore = 0;
        state.words.quizAnswered = false;
        renderPage('words');
    }

    function filterWords(catId) {
        state.words.currentCategory = catId;
        state.currentSubTab = 'learn';
        renderPage('words');
    }

    function answerWordsQuiz(el, chosenIdx) {
        if (state.words.quizAnswered) return;
        state.words.quizAnswered = true;
        const quiz = LearningData.words.quiz;
        const q = quiz[state.words.quizIndex];
        const correct = chosenIdx === q.answer;

        if (correct) {
            el.classList.add('correct');
            state.words.quizScore++;
        } else {
            el.classList.add('wrong');
            // 高亮正确答案
            const opts = el.parentElement.querySelectorAll('.quiz-option');
            opts.forEach(o => {
                if (parseInt(o.dataset.answer) === q.answer) o.classList.add('correct');
            });
        }

        // 显示反馈
        const fb = document.getElementById('quizFeedback');
        fb.className = 'quiz-feedback show ' + (correct ? 'correct' : 'wrong');
        fb.textContent = correct ? '✅ 回答正确！' : '❌ 回答错误。正确答案是：' + q.options[q.answer];

        // 禁用选项
        el.parentElement.querySelectorAll('.quiz-option').forEach(o => o.disabled = true);

        // 显示下一题按钮
        const btn = document.createElement('button');
        btn.className = 'btn btn-primary';
        btn.style.marginTop = '12px';
        btn.textContent = '下一题 ➡️';
        btn.onclick = () => App.nextWordsQuiz();
        el.parentElement.parentElement.appendChild(btn);
    }

    function submitWordsFill() {
        if (state.words.quizAnswered) return;
        const input = document.getElementById('fillInput');
        if (!input || !input.value.trim()) return;
        state.words.quizAnswered = true;

        const quiz = LearningData.words.quiz;
        const q = quiz[state.words.quizIndex];
        const userAnswer = input.value.trim().toLowerCase();
        const correctAnswer = q.answer.toLowerCase();
        const correct = userAnswer === correctAnswer;

        input.classList.add(correct ? 'correct' : 'wrong');
        input.disabled = true;
        if (correct) state.words.quizScore++;

        const fb = document.getElementById('quizFeedback');
        fb.className = 'quiz-feedback show ' + (correct ? 'correct' : 'wrong');
        fb.textContent = correct ? '✅ 回答正确！' : `❌ 回答错误。正确答案是：${q.answer}`;

        // 下一题按钮
        input.parentElement.querySelector('.btn')?.remove();
        const btn = document.createElement('button');
        btn.className = 'btn btn-primary';
        btn.style.marginTop = '12px';
        btn.textContent = '下一题 ➡️';
        btn.onclick = () => App.nextWordsQuiz();
        input.parentElement.appendChild(btn);
    }

    function nextWordsQuiz() {
        state.words.quizIndex++;
        state.words.quizAnswered = false;
        renderPage('words');
        // 保持练习模式
        document.querySelectorAll('.sub-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.sub-tab')[1].classList.add('active');
    }

    function retryWordsQuiz() {
        state.words.quizIndex = 0;
        state.words.quizScore = 0;
        state.words.quizAnswered = false;
        state.currentSubTab = 'practice';
        renderPage('words');
    }

    // ==================== 2. 语法模块 ====================
    function renderGrammarModule() {
        const topics = LearningData.grammar.topics;

        if (state.currentSubTab === 'learn') {
            if (state.grammar.currentTopic) {
                return renderGrammarTopicDetail(state.grammar.currentTopic);
            }
            return renderGrammarTopicList(topics);
        } else {
            if (state.grammar.currentTopic) {
                return renderGrammarExercise(state.grammar.currentTopic);
            }
            return renderGrammarTopicListForExercise(topics);
        }
    }

    function renderGrammarTopicList(topics) {
        return `
        <div class="module-page">
            <div class="module-banner banner-grammar">
                <span class="banner-icon">📖</span>
                <div>
                    <h2>语法学习</h2>
                    <p>系统学习初中核心语法知识点，规则+例句+易错提示，让语法变简单！</p>
                </div>
            </div>
            <div class="sub-tabs">
                <button class="sub-tab active" onclick="App.switchGrammarTab('learn')">📚 学习语法</button>
                <button class="sub-tab" onclick="App.switchGrammarTab('practice')">📝 语法练习</button>
            </div>
            <div style="display:grid;gap:14px;">
                ${topics.map(t => `
                    <div class="grammar-card" style="cursor:pointer;" onclick="App.openGrammarTopic('${t.id}')">
                        <h3>${t.icon} ${t.title}</h3>
                        <p style="color:var(--text-secondary);font-size:14px;">点击查看详细讲解和例句 →</p>
                    </div>
                `).join('')}
            </div>
        </div>`;
    }

    function renderGrammarTopicDetail(topic) {
        const t = LearningData.grammar.topics.find(tp => tp.id === topic);
        if (!t) return renderGrammarTopicList(LearningData.grammar.topics);

        return `
        <div class="module-page">
            <div class="module-banner banner-grammar">
                <span class="banner-icon">${t.icon}</span>
                <div>
                    <h2>${t.title}</h2>
                    <p>掌握${t.title}的用法和常见考点</p>
                </div>
            </div>
            <button class="btn btn-back" onclick="App.backToGrammarList()">← 返回列表</button>
            <div class="sub-tabs">
                <button class="sub-tab active">📚 学习</button>
                <button class="sub-tab" onclick="App.openGrammarExercise('${t.id}')">📝 练习</button>
            </div>
            <div class="grammar-card">
                <div class="rule-text">${t.rules}</div>
                <h4>✅ 正确例句</h4>
                <div class="example-box">
                    <div class="example-correct">
                        ${t.examples.correct.map(e => `<div style="margin:4px 0;">✅ ${escapeHtml(e)}</div>`).join('')}
                    </div>
                    <div class="example-incorrect">
                        ${t.examples.incorrect.map(e => `<div style="margin:4px 0;">${escapeHtml(e)}</div>`).join('')}
                    </div>
                </div>
                <h4>⚠️ 常见错误提示</h4>
                ${t.commonMistakes.map(m => `<div class="mistake-tip">${escapeHtml(m)}</div>`).join('')}
            </div>
            <button class="btn btn-primary" onclick="App.openGrammarExercise('${t.id}')" style="margin-top:16px;">📝 做练习 →</button>
        </div>`;
    }

    function renderGrammarTopicListForExercise(topics) {
        return `
        <div class="module-page">
            <div class="module-banner banner-grammar">
                <span class="banner-icon">📖</span>
                <div>
                    <h2>语法练习</h2>
                    <p>选择知识点开始练习</p>
                </div>
            </div>
            <div class="sub-tabs">
                <button class="sub-tab" onclick="App.switchGrammarTab('learn')">📚 学习语法</button>
                <button class="sub-tab active">📝 语法练习</button>
            </div>
            <div style="display:grid;gap:14px;">
                ${topics.map(t => `
                    <div class="grammar-card" style="cursor:pointer;" onclick="App.openGrammarExercise('${t.id}')">
                        <h3>${t.icon} ${t.title}</h3>
                        <p style="color:var(--text-secondary);font-size:14px;">${t.exercises.length} 道练习题 →</p>
                    </div>
                `).join('')}
            </div>
        </div>`;
    }

    function renderGrammarExercise(topicId) {
        const t = LearningData.grammar.topics.find(tp => tp.id === topicId);
        if (!t) return '';

        const idx = state.grammar.exerciseIndex;
        const exercises = t.exercises;

        if (idx >= exercises.length) {
            const pct = Math.round(state.grammar.exerciseScore / exercises.length * 100);
            saveProgress({
                grammarCorrect: (getProgress().grammarCorrect || 0) + state.grammar.exerciseScore,
                grammarTotal: (getProgress().grammarTotal || 0) + exercises.length
            });
            return `
            <div class="module-page">
                <div class="module-banner banner-grammar"><span class="banner-icon">📖</span><div><h2>${t.title}</h2></div></div>
                <div class="quiz-container">
                    <div class="quiz-score">
                        <div class="big-score">${pct}分</div>
                        <p style="font-size:18px;">✅ ${state.grammar.exerciseScore} / ${exercises.length} 题正确</p>
                        <p style="color:var(--text-secondary);">${pct >= 80 ? '🏆 太棒了！' : pct >= 60 ? '👍 不错！' : '💪 再练一次吧！'}</p>
                        <button class="btn btn-primary" onclick="App.retryGrammarExercise()">🔄 重做</button>
                        <button class="btn btn-outline" onclick="App.backToGrammarList()">📚 返回</button>
                    </div>
                </div>
            </div>`;
        }

        const q = exercises[idx];
        const progressPct = Math.round(idx / exercises.length * 100);

        return `
        <div class="module-page">
            <div class="module-banner banner-grammar"><span class="banner-icon">📖</span><div><h2>${t.title} - 练习</h2></div></div>
            <button class="btn btn-back" onclick="App.backToGrammarList()">← 返回</button>
            <div class="quiz-container">
                <div class="quiz-progress">
                    <span>第 ${idx + 1}/${exercises.length} 题</span>
                    <div class="progress-bar"><div class="progress-fill" style="width:${progressPct}%"></div></div>
                    <span>✅ ${state.grammar.exerciseScore}</span>
                </div>
                <div class="quiz-question">${idx + 1}. ${escapeHtml(q.question)}</div>
                ${q.type === 'choice' || q.type === 'choose' ? `
                    <div class="quiz-options">
                        ${q.options.map((o, oi) => `
                            <button class="quiz-option" data-idx="${oi}" onclick="App.answerGrammarExercise(this, ${oi})">
                                ${String.fromCharCode(65 + oi)}. ${escapeHtml(o)}
                            </button>
                        `).join('')}
                    </div>
                ` : `
                    <input type="text" class="quiz-input" id="grammarFillInput" placeholder="请输入答案..." onkeydown="if(event.key==='Enter')App.submitGrammarFill()">
                    <button class="btn btn-primary btn-sm" onclick="App.submitGrammarFill()">提交</button>
                `}
                <div class="quiz-feedback" id="grammarFeedback"></div>
            </div>
        </div>`;
    }

    function switchGrammarTab(tab) {
        state.currentSubTab = tab;
        state.grammar.currentTopic = null;
        state.grammar.exerciseIndex = 0;
        state.grammar.exerciseScore = 0;
        state.grammar.exerciseAnswered = false;
        renderPage('grammar');
    }

    function openGrammarTopic(topicId) {
        state.grammar.currentTopic = topicId;
        state.currentSubTab = 'learn';
        renderPage('grammar');
    }

    function backToGrammarList() {
        state.grammar.currentTopic = null;
        state.grammar.exerciseIndex = 0;
        state.grammar.exerciseScore = 0;
        state.grammar.exerciseAnswered = false;
        renderPage('grammar');
    }

    function openGrammarExercise(topicId) {
        state.grammar.currentTopic = topicId;
        state.grammar.exerciseIndex = 0;
        state.grammar.exerciseScore = 0;
        state.grammar.exerciseAnswered = false;
        state.currentSubTab = 'practice';
        renderPage('grammar');
    }

    function answerGrammarExercise(el, chosenIdx) {
        if (state.grammar.exerciseAnswered) return;
        state.grammar.exerciseAnswered = true;

        const t = LearningData.grammar.topics.find(tp => tp.id === state.grammar.currentTopic);
        const q = t.exercises[state.grammar.exerciseIndex];
        const correct = chosenIdx === q.answer;

        if (correct) {
            el.classList.add('correct');
            state.grammar.exerciseScore++;
        } else {
            el.classList.add('wrong');
            el.parentElement.querySelectorAll('.quiz-option').forEach(o => {
                if (parseInt(o.dataset.idx) === q.answer) o.classList.add('correct');
            });
        }

        const fb = document.getElementById('grammarFeedback');
        fb.className = 'quiz-feedback show ' + (correct ? 'correct' : 'wrong');
        fb.textContent = correct ? '✅ 正确！' : `❌ 错误。正确答案是：${q.options[q.answer]}`;

        el.parentElement.querySelectorAll('.quiz-option').forEach(o => o.disabled = true);

        const btn = document.createElement('button');
        btn.className = 'btn btn-primary';
        btn.style.marginTop = '12px';
        btn.textContent = '下一题 ➡️';
        btn.onclick = () => App.nextGrammarExercise();
        el.parentElement.parentElement.appendChild(btn);
    }

    function submitGrammarFill() {
        if (state.grammar.exerciseAnswered) return;
        const input = document.getElementById('grammarFillInput');
        if (!input || !input.value.trim()) return;
        state.grammar.exerciseAnswered = true;

        const t = LearningData.grammar.topics.find(tp => tp.id === state.grammar.currentTopic);
        const q = t.exercises[state.grammar.exerciseIndex];
        const userAnswer = input.value.trim().toLowerCase();
        const correct = userAnswer === q.answer.toLowerCase();

        input.classList.add(correct ? 'correct' : 'wrong');
        input.disabled = true;
        if (correct) state.grammar.exerciseScore++;

        const fb = document.getElementById('grammarFeedback');
        fb.className = 'quiz-feedback show ' + (correct ? 'correct' : 'wrong');
        fb.textContent = correct ? '✅ 正确！' : `❌ 错误。正确答案是：${q.answer}`;

        input.parentElement.querySelector('.btn')?.remove();
        const btn = document.createElement('button');
        btn.className = 'btn btn-primary';
        btn.style.marginTop = '12px';
        btn.textContent = '下一题 ➡️';
        btn.onclick = () => App.nextGrammarExercise();
        input.parentElement.appendChild(btn);
    }

    function nextGrammarExercise() {
        state.grammar.exerciseIndex++;
        state.grammar.exerciseAnswered = false;
        renderPage('grammar');
    }

    function retryGrammarExercise() {
        state.grammar.exerciseIndex = 0;
        state.grammar.exerciseScore = 0;
        state.grammar.exerciseAnswered = false;
        renderPage('grammar');
    }

    // ==================== 3. 短语模块 ====================
    function renderPhrasesModule() {
        const categories = LearningData.phrases.categories;
        const cat = state.phrases.currentCategory;

        return `
        <div class="module-page">
            <div class="module-banner banner-phrases">
                <span class="banner-icon">💬</span>
                <div>
                    <h2>短语学习</h2>
                    <p>掌握初中常见短语，含释义、例句和常见搭配，让你的英语更地道！</p>
                </div>
            </div>

            <div class="search-box">
                <input type="text" id="phraseSearch" placeholder="🔍 搜索短语..." value="${escapeHtml(state.phrases.searchQuery)}" oninput="App.searchPhrases(this.value)">
            </div>

            <div class="category-filters">
                <button class="cat-filter ${cat === 'all' ? 'active' : ''}" onclick="App.filterPhrases('all')">全部</button>
                ${categories.map(c => `
                    <button class="cat-filter ${cat === c.id ? 'active' : ''}" onclick="App.filterPhrases('${c.id}')">${c.name}</button>
                `).join('')}
            </div>

            <div id="phrasesList">
                ${renderPhrasesList(categories, cat, state.phrases.searchQuery)}
            </div>
        </div>`;
    }

    function renderPhrasesList(categories, catFilter, query) {
        let html = '';
        const catList = catFilter === 'all' ? categories : categories.filter(c => c.id === catFilter);

        catList.forEach(cat => {
            let items = cat.items;
            if (query) {
                const q = query.toLowerCase();
                items = items.filter(p =>
                    p.phrase.toLowerCase().includes(q) ||
                    p.meaning.includes(q) ||
                    p.example.toLowerCase().includes(q)
                );
            }
            if (items.length === 0) return;

            html += `<h3 style="margin:16px 0 10px;color:var(--text-secondary);">${cat.name}</h3>`;
            items.forEach(p => {
                saveProgress({ phrasesViewed: (getProgress().phrasesViewed || 0) + 1 });
                html += `
                <div class="phrase-card">
                    <div class="phrase-main">💬 ${escapeHtml(p.phrase)}</div>
                    <div class="phrase-meaning">📖 ${escapeHtml(p.meaning)}</div>
                    <div class="phrase-example">📝 ${escapeHtml(p.example)}</div>
                    <div style="font-size:13px;color:var(--text-light);">${escapeHtml(p.exampleCn)}</div>
                    <div class="phrase-collocation">🔗 搭配：${escapeHtml(p.collocation)}</div>
                </div>`;
            });
        });

        return html || '<p style="text-align:center;color:var(--text-light);padding:40px;">未找到匹配的短语 😅</p>';
    }

    function filterPhrases(catId) {
        state.phrases.currentCategory = catId;
        state.phrases.searchQuery = '';
        renderPage('phrases');
    }

    function searchPhrases(query) {
        state.phrases.searchQuery = query;
        renderPage('phrases');
    }

    // ==================== 4. 词组模块 ====================
    function renderCollocationsModule() {
        return `
        <div class="module-page">
            <div class="module-banner banner-collocations">
                <span class="banner-icon">🔗</span>
                <div>
                    <h2>词组学习</h2>
                    <p>掌握固定词组和习惯用语，辨析相似词组，避免常见错误！</p>
                </div>
            </div>

            <div class="sub-tabs">
                <button class="sub-tab ${state.currentSubTab === 'learn' ? 'active' : ''}" onclick="App.switchCollocationsTab('learn')">📚 学习词组</button>
                <button class="sub-tab ${state.currentSubTab === 'practice' ? 'active' : ''}" onclick="App.switchCollocationsTab('practice')">🎯 填空练习</button>
            </div>

            ${state.currentSubTab === 'learn' ? renderCollocationsLearn() : renderCollocationsExercise()}
        </div>`;
    }

    function renderCollocationsLearn() {
        const items = LearningData.collocations.items;
        return `
        <div id="collocationsList">
            ${items.map(c => `
                <div class="collocation-card">
                    <div class="collocation-main">🔗 ${escapeHtml(c.phrase)}</div>
                    <div class="collocation-meaning">📖 ${escapeHtml(c.meaning)}</div>
                    <div class="collocation-example">📝 ${escapeHtml(c.example)}</div>
                    <div style="font-size:13px;color:var(--text-light);">${escapeHtml(c.exampleCn)}</div>
                    <div class="collocation-diff">💡 辨析：${escapeHtml(c.differentiation)}</div>
                </div>
            `).join('')}
        </div>`;
    }

    function renderCollocationsExercise() {
        const exercises = LearningData.collocations.exercises;
        const idx = state.collocations.exerciseIndex;

        if (idx >= exercises.length) {
            const pct = Math.round(state.collocations.exerciseScore / exercises.length * 100);
            saveProgress({
                collocationsCorrect: (getProgress().collocationsCorrect || 0) + state.collocations.exerciseScore,
                collocationsTotal: (getProgress().collocationsTotal || 0) + exercises.length
            });
            return `
            <div class="quiz-container">
                <div class="quiz-score">
                    <div class="big-score">${pct}分</div>
                    <p style="font-size:18px;">✅ ${state.collocations.exerciseScore} / ${exercises.length} 题正确</p>
                    <p style="color:var(--text-secondary);">${pct >= 80 ? '🏆 太棒了！' : pct >= 60 ? '👍 不错！' : '💪 再练一次吧！'}</p>
                    <button class="btn btn-primary" onclick="App.retryCollocationsExercise()">🔄 重做</button>
                </div>
            </div>`;
        }

        const q = exercises[idx];
        const progressPct = Math.round(idx / exercises.length * 100);

        return `
        <div class="quiz-container">
            <div class="quiz-progress">
                <span>第 ${idx + 1}/${exercises.length} 题</span>
                <div class="progress-bar"><div class="progress-fill" style="width:${progressPct}%"></div></div>
                <span>✅ ${state.collocations.exerciseScore}</span>
            </div>
            <div class="quiz-question">${idx + 1}. ${escapeHtml(q.question)}</div>
            ${q.type === 'choice' ? `
                <div class="quiz-options">
                    ${q.options.map((o, oi) => `
                        <button class="quiz-option" data-idx="${oi}" onclick="App.answerCollocationsExercise(this, ${oi})">
                            ${String.fromCharCode(65 + oi)}. ${escapeHtml(o)}
                        </button>
                    `).join('')}
                </div>
            ` : `
                <input type="text" class="quiz-input" id="collocationFillInput" placeholder="请输入答案..." onkeydown="if(event.key==='Enter')App.submitCollocationFill()">
                <button class="btn btn-primary btn-sm" onclick="App.submitCollocationFill()">提交</button>
            `}
            <div class="quiz-feedback" id="collocationFeedback"></div>
        </div>`;
    }

    function switchCollocationsTab(tab) {
        state.currentSubTab = tab;
        state.collocations.exerciseIndex = 0;
        state.collocations.exerciseScore = 0;
        state.collocations.exerciseAnswered = false;
        renderPage('collocations');
    }

    function answerCollocationsExercise(el, chosenIdx) {
        if (state.collocations.exerciseAnswered) return;
        state.collocations.exerciseAnswered = true;

        const q = LearningData.collocations.exercises[state.collocations.exerciseIndex];
        const correct = chosenIdx === q.answer;

        if (correct) {
            el.classList.add('correct');
            state.collocations.exerciseScore++;
        } else {
            el.classList.add('wrong');
            el.parentElement.querySelectorAll('.quiz-option').forEach(o => {
                if (parseInt(o.dataset.idx) === q.answer) o.classList.add('correct');
            });
        }

        const fb = document.getElementById('collocationFeedback');
        fb.className = 'quiz-feedback show ' + (correct ? 'correct' : 'wrong');
        fb.textContent = correct ? '✅ 正确！' : `❌ 错误。正确答案是：${q.options[q.answer]}`;

        el.parentElement.querySelectorAll('.quiz-option').forEach(o => o.disabled = true);

        const btn = document.createElement('button');
        btn.className = 'btn btn-primary';
        btn.style.marginTop = '12px';
        btn.textContent = '下一题 ➡️';
        btn.onclick = () => App.nextCollocationExercise();
        el.parentElement.parentElement.appendChild(btn);
    }

    function submitCollocationFill() {
        if (state.collocations.exerciseAnswered) return;
        const input = document.getElementById('collocationFillInput');
        if (!input || !input.value.trim()) return;
        state.collocations.exerciseAnswered = true;

        const q = LearningData.collocations.exercises[state.collocations.exerciseIndex];
        const userAnswer = input.value.trim().toLowerCase();
        const correct = userAnswer === q.answer.toLowerCase();

        input.classList.add(correct ? 'correct' : 'wrong');
        input.disabled = true;
        if (correct) state.collocations.exerciseScore++;

        const fb = document.getElementById('collocationFeedback');
        fb.className = 'quiz-feedback show ' + (correct ? 'correct' : 'wrong');
        fb.textContent = correct ? '✅ 正确！' : `❌ 错误。正确答案是：${q.answer}`;

        input.parentElement.querySelector('.btn')?.remove();
        const btn = document.createElement('button');
        btn.className = 'btn btn-primary';
        btn.style.marginTop = '12px';
        btn.textContent = '下一题 ➡️';
        btn.onclick = () => App.nextCollocationExercise();
        input.parentElement.appendChild(btn);
    }

    function nextCollocationExercise() {
        state.collocations.exerciseIndex++;
        state.collocations.exerciseAnswered = false;
        renderPage('collocations');
    }

    function retryCollocationsExercise() {
        state.collocations.exerciseIndex = 0;
        state.collocations.exerciseScore = 0;
        state.collocations.exerciseAnswered = false;
        renderPage('collocations');
    }

    // ==================== 5. 阅读模块 ====================
    function renderReadingModule() {
        const passages = LearningData.reading.passages;

        if (state.reading.currentPassage) {
            return renderReadingDetail(state.reading.currentPassage);
        }

        return `
        <div class="module-page">
            <div class="module-banner banner-reading">
                <span class="banner-icon">📰</span>
                <div>
                    <h2>阅读练习</h2>
                    <p>分级短文阅读理解，点击生词查看释义，在阅读中提升英语语感！</p>
                </div>
            </div>
            <div style="display:grid;gap:14px;">
                ${passages.map(p => `
                    <div class="reading-card" onclick="App.openReading('${p.id}')">
                        <h3>📄 ${escapeHtml(p.title)}</h3>
                        <div style="display:flex;gap:12px;align-items:center;margin-top:6px;">
                            <span class="reading-level ${p.level === 'easy' ? 'level-easy' : 'level-medium'}">${p.level === 'easy' ? '⭐ 初级' : '⭐⭐ 中级'}</span>
                            <span style="font-size:13px;color:var(--text-light);">${p.wordCount} 词</span>
                            <span style="font-size:13px;color:var(--text-light);">${p.questions.length} 道题</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>`;
    }

    function renderReadingDetail(passageId) {
        const p = LearningData.reading.passages.find(ps => ps.id === passageId);
        if (!p) return renderReadingModule();

        // 处理短文中的生词，标记为可点击
        let contentHtml = escapeHtml(p.content);
        p.vocabulary.forEach(v => {
            const regex = new RegExp(`\\b(${v.word})\\b`, 'gi');
            contentHtml = contentHtml.replace(regex,
                `<span class="tooltip-word" onclick="event.stopPropagation();App.showWordPopup(event, '${v.word}', '${v.meaning}')">$1</span>`);
        });
        contentHtml = contentHtml.replace(/\n/g, '<br>');

        const submitted = state.reading.submitted;

        return `
        <div class="module-page">
            <div class="module-banner banner-reading">
                <span class="banner-icon">📰</span>
                <div>
                    <h2>${escapeHtml(p.title)}</h2>
                    <p>
                        <span class="reading-level ${p.level === 'easy' ? 'level-easy' : 'level-medium'}">${p.level === 'easy' ? '⭐ 初级' : '⭐⭐ 中级'}</span>
                        ${p.wordCount} 词 · ${p.questions.length} 道题
                    </p>
                </div>
            </div>
            <button class="btn btn-back" onclick="App.backToReadingList()">← 返回列表</button>

            <!-- 短文区 -->
            <div class="quiz-container" style="line-height:2;font-size:16px;">
                <h4>📄 阅读短文（点击<span style="color:var(--blue-primary);">蓝色下划线</span>单词查看释义）</h4>
                <div style="margin-top:12px;">${contentHtml}</div>
                ${p.vocabulary.length ? `
                <div style="margin-top:16px;padding:12px;background:var(--blue-light);border-radius:8px;font-size:14px;">
                    <strong>📖 生词表：</strong>
                    ${p.vocabulary.map(v => `${v.word}（${v.meaning}）`).join('、')}
                </div>` : ''}
            </div>

            <!-- 理解题 -->
            <div class="quiz-container" style="margin-top:16px;">
                <h4>📝 阅读理解题</h4>
                ${p.questions.map((q, qi) => {
                    if (q.type === 'choice') {
                        return `
                        <div style="margin:16px 0;">
                            <div style="font-weight:600;margin-bottom:8px;">${qi + 1}. ${escapeHtml(q.question)}</div>
                            <div class="quiz-options" style="display:flex;flex-direction:column;gap:6px;">
                                ${q.options.map((o, oi) => `
                                    <button class="quiz-option ${submitted ? (oi === q.answer ? 'correct' : (state.reading.answers[qi] === oi ? 'wrong' : '')) : (state.reading.answers[qi] === oi ? 'active' : '')}"
                                        data-qi="${qi}" data-oi="${oi}"
                                        onclick="App.answerReadingQ(${qi}, ${oi})"
                                        ${submitted ? 'disabled' : ''}>
                                        ${String.fromCharCode(65 + oi)}. ${escapeHtml(o)}
                                    </button>
                                `).join('')}
                            </div>
                        </div>`;
                    } else if (q.type === 'tf') {
                        return `
                        <div style="margin:16px 0;">
                            <div style="font-weight:600;margin-bottom:8px;">${qi + 1}. ${escapeHtml(q.question)}（判断对错）</div>
                            <div style="display:flex;gap:10px;">
                                <button class="quiz-option ${submitted ? (q.answer === true ? 'correct' : (state.reading.answers[qi] === true ? 'wrong' : '')) : (state.reading.answers[qi] === true ? 'active' : '')}"
                                    style="flex:1;text-align:center;"
                                    onclick="App.answerReadingTF(${qi}, true)"
                                    ${submitted ? 'disabled' : ''}>✅ 正确（T）</button>
                                <button class="quiz-option ${submitted ? (q.answer === false ? 'correct' : (state.reading.answers[qi] === false ? 'wrong' : '')) : (state.reading.answers[qi] === false ? 'active' : '')}"
                                    style="flex:1;text-align:center;"
                                    onclick="App.answerReadingTF(${qi}, false)"
                                    ${submitted ? 'disabled' : ''}>❌ 错误（F）</button>
                            </div>
                        </div>`;
                    }
                    return '';
                }).join('')}

                ${!submitted ? `
                    <button class="btn btn-success" onclick="App.submitReading()" style="margin-top:12px;">📩 提交答案</button>
                ` : `
                    <div style="padding:20px;text-align:center;background:var(--green-light);border-radius:12px;margin-top:16px;">
                        <div style="font-size:36px;font-weight:800;color:var(--green-dark);">${state.reading.score} / ${p.questions.length}</div>
                        <p style="color:var(--green-dark);">正确率 ${Math.round(state.reading.score / p.questions.length * 100)}%</p>
                        <button class="btn btn-outline" onclick="App.retryReading()">🔄 重新作答</button>
                    </div>
                `}
            </div>
        </div>`;
    }

    function openReading(id) {
        state.reading.currentPassage = id;
        state.reading.answers = {};
        state.reading.score = 0;
        state.reading.submitted = false;
        renderPage('reading');
    }

    function backToReadingList() {
        state.reading.currentPassage = null;
        state.reading.answers = {};
        state.reading.score = 0;
        state.reading.submitted = false;
        renderPage('reading');
    }

    function answerReadingQ(qi, oi) {
        if (state.reading.submitted) return;
        state.reading.answers[qi] = oi;
        // 刷新阅读详情页
        renderPage('reading');
    }

    function answerReadingTF(qi, val) {
        if (state.reading.submitted) return;
        state.reading.answers[qi] = val;
        renderPage('reading');
    }

    function submitReading() {
        const p = LearningData.reading.passages.find(ps => ps.id === state.reading.currentPassage);
        if (!p) return;
        state.reading.submitted = true;

        let score = 0;
        p.questions.forEach((q, qi) => {
            if (q.type === 'choice' && state.reading.answers[qi] === q.answer) score++;
            else if (q.type === 'tf' && state.reading.answers[qi] === q.answer) score++;
        });
        state.reading.score = score;

        saveProgress({
            readingCompleted: (getProgress().readingCompleted || 0) + 1,
            readingCorrect: (getProgress().readingCorrect || 0) + score,
            readingTotal: (getProgress().readingTotal || 0) + p.questions.length
        });
        renderPage('reading');
    }

    function retryReading() {
        state.reading.answers = {};
        state.reading.score = 0;
        state.reading.submitted = false;
        renderPage('reading');
    }

    function showWordPopup(event, word, meaning) {
        // 移除旧弹窗
        const oldP = document.querySelector('.word-popup');
        if (oldP) oldP.remove();

        const popup = document.createElement('div');
        popup.className = 'word-popup';
        popup.innerHTML = `
            <div class="popup-word">📖 ${escapeHtml(word)}</div>
            <div class="popup-meaning">${escapeHtml(meaning)}</div>
            <button class="btn btn-sm btn-primary" style="margin-top:8px;" onclick="App.speakWord('${escapeHtml(word)}')">🔊 朗读</button>
            <button style="float:right;margin-top:8px;background:none;border:none;cursor:pointer;font-size:16px;" onclick="this.parentElement.remove()">✕</button>
        `;
        popup.style.left = Math.min(event.clientX, window.innerWidth - 290) + 'px';
        popup.style.top = (event.clientY + 20) + 'px';
        document.body.appendChild(popup);

        // 点击其他地方关闭
        setTimeout(() => {
            const closeHandler = (e) => {
                if (!popup.contains(e.target)) {
                    popup.remove();
                    document.removeEventListener('click', closeHandler);
                }
            };
            document.addEventListener('click', closeHandler);
        }, 100);
    }

    // ==================== 6. 写作模块 ====================
    function renderWritingModule() {
        const templates = LearningData.writing.templates;

        if (state.writing.currentTemplate) {
            return renderWritingDetail(state.writing.currentTemplate);
        }

        return `
        <div class="module-page">
            <div class="module-banner banner-writing">
                <span class="banner-icon">✏️</span>
                <div>
                    <h2>作文指导</h2>
                    <p>常见作文模板+范文+好词好句，还有写作练习区帮你动手写！</p>
                </div>
            </div>
            <div style="display:grid;gap:14px;">
                ${templates.map(t => `
                    <div class="writing-card" onclick="App.openWriting('${t.id}')">
                        <h3 style="font-size:18px;">${escapeHtml(t.title)}</h3>
                        <p style="color:var(--text-secondary);font-size:14px;margin-top:4px;">类型：${escapeHtml(t.type)}</p>
                    </div>
                `).join('')}
            </div>
        </div>`;
    }

    function renderWritingDetail(templateId) {
        const t = LearningData.writing.templates.find(tp => tp.id === templateId);
        if (!t) return renderWritingModule();

        const text = state.writing.draftText;
        const wordCount = text.replace(/\s/g, '').length;
        const hasOpening = /hello|dear|大家好|我的名字|我叫|my name|nowadays|recently/i.test(text);
        const hasClosing = /thank|谢谢|总之|in a word|in conclusion|best wishes|yours|looking forward|welcome/i.test(text);

        return `
        <div class="module-page">
            <div class="module-banner banner-writing">
                <span class="banner-icon">✏️</span>
                <div>
                    <h2>${escapeHtml(t.title)}</h2>
                    <p>类型：${escapeHtml(t.type)}</p>
                </div>
            </div>
            <button class="btn btn-back" onclick="App.backToWritingList()">← 返回列表</button>

            <!-- 范文展示 -->
            <div class="quiz-container">
                <h4>📝 范文</h4>
                <div style="white-space:pre-wrap;line-height:2;margin-top:10px;background:#fafafa;padding:16px;border-radius:8px;color:var(--text-primary);">${escapeHtml(t.sample)}</div>
            </div>

            <!-- 好词好句 -->
            <div class="quiz-container" style="margin-top:14px;">
                <h4>🌟 好词好句积累</h4>
                <ul style="list-style:disc;padding-left:20px;line-height:2;">
                    ${t.goodPhrases.map(p => `<li>${escapeHtml(p)}</li>`).join('')}
                </ul>
            </div>

            <!-- 写作思路 -->
            <div class="quiz-container" style="margin-top:14px;">
                <h4>💡 写作思路提示</h4>
                <div style="line-height:1.9;">${t.tips}</div>
            </div>

            <!-- 写作练习区 -->
            <div class="writing-practice-area" style="margin-top:14px;">
                <h4 style="margin-bottom:12px;">🖊️ 写作练习区</h4>
                <p style="font-size:13px;color:var(--text-secondary);margin-bottom:8px;">参考上面的模板和范文，在这里练习写作吧！</p>
                <textarea id="writingArea" placeholder="在这里开始写你的作文...&#10;&#10;提示：&#10;- 先用一两句话开头&#10;- 中间段落展开写&#10;- 最后用总结性的话结尾" oninput="App.updateWritingStats()">${escapeHtml(text)}</textarea>
                <div class="writing-stats">
                    <div>📝 字数：<span class="stat-value" id="wordCount">${wordCount}</span></div>
                    <div>${hasOpening ? '✅' : '⚠️'} 开头句：<span class="stat-value" style="color:${hasOpening ? 'var(--green-primary)' : 'var(--yellow-primary)'};">${hasOpening ? '已包含' : '尚未包含'}</span></div>
                    <div>${hasClosing ? '✅' : '⚠️'} 结尾句：<span class="stat-value" style="color:${hasClosing ? 'var(--green-primary)' : 'var(--yellow-primary)'};">${hasClosing ? '已包含' : '尚未包含'}</span></div>
                </div>
                <ul class="writing-checklist">
                    <li>${hasOpening ? '✅' : '⬜'} 包含开头句（如打招呼、自我介绍、引出话题）</li>
                    <li>${hasClosing ? '✅' : '⬜'} 包含结尾句（如总结、致谢、展望未来）</li>
                    <li>${wordCount >= 50 ? '✅' : '⬜'} 字数达到50字以上（当前${wordCount}字）</li>
                </ul>
                <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;">
                    <button class="btn btn-primary" onclick="App.saveWritingDraft()">💾 保存草稿</button>
                    <button class="btn btn-outline" onclick="App.clearWritingDraft()">🗑️ 清空重写</button>
                </div>
                ${state.writing.draftSaved ? '<p style="color:var(--green-primary);margin-top:8px;">✅ 草稿已保存到本地！</p>' : ''}
            </div>
        </div>`;
    }

    function openWriting(id) {
        state.writing.currentTemplate = id;
        state.writing.draftText = loadWritingDraft(id);
        state.writing.draftSaved = false;
        renderPage('writing');
    }

    function backToWritingList() {
        state.writing.currentTemplate = null;
        state.writing.draftSaved = false;
        renderPage('writing');
    }

    function loadWritingDraft(templateId) {
        try {
            return localStorage.getItem('writing_draft_' + templateId) || '';
        } catch (e) {
            return '';
        }
    }

    function saveWritingDraft() {
        const textarea = document.getElementById('writingArea');
        if (!textarea) return;
        const text = textarea.value;
        state.writing.draftText = text;
        try {
            localStorage.setItem('writing_draft_' + state.writing.currentTemplate, text);
            state.writing.draftSaved = true;
            saveProgress({ writingSubmitted: (getProgress().writingSubmitted || 0) + 1 });
        } catch (e) {
            alert('保存失败，localStorage 可能已满。');
        }
        renderPage('writing');
    }

    function clearWritingDraft() {
        state.writing.draftText = '';
        state.writing.draftSaved = false;
        try {
            localStorage.removeItem('writing_draft_' + state.writing.currentTemplate);
        } catch (e) {}
        renderPage('writing');
    }

    function updateWritingStats() {
        const textarea = document.getElementById('writingArea');
        if (!textarea) return;
        const text = textarea.value;
        state.writing.draftText = text;
        const wordCount = text.replace(/\s/g, '').length;
        const hasOpening = /hello|dear|大家好|我的名字|我叫|my name|nowadays|recently/i.test(text);
        const hasClosing = /thank|谢谢|总之|in a word|in conclusion|best wishes|yours|looking forward|welcome/i.test(text);

        const wcEl = document.getElementById('wordCount');
        if (wcEl) wcEl.textContent = wordCount;

        // 刷新整个写作详情页以更新检查列表
        // 使用节流避免频繁渲染
        clearTimeout(state.writing._throttle);
        state.writing._throttle = setTimeout(() => {
            renderPage('writing');
        }, 800);
    }

    // ==================== 事件绑定 ====================
    function bindModuleEvents(page) {
        // 绑定桌面导航
        document.querySelectorAll('.nav-item').forEach(el => {
            el.onclick = function(e) {
                e.preventDefault();
                navigate(this.dataset.page);
            };
        });

        // 绑定移动导航
        document.querySelectorAll('.mobile-nav-item').forEach(el => {
            el.onclick = function(e) {
                e.preventDefault();
                navigate(this.dataset.page);
                toggleMobileMenu();
            };
        });

        // 写作模块：实时更新统计
        if (page === 'writing') {
            const textarea = document.getElementById('writingArea');
            if (textarea) {
                textarea.oninput = updateWritingStats;
            }
        }
    }

    // ==================== 键盘导航 ====================
    document.addEventListener('keydown', function(e) {
        // 在填空输入框中按回车提交
        if (e.key === 'Enter') {
            const fillInput = document.getElementById('fillInput');
            const grammarFill = document.getElementById('grammarFillInput');
            const collocationFill = document.getElementById('collocationFillInput');
            if (document.activeElement === fillInput) submitWordsFill();
            else if (document.activeElement === grammarFill) submitGrammarFill();
            else if (document.activeElement === collocationFill) submitCollocationFill();
        }
    });

    // ==================== 初始化 ====================
    function init() {
        // 初始化词汇学习进度计数
        const progress = getProgress();
        if (!progress.wordsLearned) {
            // 首次使用，计算初始数据
            let totalWords = 0;
            LearningData.words.categories.forEach(c => { totalWords += c.words.length; });
            saveProgress({ wordsLearned: totalWords });
        }

        // 渲染首页
        renderPage('home');

        // 绑定导航事件
        bindModuleEvents('home');

        console.log('🌟 英语乐园已就绪！');
        console.log('📊 学习进度：', getProgress());
    }

    // ==================== 导出公共 API ====================
    return {
        navigate,
        toggleMobileMenu,
        // 首页
        getProgress,
        // 单词
        switchWordsTab,
        filterWords,
        answerWordsQuiz,
        submitWordsFill,
        nextWordsQuiz,
        retryWordsQuiz,
        speakWord,
        // 语法
        switchGrammarTab,
        openGrammarTopic,
        backToGrammarList,
        openGrammarExercise,
        answerGrammarExercise,
        submitGrammarFill,
        nextGrammarExercise,
        retryGrammarExercise,
        // 短语
        filterPhrases,
        searchPhrases,
        // 词组
        switchCollocationsTab,
        answerCollocationsExercise,
        submitCollocationFill,
        nextCollocationExercise,
        retryCollocationsExercise,
        // 阅读
        openReading,
        backToReadingList,
        answerReadingQ,
        answerReadingTF,
        submitReading,
        retryReading,
        showWordPopup,
        // 写作
        openWriting,
        backToWritingList,
        saveWritingDraft,
        clearWritingDraft,
        updateWritingStats,
        // 初始化
        init
    };

})();

// ==================== 页面加载完成后初始化 ====================
document.addEventListener('DOMContentLoaded', function() {
    App.init();
});
