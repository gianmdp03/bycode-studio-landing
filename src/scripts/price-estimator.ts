import {
  pricingConfig,
  type FeatureId,
  type ProjectType,
  type TimelineId,
} from '@/config/pricing';
import { formatRange } from '@/lib/currency';
import { calculateEstimate, isValidProjectType } from '@/lib/pricing';
import { parseProjectTypeParam } from '@/lib/validation';
import { buildEstimatorMessage, buildWhatsAppLinkWithPhone } from '@/lib/whatsapp-core';

const DEFAULT_PROJECT: ProjectType = 'business';
const DEFAULT_FEATURES: readonly FeatureId[] = ['whatsapp'];
const DEFAULT_TIMELINE: TimelineId = 'normal';

const RADIO_ACTIVE = ['border-[var(--primary-ring)]', 'bg-[var(--primary-soft)]', 'ring-1', 'ring-[var(--primary-ring)]'];
const CHECK_ACTIVE = ['border-[var(--primary-ring)]', 'bg-[var(--primary-soft)]'];
const INACTIVE = ['border-[var(--border)]', 'bg-[var(--surface-alt)]', 'hover:border-[var(--border-strong)]'];

declare global {
  interface Window {
    __BYCODE_PRESELECT__?: string;
  }
}

function setCardSelected(label: HTMLElement | null, selected: boolean, withRing: boolean): void {
  if (!label) return;
  const activeClasses = withRing ? RADIO_ACTIVE : CHECK_ACTIVE;
  for (const cls of activeClasses) label.classList.toggle(cls, selected);
  for (const cls of INACTIVE) label.classList.toggle(cls, !selected);
}

