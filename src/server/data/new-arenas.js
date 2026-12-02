// ARENAS NUEVAS: las 17 del online que se conservaron (copia del 28/11, private/online-28-11/).
// Archivo GENERADO por private/scripts/generar-arenas-nuevas.py: no se edita a mano.
// Son arenas normales: aparecen en los selectores (entrenamiento y online) y en el azar. Los gimnasios y combates
// fijos siguen con su arena (ENTRENADORES[id].mapa). Musica: musica.js (ARENAS). Eventos: datos-eventos.js.
(function() {
  window.__PR_ARENAS_NUEVAS = {
    ids: ["futbol", "bosque", "jardin", "faro", "guarida", "emboscada", "penumbra", "geiseres", "salas", "copas", "meteoro", "mina", "velas", "torre", "derrumbe", "remolinos", "movedizas"],
    regiones: {
      "futbol": "kanto",
      "bosque": "johto",
      "jardin": "johto",
      "faro": "johto",
      "guarida": "johto",
      "emboscada": "johto",
      "penumbra": "hoenn",
      "geiseres": "hoenn",
      "salas": "hoenn",
      "copas": "hoenn",
      "meteoro": "hoenn",
      "mina": "sinnoh",
      "velas": "sinnoh",
      "torre": "sinnoh",
      "derrumbe": "sinnoh",
      "remolinos": "hoenn",
      "movedizas": "sinnoh"
    },
    nombres: {
      "futbol": "ESTADIO",
      "bosque": "BOSQUE",
      "jardin": "JARDÍN",
      "faro": "FARO",
      "guarida": "GUARIDA",
      "emboscada": "EMBOSCADA",
      "penumbra": "PENUMBRA",
      "geiseres": "GÉISERES",
      "salas": "ENTRENAMIENTO",
      "copas": "PLAZA",
      "meteoro": "MONTE",
      "mina": "MINA",
      "velas": "SANTUARIO",
      "torre": "TORRE",
      "derrumbe": "DERRUMBE",
      "remolinos": "REMOLINOS",
      "movedizas": "DESIERTO"
    },
    nombresEn: {
      "futbol": "STADIUM",
      "bosque": "FOREST",
      "jardin": "GARDEN",
      "faro": "LIGHTHOUSE",
      "guarida": "DEN",
      "emboscada": "AMBUSH",
      "penumbra": "GLOOM",
      "geiseres": "GEYSERS",
      "salas": "TRAINING",
      "copas": "SQUARE",
      "meteoro": "MOUNT",
      "mina": "MINE",
      "velas": "SANCTUARY",
      "torre": "TOWER",
      "derrumbe": "COLLAPSE",
      "remolinos": "WHIRLPOOLS",
      "movedizas": "DESERT"
    },
    mapas: {
      "futbol": {
        "id": "futbol",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 13,
        "region": "kanto",
        "obstaculos": [],
        "decorado": {
          "pokebola": true,
          "carpeta": "planta",
          "porCodigo": {
            "piso": "futbol",
            "pintura": 2914357,
            "muros": {}
          },
          "muros": [],
          "calcos": [],
          "sueltas": [],
          "fisuras": {
            "semilla": 52310,
            "sueltas": 0,
            "alPie": 0
          }
        }
      },
      "bosque": {
        "id": "bosque",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 2,
        "region": "johto",
        "obstaculos": [{
          "tipo": "charco",
          "forma": {
            "forma": "circulo",
            "x": -238,
            "z": 384,
            "radio": 42
          }
        }, {
          "tipo": "charco",
          "forma": {
            "forma": "capsula",
            "x1": 52,
            "z1": 352,
            "x2": 120,
            "z2": 384,
            "radio": 32
          }
        }, {
          "tipo": "charco",
          "forma": {
            "forma": "circulo",
            "x": -70,
            "z": 112,
            "radio": 44
          }
        }, {
          "tipo": "charco",
          "forma": {
            "forma": "capsula",
            "x1": 160,
            "z1": 118,
            "x2": 236,
            "z2": 96,
            "radio": 30
          }
        }, {
          "tipo": "charco",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 240,
            "radio": 26
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "capsula",
            "x1": -150,
            "z1": 404,
            "x2": -78,
            "z2": 420,
            "radio": 13
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "capsula",
            "x1": 84,
            "z1": 66,
            "x2": 158,
            "z2": 52,
            "radio": 13
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -300,
            "z": 410,
            "radio": 18
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 296,
            "z": 66,
            "radio": 18
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -6,
            "z": 400,
            "radio": 18
          }
        }]
      },
      "jardin": {
        "id": "jardin",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 3,
        "region": "johto",
        "obstaculos": [{
          "tipo": "cantero",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 240,
            "radio": 28
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": 77.7,
            "z1": 279,
            "x2": 113.5,
            "z2": 297,
            "radio": 12
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": 0,
            "z1": 318,
            "x2": 0,
            "z2": 354,
            "radio": 12
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": -77.7,
            "z1": 279,
            "x2": -113.5,
            "z2": 297,
            "radio": 12
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": -77.7,
            "z1": 201,
            "x2": -113.5,
            "z2": 183,
            "radio": 12
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": 0,
            "z1": 162,
            "x2": 0,
            "z2": 126,
            "radio": 12
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": 77.7,
            "z1": 201,
            "x2": 113.5,
            "z2": 183,
            "radio": 12
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": 196,
            "z1": 206,
            "x2": 196,
            "z2": 274,
            "radio": 10
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": 163.9,
            "z1": 341.7,
            "x2": 113.3,
            "z2": 387.2,
            "radio": 10
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": 34,
            "z1": 416,
            "x2": -34,
            "z2": 416,
            "radio": 10
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": -113.3,
            "z1": 387.2,
            "x2": -163.9,
            "z2": 341.7,
            "radio": 10
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": -196,
            "z1": 274,
            "x2": -196,
            "z2": 206,
            "radio": 10
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": -163.9,
            "z1": 138.3,
            "x2": -113.3,
            "z2": 92.8,
            "radio": 10
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": -34,
            "z1": 64,
            "x2": 34,
            "z2": 64,
            "radio": 10
          }
        }, {
          "tipo": "cantero",
          "forma": {
            "forma": "capsula",
            "x1": 113.3,
            "z1": 92.8,
            "x2": 163.9,
            "z2": 138.3,
            "radio": 10
          }
        }],
        "decorado": {
          "carpeta": "jardin",
          "porCodigo": {
            "piso": "planta",
            "pintura": 15003340,
            "muros": {}
          },
          "zonas": "zonas",
          "muros": [],
          "calcos": [],
          "sueltas": [],
          "fisuras": {
            "semilla": 31309,
            "sueltas": 0,
            "alPie": 0
          }
        }
      },
      "faro": {
        "id": "faro",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 6,
        "region": "johto",
        "obstaculos": [{
          "tipo": "cinta",
          "direccion": {
            "x": 0,
            "z": -1
          },
          "forma": {
            "forma": "rect",
            "xMin": -178,
            "xMax": -146,
            "zMin": 272,
            "zMax": 440
          }
        }, {
          "tipo": "cinta",
          "direccion": {
            "x": 0,
            "z": 1
          },
          "forma": {
            "forma": "rect",
            "xMin": -178,
            "xMax": -146,
            "zMin": 40,
            "zMax": 208
          }
        }, {
          "tipo": "cinta",
          "direccion": {
            "x": 0,
            "z": -1
          },
          "forma": {
            "forma": "rect",
            "xMin": 146,
            "xMax": 178,
            "zMin": 272,
            "zMax": 440
          }
        }, {
          "tipo": "cinta",
          "direccion": {
            "x": 0,
            "z": 1
          },
          "forma": {
            "forma": "rect",
            "xMin": 146,
            "xMax": 178,
            "zMin": 40,
            "zMax": 208
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": -113,
            "xMax": -87,
            "zMin": 337,
            "zMax": 363
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": 87,
            "xMax": 113,
            "zMin": 337,
            "zMax": 363
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": -113,
            "xMax": -87,
            "zMin": 117,
            "zMax": 143
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": 87,
            "xMax": 113,
            "zMin": 117,
            "zMax": 143
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": -238,
            "xMax": -194,
            "zMin": 410,
            "zMax": 442
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": 194,
            "xMax": 238,
            "zMin": 38,
            "zMax": 70
          }
        }]
      },
      "guarida": {
        "id": "guarida",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 8,
        "region": "johto",
        "obstaculos": [{
          "tipo": "lava",
          "forma": {
            "forma": "capsula",
            "x1": -60,
            "z1": 240,
            "x2": 60,
            "z2": 240,
            "radio": 140
          }
        }, {
          "tipo": "suelo",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 240,
            "radio": 66
          }
        }, {
          "tipo": "suelo",
          "forma": {
            "forma": "circulo",
            "x": -134,
            "z": 240,
            "radio": 26
          }
        }, {
          "tipo": "suelo",
          "forma": {
            "forma": "circulo",
            "x": 134,
            "z": 240,
            "radio": 26
          }
        }, {
          "tipo": "suelo",
          "forma": {
            "forma": "rect",
            "xMin": -16,
            "xMax": 16,
            "zMin": 300,
            "zMax": 384
          }
        }, {
          "tipo": "suelo",
          "forma": {
            "forma": "rect",
            "xMin": -16,
            "xMax": 16,
            "zMin": 96,
            "zMax": 180
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -40,
            "z": 290,
            "radio": 11
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 40,
            "z": 190,
            "radio": 11
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -210,
            "z": 430,
            "radio": 22
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 210,
            "z": 50,
            "radio": 22
          }
        }]
      },
      "emboscada": {
        "id": "emboscada",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 12,
        "region": "johto",
        "decorado": {
          "carpeta": "emboscada",
          "calcos": [],
          "sueltas": [],
          "porCodigo": {
            "piso": "emboscada",
            "pintura": 3818068,
            "muros": {
              "columna0": "columna",
              "columna1": "columna"
            }
          },
          "zonas": "zonas",
          "muros": [{
            "sprite": "columna0",
            "obstaculo": 0
          }, {
            "sprite": "columna1",
            "obstaculo": 1
          }],
          "fisuras": {
            "semilla": 51824,
            "sueltas": 0,
            "alPie": 0
          }
        },
        "obstaculos": [{
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -64,
            "z": 330,
            "radio": 16
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 64,
            "z": 150,
            "radio": 16
          }
        }, {
          "tipo": "sombra",
          "forma": {
            "forma": "circulo",
            "x": -150,
            "z": 384,
            "radio": 46
          }
        }, {
          "tipo": "sombra",
          "forma": {
            "forma": "circulo",
            "x": 150,
            "z": 96,
            "radio": 46
          }
        }, {
          "tipo": "sombra",
          "forma": {
            "forma": "circulo",
            "x": -176,
            "z": 110,
            "radio": 42
          }
        }, {
          "tipo": "sombra",
          "forma": {
            "forma": "circulo",
            "x": 176,
            "z": 370,
            "radio": 42
          }
        }, {
          "tipo": "sombra",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 240,
            "radio": 34
          }
        }]
      },
      "penumbra": {
        "id": "penumbra",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 2,
        "region": "hoenn",
        "niebla": {
          "nitido": 300,
          "silueta": 400
        },
        "dibujo": "dojo",
        "obstaculos": [{
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -160,
            "z": 410,
            "radio": 10
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 160,
            "z": 70,
            "radio": 10
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -160,
            "z": 70,
            "radio": 10
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 160,
            "z": 410,
            "radio": 10
          }
        }],
        "decorado": {
          "carpeta": "penumbra",
          "porCodigo": {
            "piso": "dojo-oscuro",
            "pintura": 5905434,
            "muros": {
              "farol0": "farol",
              "farol1": "farol",
              "farol2": "farol",
              "farol3": "farol"
            }
          },
          "marcas": "cancha",
          "lineaDelMedio": "linea",
          "muros": [{
            "sprite": "farol0",
            "obstaculo": 0
          }, {
            "sprite": "farol1",
            "obstaculo": 1
          }, {
            "sprite": "farol2",
            "obstaculo": 2
          }, {
            "sprite": "farol3",
            "obstaculo": 3
          }],
          "calcos": [],
          "sueltas": [],
          "fisuras": {
            "semilla": 53428,
            "sueltas": 0,
            "alPie": 0
          }
        }
      },
      "geiseres": {
        "id": "geiseres",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 4,
        "region": "hoenn",
        "obstaculos": [{
          "tipo": "geiser",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 240,
            "radio": 32
          },
          "horario": {
            "desde": 0,
            "periodo": 6,
            "dura": 1.2,
            "aviso": 1
          },
          "golpe": {
            "fraccion": 0.125
          }
        }, {
          "tipo": "geiser",
          "forma": {
            "forma": "circulo",
            "x": -140,
            "z": 130,
            "radio": 28
          },
          "horario": {
            "desde": 2,
            "periodo": 6,
            "dura": 1.2,
            "aviso": 1
          },
          "golpe": {
            "fraccion": 0.125
          }
        }, {
          "tipo": "geiser",
          "forma": {
            "forma": "circulo",
            "x": 140,
            "z": 350,
            "radio": 28
          },
          "horario": {
            "desde": 2,
            "periodo": 6,
            "dura": 1.2,
            "aviso": 1
          },
          "golpe": {
            "fraccion": 0.125
          }
        }, {
          "tipo": "geiser",
          "forma": {
            "forma": "circulo",
            "x": -140,
            "z": 350,
            "radio": 28
          },
          "horario": {
            "desde": 4,
            "periodo": 6,
            "dura": 1.2,
            "aviso": 1
          },
          "golpe": {
            "fraccion": 0.125
          }
        }, {
          "tipo": "geiser",
          "forma": {
            "forma": "circulo",
            "x": 140,
            "z": 130,
            "radio": 28
          },
          "horario": {
            "desde": 4,
            "periodo": 6,
            "dura": 1.2,
            "aviso": 1
          },
          "golpe": {
            "fraccion": 0.125
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -60,
            "z": 420,
            "radio": 18
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 60,
            "z": 60,
            "radio": 18
          }
        }],
        "decorado": {
          "carpeta": "geiseres",
          "porCodigo": {
            "piso": "pomez",
            "pintura": 15918796,
            "muros": {
              "roca1": "pomez",
              "roca2": "pomez"
            }
          },
          "marcas": "cancha",
          "lineaDelMedio": "linea",
          "muros": [{
            "sprite": "roca1",
            "obstaculo": 5
          }, {
            "sprite": "roca2",
            "obstaculo": 6
          }],
          "calcos": [],
          "sueltas": [],
          "fisuras": {
            "semilla": 28181,
            "sueltas": 4,
            "alPie": 1
          }
        }
      },
      "salas": {
        "id": "salas",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 5,
        "region": "hoenn",
        "obstaculos": [{
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": -127,
            "xMax": -113,
            "zMin": 0,
            "zMax": 150
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": -127,
            "xMax": -113,
            "zMin": 330,
            "zMax": 480
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": 113,
            "xMax": 127,
            "zMin": 0,
            "zMax": 150
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": 113,
            "xMax": 127,
            "zMin": 330,
            "zMax": 480
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": -307,
            "xMax": -293,
            "zMin": 95,
            "zMax": 385
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": 293,
            "xMax": 307,
            "zMin": 95,
            "zMax": 385
          }
        }],
        "decorado": {
          "carpeta": "salas",
          "porCodigo": {
            "piso": "parquet",
            "pintura": 15786688,
            "muros": {}
          },
          "marcas": "cancha",
          "lineaDelMedio": "linea",
          "tabiques": {
            "carteles": []
          },
          "muros": [],
          "calcos": [],
          "sueltas": [],
          "fisuras": {
            "semilla": 23069,
            "sueltas": 0,
            "alPie": 0
          }
        }
      },
      "copas": {
        "id": "copas",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 6,
        "region": "hoenn",
        "viento": true,
        "rafagasCada": 10,
        "obstaculos": [{
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -100,
            "z": 370,
            "radio": 22
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 100,
            "z": 110,
            "radio": 22
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -200,
            "z": 110,
            "radio": 22
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 200,
            "z": 370,
            "radio": 22
          }
        }],
        "decorado": {
          "carpeta": "copas",
          "porCodigo": {
            "piso": "copas",
            "pintura": 15261896,
            "muros": {
              "copa0": "copa",
              "copa1": "copa",
              "copa2": "copa",
              "copa3": "copa"
            }
          },
          "muros": [{
            "sprite": "copa0",
            "obstaculo": 0
          }, {
            "sprite": "copa1",
            "obstaculo": 1
          }, {
            "sprite": "copa2",
            "obstaculo": 2
          }, {
            "sprite": "copa3",
            "obstaculo": 3
          }],
          "calcos": [],
          "sueltas": [],
          "fisuras": {
            "semilla": 49318,
            "sueltas": 0,
            "alPie": 0
          },
          "rafaga": "copas"
        }
      },
      "meteoro": {
        "id": "meteoro",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 14,
        "region": "hoenn",
        "obstaculos": [{
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -40,
            "z": 420,
            "radio": 16
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 40,
            "z": 60,
            "radio": 16
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -90,
            "z": 330,
            "radio": 12
          },
          "horario": {
            "desde": 12,
            "aviso": 1.5
          },
          "golpe": {
            "fraccion": 0.2,
            "radio": 40
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 90,
            "z": 150,
            "radio": 12
          },
          "horario": {
            "desde": 12,
            "aviso": 1.5
          },
          "golpe": {
            "fraccion": 0.2,
            "radio": 40
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -170,
            "z": 90,
            "radio": 12
          },
          "horario": {
            "desde": 24,
            "aviso": 1.5
          },
          "golpe": {
            "fraccion": 0.2,
            "radio": 40
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 170,
            "z": 390,
            "radio": 12
          },
          "horario": {
            "desde": 24,
            "aviso": 1.5
          },
          "golpe": {
            "fraccion": 0.2,
            "radio": 40
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 380,
            "radio": 12
          },
          "horario": {
            "desde": 36,
            "aviso": 1.5
          },
          "golpe": {
            "fraccion": 0.2,
            "radio": 40
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 100,
            "radio": 12
          },
          "horario": {
            "desde": 36,
            "aviso": 1.5
          },
          "golpe": {
            "fraccion": 0.2,
            "radio": 40
          }
        }],
        "decorado": {
          "carpeta": "meteoro",
          "porCodigo": {
            "piso": "cueva",
            "pintura": 10131112,
            "muros": {
              "estalagmita1": "estalagmita",
              "estalagmita2": "estalagmita"
            }
          },
          "marcas": "cancha",
          "lineaDelMedio": "linea",
          "muros": [{
            "sprite": "estalagmita1",
            "obstaculo": 0
          }, {
            "sprite": "estalagmita2",
            "obstaculo": 1
          }],
          "calcos": [],
          "sueltas": [],
          "fisuras": {
            "semilla": 15998,
            "sueltas": 5,
            "alPie": 2
          }
        }
      },
      "mina": {
        "id": "mina",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 1,
        "region": "sinnoh",
        "dibujo": "roca",
        "obstaculos": [{
          "tipo": "muro",
          "forma": {
            "forma": "capsula",
            "x1": -180.5,
            "z1": 372,
            "x2": -159.5,
            "z2": 372,
            "radio": 23.5
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "capsula",
            "x1": 166.2,
            "z1": 108,
            "x2": 173.8,
            "z2": 108,
            "radio": 25.2
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": 20,
            "xMax": 64,
            "zMin": 404,
            "zMax": 426
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "rect",
            "xMin": -64,
            "xMax": -20,
            "zMin": 54,
            "zMax": 76
          }
        }, {
          "tipo": "charco",
          "factor": 0.8,
          "forma": {
            "forma": "circulo",
            "x": -120,
            "z": 130,
            "radio": 38
          }
        }, {
          "tipo": "charco",
          "factor": 0.8,
          "forma": {
            "forma": "circulo",
            "x": 120,
            "z": 350,
            "radio": 38
          }
        }, {
          "tipo": "charco",
          "factor": 0.8,
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 240,
            "radio": 34
          }
        }],
        "decorado": {
          "carpeta": "roca",
          "porCodigo": {
            "piso": "mina",
            "pintura": 13222580,
            "muros": {
              "vagoneta0": "vagoneta",
              "vagoneta1": "vagoneta"
            },
            "imagenes": ["penasco1", "penasco2", "piedras", "piedras2", "piedras3", "piedras4"],
            "recolor": {
              "penasco1": [657932, 1315864, 2039332, 2894642, 3815745, 4868434, 6315880],
              "penasco2": [657932, 1315864, 2039332, 2894642, 3815745, 4868434, 6315880],
              "piedras": [657932, 1315864, 2039332, 2894642, 3815745, 4868434, 6315880],
              "piedras2": [657932, 1315864, 2039332, 2894642, 3815745, 4868434, 6315880],
              "piedras3": [657932, 1315864, 2039332, 2894642, 3815745, 4868434, 6315880],
              "piedras4": [657932, 1315864, 2039332, 2894642, 3815745, 4868434, 6315880]
            }
          },
          "marcas": "cancha",
          "lineaDelMedio": "linea",
          "muros": [{
            "sprite": "penasco1",
            "obstaculo": 0
          }, {
            "sprite": "penasco2",
            "obstaculo": 1
          }, {
            "sprite": "vagoneta0",
            "obstaculo": 2
          }, {
            "sprite": "vagoneta1",
            "obstaculo": 3
          }],
          "calcos": [],
          "fisuras": {
            "semilla": 20901,
            "sueltas": 4,
            "alPie": 1
          },
          "sueltas": [{
            "textura": "piedras",
            "cantidad": 2,
            "semilla": 40222,
            "separacion": 140
          }, {
            "textura": "piedras2",
            "cantidad": 2,
            "semilla": 40239,
            "separacion": 140
          }, {
            "textura": "piedras3",
            "cantidad": 2,
            "semilla": 40240,
            "separacion": 140
          }, {
            "textura": "piedras4",
            "cantidad": 1,
            "semilla": 40257,
            "separacion": 140
          }],
          "sinnoh": {
            "mina": true
          }
        }
      },
      "velas": {
        "id": "velas",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 3,
        "region": "sinnoh",
        "niebla": {
          "nitido": 280,
          "silueta": 380
        },
        "dibujo": "dojo",
        "obstaculos": [{
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -160,
            "z": 410,
            "radio": 10
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 160,
            "z": 70,
            "radio": 10
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -160,
            "z": 70,
            "radio": 10
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 160,
            "z": 410,
            "radio": 10
          }
        }],
        "decorado": {
          "carpeta": "velas",
          "porCodigo": {
            "piso": "marmol",
            "pintura": 5913712,
            "muros": {
              "candelabro0": "candelabro",
              "candelabro1": "candelabro",
              "candelabro2": "candelabro",
              "candelabro3": "candelabro"
            }
          },
          "marcas": "cancha",
          "lineaDelMedio": "linea",
          "muros": [{
            "sprite": "candelabro0",
            "obstaculo": 0
          }, {
            "sprite": "candelabro1",
            "obstaculo": 1
          }, {
            "sprite": "candelabro2",
            "obstaculo": 2
          }, {
            "sprite": "candelabro3",
            "obstaculo": 3
          }],
          "calcos": [],
          "sueltas": [],
          "fisuras": {
            "semilla": 24090,
            "sueltas": 0,
            "alPie": 0
          }
        }
      },
      "torre": {
        "id": "torre",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 14,
        "region": "sinnoh",
        "obstaculos": [{
          "tipo": "cerco",
          "forma": {
            "forma": "rect",
            "xMin": -380,
            "xMax": 380,
            "zMin": 0,
            "zMax": 18
          }
        }, {
          "tipo": "cerco",
          "forma": {
            "forma": "rect",
            "xMin": -380,
            "xMax": 380,
            "zMin": 462,
            "zMax": 480
          }
        }, {
          "tipo": "cerco",
          "forma": {
            "forma": "rect",
            "xMin": -380,
            "xMax": -362,
            "zMin": 0,
            "zMax": 480
          }
        }, {
          "tipo": "cerco",
          "forma": {
            "forma": "rect",
            "xMin": 362,
            "xMax": 380,
            "zMin": 0,
            "zMax": 480
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -100,
            "z": 360,
            "radio": 20
          },
          "horario": {
            "desde": 15,
            "periodo": 60,
            "dura": 15,
            "aviso": 1.5
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 100,
            "z": 120,
            "radio": 20
          },
          "horario": {
            "desde": 15,
            "periodo": 60,
            "dura": 15,
            "aviso": 1.5
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 100,
            "z": 360,
            "radio": 20
          },
          "horario": {
            "desde": 15,
            "periodo": 60,
            "dura": 15,
            "aviso": 1.5
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -100,
            "z": 120,
            "radio": 20
          },
          "horario": {
            "desde": 15,
            "periodo": 60,
            "dura": 15,
            "aviso": 1.5
          }
        }, {
          "tipo": "cerco",
          "forma": {
            "forma": "rect",
            "xMin": -96,
            "xMax": -84,
            "zMin": 60,
            "zMax": 200
          },
          "horario": {
            "desde": 30,
            "periodo": 60,
            "dura": 15,
            "aviso": 1
          }
        }, {
          "tipo": "cerco",
          "forma": {
            "forma": "rect",
            "xMin": 84,
            "xMax": 96,
            "zMin": 280,
            "zMax": 420
          },
          "horario": {
            "desde": 30,
            "periodo": 60,
            "dura": 15,
            "aviso": 1
          }
        }, {
          "tipo": "cerco",
          "forma": {
            "forma": "rect",
            "xMin": -96,
            "xMax": -84,
            "zMin": 280,
            "zMax": 420
          },
          "horario": {
            "desde": 30,
            "periodo": 60,
            "dura": 15,
            "aviso": 1
          }
        }, {
          "tipo": "cerco",
          "forma": {
            "forma": "rect",
            "xMin": 84,
            "xMax": 96,
            "zMin": 60,
            "zMax": 200
          },
          "horario": {
            "desde": 30,
            "periodo": 60,
            "dura": 15,
            "aviso": 1
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 240,
            "radio": 16
          },
          "horario": {
            "desde": 45,
            "periodo": 60,
            "dura": 15,
            "aviso": 1.5
          }
        }, {
          "tipo": "geiser",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 390,
            "radio": 34
          },
          "horario": {
            "desde": 45,
            "periodo": 60,
            "dura": 15,
            "aviso": 1.5
          },
          "golpe": {
            "fraccion": 0.2
          }
        }, {
          "tipo": "geiser",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 90,
            "radio": 34
          },
          "horario": {
            "desde": 45,
            "periodo": 60,
            "dura": 15,
            "aviso": 1.5
          },
          "golpe": {
            "fraccion": 0.2
          }
        }, {
          "tipo": "geiser",
          "forma": {
            "forma": "circulo",
            "x": -150,
            "z": 240,
            "radio": 34
          },
          "horario": {
            "desde": 45,
            "periodo": 60,
            "dura": 15,
            "aviso": 1.5
          },
          "golpe": {
            "fraccion": 0.2
          }
        }, {
          "tipo": "geiser",
          "forma": {
            "forma": "circulo",
            "x": 150,
            "z": 240,
            "radio": 34
          },
          "horario": {
            "desde": 45,
            "periodo": 60,
            "dura": 15,
            "aviso": 1.5
          },
          "golpe": {
            "fraccion": 0.2
          }
        }],
        "decorado": {
          "carpeta": "torre",
          "porCodigo": {
            "piso": "torre",
            "pintura": 8376560,
            "muros": {}
          },
          "marcas": "cancha",
          "lineaDelMedio": "linea",
          "muros": [],
          "calcos": [],
          "sueltas": [],
          "fisuras": {
            "semilla": 28896,
            "sueltas": 0,
            "alPie": 0
          },
          "sinnoh": {
            "torre": true
          }
        }
      },
      "derrumbe": {
        "id": "derrumbe",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 13,
        "region": "sinnoh",
        "viento": true,
        "rafagasCada": 10,
        "abismo": true,
        "decorado": {
          "carpeta": "derrumbe",
          "porCodigo": {
            "piso": "nido",
            "pintura": 15261904,
            "muros": {}
          },
          "muros": [],
          "calcos": [],
          "sueltas": [],
          "fisuras": {
            "semilla": 54227,
            "sueltas": 0,
            "alPie": 0
          },
          "sinnoh": {
            "derrumbe": true
          }
        },
        "obstaculos": [{
          "tipo": "hoyo",
          "forma": {
            "forma": "afuera",
            "circulos": [{
              "x": -262,
              "z": 240,
              "radio": 112
            }, {
              "x": 262,
              "z": 240,
              "radio": 112
            }, {
              "x": 0,
              "z": 240,
              "radio": 150
            }, {
              "x": -120,
              "z": 400,
              "radio": 56
            }, {
              "x": 120,
              "z": 80,
              "radio": 56
            }, {
              "x": 120,
              "z": 400,
              "radio": 56
            }, {
              "x": -120,
              "z": 80,
              "radio": 56
            }]
          }
        }, {
          "tipo": "hoyo",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 350,
            "radio": 30
          },
          "horario": {
            "desde": 15,
            "aviso": 2
          }
        }, {
          "tipo": "hoyo",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 130,
            "radio": 30
          },
          "horario": {
            "desde": 15,
            "aviso": 2
          }
        }, {
          "tipo": "hoyo",
          "forma": {
            "forma": "circulo",
            "x": -90,
            "z": 290,
            "radio": 30
          },
          "horario": {
            "desde": 30,
            "aviso": 2
          }
        }, {
          "tipo": "hoyo",
          "forma": {
            "forma": "circulo",
            "x": 90,
            "z": 190,
            "radio": 30
          },
          "horario": {
            "desde": 30,
            "aviso": 2
          }
        }, {
          "tipo": "hoyo",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 240,
            "radio": 40
          },
          "horario": {
            "desde": 45,
            "aviso": 2
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -150,
            "z": 430,
            "radio": 14
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 150,
            "z": 50,
            "radio": 14
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 150,
            "z": 430,
            "radio": 14
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -150,
            "z": 50,
            "radio": 14
          }
        }]
      },
      "remolinos": {
        "id": "remolinos",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "agua",
        "etapa": 13,
        "region": "hoenn",
        "dibujo": "agua",
        "obstaculos": [{
          "tipo": "remolino",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 240,
            "radio": 66
          },
          "tiron": 90,
          "giro": 40,
          "ojo": 16
        }, {
          "tipo": "remolino",
          "forma": {
            "forma": "circulo",
            "x": -170,
            "z": 400,
            "radio": 50
          },
          "tiron": 90,
          "giro": 40,
          "ojo": 16
        }, {
          "tipo": "remolino",
          "forma": {
            "forma": "circulo",
            "x": 170,
            "z": 80,
            "radio": 50
          },
          "tiron": 90,
          "giro": 40,
          "ojo": 16
        }],
        "orbitan": true,
        "decorado": {
          "calcos": [],
          "sueltas": [],
          "carpeta": "agua",
          "porCodigo": {
            "piso": "agua",
            "pintura": 14216952,
            "muros": {}
          },
          "muros": [],
          "fisuras": {
            "semilla": 42656,
            "sueltas": 0,
            "alPie": 0
          },
          "agua": true
        }
      },
      "movedizas": {
        "id": "movedizas",
        "halfWidth": 380,
        "depth": 480,
        "superficie": "normal",
        "etapa": 10,
        "region": "sinnoh",
        "decorado": {
          "carpeta": "geiseres",
          "porCodigo": {
            "piso": "pomez",
            "pintura": 15918796,
            "muros": {
              "roca0": "pomez",
              "roca1": "pomez"
            }
          },
          "marcas": "cancha",
          "lineaDelMedio": "linea",
          "muros": [{
            "sprite": "roca0",
            "obstaculo": 0
          }, {
            "sprite": "roca1",
            "obstaculo": 1
          }],
          "calcos": [],
          "sueltas": [],
          "fisuras": {
            "semilla": 24178,
            "sueltas": 3,
            "alPie": 1
          }
        },
        "obstaculos": [{
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": 60,
            "z": 360,
            "radio": 16
          }
        }, {
          "tipo": "muro",
          "forma": {
            "forma": "circulo",
            "x": -60,
            "z": 120,
            "radio": 16
          }
        }, {
          "tipo": "remolino",
          "forma": {
            "forma": "circulo",
            "x": 0,
            "z": 240,
            "radio": 60
          },
          "tiron": 80,
          "giro": 20,
          "ojo": 14
        }, {
          "tipo": "remolino",
          "forma": {
            "forma": "circulo",
            "x": -170,
            "z": 400,
            "radio": 46
          },
          "tiron": 80,
          "giro": 20,
          "ojo": 14
        }, {
          "tipo": "remolino",
          "forma": {
            "forma": "circulo",
            "x": 170,
            "z": 80,
            "radio": 46
          },
          "tiron": 80,
          "giro": 20,
          "ojo": 14
        }, {
          "tipo": "remolino",
          "forma": {
            "forma": "circulo",
            "x": -210,
            "z": 150,
            "radio": 46
          },
          "tiron": 80,
          "giro": 20,
          "ojo": 14
        }, {
          "tipo": "remolino",
          "forma": {
            "forma": "circulo",
            "x": 210,
            "z": 330,
            "radio": 46
          },
          "tiron": 80,
          "giro": 20,
          "ojo": 14
        }]
      },
    },
  };
})();
