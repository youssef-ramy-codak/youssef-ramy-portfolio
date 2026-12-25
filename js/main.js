/* Youssef Ramy — CODAK portfolio (original code) */
(function(){
"use strict";
var html=document.documentElement;
html.classList.add('js');
if(location.search.indexOf('snap')>-1)html.classList.add('snap');
var goM=location.search.match(/[?&]go=([^&]+)/);
if(goM)addEventListener('load',function(){var t=document.querySelector(decodeURIComponent(goM[1]));if(!t)return;var sec=t.closest('section');if(!sec)return;var n=sec;while(n.previousElementSibling){n=n.previousElementSibling;n.style.display='none';}window.scrollTo(0,0);});

/* ---------- i18n ---------- */
var T={
en:{
 'nav.home':'Home','nav.about':'About','nav.services':'Services','nav.works':'Works','nav.contact':'Contact',
 'hero.name1':'Youssef','hero.name2':'Ramy',
 'hero.h1':'I BUILD DIGITAL PRODUCTS','hero.sub':'Thoughtfully crafted, production-ready products that elevate your brand and drive revenue.',
 'hero.h2':'THAT MAKE YOUR <em>BRAND SEEN.</em>',
 'cta.start':'Start Your Project','cta.work':'View My Work',
 'about.eyebrow':'About Me','about.badge':'Founder & Engineer','about.h':'Digital products made for your business',
 'about.p1':'I’m Youssef Ramy, a full-stack web engineer from Egypt. I turn business needs into polished online stores, booking systems, dashboards and automation, building each product from first sketch to launch.',
 'about.li1':'20+ production apps shipped','about.li2':'5+ years of hands-on engineering','about.li3':'60%+ average load-time reduction',
 'why.h':'Why work with me','why.p':'I start with your business goals, then take ownership of the full build, from design and engineering to automation. You get a fast, secure product made for real customers and ready to grow with your business.',
 'svc.eyebrow':'My Services','svc.h':'What I build for you',
 'svc.1h':'E-Commerce Stores','svc.1p':'High-converting online stores with secure checkout, inventory and analytics built in.',
 'svc.2h':'Business Websites','svc.2p':'Fast, SEO-ready websites that present your brand with authority and turn visits into leads.',
 'svc.3h':'Dashboards & Systems','svc.3p':'Admin dashboards, booking systems and internal tools tailored to how your team works.',
 'svc.4h':'n8n Automation','svc.4p':'Workflow automations that connect your apps and remove hours of manual work every week.',
 'stack.h':'Tech stack',
 'st.1':'Apps shipped','st.2':'Years experience','st.3':'Faster load times','st.4':'Client satisfaction',
 'w.eyebrow':'Selected Work','w.h':'Projects in production',
 'w.1p':'E-commerce fashion store with cart, checkout and order tracking.','w.2p':'Luxury travel and conferences website with booking flows.','w.3p':'AI-assisted content platform with dashboards and automation.','w.4p':'Kids\u2019 clothing and essentials store with categories, offers and cash on delivery.','w.5p':'An Arabic-first clinic website with clear treatment information and a streamlined appointment flow.','w.6p':'An Arabic website for an AC pipe insulation manufacturer, showcasing its products and quote requests.',
 't.eyebrow':'Client testimonials','t.h':'Hear it from the people I work with','t.project':'Project','t.visit':'Visit website',
 'c.eyebrow':'Contact','c.h':'Let’s build something great',
 'f.name':'Name','f.email':'Email','f.phone':'Phone','f.msg':'Message','f.send':'Send Message',
 'f.namePh':'Your name','f.emailPh':'you@example.com','f.phonePh':'+20 ...','f.msgPh':'Tell me about your project...',
 'f.sending':'Sending...','f.ok':"Thanks! I'll get back to you shortly.",'f.err':'Something went wrong — please try WhatsApp instead.',
 'cta.h':'Have a project in mind?','cta.p':"Let's turn it into a product your customers love.",
 'ft.tag':'Full-stack web engineer from Egypt, working worldwide.','ft.copy':'© 2026 Youssef Ramy. All rights reserved.',
 'pre.sub':'Full-Stack Web Engineer'
},
ar:{
 'nav.home':'الرئيسية','nav.about':'عني','nav.services':'خدماتي','nav.works':'أعمالي','nav.contact':'تواصل',
 'hero.name1':'يوسف','hero.name2':'رامي',
 'hero.h1':'أبني منتجات رقمية','hero.sub':'منتجات رقمية متقنة تُبرز علامتك التجارية، جاهزة للإطلاق ومصممة لزيادة إيراداتك.',
 'hero.h2':'تجعل <em>علامتك ظاهرة.</em>',
 'cta.start':'ابدأ مشروعك','cta.work':'شاهد أعمالي',
 'about.eyebrow':'عني','about.badge':'مؤسس ومهندس','about.h':'منتجات رقمية تخدم أهداف عملك',
 'about.p1':'أنا يوسف رامي، مهندس ويب متكامل من مصر. أحوّل احتياجات العمل إلى متاجر إلكترونية وأنظمة حجز ولوحات تحكم وأتمتة، وأتولى بناء المنتج من الفكرة حتى الإطلاق.',
 'about.li1':'أكثر من 20 تطبيق في الإنتاج','about.li2':'أكثر من 5 سنوات خبرة عملية','about.li3':'تقليل زمن التحميل بأكثر من 60%',
 'why.h':'لماذا تعمل معي','why.p':'أبدأ بفهم هدفك التجاري، ثم أتولى بناء المنتج من التصميم والبرمجة إلى الأنظمة والأتمتة. والنتيجة منتج سريع وآمن، جاهز للاستخدام الفعلي وقابل للتطور مع عملك.',
 'svc.eyebrow':'خدماتي','svc.h':'ماذا أبني لك',
 'svc.1h':'متاجر إلكترونية','svc.1p':'متاجر عالية التحويل بدفع آمن ومخزون وتحليلات مدمجة.',
 'svc.2h':'مواقع شركات','svc.2p':'مواقع سريعة ومهيأة لمحركات البحث تقدم علامتك بثقة وتحول الزيارات إلى عملاء.',
 'svc.3h':'لوحات تحكم وأنظمة','svc.3p':'لوحات إدارة وأنظمة حجز وأدوات داخلية مصممة لطريقة عمل فريقك.',
 'svc.4h':'أتمتة n8n','svc.4p':'أتمتة تربط تطبيقاتك وتوفر ساعات من العمل اليدوي كل أسبوع.',
 'stack.h':'التقنيات',
 'st.1':'تطبيق تم تسليمه','st.2':'سنوات خبرة','st.3':'تسريع التحميل','st.4':'رضا العملاء',
 'w.eyebrow':'أعمال مختارة','w.h':'مشاريع تعمل الآن',
 'w.1p':'متجر أزياء إلكتروني بسلة ودفع وتتبع طلبات.','w.2p':'موقع سفر فاخر ومؤتمرات مع نظام حجز.','w.3p':'منصة محتوى بالذكاء الاصطناعي مع لوحات تحكم وأتمتة.','w.4p':'متجر ملابس ومستلزمات أطفال بأقسام وعروض ودفع عند الاستلام.','w.5p':'موقع عربي لعيادة أسنان يعرض العلاجات بوضوح ويسهّل الحجز والتواصل.','w.6p':'موقع عربي لمصنع بوينت كولد المتخصص في لف مواسير التكييف، يعرض المنتجات ويتيح طلب عروض الأسعار.',
 't.eyebrow':'آراء العملاء','t.h':'كلمات من شركاء العمل','t.project':'المشروع','t.visit':'زيارة الموقع',
 'c.eyebrow':'تواصل','c.h':'لنبنِ شيئًا رائعًا',
 'f.name':'الاسم','f.email':'البريد الإلكتروني','f.phone':'الهاتف','f.msg':'رسالتك','f.send':'أرسل الرسالة',
 'f.namePh':'اسمك','f.emailPh':'you@example.com','f.phonePh':'+20 ...','f.msgPh':'حدثني عن مشروعك...',
 'f.sending':'جار الإرسال...','f.ok':'شكرا! سأرد عليك قريبا.','f.err':'حدث خطأ — جرب واتساب من فضلك.',
 'cta.h':'عندك مشروع في بالك؟','cta.p':'لنحوله إلى منتج يحبه عملاؤك.',
 'ft.tag':'مهندس ويب متكامل من مصر، أعمل مع العالم.','ft.copy':'© 2026 يوسف رامي. جميع الحقوق محفوظة.',
 'pre.sub':'مهندس ويب متكامل'
}};
function applyLang(l){
  var d=T[l]||T.en;
  document.querySelectorAll('[data-i18n]').forEach(function(el){var k=el.getAttribute('data-i18n');if(d[k]!=null)el.innerHTML=d[k];});
  document.querySelectorAll('[data-i18n-ph]').forEach(function(el){var k=el.getAttribute('data-i18n-ph');if(d[k]!=null)el.placeholder=d[k];});
  var languageButton=document.getElementById('langToggle');
  if(languageButton){var targetLabel=l==='ar'?'Switch to English':'Switch to Arabic';languageButton.setAttribute('aria-label',targetLabel);languageButton.title=targetLabel;}
}

/* ---------- theme & lang toggles ---------- */
var themeToggle=document.getElementById('themeToggle');
themeToggle.addEventListener('click',function(){
  var next=html.dataset.theme==='dark'?'light':'dark';
  html.dataset.theme=next;try{localStorage.setItem('yr-theme',next);}catch(e){}
});
var langToggle=document.getElementById('langToggle');
langToggle.addEventListener('click',function(){
  langToggle.classList.remove('flip');void langToggle.offsetWidth;langToggle.classList.add('flip');
  var next=html.lang==='ar'?'en':'ar';
  html.lang=next;html.dir=next==='ar'?'rtl':'ltr';
  try{localStorage.setItem('yr-lang',next);}catch(e){}
  applyLang(next);renderQuotes();go(idx);
});
applyLang(html.lang==='ar'?'ar':'en');

/* ---------- preloader ---------- */
var pre=document.getElementById('preloader');
function hidePre(){if(pre&&!pre.classList.contains('done'))pre.classList.add('done');}
var preFailsafe=setTimeout(hidePre,2400);
window.addEventListener('load',function(){clearTimeout(preFailsafe);setTimeout(hidePre,1050);},{once:true});

/* ---------- hero bands ---------- */
var BACK=['Full-Stack Web','E-Commerce','Booking Systems','Admin Dashboards','n8n Automation'];
var FRONT=['JavaScript','TypeScript','React','Next.js','Node.js','Tailwind','PostgreSQL'];
function fillBand(id,items){
  var el=document.getElementById(id);if(!el)return;
  var s='';
  for(var r=0;r<2;r++){ /* duplicated for seamless -50% loop */
    s+='<span>'+items.map(function(i){return i+'<i class="sep">✦</i>';}).join(' ')+'</span>';
  }
  el.innerHTML=s;
}
fillBand('bandBackTrack',BACK);
fillBand('bandFrontTrack',FRONT);

/* ---------- nav ---------- */
var burger=document.getElementById('navBurger'),links=document.querySelector('.nav-links');
burger.addEventListener('click',function(){links.classList.toggle('open');burger.classList.toggle('open');});
links.addEventListener('click',function(e){if(e.target.tagName==='A'){links.classList.remove('open');burger.classList.remove('open');}});
if(location.search.indexOf('menu')>-1){links.classList.add('open');burger.classList.add('open');}
var secs=document.querySelectorAll('main section[id]');
var navAs=links.querySelectorAll('a');
function spy(){
  var y=scrollY+140,cur=secs[0]?secs[0].id:'home';
  secs.forEach(function(s){if(s.offsetTop<=y)cur=s.id;});
  navAs.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+cur);});
}
addEventListener('scroll',spy,{passive:true});spy();

