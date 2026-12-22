(() => {
  const d = document.querySelector('#portal-dialog'), bouton = document.querySelector('#portal-button');
  const form = d.querySelector('form'), ok = d.querySelector('.bureau-ok'), msg = d.querySelector('.bureau-msg');
  const vue = (connecte) => { form.hidden = connecte; ok.hidden = !connecte; msg.textContent = ''; form.reset(); };
  const appel = async (method, body) => {
    const r = await fetch('/api/bureau', { method, headers: body && { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
    return { ok: r.ok, data: await r.json().catch(() => ({})) };
  };
  bouton.addEventListener('click', async () => {
    vue(false);
    try { if ((await appel('GET')).ok) vue(true); } catch { /* le formulaire reste affiché */ }
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const envoyer = form.querySelector('button');
    envoyer.disabled = true; msg.textContent = 'Vérification…';
    try {
      const r = await appel('POST', Object.fromEntries(new FormData(form)));
      if (r.ok) vue(true); else msg.textContent = r.data.error || 'Connexion impossible.';
    } catch { msg.textContent = 'Connexion impossible. Vérifiez votre réseau.'; }
    envoyer.disabled = false;
  });
  ok.querySelector('button').addEventListener('click', async () => {
    try { if ((await appel('DELETE')).ok) return vue(false); } catch { /* message ci-dessous */ }
    msg.textContent = 'La déconnexion a échoué. Réessayez.';
  });
  d.addEventListener('close', () => form.reset());
})();
