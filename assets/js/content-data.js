/* Core NN — API, examples, changelog content */
window.API = [
 { g:{en:"Core",ar:"النواة",fr:"Cœur",zh:"核心"}, items:[
  { n:"CoreNN.version", sig:"CoreNN.version  // string",
    d:{en:"Library version string.",ar:"نص إصدار المكتبة.",fr:"Version de la bibliothèque.",zh:"库版本字符串。"}, r:"'0.4.0'" },
  { n:"buildVocab", sig:"CoreNN.buildVocab(text, mode?) -> vocab",
    d:{en:"Builds a vocabulary from text. mode is 'word' or 'char'.",ar:"تبني المفردات من النص، والوضع 'word' أو 'char'.",fr:"Construit un vocabulaire. mode : 'word' ou 'char'.",zh:"从文本构建词表，mode 为 'word' 或 'char'。"},
    p:[["text","string"],["mode","'word' | 'char'"]], r:"{ tokens, chars }" },
  { n:"encode", sig:"CoreNN.encode(text, vocab) -> Int32Array",
    d:{en:"Maps text to token ids using the vocabulary.",ar:"تحوّل النص إلى أرقام حسب المفردات.",fr:"Convertit le texte en identifiants.",zh:"按词表把文本映射为编号。"},
    p:[["text","string"],["vocab","vocab"]], r:"Int32Array" },
  { n:"parsePairs", sig:"CoreNN.parsePairs(text) -> [[src,dst],...]",
    d:{en:"Parses translation pairs split by tab or ||.",ar:"تحلّل أزواج الترجمة المفصولة بـtab أو ||.",fr:"Analyse les paires séparées par tabulation ou ||.",zh:"解析以制表符或 || 分隔的翻译对。"},
    p:[["text","string"]], r:"Array<[string,string]>" }
 ]},
 { g:{en:"Model & training",ar:"النموذج والتدريب",fr:"Modèle et entraînement",zh:"模型与训练"}, items:[
  { n:"new Model", sig:"new CoreNN.Model({ mode, ctx, dim, hidden, vocab })",
    d:{en:"Creates a text model with its shape and weights.",ar:"تنشئ نموذج نص بشكله وأوزانه.",fr:"Crée un modèle texte avec sa forme et ses poids.",zh:"创建一个带形状与权重的文本模型。"},
    p:[["mode","'word' | 'char'"],["ctx","number"],["dim","number"],["hidden","number"],["vocab","string[]"]], r:"Model" },
  { n:"model.generate", sig:"model.generate(prompt, length, temperature) -> string",
    d:{en:"Generates text continuing the prompt.",ar:"تولّد نصًا يكمل البداية المعطاة.",fr:"Génère la suite du texte.",zh:"续写提示文本。"},
    p:[["prompt","string"],["length","number"],["temperature","number"]], r:"string" },
  { n:"new Trainer", sig:"new CoreNN.Trainer(model, { lr })",
    d:{en:"Creates a trainer for the model.",ar:"تنشئ مدرّبًا للنموذج.",fr:"Crée un entraîneur pour le modèle.",zh:"为模型创建训练器。"},
    p:[["model","Model"],["lr","number"]], r:"Trainer" },
  { n:"trainer.run", sig:"trainer.run(encoded, steps) -> { loss }",
    d:{en:"Runs a training session and returns the last loss.",ar:"تشغّل جلسة تدريب وترجع آخر خسارة.",fr:"Exécute une session et renvoie la perte.",zh:"执行一次训练会话并返回损失。"},
    p:[["encoded","Int32Array"],["steps","number"]], r:"{ loss }" },
  { n:"createOptimizer", sig:"CoreNN.createOptimizer('adam'|'sgd'|'rmsprop', model, lr)",
    d:{en:"Builds an optimiser bound to the model.",ar:"تبني محسّنًا مرتبطًا بالنموذج.",fr:"Construit un optimiseur lié au modèle.",zh:"创建与模型绑定的优化器。"},
    p:[["kind","string"],["model","Model"],["lr","number"]], r:"Optimizer" }
 ]},
 { g:{en:"Translators",ar:"المترجمات",fr:"Traducteurs",zh:"翻译器"}, items:[
  { n:"new PhraseTranslator", sig:"new CoreNN.PhraseTranslator()",
    d:{en:"Hybrid phrase engine, ready without training.",ar:"محرك عبارات هجين يعمل بدون تدريب.",fr:"Moteur d'expressions hybride, prêt sans entraînement.",zh:"混合短语引擎，无需训练即可使用。"}, r:"PhraseTranslator" },
  { n:"addPairs / train / translate", sig:"t.addPairs(text); t.train(); t.translate(src) -> { text, score, candidates }",
    d:{en:"Loads pairs, builds the index, translates.",ar:"تحمّل الأزواج وتبني الفهرس وتترجم.",fr:"Charge les paires, construit l'index, traduit.",zh:"载入配对、构建索引并翻译。"},
    p:[["text","string"],["src","string"]], r:"{ text, score, candidates }" },
  { n:"new NeuralTranslator", sig:"new CoreNN.NeuralTranslator({ ctx, dim, hidden })",
    d:{en:"Neural translator trained with backpropagation.",ar:"مترجم عصبي يتدرب بالانتشار العكسي.",fr:"Traducteur neuronal entraîné par rétropropagation.",zh:"使用反向传播训练的神经翻译器。"}, r:"NeuralTranslator" },
  { n:"t.fit", sig:"t.fit(pairs, { steps, lr })",
    d:{en:"Trains on [source, target] pairs.",ar:"تتدرب على أزواج [المصدر، الهدف].",fr:"S'entraîne sur des paires [source, cible].",zh:"在 [源, 目标] 对上训练。"},
    p:[["pairs","Array<[string,string]>"],["steps","number"],["lr","number"]], r:"void" }
 ]},
 { g:{en:"Packages",ar:"الحزم",fr:"Paquets",zh:"模型包"}, items:[
  { n:"exportPackage", sig:"model.exportPackage(meta?) -> package",
    d:{en:"Compacts the model into one object with INT8 weights.",ar:"تضغط النموذج في كائن واحد بأوزان INT8.",fr:"Compacte le modèle avec des poids INT8.",zh:"把模型压缩为含 INT8 权重的对象。"}, r:"package" },
  { n:"loadPackage / loadTranslator / loadNeuralTranslator", sig:"CoreNN.loadPackage(pkg) -> Model",
    d:{en:"Reloads a package into a usable object.",ar:"تعيد تحميل الحزمة ككائن صالح للاستخدام.",fr:"Recharge un paquet utilisable.",zh:"把模型包重新加载为可用对象。"},
    p:[["pkg","package"]], r:"Model | Translator" },
  { n:"packageBytes", sig:"CoreNN.packageBytes(pkg) -> number",
    d:{en:"Returns the package size in bytes.",ar:"ترجع حجم الحزمة بالبايت.",fr:"Taille du paquet en octets.",zh:"返回模型包字节数。"}, r:"number" }
 ]},
 { g:{en:"Device",ar:"الجهاز",fr:"Appareil",zh:"设备"}, items:[
  { n:"benchmarkDevice", sig:"CoreNN.benchmarkDevice(ms?) -> { gflops, cores, memGB, maxParams }",
    d:{en:"Measures real device throughput.",ar:"تقيس معدل أداء الجهاز الحقيقي.",fr:"Mesure le débit réel de l'appareil.",zh:"测量设备真实吞吐。"}, r:"object" },
  { n:"estimate", sig:"CoreNN.estimate(params, gflops, steps) -> { stepMs, sessionMs }",
    d:{en:"Estimates training time for a model.",ar:"تقدّر زمن تدريب النموذج.",fr:"Estime le temps d'entraînement.",zh:"估算训练时间。"},
    p:[["params","number"],["gflops","number|null"],["steps","number"]], r:"{ stepMs, sessionMs }" },
  { n:"createGuard", sig:"CoreNN.createGuard({ maxMs })",
    d:{en:"Time-capped task runner for long loops.",ar:"منفّذ مهام بسقف زمني للحلقات الطويلة.",fr:"Exécuteur de tâches limité dans le temps.",zh:"带时间上限的长循环执行器。"}, r:"Guard" }
 ]}
];

