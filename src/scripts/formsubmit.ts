// Sends any <form data-formsubmit> to FormSubmit's AJAX endpoint and swaps in its [data-sent] panel.
// Without JavaScript the form still posts normally and FormSubmit redirects to _next (?sent=1).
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
    const data = new FormData();
    for (const key of new Set(raw.keys())) {
      const vals = raw.getAll(key).map(String).filter(Boolean);
      if (vals.length) data.set(key, vals.join(', '));
    }
    try {
      const res = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
        method: 'POST', headers: { Accept: 'application/json' }, body: data,
      });
      if (!res.ok) throw new Error(String(res.status));
      showSent();
    } catch {
      if (err) err.hidden = false;
      btn.disabled = false; btn.textContent = label;
    }
  });
});
