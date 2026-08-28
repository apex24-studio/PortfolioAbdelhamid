/**
 * ====================================================================
 * المنطق التفاعلي الرئيسي للموقع (Application Logic)
 * Abdelhamid Elsayed - كلية الذكاء الاصطناعي جامعة المنوفية
 * ====================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    // الحالة المحلية للغة (Default: Arabic)
    let currentLang = 'ar'; // 'ar' or 'en'

    // تهيئة شاشة الأباجورة التفاعلية بالسحب
    initPullCordLamp();

    // تهيئة ممر الخلفية التفاعلي (Neural Canvas)
    initNeuralCanvas();

    // إدراج البيانات التفاعلية في الصفحة
    renderPortfolioData(currentLang);

    // تأثير الكتابة التفاعلي (Typing Effect)
    initTypingEffect(currentLang);

    // إعداد تبديل اللغة (Language Toggle Button)
    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = currentLang === 'ar' ? 'en' : 'ar';
            document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
            document.documentElement.setAttribute('lang', currentLang);
            langBtn.querySelector('.lang-text').textContent = currentLang === 'ar' ? 'English' : 'عربي';
            renderPortfolioData(currentLang);
            initTypingEffect(currentLang);
        });
    }

    // إعداد القائمة المتجاوبة للهواتف (Mobile Menu Toggle) مع الـ Overlay
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    const navOverlay = document.getElementById('navOverlay');

    function openMobileNav() {
        navLinks.classList.add('active');
        navOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>';
    }

    function closeMobileNav() {
        navLinks.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.contains('active') ? closeMobileNav() : openMobileNav();
        });

        // إغلاق عند الضغط على الـ Overlay
        if (navOverlay) navOverlay.addEventListener('click', closeMobileNav);

        // إغلاق تلقائي عند النقر على أي رابط
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', closeMobileNav);
        });
    }

    // شريط الهيدر الشفاف أثناء التمرير
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // تفعيل أنيميشن شريط المهارات عند الوصول إليها
        checkSkillBars();
    });

    // نموذج التواصل التفاعلي وتوجيه المراسلة عبر منصات التواصل
    const senderName = document.getElementById('senderName');
    const senderMessage = document.getElementById('senderMessage');

    const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');
    const sendTelegramBtn = document.getElementById('sendTelegramBtn');
    const sendFacebookBtn = document.getElementById('sendFacebookBtn');
    const sendInstagramBtn = document.getElementById('sendInstagramBtn');

    function getFormattedText() {
        const name = senderName ? senderName.value.trim() : '';
        const msg = senderMessage ? senderMessage.value.trim() : '';
        if (name && msg) {
            return `مرحباً Abdelhamid، أنا ${name}:\n${msg}`;
        } else if (msg) {
            return msg;
        } else if (name) {
            return `مرحباً Abdelhamid، أنا ${name}`;
        }
        return '';
    }

    if (sendWhatsAppBtn) {
        sendWhatsAppBtn.addEventListener('click', () => {
            const text = getFormattedText();
            const waUrl = text ? `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}` : 'https://wa.me/';
            window.open(waUrl, '_blank');
        });
    }

    if (sendTelegramBtn) {
        sendTelegramBtn.addEventListener('click', () => {
            const text = getFormattedText();
            const tgUrl = text 
                ? `https://t.me/share/url?url=https://t.me/MedoElmarakby&text=${encodeURIComponent(text)}` 
                : 'https://t.me/MedoElmarakby';
            window.open(tgUrl, '_blank');
        });
    }

    if (sendFacebookBtn) {
        sendFacebookBtn.addEventListener('click', () => {
            window.open('https://www.facebook.com/share/1Er74hv423/', '_blank');
        });
    }

    if (sendInstagramBtn) {
        sendInstagramBtn.addEventListener('click', () => {
            window.open('https://www.instagram.com/medoe_lmarakby?igsh=YWpia3Bqc3B3bHo0', '_blank');
        });
    }
});

/* ==========================================
   1. محرك خلفية شبكة العصبيات الاصطناعية (Neural Canvas)
   ========================================== */
