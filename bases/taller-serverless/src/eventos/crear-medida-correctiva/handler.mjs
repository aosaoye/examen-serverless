import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearMedidaCorrectivaService } from './service.mjs';

export async function handler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const { incidenciaId, nombre, categoria } = esHttp
      ? JSON.parse(event.body)
      : (event ?? {});
    const resultado = await crearMedidaCorrectivaService(
      incidenciaId,
      categoria,
      nombre
    );
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
