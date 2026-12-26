/* ── Presale sold out. The site never shows how many passes are left (Olu, 26 Dec 2026).
   Set presaleSoldOut to true in data/presale.json only once BOTH presale passes are closed on
   WeTravel: the site then says sold out and every Book button points to the mailing list. ── */
(() => {
  const MAIL = 'https://www.soji.au/mail';
  const all = (q) => document.querySelectorAll(q);

  const soldOut = () => {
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
    .then((d) => { if (d.presaleSoldOut === true) soldOut(); })
    .catch(() => {});
})();
