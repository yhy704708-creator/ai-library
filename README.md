# Core NN v0.4

مكتبة نماذج صغيرة في المتصفح وNode. بدون اعتمادية.

## الجديد في 0.4
1. فصل الهوية: `PhraseTranslator` محرك عبارات هجين (idf + قاموس)، و`NeuralTranslator` شبكة عصبية حقيقية بأوزان وتدريب backprop.
2. `createTrainingWorker(coreSource)`: تدريب في Web Worker منفصل، الواجهة تفضل سلسة.
3. `benchmarkDevice(50)`: ميكرو بنشمارك يقيس GFLOPS فعلية عند الفتح، و`estimate(params, null, steps)` يستخدمها تلقائيًا.
4. تصدير المترجم: الأزواج نص واحد مضغوط، وفهرس معكوس `Map` وقت التشغيل بدل مسح كل الأزواج.

## المترجم العصبي
```
const t = new CoreNN.NeuralTranslator({ctx:5, dim:32, hidden:384});
t.fit(pairs, {steps:4000, lr:0.03});
t.translate('كيف حالك');
const pkg = t.exportPackage({name:'مترجم'});
CoreNN.loadNeuralTranslator(pkg);
```
شبكة حقيقية: تضمين كلمات + طبقة مخفية + softmax، تدريب بـAdam، والأوزان تتكمم int8 في الحزمة.
الحالة: بتتدرب فعلًا (الخسارة بتنزل)، لكن على ٨ أزواج و٤ آلاف خطوة الجودة لسه ضعيفة. محتاجة بيانات أكبر وجلسات أطول.

## المترجم الهجين
`PhraseTranslator` يشتغل فورًا على أزواج قصيرة: جدول عبارات + قاموس + أوزان idf + فهرس معكوس.

## التقديرات
`CoreNN.estimate(params, null, steps)` يقيس الجهاز تلقائيًا ويرجع زمن الخطوة وزمن الجلسة.

## الحزم
- `core-nn/2`: نموذج نصي.
- `core-nn/translate/1`: مترجم عبارات.
- `core-nn/translate/2`: مترجم عصبي.
