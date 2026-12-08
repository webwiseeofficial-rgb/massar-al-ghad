let ROWS=[],Q='',F='all',CF='',MF='',PF='all',D1='',D2='',PRE='all',DEMO=false,VIEW='dash',SUBD=false;
const ST={new:{fr:'Nouveau',ar:'جديد'},called:{fr:'Contacté',ar:'تم الاتصال'},ok:{fr:'Confirmé',ar:'مؤكد'}};
const T={fr:{homeB:'Accueil',vbig:'Vidéo trop lourde (50 Mo maximum). Utilisez plutôt un lien YouTube.',vok:'Vidéo téléversée. Cliquez sur Enregistrer.',vdemo:'Mode démo : la vidéo n’est pas enregistrée.',csub:'Ajoutez, modifiez, masquez ou supprimez les formations affichées sur le site.',addC:'Ajouter une formation',edit:'Modifier',hide:'Masquer',show:'Afficher',hiddenB:'Masquée',delC:'Supprimer cette formation ? Les inscriptions déjà reçues sont conservées.',saved:'Formation enregistrée.',cdeleted:'Formation supprimée.',nowHidden:'Formation masquée du site.',nowShown:'Formation de nouveau visible.',denied:'Action refusée par Supabase : vérifiez les règles (supabase.sql).',needImport:'Importez d’abord les formations d’exemple (bouton en haut).',importT:'La table « courses » est vide : le site affiche les formations d’exemple. Importez-les pour pouvoir les gérer.',importB:'Importer les formations d’exemple',imported:'Formations importées.',dash:'Tableau de bord',reg:'Inscriptions',crs:'Formations',hello:'Bonjour',hsub:'Voici l’activité des inscriptions de l’école.',total:'Inscriptions',neu:'Nouvelles',called:'Contactées',ok:'Confirmées',wk:'cette semaine',rate:'Taux',t14:'Inscriptions sur 14 jours',tst:'Répartition par statut',ttop:'Formations les plus demandées',trec:'Inscriptions récentes',all:'Tout voir',th:['Étudiant','Formation','Téléphone','E-mail','Message','Statut','','Naissance','Encaissé'],empty:'Aucune inscription.',ph:'Rechercher un nom, un téléphone…',export:'Exporter CSV',allC:'Toutes les formations',tous:'Toutes',del:'Supprimer cette inscription ?',deleted:'Inscription supprimée.',noperm:'Suppression refusée : ajoutez la règle « delete » dans Supabase (voir supabase.sql).',unit:' inscrits',unit1:' inscrit',see:'Inscriptions',call:'Appeler',wa:'WhatsApp',rm:'Supprimer',today:'Aujourd’hui',todayIs:'Date du jour',from:'Du',to:'Au',pre:{all:'Tout',today:'Aujourd’hui','7':'7 jours','30':'30 jours',month:'Ce mois'},paid:'Encaissé',unpaid:'Non encaissé',paidS:'Encaissées',paidOn:'Marqué comme encaissé.',paidOff:'Marqué comme non encaissé.',allPay:'Tous les paiements',allMode:'Tous les modes',tday:'Inscriptions par jour',set:'Contact du site',setSub:'Ces informations apparaissent sur tout le site : pied de page, pages Contact et Accès, boutons WhatsApp et appel.',setSaved:'Informations enregistrées.',noMode:'Choisissez au moins un mode.',since:'Depuis le début',sinceD:'Depuis le',untilD:'Jusqu’au',ofReg:'des inscrits',paidToday:'encaissées',pay:'Encaissements',payTotal:'Total encaissé',payCount:'Paiements reçus',payDue:'Reste à encaisser',payDueN:'inscrits à encaisser',payList:'Encaissés',dueList:'À encaisser',allMeth:'Tous les moyens',amount:'Montant',method:'Moyen de paiement',payDate:'Date de l’encaissement',payDo:'Encaisser',payEdit:'Modifier l’encaissement',payCancelB:'Annuler l’encaissement',payCancelQ:'Annuler cet encaissement ? L’inscrit repassera en « non encaissé ».',paySave:'Enregistrer',cancel:'Annuler',payDone:'Encaissement enregistré.',payUndone:'Encaissement annulé.',price:'Prix',payEst:'estimé (prix de la formation)',payEmpty:'Aucun encaissement sur cette période.',dueEmpty:'Rien à encaisser.',totL:'Total',payNote:'Les montants « à encaisser » utilisent le prix de chaque formation (à renseigner dans Formations).',dateH:'Date',logoT:'Logo du site',logoHint:'Le logo change sur tout le site dès l’enregistrement. Le pied de page garde l’ancien logo tant que vous n’en choisissez pas un pour fond sombre.',logoH:'En-tête du site (fond clair)',logoF:'Pied de page (fond sombre)',logoHD:'École de Hussein Dey',logoBM:'École de Boumerdès',logoUp:'Changer le logo',logoReset:'Rétablir l’original',logoSaved:'Logo enregistré.',logoBig:'Image trop lourde (5 Mo maximum).'},
ar:{homeB:'الرئيسية',vbig:'الفيديو كبير جدًا (50 ميغا كحد أقصى). استعمل رابط يوتيوب بدلًا من ذلك.',vok:'تم رفع الفيديو. اضغط على حفظ.',vdemo:'الوضع التجريبي: لا يتم حفظ الفيديو.',csub:'أضف التكوينات أو عدّلها أو أخفها أو احذفها من الموقع.',addC:'إضافة تكوين',edit:'تعديل',hide:'إخفاء',show:'إظهار',hiddenB:'مخفي',delC:'حذف هذا التكوين؟ تبقى التسجيلات المستلمة محفوظة.',saved:'تم حفظ التكوين.',cdeleted:'تم حذف التكوين.',nowHidden:'تم إخفاء التكوين من الموقع.',nowShown:'التكوين ظاهر من جديد.',denied:'رفض Supabase العملية: راجع القواعد (supabase.sql).',needImport:'استورد أولًا التكوينات التجريبية (الزر في الأعلى).',importT:'جدول «courses» فارغ: الموقع يعرض تكوينات تجريبية. استوردها لتتمكن من إدارتها.',importB:'استيراد التكوينات التجريبية',imported:'تم استيراد التكوينات.',dash:'لوحة التحكم',reg:'التسجيلات',crs:'التكوينات',hello:'مرحبًا',hsub:'هذه حركة تسجيلات المدرسة.',total:'التسجيلات',neu:'جديدة',called:'تم الاتصال',ok:'مؤكدة',wk:'هذا الأسبوع',rate:'النسبة',t14:'التسجيلات خلال 14 يومًا',tst:'التوزيع حسب الحالة',ttop:'التكوينات الأكثر طلبًا',trec:'آخر التسجيلات',all:'عرض الكل',th:['الطالب','التكوين','الهاتف','البريد','الرسالة','الحالة','','الميلاد','الدفع'],empty:'لا توجد تسجيلات.',ph:'ابحث عن اسم أو هاتف…',export:'تصدير CSV',allC:'كل التكوينات',tous:'الكل',del:'حذف هذا التسجيل؟',deleted:'تم حذف التسجيل.',noperm:'تم رفض الحذف: أضف قاعدة «delete» في Supabase (انظر supabase.sql).',unit:' مسجّل',unit1:' مسجّل',see:'التسجيلات',call:'اتصال',wa:'واتساب',rm:'حذف',today:'اليوم',todayIs:'تاريخ اليوم',from:'من',to:'إلى',pre:{all:'الكل',today:'اليوم','7':'7 أيام','30':'30 يومًا',month:'هذا الشهر'},paid:'مدفوع',unpaid:'غير مدفوع',paidS:'مدفوعة',paidOn:'تم تسجيله كمدفوع.',paidOff:'تم تسجيله كغير مدفوع.',allPay:'كل المدفوعات',allMode:'كل الأنماط',tday:'التسجيلات حسب اليوم',set:'معلومات الاتصال',setSub:'تظهر هذه المعلومات في كل الموقع: التذييل وصفحتا الاتصال والوصول وأزرار واتساب والاتصال.',setSaved:'تم حفظ المعلومات.',noMode:'اختر نمطًا واحدًا على الأقل.',since:'منذ البداية',sinceD:'منذ',untilD:'حتى',ofReg:'من المسجلين',paidToday:'مدفوعة',pay:'التحصيلات',payTotal:'إجمالي المحصَّل',payCount:'المدفوعات المستلمة',payDue:'المتبقي للتحصيل',payDueN:'مسجّل بانتظار الدفع',payList:'المحصَّلة',dueList:'بانتظار التحصيل',allMeth:'كل وسائل الدفع',amount:'المبلغ',method:'وسيلة الدفع',payDate:'تاريخ التحصيل',payDo:'تحصيل',payEdit:'تعديل التحصيل',payCancelB:'إلغاء التحصيل',payCancelQ:'إلغاء هذا التحصيل؟ سيعود المسجّل إلى «غير مدفوع».',paySave:'حفظ',cancel:'إلغاء',payDone:'تم تسجيل التحصيل.',payUndone:'تم إلغاء التحصيل.',price:'السعر',payEst:'تقديري (سعر التكوين)',payEmpty:'لا توجد تحصيلات في هذه الفترة.',dueEmpty:'لا شيء للتحصيل.',totL:'المجموع',payNote:'مبالغ «بانتظار التحصيل» تعتمد على سعر كل تكوين (يُدخل في صفحة التكوينات).',dateH:'التاريخ',logoT:'شعار الموقع',logoHint:'يتغير الشعار في كامل الموقع بعد الحفظ. يحتفظ التذييل بالشعار القديم ما لم تختر شعارًا للخلفية الداكنة.',logoH:'ترويسة الموقع (خلفية فاتحة)',logoF:'التذييل (خلفية داكنة)',logoHD:'مدرسة حسين داي',logoBM:'مدرسة بومرداس',logoUp:'تغيير الشعار',logoReset:'استعادة الأصلي',logoSaved:'تم حفظ الشعار.',logoBig:'الصورة كبيرة جدًا (5 ميغا كحد أقصى).'}};
const IC={dash:'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
reg:'<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
crs:'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
site:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',menu:'<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
dl:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
chat:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
video:'<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',eyeoff:'<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/>',cal:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.600-1.500-3-1.500-1.700 0-3 .8-3 2s1.300 1.700 3 2 3 .8 3 2-1.300 2-3 2c-1.400 0-2.500-.5-3-1.500M12 6v2M12 16v2"/>',check:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ini=n=>(String(n||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('')||'?').toUpperCase();
const loc=()=>LANG=='ar'?'ar-DZ':'fr-FR';
const fmt=d=>new Date(d).toLocaleDateString(loc(),{day:'numeric',month:'short',year:'numeric'});
const tx=()=>T[LANG];
const course=n=>COURSES.find(c=>c.fr==n||c.ar==n);
const kc=n=>CATS[(course(n)||{cat:'info'}).cat];
const cname=n=>{const c=course(n);return c?c[LANG]:(n||'—')};
const bday=b=>{if(!b)return '—';const d=new Date(b+'T00:00:00'),n=new Date();let a=n.getFullYear()-d.getFullYear();if(n<new Date(n.getFullYear(),d.getMonth(),d.getDate()))a--;return d.toLocaleDateString(loc(),{day:'numeric',month:'short',year:'numeric'})+`<small>${a} ${LANG=='fr'?'ans':'سنة'}</small>`};
const phone=p=>{const d=String(p||'').replace(/\D/g,'');return d.startsWith('213')?d:d.replace(/^0/,'213')};
const ymd=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const fmtD=s=>new Date(s+'T00:00:00').toLocaleDateString(loc(),{day:'numeric',month:'short',year:'numeric'});
const inR=r=>{const d=ymd(r.created_at);return(!D1||d>=D1)&&(!D2||d<=D2)};
const RR=()=>ROWS.filter(inR);
const cnt=s=>RR().filter(r=>r.status==s).length;
const todayRows=()=>ROWS.filter(r=>ymd(r.created_at)==ymd(new Date()));
function rangeLabel(){const t=tx(),T0=ymd(new Date());if(!D1&&!D2)return t.since;if(D1&&D1==D2)return D1==T0?t.today:fmtD(D1);if(D1&&!D2)return t.sinceD+' '+fmtD(D1);if(!D1)return t.untilD+' '+fmtD(D2);return t.from+' '+fmtD(D1)+' '+t.to.toLowerCase()+' '+fmtD(D2)}
function setPre(p){PRE=p;const T0=ymd(new Date()),sub=n=>ymd(Date.now()-n*864e5);
 if(p=='all'){D1=D2=''}else if(p=='today'){D1=D2=T0}else if(p=='7'){D1=sub(6);D2=T0}else if(p=='30'){D1=sub(29);D2=T0}else if(p=='month'){D1=T0.slice(0,8)+'01';D2=T0}
 render()}
function rangeHTML(t){const dt=new Date().toLocaleDateString(loc(),{weekday:'long',day:'numeric',month:'long',year:'numeric'}),T0=ymd(new Date());
 return `<div class="a-today"><small>${t.todayIs}</small><b>${esc(dt.charAt(0).toUpperCase()+dt.slice(1))}</b></div><div class="a-chips">${['all','today','7','30','month'].map(k=>`<button type="button" class="a-chip${PRE==k?' on':''}" data-pre="${k}">${t.pre[k]}</button>`).join('')}</div><label class="a-dt">${t.from}<input type="date" data-d="1" value="${D1}" max="${D2||T0}" dir="ltr"></label><label class="a-dt">${t.to}<input type="date" data-d="2" value="${D2}" min="${D1}" dir="ltr"></label><p class="a-rl">${esc(rangeLabel())}</p>`}
function rngEvents(e){const b=e.target.closest('[data-pre]');if(b&&e.type=='click')return setPre(b.dataset.pre);
 const i=e.target.closest('input[data-d]');if(i&&e.type=='change'){if(i.dataset.d=='1')D1=i.value;else D2=i.value;if(D1&&D2&&D1>D2)[D1,D2]=[D2,D1];PRE='custom';render()}}
['#rng-dash','#rng-reg','#rng-pay'].forEach(id=>{$(id).addEventListener('click',rngEvents);$(id).addEventListener('change',rngEvents)});
const inDays=(r,d)=>Date.now()-new Date(r.created_at)<d*864e5;
function toast(m,err){const t=$('#toast');t.textContent=m;t.className='a-toast'+(err?' err':'');t.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>t.hidden=true,3500)}
const demoMode=['alger','online','boumerdes','alger','online','alger','boumerdes','online','alger','alger'],demoPaid=[0,1,1,0,1,0,1,0,1,0];
const demoRows=()=>[['Amine Bouzid','Développement web','0550 12 34 56','amine@mail.com','Je souhaite le planning du soir.','new',0],['Sara Haddad','Secrétariat de direction','0661 22 33 44','','','called',0],['يوسف بن علي','Anglais','0770 55 66 77','','أريد معرفة الأسعار','ok',1],['Nour Messaoudi','Bureautique','0555 98 76 54','nour@mail.com','','new',2],['Karim Ait','Comptabilité informatisée','0540 11 22 33','','','ok',3],['ليلى مرزوق','Infographie et design','0662 44 55 66','','','called',3],['Rania Cherif','Développement web','0771 88 99 00','','Début en janvier ?','ok',5],['Walid Saadi','Français professionnel','0558 31 42 53','','','new',6],['Hocine Mebarki','Bureautique','0551 20 30 40','','','ok',8],['Imane Belkacem','Anglais','0662 10 20 30','','','new',11]].map(([name,course,phone,email,message,status,d],i)=>({id:i+1,name,course,phone,email,message,status,mode:demoMode[i],paid:!!demoPaid[i],amount:demoPaid[i]?[0,15000,9000,0,12000,0,18000,0,6000,0][i]:null,pay_method:demoPaid[i]?['','cash','ccp','','baridimob','','cash','','transfer',''][i]:null,paid_at:demoPaid[i]?new Date(Date.now()-d*864e5-i*36e5+36e5).toISOString():null,created_at:new Date(Date.now()-d*864e5-i*36e5).toISOString(),birthdate:['2001-03-14','1998-07-02','2003-11-21','2000-01-09','1995-05-30','2002-09-17','1999-12-05','2004-04-25','1997-08-11','2005-02-03'][i]}));