window.EXAMPLES = [
 { t:{en:"Train and generate text",ar:"تدريب وتوليد نص",fr:"Entraîner et générer du texte",zh:"训练并生成文本"},
   c:`const vocab = CoreNN.buildVocab(text, 'word');
const enc   = CoreNN.encode(text, vocab);
const model = new CoreNN.Model({ mode:'word', ctx:3, dim:16, hidden:128, vocab:vocab.tokens });
new CoreNN.Trainer(model, { lr:0.02 }).run(enc, 400);
console.log(model.generate('السلام', 20, 0.7));` },
 { t:{en:"Translate with a phrase table",ar:"الترجمة بجدول عبارات",fr:"Traduire avec une table de phrases",zh:"用短语表翻译"},
   c:`const t = new CoreNN.PhraseTranslator();
t.addPairs('كيف حالك\\tHow are you\\nشكرا\\tThanks');
t.train();
console.log(t.translate('شكرا').text);   // Thanks` },
 { t:{en:"Export a package and ship it",ar:"تصدير حزمة وشحنها",fr:"Exporter un paquet",zh:"导出并发布模型包"},
   c:`const pkg = model.exportPackage({ name:'site-model' });
console.log(CoreNN.packageBytes(pkg), 'bytes');
localStorage.setItem('model', JSON.stringify(pkg));` },
 { t:{en:"Reload a saved model",ar:"إعادة تحميل نموذج محفوظ",fr:"Recharger un modèle",zh:"重新加载已保存模型"},
   c:`const pkg = JSON.parse(localStorage.getItem('model'));
const model = CoreNN.loadPackage(pkg);
console.log(model.generate('مرحبا', 12, 0.6));` },
 { t:{en:"Keep the page responsive",ar:"إبقاء الصفحة سريعة",fr:"Garder la page fluide",zh:"保持页面流畅"},
   c:`const g = CoreNN.createGuard({ maxMs: 60000 });
await g.runChunked(10000, 50, i => trainer.run(enc, 1));` },
 { t:{en:"Measure the device first",ar:"قياس الجهاز أولًا",fr:"Mesurer l'appareil d'abord",zh:"先测量设备"},
   c:`const d = CoreNN.benchmarkDevice(50);
const est = CoreNN.estimate(model.params, d.gflops, 400);
console.log(est.sessionMs + ' ms');` }
];

