import { Entity } from 'dynamodb-toolbox/entity';
import { Table } from 'dynamodb-toolbox/table';
import { item } from 'dynamodb-toolbox/schema/item';
import { string } from 'dynamodb-toolbox/schema/string';
import { number } from 'dynamodb-toolbox/schema/number';
import { db, TABLA_MEDIDAS_CORRECTIVAS } from '../../datos/dynamo.mjs';

const TABLA_MEDIDA_CORRECTIVA = new Table({
  name: TABLA_MEDIDAS_CORRECTIVAS,
  documentClient: db,
  partitionKey: { name: 'MEDIDA_ID', type: 'number' },
});

export const MODELO_MEDIDA_CORRECTIVA = new Entity({
  name: 'MedidaCorrectiva',
  table: TABLA_MEDIDA_CORRECTIVA,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number({ big: true }).key().savedAs('MEDIDA_ID'),
    incidenciaId: number().savedAs('INCIDENCIA_ID'),
    nombre: string().savedAs('NOMBRE'),
    categoria: string().savedAs('CATEGORIA'),
  })
});
