import { PutItemCommand } from 'dynamodb-toolbox/entity/actions/put';
import { MODELO_MEDIDA_CORRECTIVA } from '../models/medida-correctiva.model.mjs';

export async function crearMedidaCorrectivaRepository(id, incidenciaId, nombre, categoria) {
  const medida = {
    id,
    incidenciaId,
    nombre, 
    categoria
  };

  const comando = MODELO_MEDIDA_CORRECTIVA.build(PutItemCommand)
    .item(medida)
    .options({
      condition: { attr: 'id', exists: false }
    });

  await comando.send();
}
