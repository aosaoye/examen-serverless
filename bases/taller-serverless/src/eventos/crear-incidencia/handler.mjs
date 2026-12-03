import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearIncidenciaService } from './service.mjs';

export async function handler(event) {
  const esHttp = Boolean(event?.requestContext?.http);

  try {
    const body = esHttp ? JSON.parse(event.body) : (event ?? {});
    const aulaId = esHttp ? event.pathParameters?.aulaId : body.aulaId;
    const { descripcion, prioridad, ubicacion, edificio } = body;
    const resultado = await crearIncidenciaService(aulaId, descripcion, prioridad, ubicacion ?? edificio);
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
