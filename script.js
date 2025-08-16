// ===== Carrusel =====
let indiceCarrusel = 0;

function moverCarrusel(direccion) {
  const carrusel = document.getElementById("videoCarrusel");
  const total = carrusel.children.length;
  indiceCarrusel = (indiceCarrusel + direccion + total) % total;
  carrusel.style.transform = `translateX(-${indiceCarrusel * 100}%)`;
}

// ===== Mostrar Colores y Outfits =====
function mostrarColores() {
  const tono = document.getElementById("tonoPiel").value;
  const galeria = document.querySelector(".galeria");
  galeria.innerHTML = "";

  const combinaciones = {
    clara: [
      { nombre: "Rosa pastel", hex: "#F8C8DC", img: "outfit-rosa.jpg", desc: "Un color delicado que aporta frescura y suavidad." },
      { nombre: "Celeste", hex: "#A7D8F0", img: "outfit-celeste.jpg", desc: "Ideal para un look fresco y relajado." },
      { nombre: "Beige", hex: "#F5E1A4", img: "outfit-beige.jpg", desc: "Perfecto como base neutra para combinar con accesorios." },
      { nombre: "Lavanda", hex: "#C8A2C8", img: "outfit-lavanda.jpg", desc: "Aporta un aire romántico y juvenil." }
    ],
    media: [
      { nombre: "Mostaza", hex: "#D4A017", img: "outfit-mostaza.jpg", desc: "Un tono cálido que resalta la luminosidad natural de tu piel." },
      { nombre: "Verde oliva", hex: "#708238", img: "outfit-oliva.jpg", desc: "Ideal para un look sofisticado y en armonía con la naturaleza." },
      { nombre: "Terracota", hex: "#E2725B", img: "outfit-terracota.jpg", desc: "Aporta calidez y un toque elegante a tu estilo diario." },
      { nombre: "Azul marino", hex: "#1A3C5A", img: "outfit-marino.jpg", desc: "Un clásico versátil que transmite seguridad y estilo." }
    ],
    oscura: [
      { nombre: "Amarillo brillante", hex: "#FFD300", img: "outfit-amarillo.jpg", desc: "Un color vibrante que ilumina y crea un contraste perfecto." },
      { nombre: "Rojo intenso", hex: "#C41E3A", img: "outfit-rojo.jpg", desc: "Simboliza fuerza y pasión, ideal para destacar." },
      { nombre: "Blanco", hex: "#FFFFFF", img: "outfit-blanco.jpg", desc: "Un básico elegante que resalta de manera espectacular en tu piel." },
      { nombre: "Turquesa", hex: "#40E0D0", img: "outfit-turquesa.jpg", desc: "Refrescante y juvenil, perfecto para looks modernos." }
    ]
  };

  if (combinaciones[tono]) {
    combinaciones[tono].forEach(color => {
      const div = document.createElement("div");
      div.classList.add("tarjeta-color");

      div.innerHTML = `
        <div style="width:100%; height:80px; background:${color.hex}; border-radius:10px; margin-bottom:10px;"></div>
        <h3>${color.nombre}</h3>
        <p>${color.desc}</p>
        <img src="${color.img}" alt="Outfit ${color.nombre}" style="width:100%; border-radius:10px; margin-top:10px;">
      `;

      galeria.appendChild(div);
    });
  } else {
    galeria.innerHTML = "<p>Por favor selecciona un tono de piel.</p>";
  }
}