/* ---------- rendu ---------- */
function render(){const t=tx();
 document.querySelectorAll('[data-ic]').forEach(e=>{if(!e.firstChild)e.innerHTML=ic(e.dataset.ic)});
 $('#title').textContent=t[VIEW];$('#q').placeholder=t.ph;
 $('#hello').textContent=t.hello;$('#hsub').textContent=t.hsub;
 const nn=ROWS.filter(r=>r.status=='new').length,nb=$('#nbNew');nb.hidden=!nn;nb.textContent=nn;
 $('#rng-dash').innerHTML=$('#rng-reg').innerHTML=$('#rng-pay').innerHTML=rangeHTML(t);renderDash(t);renderReg(t);renderPay(t);renderCrs(t);if(VIEW!='set')renderSet()}
function rowsHTML(rows,t,full){
 if(!rows.length)return `<p class="a-empty">${t.empty}</p>`;
 const head=(full?[0,1,2,7,4,5,8,6]:[0,1,2,5,8,6]).map(i=>t.th[i]);
 return `<table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>`+rows.map(r=>{const k=kc(r.course),ph=phone(r.phone);
  return `<tr><td><div class="a-who"><span class="a-av">${esc(ini(r.name))}</span><div><b>${esc(r.name)}</b><small>${fmt(r.created_at)}</small></div></div></td>`+
  `<td><span class="a-tag" style="--t:${k.c}">${esc(cname(r.course))}</span>${r.mode&&MODES[r.mode]?`<small>${MODES[r.mode].s[LANG]}</small>`:''}</td><td dir="ltr">${esc(r.phone)}${full&&r.email?`<small>${esc(r.email)}</small>`:''}</td>`+
  (full?`<td>${bday(r.birthdate)}</td><td><div class="a-msg" title="${esc(r.message)}">${esc(r.message)||'—'}</div></td>`:'')+
  `<td><select class="a-st" data-s="${esc(r.status)}" data-id="${esc(r.id)}">${Object.keys(ST).map(s=>`<option value="${s}"${s==r.status?' selected':''}>${ST[s][LANG]}</option>`).join('')}</select></td>`+
  `<td><button type="button" class="a-paid${r.paid?' on':''}" data-paid="${esc(r.id)}" aria-pressed="${!!r.paid}"><i></i>${r.paid?t.paid:t.unpaid}${r.paid&&full&&r.amount!=null?` <small>· ${money(r.amount)}</small>`:''}</button></td>`+
  `<td><div class="a-acts"><a class="a-act" href="tel:+${ph}" title="${t.call}" aria-label="${t.call}">${ic('phone')}</a><a class="a-act" href="https://wa.me/${ph}" target="_blank" rel="noopener" title="${t.wa}" aria-label="${t.wa}">${ic('chat')}</a><button class="a-act del" type="button" data-del="${esc(r.id)}" title="${t.rm}" aria-label="${t.rm}">${ic('trash')}</button></div></td></tr>`}).join('')+'</tbody></table>'}
