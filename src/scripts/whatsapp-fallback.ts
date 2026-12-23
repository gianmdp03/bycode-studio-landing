/**
 * Utilidad compartida para copiar mensajes de consulta cuando el número definitivo
 * de WhatsApp aún no fue configurado en src/config/site.ts.
 */
export async function copyMessageToClipboard(message: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(message);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = message;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const legacyExec = (document as Document & { execCommand?: (cmd: string) => boolean }).execCommand;
    const ok = typeof legacyExec === 'function' ? legacyExec.call(document, 'copy') : false;
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function bindCopyMessageButtons(root: Document | HTMLElement = document): void {
  const buttons = root.querySelectorAll<HTMLButtonElement>('[data-copy-message]');
  buttons.forEach((btn) => {
    if (btn.dataset.copyBound === 'true') return;
    btn.dataset.copyBound = 'true';

    btn.addEventListener('click', async () => {
      const msg = btn.getAttribute('data-copy-message') ?? '';
      if (!msg) return;
      const ok = await copyMessageToClipboard(msg);
      const feedbackId = btn.getAttribute('data-feedback-target');
      const feedbackEl = feedbackId ? document.getElementById(feedbackId) : null;
      const originalLabel = btn.dataset.originalLabel ?? btn.textContent ?? '';
      if (!btn.dataset.originalLabel) {
        btn.dataset.originalLabel = originalLabel;
      }

      if (ok) {
        btn.textContent = 'Mensaje copiado';
        if (feedbackEl) {
          feedbackEl.textContent =
            'Mensaje copiado al portapapeles. Cuando se configure el WhatsApp comercial en src/config/site.ts, este botón abrirá el chat directo.';
        }
      } else {
        if (feedbackEl) {
          feedbackEl.textContent =
            'No se pudo copiar automáticamente. Podés seleccionar y copiar el mensaje desde la vista previa.';
        }
      }

      window.setTimeout(() => {
        if (btn.dataset.originalLabel) {
          btn.textContent = btn.dataset.originalLabel;
        }
      }, 2800);
    });
  });
}
