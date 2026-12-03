import { randomInt } from 'node:crypto';
import { crearIncidenciaRepository } from './repository.mjs';

export async function crearIncidenciaService(id, descripcion, prioridad, ubicacion) {
  const aulaId = Number(id);
  if (!Number.isSafeInteger(aulaId) || aulaId < 1) {
    throw new Error('Indica un ID de aula entero positivo');
  }
  if (!Number.isSafeInteger(prioridad) || prioridad < 1) {
    throw new Error('Indica una prioridad de Incidencia entero positivo');
  }
  if (typeof descripcion !== 'string' || descripcion.trim() === '') {
    throw new Error('Escribe una descripcion para la Incidencia');
  }

  if (typeof ubicacion !== 'string' || ubicacion.trim() === '') {
    throw new Error('Escribe una ubicacion para la Incidencia');
  }

  const incidenciaId = randomInt(1, 2 ** 48);
  await crearIncidenciaRepository(incidenciaId, aulaId, descripcion, prioridad, ubicacion);
  return { incidenciaId, aulaId, descripcion, prioridad, ubicacion };
}
