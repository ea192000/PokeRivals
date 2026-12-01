// Defend your title (client part). After beating Blue, the start screen and the end-of-route
// screen change FIGHT to DEFEND YOUR TITLE: the battle is a route battle against
// the challenger chosen by the server (servidor-local.js: window.__PR_TITULO, equipoDeDefensa).
// index-*.js calls this from the start screen (hv/gv/_v) and the end of the route (Ay).
(function () {
  "use strict";

  var TEXTOS = {
    es: {
      boton: "DEFIENDE TU TÍTULO",
      guia: "DEFIENDE TU TÍTULO DE LOS QUE QUIEREN ARREBATÁRTELO",
      marca: function (r) { return r.actual > 0 ? "CAMPEÓN · " + r.actual + (r.actual === 1 ? " DEFENSA" : " DEFENSAS") + " SEGUIDAS" : "CAMPEÓN · RETADOR"; },
      defendido: function (n) { return "¡TÍTULO DEFENDIDO! · RACHA " + n; },
      perdido: "PERDISTE EL TÍTULO",
      nombres: {
        camper: "Campista", hiker: "Montañero", swimmer: "Nadador", picnicker: "Dominguera",
        sailor: "Marinero", rocker: "Rocker", beauty: "Modelo", lass: "Chica", juggler: "Malabarista",
        tamer: "Domador", psychic: "Médium Psíquico", channeler: "Médium", supernerd: "Supernerd",
        burglar: "Ladrón", rocketgrunt: "Recluta Rocket", teamrocket: "Equipo Rocket", jessie: "Jessie", james: "James",
        bugcatcher: "Cazabichos", fisherman: "Pescador", engineer: "Ingeniero", birdkeeper: "Pajarero", scientist: "Científico", gentleman: "Caballero", pokemaniac: "Pokémaníaco", biker: "Motero", youngster: "Joven",
      },
    },
    en: {
      boton: "DEFEND YOUR TITLE",
      guia: "DEFEND YOUR TITLE FROM THOSE WHO WANT TO TAKE IT",
      marca: function (r) { return r.actual > 0 ? "CHAMPION · " + r.actual + (r.actual === 1 ? " DEFENSE" : " DEFENSES") + " IN A ROW" : "CHAMPION · CHALLENGER"; },
      defendido: function (n) { return "TITLE DEFENDED! · STREAK " + n; },
      perdido: "YOU LOST THE TITLE",
      nombres: {
        camper: "Camper", hiker: "Hiker", swimmer: "Swimmer", picnicker: "Picnicker",
        sailor: "Sailor", rocker: "Rocker", beauty: "Beauty", lass: "Lass", juggler: "Juggler",
        tamer: "Tamer", psychic: "Psychic", channeler: "Channeler", supernerd: "Super Nerd",
        burglar: "Burglar", rocketgrunt: "Rocket Grunt", teamrocket: "Team Rocket", jessie: "Jessie", james: "James",
        bugcatcher: "Bug Catcher", fisherman: "Fisherman", engineer: "Engineer", birdkeeper: "Bird Keeper", scientist: "Scientist", gentleman: "Gentleman", pokemaniac: "Poké Maniac", biker: "Biker", youngster: "Youngster",
      },
    },
  };
  function txt() { return TEXTOS[document.documentElement.lang === "en" ? "en" : "es"]; }
  function api() { return window.__PR_TITULO; }

  window.__PR_DEFENSA = {
    activa: function () { return !!api() && api().vigente(); },
    boton: function () { return txt().boton; },
    // Guide line on the start screen (instead of "READY FOR BLUE")
    guia: function () { return txt().guia; },
    marca: function () { return txt().marca(api().racha()); },
    retador: function () {
      var id = api().retador() || "camper";
      return { id: id, nombre: (txt().nombres[id] || id).toUpperCase() };
    },
    // ruta: the game function that starts a route battle
    pelear: function (ruta) {
      api().pedir();
      ruta();
    },
    // End screen title if the battle was a defense
    titulo: function () {
      var u = api() && api().ultima();
      if (!u) return undefined;
      return u.gane ? txt().defendido(u.racha) : txt().perdido;
    },
  };
})();
