(function () {
  const PREVIEW_KEY = "fatjani_content_preview";

  function esc(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function listItems(items) {
    return items.map((i) => `<li>${esc(i)}</li>`).join("");
  }

  function renderHeader(d) {
    const nav = d.nav
      .map((n) => `<a href="${esc(n.href)}">${esc(n.label)}</a>`)
      .join("");
    return `
    <header class="top">
      <div class="container top-in">
        <a class="brand-link" href="#top">
          <img src="${esc(d.site.logo)}" alt="${esc(d.site.brandName)} Logo" width="120" height="44" />
          <span class="brand-text">${esc(d.site.brandName)}<small>${esc(d.site.brandTagline)}</small></span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-label="Menü öffnen">
          <span></span><span></span><span></span>
        </button>
        <nav>${nav}</nav>
      </div>
    </header>`;
  }

  function renderMain(d) {
    const h = d.hero;
    const chips = d.company.chips.map((c) => `<span class="chip">${esc(c)}</span>`).join("");
    const refs = d.references.images
      .map(
        (img) => `
      <a class="card ref-card" href="${esc(img.url)}" target="_blank" rel="noopener">
        <div class="media"><img src="${esc(img.url)}" alt="${esc(img.alt)}" loading="lazy" /></div>
      </a>`
      )
      .join("");
    const skills = d.skills.items
      .map(
        (s) => `
      <article class="card kompetenz-card">
        <div class="media"><img src="${esc(s.image)}" alt="${esc(s.imageAlt)}" loading="lazy" /></div>
        <div class="card-body"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>
      </article>`
      )
      .join("");
    const team = d.team.members
      .map(
        (m) => `
      <article class="card team-card">
        <div class="media"><img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" width="480" height="480" /></div>
        <div class="card-body">
          <h3>${esc(m.name)}</h3>
          <p class="role">${esc(m.role)}</p>
          <p>${esc(m.bio)}</p>
        </div>
      </article>`
      )
      .join("");

    return `
    <main id="top">
      <section class="hero">
        <div class="hero-visual" aria-hidden="true">
          <img src="${esc(h.image)}" alt="" width="1920" height="1080" />
        </div>
        <div class="container hero-grid">
          <div>
            <span class="kicker">${esc(h.kicker)}</span>
            <h1>${esc(h.title)}</h1>
            <p class="lead">${esc(h.lead)}</p>
          </div>
          <aside class="contact-card">
            <p><strong>Telefon</strong><br /><a href="tel:${esc(h.phoneLink)}">${esc(h.phone)}</a></p>
            <p><strong>Öffnungszeiten</strong><br />${esc(h.hours)}</p>
            <p><strong>Standort</strong><br />${esc(h.address)}</p>
          </aside>
        </div>
      </section>

      <section id="unternehmen">
        <div class="container">
          <h2>${esc(d.company.title)}</h2>
          ${d.company.paragraphs.map((p) => `<p class="text">${esc(p)}</p>`).join("")}
          <div class="chip-wrap">${chips}</div>
        </div>
      </section>

      <section id="referenzen">
        <div class="container">
          <h2>${esc(d.references.title)}</h2>
          <p class="section-lead">${esc(d.references.lead)}</p>
          <div class="grid grid-4">${refs}</div>
        </div>
      </section>

      <section id="kompetenz">
        <div class="container">
          <h2>${esc(d.skills.title)}</h2>
          <p class="section-lead">${esc(d.skills.lead)}</p>
          <div class="grid grid-3">${skills}</div>
        </div>
      </section>

      <section id="team">
        <div class="container">
          <h2>${esc(d.team.title)}</h2>
          <p class="section-lead">${esc(d.team.lead)}</p>
          <div class="team-grid">${team}</div>
        </div>
      </section>

      <section id="jobs">
        <div class="container">
          <h2>${esc(d.jobs.title)}</h2>
          <article class="card job">
            <h3>${esc(d.jobs.position)}</h3>
            <p><strong>Ihre Aufgaben</strong></p>
            <ul>${listItems(d.jobs.tasks)}</ul>
            <p><strong>Ihr Profil</strong></p>
            <ul>${listItems(d.jobs.profile)}</ul>
            <p><strong>Unser Angebot</strong></p>
            <ul>${listItems(d.jobs.offer)}</ul>
            <p class="job-cta">${esc(d.jobs.ctaText)}
              <a href="mailto:${esc(d.jobs.ctaEmail)}">${esc(d.jobs.ctaLinkText)}</a>
            </p>
          </article>
        </div>
      </section>

      <section id="kontakt">
        <div class="container">
          <div class="cta">
            <h2>${esc(d.contact.title)}</h2>
            <p class="text">${esc(d.contact.text)}</p>
            <div class="contact-layout">
              <div>
                <div class="contact-row">
                  <strong>${esc(d.contact.company)}</strong><br />
                  ${esc(d.contact.street)}<br />
                  ${esc(d.contact.city)}
                </div>
                <div class="contact-row">
                  <strong>Telefon / Fax</strong><br />
                  <a href="tel:${esc(d.contact.phoneLink)}">${esc(d.contact.phone)}</a><br /><br />
                  <strong>E-Mail</strong><br />
                  <a href="mailto:${esc(d.contact.email)}">${esc(d.contact.email)}</a>
                </div>
              </div>
              <div class="map-wrap">
                <iframe title="Standort Fatjani GmbH" src="${esc(d.contact.mapUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>`;
  }

  function renderFooter(d) {
    return `
    <footer>
      <div class="container footer-in">
        <img src="${esc(d.site.logo)}" alt="Fatjani" width="100" height="36" />
        <p>© <span id="y"></span> ${esc(d.footer.text)}</p>
      </div>
    </footer>`;
  }

  function applyMeta(d) {
    document.title = d.site.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", d.site.description);
    let fav = document.querySelector('link[rel="icon"]');
    if (!fav) {
      fav = document.createElement("link");
      fav.rel = "icon";
      document.head.appendChild(fav);
    }
    fav.href = d.site.favicon;
  }

  async function loadContent() {
    const usePreview =
      new URLSearchParams(location.search).has("preview") &&
      localStorage.getItem(PREVIEW_KEY);
    if (usePreview) {
      try {
        return JSON.parse(usePreview);
      } catch {
        /* fall through */
      }
    }
    const res = await fetch("data/content.json");
    if (!res.ok) throw new Error("content.json nicht gefunden");
    return res.json();
  }

  loadContent()
    .then((data) => {
      applyMeta(data);
      const root = document.getElementById("app");
      if (!root) return;
      root.innerHTML = renderHeader(data) + renderMain(data) + renderFooter(data);
      document.dispatchEvent(new CustomEvent("fatjani:rendered"));
    })
    .catch((err) => {
      console.error(err);
      const root = document.getElementById("app");
      if (root) {
        root.innerHTML =
          '<p style="padding:2rem;color:#fff">Inhalt konnte nicht geladen werden. Prüfen Sie data/content.json auf GitHub.</p>';
      }
    });
})();
