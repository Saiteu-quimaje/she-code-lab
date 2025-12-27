// ==================== 全局变量 ====================
let currentPage = 1;
let selectedHouse = null;

// 学院信息
const houseInfo = {
    gryffindor: { name: '格兰芬多', icon: '🦁', color: '#740001' },
    ravenclaw: { name: '拉文克劳', icon: '🦅', color: '#0e1a40' },
    hufflepuff: { name: '赫奇帕奇', icon: '🦡', color: '#ecb939' },
    slytherin: { name: '斯莱特林', icon: '🐍', color: '#1a472a' }
};

// ==================== 页面跳转函数 ====================
function showPage(pageNumber) {
    // 隐藏所有页面
    for (let i = 1; i <= 4; i++) {
        const page = document.getElementById(`page${i}`);
        if (page) {
            page.style.display = 'none';
        }
    }

    // 显示目标页面
    const targetPage = document.getElementById(`page${pageNumber}`);
    if (targetPage) {
        targetPage.style.display = 'block';
        targetPage.style.animation = 'none';
        setTimeout(() => {
            targetPage.style.animation = 'fadeIn 1s ease-out';
        }, 10);
    }

    currentPage = pageNumber;

    // 魔法粒子爆发效果
    if (pageNumber === 2 || pageNumber === 4) {
        createMagicBurst();
    }

    // 第2页入场动画
    if (pageNumber === 2) {
        triggerSortingPageAnimations();
    }

    // 第3页入场动画
    if (pageNumber === 3) {
        setTimeout(() => {
            triggerQuestionPageAnimations();
        }, 500);
    }
}

// ==================== 首页钥匙交互 ====================
document.addEventListener('DOMContentLoaded', () => {
    const ancientKey = document.getElementById('ancientKey');
    const portalEffect = document.getElementById('portalEffect');

    if (ancientKey) {
        ancientKey.addEventListener('click', () => {
            // 添加点击动画类
            ancientKey.classList.add('clicked');

            // 激活传送门效果
            portalEffect.classList.add('active');

            // 播放音效（可选）
            // playSound('portal');

            // 延迟后跳转到学院分院页
            setTimeout(() => {
                showPage(2);
            }, 1500);
        });
    }

    // 初始化魔法粒子
    console.log('✨ 霍格沃茨答案书已加载...');
    console.log('⚡ 准备好进入魔法世界了吗？');
});

// ==================== 第2页入场动画序列 ====================
function triggerSortingPageAnimations() {
    // 1. 飞路粉隧道动画
    const flooTunnel = document.getElementById('flooTunnel');
    if (flooTunnel) {
        flooTunnel.classList.add('active');
        setTimeout(() => {
            flooTunnel.classList.remove('active');
        }, 2000);
    }

    // 2. 城堡剪影显现
    setTimeout(() => {
        const castle = document.getElementById('castleSilhouette');
        if (castle) {
            castle.classList.add('active');
        }
    }, 1000);

    // 3. 欢迎文字浮现
    setTimeout(() => {
        const welcome = document.getElementById('welcomeSection');
        if (welcome) {
            welcome.classList.add('active');
        }
    }, 1500);

    // 4. 分院帽对话框出现
    setTimeout(() => {
        const hatContainer = document.getElementById('sortingHatContainer');
        if (hatContainer) {
            hatContainer.classList.add('active');
        }
    }, 2000);

    // 5. 学院选择网格显现
    setTimeout(() => {
        const housesGrid = document.getElementById('housesGrid');
        if (housesGrid) {
            housesGrid.classList.add('active');
        }
    }, 2500);
}

// ==================== 学院选择功能（新版） ====================
function selectHouseWithAnimation(house) {
    selectedHouse = house;
    const info = houseInfo[house];

    // 1. 禁用所有学院卡片
    document.querySelectorAll('.house-item').forEach(item => {
        item.style.pointerEvents = 'none';
        item.style.opacity = '0.3';
    });

    // 2. 高亮选中的学院
    const selectedItem = document.querySelector(`[data-house="${house}"]`);
    if (selectedItem) {
        selectedItem.style.opacity = '1';
        selectedItem.style.transform = 'scale(1.15)';
    }

    // 3. 触发学院光效覆盖层
    const glowOverlay = document.getElementById('houseGlowOverlay');
    if (glowOverlay) {
        glowOverlay.className = `house-glow-overlay active ${house}`;
    }

    // 4. 创建魔法粒子爆发
    createMagicBurst();

    // 5. 延迟后自动跳转到问题输入页
    setTimeout(() => {
        showPage(3);
        updateCurrentHouseDisplay();
    }, 1200);
}