function renderDash(t){
 const R=RR(),tot=R.length,ok=cnt('ok'),paidN=R.filter(r=>r.paid).length,pct=tot?Math.round(ok/tot*100):0,pp=tot?Math.round(paidN/tot*100):0,TD=todayRows();
 $('#stats').innerHTML=[['total','users',t.total,tot,rangeLabel()],['today','cal',t.today,TD.length,`${TD.filter(r=>r.paid).length} ${t.paidToday}`],['new','mail',t.neu,cnt('new'),''],['called','phone',t.called,cnt('called'),''],['ok','check',t.ok,ok,`${t.rate} : ${pct}%`],['paid','coin',t.paidS,paidN,`${pp}% ${t.ofReg} · ${money(R.filter(r=>r.paid).reduce((s,r)=>s+payAmt(r),0))}`]].map(([k,i,l,v,x])=>`<div class="a-stat s-${k}"><i>${ic(i)}</i><div><small>${l}</small><b>${v}</b><em>${esc(x)||'&nbsp;'}</em></div></div>`).join('');
 const end=D2?new Date(D2+'T00:00:00'):new Date();let nd=14;if(D1){const sp=Math.round((end-new Date(D1+'T00:00:00'))/864e5)+1;nd=sp<=31?Math.max(sp,1):14}
 const days=[...Array(nd)].map((_,i)=>{const d=new Date(end.getFullYear(),end.getMonth(),end.getDate()-(nd-1-i)),k=ymd(d);return{d,n:ROWS.filter(r=>ymd(r.created_at)==k).length}}),mx=Math.max(1,...days.map(a=>a.n));
 $('#t14').textContent=t.tday;
 $('#bars').innerHTML=days.map(a=>`<div class="a-col" title="${a.d.toLocaleDateString(loc(),{day:'numeric',month:'long'})} : ${a.n}"><b>${a.n||''}</b><i class="${a.n==mx&&a.n?'hi':''}" style="height:${Math.max(a.n/mx*100,2)}%"></i>${a.d.toLocaleDateString(loc(),{day:'numeric'})}</div>`).join('');
 $('#tst').textContent=t.tst;
 const a=tot?cnt('new')/tot*100:0,b=a+(tot?cnt('called')/tot*100:0);
 $('#donut').style.background=tot?`conic-gradient(var(--pink) 0 ${a}%,var(--amber) ${a}% ${b}%,var(--green) ${b}% 100%)`:'var(--tint)';
 $('#donut b').textContent=pct+'%';
 $('#leg').innerHTML=[['new','var(--pink)'],['called','var(--amber)'],['ok','var(--green)']].map(([s,c])=>`<li style="--c:${c}">${ST[s][LANG]}<span>${cnt(s)}</span></li>`).join('');
 $('#ttop').textContent=t.ttop;
 const u=n=>n+(n==1?t.unit1:t.unit),rank=rankCourses().slice(0,5),m2=Math.max(1,...rank.map(r=>r.n));
 $('#top').innerHTML=rank.map(({c,n})=>{const k=CATS[c.cat]||CATS.info;return `<div class="a-top-row" style="--c:${k.c}"><div>${esc(c[LANG])}<span>${u(n)}</span></div><div class="a-prog"><i style="width:${n/m2*100}%"></i></div></div>`}).join('');
 $('#trec').textContent=t.trec;$('#seeAll').textContent=t.all;
 $('#tbl-recent').innerHTML=rowsHTML(R.slice(0,8),t,false)}
