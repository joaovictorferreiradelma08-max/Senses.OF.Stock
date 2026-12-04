
lucide.createIcons();


import { MovementController } from "./movementController.js";
import { MovementView } from "./movementView.js";

function initializeApp() {
    try {
        MovementView.renderProducts();
        MovementView.renderMovements();

        MovementController.init();

        if (globalThis.lucide?.createIcons) {
            globalThis.lucide.createIcons();
        }

        console.info("SenseStock inicializado com sucesso.");

    } catch (error) {
        console.error("Erro ao inicializar o sistema:", error);
        alert("Não foi possível inicializar o módulo de movimentações.");
    }
}

document.addEventListener("DOMContentLoaded", initializeApp);

