// =========================================================
// VIDEOS
// Para sumar un video: copiá una línea de VIDEOS y cambiá los datos.
// `youtube` acepta la URL completa o solo el ID.
// Si `desc_es` / `desc_en` quedan en "", la ventana sale sin "+".
// =========================================================

const VIDEOS = [
  { youtube: "https://youtu.be/FMSG77JJQsQ?si=CaO1VEGF0CWkj5LX", titulo_es: "Por la violencia con que le abrimos las braguetas a la vida (2026)", titulo_en: "Por la violencia con que le abrimos las braguetas a la vida (2026)", desc_es: "", desc_en: "" },
  { youtube: "https://www.youtube.com/watch?v=lVVvUtrM15E", titulo_es: "O.R.C.A - 2026", titulo_en: "O.R.C.A - 2026", desc_es: "", desc_en: "" },
  { youtube: "https://www.youtube.com/watch?v=trj20kv4KUc", titulo_es: "Quienes son Pepo y Tom? - CCEBA - 2026", titulo_en: "Who are Pepo and Tom? - CCEBA - 2026", desc_es: "", desc_en: "" },
  { youtube: "https://www.youtube.com/watch?v=c9AuQy1zwNQ", titulo_es: "Microeconomia x4 - 2026", titulo_en: "Microeconomia x4 - 2026", desc_es: "", desc_en: "" },
  { youtube: "https://www.youtube.com/watch?v=wxTb80-OZNw", titulo_es: "Sillas giratorias - 2026", titulo_en: "Sillas giratorias - 2026", desc_es: "", desc_en: "" },
  { youtube: "https://www.youtube.com/watch?v=Qo29KzEHJzk", titulo_es: "Emoushhonal indeminization - 2026", titulo_en: "Emoushhonal indeminization - 2026", desc_es: "", desc_en: "" },
  { youtube: "https://www.youtube.com/watch?v=evuCMqLVm-0", titulo_es: "S-T (Reloj I & Reloj II) - 2026", titulo_en: "S-T (Reloj I & Reloj II) - 2026", desc_es: "", desc_en: "" },
];

// Devuelve el ID de 11 caracteres a partir de un ID o de una URL
// (watch?v=, youtu.be/, embed/, shorts/, live/). Si no lo encuentra, null.
function youtubeId(valor) {
  const texto = valor.trim();
  const match = texto.match(
    /(?:^|[?&]v=|youtu\.be\/|\/(?:embed|shorts|live)\/)([\w-]{11})(?=$|[?&#/])/,
  );

  return match ? match[1] : null;
}

// Crea el reproductor (si no existe todavía)
function cargarVideo(ventana) {
  const player = ventana.querySelector(".videoPlayer");

  if (!player || player.firstChild || !player.dataset.id) {
    return;
  }

  const iframe = document.createElement("iframe");

  iframe.title = ventana.querySelector("h3").textContent;
  iframe.loading = "lazy";
  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allowFullscreen = true;
  iframe.src = "https://www.youtube-nocookie.com/embed/" + player.dataset.id;

  player.appendChild(iframe);
}

// Saca el iframe entero: el video frena y la próxima vez arranca de cero
function frenarVideo(ventana) {
  ventana.querySelector(".videoPlayer")?.replaceChildren();
}

// Genera las ventanas a partir de VIDEOS.
// Corre antes que script.js (los dos con `defer`, en ese orden).
(() => {
  const contenedor = document.getElementById("videosEmergentes");

  if (!contenedor) {
    return;
  }

  const idioma = document.documentElement.lang.startsWith("en") ? "en" : "es";

  // En mobile no hay menú: las ventanas se ven de entrada (como performance)
  // y `loading="lazy"` demora cada reproductor hasta que te acercás.
  const enMobile = window.matchMedia("(max-width: 480px)").matches;

  VIDEOS.forEach((video, i) => {
    const ventana = document.createElement("div");

    ventana.className = "ventanaEmergente";
    ventana.style.setProperty("--fila", Math.floor(i / 2));
    ventana.innerHTML = `
      <div class="videoPlayer"></div>
      <div class="textDescription">
        <span class="close">&times;</span>
        <h3></h3>
        <p></p>
      </div>`;

    ventana.querySelector("h3").textContent = video["titulo_" + idioma];
    const descripcion = video["desc_" + idioma];

    if (descripcion) {
      ventana.querySelector("p").textContent = descripcion;
    } else {
      ventana.querySelector("p").remove();
    }

    const id = youtubeId(video.youtube);

    if (id) {
      ventana.querySelector(".videoPlayer").dataset.id = id;
    } else {
      console.warn("videos.js: no pude leer el ID de YouTube:", video.youtube);
    }

    contenedor.appendChild(ventana);

    if (enMobile) {
      cargarVideo(ventana);
    }
  });
})();
