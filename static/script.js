function showDetails(name, symbol, number, mass, category) {
    const modal = document.getElementById('element-modal');
    const details = document.getElementById('modal-details');

    // Determine color for the modal title based on category
    // We can extract it from the computed style of hidden elements or just use white for now to avoid complexity

    details.innerHTML = `
        <div class="modal-number">Atomic Number: ${number}</div>
        <div class="modal-symbol" style="color: var(--text-color)">${symbol}</div>
        <div class="modal-name">${name}</div>
        <div class="modal-category">${category}</div>
        <div class="modal-mass">Atomic Mass: ${mass}</div>
    `;

    modal.style.display = "flex";
}

function closeModal() {
    const modal = document.getElementById('element-modal');
    modal.style.display = "none";
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('element-modal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Keyboard support
document.addEventListener('keydown', function (event) {
    if (event.key === "Escape") {
        closeModal();
    }
});
