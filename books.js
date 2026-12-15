"use strict";
/* Nujoom Library: curated, verified reading list per track and level (v1, 2026-12-02).
   Publisher / official links only, every URL checked live before shipping.
   Lesson integration: LESSON_BOOKS maps a lesson's EN title to book ids;
   common.js renders the "Keep reading" line from it. */
(function(){
const BOOKS=[
 /* ----- space ----- */
 {id:"curtis",ti:"Orbital Mechanics for Engineering Students",au:"Howard D. Curtis",ed:"4th ed., 2021 · Butterworth-Heinemann (Elsevier)",lv:"advanced",tracks:["space"],url:"https://www.educate.elsevier.com/book/details/9780128240250",
  use:{en:"The reference we build our orbit lessons on: the six orbital elements, eccentricity and orbit types, transfers and delta-v. Ch.2 covers the two-body problem and orbit shapes; Ch.4 covers the six orbital elements.",ar:"المرجع الذي بُنيت عليه دروس المدارات لدينا: العناصر المدارية الستة، واللامركزية وأنواع المدارات، والانتقالات ودلتا-v. الفصل الثاني فيه مسألة الجسمين وأشكال المدارات، والفصل الرابع فيه العناصر المدارية الستة."},
  who:{en:"Serious students ready for the real equations, step by step with examples.",ar:"للطلاب الجادين الذين يريدون المعادلات الحقيقية، خطوة بخطوة مع الأمثلة."}},
 {id:"sutton",ti:"Rocket Propulsion Elements",au:"George P. Sutton & Oscar Biblarz",ed:"9th ed., 2017 · Wiley",lv:"advanced",tracks:["space","cubesat"],url:"https://www.wiley.com/en-us/Rocket+Propulsion+Elements,+9th+Edition-p-9781118753651",
  use:{en:"The classic on how rockets and their engines actually work: thrust, the rocket equation, propellants and nozzle design.",ar:"المرجع الكلاسيكي في كيفية عمل الصواريخ ومحركاتها فعلًا: الدفع، ومعادلة الصاروخ، والوقود، وتصميم الفوهة."},
  who:{en:"Anyone who finished our rocket equation lesson and wants the full engineering picture.",ar:"لكل من أنهى درس معادلة الصاروخ لدينا ويريد الصورة الهندسية الكاملة."}},
 {id:"smad",ti:"Space Mission Engineering: The New SMAD",au:"James Wertz, David Everett & Jeffrey Puschell (eds.)",ed:"2011 · Microcosm Press",lv:"advanced",tracks:["space","cubesat"],url:"https://microcosmpress.com/publishing/space-mission-engineering-the-new-smad/",
  use:{en:"The standard reference for designing a whole space mission: requirements, subsystems, budgets and trades.",ar:"المرجع القياسي لتصميم مهمة فضائية كاملة: المتطلبات والأنظمة الفرعية والميزانيات والمقايضات."},
  who:{en:"Builders moving from single subsystems to designing a complete satellite.",ar:"لمن يبني ويريد الانتقال من نظام فرعي واحد إلى تصميم قمر صناعي كامل."}},
 {id:"hadfield",ti:"An Astronaut's Guide to Life on Earth",au:"Chris Hadfield",ed:"2013 · Hachette",lv:"starter",tracks:["space"],url:"https://shop.hachettebookgroup.com/products/an-astronauts-guide-to-life-on-earth",
  use:{en:"What spaceflight is really like, told by a commander of the International Space Station - preparation, teamwork and thinking clearly under pressure.",ar:"صورة الطيران الفضائي على حقيقته، يرويها قائد محطة الفضاء الدولية: التحضير وروح الفريق والتفكير بهدوء تحت الضغط."},
  who:{en:"A first book for anyone who loves space, no math needed.",ar:"أول كتاب لكل من يحب الفضاء، دون أي رياضيات."}},
 /* ----- robotics ----- */
 {id:"monk",ti:"Programming the Raspberry Pi: Getting Started with Python",au:"Simon Monk",ed:"3rd ed., 2021 · McGraw-Hill",lv:"starter",tracks:["robotics"],url:"https://www.mhprofessional.com/programming-the-raspberry-pi-third-edition-9781264257355",
  use:{en:"The friendly path from your first Python line to reading buttons and driving LEDs and motors on real pins - exactly our first robotics lessons.",ar:"الطريق اللطيف من أول سطر بايثون إلى قراءة الأزرار وتشغيل الـ LED والمحركات على أطراف حقيقية، وهو بالضبط موضوع أولى دروسنا في الروبوتات."},
  who:{en:"Total beginners with a Pi in hand.",ar:"للمبتدئين تمامًا ومعهم راسبيري باي."}},
 {id:"craig",ti:"Introduction to Robotics: Mechanics and Control",au:"John J. Craig",ed:"4th ed., 2018 · Pearson",lv:"advanced",tracks:["robotics"],url:"https://www.pearson.com/en-us/subject-catalog/p/introduction-to-robotics-mechanics-and-control/P200000003304/9780137848744",
  use:{en:"The standard university text on robot arms: kinematics, dynamics and control - the math behind how arms and joints move.",ar:"الكتاب الجامعي المعتمد في أذرع الروبوت: الكينماتيكا والديناميكا والتحكم، أي الرياضيات الكامنة وراء حركة الأذرع والمفاصل."},
  who:{en:"Students who want to go from driving motors to controlling real manipulators.",ar:"للطلاب الذين يريدون الانتقال من تشغيل المحركات إلى التحكم في أذرع حقيقية."}},
 {id:"handbook",ti:"Springer Handbook of Robotics",au:"Bruno Siciliano & Oussama Khatib (eds.)",ed:"2nd ed., 2016 · Springer",lv:"advanced",tracks:["robotics","rover"],url:"https://link.springer.com/book/10.1007/978-3-319-32552-1",
  use:{en:"The encyclopedia of the field: sensing, estimation (including Kalman filters), control, locomotion and field robots, each chapter by its specialists.",ar:"موسوعة المجال: الحساسات والتقدير (ومنها مرشحات كالمان) والتحكم والحركة والروبوتات الميدانية، وكل فصل يكتبه متخصصون فيه."},
  who:{en:"A reference to grow into, one chapter at a time.",ar:"مرجع تكبر معه، فصلًا فصلًا."}},
 /* ----- ai ----- */
 {id:"mlkids",ti:"Machine Learning for Kids",au:"Dale Lane",ed:"2021 · No Starch Press",lv:"starter",tracks:["ai"],url:"https://nostarch.com/machine-learning-kids",
  use:{en:"Hands-on AI projects you build in a browser - train text, image and number models with no setup, exactly the spirit of our AI track.",ar:"مشروعات ذكاء اصطناعي عملية تبنيها في المتصفح: درّب نماذج للنصوص والصور والأرقام دون أي تجهيز، بروح مسار الذكاء الاصطناعي لدينا."},
  who:{en:"Kids and absolute beginners.",ar:"للأطفال والمبتدئين تمامًا."}},
 {id:"handsml",ti:"Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow",au:"Aurélien Géron",ed:"3rd ed., 2022 · O'Reilly",lv:"builder",tracks:["ai"],url:"https://www.oreilly.com/library/view/hands-on-machine-learning/9781098125967/",
  use:{en:"The practical classic: regression, classification, overfitting, evaluation and neural nets, all with real code - the natural next step after our lessons.",ar:"المرجع العملي الكلاسيكي: الانحدار والتصنيف وفرط التلاؤم والتقييم والشبكات العصبية، كله بشيفرة حقيقية، وهو الخطوة الطبيعية بعد دروسنا."},
  who:{en:"Learners who finished our AI track and want to build for real.",ar:"لمن أنهى مسار الذكاء الاصطناعي ويريد أن يبني بجدية."}},
 {id:"aima",ti:"Artificial Intelligence: A Modern Approach",au:"Stuart Russell & Peter Norvig",ed:"4th ed., 2021 · Pearson",lv:"advanced",tracks:["ai"],url:"https://aima.cs.berkeley.edu/",
  use:{en:"The standard AI textbook, from search and logic to learning and probabilistic reasoning - the theory backbone under everything we call AI.",ar:"الكتاب القياسي في الذكاء الاصطناعي، من البحث والمنطق للتعلم والاستدلال الاحتمالي - العمود النظري لكل ما نسميه ذكاء اصطناعي."},
  who:{en:"University students; heavy but complete.",ar:"طلبة الجامعة؛ ثقيل لكنه شامل."}},
 {id:"dl",ti:"Deep Learning",au:"Ian Goodfellow, Yoshua Bengio & Aaron Courville",ed:"2016 · MIT Press",lv:"advanced",tracks:["ai"],url:"https://www.deeplearningbook.org/",
  use:{en:"The deep learning textbook: gradient descent, backpropagation and the math of modern networks. Free to read legally on the official site.",ar:"كتاب التعلم العميق: الانحدار التدريجي والانتشار الخلفي ورياضيات الشبكات الحديثة. متاح للقراءة مجانًا وبشكل قانوني على موقعه الرسمي."},
  who:{en:"Readers comfortable with linear algebra who want the full theory.",ar:"للقارئ المرتاح للجبر الخطي ومن يريد النظرية الكاملة."}},
 /* ----- cubesat ----- */
 {id:"cubehb",ti:"The CubeSat Handbook",au:"Chantal Cappelletti, Simone Battistini & Benjamin Malphrus (eds.)",ed:"1st ed., 2021 · Academic Press (Elsevier)",lv:"builder",tracks:["cubesat"],url:"https://shop.elsevier.com/books/cubesat-handbook/cappelletti/978-0-12-817884-3",
  use:{en:"From the people who flew CubeSats: every subsystem, missions, regulations and lessons learned - our CubeSat track's companion.",ar:"من أناس أطلقوا كيوبسات فعلًا: كل الأنظمة الفرعية والمهمات واللوائح والدروس المستفادة، وهو رفيق مسار الكيوبسات."},
  who:{en:"Anyone designing their first real CubeSat.",ar:"لكل من يصمم أول كيوبسات حقيقي له."}},
 {id:"nasa101",ti:"NASA CubeSat Launch Initiative - Resources",au:"NASA",ed:"Official NASA page (online)",lv:"starter",tracks:["cubesat"],url:"https://www.nasa.gov/kennedy/launch-services-program/cubesat-launch-initiative/cubesat-launch-initiative-resources/",
  use:{en:"NASA's official CubeSat documents, including the CubeSat 101 handbook: how a student satellite gets designed, reviewed and flown, straight from the source.",ar:"وثائق ناسا الرسمية عن الكيوبسات، ومنها دليل CubeSat 101: كيف يُصمَّم قمر طلابي ويُراجَع ويُطلَق، من المصدر مباشرة."},
  who:{en:"Teams and students aiming at a real launch opportunity.",ar:"للفرق والطلاب الساعين إلى فرصة إطلاق حقيقية."}},
 /* ----- rover ----- */
 {id:"curiosity",ti:"The Design and Engineering of Curiosity",au:"Emily Lakdawalla",ed:"2018 · Springer / Praxis",lv:"builder",tracks:["rover"],url:"https://link.springer.com/book/10.1007/978-3-319-68146-7",
  use:{en:"How a real Mars rover is designed, system by system: mobility, power, cameras and science tools, told by the journalist who covered it for years.",ar:"كيف تُصمَّم مركبة مريخية حقيقية، نظامًا نظامًا: الحركة والطاقة والكاميرات والأدوات العلمية، تحكيها الصحفية التي غطّتها سنين."},
  who:{en:"Rover fans who want engineering depth without a textbook's dryness.",ar:"لعشاق الروفر الذين يريدون عمقًا هندسيًا دون جفاف الكتب الدراسية."}},
 {id:"corke",ti:"Robotics, Vision and Control",au:"Peter Corke",ed:"3rd ed., 2023 · Springer",lv:"advanced",tracks:["rover","robotics"],url:"https://link.springer.com/book/10.1007/978-3-031-06469-2",
  use:{en:"Algorithms for seeing and moving robots: vision, visual odometry, navigation and control, with MATLAB/Python toolboxes - the math under our autonomy lessons.",ar:"خوارزميات الرؤية وتحريك الروبوتات: الرؤية والملاحة البصرية والملاحة والتحكم، مع أدوات MATLAB/Python ، وهي الرياضيات الكامنة تحت دروس القيادة الذاتية."},
  who:{en:"Builders going from teleop to real autonomy.",ar:"لمن يبني ويريد الانتقال من التحكم عن بُعد إلى قيادة ذاتية حقيقية."}},
 {id:"roving",ti:"Roving Mars",au:"Steve Squyres",ed:"2005 · Hachette",lv:"starter",tracks:["rover"],url:"https://www.hachette.co.uk/titles/steven-squyres/roving-mars/9781401308513/",
  use:{en:"The story of Spirit and Opportunity by the scientist who led them - how a rover mission gets proposed, built, landed and driven.",ar:"قصة سبيريت وأوبورتيونيتي بلسان العالم الذي قادهما: كيف تُقترح مهمة الروفر وتُبنى وتهبط وتُقاد."},
  who:{en:"Everyone; a story first, engineering second.",ar:"للجميع؛ القصة أولًا والهندسة ثانيًا."}}
];
const BOOKS_BY_ID={};BOOKS.forEach(b=>BOOKS_BY_ID[b.id]=b);
const LESSON_BOOKS={
 "What is an orbit?":["curtis","hadfield"],
 "Kepler's three laws":["curtis"],
 "Hohmann transfer and delta-v":["curtis"],
 "LEO — Low Earth Orbit":["curtis"],
 "MEO — Medium Earth Orbit":["curtis"],
 "GEO — Geostationary Orbit":["curtis"],
 "SSO — Sun-synchronous orbit":["curtis"],
 "HEO — Molniya and other elliptical orbits":["curtis"],
 "Orbital mechanics math: vis-viva and delta-v":["curtis","sutton"],
 "Hohmann transfers, step by step":["curtis"],
 "Rockets and the rocket equation":["sutton"],
 "Anatomy of a satellite":["smad"],
 "Hello, Space! — your first program":["monk"],
 "GPIO — Python meets hardware":["monk"],
 "Button input — reading the world":["monk"],
 "Line-following robot":["monk","craig"],
 "PID control: making motors behave":["craig","handbook"],
 "Sensor fusion with a Kalman filter":["handbook","corke"],
 "What is machine learning?":["mlkids","aima"],
 "Your first model: linear regression":["handsml"],
 "Classification with k-NN":["handsml"],
 "Overfitting: memorising is not learning":["handsml"],
 "A tiny neural network":["dl","handsml"],
 "Gradient descent, the math":["dl","aima"],
 "Is the model any good? Accuracy, precision, recall":["handsml","aima"],
 "Space project: spot a bad sensor reading":["mlkids"],
 "What is a CubeSat?":["nasa101","cubehb"],
 "Structure and sizes":["cubehb"],
 "Subsystems overview":["cubehb","smad"],
 "Attitude control (ADCS)":["cubehb","smad"],
 "Communications":["cubehb","smad"],
 "Thermal design":["cubehb","smad"],
 "From idea to launch":["nasa101","cubehb"],
 "Designing the ADCS control loop":["cubehb","smad"],
 "CubeSat link budget by the numbers":["smad","cubehb"],
 "Why send rovers?":["roving","curiosity"],
 "The rocker-bogie suspension":["curiosity"],
 "Power on another world":["curiosity"],
 "Science tools and samples":["curiosity"],
 "How a drive actually happens":["roving","curiosity"],
 "Knowing where you are":["corke"],
 "SLAM: mapping while moving":["corke","handbook"],
 "Visual odometry, under the hood":["corke"],
 "Path planning with cost maps":["corke"]
};
const T={
 en:{nav:"Library",h:"The Library",sub:"Real books, picked for each track - every link goes to the publisher's or official page.",
  all:"All",lv:{starter:"Getting started",builder:"Build with it",advanced:"Going deep"},
  use:"What it's for",who:"Who it suits",visit:"Publisher page",read:"Keep reading"},
 ar:{nav:"المكتبة",h:"المكتبة",sub:"كتب حقيقية مختارة لكل مسار - كل رابط يأخذك إلى صفحة الناشر أو الموقع الرسمي.",
  all:"الكل",lv:{starter:"مبتدئ",builder:"متوسط",advanced:"متعمق"},
  use:"لماذا يفيدك",who:"لمن يناسب",visit:"صفحة الناشر",read:"قراءة إضافية"}
};
const TRACK_LABEL={robotics:{en:"Robotics",ar:"روبوتات"},space:{en:"Space",ar:"فضاء"},ai:{en:"AI",ar:"ذكاء اصطناعي"},cubesat:{en:"CubeSats",ar:"كيوبسات"},rover:{en:"Rovers",ar:"روفرز"}};
let filter="all";
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function render(){
  const root=document.getElementById("booksRoot");if(!root)return;
  const t=T[typeof LANG!=="undefined"&&LANG==="ar"?"ar":"en"];
  const chips=[["all",t.all]].concat(Object.keys(TRACK_LABEL).map(k=>[k,TRACK_LABEL[k][LANG==="ar"?"ar":"en"]]));
  let html='<div class="bk-head"><h2>'+t.h+'</h2><p>'+t.sub+'</p><div class="bk-chips">'+
    chips.map(c=>'<button type="button" class="bk-chip'+(filter===c[0]?" on":"")+'" data-bk="'+c[0]+'">'+esc(c[1])+'</button>').join("")+'</div></div><div class="bk-grid">';
  const list=BOOKS.filter(b=>filter==="all"||b.tracks.includes(filter));
  for(const b of list){
    html+='<div class="bk-card"><div class="bk-top"><span class="bk-lv '+b.lv+'">'+t.lv[b.lv]+'</span>'+
      b.tracks.map(tr=>'<span class="bk-tr">'+esc(TRACK_LABEL[tr][LANG==="ar"?"ar":"en"])+'</span>').join("")+'</div>'+
      '<h3>'+esc(b.ti)+'</h3><div class="bk-au">'+esc(b.au)+' · '+esc(b.ed)+'</div>'+
      '<p><b>'+t.use+':</b> '+esc(b.use[LANG==="ar"?"ar":"en"])+'</p>'+
      '<p class="bk-who"><b>'+t.who+':</b> '+esc(b.who[LANG==="ar"?"ar":"en"])+'</p>'+
      '<a class="bk-link" href="'+b.url+'" target="_blank" rel="noopener">'+t.visit+' ↗</a></div>';
  }
  html+='</div>';
  root.innerHTML=html;
  root.querySelectorAll("[data-bk]").forEach(c=>c.addEventListener("click",()=>{filter=c.dataset.bk;render()}));
}
window.LESSON_BOOKS=LESSON_BOOKS;window.BOOKS_BY_ID=BOOKS_BY_ID;
try{(window.EXT_RENDER=window.EXT_RENDER||[]).push(render)}catch(e){}
window.addEventListener("load",()=>setTimeout(render,0));
new MutationObserver(()=>render()).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
})();
