/* Core NN — documentation content, four languages */
window.DOCS = [
{ slug:"introduction", group:"start",
  title:{en:"Introduction",ar:"مقدمة",fr:"Introduction",zh:"简介"},
  body:{
  en:`<p>Core NN is a small neural network library written in plain JavaScript. It has no dependencies and no build step: one file, loaded in a browser or required in Node.js.</p>
<p>It is built for models that must run on the user's device: text generation, phrase translation, tiny classifiers. Training happens locally, and the result is a compact package you can ship and reload.</p>
<h2>What it is good at</h2>
<ul><li>Small models from a few thousand to a few million parameters.</li><li>Learning from text the user already has, on their own machine.</li><li>Shipping a trained model as one file, with no server in the loop.</li></ul>
<h2>What it is not</h2>
<p>It is not a replacement for a full training framework. There is no GPU path, no autograd graph, and no pretrained weights. If you need a large language model, this is the wrong tool.</p>
<div class="note"><p>Everything here runs in the browser tab. No data is uploaded.</p></div>`,
  ar:`<p>Core NN مكتبة صغيرة لشبكات عصبية مكتوبة بجافاسكربت عادية، بدون أي اعتماديات وبدون خطوة بناء: ملف واحد يُحمّل في المتصفح أو يُستدعى في Node.js.</p>
<p>صُممت للنماذج التي يجب أن تعمل على جهاز المستخدم: توليد النصوص، ترجمة العبارات، مصنّفات صغيرة. التدريب يحدث محليًا، والناتج حزمة صغيرة يمكن شحنها وتحميلها مرة أخرى.</p>
<h2>ما تجيده</h2>
<ul><li>نماذج صغيرة من بضعة آلاف إلى بضعة ملايين معامل.</li><li>التعلّم من نص موجود عند المستخدم، على جهازه.</li><li>شحن النموذج المدرَّب كملف واحد بدون سيرفر في المنتصف.</li></ul>
<h2>ما ليست هي</h2>
<p>ليست بديلًا عن إطار تدريب كامل: لا يوجد مسار GPU ولا رسم تلقائي للتدرجات ولا أوزان مدرّبة مسبقًا. لو تحتاج نموذجًا لغويًا كبيرًا فهذه ليست الأداة.</p>
<div class="note"><p>كل شيء هنا يعمل داخل تبويب المتصفح، ولا تُرفع أي بيانات.</p></div>`,
  fr:`<p>Core NN est une petite bibliothèque de réseaux de neurones en JavaScript pur. Sans dépendances et sans étape de build : un seul fichier, chargé dans le navigateur ou requis dans Node.js.</p>
<p>Elle vise les modèles qui doivent tourner sur l'appareil de l'utilisateur : génération de texte, traduction de phrases, petits classifieurs. L'entraînement est local et le résultat est un paquet compact à livrer puis à recharger.</p>
<h2>Ses points forts</h2>
<ul><li>Petits modèles, de quelques milliers à quelques millions de paramètres.</li><li>Apprendre du texte déjà présent sur la machine.</li><li>Livrer le modèle entraîné en un fichier, sans serveur.</li></ul>
<h2>Ce qu'elle n'est pas</h2>
<p>Ce n'est pas un remplacement d'un framework complet : pas de GPU, pas de graphe autograd, pas de poids pré-entraînés.</p>
<div class="note"><p>Tout s'exécute dans l'onglet. Aucune donnée n'est envoyée.</p></div>`,
  zh:`<p>Core NN 是一个用纯 JavaScript 编写的小型神经网络库。无依赖、无构建步骤：单个文件，可在浏览器中加载，也可在 Node.js 中引入。</p>
<p>它面向必须在用户设备上运行的模型：文本生成、短语翻译、小型分类器。训练在本地完成，结果是可发布并可重新加载的紧凑模型包。</p>
<h2>擅长什么</h2>
<ul><li>从几千到几百万参数的小模型。</li><li>用用户设备上已有的文本进行学习。</li><li>把训练好的模型作为一个文件发布，无需服务器。</li></ul>
<h2>不是什么</h2>
<p>它不是完整训练框架的替代品：没有 GPU 路径、没有自动微分图、没有预训练权重。</p>
<div class="note"><p>一切都在浏览器标签页中运行，不会上传任何数据。</p></div>`}},

{ slug:"installation", group:"start",
  title:{en:"Installation",ar:"التثبيت",fr:"Installation",zh:"安装"},
  body:{
  en:`<p>There is nothing to install. Download <code>core-nn.js</code> and load it, or import it from the repo.</p>
<h2>Browser</h2>
<div class="code"><div class="code-hd"><span>index.html</span><button class="copy">copy</button></div><pre>&lt;script src="./core-nn.js"&gt;&lt;/script&gt;
&lt;script&gt;
  console.log(CoreNN.version);
&lt;/script&gt;</pre></div>
<h2>Node.js and Termux</h2>
<div class="code"><div class="code-hd"><span>app.js</span><button class="copy">copy</button></div><pre>require('./core-nn.js');
const CoreNN = globalThis.CoreNN;
console.log(CoreNN.version);</pre></div>
<h2>ES module projects</h2>
<p>The file assigns itself to <code>globalThis</code>, so a dynamic import is enough:</p>
<div class="code"><div class="code-hd"><span>main.js</span><button class="copy">copy</button></div><pre>await import('./core-nn.js');
const { Model, Trainer } = globalThis.CoreNN;</pre></div>`,
  ar:`<p>لا يوجد ما تثبته. نزّل <code>core-nn.js</code> وحمّله، أو استورده من المستودع.</p>
<h2>في المتصفح</h2>
<div class="code"><div class="code-hd"><span>index.html</span><button class="copy">copy</button></div><pre>&lt;script src="./core-nn.js"&gt;&lt;/script&gt;
&lt;script&gt;
  console.log(CoreNN.version);
&lt;/script&gt;</pre></div>
<h2>Node.js وTermux</h2>
<div class="code"><div class="code-hd"><span>app.js</span><button class="copy">copy</button></div><pre>require('./core-nn.js');
const CoreNN = globalThis.CoreNN;
console.log(CoreNN.version);</pre></div>
<h2>مشاريع وحدات ES</h2>
<p>الملف يسجّل نفسه في <code>globalThis</code>، فيكفي استيراد ديناميكي:</p>
<div class="code"><div class="code-hd"><span>main.js</span><button class="copy">copy</button></div><pre>await import('./core-nn.js');
const { Model, Trainer } = globalThis.CoreNN;</pre></div>`,
  fr:`<p>Rien à installer. Téléchargez <code>core-nn.js</code> et chargez-le, ou importez-le depuis le dépôt.</p>
<h2>Navigateur</h2>
<div class="code"><div class="code-hd"><span>index.html</span><button class="copy">copy</button></div><pre>&lt;script src="./core-nn.js"&gt;&lt;/script&gt;
&lt;script&gt;
  console.log(CoreNN.version);
&lt;/script&gt;</pre></div>
<h2>Node.js et Termux</h2>
<div class="code"><div class="code-hd"><span>app.js</span><button class="copy">copy</button></div><pre>require('./core-nn.js');
const CoreNN = globalThis.CoreNN;</pre></div>
<h2>Modules ES</h2>
<p>Le fichier s'attache à <code>globalThis</code> :</p>
<div class="code"><div class="code-hd"><span>main.js</span><button class="copy">copy</button></div><pre>await import('./core-nn.js');
const { Model, Trainer } = globalThis.CoreNN;</pre></div>`,
  zh:`<p>无需安装。下载 <code>core-nn.js</code> 并加载，或从仓库导入。</p>
<h2>浏览器</h2>
<div class="code"><div class="code-hd"><span>index.html</span><button class="copy">copy</button></div><pre>&lt;script src="./core-nn.js"&gt;&lt;/script&gt;
&lt;script&gt;
  console.log(CoreNN.version);
&lt;/script&gt;</pre></div>
<h2>Node.js 与 Termux</h2>
<div class="code"><div class="code-hd"><span>app.js</span><button class="copy">copy</button></div><pre>require('./core-nn.js');
const CoreNN = globalThis.CoreNN;</pre></div>
<h2>ES 模块</h2>
<div class="code"><div class="code-hd"><span>main.js</span><button class="copy">copy</button></div><pre>await import('./core-nn.js');
const { Model, Trainer } = globalThis.CoreNN;</pre></div>`}},

{ slug:"quickstart", group:"start",
  title:{en:"Quick Start",ar:"بداية سريعة",fr:"Démarrage rapide",zh:"快速开始"},
  body:{
  en:`<p>Four steps: data, model, session, package.</p>
<div class="code"><div class="code-hd"><span>quickstart.js</span><button class="copy">copy</button></div><pre>const text = 'السلام عليكم ورحمة الله. السلام عليكم ورحمة الله.';

const vocab = CoreNN.buildVocab(text, 'word');
const enc   = CoreNN.encode(text, vocab);
const model = new CoreNN.Model({ mode:'word', ctx:3, dim:16, hidden:128, vocab:vocab.tokens });
const t     = new CoreNN.Trainer(model, { lr:0.02 });

t.run(enc, 400);                       // training session
model.generate('السلام', 12, 0.7);     // generate text

const pkg = model.exportPackage({});   // ship this
const back = CoreNN.loadPackage(pkg);  // reload later</pre></div>
<h2>What each step does</h2>
<table><tr><th>Step</th><th>Purpose</th></tr>
<tr><td>buildVocab</td><td>Turns text into a token list.</td></tr>
<tr><td>encode</td><td>Maps text to integer ids.</td></tr>
<tr><td>Model</td><td>Holds weights and shape.</td></tr>
<tr><td>Trainer</td><td>Runs the training steps.</td></tr>
<tr><td>exportPackage</td><td>Compacts everything into one object.</td></tr></table>`,
  ar:`<p>أربع خطوات: بيانات، نموذج، جلسة، حزمة.</p>
<div class="code"><div class="code-hd"><span>quickstart.js</span><button class="copy">copy</button></div><pre>const text = 'السلام عليكم ورحمة الله. السلام عليكم ورحمة الله.';

const vocab = CoreNN.buildVocab(text, 'word');
const enc   = CoreNN.encode(text, vocab);
const model = new CoreNN.Model({ mode:'word', ctx:3, dim:16, hidden:128, vocab:vocab.tokens });
const t     = new CoreNN.Trainer(model, { lr:0.02 });

t.run(enc, 400);                       // جلسة تدريب
model.generate('السلام', 12, 0.7);     // توليد نص

const pkg = model.exportPackage({});   // هذه هي الحزمة
const back = CoreNN.loadPackage(pkg);  // تُحمّل لاحقًا</pre></div>
<h2>ماذا تفعل كل خطوة</h2>
<table><tr><th>الخطوة</th><th>الوظيفة</th></tr>
<tr><td>buildVocab</td><td>تحوّل النص إلى قائمة رموز.</td></tr>
<tr><td>encode</td><td>تحوّل النص إلى أرقام.</td></tr>
<tr><td>Model</td><td>تحمل الأوزان والشكل.</td></tr>
<tr><td>Trainer</td><td>تشغّل خطوات التدريب.</td></tr>
<tr><td>exportPackage</td><td>تضغط كل شيء في كائن واحد.</td></tr></table>`,
  fr:`<p>Quatre étapes : données, modèle, session, paquet.</p>
<div class="code"><div class="code-hd"><span>quickstart.js</span><button class="copy">copy</button></div><pre>const text = 'bonjour tout le monde. bonjour tout le monde.';

const vocab = CoreNN.buildVocab(text, 'word');
const enc   = CoreNN.encode(text, vocab);
const model = new CoreNN.Model({ mode:'word', ctx:3, dim:16, hidden:128, vocab:vocab.tokens });
new CoreNN.Trainer(model, { lr:0.02 }).run(enc, 400);
model.generate('bonjour', 12, 0.7);
const pkg = model.exportPackage({});
CoreNN.loadPackage(pkg);</pre></div>
<h2>Le rôle de chaque étape</h2>
<table><tr><th>Étape</th><th>Rôle</th></tr>
<tr><td>buildVocab</td><td>Transforme le texte en jetons.</td></tr>
<tr><td>encode</td><td>Convertit en identifiants numériques.</td></tr>
<tr><td>Model</td><td>Contient les poids et la forme.</td></tr>
<tr><td>Trainer</td><td>Exécute les étapes d'entraînement.</td></tr>
<tr><td>exportPackage</td><td>Compacte tout en un objet.</td></tr></table>`,
  zh:`<p>四步：数据、模型、会话、模型包。</p>
<div class="code"><div class="code-hd"><span>quickstart.js</span><button class="copy">copy</button></div><pre>const text = '你好世界。你好世界。';

const vocab = CoreNN.buildVocab(text, 'char');
const enc   = CoreNN.encode(text, vocab);
const model = new CoreNN.Model({ mode:'char', ctx:3, dim:16, hidden:128, vocab:vocab.tokens });
new CoreNN.Trainer(model, { lr:0.02 }).run(enc, 400);
model.generate('你好', 12, 0.7);
const pkg = model.exportPackage({});
CoreNN.loadPackage(pkg);</pre></div>
<h2>每一步的作用</h2>
<table><tr><th>步骤</th><th>作用</th></tr>
<tr><td>buildVocab</td><td>把文本切成词元。</td></tr>
<tr><td>encode</td><td>映射为整数编号。</td></tr>
<tr><td>Model</td><td>保存权重与形状。</td></tr>
<tr><td>Trainer</td><td>执行训练步骤。</td></tr>
<tr><td>exportPackage</td><td>压缩为一个对象。</td></tr></table>`}},

{ slug:"concepts", group:"start",
  title:{en:"Core Concepts",ar:"المفاهيم الأساسية",fr:"Concepts de base",zh:"核心概念"},
  body:{
  en:`<h2>Tokens and vocabulary</h2><p>A vocabulary maps text to integer ids. <code>'word'</code> mode splits on whitespace, <code>'char'</code> mode splits into characters. Words give shorter sequences, characters handle any text without unknown tokens.</p>
<h2>Context</h2><p><code>ctx</code> is how many previous tokens the model sees. Larger context learns longer patterns and costs more parameters.</p>
<h2>Shape</h2><p><code>dim</code> is the embedding width, <code>hidden</code> the size of the hidden layer. Parameters grow roughly with <code>dim × hidden</code> plus the vocabulary table.</p>
<h2>Session</h2><p>A session is one call to <code>trainer.run(enc, steps)</code>. Loss should fall; if it does not, raise <code>lr</code> slightly or add data.</p>
<h2>Package</h2><p>Everything the model needs, in one object with a format tag. <code>core-nn/2</code> for text models, <code>core-nn/translate/1</code> for phrase translators.</p>`,
  ar:`<h2>الرموز والمفردات</h2><p>المفردات تربط النص بأرقام. وضع <code>'word'</code> يقسم على المسافات، و<code>'char'</code> يقسم إلى حروف. الكلمات تعطي تسلسلات أقصر، والحروف تتعامل مع أي نص بدون رموز مجهولة.</p>
<h2>السياق</h2><p><code>ctx</code> هو عدد الرموز السابقة التي يراها النموذج. سياق أكبر يتعلم أنماطًا أطول ويكلّف معاملات أكثر.</p>
<h2>الشكل</h2><p><code>dim</code> عرض التضمين، و<code>hidden</code> حجم الطبقة المخفية. المعاملات تنمو تقريبًا مع <code>dim × hidden</code> إضافة إلى جدول المفردات.</p>
<h2>الجلسة</h2><p>الجلسة نداء واحد لـ<code>trainer.run(enc, steps)</code>. الخسارة يجب أن تنزل؛ إن لم تنزل ارفع <code>lr</code> قليلًا أو أضف بيانات.</p>
<h2>الحزمة</h2><p>كل ما يحتاجه النموذج في كائن واحد بعلامة صيغة: <code>core-nn/2</code> لنماذج النص و<code>core-nn/translate/1</code> للمترجمات.</p>`,
  fr:`<h2>Jetons et vocabulaire</h2><p>Le vocabulaire associe le texte à des identifiants. Le mode <code>'word'</code> découpe sur les espaces, <code>'char'</code> sur les caractères.</p>
<h2>Contexte</h2><p><code>ctx</code> est le nombre de jetons précédents vus par le modèle. Plus grand = motifs plus longs et plus de paramètres.</p>
<h2>Forme</h2><p><code>dim</code> est la largeur d'embedding, <code>hidden</code> la taille de la couche cachée.</p>
<h2>Session</h2><p>Une session est un appel à <code>trainer.run(enc, steps)</code>. La perte doit baisser.</p>
<h2>Paquet</h2><p>Tout ce dont le modèle a besoin, avec une étiquette de format : <code>core-nn/2</code> ou <code>core-nn/translate/1</code>.</p>`,
  zh:`<h2>词元与词表</h2><p>词表把文本映射为整数编号。<code>'word'</code> 按空格切分，<code>'char'</code> 按字符切分。</p>
<h2>上下文</h2><p><code>ctx</code> 表示模型能看到的前文词元数量，越大能学到更长模式，参数也更多。</p>
<h2>形状</h2><p><code>dim</code> 是嵌入维度，<code>hidden</code> 是隐藏层大小。</p>
<h2>会话</h2><p>一次会话就是一次 <code>trainer.run(enc, steps)</code>，损失应当下降。</p>
<h2>模型包</h2><p>模型所需的全部内容与格式标记：<code>core-nn/2</code> 或 <code>core-nn/translate/1</code>。</p>`}},

{ slug:"neuraltranslator", group:"tr",
  title:{en:"NeuralTranslator",ar:"المترجم العصبي",fr:"NeuralTranslator",zh:"神经翻译器"},
  body:{
  en:`<p>A real encoder–decoder style network trained on sentence pairs: word embeddings, a hidden layer and softmax over the target vocabulary. Weights are quantised to INT8 in the package.</p>
<div class="code"><div class="code-hd"><span>neural.js</span><button class="copy">copy</button></div><pre>const t = new CoreNN.NeuralTranslator({ ctx:5, dim:32, hidden:384 });
t.fit(pairs, { steps:4000, lr:0.03 });
t.translate('كيف حالك');            // { text, ... }
const pkg = t.exportPackage({ name:'translator' });
CoreNN.loadNeuralTranslator(pkg);</pre></div>
<div class="note"><p>Honest limit: it trains (the loss falls), but on a handful of pairs the output is still poor. It needs a real corpus and long sessions. For small phrase tables use <a href="./?p=phrasetranslator">PhraseTranslator</a>.</p></div>
<h2>Options</h2>
<table><tr><th>Option</th><th>Default</th><th>Meaning</th></tr>
<tr><td>ctx</td><td>5</td><td>Source tokens of context.</td></tr>
<tr><td>dim</td><td>32</td><td>Embedding width.</td></tr>
<tr><td>hidden</td><td>384</td><td>Hidden units.</td></tr></table>`,
  ar:`<p>شبكة حقيقية بأسلوب encoder–decoder مدرّبة على أزواج الجمل: تضمين كلمات وطبقة مخفية وsoftmax على مفردات الهدف. الأوزان تُكمّم إلى INT8 داخل الحزمة.</p>
<div class="code"><div class="code-hd"><span>neural.js</span><button class="copy">copy</button></div><pre>const t = new CoreNN.NeuralTranslator({ ctx:5, dim:32, hidden:384 });
t.fit(pairs, { steps:4000, lr:0.03 });
t.translate('كيف حالك');            // { text, ... }
const pkg = t.exportPackage({ name:'translator' });
CoreNN.loadNeuralTranslator(pkg);</pre></div>
<div class="note"><p>حدّ صريح: الشبكة تتدرب فعلًا (الخسارة تنزل)، لكن على أزواج قليلة الناتج يبقى ضعيفًا. تحتاج مدونة نصية حقيقية وجلسات طويلة. لجداول العبارات الصغيرة استخدم <a href="./?p=phrasetranslator">PhraseTranslator</a>.</p></div>
<h2>الخيارات</h2>
<table><tr><th>الخيار</th><th>الافتراضي</th><th>المعنى</th></tr>
<tr><td>ctx</td><td>٥</td><td>عدد رموز السياق من المصدر.</td></tr>
<tr><td>dim</td><td>٣٢</td><td>عرض التضمين.</td></tr>
<tr><td>hidden</td><td>٣٨٤</td><td>وحدات الطبقة المخفية.</td></tr></table>`,
  fr:`<p>Un vrai réseau de type encoder–decoder entraîné sur des paires de phrases : embeddings, couche cachée et softmax. Les poids sont quantifiés en INT8.</p>
<div class="code"><div class="code-hd"><span>neural.js</span><button class="copy">copy</button></div><pre>const t = new CoreNN.NeuralTranslator({ ctx:5, dim:32, hidden:384 });
t.fit(pairs, { steps:4000, lr:0.03 });
t.translate('bonjour');
const pkg = t.exportPackage({ name:'translator' });
CoreNN.loadNeuralTranslator(pkg);</pre></div>
<div class="note"><p>Limite honnête : avec peu de paires, le résultat reste faible. Il faut un vrai corpus et de longues sessions.</p></div>
<h2>Options</h2>
<table><tr><th>Option</th><th>Défaut</th><th>Sens</th></tr>
<tr><td>ctx</td><td>5</td><td>Jetons de contexte.</td></tr>
<tr><td>dim</td><td>32</td><td>Largeur d'embedding.</td></tr>
<tr><td>hidden</td><td>384</td><td>Unités cachées.</td></tr></table>`,
  zh:`<p>真正的 encoder–decoder 风格网络，基于句子对训练：词嵌入、隐藏层与 softmax。权重在模型包中量化为 INT8。</p>
<div class="code"><div class="code-hd"><span>neural.js</span><button class="copy">copy</button></div><pre>const t = new CoreNN.NeuralTranslator({ ctx:5, dim:32, hidden:384 });
t.fit(pairs, { steps:4000, lr:0.03 });
t.translate('你好');
const pkg = t.exportPackage({ name:'translator' });
CoreNN.loadNeuralTranslator(pkg);</pre></div>
<div class="note"><p>诚实的限制：数据很少时输出仍然很差，需要真实语料和更长的训练。</p></div>
<h2>选项</h2>
<table><tr><th>选项</th><th>默认</th><th>含义</th></tr>
<tr><td>ctx</td><td>5</td><td>上下文词元数。</td></tr>
<tr><td>dim</td><td>32</td><td>嵌入维度。</td></tr>
<tr><td>hidden</td><td>384</td><td>隐藏单元数。</td></tr></table>`}},

{ slug:"phrasetranslator", group:"tr",
  title:{en:"PhraseTranslator",ar:"مترجم العبارات",fr:"PhraseTranslator",zh:"短语翻译器"},
  body:{
  en:`<p>A hybrid phrase engine: a phrase table, a word dictionary and idf weights, with an inverted index built at runtime. It works immediately, without training.</p>
<div class="code"><div class="code-hd"><span>phrase.js</span><button class="copy">copy</button></div><pre>const t = new CoreNN.PhraseTranslator();
t.addPairs('كيف حالك\\tHow are you\\nشكرا\\tThanks');
t.train();
t.translate('كيف حالك');   // { text:'How are you', score:1, candidates:[...] }
const pkg = t.exportPackage({ name:'phrases' });
const back = CoreNN.loadTranslator(pkg);</pre></div>
<h2>Pair formats</h2><p>One pair per line, separated by a tab or <code>||</code>. Several files can be merged by calling <code>addPairs</code> repeatedly.</p>
<h2>Result</h2><table><tr><th>Field</th><th>Meaning</th></tr>
<tr><td>text</td><td>Best translation.</td></tr>
<tr><td>score</td><td>Similarity, 0 to 1.</td></tr>
<tr><td>candidates</td><td>Ranked alternatives.</td></tr></table>
<div class="note"><p>The loader is <code>CoreNN.loadTranslator</code>.</p></div>`,
  ar:`<p>محرك عبارات هجين: جدول عبارات وقاموس كلمات وأوزان idf، مع فهرس معكوس يُبنى وقت التشغيل. يعمل فورًا بدون تدريب طويل.</p>
<div class="code"><div class="code-hd"><span>phrase.js</span><button class="copy">copy</button></div><pre>const t = new CoreNN.PhraseTranslator();
t.addPairs('كيف حالك\\tHow are you\\nشكرا\\tThanks');
t.train();
t.translate('كيف حالك');   // { text:'How are you', score:1, candidates:[...] }
const pkg = t.exportPackage({ name:'phrases' });
const back = CoreNN.loadTranslator(pkg);</pre></div>
<h2>صيغة الأزواج</h2><p>زوج في كل سطر، يفصله tab أو <code>||</code>. يمكن دمج عدة ملفات بتكرار <code>addPairs</code>.</p>
<h2>الناتج</h2><table><tr><th>الحقل</th><th>المعنى</th></tr>
<tr><td>text</td><td>أفضل ترجمة.</td></tr>
<tr><td>score</td><td>نسبة التشابه من ٠ إلى ١.</td></tr>
<tr><td>candidates</td><td>بدائل مرتبة.</td></tr></table>
<div class="note"><p>اسم دالة التحميل <code>CoreNN.loadTranslator</code>.</p></div>`,
  fr:`<p>Un moteur d'expressions hybride : table de phrases, dictionnaire de mots et poids idf, avec un index inversé construit à l'exécution.</p>
<div class="code"><div class="code-hd"><span>phrase.js</span><button class="copy">copy</button></div><pre>const t = new CoreNN.PhraseTranslator();
t.addPairs('bonjour\\thello\\nmerci\\tthanks');
t.train();
t.translate('bonjour');
const pkg = t.exportPackage({});
CoreNN.loadTranslator(pkg);</pre></div>
<h2>Format des paires</h2><p>Une paire par ligne, séparée par une tabulation ou <code>||</code>.</p>
<h2>Résultat</h2><table><tr><th>Champ</th><th>Sens</th></tr>
<tr><td>text</td><td>Meilleure traduction.</td></tr>
<tr><td>score</td><td>Similarité de 0 à 1.</td></tr>
<tr><td>candidates</td><td>Alternatives classées.</td></tr></table>`,
  zh:`<p>混合短语引擎：短语表、词词典与 idf 权重，运行时构建倒排索引。</p>
<div class="code"><div class="code-hd"><span>phrase.js</span><button class="copy">copy</button></div><pre>const t = new CoreNN.PhraseTranslator();
t.addPairs('你好\\thello\\n谢谢\\tthanks');
t.train();
t.translate('你好');
const pkg = t.exportPackage({});
CoreNN.loadTranslator(pkg);</pre></div>
<h2>配对格式</h2><p>每行一对，用制表符或 <code>||</code> 分隔。</p>
<h2>结果</h2><table><tr><th>字段</th><th>含义</th></tr>
<tr><td>text</td><td>最佳译文。</td></tr>
<tr><td>score</td><td>相似度 0 到 1。</td></tr>
<tr><td>candidates</td><td>排序后的候选。</td></tr></table>`}},

{ slug:"training", group:"train",
  title:{en:"Training",ar:"التدريب",fr:"Entraînement",zh:"训练"},
  body:{
  en:`<p>Training runs step by step. You choose how many steps each session takes, so you can keep the interface responsive.</p>
<div class="code"><div class="code-hd"><span>train.js</span><button class="copy">copy</button></div><pre>const t = new CoreNN.Trainer(model, { lr:0.02 });
t.run(enc, 200);   // one session
t.run(enc, 200);   // another, continuing from the same weights</pre></div>
<h2>Learning rate</h2><p><code>0.01</code> to <code>0.03</code> is a safe range for small text models. Too high and the loss jumps around; too low and it barely moves.</p>
<h2>Reading the loss</h2><ul><li>Falling steadily: keep going.</li><li>Flat: add data or raise the rate.</li><li>Climbing: lower the rate.</li></ul>
<h2>Optimisers</h2>
<div class="code"><div class="code-hd"><span>optim.js</span><button class="copy">copy</button></div><pre>const opt = CoreNN.createOptimizer('adam', model, 0.02);</pre></div>`,
  ar:`<p>التدريب يجري خطوة بخطوة، وأنت تحدد عدد خطوات كل جلسة حتى تظل الواجهة سريعة الاستجابة.</p>
<div class="code"><div class="code-hd"><span>train.js</span><button class="copy">copy</button></div><pre>const t = new CoreNN.Trainer(model, { lr:0.02 });
t.run(enc, 200);   // جلسة
t.run(enc, 200);   // جلسة أخرى تكمل من نفس الأوزان</pre></div>
<h2>معدل التعلّم</h2><p>من <code>٠٫٠١</code> إلى <code>٠٫٠٣</code> نطاق آمن للنماذج النصية الصغيرة. الأعلى يجعل الخسارة تتذبذب، والأقل يبطئ التقدم.</p>
<h2>قراءة الخسارة</h2><ul><li>تنزل بثبات: استمر.</li><li>ثابتة: أضف بيانات أو ارفع المعدل.</li><li>تزيد: اخفض المعدل.</li></ul>
<h2>المحسّنات</h2>
<div class="code"><div class="code-hd"><span>optim.js</span><button class="copy">copy</button></div><pre>const opt = CoreNN.createOptimizer('adam', model, 0.02);</pre></div>`,
  fr:`<p>L'entraînement se fait étape par étape. Vous choisissez la longueur de chaque session pour garder l'interface fluide.</p>
<div class="code"><div class="code-hd"><span>train.js</span><button class="copy">copy</button></div><pre>const t = new CoreNN.Trainer(model, { lr:0.02 });
t.run(enc, 200);
t.run(enc, 200);</pre></div>
<h2>Taux d'apprentissage</h2><p><code>0.01</code> à <code>0.03</code> pour les petits modèles de texte.</p>
<h2>Lire la perte</h2><ul><li>Baisse régulière : continuez.</li><li>Plate : ajoutez des données.</li><li>Monte : réduisez le taux.</li></ul>
<h2>Optimiseurs</h2>
<div class="code"><div class="code-hd"><span>optim.js</span><button class="copy">copy</button></div><pre>CoreNN.createOptimizer('adam', model, 0.02);</pre></div>`,
  zh:`<p>训练按步进行，你可以决定每次会话的步数，从而保持界面流畅。</p>
<div class="code"><div class="code-hd"><span>train.js</span><button class="copy">copy</button></div><pre>const t = new CoreNN.Trainer(model, { lr:0.02 });
t.run(enc, 200);
t.run(enc, 200);</pre></div>
<h2>学习率</h2><p>小型文本模型建议 <code>0.01</code> 到 <code>0.03</code>。</p>
<h2>观察损失</h2><ul><li>持续下降：继续。</li><li>持平：增加数据或提高学习率。</li><li>上升：降低学习率。</li></ul>
<h2>优化器</h2>
<div class="code"><div class="code-hd"><span>optim.js</span><button class="copy">copy</button></div><pre>CoreNN.createOptimizer('adam', model, 0.02);</pre></div>`}},

{ slug:"worker", group:"train",
  title:{en:"Training Worker",ar:"العامل الخلفي",fr:"Worker d'entraînement",zh:"训练 Worker"},
  body:{
  en:`<p>A training session can block the page. Move it to a Web Worker and the interface stays smooth.</p>
<div class="code"><div class="code-hd"><span>worker.js</span><button class="copy">copy</button></div><pre>const w = CoreNN.createTrainingWorker('core-nn.js');
w.postMessage({ text, steps: 400, config:{ mode:'word', ctx:3, dim:16, hidden:128 } });
w.onmessage = (e) => console.log(e.data);</pre></div>
<h2>Task guard</h2><p>When you run steps inline, cap the time so a long job cannot freeze the tab:</p>
<div class="code"><div class="code-hd"><span>guard.js</span><button class="copy">copy</button></div><pre>const g = CoreNN.createGuard({ maxMs: 60000 });
await g.runChunked(10000, 50, i => trainer.run(enc, 1));</pre></div>
<h2>Checkpoints</h2><p><code>saveCheckpoint</code> and <code>loadCheckpoint</code> keep progress between sessions, so a reload does not throw the work away.</p>`,
  ar:`<p>جلسة التدريب قد تجمّد الصفحة. انقلها إلى Web Worker لتبقى الواجهة سلسة.</p>
<div class="code"><div class="code-hd"><span>worker.js</span><button class="copy">copy</button></div><pre>const w = CoreNN.createTrainingWorker('core-nn.js');
w.postMessage({ text, steps: 400, config:{ mode:'word', ctx:3, dim:16, hidden:128 } });
w.onmessage = (e) => console.log(e.data);</pre></div>
<h2>حارس المهام</h2><p>لو شغّلت الخطوات داخل الصفحة، حدّد سقفًا زمنيًا حتى لا تتجمد:</p>
<div class="code"><div class="code-hd"><span>guard.js</span><button class="copy">copy</button></div><pre>const g = CoreNN.createGuard({ maxMs: 60000 });
await g.runChunked(10000, 50, i => trainer.run(enc, 1));</pre></div>
<h2>نقاط الحفظ</h2><p><code>saveCheckpoint</code> و<code>loadCheckpoint</code> يحفظان التقدم بين الجلسات، فلا يضيع العمل عند إعادة التحميل.</p>`,
  fr:`<p>Une session peut bloquer la page. Déplacez-la dans un Web Worker.</p>
<div class="code"><div class="code-hd"><span>worker.js</span><button class="copy">copy</button></div><pre>const w = CoreNN.createTrainingWorker('core-nn.js');
w.postMessage({ text, steps: 400 });
w.onmessage = (e) => console.log(e.data);</pre></div>
<h2>Garde-tâche</h2>
<div class="code"><div class="code-hd"><span>guard.js</span><button class="copy">copy</button></div><pre>const g = CoreNN.createGuard({ maxMs: 60000 });
await g.runChunked(10000, 50, i => trainer.run(enc, 1));</pre></div>
<h2>Points de contrôle</h2><p><code>saveCheckpoint</code> et <code>loadCheckpoint</code> conservent la progression.</p>`,
  zh:`<p>训练会话可能阻塞页面，把它移到 Web Worker 可保持界面流畅。</p>
<div class="code"><div class="code-hd"><span>worker.js</span><button class="copy">copy</button></div><pre>const w = CoreNN.createTrainingWorker('core-nn.js');
w.postMessage({ text, steps: 400 });
w.onmessage = (e) => console.log(e.data);</pre></div>
<h2>任务守卫</h2>
<div class="code"><div class="code-hd"><span>guard.js</span><button class="copy">copy</button></div><pre>const g = CoreNN.createGuard({ maxMs: 60000 });
await g.runChunked(10000, 50, i => trainer.run(enc, 1));</pre></div>
<h2>检查点</h2><p><code>saveCheckpoint</code> 与 <code>loadCheckpoint</code> 保存训练进度。</p>`}},

{ slug:"benchmark", group:"train",
  title:{en:"Device Benchmark",ar:"قياس الجهاز",fr:"Benchmark de l'appareil",zh:"设备基准"},
  body:{
  en:`<p>Before promising a training time, measure the device.</p>
<div class="code"><div class="code-hd"><span>bench.js</span><button class="copy">copy</button></div><pre>const d = CoreNN.benchmarkDevice(50);
// { gflops, cores, memGB, maxParams, ... }
CoreNN.estimate(params, d.gflops, 400);
// { stepMs, sessionMs }</pre></div>
<h2>Why it matters</h2><p>A phone and a laptop can differ by more than an order of magnitude. The benchmark turns that into a real number you can show the user before the session starts.</p>
<h2>Related</h2><p><code>CoreNN.probeDevice()</code> returns the static profile, <code>CoreNN.speedTest()</code> runs a quick timing check.</p>`,
  ar:`<p>قبل أن تعد المستخدم بزمن تدريب، قِس الجهاز.</p>
<div class="code"><div class="code-hd"><span>bench.js</span><button class="copy">copy</button></div><pre>const d = CoreNN.benchmarkDevice(50);
// { gflops, cores, memGB, maxParams, ... }
CoreNN.estimate(params, d.gflops, 400);
// { stepMs, sessionMs }</pre></div>
<h2>لماذا يهم</h2><p>الهاتف والحاسوب قد يختلفان بأكثر من عشرة أضعاف. القياس يحوّل ذلك إلى رقم حقيقي تعرضه للمستخدم قبل بدء الجلسة.</p>
<h2>ذات صلة</h2><p><code>CoreNN.probeDevice()</code> يرجع الملف الثابت، و<code>CoreNN.speedTest()</code> يقيس سرعة سريعة.</p>`,
  fr:`<p>Avant d'annoncer un temps d'entraînement, mesurez l'appareil.</p>
<div class="code"><div class="code-hd"><span>bench.js</span><button class="copy">copy</button></div><pre>const d = CoreNN.benchmarkDevice(50);
CoreNN.estimate(params, d.gflops, 400);</pre></div>
<h2>Pourquoi c'est utile</h2><p>Un téléphone et un ordinateur peuvent différer de plus d'un ordre de grandeur.</p>
<h2>Voir aussi</h2><p><code>probeDevice()</code> et <code>speedTest()</code>.</p>`,
  zh:`<p>在承诺训练时间之前，先测量设备。</p>
<div class="code"><div class="code-hd"><span>bench.js</span><button class="copy">copy</button></div><pre>const d = CoreNN.benchmarkDevice(50);
CoreNN.estimate(params, d.gflops, 400);</pre></div>
<h2>为什么重要</h2><p>手机与笔记本可能相差十倍以上，基准测试把差异变成可展示的真实数字。</p>
<h2>相关</h2><p><code>probeDevice()</code> 与 <code>speedTest()</code>。</p>`}},

{ slug:"export", group:"train",
  title:{en:"Model Export",ar:"تصدير النموذج",fr:"Export du modèle",zh:"模型导出"},
  body:{
  en:`<p>A package is one JSON object with a format tag, a manifest and INT8 weights.</p>
<div class="code"><div class="code-hd"><span>export.js</span><button class="copy">copy</button></div><pre>const pkg = model.exportPackage({ name:'my-model' });
// { format:'core-nn/2', kind, config, params, weights, meta }
const bytes = CoreNN.packageBytes(pkg);   // size in bytes</pre></div>
<h2>Sizes</h2><table><tr><th>Parameters</th><th>Package</th></tr>
<tr><td>16,000</td><td>about 15 KB</td></tr>
<tr><td>1,000,000</td><td>about 1 MB</td></tr></table>
<h2>Loading</h2><p><code>loadPackage</code> for text models, <code>loadTranslator</code> for phrase translators, <code>loadNeuralTranslator</code> for neural translators.</p>
<h2>Shipping</h2><p>The package is plain JSON, so it can live next to your static files, in localStorage, or in a download. Nothing else is needed to run it.</p>`,
  ar:`<p>الحزمة كائن JSON واحد بعلامة صيغة ومانيفست وأوزان INT8.</p>
<div class="code"><div class="code-hd"><span>export.js</span><button class="copy">copy</button></div><pre>const pkg = model.exportPackage({ name:'my-model' });
// { format:'core-nn/2', kind, config, params, weights, meta }
const bytes = CoreNN.packageBytes(pkg);   // الحجم بالبايت</pre></div>
<h2>الأحجام</h2><table><tr><th>المعاملات</th><th>الحزمة</th></tr>
<tr><td>١٦٬٠٠٠</td><td>حوالي ١٥ كيلوبايت</td></tr>
<tr><td>١٬٠٠٠٬٠٠٠</td><td>حوالي ١ ميجابايت</td></tr></table>
<h2>التحميل</h2><p><code>loadPackage</code> لنماذج النص، و<code>loadTranslator</code> لمترجم العبارات، و<code>loadNeuralTranslator</code> للمترجم العصبي.</p>
<h2>الشحن</h2><p>الحزمة JSON عادي، فيمكن وضعها بجوار ملفاتك أو في localStorage أو كتنزيل. لا تحتاج شيئًا آخر لتشغيلها.</p>`,
  fr:`<p>Un paquet est un objet JSON avec une étiquette de format, un manifeste et des poids INT8.</p>
<div class="code"><div class="code-hd"><span>export.js</span><button class="copy">copy</button></div><pre>const pkg = model.exportPackage({ name:'mon-modele' });
CoreNN.packageBytes(pkg);</pre></div>
<h2>Tailles</h2><table><tr><th>Paramètres</th><th>Paquet</th></tr>
<tr><td>16 000</td><td>environ 15 Ko</td></tr>
<tr><td>1 000 000</td><td>environ 1 Mo</td></tr></table>
<h2>Chargement</h2><p><code>loadPackage</code>, <code>loadTranslator</code>, <code>loadNeuralTranslator</code>.</p>
<h2>Diffusion</h2><p>JSON simple : fichiers statiques, localStorage ou téléchargement.</p>`,
  zh:`<p>模型包是一个 JSON 对象，包含格式标记、清单和 INT8 权重。</p>
<div class="code"><div class="code-hd"><span>export.js</span><button class="copy">copy</button></div><pre>const pkg = model.exportPackage({ name:'my-model' });
CoreNN.packageBytes(pkg);</pre></div>
<h2>体积</h2><table><tr><th>参数</th><th>模型包</th></tr>
<tr><td>16,000</td><td>约 15 KB</td></tr>
<tr><td>1,000,000</td><td>约 1 MB</td></tr></table>
<h2>加载</h2><p><code>loadPackage</code>、<code>loadTranslator</code>、<code>loadNeuralTranslator</code>。</p>
<h2>发布</h2><p>纯 JSON，可放在静态目录、localStorage 或作为下载文件。</p>`}}
];