function rankCourses(){const c={};RR().forEach(r=>{const k=course(r.course);const key=k?k.fr:r.course;c[key]=(c[key]||0)+1});return COURSES.map(co=>({c:co,n:c[co.fr]||0})).sort((a,b)=>b.n-a.n)}
function filtered(){const q=Q.trim().toLowerCase();return RR().filter(r=>(F=='all'||r.status==F)&&(PF=='all'||(PF=='paid')==!!r.paid)&&(!MF||r.mode==MF)&&(!CF||(course(r.course)||{fr:r.course}).fr==CF)&&(!q||[r.name,r.phone,r.email,r.course,r.message].join(' ').toLowerCase().includes(q)))}
function renderReg(t){
 $('#chips').innerHTML=[['all',t.tous,RR().length],...Object.keys(ST).map(s=>[s,ST[s][LANG],cnt(s)])].map(([s,l,n])=>`<button type="button" class="a-chip${F==s?' on':''}" data-f="${s}">${l}<b>${n}</b></button>`).join('');
 $('#cf').innerHTML=`<option value="">${t.allC}</option>`+COURSES.map(c=>`<option value="${esc(c.fr)}"${CF==c.fr?' selected':''}>${esc(c[LANG])}</option>`).join('');
 $('#mf').innerHTML=`<option value="">${t.allMode}</option>`+Object.keys(MODES).map(k=>`<option value="${k}"${MF==k?' selected':''}>${MODES[k][LANG]}</option>`).join('');
 $('#pf').innerHTML=[['all',t.allPay],['paid',t.paid],['unpaid',t.unpaid]].map(([k,l])=>`<option value="${k}"${PF==k?' selected':''}>${l}</option>`).join('');
 $('#csvT').textContent=t.export;
 $('#tbl-all').innerHTML=rowsHTML(filtered(),t,true)}
function renderCrs(t){
 $('#csub').textContent=t.csub;$('#caddT').textContent=t.addC;
 $('#cimport').hidden=!(sb&&!DEMO&&!DBC);$('#cimpT').textContent=t.importT;$('#cimpB').textContent=t.importB;
 const n={};ROWS.forEach(r=>{const k=course(r.course);const key=k?k.fr:r.course;n[key]=(n[key]||0)+1});
 $('#courses').innerHTML=COURSES.map(c=>{const k=CATS[c.cat]||CATS.info,id=esc(cid(c)),m=n[c.fr]||0,bg=c.img?`background-image:url('${esc(c.img)}')`:`background:linear-gradient(135deg,${k.c},${k.c2})`;
  return `<article class="a-course${c.hidden?' off':''}"><div class="cv" style="${bg}">${c.hidden?`<span class="a-off">${t.hiddenB}</span>`:''}${c.featured?`<span class="a-feat">${t.homeB}</span>`:''}</div><div class="cb"><span class="a-tag" style="--t:${k.c};justify-self:start">${k[LANG]}</span><h4>${esc(c[LANG]||c.fr)}</h4><p>${esc(c.tools||'')}</p><div class="a-modes">${modePills(c,LANG,'a-')}</div><div class="cf"><b>${m+(m==1?t.unit1:t.unit)}</b><span>${dur(c.months,LANG,c.dur_unit)}${c.price!=null&&c.price!==''?' · '+money(c.price):''}</span></div><div class="a-cact"><button type="button" data-course="${esc(c.fr)}">${t.see}</button><span class="a-acts"><button class="a-act" type="button" data-cedit="${id}" title="${t.edit}" aria-label="${t.edit}">${ic('edit')}</button><button class="a-act" type="button" data-ctog="${id}" title="${c.hidden?t.show:t.hide}" aria-label="${c.hidden?t.show:t.hide}">${ic(c.hidden?'eyeoff':'eye')}</button><button class="a-act del" type="button" data-cdel="${id}" title="${t.rm}" aria-label="${t.rm}">${ic('trash')}</button></span></div></div></article>`}).join('')}

/* ---------- gestion des formations ---------- */
let DBC=false,EDIT=null,IMGBLOB=null,IMGURL='';
const LOCAL=COURSES.map(c=>({...c}));
const cid=c=>c.id!=null?c.id:c._id;
const findC=id=>COURSES.find(c=>String(cid(c))==String(id));
const sortC=()=>COURSES.sort((a,b)=>(a.sort||0)-(b.sort||0));
const guardC=()=>{if(sb&&!DEMO&&!DBC){toast(tx().needImport,true);return false}return true};
const thumb=v=>{$('#cthumb').style.backgroundImage=v?`url("${String(v).replace(/"/g,'%22')}")`:''};
function openC(id){if(!guardC())return;EDIT=id?findC(id):null;IMGBLOB=null;IMGURL='';const f=$('#cform'),c=EDIT||{cat:'info',months:3,dur_unit:'months',tools:'',img:'',sort:Math.max(0,...COURSES.map(x=>x.sort||0))+1,hidden:false,fr:'',ar:'',video:'',desc_fr:'',desc_ar:'',featured:false};
 $('#ccat').innerHTML=Object.keys(CATS).map(k=>`<option value="${k}">${CATS[k][LANG]}</option>`).join('');
 f.fr.value=c.fr||'';f.ar.value=c.ar||'';f.cat.value=c.cat||'info';f.months.value=c.months||3;f.dur_unit.value=c.dur_unit||'months';f.price.value=c.price!=null?c.price:'';f.tools.value=c.tools||'';f.img.value=c.img||'';f.sort.value=c.sort||0;f.visible.checked=!c.hidden;$('#cmodes').innerHTML=Object.keys(MODES).map(k=>`<label class="a-check"><input type="checkbox" name="modes" value="${k}"${parseModes(c).includes(k)?' checked':''}><span>${MODES[k][LANG]}</span></label>`).join('');f.featured.checked=!!c.featured;f.video.value=c.video||'';f.desc_fr.value=c.desc_fr||'';f.desc_ar.value=c.desc_ar||'';
 thumb(c.img);$('#cdTitle').textContent=EDIT?tx().edit:tx().addC;$('#cdlg').showModal()}
