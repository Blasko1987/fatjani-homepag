(function () {
  const PREVIEW_KEY = "fatjani_content_preview";
  const editor = document.getElementById("editor");
  const preview = document.getElementById("preview");
  const toast = document.getElementById("toast");
  let data = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function field(label, key, value, multiline) {
    const v = value == null ? "" : String(value);
    const tag = multiline ? "textarea" : 'input type="text"';
    const inner = multiline
      ? `<textarea data-key="${key}">${escapeHtml(v)}</textarea>`
      : `<input type="text" data-key="${key}" value="${escapeAttr(v)}" />`;
    return `<label>${label}${inner}</label>`;
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function escapeAttr(s) {
    return escapeHtml(s).replace(/"/g, "&quot;");
  }

  function listEditor(title, key, items, fields) {
    const blocks = items
      .map((item, i) => {
        const inputs = fields
          .map((f) => field(f.label, `${key}.${i}.${f.prop}`, item[f.prop], f.multiline))
          .join("");
        return `
        <div class="list-block" data-list="${key}" data-index="${i}">
          <h4>${title} ${i + 1}</h4>
          ${inputs}
          <div class="row-actions">
            <button type="button" class="btn btn-sm btn-danger" data-remove="${key}" data-index="${i}">Entfernen</button>
          </div>
        </div>`;
      })
      .join("");
    return `
      ${blocks}
      <button type="button" class="btn btn-sm" data-add="${key}">+ ${title} hinzufügen</button>`;
  }

  function stringListEditor(title, key, items) {
    const blocks = items
      .map(
        (item, i) => `
      <div class="list-block" data-strlist="${key}" data-index="${i}">
        <label>${title} ${i + 1}
          <input type="text" data-strkey="${key}" data-index="${i}" value="${escapeAttr(item)}" />
        </label>
        <div class="row-actions">
          <button type="button" class="btn btn-sm btn-danger" data-remove-str="${key}" data-index="${i}">Entfernen</button>
        </div>
      </div>`
      )
      .join("");
    return `${blocks}<button type="button" class="btn btn-sm" data-add-str="${key}">+ Zeile hinzufügen</button>`;
  }

  function renderForm(d) {
    editor.innerHTML = `
      <details class="section" open>
        <summary>Website & Navigation</summary>
        <div class="section-body">
          ${field("Seitentitel (Browser-Tab)", "site.title", d.site.title)}
          ${field("Meta-Beschreibung", "site.description", d.site.description, true)}
          ${field("Logo URL", "site.logo", d.site.logo)}
          ${field("Markenname", "site.brandName", d.site.brandName)}
          ${field("Untertitel", "site.brandTagline", d.site.brandTagline)}
          ${field("Favicon URL", "site.favicon", d.site.favicon)}
          <p class="help">Navigation: Labels und Anker (#unternehmen …)</p>
          ${listEditor("Menüpunkt", "nav", d.nav, [
            { label: "Text", prop: "label" },
            { label: "Link", prop: "href" },
          ])}
        </div>
      </details>

      <details class="section" open>
        <summary>Hero (Startbereich)</summary>
        <div class="section-body">
          ${field("Hintergrundbild URL", "hero.image", d.hero.image)}
          ${field("Kicker", "hero.kicker", d.hero.kicker)}
          ${field("Hauptüberschrift", "hero.title", d.hero.title)}
          ${field("Einleitung", "hero.lead", d.hero.lead, true)}
          ${field("Telefon (Anzeige)", "hero.phone", d.hero.phone)}
          ${field("Telefon (tel:-Link)", "hero.phoneLink", d.hero.phoneLink)}
          ${field("Öffnungszeiten", "hero.hours", d.hero.hours)}
          ${field("Adresse", "hero.address", d.hero.address)}
        </div>
      </details>

      <details class="section">
        <summary>Unternehmen</summary>
        <div class="section-body">
          ${field("Überschrift", "company.title", d.company.title)}
          ${field("Absatz 1", "company.paragraphs.0", d.company.paragraphs[0], true)}
          ${field("Absatz 2", "company.paragraphs.1", d.company.paragraphs[1], true)}
          <p class="help">Schlagwörter (Chips)</p>
          ${stringListEditor("Chip", "company.chips", d.company.chips)}
        </div>
      </details>

      <details class="section">
        <summary>Referenzen</summary>
        <div class="section-body">
          ${field("Überschrift", "references.title", d.references.title)}
          ${field("Einleitung", "references.lead", d.references.lead, true)}
          ${listEditor("Bild", "references.images", d.references.images, [
            { label: "Bild-URL", prop: "url" },
            { label: "Alt-Text", prop: "alt" },
          ])}
        </div>
      </details>

      <details class="section">
        <summary>Kompetenz</summary>
        <div class="section-body">
          ${field("Überschrift", "skills.title", d.skills.title)}
          ${field("Einleitung", "skills.lead", d.skills.lead, true)}
          ${listEditor("Karte", "skills.items", d.skills.items, [
            { label: "Titel", prop: "title" },
            { label: "Text", prop: "text", multiline: true },
            { label: "Bild-URL", prop: "image" },
            { label: "Alt-Text", prop: "imageAlt" },
          ])}
        </div>
      </details>

      <details class="section">
        <summary>Team</summary>
        <div class="section-body">
          ${field("Überschrift", "team.title", d.team.title)}
          ${field("Einleitung", "team.lead", d.team.lead, true)}
          ${listEditor("Person", "team.members", d.team.members, [
            { label: "Name", prop: "name" },
            { label: "Rolle", prop: "role" },
            { label: "Bio", prop: "bio", multiline: true },
            { label: "Foto-URL", prop: "photo" },
          ])}
        </div>
      </details>

      <details class="section">
        <summary>Jobs</summary>
        <div class="section-body">
          ${field("Überschrift", "jobs.title", d.jobs.title)}
          ${field("Stellenbezeichnung", "jobs.position", d.jobs.position)}
          <p class="help">Aufgaben</p>
          ${stringListEditor("Aufgabe", "jobs.tasks", d.jobs.tasks)}
          <p class="help">Profil</p>
          ${stringListEditor("Profil", "jobs.profile", d.jobs.profile)}
          <p class="help">Angebot</p>
          ${stringListEditor("Angebot", "jobs.offer", d.jobs.offer)}
          ${field("CTA Text", "jobs.ctaText", d.jobs.ctaText)}
          ${field("CTA Link-Text", "jobs.ctaLinkText", d.jobs.ctaLinkText)}
          ${field("Bewerbungs-E-Mail", "jobs.ctaEmail", d.jobs.ctaEmail)}
        </div>
      </details>

      <details class="section">
        <summary>Kontakt & Footer</summary>
        <div class="section-body">
          ${field("Überschrift", "contact.title", d.contact.title)}
          ${field("Text", "contact.text", d.contact.text, true)}
          ${field("Firma", "contact.company", d.contact.company)}
          ${field("Strasse", "contact.street", d.contact.street)}
          ${field("Ort", "contact.city", d.contact.city)}
          ${field("Telefon", "contact.phone", d.contact.phone)}
          ${field("tel:-Link", "contact.phoneLink", d.contact.phoneLink)}
          ${field("E-Mail", "contact.email", d.contact.email)}
          ${field("Google Maps Embed-URL", "contact.mapUrl", d.contact.mapUrl, true)}
          ${field("Footer-Text", "footer.text", d.footer.text)}
        </div>
      </details>

      <details class="section" open>
        <summary>Veröffentlichen (GitHub)</summary>
        <div class="section-body">
          <p class="help">
            1. «Vorschau aktualisieren» testen<br />
            2. «content.json herunterladen»<br />
            3. Auf GitHub im Ordner <code>data/</code> die Datei <code>content.json</code> ersetzen (Upload)<br />
            4. Nach 1–2 Min. ist die Live-Seite aktualisiert
          </p>
        </div>
      </details>`;

    bindEditorEvents();
  }

  function setByPath(obj, path, value) {
    const parts = path.split(".");
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      const p = parts[i];
      cur = cur[p];
    }
    const last = parts[parts.length - 1];
    cur[last] = value;
  }

  function collectFromForm() {
    editor.querySelectorAll("[data-key]").forEach((el) => {
      const key = el.getAttribute("data-key");
      const val = el.tagName === "TEXTAREA" ? el.value : el.value;
      setByPath(data, key, val);
    });
    editor.querySelectorAll("[data-strkey]").forEach((el) => {
      const key = el.getAttribute("data-strkey");
      const idx = Number(el.getAttribute("data-index"));
      const parts = key.split(".");
      let arr = data;
      for (const p of parts) arr = arr[p];
      arr[idx] = el.value;
    });
  }

  function bindEditorEvents() {
    editor.querySelectorAll("[data-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        collectFromForm();
        const key = btn.getAttribute("data-add");
        if (key === "nav") data.nav.push({ label: "Neu", href: "#" });
        if (key === "references.images") data.references.images.push({ url: "", alt: "" });
        if (key === "skills.items")
          data.skills.items.push({ title: "", text: "", image: "", imageAlt: "" });
        if (key === "team.members")
          data.team.members.push({ name: "", role: "", bio: "", photo: "" });
        renderForm(data);
      });
    });

    editor.querySelectorAll("[data-add-str]").forEach((btn) => {
      btn.addEventListener("click", () => {
        collectFromForm();
        const key = btn.getAttribute("data-add-str");
        const parts = key.split(".");
        let arr = data;
        for (const p of parts) arr = arr[p];
        arr.push("");
        renderForm(data);
      });
    });

    editor.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        collectFromForm();
        const key = btn.getAttribute("data-remove");
        const idx = Number(btn.getAttribute("data-index"));
        if (key === "nav") data.nav.splice(idx, 1);
        if (key === "references.images") data.references.images.splice(idx, 1);
        if (key === "skills.items") data.skills.items.splice(idx, 1);
        if (key === "team.members") data.team.members.splice(idx, 1);
        renderForm(data);
      });
    });

    editor.querySelectorAll("[data-remove-str]").forEach((btn) => {
      btn.addEventListener("click", () => {
        collectFromForm();
        const key = btn.getAttribute("data-remove-str");
        const idx = Number(btn.getAttribute("data-index"));
        const parts = key.split(".");
        let arr = data;
        for (const p of parts) arr = arr[p];
        arr.splice(idx, 1);
        renderForm(data);
      });
    });
  }

  function applyPreview() {
    collectFromForm();
    localStorage.setItem(PREVIEW_KEY, JSON.stringify(data));
    preview.src = "../index.html?preview=" + Date.now();
    showToast("Vorschau aktualisiert");
  }

  function downloadJson() {
    collectFromForm();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "content.json";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("content.json heruntergeladen – auf GitHub hochladen");
  }

  async function load() {
    const res = await fetch("../data/content.json");
    if (!res.ok) throw new Error("content.json");
    data = await res.json();
    const saved = localStorage.getItem(PREVIEW_KEY);
    if (saved) {
      try {
        data = JSON.parse(saved);
      } catch {
        /* use file */
      }
    }
    renderForm(data);
  }

  document.getElementById("btn-preview").addEventListener("click", applyPreview);
  document.getElementById("btn-download").addEventListener("click", downloadJson);
  document.getElementById("btn-reload").addEventListener("click", () => {
    localStorage.removeItem(PREVIEW_KEY);
    load().then(() => showToast("Aus Datei neu geladen"));
  });

  load().catch(() => {
    editor.innerHTML =
      '<p style="padding:1rem">content.json konnte nicht geladen werden. Seite über lokalen Server öffnen (python -m http.server).</p>';
  });
})();