/* ---------- reveal ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});

/* ---------- counters ---------- */
function runCount(el){
  var end=+el.dataset.count,t0=null;
  function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
}
var cio=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;cio.unobserve(e.target);runCount(e.target);
});},{threshold:.35});
document.querySelectorAll('.stat').forEach(function(st){
  st.addEventListener('mouseenter',function(){runCount(st.querySelector('.count'));});
});
if(html.classList.contains('snap')){
  document.querySelectorAll('.count').forEach(function(el){el.textContent=el.dataset.count;});
}else{
  document.querySelectorAll('.count').forEach(function(el){cio.observe(el);});
}

/* ---------- testimonials ---------- */
var QUOTES=[
 {q:{en:'I have worked with many people, but Youssef really knows his craft. Our website is faster, and sales have genuinely increased.',ar:'اشتغلت مع ناس كتير قبل كده، بس يوسف فاهم شغله بجد. موقعنا بقى أسرع والمبيعات زادت فعلا.'},
  label:{en:'Client, Nihal Store',ar:'عميل، Nihal Store'},
  want:{en:'Wanted an online fashion store with cart, checkout and order tracking',ar:'كان محتاج متجر أزياء إلكتروني بسلة ودفع وتتبع طلبات'},
  site:'nihal-store.vercel.app',url:'https://nihal-store.vercel.app'},
 {q:{en:'The best part is that he delivers on time and understands what we need from the start. Excellent work.',ar:'أحسن حاجة إنه بيسلم في المعاد وبيفهم المطلوب من أول مرة. شغل محترم جدا.'},
  label:{en:'Client, Chance Travel',ar:'عميل، Chance Travel'},
  want:{en:'Wanted a luxury travel and conferences website with booking flows',ar:'كان محتاج موقع سفر فاخر ومؤتمرات مع نظام حجز'},
  site:'Chance Travel website',url:'https://yousseramy68-codak.github.io/Chance-Travel-Conferences-Luxury-Travel-Website/'},
 {q:{en:'The website now loads in a second, and even our customers noticed the difference. Thank you, Youssef.',ar:'الموقع بقى بيفتح في ثانية، والعملاء نفسهم لاحظوا الفرق. شكرا يوسف.'},
  label:{en:'Client, ContentForge',ar:'عميل، ContentForge'},
  want:{en:'Wanted an AI-assisted content platform with dashboards and automation',ar:'كان محتاج منصة محتوى بالذكاء الاصطناعي مع لوحات تحكم وأتمتة'},
  site:'contentforge-weld.vercel.app',url:'https://contentforge-weld.vercel.app'},
 {q:{en:'The store is well organized and easy to use. Customers can explore products and offers, then place an order with ease.',ar:'المتجر منظم وسهل الاستخدام، والعملاء يقدروا يلاقوا المنتجات والعروض ويكملوا الطلب بكل سهولة.'},
  label:{en:'Client, Catchy Zone',ar:'عميل، Catchy Zone'},
  want:{en:'Wanted a kids’ clothing store with clear categories, offers and cash on delivery',ar:'كان محتاج متجر ملابس أطفال بأقسام واضحة وعروض ودفع عند الاستلام'},
  site:'catchy-zone.vercel.app',url:'https://catchy-zone.vercel.app/'},
 {q:{en:'The website clearly presents our clinic’s services and makes it easier for patients to request an appointment and get in touch.',ar:'الموقع بيشرح خدمات العيادة بوضوح وبيسهّل على المرضى طلب موعد والتواصل معانا.'},
  label:{en:'Client, HD Dental Clinic',ar:'عميل، عيادة HD Dental'},
  want:{en:'Wanted a clear dental clinic website with treatment information and appointment requests',ar:'كان محتاج موقع واضح لخدمات العيادة ومعلومات العلاج وطلبات الحجز'},
  site:'hd-dental-clinic.vercel.app',url:'https://hd-dental-clinic.vercel.app/'},
 {q:{en:'The website presents Point Cold’s products clearly and makes requesting a quote straightforward.',ar:'الموقع عرض منتجات بوينت كولد بشكل واضح، وسهّل على العملاء طلب عرض السعر.'},
  label:{en:'Client, Point Cold',ar:'عميل، بوينت كولد'},
  want:{en:'Wanted an Arabic product site for AC pipe insulation with a simple quote request path',ar:'كان محتاج موقع عربي لمنتجات عزل مواسير التكييف مع طريقة سهلة لطلب عرض سعر'},
  site:'point-cold.vercel.app',url:'https://point-cold.vercel.app/'}
];
var track=document.getElementById('carTrack'),dots=document.getElementById('carDots'),idx=0,timer;
function renderQuotes(){
  var l=html.lang==='ar'?'ar':'en';
  track.innerHTML='';dots.innerHTML='';
  QUOTES.forEach(function(t,i){
    var s=document.createElement('article');s.className='tslide';
    var p=document.createElement('p');p.className='tproject';
    var pl=document.createElement('span');pl.className='tproject-label';pl.textContent=T[l]['t.project'];
    var pw=document.createElement('span');pw.textContent=t.want[l];p.appendChild(pl);p.appendChild(pw);
    var b=document.createElement('blockquote');b.dir='auto';b.textContent='“'+t.q[l]+'”';
    var m=document.createElement('div');m.className='tmeta';
    var c=document.createElement('cite');c.textContent=t.label[l];
    var a=document.createElement('a');a.className='tsite';a.href=t.url;a.target='_blank';a.rel='noopener';a.textContent=T[l]['t.visit'];a.setAttribute('aria-label',T[l]['t.visit']+' · '+t.label[l]);
    m.appendChild(c);m.appendChild(a);
    s.appendChild(p);s.appendChild(b);s.appendChild(m);track.appendChild(s);
    var d=document.createElement('button');d.setAttribute('aria-label',(l==='ar'?'رأي العميل ':'Client testimonial ')+(i+1));
    d.addEventListener('click',function(){go(i);});dots.appendChild(d);
  });
}
renderQuotes();
function go(i){
  idx=(i+QUOTES.length)%QUOTES.length;
  var rtl=html.dir==='rtl';
  track.style.transform='translateX('+(rtl?idx*100:-idx*100)+'%)';
  Array.prototype.forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===idx);});
  clearInterval(timer);timer=setInterval(function(){go(idx+1);},6000);
}
document.querySelector('.car-btn.prev').addEventListener('click',function(){go(idx-1);});
document.querySelector('.car-btn.next').addEventListener('click',function(){go(idx+1);});
go(0);

/* ---------- contact form ---------- */
var form=document.getElementById('contactForm'),note=document.getElementById('formNote');
form.addEventListener('submit',function(e){
  e.preventDefault();
  var d=T[html.lang==='ar'?'ar':'en'];
  var submit=form.querySelector('[type="submit"]');
  note.textContent=d['f.sending'];
  form.classList.add('is-sending');submit.disabled=true;
  function finish(){form.classList.remove('is-sending');submit.disabled=false;}
  fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}})
    .then(function(r){if(r.ok){note.textContent=d['f.ok'];form.reset();}else{note.textContent=d['f.err'];}finish();})
    .catch(function(){note.textContent=d['f.err'];finish();});
});
})();
