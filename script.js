function abrirModal(img) {
    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("imgModal");

    modal.style.display = "flex";
    modalImg.src = img.src;
}

function fecharModal() {
    document.getElementById("modal").style.display = "none";
}
