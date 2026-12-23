import { siteConfig } from '../config/site.ts';
import {
  buildDemoInquiryMessage,
  buildEstimatorMessage,
  buildWhatsAppLinkWithPhone,
  normalizeWhatsAppNumber,
  type WhatsAppLinkResult,
} from './whatsapp-core.ts';

export {
  buildDemoInquiryMessage,
  buildEstimatorMessage,
  normalizeWhatsAppNumber,
  type WhatsAppLinkResult,
};

/**
 * Construye una URL oficial `https://wa.me/NUMERO?text=MENSAJE` evitando doble codificación.
 * Si el número no es válido o no está configurado, devuelve `url: null` junto al mensaje listo para copiar.
 */
export function buildWhatsAppLink(
  message: string,
  phoneOverride?: string
): WhatsAppLinkResult {
  return buildWhatsAppLinkWithPhone(
    message,
    phoneOverride !== undefined ? phoneOverride : siteConfig.whatsappNumber
  );
}

export function buildGeneralInquiryMessage(contextLabel?: string): string {
  const originLine = contextLabel
    ? `Te escribo desde la sección "${contextLabel}" de studio.bycode.com.ar.`
    : 'Estuve recorriendo studio.bycode.com.ar.';

  return [
    '¡Hola, Bycode Studio!',
    '',
    originLine,
    'Me gustaría conversar sobre un proyecto web o sistema a medida para mi negocio.',
    '',
    '¿Podemos coordinar una breve charla para revisar el alcance?',
    '¡Gracias!',
  ].join('\n');
}

export function buildServiceInquiryMessage(serviceName: string): string {
  return [
    '¡Hola, Bycode Studio!',
    '',
    `Me interesa consultar por el servicio "${serviceName}".`,
    'Quisiera contarles un poco sobre mi negocio para evaluar opciones y recibir una propuesta.',
    '',
    '¡Gracias!',
  ].join('\n');
}