// 学院卡片点击事件（新版）
document.addEventListener('DOMContentLoaded', () => {
    const houseItems = document.querySelectorAll('.house-item');

    houseItems.forEach(item => {
        item.addEventListener('click', () => {
            const house = item.getAttribute('data-house');
            selectHouseWithAnimation(house);
        });
    });

    // "返回首页"按钮点击事件
    const backToHomeBtn = document.getElementById('backToHome');
    if (backToHomeBtn) {
        backToHomeBtn.addEventListener('click', () => {
            showPage(1);
            // 重置钥匙状态
            const ancientKey = document.getElementById('ancientKey');
            if (ancientKey) {
                ancientKey.classList.remove('clicked');
            }
            // 重置第2页动画状态
            resetSortingPageAnimations();
        });
    }
});

// ==================== 学院选择功能 ====================
function selectHouse(house) {
    selectedHouse = house;
    const info = houseInfo[house];

    // 高亮选中的卡片
    document.querySelectorAll('.house-card').forEach(card => {
        card.classList.remove('selected');
        card.style.opacity = '0.5';
    });

    const selectedCard = document.querySelector(`[data-house="${house}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
        selectedCard.style.opacity = '1';
    }

    // 显示选中信息
    const selectedHouseDiv = document.getElementById('selectedHouse');
    const houseNameHighlight = selectedHouseDiv.querySelector('.house-name-highlight');

    selectedHouseDiv.style.display = 'block';
    houseNameHighlight.textContent = info.name;
    houseNameHighlight.style.color = info.color;

    // 启用"继续"按钮
    const proceedBtn = document.getElementById('proceedToQuestion');
    if (proceedBtn) {
        proceedBtn.disabled = false;
    }

    // 创建魔法粒子
    createMagicBurst();
}

// 学院卡片点击事件
document.addEventListener('DOMContentLoaded', () => {
    const houseCards = document.querySelectorAll('.house-card');

    houseCards.forEach(card => {
        card.addEventListener('click', () => {
            const house = card.getAttribute('data-house');
            selectHouse(house);
        });
    });

    // "继续"按钮点击事件
    const proceedBtn = document.getElementById('proceedToQuestion');
    if (proceedBtn) {
        proceedBtn.disabled = true;
        proceedBtn.addEventListener('click', () => {
            if (selectedHouse) {
                showPage(3);
                updateCurrentHouseDisplay();
            }
        });
    }

    // "返回首页"按钮点击事件
    const backToHomeBtn = document.getElementById('backToHome');
    if (backToHomeBtn) {
        backToHomeBtn.addEventListener('click', () => {
            showPage(1);
            // 重置钥匙状态
            const ancientKey = document.getElementById('ancientKey');
            if (ancientKey) {
                ancientKey.classList.remove('clicked');
            }
        });
    }
});

// ==================== 更新当前学院显示 ====================
function updateCurrentHouseDisplay() {
    const houseBadge = document.querySelector('.house-badge');
    if (houseBadge && selectedHouse) {
        const info = houseInfo[selectedHouse];
        houseBadge.textContent = `${info.icon} ${info.name}`;
    }
}

// ==================== 第3页入场动画 ====================
function triggerQuestionPageAnimations() {
    // 触发羽毛笔书写动画
    const quillText = document.getElementById('quillText');
    if (quillText) {
        const message = "亲爱的小巫师，今天，是什么在困扰你？写下你的疑问，让魔法为你指引方向...";
        typeWriter(quillText, message, 50);
    }
}

// ==================== 重置第2页动画状态 ====================
function resetSortingPageAnimations() {
    selectedHouse = null;

    // 重置飞路粉动画
    const flooTunnel = document.getElementById('flooTunnel');
    if (flooTunnel) {
        flooTunnel.classList.remove('active');
    }

    // 重置城堡剪影
    const castle = document.getElementById('castleSilhouette');
    if (castle) {
        castle.classList.remove('active');
    }

    // 重置欢迎文字
    const welcome = document.getElementById('welcomeSection');
    if (welcome) {
        welcome.classList.remove('active');
    }

    // 重置分院帽
    const hatContainer = document.getElementById('sortingHatContainer');
    if (hatContainer) {
        hatContainer.classList.remove('active');
    }

    // 重置学院网格
    const housesGrid = document.getElementById('housesGrid');
    if (housesGrid) {
        housesGrid.classList.remove('active');
    }

    // 重置学院卡片状态
    document.querySelectorAll('.house-item').forEach(item => {
        item.style.pointerEvents = 'auto';
        item.style.opacity = '1';
        item.style.transform = '';
    });

    // 重置光效覆盖层
    const glowOverlay = document.getElementById('houseGlowOverlay');
    if (glowOverlay) {
        glowOverlay.className = 'house-glow-overlay';
    }

    // 重置分院帽宣布
    const announcement = document.getElementById('hatAnnouncement');
    if (announcement) {
        announcement.classList.remove('active');
    }
}

// ==================== 问题分类 ====================
function categorizeQuestion(question) {
    if (!question) return 'general';

    const q = question.toLowerCase();

    for (const [category, keywords] of Object.entries(questionCategories)) {
        for (const keyword of keywords) {
            if (q.includes(keyword)) {
                return category;
            }
        }
    }

    return 'general';
}

// ==================== 答案生成（使用智谱AI） ====================
async function generateAnswer(question, context) {
    try {
        // 构建角色列表
        const allCharacters = Object.values(characterEncouragement).flat();

        // 随机选择一个角色
        const selectedCharacter = allCharacters[Math.floor(Math.random() * allCharacters.length)];
        const characterName = selectedCharacter.character;
        const characterAvatar = selectedCharacter.avatar;

        // 构建学院信息
        let houseContext = '';
        if (selectedHouse) {
            const info = houseInfo[selectedHouse];
            houseContext = `用户属于${info.name}学院，这个学院的特点是：${getHouseTraits(selectedHouse)}。`;
        }

        // 构建提示词
        const prompt = `你是一位霍格沃茨的智者，正在回答一位小巫师的问题。

问题："${question}"

${houseContext}

请按照以下要求回答：

1. 生成一个简短、诗意、相对模糊的答案语句（15-25字）。这个答案应该：
   - 带有魔法和神秘色彩
   - 给人启发和希望，但不是直接指导
   - 类似于"答案之书"的风格
   - 不要过于具体，让用户自己去领悟

2. 以${characterName}的语气和风格，对这个答案进行解读（80-150字）。解读应该：
   - 符合该角色在哈利波特系列中的性格特点
   - 贴合用户的具体问题
   - 温暖、鼓励、富有同理心
   - 可以适当引用该角色的经典台词或经历
   - 用第一人称"我"来表达，就像角色本人在和用户对话

请严格按照以下JSON格式返回，不要包含任何其他文字：
{
  "answer": "答案语句",
  "interpretation": "角色解读内容",
  "character": "${characterName}"
}`;

        // 调用智谱AI API
        const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer e467d6d521504b9ea961446523149eaa.BMxy3rQmU54Ds3Z3'
            },
            body: JSON.stringify({
                model: 'glm-4.7',
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.9,
                max_tokens: 2000
            })
        });

        if (!response.ok) {
            throw new Error(`API请求失败: ${response.status}`);
        }

        const data = await response.json();

        if (data.choices && data.choices[0] && data.choices[0].message) {
            const content = data.choices[0].message.content;

            // 尝试解析JSON响应
            let result;
            try {
                result = JSON.parse(content);
            } catch (parseError) {
                // 如果解析失败，使用文本内容作为答案
                result = {
                    answer: "命运为你准备了最好的答案",
                    interpretation: content,
                    character: characterName
                };
            }

            return {
                category: 'general',
                answer: result.answer,
                interpretation: result.interpretation,
                character: {
                    character: characterName,
                    avatar: characterAvatar
                }
            };
        } else {
            throw new Error('API响应格式错误');
        }
    } catch (error) {
        console.error('调用智谱AI失败:', error);

        // 降级方案：使用本地数据
        const category = categorizeQuestion(question);
        const answers = bookAnswers[category] || bookAnswers.general;
        const selectedAnswer = answers[Math.floor(Math.random() * answers.length)];

        const characters = characterEncouragement[category] || characterEncouragement.general;
        const selectedCharacter = characters[Math.floor(Math.random() * characters.length)];

        return {
            category: category,
            answer: selectedAnswer,
            interpretation: "魔法为你指引方向。相信过程，答案会自然显现。",
            character: selectedCharacter
        };
    }
}

// 获取学院特点描述
function getHouseTraits(house) {
    const traits = {
        gryffindor: '勇气、胆识、气魄',
        slytherin: '野心、精明、领导力',
        ravenclaw: '智慧、创造力、博学',
        hufflepuff: '忠诚、诚实、勤奋'
    };
    return traits[house] || '';
}

// ==================== 打字机效果 ====================
async function typeWriter(element, text, speed = 30) {
    element.innerHTML = '';

    for (let i = 0; i < text.length; i++) {
        element.innerHTML += text.charAt(i);
        await new Promise(resolve => setTimeout(resolve, speed));
    }
}

// ==================== 开启答案之书 ====================
async function openAnswerBook() {
    const questionInput = document.getElementById('questionInput');
    const revealBtn = document.getElementById('revealBtn');

    const question = questionInput.value.trim();
    const context = '';

    // 验证问题
    if (!question) {
        alert('✨ 请先写下你的问题...');
        questionInput.focus();
        return;
    }

    // 禁用按钮，显示加载状态
    if (revealBtn) {
        revealBtn.disabled = true;
        revealBtn.innerHTML = '<span class="btn-text-decor">✦</span><span class="btn-main-text">魔法思考中...</span><span class="btn-text-decor">✦</span>';
    }

    // 触发火焰燃烧效果
    const burnEffect = document.getElementById('pageBurnEffect');
    if (burnEffect) {
        burnEffect.classList.add('active');
    }

    try {
        // 等待火焰动画
        await new Promise(resolve => setTimeout(resolve, 1500));

        // 生成答案（现在调用智谱AI）
        const result = await generateAnswer(question, context);

        // 切换到答案页
        showPage(4);

        // 更新学院徽章
        updateAnswerHouseBadge();

        // 触发第4页入场动画序列
        await triggerAnswerPageAnimations(result);
    } catch (error) {
        console.error('生成答案时出错:', error);
        alert('✨ 魔法出现了小问题，请稍后再试...');
    } finally {
        // 恢复按钮状态
        if (revealBtn) {
            revealBtn.disabled = false;
            revealBtn.innerHTML = '<span class="btn-text-decor">✦</span><span class="btn-main-text">揭开答案</span><span class="btn-text-decor">✦</span>';
        }
    }
}

// ==================== 第4页入场动画序列 ====================
async function triggerAnswerPageAnimations(result) {
    // 清空之前的内容
    document.getElementById('goldenAnswer').innerHTML = '';
    document.getElementById('interpretationText').innerHTML = '';
    document.getElementById('characterAvatar').textContent = result.character.avatar;
    document.getElementById('characterName').textContent = result.character.character;

    // 重置动画状态
    const quoteCard = document.querySelector('.quote-card');
    const characterSection = document.querySelector('.character-section');
    const fireUnfold = document.getElementById('fireUnfoldEffect');
    const houseGlow = document.getElementById('houseGlowAura');

    if (quoteCard) quoteCard.classList.remove('active');
    if (characterSection) characterSection.classList.remove('active');
    if (fireUnfold) fireUnfold.classList.remove('active');
    if (houseGlow) houseGlow.classList.remove('active');

    // 1. 火焰展开效果 + 学院光晕扩散（同时进行）
    if (fireUnfold) {
        fireUnfold.classList.add('active');
    }

    // 设置学院光晕颜色
    if (houseGlow && selectedHouse) {
        const houseColor = houseInfo[selectedHouse].color;
        houseGlow.style.background = `radial-gradient(circle, ${houseColor} 0%, transparent 70%)`;
        houseGlow.classList.add('active');
    }

    await new Promise(resolve => setTimeout(resolve, 500));

    // 2. 显示台词卡片（从下方淡入）
    if (quoteCard) {
        quoteCard.classList.add('active');
    }

    await new Promise(resolve => setTimeout(resolve, 300));

    // 3. 逐字显示台词
    const quoteElement = document.getElementById('goldenAnswer');
    await typeWriter(quoteElement, result.answer, 40);

    await new Promise(resolve => setTimeout(resolve, 500));

    // 4. 显示角色区域（从右侧滑入）
    if (characterSection) {
        characterSection.classList.add('active');
    }

    await new Promise(resolve => setTimeout(resolve, 300));

    // 5. 逐字显示解读文字（羽毛笔书写效果）
    const interpretationElement = document.getElementById('interpretationText');
    await typeWriter(interpretationElement, result.interpretation, 30);
}

// ==================== 更新答案页学院徽章 ====================
function updateAnswerHouseBadge() {
    const badgeIcon = document.getElementById('badgeIcon');
    const badgeName = document.getElementById('badgeName');

    if (badgeIcon && badgeName && selectedHouse) {
        const info = houseInfo[selectedHouse];
        badgeIcon.textContent = info.icon;
        badgeName.textContent = info.name;
    }
}

// ==================== 事件监听 ====================
// 揭开答案按钮
document.getElementById('revealBtn')?.addEventListener('click', openAnswerBook);

// 返回学院分院页按钮
document.getElementById('backToSorting')?.addEventListener('click', () => {
    showPage(2);
});

// 再次询问按钮
document.getElementById('askAgainBtn')?.addEventListener('click', async () => {
    // 禁用按钮，显示加载状态
    const askAgainBtn = document.getElementById('askAgainBtn');
    if (askAgainBtn) {
        askAgainBtn.disabled = true;
        const originalText = askAgainBtn.innerHTML;
        askAgainBtn.innerHTML = '<span class="btn-icon">🔄</span><span class="btn-text">魔法思考中...</span>';
    }

    try {
        await openAnswerBook();
    } finally {
        // 恢复按钮状态
        if (askAgainBtn) {
            askAgainBtn.disabled = false;
            askAgainBtn.innerHTML = '<span class="btn-icon">🔄</span><span class="btn-text">再次询问</span>';
        }
    }
});

// 新问题按钮
document.getElementById('newQuestionBtn')?.addEventListener('click', () => {
    // 清空输入
    document.getElementById('questionInput').value = '';
    showPage(3);
});

// 保存答案按钮（占位功能）
document.getElementById('saveAnswerBtn')?.addEventListener('click', () => {
    alert('💾 保存功能开发中...\n\n未来可以使用 html2canvas 生成精美的分享图片，带学院风格水印边框！');
});

// Enter 键提交
document.getElementById('questionInput')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        openAnswerBook();
    }
});

// ==================== 魔法粒子系统 ====================
const canvas = document.getElementById('magic-particles');
const ctx = canvas.getContext('2d');

let particles = [];
let mouse = { x: null, y: null };

// 设置 canvas 尺寸
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// 鼠标移动追踪
window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;

    // 添加粒子
    if (Math.random() > 0.7) {
        particles.push(new Particle(mouse.x, mouse.y));
    }
});

// 粒子类
class Particle {
    constructor(x, y) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 1.5;
        this.speedY = (Math.random() - 0.5) * 1.5;
        this.life = 100;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.color = this.getRandomColor();
    }

    getRandomColor() {
        const colors = [
            'rgba(212, 175, 55, ',  // 金色
            'rgba(255, 255, 255, ',  // 白色
            'rgba(147, 112, 219, '   // 紫色
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= 0.5;
        this.opacity -= 0.003;

        // 添加轻微的漂浮效果
        this.speedY -= 0.01;
    }

    draw() {
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// 魔法粒子爆发效果
function createMagicBurst() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    for (let i = 0; i < 50; i++) {
        const angle = (Math.PI * 2 * i) / 50;
        const velocity = Math.random() * 3 + 2;
        const particle = new Particle(centerX, centerY);
        particle.speedX = Math.cos(angle) * velocity;
        particle.speedY = Math.sin(angle) * velocity;
        particle.size = Math.random() * 4 + 2;
        particle.life = 150;
        particles.push(particle);
    }
}

// 自动生成环境粒子
function autoGenerateParticles() {
    if (Math.random() > 0.95) {
        const x = Math.random() * canvas.width;
        const y = canvas.height + 10;
        const particle = new Particle(x, y);
        particle.speedY = -Math.random() * 2 - 1;
        particle.speedX = (Math.random() - 0.5) * 0.5;
        particle.life = 150;
        particles.push(particle);
    }
}

// 动画循环
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 自动生成环境粒子
    autoGenerateParticles();

    // 更新和绘制粒子
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        // 移除死亡粒子
        if (particles[i].life <= 0 || particles[i].opacity <= 0) {
            particles.splice(i, 1);
            i--;
        }
    }

    requestAnimationFrame(animate);
}

// 启动粒子系统
animate();

// ==================== 音效函数（可选） ====================
function playSound(type) {
    // 这里可以添加音效
    // 例如使用 Web Audio API 生成简单音效
    console.log(`🎵 播放音效: ${type}`);
}
