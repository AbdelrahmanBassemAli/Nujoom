"use strict";
/* Mission Lab: narrated video panel in Orbits & Space (v26).
   TO SWAP A VIDEO: overwrite lab/media/<name>-en.mp4 (or -ar.mp4) and the matching .jpg poster, then bump VIDEO_V below.
   Add another video by adding one object to VIDEOS. The panel follows the EN / عربي toggle. */
(function(){
const VIDEO_V = "62";
/* Videos and posters are served from the separate nujoom-media Pages site (keeps this repo small). The old local media/ folder was removed from this repo; to self-host again, copy the files back and set MEDIA_BASE="". */
const MEDIA_BASE = "https://abdelrahmanbassemali.github.io/nujoom-media/";
const mu = s => MEDIA_BASE + s.replace(/^media\//,"");
window.njMediaUrl = mu;
/* Kids mode (EN + AR): adult video id -> kids file stem in media/<stem>-kid-<lang>.mp4 */
const KIDV={"vid-kal":"kal","vid-irq":"irq","vid-pid":"pid","vid-can":"can","vid-cam":"cam","vid-tpl":"tpl","vid-lnf":"lnf","vid-prk":"prk","vid-inp":"inp","vid-gio":"gio","vid-fun":"fun","vid-loo":"loo","vid-var":"var","vid-prn":"prn","vid-nlt":"nlt","vid-btn":"btn","vid-pwr":"pwr","vid-mot":"mot","vid-bus":"bus","vid-pwm":"pwm","vid-sig":"sig","vid-brd":"brd","vid-ohm":"ohm","vid-v01":"kv01","vid-v02":"kv02","vid-v03":"kv03","vid-v04":"kv04","vid-v05":"kv05","vid-v06":"kv06","vid-v07":"kv07","vid-v08":"kv08","vid-v09":"kv09","vid-v10":"kv10","vid-c01":"kc01","vid-c02":"kc02","vid-c03":"kc03","vid-c04":"kc04","vid-c05":"kc05","vid-c06":"kc06","vid-c07":"kc07","vid-c08":"kc08","vid-c09":"kc09","vid-mlw":"ka01","vid-npy":"ka02","vid-reg":"ka03","vid-knn":"ka04","vid-ovr":"ka05","vid-net":"ka06","vid-ocv":"ka07","vid-ano":"ka08","vid-leo":"sk01","vid-meo":"sk02","vid-geo":"sk03","vid-sso":"sk04","vid-heo":"sk05","orbvideo":"sk06","vid-orb":"sk07","vid-kep":"sk08","vid-sat":"sk09","vid-adc":"sk10","vid-hoh":"sk11","vid-dop":"sk12","vid-gns":"sk13","vid-rel":"sk14","vid-nav":"sk15","vid-deb":"sk16"};
function isKid(){try{return localStorage.getItem("nj-aud")==="kid"}catch(e){return false}}
/* Remade kids videos (batch 1: k01-k08 Arabic; batch 2: ka04/ka07/sk03/sk14/kal
   Arabic + k01-k08 English; batch 3: ka03/ka05/sk11/sk05/sk07 Arabic +
   ka04/ka07/sk03/sk14/kal English; batch 4: sk08/sk13/sk02/sk12/kv05
   Arabic + ka03/ka05/sk11/sk05/sk07 English; batch 5: kc07/ka01/kv10/ka06/sk09 Arabic + sk08/sk13/sk02/sk12/kv05 English; batch 6: sk04/ka08/sk06/sk01/kc05 Arabic + kc07/ka01/kv10/ka06/sk09 English; batch 7: kc03/kv06/sk16/sk10/kc02 Arabic + sk04/ka08/sk06/sk01/kc05 English; batch 8: sk15/kv04/ka02/kv02/kc09 Arabic + kc03/kv06/sk16/sk10/kc02 English; batch 9: kv08/btn/kc04/var/kc06 Arabic + sk15/kv04/ka02/kv02/kc09 English; scripts/export-kids*.py) are hosted
   in this repo as base64 text (kids-mp4/<stem>-kid-<lang>.mp4.b64 + poster
   .jpg.b64), because the GitHub connector push is UTF-8 only and nujoom-media
   cannot take binary uploads that way. Same fetch+decode-to-Blob pattern as
   reels.js (rlDecodeB64); on any error the player falls back to the
   nujoom-media copy. Kids mode only: adults keep their own videos. */
const KID_B64={ar:{"vid-k01":"k01","vid-k02":"k02","vid-k03":"k03","vid-k04":"k04","vid-k05":"k05","vid-k06":"k06","vid-k07":"k07","vid-k08":"k08","vid-knn":"ka04","vid-ocv":"ka07","vid-geo":"sk03","vid-rel":"sk14","vid-kal":"kal","vid-reg":"ka03","vid-ovr":"ka05","vid-hoh":"sk11","vid-heo":"sk05","vid-orb":"sk07","vid-kep":"sk08","vid-gns":"sk13","vid-meo":"sk02","vid-dop":"sk12","vid-v05":"kv05","vid-c07":"kc07","vid-mlw":"ka01","vid-v10":"kv10","vid-net":"ka06","vid-sat":"sk09","vid-sso":"sk04","vid-ano":"ka08","orbvideo":"sk06","vid-leo":"sk01","vid-c05":"kc05","vid-c03":"kc03","vid-v06":"kv06","vid-deb":"sk16","vid-adc":"sk10","vid-c02":"kc02","vid-nav":"sk15","vid-v04":"kv04","vid-npy":"ka02","vid-v02":"kv02","vid-c09":"kc09","vid-v08":"kv08","vid-btn":"btn","vid-c04":"kc04","vid-var":"var","vid-c06":"kc06"},
 en:{"vid-k01":"k01","vid-k02":"k02","vid-k03":"k03","vid-k04":"k04","vid-k05":"k05","vid-k06":"k06","vid-k07":"k07","vid-k08":"k08","vid-knn":"ka04","vid-ocv":"ka07","vid-geo":"sk03","vid-rel":"sk14","vid-kal":"kal","vid-reg":"ka03","vid-ovr":"ka05","vid-hoh":"sk11","vid-heo":"sk05","vid-orb":"sk07","vid-kep":"sk08","vid-gns":"sk13","vid-meo":"sk02","vid-dop":"sk12","vid-v05":"kv05","vid-c07":"kc07","vid-mlw":"ka01","vid-v10":"kv10","vid-net":"ka06","vid-sat":"sk09","vid-sso":"sk04","vid-ano":"ka08","orbvideo":"sk06","vid-leo":"sk01","vid-c05":"kc05","vid-c03":"kc03","vid-v06":"kv06","vid-deb":"sk16","vid-adc":"sk10","vid-c02":"kc02","vid-nav":"sk15","vid-v04":"kv04","vid-npy":"ka02","vid-v02":"kv02","vid-c09":"kc09"}};
function kidDecodeB64(text,type){
 const t=String(text).replace(/\s+/g,"");
 if(!t||t.length%4)throw new Error("bad base64 length");
 const parts=[],CH=32768;
 for(let o=0;o<t.length;o+=CH){
  const bin=atob(t.slice(o,o+CH)),u=new Uint8Array(bin.length);
  for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);
  parts.push(u);
 }
 return new Blob(parts,{type:type});
}
function kidB64Url(stem,lang,ext,type){
 return fetch("kids-mp4/"+stem+"-kid-"+lang+"."+ext+".b64?v="+VIDEO_V)
  .then(r=>{if(!r.ok)throw new Error("fetch "+r.status);return r.text()})
  .then(text=>URL.createObjectURL(kidDecodeB64(text,type)));
}
const VIDEOS=[
 {id:"vid-r01",area:"rsense",before:"rsRoot",sub:"subVidR01",land:1,
  src:{en:"media/r01-msa-en.mp4",ar:"media/r01-msa-ar.mp4"},
  poster:{en:"media/r01-msa-en.jpg",ar:"media/r01-msa-ar.jpg"},
  title:{en:"Watch: what is remote sensing?",ar:"شاهد: ما هو الاستشعار عن بعد؟"},
  hint:{en:"A short narrated lesson with Najm: What is remote sensing?.",ar:"درس قصير بالشرح الصوتي مع نجم: ما هو الاستشعار عن بعد؟."}},
 {id:"vid-r02",area:"rsense",before:"rsRoot",sub:"subVidR02",land:1,
  src:{en:"media/r02-msa-en.mp4",ar:"media/r02-msa-ar.mp4"},
  poster:{en:"media/r02-msa-en.jpg",ar:"media/r02-msa-ar.jpg"},
  title:{en:"Watch: sensors and platforms",ar:"شاهد: الحساسات والمنصات"},
  hint:{en:"A short narrated lesson with Najm: Sensors and platforms.",ar:"درس قصير بالشرح الصوتي مع نجم: الحساسات والمنصات."}},
 {id:"vid-r03",area:"rsense",before:"rsRoot",sub:"subVidR03",land:1,
  src:{en:"media/r03-msa-en.mp4",ar:"media/r03-msa-ar.mp4"},
  poster:{en:"media/r03-msa-en.jpg",ar:"media/r03-msa-ar.jpg"},
  title:{en:"Watch: the four resolutions",ar:"شاهد: الدقات الأربع"},
  hint:{en:"A short narrated lesson with Najm: The four resolutions.",ar:"درس قصير بالشرح الصوتي مع نجم: الدقات الأربع."}},
 {id:"vid-r04",area:"rsense",before:"rsRoot",sub:"subVidR04",land:1,
  src:{en:"media/r04-msa-en.mp4",ar:"media/r04-msa-ar.mp4"},
  poster:{en:"media/r04-msa-en.jpg",ar:"media/r04-msa-ar.jpg"},
  title:{en:"Watch: bands and false-colour images",ar:"شاهد: النطاقات والألوان الزائفة"},
  hint:{en:"A short narrated lesson with Najm: Bands and false-colour images.",ar:"درس قصير بالشرح الصوتي مع نجم: النطاقات والألوان الزائفة."}},
 {id:"vid-r05",area:"rsense",before:"rsRoot",sub:"subVidR05",land:1,
  src:{en:"media/r05-msa-en.mp4",ar:"media/r05-msa-ar.mp4"},
  poster:{en:"media/r05-msa-en.jpg",ar:"media/r05-msa-ar.jpg"},
  title:{en:"Watch: NDVI and other indices",ar:"شاهد: NDVI ومؤشرات أخرى"},
  hint:{en:"A short narrated lesson with Najm: NDVI and other indices.",ar:"درس قصير بالشرح الصوتي مع نجم: NDVI ومؤشرات أخرى."}},
 {id:"vid-r06",area:"rsense",before:"rsRoot",sub:"subVidR06",land:1,
  src:{en:"media/r06-msa-en.mp4",ar:"media/r06-msa-ar.mp4"},
  poster:{en:"media/r06-msa-en.jpg",ar:"media/r06-msa-ar.jpg"},
  title:{en:"Watch: what remote sensing is used for",ar:"شاهد: استخدامات الاستشعار عن بعد"},
  hint:{en:"A short narrated lesson with Najm: What remote sensing is used for.",ar:"درس قصير بالشرح الصوتي مع نجم: استخدامات الاستشعار عن بعد."}},
 {id:"vid-r07",area:"rsense",before:"rsRoot",sub:"subVidR07",land:1,
  src:{en:"media/r07-msa-en.mp4",ar:"media/r07-msa-ar.mp4"},
  poster:{en:"media/r07-msa-en.jpg",ar:"media/r07-msa-ar.jpg"},
  title:{en:"Watch: getting real satellite data",ar:"شاهد: الحصول على بيانات أقمار حقيقية"},
  hint:{en:"A short narrated lesson with Najm: Getting real satellite data.",ar:"درس قصير بالشرح الصوتي مع نجم: الحصول على بيانات أقمار حقيقية."}},
 {id:"vid-r08",area:"rsense",before:"rsRoot",sub:"subVidR08",land:1,
  src:{en:"media/r08-msa-en.mp4",ar:"media/r08-msa-ar.mp4"},
  poster:{en:"media/r08-msa-en.jpg",ar:"media/r08-msa-ar.jpg"},
  title:{en:"Watch: reading a satellite image",ar:"شاهد: قراءة صورة قمر صناعي"},
  hint:{en:"A short narrated lesson with Najm: Reading a satellite image.",ar:"درس قصير بالشرح الصوتي مع نجم: قراءة صورة قمر صناعي."}},
 {id:"vid-a01",area:"astro",before:"astroRoot",sub:"subVidA01",land:1,
  src:{en:"media/t01-msa-en.mp4",ar:"media/t01-msa-ar.mp4"},
  poster:{en:"media/t01-msa-en.jpg",ar:"media/t01-msa-ar.jpg"},
  title:{en:"Watch: Mapping the night sky",ar:"شاهد: رسم خريطة سماء الليل"},
  hint:{en:"A short narrated lesson with Najm: Mapping the night sky.",ar:"درس قصير بالشرح الصوتي مع نجم: رسم خريطة سماء الليل."}},
 {id:"vid-a02",area:"astro",before:"astroRoot",sub:"subVidA02",land:1,
  src:{en:"media/t02-msa-en.mp4",ar:"media/t02-msa-ar.mp4"},
  poster:{en:"media/t02-msa-en.jpg",ar:"media/t02-msa-ar.jpg"},
  title:{en:"Watch: the Sun, our star",ar:"شاهد: الشمس، نجمنا"},
  hint:{en:"A short narrated lesson with Najm: The Sun, our star.",ar:"درس قصير بالشرح الصوتي مع نجم: الشمس، نجمنا."}},
 {id:"vid-a03",area:"astro",before:"astroRoot",sub:"subVidA03",land:1,
  src:{en:"media/t03-msa-en.mp4",ar:"media/t03-msa-ar.mp4"},
  poster:{en:"media/t03-msa-en.jpg",ar:"media/t03-msa-ar.jpg"},
  title:{en:"Watch: the Moon and eclipses",ar:"شاهد: القمر والكسوف"},
  hint:{en:"A short narrated lesson with Najm: The Moon and eclipses.",ar:"درس قصير بالشرح الصوتي مع نجم: القمر والكسوف."}},
 {id:"vid-a04",area:"astro",before:"astroRoot",sub:"subVidA04",land:1,
  src:{en:"media/t04-msa-en.mp4",ar:"media/t04-msa-ar.mp4"},
  poster:{en:"media/t04-msa-en.jpg",ar:"media/t04-msa-ar.jpg"},
  title:{en:"Watch: the solar system",ar:"شاهد: المجموعة الشمسية"},
  hint:{en:"A short narrated lesson with Najm: The solar system.",ar:"درس قصير بالشرح الصوتي مع نجم: المجموعة الشمسية."}},
 {id:"vid-a05",area:"astro",before:"astroRoot",sub:"subVidA05",land:1,
  src:{en:"media/t05-msa-en.mp4",ar:"media/t05-msa-ar.mp4"},
  poster:{en:"media/t05-msa-en.jpg",ar:"media/t05-msa-ar.jpg"},
  title:{en:"Watch: the lives of stars",ar:"شاهد: حياة النجوم"},
  hint:{en:"A short narrated lesson with Najm: The lives of stars.",ar:"درس قصير بالشرح الصوتي مع نجم: حياة النجوم."}},
 {id:"vid-a06",area:"astro",before:"astroRoot",sub:"subVidA06",land:1,
  src:{en:"media/t06-msa-en.mp4",ar:"media/t06-msa-ar.mp4"},
  poster:{en:"media/t06-msa-en.jpg",ar:"media/t06-msa-ar.jpg"},
  title:{en:"Watch: galaxies",ar:"شاهد: المجرات"},
  hint:{en:"A short narrated lesson with Najm: Galaxies.",ar:"درس قصير بالشرح الصوتي مع نجم: المجرات."}},
 {id:"vid-a07",area:"astro",before:"astroRoot",sub:"subVidA07",land:1,
  src:{en:"media/t07-msa-en.mp4",ar:"media/t07-msa-ar.mp4"},
  poster:{en:"media/t07-msa-en.jpg",ar:"media/t07-msa-ar.jpg"},
  title:{en:"Watch: telescopes",ar:"شاهد: التلسكوبات"},
  hint:{en:"A short narrated lesson with Najm: Telescopes.",ar:"درس قصير بالشرح الصوتي مع نجم: التلسكوبات."}},
 {id:"vid-a08",area:"astro",before:"astroRoot",sub:"subVidA08",land:1,
  src:{en:"media/t08-msa-en.mp4",ar:"media/t08-msa-ar.mp4"},
  poster:{en:"media/t08-msa-en.jpg",ar:"media/t08-msa-ar.jpg"},
  title:{en:"Watch: the expanding universe",ar:"شاهد: الكون المتوسع"},
  hint:{en:"A short narrated lesson with Najm: The expanding universe.",ar:"درس قصير بالشرح الصوتي مع نجم: الكون المتوسع."}},
 {id:"vid-e01",area:"speng",before:"spengRoot",sub:"subVidE01",land:1,
  src:{en:"media/e01-msa-en.mp4",ar:"media/e01-msa-ar.mp4"},
  poster:{en:"media/e01-msa-en.jpg",ar:"media/e01-msa-ar.jpg"},
  title:{en:"Watch: what is space engineering?",ar:"شاهد: ما هي هندسة الفضاء؟"},
  hint:{en:"A short narrated lesson with Najm: What is space engineering?.",ar:"درس قصير بالشرح الصوتي مع نجم: ما هي هندسة الفضاء؟."}},
 {id:"vid-e02",area:"speng",before:"spengRoot",sub:"subVidE02",land:1,
  src:{en:"media/e02-msa-en.mp4",ar:"media/e02-msa-ar.mp4"},
  poster:{en:"media/e02-msa-en.jpg",ar:"media/e02-msa-ar.jpg"},
  title:{en:"Watch: propulsion",ar:"شاهد: الدفع"},
  hint:{en:"A short narrated lesson with Najm: Propulsion.",ar:"درس قصير بالشرح الصوتي مع نجم: الدفع."}},
 {id:"vid-e03",area:"speng",before:"spengRoot",sub:"subVidE03",land:1,
  src:{en:"media/e03-msa-en.mp4",ar:"media/e03-msa-ar.mp4"},
  poster:{en:"media/e03-msa-en.jpg",ar:"media/e03-msa-ar.jpg"},
  title:{en:"Watch: structures and materials",ar:"شاهد: الهياكل والمواد"},
  hint:{en:"A short narrated lesson with Najm: Structures and materials.",ar:"درس قصير بالشرح الصوتي مع نجم: الهياكل والمواد."}},
 {id:"vid-e04",area:"speng",before:"spengRoot",sub:"subVidE04",land:1,
  src:{en:"media/e04-msa-en.mp4",ar:"media/e04-msa-ar.mp4"},
  poster:{en:"media/e04-msa-en.jpg",ar:"media/e04-msa-ar.jpg"},
  title:{en:"Watch: power systems",ar:"شاهد: أنظمة الطاقة"},
  hint:{en:"A short narrated lesson with Najm: Power systems.",ar:"درس قصير بالشرح الصوتي مع نجم: أنظمة الطاقة."}},
 {id:"vid-e05",area:"speng",before:"spengRoot",sub:"subVidE05",land:1,
  src:{en:"media/e05-msa-en.mp4",ar:"media/e05-msa-ar.mp4"},
  poster:{en:"media/e05-msa-en.jpg",ar:"media/e05-msa-ar.jpg"},
  title:{en:"Watch: thermal control",ar:"شاهد: التحكم الحراري"},
  hint:{en:"A short narrated lesson with Najm: Thermal control.",ar:"درس قصير بالشرح الصوتي مع نجم: التحكم الحراري."}},
 {id:"vid-e06",area:"speng",before:"spengRoot",sub:"subVidE06",land:1,
  src:{en:"media/e06-msa-en.mp4",ar:"media/e06-msa-ar.mp4"},
  poster:{en:"media/e06-msa-en.jpg",ar:"media/e06-msa-ar.jpg"},
  title:{en:"Watch: attitude control",ar:"شاهد: التحكم في الاتجاه"},
  hint:{en:"A short narrated lesson with Najm: Attitude control.",ar:"درس قصير بالشرح الصوتي مع نجم: التحكم في الاتجاه."}},
 {id:"vid-e07",area:"speng",before:"spengRoot",sub:"subVidE07",land:1,
  src:{en:"media/e07-msa-en.mp4",ar:"media/e07-msa-ar.mp4"},
  poster:{en:"media/e07-msa-en.jpg",ar:"media/e07-msa-ar.jpg"},
  title:{en:"Watch: communications",ar:"شاهد: الاتصالات"},
  hint:{en:"A short narrated lesson with Najm: Communications.",ar:"درس قصير بالشرح الصوتي مع نجم: الاتصالات."}},
 {id:"vid-e08",area:"speng",before:"spengRoot",sub:"subVidE08",land:1,
  src:{en:"media/e08-msa-en.mp4",ar:"media/e08-msa-ar.mp4"},
  poster:{en:"media/e08-msa-en.jpg",ar:"media/e08-msa-ar.jpg"},
  title:{en:"Watch: from idea to mission",ar:"شاهد: من الفكرة إلى المهمة"},
  hint:{en:"A short narrated lesson with Najm: From idea to mission.",ar:"درس قصير بالشرح الصوتي مع نجم: من الفكرة إلى المهمة."}},
 {id:"vid-u01",area:"uae",before:"uaeRoot",sub:"subVidU01",land:1,
  src:{en:"media/u01-msa-en.mp4",ar:"media/u01-msa-ar.mp4"},
  poster:{en:"media/u01-msa-en.jpg",ar:"media/u01-msa-ar.jpg"},
  title:{en:"Watch: the Hope Probe",ar:"شاهد: مسبار الأمل"},
  hint:{en:"A short narrated lesson with Najm: The Hope Probe.",ar:"درس قصير بالشرح الصوتي مع نجم: مسبار الأمل."}},
 {id:"vid-u02",area:"uae",before:"uaeRoot",sub:"subVidU02",land:1,
  src:{en:"media/u02-msa-en.mp4",ar:"media/u02-msa-ar.mp4"},
  poster:{en:"media/u02-msa-en.jpg",ar:"media/u02-msa-ar.jpg"},
  title:{en:"Watch: the Rashid rovers",ar:"شاهد: مركبتا راشد"},
  hint:{en:"A short narrated lesson with Najm: The Rashid rovers.",ar:"درس قصير بالشرح الصوتي مع نجم: مركبتا راشد."}},
 {id:"vid-u03",area:"uae",before:"uaeRoot",sub:"subVidU03",land:1,
  src:{en:"media/u03-msa-en.mp4",ar:"media/u03-msa-ar.mp4"},
  poster:{en:"media/u03-msa-en.jpg",ar:"media/u03-msa-ar.jpg"},
  title:{en:"Watch: MBRSC satellites",ar:"شاهد: أقمار مركز محمد بن راشد"},
  hint:{en:"A short narrated lesson with Najm: MBRSC satellites.",ar:"درس قصير بالشرح الصوتي مع نجم: أقمار مركز محمد بن راشد."}},
 {id:"vid-u04",area:"uae",before:"uaeRoot",sub:"subVidU04",land:1,
  src:{en:"media/u04-msa-en.mp4",ar:"media/u04-msa-ar.mp4"},
  poster:{en:"media/u04-msa-en.jpg",ar:"media/u04-msa-ar.jpg"},
  title:{en:"Watch: the Space Agency and Strategy 2031",ar:"شاهد: وكالة الفضاء والاستراتيجية 2031"},
  hint:{en:"A short narrated lesson with Najm: The Space Agency and Strategy 2031.",ar:"درس قصير بالشرح الصوتي مع نجم: وكالة الفضاء والاستراتيجية 2031."}},
 {id:"vid-u05",area:"uae",before:"uaeRoot",sub:"subVidU05",land:1,
  src:{en:"media/u05-msa-en.mp4",ar:"media/u05-msa-ar.mp4"},
  poster:{en:"media/u05-msa-en.jpg",ar:"media/u05-msa-ar.jpg"},
  title:{en:"Watch: Emirati astronauts",ar:"شاهد: رواد الفضاء الإماراتيون"},
  hint:{en:"A short narrated lesson with Najm: Emirati astronauts.",ar:"درس قصير بالشرح الصوتي مع نجم: رواد الفضاء الإماراتيون."}},
 {id:"vid-u06",area:"uae",before:"uaeRoot",sub:"subVidU06",land:1,
  src:{en:"media/u06-msa-en.mp4",ar:"media/u06-msa-ar.mp4"},
  poster:{en:"media/u06-msa-en.jpg",ar:"media/u06-msa-ar.jpg"},
  title:{en:"Watch: the space economy",ar:"شاهد: اقتصاد الفضاء"},
  hint:{en:"A short narrated lesson with Najm: The space economy.",ar:"درس قصير بالشرح الصوتي مع نجم: اقتصاد الفضاء."}},
 {id:"vid-u07",area:"uae",before:"uaeRoot",sub:"subVidU07",land:1,
  src:{en:"media/u07-msa-en.mp4",ar:"media/u07-msa-ar.mp4"},
  poster:{en:"media/u07-msa-en.jpg",ar:"media/u07-msa-ar.jpg"},
  title:{en:"Watch: the Asteroid Belt mission",ar:"شاهد: مهمة حزام الكويكبات"},
  hint:{en:"A short narrated lesson with Najm: The Asteroid Belt mission.",ar:"درس قصير بالشرح الصوتي مع نجم: مهمة حزام الكويكبات."}},
 {id:"vid-u08",area:"uae",before:"uaeRoot",sub:"subVidU08",land:1,
  src:{en:"media/u08-msa-en.mp4",ar:"media/u08-msa-ar.mp4"},
  poster:{en:"media/u08-msa-en.jpg",ar:"media/u08-msa-ar.jpg"},
  title:{en:"Watch: the Emirates and the Moon",ar:"شاهد: الإمارات والقمر"},
  hint:{en:"A short narrated lesson with Najm: The Emirates and the Moon.",ar:"درس قصير بالشرح الصوتي مع نجم: الإمارات والقمر."}},
 {id:"orbvideo",area:"space",before:"orbits",sub:"subVideo",land:1,
  src:{en:"media/s06-msa-en.mp4",ar:"media/s06-msa-ar.mp4"},
  poster:{en:"media/s06-msa-en.jpg",ar:"media/s06-msa-ar.jpg"},
  title:{en:"Watch: the six orbital elements",ar:"شاهد: العناصر المدارية الستة"},
  hint:{en:"A short narrated lesson with Najm: The six orbital elements.",ar:"درس قصير بالشرح الصوتي مع نجم: العناصر المدارية الستة."}},
 {id:"vid-leo",area:"space",before:"orbits",sub:"subVidLeo",land:1,
  src:{en:"media/s01-msa-en.mp4",ar:"media/s01-msa-ar.mp4"},
  poster:{en:"media/s01-msa-en.jpg",ar:"media/s01-msa-ar.jpg"},
  title:{en:"Watch: low Earth orbit (LEO)",ar:"شاهد: المدار الأرضي المنخفض LEO"},
  hint:{en:"A short narrated lesson with Najm: Low Earth orbit (LEO).",ar:"درس قصير بالشرح الصوتي مع نجم: المدار الأرضي المنخفض LEO."}},
 {id:"vid-meo",area:"space",before:"orbits",sub:"subVidMeo",land:1,
  src:{en:"media/s02-msa-en.mp4",ar:"media/s02-msa-ar.mp4"},
  poster:{en:"media/s02-msa-en.jpg",ar:"media/s02-msa-ar.jpg"},
  title:{en:"Watch: medium Earth orbit (MEO)",ar:"شاهد: المدار الأرضي المتوسط MEO"},
  hint:{en:"A short narrated lesson with Najm: Medium Earth orbit (MEO).",ar:"درس قصير بالشرح الصوتي مع نجم: المدار الأرضي المتوسط MEO."}},
 {id:"vid-geo",area:"space",before:"orbits",sub:"subVidGeo",land:1,
  src:{en:"media/s03-msa-en.mp4",ar:"media/s03-msa-ar.mp4"},
  poster:{en:"media/s03-msa-en.jpg",ar:"media/s03-msa-ar.jpg"},
  title:{en:"Watch: geostationary orbit (GEO)",ar:"شاهد: المدار الثابت GEO"},
  hint:{en:"A short narrated lesson with Najm: Geostationary orbit (GEO).",ar:"درس قصير بالشرح الصوتي مع نجم: المدار الثابت GEO."}},
 {id:"vid-sso",area:"space",before:"orbits",sub:"subVidSso",land:1,
  src:{en:"media/s04-msa-en.mp4",ar:"media/s04-msa-ar.mp4"},
  poster:{en:"media/s04-msa-en.jpg",ar:"media/s04-msa-ar.jpg"},
  title:{en:"Watch: SSO, the sun-synchronous orbit",ar:"شاهد: SSO ، المدار المتزامن مع الشمس"},
  hint:{en:"A short narrated lesson with Najm: SSO, the sun-synchronous orbit.",ar:"درس قصير بالشرح الصوتي مع نجم: SSO ، المدار المتزامن مع الشمس."}},
 {id:"vid-heo",area:"space",before:"orbits",sub:"subVidHeo",land:1,
  src:{en:"media/s05-msa-en.mp4",ar:"media/s05-msa-ar.mp4"},
  poster:{en:"media/s05-msa-en.jpg",ar:"media/s05-msa-ar.jpg"},
  title:{en:"Watch: HEO, the Molniya orbit",ar:"شاهد: HEO ، مدار مولنيا"},
  hint:{en:"A short narrated lesson with Najm: HEO, the Molniya orbit.",ar:"درس قصير بالشرح الصوتي مع نجم: HEO ، مدار مولنيا."}},
 {id:"vid-orb",area:"space",before:"orbits",sub:"subVidOrb",land:1,
  src:{en:"media/s07-msa-en.mp4",ar:"media/s07-msa-ar.mp4"},
  poster:{en:"media/s07-msa-en.jpg",ar:"media/s07-msa-ar.jpg"},
  title:{en:"Watch: what is an orbit?",ar:"شاهد: ما هو المدار؟"},
  hint:{en:"A short narrated lesson with Najm: What is an orbit?.",ar:"درس قصير بالشرح الصوتي مع نجم: ما هو المدار؟."}},
 {id:"vid-kep",area:"space",before:"orbits",sub:"subVidKep",land:1,
  src:{en:"media/s08-msa-en.mp4",ar:"media/s08-msa-ar.mp4"},
  poster:{en:"media/s08-msa-en.jpg",ar:"media/s08-msa-ar.jpg"},
  title:{en:"Watch: Kepler's three laws",ar:"شاهد: قوانين كبلر الثلاثة"},
  hint:{en:"A short narrated lesson with Najm: Kepler's three laws.",ar:"درس قصير بالشرح الصوتي مع نجم: قوانين كبلر الثلاثة."}},
 {id:"vid-sat",area:"space",before:"orbits",sub:"subVidSat",land:1,
  src:{en:"media/s09-msa-en.mp4",ar:"media/s09-msa-ar.mp4"},
  poster:{en:"media/s09-msa-en.jpg",ar:"media/s09-msa-ar.jpg"},
  title:{en:"Watch: anatomy of a satellite",ar:"شاهد: تشريح القمر الصناعي"},
  hint:{en:"A short narrated lesson with Najm: Anatomy of a satellite.",ar:"درس قصير بالشرح الصوتي مع نجم: تشريح القمر الصناعي."}},
 {id:"vid-adc",area:"space",before:"orbits",sub:"subVidAdc",land:1,
  src:{en:"media/s10-msa-en.mp4",ar:"media/s10-msa-ar.mp4"},
  poster:{en:"media/s10-msa-en.jpg",ar:"media/s10-msa-ar.jpg"},
  title:{en:"Watch: attitude control (ADCS)",ar:"شاهد: التحكم في الاتجاه (ADCS)"},
  hint:{en:"A short narrated lesson with Najm: Attitude control (ADCS).",ar:"درس قصير بالشرح الصوتي مع نجم: التحكم في الاتجاه (ADCS)."}},
 {id:"vid-hoh",area:"space",before:"orbits",sub:"subVidHoh",land:1,
  src:{en:"media/s11-msa-en.mp4",ar:"media/s11-msa-ar.mp4"},
  poster:{en:"media/s11-msa-en.jpg",ar:"media/s11-msa-ar.jpg"},
  title:{en:"Watch: Hohmann transfer and delta-v",ar:"شاهد: انتقال هومان ودلتا-في"},
  hint:{en:"A short narrated lesson with Najm: Hohmann transfer and delta-v.",ar:"درس قصير بالشرح الصوتي مع نجم: انتقال هومان ودلتا-في."}},
 {id:"vid-dop",area:"space",before:"orbits",sub:"subVidDop",land:1,
  src:{en:"media/s12-msa-en.mp4",ar:"media/s12-msa-ar.mp4"},
  poster:{en:"media/s12-msa-en.jpg",ar:"media/s12-msa-ar.jpg"},
  title:{en:"Watch: ground stations and Doppler",ar:"شاهد: المحطات الأرضية ودوبلر"},
  hint:{en:"A short narrated lesson with Najm: Ground stations and Doppler.",ar:"درس قصير بالشرح الصوتي مع نجم: المحطات الأرضية ودوبلر."}},
 {id:"vid-gns",area:"space",before:"orbits",sub:"subVidGns",land:1,
  src:{en:"media/s13-msa-en.mp4",ar:"media/s13-msa-ar.mp4"},
  poster:{en:"media/s13-msa-en.jpg",ar:"media/s13-msa-ar.jpg"},
  title:{en:"Watch: GNSS constellations and accuracy",ar:"شاهد: كوكبات الملاحة والدقة"},
  hint:{en:"A short narrated lesson with Najm: GNSS constellations and accuracy.",ar:"درس قصير بالشرح الصوتي مع نجم: كوكبات الملاحة والدقة."}},
 {id:"vid-rel",area:"space",before:"orbits",sub:"subVidRel",land:1,
  src:{en:"media/s14-msa-en.mp4",ar:"media/s14-msa-ar.mp4"},
  poster:{en:"media/s14-msa-en.jpg",ar:"media/s14-msa-ar.jpg"},
  title:{en:"Watch: relativity inside your phone",ar:"شاهد: النسبية داخل هاتفك"},
  hint:{en:"A short narrated lesson with Najm: Relativity inside your phone.",ar:"درس قصير بالشرح الصوتي مع نجم: النسبية داخل هاتفك."}},
 {id:"vid-nav",area:"space",before:"orbits",sub:"subVidNav",land:1,
  src:{en:"media/s15-msa-en.mp4",ar:"media/s15-msa-ar.mp4"},
  poster:{en:"media/s15-msa-en.jpg",ar:"media/s15-msa-ar.jpg"},
  title:{en:"Watch: navigation for robots and spacecraft",ar:"شاهد: الملاحة للروبوتات والفضاء"},
  hint:{en:"A short narrated lesson with Najm: Navigation for robots and spacecraft.",ar:"درس قصير بالشرح الصوتي مع نجم: الملاحة للروبوتات والفضاء."}},
 {id:"vid-deb",area:"space",before:"orbits",sub:"subVidDeb",land:1,
  src:{en:"media/s16-msa-en.mp4",ar:"media/s16-msa-ar.mp4"},
  poster:{en:"media/s16-msa-en.jpg",ar:"media/s16-msa-ar.jpg"},
  title:{en:"Watch: space debris and safety",ar:"شاهد: حطام الفضاء والأمان"},
  hint:{en:"A short narrated lesson with Najm: Space debris and safety.",ar:"درس قصير بالشرح الصوتي مع نجم: حطام الفضاء والأمان."}},
 {id:"vid-robotintro",area:"robotics",before:"elec",sub:"subVidRobotIntro",land:1,kidsOnly:1,localMedia:1,
  src:{en:"robotintro-kid-en.mp4",ar:"robotintro-kid-ar.mp4"},
  poster:{en:"robotintro-kid-en.jpg",ar:"robotintro-kid-ar.jpg"},
  title:{en:"Watch: What is a robot?",ar:"شاهد: ما هو الروبوت؟"},
  hint:{en:"Start here. Meet a robot vacuum and see how it gets around a chair.",ar:"ابدأ من هنا. تعرّف على المكنسة الروبوتية واكتشف كيف تلتف حول الكرسي."},
  recap:{en:["A robot is a machine people build to do a job. Robots can clean a room, move boxes or explore Mars.","A sensor notices the chair. The robot follows its instructions: stop and turn. Its motors move the wheels.","What tells the vacuum that a chair is in the way?","Its sensor notices the chair. Its program tells it what to do next."],ar:["الروبوت آلة يصنعها الناس لتؤدي مهمة. قد ينظّف الغرفة أو ينقل الصناديق أو يستكشف المريخ.","يلاحظ الحساس الكرسي. تتبع المكنسة تعليماتها: توقّفي وغيّري الاتجاه. وتحرّك المحركات العجلات.","كيف عرفت المكنسة أن هناك كرسياً أمامها؟","لاحظ الحساس الكرسي. وتحدد تعليمات المكنسة ما تفعله بعد ذلك."]}},
 {id:"vid-ohm",area:"robotics",before:"elec",sub:"subVidOhm",land:1,
  src:{en:"media/ohm-msa-en.mp4",ar:"media/ohm-msa-ar.mp4"},
  poster:{en:"media/ohm-msa-en.jpg",ar:"media/ohm-msa-ar.jpg"},
  title:{en:"Watch: Ohm's law and resistors",ar:"شاهد: قانون أوم والمقاومات"},
  hint:{en:"Narrated lesson: voltage pushes, current flows, resistance holds it back, and one line of arithmetic keeps your LED alive.",ar:"درس بالشرح الصوتي: الجهد يدفع، والتيار يجري، والمقاومة تعيقه، وسطر حسابي واحد يُبقي الـ LED سليمًا."}},
 {id:"vid-brd",area:"robotics",before:"elec",sub:"subVidBrd",land:1,
  src:{en:"media/brd-msa-en.mp4",ar:"media/brd-msa-ar.mp4"},
  poster:{en:"media/brd-msa-en.jpg",ar:"media/brd-msa-ar.jpg"},
  title:{en:"Watch: breadboard basics",ar:"شاهد: أساسيات البريدبورد"},
  hint:{en:"Narrated lesson: power rails, columns of five, the gap in the middle, and one shared ground, no soldering.",ar:"درس بالشرح الصوتي: سكك الكهربا، أعمدة من خمسة، الفاصل في النص، وأرضي واحد مشترك، من غير لحام."}},
 {id:"vid-sig",area:"robotics",before:"elec",sub:"subVidSig",land:1,
  src:{en:"media/sig-msa-en.mp4",ar:"media/sig-msa-ar.mp4"},
  poster:{en:"media/sig-msa-en.jpg",ar:"media/sig-msa-ar.jpg"},
  title:{en:"Watch: digital vs analog signals",ar:"شاهد: الإشارات الرقمية والتناظرية"},
  hint:{en:"Narrated lesson: two states or a whole range, the Uno's ten-bit ADC, and why the Pi needs an MCP3008.",ar:"درس بالشرح الصوتي: حالتان أو مدى كامل، ومحوّل ADC في الأونو، ولماذا يحتاج الباي إلى MCP3008."}},
 {id:"vid-pwm",area:"robotics",before:"elec",sub:"subVidPwm",land:1,
  src:{en:"media/pwm-msa-en.mp4",ar:"media/pwm-msa-ar.mp4"},
  poster:{en:"media/pwm-msa-en.jpg",ar:"media/pwm-msa-ar.jpg"},
  title:{en:"Watch: PWM and duty cycle",ar:"شاهد: الـ PWM ونسبة التشغيل"},
  hint:{en:"Narrated lesson: flip a pin fast, set the duty cycle, and a digital pin pretends to be analog, for LEDs, motors and servos.",ar:"درس بالشرح الصوتي: بدّل الطرف بسرعة، واضبط نسبة التشغيل، فيبدو الطرف الرقمي كأنه تناظري، للـ LED والمحركات والسيرفو."}},
 {id:"vid-bus",area:"robotics",before:"elec",sub:"subVidBus",land:1,
  src:{en:"media/bus-msa-en.mp4",ar:"media/bus-msa-ar.mp4"},
  poster:{en:"media/bus-msa-en.jpg",ar:"media/bus-msa-ar.jpg"},
  title:{en:"Watch: UART, I2C and SPI",ar:"شاهد: UART وI2C و SPI"},
  hint:{en:"Narrated lesson: UART for one module, I2C for many sensors, SPI for speed, and how to find every sensor's address.",ar:"درس بالشرح الصوتي: UART لوحدة واحدة، وI2C لحساسات كثيرة، و SPI للسرعة، وكيف تعرف عنوان كل حساس."}},
 {id:"vid-mot",area:"robotics",before:"elec",sub:"subVidMot",land:1,
  src:{en:"media/mot-msa-en.mp4",ar:"media/mot-msa-ar.mp4"},
  poster:{en:"media/mot-msa-en.jpg",ar:"media/mot-msa-ar.jpg"},
  title:{en:"Watch: motors and drivers",ar:"شاهد: الموتورات والـ Drivers"},
  hint:{en:"Narrated lesson: why a pin must never drive a motor, transistors and H-bridges, the flyback diode, and shared grounds.",ar:"درس بالشرح الصوتي: لماذا لا يجوز للطرف أن يشغّل محركًا مباشرة، الترانزستور والـH-bridge ، الدايود، والأرضي المشترك."}},
 {id:"vid-pwr",area:"robotics",before:"elec",sub:"subVidPwr",land:1,
  src:{en:"media/pwr-msa-en.mp4",ar:"media/pwr-msa-ar.mp4"},
  poster:{en:"media/pwr-msa-en.jpg",ar:"media/pwr-msa-ar.jpg"},
  title:{en:"Watch: power and safety rules",ar:"شاهد: قواعد الكهرباء والأمان"},
  hint:{en:"Narrated lesson: five small rules before power-up, right voltage, right polarity, no shorts, power off to rewire, and a solid supply.",ar:"درس بالشرح الصوتي: خمس قواعد صغيرة قبل التشغيل: فولت صح، قطبية صح، ممنوع الماس، افصل قبل التغيير، وشاحن محترم."}},
 {id:"vid-btn",area:"robotics",before:"elec",sub:"subVidBtn",land:1,
  src:{en:"media/btn-msa-en.mp4",ar:"media/btn-msa-ar.mp4"},
  poster:{en:"media/btn-msa-en.jpg",ar:"media/btn-msa-ar.jpg"},
  title:{en:"Watch: buttons, pull-ups and debounce",ar:"شاهد: الأزرار والـ pull-up والـ debounce"},
  hint:{en:"Narrated lesson: floating pins, pull-up resistors, why pressed reads low, and debouncing the bounce.",ar:"درس بالشرح الصوتي: الطرف العائم، ومقاومة الـ pull-up ، ولماذا يعني المضغوط قيمة منخفضة، وكيف تعالج الارتداد debounce."}},
 {id:"vid-nlt",area:"robotics",before:"elec",sub:"subVidNlt",land:1,
  src:{en:"media/nlt-msa-en.mp4",ar:"media/nlt-msa-ar.mp4"},
  poster:{en:"media/nlt-msa-en.jpg",ar:"media/nlt-msa-ar.jpg"},
  title:{en:"Watch: build a night light",ar:"شاهد: ابنِ أباجورة بالحساس"},
  hint:{en:"Narrated project: an LDR night light, a voltage divider for sensing, a PWM pin for dimming, and three lines of code.",ar:"مشروع بالشرح الصوتي: أباجورة بالـ LDR ، مقسّم جهد للإحساس، وطرف PWM للتعتيم، وتلات سطور كود."}},
 {id:"vid-prn",area:"robotics",before:"python",sub:"subVidPrn",land:1,
  src:{en:"media/prn-msa-en.mp4",ar:"media/prn-msa-ar.mp4"},
  poster:{en:"media/prn-msa-en.jpg",ar:"media/prn-msa-ar.jpg"},
  title:{en:"Watch: your first Python program",ar:"شاهد: أول برنامج بايثون لك"},
  hint:{en:"Narrated lesson: what a program is, the print function, strings in quotes, and running your first line.",ar:"درس بالشرح الصوتي: ما هو البرنامج، ودالة print ، والنصوص بين علامات التنصيص، وتشغيل أول سطر."}},
 {id:"vid-var",area:"robotics",before:"python",sub:"subVidVar",land:1,
  src:{en:"media/var-msa-en.mp4",ar:"media/var-msa-ar.mp4"},
  poster:{en:"media/var-msa-en.jpg",ar:"media/var-msa-ar.jpg"},
  title:{en:"Watch: variables and naming",ar:"شاهد: المتغيرات والتسمية"},
  hint:{en:"Narrated lesson: variables as named boxes, assignment, types (string, int, float, bool), and naming rules.",ar:"درس بالشرح الصوتي: المتغيرات كعلب لها أسماء، الإسناد، الأنواع string و int و float و bool ، وقواعد التسمية."}},
 {id:"vid-loo",area:"robotics",before:"python",sub:"subVidLoo",land:1,
  src:{en:"media/loo-msa-en.mp4",ar:"media/loo-msa-ar.mp4"},
  poster:{en:"media/loo-msa-en.jpg",ar:"media/loo-msa-ar.jpg"},
  title:{en:"Watch: loops, for and while",ar:"شاهد: الحلقات for و while"},
  hint:{en:"Narrated lesson: repeating with for and range, looping with while, and avoiding infinite loops.",ar:"درس بالشرح الصوتي: التكرار بـ for و range ، الحلقات بـ while ، وكيف تتجنب الحلقة اللانهائية."}},
 {id:"vid-fun",area:"robotics",before:"python",sub:"subVidFun",land:1,
  src:{en:"media/fun-msa-en.mp4",ar:"media/fun-msa-ar.mp4"},
  poster:{en:"media/fun-msa-en.jpg",ar:"media/fun-msa-ar.jpg"},
  title:{en:"Watch: functions, your own commands",ar:"شاهد: الدوال، أوامر من صنعك"},
  hint:{en:"Narrated lesson: def builds a function, arguments feed it data, and return hands back a result.",ar:"درس بالشرح الصوتي: def تبني دالة، والمدخلات تغذّيها بالبيانات، و return ترجع النتيجة."}},
 {id:"vid-gio",area:"robotics",before:"python",sub:"subVidGio",land:1,
  src:{en:"media/gio-msa-en.mp4",ar:"media/gio-msa-ar.mp4"},
  poster:{en:"media/gio-msa-en.jpg",ar:"media/gio-msa-ar.jpg"},
  title:{en:"Watch: GPIO, blink an LED on the Pi",ar:"شاهد: GPIO ، ومّض LED على الباي"},
  hint:{en:"Narrated lesson: gpiozero turns pins into Python objects, and an LED on GPIO17 blinks in two lines.",ar:"درس بالشرح الصوتي: gpiozero تحوّل الأطراف إلى كائنات بايثون، و LED على GPIO17 يومض بسطرين."}},
 {id:"vid-inp",area:"robotics",before:"python",sub:"subVidInp",land:1,
  src:{en:"media/inp-msa-en.mp4",ar:"media/inp-msa-ar.mp4"},
  poster:{en:"media/inp-msa-en.jpg",ar:"media/inp-msa-ar.jpg"},
  title:{en:"Watch: button input, reading the world",ar:"شاهد: مدخل الزر، قراءة العالم"},
  hint:{en:"Narrated lesson: a Button object reads a pin and runs your function when pressed, no loop needed.",ar:"درس بالشرح الصوتي: كائن Button يقرأ الطرف وينفّذ الدالة عند الضغط، دون حلقة."}},
 {id:"vid-mlw",area:"ai",before:"aiLessonsPanel",sub:"subVidMlw",land:1,
  src:{en:"media/a01-msa-en.mp4",ar:"media/a01-msa-ar.mp4"},
  poster:{en:"media/a01-msa-en.jpg",ar:"media/a01-msa-ar.jpg"},
  title:{en:"Watch: what is machine learning?",ar:"شاهد: ما هو تعلّم الآلة؟"},
  hint:{en:"A short narrated lesson with Najm: What is machine learning?.",ar:"درس قصير بالشرح الصوتي مع نجم: ما هو تعلّم الآلة؟."}},
 {id:"vid-npy",area:"ai",before:"aiLessonsPanel",sub:"subVidNpy",land:1,
  src:{en:"media/a02-msa-en.mp4",ar:"media/a02-msa-ar.mp4"},
  poster:{en:"media/a02-msa-en.jpg",ar:"media/a02-msa-ar.jpg"},
  title:{en:"Watch: data with NumPy",ar:"شاهد: البيانات مع NumPy"},
  hint:{en:"A short narrated lesson with Najm: Data with NumPy.",ar:"درس قصير بالشرح الصوتي مع نجم: البيانات مع NumPy."}},
 {id:"vid-reg",area:"ai",before:"aiLessonsPanel",sub:"subVidReg",land:1,
  src:{en:"media/a03-msa-en.mp4",ar:"media/a03-msa-ar.mp4"},
  poster:{en:"media/a03-msa-en.jpg",ar:"media/a03-msa-ar.jpg"},
  title:{en:"Watch: your first model, linear regression",ar:"شاهد: أول نموذج لك، الانحدار الخطي"},
  hint:{en:"A short narrated lesson with Najm: Your first model, linear regression.",ar:"درس قصير بالشرح الصوتي مع نجم: أول نموذج لك، الانحدار الخطي."}},
 {id:"vid-knn",area:"ai",before:"aiLessonsPanel",sub:"subVidKnn",land:1,
  src:{en:"media/a04-msa-en.mp4",ar:"media/a04-msa-ar.mp4"},
  poster:{en:"media/a04-msa-en.jpg",ar:"media/a04-msa-ar.jpg"},
  title:{en:"Watch: k-nearest neighbors",ar:"شاهد: أقرب الجيران"},
  hint:{en:"A short narrated lesson with Najm: K-nearest neighbors.",ar:"درس قصير بالشرح الصوتي مع نجم: أقرب الجيران."}},
 {id:"vid-ovr",area:"ai",before:"aiLessonsPanel",sub:"subVidOvr",land:1,
  src:{en:"media/a05-msa-en.mp4",ar:"media/a05-msa-ar.mp4"},
  poster:{en:"media/a05-msa-en.jpg",ar:"media/a05-msa-ar.jpg"},
  title:{en:"Watch: overfitting, when memorizing fails",ar:"شاهد: فرط التلاؤم، عندما يفشل الحفظ"},
  hint:{en:"A short narrated lesson with Najm: Overfitting, when memorizing fails.",ar:"درس قصير بالشرح الصوتي مع نجم: فرط التلاؤم، عندما يفشل الحفظ."}},
 {id:"vid-net",area:"ai",before:"aiLessonsPanel",sub:"subVidNet",land:1,
  src:{en:"media/a06-msa-en.mp4",ar:"media/a06-msa-ar.mp4"},
  poster:{en:"media/a06-msa-en.jpg",ar:"media/a06-msa-ar.jpg"},
  title:{en:"Watch: a tiny neural network",ar:"شاهد: شبكة عصبية صغيرة"},
  hint:{en:"A short narrated lesson with Najm: A tiny neural network.",ar:"درس قصير بالشرح الصوتي مع نجم: شبكة عصبية صغيرة."}},
 {id:"vid-ocv",area:"ai",before:"aiLessonsPanel",sub:"subVidOcv",land:1,
  src:{en:"media/a07-msa-en.mp4",ar:"media/a07-msa-ar.mp4"},
  poster:{en:"media/a07-msa-en.jpg",ar:"media/a07-msa-ar.jpg"},
  title:{en:"Watch: seeing with OpenCV",ar:"شاهد: الرؤية بـ OpenCV"},
  hint:{en:"A short narrated lesson with Najm: Seeing with OpenCV.",ar:"درس قصير بالشرح الصوتي مع نجم: الرؤية بـ OpenCV."}},
 {id:"vid-ano",area:"ai",before:"aiLessonsPanel",sub:"subVidAno",land:1,
  src:{en:"media/a08-msa-en.mp4",ar:"media/a08-msa-ar.mp4"},
  poster:{en:"media/a08-msa-en.jpg",ar:"media/a08-msa-ar.jpg"},
  title:{en:"Watch: spot a bad sensor reading",ar:"شاهد: اكتشف قراءة حساس خاطئة"},
  hint:{en:"A short narrated lesson with Najm: Spot a bad sensor reading.",ar:"درس قصير بالشرح الصوتي مع نجم: اكتشف قراءة حساس خاطئة."}},
 {id:"vid-prk",area:"robotics",before:"projects",sub:"subVidPrk",land:1,
  src:{en:"media/prk-msa-en.mp4",ar:"media/prk-msa-ar.mp4"},
  poster:{en:"media/prk-msa-en.jpg",ar:"media/prk-msa-ar.jpg"},
  title:{en:"Watch: parking sensor with ultrasonic",ar:"شاهد: حساس الركن بالموجات فوق الصوتية"},
  hint:{en:"Narrated short: the HC-SR04 sends a ping, times the echo, and distance = time x speed of sound / 2.",ar:"درس صوتي قصير: الحساس يرسل نبضة ويقيس زمن عودتها، والمسافة = الزمن × سرعة الصوت ÷ 2."}},
 {id:"vid-lnf",area:"robotics",before:"projects",sub:"subVidLnf",land:1,
  src:{en:"media/lnf-msa-en.mp4",ar:"media/lnf-msa-ar.mp4"},
  poster:{en:"media/lnf-msa-en.jpg",ar:"media/lnf-msa-ar.jpg"},
  title:{en:"Watch: line-following robot",ar:"شاهد: روبوت يتتبع الخط"},
  hint:{en:"Narrated short: two IR sensors read the line - left, right, or straight - a fresh decision dozens of times a second.",ar:"درس صوتي قصير: حساسان يقرآن الخط: يسار أو يمين أو مستقيم، قرار جديد عشرات المرات في الثانية."}},
 {id:"vid-tpl",area:"robotics",before:"projects",sub:"subVidTpl",land:1,
  src:{en:"media/tpl-msa-en.mp4",ar:"media/tpl-msa-ar.mp4"},
  poster:{en:"media/tpl-msa-en.jpg",ar:"media/tpl-msa-ar.jpg"},
  title:{en:"Watch: Pi temperature logger",ar:"شاهد: مسجل الحرارة بالباي"},
  hint:{en:"Narrated short: the Pi reads the sensor and appends time, temperature and humidity as a new line in a file, every time.",ar:"درس صوتي قصير: الباي يقرأ الحساس ويسطر الوقت والحرارة والرطوبة في ملف، في كل مرة."}},
 {id:"vid-cam",area:"robotics",before:"projects",sub:"subVidCam",land:1,
  src:{en:"media/cam-msa-en.mp4",ar:"media/cam-msa-ar.mp4"},
  poster:{en:"media/cam-msa-en.jpg",ar:"media/cam-msa-ar.jpg"},
  title:{en:"Watch: Pi camera alarm",ar:"شاهد: إنذار الكاميرا بالباي"},
  hint:{en:"Narrated short: compare the frames and count the changed points; too many? Something moved - save a photo and raise the alarm.",ar:"درس صوتي قصير: قارن الإطارات وعُدّ النقاط المتغيرة؛ تغيرت كثيرًا؟ شيء تحرك: احفظ صورة وأطلق الإنذار."}},
 {id:"vid-can",area:"robotics",before:"projects",sub:"subVidCan",land:1,
  src:{en:"media/can-msa-en.mp4",ar:"media/can-msa-ar.mp4"},
  poster:{en:"media/can-msa-en.jpg",ar:"media/can-msa-ar.jpg"},
  title:{en:"Watch: CanSat telemetry",ar:"شاهد: قمر في علبة (CanSat)"},
  hint:{en:"Narrated short: pressure, temperature and acceleration; the Arduino reads them every second and sends a data packet to the ground.",ar:"درس صوتي قصير: ضغط وحرارة وتسارع؛ الأردوينو يقرؤها كل ثانية ويرسل حزمة بيانات إلى الأرض."}},
 {id:"vid-pid",area:"robotics",before:"projects",sub:"subVidPid",land:1,
  src:{en:"media/pid-msa-en.mp4",ar:"media/pid-msa-ar.mp4"},
  poster:{en:"media/pid-msa-en.jpg",ar:"media/pid-msa-ar.jpg"},
  title:{en:"Watch: PID control",ar:"شاهد: التحكم PID"},
  hint:{en:"Narrated short: P pushes and overshoots, D calms the shaking, and I removes the remaining offset.",ar:"درس صوتي قصير: P يدفع فيتجاوز الهدف، وD يهدئ الاهتزاز، وI يزيل الانحراف الباقي."}},
 {id:"vid-irq",area:"robotics",before:"projects",sub:"subVidIrq",land:1,
  src:{en:"media/irq-msa-en.mp4",ar:"media/irq-msa-ar.mp4"},
  poster:{en:"media/irq-msa-en.jpg",ar:"media/irq-msa-ar.jpg"},
  title:{en:"Watch: interrupts and timers",ar:"شاهد: المقاطعات والمؤقتات"},
  hint:{en:"Narrated short: polling wastes cycles; an interrupt wakes the code at once, and wheel pulses are counted as they arrive.",ar:"درس صوتي قصير: الاستطلاع يضيع الوقت؛ المقاطعة توقظ الكود فورًا، ونبضات العجلة تُعدّ لحظة وصولها."}},
 {id:"vid-kal",area:"robotics",before:"projects",sub:"subVidKal",land:1,
  src:{en:"media/kal-msa-en.mp4",ar:"media/kal-msa-ar.mp4"},
  poster:{en:"media/kal-msa-en.jpg",ar:"media/kal-msa-ar.jpg"},
  title:{en:"Watch: Kalman filter",ar:"شاهد: مرشح كالمان"},
  hint:{en:"Narrated short: every sensor lies a little; predict, then correct, trusting each source by its accuracy.",ar:"درس صوتي قصير: كل حساس يخطئ قليلًا؛ توقع ثم صحح، وثق بكل مصدر بمقدار دقته."},
  credit:{en:"Source: the Nujoom lesson of the same name; full sources line inside the video.",ar:"المصدر: درس نجوم المطابق؛ سطر المصادر الكامل داخل الفيديو."}},
 {id:"vid-c01",area:"cubesat",before:"cubesatRoot",sub:"subVidC01",land:1,
  src:{en:"media/c01-msa-en.mp4",ar:"media/c01-msa-ar.mp4"},
  poster:{en:"media/c01-msa-en.jpg",ar:"media/c01-msa-ar.jpg"},
  title:{en:"Watch: what is a CubeSat?",ar:"شاهد: ما هو الكيوبسات؟"},
  hint:{en:"A short narrated lesson with Najm: What is a CubeSat?.",ar:"درس قصير بالشرح الصوتي مع نجم: ما هو الكيوبسات؟."}},
 {id:"vid-c02",area:"cubesat",before:"cubesatRoot",sub:"subVidC02",land:1,
  src:{en:"media/c02-msa-en.mp4",ar:"media/c02-msa-ar.mp4"},
  poster:{en:"media/c02-msa-en.jpg",ar:"media/c02-msa-ar.jpg"},
  title:{en:"Watch: structure and sizes",ar:"شاهد: الهيكل والأحجام"},
  hint:{en:"A short narrated lesson with Najm: Structure and sizes.",ar:"درس قصير بالشرح الصوتي مع نجم: الهيكل والأحجام."}},
 {id:"vid-c03",area:"cubesat",before:"cubesatRoot",sub:"subVidC03",land:1,
  src:{en:"media/c03-msa-en.mp4",ar:"media/c03-msa-ar.mp4"},
  poster:{en:"media/c03-msa-en.jpg",ar:"media/c03-msa-ar.jpg"},
  title:{en:"Watch: subsystems overview",ar:"شاهد: نظرة على الأنظمة"},
  hint:{en:"A short narrated lesson with Najm: Subsystems overview.",ar:"درس قصير بالشرح الصوتي مع نجم: نظرة على الأنظمة."}},
 {id:"vid-c04",area:"cubesat",before:"cubesatRoot",sub:"subVidC04",land:1,
  src:{en:"media/c04-msa-en.mp4",ar:"media/c04-msa-ar.mp4"},
  poster:{en:"media/c04-msa-en.jpg",ar:"media/c04-msa-ar.jpg"},
  title:{en:"Watch: power, panels and batteries",ar:"شاهد: الطاقة، الألواح والبطاريات"},
  hint:{en:"A short narrated lesson with Najm: Power, panels and batteries.",ar:"درس قصير بالشرح الصوتي مع نجم: الطاقة، الألواح والبطاريات."}},
 {id:"vid-c05",area:"cubesat",before:"cubesatRoot",sub:"subVidC05",land:1,
  src:{en:"media/c05-msa-en.mp4",ar:"media/c05-msa-ar.mp4"},
  poster:{en:"media/c05-msa-en.jpg",ar:"media/c05-msa-ar.jpg"},
  title:{en:"Watch: orbits and lifetime",ar:"شاهد: المدارات وعمر المهمة"},
  hint:{en:"A short narrated lesson with Najm: Orbits and lifetime.",ar:"درس قصير بالشرح الصوتي مع نجم: المدارات وعمر المهمة."}},
 {id:"vid-c06",area:"cubesat",before:"cubesatRoot",sub:"subVidC06",land:1,
  src:{en:"media/c06-msa-en.mp4",ar:"media/c06-msa-ar.mp4"},
  poster:{en:"media/c06-msa-en.jpg",ar:"media/c06-msa-ar.jpg"},
  title:{en:"Watch: communications",ar:"شاهد: الاتصالات"},
  hint:{en:"A short narrated lesson with Najm: Communications.",ar:"درس قصير بالشرح الصوتي مع نجم: الاتصالات."}},
 {id:"vid-c07",area:"cubesat",before:"cubesatRoot",sub:"subVidC07",land:1,
  src:{en:"media/c07-msa-en.mp4",ar:"media/c07-msa-ar.mp4"},
  poster:{en:"media/c07-msa-en.jpg",ar:"media/c07-msa-ar.jpg"},
  title:{en:"Watch: onboard computer and software",ar:"شاهد: الحاسوب والبرمجيات"},
  hint:{en:"A short narrated lesson with Najm: Onboard computer and software.",ar:"درس قصير بالشرح الصوتي مع نجم: الحاسوب والبرمجيات."}},
 {id:"vid-c08",area:"cubesat",before:"cubesatRoot",sub:"subVidC08",land:1,
  src:{en:"media/c08-msa-en.mp4",ar:"media/c08-msa-ar.mp4"},
  poster:{en:"media/c08-msa-en.jpg",ar:"media/c08-msa-ar.jpg"},
  title:{en:"Watch: thermal design",ar:"شاهد: التصميم الحراري"},
  hint:{en:"A short narrated lesson with Najm: Thermal design.",ar:"درس قصير بالشرح الصوتي مع نجم: التصميم الحراري."}},
 {id:"vid-c09",area:"cubesat",before:"cubesatRoot",sub:"subVidC09",land:1,
  src:{en:"media/c09-msa-en.mp4",ar:"media/c09-msa-ar.mp4"},
  poster:{en:"media/c09-msa-en.jpg",ar:"media/c09-msa-ar.jpg"},
  title:{en:"Watch: from idea to launch",ar:"شاهد: من الفكرة إلى الإطلاق"},
  hint:{en:"A short narrated lesson with Najm: From idea to launch.",ar:"درس قصير بالشرح الصوتي مع نجم: من الفكرة إلى الإطلاق."}},
 {id:"vid-v01",area:"rover",before:"roverRoot",sub:"subVidV01",land:1,
  src:{en:"media/v01-msa-en.mp4",ar:"media/v01-msa-ar.mp4"},
  poster:{en:"media/v01-msa-en.jpg",ar:"media/v01-msa-ar.jpg"},
  title:{en:"Watch: why send rovers?",ar:"شاهد: لماذا نرسل الروفرات؟"},
  hint:{en:"A short narrated lesson with Najm: Why send rovers?.",ar:"درس قصير بالشرح الصوتي مع نجم: لماذا نرسل الروفرات؟."}},
 {id:"vid-v02",area:"rover",before:"roverRoot",sub:"subVidV02",land:1,
  src:{en:"media/v02-msa-en.mp4",ar:"media/v02-msa-ar.mp4"},
  poster:{en:"media/v02-msa-en.jpg",ar:"media/v02-msa-ar.jpg"},
  title:{en:"Watch: wheels, tracks or legs?",ar:"شاهد: عجلات أم جنازير أم أرجل؟"},
  hint:{en:"A short narrated lesson with Najm: Wheels, tracks or legs?.",ar:"درس قصير بالشرح الصوتي مع نجم: عجلات أم جنازير أم أرجل؟."}},
 {id:"vid-v03",area:"rover",before:"roverRoot",sub:"subVidV03",land:1,
  src:{en:"media/v03-msa-en.mp4",ar:"media/v03-msa-ar.mp4"},
  poster:{en:"media/v03-msa-en.jpg",ar:"media/v03-msa-ar.jpg"},
  title:{en:"Watch: the rocker-bogie suspension",ar:"شاهد: نظام التعليق روكر بوجي"},
  hint:{en:"A short narrated lesson with Najm: The rocker-bogie suspension.",ar:"درس قصير بالشرح الصوتي مع نجم: نظام التعليق روكر بوجي."}},
 {id:"vid-v04",area:"rover",before:"roverRoot",sub:"subVidV04",land:1,
  src:{en:"media/v04-msa-en.mp4",ar:"media/v04-msa-ar.mp4"},
  poster:{en:"media/v04-msa-en.jpg",ar:"media/v04-msa-ar.jpg"},
  title:{en:"Watch: power on another world",ar:"شاهد: الطاقة على عالم آخر"},
  hint:{en:"A short narrated lesson with Najm: Power on another world.",ar:"درس قصير بالشرح الصوتي مع نجم: الطاقة على عالم آخر."}},
 {id:"vid-v05",area:"rover",before:"roverRoot",sub:"subVidV05",land:1,
  src:{en:"media/v05-msa-en.mp4",ar:"media/v05-msa-ar.mp4"},
  poster:{en:"media/v05-msa-en.jpg",ar:"media/v05-msa-ar.jpg"},
  title:{en:"Watch: rover senses",ar:"شاهد: حواس الروفر"},
  hint:{en:"A short narrated lesson with Najm: Rover senses.",ar:"درس قصير بالشرح الصوتي مع نجم: حواس الروفر."}},
 {id:"vid-v06",area:"rover",before:"roverRoot",sub:"subVidV06",land:1,
  src:{en:"media/v06-msa-en.mp4",ar:"media/v06-msa-ar.mp4"},
  poster:{en:"media/v06-msa-en.jpg",ar:"media/v06-msa-ar.jpg"},
  title:{en:"Watch: knowing where you are",ar:"شاهد: كيف تعرف مكانك"},
  hint:{en:"A short narrated lesson with Najm: Knowing where you are.",ar:"درس قصير بالشرح الصوتي مع نجم: كيف تعرف مكانك."}},
 {id:"vid-v07",area:"rover",before:"roverRoot",sub:"subVidV07",land:1,
  src:{en:"media/v07-msa-en.mp4",ar:"media/v07-msa-ar.mp4"},
  poster:{en:"media/v07-msa-en.jpg",ar:"media/v07-msa-ar.jpg"},
  title:{en:"Watch: SLAM, mapping while moving",ar:"شاهد: الـ SLAM ، رسم الخريطة أثناء السير"},
  hint:{en:"A short narrated lesson with Najm: SLAM, mapping while moving.",ar:"درس قصير بالشرح الصوتي مع نجم: الـ SLAM ، رسم الخريطة أثناء السير."}},
 {id:"vid-v08",area:"rover",before:"roverRoot",sub:"subVidV08",land:1,
  src:{en:"media/v08-msa-en.mp4",ar:"media/v08-msa-ar.mp4"},
  poster:{en:"media/v08-msa-en.jpg",ar:"media/v08-msa-ar.jpg"},
  title:{en:"Watch: teleop vs autonomy",ar:"شاهد: التحكم المباشر أم الذاتي"},
  hint:{en:"A short narrated lesson with Najm: Teleop vs autonomy.",ar:"درس قصير بالشرح الصوتي مع نجم: التحكم المباشر أم الذاتي."}},
 {id:"vid-v09",area:"rover",before:"roverRoot",sub:"subVidV09",land:1,
  src:{en:"media/v09-msa-en.mp4",ar:"media/v09-msa-ar.mp4"},
  poster:{en:"media/v09-msa-en.jpg",ar:"media/v09-msa-ar.jpg"},
  title:{en:"Watch: how a drive actually happens",ar:"شاهد: كيف يحدث المشوار"},
  hint:{en:"A short narrated lesson with Najm: How a drive actually happens.",ar:"درس قصير بالشرح الصوتي مع نجم: كيف يحدث المشوار."}},
 {id:"vid-v10",area:"rover",before:"roverRoot",sub:"subVidV10",land:1,
  src:{en:"media/v10-msa-en.mp4",ar:"media/v10-msa-ar.mp4"},
  poster:{en:"media/v10-msa-en.jpg",ar:"media/v10-msa-ar.jpg"},
  title:{en:"Watch: science tools and samples",ar:"شاهد: أدوات العلم والعينات"},
  hint:{en:"A short narrated lesson with Najm: Science tools and samples.",ar:"درس قصير بالشرح الصوتي مع نجم: أدوات العلم والعينات."}},
 {id:"vid-n01",area:"gnav",before:"gnavRoot",sub:"subVidN01",land:1,
  src:{en:"media/n01-msa-en.mp4",ar:"media/n01-msa-ar.mp4"},
  poster:{en:"media/n01-msa-en.jpg",ar:"media/n01-msa-ar.jpg"},
  title:{en:"Watch: What navigation really is",ar:"شاهد: ما الملاحة حقًا"},
  hint:{en:"A short narrated lesson with Najm: What navigation really is.",ar:"درس قصير بالشرح الصوتي مع نجم: ما الملاحة حقًا."}},
 {id:"vid-n02",area:"gnav",before:"gnavRoot",sub:"subVidN02",land:1,
  src:{en:"media/n02-msa-en.mp4",ar:"media/n02-msa-ar.mp4"},
  poster:{en:"media/n02-msa-en.jpg",ar:"media/n02-msa-ar.jpg"},
  title:{en:"Watch: GNSS signals and codes",ar:"شاهد: إشارات GNSS ورموزها"},
  hint:{en:"A short narrated lesson with Najm: GNSS signals and codes.",ar:"درس قصير بالشرح الصوتي مع نجم: إشارات GNSS ورموزها."}},
 {id:"vid-n03",area:"gnav",before:"gnavRoot",sub:"subVidN03",land:1,
  src:{en:"media/n03-msa-en.mp4",ar:"media/n03-msa-ar.mp4"},
  poster:{en:"media/n03-msa-en.jpg",ar:"media/n03-msa-ar.jpg"},
  title:{en:"Watch: From signal to position: the pseudorange solution",ar:"شاهد: من الإشارة إلى الموقع: حل المدى الزائف"},
  hint:{en:"A short narrated lesson with Najm: From signal to position: the pseudorange solution.",ar:"درس قصير بالشرح الصوتي مع نجم: من الإشارة إلى الموقع: حل المدى الزائف."}},
 {id:"vid-n04",area:"gnav",before:"gnavRoot",sub:"subVidN04",land:1,
  src:{en:"media/n04-msa-en.mp4",ar:"media/n04-msa-ar.mp4"},
  poster:{en:"media/n04-msa-en.jpg",ar:"media/n04-msa-ar.jpg"},
  title:{en:"Watch: Centimetre GNSS: differential, RTK and PPP",ar:"شاهد: GNSS بدقة السنتيمترات: التفاضلية و RTK و PPP"},
  hint:{en:"A short narrated lesson with Najm: Centimetre GNSS: differential, RTK and PPP.",ar:"درس قصير بالشرح الصوتي مع نجم: GNSS بدقة السنتيمترات: التفاضلية و RTK و PPP."}},
 {id:"vid-n05",area:"gnav",before:"gnavRoot",sub:"subVidN05",land:1,
  src:{en:"media/n05-msa-en.mp4",ar:"media/n05-msa-ar.mp4"},
  poster:{en:"media/n05-msa-en.jpg",ar:"media/n05-msa-ar.jpg"},
  title:{en:"Watch: Orbit determination: tracking a satellite from the ground",ar:"شاهد: تحديد المدار: تتبع القمر من الأرض"},
  hint:{en:"A short narrated lesson with Najm: Orbit determination: tracking a satellite from the ground.",ar:"درس قصير بالشرح الصوتي مع نجم: تحديد المدار: تتبع القمر من الأرض."}},
 {id:"vid-n06",area:"gnav",before:"gnavRoot",sub:"subVidN06",land:1,
  src:{en:"media/n06-msa-en.mp4",ar:"media/n06-msa-ar.mp4"},
  poster:{en:"media/n06-msa-en.jpg",ar:"media/n06-msa-ar.jpg"},
  title:{en:"Watch: Inertial navigation: gyros and accelerometers",ar:"شاهد: الملاحة القصورية: الجيروسكوبات ومقاييس التسارع"},
  hint:{en:"A short narrated lesson with Najm: Inertial navigation: gyros and accelerometers.",ar:"درس قصير بالشرح الصوتي مع نجم: الملاحة القصورية: الجيروسكوبات ومقاييس التسارع."}},
 {id:"vid-n07",area:"gnav",before:"gnavRoot",sub:"subVidN07",land:1,
  src:{en:"media/n07-msa-en.mp4",ar:"media/n07-msa-ar.mp4"},
  poster:{en:"media/n07-msa-en.jpg",ar:"media/n07-msa-ar.jpg"},
  title:{en:"Watch: GNSS + inertial fusion and the Kalman filter at work",ar:"شاهد: دمج GNSS والقصورية: مرشح كالمان في العمل"},
  hint:{en:"A short narrated lesson with Najm: GNSS + inertial fusion and the Kalman filter at work.",ar:"درس قصير بالشرح الصوتي مع نجم: دمج GNSS والقصورية: مرشح كالمان في العمل."}},
 {id:"vid-n08",area:"gnav",before:"gnavRoot",sub:"subVidN08",land:1,
  src:{en:"media/n08-msa-en.mp4",ar:"media/n08-msa-ar.mp4"},
  poster:{en:"media/n08-msa-en.jpg",ar:"media/n08-msa-ar.jpg"},
  title:{en:"Watch: Star trackers and celestial fixes",ar:"شاهد: متتبعات النجوم والتحديد السماوي"},
  hint:{en:"A short narrated lesson with Najm: Star trackers and celestial fixes.",ar:"درس قصير بالشرح الصوتي مع نجم: متتبعات النجوم والتحديد السماوي."}},
 {id:"vid-m01",area:"mphys",before:"mphysRoot",sub:"subVidM01",land:1,
  src:{en:"media/m01-msa-en.mp4",ar:"media/m01-msa-ar.mp4"},
  poster:{en:"media/m01-msa-en.jpg",ar:"media/m01-msa-ar.jpg"},
  title:{en:"Watch: Vectors and coordinate frames",ar:"شاهد: المتجهات وأُطر الإحداثيات"},
  hint:{en:"A short narrated lesson with Najm: Vectors and coordinate frames.",ar:"درس قصير بالشرح الصوتي مع نجم: المتجهات وأُطر الإحداثيات."}},
 {id:"vid-m02",area:"mphys",before:"mphysRoot",sub:"subVidM02",land:1,
  src:{en:"media/m02-msa-en.mp4",ar:"media/m02-msa-ar.mp4"},
  poster:{en:"media/m02-msa-en.jpg",ar:"media/m02-msa-ar.jpg"},
  title:{en:"Watch: Calculus intuition for motion",ar:"شاهد: حدس التفاضل والتكامل للحركة"},
  hint:{en:"A short narrated lesson with Najm: Calculus intuition for motion.",ar:"درس قصير بالشرح الصوتي مع نجم: حدس التفاضل والتكامل للحركة."}},
 {id:"vid-m03",area:"mphys",before:"mphysRoot",sub:"subVidM03",land:1,
  src:{en:"media/m03-msa-en.mp4",ar:"media/m03-msa-ar.mp4"},
  poster:{en:"media/m03-msa-en.jpg",ar:"media/m03-msa-ar.jpg"},
  title:{en:"Watch: Newton's laws and gravity",ar:"شاهد: قوانين نيوتن والجاذبية"},
  hint:{en:"A short narrated lesson with Najm: Newton's laws and gravity.",ar:"درس قصير بالشرح الصوتي مع نجم: قوانين نيوتن والجاذبية."}},
 {id:"vid-m04",area:"mphys",before:"mphysRoot",sub:"subVidM04",land:1,
  src:{en:"media/m04-msa-en.mp4",ar:"media/m04-msa-ar.mp4"},
  poster:{en:"media/m04-msa-en.jpg",ar:"media/m04-msa-ar.jpg"},
  title:{en:"Watch: Energy and momentum",ar:"شاهد: الطاقة والزخم"},
  hint:{en:"A short narrated lesson with Najm: Energy and momentum.",ar:"درس قصير بالشرح الصوتي مع نجم: الطاقة والزخم."}},
 {id:"vid-m05",area:"mphys",before:"mphysRoot",sub:"subVidM05",land:1,
  src:{en:"media/m05-msa-en.mp4",ar:"media/m05-msa-ar.mp4"},
  poster:{en:"media/m05-msa-en.jpg",ar:"media/m05-msa-ar.jpg"},
  title:{en:"Watch: Rotation and torque",ar:"شاهد: الدوران والعزم"},
  hint:{en:"A short narrated lesson with Najm: Rotation and torque.",ar:"درس قصير بالشرح الصوتي مع نجم: الدوران والعزم."}},
 {id:"vid-m06",area:"mphys",before:"mphysRoot",sub:"subVidM06",land:1,
  src:{en:"media/m06-msa-en.mp4",ar:"media/m06-msa-ar.mp4"},
  poster:{en:"media/m06-msa-en.jpg",ar:"media/m06-msa-ar.jpg"},
  title:{en:"Watch: Waves and light",ar:"شاهد: الأمواج والضوء"},
  hint:{en:"A short narrated lesson with Najm: Waves and light.",ar:"درس قصير بالشرح الصوتي مع نجم: الأمواج والضوء."}},
 {id:"vid-m07",area:"mphys",before:"mphysRoot",sub:"subVidM07",land:1,
  src:{en:"media/m07-msa-en.mp4",ar:"media/m07-msa-ar.mp4"},
  poster:{en:"media/m07-msa-en.jpg",ar:"media/m07-msa-ar.jpg"},
  title:{en:"Watch: Heat and radiation",ar:"شاهد: الحرارة والإشعاع"},
  hint:{en:"A short narrated lesson with Najm: Heat and radiation.",ar:"درس قصير بالشرح الصوتي مع نجم: الحرارة والإشعاع."}},
 {id:"vid-m08",area:"mphys",before:"mphysRoot",sub:"subVidM08",land:1,
  src:{en:"media/m08-msa-en.mp4",ar:"media/m08-msa-ar.mp4"},
  poster:{en:"media/m08-msa-en.jpg",ar:"media/m08-msa-ar.jpg"},
  title:{en:"Watch: Probability, statistics and error",ar:"شاهد: الاحتمال والإحصاء والخطأ"},
  hint:{en:"A short narrated lesson with Najm: Probability, statistics and error.",ar:"درس قصير بالشرح الصوتي مع نجم: الاحتمال والإحصاء والخطأ."}},
 {id:"vid-w01",area:"wx",before:"wxRoot",sub:"subVidW01",land:1,
  src:{en:"media/w01-msa-en.mp4",ar:"media/w01-msa-ar.mp4"},
  poster:{en:"media/w01-msa-en.jpg",ar:"media/w01-msa-ar.jpg"},
  title:{en:"Watch: The active Sun",ar:"شاهد: الشمس النشطة"},
  hint:{en:"A short narrated lesson with Najm: The active Sun.",ar:"درس قصير بالشرح الصوتي مع نجم: الشمس النشطة."}},
 {id:"vid-w02",area:"wx",before:"wxRoot",sub:"subVidW02",land:1,
  src:{en:"media/w02-msa-en.mp4",ar:"media/w02-msa-ar.mp4"},
  poster:{en:"media/w02-msa-en.jpg",ar:"media/w02-msa-ar.jpg"},
  title:{en:"Watch: The solar wind and the heliosphere",ar:"شاهد: الرياح الشمسية والغلاف الشمسي"},
  hint:{en:"A short narrated lesson with Najm: The solar wind and the heliosphere.",ar:"درس قصير بالشرح الصوتي مع نجم: الرياح الشمسية والغلاف الشمسي."}},
 {id:"vid-w03",area:"wx",before:"wxRoot",sub:"subVidW03",land:1,
  src:{en:"media/w03-msa-en.mp4",ar:"media/w03-msa-ar.mp4"},
  poster:{en:"media/w03-msa-en.jpg",ar:"media/w03-msa-ar.jpg"},
  title:{en:"Watch: Earth's magnetosphere",ar:"شاهد: الغلاف المغناطيسي للأرض"},
  hint:{en:"A short narrated lesson with Najm: Earth's magnetosphere.",ar:"درس قصير بالشرح الصوتي مع نجم: الغلاف المغناطيسي للأرض."}},
 {id:"vid-w04",area:"wx",before:"wxRoot",sub:"subVidW04",land:1,
  src:{en:"media/w04-msa-en.mp4",ar:"media/w04-msa-ar.mp4"},
  poster:{en:"media/w04-msa-en.jpg",ar:"media/w04-msa-ar.jpg"},
  title:{en:"Watch: The Van Allen belts",ar:"شاهد: أحزمة فان ألين"},
  hint:{en:"A short narrated lesson with Najm: The Van Allen belts.",ar:"درس قصير بالشرح الصوتي مع نجم: أحزمة فان ألين."}},
 {id:"vid-w05",area:"wx",before:"wxRoot",sub:"subVidW05",land:1,
  src:{en:"media/w05-msa-en.mp4",ar:"media/w05-msa-ar.mp4"},
  poster:{en:"media/w05-msa-en.jpg",ar:"media/w05-msa-ar.jpg"},
  title:{en:"Watch: Geomagnetic storms and the aurora",ar:"شاهد: العواصف المغناطيسية الأرضية والشفق"},
  hint:{en:"A short narrated lesson with Najm: Geomagnetic storms and the aurora.",ar:"درس قصير بالشرح الصوتي مع نجم: العواصف المغناطيسية الأرضية والشفق."}},
 {id:"vid-w06",area:"wx",before:"wxRoot",sub:"subVidW06",land:1,
  src:{en:"media/w06-msa-en.mp4",ar:"media/w06-msa-ar.mp4"},
  poster:{en:"media/w06-msa-en.jpg",ar:"media/w06-msa-ar.jpg"},
  title:{en:"Watch: Radiation versus satellites",ar:"شاهد: الإشعاع في مواجهة الأقمار"},
  hint:{en:"A short narrated lesson with Najm: Radiation versus satellites.",ar:"درس قصير بالشرح الصوتي مع نجم: الإشعاع في مواجهة الأقمار."}},
 {id:"vid-w07",area:"wx",before:"wxRoot",sub:"subVidW07",land:1,
  src:{en:"media/w07-msa-en.mp4",ar:"media/w07-msa-ar.mp4"},
  poster:{en:"media/w07-msa-en.jpg",ar:"media/w07-msa-ar.jpg"},
  title:{en:"Watch: Radiation and the human body",ar:"شاهد: الإشعاع وجسم الإنسان"},
  hint:{en:"A short narrated lesson with Najm: Radiation and the human body.",ar:"درس قصير بالشرح الصوتي مع نجم: الإشعاع وجسم الإنسان."}},
 {id:"vid-w08",area:"wx",before:"wxRoot",sub:"subVidW08",land:1,
  src:{en:"media/w08-msa-en.mp4",ar:"media/w08-msa-ar.mp4"},
  poster:{en:"media/w08-msa-en.jpg",ar:"media/w08-msa-ar.jpg"},
  title:{en:"Watch: Forecasting space weather",ar:"شاهد: التنبؤ بطقس الفضاء"},
  hint:{en:"A short narrated lesson with Najm: Forecasting space weather.",ar:"درس قصير بالشرح الصوتي مع نجم: التنبؤ بطقس الفضاء."}},
 {id:"vid-k01",area:"kphys",before:"kphysRoot",sub:"subVidK01",land:1,
  src:{en:"media/k01-kid-en.mp4",ar:"media/k01-kid-ar.mp4"},
  poster:{en:"media/k01-kid-en.jpg",ar:"media/k01-kid-ar.jpg"},
  title:{en:"Watch: Counting to the stars",ar:"شاهد: نعدّ حتى النجوم"},
  hint:{en:"A short narrated lesson with Najm: Counting to the stars.",ar:"درس قصير بالشرح الصوتي مع نجم: نعدّ حتى النجوم."}},
 {id:"vid-k02",area:"kphys",before:"kphysRoot",sub:"subVidK02",land:1,
  src:{en:"media/k02-kid-en.mp4",ar:"media/k02-kid-ar.mp4"},
  poster:{en:"media/k02-kid-en.jpg",ar:"media/k02-kid-ar.jpg"},
  title:{en:"Watch: How big is space?",ar:"شاهد: ما أكبر الفضاء؟"},
  hint:{en:"A short narrated lesson with Najm: How big is space?.",ar:"درس قصير بالشرح الصوتي مع نجم: ما أكبر الفضاء؟."}},
 {id:"vid-k03",area:"kphys",before:"kphysRoot",sub:"subVidK03",land:1,
  src:{en:"media/k03-kid-en.mp4",ar:"media/k03-kid-ar.mp4"},
  poster:{en:"media/k03-kid-en.jpg",ar:"media/k03-kid-ar.jpg"},
  title:{en:"Watch: Gravity: the invisible pull",ar:"شاهد: الجاذبية: قوة الجذب الخفية"},
  hint:{en:"A short narrated lesson with Najm: Gravity: the invisible pull.",ar:"درس قصير بالشرح الصوتي مع نجم: الجاذبية: قوة الجذب الخفية."}},
 {id:"vid-k04",area:"kphys",before:"kphysRoot",sub:"subVidK04",land:1,
  src:{en:"media/k04-kid-en.mp4",ar:"media/k04-kid-ar.mp4"},
  poster:{en:"media/k04-kid-en.jpg",ar:"media/k04-kid-ar.jpg"},
  title:{en:"Watch: Weight on other worlds",ar:"شاهد: الوزن على عوالم أخرى"},
  hint:{en:"A short narrated lesson with Najm: Weight on other worlds.",ar:"درس قصير بالشرح الصوتي مع نجم: الوزن على عوالم أخرى."}},
 {id:"vid-k05",area:"kphys",before:"kphysRoot",sub:"subVidK05",land:1,
  src:{en:"media/k05-kid-en.mp4",ar:"media/k05-kid-ar.mp4"},
  poster:{en:"media/k05-kid-en.jpg",ar:"media/k05-kid-ar.jpg"},
  title:{en:"Watch: Speed, distance and time",ar:"شاهد: السرعة والمسافة والزمن"},
  hint:{en:"A short narrated lesson with Najm: Speed, distance and time.",ar:"درس قصير بالشرح الصوتي مع نجم: السرعة والمسافة والزمن."}},
 {id:"vid-k06",area:"kphys",before:"kphysRoot",sub:"subVidK06",land:1,
  src:{en:"media/k06-kid-en.mp4",ar:"media/k06-kid-ar.mp4"},
  poster:{en:"media/k06-kid-en.jpg",ar:"media/k06-kid-ar.jpg"},
  title:{en:"Watch: Light is fast, but not instant",ar:"شاهد: الضوء سريع لكنه ليس لحظيًا"},
  hint:{en:"A short narrated lesson with Najm: Light is fast, but not instant.",ar:"درس قصير بالشرح الصوتي مع نجم: الضوء سريع لكنه ليس لحظيًا."}},
 {id:"vid-k07",area:"kphys",before:"kphysRoot",sub:"subVidK07",land:1,
  src:{en:"media/k07-kid-en.mp4",ar:"media/k07-kid-ar.mp4"},
  poster:{en:"media/k07-kid-en.jpg",ar:"media/k07-kid-ar.jpg"},
  title:{en:"Watch: Push, pull and balloon rockets",ar:"شاهد: دفع وشدّ وصواريخ البالون"},
  hint:{en:"A short narrated lesson with Najm: Push, pull and balloon rockets.",ar:"درس قصير بالشرح الصوتي مع نجم: دفع وشدّ وصواريخ البالون."}},
 {id:"vid-k08",area:"kphys",before:"kphysRoot",sub:"subVidK08",land:1,
  src:{en:"media/k08-kid-en.mp4",ar:"media/k08-kid-ar.mp4"},
  poster:{en:"media/k08-kid-en.jpg",ar:"media/k08-kid-ar.jpg"},
  title:{en:"Watch: Shapes in space",ar:"شاهد: أشكال في الفضاء"},
  hint:{en:"A short narrated lesson with Najm: Shapes in space.",ar:"درس قصير بالشرح الصوتي مع نجم: أشكال في الفضاء."}},
 {id:"vid-d01",area:"sdata",before:"sdataRoot",sub:"subVidD01",land:1,
  src:{en:"media/d01-msa-en.mp4",ar:"media/d01-msa-ar.mp4"},
  poster:{en:"media/d01-msa-en.jpg",ar:"media/d01-msa-ar.jpg"},
  title:{en:"Watch: where space data lives",ar:"شاهد: أين تعيش بيانات الفضاء"},
  hint:{en:"A short narrated lesson with Najm: Where space data lives.",ar:"درس قصير بالشرح الصوتي مع نجم: أين تعيش بيانات الفضاء."}},
 {id:"vid-d02",area:"sdata",before:"sdataRoot",sub:"subVidD02",land:1,
  src:{en:"media/d02-msa-en.mp4",ar:"media/d02-msa-ar.mp4"},
  poster:{en:"media/d02-msa-en.jpg",ar:"media/d02-msa-ar.jpg"},
  title:{en:"Watch: tables and time series with pandas",ar:"شاهد: الجداول والسلاسل الزمنية مع pandas"},
  hint:{en:"A short narrated lesson with Najm: Tables and time series with pandas.",ar:"درس قصير بالشرح الصوتي مع نجم: الجداول والسلاسل الزمنية مع pandas."}},
 {id:"vid-d03",area:"sdata",before:"sdataRoot",sub:"subVidD03",land:1,
  src:{en:"media/d03-msa-en.mp4",ar:"media/d03-msa-ar.mp4"},
  poster:{en:"media/d03-msa-en.jpg",ar:"media/d03-msa-ar.jpg"},
  title:{en:"Watch: images are arrays",ar:"شاهد: الصور مصفوفات"},
  hint:{en:"A short narrated lesson with Najm: Images are arrays.",ar:"درس قصير بالشرح الصوتي مع نجم: الصور مصفوفات."}},
 {id:"vid-d04",area:"sdata",before:"sdataRoot",sub:"subVidD04",land:1,
  src:{en:"media/d04-msa-en.mp4",ar:"media/d04-msa-ar.mp4"},
  poster:{en:"media/d04-msa-en.jpg",ar:"media/d04-msa-ar.jpg"},
  title:{en:"Watch: maps in Python with GeoTIFF",ar:"شاهد: الخرائط في بايثون مع GeoTIFF"},
  hint:{en:"A short narrated lesson with Najm: Maps in Python with GeoTIFF.",ar:"درس قصير بالشرح الصوتي مع نجم: الخرائط في بايثون مع GeoTIFF."}},
 {id:"vid-d05",area:"sdata",before:"sdataRoot",sub:"subVidD05",land:1,
  src:{en:"media/d05-msa-en.mp4",ar:"media/d05-msa-ar.mp4"},
  poster:{en:"media/d05-msa-en.jpg",ar:"media/d05-msa-ar.jpg"},
  title:{en:"Watch: FITS and netCDF",ar:"شاهد: FITS و netCDF"},
  hint:{en:"A short narrated lesson with Najm: FITS and netCDF.",ar:"درس قصير بالشرح الصوتي مع نجم: FITS و netCDF."}},
 {id:"vid-d06",area:"sdata",before:"sdataRoot",sub:"subVidD06",land:1,
  src:{en:"media/d06-msa-en.mp4",ar:"media/d06-msa-ar.mp4"},
  poster:{en:"media/d06-msa-en.jpg",ar:"media/d06-msa-ar.jpg"},
  title:{en:"Watch: APIs and catalog search",ar:"شاهد: الواجهات البرمجية والبحث في الفهارس"},
  hint:{en:"A short narrated lesson with Najm: APIs and catalog search.",ar:"درس قصير بالشرح الصوتي مع نجم: الواجهات البرمجية والبحث في الفهارس."}},
 {id:"vid-d07",area:"sdata",before:"sdataRoot",sub:"subVidD07",land:1,
  src:{en:"media/d07-msa-en.mp4",ar:"media/d07-msa-ar.mp4"},
  poster:{en:"media/d07-msa-en.jpg",ar:"media/d07-msa-ar.jpg"},
  title:{en:"Watch: tracking satellites with TLEs",ar:"شاهد: تتبّع الأقمار بعناصر TLE"},
  hint:{en:"A short narrated lesson with Najm: Tracking satellites with TLEs.",ar:"درس قصير بالشرح الصوتي مع نجم: تتبّع الأقمار بعناصر TLE."}},
 {id:"vid-d08",area:"sdata",before:"sdataRoot",sub:"subVidD08",land:1,
  src:{en:"media/d08-msa-en.mp4",ar:"media/d08-msa-ar.mp4"},
  poster:{en:"media/d08-msa-en.jpg",ar:"media/d08-msa-ar.jpg"},
  title:{en:"Watch: project: change detection over the UAE",ar:"شاهد: مشروع: كشف التغيّر فوق الإمارات"},
  hint:{en:"A short narrated lesson with Najm: Project: change detection over the UAE.",ar:"درس قصير بالشرح الصوتي مع نجم: مشروع: كشف التغيّر فوق الإمارات."}},
];
const L=()=>(typeof LANG!=="undefined"&&LANG==="ar")?"ar":"en";
if(typeof STR!=="undefined"){
 STR.en.subVidRobotIntro="Start here: What is a robot?";STR.ar.subVidRobotIntro="ابدأ هنا: ما هو الروبوت؟";
 STR.en.subVidM01="Video: Vectors and coordina...";STR.ar.subVidM01="فيديو: المتجهات وأُطر الإحد...";
 STR.en.subVidM02="Video: Calculus intuition f...";STR.ar.subVidM02="فيديو: حدس التفاضل والتكامل...";
 STR.en.subVidM03="Video: Newton's laws and gr...";STR.ar.subVidM03="فيديو: قوانين نيوتن والجاذبية";
 STR.en.subVidM04="Video: Energy and momentum";STR.ar.subVidM04="فيديو: الطاقة والزخم";
 STR.en.subVidM05="Video: Rotation and torque";STR.ar.subVidM05="فيديو: الدوران والعزم";
 STR.en.subVidM06="Video: Waves and light";STR.ar.subVidM06="فيديو: الأمواج والضوء";
 STR.en.subVidM07="Video: Heat and radiation";STR.ar.subVidM07="فيديو: الحرارة والإشعاع";
 STR.en.subVidM08="Video: Probability, statist...";STR.ar.subVidM08="فيديو: الاحتمال والإحصاء وا...";
 STR.en.subVidW01="Video: The active Sun";STR.ar.subVidW01="فيديو: الشمس النشطة";
 STR.en.subVidW02="Video: The solar wind and t...";STR.ar.subVidW02="فيديو: الرياح الشمسية وا...";
 STR.en.subVidW03="Video: Earth\u2019s magnetosphere";STR.ar.subVidW03="فيديو: الغلاف المغناطيسي ل...";
 STR.en.subVidW04="Video: The Van Allen belts";STR.ar.subVidW04="فيديو: أحزمة فان ألين";
 STR.en.subVidW05="Video: Geomagnetic storms a...";STR.ar.subVidW05="فيديو: العواصف المغناطيسية...";
 STR.en.subVidW06="Video: Radiation versus sat...";STR.ar.subVidW06="فيديو: الإشعاع في مواجهة ...";
 STR.en.subVidW07="Video: Radiation and the hu...";STR.ar.subVidW07="فيديو: الإشعاع وجسم الإنس...";
 STR.en.subVidW08="Video: Forecasting space we...";STR.ar.subVidW08="فيديو: التنبؤ بطقس الفضاء";
 STR.en.subVidK01="Video: Counting to the stars";STR.ar.subVidK01="فيديو: نعدّ حتى النجوم";
 STR.en.subVidK02="Video: How big is space?";STR.ar.subVidK02="فيديو: ما أكبر الفضاء؟";
 STR.en.subVidK03="Video: Gravity: the invisib...";STR.ar.subVidK03="فيديو: الجاذبية: قوة الجذب الخفية";
 STR.en.subVidK04="Video: Weight on other worlds";STR.ar.subVidK04="فيديو: الوزن على عوالم أخرى";
 STR.en.subVidK05="Video: Speed, distance and...";STR.ar.subVidK05="فيديو: السرعة والمسافة والزمن";
 STR.en.subVidK06="Video: Light is fast, but n...";STR.ar.subVidK06="فيديو: الضوء سريع لكنه ليس...";
 STR.en.subVidK07="Video: Push, pull and ballo...";STR.ar.subVidK07="فيديو: دفع وشدّ وصواريخ الب...";
 STR.en.subVidK08="Video: Shapes in space";STR.ar.subVidK08="فيديو: أشكال في الفضاء";
 STR.en.subVideo="Video: elements";STR.ar.subVideo="فيديو: العناصر";
 STR.en.subVidN01="Video: What navigation really is";STR.ar.subVidN01="فيديو: ما الملاحة حقًا";
 STR.en.subVidN02="Video: GNSS signals and codes";STR.ar.subVidN02="فيديو: إشارات GNSS ورموزها";
 STR.en.subVidN03="Video: From signal to position";STR.ar.subVidN03="فيديو: من الإشارة إلى الموقع: حل المدى الزائف";
 STR.en.subVidN04="Video: Centimetre GNSS";STR.ar.subVidN04="فيديو: GNSS بدقة السنتيمترات: التفاضلية و RTK و PPP";
 STR.en.subVidN05="Video: Orbit determination";STR.ar.subVidN05="فيديو: تحديد المدار: تتبع القمر من الأرض";
 STR.en.subVidN06="Video: Inertial navigation";STR.ar.subVidN06="فيديو: الملاحة القصورية: الجيروسكوبات ومقاييس التسارع";
 STR.en.subVidN07="Video: GNSS + inertial fusion and the Kalman filter at work";STR.ar.subVidN07="فيديو: دمج GNSS والقصورية: مرشح كالمان في العمل";
 STR.en.subVidN08="Video: Star trackers and celestial fixes";STR.ar.subVidN08="فيديو: متتبعات النجوم والتحديد السماوي";
 STR.en.subVidR01="Video: remote sensing";STR.ar.subVidR01="فيديو: الاستشعار عن بعد";
 STR.en.subVidR02="Video: sensors";STR.ar.subVidR02="فيديو: الحساسات";
 STR.en.subVidR03="Video: resolutions";STR.ar.subVidR03="فيديو: الدقات";
 STR.en.subVidR04="Video: bands";STR.ar.subVidR04="فيديو: النطاقات";
 STR.en.subVidR05="Video: NDVI";STR.ar.subVidR05="فيديو: NDVI";
 STR.en.subVidR06="Video: uses";STR.ar.subVidR06="فيديو: الاستخدامات";
 STR.en.subVidR07="Video: real data";STR.ar.subVidR07="فيديو: بيانات حقيقية";
 STR.en.subVidR08="Video: read an image";STR.ar.subVidR08="فيديو: قراءة صورة";
 STR.en.subVidA01="Video: the night sky";STR.ar.subVidA01="فيديو: خريطة السماء";
 STR.en.subVidA02="Video: the Sun";STR.ar.subVidA02="فيديو: الشمس";
 STR.en.subVidA03="Video: the Moon";STR.ar.subVidA03="فيديو: القمر";
 STR.en.subVidA04="Video: planets";STR.ar.subVidA04="فيديو: الكواكب";
 STR.en.subVidA05="Video: star lives";STR.ar.subVidA05="فيديو: حياة النجوم";
 STR.en.subVidA06="Video: galaxies";STR.ar.subVidA06="فيديو: المجرات";
 STR.en.subVidA07="Video: telescopes";STR.ar.subVidA07="فيديو: التلسكوبات";
 STR.en.subVidA08="Video: expansion";STR.ar.subVidA08="فيديو: التوسع";
 STR.en.subVidE01="Video: what is it";STR.ar.subVidE01="فيديو: ما هي";
 STR.en.subVidE02="Video: propulsion";STR.ar.subVidE02="فيديو: الدفع";
 STR.en.subVidE03="Video: structures";STR.ar.subVidE03="فيديو: الهياكل";
 STR.en.subVidE04="Video: power";STR.ar.subVidE04="فيديو: الطاقة";
 STR.en.subVidE05="Video: thermal";STR.ar.subVidE05="فيديو: الحرارة";
 STR.en.subVidE06="Video: attitude";STR.ar.subVidE06="فيديو: الاتجاه";
 STR.en.subVidE07="Video: comms";STR.ar.subVidE07="فيديو: الاتصالات";
 STR.en.subVidE08="Video: idea to mission";STR.ar.subVidE08="فيديو: من الفكرة";
 STR.en.subVidU01="Video: Hope";STR.ar.subVidU01="فيديو: الأمل";
 STR.en.subVidU02="Video: Rashid";STR.ar.subVidU02="فيديو: راشد";
 STR.en.subVidU03="Video: satellites";STR.ar.subVidU03="فيديو: الأقمار";
 STR.en.subVidU04="Video: strategy";STR.ar.subVidU04="فيديو: الاستراتيجية";
 STR.en.subVidU05="Video: astronauts";STR.ar.subVidU05="فيديو: الرواد";
 STR.en.subVidU06="Video: economy";STR.ar.subVidU06="فيديو: الاقتصاد";
 STR.en.subVidU07="Video: asteroids";STR.ar.subVidU07="فيديو: الكويكبات";
 STR.en.subVidU08="Video: the Moon";STR.ar.subVidU08="فيديو: القمر";
 STR.en.subVidD01="Video: Where data lives";STR.ar.subVidD01="فيديو: أين تعيش البيانات";
 STR.en.subVidD02="Video: pandas time series";STR.ar.subVidD02="فيديو: السلاسل الزمنية";
 STR.en.subVidD03="Video: Images are arrays";STR.ar.subVidD03="فيديو: الصور مصفوفات";
 STR.en.subVidD04="Video: GeoTIFF maps";STR.ar.subVidD04="فيديو: خرائط GeoTIFF";
 STR.en.subVidD05="Video: FITS and netCDF";STR.ar.subVidD05="فيديو: FITS و netCDF";
 STR.en.subVidD06="Video: APIs and STAC";STR.ar.subVidD06="فيديو: الواجهات و STAC";
 STR.en.subVidD07="Video: TLE tracking";STR.ar.subVidD07="فيديو: تتبّع TLE";
 STR.en.subVidD08="Video: UAE change map";STR.ar.subVidD08="فيديو: خريطة التغيّر";
 STR.en.subVidLeo="Video: LEO";STR.ar.subVidLeo="فيديو: LEO";
 STR.en.subVidMeo="Video: MEO";STR.ar.subVidMeo="فيديو: MEO";
 STR.en.subVidGeo="Video: GEO";STR.ar.subVidGeo="فيديو: GEO";
 STR.en.subVidSso="Video: SSO";STR.ar.subVidSso="فيديو: SSO";
 STR.en.subVidHeo="Video: HEO";STR.ar.subVidHeo="فيديو: HEO";
 STR.en.subVidOrb="Video: orbits?";STR.ar.subVidOrb="فيديو: المدار؟";
 STR.en.subVidKep="Video: Kepler";STR.ar.subVidKep="فيديو: كبلر";
 STR.en.subVidSat="Video: anatomy";STR.ar.subVidSat="فيديو: التشريح";
 STR.en.subVidAdc="Video: ADCS";STR.ar.subVidAdc="فيديو: ADCS";
 STR.en.subVidHoh="Video: Hohmann";STR.ar.subVidHoh="فيديو: هومان";
 STR.en.subVidDop="Video: Doppler";STR.ar.subVidDop="فيديو: دوبلر";
 STR.en.subVidGns="Video: GNSS";STR.ar.subVidGns="فيديو: الملاحة";
 STR.en.subVidRel="Video: relativity";STR.ar.subVidRel="فيديو: النسبية";
 STR.en.subVidNav="Video: nav";STR.ar.subVidNav="فيديو: أين أنا؟";
 STR.en.subVidDeb="Video: debris";STR.ar.subVidDeb="فيديو: الحطام";
 STR.en.subVidOhm="Video: Ohm";STR.ar.subVidOhm="فيديو: أوم";
 STR.en.subVidBrd="Video: breadboard";STR.ar.subVidBrd="فيديو: البريدبورد";
 STR.en.subVidSig="Video: signals";STR.ar.subVidSig="فيديو: الإشارات";
 STR.en.subVidPwm="Video: PWM";STR.ar.subVidPwm="فيديو: PWM";
 STR.en.subVidBus="Video: buses";STR.ar.subVidBus="فيديو: الناقلات";
 STR.en.subVidMot="Video: motors";STR.ar.subVidMot="فيديو: الموتورات";
 STR.en.subVidPwr="Video: power rules";STR.ar.subVidPwr="فيديو: قواعد الكهرباء";
 STR.en.subVidBtn="Video: buttons";STR.ar.subVidBtn="فيديو: الأزرار";
 STR.en.subVidNlt="Video: night light";STR.ar.subVidNlt="فيديو: المصباح الليلي";
 STR.en.subVidPrn="Video: first program";STR.ar.subVidPrn="فيديو: أول برنامج";
 STR.en.subVidVar="Video: variables";STR.ar.subVidVar="فيديو: المتغيرات";
 STR.en.subVidLoo="Video: loops";STR.ar.subVidLoo="فيديو: الحلقات";
 STR.en.subVidFun="Video: functions";STR.ar.subVidFun="فيديو: الدوال";
 STR.en.subVidGio="Video: GPIO";STR.ar.subVidGio="فيديو: GPIO";
 STR.en.subVidInp="Video: button input";STR.ar.subVidInp="فيديو: الزر";
 STR.en.subVidMlw="Video: what is ML";STR.ar.subVidMlw="فيديو: ما هو ML";
 STR.en.subVidNpy="Video: NumPy";STR.ar.subVidNpy="فيديو: NumPy";
 STR.en.subVidReg="Video: regression";STR.ar.subVidReg="فيديو: الانحدار";
 STR.en.subVidKnn="Video: k-NN";STR.ar.subVidKnn="فيديو: الجيران";
 STR.en.subVidOvr="Video: overfitting";STR.ar.subVidOvr="فيديو: فرط التلاؤم";
 STR.en.subVidNet="Video: neural net";STR.ar.subVidNet="فيديو: شبكة عصبية";
 STR.en.subVidOcv="Video: OpenCV";STR.ar.subVidOcv="فيديو: OpenCV";
 STR.en.subVidAno="Video: anomalies";STR.ar.subVidAno="فيديو: الشذوذ";
 STR.en.subVidPrk="Video: parking sensor";STR.ar.subVidPrk="فيديو: حساس الركن";
 STR.en.subVidLnf="Video: line follower";STR.ar.subVidLnf="فيديو: تتبع الخط";
 STR.en.subVidTpl="Video: temp logger";STR.ar.subVidTpl="فيديو: مسجل الحرارة";
 STR.en.subVidCam="Video: camera alarm";STR.ar.subVidCam="فيديو: إنذار الكاميرا";
 STR.en.subVidCan="Video: CanSat telemetry";STR.ar.subVidCan="فيديو: قمر في علبة";
 STR.en.subVidPid="Video: PID control";STR.ar.subVidPid="فيديو: التحكم PID";
 STR.en.subVidIrq="Video: interrupts";STR.ar.subVidIrq="فيديو: المقاطعات";
 STR.en.subVidKal="Video: Kalman filter";STR.ar.subVidKal="فيديو: مرشح كالمان";
 STR.en.subVidC01="Video: CubeSat";STR.ar.subVidC01="فيديو: الكيوبسات";
 STR.en.subVidC02="Video: sizes";STR.ar.subVidC02="فيديو: الأحجام";
 STR.en.subVidC03="Video: systems";STR.ar.subVidC03="فيديو: الأنظمة";
 STR.en.subVidC04="Video: power";STR.ar.subVidC04="فيديو: الطاقة";
 STR.en.subVidC05="Video: lifetime";STR.ar.subVidC05="فيديو: العمر";
 STR.en.subVidC06="Video: comms";STR.ar.subVidC06="فيديو: الاتصالات";
 STR.en.subVidC07="Video: computer";STR.ar.subVidC07="فيديو: الحاسوب";
 STR.en.subVidC08="Video: thermal";STR.ar.subVidC08="فيديو: الحرارة";
 STR.en.subVidC09="Video: launch";STR.ar.subVidC09="فيديو: الإطلاق";
 STR.en.subVidV01="Video: why";STR.ar.subVidV01="فيديو: لماذا";
 STR.en.subVidV02="Video: wheels";STR.ar.subVidV02="فيديو: العجلات";
 STR.en.subVidV03="Video: rocker";STR.ar.subVidV03="فيديو: التعليق";
 STR.en.subVidV04="Video: power";STR.ar.subVidV04="فيديو: الطاقة";
 STR.en.subVidV05="Video: senses";STR.ar.subVidV05="فيديو: الحواس";
 STR.en.subVidV06="Video: location";STR.ar.subVidV06="فيديو: المكان";
 STR.en.subVidV07="Video: SLAM";STR.ar.subVidV07="فيديو: الـ SLAM";
 STR.en.subVidV08="Video: autonomy";STR.ar.subVidV08="فيديو: القيادة الذاتية";
 STR.en.subVidV09="Video: drive";STR.ar.subVidV09="فيديو: المشوار";
 STR.en.subVidV10="Video: science";STR.ar.subVidV10="فيديو: العلم";
}
/* Teaching order (v119). Videos mount in array order; this reorders each (area, anchor) group. */
const ORD={
 space:["vid-orb","vid-kep","orbvideo","vid-leo","vid-meo","vid-geo","vid-sso","vid-heo","vid-sat","vid-adc","vid-hoh","vid-dop","vid-gns","vid-rel","vid-nav","vid-deb"],
 cubesat:["vid-c01","vid-c02","vid-c05","vid-c03","vid-c04","vid-c08","vid-c06","vid-c07","vid-c09"],
 ai:["vid-mlw","vid-npy","vid-reg","vid-knn","vid-ovr","vid-ano","vid-ocv","vid-net"],
 elec:["vid-robotintro","vid-ohm","vid-brd","vid-pwr","vid-sig","vid-pwm","vid-bus","vid-mot","vid-btn","vid-nlt"]
};
(function(){const key=v=>v.area==="space"||v.area==="cubesat"||v.area==="ai"?v.area:v.before;
 for(const k in ORD){const idx=[];VIDEOS.forEach((v,i)=>{if(key(v)===k)idx.push(i)});
  const items=ORD[k].map(id=>VIDEOS.find(v=>v.id===id)).filter(Boolean);
  if(items.length!==idx.length)continue;idx.forEach((i,n)=>{VIDEOS[i]=items[n]})}})();
function activeVideos(){return VIDEOS.filter(v=>!v.kidsOnly||isKid())}
function seqInfo(v){const g=activeVideos().filter(x=>x.area===v.area&&x.before===v.before);const i=g.indexOf(v);return{n:i+1,N:g.length,next:g[i+1]||null}}
const clean=t=>t.replace(/^(Watch|Video):\s*/i,"").replace(/^(شاهد|فيديو):\s*/,"");
(function(){const st=document.createElement("style");st.textContent=".vid-seq{margin:2px 0 8px;font-size:.85em;opacity:.8;font-weight:700}"+
".vid-tr-btn{margin:8px 0;padding:6px 14px;border-radius:999px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit;font-weight:700;cursor:pointer;opacity:.9}"+
".vid-transcript{margin:4px 0 12px;padding:12px 16px;border:1px solid rgba(128,128,128,.35);border-radius:12px;line-height:1.8}"+
".vid-transcript p{margin:0 0 8px}.vid-transcript p:last-child{margin-bottom:0}"+
".vid-tr-note{font-size:.85em;opacity:.75;font-style:italic}";document.head.appendChild(st)})();
function addSub(){try{
 if(typeof SUB==="undefined")return;
 const intro=VIDEOS.find(v=>v.kidsOnly);const r=intro&&SUB[intro.area];if(r){const i=r.findIndex(x=>x[0]==="#"+intro.id);if(i>=0)r.splice(i,1)}
 const active=activeVideos();
 for(let i=active.length-1;i>=0;i--){const v=active[i];const s=SUB[v.area];
  if(s&&!s.some(x=>x[0]==="#"+v.id))s.unshift(["#"+v.id,v.sub]);}
}catch(e){}}
/* v153: each video shows its own lesson text beside/under it (copied from the lesson below; no new text) */
const LES={"vid-n01":"what-navigation-really-is","vid-n02":"gnss-signals-and-codes","vid-n03":"from-signal-to-position-the-pseudorange-","vid-n04":"centimetre-gnss-differential-rtk-and-ppp","vid-n05":"orbit-determination-tracking-a-satellite","vid-n06":"inertial-navigation-gyros-and-accelerome","vid-n07":"gnss-inertial-fusion-and-the-kalman-filt","vid-n08":"star-trackers-and-celestial-fixes","vid-m01":"vectors-and-coordinate-frames","vid-m02":"calculus-intuition-for-motion","vid-m03":"newton-s-laws-and-gravity","vid-m04":"energy-and-momentum","vid-m05":"rotation-and-torque","vid-m06":"waves-and-light","vid-m07":"heat-and-radiation","vid-m08":"probability-statistics-and-error","vid-k01":"counting-to-the-stars","vid-k02":"how-big-is-space","vid-k03":"gravity-the-invisible-pull","vid-k04":"weight-on-other-worlds","vid-k05":"speed-distance-and-time","vid-k06":"light-is-fast-but-not-instant","vid-k07":"push-pull-and-balloon-rockets","vid-k08":"shapes-in-space","vid-orb":"what-is-an-orbit","vid-kep":"kepler-s-three-laws","orbvideo":"the-six-orbital-elements","vid-leo":"leo-low-earth-orbit","vid-meo":"meo-medium-earth-orbit","vid-geo":"geo-geostationary-orbit","vid-sso":"sso-sun-synchronous-orbit","vid-heo":"heo-molniya-and-other-elliptical-orbits","vid-sat":"anatomy-of-a-satellite","vid-adc":"attitude-control-adcs","vid-hoh":"hohmann-transfer-and-delta-v","vid-dop":"ground-stations-and-doppler","vid-gns":"gnss-constellations-and-accuracy","vid-rel":"relativity-inside-your-phone","vid-nav":"navigation-for-robots-and-spacecraft","vid-deb":"space-debris-and-safety","vid-w01":"the-active-sun","vid-w02":"the-solar-wind-and-the-heliosphere","vid-w03":"earth-s-magnetosphere","vid-w04":"the-van-allen-belts","vid-w05":"geomagnetic-storms-and-the-aurora","vid-w06":"radiation-versus-satellites","vid-w07":"radiation-and-the-human-body","vid-w08":"forecasting-space-weather",
"vid-ohm":"ohm-s-law-and-resistors","vid-brd":"breadboard-basics","vid-pwr":"power-and-safety-rules","vid-sig":"digital-vs-analog-signals","vid-pwm":"pwm-faking-analog-with-a-digital-pin","vid-bus":"talking-to-chips-uart-i2c-and-spi","vid-mot":"motors-and-drivers","vid-btn":"buttons-pull-ups-and-debouncing","vid-nlt":"night-light-with-a-light-sensor",
"vid-prn":"hello-space-your-first-program","vid-var":"variables-naming-things","vid-loo":"loops-do-it-again","vid-fun":"functions-your-own-commands","vid-gio":"gpio-python-meets-hardware","vid-inp":"button-input-reading-the-world",
"vid-mlw":"what-is-machine-learning","vid-npy":"data-with-numpy","vid-reg":"your-first-model-linear-regression","vid-knn":"classification-with-k-nn","vid-ovr":"overfitting-memorising-is-not-learning","vid-ano":"space-project-spot-a-bad-sensor-reading","vid-ocv":"seeing-with-opencv","vid-net":"a-tiny-neural-network",
"vid-prk":"parking-sensor-with-ultrasonic-distance","vid-lnf":"line-following-robot","vid-tpl":"pi-temperature-and-humidity-logger","vid-cam":"pi-camera-motion-alarm","vid-can":"cansat-style-telemetry-probe","vid-pid":"pid-control-making-motors-behave","vid-irq":"interrupts-and-timers","vid-kal":"sensor-fusion-with-a-kalman-filter",
"vid-c01":"what-is-a-cubesat","vid-c02":"structure-and-sizes","vid-c05":"orbits-and-lifetime","vid-c03":"subsystems-overview","vid-c04":"power-panels-and-batteries","vid-c08":"thermal-design","vid-c06":"communications","vid-c07":"onboard-computer-and-software","vid-c09":"from-idea-to-launch",
"vid-v01":"why-send-rovers","vid-v02":"mobility-wheels-tracks-or-legs","vid-v03":"the-rocker-bogie-suspension","vid-v04":"power-on-another-world","vid-v05":"rover-senses","vid-v06":"knowing-where-you-are","vid-v07":"slam-mapping-while-moving","vid-v08":"teleop-vs-autonomy","vid-v09":"how-a-drive-actually-happens","vid-v10":"science-tools-and-samples",
"vid-r01":"what-is-remote-sensing","vid-r02":"sensors-and-platforms","vid-r03":"the-four-resolutions","vid-r04":"bands-and-false-colour-images","vid-r05":"ndvi-and-other-indices","vid-r06":"what-remote-sensing-is-used-for","vid-r07":"getting-real-satellite-data","vid-r08":"reading-a-satellite-image",
"vid-a01":"mapping-the-night-sky","vid-a02":"the-sun-our-star","vid-a03":"the-moon-and-eclipses","vid-a04":"the-planets-of-the-solar-system","vid-a05":"the-lives-of-stars","vid-a06":"galaxies-and-the-milky-way","vid-a07":"telescopes-how-we-see-farther","vid-a08":"the-expanding-universe",
"vid-e01":"what-space-engineering-is","vid-e02":"rockets-and-propulsion","vid-e03":"structures-and-materials","vid-e04":"power-systems","vid-e05":"thermal-control","vid-e06":"attitude-determination-and-control","vid-e07":"communications-and-ground-stations","vid-e08":"designing-a-mission",
"vid-u01":"the-hope-probe-emirates-mars-mission","vid-u02":"the-rashid-rovers","vid-u03":"mbrsc-and-its-satellites","vid-u04":"the-uae-space-agency-and-the-national-sp","vid-u05":"emirati-astronauts","vid-u06":"the-space-economy-and-careers","vid-u07":"beyond-mars-the-asteroid-belt-mission-an","vid-u08":"the-emirates-and-the-moon",
"vid-d01":"where-space-data-lives","vid-d02":"tables-and-time-series-with-pandas","vid-d03":"images-are-arrays","vid-d04":"maps-in-python-geotiff-and-rasterio","vid-d05":"fits-and-netcdf-astronomy-and-climate-fo","vid-d06":"apis-and-catalog-search","vid-d07":"tracking-satellites-tles-and-pass-predic","vid-d08":"project-change-detection-over-the-uae"};
const TX={en:{lt:"Lesson text",rem:"Remember",toc:"Lessons in this section",top:"Contents",prev:"\u2190 Previous",next:"Next \u2192",code:"Code",ot:"Lesson objectives",oi:"By the end of this lesson you should be able to:",ck:"Self-check",ckO:"checks objective",show:"Show answer",of:"of",wt:"Write it in your own words",wh:"Explain this lesson in 2 or 3 sentences, as if to a friend. Writing it yourself is the best way to remember it. Saved on this device only.",wp:"Your note",wc:"Compare with the model answer",wm:"Model answer",wk:"Did your note cover these points?",wd:"Download all my notes",wn:"Saved"},ar:{lt:"\u0646\u0635 \u0627\u0644\u062f\u0631\u0633",rem:"\u062a\u0630\u0643\u0651\u0631",toc:"\u062f\u0631\u0648\u0633 \u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645",top:"\u0627\u0644\u0645\u062d\u062a\u0648\u064a\u0627\u062a",prev:"\u2192 \u0627\u0644\u0633\u0627\u0628\u0642",next:"\u0627\u0644\u062a\u0627\u0644\u064a \u2190",code:"\u0643\u0648\u062f",ot:"أهداف الدرس",oi:"في نهاية الدرس تحقق أنك قادر على:",ck:"اختبر نفسك",ckO:"يقيس الهدف",show:"أظهر الإجابة",of:"من",wt:"اكتبها بكلماتك",wh:"اشرح هذا الدرس في جملتين أو ثلاث كأنك تشرحه لصديق. الكتابة بنفسك أفضل طريقة للتذكّر. تُحفظ على هذا الجهاز فقط.",wp:"ملاحظتك",wc:"قارن بالإجابة النموذجية",wm:"الإجابة النموذجية",wk:"هل غطّت ملاحظتك هذه النقاط؟",wd:"نزّل كل ملاحظاتي",wn:"تم الحفظ"}};
const ABBR=/(?<!\b(?:e\.g|i\.e|vs|Fig|Figs|approx|etc|Ch|No|Nos|Dr|St|Mr|Mrs|Ms|Prof|Jr|Sr|Inc|Ltd|Co|Vol|pp|ca|cf|Eq|Sec|U\.S|U\.K|U\.A\.E|[A-Z])\.)(?<=[.!?\u061f])\s+(?=[A-Z\u0600-\u06FF0-9(])/;
function chunkP(p){
 const out=[];const bd=p.children.length>0&&[...p.children].every(c=>c.tagName==="BDI");const t=(bd?p.innerHTML:p.textContent).trim();
 const setT=(el,x)=>{if(bd)el.innerHTML=x;else el.textContent=x};
 if(p.children.length&&!bd){const c=p.cloneNode(true);out.push(c);return out}
 if(/^1\)\s/.test(t)){const ol=document.createElement("ol");ol.className="vt-steps";t.split(/\s+(?=\d\)\s)/).forEach(x=>{const li=document.createElement("li");setT(li,x.replace(/^\d\)\s*/,""));ol.appendChild(li)});out.push(ol);return out}
 const ss=t.split(ABBR).filter(Boolean);
 if(ss.length<3){const c=document.createElement("p");setT(c,t);out.push(c);return out}
 const lead=document.createElement("p");lead.className="vt-lead";setT(lead,ss[0]);out.push(lead);
 const ul=document.createElement("ul");ul.className="vt-pts";ss.slice(1).forEach(x=>{const li=document.createElement("li");setT(li,x);ul.appendChild(li)});out.push(ul);return out}
