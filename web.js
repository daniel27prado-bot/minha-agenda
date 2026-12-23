// Versão aberta pelo navegador (iPhone e computador): atalho na tela, uso sem internet e arquivo de lembretes.
(() => {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), solto = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  // no iPhone, o atalho guarda os dados separado do Safari: a conta deve ser aberta já pelo ícone
  if (ios && !solto) window.Dica = '<div class="aviso"><b>Antes de entrar, crie o ícone.</b> Toque em Compartilhar, depois em "Adicionar à Tela de Início", e abra a agenda por ele.</div>';
  if (/Android/.test(navigator.userAgent) && !solto) window.Dica = '<div class="aviso">No Android, instale o aplicativo para receber lembretes. <a class="link" href="baixar.html">Instalar</a></div>';
  window.Baixar = { save: async ({ filename, data }) => { const u = URL.createObjectURL(new Blob([data], { type: 'text/calendar;charset=utf-8' })), a = document.createElement('a'); a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); return { status: 'saved' }; } };
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
})();
