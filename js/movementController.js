
import { MovementService } from "./movementService.js";
import { MovementView } from "./movementView.js";
import { MOVEMENT_TYPES } from "./config.js";

export const MovementController = {

    init() {
        const form = document.querySelector("#movementForm");

        if (!form) {
            throw new Error("Formulário de movimentação não encontrado.");
        }

        form.addEventListener("submit", event => {
            this.handleSubmit(event);
        });
    },

    handleSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;

        const data = {
            type: form.querySelector("#movementType").value,
            productId: form.querySelector("#movementProduct").value,
            quantity: Number(
                form.querySelector("#movementQuantity").value
            ),
            responsible: form.querySelector("#movementResponsible")
                .value.trim()
        };

        try {
            const result = MovementService.register(data);

            form.reset();

            MovementView.renderProducts();
            MovementView.renderMovements();

            const message = data.type === MOVEMENT_TYPES.ENTRY
                ? "Entrada registrada com sucesso!"
                : "Saída registrada com sucesso!";

            alert(
                `${message}\nNovo estoque: ${result.newQuantity} unidades.`
            );

        } catch (error) {
            console.error(error);
            alert(error.message || "Erro ao registrar movimentação.");
        }
    }
};