function fillText(sec,v){
 const id=LES[v.id];if(!id)return;
 const area=document.getElementById("area-"+v.area);const les=area&&area.querySelector("#c-"+id);if(!les)return;
 const body=les.querySelector(".l-body");if(!body)return;
 const keep=[...body.children].filter(e=>e.tagName==="P"||(e.tagName==="PRE"&&e.classList.contains("l-code"))||(e.tagName==="SPAN"&&e.classList.contains("l-cap")));
 if(!keep.length)return;
 const l=L();const T=TX[l]||TX.en;let box=sec.querySelector(".vid-text");
 if(!box){box=document.createElement("div");box.className="vid-text";const anchor=sec.querySelector(".vid-transcript")||sec.querySelector(".vid-wrap");anchor.insertAdjacentElement("afterend",box)}
 const sig=l+"|"+keep.map(e=>e.textContent).join("").length+"|"+(les.classList.contains("kid")?"k":"")+"|c3";
 if(box.dataset.sig===sig)return;box.dataset.sig=sig;
 box.innerHTML="";const h=document.createElement("h3");h.textContent=T.lt;box.appendChild(h);
 keep.forEach(e=>{
  if(e.tagName==="P"){chunkP(e).forEach(x=>{x.querySelectorAll&&x.querySelectorAll("button,[id]").forEach(y=>{if(y.tagName==="BUTTON")y.remove();else y.removeAttribute("id")});box.appendChild(x)});return}
  if(e.tagName==="SPAN"){const d=document.createElement("div");d.className="vt-rem";const b=document.createElement("b");b.textContent=T.rem;const sp=document.createElement("span");sp.textContent=e.textContent;d.appendChild(b);d.appendChild(sp);box.appendChild(d);return}
  const c=e.cloneNode(true);c.querySelectorAll("button,[id]").forEach(x=>{if(x.tagName==="BUTTON")x.remove();else x.removeAttribute("id")});const w=document.createElement("div");w.className="vt-code";const lb=document.createElement("span");lb.className="vt-codel";lb.textContent=T.code;w.appendChild(lb);w.appendChild(c);box.appendChild(w)});
 let O=window.LOBJ&&window.LOBJ[v.id]&&window.LOBJ[v.id][l];
 if(O&&!O.n){const E=window.LOBJ[v.id].en;O=Object.assign({},O,{n:(E&&E.n)||[]})}
 if(O){
  const ob=document.createElement("div");ob.className="vid-obj";
  const oh=document.createElement("h3");oh.textContent=T.ot;ob.appendChild(oh);
  const oi=document.createElement("p");oi.className="vo-intro";oi.textContent=T.oi;ob.appendChild(oi);
  const ol=document.createElement("ol");
  O.o.forEach((x,i)=>{const li=document.createElement("li");const lab=document.createElement("label");const cb=document.createElement("input");cb.type="checkbox";cb.checked=objGet(v.id,i);cb.addEventListener("change",()=>{objSet(v.id,i,cb.checked);const n=O.o.filter((_,k)=>objGet(v.id,k)).length;ct.textContent=n+" "+T.of+" "+O.o.length;organise()});const sp=document.createElement("span");sp.textContent=x;lab.appendChild(cb);lab.appendChild(sp);li.appendChild(lab);ol.appendChild(li)});
  ob.appendChild(ol);
  const ct=document.createElement("p");ct.className="vo-count";ct.textContent=O.o.filter((_,k)=>objGet(v.id,k)).length+" "+T.of+" "+O.o.length;ob.appendChild(ct);
  box.insertBefore(ob,h);
  const ck=document.createElement("div");ck.className="vid-chk";
  const kh=document.createElement("h3");kh.textContent=T.ck+" \u00b7 "+T.ckO+" "+O.n.join(", ");ck.appendChild(kh);
  const q=document.createElement("p");q.className="vc-q";q.textContent=O.q;ck.appendChild(q);
  const d=document.createElement("details");const sm=document.createElement("summary");sm.textContent=T.show;const an=document.createElement("p");an.className="vc-a";an.textContent=O.a;d.appendChild(sm);d.appendChild(an);ck.appendChild(d);
  box.appendChild(ck);
  const wr=document.createElement("div");wr.className="vid-write";
  const wh=document.createElement("h3");wh.textContent=T.wt;wr.appendChild(wh);
  const wp=document.createElement("p");wp.className="vw-hint";wp.textContent=T.wh;wr.appendChild(wp);
  const ta=document.createElement("textarea");ta.className="vw-ta";ta.rows=4;ta.maxLength=1200;ta.setAttribute("aria-label",T.wp);ta.dir="auto";ta.value=noteGet(v.id,l);wr.appendChild(ta);
  const st=document.createElement("span");st.className="vw-st";st.setAttribute("aria-live","polite");
  let tm=0;ta.addEventListener("input",()=>{clearTimeout(tm);tm=setTimeout(()=>{noteSet(v.id,l,ta.value);st.textContent="\u2713 "+T.wn;setTimeout(()=>{st.textContent=""},1500)},500)});
  const row=document.createElement("div");row.className="vw-row";
  const cb=document.createElement("button");cb.type="button";cb.className="vw-cmp";cb.textContent=T.wc;row.appendChild(cb);
  const dl=document.createElement("button");dl.type="button";dl.className="vw-dl";dl.textContent=T.wd;dl.addEventListener("click",()=>{noteSet(v.id,l,ta.value);njNotes.download()});row.appendChild(dl);row.appendChild(st);wr.appendChild(row);
  const mo=document.createElement("div");mo.className="vw-model";mo.hidden=true;
  const mh=document.createElement("b");mh.textContent=T.wm;mo.appendChild(mh);const mp=document.createElement("p");mp.textContent=O.a;mo.appendChild(mp);
  const kh2=document.createElement("b");kh2.textContent=T.wk;mo.appendChild(kh2);const ul=document.createElement("ul");O.o.forEach(x=>{const li=document.createElement("li");li.textContent=x;ul.appendChild(li)});mo.appendChild(ul);wr.appendChild(mo);
  cb.addEventListener("click",()=>{noteSet(v.id,l,ta.value);mo.hidden=!mo.hidden;cb.setAttribute("aria-expanded",String(!mo.hidden))});
  box.appendChild(wr)}
}
function noteGet(id,l){try{return localStorage.getItem("nj-note-"+id+"-"+l)||""}catch(e){return ""}}
function noteSet(id,l,t){try{t&&t.trim()?localStorage.setItem("nj-note-"+id+"-"+l,t):localStorage.removeItem("nj-note-"+id+"-"+l)}catch(e){}}
/* All notes on this device, exported as one printable HTML file (nothing is uploaded) */
window.njNotes={
 all:function(){const r=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),m=/^nj-note-(vid-[a-z0-9]+)-(en|ar)$/.exec(k||"");if(m){const t=localStorage.getItem(k);if(t&&t.trim()){const vd=(window.NJVIDEOS||[]).find(x=>x.id===m[1]);r.push({id:m[1],l:m[2],area:vd?vd.area:"",title:vd?vd.title[m[2]]:m[1],text:t})}}}}catch(e){}return r},
 count:function(){return this.all().length},
 download:function(){
  const n=this.all();if(!n.length)return;const ar=L()==="ar";const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
  const rows=n.map(x=>'<section dir="'+(x.l==="ar"?"rtl":"ltr")+'"><h2>'+esc(x.title.replace(/^(Watch: |شاهد: )/,""))+'</h2><p>'+esc(x.text).replace(/\n/g,"<br>")+'</p></section>').join("");
  const html='<!doctype html><html lang="'+(ar?"ar":"en")+'" dir="'+(ar?"rtl":"ltr")+'"><meta charset="utf-8"><title>Nujoom Mission Lab: my notes</title><style>body{font:16px/1.7 system-ui,sans-serif;max-width:720px;margin:24px auto;padding:0 16px;color:#111}h1{font-size:22px}section{border-top:1px solid #ccc;padding:8px 0}h2{font-size:17px;margin:6px 0}</style><h1>'+(ar?"ملاحظاتي من معمل مهام نجوم":"My notes from Nujoom Mission Lab")+'</h1><p>'+new Date().toISOString().slice(0,10)+' \u00b7 '+n.length+'</p>'+rows;
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([html],{type:"text/html"}));a.download="nujoom-my-notes.html";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
};
function objGet(id,i){try{return localStorage.getItem("nj-obj-"+id+"-"+i)==="1"}catch(e){return false}}
function objSet(id,i,v){try{v?localStorage.setItem("nj-obj-"+id+"-"+i,"1"):localStorage.removeItem("nj-obj-"+id+"-"+i)}catch(e){}}
function objDone(id){const o=window.LOBJ&&window.LOBJ[id];if(!o||!o.en||!o.en.o)return false;const n=o.en.o.length;for(let i=0;i<n;i++)if(!objGet(id,i))return false;return true}
/* v154: contents list per section, previous/next bar per lesson, robotics lessons in teaching order */
function go(el){if(el)el.scrollIntoView({behavior:"smooth",block:"start"})}
function organise(){
 const intro=document.getElementById("vid-robotintro"),ohm=document.getElementById("vid-ohm");
 if(intro&&ohm&&intro.parentNode===ohm.parentNode&&intro.nextElementSibling!==ohm)ohm.before(intro);
 const rb=document.getElementById("area-robotics");const pr=document.getElementById("vid-prn"),el=document.getElementById("elec");
 if(rb&&pr&&el&&(pr.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)){
  const ids=["vid-robotintro","vid-ohm","vid-brd","vid-pwr","vid-sig","vid-pwm","vid-bus","vid-mot","vid-btn","vid-nlt"];
  const rows=[...rb.querySelectorAll(".vid-panel")].filter(x=>ids.includes(x.id));
  rows.forEach(x=>pr.parentNode.insertBefore(x,pr));pr.parentNode.insertBefore(el,pr)}
 const l=L();const T=TX[l]||TX.en;
 document.querySelectorAll(".vid-toc").forEach(x=>x.remove());
 const byId={};VIDEOS.forEach(v=>byId[v.id]=v);
 document.querySelectorAll(".area").forEach(ar=>{
  const ps=[...ar.querySelectorAll(".vid-panel")].filter(p=>byId[p.id]);
  const groups=[];ps.forEach(p=>{const g=groups[groups.length-1];if(g&&g[g.length-1].nextElementSibling===p)g.push(p);else groups.push([p])});
  groups.forEach((g,gi)=>{
   const toc=document.createElement("nav");toc.className="vid-toc";toc.id="toc-"+ar.id+"-"+gi;toc.setAttribute("aria-label",T.toc);
   const h=document.createElement("h3");h.textContent=T.toc+" \u00b7 "+g.length;toc.appendChild(h);
   const ol=document.createElement("ol");
   g.forEach((p,i)=>{const t=clean(byId[p.id].title[l]);const li=document.createElement("li");const a=document.createElement("button");a.type="button";a.innerHTML="<i></i><span></span>";a.querySelector("i").textContent=objDone(p.id)?"\u2713":i+1;a.querySelector("span").textContent=t.charAt(0).toUpperCase()+t.slice(1);a.addEventListener("click",()=>go(p));li.appendChild(a);ol.appendChild(li)});
   toc.appendChild(ol);g[0].parentNode.insertBefore(toc,g[0]);
   g.forEach((p,i)=>{
    let nv=p.querySelector(".vid-nav");if(nv)nv.remove();
    nv=document.createElement("div");nv.className="vid-nav";
    const mk=(txt,fn,dis)=>{const b=document.createElement("button");b.type="button";b.textContent=txt;if(dis)b.disabled=true;else b.addEventListener("click",fn);nv.appendChild(b)};
    mk(T.prev,()=>go(g[i-1]),i===0);mk(T.top,()=>go(toc));mk(T.next,()=>go(g[i+1]),i===g.length-1);
    p.appendChild(nv)})})})}
