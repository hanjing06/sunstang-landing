import { loading } from "@/content/screens";

// ─────────────────────────────────────────────────────────────
// Decides whether the loading screen shows, and takes it away.
//
// It shows for two reasons: the connection is slow (any page, until the page has loaded), or it is
// the first look at the home page this visit (everyone, only as long as the animation needs).
//
// It runs as an inline script in <head> (app/layout.tsx), not as React, because it has to work
// before any other file has arrived. It never touches React's markup: it only sets attributes
// on <html>, and loading.css does the rest.
//
//   data-loading="show"     covering the page
//   data-loading="closing"  the wordmark's window shuts, page still hidden
//   data-loading="leaving"  fading out, page live underneath
//   data-loading-home       on the home page: the wordmark waits on the header's baseline
//   data-landed             the wordmark is becoming the header of this page (see land())
//
// Without JavaScript nothing is set, so the page simply shows. In development, add ?loading to any
// URL to hold the screen open while you work on it (Escape still closes it).
// ─────────────────────────────────────────────────────────────

const { openingOnHome, slowAfter, minShow, giveUpAfter } = loading;

/** sessionStorage key that marks the opening as seen. */
const SEEN = "sunstang-opening-seen";

/** How long the exit takes. Match the closing and leaving animations in loading.css. */
const CLOSE_MS = 450;
const LEAVE_MS = 700;

const holdForDesign =
  process.env.NODE_ENV === "development" ? `new URLSearchParams(location.search).has("loading")` : "false";

export const loadingGate = !loading.enabled
  ? ""
  : `(function(){try{
var h=document.documentElement,hold=${holdForDesign},c=navigator.connection;
if(h.dataset.intro)return;
var slow=performance.now()>=${slowAfter}||!!(c&&/2g|3g/.test(c.effectiveType||"")),opening=false;
if(${openingOnHome}&&location.pathname==="/"){
// Storage can be blocked: then there is no way to play it only once, so don't play it.
try{opening=!sessionStorage.getItem("${SEEN}")&&!location.hash&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
sessionStorage.setItem("${SEEN}","1");}catch(e){opening=false;}}
if(!hold&&!slow&&!opening)return;
h.dataset.loading="show";
if(location.pathname==="/")h.dataset.loadingHome="";
var t0=performance.now(),over=false;
function end(){
if(over)return;over=true;
removeEventListener("keydown",key);
h.dataset.loading="closing";
setTimeout(function(){land();h.dataset.loading="leaving";},${CLOSE_MS});
setTimeout(function(){delete h.dataset.loading;},${CLOSE_MS + LEAVE_MS});}
// Measure from the shut wordmark to the page's own one, so the first can turn into the second.
function land(){
var m=document.querySelector(".loading-mark"),g=document.querySelector("[data-loading-target]");
if(!m||!g)return;
// First, so the header drops its own entrance and is measured where it will really be.
h.dataset.landed="";
var a=m.getBoundingClientRect(),b=g.getBoundingClientRect();
if(!a.width||b.bottom<=0||b.top>=innerHeight){delete h.dataset.landed;return;}
h.style.setProperty("--land-x",(b.left+b.width/2-a.left-a.width/2)+"px");
h.style.setProperty("--land-y",(b.top+b.height/2-a.top-a.height/2)+"px");
h.style.setProperty("--land-scale",b.width/a.width);}
function key(e){if(e.key==="Escape")end();}
function loaded(){setTimeout(end,Math.max(0,${minShow}-(performance.now()-t0)));}
addEventListener("keydown",key);
if(!hold){if(slow)addEventListener("load",loaded);else document.addEventListener("DOMContentLoaded",loaded);setTimeout(end,${giveUpAfter});}
}catch(e){delete document.documentElement.dataset.loading;}})();`;
