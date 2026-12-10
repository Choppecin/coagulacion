/**
 * PIZARRA_DATA.JS — Los factores de coagulación (guion final S00–S19)
 * pasos[i] se sincroniza con narracion[i]. Texto de narración verbatim de GUION_FINAL.md.
 */

window.PIZARRA_DATA = {
  ASSETS: {
  "F01": "imagenes/fondos/F01_portada.png",
  "F03": "imagenes/fondos/F03_vaso_roto.png",
  "F04": "imagenes/fondos/F04_higado_fabrica.png",
  "F05": "imagenes/fondos/F05_cruce_vias.png",
  "F06": "imagenes/fondos/F06_laboratorio.png",
  "F07": "imagenes/fondos/F07_obra_coagulo.png",
  "F09": "imagenes/fondos/F09_vaso_reparado.png",
  "P16": "imagenes/assets/P16_globulo_rojo.png",
  "P17": "imagenes/assets/P17_plaqueta.png",
  "A01": "imagenes/assets/A01_fibrinogeno.png",
  "A02": "imagenes/assets/A02_red_fibrina.png",
  "A03": "imagenes/assets/A03_protrombina.png",
  "A04": "imagenes/assets/A04_trombina.png",
  "A05": "imagenes/assets/A05_factor_tisular.png",
  "A06": "imagenes/assets/A06_calcio.png",
  "A07": "imagenes/assets/A07_factorV.png",
  "A08": "imagenes/assets/A08_factorVI.png",
  "A09": "imagenes/assets/A09_factorVII.png",
  "A10": "imagenes/assets/A10_factorVIII.png",
  "A11": "imagenes/assets/A11_factorIX.png",
  "A12": "imagenes/assets/A12_factorX.png",
  "A13": "imagenes/assets/A13_factorXI.png",
  "A14": "imagenes/assets/A14_factorXII.png",
  "A15": "imagenes/assets/A15_factorXIII.png",
  "A21": "imagenes/assets/A21_plasmina.png",
  "A26": "imagenes/assets/A26_gota_tirita.png",
  "A27": "imagenes/assets/A27_dimero_D.png"
},

  // Mapa de zonas: en qué vía se coloca cada factor
  MAPA: {
  "I": {
    "zona": "comun",
    "img": "A01",
    "rom": "I"
  },
  "II": {
    "zona": "comun",
    "img": "A03",
    "rom": "II"
  },
  "III": {
    "zona": "extrinseca",
    "img": "A05",
    "rom": "III"
  },
  "IV": {
    "zona": "todas",
    "img": "A06",
    "rom": "IV"
  },
  "V": {
    "zona": "comun",
    "img": "A07",
    "rom": "V"
  },
  "VII": {
    "zona": "extrinseca",
    "img": "A09",
    "rom": "VII"
  },
  "VIII": {
    "zona": "intrinseca",
    "img": "A10",
    "rom": "VIII"
  },
  "IX": {
    "zona": "intrinseca",
    "img": "A11",
    "rom": "IX"
  },
  "X": {
    "zona": "comun",
    "img": "A12",
    "rom": "X"
  },
  "XI": {
    "zona": "intrinseca",
    "img": "A13",
    "rom": "XI"
  },
  "XII": {
    "zona": "intrinseca",
    "img": "A14",
    "rom": "XII"
  },
  "XIII": {
    "zona": "comun",
    "img": "A15",
    "rom": "XIII"
  }
},

  // Infografía resumen (S19)
  RESUMEN: [
  {
    "rom": "I",
    "nombre": "Fibrinógeno",
    "via": "Vía común",
    "que": "Los ladrillos del coágulo: la trombina lo convierte en fibrina."
  },
  {
    "rom": "II",
    "nombre": "Protrombina",
    "via": "Vía común",
    "que": "Forma dormida de la trombina, la jefa de la coagulación."
  },
  {
    "rom": "III",
    "nombre": "Factor tisular",
    "via": "Vía extrínseca",
    "que": "La alarma escondida: arranca la coagulación cuando la sangre lo toca."
  },
  {
    "rom": "IV",
    "nombre": "Calcio",
    "via": "Todas las vías",
    "que": "Velcro que pega los factores a la membrana de las plaquetas."
  },
  {
    "rom": "V",
    "nombre": "Proacelerina",
    "via": "Vía común",
    "que": "Cofactor: con el Xa forma la protrombinasa."
  },
  {
    "rom": "VI",
    "nombre": "No existe",
    "via": "—",
    "que": "Era el factor V activado y se retiró de la lista."
  },
  {
    "rom": "VII",
    "nombre": "Proconvertina",
    "via": "Vía extrínseca",
    "que": "Con el factor tisular activa al X."
  },
  {
    "rom": "VIII",
    "nombre": "Antihemofílico A",
    "via": "Vía intrínseca",
    "que": "Cofactor: con el IXa activa al X (tenasa)."
  },
  {
    "rom": "IX",
    "nombre": "Christmas",
    "via": "Vía intrínseca",
    "que": "Con el VIII activa al X."
  },
  {
    "rom": "X",
    "nombre": "Stuart-Prower",
    "via": "Vía común",
    "que": "Cruce de caminos: con el V forma la protrombinasa."
  },
  {
    "rom": "XI",
    "nombre": "Antecedente tromboplastínico",
    "via": "Vía intrínseca",
    "que": "Amplificador: activa al IX."
  },
  {
    "rom": "XII",
    "nombre": "Hageman",
    "via": "Vía intrínseca",
    "que": "Arranca la vía intrínseca por contacto y activa al XI."
  },
  {
    "rom": "XIII",
    "nombre": "Estabilizador de la fibrina",
    "via": "Vía común",
    "que": "Grapa la fibrina para que el coágulo sea firme."
  }
],

  ESTACIONES: [
    {
      id: 'recorrido',
      numero: '1',
      fila: 1,
      fondo: 'F01',
      faseNombre: 'Recorrido Completo',
      titulo: 'Los factores de coagulación',
      narracion: [
        // S00
        "¿Qué ocurre desde que nos hacemos una herida hasta que deja de sangrar?",
        "Me he tomado la licencia de explicar algo de la cascada de coagulación porque ya que puedo hacerlo interactivo es mucho más divertido y así aprendo más. Aún así la información pedida en el trabajo está toda.",
        // S01
        "Imaginemos que nos cortamos con un folio. Un corte pequeñito, pero ya hemos roto un vaso sanguíneo, y por ahí se nos escapa la sangre.",
        "Para pararlo, el cuerpo pone en marcha la hemostasia: el conjunto de procesos que detienen una hemorragia. Tiene cuatro fases: la vasoconstricción, la hemostasia primaria, la hemostasia secundaria o coagulación y la fibrinólisis.",
        "Primero, el vaso se estrecha para que salga menos sangre. Después llegan las plaquetas, se pegan a la herida y forman un tapón plaquetario. Pero ese tapón es frágil, como tapar una fuga con un chicle.",
        // S02
        "Y aquí entran los protagonistas de hoy: los factores de coagulación. Son proteínas del plasma (casi todas) que convierten ese chicle en hormigón armado: una red de fibrina que atrapa a las plaquetas y a los glóbulos rojos y forma el coágulo.",
        "Hay 13 y se nombran con números romanos por orden de descubrimiento, no por orden de actuación. Casi todos se fabrican en el hígado y circulan dormidos, como zimógenos, para no coagular sin motivo. Cuando se activan se les añade una «a»: el X activado es el Xa.",
        "Cuatro de ellos, el II, el VII, el IX y el X, necesitan la vitamina K para funcionar. Truco para recordarlos: 1972 (X, IX, VII y II).",
        // S03
        "Para saber dónde trabaja cada uno, nos basta un mapa con tres zonas: la vía extrínseca, que arranca con algo de fuera de la sangre; la vía intrínseca, que arranca con algo de dentro; y la vía común, donde las dos se juntan para fabricar la fibrina. Y todo ocurre sobre la superficie de las plaquetas activadas, en la herida.",
        // S04
        "Empezamos por el primero. El factor I o fibrinógeno es una glucoproteína soluble y muy grande que fabrica el hígado, y es el factor que más abunda en la sangre. Es decir, los ladrillos del coágulo.",
        "Dónde interviene: al final de la vía común. La trombina lo corta y lo convierte en fibrina, unos hilos insolubles que forman la red del coágulo. Y antes ya ha trabajado en la hemostasia primaria, haciendo de puente entre plaqueta y plaqueta para formar el tapón.",
        "Si falla: afibrinogenemia, disfibrinogenemia o CID.",
        // S05
        "El factor II o protrombina es una glucoproteína del hígado que depende de la vitamina K. Es la forma dormida de una enzima, la trombina: la jefa de toda la coagulación.",
        "Dónde interviene: en la vía común. La protrombinasa (Xa + Va) la despierta sobre las plaquetas, y la trombina se pone a mandar: corta el fibrinógeno, activa a los factores V, VIII, XI y XIII y activa a más plaquetas.",
        "Si falla: déficit de protrombina, mutación G20210A (trombosis) o falta de vitamina K en el recién nacido.",
        // S06
        "El factor III o factor tisular (tromboplastina tisular) es una glucoproteína de membrana: no flota en la sangre, está pegada a las células de fuera de los vasos, como los fibroblastos. Es decir, la alarma escondida detrás de la pared.",
        "Dónde interviene: es el arranque de la vía extrínseca. Cuando el vaso se rompe, la sangre lo toca, se une al factor VII y juntos activan al X (y un poco al IX). Es la chispa de toda la coagulación dentro del cuerpo.",
        "Si falla: no se conoce su déficit, pero en exceso da CID, trombosis por cáncer, infartos e ictus.",
        // S07
        "El factor IV es el calcio (Ca²⁺), el único factor que no es una proteína: es un ion. No se fabrica: viene de la dieta y se guarda en los huesos.",
        "Dónde interviene: en casi todos los pasos de las tres vías. Hace de velcro: pega los factores de la vitamina K a la membrana de las plaquetas para que trabajen juntos. Por eso los tubos de coagulación llevan citrato, que lo secuestra.",
        "Si falla: hipocalcemia por transfusión masiva o por hipoparatiroidismo.",
        // S08
        "El factor V o proacelerina (factor lábil) es una glucoproteína del hígado, y las plaquetas también guardan un poco. No es una enzima: es un cofactor, un ayudante que no corta nada pero hace que la enzima trabaje miles de veces más rápido.",
        "Dónde interviene: en la vía común. Activado por la trombina, se junta con el Xa y forman la protrombinasa, la máquina que fabrica trombina.",
        "Si falla: factor V Leiden (trombosis), parahemofilia o déficit combinado de V y VIII.",
        // S09
        "¿Y el factor VI? No existe. Se descubrió que era el factor V activado (Va) y se retiró de la lista. Un hueco vacío en la numeración.",
        // S10
        "El factor VII o proconvertina (factor estable) es una glucoproteína del hígado que depende de la vitamina K. Es una enzima, y la que menos dura en sangre: unas 4-6 horas.",
        "Dónde interviene: en la vía extrínseca. Se une al factor tisular de la herida y juntos activan al X. Es decir, el compañero de la chispa.",
        "Si falla: déficit congénito de VII, enfermedad del hígado o exceso de Sintrom.",
        // S11
        "El factor VIII o factor antihemofílico A es una glucoproteína grande que fabrican sobre todo las células de las paredes de los vasos (el endotelio), no los hepatocitos. Es un cofactor, y viaja protegido por el factor de von Willebrand, que lo lleva como un guardaespaldas.",
        "Dónde interviene: en la vía intrínseca. Activado por la trombina, ayuda al IXa a activar al X sobre las plaquetas (la tenasa).",
        "Si falla: hemofilia A, enfermedad de von Willebrand o hemofilia A adquirida.",
        // S12
        "El factor IX o factor Christmas es una glucoproteína del hígado que depende de la vitamina K. Es una enzima, y lleva el nombre de Stephen Christmas, el primer paciente al que le faltaba.",
        "Dónde interviene: en la vía intrínseca. Lo activa el XIa (y también el factor tisular con el VII), y junto al VIII activa al X.",
        "Si falla: hemofilia B, hemofilia B Leyden o portadoras con síntomas.",
        // S13
        "El factor X o factor Stuart-Prower es una glucoproteína del hígado que depende de la vitamina K. Es una enzima y se llama así por los dos primeros pacientes, Rufus Stuart y Audrey Prower.",
        "Dónde interviene: al inicio de la vía común, justo donde se juntan las dos vías. El Xa, con el V, forma la protrombinasa. Por ser el cruce de caminos, fármacos como el rivaroxabán van a por él.",
        "Si falla: déficit congénito de X, amiloidosis o exceso de anticoagulantes anti-Xa.",
        // S14
        "El factor XI o antecedente tromboplastínico del plasma es una glucoproteína del hígado. Es una enzima, pero no depende de la vitamina K.",
        "Dónde interviene: en la vía intrínseca. Lo activan el XIIa y, sobre todo dentro del cuerpo, la trombina, y él activa al IX. Es decir, un amplificador: sube el volumen cuando la coagulación ya ha empezado.",
        "Si falla: hemofilia C o, si hay de más, trombosis.",
        // S15
        "El factor XII o factor Hageman es una glucoproteína del hígado. Es una enzima, sin vitamina K, y se llama así por John Hageman, un paciente al que le faltaba y que no sangraba nada.",
        "Dónde interviene: es el arranque de la vía intrínseca. Se activa solo al tocar superficies con carga negativa, como el cristal de un tubo (activación por contacto), y activa al XI. Por eso importa mucho en el laboratorio y casi nada para cerrar una herida.",
        "Si falla: déficit de XII (sin sangrado) o angioedema hereditario.",
        // S16
        "Y el último, el factor XIII o factor estabilizador de la fibrina. Es una enzima distinta a las demás, una transglutaminasa: no corta, sino que grapa. Circula por el plasma y las plaquetas también lo llevan.",
        "Dónde interviene: en el último paso. La trombina lo activa y él une los hilos de fibrina entre sí para que el coágulo sea firme y no se deshaga.",
        "Si falla: déficit congénito o adquirido de XIII, con el TP y el TTPa normales.",
        // S17
        "Cuando el vaso ya se ha reparado, el coágulo sobra. Ahí empieza la fibrinólisis: la plasmina corta la fibrina y el coágulo se disuelve. Los restos se llaman productos de degradación de la fibrina, y el más famoso es el dímero D.",
        "Porque la coagulación es un equilibrio: si falta algún factor, sangramos de más, como en las hemofilias; y si sobra o no se apaga, coagulamos de más y aparecen trombos, que pueden acabar en un infarto o un ictus.",
        // S18
        "Con todo esto acabamos el proceso de la coagulación. Muchas gracias.",
      ],

      pasos: [
        {
                "fondo": "F01",
                "overlay": null,
                "decorado": "portada",
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "gold"
                },
                "personajes": [
                        {
                                "id": "gota",
                                "img": "A26",
                                "nombre": "Gota y tirita",
                                "desc": "Una herida: se rompe un vaso y se escapa la sangre",
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F01",
                "overlay": null,
                "decorado": "portada_nota",
                "personajes": [
                        {
                                "id": "gota",
                                "img": "A26",
                                "nombre": "Gota y tirita",
                                "desc": "Una herida: se rompe un vaso y se escapa la sangre",
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F03",
                "overlay": null,
                "fondoAnim": "slide-up",
                "shakeStage": true,
                "burst": {
                        "x": 0.7,
                        "y": 0.4,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "rojo",
                                "img": "P16",
                                "nombre": "Glóbulo rojo",
                                "desc": "Transporta oxígeno",
                                "x": 0.3,
                                "y": 0.3,
                                "scale": 1.2,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F03",
                "overlay": null,
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "plaqueta",
                                "img": "P17",
                                "nombre": "Plaqueta · HEMOSTASIA",
                                "desc": "Toca para ver las 4 fases de la hemostasia",
                                "ficha": {
                                        "titulo": "HEMOSTASIA",
                                        "items": [
                                                {
                                                        "k": "1 · Vasoconstricción",
                                                        "v": "El vaso se estrecha para que salga menos sangre."
                                                },
                                                {
                                                        "k": "2 · Hemostasia primaria",
                                                        "v": "Las plaquetas se pegan a la herida y forman el tapón plaquetario."
                                                },
                                                {
                                                        "k": "3 · Hemostasia secundaria (coagulación)",
                                                        "v": "Los factores de coagulación fabrican la red de fibrina."
                                                },
                                                {
                                                        "k": "4 · Fibrinólisis",
                                                        "v": "La plasmina disuelve el coágulo cuando el vaso ya está reparado."
                                                }
                                        ]
                                },
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": "slideRight",
                                "anim": "pulse",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "HEMOSTASIA · TOCA LA PLAQUETA",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F03",
                "overlay": null,
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "gold"
                },
                "personajes": [
                        {
                                "id": "plaqueta",
                                "img": "P17",
                                "nombre": "Plaqueta · HEMOSTASIA",
                                "desc": "Toca para ver las 4 fases de la hemostasia",
                                "ficha": {
                                        "titulo": "HEMOSTASIA",
                                        "items": [
                                                {
                                                        "k": "1 · Vasoconstricción",
                                                        "v": "El vaso se estrecha para que salga menos sangre."
                                                },
                                                {
                                                        "k": "2 · Hemostasia primaria",
                                                        "v": "Las plaquetas se pegan a la herida y forman el tapón plaquetario."
                                                },
                                                {
                                                        "k": "3 · Hemostasia secundaria (coagulación)",
                                                        "v": "Los factores de coagulación fabrican la red de fibrina."
                                                },
                                                {
                                                        "k": "4 · Fibrinólisis",
                                                        "v": "La plasmina disuelve el coágulo cuando el vaso ya está reparado."
                                                }
                                        ]
                                },
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": null,
                                "anim": "pulse",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F04",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.28,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "red",
                                "img": "A02",
                                "nombre": "Red de fibrina",
                                "desc": "La red que atrapa plaquetas y glóbulos rojos",
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "RED DE FIBRINA",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F04",
                "overlay": null,
                "burst": {
                        "x": 0.5,
                        "y": 0.4,
                        "tipo": "spark"
                },
                "personajes": []
        },
        {
                "fondo": "F04",
                "overlay": null,
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "gold"
                },
                "personajes": [
                        {
                                "id": "fII",
                                "img": "A03",
                                "nombre": "Factor II · Protrombina",
                                "desc": "Forma dormida de la trombina",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit de protrombina",
                                                        "v": "rarísimo. Hematomas y sangrados de nariz, encías y tras cirugías.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Mutación G20210A",
                                                        "v": "hay protrombina de más. Trombosis venosa y embolia pulmonar.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Enfermedad hemorrágica del recién nacido",
                                                        "v": "falta vitamina K. Por eso se les pone al nacer.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.14,
                                "y": 0.32,
                                "scale": 1.1,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "fVII",
                                "img": "A09",
                                "nombre": "Factor VII · Proconvertina",
                                "desc": "Compañero de la chispa",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito",
                                                        "v": "el más frecuente de los raros. De sangrados leves a cerebrales; solo se alarga el TP.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Cirrosis",
                                                        "v": "el hígado fabrica menos y el VII es el primero que baja.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Exceso de Sintrom",
                                                        "v": "hemorragias. Por eso se controla con el INR.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.38,
                                "y": 0.32,
                                "scale": 1.1,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "fIX",
                                "img": "A11",
                                "nombre": "Factor IX · Christmas",
                                "desc": "Factor Christmas",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia B",
                                                        "v": "ligada al cromosoma X, menos frecuente que la A, mismos síntomas.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hemofilia B Leyden",
                                                        "v": "mejora sola tras la pubertad gracias a la testosterona.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Portadoras sintomáticas",
                                                        "v": "mujeres con el IX bajo que también sangran.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.62,
                                "y": 0.32,
                                "scale": 1.1,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "fX",
                                "img": "A12",
                                "nombre": "Factor X · Stuart-Prower",
                                "desc": "El cruce de caminos",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito",
                                                        "v": "muy raro y grave. Se alargan el TP y el TTPa.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Amiloidosis",
                                                        "v": "el amiloide atrapa al factor X.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Exceso de anti-Xa (rivaroxabán, apixabán)",
                                                        "v": "hemorragias. Antídoto: andexanet alfa.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.86,
                                "y": 0.32,
                                "scale": 1.1,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "VITAMINA K: 1972 (X, IX, VII, II)",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F05",
                "overlay": null,
                "fondoAnim": "slide-up",
                "mapa": {
                        "factores": [],
                        "grande": true
                },
                "personajes": []
        },
        {
                "fondo": "F07",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.4,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "mapa": {
                        "factores": [
                                "I"
                        ]
                },
                "personajes": [
                        {
                                "id": "fI",
                                "img": "A01",
                                "nombre": "Factor I · Fibrinógeno",
                                "desc": "Los ladrillos del coágulo",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Afibrinogenemia",
                                                        "v": "no hay fibrinógeno (hereditaria). Sangrados graves desde que se nace.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Disfibrinogenemia",
                                                        "v": "hay fibrinógeno, pero defectuoso. Sangrados, trombosis o nada.",
                                                        "ic": "🩸🧱"
                                                },
                                                {
                                                        "k": "CID",
                                                        "v": "la coagulación se enciende en todo el cuerpo y gasta el fibrinógeno. Trombos y hemorragias a la vez.",
                                                        "ic": "🩸🧱"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR I · FIBRINÓGENO",
                        "x": 0.4,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F07",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I"
                        ]
                },
                "personajes": [
                        {
                                "id": "fI",
                                "img": "A01",
                                "nombre": "Factor I · Fibrinógeno",
                                "desc": "Los ladrillos del coágulo",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Afibrinogenemia",
                                                        "v": "no hay fibrinógeno (hereditaria). Sangrados graves desde que se nace.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Disfibrinogenemia",
                                                        "v": "hay fibrinógeno, pero defectuoso. Sangrados, trombosis o nada.",
                                                        "ic": "🩸🧱"
                                                },
                                                {
                                                        "k": "CID",
                                                        "v": "la coagulación se enciende en todo el cuerpo y gasta el fibrinógeno. Trombos y hemorragias a la vez.",
                                                        "ic": "🩸🧱"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.28,
                                "y": 0.3,
                                "scale": 1.2,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "red",
                                "img": "A02",
                                "nombre": "Red de fibrina",
                                "desc": "Fibrina: los hilos de la red",
                                "x": 0.58,
                                "y": 0.3,
                                "scale": 1.2,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F07",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I"
                        ]
                },
                "personajes": [
                        {
                                "id": "fI",
                                "img": "A01",
                                "nombre": "Factor I · Fibrinógeno",
                                "desc": "Los ladrillos del coágulo",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Afibrinogenemia",
                                                        "v": "no hay fibrinógeno (hereditaria). Sangrados graves desde que se nace.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Disfibrinogenemia",
                                                        "v": "hay fibrinógeno, pero defectuoso. Sangrados, trombosis o nada.",
                                                        "ic": "🩸🧱"
                                                },
                                                {
                                                        "k": "CID",
                                                        "v": "la coagulación se enciende en todo el cuerpo y gasta el fibrinógeno. Trombos y hemorragias a la vez.",
                                                        "ic": "🩸🧱"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F07",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.4,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "mapa": {
                        "factores": [
                                "I",
                                "II"
                        ]
                },
                "personajes": [
                        {
                                "id": "fII",
                                "img": "A03",
                                "nombre": "Factor II · Protrombina",
                                "desc": "Forma dormida de la trombina",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit de protrombina",
                                                        "v": "rarísimo. Hematomas y sangrados de nariz, encías y tras cirugías.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Mutación G20210A",
                                                        "v": "hay protrombina de más. Trombosis venosa y embolia pulmonar.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Enfermedad hemorrágica del recién nacido",
                                                        "v": "falta vitamina K. Por eso se les pone al nacer.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR II · PROTROMBINA",
                        "x": 0.4,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F07",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II"
                        ]
                },
                "personajes": [
                        {
                                "id": "fII",
                                "img": "A03",
                                "nombre": "Factor II · Protrombina",
                                "desc": "Forma dormida de la trombina",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit de protrombina",
                                                        "v": "rarísimo. Hematomas y sangrados de nariz, encías y tras cirugías.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Mutación G20210A",
                                                        "v": "hay protrombina de más. Trombosis venosa y embolia pulmonar.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Enfermedad hemorrágica del recién nacido",
                                                        "v": "falta vitamina K. Por eso se les pone al nacer.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.28,
                                "y": 0.3,
                                "scale": 1.2,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "trom",
                                "img": "A04",
                                "nombre": "Trombina (IIa)",
                                "desc": "La jefa de toda la coagulación",
                                "x": 0.58,
                                "y": 0.28,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "TROMBINA: LA JEFA",
                        "x": 0.58,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F07",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II"
                        ]
                },
                "personajes": [
                        {
                                "id": "fII",
                                "img": "A03",
                                "nombre": "Factor II · Protrombina",
                                "desc": "Forma dormida de la trombina",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit de protrombina",
                                                        "v": "rarísimo. Hematomas y sangrados de nariz, encías y tras cirugías.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Mutación G20210A",
                                                        "v": "hay protrombina de más. Trombosis venosa y embolia pulmonar.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Enfermedad hemorrágica del recién nacido",
                                                        "v": "falta vitamina K. Por eso se les pone al nacer.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F03",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.4,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III"
                        ]
                },
                "personajes": [
                        {
                                "id": "fIII",
                                "img": "A05",
                                "nombre": "Factor III · Factor tisular",
                                "desc": "La alarma escondida",
                                "ficha": {
                                        "nota": "no se conoce su déficit; los problemas son por exceso.",
                                        "items": [
                                                {
                                                        "k": "CID por sepsis",
                                                        "v": "las bacterias sacan factor tisular dentro de los vasos.",
                                                        "ic": "🩸🧱"
                                                },
                                                {
                                                        "k": "Síndrome de Trousseau",
                                                        "v": "tumores que lo fabrican y dan trombos de repetición.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Infarto e ictus",
                                                        "v": "se rompe una placa de ateroma cargada de factor tisular y se forma un trombo.",
                                                        "ic": "🧱"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR III · FACTOR TISULAR",
                        "x": 0.4,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F03",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III"
                        ]
                },
                "personajes": [
                        {
                                "id": "fIII",
                                "img": "A05",
                                "nombre": "Factor III · Factor tisular",
                                "desc": "La alarma escondida",
                                "ficha": {
                                        "nota": "no se conoce su déficit; los problemas son por exceso.",
                                        "items": [
                                                {
                                                        "k": "CID por sepsis",
                                                        "v": "las bacterias sacan factor tisular dentro de los vasos.",
                                                        "ic": "🩸🧱"
                                                },
                                                {
                                                        "k": "Síndrome de Trousseau",
                                                        "v": "tumores que lo fabrican y dan trombos de repetición.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Infarto e ictus",
                                                        "v": "se rompe una placa de ateroma cargada de factor tisular y se forma un trombo.",
                                                        "ic": "🧱"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F03",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III"
                        ]
                },
                "personajes": [
                        {
                                "id": "fIII",
                                "img": "A05",
                                "nombre": "Factor III · Factor tisular",
                                "desc": "La alarma escondida",
                                "ficha": {
                                        "nota": "no se conoce su déficit; los problemas son por exceso.",
                                        "items": [
                                                {
                                                        "k": "CID por sepsis",
                                                        "v": "las bacterias sacan factor tisular dentro de los vasos.",
                                                        "ic": "🩸🧱"
                                                },
                                                {
                                                        "k": "Síndrome de Trousseau",
                                                        "v": "tumores que lo fabrican y dan trombos de repetición.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Infarto e ictus",
                                                        "v": "se rompe una placa de ateroma cargada de factor tisular y se forma un trombo.",
                                                        "ic": "🧱"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F06",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.4,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV"
                        ]
                },
                "personajes": [
                        {
                                "id": "fIV",
                                "img": "A06",
                                "nombre": "Factor IV · Calcio",
                                "desc": "Calcio: el velcro",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Transfusión masiva",
                                                        "v": "el citrato de las bolsas secuestra el calcio y se sangra más.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hipoparatiroidismo",
                                                        "v": "poco calcio. Antes fallan músculos y corazón (calambres, arritmias).",
                                                        "ic": ""
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR IV · CALCIO",
                        "x": 0.4,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F06",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV"
                        ]
                },
                "personajes": [
                        {
                                "id": "fIV",
                                "img": "A06",
                                "nombre": "Factor IV · Calcio",
                                "desc": "Calcio: el velcro",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Transfusión masiva",
                                                        "v": "el citrato de las bolsas secuestra el calcio y se sangra más.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hipoparatiroidismo",
                                                        "v": "poco calcio. Antes fallan músculos y corazón (calambres, arritmias).",
                                                        "ic": ""
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F06",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV"
                        ]
                },
                "personajes": [
                        {
                                "id": "fIV",
                                "img": "A06",
                                "nombre": "Factor IV · Calcio",
                                "desc": "Calcio: el velcro",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Transfusión masiva",
                                                        "v": "el citrato de las bolsas secuestra el calcio y se sangra más.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hipoparatiroidismo",
                                                        "v": "poco calcio. Antes fallan músculos y corazón (calambres, arritmias).",
                                                        "ic": ""
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F05",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.4,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V"
                        ]
                },
                "personajes": [
                        {
                                "id": "fV",
                                "img": "A07",
                                "nombre": "Factor V · Proacelerina",
                                "desc": "Cofactor: el ayudante",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Factor V Leiden",
                                                        "v": "la proteína C no lo apaga. La trombofilia hereditaria más frecuente en Europa.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Parahemofilia",
                                                        "v": "falta factor V. Sangrados de nariz, encías, reglas y tras cirugías.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Déficit combinado V + VIII",
                                                        "v": "bajan los dos a la vez. Sangrados leves o moderados.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR V · PROACELERINA",
                        "x": 0.4,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F05",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V"
                        ]
                },
                "personajes": [
                        {
                                "id": "fV",
                                "img": "A07",
                                "nombre": "Factor V · Proacelerina",
                                "desc": "Cofactor: el ayudante",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Factor V Leiden",
                                                        "v": "la proteína C no lo apaga. La trombofilia hereditaria más frecuente en Europa.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Parahemofilia",
                                                        "v": "falta factor V. Sangrados de nariz, encías, reglas y tras cirugías.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Déficit combinado V + VIII",
                                                        "v": "bajan los dos a la vez. Sangrados leves o moderados.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F05",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V"
                        ]
                },
                "personajes": [
                        {
                                "id": "fV",
                                "img": "A07",
                                "nombre": "Factor V · Proacelerina",
                                "desc": "Cofactor: el ayudante",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Factor V Leiden",
                                                        "v": "la proteína C no lo apaga. La trombofilia hereditaria más frecuente en Europa.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Parahemofilia",
                                                        "v": "falta factor V. Sangrados de nariz, encías, reglas y tras cirugías.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Déficit combinado V + VIII",
                                                        "v": "bajan los dos a la vez. Sangrados leves o moderados.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F04",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.4,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V"
                        ]
                },
                "personajes": [
                        {
                                "id": "fVI",
                                "img": "A08",
                                "nombre": "Factor VI",
                                "desc": "No existe",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "No existe",
                                                        "v": "Se descubrió que era el factor V activado (Va) y se retiró de la lista. Un hueco vacío en la numeración."
                                                }
                                        ]
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true,
                                "tachado": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR VI: NO EXISTE",
                        "x": 0.4,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F03",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.4,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII"
                        ]
                },
                "personajes": [
                        {
                                "id": "fVII",
                                "img": "A09",
                                "nombre": "Factor VII · Proconvertina",
                                "desc": "Compañero de la chispa",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito",
                                                        "v": "el más frecuente de los raros. De sangrados leves a cerebrales; solo se alarga el TP.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Cirrosis",
                                                        "v": "el hígado fabrica menos y el VII es el primero que baja.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Exceso de Sintrom",
                                                        "v": "hemorragias. Por eso se controla con el INR.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR VII · PROCONVERTINA",
                        "x": 0.4,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F03",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII"
                        ]
                },
                "personajes": [
                        {
                                "id": "fVII",
                                "img": "A09",
                                "nombre": "Factor VII · Proconvertina",
                                "desc": "Compañero de la chispa",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito",
                                                        "v": "el más frecuente de los raros. De sangrados leves a cerebrales; solo se alarga el TP.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Cirrosis",
                                                        "v": "el hígado fabrica menos y el VII es el primero que baja.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Exceso de Sintrom",
                                                        "v": "hemorragias. Por eso se controla con el INR.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F03",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII"
                        ]
                },
                "personajes": [
                        {
                                "id": "fVII",
                                "img": "A09",
                                "nombre": "Factor VII · Proconvertina",
                                "desc": "Compañero de la chispa",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito",
                                                        "v": "el más frecuente de los raros. De sangrados leves a cerebrales; solo se alarga el TP.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Cirrosis",
                                                        "v": "el hígado fabrica menos y el VII es el primero que baja.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Exceso de Sintrom",
                                                        "v": "hemorragias. Por eso se controla con el INR.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F03",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.4,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII"
                        ]
                },
                "personajes": [
                        {
                                "id": "fVIII",
                                "img": "A10",
                                "nombre": "Factor VIII · Antihemofílico A",
                                "desc": "Cofactor protegido por von Willebrand",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia A",
                                                        "v": "ligada al cromosoma X, casi siempre en hombres. Sangrados en articulaciones y músculos.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Enfermedad de von Willebrand",
                                                        "v": "el trastorno hemorrágico hereditario más frecuente. El VIII se destruye antes.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hemofilia A adquirida",
                                                        "v": "anticuerpos contra el propio VIII. Grandes hematomas en mayores o tras el parto.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR VIII + VON WILLEBRAND (GUARDAESPALDAS)",
                        "x": 0.4,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F03",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII"
                        ]
                },
                "personajes": [
                        {
                                "id": "fVIII",
                                "img": "A10",
                                "nombre": "Factor VIII · Antihemofílico A",
                                "desc": "Cofactor protegido por von Willebrand",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia A",
                                                        "v": "ligada al cromosoma X, casi siempre en hombres. Sangrados en articulaciones y músculos.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Enfermedad de von Willebrand",
                                                        "v": "el trastorno hemorrágico hereditario más frecuente. El VIII se destruye antes.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hemofilia A adquirida",
                                                        "v": "anticuerpos contra el propio VIII. Grandes hematomas en mayores o tras el parto.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F03",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII"
                        ]
                },
                "personajes": [
                        {
                                "id": "fVIII",
                                "img": "A10",
                                "nombre": "Factor VIII · Antihemofílico A",
                                "desc": "Cofactor protegido por von Willebrand",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia A",
                                                        "v": "ligada al cromosoma X, casi siempre en hombres. Sangrados en articulaciones y músculos.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Enfermedad de von Willebrand",
                                                        "v": "el trastorno hemorrágico hereditario más frecuente. El VIII se destruye antes.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hemofilia A adquirida",
                                                        "v": "anticuerpos contra el propio VIII. Grandes hematomas en mayores o tras el parto.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F04",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.4,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX"
                        ]
                },
                "personajes": [
                        {
                                "id": "fIX",
                                "img": "A11",
                                "nombre": "Factor IX · Christmas",
                                "desc": "Factor Christmas",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia B",
                                                        "v": "ligada al cromosoma X, menos frecuente que la A, mismos síntomas.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hemofilia B Leyden",
                                                        "v": "mejora sola tras la pubertad gracias a la testosterona.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Portadoras sintomáticas",
                                                        "v": "mujeres con el IX bajo que también sangran.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR IX · CHRISTMAS",
                        "x": 0.4,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F04",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX"
                        ]
                },
                "personajes": [
                        {
                                "id": "fIX",
                                "img": "A11",
                                "nombre": "Factor IX · Christmas",
                                "desc": "Factor Christmas",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia B",
                                                        "v": "ligada al cromosoma X, menos frecuente que la A, mismos síntomas.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hemofilia B Leyden",
                                                        "v": "mejora sola tras la pubertad gracias a la testosterona.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Portadoras sintomáticas",
                                                        "v": "mujeres con el IX bajo que también sangran.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F04",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX"
                        ]
                },
                "personajes": [
                        {
                                "id": "fIX",
                                "img": "A11",
                                "nombre": "Factor IX · Christmas",
                                "desc": "Factor Christmas",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia B",
                                                        "v": "ligada al cromosoma X, menos frecuente que la A, mismos síntomas.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hemofilia B Leyden",
                                                        "v": "mejora sola tras la pubertad gracias a la testosterona.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Portadoras sintomáticas",
                                                        "v": "mujeres con el IX bajo que también sangran.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F05",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.4,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX",
                                "X"
                        ]
                },
                "personajes": [
                        {
                                "id": "fX",
                                "img": "A12",
                                "nombre": "Factor X · Stuart-Prower",
                                "desc": "El cruce de caminos",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito",
                                                        "v": "muy raro y grave. Se alargan el TP y el TTPa.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Amiloidosis",
                                                        "v": "el amiloide atrapa al factor X.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Exceso de anti-Xa (rivaroxabán, apixabán)",
                                                        "v": "hemorragias. Antídoto: andexanet alfa.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR X · STUART-PROWER",
                        "x": 0.4,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F05",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX",
                                "X"
                        ]
                },
                "personajes": [
                        {
                                "id": "fX",
                                "img": "A12",
                                "nombre": "Factor X · Stuart-Prower",
                                "desc": "El cruce de caminos",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito",
                                                        "v": "muy raro y grave. Se alargan el TP y el TTPa.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Amiloidosis",
                                                        "v": "el amiloide atrapa al factor X.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Exceso de anti-Xa (rivaroxabán, apixabán)",
                                                        "v": "hemorragias. Antídoto: andexanet alfa.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F05",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX",
                                "X"
                        ]
                },
                "personajes": [
                        {
                                "id": "fX",
                                "img": "A12",
                                "nombre": "Factor X · Stuart-Prower",
                                "desc": "El cruce de caminos",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito",
                                                        "v": "muy raro y grave. Se alargan el TP y el TTPa.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Amiloidosis",
                                                        "v": "el amiloide atrapa al factor X.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Exceso de anti-Xa (rivaroxabán, apixabán)",
                                                        "v": "hemorragias. Antídoto: andexanet alfa.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F06",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.4,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX",
                                "X",
                                "XI"
                        ]
                },
                "personajes": [
                        {
                                "id": "fXI",
                                "img": "A13",
                                "nombre": "Factor XI · Antecedente tromboplastínico",
                                "desc": "El amplificador",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia C",
                                                        "v": "no ligada al sexo. Sangra tras cirugías y extracciones de dientes.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Factor XI elevado",
                                                        "v": "más riesgo de trombosis e ictus.",
                                                        "ic": "🧱"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR XI · EL AMPLIFICADOR",
                        "x": 0.4,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F06",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX",
                                "X",
                                "XI"
                        ]
                },
                "personajes": [
                        {
                                "id": "fXI",
                                "img": "A13",
                                "nombre": "Factor XI · Antecedente tromboplastínico",
                                "desc": "El amplificador",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia C",
                                                        "v": "no ligada al sexo. Sangra tras cirugías y extracciones de dientes.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Factor XI elevado",
                                                        "v": "más riesgo de trombosis e ictus.",
                                                        "ic": "🧱"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F06",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX",
                                "X",
                                "XI"
                        ]
                },
                "personajes": [
                        {
                                "id": "fXI",
                                "img": "A13",
                                "nombre": "Factor XI · Antecedente tromboplastínico",
                                "desc": "El amplificador",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia C",
                                                        "v": "no ligada al sexo. Sangra tras cirugías y extracciones de dientes.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Factor XI elevado",
                                                        "v": "más riesgo de trombosis e ictus.",
                                                        "ic": "🧱"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F06",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.4,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX",
                                "X",
                                "XI",
                                "XII"
                        ]
                },
                "personajes": [
                        {
                                "id": "fXII",
                                "img": "A14",
                                "nombre": "Factor XII · Hageman",
                                "desc": "Arranca la vía intrínseca",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit de XII",
                                                        "v": "no sangra. Se descubre en un preoperatorio por un TTPa alargado.",
                                                        "ic": ""
                                                },
                                                {
                                                        "k": "Angioedema hereditario",
                                                        "v": "el XII se activa de más. Hinchazón de cara, labios y garganta.",
                                                        "ic": ""
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR XII · HAGEMAN",
                        "x": 0.4,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F06",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX",
                                "X",
                                "XI",
                                "XII"
                        ]
                },
                "personajes": [
                        {
                                "id": "fXII",
                                "img": "A14",
                                "nombre": "Factor XII · Hageman",
                                "desc": "Arranca la vía intrínseca",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit de XII",
                                                        "v": "no sangra. Se descubre en un preoperatorio por un TTPa alargado.",
                                                        "ic": ""
                                                },
                                                {
                                                        "k": "Angioedema hereditario",
                                                        "v": "el XII se activa de más. Hinchazón de cara, labios y garganta.",
                                                        "ic": ""
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F06",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX",
                                "X",
                                "XI",
                                "XII"
                        ]
                },
                "personajes": [
                        {
                                "id": "fXII",
                                "img": "A14",
                                "nombre": "Factor XII · Hageman",
                                "desc": "Arranca la vía intrínseca",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit de XII",
                                                        "v": "no sangra. Se descubre en un preoperatorio por un TTPa alargado.",
                                                        "ic": ""
                                                },
                                                {
                                                        "k": "Angioedema hereditario",
                                                        "v": "el XII se activa de más. Hinchazón de cara, labios y garganta.",
                                                        "ic": ""
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F07",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.4,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX",
                                "X",
                                "XI",
                                "XII",
                                "XIII"
                        ]
                },
                "personajes": [
                        {
                                "id": "fXIII",
                                "img": "A15",
                                "nombre": "Factor XIII · Estabilizador de la fibrina",
                                "desc": "El que grapa la fibrina",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito",
                                                        "v": "el coágulo se deshace. Sangrado del cordón, mala cicatrización; TP y TTPa normales.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Déficit adquirido",
                                                        "v": "se gasta (cirugía, CID) o lo bloquean anticuerpos. Sangrados horas después.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR XIII · EL ESTABILIZADOR",
                        "x": 0.4,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F07",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX",
                                "X",
                                "XI",
                                "XII",
                                "XIII"
                        ]
                },
                "personajes": [
                        {
                                "id": "fXIII",
                                "img": "A15",
                                "nombre": "Factor XIII · Estabilizador de la fibrina",
                                "desc": "El que grapa la fibrina",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito",
                                                        "v": "el coágulo se deshace. Sangrado del cordón, mala cicatrización; TP y TTPa normales.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Déficit adquirido",
                                                        "v": "se gasta (cirugía, CID) o lo bloquean anticuerpos. Sangrados horas después.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.28,
                                "y": 0.3,
                                "scale": 1.2,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "red",
                                "img": "A02",
                                "nombre": "Red de fibrina",
                                "desc": "La red que el XIII grapa",
                                "x": 0.58,
                                "y": 0.3,
                                "scale": 1.2,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F07",
                "overlay": null,
                "mapa": {
                        "factores": [
                                "I",
                                "II",
                                "III",
                                "IV",
                                "V",
                                "VII",
                                "VIII",
                                "IX",
                                "X",
                                "XI",
                                "XII",
                                "XIII"
                        ]
                },
                "personajes": [
                        {
                                "id": "fXIII",
                                "img": "A15",
                                "nombre": "Factor XIII · Estabilizador de la fibrina",
                                "desc": "El que grapa la fibrina",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito",
                                                        "v": "el coágulo se deshace. Sangrado del cordón, mala cicatrización; TP y TTPa normales.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Déficit adquirido",
                                                        "v": "se gasta (cirugía, CID) o lo bloquean anticuerpos. Sangrados horas después.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "🩸 sangrado = falta o no funciona · 🧱 trombosis = sobra o no se apaga"
                                },
                                "x": 0.4,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F09",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "gold"
                },
                "personajes": [
                        {
                                "id": "plasmina",
                                "img": "A21",
                                "nombre": "Plasmina",
                                "desc": "Corta la fibrina: fibrinólisis",
                                "x": 0.3,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": false
                        },
                        {
                                "id": "dimeroD",
                                "img": "A27",
                                "nombre": "Dímero D",
                                "desc": "Resto de la fibrina; se mide en sangre",
                                "x": 0.7,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": false
                        }
                ]
        },
        {
                "fondo": "F09",
                "overlay": null,
                "decorado": "equilibrio",
                "personajes": []
        },
        {
                "fondo": "F09",
                "overlay": null,
                "decorado": "final",
                "burst": {
                        "x": 0.5,
                        "y": 0.35,
                        "tipo": "gold"
                },
                "personajes": []
        }
]
    }
  ]
};
