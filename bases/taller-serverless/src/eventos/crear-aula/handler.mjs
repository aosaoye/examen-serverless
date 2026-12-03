import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearAulaService } from './service.mjs';


export async function handler(aula) {
  const esHttp = Boolean(aula?.requestContext?.http);
  try {
    const { nombre, capacidad, edificio } = esHttp ? JSON.parse(aula.body) : (aula ?? {});
    const resultado = await crearAulaService(nombre, capacidad, edificio);
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    console.log(error)
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
