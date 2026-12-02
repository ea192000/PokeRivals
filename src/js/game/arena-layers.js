// Layer definitions (kind, foot, base width, frames, ...) of the arenas that use images.
// The art of each piece is in arena-images.js under the same name.
export const ARENA_LAYERS = {
  "roca": {
    "piso": {
      "archivo": "arena-roca.jpg",
      "tipo": "piso",
      "celda": 5.12,
      "calidadGrilla": 2.41,
      "empalme": "espejada a lo alto",
      "costos": {
        "ancho": 0.444,
        "alto": 4.577,
        "anchoFinal": 0.444,
        "altoFinal": 0.0
      },
      "oscuro": "#3f4347",
      "ancho": 200,
      "alto": 400
    },
    "penasco1": {
      "archivo": "peñasco1.jpg",
      "tipo": "sprite",
      "celda": 8.535,
      "calidadGrilla": 2.16,
      "baseAncho": 68,
      "pieX": 38,
      "pieY": 56,
      "huella": {
        "radio": 23.5,
        "medioLargo": 10.5
      },
      "ancho": 78,
      "alto": 56
    },
    "penasco2": {
      "archivo": "peñasco2.jpg",
      "tipo": "sprite",
      "celda": 8.535,
      "calidadGrilla": 4.34,
      "baseAncho": 58,
      "pieX": 39,
      "pieY": 60,
      "huella": {
        "radio": 25.2,
        "medioLargo": 3.8
      },
      "ancho": 81,
      "alto": 60
    },
    "penasco3": {
      "archivo": "peñasco3.jpg",
      "tipo": "sprite",
      "celda": 6.875,
      "calidadGrilla": 3.15,
      "baseAncho": 113,
      "pieX": 64,
      "pieY": 70,
      "huella": {
        "radio": 29.4,
        "medioLargo": 27.1
      },
      "ancho": 130,
      "alto": 70
    },
    "piedras": {
      "archivo": "piedra-suelta.jpg",
      "tipo": "decal",
      "celda": 8.56,
      "calidadGrilla": 3.29,
      "ancho": 26,
      "alto": 21
    },
    "piedras2": {
      "archivo": "piedra-suelta2.jpg",
      "tipo": "decal",
      "celda": 8.54,
      "calidadGrilla": 3.63,
      "ancho": 34,
      "alto": 23
    },
    "piedras3": {
      "archivo": "piedra-suelta3.jpg",
      "tipo": "decal",
      "celda": 10.24,
      "calidadGrilla": 4.71,
      "ancho": 30,
      "alto": 22
    },
    "piedras4": {
      "archivo": "piedra-suelta4.jpg",
      "tipo": "decal",
      "celda": 12.802,
      "calidadGrilla": 2.15,
      "ancho": 55,
      "alto": 36
    },
    "cancha": {
      "tipo": "calco",
      "ancho": 202,
      "alto": 202,
      "x0": -101,
      "zMax": 341
    },
    "linea": {
      "tipo": "tira",
      "ancho": 2,
      "alto": 20
    }
  },
  "fuego": {
    "piso": {
      "archivo": "lava-fundida2.jpg",
      "tipo": "piso",
      "celda": 5.12,
      "calidadGrilla": 2.26,
      "empalme": "entera (a ojo)",
      "costos": {
        "ancho": 1.036,
        "alto": 1.753
      },
      "oscuro": "#560100",
      "ancho": 200,
      "alto": 200
    },
    "pasarela": {
      "archivo": "pasarelalava.jpg",
      "tipo": "tira",
      "celda": 4.267,
      "calidadGrilla": 1.03,
      "costura": 0.26,
      "firmeDesde": 13,
      "firmeHasta": 45,
      "ancho": 180,
      "alto": 56
    },
    "pasarela-extremo": {
      "tipo": "tira",
      "ancho": 22,
      "alto": 56,
      "de": "pasarela"
    },
    "roca1": {
      "archivo": "rocavolcanica.jpg",
      "tipo": "sprite",
      "celda": 8.53,
      "calidadGrilla": 2.09,
      "baseAncho": 48,
      "pieX": 30,
      "pieY": 63,
      "huella": {
        "radio": 24.0,
        "medioLargo": 0.0
      },
      "ancho": 61,
      "alto": 63
    },
    "roca2": {
      "archivo": "rocavolcanica2.jpg",
      "tipo": "sprite",
      "celda": 8.533,
      "calidadGrilla": 2.19,
      "baseAncho": 41,
      "pieX": 20,
      "pieY": 63,
      "huella": {
        "radio": 20.5,
        "medioLargo": 0.0
      },
      "ancho": 41,
      "alto": 63
    },
    "roca3": {
      "archivo": "rocavolcanica3.jpg",
      "tipo": "sprite",
      "celda": 8.533,
      "calidadGrilla": 2.04,
      "baseAncho": 85,
      "pieX": 55,
      "pieY": 48,
      "huella": {
        "radio": 20.2,
        "medioLargo": 22.3
      },
      "ancho": 109,
      "alto": 48
    },
    "burbuja": {
      "archivo": "salpicaduralava.jpg",
      "tipo": "cuadros",
      "celda": 8.535,
      "calidadGrilla": 3.31,
      "cuadros": 4,
      "ancho": 104,
      "alto": 27,
      "anchoCuadro": 26
    },
    "suelo": {
      "tipo": "suelo",
      "ancho": 760,
      "alto": 480,
      "x0": -380,
      "zMax": 480,
      "lava": [
        [
          -372.0,
          8.0,
          58.0
        ],
        [
          -300.0,
          -6.0,
          54.0
        ],
        [
          -377.0,
          -6.7,
          23.4
        ],
        [
          -348.3,
          -7.2,
          29.3
        ],
        [
          -314.7,
          -2.9,
          35.6
        ],
        [
          -282.5,
          -6.1,
          37.4
        ],
        [
          -249.4,
          -4.2,
          22.1
        ],
        [
          -213.1,
          -0.2,
          34.6
        ],
        [
          -171.2,
          -6.9,
          35.6
        ],
        [
          -137.8,
          -3.7,
          28.1
        ],
        [
          -111.2,
          -3.3,
          35.5
        ],
        [
          -72.8,
          -1.8,
          30.9
        ],
        [
          -43.4,
          -3.7,
          36.0
        ],
        [
          -2.4,
          -3.5,
          36.0
        ],
        [
          33.0,
          -9.2,
          25.5
        ],
        [
          64.9,
          -3.6,
          33.0
        ],
        [
          96.4,
          -7.2,
          29.0
        ],
        [
          132.0,
          -7.8,
          35.4
        ],
        [
          161.8,
          -9.7,
          26.7
        ],
        [
          203.2,
          -3.5,
          35.2
        ],
        [
          227.2,
          -3.2,
          31.0
        ],
        [
          265.4,
          -2.3,
          28.0
        ],
        [
          295.3,
          -2.5,
          28.1
        ],
        [
          332.7,
          -6.2,
          23.1
        ],
        [
          370.2,
          -8.2,
          25.9
        ],
        [
          -386.4,
          39.0,
          36.6
        ],
        [
          -386.5,
          68.2,
          23.4
        ],
        [
          -389.5,
          103.0,
          27.8
        ],
        [
          -382.5,
          141.4,
          32.4
        ],
        [
          -386.6,
          171.0,
          34.3
        ],
        [
          -388.4,
          210.1,
          37.6
        ],
        [
          -384.1,
          241.1,
          32.6
        ],
        [
          -384.3,
          279.2,
          27.6
        ],
        [
          -384.5,
          308.2,
          27.5
        ],
        [
          -384.4,
          340.1,
          35.8
        ],
        [
          -389.6,
          383.7,
          24.8
        ],
        [
          -389.1,
          418.6,
          22.2
        ],
        [
          140.5,
          -12.0,
          31.8
        ],
        [
          137.5,
          4.2,
          34.4
        ],
        [
          157.2,
          0.0,
          21.8
        ],
        [
          136.5,
          20.4,
          30.3
        ],
        [
          132.4,
          36.6,
          28.1
        ],
        [
          153.0,
          42.5,
          13.8
        ],
        [
          129.7,
          52.8,
          28.7
        ],
        [
          151.6,
          47.0,
          14.9
        ],
        [
          122.6,
          69.0,
          25.8
        ],
        [
          105.7,
          68.4,
          16.4
        ],
        [
          121.0,
          85.2,
          22.1
        ],
        [
          106.2,
          84.0,
          14.3
        ],
        [
          116.4,
          101.4,
          22.4
        ],
        [
          132.8,
          106.3,
          12.4
        ],
        [
          113.7,
          117.6,
          19.0
        ],
        [
          109.7,
          133.8,
          15.4
        ],
        [
          118.3,
          137.2,
          8.5
        ],
        [
          115.5,
          150.0,
          14.2
        ],
        [
          123.9,
          155.2,
          6.7
        ],
        [
          -165.0,
          165.0,
          32.0
        ],
        [
          -138.8,
          175.5,
          16.2
        ],
        [
          -149.9,
          189.7,
          23.3
        ],
        [
          -173.7,
          186.7,
          23.7
        ],
        [
          -186.7,
          172.5,
          16.4
        ],
        [
          -169.2,
          138.2,
          23.3
        ],
        [
          -160.9,
          140.6,
          17.0
        ],
        [
          372.0,
          472.0,
          58.0
        ],
        [
          300.0,
          486.0,
          54.0
        ],
        [
          377.0,
          486.7,
          23.4
        ],
        [
          348.3,
          487.2,
          29.3
        ],
        [
          314.7,
          482.9,
          35.6
        ],
        [
          282.5,
          486.1,
          37.4
        ],
        [
          249.4,
          484.2,
          22.1
        ],
        [
          213.1,
          480.2,
          34.6
        ],
        [
          171.2,
          486.9,
          35.6
        ],
        [
          137.8,
          483.7,
          28.1
        ],
        [
          111.2,
          483.3,
          35.5
        ],
        [
          72.8,
          481.8,
          30.9
        ],
        [
          43.4,
          483.7,
          36.0
        ],
        [
          2.4,
          483.5,
          36.0
        ],
        [
          -33.0,
          489.2,
          25.5
        ],
        [
          -64.9,
          483.6,
          33.0
        ],
        [
          -96.4,
          487.2,
          29.0
        ],
        [
          -132.0,
          487.8,
          35.4
        ],
        [
          -161.8,
          489.7,
          26.7
        ],
        [
          -203.2,
          483.5,
          35.2
        ],
        [
          -227.2,
          483.2,
          31.0
        ],
        [
          -265.4,
          482.3,
          28.0
        ],
        [
          -295.3,
          482.5,
          28.1
        ],
        [
          -332.7,
          486.2,
          23.1
        ],
        [
          -370.2,
          488.2,
          25.9
        ],
        [
          386.4,
          441.0,
          36.6
        ],
        [
          386.5,
          411.8,
          23.4
        ],
        [
          389.5,
          377.0,
          27.8
        ],
        [
          382.5,
          338.6,
          32.4
        ],
        [
          386.6,
          309.0,
          34.3
        ],
        [
          388.4,
          269.9,
          37.6
        ],
        [
          384.1,
          238.9,
          32.6
        ],
        [
          384.3,
          200.8,
          27.6
        ],
        [
          384.5,
          171.8,
          27.5
        ],
        [
          384.4,
          139.9,
          35.8
        ],
        [
          389.6,
          96.3,
          24.8
        ],
        [
          389.1,
          61.4,
          22.2
        ],
        [
          -140.5,
          492.0,
          31.8
        ],
        [
          -137.5,
          475.8,
          34.4
        ],
        [
          -157.2,
          480.0,
          21.8
        ],
        [
          -136.5,
          459.6,
          30.3
        ],
        [
          -132.4,
          443.4,
          28.1
        ],
        [
          -153.0,
          437.5,
          13.8
        ],
        [
          -129.7,
          427.2,
          28.7
        ],
        [
          -151.6,
          433.0,
          14.9
        ],
        [
          -122.6,
          411.0,
          25.8
        ],
        [
          -105.7,
          411.6,
          16.4
        ],
        [
          -121.0,
          394.8,
          22.1
        ],
        [
          -106.2,
          396.0,
          14.3
        ],
        [
          -116.4,
          378.6,
          22.4
        ],
        [
          -132.8,
          373.7,
          12.4
        ],
        [
          -113.7,
          362.4,
          19.0
        ],
        [
          -109.7,
          346.2,
          15.4
        ],
        [
          -118.3,
          342.8,
          8.5
        ],
        [
          -115.5,
          330.0,
          14.2
        ],
        [
          -123.9,
          324.8,
          6.7
        ],
        [
          165.0,
          315.0,
          32.0
        ],
        [
          138.8,
          304.5,
          16.2
        ],
        [
          149.9,
          290.3,
          23.3
        ],
        [
          173.7,
          293.3,
          23.7
        ],
        [
          186.7,
          307.5,
          16.4
        ],
        [
          169.2,
          341.8,
          23.3
        ],
        [
          160.9,
          339.4,
          17.0
        ]
      ],
      "oscuro": "#000001"
    },
    "cadena": {
      "tipo": "tira",
      "ancho": 9,
      "alto": 20
    }
  },
  "hielo": {
    "piso": {
      "archivo": "hielo.jpg",
      "tipo": "piso",
      "celda": 5.12,
      "calidadGrilla": 2.49,
      "empalme": "entera",
      "costos": {
        "ancho": 0.436,
        "alto": 0.819,
        "anchoFinal": 0.436,
        "altoFinal": 0.819
      },
      "oscuro": "#2b5375",
      "ancho": 200,
      "alto": 200
    },
    "cristal1": {
      "archivo": "crisyalhielo.jpg",
      "tipo": "sprite",
      "celda": 8.535,
      "calidadGrilla": 3.29,
      "baseAncho": 40,
      "pieX": 25,
      "pieY": 59,
      "huella": {
        "radio": 20.0,
        "medioLargo": 0.0
      },
      "ancho": 49,
      "alto": 59
    },
    "cristal2": {
      "archivo": "crisyalhielo2.jpg",
      "tipo": "sprite",
      "celda": 8.535,
      "calidadGrilla": 2.27,
      "baseAncho": 40,
      "pieX": 29,
      "pieY": 62,
      "huella": {
        "radio": 20.0,
        "medioLargo": 0.0
      },
      "ancho": 49,
      "alto": 62
    },
    "cristal3": {
      "archivo": "crisyalhielo3.jpg",
      "tipo": "sprite",
      "celda": 8.535,
      "calidadGrilla": 2.56,
      "baseAncho": 72,
      "pieX": 43,
      "pieY": 50,
      "huella": {
        "radio": 21.0,
        "medioLargo": 15.0
      },
      "ancho": 86,
      "alto": 50
    },
    "hoyo": {
      "archivo": "agujerohielo.jpg",
      "tipo": "decal",
      "celda": 7.995,
      "calidadGrilla": 1.27,
      "agua": [
        18,
        3,
        95,
        15
      ],
      "ancho": 109,
      "alto": 20
    },
    "hoyo-rama": {
      "archivo": "agujerohielo2.jpg",
      "tipo": "decal",
      "celda": 8.535,
      "calidadGrilla": 2.22,
      "agua": [
        16,
        4,
        89,
        23
      ],
      "ancho": 105,
      "alto": 27
    },
    "escarcha": {
      "archivo": "hielodecoracion.jpg",
      "tipo": "tira",
      "celda": 4.267,
      "calidadGrilla": 1.1,
      "costura": 0.05,
      "firmeDesde": 3,
      "firmeHasta": 21,
      "ancho": 128,
      "alto": 23
    },
    "cancha": {
      "tipo": "calco",
      "ancho": 202,
      "alto": 202,
      "x0": -101,
      "zMax": 341
    },
    "linea": {
      "tipo": "tira",
      "ancho": 2,
      "alto": 20
    }
  }
};
