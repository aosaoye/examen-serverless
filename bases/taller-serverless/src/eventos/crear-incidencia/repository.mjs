import { PutItemCommand } from 'dynamodb-toolbox/entity/actions/put';
import { MODELO_INCIDENCIA } from '../models/incidencia.model.mjs';

export async function crearIncidenciaRepository(id, aulaId, descripcion, prioridad, ubicacion) {
  const incidencia = {
    id,
    aulaId,
    descripcion,
    prioridad,
    ubicacion
  };

  const comando = MODELO_INCIDENCIA.build(PutItemCommand)
    .item(incidencia)
    .options({
      condition: { attr: 'id', exists: false }
    });

  await comando.send();
}
