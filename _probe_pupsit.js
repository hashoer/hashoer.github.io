var I18N={en:{},zh:{},ar:{}};
/* PUPSIT 卡片多语（自动注入） */
      (function(){
        var P = {
          en: { n: "PUPSIT integrity test system", d: "Automated pre-use post-sterilisation integrity test for single-use filters — irradiated SU flow path, no cleaning validation; constant-flow, constant-pressure and ΔP test modes." },
          zh: { n: "一次性 PUPSIT 完整性测试系统", d: "一次性滤器使用前灭菌后完整性测试自动化系统 —— 辐照一次性流路即开即用，无需清洗验证；支持恒流、恒压与 ΔP 测试模式。" },
          ja: { n: "使い捨てPUPSIT完全性試験システム", d: "使い捨てフィルターの使用前・滅菌後完全性試験の自動システム。照射済みSU流路で洗浄バリデーション不要、定流量・定圧・ΔPモード対応。" },
          ko: { n: "일회용 PUPSIT 완전성 시험 시스템", d: "일회용 필터의 사용 전·멸균 후 완전성 시험 자동화 시스템. 조사 처리된 SU 유로로 세척 밸리데이션 불필요, 정유량·정압·ΔP 모드 지원." },
          ru: { n: "Система испытания целостности PUPSIT", d: "Автоматическая система испытания целостности одноразовых фильтров до использования после стерилизации. Облучённый SU-тракт, валидация мойки не требуется; режимы постоянного расхода, давления и ΔP." },
          fr: { n: "Système de test d'intégrité PUPSIT", d: "Système automatisé de test d'intégrité des filtres à usage unique avant usage après stérilisation. Trajet SU irradié, sans validation de nettoyage ; modes débit constant, pression constante et ΔP." },
          es: { n: "Sistema de prueba de integridad PUPSIT", d: "Sistema automatizado de prueba de integridad de filtros de un solo uso antes del uso tras la esterilización. Recorrido SU irradiado, sin validación de limpieza; modos de caudal y presión constantes y ΔP." },
          pt: { n: "Sistema de teste de integridade PUPSIT", d: "Sistema automatizado de teste de integridade de filtros de uso único antes do uso após esterilização. Percurso SU irradiado, sem validação de limpeza; modos de vazão e pressão constantes e ΔP." },
          th: { n: "ระบบทดสอบความสมบูรณ์ PUPSIT", d: "ระบบอัตโนมัติสำหรับทดสอบความสมบูรณ์ของฟิลเตอร์ใช้ครั้งเดียวก่อนใช้หลังฆ่าเชื้อ ทางเดิน SU ผ่านการฉายรังสี ไม่ต้องทำ cleaning validation รองรับโหมด flow คงที่ แรงดันคงที่ และ ΔP" },
          vi: { n: "Hệ thống kiểm tra toàn vẹn PUPSIT", d: "Hệ thống tự động kiểm tra toàn vẹn màng lọc dùng một lần trước sử dụng sau tiệt trùng. Đường ống SU đã chiếu xạ, không cần validation vệ sinh; chế độ lưu lượng, áp suất không đổi và ΔP." },
          bn: { n: "সিঙ্গেল-ইউজ PUPSIT অখণ্ডতা পরীক্ষা সিস্টেম", d: "সিঙ্গেল-ইউজ ফিল্টারের ব্যবহার-পূর্ব, জীবাণুমুক্তকরণ-পরবর্তী অখণ্ডতা পরীক্ষার স্বয়ংক্রিয় সিস্টেম। বিকিরিত SU ফ্লো পাথ, ক্লিনিং ভ্যালিডেশন লাগে না; কনস্ট্যান্ট ফ্লো, প্রেশার ও ΔP মোড।" },
          ur: { n: "سنگل یوز PUPSIT سالمیت ٹیسٹ سسٹم", d: "سنگل یوز فلٹرز کے استعمال سے پہلے اور جراثیم کشی کے بعد سالمیت جانچنے کا خودکار نظام۔ شعاع زدہ SU بہاؤ راستہ، کلیننگ ویلیڈیشن درکار نہیں؛ مستقل بہاؤ، دباؤ اور ΔP موڈ۔" },
          fa: { n: "سیستم آزمون یکپارچگی PUPSIT یکبار مصرف", d: "سیستم خودکار آزمون یکپارچگی فیلترهای یکبار مصرف پیش از استفاده و پس از استریل. مسیر SU پرتودیده، بدون نیاز به اعتبارسنجی شستشو؛ حالت‌های دبی و فشار ثابت و ΔP." },
          ar: { n: "نظام اختبار السلامة PUPSIT للاستخدام الواحد", d: "نظام آلي لاختبار سلامة الفلاتر أحادية الاستخدام قبل الاستخدام بعد التعقيم. مسار SU مشعّ، دون الحاجة إلى التحقق من التنظيف؛ أوضاع التدفق والضغط الثابت وΔP." },
          de: { n: "PUPSIT-Integritätstestsystem für Einweggebrauch", d: "Automatisches Integritätstestsystem für Einwegfilter vor Gebrauch nach der Sterilisation. Bestrahlter SU-Fließweg, keine Reinigungsvalidierung; Konstantfluss-, Konstantdruck- und ΔP-Modi." },
          it: { n: "Sistema di test di integrità PUPSIT monouso", d: "Sistema automatico di test di integrità per filtri monouso prima dell uso dopo la sterilizzazione. Percorso SU irradiato, nessuna validazione di pulizia; modalità portata e pressione costanti e ΔP." },
        };
        for (var k in P) { if (I18N[k]) { I18N[k].pupsit_name = P[k].n; I18N[k].pupsit_desc = P[k].d; } }
      })();
console.log('ok', I18N.zh.pupsit_name, '|', I18N.ar.pupsit_name);