import { ScanCommand } from 'dynamodb-toolbox/table/actions/scan';
import { MODELO_AULA } from '../models/aula.model.mjs';

export async function listarAulasRepository() {

  const { Items = [] } = await MODELO_AULA.table.build(ScanCommand)
    .entities(MODELO_AULA)
    .options({
      consistent: true,
    })
    .send();

  return {
    aulas: Items.map(({ nombre, capacidad, edificio }) => ({ nombre, capacidad, edificio })),
  };
}
