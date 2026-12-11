/* Progressive enhancement: native HTML remains the fallback for all essential content. */
(() => {
  "use strict";
  document.documentElement.classList.add("enhanced");
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-navigation");
  const narrow = window.matchMedia("(max-width: 900px)");
  function setMenu(open) { if (!menu || !nav) return; menu.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); }
  function syncMenu() { if (!menu) return; menu.hidden = !narrow.matches; setMenu(false); }
  if (menu && nav) {
    syncMenu();
    narrow.addEventListener("change", syncMenu);
    menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { setMenu(false); menu.focus(); } });
  }
  const disclosure = document.querySelector(".contents-disclosure");
  if (disclosure) {
    const sync = () => { disclosure.open = !narrow.matches; };
    sync(); narrow.addEventListener("change", sync);
    disclosure.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { if (narrow.matches) disclosure.open = false; }));
  }
  const sectionLinks = [...document.querySelectorAll('.contents a[href^="#"]')];
  const sectionTargets = sectionLinks.map(a => document.getElementById(a.getAttribute("href").slice(1)));
  const track = document.querySelector(".reading-track span");
  if (sectionLinks.length) {
    let scheduled = false;
    function updateReading() {
      scheduled = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (track) track.style.width = (max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0) + "%";
      let current = -1;
      const offset = (document.querySelector(".header")?.getBoundingClientRect().height || 80) + 45;
      sectionTargets.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= offset) current = i; });
      sectionLinks.forEach((a,i) => i === current ? a.setAttribute("aria-current","location") : a.removeAttribute("aria-current"));
    }
    const queue = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateReading); } };
    window.addEventListener("scroll", queue, {passive:true}); window.addEventListener("resize", queue);
    updateReading();
  }
  const toolbar = document.querySelector(".project-toolbar");
  if (toolbar) {
    const cards = [...document.querySelectorAll("#project-results .project-card")];
    const buttons = [...toolbar.querySelectorAll("[data-filter]")];
    const search = toolbar.querySelector("input");
    const status = toolbar.querySelector(".filter-count");
    const empty = document.querySelector(".no-projects");
    let category = "all";
    const apply = () => {
      const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      let visible = 0;
      cards.forEach(card => {
        const text = (card.textContent + " " + card.dataset.categories).toLowerCase();
        const match = (category === "all" || card.dataset.categories.split(" ").includes(category)) && terms.every(term => text.includes(term));
        card.hidden = !match; if (match) visible++;
      });
      buttons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.filter === category)));
      status.textContent = visible + " of " + cards.length + " projects";
      empty.hidden = visible !== 0;
    };
    buttons.forEach(b => b.addEventListener("click", () => { category = b.dataset.filter; apply(); }));
    search.addEventListener("input", apply);
    toolbar.hidden = false; apply();
  }
  // Native dialog handles modal semantics and Escape. Without JS, original image links remain usable.
  const images = [...document.querySelectorAll(".evidence-preview[href], .case-cover a[href], #blade-cad .image-frame a[href]")]
    .filter(a => a.querySelector("img"));
  if (images.length && typeof HTMLDialogElement !== "undefined" && typeof HTMLDialogElement.prototype.showModal === "function") {
    const dialog = document.createElement("dialog");
    dialog.className = "figure-dialog"; dialog.setAttribute("aria-labelledby","figure-dialog-title");
    dialog.innerHTML = '<div class="figure-dialog-header"><h2 id="figure-dialog-title">Engineering figure</h2><button type="button" class="figure-close" aria-label="Close image viewer"><svg class="ui-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><div class="figure-dialog-image"><img alt=""></div><div class="figure-dialog-footer"><div class="figure-nav"><button type="button" class="figure-step" data-step="-1" aria-label="Previous figure"><svg class="ui-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button><span class="figure-count" aria-live="polite"></span><button type="button" class="figure-step" data-step="1" aria-label="Next figure"><svg class="ui-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button></div><a class="button secondary figure-original" target="_blank" rel="noopener">Open full-size original <svg class="ui-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 5h6v6M19 5l-9 9M19 13v6H5V5h6"/></svg></a></div>';
    document.body.append(dialog);
    const title=dialog.querySelector("h2"), img=dialog.querySelector("img"), count=dialog.querySelector(".figure-count"), full=dialog.querySelector(".figure-original"), close=dialog.querySelector(".figure-close"), prev=dialog.querySelector('[data-step="-1"]'), next=dialog.querySelector('[data-step="1"]');
    let current=0, trigger=null;
    function show(i) {
      if(i<0 || i>=images.length)return;
      current=i; const a=images[i], original=a.querySelector("img");
      const caption=a.closest("figure")?.querySelector("figcaption strong")?.textContent;
      title.textContent=caption || original.alt || "Engineering figure";
      img.src=a.href;img.alt=original.alt;full.href=a.href;
      count.textContent=(i+1)+" / "+images.length;prev.disabled=i===0;next.disabled=i===images.length-1;
    }
    images.forEach((a,i) => a.addEventListener("click", e => {
      if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !a.hasAttribute("href"))return;
      e.preventDefault();trigger=a;show(i);dialog.showModal();close.focus();
    }));
    close.addEventListener("click",()=>dialog.close());
    prev.addEventListener("click",()=>show(current-1));next.addEventListener("click",()=>show(current+1));
    dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
    dialog.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"){e.preventDefault();show(current-1);}if(e.key==="ArrowRight"){e.preventDefault();show(current+1);}});
    dialog.addEventListener("close",()=>{img.removeAttribute("src");trigger?.focus();});
  }
})();
