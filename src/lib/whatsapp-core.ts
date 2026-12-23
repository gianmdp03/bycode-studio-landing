import type { EstimateResult } from './pricing.ts';

export interface WhatsAppLinkResult {
  configured: boolean;
  url: string | null;
  message: string;
}

export function normalizeWhatsAppNumber(raw: string | null | undefined): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const digits = raw.replace(/[^\d]/g, '');
  if (digits.length < 10 || digits.length > 15) return null;
  if (/^0+$/.test(digits)) return null;
  return digits;
}

export function buildWhatsAppLinkWithPhone(
  message: string,
  phone: string | null | undefined
): WhatsAppLinkResult {
  const cleanMessage = message.replace(/\r\n/g, '\n').trim();
  const normalized = normalizeWhatsAppNumber(phone);

  if (!normalized) {
    return {
      configured: false,
      url: null,
      message: cleanMessage,
    };
  }

  return {
    configured: true,
    url: `https://wa.me/${normalized}?text=${encodeURIComponent(cleanMessage)}`,
    message: cleanMessage,
  };
}

export function buildEstimatorMessage(estimate: EstimateResult): string {
  const featureLines =
    estimate.selectedFeatures.length > 0
      ? estimate.selectedFeatures.map((f) =>
          f.included ? `- ${f.label} (incluida)` : `- ${f.label}`
        )
      : ['- Sin funcionalidades adicionales seleccionadas'];

  return [
    '¡Hola, Bycode Studio!',
    '',
    'Estuve explorando su web y me interesa desarrollar un proyecto.',
    '',
    'Tipo de proyecto:',
    estimate.projectType.label,
    '',
    'Funcionalidades:',
    ...featureLines,
    '',
    'Plazo deseado:',
    estimate.timeline.label,
    '',
    `Rango orientativo (${estimate.currency}):`,
    estimate.formattedRange,
    '',
    'Me gustaría conversar para definir el alcance y recibir un presupuesto definitivo.',
    '',
    '¡Gracias!',
  ].join('\n');
}

export function buildDemoInquiryMessage(params: {
  demoName: string;
  sector: string;
  detailLines?: readonly string[];
}): string {
  const details =
    params.detailLines && params.detailLines.length > 0
      ? ['', ...params.detailLines]
      : [];

  return [
    '¡Hola, Bycode Studio!',
    '',
    `Estuve probando la demo interactiva de ${params.demoName} (sector ${params.sector}) en studio.bycode.com.ar.`,
    ...details,
    '',
    'Nota: esta consulta proviene de una web de demostración. Me interesa conversar por una solución similar para mi negocio.',
    '',
    '¡Gracias!',
  ].join('\n');
}
