// Botones "Copiar": llevan el texto de [data-copia="id"] al portapapeles.
document.querySelectorAll<HTMLButtonElement>('.rc-copiar[data-copia]').forEach((b) => {
  const antes = b.textContent!;
  b.addEventListener('click', async () => {
    const t = document.getElementById(b.dataset.copia!)?.textContent?.trim() ?? '';
    try { await navigator.clipboard.writeText(t); b.textContent = 'Copiado'; }
    catch { b.textContent = 'No se pudo copiar'; }
    setTimeout(() => (b.textContent = antes), 2000);
  });
});
export {};
