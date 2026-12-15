//============ Nombre: Dana Rodríguez =========//
//========= Asignatura: Programación =========//

// Este archivo contiene el código de JavaScript del
// proyecto Veloura, que es un desarollo web
// para una venta de perfumes. 

// primero vamos a darle movimiento al carrusel 

const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();

// CLASIFICADOR DE PRODUCTOS //

const productosVELOURA = [
    {
      id: 1,
      nombre: "La Bomba - Carolina Herrera",
      categoria: "Perfumes para ella",
      image:"img/foto1bomba.jpg",
      etiqueta: "Nuevo",
      descripcion: "Una fragancia floral, dulce y tropical que transmite energía y feminidad. Ideal para quienes buscan un aroma llamativo, alegre y lleno de personalidad.",
      precio: 1995
    },
    {
      id: 2,
      nombre: "Miss Dior – Dior",
      categoria: "Perfumes para ella",
      image:"img/foto2dior.jpg",
      etiqueta: "Elegante",
      descripcion: "Un aroma floral y elegante con notas de rosas y flores frescas. Perfecto para una mujer romántica que busca un perfume delicado, sofisticado y femenino.",
      precio: 2450
    },
    {
      id: 3,
      nombre: "Good Girl – Carolina Herrera",
      categoria: "Perfumes para ella",
      etiqueta: "Más vendido",
      image:"img/foto3good.jpg",
      descripcion: "Una combinación irresistible de notas dulces, florales y cálidas. Su aroma intenso y sensual es ideal para destacar y dejar una impresión inolvidable.",
      precio: 2800
    },
    {
      id: 4,
      nombre: "La Vie Est Belle – Lancôme",
      categoria: "Perfumes para ella",
      etiqueta: "Dulce",
      image:"img/foto4belle.jpg",
      descripcion: "Una fragancia dulce y sofisticada con notas de vainilla, iris y praliné. Transmite alegría, elegancia y feminidad. Ideal para quienes aman los aromas dulces.",
      precio: 3300
    },
    {
      id: 5,
      nombre: "Libre – Yves Saint Laurent",
      categoria: "Perfumes para ella",
      etiqueta: "Favorito",
      image:"img/foto5libre.jpg",
      descripcion: "Un aroma floral y ambarado que mezcla lavanda, flor de azahar y vainilla. Una fragancia elegante, atrevida y moderna para mujeres seguras de sí mismas.",
      precio: 2980
    },
    {
      id: 6,
      nombre: "Eilish – Billie Eilish",
      categoria: "Perfumes para ella",
      etiqueta: "Dulce y cálido",
      image:"img/foto6billie.jpg",
      descripcion: "Una fragancia cálida y envolvente con notas de vainilla, cacao y almizcle. Perfecta para quienes disfrutan los aromas dulces, cremosos y acogedores.",
      precio: 2100
    },

  {
      id: 7,
      nombre: "Bleu de Chanel – Chanel",
      categoria: "Perfumes para él",
      image:"img/foto7bleu.jpg",
      etiqueta: "Elegante",
      descripcion: "Una fragancia elegante y sofisticada con notas cítricas, amaderadas e incienso. Ideal para hombres que buscan un aroma fresco, moderno y distinguido.",
      precio: 3650
    },
    {
      id: 8,
      nombre: "Le Male – Jean Paul Gaultier",
      categoria: "Perfumes para él",
      image:"img/foto8male.jpg",
      etiqueta: "Clásico",
      descripcion: "Una mezcla de lavanda, menta y vainilla que crea un aroma dulce, cálido y masculino. Perfecto para quienes buscan destacar con una fragancia clásica.",
      precio: 2950
    },
    {
      id: 9,
      nombre: "Sauvage – Dior",
      categoria: "Perfumes para él",
      etiqueta: "Más vendido",
      image:"img/foto9sauvage.jpg",
      descripcion: "Una fragancia fresca e intensa con notas de bergamota y pimienta. Su aroma es atrevido, masculino y versátil, ideal para cualquier ocasión.",
      precio: 3130
    },
    {
      id: 10,
      nombre: "Eros – Versace",
      categoria: "Perfumes para él",
      etiqueta: "Favorito",
      image:"img/foto10eros.jpg",
      descripcion: "Un aroma fresco y dulce que combina menta, manzana verde y vainilla. Una fragancia intensa y seductora para hombres seguros de sí mismos.",
      precio: 3000
    },
    {
      id: 11,
      nombre: "Stronger With You – Giorgio Armani",
      categoria: "Perfumes para él",
      etiqueta: "Dulce",
      image:"img/foto11stronger.jpg",
      descripcion: "Un aroma cálido y envolvente con notas de vainilla, castaña y especias. Ideal para quienes prefieren fragancias dulces e intensas.",
      precio: 3100
    },
    {
      id: 12,
      nombre: "Legend Blue – Montblanc",
      categoria: "Perfumes para él",
      etiqueta: "Versátil",
      image:"img/foto12legend.jpg",
      descripcion: "Una combinación fresca y amaderada con notas aromáticas y elegantes. Perfecta para hombres que buscan un aroma moderno y versátil.",
      precio: 2920
    },

  {
      id: 13,
      nombre: "Tobacco Vanille – Tom Ford",
      categoria: "Unisex",
      image:"img/foto13vainilla.jpg",
      etiqueta: "Premium",
      descripcion: "Una fragancia cálida e intensa que combina tabaco, vainilla, cacao y especias. Su aroma dulce y amaderado transmite elegancia y sofisticación.",
      precio: 6700
    },
    {
      id: 14,
      nombre: "H24 – Hermès",
      categoria: "Unisex",
      image:"img/foto14hermes.jpg",
      etiqueta: "Fresco",
      descripcion: "Una fragancia fresca, verde y aromática con notas naturales y amaderadas. Moderna y ligera, perfecta para quienes buscan un aroma diferente.",
      precio: 2700
    },
    {
      id: 15,
      nombre: "CK One  Calvin Klein",
      categoria: "Unisex",
      etiqueta: "Versátil",
      image:"img/foto15ck.jpg",
      descripcion: "Un aroma fresco y cítrico con notas de limón, té verde y almizcle. Ligero, juvenil y versátil, ideal para usar todos los días.",
      precio: 2300
    },
    {
      id: 16,
      nombre: "Baccarat Rouge 540 – Maison Francis Kurkdjian",
      categoria: "Unisex",
      etiqueta: "Exclusivo",
      image:"img/foto16rouge.jpg",
      descripcion: "Un aroma sofisticado y envolvente con notas dulces, ambaradas y amaderadas. Ideal para quienes buscan una fragancia distintiva y elegante.",
      precio: 4900
    },
    {
      id: 17,
      nombre: "Wood Sage & Sea Salt – Jo Malone",
      categoria: "Unisex",
      etiqueta: "Natural",
      image:"img/foto17wood.jpg",
      descripcion: "Una fragancia fresca inspirada en la brisa marina, con notas de sal y salvia. Natural, ligera y relajante.",
      precio: 3200
    },
    {
      id: 18,
      nombre: "Angels' Share – Kilian Paris",
      categoria: "Unisex",
      etiqueta: "Premium",
      image:"img/foto18angels.jpg",
      descripcion: "Una fragancia cálida y dulce con notas de coñac, canela y vainilla. Elegante y envolvente, perfecta para ocasiones especiales.",
      precio: 5900
    },
    ];


