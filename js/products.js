
// Sense.of.Stock - Gerenciamento de produtos

const STORAGE_KEY = "senseStockProducts";

// Elementos do formulário
const productForm = document.querySelector("#productForm");
const productId = document.querySelector("#productId");
const productName = document.querySelector("#productName");
const productCode = document.querySelector("#productCode");
const productCategory = document.querySelector("#productCategory");
const productQuantity = document.querySelector("#productQuantity");
const productMinimum = document.querySelector("#productMinimum");
const productPrice = document.querySelector("#productPrice");

const productTableBody = document.querySelector("#productTableBody");
const productCount = document.querySelector("#productCount");
const searchProduct = document.querySelector("#searchProduct");

const formTitle = document.querySelector("#formTitle");
const saveButton = document.querySelector("#saveButton");
const cancelButton = document.querySelector("#cancelButton");

// Recupera os produtos armazenados
function getProducts() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

// Salva os produtos
function saveProducts(products) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

// Formata valores monetários
function formatCurrency(value) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Protege os textos exibidos na tabela
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Determina o status do estoque
function getStockStatus(product) {
    if (product.quantity === 0) {
        return {
            label: "Sem estoque",
            className: "status-empty"
        };
    }

    if (product.quantity <= product.minimum) {
        return {
            label: "Estoque baixo",
            className: "status-low"
        };
    }

    return {
        label: "Disponível",
        className: "status-available"
    };
}

// Renderiza a tabela
function renderProducts() {
    const products = getProducts();

    const searchTerm = searchProduct.value
        .trim()
        .toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.code.toLowerCase().includes(searchTerm)
    );

    productCount.textContent =
        `${filteredProducts.length} produtos encontrados`;

    if (filteredProducts.length === 0) {
        productTableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-message">
                    Nenhum produto encontrado.
                </td>
            </tr>
        `;
        return;
    }

    productTableBody.innerHTML = filteredProducts.map(product => {
        const status = getStockStatus(product);

        return `
            <tr>
                <td>${escapeHTML(product.name)}</td>
                <td>${escapeHTML(product.code)}</td>
                <td>${escapeHTML(product.category)}</td>
                <td>${product.quantity} unidades</td>
                <td>${formatCurrency(product.price)}</td>

                <td>
                    <span class="status-badge ${status.className}">
                        ${status.label}
                    </span>
                </td>

                <td>
                    <div class="action-buttons">

                        <button
                            class="action-button"
                            data-action="edit"
                            data-id="${escapeHTML(product.id)}"
                            aria-label="Editar produto"
                            title="Editar"
                        >
                            <i data-lucide="pencil"></i>
                        </button>

                        <button
                            class="action-button delete"
                            data-action="delete"
                            data-id="${escapeHTML(product.id)}"
                            aria-label="Excluir produto"
                            title="Excluir"
                        >
                            <i data-lucide="trash-2"></i>
                        </button>

                    </div>
                </td>
            </tr>
        `;
    }).join("");

    lucide.createIcons();
}

// Limpa o formulário
function resetForm() {
    productForm.reset();
    productId.value = "";

    formTitle.textContent = "Cadastrar produto";
    saveButton.textContent = "Cadastrar produto";
    cancelButton.hidden = true;
}

// Cadastrar ou atualizar produto
productForm.addEventListener("submit", event => {
    event.preventDefault();

    const id = productId.value;

    const name = productName.value.trim();
    const code = productCode.value.trim();
    const category = productCategory.value.trim();

    const quantity = Number(productQuantity.value);
    const minimum = Number(productMinimum.value);
    const price = Number(productPrice.value);

    if (
        !name ||
        !code ||
        !category ||
        productQuantity.value === "" ||
        productMinimum.value === "" ||
        productPrice.value === ""
    ) {
        alert("Preencha todos os campos.");
        return;
    }

    if (
        !Number.isSafeInteger(quantity) ||
        !Number.isSafeInteger(minimum) ||
        quantity < 0 ||
        minimum < 0 ||
        !Number.isFinite(price) ||
        price < 0
    ) {
        alert("Informe quantidades inteiras e valores válidos.");
        return;
    }

    const products = getProducts();

    // Verifica se o código já existe
    const duplicateCode = products.some(product =>
        product.code.toLowerCase() === code.toLowerCase() &&
        product.id !== id
    );

    if (duplicateCode) {
        alert("Já existe um produto cadastrado com esse código.");
        return;
    }

    const productData = {
        id: id || crypto.randomUUID(),
        name,
        code,
        category,
        quantity,
        minimum,
        price
    };

    let updatedProducts;

    if (id) {
        updatedProducts = products.map(product =>
            product.id === id ? productData : product
        );
    } else {
        updatedProducts = [...products, productData];
    }

    saveProducts(updatedProducts);

    alert(
        id
            ? "Produto atualizado com sucesso!"
            : "Produto cadastrado com sucesso!"
    );

    resetForm();
    renderProducts();
});

// Editar ou excluir produtos
productTableBody.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = button.dataset.id;
    const action = button.dataset.action;

    const products = getProducts();

    const product = products.find(item => item.id === id);

    if (!product) return;

    if (action === "edit") {
        productId.value = product.id;
        productName.value = product.name;
        productCode.value = product.code;
        productCategory.value = product.category;
        productQuantity.value = product.quantity;
        productMinimum.value = product.minimum;
        productPrice.value = product.price;

        formTitle.textContent = "Editar produto";
        saveButton.textContent = "Salvar alterações";
        cancelButton.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    if (action === "delete") {
        const confirmed = confirm(
            `Deseja realmente excluir o produto "${product.name}"?`
        );

        if (!confirmed) return;

        saveProducts(
            products.filter(item => item.id !== id)
        );

        if (productId.value === id) {
            resetForm();
        }

        renderProducts();
    }
});

// Pesquisa em tempo real
searchProduct.addEventListener("input", renderProducts);

// Cancelar edição
cancelButton.addEventListener("click", resetForm);

// Inicialização
lucide.createIcons();
renderProducts();
