(function () {
  var OWNER = 'lo-oxll', TTL = 3600 * 1000, API = 'https://api.github.com/';
  var BASE = [
      {
        "name": "EduFlow",
        "title": "EduFlow — نظام إدارة المدارس",
        "desc": "نظام متكامل لإدارة المدارس مع تسجيل الحضور ببطاقات NFC.",
        "live": "https://eduflow-aeko.onrender.com/start",
        "note": "ملاحظة: قد يتأخر فتح الموقع حتى 60 ثانية في المرة الأولى.",
        "noCode": true,
        "cat": "sys"
      },
      {
        "name": "police_martyrs_press",
        "title": "نظام مخازن مطبعة شهداء الشرطة",
        "desc": "نظام إدارة المخازن لمطبعة شهداء الشرطة.",
        "live": "https://lo-oxll.github.io/police_martyrs_press/",
        "cat": "sys"
      },
      {
        "name": "Network",
        "title": "محاكي الشبكات والألياف الضوئية",
        "desc": "محاكاة تعليمية لشبكات FTTH: ميزانية القدرة، OTDR، تذاكر الأعطال، SLA، VLAN وطرفية أوامر.",
        "live": "https://lo-oxll.github.io/Network/",
        "cat": "sys"
      },
      {
        "name": "mlath_alkasheen",
        "title": "مَلاذ الخاشعين",
        "desc": "موقع للقرآن الكريم والزيارات والأدعية، مرتبة حسب أيام الأسبوع والمراقد.",
        "live": "https://lo-oxll.github.io/mlath_alkasheen/",
        "cat": "faith"
      },
      {
        "name": "exam-system",
        "title": "منصة الاختبارات الإلكترونية",
        "desc": "منصة اختبارات إلكترونية مع لوحة للمشرف لتعديل الأسئلة.",
        "live": "https://lo-oxll.github.io/exam-system/",
        "cat": "sys"
      },
      {
        "name": "Master",
        "title": "Master — دراسة الماجستير",
        "desc": "مشروع يُعتمد عليه في دراسة الماجستير، قسم إدارة تقنيات المعلومات.",
        "live": "https://lo-oxll.github.io/Master/",
        "cat": "sys"
      },
      {
        "name": "Statistics",
        "title": "مختبر تحليل البيانات والإحصاء",
        "desc": "استورد CSV أو Excel وشاهد الإحصاءات الوصفية والارتباط والقيم الشاذة والرسوم فورًا، داخل المتصفح.",
        "live": "https://lo-oxll.github.io/Statistics/",
        "cat": "tool"
      },
      {
        "name": "Pharmacy",
        "title": "النظام الصيدلي",
        "desc": "نظام صيدلي يتضمن قاعدة بيانات للأدوية.",
        "live": "https://lo-oxll.github.io/Pharmacy/",
        "cat": "sys"
      },
      {
        "name": "Expenses",
        "title": "مختبر الميزانية الشخصية",
        "desc": "أدخل الراتب والمصروفات والديون وهدف الادخار، وشاهد رصيدك المتوقع لـ 12 شهرًا بالدينار العراقي.",
        "live": "https://lo-oxll.github.io/Expenses/",
        "cat": "tool"
      },
      {
        "name": "Calories",
        "title": "حاسبة البروتين والكارب والدهون",
        "desc": "أدخل عمرك وطولك ووزنك ونشاطك وهدفك، واحسب احتياجك اليومي من السعرات والبروتين والكارب والدهون مع توزيع الوجبات.",
        "live": "https://lo-oxll.github.io/Calories/",
        "cat": "tool"
      },
      {
        "name": "QR_code",
        "title": "QR STORE — حرفية وتقنية",
        "desc": "علامة عراقية تدمج التقنية بالحرفية (تطريز، قص ليزر، طباعة مطاطية).",
        "live": "https://lo-oxll.github.io/QR_code/",
        "cat": "store"
      },
      {
        "name": "Cashier",
        "title": "نظام الكاشير",
        "desc": "نظام كاشير لإدارة المبيعات.",
        "live": "https://lo-oxll.github.io/Cashier/",
        "cat": "sys"
      },
      {
        "name": "ScanMenu",
        "title": "المنيو الإلكتروني",
        "desc": "منيو إلكتروني يُعرض عبر مسح رمز QR.",
        "live": "https://lo-oxll.github.io/ScanMenu/",
        "cat": "store"
      },
      {
        "name": "loyalty",
        "title": "القائمة وحساباتنا",
        "desc": "قائمة إلكترونية للمطعم مع الطلب ونظام ولاء وروابط التواصل.",
        "live": "https://lo-oxll.github.io/loyalty/",
        "cat": "store"
      },
      {
        "name": "Iraq-currency-symbol",
        "title": "رمز العملة العراقية",
        "desc": "مشروع خاص برمز العملة العراقية.",
        "live": "https://lo-oxll.github.io/Iraq-currency-symbol/",
        "cat": "iqd"
      },
      {
        "name": "IQD",
        "title": "IQD — تصاميم رمز العملة",
        "desc": "عدة تصاميم مقترحة للعملة العراقية لاختيار الأنسب منها، ويوضع بجانب السعر ليعبّر عن «د.ع» أو IQD.",
        "live": "https://lo-oxll.github.io/IQD/",
        "cat": "iqd"
      },
      {
        "name": "Keyboard",
        "title": "Keyboard — الخط الكوفي القديم",
        "desc": "نموذج لوحة مفاتيح لاختيار الأرقام وطريقة الكتابة باللغة العربية بالخط الكوفي القديم، والأرقام تدل على كل زاوية فيه.",
        "live": "https://lo-oxll.github.io/Keyboard/",
        "cat": "iqd"
      },
      {
        "name": "Ali-kamil",
        "title": "صفحة التواصل",
        "desc": "صفحة تجمع روابط التواصل والحسابات المهنية والمشاريع.",
        "live": "https://lo-oxll.github.io/Ali-kamil/",
        "cat": "tool"
      },
      {
        "name": "lo_oxll",
        "title": "CV الإلكتروني",
        "desc": "السيرة الذاتية الرقمية — الشهادات والخبرات والمهارات والمشاريع في أقسام متنقلة.",
        "live": "https://lo-oxll.github.io/lo_oxll",
        "cat": "tool"
      },
      {
        "name": "alkafeel",
        "title": "العتبة العباسية المقدسة",
        "desc": "صفحة الروابط الرسمية للعتبة العباسية المقدسة: المواقع ومنصات التواصل والتطبيقات.",
        "live": "https://lo-oxll.github.io/alkafeel/",
        "cat": "faith"
      },
      {
        "name": "Biocontrol",
        "title": "رَصَد — رصد الأنواع الغازية",
        "desc": "منصة مجتمعية للإبلاغ عن الأنواع الغازية في العراق.",
        "live": "https://lo-oxll.github.io/Biocontrol/",
        "cat": "sys"
      },
      {
        "name": "Sell",
        "title": "العين الملكية",
        "desc": "وجّه الكاميرا نحو القطع لتتعرف عليها بالذكاء الاصطناعي وتقدّر أسعارها بالدينار العراقي، مع تصدير القائمة إلى Excel. يحتاج مفتاح Anthropic خاصاً بالمستخدم.",
        "live": "https://lo-oxll.github.io/Sell/",
        "cat": "tool"
      },
      {
        "name": "hudayousef",
        "title": "هدى يوسف — بوتيك وكوزمتك وعطور",
        "desc": "صفحة المتجر: مواقع الفروع وحسابات التسوق وأرقام الحجز والدعم.",
        "live": "https://lo-oxll.github.io/hudayousef/",
        "cat": "store"
      },
      {
        "name": "Koodi",
        "title": "كودي فاشن شوب",
        "desc": "صفحة متجر كودي: الفروع وأوقات العمل وحسابات التسوق وأرقام التواصل.",
        "live": "https://lo-oxll.github.io/Koodi/",
        "cat": "store"
      },
      {
        "name": "gissa-web",
        "title": "قصّة | Gissa",
        "desc": "صفحة روابط متجر «قصّة» الإلكتروني وحساباته.",
        "live": "https://lo-oxll.github.io/gissa-web/",
        "cat": "store"
      }
  ];
  /* مستودعات لا تُعرض في الصفحة حتى لو وصلت من GitHub */
  var HIDDEN = ['Slotify', 'IQD1'];
  var KNOWN = { JavaScript: 'js', HTML: 'html', CSS: 'css', Python: 'py' };
  var grid = document.getElementById('projects');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function read(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
  function getJSON(path) {
    return fetch(API + path, { headers: { Accept: 'application/vnd.github+json' } }).then(function (res) {
      if (!res.ok) throw new Error(res.status);
      return res.json();
    });
  }
  function key(name) { return String(name).toLowerCase().replace(/_/g, '-'); }

  function link(href, icon, label) {
    var a = el('a'), ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg'), use = document.createElementNS(ns, 'use');
    a.href = href;
    if (href.indexOf('https://') === 0) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', '#' + icon);
    svg.appendChild(use);
    a.appendChild(svg);
    a.appendChild(el('span', '', label));
    return a;
  }

  function drawLangs(box, data) {
    var names = Object.keys(data || {}).sort(function (a, b) { return data[b] - data[a]; });
    var total = names.reduce(function (s, n) { return s + data[n]; }, 0);
    box.textContent = '';
    if (!total) return;
    var bar = el('div', 'bar'), list = el('ul');
    bar.setAttribute('aria-hidden', 'true');
    names.forEach(function (n) {
      var cls = 'l-' + (KNOWN[n] || 'other'), pct = data[n] * 100 / total;
      var seg = el('i', cls), item = el('li');
      seg.style.width = pct + '%';
      bar.appendChild(seg);
      item.appendChild(el('i', cls));
      item.appendChild(el('bdi', '', n));
      item.appendChild(el('b', '', pct.toFixed(1) + '%'));
      list.appendChild(item);
    });
    box.appendChild(bar);
    box.appendChild(list);
  }

  /* اللغات تُطلب مرة واحدة ما لم يتغير المستودع */
  function loadLangs(box, name, stamp) {
    var k = 'lang:' + name, cached = read(k);
    if (cached) drawLangs(box, cached.d);
    if (cached && cached.s === stamp) return;
    getJSON('repos/' + OWNER + '/' + encodeURIComponent(name) + '/languages').then(function (d) {
      save(k, { s: stamp, d: d });
      drawLangs(box, d);
    }).catch(function () {});
  }

  function card(p, repo) {
    var name = repo ? repo.name : p.name;
    var live = p.live;
    if (!live && repo) {
      if (/^https:\/\//i.test(repo.homepage || '')) live = repo.homepage;
      else if (repo.has_pages) live = 'https://' + OWNER + '.github.io/' + encodeURIComponent(name) + '/';
    }
    var art = el('article', 'proj'), langs = el('div', 'langs'), links = el('div', 'proj-links');
    var title = el('h2', '', p.title || name);
    var desc = el('p', '', p.desc || (repo && repo.description) || 'مشروع على GitHub');
    art.dataset.cat = p.cat || (repo ? classify(repo, name + ' ' + (repo.description || '')) : '');
    art.appendChild(title);
    art.appendChild(langs);
    art.appendChild(desc);
    if (live) links.appendChild(link(live, 'i-ext', 'الموقع'));
    if (!p.noCode) links.appendChild(link('https://github.com/' + OWNER + '/' + encodeURIComponent(name), 'i-github', 'الكود'));
    if (p.note) art.appendChild(el('p', 'proj-note', p.note));
    art.appendChild(links);
    if (repo && repo.langs) drawLangs(langs, repo.langs);
    else if (repo) loadLangs(langs, name, repo.pushed_at);
    if (!p.title && repo && live) describe(art, repo, live, title, desc);
    return art;
  }

  /* ===== التعريف التلقائي بالمستودعات الجديدة =====
     العنوان والشرح من صفحة المشروع نفسها، والتصنيف من Topics المستودع أو من الكلمات الدالة */
  var CATS = ['sys', 'store', 'tool', 'faith', 'iqd'];
  var RULES = [
    ['faith', /قران|دعاء|ادعيه|زياره|زيارات|خاشع|عتبه|اهل البيت|quran|dua|mlath/],
    ['iqd', /دينار|رمز العمله|kufi|iqd|dinar|currency/],
    ['store', /متجر|بوتيك|منيو|مطعم|ازياء|عطور|تسوق|shop|store|menu|boutique/],
    ['sys', /نظام|اداره|منصه|كاشير|مخازن|حجز|system|manage|platform|cashier|pos\b|inventory/],
    ['tool', /حاسبه|مختبر|محول|اداه|calc|tool|lab|convert/]
  ];
  function classify(repo, text) {
    var topic = (repo.topics || []).filter(function (t) { return CATS.indexOf(t) > -1; })[0];
    if (topic) return topic;
    var t = String(text).toLowerCase()
      .replace(/[\u064B-\u0652\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه');
    var hit = RULES.filter(function (r) { return r[1].test(t); })[0];
    return hit ? hit[0] : 'tool';
  }

  function describe(art, repo, live, title, desc) {
    var url;
    try { url = new URL(live); } catch (e) { return; }
    if (url.origin !== location.origin) return;

    function apply(m) {
      if (m.title) title.textContent = m.title;
      if (!repo.description && m.desc) desc.textContent = m.desc;
      art.dataset.cat = classify(repo, [repo.name, repo.description, m.title, m.desc].join(' '));
      applyFilter();
    }
    var k = 'meta:' + repo.name, cached = read(k);
    if (cached) apply(cached.m);
    if (cached && cached.s === repo.pushed_at) return;

    fetch(url.href).then(function (res) {
      if (!res.ok) throw new Error(res.status);
      return res.text();
    }).then(function (html) {
      /* DOMParser لا يشغّل أي سكربت من الصفحة المقروءة */
      var doc = new DOMParser().parseFromString(html, 'text/html');
      function text(sel, attr) {
        var n = doc.querySelector(sel);
        var v = n ? (attr ? n.getAttribute(attr) : n.textContent) : '';
        v = String(v || '').replace(/\s+/g, ' ').trim();
        return v.length > 180 ? v.slice(0, 177) + '…' : v;
      }
      var m = {
        title: text('title') || text('h1'),
        desc: text('meta[name="description"]', 'content') || text('meta[property="og:description"]', 'content') || text('main p') || text('h1')
      };
      save(k, { s: repo.pushed_at, m: m });
      apply(m);
    }).catch(function () {});
  }

  /* القائمة المرتبة أولاً، ثم أي مستودع جديد في الأخير حسب تاريخ إنشائه */
  function render(repos) {
    var byKey = {}, shown = {};
    (repos || []).forEach(function (r) { byKey[key(r.name)] = r; });
    grid.textContent = '';
    HIDDEN.forEach(function (n) { shown[key(n)] = true; });
    BASE.forEach(function (p) {
      shown[key(p.name)] = true;
      if (!repos || byKey[key(p.name)] || p.noCode) grid.appendChild(card(p, byKey[key(p.name)]));
    });
    (repos || []).filter(function (r) { return !shown[key(r.name)]; })
      .sort(function (a, b) { return a.created_at < b.created_at ? -1 : 1; })
      .forEach(function (r) { grid.appendChild(card({}, r)); });
    applyFilter();
  }

  /* التصنيف: المستودعات الجديدة غير المصنفة تظهر في «الكل» فقط */
  var bar = document.getElementById('cats');
  var current = location.hash.slice(1);
  if (!bar.querySelector('[data-cat="' + current + '"]')) current = 'all';

  function applyFilter() {
    [].forEach.call(bar.children, function (b) { b.setAttribute('aria-pressed', b.dataset.cat === current); });
    [].forEach.call(grid.children, function (c) { c.hidden = current !== 'all' && c.dataset.cat !== current; });
  }
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]');
    if (!b) return;
    current = b.dataset.cat;
    applyFilter();
    try { history.replaceState(null, '', '#' + current); } catch (err) {}
  });

  function loadRepos(page, all) {
    return getJSON('users/' + OWNER + '/repos?type=owner&per_page=100&page=' + page).then(function (list) {
      all = all.concat(list);
      return list.length === 100 ? loadRepos(page + 1, all) : all;
    });
  }

  var cached = read('repos');
  render(cached && cached.d);

  /* repos.json يولده GitHub Actions، فلا يستهلك الزائر حد الطلبات. عند غيابه نستخدم API مباشرة */
  fetch('repos.json', { cache: 'no-cache' }).then(function (res) {
    if (!res.ok) throw new Error(res.status);
    return res.json();
  }).then(function (repos) {
    if (!Array.isArray(repos) || !repos.length) throw new Error('empty');
    save('repos', { t: Date.now(), d: repos });
    render(repos);
  }).catch(fromApi);

  function fromApi() {
  if (cached && Date.now() - cached.t < TTL) return;
    loadRepos(1, []).then(function (all) {
      var repos = all.filter(function (r) { return !r.fork; }).map(function (r) {
        return { name: r.name, description: r.description, homepage: r.homepage, has_pages: r.has_pages, topics: r.topics, created_at: r.created_at, pushed_at: r.pushed_at };
      });
      save('repos', { t: Date.now(), d: repos });
      render(repos);
    }).catch(function () {});
  }
})();
