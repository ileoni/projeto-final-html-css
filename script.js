const infos = document.querySelectorAll(".divInfo");
const btnFechar = document.querySelectorAll(".divBtnFechar");

function abrirModal(e) {
    const id = e.dataset.modalTarget;
    infos.forEach(modal => {
        if(modal.id === id) {
            modal.style.left = "50%";
            modal.style.opacity = "1";
        }

        const button = modal.querySelector(".divBtnFechar");

        button.addEventListener("click", () => {
            modal.style.left = "-50%";
            modal.style.opacity = "0";
        })
    })

}