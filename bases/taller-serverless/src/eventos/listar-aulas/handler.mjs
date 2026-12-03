import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { listarAulasService } from './service.mjs';

export async function listarAulasHandler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const resultado = await listarAulasService();
    return esHttp ? json(200, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
