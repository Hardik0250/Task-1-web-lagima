function openModal(img) {
    document.getElementById("modal").style.display = "block";
    document.getElementById("modalImg").src = img.src;
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}
