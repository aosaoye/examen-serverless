import { Entity } from 'dynamodb-toolbox/entity';
import { Table } from 'dynamodb-toolbox/table';
import { item } from 'dynamodb-toolbox/schema/item';
import { string } from 'dynamodb-toolbox/schema/string';
import { number } from 'dynamodb-toolbox/schema/number';
import { db, TABLA_AULAS_FCI } from '../../datos/dynamo.mjs';

const TABLA_AULA = new Table({
  name: TABLA_AULAS_FCI,
  documentClient: db,
  partitionKey: { name: 'AULA_ID', type: 'number' },
});

export const MODELO_AULA = new Entity({
  name: 'Aula',
  table: TABLA_AULA,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number({ big: true }).key().savedAs('AULA_ID'),
    nombre: string().savedAs("NOMBRE"),
    capacidad: number().savedAs('CAPACIDAD'),
    edificio: string().savedAs('EDIFICIO'),
  })
});
