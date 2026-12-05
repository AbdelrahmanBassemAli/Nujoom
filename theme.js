"use strict";
/* Theme toggle: dark/light. Priority: saved choice > system preference > dark.
   The initial theme is applied by an inline script in <head> to avoid a flash. */
(function(){
  const KEY="nj-theme";
  const root=document.documentElement;
  const mq=window.matchMedia("(prefers-color-scheme: light)");
  const COLORS={dark:"#050b1b",light:"#eef2fb",emerald:"#0b4a33"};
  const PREV="nj-theme-prev";

  function stored(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function current(){var t=root.dataset.theme;return t==="light"||t==="emerald"?t:"dark"}
  function sys(){return mq.matches?"light":"dark"}
  function label(){
    const ar=(root.lang||"").toLowerCase().startsWith("ar");
    const c=current();
    if(c==="emerald")return ar?"الرجوع إلى الثيم الفضائي":"Back to the space theme";
    return c==="dark"?(ar?"التبديل إلى الوضع الفاتح":"Switch to light mode")
                              :(ar?"التبديل إلى الوضع الداكن":"Switch to dark mode");
  }
  function paint(){
    const t=current();
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.setAttribute("content",COLORS[t]);
    const b=document.getElementById("themeBtn");
    if(b){
      const l=label();
      b.setAttribute("aria-label",l);
      b.setAttribute("title",l);
      const sun=b.querySelector(".tb-sun"),moon=b.querySelector(".tb-moon");
      if(sun)sun.hidden=t!=="dark"&&t!=="emerald";   /* dark mode: sun = tap for light */
      if(moon)moon.hidden=t!=="light";
    }
  }
  function apply(t){root.dataset.theme=t;paint()}

  window.NJTHEME={
    emerald(on){
      if(on){
        if(current()!=="emerald"){try{localStorage.setItem(PREV,current())}catch(e){}}
        try{localStorage.setItem(KEY,"emerald")}catch(e){}
        apply("emerald");
      }else{
        let p=null;try{p=localStorage.getItem(PREV)}catch(e){}
        if(p!=="light"&&p!=="dark")p=sys();
        try{localStorage.setItem(KEY,p)}catch(e){}
        apply(p);
      }
      document.dispatchEvent(new Event("nj-themechange"));
    },
    isEmerald(){return current()==="emerald"},
    toggle(){
      if(current()==="emerald"){window.NJTHEME.emerald(false);return}
      const t=current()==="dark"?"light":"dark";
      try{localStorage.setItem(KEY,t)}catch(e){}
      apply(t);
    },
    paint
  };

  document.addEventListener("DOMContentLoaded",()=>{
    const b=document.getElementById("themeBtn");
    if(b)b.addEventListener("click",()=>window.NJTHEME.toggle());
    paint();
  });

  /* Follow the system only while the user has not chosen explicitly. */
  if(mq.addEventListener)mq.addEventListener("change",e=>{if(!stored())apply(e.matches?"light":"dark")});

  /* Keep the button label in the active language. */
  new MutationObserver(paint).observe(root,{attributes:true,attributeFilter:["lang"]});
})();
