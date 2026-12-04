
import { MovementService } from "./movementService.js";
import { ProductService } from "./productService.js";
import { MOVEMENT_TYPES } from "./config.js";

const tableBody = document.querySelector("#movementTableBody");
const movementCount = document.querySelector("#movementCount");
const productSelect = document.querySelector("#movementProduct");

function createCell(value) {
    const cell = document.createElement("td");
    cell.textContent = String(value ?? "");
    return cell;
}

function createStatus(type) {
    const badge = document.createElement("span");
    const isEntry = type === MOVEMENT_TYPES.ENTRY;

    badge.classList.add(
        "status-badge",
        isEntry ? "status-entry" : "status-exit"
    );

    badge.textContent = isEntry ? "Entrada" : "Saída";

    return badge;
}

export const MovementView = {

    renderProducts() {
        const products = ProductService.getAll();
        const fragment = document.createDocumentFragment();

        const option = document.createElement("option");
        option.value = "";
        option.textContent = "Selecione um produto";

        fragment.appendChild(option);

        products.forEach(product => {
            const item = document.createElement("option");

            item.value = String(product.id);
            item.textContent =
                `${product.name} (${product.quantity} unidades)`;

            fragment.appendChild(item);
        });

        productSelect.replaceChildren(fragment);
    },

    renderMovements() {
        const movements = MovementService.getAll?.() ??
            [];

        const ordered = [...movements].sort(
            (a, b) => new Date(b.date) - new Date(a.date)
        );

        movementCount.textContent =
            `${ordered.length} movimentações registradas`;

        if (!ordered.length) {
            const row = document.createElement("tr");
            const cell = createCell("Nenhuma movimentação registrada.");

            cell.colSpan = 6;
            cell.className = "empty-message";

            row.appendChild(cell);
            tableBody.replaceChildren(row);
            return;
        }

        const fragment = document.createDocumentFragment();

        ordered.forEach(movement => {
            const row = document.createElement("tr");
            const typeCell = document.createElement("td");

            typeCell.appendChild(createStatus(movement.type));

            row.append(
                createCell(movement.productName),
                createCell(movement.productCode),
                typeCell,
                createCell(`${movement.quantity} unidades`),
                createCell(movement.responsible),
                createCell(
                    new Date(movement.date).toLocaleString("pt-BR")
                )
            );

            fragment.appendChild(row);
        });

        tableBody.replaceChildren(fragment);
    }
};
