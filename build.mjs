import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const content = JSON.parse(readFileSync(join(root, 'content.json'), 'utf8'));
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const nav = [['index.html', '爻记', 'nav.home'], ['support.html', '支持', 'nav.support'], ['privacy.html', '隐私', 'nav.privacy']];
const langSelect = `<select id="lang-select" class="lang-select" aria-label="Language"><option value="zh">简体中文</option><option value="en">English</option><option value="fr">Français</option><option value="it">Italiano</option><option value="es">Español</option><option value="de">Deutsch</option><option value="ru">Русский</option><option value="ja">日本語</option><option value="ko">한국어</option></select>`;
const footerLinks = [
  ['index.html', '官网', 'foot.home'],
  ['support.html', '帮助与支持', 'foot.support'],
  ...content.documents.map(doc => [doc.id + '.html', doc.title, 'foot.' + doc.id])
];
const footer = `<footer><div class="footer-inner"><div class="footer-brand"><img src="assets/app-icon.png" width="32" height="32" alt=""><span data-i18n="brand">爻记</span></div><nav aria-label="页脚导航">${footerLinks.map(([url, label, key]) => `<a href="${url}" data-keep-lang data-i18n="${key}">${label}</a>`).join('')}</nav><p>© 2026 Xinyu Guo</p></div></footer>`;

function page(filename, title, description, body) {
  const canonical = content.website + (filename === 'index.html' ? '' : filename);
  writeFileSync(join(root, filename), `<!doctype html>
<html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="description" content="${escape(description)}"><meta name="referrer" content="strict-origin-when-cross-origin"><title>${escape(title)} · 爻记</title><link rel="canonical" href="${canonical}"><meta property="og:title" content="${escape(title)} · 爻记"><meta property="og:description" content="${escape(description)}"><meta property="og:type" content="website"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${content.website}assets/app-icon.png"><link rel="icon" type="image/png" href="assets/app-icon.png"><link rel="apple-touch-icon" href="assets/app-icon.png"><link rel="stylesheet" href="styles.css"><script src="i18n.js" defer></script></head>
<body><a class="skip" href="#main">跳转到正文</a><header><div class="header-inner"><a class="brand" href="index.html" data-keep-lang aria-label="爻记首页"><img src="assets/app-icon.png" width="34" height="34" alt=""><span data-i18n="brand">爻记</span></a><nav aria-label="主要导航">${nav.map(([url, label, key]) => `<a href="${url}" data-keep-lang data-i18n="${key}"${filename === url ? ' aria-current="page"' : ''}>${label}</a>`).join('')}${langSelect}</nav></div></header><main id="main">${body}</main>${footer}</body></html>
`);
}

page('index.html', '起卦 · 记事 · 读易', '爻记：为 iPhone 与 iPad 设计的六爻排盘、卦例记录与周易阅读工具。数据保存在本机。', `
<section class="intro"><p class="eyebrow" data-i18n="intro.eyebrow">iPhone · iPad</p><h1 data-i18n="intro.h1">爻记</h1><p class="tagline" data-i18n="intro.tagline">起卦有序，记事有据。</p><p class="intro-copy" data-i18n-html="intro.copy">一张卦盘，一次思考。<br>把排卦、记录与经典阅读，留在一处。</p><a class="text-link" href="#inside"><span data-i18n="intro.cta">走进爻记</span> <span aria-hidden="true">↓</span></a></section>
<section id="inside" class="product" aria-label="App 实际界面"><div class="gallery"><figure><img src="assets/cast.png" width="1206" height="2622" alt="爻记数字起卦页面，可输入事件数字、预测日期和时间" fetchpriority="high"><figcaption><span>01</span> <em data-i18n="fig.1">起卦</em></figcaption></figure><figure><img src="assets/detail.png" width="1206" height="2622" alt="卦例详情展示本卦变卦、六爻、卦象详解与分析笔记"><figcaption><span>02</span> <em data-i18n="fig.2">读易</em></figcaption></figure><figure><img src="assets/records.png" width="1206" height="2622" alt="卦例资料库，可按自定义标签查找历史记录"><figcaption><span>03</span> <em data-i18n="fig.3">留存</em></figcaption></figure></div><p class="caption" data-i18n="fig.caption">实际界面 · 图中内容为演示卦例</p></section>
<section class="feature-list"><div class="section-heading"><p class="eyebrow" data-i18n="feat.eyebrow">从起卦到回看</p><h2 data-i18n="feat.h2">简明，也经得起细看。</h2></div><article><span class="index" data-i18n="f1.idx">一</span><h3 data-i18n="f1.t">三种起卦，各得其便</h3><p data-i18n="f1.d">数字起卦、手工录入、铜钱起卦。初爻在下，上爻在上；本卦、变卦与动爻清楚相对。</p></article><article><span class="index" data-i18n="f2.idx">二</span><h3 data-i18n="f2.t">释义与原文，一起读</h3><p data-i18n="f2.d">先读简明释义，再按需展开卦意与逐爻详解。《周易》原文与现代编辑说明分列，保留查阅的层次。</p></article><article><span class="index" data-i18n="f3.idx">三</span><h3 data-i18n="f3.t">每次思考，都可找回</h3><p data-i18n="f3.d">保存卦例、补充分析笔记、添加自己的标签。用检索、对照与复习，把零散记录整理成自己的资料库。</p></article><article><span class="index" data-i18n="f4.idx">四</span><h3 data-i18n="f4.t">资料由自己保管</h3><p data-i18n="f4.d">日常排卦、阅读和截图识别在设备上完成。支持主动导入、导出完整备份；不必建立账号。</p></article></section>
<section class="closing"><div><p class="eyebrow" data-i18n="close.eyebrow">保持简单</p><h2 data-i18n="close.h2">专注于手中的一卦。</h2><p data-i18n="close.p">适用于 iOS 18 或更新版本的 iPhone 与 iPad。</p></div><a class="support-link" href="support.html" data-keep-lang><span data-i18n="close.cta">帮助与支持</span> <span aria-hidden="true">↗</span></a></section>
<p class="boundary" data-i18n="boundary">传统文化学习与个人记录工具。卦象释义不构成医疗、法律或投资建议。官网不提供在线排盘或接收私人卦例。</p>`);