window.CHANGELOG = [
 { v:"0.4", d:"2026-12-18", items:{
   en:["Split identity: PhraseTranslator (hybrid) and NeuralTranslator (real network).","createTrainingWorker for background training.","benchmarkDevice with automatic estimate.","Translator export uses one compressed text and a runtime inverted index."],
   ar:["فصل الهوية: PhraseTranslator هجين وNeuralTranslator شبكة حقيقية.","createTrainingWorker للتدريب في الخلفية.","benchmarkDevice مع تقدير تلقائي.","تصدير المترجم بنص مضغوط واحد وفهرس معكوس وقت التشغيل."],
   fr:["Séparation : PhraseTranslator (hybride) et NeuralTranslator (réseau réel).","createTrainingWorker pour l'entraînement en arrière-plan.","benchmarkDevice avec estimation automatique.","Export du traducteur avec index inversé à l'exécution."],
   zh:["拆分身份：PhraseTranslator（混合）与 NeuralTranslator（真实网络）。","createTrainingWorker 支持后台训练。","benchmarkDevice 自动估算。","翻译器导出使用单段压缩文本与运行时倒排索引。"] } },
 { v:"0.3", d:"2026-12-18", items:{
   en:["Translator template with pairs, dictionary and idf weights.","Optimisers: adam, sgd, rmsprop.","Task guard for long loops.","Works in browser, Node.js and Termux."],
   ar:["قالب الترجمة بأزواج وقاموس وأوزان idf.","محسّنات adam وsgd وrmsprop.","حارس مهام للحلقات الطويلة.","يعمل في المتصفح وNode.js وTermux."],
   fr:["Modèle de traduction avec paires, dictionnaire et idf.","Optimiseurs adam, sgd, rmsprop.","Garde-tâche pour les longues boucles.","Fonctionne dans le navigateur, Node.js et Termux."],
   zh:["翻译模板：配对、词典与 idf 权重。","优化器 adam、sgd、rmsprop。","长循环任务守卫。","支持浏览器、Node.js 与 Termux。"] } },
 { v:"0.2", d:"2026-12-18", items:{
   en:["Word and character modes.","Model, Trainer and package format core-nn/2.","Lab page for building and training in the browser."],
   ar:["وضع الكلمة والحرف.","Model وTrainer وصيغة الحزمة core-nn/2.","صفحة معمل للبناء والتدريب في المتصفح."],
   fr:["Modes mot et caractère.","Model, Trainer et format core-nn/2.","Page labo pour construire et entraîner."],
   zh:["词与字符模式。","Model、Trainer 与 core-nn/2 包格式。","浏览器实验室页面。"] } },
 { v:"0.1", d:"2026-12-18", items:{
   en:["First working library: vocabulary, encoding, tiny model, training loop."],
   ar:["أول نسخة عاملة: مفردات، ترميز، نموذج صغير، حلقة تدريب."],
   fr:["Première version : vocabulaire, encodage, petit modèle, boucle d'entraînement."],
   zh:["首个可用版本：词表、编码、小模型与训练循环。"] } }
];
