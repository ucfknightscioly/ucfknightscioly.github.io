// Sends any <form data-formsubmit> to Web3Forms in the background and swaps in its [data-sent] panel.
// Without JavaScript the form still posts normally and Web3Forms redirects back with ?sent=1.
// Never hangs: after 15 seconds it gives up and shows the error with the chapter email.
const sentFromUrl = new URLSearchParams(location.search).has('sent');

document.querySelectorAll<HTMLFormElement>('form[data-formsubmit]').forEach((form) => {
  const wrap = form.closest('[data-form-wrap]') ?? document;
  const sent = wrap.querySelector<HTMLElement>('[data-sent]');
  const err = form.querySelector<HTMLElement>('[data-error]');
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
    if (raw.get('botcheck')) return; // bot filled the hidden box
    const data: Record<string, string> = {};
    for (const k of new Set(raw.keys())) {
      if (k === 'botcheck' || k === 'redirect') continue;
      const vals = raw.getAll(k).map(String).filter(Boolean);
      if (vals.length) data[k] = vals.join(', ');
    }

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
        signal: ctrl.signal,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error(String(res.status));
      showSent();
    } catch {
      if (err) err.hidden = false;
      btn.disabled = false; btn.textContent = label;
    } finally {
      clearTimeout(timer);
    }
  });
});
