// mailto: links do nothing for visitors without a default email app, so
// clicking one also copies the address. The link itself still works as normal.
(() => {
  const links = document.querySelectorAll('a[href^="mailto:"]');
  if (!links.length) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  document.body.append(toast);

  let timer;
  const show = (message) => {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 3500);
  };

  links.forEach((link) => link.addEventListener('click', async () => {
    const address = link.getAttribute('href').slice('mailto:'.length);
    try {
      await navigator.clipboard.writeText(address);
      show('Email address copied');
    } catch {
      show(`Email me at ${address}`);
    }
  }));
})();
