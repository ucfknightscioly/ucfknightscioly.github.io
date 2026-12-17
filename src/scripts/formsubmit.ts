// Sends any <form data-formsubmit> in the background and swaps in its [data-sent] panel.
// Backend: Web3Forms when the form has data-key (an access key), otherwise FormSubmit.
// Never hangs: after 15 seconds it gives up and shows the error with the chapter email.
const sentFromUrl = new URLSearchParams(location.search).has('sent');

document.querySelectorAll<HTMLFormElement>('form[data-formsubmit]').forEach((form) => {
  const wrap = form.closest('[data-form-wrap]') ?? document;
  const sent = wrap.querySelector<HTMLElement>('[data-sent]');
  const err = form.querySelector<HTMLElement>('[data-error]');
  const key = form.dataset.key;
  const showSent = () => {
    form.hidden = true;
    if (sent) { sent.hidden = false; sent.scrollIntoView({ block: 'center' }); sent.focus(); }
  };
  if (sentFromUrl) showSent();

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const btn = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
    const label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Sending…';
    if (err) err.hidden = true;

    // Collapse multi-select fields (checkbox groups) into one readable line each.
    const raw = new FormData(form);
    const data: Record<string, string> = {};
    for (const k of new Set(raw.keys())) {
      const vals = raw.getAll(k).map(String).filter(Boolean);
      if (vals.length) data[k] = vals.join(', ');
    }
    if (data._honey) return; // bot

    let endpoint = form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');
    let body: Record<string, string> = data;
    if (key) {
      endpoint = 'https://api.web3forms.com/submit';
      const { _subject, _template, _next, _honey, ...fields } = data;
      body = { access_key: key, subject: _subject ?? 'Website form', from_name: 'Knights Science Olympiad website', ...fields };
    }

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
        signal: ctrl.signal,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false || json.success === 'false') throw new Error(String(res.status));
      showSent();
    } catch {
      if (err) err.hidden = false;
      btn.disabled = false; btn.textContent = label;
    } finally {
      clearTimeout(timer);
    }
  });
});
