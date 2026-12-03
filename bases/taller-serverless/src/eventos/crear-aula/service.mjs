import { randomInt } from 'node:crypto';
import { crearAulaRepository } from './repository.mjs';

export async function crearAulaService(nombre, capacidad, edificio) {
  if (!Number.isSafeInteger(capacidad) || capacidad < 1) {
    throw new Error('Indica una capacidad de aula entero positivo');
  }
  if (typeof nombre !== 'string' || nombre.trim() === '') {
    throw new Error('Escribe un nombre para el aula');
  }

  if (typeof edificio !== 'string' || edificio.trim() === '') {
    throw new Error('Escribe un edificio para el aula');
  }

  const id = randomInt(1, 2 ** 48);
  await crearAulaRepository(id, nombre, capacidad, edificio);
  return { id, nombre, capacidad, edificio };
}
