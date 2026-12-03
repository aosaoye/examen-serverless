import { randomInt } from 'node:crypto';
import { crearMedidaCorrectivaRepository } from './repository.mjs';

export async function crearMedidaCorrectivaService(incidenciaId, nombre, categoria) {
  if (!Number.isSafeInteger(incidenciaId) || incidenciaId < 1) {
    throw new Error('Indica un ID de incidencia entero positivo');
  }
  if (typeof nombre !== 'string' || nombre.trim() === '') {
    throw new Error('Escribe una descripción para la medida correctiva');
  }
  if (typeof categoria !== 'string' || categoria.trim() === '') {
    throw new Error('Escribe un responsable para la medida correctiva');
  }
  const id = randomInt(1, 2 ** 48);
  await crearMedidaCorrectivaRepository(id, incidenciaId, nombre, categoria);
  return { medidaId: id, incidenciaId, descripcion, responsable, estado };
}
