import { Entity } from 'dynamodb-toolbox/entity';
import { Table } from 'dynamodb-toolbox/table';
import { item } from 'dynamodb-toolbox/schema/item';
import { string } from 'dynamodb-toolbox/schema/string';
import { number } from 'dynamodb-toolbox/schema/number';
import { db, TABLA_INCIDENCIAS_FCI } from '../../datos/dynamo.mjs';

const TABLA_INCIDENCIA = new Table({
  name: TABLA_INCIDENCIAS_FCI,
  documentClient: db,
  partitionKey: { name: 'INCIDENCIA_ID', type: 'number' },
  indexes: {
    PorIncidencia: {
      type:'global',
      partitionKey: { name: 'AULA_ID', type: 'number' },
      sortKey: { name: 'INCIDENCIA_ID', type: 'number' },
    }
  }
});

export const MODELO_INCIDENCIA = new Entity({
  name: 'Incidencia',
  table: TABLA_INCIDENCIA,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number({ big: true }).key().savedAs('INCIDENCIA_ID'),
    aulaId: number().savedAs("AULA_ID"),
    descripcion: string().savedAs('DESCRIPCION'),
    prioridad: number().savedAs('PRIORIDAD'),
    ubicacion: string().savedAs('UBICACION')
  })
});
