import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

export const db = DynamoDBDocumentClient.from(new DynamoDBClient({}), {
  marshallOptions: { removeUndefinedValues: true }
});


export const TABLA_AULAS_FCI = process.env.TABLA_AULAS_FCI
export const TABLA_INCIDENCIAS_FCI = process.env.TABLA_INCIDENCIAS_FCI
export const TABLA_MEDIDAS_CORRECTIVAS = process.env.TABLA_MEDIDAS_CORRECTIVAS