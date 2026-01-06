import * as Yup from "yup";

export const clienteSchema = Yup.object().shape({
    id: Yup.number(),
    name: Yup.string().required("O nome é obrigatório").max(50, "O nome deve ter no máximo 50 caracteres"),
    sobrenome: Yup.string().required("O sobrenome é obrigatório").max(50, "O sobrenome deve ter no máximo 50 caracteres"),
    email: Yup.string().email("O email é inválido").required("O email é obrigatório").max(100, "O email deve ter no máximo 100 caracteres"),
    ativo: Yup.boolean().default(false),
});

export type ClienteSchema = Yup.InferType<typeof clienteSchema>;