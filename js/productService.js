
import { Storage } from "./storage.js";

export const ProductService = {

    getAll() {
        return Storage.getProducts();
    },

    findById(productId, products) {
        return products.find(
            product => String(product.id) === String(productId)
        );
    },

    validate(product) {
        if (!product) {
            throw new Error("Produto não encontrado.");
        }

        const quantity = Number(product.quantity);

        if (!Number.isSafeInteger(quantity) || quantity < 0) {
            throw new Error("Estoque atual inválido.");
        }

        if (
            typeof product.name !== "string" ||
            typeof product.code !== "string"
        ) {
            throw new Error("Dados do produto inválidos.");
        }

        return quantity;
    },

    updateQuantity(products, productId, quantity) {
        return products.map(product =>
            String(product.id) === String(productId)
                ? { ...product, quantity }
                : product
        );
    }
};