async function shrink(file){const bm=await createImageBitmap(file),s=Math.min(1,1100/Math.max(bm.width,bm.height)),cv=document.createElement('canvas');cv.width=Math.round(bm.width*s);cv.height=Math.round(bm.height*s);cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);return new Promise(r=>cv.toBlob(r,'image/jpeg',.85))}
const readURL=b=>new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.readAsDataURL(b)});
async function toggleC(id){if(!guardC())return;const c=findC(id),h=!c.hidden;
 if(sb&&!DEMO){const {data,error}=await sb.from('courses').update({hidden:h}).eq('id',c.id).select();if(error||!data||!data.length)return toast(error?error.message:tx().denied,true)}
 c.hidden=h;render();toast(h?tx().nowHidden:tx().nowShown)}
async function delC(id){if(!guardC())return;const c=findC(id);if(!confirm(tx().delC+'\n\n'+c[LANG]))return;
 if(sb&&!DEMO){const {data,error}=await sb.from('courses').delete().eq('id',c.id).select();if(error||!data||!data.length)return toast(error?error.message:tx().denied,true)}
 COURSES=COURSES.filter(x=>x!==c);render();toast(tx().cdeleted)}
$('#cadd').onclick=()=>openC();
$('#courses').onclick=e=>{const g=s=>e.target.closest(s);let b;
 if(b=g('[data-cedit]'))openC(b.dataset.cedit);
 else if(b=g('[data-ctog]'))toggleC(b.dataset.ctog);
 else if(b=g('[data-cdel]'))delC(b.dataset.cdel);
 else if(b=g('[data-course]')){CF=b.dataset.course;F='all';location.hash='#reg';renderReg(tx())}};
$('#cdClose').onclick=$('#cCancel').onclick=()=>$('#cdlg').close();
$('#cup').onclick=()=>$('#cfile').click();
$('#cimg').oninput=e=>{IMGBLOB=null;thumb(e.target.value)};
$('#cfile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 try{IMGBLOB=await shrink(f);IMGURL=await readURL(IMGBLOB);$('#cimg').value='';thumb(IMGURL)}catch(err){toast(err.message,true)}};
$('#cvup').onclick=()=>$('#cvfile').click();
$('#cvfile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 if(f.size>50*1024*1024)return toast(tx().vbig,true);
 const b=$('#cvup');b.disabled=true;
 try{if(sb&&!DEMO){const ext=((f.name.split('.').pop()||'mp4').toLowerCase().replace(/[^a-z0-9]/g,''))||'mp4',path=`${Date.now()}-${Math.random().toString(36).slice(2,8)}.${ext}`,up=await sb.storage.from('course-videos').upload(path,f,{contentType:f.type||'video/mp4'});if(up.error)throw up.error;$('#cvid').value=sb.storage.from('course-videos').getPublicUrl(path).data.publicUrl;toast(tx().vok)}
  else{$('#cvid').value=URL.createObjectURL(f);toast(tx().vdemo)}}
 catch(err){toast(err.message||String(err),true)}finally{b.disabled=false}};
$('#cform').onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target),f=Object.fromEntries(fd),btn=e.submitter,live=sb&&!DEMO,modes=fd.getAll('modes');
 if(!modes.length)return toast(tx().noMode,true);
 const rec={fr:f.fr.trim(),ar:f.ar.trim(),cat:f.cat,months:+f.months||1,tools:f.tools.trim(),img:f.img.trim()||null,sort:+f.sort||0,hidden:!f.visible,featured:!!f.featured,modes:modes.join(','),video:f.video.trim()||null,desc_fr:f.desc_fr.trim()||null,desc_ar:f.desc_ar.trim()||null};
 if(f.dur_unit==='days'||(EDIT&&'dur_unit' in EDIT))rec.dur_unit=f.dur_unit==='days'?'days':'months';
 if(f.price!==''||(EDIT&&'price' in EDIT))rec.price=f.price===''?null:+f.price;
 if(btn)btn.disabled=true;
 try{
  if(IMGBLOB){if(live){const path=`${Date.now()}-${Math.random().toString(36).slice(2,8)}.jpg`,up=await sb.storage.from('course-images').upload(path,IMGBLOB,{contentType:'image/jpeg'});if(up.error)throw up.error;rec.img=sb.storage.from('course-images').getPublicUrl(path).data.publicUrl}else rec.img=IMGURL}
  const old=EDIT?EDIT.fr:null;
  if(live){
   if(EDIT){const {data,error}=await sb.from('courses').update(rec).eq('id',EDIT.id).select();if(error||!data||!data.length)throw error||new Error(tx().denied);Object.assign(EDIT,data[0]);
    if(old!=rec.fr)await sb.from('registrations').update({course:rec.fr}).eq('course',old)}
   else{const {data,error}=await sb.from('courses').insert(rec).select();if(error||!data||!data.length)throw error||new Error(tx().denied);COURSES.push(data[0])}
  }else{if(EDIT)Object.assign(EDIT,rec);else COURSES.push({...rec,_id:'n'+Date.now()})}
  if(old&&old!=rec.fr)ROWS.forEach(r=>{if(r.course==old)r.course=rec.fr});
  sortC();$('#cdlg').close();render();toast(tx().saved)
 }catch(err){toast(err.message||String(err),true)}
 finally{if(btn)btn.disabled=false}};
$('#cimpB').onclick=async()=>{const rows=LOCAL.map((c,i)=>({cat:c.cat,img:c.img||null,fr:c.fr,ar:c.ar,tools:c.tools||'',months:c.months,sort:i+1,hidden:false,featured:false,modes:c.modes||'alger',video:c.video||null,desc_fr:c.desc_fr||null,desc_ar:c.desc_ar||null}));
 const {data,error}=await sb.from('courses').insert(rows).select();if(error)return toast(error.message,true);COURSES=data;DBC=true;sortC();render();toast(tx().imported)};

/* ---------- contact du site ---------- */
const SETG=[
 [['Coordonnées générales','معلومات عامة'],[['phone','Téléphone','الهاتف','ltr'],['whatsapp','Numéro WhatsApp','رقم واتساب','ltr'],['email','E-mail (laisser vide pour ne pas l’afficher)','البريد الإلكتروني (اتركه فارغًا لإخفائه)','ltr'],['facebook','Lien Facebook','رابط فيسبوك','ltr'],['instagram','Lien Instagram','رابط إنستغرام','ltr']]],
 [['École de Hussein Dey, Alger','مدرسة حسين داي، الجزائر'],[['alger_s_fr','Adresse courte (pied de page) · français','العنوان المختصر (التذييل) · بالفرنسية'],['alger_s_ar','Adresse courte (pied de page) · arabe','العنوان المختصر (التذييل) · بالعربية','rtl'],['alger_fr','Adresse détaillée (pages Contact et Accès) · français','العنوان المفصل (صفحتا الاتصال والوصول) · بالفرنسية','','area'],['alger_ar','Adresse détaillée (pages Contact et Accès) · arabe','العنوان المفصل (صفحتا الاتصال والوصول) · بالعربية','rtl','area'],['alger_map','Lieu pour la carte Google Maps (ex. nom du quartier)','المكان في خريطة غوغل (مثال: اسم الحي)','ltr']]],
 [['École de Boumerdès (laisser vide si elle n’est pas encore affichée)','مدرسة بومرداس (اتركه فارغًا لإخفائها)'],[['boum_s_fr','Adresse courte (pied de page) · français','العنوان المختصر (التذييل) · بالفرنسية'],['boum_s_ar','Adresse courte (pied de page) · arabe','العنوان المختصر (التذييل) · بالعربية','rtl'],['boum_fr','Adresse détaillée (pages Contact et Accès) · français','العنوان المفصل (صفحتا الاتصال والوصول) · بالفرنسية','','area'],['boum_ar','Adresse détaillée (pages Contact et Accès) · arabe','العنوان المفصل (صفحتا الاتصال والوصول) · بالعربية','rtl','area'],['boum_map','Lieu pour la carte Google Maps (ex. Boumerdès centre)','المكان في خريطة غوغل (مثال: بومرداس وسط)','ltr']]]];