// Filtro para los productos, categorías y menú

const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");

const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-latona");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";
const categoriasProducto = {
  mujer: "Perfumes para ella",
  hombres: "Perfumes para él",
  unisex: "Unisex"
};
const comprasStorageKey = "veloura-compras";


// 1. Renderizar productos según la categoría seleccionada

function renderizarProductos(categoria) {
  if (!gridProductos) return;

  const productosFiltrados =
    categoria === "todos"
      ? productosVELOURA
      : productosVELOURA.filter(
          (item) => item.categoria === categoriasProducto[categoria]
        );

  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }

  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {

      // Imagen personalizada de mi carpeta

      const rutaImagen = producto.image || "img/todos.jpg";

      return `
        <article class="product-card">

          <div class="product-card__img-wrap">

            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />

            <span class="product-card__badge">${producto.etiqueta}</span>

          </div>

          <div class="product-card__body">

            <h3 class="product-card__title">${producto.nombre}</h3>

            <p class="product-card__desc">${producto.descripcion}</p>

            <div class="product-card__footer">

              <span class="product-card__price">$${producto.precio} MXN</span>

              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>

            </div>

          </div>

        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías

botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {

    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });

    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");

    categoriaActual = boton.dataset.category;

    renderizarProductos(categoriaActual);

  });
});


// 3. Funciones del carrito de compras

function abrirCarrito() {
  if (!cartDrawer || !cartBackdrop) return;

  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  if (cartTrigger) cartTrigger.setAttribute("aria-expanded", "true");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  if (!cartDrawer || !cartBackdrop) return;

  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  if (cartTrigger) cartTrigger.setAttribute("aria-expanded", "false");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {

  const producto = productosVELOURA.find(
    (item) => item.id === idProducto
  );

  if (!producto) return;

  const existente = carrito.find(
    (item) => item.id === idProducto
  );

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/todos.jpg",
      cantidad: 1
    });
  }

  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {

  const item = carrito.find(
    (prod) => prod.id === idProducto
  );

  if (!item) return;

  item.cantidad += delta;

  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }

  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {

  carrito = carrito.filter(
    (item) => item.id !== idProducto
  );

  actualizarCarritoUI();
}


function actualizarCarritoUI() {

  const totalUnidades = carrito.reduce(
    (acc, item) => acc + item.cantidad,
    0
  );

  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  if (cartCount) {
    cartCount.textContent = totalUnidades;
  }

  if (cartTotal) {
    cartTotal.textContent = `$${totalPrecio} MXN`;
  }

  if (!cartItemsContainer) return;

  if (carrito.length === 0) {

    cartItemsContainer.innerHTML = `
      <p class="cart-empty">
        Tu carrito está vacío. Agrega tus perfumes favoritos.
      </p>
    `;

    return;
  }

  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `

      <div class="cart-item">

        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />

        <div class="cart-item__info">

          <h4>${item.nombre}</h4>

          <p>
            $${item.precio} MXN c/u &middot;
            Subtotal: $${item.precio * item.cantidad} MXN
          </p>

        </div>

        <div class="cart-item__controls">

          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>

          <span>${item.cantidad}</span>

          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>

          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >

            <i class="fa-solid fa-trash" aria-hidden="true"></i>

          </button>

        </div>

      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra

if (cartTrigger) {
  cartTrigger.addEventListener("click", abrirCarrito);
}

if (cartClose) {
  cartClose.addEventListener("click", cerrarCarrito);
}

if (cartBackdrop) {
  cartBackdrop.addEventListener("click", cerrarCarrito);
}

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    cartDrawer &&
    cartDrawer.classList.contains("is-open")
  ) {
    cerrarCarrito();
  }
});