function initNeuralCanvas() {
    const canvas = document.getElementById('neural-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 16), 75);

    let mouse = { x: null, y: null, radius: 150 };

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8;
            this.radius = Math.random() * 2 + 1;
            this.color = Math.random() > 0.5 ? '#00f2fe' : '#9d4edd';
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            // التفاعل مع الماوس
            if (mouse.x && mouse.y) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    let angle = Math.atan2(dy, dx);
                    let force = (mouse.radius - dist) / mouse.radius;
                    this.x -= Math.cos(angle) * force * 3;
                    this.y -= Math.sin(angle) * force * 3;
                }
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 8;
            ctx.shadowColor = this.color;
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // رسم الخطوط بين النقاط المتقاربة
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                let dx = particles[i].x - particles[j].x;
                let dy = particles[i].y - particles[j].y;
                let dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 130) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 242, 254, ${1 - dist / 130 * 0.8})`;
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }

    animate();
}

/* ==========================================
   2. عرض بيانات Abdelhamid Elsayed ديناميكياً
   ========================================== */
function renderPortfolioData(lang) {
    const isAr = lang === 'ar';
    const info = profileData.personalInfo;

    // الاسم دائماً باللغة الإنجليزية "Abdelhamid Elsayed"
    document.title = `${info.nameEn} | ${isAr ? info.facultyAr : info.facultyEn} - ${isAr ? info.universityAr : info.universityEn}`;

    document.getElementById('navName').textContent = info.nameEn;
    document.getElementById('heroBadgeText').textContent = `${isAr ? info.facultyAr : info.facultyEn} - ${isAr ? info.universityAr : info.universityEn} (${isAr ? info.departmentAr : info.departmentEn} - ${isAr ? 'دفعة 2025' : 'Class of 2025'})`;
    document.getElementById('heroName').textContent = info.nameEn;
    document.getElementById('heroBio').textContent = isAr ? info.bioAr : info.bioEn;
    document.getElementById('aboutBio').textContent = isAr ? info.bioAr : info.bioEn;

    // الإحصائيات (Stats)
    const statsContainer = document.getElementById('statsContainer');
    if (statsContainer) {
        statsContainer.innerHTML = profileData.stats.map(s => `
            <div class="stat-card">
                <div class="stat-val">${s.value}</div>
                <div class="stat-label">${isAr ? s.labelAr : s.labelEn}</div>
                <div class="stat-sub">${s.sub}</div>
            </div>
        `).join('');
    }

    // مجالات الاهتمام (Focus Areas)
    const focusContainer = document.getElementById('focusContainer');
    if (focusContainer) {
        focusContainer.innerHTML = profileData.focusAreas.map(f => `
            <div class="focus-card">
                <div class="focus-icon"><i class="fas ${f.icon}"></i></div>
                <div class="focus-info">
                    <h4>${isAr ? f.titleAr : f.titleEn}</h4>
                    <p>${isAr ? f.descAr : f.descEn}</p>
                </div>
            </div>
        `).join('');
    }

    // المهارات (Skills)
    const skillsContainer = document.getElementById('skillsContainer');
    if (skillsContainer) {
        skillsContainer.innerHTML = profileData.skillCategories.map(cat => `
            <div class="skill-category-card">
                <h3 class="skill-cat-title"><i class="fas fa-layer-group"></i> ${isAr ? cat.categoryAr : cat.categoryEn}</h3>
                ${cat.skills.map(sk => `
                    <div class="skill-item">
                        <div class="skill-info">
                            <span class="skill-name"><i class="${sk.icon}" style="color: ${sk.color}"></i> ${sk.name}</span>
                            <span class="skill-pct">${sk.level}%</span>
                        </div>
                        <div class="skill-bar-bg">
                            <div class="skill-bar-fill" data-level="${sk.level}%" style="width: 0%;"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `).join('');
        setTimeout(checkSkillBars, 200);
    }

    // المشاريع (Projects Showcase)
    renderProjects('all', lang);

    // المسيرة الأكاديمية (Timeline)
    const timelineContainer = document.getElementById('timelineContainer');
    if (timelineContainer) {
        timelineContainer.innerHTML = profileData.academicJourney.map((item, idx) => `
            <div class="timeline-item ${idx % 2 !== 0 ? 'right' : ''}">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <div class="timeline-year">${isAr ? item.yearAr : item.yearEn} • <span class="badge-pill" style="padding: 2px 8px; font-size: 0.75rem;">${isAr ? item.badgeAr : item.badgeEn}</span></div>
                    <h3 class="timeline-title">${isAr ? item.titleAr : item.titleEn}</h3>
                    <p class="timeline-desc">${isAr ? item.descAr : item.descEn}</p>
                </div>
            </div>
        `).join('');
    }

    // بيانات التواصل والروابط
    const emailEl = document.getElementById('contactEmail');
    if (emailEl) {
        emailEl.textContent = profileData.contact.email;
        emailEl.href = `mailto:${profileData.contact.email}`;
    }
    const locationEl = document.getElementById('contactLocation');
    if (locationEl) {
        locationEl.textContent = isAr ? profileData.contact.locationAr : profileData.contact.locationEn;
    }
}