/* only one video plays at a time */
document.addEventListener("play",e=>{if(!e.target||e.target.tagName!=="VIDEO")return;document.querySelectorAll("video").forEach(x=>{if(x!==e.target&&!x.paused)x.pause()})},true);
function mediaUrl(v,s){return v.localMedia?s:mu(s)}
window.njVideoMediaUrl=mediaUrl;
/* Transcripts: transcripts.js (generated by tools/gen_transcripts.py) is lazy-loaded
   on first toggle click or site search, and stays outside bundle.js. */
let trPromise=null;
function loadTranscripts(){
 if(window.NJTRANSCRIPTS)return Promise.resolve(window.NJTRANSCRIPTS);
 if(trPromise)return trPromise;
 trPromise=new Promise((resolve,reject)=>{
  const s=document.createElement("script");s.src="transcripts.js?v=1";s.async=true;
  s.onload=()=>window.NJTRANSCRIPTS?resolve(window.NJTRANSCRIPTS):reject(new Error("transcripts empty"));
  s.onerror=()=>{trPromise=null;s.remove();reject(new Error("transcripts load failed"))};
  document.head.appendChild(s)});
 return trPromise}
window.njLoadTranscripts=loadTranscripts;
const TRTX={en:{loading:"Loading transcript…",error:"Transcript could not be loaded. Check your connection and try again.",derived:"No narration script on file for this video, so this is the lesson text and objectives.",none:"No transcript for this video yet."},
ar:{loading:"جارٍ تحميل النص المكتوب…",error:"تعذّر تحميل النص المكتوب. تحقق من الاتصال وحاول مرة أخرى.",derived:"لا يوجد نص تعليق صوتي محفوظ لهذا الفيديو، لذا هذا هو نص الدرس وأهدافه.",none:"لا يوجد نص مكتوب لهذا الفيديو بعد."}};
function mountTranscript(sec,v){
 const wrap=sec.querySelector(".vid-wrap");if(!wrap)return;
 const btn=document.createElement("button");btn.type="button";btn.className="vid-tr-btn";
 btn.textContent="النص المكتوب / Transcript";btn.setAttribute("aria-expanded","false");
 const box=document.createElement("div");box.className="vid-transcript";box.hidden=true;
 box.id="tr-"+v.id;btn.setAttribute("aria-controls",box.id);
 wrap.insertAdjacentElement("afterend",box);wrap.insertAdjacentElement("afterend",btn);
 let loaded=false;
 const fill=()=>{
  const l=L();const T=TRTX[l];
  const e=window.NJTRANSCRIPTS&&window.NJTRANSCRIPTS[v.id];
  box.innerHTML="";box.dir=l==="ar"?"rtl":"ltr";
  if(!e){const p=document.createElement("p");p.textContent=T.none;box.appendChild(p);return}
  const kidTxt=isKid()&&e.kid&&e.kid[l];
  if(e.src==="derived"&&!kidTxt){const n=document.createElement("p");n.className="vid-tr-note";n.textContent=T.derived;box.appendChild(n)}
  String(kidTxt||e[l]||e.en||"").split(/\n{2,}/).forEach(par=>{const p=document.createElement("p");p.textContent=par;box.appendChild(p)})};
 btn.addEventListener("click",()=>{
  const open=box.hidden;
  box.hidden=!open;btn.setAttribute("aria-expanded",String(open));sec.dataset.trOpen=open?"1":"";
  if(!open||loaded)return;
  box.dir=L()==="ar"?"rtl":"ltr";box.textContent=TRTX[L()].loading;
  loadTranscripts().then(()=>{loaded=true;fill()}).catch(()=>{box.textContent=TRTX[L()].error})});
 if(sec.dataset.trOpen==="1")btn.click();
}
function mount(v){
 const area=document.getElementById("area-"+v.area);if(!area)return;
 let sec=document.getElementById(v.id);
 if(v.kidsOnly&&!isKid()){if(sec)sec.remove();return}
 if(!sec){
  sec=document.createElement("section");sec.className="panel vid-panel";sec.id=v.id;
  const ref=document.getElementById(v.before);
  if(ref&&ref.parentNode)ref.parentNode.insertBefore(sec,ref);else area.firstElementChild&&area.firstElementChild.prepend(sec);
 }
 const l=L();const kd=isKid()&&KIDV[v.id]?KIDV[v.id]:"";const key=l+(isKid()&&v.area==="robotics"?"k":kd?"k":"");if(sec.dataset.l===key)return;sec.dataset.l=key;
 sec.classList.toggle("land",!!v.land||(l==="ar"&&!!v.landAr));
 const q="?v="+VIDEO_V;
 const sq=seqInfo(v);const seq=l==="ar"?`الدرس ${sq.n} من ${sq.N}`+(sq.next?` · التالي: ${clean(sq.next.title.ar)}`:" · الدرس الأخير"):`Lesson ${sq.n} of ${sq.N}`+(sq.next?` · Next: ${clean(sq.next.title.en)}`:" · Last one");
 sec.innerHTML=`<h2>${v.title[l]}</h2><p class="vid-seq">${seq}</p><p class="hint">${v.hint[l]}</p>
  <div class="vid-wrap"><video controls playsinline preload="none"${isKid()&&KID_B64[l]&&KID_B64[l][v.id]?` data-b64="${KID_B64[l][v.id]}:${l}"`:""} data-poster="${mediaUrl(v,kd?"media/"+kd+"-kid-"+l+".jpg":v.poster[l])}${q}" data-src="${mediaUrl(v,kd?"media/"+kd+"-kid-"+l+".mp4":v.src[l])}${q}"></video></div>
  ${v.credit?`<p class="vid-credit">${v.credit[l]}</p>`:""}`;
 if(v.recap){const [p1,p2,q,a]=v.recap[l];const T=TX[l];sec.insertAdjacentHTML("beforeend",`<div class="vid-text"><h3>${T.lt}</h3><p>${p1}</p><p>${p2}</p><div class="vid-chk"><h3>${T.ck}</h3><p class="vc-q">${q}</p><details><summary>${T.show}</summary><p class="vc-a">${a}</p></details></div></div>`)}
 mountTranscript(sec,v);lazyVid(sec);fillText(sec,v);
}
/* load poster + source only when the panel is near the screen; preload none = no video bytes until Play */
let IO=null;
function lazyVid(sec){const vid=sec.querySelector("video");if(!vid)return;
 const go=()=>{
  if(vid.dataset.b64){
   const [stem,blang]=vid.dataset.b64.split(":");
   kidB64Url(stem,blang,"jpg","image/jpeg").then(u=>{vid.poster=u}).catch(()=>{vid.poster=vid.dataset.poster});
   kidB64Url(stem,blang,"mp4","video/mp4").then(u=>{vid.src=u;vid.preload="none"})
    .catch(()=>{vid.src=vid.dataset.src;vid.preload="none"});
  }else{vid.poster=vid.dataset.poster;vid.src=vid.dataset.src;vid.preload="none"}
 };
 if(!("IntersectionObserver"in window)){go();return}
 IO=IO||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){IO.unobserve(e.target);e.target._go()}}),{rootMargin:"400px 0px"});
 vid._go=go;IO.observe(vid);
}
Object.defineProperty(window,"NJVIDEOS",{get:activeVideos,configurable:true});
function run(){addSub();VIDEOS.forEach(mount);if(typeof renderSubnav==="function")renderSubnav();organise();setTimeout(()=>{VIDEOS.forEach(v=>{const sec=document.getElementById(v.id);if(sec)fillText(sec,v)});organise()},120)}
(window.EXT_RENDER=window.EXT_RENDER||[]).push(run);
run();
})();
