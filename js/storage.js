
export const Storage = {

    get(key) {
        const data = localStorage.getItem(key);

        if (data === null) return [];

        const parsed = JSON.parse(data);

        if (!Array.isArray(parsed)) {
            throw new Error("Formato de armazenamento inválido.");
        }

        return parsed;
    },

    save(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    },

    getProducts() {
        return this.get("senseStockProducts");
    },

    getMovements() {
        return this.get("senseStockMovements");
    },

    saveInventoryState(products, movements) {
        const previousProducts = localStorage.getItem(
            "senseStockProducts"
        );

        const previousMovements = localStorage.getItem(
            "senseStockMovements"
        );

        try {
            this.save("senseStockProducts", products);
            this.save("senseStockMovements", movements);

        } catch (error) {
            try {
                if (previousProducts === null) {
                    localStorage.removeItem("senseStockProducts");
                } else {
                    localStorage.setItem(
                        "senseStockProducts",
                        previousProducts
                    );
                }

                if (previousMovements === null) {
                    localStorage.removeItem("senseStockMovements");
                } else {
                    localStorage.setItem(
                        "senseStockMovements",
                        previousMovements
                    );
                }
            } catch (rollbackError) {
                console.error("Erro ao restaurar armazenamento:", rollbackError);
            }

            throw error;
        }
    }
};
