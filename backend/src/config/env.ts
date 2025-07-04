/* eslint-disable prettier/prettier */
import 'dotenv/config';
import * as joi from 'joi';

interface EnvVars {
  PORT: number;
  DB_HOST: string;
  DB_PORT: number;
  DB_USERNAME: string;
  DB_PASSWORD: string;
  DB_NAME: string;
  FRONT_URL: string;
}

type EnvVarsSchema = {
  error?: joi.ValidationError;
  value: EnvVars;
};

const envVarsSchema = joi
  .object({
    PORT: joi.number().required(),
  })
  .unknown(true);

const { error, value } = envVarsSchema.validate(process.env) as EnvVarsSchema;

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

export const envVars: EnvVars = value;

export const envs = {
  PORT: envVars.PORT || 3000,
  DB_HOST: envVars.DB_HOST || 'localhost',
  DB_PORT: envVars.DB_PORT || 5432,
  DB_USERNAME: envVars.DB_USERNAME || 'postgres',
  DB_PASSWORD: envVars.DB_PASSWORD || 'postgres',
  DB_NAME: envVars.DB_NAME || 'postgres',
  FRONT_URL: envVars.FRONT_URL || 'http://localhost:5173',
};
