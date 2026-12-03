import { PutItemCommand } from 'dynamodb-toolbox/entity/actions/put';
import { MODELO_AULA  } from '../models/aula.model.mjs';

export async function crearAulaRepository(id, nombre, capacidad, edificio) {
  const aula = {
    id,
    nombre,
    capacidad,
    edificio
  };

  const comando = MODELO_AULA.build(PutItemCommand)
    .item(aula)
    .options({
      condition: { attr: 'nombre', exists: false }
    });

  await comando.send();
}
