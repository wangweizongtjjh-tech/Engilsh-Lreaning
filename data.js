/* ============================================================
   英语乐园 - 学习内容数据
   包含：单词、语法、短语、词组、阅读、作文 六大模块
   所有内容面向初中学生（12-15岁），难度初级到中级
   ============================================================ */

const LearningData = {

    /* ========================================================
       1. 单词学习 - 按主题分类
       每个单词：word(单词), phonetic(音标), meaning(中文释义),
                example(例句), exampleCn(例句翻译)
       ======================================================== */
    words: {
        categories: [
            {
                id: 'animals',
                name: '🐾 动物',
                words: [
                    { word: 'cat', phonetic: '/kæt/', meaning: '猫', example: 'The cat is sleeping on the sofa.', exampleCn: '猫正在沙发上睡觉。' },
                    { word: 'dog', phonetic: '/dɒɡ/', meaning: '狗', example: 'I walk my dog every morning.', exampleCn: '我每天早上遛狗。' },
                    { word: 'elephant', phonetic: '/ˈelɪfənt/', meaning: '大象', example: 'Elephants are the largest land animals.', exampleCn: '大象是最大的陆地动物。' },
                    { word: 'rabbit', phonetic: '/ˈræbɪt/', meaning: '兔子', example: 'The rabbit has long ears.', exampleCn: '兔子有长长的耳朵。' },
                    { word: 'panda', phonetic: '/ˈpændə/', meaning: '熊猫', example: 'Pandas love eating bamboo.', exampleCn: '熊猫喜欢吃竹子。' },
                    { word: 'tiger', phonetic: '/ˈtaɪɡər/', meaning: '老虎', example: 'The tiger is a dangerous animal.', exampleCn: '老虎是危险的动物。' },
                    { word: 'monkey', phonetic: '/ˈmʌŋki/', meaning: '猴子', example: 'Monkeys are very clever and funny.', exampleCn: '猴子非常聪明有趣。' },
                    { word: 'bird', phonetic: '/bɜːrd/', meaning: '鸟', example: 'A little bird is singing in the tree.', exampleCn: '一只小鸟在树上唱歌。' },
                ]
            },
            {
                id: 'food',
                name: '🍎 食物',
                words: [
                    { word: 'apple', phonetic: '/ˈæpl/', meaning: '苹果', example: 'An apple a day keeps the doctor away.', exampleCn: '一天一苹果，医生远离我。' },
                    { word: 'bread', phonetic: '/bred/', meaning: '面包', example: 'I had some bread and milk for breakfast.', exampleCn: '我早餐吃了一些面包和牛奶。' },
                    { word: 'rice', phonetic: '/raɪs/', meaning: '米饭', example: 'Chinese people eat rice almost every day.', exampleCn: '中国人几乎每天都吃米饭。' },
                    { word: 'chicken', phonetic: '/ˈtʃɪkɪn/', meaning: '鸡肉', example: 'My mom makes delicious chicken soup.', exampleCn: '我妈妈做的鸡汤很好喝。' },
                    { word: 'vegetable', phonetic: '/ˈvedʒtəbl/', meaning: '蔬菜', example: 'You should eat more vegetables.', exampleCn: '你应该多吃蔬菜。' },
                    { word: 'chocolate', phonetic: '/ˈtʃɒklət/', meaning: '巧克力', example: 'I got a box of chocolate on my birthday.', exampleCn: '我生日那天收到了一盒巧克力。' },
                    { word: 'noodle', phonetic: '/ˈnuːdl/', meaning: '面条', example: 'Beef noodles are my favorite food.', exampleCn: '牛肉面是我最喜欢的食物。' },
                ]
            },
            {
                id: 'school',
                name: '📚 学校用品',
                words: [
                    { word: 'library', phonetic: '/ˈlaɪbrəri/', meaning: '图书馆', example: 'I go to the library after school.', exampleCn: '我放学后去图书馆。' },
                    { word: 'pencil', phonetic: '/ˈpensl/', meaning: '铅笔', example: 'Please write your name with a pencil.', exampleCn: '请用铅笔写下你的名字。' },
                    { word: 'notebook', phonetic: '/ˈnəʊtbʊk/', meaning: '笔记本', example: 'I bought a new notebook for English class.', exampleCn: '我为英语课买了一本新笔记本。' },
                    { word: 'homework', phonetic: '/ˈhəʊmwɜːrk/', meaning: '家庭作业', example: 'We have a lot of homework today.', exampleCn: '我们今天有很多家庭作业。' },
                    { word: 'teacher', phonetic: '/ˈtiːtʃər/', meaning: '老师', example: 'Our English teacher is very kind.', exampleCn: '我们的英语老师非常和蔼。' },
                    { word: 'classroom', phonetic: '/ˈklæsruːm/', meaning: '教室', example: 'The classroom is clean and bright.', exampleCn: '教室干净明亮。' },
                    { word: 'dictionary', phonetic: '/ˈdɪkʃəneri/', meaning: '词典', example: 'You can look up new words in the dictionary.', exampleCn: '你可以在词典里查生词。' },
                    { word: 'blackboard', phonetic: '/ˈblækbɔːrd/', meaning: '黑板', example: 'The teacher wrote the answer on the blackboard.', exampleCn: '老师把答案写在了黑板上。' },
                ]
            },
            {
                id: 'daily',
                name: '🏠 日常用语',
                words: [
                    { word: 'hello', phonetic: '/həˈləʊ/', meaning: '你好', example: 'Hello, nice to meet you!', exampleCn: '你好，很高兴认识你！' },
                    { word: 'thank', phonetic: '/θæŋk/', meaning: '感谢', example: 'Thank you for helping me.', exampleCn: '谢谢你帮助我。' },
                    { word: 'sorry', phonetic: '/ˈsɒri/', meaning: '抱歉', example: 'I am sorry for being late.', exampleCn: '抱歉我迟到了。' },
                    { word: 'please', phonetic: '/pliːz/', meaning: '请', example: 'Could you please open the window?', exampleCn: '请你能打开窗户吗？' },
                    { word: 'friend', phonetic: '/frend/', meaning: '朋友', example: 'She is my best friend.', exampleCn: '她是我最好的朋友。' },
                    { word: 'family', phonetic: '/ˈfæməli/', meaning: '家庭', example: 'I love my family very much.', exampleCn: '我非常爱我的家人。' },
                    { word: 'weather', phonetic: '/ˈweðər/', meaning: '天气', example: 'The weather is sunny today.', exampleCn: '今天天气晴朗。' },
                    { word: 'birthday', phonetic: '/ˈbɜːrθdeɪ/', meaning: '生日', example: 'When is your birthday?', exampleCn: '你的生日是什么时候？' },
                ]
            },
            {
                id: 'body',
                name: '🏃 身体部位',
                words: [
                    { word: 'head', phonetic: '/hed/', meaning: '头', example: 'He nodded his head.', exampleCn: '他点了点头。' },
                    { word: 'hand', phonetic: '/hænd/', meaning: '手', example: 'Wash your hands before eating.', exampleCn: '吃饭前要洗手。' },
                    { word: 'eye', phonetic: '/aɪ/', meaning: '眼睛', example: 'She has beautiful blue eyes.', exampleCn: '她有一双美丽的蓝眼睛。' },
                    { word: 'ear', phonetic: '/ɪr/', meaning: '耳朵', example: 'Rabbits have long ears.', exampleCn: '兔子有长耳朵。' },
                    { word: 'mouth', phonetic: '/maʊθ/', meaning: '嘴巴', example: 'Open your mouth and say "Ah".', exampleCn: '张开嘴说"啊"。' },
                ]
            },
            {
                id: 'colors',
                name: '🎨 颜色',
                words: [
                    { word: 'red', phonetic: '/red/', meaning: '红色', example: 'The apple is red.', exampleCn: '苹果是红色的。' },
                    { word: 'blue', phonetic: '/bluː/', meaning: '蓝色', example: 'The sky is blue.', exampleCn: '天空是蓝色的。' },
                    { word: 'green', phonetic: '/ɡriːn/', meaning: '绿色', example: 'The grass is green in spring.', exampleCn: '春天草是绿色的。' },
                    { word: 'yellow', phonetic: '/ˈjeləʊ/', meaning: '黄色', example: 'The sun is yellow and bright.', exampleCn: '太阳又黄又亮。' },
                    { word: 'white', phonetic: '/waɪt/', meaning: '白色', example: 'Snow is white.', exampleCn: '雪是白色的。' },
                ]
            }
        ],
        // 单词测验题库（选择题）
        quiz: [
            { type: 'choice', question: '"apple" 的中文意思是？', options: ['香蕉', '苹果', '橙子', '葡萄'], answer: 1 },
            { type: 'choice', question: '"图书馆" 用英语怎么说？', options: ['classroom', 'bookstore', 'library', 'office'], answer: 2 },
            { type: 'choice', question: '"She is my best ___." (朋友)', options: ['family', 'teacher', 'friend', 'sister'], answer: 2 },
            { type: 'choice', question: '"The cat is sleeping ___ the sofa." (在……上面)', options: ['in', 'on', 'under', 'at'], answer: 1 },
            { type: 'choice', question: '下面哪个单词表示"大象"？', options: ['rabbit', 'tiger', 'monkey', 'elephant'], answer: 3 },
            { type: 'choice', question: '"Pandas love eating ___." (竹子)', options: ['rice', 'bamboo', 'bread', 'grass'], answer: 1 },
            { type: 'choice', question: '"An apple a day keeps the ___ away."', options: ['teacher', 'doctor', 'mother', 'father'], answer: 1 },
            { type: 'choice', question: '"Hello, nice to ___ you!" (认识)', options: ['meet', 'see', 'look', 'watch'], answer: 0 },
            { type: 'fill', question: '请拼写："天气"的英文单词是 w______', answer: 'weather' },
            { type: 'fill', question: '请拼写："生日"的英文单词是 b______', answer: 'birthday' },
        ]
    },

    /* ========================================================
       2. 语法学习 - 按知识点分模块
       每个知识点：topic(标题), rules(规则说明),
                   examples(正反例句), commonMistakes(常见错误),
                   exercises(配套练习)
       ======================================================== */
    grammar: {
        topics: [
            {
                id: 'present-simple',
                title: '一般现在时',
                icon: '⏰',
                rules: `
                    <p><strong>一、用法</strong></p>
                    <p>一般现在时用来表示：</p>
                    <ul>
                        <li>经常性、习惯性的动作（如：I <strong>get up</strong> at 6:00 every day.）</li>
                        <li>现在的状态或特征（如：She <strong>is</strong> a student.）</li>
                        <li>客观事实和普遍真理（如：The earth <strong>goes</strong> around the sun.）</li>
                    </ul>
                    <p><strong>二、构成</strong></p>
                    <p>主语 + 动词原形（主语为第三人称单数时动词加 -s 或 -es）</p>
                    <p><strong>三、时间标志词</strong></p>
                    <p>always, usually, often, sometimes, every day, on Sundays 等</p>
                `,
                examples: {
                    correct: [
                        'I play basketball after school every day.',
                        'She reads English books in the morning.',
                        'They are good friends.',
                        'The sun rises in the east.'
                    ],
                    incorrect: [
                        'She read English books in the morning. ❌ (read → reads)',
                        'He go to school by bus. ❌ (go → goes)',
                        'I playing basketball every day. ❌ (playing → play)'
                    ]
                },
                commonMistakes: [
                    '第三人称单数忘记加 -s/-es（He like apples. ❌ → He likes apples. ✅）',
                    'be 动词与实义动词混用（I am go to school. ❌ → I go to school. ✅）',
                    '时间状语位置错误（I every day go to school. ❌ → I go to school every day. ✅）'
                ],
                exercises: [
                    { type: 'choice', question: 'She ___ to school by bus every day.', options: ['go', 'goes', 'going', 'gone'], answer: 1 },
                    { type: 'choice', question: 'The earth ___ around the sun.', options: ['move', 'moves', 'moving', 'moved'], answer: 1 },
                    { type: 'choice', question: 'I ___ my homework after dinner.', options: ['do', 'does', 'doing', 'did'], answer: 0 },
                    { type: 'fill', question: 'He ___ (play) football on Sundays. (用所给词的适当形式填空)', answer: 'plays' },
                    { type: 'choice', question: 'They ___ students. They are teachers.', options: ['is', 'am', 'are', 'is not'], answer: 3 }
                ]
            },
            {
                id: 'present-continuous',
                title: '现在进行时',
                icon: '🏃',
                rules: `
                    <p><strong>一、用法</strong></p>
                    <p>现在进行时用来表示：</p>
                    <ul>
                        <li>此刻正在进行的动作（如：I <strong>am reading</strong> a book now.）</li>
                        <li>现阶段一直在进行的动作（如：We <strong>are studying</strong> English this term.）</li>
                    </ul>
                    <p><strong>二、构成</strong></p>
                    <p>主语 + am/is/are + 动词的现在分词（-ing形式）</p>
                    <p><strong>三、时间标志词</strong></p>
                    <p>now, right now, at the moment, look, listen 等</p>
                `,
                examples: {
                    correct: [
                        'I am doing my homework now.',
                        'She is singing in the music room.',
                        'They are playing football on the playground.',
                        'Look! The bus is coming!'
                    ],
                    incorrect: [
                        'I doing my homework now. ❌ (缺少 am)',
                        'She is sing in the room. ❌ (sing → singing)',
                        'They playing football now. ❌ (缺少 are)'
                    ]
                },
                commonMistakes: [
                    '忘记 be 动词（He reading a book. ❌ → He is reading a book. ✅）',
                    '忘记动词加 -ing（She is run. ❌ → She is running. ✅）',
                    '与一般现在时混淆（I am getting up at 6:00 every day. ❌ → I get up at 6:00 every day. ✅）'
                ],
                exercises: [
                    { type: 'choice', question: 'Listen! The girl ___ in the next room.', options: ['sings', 'is singing', 'sing', 'sang'], answer: 1 },
                    { type: 'choice', question: 'We ___ for the bus now.', options: ['wait', 'waits', 'are waiting', 'waited'], answer: 2 },
                    { type: 'choose', question: 'Look! The boys ___ (swim) in the pool. (选择正确形式)', options: ['swim', 'swims', 'swimming', 'are swimming'], answer: 3 },
                    { type: 'fill', question: 'She is ___ (read) a storybook now.', answer: 'reading' },
                    { type: 'choice', question: 'It\'s 8 p.m. My mother ___ TV.', options: ['watch', 'watches', 'is watching', 'watched'], answer: 2 }
                ]
            },
            {
                id: 'past-simple',
                title: '一般过去时',
                icon: '📅',
                rules: `
                    <p><strong>一、用法</strong></p>
                    <p>一般过去时用来表示过去某个时间发生的动作或存在的状态。</p>
                    <p><strong>二、构成</strong></p>
                    <p>主语 + 动词过去式</p>
                    <ul>
                        <li>be 动词：was/were</li>
                        <li>规则动词：动词原形 + ed</li>
                        <li>不规则动词：需单独记忆（如 go→went, see→saw）</li>
                    </ul>
                    <p><strong>三、时间标志词</strong></p>
                    <p>yesterday, last week, two days ago, in 2020 等</p>
                `,
                examples: {
                    correct: [
                        'I went to the park yesterday.',
                        'She was very happy last night.',
                        'They played basketball after school.',
                        'We had a great time at the party.'
                    ],
                    incorrect: [
                        'I go to the park yesterday. ❌ (go → went)',
                        'She is very happy last night. ❌ (is → was)',
                        'They play basketball yesterday. ❌ (play → played)'
                    ]
                },
                commonMistakes: [
                    '不规则动词过去式写错（goed ❌ → went ✅）',
                    '时间状语与现在时混用（I went to school every day. ❌ → I go to school every day. ✅）',
                    'did 后面动词用过去式（Did you went? ❌ → Did you go? ✅）'
                ],
                exercises: [
                    { type: 'choice', question: 'I ___ a film with my friend yesterday.', options: ['watch', 'watches', 'watched', 'watching'], answer: 2 },
                    { type: 'choice', question: 'She ___ at home last Sunday.', options: ['is', 'was', 'were', 'are'], answer: 1 },
                    { type: 'choice', question: 'They ___ to Beijing last summer.', options: ['go', 'goes', 'went', 'going'], answer: 2 },
                    { type: 'fill', question: 'He ___ (buy) a new phone last week. (用buy的过去式填空)', answer: 'bought' },
                    { type: 'choice', question: 'Did you ___ breakfast this morning?', options: ['had', 'have', 'has', 'having'], answer: 1 }
                ]
            },
            {
                id: 'comparative-superlative',
                title: '比较级与最高级',
                icon: '📊',
                rules: `
                    <p><strong>一、比较级</strong></p>
                    <p>表示两者之间的比较："A 比 B 更……"</p>
                    <ul>
                        <li>单音节/少数双音节：adj + er（tall → taller, big → bigger）</li>
                        <li>多音节：more + adj（beautiful → more beautiful）</li>
                        <li>句型：A + be + 比较级 + than + B</li>
                    </ul>
                    <p><strong>二、最高级</strong></p>
                    <p>表示三者或以上中"最……"</p>
                    <ul>
                        <li>单音节：adj + est（tall → tallest）</li>
                        <li>多音节：most + adj（beautiful → most beautiful）</li>
                        <li>最高级前通常加 the</li>
                    </ul>
                `,
                examples: {
                    correct: [
                        'Tom is taller than Jack.',
                        'This book is more interesting than that one.',
                        'She is the tallest girl in our class.',
                        'This is the most beautiful flower I have ever seen.'
                    ],
                    incorrect: [
                        'Tom is more tall than Jack. ❌ (more tall → taller)',
                        'She is the most tallest. ❌ (双重最高级)',
                        'He is taller. ❌ (缺少 than，比较对象不完整)'
                    ]
                },
                commonMistakes: [
                    '多音节词误用 -er/-est（beautifuler ❌ → more beautiful ✅）',
                    '单音节词误用 more（more big ❌ → bigger ✅）',
                    '最高级忘记加 the（She is tallest. ❌ → She is the tallest. ✅）',
                    '不规则变化记错（good → gooder ❌ → better ✅, bad → badder ❌ → worse ✅）'
                ],
                exercises: [
                    { type: 'choice', question: 'My sister is ___ than me.', options: ['tall', 'taller', 'tallest', 'more tall'], answer: 1 },
                    { type: 'choice', question: 'This is ___ movie I have ever seen.', options: ['good', 'better', 'best', 'the best'], answer: 3 },
                    { type: 'choice', question: 'Which is ___, the sun or the moon?', options: ['big', 'bigger', 'biggest', 'the biggest'], answer: 1 },
                    { type: 'choice', question: 'The weather today is ___ than yesterday.', options: ['bad', 'worse', 'worst', 'badder'], answer: 1 },
                    { type: 'fill', question: 'China is ___ (large) than Japan. (用适当形式填空)', answer: 'larger' }
                ]
            },
            {
                id: 'clauses',
                title: '简单从句（宾语从句/状语从句）',
                icon: '🔗',
                rules: `
                    <p><strong>一、宾语从句</strong></p>
                    <p>在句中充当宾语的从句，常用 that, if/whether, wh- 词引导。</p>
                    <ul>
                        <li>I think <strong>(that)</strong> he is right. 我认为他是对的。</li>
                        <li>I don't know <strong>if</strong> she will come. 我不知道她是否会来。</li>
                    </ul>
                    <p><strong>二、状语从句</strong></p>
                    <p>修饰主句中的动词、形容词或副词。</p>
                    <ul>
                        <li>时间状语从句：用 when, while, before, after 等（When I arrived, he had left.）</li>
                        <li>条件状语从句：用 if, unless 等（If it rains, we will stay at home.）</li>
                        <li>原因状语从句：用 because, since 等（I stayed at home because it rained.）</li>
                    </ul>
                `,
                examples: {
                    correct: [
                        'I think (that) English is very useful.',
                        'She asked me if I liked music.',
                        'When I grow up, I want to be a teacher.',
                        'If it is sunny tomorrow, we will go hiking.'
                    ],
                    incorrect: [
                        'I think he is wrong? ❌ (标点错误，不是疑问句)',
                        'If it will rain tomorrow, I stay home. ❌ (if从句用一般现在时表将来)',
                        'Because he was ill, so he didn\'t come. ❌ (because和so不能同时用)'
                    ]
                },
                commonMistakes: [
                    'because 和 so 同时使用（Because..., so... ❌ → Because..., ... ✅）',
                    'if 从句中误用将来时（If it will rain ❌ → If it rains ✅）',
                    '宾语从句语序错误（I don\'t know what is he doing. ❌ → I don\'t know what he is doing. ✅）'
                ],
                exercises: [
                    { type: 'choice', question: 'I don\'t know ___ he will come tomorrow.', options: ['that', 'if', 'what', 'which'], answer: 1 },
                    { type: 'choice', question: 'If it ___ tomorrow, we will stay at home.', options: ['rain', 'rains', 'will rain', 'raining'], answer: 1 },
                    { type: 'choice', question: 'She was late ___ the bus broke down.', options: ['so', 'but', 'because', 'and'], answer: 2 },
                    { type: 'choice', question: 'I think ___ English is very important.', options: ['that', 'if', 'what', 'whether'], answer: 0 },
                    { type: 'fill', question: '___ (当……的时候) I came home, my mother was cooking.', answer: 'When' }
                ]
            }
        ]
    },

    /* ========================================================
       3. 短语学习 - 按分类浏览
       每个短语：phrase(短语), meaning(释义), example(例句),
                  exampleCn(例句翻译), collocation(常见搭配)
       ======================================================== */
    phrases: {
        categories: [
            {
                id: 'verb-phrases',
                name: '🔧 动词短语',
                items: [
                    { phrase: 'look forward to', meaning: '期待；盼望', example: 'I am looking forward to your visit.', exampleCn: '我期待你的来访。', collocation: 'look forward to + n./doing' },
                    { phrase: 'be good at', meaning: '擅长于', example: 'She is good at playing the piano.', exampleCn: '她擅长弹钢琴。', collocation: 'be good at + n./doing' },
                    { phrase: 'take care of', meaning: '照顾；照看', example: 'Please take care of my dog when I am away.', exampleCn: '我不在时请照顾我的狗。', collocation: 'take care of + sb./sth.' },
                    { phrase: 'give up', meaning: '放弃', example: 'Never give up your dream.', exampleCn: '永远不要放弃你的梦想。', collocation: 'give up + n./doing' },
                    { phrase: 'put on', meaning: '穿上；戴上', example: 'Put on your coat. It\'s cold outside.', exampleCn: '穿上外套，外面冷。', collocation: 'put on + 衣物' },
                    { phrase: 'turn on/off', meaning: '打开/关掉', example: 'Please turn off the light before you leave.', exampleCn: '离开前请关灯。', collocation: 'turn on/off + 电器/灯' },
                    { phrase: 'get up', meaning: '起床', example: 'I usually get up at 6:30.', exampleCn: '我通常六点半起床。', collocation: 'get up + at + 时间' },
                    { phrase: 'look for', meaning: '寻找', example: 'I am looking for my keys.', exampleCn: '我在找我的钥匙。', collocation: 'look for + sb./sth.' },
                ]
            },
            {
                id: 'prep-phrases',
                name: '📍 介词短语',
                items: [
                    { phrase: 'in front of', meaning: '在……前面', example: 'There is a tree in front of my house.', exampleCn: '我家前面有一棵树。', collocation: 'in front of + 地点' },
                    { phrase: 'at the end of', meaning: '在……末尾/尽头', example: 'You will find the shop at the end of the street.', exampleCn: '在街道尽头你会找到那家店。', collocation: 'at the end of + 地点/时间' },
                    { phrase: 'in the middle of', meaning: '在……中间', example: 'She sat in the middle of the room.', exampleCn: '她坐在房间中间。', collocation: 'in the middle of + 地点' },
                    { phrase: 'by the way', meaning: '顺便说一下', example: 'By the way, have you finished your homework?', exampleCn: '顺便问一下，你做完作业了吗？', collocation: '用于转换话题' },
                    { phrase: 'on time', meaning: '准时', example: 'Please come to school on time.', exampleCn: '请准时到校。', collocation: 'be/come/arrive + on time' },
                ]
            },
            {
                id: 'other-phrases',
                name: '📌 其他常用短语',
                items: [
                    { phrase: 'a lot of', meaning: '许多；大量', example: 'There are a lot of books in the library.', exampleCn: '图书馆里有很多书。', collocation: 'a lot of + 可数/不可数名词' },
                    { phrase: 'all kinds of', meaning: '各种各样的', example: 'There are all kinds of flowers in the garden.', exampleCn: '花园里有各种各样的花。', collocation: 'all kinds of + n.' },
                    { phrase: 'each other', meaning: '互相', example: 'We should help each other.', exampleCn: '我们应该互相帮助。', collocation: '动词 + each other' },
                    { phrase: 'had better', meaning: '最好（做某事）', example: 'You had better go to bed early tonight.', exampleCn: '你今晚最好早点睡觉。', collocation: 'had better + 动词原形' },
                    { phrase: 'used to', meaning: '过去常常', example: 'I used to live in Shanghai.', exampleCn: '我过去住在上海。', collocation: 'used to + 动词原形' },
                ]
            }
        ]
    },

    /* ========================================================
       4. 词组学习 - 固定词组/习惯用语
       每个词组：phrase(词组), meaning(释义), example(例句),
                  exampleCn(例句翻译), differentiation(辨析)
       ======================================================== */
    collocations: {
        items: [
            {
                phrase: 'as soon as',
                meaning: '一……就……',
                example: 'I will call you as soon as I arrive.',
                exampleCn: '我一到就给你打电话。',
                differentiation: '强调两个动作紧密相连。区别于 when（当……时），as soon as 更强调"立即"。'
            },
            {
                phrase: 'in order to',
                meaning: '为了……',
                example: 'He got up early in order to catch the first bus.',
                exampleCn: '为了赶上第一班公交车，他早早起床。',
                differentiation: '表示目的。可与 so as to 互换，但 in order to 可放在句首，so as to 不能。'
            },
            {
                phrase: 'not only...but also...',
                meaning: '不但……而且……',
                example: 'She is not only clever but also hardworking.',
                exampleCn: '她不但聪明而且勤奋。',
                differentiation: '连接两个并列成分。区别于 both...and...，not only...but also... 更强调后者。'
            },
            {
                phrase: 'either...or...',
                meaning: '要么……要么……；或者……或者……',
                example: 'You can either stay here or come with us.',
                exampleCn: '你要么待在这里，要么跟我们走。',
                differentiation: '表示二选一。区别于 neither...nor...（两者都不），either...or... 是肯定两者中的一个。'
            },
            {
                phrase: 'neither...nor...',
                meaning: '既不……也不……',
                example: 'He neither smokes nor drinks.',
                exampleCn: '他既不抽烟也不喝酒。',
                differentiation: '对两者都否定。区别于 either...or...（二选一），neither...nor... 是否定两者。'
            },
            {
                phrase: 'so...that...',
                meaning: '如此……以至于……',
                example: 'The box is so heavy that I cannot carry it.',
                exampleCn: '箱子太重了，我搬不动。',
                differentiation: 'so 后面接形容词/副词。区别于 such...that...（such 后接名词）。例：It is such a heavy box that I cannot carry it.'
            },
            {
                phrase: 'too...to...',
                meaning: '太……而不能……',
                example: 'He is too young to go to school.',
                exampleCn: '他太小了，还不能上学。',
                differentiation: '表示否定含义。可与 so...that...can\'t 互换。例：He is so young that he can\'t go to school.'
            },
            {
                phrase: 'the more...the more...',
                meaning: '越……就越……',
                example: 'The more you read, the more you will learn.',
                exampleCn: '你读得越多，学到的就越多。',
                differentiation: '表示两个事物同步变化。前后都用比较级。区别于 as...as...（和……一样），后者表示同等程度。'
            }
        ],
        // 词组填空练习
        exercises: [
            { type: 'fill', question: 'I will tell him the news ___ ___ ___ he comes back. (一……就……)', answer: 'as soon as' },
            { type: 'fill', question: 'She got up early ___ ___ ___ catch the train. (为了……)', answer: 'in order to' },
            { type: 'choice', question: 'He can speak ___ English ___ French.', options: ['either...or...', 'neither...nor...', 'both...and...', 'not only...but also...'], answer: 2, hint: '两种语言都会说' },
            { type: 'choice', question: 'The bag is ___ heavy ___ I can\'t lift it.', options: ['so...that...', 'too...to...', 'such...that...', 'as...as...'], answer: 0 },
            { type: 'choice', question: '___ you study, ___ grades you will get.', options: ['The more...the better', 'More...better', 'The most...the best', 'Much...better'], answer: 0 },
        ]
    },

    /* ========================================================
       5. 阅读学习 - 短文+理解题
       每篇：id, title(标题), level(easy/medium), content(短文),
             questions(理解题), wordCount(字数)
       ======================================================== */
    reading: {
        passages: [
            {
                id: 'r1',
                title: 'My School Life',
                level: 'easy',
                wordCount: 130,
                content: `My name is Li Hua. I am 13 years old. I study at No.1 Middle School. I go to school from Monday to Friday. My school starts at 8:00 a.m. and ends at 4:30 p.m. I have seven classes every day. My favorite subject is English because I think it is very useful and interesting. My English teacher, Miss Wang, is very kind and patient. After school, I often play basketball with my friends on the playground. I love my school life very much.`,
                vocabulary: [
                    { word: 'subject', meaning: '学科；科目' },
                    { word: 'useful', meaning: '有用的' },
                    { word: 'patient', meaning: '耐心的' },
                    { word: 'playground', meaning: '操场' }
                ],
                questions: [
                    { type: 'choice', question: 'How old is Li Hua?', options: ['11', '12', '13', '14'], answer: 2 },
                    { type: 'choice', question: 'Why does Li Hua like English?', options: ['Because it is easy', 'Because it is useful and interesting', 'Because the teacher is strict', 'Because he has few classes'], answer: 1 },
                    { type: 'tf', question: 'Li Hua goes to school on Saturdays.', answer: false },
                    { type: 'tf', question: 'Miss Wang is Li Hua\'s English teacher.', answer: true },
                    { type: 'choice', question: 'What does Li Hua often do after school?', options: ['Read books', 'Play basketball', 'Watch TV', 'Do homework'], answer: 1 }
                ]
            },
            {
                id: 'r2',
                title: 'A Visit to the Zoo',
                level: 'easy',
                wordCount: 160,
                content: `Last Sunday, my family and I went to the zoo. The weather was sunny and warm. We saw many animals there. First, we watched the monkeys. They were jumping and playing. They looked very funny. Then we went to see the elephants. They were so big! My little sister was a little scared, but she liked the pandas best. The pandas were eating bamboo and they looked very cute. We also saw lions, tigers, and beautiful birds. We took many photos. At noon, we had a picnic on the grass. It was a wonderful day!`,
                vocabulary: [
                    { word: 'scared', meaning: '害怕的' },
                    { word: 'bamboo', meaning: '竹子' },
                    { word: 'cute', meaning: '可爱的' },
                    { word: 'picnic', meaning: '野餐' }
                ],
                questions: [
                    { type: 'choice', question: 'When did they go to the zoo?', options: ['Last Saturday', 'Last Sunday', 'This Sunday', 'Yesterday'], answer: 1 },
                    { type: 'choice', question: 'What animal did the little sister like best?', options: ['Monkeys', 'Elephants', 'Pandas', 'Lions'], answer: 2 },
                    { type: 'tf', question: 'The monkeys were sleeping when they saw them.', answer: false },
                    { type: 'tf', question: 'They had a picnic at noon.', answer: true },
                    { type: 'choice', question: 'How was the weather that day?', options: ['Rainy', 'Cloudy', 'Sunny and warm', 'Cold'], answer: 2 }
                ]
            },
            {
                id: 'r3',
                title: 'How to Keep Healthy',
                level: 'medium',
                wordCount: 200,
                content: `Everyone wants to be healthy. But how can we keep healthy? Here are some tips. First, you should eat a balanced diet. Eat more vegetables and fruit, and eat less junk food. Drinking enough water is also very important — at least 8 glasses a day. Second, you need to exercise regularly. You don't have to do difficult sports. Walking, running, or riding a bike for 30 minutes a day is enough. Third, getting enough sleep is necessary. Teenagers need about 8 to 10 hours of sleep every night. Don't stay up too late. Finally, keep a positive attitude. Smile more and don't worry too much. Health is the most important thing in our life.`,
                vocabulary: [
                    { word: 'balanced', meaning: '均衡的' },
                    { word: 'regularly', meaning: '有规律地' },
                    { word: 'necessary', meaning: '必要的' },
                    { word: 'attitude', meaning: '态度' }
                ],
                questions: [
                    { type: 'choice', question: 'How many tips does the passage give?', options: ['Two', 'Three', 'Four', 'Five'], answer: 2 },
                    { type: 'choice', question: 'How much water should we drink every day?', options: ['At least 5 glasses', 'At least 8 glasses', 'At least 10 glasses', 'As little as possible'], answer: 1 },
                    { type: 'tf', question: 'Teenagers need about 6 hours of sleep every night.', answer: false },
                    { type: 'choice', question: 'Which of the following is NOT mentioned as a tip?', options: ['Eat a balanced diet', 'Exercise regularly', 'Study hard', 'Keep a positive attitude'], answer: 2 },
                    { type: 'tf', question: 'Walking for 30 minutes a day is good for health.', answer: true }
                ]
            },
            {
                id: 'r4',
                title: 'The Internet and Our Life',
                level: 'medium',
                wordCount: 230,
                content: `The Internet has become an important part of our daily life. We use it to search for information, do online shopping, chat with friends, and even take online classes. However, like a coin has two sides, the Internet also has its problems. Too much screen time is bad for our eyes. Some students spend too much time playing online games and forget about their homework. Also, not everything on the Internet is true. We should learn to tell the difference between real and fake information. To use the Internet wisely, we should set a time limit, use it for learning, and never share our personal information online. Remember, the Internet is a good servant but a bad master.`,
                vocabulary: [
                    { word: 'information', meaning: '信息' },
                    { word: 'fake', meaning: '虚假的' },
                    { word: 'servant', meaning: '仆人' },
                    { word: 'master', meaning: '主人' }
                ],
                questions: [
                    { type: 'choice', question: 'What is the main idea of this passage?', options: ['The Internet is useless', 'We should use the Internet wisely', 'Online games are fun', 'Shopping online is easy'], answer: 1 },
                    { type: 'choice', question: 'What does "a coin has two sides" mean in Chinese?', options: ['硬币有两面', '事物都有两面性', '两枚硬币', '硬币很值钱'], answer: 1 },
                    { type: 'tf', question: 'Everything on the Internet is true.', answer: false },
                    { type: 'choice', question: 'Which of the following is a good Internet habit?', options: ['Spending all day playing games', 'Sharing personal information online', 'Using it for learning with a time limit', 'Believing everything you read online'], answer: 2 },
                    { type: 'tf', question: 'The Internet is a good servant but a bad master.', answer: true }
                ]
            },
            {
                id: 'r5',
                title: 'My Summer Vacation Plan',
                level: 'easy',
                wordCount: 150,
                content: `Summer vacation is coming soon. I am very excited because I have a great plan. First, I will finish my homework in the first two weeks so that I can enjoy the rest of the vacation. Then, my family and I are going to visit my grandparents in the countryside. They live near a beautiful lake. I can go fishing with my grandpa and help my grandma in the garden. After that, I want to learn swimming. My friend Tom said he could teach me. I also plan to read three English storybooks to improve my English. I believe this summer vacation will be fun and meaningful!`,
                vocabulary: [
                    { word: 'excited', meaning: '兴奋的；激动的' },
                    { word: 'countryside', meaning: '乡村' },
                    { word: 'improve', meaning: '提高；改善' },
                    { word: 'meaningful', meaning: '有意义的' }
                ],
                questions: [
                    { type: 'choice', question: 'When will the writer finish his homework?', options: ['At the end of vacation', 'In the first two weeks', 'He won\'t do it', 'In the middle of vacation'], answer: 1 },
                    { type: 'choice', question: 'Where do the grandparents live?', options: ['In the city', 'Near a lake in the countryside', 'By the sea', 'In another country'], answer: 1 },
                    { type: 'tf', question: 'The writer wants to learn swimming from his friend Tom.', answer: true },
                    { type: 'choice', question: 'How many English storybooks does he plan to read?', options: ['Two', 'Three', 'Four', 'Five'], answer: 1 },
                    { type: 'tf', question: 'The writer thinks the summer vacation will be boring.', answer: false }
                ]
            }
        ]
    },

    /* ========================================================
       6. 作文学习 - 模板+范文+写作指导
       每个模板：id, title, type(作文类型), sample(范文),
                 tips(写作提示), goodPhrases(好词好句)
       ======================================================== */
    writing: {
        templates: [
            {
                id: 'w1',
                title: '📝 自我介绍',
                type: 'Introduce Yourself',
                sample: `Hello, everyone! My name is Li Ming. I am 13 years old. I am a student from Class 2, Grade 8. I am tall and a little shy, but I like making friends. My favorite subject is English because I think it is very interesting. In my free time, I enjoy reading books and playing basketball. I also like listening to music. I want to be a teacher when I grow up because I want to help others learn. Thank you!`,
                tips: `
                    <ul>
                        <li><strong>开头：</strong>打招呼 + 你的名字和年龄</li>
                        <li><strong>中间：</strong>介绍你的外貌、性格、爱好和喜欢的科目</li>
                        <li><strong>结尾：</strong>说说你的梦想或目标 + 致谢</li>
                    </ul>
                `,
                goodPhrases: [
                    'My name is... / I am... years old.',
                    'My favorite subject is...',
                    'In my free time, I enjoy...',
                    'I want to be... when I grow up.',
                    'a little shy (有点害羞)',
                    'making friends (交朋友)'
                ]
            },
            {
                id: 'w2',
                title: '✉️ 书信写作',
                type: 'Write a Letter',
                sample: `Dear Tom,

How are you? I hope everything is going well with you.

I am writing to tell you about my recent school life. We had a sports meeting last week. I took part in the 100-meter race and won the third place! I was very excited. Our class also won the basketball game. Everyone cheered and felt proud.

By the way, summer vacation is coming. Do you have any plans? I am thinking about visiting Beijing. Maybe we can go together!

Please write back soon and tell me about your life.

Best wishes,
Li Hua`,
                tips: `
                    <ul>
                        <li><strong>称呼：</strong>Dear + 收信人名字，后面加逗号</li>
                        <li><strong>开头问候：</strong>How are you? / I hope you are well.</li>
                        <li><strong>正文：</strong>写你要告诉对方的事情</li>
                        <li><strong>结尾：</strong>表达期待回复 + 祝福语（Best wishes / Yours）</li>
                    </ul>
                `,
                goodPhrases: [
                    'How are you? I hope everything is going well.',
                    'I am writing to tell you about...',
                    'By the way, ... (顺便说一下)',
                    'Please write back soon.',
                    'Best wishes / Yours sincerely,',
                    'took part in (参加了)',
                    'felt proud (感到骄傲)'
                ]
            },
            {
                id: 'w3',
                title: '🌴 我的暑假生活',
                type: 'My Summer Vacation',
                sample: `My summer vacation was wonderful and meaningful. During the vacation, I did many interesting things.

First, I finished all my summer homework in the first week, so I could enjoy the rest of the vacation without worrying. Then, I went to visit my grandparents in the countryside. The air there was fresh, and I could see many beautiful stars at night. I also helped my grandma water the vegetables in the garden. It was tiring but fun.

Besides that, I read three English books. They were a little difficult for me, but I learned many new words. I also practiced swimming with my friend. I am not very good at it now, but I will keep trying.

In a word, my summer vacation was great. I not only had fun but also learned a lot. I am looking forward to the next vacation!`,
                tips: `
                    <ul>
                        <li><strong>开头：</strong>总的来说，暑假过得怎么样（wonderful / busy / relaxing）</li>
                        <li><strong>中间：</strong>用 First, Then, Besides that 等连接词，写2-3件具体的事</li>
                        <li><strong>结尾：</strong>总结感受 + 展望未来</li>
                    </ul>
                `,
                goodPhrases: [
                    'During the vacation, I...',
                    'First... Then... Besides that...',
                    'It was tiring but fun.',
                    'In a word, ... (总之)',
                    'I not only had fun but also learned a lot.',
                    'I am looking forward to...',
                    'without worrying (不用担心的)'
                ]
            },
            {
                id: 'w4',
                title: '🏙️ 介绍家乡',
                type: 'My Hometown',
                sample: `My hometown is a beautiful city called Hangzhou. It is in the east of China. Hangzhou is famous for the West Lake. Many tourists come to visit it every year.

The weather in my hometown is warm and wet. Spring is the best season because all the flowers come out and the city becomes a big garden. There are also many delicious foods in Hangzhou, such as Dongpo Pork and Longjing tea.

I love my hometown very much. If you come to Hangzhou, I will be happy to show you around! Welcome to my hometown!`,
                tips: `
                    <ul>
                        <li><strong>开头：</strong>家乡的名称和地理位置</li>
                        <li><strong>中间：</strong>描述家乡的特色（风景、天气、美食、文化等）</li>
                        <li><strong>结尾：</strong>表达对家乡的热爱 + 欢迎别人来游玩</li>
                    </ul>
                `,
                goodPhrases: [
                    'My hometown is... It is in the... of China.',
                    '... is famous for...',
                    'Spring is the best season because...',
                    'such as... (例如)',
                    'If you come to..., I will...',
                    'show you around (带你参观)'
                ]
            },
            {
                id: 'w5',
                title: '📱 议论文：手机使用的利与弊',
                type: 'Opinion Essay: Mobile Phones',
                sample: `Nowadays, mobile phones are very popular among middle school students. But different people have different opinions about whether students should use mobile phones.

Some people think mobile phones are useful. With mobile phones, students can search for information easily, use learning apps, and keep in touch with their parents. However, other people disagree. They say that mobile phones can distract students from their studies. Some students spend too much time playing games or watching videos on their phones.

In my opinion, mobile phones themselves are not bad. The key is how we use them. If we use them wisely and set a time limit, mobile phones can be a great tool for learning. But if we can't control ourselves, we should stay away from them.

What do you think?`,
                tips: `
                    <ul>
                        <li><strong>开头：</strong>引出话题 + 点出争议的存在</li>
                        <li><strong>中间：</strong>正方观点（好处）+ 反方观点（坏处）</li>
                        <li><strong>结尾：</strong>你的个人观点 + 建议</li>
                    </ul>
                `,
                goodPhrases: [
                    'Nowadays, ... are very popular among...',
                    'Different people have different opinions about...',
                    'Some people think... However, other people disagree.',
                    'In my opinion, ...',
                    'The key is how we...',
                    'keep in touch with (保持联系)',
                    'distract...from... (使……分心)'
                ]
            }
        ]
    }
};
