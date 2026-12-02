(() => {
  const SUPPORTED = ["zh", "en", "fr", "it", "es", "de", "ru", "ja", "ko"];
  const DICT = {
  "zh": {
    "brand": "爻记",
    "nav.home": "爻记",
    "nav.support": "支持",
    "nav.privacy": "隐私",
    "foot.home": "官网",
    "foot.support": "帮助与支持",
    "foot.privacy": "隐私政策",
    "foot.terms": "使用条款",
    "foot.licenses": "开源与内容许可",
    "intro.eyebrow": "iPhone · iPad",
    "intro.h1": "爻记",
    "intro.tagline": "起卦有序，记事有据。",
    "intro.copy": "一张卦盘，一次思考。<br>把排卦、记录与经典阅读，留在一处。",
    "intro.cta": "走进爻记",
    "fig.1": "起卦",
    "fig.2": "读易",
    "fig.3": "留存",
    "fig.caption": "实际界面 · 图中内容为演示卦例",
    "feat.eyebrow": "从起卦到回看",
    "feat.h2": "简明，也经得起细看。",
    "f1.idx": "一",
    "f1.t": "三种起卦，各得其便",
    "f1.d": "数字起卦、手工录入、铜钱起卦。初爻在下，上爻在上；本卦、变卦与动爻清楚相对。",
    "f2.idx": "二",
    "f2.t": "释义与原文，一起读",
    "f2.d": "先读简明释义，再按需展开卦意与逐爻详解。《周易》原文与现代编辑说明分列，保留查阅的层次。",
    "f3.idx": "三",
    "f3.t": "每次思考，都可找回",
    "f3.d": "保存卦例、补充分析笔记、添加自己的标签。用检索、对照与复习，把零散记录整理成自己的资料库。",
    "f4.idx": "四",
    "f4.t": "资料由自己保管",
    "f4.d": "日常排卦、阅读和截图识别在设备上完成。支持主动导入、导出完整备份；不必建立账号。",
    "close.eyebrow": "保持简单",
    "close.h2": "专注于手中的一卦。",
    "close.p": "适用于 iOS 18 或更新版本的 iPhone 与 iPad。",
    "close.cta": "帮助与支持",
    "boundary": "传统文化学习与个人记录工具。卦象释义不构成医疗、法律或投资建议。官网不提供在线排盘或接收私人卦例。",
    "back": "返回爻记",
    "doc.privacy.title": "隐私政策",
    "doc.terms.title": "使用条款",
    "doc.licenses.title": "开源与内容许可",
    "doc.support.title": "帮助与支持",
    "doc.notice": ""
  },
  "en": {
    "brand": "YaoJi · 爻记",
    "nav.home": "YaoJi",
    "nav.support": "Support",
    "nav.privacy": "Privacy",
    "foot.home": "Home",
    "foot.support": "Help & Support",
    "foot.privacy": "Privacy Policy",
    "foot.terms": "Terms of Use",
    "foot.licenses": "Licenses",
    "intro.eyebrow": "iPhone · iPad",
    "intro.h1": "YaoJi · 爻记",
    "intro.tagline": "Orderly casting, grounded journaling.",
    "intro.copy": "One hexagram chart, one moment of reflection.<br>Bring casting, personal notes, and I Ching reading together in one quiet space.",
    "intro.cta": "Explore YaoJi",
    "fig.1": "Cast",
    "fig.2": "Read",
    "fig.3": "Archive",
    "fig.caption": "Actual app screens · Demo entries shown",
    "feat.eyebrow": "From Casting to Reflection",
    "feat.h2": "Minimal, yet built to hold up under study.",
    "f1.idx": "01",
    "f1.t": "Three casting methods",
    "f1.d": "Number casting, manual entry, and coin casting. Bottom line to top line; primary, transformed, and changing lines clearly aligned.",
    "f2.idx": "02",
    "f2.t": "Classical text and modern notes side by side",
    "f2.d": "Start with concise readings, then expand hexagram commentary and line-by-line notes. Original I Ching text and editorial commentary stay clearly separated.",
    "f3.idx": "03",
    "f3.t": "Every reflection stays searchable",
    "f3.d": "Save charts, add study notes, and organize with your own tags. Search, compare, and review to turn scattered entries into a personal library.",
    "f4.idx": "04",
    "f4.t": "Your records stay yours",
    "f4.d": "Charting, reading, and screenshot recognition run on your device. Export and restore full JSON backups anytime—no account required.",
    "close.eyebrow": "Keep It Simple",
    "close.h2": "Focus on the hexagram in front of you.",
    "close.p": "Designed for iPhone and iPad running iOS 18 or later.",
    "close.cta": "Help & Support",
    "boundary": "A traditional culture study and personal journaling tool. Hexagram readings are not medical, legal, or investment advice. This site does not offer online casting or collect private records.",
    "back": "Back to YaoJi",
    "doc.privacy.title": "Privacy Policy",
    "doc.terms.title": "Terms of Use",
    "doc.licenses.title": "Open Source & Content Licenses",
    "doc.support.title": "Help & Support",
    "doc.notice": "YaoJi is a Chinese-language I Ching app. Navigation is shown in English while legal and full support texts remain in their authoritative Chinese version (an English support summary is included on the Support page)."
  },
  "fr": {
    "brand": "YaoJi · 爻记",
    "nav.home": "YaoJi",
    "nav.support": "Assistance",
    "nav.privacy": "Confidentialité",
    "foot.home": "Accueil",
    "foot.support": "Aide & Assistance",
    "foot.privacy": "Confidentialité",
    "foot.terms": "Conditions",
    "foot.licenses": "Licences",
    "intro.eyebrow": "iPhone · iPad",
    "intro.h1": "YaoJi · 爻记",
    "intro.tagline": "Tirage ordonné, journal fondé.",
    "intro.copy": "Un hexagramme, un temps de réflexion.<br>Réunissez tirage, carnet personnel et lecture du Yi Jing au même endroit.",
    "intro.cta": "Découvrir YaoJi",
    "fig.1": "Tirage",
    "fig.2": "Lecture",
    "fig.3": "Archives",
    "fig.caption": "Écrans réels · Exemples de démonstration",
    "feat.eyebrow": "Du tirage à la relecture",
    "feat.h2": "Sobre, conçu pour une étude approfondie.",
    "f1.idx": "01",
    "f1.t": "Trois méthodes de tirage",
    "f1.d": "Par nombres, saisie manuelle ou pièces. Du trait inférieur au trait supérieur ; hexagramme principal, dérivé et traits mutants bien alignés.",
    "f2.idx": "02",
    "f2.t": "Texte classique et notes modernes ensemble",
    "f2.d": "Commencez par une lecture concise puis déployez les commentaires trait par trait. Le texte classique du Yi Jing reste clairement séparé des notes éditoriales.",
    "f3.idx": "03",
    "f3.t": "Chaque réflexion reste retrouvable",
    "f3.d": "Enregistrez vos tirages, ajoutez vos analyses et vos propres étiquettes pour bâtir une bibliothèque personnelle consultable et révisable.",
    "f4.idx": "04",
    "f4.t": "Vos données restent sous votre contrôle",
    "f4.d": "Calculs, lecture et reconnaissance de captures s’exécutent en local sur l’appareil. Importez et exportez des sauvegardes complètes sans compte.",
    "close.eyebrow": "Rester simple",
    "close.h2": "Restez concentré sur l’hexagramme présent.",
    "close.p": "Pour iPhone et iPad sous iOS 18 ou version ultérieure.",
    "close.cta": "Aide & Assistance",
    "boundary": "Outil d’étude culturelle et de prise de notes personnelle. Les lectures d’hexagrammes ne constituent pas un avis médical, juridique ou financier.",
    "back": "Retour à YaoJi",
    "doc.privacy.title": "Politique de confidentialité",
    "doc.terms.title": "Conditions d’utilisation",
    "doc.licenses.title": "Licences open source et contenu",
    "doc.support.title": "Aide & Assistance",
    "doc.notice": "YaoJi est une application de Yi Jing en chinois. La navigation est affichée en français ; le texte juridique intégral fait foi en chinois."
  },
  "it": {
    "brand": "YaoJi · 爻记",
    "nav.home": "YaoJi",
    "nav.support": "Supporto",
    "nav.privacy": "Privacy",
    "foot.home": "Home",
    "foot.support": "Aiuto & Supporto",
    "foot.privacy": "Privacy",
    "foot.terms": "Termini",
    "foot.licenses": "Licenze",
    "intro.eyebrow": "iPhone · iPad",
    "intro.h1": "YaoJi · 爻记",
    "intro.tagline": "Consultazione ordinata, appunti chiari.",
    "intro.copy": "Un esagramma, un momento di riflessione.<br>Riunisci consultazione, diario personale e lettura dell’I Ching in un solo spazio.",
    "intro.cta": "Scopri YaoJi",
    "fig.1": "Esagramma",
    "fig.2": "Lettura",
    "fig.3": "Archivio",
    "fig.caption": "Schermate reali · Contenuti dimostrativi",
    "feat.eyebrow": "Dalla consultazione al riesame",
    "feat.h2": "Essenziale, pensato per lo studio attento.",
    "f1.idx": "01",
    "f1.t": "Tre metodi di consultazione",
    "f1.d": "Numeri, inserimento manuale e monete. Dalla prima linea in basso alla sesta in alto; esagramma primario, derivato e linee mobili sempre chiari.",
    "f2.idx": "02",
    "f2.t": "Testo classico e note insieme",
    "f2.d": "Leggi una sintesi immediata, poi approfondisci esagramma e singole linee. Il testo originale dell’I Ching resta ben distinto dal commento moderno.",
    "f3.idx": "03",
    "f3.t": "Ogni riflessione resta rintracciabile",
    "f3.d": "Salva i casi, aggiungi note di studio ed etichette personali. Cerca, confronta e ripassa per costruire il tuo archivio.",
    "f4.idx": "04",
    "f4.t": "I tuoi dati restano con te",
    "f4.d": "Calcoli, lettura e riconoscimento schermate avvengono sul dispositivo. Esporta e ripristina backup completi senza creare un account.",
    "close.eyebrow": "Resta essenziale",
    "close.h2": "Concentrati sull’esagramma che hai davanti.",
    "close.p": "Per iPhone e iPad con iOS 18 o versioni successive.",
    "close.cta": "Aiuto & Supporto",
    "boundary": "Strumento per lo studio della cultura tradizionale e diario personale. Non fornisce consulenza medica, legale o finanziaria.",
    "back": "Torna a YaoJi",
    "doc.privacy.title": "Informativa sulla privacy",
    "doc.terms.title": "Termini di utilizzo",
    "doc.licenses.title": "Licenze open source e contenuti",
    "doc.support.title": "Aiuto & Supporto",
    "doc.notice": "YaoJi è un’app dedicata all’I Ching in lingua cinese. La navigazione è in italiano; il testo legale completo fa riferimento alla versione originale cinese."
  },
  "es": {
    "brand": "YaoJi · 爻记",
    "nav.home": "YaoJi",
    "nav.support": "Soporte",
    "nav.privacy": "Privacidad",
    "foot.home": "Inicio",
    "foot.support": "Ayuda y soporte",
    "foot.privacy": "Privacidad",
    "foot.terms": "Términos",
    "foot.licenses": "Licencias",
    "intro.eyebrow": "iPhone · iPad",
    "intro.h1": "YaoJi · 爻记",
    "intro.tagline": "Consulta ordenada, registro con criterio.",
    "intro.copy": "Un hexagrama, una pausa para pensar.<br>Reúne cálculo, diario personal y lectura clásica del I Ching en un solo lugar.",
    "intro.cta": "Explorar YaoJi",
    "fig.1": "Consulta",
    "fig.2": "Lectura",
    "fig.3": "Archivo",
    "fig.caption": "Pantallas reales · Casos de demostración",
    "feat.eyebrow": "De la consulta a la revisión",
    "feat.h2": "Sencillo y diseñado para el estudio pausado.",
    "f1.idx": "01",
    "f1.t": "Tres métodos de consulta",
    "f1.d": "Por números, ingreso manual y monedas. De la línea inferior a la superior, con hexagrama principal, derivado y líneas mutantes claros.",
    "f2.idx": "02",
    "f2.t": "Texto clásico y notas en paralelo",
    "f2.d": "Empieza con una explicación concisa y amplía línea por línea cuando quieras. El texto original del I Ching y las notas modernas se mantienen separados.",
    "f3.idx": "03",
    "f3.t": "Recupera cada reflexión",
    "f3.d": "Guarda consultas, añade notas de análisis y etiquetas propias. Busca, compara y repasa para construir tu archivo personal.",
    "f4.idx": "04",
    "f4.t": "Tus registros bajo tu control",
    "f4.d": "El cálculo, la lectura y el reconocimiento de capturas se realizan en tu dispositivo. Importa y exporta copias completas sin cuenta.",
    "close.eyebrow": "Mantén la calma",
    "close.h2": "Concéntrate en el hexagrama presente.",
    "close.p": "Para iPhone y iPad con iOS 18 o posterior.",
    "close.cta": "Ayuda y soporte",
    "boundary": "Herramienta de estudio cultural y registro personal. Las lecturas no constituyen asesoramiento médico, legal ni financiero.",
    "back": "Volver a YaoJi",
    "doc.privacy.title": "Política de privacidad",
    "doc.terms.title": "Términos de uso",
    "doc.licenses.title": "Licencias de código y contenido",
    "doc.support.title": "Ayuda y soporte",
    "doc.notice": "YaoJi es una aplicación del I Ching en chino. La navegación aparece en español mientras los documentos legales completos permanecen en su versión original en chino."
  },
  "de": {
    "brand": "YaoJi · 爻记",
    "nav.home": "YaoJi",
    "nav.support": "Support",
    "nav.privacy": "Datenschutz",
    "foot.home": "Startseite",
    "foot.support": "Hilfe & Support",
    "foot.privacy": "Datenschutz",
    "foot.terms": "Bedingungen",
    "foot.licenses": "Lizenzen",
    "intro.eyebrow": "iPhone · iPad",
    "intro.h1": "YaoJi · 爻记",
    "intro.tagline": "Geordnete Ziehung, klares Journal.",
    "intro.copy": "Ein Hexagramm, ein Moment der Besinnung.<br>Ziehung, persönliche Notizen und I-Ging-Lektüre an einem ruhigen Ort.",
    "intro.cta": "YaoJi entdecken",
    "fig.1": "Ziehen",
    "fig.2": "Lesen",
    "fig.3": "Archiv",
    "fig.caption": "Echte App-Ansichten · Beispieleinträge",
    "feat.eyebrow": "Von der Ziehung zur Rückschau",
    "feat.h2": "Schlicht und für vertieftes Studium gemacht.",
    "f1.idx": "01",
    "f1.t": "Drei Methoden der Erstellung",
    "f1.d": "Zahlenmethode, manuelle Eingabe und Münzwurf. Von der untersten zur obersten Linie mit klarem Haupt-, Wandlungs- und bewegten Linien.",
    "f2.idx": "02",
    "f2.t": "Originaltext und Kommentare vereint",
    "f2.d": "Zuerst eine kompakte Übersicht, dann bei Bedarf Linien-Kommentare. Klassischer I-Ging-Text und moderne Hinweise bleiben sauber getrennt.",
    "f3.idx": "03",
    "f3.t": "Jeder Gedanke bleibt auffindbar",
    "f3.d": "Speichere Einträge, ergänze Notizen und eigene Tags. Durch Suche, Vergleich und Rückblick wächst deine persönliche Bibliothek.",
    "f4.idx": "04",
    "f4.t": "Deine Daten bleiben bei dir",
    "f4.d": "Berechnung, Lektüre und Screenshot-Erkennung laufen lokal auf dem Gerät. Vollständige Backups importieren und exportieren — ganz ohne Konto.",
    "close.eyebrow": "Einfach bleiben",
    "close.h2": "Konzentriere dich auf das eine Hexagramm.",
    "close.p": "Für iPhone und iPad mit iOS 18 oder neuer.",
    "close.cta": "Hilfe & Support",
    "boundary": "Werkzeug für traditionelles Kulturstudium und persönliche Notizen. Keine medizinische, rechtliche oder finanzielle Beratung.",
    "back": "Zurück zu YaoJi",
    "doc.privacy.title": "Datenschutzerklärung",
    "doc.terms.title": "Nutzungsbedingungen",
    "doc.licenses.title": "Open-Source- & Inhaltslizenzen",
    "doc.support.title": "Hilfe & Support",
    "doc.notice": "YaoJi ist eine chinesischsprachige I-Ging-App. Die Navigation ist auf Deutsch; die vollständigen Rechtstexte gelten in der chinesischen Originalfassung."
  },
  "ru": {
    "brand": "YaoJi · 爻记",
    "nav.home": "YaoJi",
    "nav.support": "Поддержка",
    "nav.privacy": "Приватность",
    "foot.home": "Главная",
    "foot.support": "Помощь и поддержка",
    "foot.privacy": "Приватность",
    "foot.terms": "Условия",
    "foot.licenses": "Лицензии",
    "intro.eyebrow": "iPhone · iPad",
    "intro.h1": "YaoJi · 爻记",
    "intro.tagline": "Строгий расклад, осмысленный дневник.",
    "intro.copy": "Одна гексаграмма — один повод для размышления.<br>Построение, личные заметки и чтение «И Цзин» в одном спокойном месте.",
    "intro.cta": "Познакомиться с YaoJi",
    "fig.1": "Расклад",
    "fig.2": "Чтение",
    "fig.3": "Архив",
    "fig.caption": "Реальные экраны · Показаны демонстрационные записи",
    "feat.eyebrow": "От расклада к осмыслению",
    "feat.h2": "Лаконично и продумано для вдумчивого чтения.",
    "f1.idx": "01",
    "f1.t": "Три способа построения",
    "f1.d": "По числам, ручной ввод и монеты. От нижней черты к верхней; основная, изменённая гексаграммы и подвижные черты наглядно сопоставлены.",
    "f2.idx": "02",
    "f2.t": "Классический текст и пояснения рядом",
    "f2.d": "Сначала краткий смысл, затем подробный разбор по чертам. Оригинальный текст «Чжоу И» чётко отделён от современных редакционных заметок.",
    "f3.idx": "03",
    "f3.t": "Каждую мысль легко найти вновь",
    "f3.d": "Сохраняйте расклады, добавляйте заметки и теги. Поиск, сравнение и повторение превращают записи в личный архив.",
    "f4.idx": "04",
    "f4.t": "Данные хранятся только у вас",
    "f4.d": "Расчёты, чтение и распознавание скриншотов выполняются на устройстве. Поддерживается полный экспорт и импорт резервных копий без аккаунта.",
    "close.eyebrow": "Без лишнего",
    "close.h2": "Сосредоточьтесь на текущей гексаграмме.",
    "close.p": "Для iPhone и iPad с iOS 18 или новее.",
    "close.cta": "Помощь и поддержка",
    "boundary": "Инструмент для изучения традиционной культуры и личного дневника. Не является медицинской, юридической или инвестиционной рекомендацией.",
    "back": "Вернуться в YaoJi",
    "doc.privacy.title": "Политика конфиденциальности",
    "doc.terms.title": "Условия использования",
    "doc.licenses.title": "Лицензии ПО и материалов",
    "doc.support.title": "Помощь и поддержка",
    "doc.notice": "YaoJi — приложение по «И Цзин» на китайском языке. Навигация переведена на русский; полный юридический текст представлен в оригинальной китайской редакции."
  },
  "ja": {
    "brand": "爻記 · YaoJi",
    "nav.home": "爻記",
    "nav.support": "サポート",
    "nav.privacy": "プライバシー",
    "foot.home": "ホーム",
    "foot.support": "ヘルプとサポート",
    "foot.privacy": "プライバシー",
    "foot.terms": "利用規約",
    "foot.licenses": "ライセンス",
    "intro.eyebrow": "iPhone · iPad",
    "intro.h1": "爻記 · 爻记",
    "intro.tagline": "秩序ある立卦、根拠ある記録。",
    "intro.copy": "ひとつの卦盤、ひとつの思索。<br>立卦・記録・『周易』の閲読を、静かな一か所にまとめました。",
    "intro.cta": "爻記を見る",
    "fig.1": "立卦",
    "fig.2": "読易",
    "fig.3": "保存",
    "fig.caption": "実際の画面 · デモ用の卦例を表示しています",
    "feat.eyebrow": "立卦から振り返りまで",
    "feat.h2": "簡潔でありながら、じっくり読み込める。",
    "f1.idx": "一",
    "f1.t": "選べる3つの立卦方法",
    "f1.d": "数字立卦・手動入力・銅銭立卦に対応。初爻を下、上爻を上に配置し、本卦・之卦・動爻を明快に対照できます。",
    "f2.idx": "二",
    "f2.t": "原文と解説を並べて読む",
    "f2.d": "まず簡潔な要旨を読み、必要に応じて卦意や各爻の詳細を展開。『周易』原文と現代解説を分けて収録しています。",
    "f3.idx": "三",
    "f3.t": "すべての思索をいつでも検索",
    "f3.d": "卦例の保存、考察メモ、自由なタグ付けに対応。検索・対照・復習で自分だけの資料庫を整えられます。",
    "f4.idx": "四",
    "f4.t": "データは自分の手元に",
    "f4.d": "排盤・閲読・スクリーンショット認識は端末内で完結。アカウント不要で完全バックアップの書き出し・復元に対応します。",
    "close.eyebrow": "シンプルに保つ",
    "close.h2": "手元のひと卦に、集中する。",
    "close.p": "iOS 18 以降を搭載した iPhone / iPad に対応。",
    "close.cta": "ヘルプとサポート",
    "boundary": "伝統文化の学習と個人記録のためのツールです。医療・法律・投資の助言を行うものではありません。",
    "back": "爻記に戻る",
    "doc.privacy.title": "プライバシーポリシー",
    "doc.terms.title": "利用規約",
    "doc.licenses.title": "オープンソース・コンテンツ許可",
    "doc.support.title": "ヘルプとサポート",
    "doc.notice": "爻記は中国語の周易アプリです。ナビゲーションは日本語で表示していますが、法的文書の本文は中国語原文を正文としています。"
  },
  "ko": {
    "brand": "효기 · YaoJi",
    "nav.home": "효기",
    "nav.support": "지원",
    "nav.privacy": "개인정보",
    "foot.home": "홈",
    "foot.support": "도움말 및 지원",
    "foot.privacy": "개인정보",
    "foot.terms": "이용약관",
    "foot.licenses": "라이선스",
    "intro.eyebrow": "iPhone · iPad",
    "intro.h1": "효기 · 爻记",
    "intro.tagline": "질서 있는 작괘, 근거 있는 기록.",
    "intro.copy": "하나의 괘반, 한 번의 사유.<br>작괘, 개인 기록, 주역 원문 읽기를 한곳에 차분히 담았습니다.",
    "intro.cta": "효기 살펴보기",
    "fig.1": "작괘",
    "fig.2": "독역",
    "fig.3": "보관",
    "fig.caption": "실제 앱 화면 · 예시 괘례가 표시되어 있습니다",
    "feat.eyebrow": "작괘부터 되돌아보기까지",
    "feat.h2": "간결하지만 깊이 읽어도 단단합니다.",
    "f1.idx": "01",
    "f1.t": "세 가지 작괘 방식",
    "f1.d": "숫자 작괘, 수동 입력, 동전 작괘를 지원합니다. 초효는 아래, 상효는 위에 배치하며 본괘·변괘·동효를 한눈에 대조합니다.",
    "f2.idx": "02",
    "f2.t": "원문과 해설을 함께 읽기",
    "f2.d": "간명한 요지부터 읽고 필요할 때 괘의와 각 효 상세 해설을 펼쳐 보세요. 《주역》 원문과 현대 해설을 명확히 구분했습니다.",
    "f3.idx": "03",
    "f3.t": "모든 사유를 다시 찾을 수 있게",
    "f3.d": "괘례를 저장하고 분석 노트와 나만의 태그를 더해 보세요. 검색·대조·복습으로 개인 자료실을 정리할 수 있습니다.",
    "f4.idx": "04",
    "f4.t": "기록은 오직 내 기기에",
    "f4.d": "배반, 원문 열람, 스크린샷 인식 모두 기기 내부에서 동작합니다. 계정 없이 전체 백업 내보내기와 복원을 지원합니다.",
    "close.eyebrow": "단순하게 유지",
    "close.h2": "지금 마주한 한 괘에 집중하세요.",
    "close.p": "iOS 18 이상이 설치된 iPhone 및 iPad에서 사용할 수 있습니다.",
    "close.cta": "도움말 및 지원",
    "boundary": "전통문화 학습 및 개인 기록 도구입니다. 의료·법률·투자 조언을 제공하지 않습니다.",
    "back": "효기로 돌아가기",
    "doc.privacy.title": "개인정보 처리방침",
    "doc.terms.title": "이용약관",
    "doc.licenses.title": "오픈소스 및 콘텐츠 라이선스",
    "doc.support.title": "도움말 및 지원",
    "doc.notice": "효기(爻记)는 중국어 주역 학습 앱입니다. 내비게이션은 한국어로 표시되며 법률 및 상세 문서 본문은 중국어 원문을 기준으로 제공됩니다."
  }
};

  function norm(raw) {
    if (!raw) return null;
    const s = String(raw).trim().toLowerCase();
    if (SUPPORTED.includes(s)) return s;
    for (const code of SUPPORTED) {
      if (s.startsWith(code)) return code;
    }
    return null;
  }

  function resolveInitial() {
    const params = new URLSearchParams(window.location.search);
    const q = norm(params.get("lang"));
    if (q) return q;
    try {
      const saved = norm(localStorage.getItem("yaoji_lang"));
      if (saved) return saved;
    } catch (_) {}
    return norm(navigator.language || "zh") || "zh";
  }

  function apply(lang, updateUrl) {
    const active = norm(lang) || "zh";
    const dict = DICT[active] || DICT.zh;
    document.documentElement.lang = active === "zh" ? "zh-Hans" : active;
    document.documentElement.setAttribute("data-ui-lang", active);
    try { localStorage.setItem("yaoji_lang", active); } catch (_) {}

    const sel = document.getElementById("lang-select");
    if (sel && sel.value !== active) sel.value = active;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });

    const docArticle = document.querySelector("article.document");
    if (docArticle) {
      let note = document.getElementById("lang-note");
      if (!note) {
        note = document.createElement("p");
        note.id = "lang-note";
        note.className = "lang-note";
        const h1 = docArticle.querySelector("h1");
        if (h1 && h1.nextSibling) docArticle.insertBefore(note, h1.nextSibling);
        else docArticle.prepend(note);
      }
      if (dict["doc.notice"]) {
        note.textContent = dict["doc.notice"];
        note.style.display = "block";
      } else {
        note.style.display = "none";
      }
    }

    document.querySelectorAll("a[data-keep-lang]").forEach((a) => {
      const raw = a.getAttribute("data-base-href") || a.getAttribute("href");
      if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("http")) return;
      a.setAttribute("data-base-href", raw);
      const [baseHref, hash] = raw.split("#");
      const sep = baseHref.includes("?") ? "&" : "?";
      a.setAttribute("href", baseHref + sep + "lang=" + encodeURIComponent(active) + (hash ? "#" + hash : ""));
    });

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", active);
      window.history.replaceState({}, "", url.toString());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const initial = resolveInitial();
    apply(initial, false);
    const sel = document.getElementById("lang-select");
    if (sel) {
      sel.addEventListener("change", () => apply(sel.value, true));
    }
  });
})();
