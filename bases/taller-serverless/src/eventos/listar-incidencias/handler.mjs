import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { listarIncidenciasService } from './service.mjs';

export async function listarIncidenciasHandler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const resultado = await listarIncidenciasService();
    return esHttp ? json(200, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
