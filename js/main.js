
lucide.createIcons();

// Elementos do menu

const menuToggle = document.querySelector("#menuToggle");
const sidebar = document.querySelector(".sidebar");

// Abrir e fechar menu

menuToggle.addEventListener("click", () => {

    const isOpen = sidebar.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu" : "Abrir menu"
    );

});
