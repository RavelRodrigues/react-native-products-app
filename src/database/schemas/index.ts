import * as clienteDBSchema from "./clienteDBSchema";
import * as produtoDBSchema from "./produtoDBSchema";

export { cliente } from "./clienteDBSchema";
export { produto } from "./produtoDBSchema";

export const schema = {
    ...clienteDBSchema,
    ...produtoDBSchema
}