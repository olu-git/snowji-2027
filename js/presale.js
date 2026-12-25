/* ── Presale: the number of Snow Passes left comes from data/presale.json, so it can change
   without touching the page. Set it to 0 only once BOTH presale passes are closed on WeTravel:
   every Book button then points to the mailing list. There is no end date. ── */
(() => {
  const MAIL = 'https://www.soji.au/mail';
  const all = (q) => document.querySelectorAll(q);

  const soldOut = () => {
    all('[data-presale-text]').forEach((el) => {
      el.textContent = el.closest('.mbar') ? 'General release next' : 'Presale sold out';
    });
    all('[data-presale-deposit]').forEach((el) => {
      if (el.closest('.mbar')) el.textContent = 'Sold out';
      else el.hidden = true;
    });
    all('[data-on-sale]').forEach((el) => { el.hidden = true; });
    all('[data-sold-out]').forEach((el) => { el.hidden = false; });
    // Copies drop WeTravel's click handler, so the buttons become plain links
    all('a.wtrvl-checkout_button, a[href*="wetravel.com"]').forEach((a) => {
      const inHero = a.closest('.hero');
      const link = a.cloneNode(true);
      link.classList.remove('wtrvl-checkout_button');
      ['env', 'version', 'uid', 'uuid'].forEach((k) => delete link.dataset[k]);
      link.href = MAIL;
      if (link.classList.contains('btn')) link.textContent = inHero ? 'Join the mailing list' : 'Join the list';
      a.replaceWith(link);
    });
  };

  fetch('data/presale.json?t=' + Date.now(), { cache: 'no-store' })
    .then((r) => r.json())
    .then((d) => {
      const left = Number(d.snowPassesLeft);
      if (!Number.isInteger(left) || left < 0) return;
      if (left === 0) return soldOut();
      all('[data-presale-text]').forEach((el) => {
        el.innerHTML = `<b>${left}</b> presale Snow Pass${left === 1 ? '' : 'es'} left`;
      });
    })
    .catch(() => {});
})();
