"use strict";
/* Theme toggle: dark/light. Priority: saved choice > system preference > dark.
   The initial theme is applied by an inline script in <head> to avoid a flash. */
(function(){
  const KEY="nj-theme";
  const root=document.documentElement;
  const mq=window.matchMedia("(prefers-color-scheme: light)");
  const COLORS={dark:"#050b1b",light:"#eef2fb"};

  function stored(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function current(){return root.dataset.theme==="light"?"light":"dark"}
  function label(){
    const ar=(root.lang||"").toLowerCase().startsWith("ar");
    return current()==="dark"?(ar?"التبديل إلى الوضع الفاتح":"Switch to light mode")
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
      if(sun)sun.hidden=t!=="dark";   /* dark mode: sun = tap for light */
      if(moon)moon.hidden=t!=="light";
    }
  }
  function apply(t){root.dataset.theme=t;paint()}

  window.NJTHEME={
    toggle(){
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
