
// Sense.of.Stock - Controle de movimentações

const PRODUCT_STORAGE_KEY = "senseStockProducts";
const MOVEMENT_STORAGE_KEY = "senseStockMovements";

// Elementos HTML
const movementForm = document.querySelector("#movementForm");
const movementType = document.querySelector("#movementType");
const movementProduct = document.querySelector("#movementProduct");
const movementQuantity = document.querySelector("#movementQuantity");
const movementResponsible = document.querySelector("#movementResponsible");

const movementTableBody = document.querySelector("#movementTableBody");
const movementCount = document.querySelector("#movementCount");

// Recupera produtos
function getProducts() {
    try {
        return JSON.parse(
            localStorage.getItem(PRODUCT_STORAGE_KEY)
        ) || [];
    } catch {
        return [];
    }
}

// Recupera movimentações
function getMovements() {
    try {
        return JSON.parse(
            localStorage.getItem(MOVEMENT_STORAGE_KEY)
        ) || [];
    } catch {
        return [];
    }
}

// Salva produtos
function saveProducts(products) {
    localStorage.setItem(
        PRODUCT_STORAGE_KEY,
        JSON.stringify(products)
    );
}

// Salva movimentações
function saveMovements(movements) {
    localStorage.setItem(
        MOVEMENT_STORAGE_KEY,
        JSON.stringify(movements)
    );
}

// Protege os textos apresentados na tabela
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Carrega os produtos no campo de seleção
function loadProducts() {
    const products = getProducts();

    movementProduct.innerHTML = `
        <option value="">Selecione um produto</option>
    `;

    products.forEach(product => {
        const option = document.createElement("option");

        option.value = product.id;
        option.textContent = `${product.name} (${product.quantity} unidades)`;

        movementProduct.appendChild(option);
    });
}

// Renderiza o histórico
function renderMovements() {
    const movements = getMovements();

    const orderedMovements = [...movements].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
    );

    movementCount.textContent =
        `${movements.length} movimentações registradas`;

    if (orderedMovements.length === 0) {
        movementTableBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-message">
                    Nenhuma movimentação registrada.
                </td>
            </tr>
        `;

        return;
    }

    movementTableBody.innerHTML = orderedMovements.map(movement => {
        const isEntry = movement.type === "entrada";

        const date = new Date(movement.date).toLocaleString("pt-BR");

        return `
            <tr>
                <td>${escapeHTML(movement.productName)}</td>

                <td>${escapeHTML(movement.productCode)}</td>

                <td>
                    <span class="status-badge ${
                        isEntry ? "status-entry" : "status-exit"
                    }">
                        ${isEntry ? "Entrada" : "Saída"}
                    </span>
                </td>

                <td>${movement.quantity} unidades</td>

                <td>${escapeHTML(movement.responsible)}</td>

                <td>${escapeHTML(date)}</td>
            </tr>
        `;
    }).join("");
}

// Registrar movimentação
movementForm.addEventListener("submit", event => {
    event.preventDefault();

    const type = movementType.value;
    const selectedProductId = movementProduct.value;
    const quantity = Number(movementQuantity.value);
    const responsible = movementResponsible.value.trim();

    if (!selectedProductId || !responsible) {
        alert("Preencha todos os campos.");
        return;
    }

    if (!Number.isSafeInteger(quantity) || quantity <= 0) {
        alert("Informe uma quantidade inteira maior que zero.");
        return;
    }

    const products = getProducts();

    const product = products.find(
        item => item.id === selectedProductId
    );

    if (!product) {
        alert("Produto não encontrado.");
        loadProducts();
        return;
    }

    const currentQuantity = Number(product.quantity);

    if (!Number.isSafeInteger(currentQuantity) || currentQuantity < 0) {
        alert("A quantidade atual do produto é inválida.");
        return;
    }

    // Verifica se existe estoque suficiente para a saída
    if (type === "saida" && quantity > currentQuantity) {
        alert(
            `Estoque insuficiente! Disponível: ${currentQuantity} unidades.`
        );

        return;
    }

    // Calcula o novo estoque
    const newQuantity = type === "entrada"
        ? currentQuantity + quantity
        : currentQuantity - quantity;

    if (!Number.isSafeInteger(newQuantity)) {
        alert("A quantidade calculada é inválida.");
        return;
    }

    const movements = getMovements();

    // Cria o registro da movimentação
    const newMovement = {
        id: crypto.randomUUID(),
        productId: product.id,
        productName: product.name,
        productCode: product.code,
        type,
        quantity,
        responsible,
        date: new Date().toISOString()
    };

    // Atualiza o estoque
    const updatedProducts = products.map(item =>
        item.id === product.id
            ? { ...item, quantity: newQuantity }
            : item
    );

    try {
        saveProducts(updatedProducts);
        saveMovements([...movements, newMovement]);

        alert(
            type === "entrada"
                ? "Entrada registrada com sucesso!"
                : "Saída registrada com sucesso!"
        );

        movementForm.reset();

        loadProducts();
        renderMovements();

    } catch {
        alert("Não foi possível salvar os dados no navegador.");
    }
});

// Inicialização
loadProducts();
renderMovements();
lucide.createIcons();
