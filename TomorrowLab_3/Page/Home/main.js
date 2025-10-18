document.addEventListener("DOMContentLoaded", () => {
    console.log("Home carregada com sucesso 🚀");

    var carrosselElemento = document.querySelector('#depoimentoCarousel');

    if (carrosselElemento) {
        var carrossel = new bootstrap.Carousel(carrosselElemento, {
            interval: 6000,
            ride: 'carousel'
        });
        console.log("Carrossel de Depoimentos inicializado com sucesso!");
    }
});