/* ==========================================
   3. فلترة وتصميم المشاريع
   ========================================== */
function renderProjects(filterCategory, lang) {
    const isAr = lang === 'ar';
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    let filtered = profileData.projects;
    if (filterCategory !== 'all') {
        filtered = profileData.projects.filter(p => p.category === filterCategory);
    }

    grid.innerHTML = filtered.map(p => `
        <div class="project-card">
            <span class="project-status-badge">${isAr ? p.statusAr : p.statusEn}</span>
            <div class="project-header">
                <h3 class="project-title">${isAr ? p.titleAr : p.titleEn}</h3>
                <p class="project-desc">${isAr ? p.descAr : p.descEn}</p>
            </div>
            <div class="project-tags">
                ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
            </div>
            <div class="project-footer">
                <div class="project-links">
                    <a href="${p.githubUrl}" target="_blank" class="project-link-icon" title="GitHub Code"><i class="fab fa-github"></i></a>
                    <a href="${p.demoUrl}" target="_blank" class="project-link-icon" title="Live Preview"><i class="fas fa-external-link-alt"></i></a>
                </div>
                <span style="font-size: 0.8rem; color: var(--text-dim); font-family: var(--font-code);">#${p.category.toUpperCase()}</span>
            </div>
        </div>
    `).join('');

    // تفعيل أزرار الفلترة
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.dataset.filter, lang);
        });
    });
}

/* ==========================================
   4. تأثير الكتابة المباشرة (Typing Effect)
   ========================================== */
let typingTimeout;
function initTypingEffect(lang) {
    clearTimeout(typingTimeout);
    const target = document.getElementById('typingText');
    if (!target) return;

    const texts = lang === 'ar' 
        ? profileData.personalInfo.typingTextsAr 
        : profileData.personalInfo.typingTextsEn;

    let textIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function type() {
        const currentFull = texts[textIdx];
        if (isDeleting) {
            target.textContent = currentFull.substring(0, charIdx - 1);
            charIdx--;
        } else {
            target.textContent = currentFull.substring(0, charIdx + 1);
            charIdx++;
        }

        let speed = isDeleting ? 40 : 80;

        if (!isDeleting && charIdx === currentFull.length) {
            speed = 2200;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            textIdx = (textIdx + 1) % texts.length;
            speed = 500;
        }

        typingTimeout = setTimeout(type, speed);
    }

    type();
}

/* ==========================================
   5. أنيميشن شريط المهارات
   ========================================== */
function checkSkillBars() {
    const bars = document.querySelectorAll('.skill-bar-fill');
    bars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            bar.style.width = bar.dataset.level;
        }
    });
}

/* ====================================================================
   6. المنطق التفاعلي لأباجورة حبل السحب (Pull-Cord Lamp Logic)
   ==================================================================== */
