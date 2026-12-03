import { ScanCommand } from 'dynamodb-toolbox/table/actions/scan';
import { MODELO_INCIDENCIA } from '../models/incidencia.model.mjs';

export async function listarIncidenciasRepository() {

  const { Items = [] } = await MODELO_INCIDENCIA.table.build(ScanCommand)
    .entities(MODELO_INCIDENCIA)
    .options({
      consistent: true,
    })
    .send();

  return {
    incidencias: Items.map(({ id, aulaId, descripcion, prioridad, ubicacion }) => ({
      incidenciaId: String(id),
      aulaId: String(aulaId),
      descripcion,
      prioridad,
      ubicacion
    })),
  };
}
