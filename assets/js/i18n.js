/* Core NN — UI strings (en, ar, fr, zh) */
window.I18N = {
  en: {
    name: "English", dir: "ltr",
    nav: { docs: "Documentation", playground: "Playground", api: "API Reference", examples: "Examples", changelog: "Changelog" },
    getStarted: "Get Started", github: "GitHub", theme: "Toggle theme", language: "Language", menu: "Menu",
    hero: {
      tag: "Neural Networks. Without the Overhead.",
      lead: "A lightweight JavaScript neural network library. Train, run and export models directly in your browser or Node.js — no backend, no GPU, no build step.",
      cta1: "Get Started", cta2: "View on GitHub",
      quick: "QUICK START",
      s1: "Dependencies", s2: "Training", s3: "Export",
      local: "Local", int8: "INT8", zero: "0",
      note: "Based on the actual release dependencies."
    },
    feat: {
      h: "Everything you need, nothing you don't",
      p: "Six pieces that cover the whole path from raw text to a small model running on the user's device.",
      items: [
        ["Neural Networks", "Build and train neural network models with plain JavaScript."],
        ["Lightweight", "Designed for low resource consumption, small enough to ship anywhere."],
        ["Browser Native", "Run locally without a backend. Data never leaves the device."],
        ["Device Benchmark", "Measure real device performance before starting a session."],
        ["Background Training", "Train through Web Workers so the interface stays smooth."],
        ["Model Export", "Export compact INT8 models as a single portable package."]
      ]
    },
    docs: { h: "Documentation", p: "From the first import to a shipped package. Every page is short and practical.", open: "Read the docs" },
    pgsec: { h: "Playground", p: "Paste your data, pick a model, train, watch the loss, test it and export the package. All inside your browser.", open: "Open playground" },
    home: { docs: "Documentation", api: "API Reference", ex: "Examples", start: "Start here", more: "More" },
    side: { search: "Search docs", onpage: "On this page", prev: "Previous", next: "Next" },
    pg: {
      title: "Playground", data: "Training data", model: "Model", train: "Train", stop: "Stop",
      gen: "Generate", export: "Export package", import: "Import package", reset: "Reset",
      ctx: "Context", dim: "Dim", hidden: "Hidden", steps: "Steps", lr: "Learning rate",
      loss: "Loss", step: "Step", params: "Params", output: "Output", status: "Status",
      placeholder: "Paste text here — the model learns it.",
      prompt: "Prompt", ready: "Ready", training: "Training…", done: "Done", idle: "Idle",
      privacy: "Runs entirely in your browser. Nothing is uploaded.",
      mode: "Mode", word: "Word", char: "Character", exported: "Package downloaded", empty: "Add some training data first."
    },
    api: { h: "API Reference", p: "Every class and function, with parameters, return values and examples." },
    ex: { h: "Examples", p: "Short, runnable snippets for the most common jobs." },
    cl: { h: "Changelog", p: "What changed in each release." },
    ft: { product: "Product", docs: "Docs", res: "Resources", rights: "Core NN — part of the Core family.", made: "Built in the browser." },
    notfound: { h: "404", p: "This page does not exist. Check the address or head back home.", back: "Back to home" }
  },
  ar: {
    name: "العربية", dir: "rtl",
    nav: { docs: "التوثيق", playground: "المعمل", api: "مرجع الواجهة", examples: "أمثلة", changelog: "التغييرات" },
    getStarted: "ابدأ الآن", github: "GitHub", theme: "تبديل المظهر", language: "اللغة", menu: "القائمة",
    hero: {
      tag: "شبكات عصبية بدون تعقيد.",
      lead: "مكتبة جافاسكربت خفيفة لشبكات عصبية صغيرة. درّب وشغّل وصدّر النماذج داخل المتصفح أو Node.js — بدون سيرفر ولا كارت شاشة ولا خطوة بناء.",
      cta1: "ابدأ الآن", cta2: "شاهد على GitHub",
      quick: "بداية سريعة",
      s1: "الاعتماديات", s2: "التدريب", s3: "التصدير",
      local: "محلي", int8: "INT8", zero: "٠",
      note: "وفقًا لاعتماديات الإصدار الفعلي."
    },
    feat: {
      h: "كل ما تحتاجه، ولا شيء زائد",
      p: "ستة أجزاء تغطي الطريق كاملًا من النص الخام إلى نموذج صغير يعمل على جهاز المستخدم.",
      items: [
        ["شبكات عصبية", "ابنِ ودرّب نماذج شبكات عصبية بجافاسكربت عادية."],
        ["خفيفة", "مصممة لاستهلاك موارد منخفض، وصغيرة بما يكفي للحمل في أي مكان."],
        ["تعمل في المتصفح", "شغّلها محليًا بدون سيرفر، والبيانات لا تخرج من الجهاز."],
        ["قياس الجهاز", "قِس أداء الجهاز الحقيقي قبل بدء جلسة تدريب."],
        ["تدريب في الخلفية", "درّب داخل Web Worker لتظل الواجهة سلسة."],
        ["تصدير النموذج", "صدّر نموذجًا مضغوطًا بترميز INT8 في حزمة واحدة."]
      ]
    },
    docs: { h: "التوثيق", p: "من أول سطر إلى حزمة جاهزة. كل صفحة قصيرة وعملية.", open: "اقرأ التوثيق" },
    pgsec: { h: "المعمل", p: "ألصق بياناتك، اختر النموذج، درّب، شاهد الخسارة، اختبر، وصدّر الحزمة — كل ذلك داخل متصفحك.", open: "افتح المعمل" },
    home: { docs: "التوثيق", api: "مرجع الواجهة", ex: "أمثلة", start: "ابدأ من هنا", more: "المزيد" },
    side: { search: "ابحث في التوثيق", onpage: "في هذه الصفحة", prev: "السابق", next: "التالي" },
    pg: {
      title: "المعمل", data: "بيانات التدريب", model: "النموذج", train: "درّب", stop: "إيقاف",
      gen: "ولّد نصًا", export: "صدّر الحزمة", import: "استورد حزمة", reset: "تصفير",
      ctx: "السياق", dim: "الأبعاد", hidden: "الطبقة المخفية", steps: "الخطوات", lr: "معدل التعلّم",
      loss: "الخسارة", step: "الخطوة", params: "المعاملات", output: "الناتج", status: "الحالة",
      placeholder: "ألصق النص هنا — النموذج يتعلم منه.",
      prompt: "البداية", ready: "جاهز", training: "جارٍ التدريب…", done: "تم", idle: "متوقف",
      privacy: "كل شيء يعمل في متصفحك، ولا شيء يُرفع إلى سيرفر.",
      mode: "الوحدة", word: "كلمة", char: "حرف", exported: "تم تنزيل الحزمة", empty: "أضف بيانات تدريب أولًا."
    },
    api: { h: "مرجع الواجهة", p: "كل صنف ودالة، مع المعاملات والقيم المُعادة والأمثلة." },
    ex: { h: "أمثلة", p: "مقاطع قصيرة قابلة للتشغيل لأكثر المهام شيوعًا." },
    cl: { h: "التغييرات", p: "ما تغيّر في كل إصدار." },
    ft: { product: "المنتج", docs: "التوثيق", res: "مصادر", rights: "Core NN — جزء من عائلة Core.", made: "مبني في المتصفح." },
    notfound: { h: "٤٠٤", p: "هذه الصفحة غير موجودة. تحقق من العنوان أو ارجع للرئيسية.", back: "العودة للرئيسية" }
  },
  fr: {
    name: "Français", dir: "ltr",
    nav: { docs: "Documentation", playground: "Playground", api: "Référence API", examples: "Exemples", changelog: "Nouveautés" },
    getStarted: "Commencer", github: "GitHub", theme: "Changer le thème", language: "Langue", menu: "Menu",
    hero: {
      tag: "Des réseaux de neurones. Sans la surcharge.",
      lead: "Une bibliothèque JavaScript légère pour réseaux de neurones. Entraînez, exécutez et exportez des modèles directement dans le navigateur ou Node.js — sans backend, sans GPU, sans étape de build.",
      cta1: "Commencer", cta2: "Voir sur GitHub",
      quick: "DÉMARRAGE RAPIDE",
      s1: "Dépendances", s2: "Entraînement", s3: "Export",
      local: "Local", int8: "INT8", zero: "0",
      note: "Selon les dépendances réelles de la version."
    },
    feat: {
      h: "Tout ce qu'il faut, rien de plus",
      p: "Six briques qui couvrent tout le chemin, du texte brut à un petit modèle exécuté sur l'appareil.",
      items: [
        ["Réseaux de neurones", "Construisez et entraînez des modèles en JavaScript simple."],
        ["Léger", "Conçu pour une faible consommation de ressources."],
        ["Natif navigateur", "Exécution locale sans backend. Les données restent sur l'appareil."],
        ["Benchmark appareil", "Mesurez les performances réelles avant une session."],
        ["Entraînement en arrière-plan", "Entraînez via Web Worker pour garder l'interface fluide."],
        ["Export de modèle", "Exportez des modèles INT8 compacts dans un paquet unique."]
      ]
    },
    docs: { h: "Documentation", p: "Du premier import au paquet livré. Chaque page est courte et pratique.", open: "Lire la documentation" },
    pgsec: { h: "Playground", p: "Collez vos données, choisissez un modèle, entraînez, suivez la perte, testez et exportez — dans le navigateur.", open: "Ouvrir le playground" },
    home: { docs: "Documentation", api: "Référence API", ex: "Exemples", start: "Commencer ici", more: "Plus" },
    side: { search: "Rechercher", onpage: "Sur cette page", prev: "Précédent", next: "Suivant" },
    pg: {
      title: "Playground", data: "Données d'entraînement", model: "Modèle", train: "Entraîner", stop: "Arrêter",
      gen: "Générer", export: "Exporter le paquet", import: "Importer un paquet", reset: "Réinitialiser",
      ctx: "Contexte", dim: "Dim", hidden: "Caché", steps: "Étapes", lr: "Taux d'apprentissage",
      loss: "Perte", step: "Étape", params: "Paramètres", output: "Sortie", status: "État",
      placeholder: "Collez le texte ici — le modèle l'apprend.",
      prompt: "Amorce", ready: "Prêt", training: "Entraînement…", done: "Terminé", idle: "Inactif",
      privacy: "Tout tourne dans votre navigateur. Rien n'est envoyé.",
      mode: "Mode", word: "Mot", char: "Caractère", exported: "Paquet téléchargé", empty: "Ajoutez d'abord des données."
    },
    api: { h: "Référence API", p: "Chaque classe et fonction, avec paramètres, retours et exemples." },
    ex: { h: "Exemples", p: "Des extraits courts et exécutables pour les tâches courantes." },
    cl: { h: "Nouveautés", p: "Ce qui a changé à chaque version." },
    ft: { product: "Produit", docs: "Docs", res: "Ressources", rights: "Core NN — membre de la famille Core.", made: "Construit dans le navigateur." },
    notfound: { h: "404", p: "Cette page n'existe pas. Vérifiez l'adresse ou revenez à l'accueil.", back: "Retour à l'accueil" }
  },
  zh: {
    name: "中文", dir: "ltr",
    nav: { docs: "文档", playground: "演练场", api: "API 参考", examples: "示例", changelog: "更新日志" },
    getStarted: "开始使用", github: "GitHub", theme: "切换主题", language: "语言", menu: "菜单",
    hero: {
      tag: "神经网络，没有额外负担。",
      lead: "轻量级 JavaScript 神经网络库。在浏览器或 Node.js 中直接训练、运行和导出模型——无需后端、无需 GPU、无需构建步骤。",
      cta1: "开始使用", cta2: "在 GitHub 查看",
      quick: "快速开始",
      s1: "依赖", s2: "训练", s3: "导出",
      local: "本地", int8: "INT8", zero: "0",
      note: "依据实际版本的依赖情况。"
    },
    feat: {
      h: "需要的一切，没有多余",
      p: "六个模块，覆盖从原始文本到设备上运行的小模型的全过程。",
      items: [
        ["神经网络", "用纯 JavaScript 构建并训练神经网络模型。"],
        ["轻量", "为低资源消耗而设计，可随处部署。"],
        ["浏览器原生", "本地运行，无需后端，数据不离开设备。"],
        ["设备基准", "开始训练前测量设备真实性能。"],
        ["后台训练", "通过 Web Worker 训练，界面保持流畅。"],
        ["模型导出", "将紧凑的 INT8 模型导出为单个可移植包。"]
      ]
    },
    docs: { h: "文档", p: "从第一次导入到发布模型包。每一页都简短实用。", open: "阅读文档" },
    pgsec: { h: "演练场", p: "粘贴数据、选择模型、开始训练、观察损失、测试并导出模型包——全部在浏览器内完成。", open: "打开演练场" },
    home: { docs: "文档", api: "API 参考", ex: "示例", start: "从这里开始", more: "更多" },
    side: { search: "搜索文档", onpage: "本页内容", prev: "上一页", next: "下一页" },
    pg: {
      title: "演练场", data: "训练数据", model: "模型", train: "开始训练", stop: "停止",
      gen: "生成", export: "导出模型包", import: "导入模型包", reset: "重置",
      ctx: "上下文", dim: "维度", hidden: "隐藏层", steps: "步数", lr: "学习率",
      loss: "损失", step: "步", params: "参数", output: "输出", status: "状态",
      placeholder: "在此粘贴文本，模型将从中学到规律。",
      prompt: "提示", ready: "就绪", training: "训练中…", done: "完成", idle: "空闲",
      privacy: "全部在浏览器中运行，不会上传任何内容。",
      mode: "模式", word: "词", char: "字符", exported: "模型包已下载", empty: "请先添加训练数据。"
    },
    api: { h: "API 参考", p: "每个类与函数，包含参数、返回值和示例。" },
    ex: { h: "示例", p: "针对常见任务的简短可运行代码。" },
    cl: { h: "更新日志", p: "每个版本的变更。" },
    ft: { product: "产品", docs: "文档", res: "资源", rights: "Core NN — Core 家族成员。", made: "在浏览器中构建。" },
    notfound: { h: "404", p: "此页面不存在。请检查地址或返回首页。", back: "返回首页" }
  }
};
