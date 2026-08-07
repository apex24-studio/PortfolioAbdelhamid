/**
 * ====================================================================
 * ملف البيانات الرئيسي للبورتفوليو الشخصي - Abdelhamid Elsayed
 * Personal Portfolio Data Configuration
 * ====================================================================
 */

const profileData = {
    // البيانات الشخصية الأكاديمية (الاسم دائماً باللغة الإنجليزية بناءً على طلبك)
    personalInfo: {
        nameAr: "Abdelhamid Elsayed",
        nameEn: "Abdelhamid Elsayed",
        titleAr: "طالب ذكاء اصطناعي وعلوم بيانات",
        titleEn: "Artificial Intelligence & Data Science Student",
        universityAr: "جامعة المنوفية",
        universityEn: "Menoufia University",
        facultyAr: "كلية الذكاء الاصطناعي",
        facultyEn: "Faculty of Artificial Intelligence",
        departmentAr: "قسم علوم البيانات",
        departmentEn: "Department of Data Science",
        locationAr: "شبين الكوم، المنوفية، مصر",
        locationEn: "Shebin El-Kom, Menoufia, Egypt",
        photo: "abdelhamid.png",
        statusBadgeAr: "🚀 طالب شغوف متفرغ للتعلم والمشاريع",
        statusBadgeEn: "🚀 Passionate Student & Data Enthusiast",
        bioAr: "أنا طالب بكلية الذكاء الاصطناعي بجامعة المنوفية (انضمام دفعة 2025)، متخصص في قسم علوم البيانات. أحترم قوة البيانات في اتخاذ القرارات الذكية وبناء نماذج تنبؤية متطورة. أركز حالياً على تعميق معرفتي بالتعلم الآلي (Machine Learning)، التعلم العميق (Deep Learning)، وتحليل البيانات الضخمة (Big Data Analytics). أسعى دائماً لتحويل المعرفة الأكاديمية إلى حلول برمجية عملية.",
        bioEn: "I am a Data Science student at the Faculty of Artificial Intelligence, Menoufia University (Class of 2025). I strongly believe in the power of data to drive intelligent decision-making and build advanced predictive models. Currently, I am deepening my expertise in Machine Learning, Deep Learning, and Big Data Analytics, aiming to bridge academic knowledge with real-world applications.",
        typingTextsAr: [
            "طالب علوم بيانات | Data Science Student",
            "مهتم بالتعلم الآلي | Machine Learning Enthusiast",
            "مطوّر نماذج ذكاء اصطناعي | AI Model Developer",
            "محلل بيانات مستقبلًا | Future Data Analyst"
        ],
        typingTextsEn: [
            "Data Science Student @ Menoufia Univ",
            "Machine Learning Enthusiast",
            "Future AI & Data Scientist",
            "Python & Predictive Analytics Developer"
        ]
    },

    // إحصائيات سريعة
    stats: [
        { labelAr: "التخصص الأكاديمي", labelEn: "Academic Track", value: "علوم البيانات", sub: "Data Science" },
        { labelAr: "الجامعة والكلية", labelEn: "Faculty & Univ", value: "ذكاء اصطناعي - المنوفية", sub: "Menoufia University" },
        { labelAr: "سنة الانضمام", labelEn: "Enrolled Year", value: "دفعة 2025", sub: "Class of 2025" },
        { labelAr: "حالة المشاريع", labelEn: "Projects Status", value: "قيد البناء والتطوير", sub: "Building Core Portfolio" }
    ],

    // مجالات الاهتمام والتخصص (Focus Areas)
    focusAreas: [
        {
            icon: "fa-brain",
            titleAr: "التعلم الآلي (Machine Learning)",
            titleEn: "Machine Learning",
            descAr: "دراسة وتطبيق الخوارزميات التنبؤية والتصنيف والتجميع مثل Regression, Decision Trees, SVM, و Random Forests.",
            descEn: "Building predictive algorithms, classification, and clustering models including Regression, Decision Trees, and Random Forests."
        },
        {
            icon: "fa-chart-pie",
            titleAr: "تحليل البيانات واستكشافها (EDA)",
            titleEn: "Exploratory Data Analysis",
            descAr: "تنظيف البيانات، معالجة القيم المفقودة، واستخراج الأنماط والرؤى باستخدام Pandas و NumPy و Matplotlib.",
            descEn: "Data cleaning, missing value handling, and discovering deep patterns using Pandas, NumPy, Seaborn, and Matplotlib."
        },
        {
            icon: "fa-network-wired",
            titleAr: "التعلم العميق (Deep Learning)",
            titleEn: "Deep Learning",
            descAr: "التعرف على الشبكات العصبيات الاصطناعية (Neural Networks) ومعالجة الصور واللغة باستخدام PyTorch و TensorFlow.",
            descEn: "Understanding Artificial Neural Networks, Computer Vision, and NLP concepts with PyTorch & TensorFlow."
        },
        {
            icon: "fa-database",
            titleAr: "قواعد البيانات واختبارها (SQL & Big Data)",
            titleEn: "Databases & Big Data",
            descAr: "كتابة الاستعلامات المعقدة لاستخراج البيانات وتنظيمها واستعراض العلاقات الممتدة.",
            descEn: "Writing complex SQL queries to query, aggregate, and structure datasets efficiently for analytics."
        }
    ],

    // المهارات والتقنيات (Skills & Technologies)
    skillCategories: [
        {
            categoryAr: "لغات البرمجة والبيانات",
            categoryEn: "Languages & Core Tools",
            skills: [
                { name: "Python", level: 88, icon: "fab fa-python", color: "#3776ab" },
                { name: "SQL", level: 80, icon: "fas fa-database", color: "#f29111" },
                { name: "C++", level: 75, icon: "fas fa-code", color: "#00599c" },
                { name: "HTML / CSS / JS", level: 70, icon: "fab fa-html5", color: "#e34f26" }
            ]
        },
        {
            categoryAr: "مكتبات وأطر عمل علوم البيانات",
            categoryEn: "Data Science Libraries",
            skills: [
                { name: "Pandas", level: 85, icon: "fas fa-table", color: "#150458" },
                { name: "NumPy", level: 85, icon: "fas fa-calculator", color: "#4d77cf" },
                { name: "Scikit-Learn", level: 78, icon: "fas fa-robot", color: "#f7931e" },
                { name: "Matplotlib & Seaborn", level: 82, icon: "fas fa-chart-line", color: "#1192e8" }
            ]
        },
        {
            categoryAr: "مفاهيم الذكاء الاصطناعي وأدوات التطوير",
            categoryEn: "AI Concepts & Tools",
            skills: [
                { name: "Git & GitHub", level: 80, icon: "fab fa-github", color: "#f05032" },
                { name: "Jupyter Notebooks", level: 90, icon: "fas fa-book-open", color: "#f37626" },
                { name: "Kaggle", level: 75, icon: "fab fa-kaggle", color: "#20beff" },
                { name: "Data Cleaning & Preprocessing", level: 85, icon: "fas fa-broom", color: "#00f5d4" }
            ]
        }
    ],

    // المسيرة الأكاديمية (تم تحديث سنة الانضمام لعام 2025)
    academicJourney: [
        {
            yearAr: "2025 - الحاضر",
            yearEn: "2025 - Present",
            titleAr: "الالتحاق بكلية الذكاء الاصطناعي - جامعة المنوفية",
            titleEn: "Enrolled at Faculty of Artificial Intelligence, Menoufia Univ.",
            descAr: "الانضمام رسميًا لدفعة 2025 بقسم علوم البيانات، والتفرغ الكامل لتلقي العلوم الأكاديمية في الرياضيات، الإحصاء، وخوارزميات البرمجة.",
            descEn: "Officially joined Class of 2025 in Data Science Dept, focusing on Mathematics, Statistics, Algorithms, and Data Structures.",
            badgeAr: "دفعة 2025",
            badgeEn: "Class of 2025"
        },
        {
            yearAr: "المرحلة الحالية",
            yearEn: "Current Stage",
            titleAr: "بناء الحصيلة المفهومية والتطبيقية في الذكاء الاصطناعي",
            titleEn: "Building Core Practical AI & ML Foundations",
            descAr: "العمل على المشاريع التطبيقية المصغرة، التدرب على منصة Kaggle، وتطوير المهارات البرمجية بلغة بايثون وقواعد البيانات SQL.",
            descEn: "Working on mini data science projects, solving Kaggle datasets, and honing Python & SQL querying skills.",
            badgeAr: "تطوير مهارات",
            badgeEn: "Skill Building"
        },
        {
            yearAr: "الخطط المستقبلية",
            yearEn: "Future Goals",
            titleAr: "إنجاز مشاريع تخرج متميزة والتدريب الميداني",
            titleEn: "Graduation Projects & Industry Internships",
            descAr: "المشاركة في مسابقات تحليل البيانات، وبناء مشاريع تخرج ذات أثر عملي في حل المشكلات الواقعية باستخدام الذكاء الاصطناعي.",
            descEn: "Participating in Data Competitions and building real-world AI impact projects for graduation.",
            badgeAr: "رؤية مستقبلية",
            badgeEn: "Future Vision"
        }
    ],

    // المشاريع النموذجية
    projects: [
        {
            id: 1,
            titleAr: "نموذج التنبؤ بإلغاء اشتراك العملاء (Customer Churn Prediction)",
            titleEn: "Customer Churn Prediction Model",
            category: "ml",
            statusAr: "💡 مشروع قادم قريبًا",
            statusEn: "💡 Upcoming Project",
            descAr: "نموذج تعلم آلي يهدف إلى تحليل بيانات العملاء التاريخية والتنبؤ باحتمالية مغادرتهم للخدمة باستخدام خوارزميات التصنيف (Random Forest / XGBoost).",
            descEn: "A machine learning classification model predicting customer retention and churn probabilities using XGBoost and Logistic Regression.",
            tags: ["Python", "Scikit-Learn", "Pandas", "Random Forest"],
            githubUrl: "#",
            demoUrl: "#",
            featured: true
        },
        {
            id: 2,
            titleAr: "لوحة تحكم استكشافية وتحليل بيانات مبيعات (Sales EDA Dashboard)",
            titleEn: "Interactive Sales Data Analytics Dashboard",
            category: "analytics",
            statusAr: "📊 مشروع قادم قريبًا",
            statusEn: "📊 Upcoming Project",
            descAr: "مشروع تحليل بيانات استكشافي شامل يحلل أنماط المبيعات وتفضيلات المستهلكين ويقدم رسوم بيانية تفاعلية متقدمة.",
            descEn: "Exploratory Data Analysis project uncovering retail sales trends, revenue insights, and interactive KPI visualizations.",
            tags: ["Python", "Pandas", "Matplotlib", "Seaborn"],
            githubUrl: "#",
            demoUrl: "#",
            featured: true
        },
        {
            id: 3,
            titleAr: "محلل المشاعر في النصوص (NLP Text Sentiment Analyzer)",
            titleEn: "NLP Text Sentiment Analysis System",
            category: "nlp",
            statusAr: "🧠 مشروع قادم قريبًا",
            statusEn: "🧠 Upcoming Project",
            descAr: "معالجة اللغات الطبيعية لتصنيف آراء وانطباعات النصوص (إيجابي / سلبي / محايد) باللغتين العربية والإنجليزية.",
            descEn: "Natural Language Processing system classifying text sentiments into positive, negative, or neutral metrics.",
            tags: ["Python", "NLTK", "Scikit-Learn", "NLP"],
            githubUrl: "#",
            demoUrl: "#",
            featured: true
        },
        {
            id: 4,
            titleAr: "مصنف صور للرؤية الحاسوبية (CNN Image Classifier)",
            titleEn: "CNN Computer Vision Image Classifier",
            category: "vision",
            statusAr: "👁️ مشروع قادم قريبًا",
            statusEn: "👁️ Upcoming Project",
            descAr: "نموذج شبكات عصبية التلافيفية (CNN) لتصنيف الصور والتعرف على العناصر بدقة عالية.",
            descEn: "Convolutional Neural Network model designed for image recognition and multi-class category classification.",
            tags: ["PyTorch", "OpenCV", "Deep Learning", "CNN"],
            githubUrl: "#",
            demoUrl: "#",
            featured: false
        }
    ],

    // بيانات التواصل وشبكات التواصل الاجتماعي
    contact: {
        email: "abdelhamid.elsayed@ai.menofia.edu.eg",
        locationAr: "شبين الكوم - محافظة المنوفية - مصر",
        locationEn: "Shebin El-Kom, Menoufia Governorate, Egypt",
        socials: {
            facebook: "https://www.facebook.com/share/1Er74hv423/",
            instagram: "https://www.instagram.com/medoe_lmarakby?igsh=YWpia3Bqc3B3bHo0",
            whatsapp: "MedoElmarakby",
            telegram: "https://t.me/MedoElmarakby"
        }
    }
};

if (typeof module !== 'undefined') {
    module.exports = profileData;
}