export function initPriceEstimator(root: HTMLElement): void {
  if (root.dataset.estimatorBound === 'true') return;
  root.dataset.estimatorBound = 'true';

  const waNumber = root.dataset.waNumber ?? '';
  const projectInputs = Array.from(root.querySelectorAll<HTMLInputElement>('input[name="projectType"]'));
  const featureInputs = Array.from(root.querySelectorAll<HTMLInputElement>('input[name="features"]'));
  const timelineInputs = Array.from(root.querySelectorAll<HTMLInputElement>('input[name="timeline"]'));

  const liveRangeEl = root.querySelector<HTMLElement>('[data-estimator-live-range]');
  const rangeEl = root.querySelector<HTMLElement>('[data-testid="estimator-range"]');
  const projectDd = root.querySelector<HTMLElement>('[data-estimator-project]');
  const timelineDd = root.querySelector<HTMLElement>('[data-estimator-timeline]');
  const featuresDd = root.querySelector<HTMLElement>('[data-estimator-features]');
  const notesBox = root.querySelector<HTMLElement>('[data-estimator-notes]');
  const waLinkEl = root.querySelector<HTMLAnchorElement>('[data-testid="estimator-whatsapp-link"]');
  const copyBtn = root.querySelector<HTMLButtonElement>('[data-testid="estimator-copy-btn"]');
  const copyStatusEl = root.querySelector<HTMLElement>('[data-estimator-copy-status]');
  const previewToggleBtn = root.querySelector<HTMLButtonElement>('[data-estimator-preview-toggle]');
  const previewBox = root.querySelector<HTMLElement>('[data-estimator-preview-box]');
  const previewPre = root.querySelector<HTMLElement>('[data-testid="estimator-message-preview"]');
  const resetBtn = root.querySelector<HTMLButtonElement>('[data-testid="estimator-reset-btn"]');

  let projectType: ProjectType = DEFAULT_PROJECT;
  let selectedFeatures: FeatureId[] = [...DEFAULT_FEATURES];
  let timeline: TimelineId = DEFAULT_TIMELINE;
  let showPreview = false;
  let currentMessage = '';
  let copyTimer: number | null = null;

  const initialEstimate = calculateEstimate(
    { projectType, features: selectedFeatures, timeline },
    pricingConfig
  );
  let displayedMin = initialEstimate.min;
  let displayedMax = initialEstimate.max;
  let rafId: number | null = null;

  const setCopyState = (state: 'idle' | 'copied' | 'error') => {
    if (copyTimer !== null) {
      window.clearTimeout(copyTimer);
      copyTimer = null;
    }
    if (copyBtn) {
      copyBtn.textContent =
        state === 'copied'
          ? 'Resumen copiado al portapapeles'
          : 'Copiar resumen listo para WhatsApp';
    }
    if (copyStatusEl) {
      copyStatusEl.textContent =
        state === 'copied'
          ? 'Mensaje copiado. Una vez configurado el número comercial de WhatsApp en src/config/site.ts, este botón abrirá el chat directamente.'
          : state === 'error'
            ? 'No se pudo copiar automáticamente. Abrí la vista previa del mensaje abajo para copiarlo.'
            : 'El número comercial de WhatsApp se configura antes de publicar: mientras tanto podés copiar el mensaje exacto ya armado.';
    }
    if (state === 'copied') {
      copyTimer = window.setTimeout(() => setCopyState('idle'), 3200);
    }
  };

  const animateRange = (targetMin: number, targetMax: number, formatted: string) => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || (displayedMin === targetMin && displayedMax === targetMax)) {
      displayedMin = targetMin;
      displayedMax = targetMax;
      if (rangeEl) rangeEl.textContent = formatted;
      return;
    }

    const startMin = displayedMin;
    const startMax = displayedMax;
    const duration = 180;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const curMin = Math.round(startMin + (targetMin - startMin) * eased);
      const curMax = Math.round(startMax + (targetMax - startMax) * eased);
      displayedMin = curMin;
      displayedMax = curMax;

      if (progress < 1) {
        if (rangeEl) rangeEl.textContent = formatRange(curMin, Math.max(curMin, curMax));
        rafId = window.requestAnimationFrame(tick);
      } else {
        displayedMin = targetMin;
        displayedMax = targetMax;
        if (rangeEl) rangeEl.textContent = formatted;
        rafId = null;
      }
    };

    rafId = window.requestAnimationFrame(tick);
  };

  const render = (animate = true) => {
    const currentProjectConfig =
      pricingConfig.projectTypes.find((p) => p.id === projectType) ?? pricingConfig.projectTypes[0];

    for (const input of projectInputs) {
      const checked = input.value === projectType;
      input.checked = checked;
      setCardSelected(input.closest('label'), checked, true);
    }

    for (const input of featureInputs) {
      const id = input.value as FeatureId;
      const checked = selectedFeatures.includes(id);
      input.checked = checked;
      setCardSelected(input.closest('label'), checked, false);

      const costEl = root.querySelector<HTMLElement>(`[data-feature-cost="${id}"]`);
      const feat = pricingConfig.features.find((f) => f.id === id);
      if (costEl && feat) {
        const isIncluded =
          currentProjectConfig.includedFeatures.includes(feat.id) ||
          (feat.minArs === 0 && feat.maxArs === 0);
        costEl.innerHTML = isIncluded
          ? '<span class="text-[var(--wa-text)]">Incluida sin cargo adicional</span>'
          : `<span class="text-[var(--ink-muted)]">+ ${formatRange(feat.minArs, feat.maxArs)}</span>`;
      }
    }

    for (const input of timelineInputs) {
      const checked = input.value === timeline;
      input.checked = checked;
      setCardSelected(input.closest('label'), checked, true);
    }

    const estimate = calculateEstimate(
      { projectType, features: selectedFeatures, timeline },
      pricingConfig
    );

    if (liveRangeEl) {
      liveRangeEl.textContent = `Rango orientativo: ${estimate.formattedRange}`;
    }

    if (animate) {
      animateRange(estimate.min, estimate.max, estimate.formattedRange);
    } else {
      displayedMin = estimate.min;
      displayedMax = estimate.max;
      if (rangeEl) rangeEl.textContent = estimate.formattedRange;
    }

    if (projectDd) projectDd.textContent = estimate.projectType.label;
    if (timelineDd) timelineDd.textContent = estimate.timeline.label;

    if (featuresDd) {
      if (estimate.selectedFeatures.length > 0) {
        const ul = document.createElement('ul');
        ul.className = 'space-y-1.5 text-sm text-[var(--contrast-ink)]';
        for (const item of estimate.selectedFeatures) {
          const li = document.createElement('li');
          li.className = 'flex items-center justify-between gap-2';
          const nameSpan = document.createElement('span');
          nameSpan.textContent = item.label;
          const amtSpan = document.createElement('span');
          amtSpan.className = 'shrink-0 text-xs text-[var(--contrast-muted)] tabular-nums';
          amtSpan.textContent = item.included
            ? 'Incluida'
            : `+ ${formatRange(item.minAmount, item.maxAmount)}`;
          li.append(nameSpan, amtSpan);
          ul.appendChild(li);
        }
        featuresDd.replaceChildren(ul);
      } else {
        const p = document.createElement('p');
        p.className = 'text-sm text-[var(--contrast-muted)]';
        p.textContent = 'Sin funcionalidades adicionales.';
        featuresDd.replaceChildren(p);
      }
    }

    if (notesBox) {
      if (estimate.notes.length > 0) {
        notesBox.hidden = false;
        notesBox.replaceChildren(
          ...estimate.notes.map((note) => {
            const p = document.createElement('p');
            p.className = 'm-0';
            p.textContent = note;
            return p;
          })
        );
      } else {
        notesBox.hidden = true;
        notesBox.replaceChildren();
      }
    }

    currentMessage = buildEstimatorMessage(estimate);
    const wa = buildWhatsAppLinkWithPhone(currentMessage, waNumber);
    if (waLinkEl && wa.configured && wa.url) {
      waLinkEl.href = wa.url;
    }
    if (previewPre) {
      previewPre.textContent = currentMessage;
    }
  };

  root.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement | null;
    if (!target) return;

    if (target.name === 'projectType' && isValidProjectType(target.value)) {
      projectType = target.value;
      setCopyState('idle');
      render(true);
    } else if (target.name === 'features') {
      const id = target.value as FeatureId;
      setCopyState('idle');
      if (target.checked) {
        if (!selectedFeatures.includes(id)) selectedFeatures = [...selectedFeatures, id];
      } else {
        selectedFeatures = selectedFeatures.filter((item) => item !== id);
      }
      render(true);
    } else if (target.name === 'timeline' && (target.value === 'normal' || target.value === 'priority')) {
      timeline = target.value;
      setCopyState('idle');
      render(true);
    }
  });

  previewToggleBtn?.addEventListener('click', () => {
    showPreview = !showPreview;
    previewToggleBtn.setAttribute('aria-expanded', String(showPreview));
    previewToggleBtn.textContent = showPreview
      ? 'Ocultar vista previa del mensaje'
      : 'Ver mensaje que se enviará';
    if (previewBox) previewBox.hidden = !showPreview;
  });

  resetBtn?.addEventListener('click', () => {
    projectType = DEFAULT_PROJECT;
    selectedFeatures = [...DEFAULT_FEATURES];
    timeline = DEFAULT_TIMELINE;
    setCopyState('idle');
    render(true);
  });

  copyBtn?.addEventListener('click', async () => {
    const { copyMessageToClipboard } = await import('@/scripts/whatsapp-fallback');
    const ok = await copyMessageToClipboard(currentMessage);
    setCopyState(ok ? 'copied' : 'error');
  });

  const applyPreselect = (raw: string | null | undefined, animate = true) => {
    if (!isValidProjectType(raw)) return;
    if (projectType !== raw) {
      projectType = raw;
      setCopyState('idle');
      render(animate);
    }
  };

  if (window.__BYCODE_PRESELECT__) {
    applyPreselect(window.__BYCODE_PRESELECT__, false);
  } else {
    const fromUrl = parseProjectTypeParam(window.location.search);
    if (fromUrl) {
      applyPreselect(fromUrl, false);
    } else {
      // Sync message text with current state without re-animating default range
      currentMessage = buildEstimatorMessage(initialEstimate);
    }
  }

  window.addEventListener('bycode:select-project', (evt: Event) => {
    const detail = (evt as CustomEvent<{ projectType?: string }>).detail;
    applyPreselect(detail?.projectType, true);
  });

  window.addEventListener('popstate', () => {
    const fromUrl = parseProjectTypeParam(window.location.search);
    if (fromUrl) applyPreselect(fromUrl, true);
  });

  root.dataset.hydrated = 'true';
}
