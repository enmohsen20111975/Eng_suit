// Language Manager
const translations = {
    en: {
        dashboard: 'Dashboard',
        electrical: 'Electrical Engineering',
        mechanical: 'Mechanical Engineering',
        civil: 'Civil Engineering',
        infrastructure: 'Infrastructure Engineering',
        it: 'IT Infrastructure',
        crossDiscipline: 'Cross-Discipline',
        tools: 'Tools',
        reports: 'Reports',
        boq: 'Bill of Quantities',
        selectModule: 'Select a Module',
        calculate: 'Calculate',
        reset: 'Reset',
        exportPDF: 'Export PDF',
        comingSoon: 'Coming Soon',
        results: 'Results'
    },
    ar: {
        dashboard: 'لوحة القيادة',
        electrical: 'الهندسة الكهربائية',
        mechanical: 'الهندسة الميكانيكية',
        civil: 'الهندسة المدنية',
        infrastructure: 'هندسة البنية التحتية',
        it: 'البنية التحتية لتكنولوجيا المعلومات',
        crossDiscipline: 'متعدد التخصصات',
        tools: 'أدوات',
        reports: 'تقارير',
        boq: 'جدول الكميات',
        selectModule: 'اختر وحدة',
        calculate: 'احسب',
        reset: 'إعادة تعيين',
        exportPDF: 'تصدير PDF',
        comingSoon: 'قريبا',
        results: 'النتائج'
    },
    eg: {
        dashboard: 'الداشبورد',
        electrical: 'هندسة كهربا',
        mechanical: 'هندسة ميكانيكا',
        civil: 'هندسة مدني',
        infrastructure: 'هندسة البنية التحتية',
        it: 'بنية تحتية IT',
        crossDiscipline: 'متعدد التخصصات',
        tools: 'أدوات',
        reports: 'تقارير',
        boq: 'جدول الكميات',
        selectModule: 'اختار موديول',
        calculate: 'احسب',
        reset: 'امسح',
        exportPDF: 'طلّع PDF',
        comingSoon: 'قريب',
        results: 'النتايج'
    }
};

const Language = {
    current: 'en',
    
    init: () => {
        const savedLang = Storage.get('language', 'en');
        Language.set(savedLang);
        
        const selector = document.getElementById('language-selector');
        if (selector) {
            selector.value = savedLang;
            selector.addEventListener('change', (e) => Language.set(e.target.value));
        }
    },
    
    set: (lang) => {
        Language.current = lang;
        Storage.set('language', lang);
        document.documentElement.lang = lang;
        
        if (lang === 'ar' || lang === 'eg') {
            document.body.dir = 'rtl';
        } else {
            document.body.dir = 'ltr';
        }
        
        Language.updatePage();
    },
    
    get: (key) => {
        return translations[Language.current]?.[key] || translations.en[key] || key;
    },
    
    updatePage: () => {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            el.textContent = Language.get(key);
        });
    }
};
