(() => {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const src = btn.closest('.card').querySelector('.post__text');
      if (!src) return;
      const text = src.innerText.trim();
      try { await navigator.clipboard.writeText(text); }
      catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        ta.remove();
      }
      const orig = btn.textContent;
      btn.textContent = 'Скопировано'; btn.classList.add('is-done');
      setTimeout(() => { btn.textContent = orig; btn.classList.remove('is-done'); }, 1800);
    });
  });
})();
