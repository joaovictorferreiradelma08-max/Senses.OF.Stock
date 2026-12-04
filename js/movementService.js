
import { Storage } from "./storage.js";
import { ProductService } from "./productService.js";
import { MovementValidator } from "./movementValidator.js";
import { MOVEMENT_TYPES } from "./config.js";

function generateId() {
    return crypto.randomUUID();
}

function calculateStock(type, current, quantity) {
    const result = type === MOVEMENT_TYPES.ENTRY
        ? current + quantity
        : current - quantity;

    if (!Number.isSafeInteger(result) || result < 0) {
        throw new Error(
            `Estoque insuficiente ou resultado inválido. Disponível: ${current} unidades.`
        );
    }

    return result;
}

function createMovement(data, product) {
    return {
        id: generateId(),
        productId: product.id,
        productName: product.name,
        productCode: product.code,
        type: data.type,
        quantity: data.quantity,
        responsible: data.responsible,
        date: new Date().toISOString()
    };
}

export const MovementService = {

    register(data) {
        MovementValidator.validate(data);

        const products = ProductService.getAll();
        const movements = Storage.getMovements();

        const product = ProductService.findById(
            data.productId,
            products
        );

        const currentQuantity = ProductService.validate(product);

        const newQuantity = calculateStock(
            data.type,
            currentQuantity,
            data.quantity
        );

        const movement = createMovement(data, product);

        const updatedProducts = ProductService.updateQuantity(
            products,
            product.id,
            newQuantity
        );

        const updatedMovements = [...movements, movement];

        Storage.saveInventoryState(
            updatedProducts,
            updatedMovements
        );

        return {
            movement,
            newQuantity
        };
    }
};
