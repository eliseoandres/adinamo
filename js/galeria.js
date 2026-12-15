// Arma la galería leyendo data/galeria.json
fetch("data/galeria.json")
  .then((r) => r.json())
  .then(({ fotos }) => {
    const galeria = document.querySelector("#galeria");
    fotos.forEach((f, i) => {
      const a = document.createElement("a");
      a.className = "glightbox";
      a.href = f.imagen;
      a.dataset.title = f.titulo || "";
      const img = new Image();
      img.src = f.imagen;
      img.alt = f.titulo || "";
      img.loading = "lazy";
      a.append(img);
      galeria.append(a);
      window.observar?.(a, (i % 3) * 120);
    });
    GLightbox({ touchNavigation: true, loop: true });
  })
  .catch(() => {
    document.querySelector("#galeria").textContent = "No se pudo cargar la galería.";
  });