function renderSet(){const f=$('#setForm');if(!f)return;
 f.innerHTML=`<p class="a-sub"><span class="fr">Ces informations apparaissent sur tout le site : pied de page, pages Contact et Accès, boutons WhatsApp et appel, formulaires.</span><span class="ar">تظهر هذه المعلومات في كل الموقع: التذييل وصفحتا الاتصال والوصول وأزرار واتساب والاتصال والاستمارات.</span></p>`+logoCard(tx())+SETG.map(([h,fl])=>`<div class="a-card"><h3><span class="fr">${h[0]}</span><span class="ar">${h[1]}</span></h3><div class="a-fgrid">${fl.map(([k,fr,ar,dir,kind])=>`<label class="${kind=='area'?'wide':''}"><span><span class="fr">${fr}</span><span class="ar">${ar}</span></span>${kind=='area'?`<textarea name="${k}" rows="2" dir="${dir||'ltr'}">${esc(SET[k])}</textarea>`:`<input name="${k}" dir="${dir||'auto'}" value="${esc(SET[k])}">`}</label>`).join('')}</div></div>`).join('')+`<div class="a-dfoot"><button class="a-btn" type="submit"><span class="fr">Enregistrer</span><span class="ar">حفظ</span><b class="arr">→</b></button></div>`}
$('#setForm').onsubmit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),data={};Object.keys(SET0).forEach(k=>data[k]=String(f[k]??'').trim());
 const btn=e.submitter;if(btn)btn.disabled=true;
 try{if(sb&&!DEMO){const {error}=await sb.from('settings').upsert({id:1,data,updated_at:new Date().toISOString()});if(error)throw error}
  SET={...SET0,...data};toast(tx().setSaved)}catch(err){toast(err.message||String(err),true)}finally{if(btn)btn.disabled=false}};

/* ---------- encaissements ---------- */
const DA=()=>LANG=='ar'?' د.ج':' DA';
const money=n=>new Intl.NumberFormat(loc()).format(Math.round(+n||0))+DA();
const METH={cash:{fr:'Espèces',ar:'نقدًا'},ccp:{fr:'CCP',ar:'بريد الجزائر (CCP)'},baridimob:{fr:'BaridiMob',ar:'بريدي موب'},transfer:{fr:'Virement bancaire',ar:'تحويل بنكي'},other:{fr:'Autre',ar:'أخرى'}};
const priceOf=r=>{const c=course(r.course);return c&&c.price!=null&&c.price!==''?+c.price:0};
const payAmt=r=>r.amount!=null?+r.amount:priceOf(r);
const payDay=r=>ymd(r.paid_at||r.created_at);
const inRP=r=>{const d=payDay(r);return(!D1||d>=D1)&&(!D2||d<=D2)};
let PT='paid',PCF='',PMF='',PMT='',PAYID=null;
function payFiltered(){const q=Q.trim().toLowerCase(),paid=PT=='paid';
 const base=paid?ROWS.filter(r=>r.paid&&inRP(r)).sort((a,b)=>new Date(b.paid_at||b.created_at)-new Date(a.paid_at||a.created_at)):ROWS.filter(r=>!r.paid);
 return base.filter(r=>(!PCF||(course(r.course)||{fr:r.course}).fr==PCF)&&(!PMF||r.mode==PMF)&&(!paid||!PMT||(r.pay_method||'cash')==PMT)&&(!q||[r.name,r.phone,r.course].join(' ').toLowerCase().includes(q)))}
function renderPay(t){
 const P=ROWS.filter(r=>r.paid&&inRP(r)),sum=P.reduce((s,r)=>s+payAmt(r),0),T0=ymd(new Date()),tdy=ROWS.filter(r=>r.paid&&payDay(r)==T0),due=ROWS.filter(r=>!r.paid),sd=due.reduce((s,r)=>s+priceOf(r),0);
 $('#pstats').innerHTML=[['paid','coin',t.payTotal,money(sum),rangeLabel()],['ok','check',t.payCount,P.length,P.length?`${t.amount} : ${money(sum/P.length)}`:''],['today','cal',t.today,money(tdy.reduce((s,r)=>s+payAmt(r),0)),`${tdy.length} ${t.paidToday}`],['new','users',t.payDue,money(sd),`${due.length} ${t.payDueN}`]].map(([k,i,l,v,x])=>`<div class="a-stat s-${k}"><i>${ic(i)}</i><div><small>${l}</small><b class="${typeof v=='string'?'m':''}">${v}</b><em>${esc(x)||'&nbsp;'}</em></div></div>`).join('');
 $('#pchips').innerHTML=[['paid',t.payList,P.length],['due',t.dueList,due.length]].map(([k,l,n])=>`<button type="button" class="a-chip${PT==k?' on':''}" data-pt="${k}">${l}<b>${n}</b></button>`).join('');
 $('#pcf').innerHTML=`<option value="">${t.allC}</option>`+COURSES.map(c=>`<option value="${esc(c.fr)}"${PCF==c.fr?' selected':''}>${esc(c[LANG])}</option>`).join('');
 $('#pmf').innerHTML=`<option value="">${t.allMode}</option>`+Object.keys(MODES).map(k=>`<option value="${k}"${PMF==k?' selected':''}>${MODES[k][LANG]}</option>`).join('');
 $('#pmt').innerHTML=`<option value="">${t.allMeth}</option>`+Object.keys(METH).map(k=>`<option value="${k}"${PMT==k?' selected':''}>${METH[k][LANG]}</option>`).join('');
 $('#pmt').hidden=PT!='paid';$('#pcsvT').textContent=t.export;
 const rows=payFiltered(),paid=PT=='paid',who=r=>`<td><div class="a-who"><span class="a-av">${esc(ini(r.name))}</span><div><b>${esc(r.name)}</b><small dir="ltr">${esc(r.phone)}</small></div></div></td>`,
  crs=r=>{const k=kc(r.course);return `<td><span class="a-tag" style="--t:${k.c}">${esc(cname(r.course))}</span>${r.mode&&MODES[r.mode]?`<small>${MODES[r.mode].s[LANG]}</small>`:''}</td>`};
 if(!rows.length){$('#tbl-pay').innerHTML=`<p class="a-empty">${paid?t.payEmpty:t.dueEmpty}</p>`;return}
 if(paid){const tot=rows.reduce((s,r)=>s+payAmt(r),0);
  $('#tbl-pay').innerHTML=`<table><thead><tr>${[t.dateH,t.th[0],t.th[1],t.amount,t.method,''].map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>`+rows.map(r=>`<tr><td>${fmt(r.paid_at||r.created_at)}</td>${who(r)}${crs(r)}<td class="a-amt">${money(payAmt(r))}${r.amount==null?`<small>${t.payEst}</small>`:''}</td><td>${esc((METH[r.pay_method||'cash']||METH.other)[LANG])}</td><td><div class="a-acts"><button class="a-act" type="button" data-pay="${esc(r.id)}" title="${t.payEdit}" aria-label="${t.payEdit}">${ic('edit')}</button></div></td></tr>`).join('')+`<tr class="a-tot"><td colspan="3">${t.totL} · ${rows.length}</td><td class="a-amt">${money(tot)}</td><td colspan="2"></td></tr></tbody></table>`}
 else{const tot=rows.reduce((s,r)=>s+priceOf(r),0),ph=r=>phone(r.phone);
  $('#tbl-pay').innerHTML=`<table><thead><tr>${[t.th[0],t.th[1],t.price,''].map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>`+rows.map(r=>`<tr>${who(r)}${crs(r)}<td class="a-amt">${priceOf(r)?money(priceOf(r)):'—'}</td><td><div class="a-acts"><a class="a-act" href="tel:+${ph(r)}" title="${t.call}" aria-label="${t.call}">${ic('phone')}</a><a class="a-act" href="https://wa.me/${ph(r)}" target="_blank" rel="noopener" title="${t.wa}" aria-label="${t.wa}">${ic('chat')}</a><button class="a-btn a-sm" type="button" data-pay="${esc(r.id)}">${t.payDo}</button></div></td></tr>`).join('')+`<tr class="a-tot"><td colspan="2">${t.totL} · ${rows.length}</td><td class="a-amt">${money(tot)}</td><td></td></tr></tbody></table><p class="a-note a-info" style="margin:14px">${t.payNote}</p>`}}
