/* =========================
   BOTONES DE AGREGAR
========================= */

const botonesAgregar =
    document.querySelectorAll(".agregar");


botonesAgregar.forEach(boton => {

    boton.addEventListener("click", () => {

        const producto =
            boton.dataset.producto;

        const precio =
            boton.dataset.precio;


        alert(
            `${producto} fue agregado a tu pedido ☕`
        );

    });

});



/* =========================
   BOTONES FAVORITOS
========================= */

const favoritos =
    document.querySelectorAll(".favorito");


favoritos.forEach(boton => {

    boton.addEventListener("click", () => {

        if (boton.textContent === "♡") {

            boton.textContent = "♥";

        } else {

            boton.textContent = "♡";

        }

    });

});