function initPullCordLamp() {
    const introScreen = document.getElementById('lampIntroScreen');
    const pullHandle = document.getElementById('pullHandle');
    const cordPath = document.getElementById('cordPath');
    const replayBtn = document.getElementById('lampReplayBtn');

    if (!introScreen || !pullHandle || !cordPath) return;

    // التحقق مما إذا كانت الأباجورة فتحت سابقاً في نفس الجلسة
    const isUnlocked = sessionStorage.getItem('medo_lamp_unlocked') === 'true';
    if (isUnlocked) {
        introScreen.classList.add('unlocked');
    } else {
        document.body.style.overflow = 'hidden';
    }

    let isDragging = false;
    let startY = 0;
    let currentPullY = 0;
    const initialHandleTop = 100;
    const pullThreshold = 55;
    const maxPull = 90;

    // توليد صوت كليك ميكانيكي حقيقي بـ Web Audio API
    function playSwitchClickSound() {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            if (ctx.state === 'suspended') ctx.resume();

            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(1200, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(250, ctx.currentTime + 0.05);

            gain.gain.setValueAtTime(0.3, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.06);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.07);
        } catch (e) {
            // Audio API unsupported or blocked
        }
    }

    // تحديث مسار الحبل الـ SVG وموقع المقبض
    function updateCordPosition(pullY) {
        const targetHandleTop = initialHandleTop + pullY;
        pullHandle.style.top = `${targetHandleTop}px`;
        
        const ctrlX = 20 + (pullY * 0.12);
        const endY = 20 + targetHandleTop;
        cordPath.setAttribute('d', `M 20 0 Q ${ctrlX} ${endY / 2} 20 ${endY}`);
    }

    // إرجاع الحبل بمرونة (Elastic Spring Back)
    function resetCord() {
        let current = currentPullY;
        const animateReset = () => {
            current *= 0.72;
            if (Math.abs(current) < 0.5) {
                currentPullY = 0;
                updateCordPosition(0);
            } else {
                updateCordPosition(current);
                requestAnimationFrame(animateReset);
            }
        };
        requestAnimationFrame(animateReset);
    }

    // تفعيل اشتعال المصباح وفتح الموقع
    function igniteLampAndUnlock() {
        playSwitchClickSound();
        introScreen.classList.add('lit');
        
        pullHandle.style.transform = `translateX(-50%) scale(1.2)`;
        setTimeout(() => {
            pullHandle.style.transform = `translateX(-50%) scale(1)`;
        }, 150);

        setTimeout(() => {
            introScreen.classList.add('unlocked');
            document.body.style.overflow = '';
            sessionStorage.setItem('medo_lamp_unlocked', 'true');
        }, 650);
    }

    // الأحداث: بدء السحب
    function startDrag(e) {
        if (introScreen.classList.contains('unlocked')) return;
        isDragging = true;
        startY = e.touches ? e.touches[0].clientY : e.clientY;
        pullHandle.style.transition = 'none';
    }

    // الأحداث: أثناء السحب
    function moveDrag(e) {
        if (!isDragging) return;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        const deltaY = clientY - startY;

        if (deltaY > 0) {
            currentPullY = Math.min(maxPull, Math.pow(deltaY, 0.88));
            updateCordPosition(currentPullY);
        } else {
            currentPullY = 0;
            updateCordPosition(0);
        }
    }

    // الأحداث: إنهاء السحب
    function endDrag() {
        if (!isDragging) return;
        isDragging = false;
        pullHandle.style.transition = '';

        if (currentPullY >= pullThreshold) {
            igniteLampAndUnlock();
        } else {
            if (currentPullY < 8) {
                // نقرة سريعة (Click/Tap): سحب تلقائي ممتع
                let autoPull = 0;
                const autoInterval = setInterval(() => {
                    autoPull += 8;
                    updateCordPosition(autoPull);
                    if (autoPull >= pullThreshold) {
                        clearInterval(autoInterval);
                        igniteLampAndUnlock();
                    }
                }, 16);
            } else {
                resetCord();
            }
        }
    }

    // إضافة المستمعات للأحداث
    pullHandle.addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', moveDrag);
    window.addEventListener('mouseup', endDrag);

    pullHandle.addEventListener('touchstart', startDrag, { passive: true });
    window.addEventListener('touchmove', moveDrag, { passive: true });
    window.addEventListener('touchend', endDrag);
    window.addEventListener('touchcancel', endDrag);

    // زر إعادة التشغيل في الهيدر المتوهج
    if (replayBtn) {
        replayBtn.addEventListener('click', () => {
            introScreen.classList.remove('unlocked');
            introScreen.classList.remove('lit');
            document.body.style.overflow = 'hidden';
            currentPullY = 0;
            updateCordPosition(0);
        });
    }
}