for (const doc of content.documents) {
  page(doc.id + '.html', doc.title, doc.intro, `<article class="document"><a class="back" href="index.html" data-keep-lang data-i18n="back">返回爻记</a><h1 data-i18n="doc.${doc.id}.title">${doc.title}</h1><p class="updated">更新于 ${content.updated}</p><p class="lead">${escape(doc.intro)}</p>${doc.sections.map(section => `<section><h2>${escape(section.title)}</h2>${section.paragraphs.map(paragraph => `<p>${escape(paragraph)}</p>`).join('')}</section>`).join('')}<section class="references"><h2>相关链接</h2>${doc.links.map(link => `<a href="${escape(link.url)}">${escape(link.label)} <span aria-hidden="true">↗</span></a>`).join('')}</section><p class="contact">联系开发者：<a href="mailto:${content.email}">${content.email}</a></p></article>`);
}

page('support.html', '帮助与支持', '爻记的使用帮助、资料备份、纠错和开发者联系方式。', `<article class="document"><a class="back" href="index.html" data-keep-lang data-i18n="back">返回爻记</a><h1 data-i18n="doc.support.title">帮助与支持</h1><p class="lead">遇到问题，或发现一处值得订正的文字，<br>都可以写信给我。</p><section class="contact-block"><h2>联系开发者</h2><a class="email" href="mailto:${content.email}?subject=YaoJi%20Support">${content.email}</a><p>Xinyu Guo · 爻记开发者</p><p>请附 App 版本、设备型号、系统版本和复现步骤。截图请先遮去私人事项、笔记或其他敏感信息，无需发送完整备份。</p></section><section><h2>常见问题</h2>
<details open><summary>如何设置默认起卦方式？</summary><p>进入“我的 → 默认起卦方式”，选择数字起卦、手工录入或铜钱起卦。下次打开排卦页时使用所选方式。</p></details>
<details><summary>怎样保存、导出和恢复资料？</summary><p>排卦后可保存为卦例。在“我的”中选择“导出完整备份”，用系统文件选择器保存 JSON 文件。恢复时选择“恢复备份”，核对预览后确认合并。恢复前建议先备份现有资料。备份文件未额外加密，请妥善保管。</p></details>
<details><summary>误删的卦例可以恢复吗？</summary><p>在“我的 → 最近删除”中查找并恢复。永久删除后，App 内无法撤销；你可以从此前自行保存的备份恢复。卸载 App 前请先导出资料。</p></details>
<details><summary>截图识别为什么需要再次确认？</summary><p>截图清晰度、排盘版式和文字差异会影响识别。识别完成后请逐爻核对阴阳、动爻与上下次序，再确认保存。初爻位于最下方，上爻位于最上方。</p></details>
<details><summary>释义来自哪里？发现错误如何反馈？</summary><p>App 分别呈现古籍原文和现代编辑释义。现代释义不是古籍作者原话，也不等于确定的事件预测。反馈时请注明卦名、爻位、具体文字及可核对的出处或页码。来源与许可见<a href="licenses.html" data-keep-lang>开源与内容许可</a>。</p></details>
<details><summary>是否需要网络或注册账号？</summary><p>本机排卦、记录、已内置的经文阅读及截图识别不要求注册或联网。访问官网、发送邮件、从 iCloud 或其他文件服务选择资料，可能需要网络。系统备份由你的设备设置决定，详见<a href="privacy.html" data-keep-lang>隐私政策</a>。</p></details></section>
<section lang="en"><h2>Support in English</h2><p>YaoJi (爻记) is a Chinese-language I Ching charting, journaling and classical-text reference app for iPhone and iPad running iOS 18 or later. No account is required. Calculations, built-in readings and image recognition run on device.</p><p>Email ${content.email} with the app version, device model, OS version and steps to reproduce the issue. Please redact personal entries before attaching screenshots. The app does not provide medical, legal or investment advice.</p></section></article>`);

page('404.html', '页面未找到', '返回爻记官方网站。', '<section class="not-found"><h1>这一页走失了。</h1><p>你可以回到首页，或前往帮助与支持。</p><a href="https://guogxy.github.io/yaoji/">返回爻记</a></section>');
writeFileSync(join(root, '.nojekyll'), '');
writeFileSync(join(root, 'robots.txt'), `User-agent: *
Allow: /
Sitemap: ${content.website}sitemap.xml
`);
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', 'support.html', ...content.documents.map(doc => doc.id + '.html')].map(path => `<url><loc>${content.website}${path}</loc><lastmod>${content.updated}</lastmod></url>`).join('')}</urlset>
`);
console.log('Built six static pages with instant 9-language switching, sitemap and robots.txt.');