function openPay(id){const r=ROWS.find(x=>x.id==id);if(!r)return;PAYID=id;const t=tx(),f=$('#pform'),T0=ymd(new Date());
 $('#pdTitle').textContent=r.paid?t.payEdit:t.payDo;$('#pdWho').innerHTML=`<b>${esc(r.name)}</b> · ${esc(cname(r.course))}`;
 $('#pdAmL').textContent=t.amount+' ('+DA().trim()+')';$('#pdMeL').textContent=t.method;$('#pdDaL').textContent=t.payDate;
 f.amount.value=r.paid?payAmt(r)||'':priceOf(r)||'';
 $('#pdMe').innerHTML=Object.keys(METH).map(k=>`<option value="${k}"${(r.pay_method||'cash')==k?' selected':''}>${METH[k][LANG]}</option>`).join('');
 f.date.max=T0;f.date.value=r.paid&&r.paid_at?ymd(r.paid_at):T0;
 $('#pdUndo').hidden=!r.paid;$('#pdUndo').textContent=t.payCancelB;$('#pdCancel').textContent=t.cancel;$('#pdSave').textContent=t.paySave;
 $('#pdlg').showModal();setTimeout(()=>{try{f.amount.focus();f.amount.select()}catch(e){}},50)}
async function savePay(id,patch,msg){const r=ROWS.find(x=>x.id==id);if(!r)return;const old={paid:r.paid,paid_at:r.paid_at,amount:r.amount,pay_method:r.pay_method};Object.assign(r,patch);render();
 if(sb&&!DEMO){const {data,error}=await sb.from('registrations').update(patch).eq('id',id).select();if(error||!data||!data.length){Object.assign(r,old);render();return toast(error?error.message+' — relancez supabase.sql':'Update refused (RLS).',true)}}
 toast(msg)}
$('#pform').onsubmit=async e=>{e.preventDefault();const f=e.target,d=f.date.value,T0=ymd(new Date());
 const at=d==T0?new Date().toISOString():new Date(d+'T12:00:00').toISOString();
 $('#pdlg').close();await savePay(PAYID,{paid:true,amount:Math.max(0,Math.round(+f.amount.value||0)),pay_method:f.method.value,paid_at:at},tx().payDone)};
$('#pdUndo').onclick=async()=>{if(!confirm(tx().payCancelQ))return;$('#pdlg').close();await savePay(PAYID,{paid:false,amount:null,pay_method:null,paid_at:null},tx().payUndone)};
$('#pdClose').onclick=$('#pdCancel').onclick=()=>$('#pdlg').close();
$('#pchips').onclick=e=>{const b=e.target.closest('[data-pt]');if(b){PT=b.dataset.pt;renderPay(tx())}};
$('#pcf').onchange=e=>{PCF=e.target.value;renderPay(tx())};$('#pmf').onchange=e=>{PMF=e.target.value;renderPay(tx())};$('#pmt').onchange=e=>{PMT=e.target.value;renderPay(tx())};
$('#tbl-pay').onclick=e=>{const b=e.target.closest('[data-pay]');if(b)openPay(b.dataset.pay)};
$('#pcsv').onclick=()=>{const q=v=>`"${String(v??'').replace(/"/g,'""')}"`,rows=payFiltered(),paid=PT=='paid';
 const head=paid?['Date','Nom','Téléphone','Formation','Mode','Montant (DA)','Moyen de paiement']:['Date inscription','Nom','Téléphone','Formation','Mode','Prix (DA)'];
 const csv='\ufeff'+head.map(q).join(',')+'\n'+rows.map(r=>(paid?[ymd(r.paid_at||r.created_at),r.name,r.phone,r.course,r.mode&&MODES[r.mode]?MODES[r.mode].fr:'',payAmt(r),(METH[r.pay_method||'cash']||METH.other).fr]:[ymd(r.created_at),r.name,r.phone,r.course,r.mode&&MODES[r.mode]?MODES[r.mode].fr:'',priceOf(r)||'']).map(q).join(',')).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=(paid?'encaissements-':'a-encaisser-')+ymd(new Date())+'.csv';a.click();URL.revokeObjectURL(a.href)};

/* ---------- logo du site ---------- */
const LOGOS=[['logo','logoH','logo-compact.svg?v=3','#fff'],['logo_light','logoF','logo-compact-light.svg?v=3','#0B1F4D'],['logo_hd','logoHD','logo-compact.svg?v=3','#fff'],['logo_bm','logoBM','img/ecole-leadership-boumerdes.png','#fff']];
function logoCard(t){return `<div class="a-card"><h3>${t.logoT}</h3><p class="a-hint">${t.logoHint}</p><div class="a-logos">${LOGOS.map(([k,l,def,bg])=>`<div class="a-logobox"><b>${t[l]}</b><div class="a-logoprev" style="background:${bg}"><img data-lp="${k}" data-def="${def}" src="${esc(SET[k]||def)}" alt=""></div><input type="hidden" name="${k}" value="${esc(SET[k])}"><div class="a-lbtns"><button type="button" class="a-pill" data-lup="${k}">${ic('image')}${t.logoUp}</button><button type="button" class="a-pill" data-lreset="${k}"${SET[k]?'':' hidden'}>${t.logoReset}</button></div></div>`).join('')}</div><input type="file" id="lfile" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden></div>`}
async function logoBlob(f){if(f.type=='image/svg+xml')return f;const bm=await createImageBitmap(f),s=Math.min(1,900/bm.width),cv=document.createElement('canvas');cv.width=Math.round(bm.width*s);cv.height=Math.round(bm.height*s);cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);return new Promise(r=>cv.toBlob(r,'image/png'))}
async function saveLogoKey(k,url){const data={};Object.keys(SET0).forEach(x=>data[x]=x==k?url:String(SET[x]??''));
 if(sb&&!DEMO){const {error}=await sb.from('settings').upsert({id:1,data,updated_at:new Date().toISOString()});if(error)throw error}
 SET={...SET0,...data};const f=$('#setForm'),img=f.querySelector(`[data-lp="${k}"]`),inp=f.querySelector(`input[name="${k}"]`),rs=f.querySelector(`[data-lreset="${k}"]`);
 if(img)img.src=url||img.dataset.def;if(inp)inp.value=url;if(rs)rs.hidden=!url;toast(tx().logoSaved)}
