/**
 * ====================================================================
 * المنطق التفاعلي لبورتفوليو Abdelhamid Elsayed (Apple Bento Pro)
 * ====================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    let currentLang = 'ar';
    let currentFilter = 'all';

    renderPortfolio(currentLang, currentFilter);
    initTypingEffect(currentLang);
    initNavigation();
    initProjectFilters((filter) => {
        currentFilter = filter;
        renderProjects(currentFilter, currentLang);
    });
    initScrollEffects();
    initContactActions(() => currentLang);

    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = currentLang === 'ar' ? 'en' : 'ar';
            document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
            document.documentElement.setAttribute('lang', currentLang);
            langBtn.querySelector('.lang-text').textContent = currentLang === 'ar' ? 'English' : 'عربي';

            renderPortfolio(currentLang, currentFilter);
            initTypingEffect(currentLang);
        });
    }
});

/* ==========================================
   1. الترجمة والعرض الكامل للبيانات (AR / EN)
   ========================================== */
function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
}

function renderPortfolio(lang, activeFilter = 'all') {
    const isAr = lang === 'ar';
    const info = profileData.personalInfo;
    const ui = profileData.ui[lang];

    document.title = `${info.nameEn} | ${isAr ? info.facultyAr : info.facultyEn} - ${isAr ? info.universityAr : info.universityEn}`;

    // ترجمة النصوص الثابتة عبر data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const val = getNestedValue(ui, el.dataset.i18n);
        if (typeof val === 'string') el.textContent = val;
    });

    // بيانات الواجهة الرئيسية
    setText('navName', info.nameEn);
    setText('heroName', info.nameEn);
    setText('heroGreeting', ui.hero.greeting);
    setText('ctaPrimaryText', ui.hero.ctaPrimary);
    setText('ctaSecondaryText', ui.hero.ctaSecondary);
    setText('badgeTopTitle', ui.hero.badgeTopTitle);
    setText('badgeTopSub', ui.hero.badgeTopSub);
    setText('badgeBottomTitle', ui.hero.badgeBottomTitle);
    setText('badgeBottomSub', ui.hero.badgeBottomSub);
    setText('heroBadgeText', `${isAr ? info.facultyAr : info.facultyEn} — ${isAr ? info.universityAr : info.universityEn} (${isAr ? info.departmentAr : info.departmentEn} • ${isAr ? 'دفعة 2025' : 'Class of 2025'})`);
    setText('heroBio', isAr ? info.bioAr : info.bioEn);
    setText('aboutBio', isAr ? info.bioAr : info.bioEn);
    setText('footerText', ui.footer);

    // placeholders الخاصة بنموذج التواصل
    const nameInput = document.getElementById('senderName');
    const msgInput = document.getElementById('senderMessage');
    if (nameInput) nameInput.placeholder = ui.contact.namePlaceholder;
    if (msgInput) msgInput.placeholder = ui.contact.msgPlaceholder;

    // شارات نبذة عني
    const aboutPills = document.getElementById('aboutPills');
    if (aboutPills) {
        aboutPills.innerHTML = ui.about.pills.map(pill => `
            <span class="bento-pill"><i class="fas fa-check-circle"></i> ${pill}</span>
        `).join('');
    }

    // الإحصائيات (2x2 Bento Tiles)
    const statsContainer = document.getElementById('statsContainer');
    if (statsContainer) {
        statsContainer.innerHTML = profileData.stats.map(s => `
            <div class="bento-card bento-spotlight stat-tile reveal-up">
                <span class="stat-label">${isAr ? s.labelAr : s.labelEn}</span>
                <div>
                    <div class="stat-val">${isAr ? s.valueAr : s.valueEn}</div>
                    <div class="stat-sub">${s.sub}</div>
                </div>
            </div>
        `).join('');
    }

    // مجالات الاهتمام (4 Bento Focus Tiles)
    const focusContainer = document.getElementById('focusContainer');
    if (focusContainer) {
        focusContainer.innerHTML = profileData.focusAreas.map(f => `
            <article class="bento-card bento-spotlight focus-tile reveal-up">
                <div class="focus-icon"><i class="fas ${f.icon}"></i></div>
                <h4>${isAr ? f.titleAr : f.titleEn}</h4>
                <p>${isAr ? f.descAr : f.descEn}</p>
            </article>
        `).join('');
    }

    // المهارات (3 Spec Sheet Cards)
    const skillsContainer = document.getElementById('skillsContainer');
    if (skillsContainer) {
        skillsContainer.innerHTML = profileData.skillCategories.map(cat => `
            <article class="bento-card bento-spotlight skill-spec-card reveal-up">
                <div class="skill-spec-header">
                    <i class="fas ${cat.icon}"></i>
                    <h3>${isAr ? cat.categoryAr : cat.categoryEn}</h3>
                </div>
                ${cat.skills.map(sk => `
                    <div class="skill-row">
                        <div class="skill-meta">
                            <span class="skill-label"><i class="${sk.icon}" style="color: ${sk.color}"></i> ${sk.name}</span>
                            <span class="skill-pct">${sk.level}%</span>
                        </div>
                        <div class="skill-track">
                            <div class="skill-fill" data-level="${sk.level}%"></div>
                        </div>
                    </div>
                `).join('')}
            </article>
        `).join('');
    }

    // المشاريع
    renderProjects(activeFilter, lang);

    // المسيرة الأكاديمية
    const timelineContainer = document.getElementById('timelineContainer');
    if (timelineContainer) {
        timelineContainer.innerHTML = profileData.academicJourney.map(item => `
            <article class="bento-card bento-spotlight milestone-card reveal-up">
                <div class="milestone-meta">
                    <span class="milestone-year">${isAr ? item.yearAr : item.yearEn}</span>
                    <span class="milestone-badge">${isAr ? item.badgeAr : item.badgeEn}</span>
                </div>
                <div class="milestone-body">
                    <h3>${isAr ? item.titleAr : item.titleEn}</h3>
                    <p>${isAr ? item.descAr : item.descEn}</p>
                </div>
            </article>
        `).join('');
    }

    observeRevealElements();
    bindSpotlightHover();
    checkSkillBars();
}

