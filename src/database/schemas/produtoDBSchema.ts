import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { cliente } from "./clienteDBSchema";

export const produto = sqliteTable("Produto", {
    id: integer("Id").primaryKey({ autoIncrement: true }),
    nome: text("Nome").notNull(),
    preco: integer("Preco").notNull(), // Valor em reais
    descricao: text("Descricao"),
    clienteId: integer("ClienteId")
        .notNull()
        .references(() => cliente.id), 
});