
import { MOVEMENT_TYPES } from "./config.js";

export const MovementValidator = {

    validate(data) {
        const { type, productId, quantity, responsible } = data;

        if (!Object.values(MOVEMENT_TYPES).includes(type)) {
            throw new Error("Tipo de movimentação inválido.");
        }

        if (!productId) {
            throw new Error("Selecione um produto.");
        }

        if (!Number.isSafeInteger(quantity) || quantity <= 0) {
            throw new Error("Informe uma quantidade inteira maior que zero.");
        }

        if (!responsible) {
            throw new Error("Informe o responsável.");
        }

        if (responsible.length > 100) {
            throw new Error("O nome deve ter até 100 caracteres.");
        }
    }
};
