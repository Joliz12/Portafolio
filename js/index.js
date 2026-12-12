document.addEventListener("DOMContentLoaded", () => {
    // 1. Filtro de proyectos de IA desde Sidebar
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");
            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                if (filter === "all" || category === filter) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // 2. Buscador en Header
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const term = e.target.value.toLowerCase();
            projectCards.forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(term) ? "block" : "none";
            });
        });
    }

    // 3. Modal / Pop-up Demo Sandbox
    const modal = document.getElementById("quickModal");
    const openBtn = document.getElementById("openModalBtn");
    const closeBtn = document.getElementById("closeModalBtn");

    if (openBtn && modal && closeBtn) {
        openBtn.addEventListener("click", () => modal.classList.add("open"));
        closeBtn.addEventListener("click", () => modal.classList.remove("open"));
        modal.addEventListener("click", (e) => {
            if (e.target === modal) modal.classList.remove("open");
        });
    }

    // 4. Envío simulado de formularios
    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            formFeedback.textContent = "¡Solicitud recibida! Analizaré tu caso de uso y te responderé pronto.";
            contactForm.reset();
        });
    }

    const modalForm = document.getElementById("modalForm");
    if (modalForm) {
        modalForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("¡Acceso enviado! Revisa tu bandeja de entrada para entrar al sandbox de IA.");
            modal.classList.remove("open");
            modalForm.reset();
        });
    }
});