function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

/* ==========================================
   2. فلترة المشاريع (Segmented Control)
   ========================================== */
function initProjectFilters(onFilterChange) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            onFilterChange(btn.dataset.filter);
        });
    });
}

function renderProjects(filterCategory, lang) {
    const isAr = lang === 'ar';
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    const filtered = filterCategory === 'all'
        ? profileData.projects
        : profileData.projects.filter(p => p.category === filterCategory);

    grid.innerHTML = filtered.map((p, idx) => `
        <article class="bento-card bento-spotlight project-tile animate-in" style="animation-delay: ${idx * 60}ms;">
            <div>
                <div class="project-top-row">
                    <span class="project-cat-label">#${p.category.toUpperCase()}</span>
                    <span class="project-status-pill">${isAr ? p.statusAr : p.statusEn}</span>
                </div>
                <h3 class="project-title" style="margin-top: 1rem;">${isAr ? p.titleAr : p.titleEn}</h3>
                <p class="project-desc">${isAr ? p.descAr : p.descEn}</p>
            </div>

            <div>
                <div class="project-tags" style="margin-bottom: 1.25rem;">
                    ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
                </div>
                <div class="project-footer">
                    <div class="project-links">
                        <a href="${p.githubUrl}" target="_blank" class="project-icon-link" title="GitHub"><i class="fab fa-github"></i></a>
                        <a href="${p.demoUrl}" target="_blank" class="project-icon-link" title="Live Preview"><i class="fas fa-arrow-up-right-from-square"></i></a>
                    </div>
                </div>
            </div>
        </article>
    `).join('');

    bindSpotlightHover();
}

/* ==========================================
   3. تأثير كتابة المسميات الوظيفية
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

        let speed = isDeleting ? 35 : 70;
        if (!isDeleting && charIdx === currentFull.length) {
            speed = 2200;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            textIdx = (textIdx + 1) % texts.length;
            speed = 450;
        }
        typingTimeout = setTimeout(type, speed);
    }

    type();
}

/* ==========================================
   4. القائمة المتجاوبة والهيدر
   ========================================== */
function initNavigation() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');

    if (!mobileMenuBtn || !navLinks) return;

    function openMenu() {
        navLinks.classList.add('active');
        if (navOverlay) navOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>';
    }

    function closeMenu() {
        navLinks.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
        document.body.style.overflow = '';
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.contains('active') ? closeMenu() : openMenu();
    });

    if (navOverlay) navOverlay.addEventListener('click', closeMenu);
    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

/* ==========================================
   5. حركات التمرير الهادئة والـ Spotlight
   ========================================== */
let revealObserver = null;

function initScrollEffects() {
    const navbar = document.getElementById('navbar');
    const progressBar = document.getElementById('scrollProgressBar');
    const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
    const sections = Array.from(document.querySelectorAll('section[id]'));
    let ticking = false;

    function onScroll() {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 24);
        }

        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (progressBar && docHeight > 0) {
            const progress = Math.min(Math.max(window.scrollY / docHeight, 0), 1);
            progressBar.style.transform = `scaleX(${progress})`;
        }

        const scrollMid = window.scrollY + window.innerHeight * 0.35;
        let activeId = sections[0]?.id || 'hero';
        for (const sec of sections) {
            if (sec.offsetTop <= scrollMid) activeId = sec.id;
        }
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
        });

        checkSkillBars();
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(onScroll);
            ticking = true;
        }
    }, { passive: true });
    onScroll();
}

function observeRevealElements() {
    if (!revealObserver) {
        revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    }

    document.querySelectorAll('.reveal-up:not(.is-visible)').forEach(el => {
        revealObserver.observe(el);
    });
}

function checkSkillBars() {
    document.querySelectorAll('.skill-fill').forEach(bar => {
        if (bar.dataset.filled === 'true') return;
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight - 40) {
            bar.dataset.filled = 'true';
            bar.style.width = bar.dataset.level;
        }
    });
}

function bindSpotlightHover() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.querySelectorAll('.bento-spotlight').forEach(card => {
        if (card.dataset.spotlightBound === 'true') return;
        card.dataset.spotlightBound = 'true';

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        });
    });
}

/* ==========================================
   6. نموذج المراسلة المباشر عبر منصات التواصل
   ========================================== */
function initContactActions(getLang) {
    const senderName = document.getElementById('senderName');
    const senderMessage = document.getElementById('senderMessage');

    function getFormattedText() {
        const name = senderName ? senderName.value.trim() : '';
        const msg = senderMessage ? senderMessage.value.trim() : '';
        const isAr = getLang() === 'ar';

        if (name && msg) {
            return isAr ? `مرحباً Abdelhamid، أنا ${name}:\n${msg}` : `Hi Abdelhamid, I'm ${name}:\n${msg}`;
        }
        if (msg) return msg;
        if (name) {
            return isAr ? `مرحباً Abdelhamid، أنا ${name}` : `Hi Abdelhamid, I'm ${name}`;
        }
        return '';
    }

    const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');
    const sendTelegramBtn = document.getElementById('sendTelegramBtn');
    const sendFacebookBtn = document.getElementById('sendFacebookBtn');
    const sendInstagramBtn = document.getElementById('sendInstagramBtn');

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
}