if (cartClear) {
  cartClear.addEventListener("click", () => {

    carrito = [];

    actualizarCarritoUI();

  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {

    if (carrito.length === 0) {

      alert("Tu carrito está vacío. Elige tus perfumes favoritos.");

      return;
    }

    const totalPrecio = carrito.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0
    );

    const compra = {
      fecha: new Date().toISOString(),
      productos: carrito.map(({ id, nombre, precio, cantidad }) => ({
        id,
        nombre,
        precio,
        cantidad
      })),
      total: totalPrecio
    };

    try {
      const comprasGuardadas = JSON.parse(
        localStorage.getItem(comprasStorageKey) || "[]"
      );

      if (!Array.isArray(comprasGuardadas)) {
        throw new Error("El registro de compras guardado no es válido.");
      }

      comprasGuardadas.push(compra);
      localStorage.setItem(comprasStorageKey, JSON.stringify(comprasGuardadas));
    } catch (error) {
      console.error("No se pudo registrar la compra:", error);
      alert("No se pudo registrar la compra. Tu carrito se conservará; inténtalo de nuevo.");
      return;
    }

    alert(`¡Compra registrada en VELOURA! Total a pagar: $${totalPrecio} MXN`);

    carrito = [];

    actualizarCarritoUI();
    cerrarCarrito();

  });
}


// Inicializar catálogo al cargar la página

renderizarProductos(categoriaActual);
actualizarCarritoUI();