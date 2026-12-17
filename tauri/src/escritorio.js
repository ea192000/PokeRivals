// Se inyecta en cada carga de la pagina del juego (ver main.rs).
(function () {
  "use strict";
  if (window.__PR_ESCRITORIO) return;
  window.__PR_ESCRITORIO = true;

  function invocar(cmd, args) {
    var tauri = window.__TAURI_INTERNALS__;
    if (tauri) tauri.invoke(cmd, args).catch(function () {});
  }

  // Pantalla completa de la VENTANA (no la del navegador: esa la corta ESC, y ESC se usa en el
  // juego). El juego sigue usando requestFullscreen / exitFullscreen / fullscreenElement como
  // siempre; acá se redirigen a la ventana. F11 entra y sale.
  var completa = window.__PR_COMPLETA_INICIAL === true;
  function ponerCompleta(activa) {
    if (completa === activa) return Promise.resolve();
    completa = activa;
    invocar("pantalla_completa", { activa: activa });
    document.dispatchEvent(new Event("fullscreenchange"));
    return Promise.resolve();
  }
  Element.prototype.requestFullscreen = function () { return ponerCompleta(true); };
  Document.prototype.exitFullscreen = function () { return ponerCompleta(false); };
  Object.defineProperty(Document.prototype, "fullscreenElement", {
    configurable: true,
    get: function () { return completa ? document.documentElement : null; },
  });
  window.addEventListener("keydown", function (e) {
    if (e.key !== "F11") return;
    e.preventDefault();
    ponerCompleta(!completa);
  }, true);

  // Cada vez que se abre el programa hay que elegir el perfil (queda marcado el último). La marca
  // de sessionStorage sobrevive a las recargas (entrar a un perfil recarga) pero no a cerrar.
  try {
    if (!sessionStorage.getItem("pr.escritorio.abierto")) {
      sessionStorage.setItem("pr.escritorio.abierto", "1");
      localStorage.removeItem("pokerivals.cuentaLocal");
    }
  } catch (err) {}

  // VS EN RED: en el exe, el anfitrión abre el relé (el puerto) desde acá; red-cliente.js lo usa.
  // abrir(puerto) rechaza con "ocupado" si otro programa ya usa ese puerto.
  window.__PR_RELE = {
    abrir: function (puerto) {
      var tauri = window.__TAURI_INTERNALS__;
      if (!tauri) return Promise.reject("sinTauri");
      return tauri.invoke("red_abrir", { puerto: puerto });
    },
    cerrar: function () { invocar("red_cerrar", {}); },
  };

  // NEW VERSION (update-notice.js, main.rs/actualizar.rs): download the release's zip to the game folder, how much has
  // arrived ({ bajando, listo, error, bytes }) and install it (the game closes and opens again)
  window.__PR_ACTUALIZAR = {
    bajar: function (url, nombre) { return window.__TAURI_INTERNALS__.invoke("actualizar_bajar", { url: url, nombre: nombre }); },
    estado: function () { return window.__TAURI_INTERNALS__.invoke("actualizar_estado", {}); },
    instalar: function (nombre) { return window.__TAURI_INTERNALS__.invoke("actualizar_instalar", { nombre: nombre }); },
  };

  // Nunca el menú del navegador con el clic derecho (el juego lo usa)
  window.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  }, true);

  // Los enlaces a otros sitios se abren en el navegador del sistema
  function esExterno(url) {
    try {
      var u = new URL(url, location.href);
      return (u.protocol === "http:" || u.protocol === "https:") && u.origin !== location.origin;
    } catch (err) { return false; }
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || !esExterno(a.href)) return;
    e.preventDefault();
    invocar("abrir_afuera", { url: new URL(a.href, location.href).href });
  }, true);
  var abrir = window.open;
  window.open = function (url) {
    if (url && esExterno(url)) {
      invocar("abrir_afuera", { url: new URL(url, location.href).href });
      return null;
    }
    return abrir.apply(window, arguments);
  };

  // ESC in the main menu: confirm and close the program (the hub calls this with the game's
  // modal and buttons). Injected before the page loads its language: the texts are read when used
  function textos() { return window.PR_IDIOMA.seccion("desktopExit"); }
  window.__PR_SALIR_JUEGO = function (juego) {
    var t = textos();
    var texto = document.createElement("p");
    texto.textContent = t.texto;
    var salir = juego.boton(t.salir, function () { invocar("salir", {}); }, { rol: "primario", tecla: "ENTER" });
    juego.modal(juego.contenedor, { titulo: t.titulo, clase: "cuadro-salir", cuerpo: [texto], acciones: [salir] });
  };
  // Fila de AJUSTES (al final, sin tecla) que abre el mismo diálogo
  window.__PR_SALIR_JUEGO.ajuste = function () {
    var t = textos();
    return { nombre: t.salir, que: t.ajuste };
  };
})();