let LK='logo';
$('#setForm').addEventListener('click',e=>{const u=e.target.closest('[data-lup]'),r=e.target.closest('[data-lreset]');
 if(u){LK=u.dataset.lup;$('#lfile').click()}
 else if(r)saveLogoKey(r.dataset.lreset,'').catch(err=>toast(err.message||String(err),true))});
$('#setForm').addEventListener('change',async e=>{if(e.target.id!='lfile')return;const f=e.target.files[0];e.target.value='';if(!f)return;
 if(f.size>5*1024*1024)return toast(tx().logoBig,true);
 try{const b=await logoBlob(f);let url;
  if(sb&&!DEMO){const ext=b.type=='image/svg+xml'?'svg':'png',path=`logo-${Date.now()}-${Math.random().toString(36).slice(2,6)}.${ext}`,up=await sb.storage.from('site-assets').upload(path,b,{contentType:b.type});if(up.error)throw up.error;url=sb.storage.from('site-assets').getPublicUrl(path).data.publicUrl}
  else url=await readURL(b);
  await saveLogoKey(LK,url)}catch(err){toast((err.message||String(err))+(sb&&!DEMO?' — relancez supabase.sql':''),true)}});

/* ---------- navigation ---------- */
function show(v){if(!['dash','reg','pay','crs','set'].includes(v))v='dash';VIEW=v;if(v=='set')renderSet();
 ['dash','reg','pay','crs','set'].forEach(x=>$('#v-'+x).hidden=x!=v);
 document.querySelectorAll('.a-side nav a[data-v]').forEach(a=>a.classList.toggle('on',a.dataset.v==v));
 document.body.classList.remove('menu');$('.a-main').scrollTop=0;$('#title').textContent=tx()[v]}
window.addEventListener('hashchange',()=>show(location.hash.slice(1)));
$('#burger').onclick=()=>document.body.classList.toggle('menu');$('#scrim').onclick=()=>document.body.classList.remove('menu');

/* ---------- actions ---------- */
$('#q').oninput=e=>{Q=e.target.value;if(VIEW!='reg'){location.hash='#reg'}renderReg(tx())};
$('#chips').onclick=e=>{const b=e.target.closest('[data-f]');if(b){F=b.dataset.f;renderReg(tx())}};
$('#cf').onchange=e=>{CF=e.target.value;renderReg(tx())};
$('#mf').onchange=e=>{MF=e.target.value;renderReg(tx())};
$('#pf').onchange=e=>{PF=e.target.value;renderReg(tx())};
async function setStatus(id,s){const r=ROWS.find(r=>r.id==id);if(!r)return;const old=r.status;r.status=s;render();
 if(sb&&!DEMO){const {data,error}=await sb.from('registrations').update({status:s}).eq('id',id).select();if(error||!data||!data.length){r.status=old;render();toast(error?error.message:'Update refused (RLS).',true)}}}
function setPaid(id){openPay(id)}
async function del(id){if(!confirm(tx().del))return;
 if(sb&&!DEMO){const {data,error}=await sb.from('registrations').delete().eq('id',id).select();if(error)return toast(error.message,true);if(!data||!data.length)return toast(tx().noperm,true)}
 ROWS=ROWS.filter(r=>r.id!=id);render();toast(tx().deleted)}
function tblEvents(e){const s=e.target.closest('select[data-id]');if(s&&e.type=='change')return setStatus(s.dataset.id,s.value);
 const pd=e.target.closest('[data-paid]');if(pd&&e.type=='click')return setPaid(pd.dataset.paid);
 const d=e.target.closest('[data-del]');if(d&&e.type=='click')del(d.dataset.del)}
['#tbl-recent','#tbl-all'].forEach(id=>{$(id).addEventListener('change',tblEvents);$(id).addEventListener('click',tblEvents)});
$('#csv').onclick=()=>{const q=v=>`"${String(v??'').replace(/"/g,'""')}"`,rows=filtered();
 const csv='\ufeff'+['Date','Nom','Téléphone','Naissance','E-mail','Formation','Mode','Statut','Encaissé','Montant (DA)','Message'].map(q).join(',')+'\n'+rows.map(r=>[new Date(r.created_at).toISOString().slice(0,10),r.name,r.phone,r.birthdate||'',r.email,r.course,r.mode&&MODES[r.mode]?MODES[r.mode].fr:'',ST[r.status]?ST[r.status].fr:r.status,r.paid?'Oui':'Non',r.paid?payAmt(r):'',r.message].map(q).join(',')).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='inscriptions-'+new Date().toISOString().slice(0,10)+'.csv';a.click();URL.revokeObjectURL(a.href)};
$('#refresh').onclick=async()=>{await load();render()};
$('#lang0').onclick=()=>setLang(LANG=='fr'?'ar':'fr');

/* ---------- Supabase ---------- */
async function load(){if(DEMO){ROWS=demoRows();return}
 const {data,error}=await sb.from('registrations').select('*').order('created_at',{ascending:false});
 if(error)return toast(error.message,true);ROWS=data||[]}
async function enter(session){$('#login').hidden=true;$('#app').hidden=false;
 const mail=session&&session.user&&session.user.email||'Admin';$('#meName').textContent=mail.split('@')[0];$('#meAv').textContent=ini(mail.split('@')[0]);
 if(DEMO){$('#demo').hidden=false;COURSES.forEach(c=>{if(c.price==null)c.price=({info:18000,sec:15000,ges:16000,lan:9000})[c.cat]||12000})}
 else{const c=await sb.from('courses').select('*').order('sort');if(c.data&&c.data.length){COURSES=c.data.map(r=>{const L=LOCAL.find(x=>x.fr==r.fr)||{};return{...r,desc_fr:r.desc_fr||L.desc_fr||null,desc_ar:r.desc_ar||L.desc_ar||null}});DBC=true}
  if(!SUBD){SUBD=true;try{sb.channel('regs').on('postgres_changes',{event:'*',schema:'public',table:'registrations'},async()=>{await load();render()}).subscribe()}catch(e){}}}
 if(!DEMO){try{await SETP}catch(e){}}
 COURSES.forEach((c,i)=>{if(c.id==null&&c._id==null)c._id='l'+i});await load();show(location.hash.slice(1));render()}
$('#loginForm').onsubmit=async e=>{e.preventDefault();$('#lmsg').textContent='';const {data,error}=await sb.auth.signInWithPassword(Object.fromEntries(new FormData(e.target)));
 if(error)$('#lmsg').textContent=error.message;else enter(data.session)};
$('#out').onclick=async e=>{e.preventDefault();if(sb)await sb.auth.signOut();location.href='index.html'};
setLang(LANG);
if(!sb){DEMO=true;enter(null)}
else{sb.auth.getSession().then(({data})=>data.session?enter(data.session):$('#login').hidden=false);
 sb.auth.onAuthStateChange((ev)=>{if(ev=='SIGNED_OUT'){$('#app').hidden=true;$('#login').hidden=false}})}
