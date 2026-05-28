// 1. Simulación de la función API que devuelve una Promesa
const consultarAPIUsuario = () => {
  return new Promise((resolve, reject) => {
    // Simulamos un retraso de 2000ms (2 segundos)
    setTimeout(() => {
      // Modifica esta variable a 'false' si quieres simular un fallo de red/error
      const peticionExitosa = true; 

      if (peticionExitosa) {
        // Datos ficticios que devuelve la "API"
        const usuarioFicticio = {
          nombre: "Ane Garcia",
          email: "ane.garcia@correo.es",
          ciudad: "Vitoria-Gasteiz"
        };
        resolve(usuarioFicticio); // Cumplimos la promesa enviando los datos
      } else {
        reject("Error 500: No se pudo conectar con el servidor."); // Rechazamos la promesa
      }
    }, 2000);
  });
};

// 2. Elementos del DOM
const boton = document.getElementById("btn-fetch");
const contenedor = document.getElementById("user-container");

// 3. Manejador del evento Click
boton.addEventListener("click", () => {
  // UI: Mostramos que está cargando y deshabilitamos el botón para evitar doble click
  boton.disabled = true;
  boton.innerText = "Cargando datos...";
  contenedor.className = "container-empty";
  contenedor.innerHTML = "<p>⏳ Conectando con la API...</p>";

  // 4. Consumo de la Promesa según la teoría de clase
  consultarAPIUsuario()
    .then((usuario) => {
      // ÉXITO: Renderizamos los datos en el HTML
      contenedor.className = "container-success";
      contenedor.innerHTML = `
        <strong>👤 Nombre:</strong> ${usuario.nombre} <br>
        <strong>📧 Email:</strong> ${usuario.email} <br>
        <strong>📍 Ciudad:</strong> ${usuario.ciudad}
      `;
    })
    .catch((error) => {
      // ERROR: Mostramos el mensaje de error
      contenedor.className = "container-error";
      contenedor.innerHTML = `<p>❌ ${error}</p>`;
    })
    .finally(() => {
      // FINALLY: Se ejecuta siempre, restablecemos el botón
      boton.disabled = false;
      boton.innerText = "Obtener Usuario";
    });
});