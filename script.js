// le aviso al CSS que el JS funciona; así los bloques solo se ocultan si el efecto los puede mostrar
document.documentElement.classList.add("js");

// menú sándwich del footer
const boton = document.getElementById("botonSandwich");
const lista = document.getElementById("menuPie");

boton.addEventListener("click", function () {
  // toggle: si la clase "abierto" está la quita y si no está la pone
  const abierta = lista.classList.toggle("abierto");
  boton.classList.toggle("activo", abierta);      // las rayitas pasan a ser una X
  boton.setAttribute("aria-expanded", abierta);   // para lectores de pantalla
});

// efecto de aparecer al bajar: el observador avisa cuando un bloque entra en pantalla
const bloques = document.querySelectorAll(".aparece");

const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visible");
      observador.unobserve(entrada.target);       // ya apareció, no lo vigilo más
    }
  });
}, { threshold: 0.1 });                           // cuando se ve el 10 %

bloques.forEach(function (bloque) {
  observador.observe(bloque);
});

// carrusel del inicio (solo existe en index.html, por eso reviso que esté)
const carrusel = document.getElementById("carrusel");

if (carrusel) {
  const fotos = carrusel.querySelectorAll(".slide");
  const contPuntos = document.getElementById("puntos");
  let actual = 0;                                 // 0 = la primera foto

  // un puntito por cada foto
  fotos.forEach(function (foto, n) {
    const punto = document.createElement("button");
    punto.className = "punto";
    punto.setAttribute("aria-label", "Ir a la foto " + (n + 1));
    punto.addEventListener("click", function () { mostrar(n); });
    contPuntos.appendChild(punto);
  });
  const puntos = contPuntos.querySelectorAll(".punto");

  // muestra la foto n y le quita "activa" a las demás
  function mostrar(n) {
    actual = (n + fotos.length) % fotos.length;   // si me paso del final, vuelvo al inicio
    fotos.forEach(function (f, i) { f.classList.toggle("activa", i === actual); });
    puntos.forEach(function (p, i) { p.classList.toggle("activo", i === actual); });
  }

  document.getElementById("flechaIzq").addEventListener("click", function () { mostrar(actual - 1); });
  document.getElementById("flechaDer").addEventListener("click", function () { mostrar(actual + 1); });

  // cambia sola cada 4 segundos y se pausa si el mouse está encima
  let reloj = setInterval(function () { mostrar(actual + 1); }, 4000);
  carrusel.addEventListener("mouseenter", function () { clearInterval(reloj); });
  carrusel.addEventListener("mouseleave", function () {
    reloj = setInterval(function () { mostrar(actual + 1); }, 4000);
  });

  mostrar(0);
}
