import { PROFILE_CONFIG } from "../data/profile";
import { esc } from "../engine/pixel";

export function buildMailto(to: string, name: string, email: string, topic: string, message: string): string {
  const subject = `Portfolio message from ${name}`;
  const body = `${message}\r\n\r\n--\r\nName: ${name}\r\nReply email: ${email}\r\nTopic: ${topic}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function renderContactView(main: HTMLElement): void {
  document.title = `Contact & Profile — ${PROFILE_CONFIG.heroWordmark}`;

  main.innerHTML = `
    <section class="sub-sec" data-surface="sodium" data-section="contact">
      <div class="grid">
        <p class="col-1-3 t-micro">(Student Profile &amp; Contact)</p>
        <div class="col-5-12">
          <h1 class="t-h1" tabindex="-1">Let's build intelligent, fast systems.</h1>
          <p class="t-body" style="margin-top:14px;">
            ${esc(PROFILE_CONFIG.displayName)} — ${esc(PROFILE_CONFIG.degree)} (${esc(PROFILE_CONFIG.graduationYear)}). ${esc(PROFILE_CONFIG.availability)}.
          </p>
        </div>
      </div>

      <div class="grid contact-grid">
        <div class="col-1-5">
          <h2 class="t-lead">Direct Endpoints</h2>
          <div style="margin-top:16px;border-top:var(--rule);">
            <div class="copy-row">
              <div>
                <div class="t-micro">Email</div>
                <div class="t-small t-mono fw-600">${esc(PROFILE_CONFIG.email)}</div>
              </div>
              <button type="button" class="btn-secondary btn-sm t-micro" data-copy="${esc(PROFILE_CONFIG.email)}">Copy</button>
            </div>
            <div class="copy-row">
              <div>
                <div class="t-micro">GitHub</div>
                <div class="t-small t-mono fw-600">${esc(PROFILE_CONFIG.github)}</div>
              </div>
              <button type="button" class="btn-secondary btn-sm t-micro" data-copy="https://${esc(PROFILE_CONFIG.github)}">Copy</button>
            </div>
            <div class="copy-row">
              <div>
                <div class="t-micro">LinkedIn</div>
                <div class="t-small t-mono fw-600">${esc(PROFILE_CONFIG.linkedin)}</div>
              </div>
              <button type="button" class="btn-secondary btn-sm t-micro" data-copy="https://${esc(PROFILE_CONFIG.linkedin)}">Copy</button>
            </div>
            <div class="copy-row">
              <div>
                <div class="t-micro">Kaggle</div>
                <div class="t-small t-mono fw-600">${esc(PROFILE_CONFIG.kaggle)}</div>
              </div>
              <button type="button" class="btn-secondary btn-sm t-micro" data-copy="https://${esc(PROFILE_CONFIG.kaggle)}">Copy</button>
            </div>
          </div>

          <h2 class="t-lead" style="margin-top:40px;">Selected Coursework</h2>
          <ul style="margin-top:14px;border-top:var(--rule);">
            ${PROFILE_CONFIG.coursework
              .map(
                (course, i) => `
              <li style="padding:10px 0;border-bottom:var(--rule);display:flex;gap:12px;" class="t-small">
                <span class="t-mono t-micro">0${i + 1}</span>
                <span>${esc(course)}</span>
              </li>
            `
              )
              .join("")}
          </ul>

          <h2 class="t-lead" style="margin-top:40px;">Profile Sheet</h2>
          <dl style="margin-top:14px;border-top:var(--rule);">
            ${[
              ["Education", `${PROFILE_CONFIG.degree}, ${PROFILE_CONFIG.university} (${PROFILE_CONFIG.graduationYear})`],
              ["Role", "Teaching Assistant, System Commands (SE2001), IIT Madras BS programme"],
              ["Location", PROFILE_CONFIG.location],
              ...PROFILE_CONFIG.linuxSpecs.map((x) => [x.label, x.value])
            ]
              .map(
                ([label, value]) => `
              <div style="padding:10px 0;border-bottom:var(--rule);">
                <dt class="t-micro">${esc(label)}</dt>
                <dd class="t-small fw-600" style="margin:2px 0 0;">${esc(value)}</dd>
              </div>
            `
              )
              .join("")}
          </dl>
        </div>

        <div class="col-7-12">
          <div style="background:var(--paper);border:2px solid var(--ink);padding:28px;">
            <h2 class="t-h2">Send a Message</h2>
            <p class="t-small t-muted" style="margin-top:8px;">
              For AI engineering internships, data science research collaborations, or Linux open-source discussions.
            </p>

            <form id="contact-form" style="margin-top:24px;" novalidate>
              <div class="form-field">
                <label for="c-name" class="t-micro fw-600">Your Name</label>
                <input id="c-name" aria-describedby="err-name" name="name" type="text" class="field-input" placeholder="Ada Lovelace" required>
                <span class="field-error" id="err-name" aria-live="polite"></span>
              </div>

              <div class="form-field">
                <label for="c-email" class="t-micro fw-600">Work or Academic Email</label>
                <input id="c-email" aria-describedby="err-email" name="email" type="email" class="field-input" placeholder="ada@lab.org" required>
                <span class="field-error" id="err-email" aria-live="polite"></span>
              </div>

              <div class="form-field">
                <label for="c-topic" class="t-micro fw-600">Topic</label>
                <select id="c-topic" name="topic" class="field-select">
                  <option value="AI / ML Engineering Role">AI / ML Engineering Role</option>
                  <option value="Data Science Internship">Data Science Internship</option>
                  <option value="Linux / Systems Collaboration">Linux / Systems Collaboration</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div class="form-field">
                <label for="c-msg" class="t-micro fw-600">Message</label>
                <textarea id="c-msg" aria-describedby="err-msg" name="message" class="field-textarea" placeholder="Share role details, project context, or preferred meeting times..." required></textarea>
                <span class="field-error" id="err-msg" aria-live="polite"></span>
              </div>

              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;">
                <button type="submit" class="btn-primary t-small"><span>Send Message</span></button>
                <button type="reset" class="btn-secondary t-small">Clear</button>
              </div>
            </form>

            <div id="contact-receipt" style="margin-top:20px;"></div>
          </div>
        </div>
      </div>
    </section>
  `;

  // Copy buttons
  function bindCopy(btn: HTMLButtonElement): void {
    btn.addEventListener("click", async () => {
      const val = btn.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(val);
      } catch {
        // Clipboard permission can be blocked; the visible text can still be selected by hand.
      }
      const prev = btn.textContent;
      btn.textContent = "Copied";
      window.setTimeout(() => {
        btn.textContent = prev;
      }, 1600);
    });
  }
  main.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach(bindCopy);

  // Form validation & receipt
  const form = document.getElementById("contact-form") as HTMLFormElement | null;
  const receipt = document.getElementById("contact-receipt");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("c-name") as HTMLInputElement;
    const emailEl = document.getElementById("c-email") as HTMLInputElement;
    const topicEl = document.getElementById("c-topic") as HTMLSelectElement;
    const msgEl = document.getElementById("c-msg") as HTMLTextAreaElement;

    const errName = document.getElementById("err-name")!;
    const errEmail = document.getElementById("err-email")!;
    const errMsg = document.getElementById("err-msg")!;

    errName.textContent = "";
    errEmail.textContent = "";
    errMsg.textContent = "";

    let ok = true;
    [nameEl, emailEl, msgEl].forEach((el) => el.removeAttribute("aria-invalid"));
    if (nameEl.value.trim().length < 2) {
      errName.textContent = "Please enter your name.";
      ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
      errEmail.textContent = "Please enter a valid email address.";
      ok = false;
    }
    if (msgEl.value.trim().length < 10) {
      errMsg.textContent = "Please include a short message (at least 10 characters).";
      ok = false;
    }
    if (!ok) {
      if (errName.textContent) nameEl.setAttribute("aria-invalid", "true");
      if (errEmail.textContent) emailEl.setAttribute("aria-invalid", "true");
      if (errMsg.textContent) msgEl.setAttribute("aria-invalid", "true");
      (document.querySelector("#contact-form [aria-invalid]") as HTMLElement | null)?.focus();
      return;
    }

    const href = buildMailto(
      PROFILE_CONFIG.email,
      nameEl.value.trim(),
      emailEl.value.trim(),
      topicEl.value,
      msgEl.value.trim()
    );

    if (receipt) {
      receipt.innerHTML = `
        <div class="contact-success" role="status">
          <div class="t-small fw-600">Your mail app should open with a draft to ${esc(PROFILE_CONFIG.email)}.</div>
          <p class="t-micro" style="margin-top:6px;">If nothing opened, copy the address:</p>
          <div style="margin-top:8px;display:flex;flex-wrap:wrap;align-items:center;gap:12px;">
            <span class="t-small t-mono fw-600">${esc(PROFILE_CONFIG.email)}</span>
            <button type="button" class="btn-secondary btn-sm t-micro" data-copy="${esc(PROFILE_CONFIG.email)}">Copy</button>
          </div>
        </div>
      `;
      receipt.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach(bindCopy);
    }
    window.location.href = href;
    form.reset();
  });
}
