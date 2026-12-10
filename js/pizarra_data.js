/**
 * PIZARRA_DATA.JS — La coagulación sanguínea: la obra de urgencia (C01–C16, 37 líneas)
 * Mismo motor que "El sistema inmunitario"; pasos[i] se sincroniza con narracion[i].
 */

window.PIZARRA_DATA = {
  ASSETS: {
    "F01": "imagenes/fondos/F01_portada.png",
    "F02": "imagenes/fondos/F02_nochebuena_cocina.png",
    "F03": "imagenes/fondos/F03_vaso_roto.png",
    "F04": "imagenes/fondos/F04_higado_fabrica.png",
    "F05": "imagenes/fondos/F05_cruce_vias.png",
    "F06": "imagenes/fondos/F06_laboratorio.png",
    "F07": "imagenes/fondos/F07_obra_coagulo.png",
    "F08": "imagenes/fondos/F08_ciudad_alarma_CID.png",
    "F09": "imagenes/fondos/F09_vaso_reparado.png",
    "P48": "imagenes/fondos/P48_vaso.png",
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
    "A16": "imagenes/assets/A16_von_willebrand.png"
},

  ESTACIONES: [
    {
      id: 'recorrido',
      numero: '1',
      fila: 1,
      fondo: 'F01',
      faseNombre: 'Recorrido Completo',
      titulo: 'Recorrido: La Coagulación Sanguínea',
      narracion: [
        // C01 El problema
        "Esta es nuestra <strong>sangre</strong>, circulando por miles de kilómetros de vasos. Y tiene que cumplir una condición bastante contradictoria: ser <strong>líquida siempre</strong>… excepto justo cuando no.",
        "Si coagula dentro del vaso, tenemos un <strong>trombo</strong>. Si no coagula cuando hay una herida, nos <strong>desangramos</strong>. El conjunto de mecanismos que mantiene este equilibrio se llama <strong>hemostasia</strong>: literalmente, \"parar la sangre\".",

        // C02 El accidente
        "Imaginemos que es <strong>Nochebuena</strong>, estás cortando jamón para quedar bien con la familia, y el cuchillo decide que tu dedo también es jamón.",
        "Acabas de romper un vaso sanguíneo: ha <strong>reventado una tubería en mitad de la autopista</strong>. El cuerpo pone en marcha una <strong>obra de urgencia</strong>: cerrar el grifo, poner un tapón, echar cemento y, al final, desmontar la obra.",

        // C03 Grifo y tapón
        "Primero, <strong>vasoconstricción</strong>: el vaso se estrecha para que salga menos sangre. No arregla nada, pero compra tiempo.",
        "Después llegan las <strong>plaquetas</strong>, que se pegan al colágeno de la pared rota gracias al <strong>factor de von Willebrand</strong>, una proteína que hace de <strong>velcro</strong>. Se activan, llaman a más plaquetas y forman el <strong>tapón plaquetario</strong>.",
        "Pero ese tapón es blando, como tapar una fuga con <strong>plastilina</strong>. Hace falta <strong>cemento</strong>. Y aquí entran los <strong>factores de coagulación</strong>.",

        // C04 El equipo
        "Los <strong>factores de coagulación</strong> son proteínas del plasma fabricadas casi todas en el <strong>hígado</strong>. Circulan <strong>inactivas</strong>, como un cuchillo dentro de su funda; cuando se activan se les añade una <strong>\"a\"</strong> (el X pasa a ser <strong>Xa</strong>).",
        "Se numeran del <strong>I al XIII</strong> por <strong>orden de descubrimiento</strong>, no de actuación. Y el <strong>factor VI no existe</strong>: resultó ser el factor V ya activado, así que quedó un asiento vacío que nadie se atreve a ocupar.",

        // C05 La cascada
        "Actúan en <strong>cascada</strong>: cada factor activado activa al siguiente. Y cada uno activa a cientos del siguiente: un <strong>esquema piramidal</strong>, pero legal y que además funciona. Es la <strong>amplificación</strong>.",
        "Se explica con <strong>dos vías de entrada</strong>, la <strong>extrínseca</strong> y la <strong>intrínseca</strong>, que desembocan en una <strong>vía común</strong> con un solo objetivo: fabricar <strong>fibrina</strong>, el cemento.",

        // C06 Vía extrínseca
        "Todo empieza con el <strong>factor III</strong> o <strong>factor tisular</strong>. No está en la sangre, sino en las células de fuera del vaso: es la <strong>alarma de incendios detrás del cristal</strong>. Solo la sangre lo toca cuando el vaso se rompe.",
        "Entonces se une al <strong>factor VII</strong> (proconvertina) y juntos forman la <strong>chispa</strong> que activa al <strong>factor X</strong>. El VII es el que menos dura en sangre, por eso es el primero en caer con el <strong>Sintrom</strong> o sin vitamina K.",

        // C07 El calcio
        "El <strong>factor IV</strong> es el <strong>calcio</strong>, y sale en todas las escenas: hace de <strong>pegamento</strong> entre los factores y la membrana de las plaquetas.",
        "Por eso los <strong>tubos de análisis</strong> de coagulación (tapón azul) llevan <strong>citrato</strong>, que secuestra el calcio: es quitarle las pilas a la cascada para que la sangre no coagule en el tubo.",

        // C08 Vía intrínseca
        "La <strong>vía intrínseca</strong> empieza con el <strong>factor XII</strong> (Hageman), que se activa al tocar superficies como el cristal. Curiosamente, quien no tiene XII <strong>no sangra más</strong>, y John Hageman, el paciente en el que se descubrió, murió de un trombo. Ironías de la medicina.",
        "El XII activa al <strong>factor XI</strong>, cuyo déficit es la <strong>hemofilia C</strong>: leve, pero da sangrados tras operaciones o extracciones dentales.",

        // C09 La pareja de las hemofilias
        "El XI activa al <strong>factor IX</strong> o <strong>factor Christmas</strong> (por Stephen Christmas, el primer paciente, no por la Navidad, aunque nos venga perfecto para el jamón).",
        "El IX se une al <strong>factor VIII</strong> y juntos forman la <strong>tenasa</strong>, una máquina que activa el factor X a toda velocidad. El VIII viaja escoltado por el <strong>von Willebrand</strong>.",
        "Sin VIII tenemos la <strong>hemofilia A</strong> y sin IX la <strong>hemofilia B</strong>. Sus genes están en el <strong>cromosoma X</strong>, así que la sufren casi siempre <strong>hombres</strong> y las mujeres son <strong>portadoras</strong>.",
        "La llamaron <strong>\"la enfermedad real\"</strong> porque la <strong>reina Victoria</strong> era portadora y la repartió por las casas reales de Europa, incluida la española. En 2009 el ADN de los <strong>Romanov</strong> confirmó que era hemofilia B.",

        // C10 Vía común
        "Las dos vías se juntan en el <strong>factor X</strong> (Stuart-Prower): el <strong>cruce de autopistas</strong>. El Xa se une al <strong>factor V</strong> (proacelerina) y forman la <strong>protrombinasa</strong>.",
        "El factor V tiene su patología estrella: el <strong>factor V Leiden</strong>, una mutación que impide apagarlo. La persona coagula de más y tiene riesgo de <strong>trombosis</strong>. Es la trombofilia hereditaria más frecuente en Europa.",

        // C11 La jefa de obra
        "La protrombinasa convierte el <strong>factor II</strong> (protrombina) en <strong>trombina</strong>, la <strong>jefa de obra</strong>: fabrica fibrina, activa plaquetas y despierta a los factores V, VIII, XI y XIII. La compañera de grupo que hace su parte y además despierta a los demás.",
        "Si hay demasiada protrombina, como en la mutación <strong>G20210A</strong>, aumenta el riesgo de <strong>trombosis</strong>.",

        // C12 El cemento
        "La trombina corta el <strong>factor I</strong> (fibrinógeno) y lo convierte en <strong>fibrina</strong>, que forma una <strong>red</strong> que atrapa plaquetas y glóbulos rojos: el <strong>coágulo</strong>. Su falta se llama <strong>afibrinogenemia</strong>.",
        "Por último, el <strong>factor XIII</strong> <strong>suelda</strong> la red con enlaces fuertes: pasar de un andamio atado con celo a uno soldado.",
        "Sin XIII el coágulo se deshace y aparecen <strong>sangrados tardíos</strong>, pero los análisis de rutina salen <strong>normales</strong>. El análisis dice \"todo bien\" mientras el paciente sigue sangrando.",

        // C13 Giro de guion
        "Las dos vías separadas explican lo que pasa <strong>en un tubo de ensayo</strong>, no tanto en el cuerpo. Hoy se usa el <strong>modelo celular</strong>: la coagulación ocurre sobre las células en tres fases, <strong>iniciación</strong>, <strong>amplificación</strong> y <strong>propagación</strong>.",
        "El factor tisular enciende una <strong>chispa</strong> de trombina, esa trombina <strong>avisa a todos</strong>, y sobre las plaquetas se produce una <strong>explosión de trombina</strong>. Por eso la hemofilia sangra tanto: hay mechero, pero no hay gasolina.",

        // C14 La vitamina K
        "Los factores <strong>II, VII, IX y X</strong> necesitan <strong>vitamina K</strong> para funcionar. Truco: <strong>1972</strong> (diez, nueve, siete y dos).",
        "Por eso a los <strong>recién nacidos</strong> se les pone vitamina K al nacer, y por eso el <strong>Sintrom</strong> anticoagula: la bloquea. Dato: la warfarina empezó siendo <strong>veneno para ratas</strong>.",

        // C15 Frenos y desastres
        "Una obra sin control acabaría asfaltando la ciudad entera. Por eso hay <strong>frenos</strong>: la <strong>antitrombina</strong> y las <strong>proteínas C y S</strong>. Si fallan, aparecen las <strong>trombosis</strong>.",
        "Y si se rompen <strong>todas las alarmas a la vez</strong> (sepsis, grandes traumatismos), aparece la <strong>CID</strong>: se forman trombos por todo el cuerpo, se gastan los factores y el paciente acaba sangrando. Coagula y sangra a la vez.",

        // C16 Desmontar la obra y final
        "Cuando la herida cura, la <strong>plasmina</strong> corta la red de fibrina: es la <strong>fibrinólisis</strong>. Uno de los trocitos, el <strong>dímero D</strong>, se mide en sangre para buscar trombos.",
        "Y así, de un corte de jamón, hemos pasado por el <strong>tapón</strong>, la <strong>cascada</strong>, los <strong>frenos</strong> y la <strong>fibrinólisis</strong>: un sistema que decide en segundos entre desangrarse o trombosarse, y acierta casi siempre.",
        "Con esto acabamos el proceso de la coagulación. <strong>Muchas gracias.</strong>",
      ],

      pasos: [
        {
                "fondo": "P48",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.28,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "rojo",
                                "img": "P16",
                                "nombre": "Glóbulo rojo",
                                "desc": "Transporta oxígeno",
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "GLÓBULO ROJO",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "P48",
                "overlay": null,
                "decorado": "equilibrio",
                "personajes": [
                        {
                                "id": "rojo",
                                "img": "P16",
                                "nombre": "Glóbulo rojo",
                                "desc": "Transporta oxígeno",
                                "x": 0.5,
                                "y": 0.2,
                                "scale": 1.0,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F02",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.4,
                        "tipo": "gold"
                },
                "personajes": []
        },
        {
                "fondo": "F03",
                "overlay": null,
                "shakeStage": true,
                "burst": {
                        "x": 0.7,
                        "y": 0.4,
                        "tipo": "spark"
                },
                "personajes": []
        },
        {
                "fondo": "F03",
                "overlay": null,
                "personajes": []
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
                                "id": "plaq",
                                "img": "P17",
                                "nombre": "Plaquetas",
                                "desc": "Forman el primer tapón",
                                "x": 0.32,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "vw",
                                "img": "A16",
                                "nombre": "Factor de von Willebrand",
                                "desc": "El velcro entre plaqueta y pared",
                                "x": 0.68,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "PLAQUETAS Y VON WILLEBRAND",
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
                        "y": 0.28,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "plaq",
                                "img": "P17",
                                "nombre": "Plaquetas",
                                "desc": "Forman el primer tapón",
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "TAPÓN PLAQUETARIO",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F04",
                "overlay": null,
                "fondoAnim": "slide-up",
                "personajes": []
        },
        {
                "fondo": "F04",
                "overlay": null,
                "burst": {
                        "x": 0.5,
                        "y": 0.28,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "f6",
                                "img": "A08",
                                "nombre": "Factor VI",
                                "desc": "No existe: era el V activado",
                                "ficha": {
                                        "que": "No existe: era el V activado",
                                        "donde": "—",
                                        "patologia": "—"
                                },
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR VI (NO EXISTE)",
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
                "burst": {
                        "x": 0.5,
                        "y": 0.4,
                        "tipo": "spark"
                },
                "personajes": []
        },
        {
                "fondo": "F05",
                "overlay": null,
                "decorado": "vias_coagulacion",
                "personajes": []
        },
        {
                "fondo": "F03",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.28,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "f3",
                                "img": "A05",
                                "nombre": "Factor III · Factor tisular",
                                "desc": "La alarma escondida fuera del vaso",
                                "ficha": {
                                        "que": "Se une al VII y arranca la coagulación",
                                        "donde": "Vía extrínseca (inicio)",
                                        "patologia": "Sin déficit conocido; su exceso en sangre provoca la CID"
                                },
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR III · FACTOR TISULAR",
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
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "f3",
                                "img": "A05",
                                "nombre": "Factor III · Factor tisular",
                                "desc": "La alarma escondida fuera del vaso",
                                "ficha": {
                                        "que": "Se une al VII y arranca la coagulación",
                                        "donde": "Vía extrínseca (inicio)",
                                        "patologia": "Sin déficit conocido; su exceso en sangre provoca la CID"
                                },
                                "x": 0.3,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "f7",
                                "img": "A09",
                                "nombre": "Factor VII · Proconvertina",
                                "desc": "Enciende la vía extrínseca",
                                "ficha": {
                                        "que": "Con el factor tisular, activa el X y el IX",
                                        "donde": "Vía extrínseca",
                                        "patologia": "Déficit de factor VII; es el primero en bajar con Sintrom"
                                },
                                "x": 0.68,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR VII",
                        "x": 0.68,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F06",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.28,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "f4",
                                "img": "A06",
                                "nombre": "Factor IV · Calcio",
                                "desc": "El pegamento de todas las escenas",
                                "ficha": {
                                        "que": "Pega los factores a la membrana de las plaquetas",
                                        "donde": "Todas las vías",
                                        "patologia": "Su falta (p. ej. transfusiones masivas) empeora la coagulación"
                                },
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR IV · CALCIO",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F06",
                "overlay": null,
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "f4",
                                "img": "A06",
                                "nombre": "Factor IV · Calcio",
                                "desc": "El pegamento de todas las escenas",
                                "ficha": {
                                        "que": "Pega los factores a la membrana de las plaquetas",
                                        "donde": "Todas las vías",
                                        "patologia": "Su falta (p. ej. transfusiones masivas) empeora la coagulación"
                                },
                                "x": 0.5,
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
                "burst": {
                        "x": 0.5,
                        "y": 0.28,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "f12",
                                "img": "A14",
                                "nombre": "Factor XII · Hageman",
                                "desc": "Se activa por contacto; su falta no hace sangrar",
                                "ficha": {
                                        "que": "Se activa por contacto y activa el XI",
                                        "donde": "Vía intrínseca (inicio)",
                                        "patologia": "Su déficit no produce sangrado"
                                },
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR XII · HAGEMAN",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F06",
                "overlay": null,
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "f12",
                                "img": "A14",
                                "nombre": "Factor XII · Hageman",
                                "desc": "Se activa por contacto; su falta no hace sangrar",
                                "ficha": {
                                        "que": "Se activa por contacto y activa el XI",
                                        "donde": "Vía intrínseca (inicio)",
                                        "patologia": "Su déficit no produce sangrado"
                                },
                                "x": 0.3,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "f11",
                                "img": "A13",
                                "nombre": "Factor XI",
                                "desc": "Su déficit es la hemofilia C",
                                "ficha": {
                                        "que": "Activa el IX",
                                        "donde": "Vía intrínseca",
                                        "patologia": "Hemofilia C (síndrome de Rosenthal)"
                                },
                                "x": 0.68,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR XI · HEMOFILIA C",
                        "x": 0.68,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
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
                                "id": "f9",
                                "img": "A11",
                                "nombre": "Factor IX · Christmas",
                                "desc": "Su déficit es la hemofilia B",
                                "ficha": {
                                        "que": "Con el VIII, activa el X",
                                        "donde": "Vía intrínseca",
                                        "patologia": "Hemofilia B"
                                },
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR IX · CHRISTMAS",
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
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "f9",
                                "img": "A11",
                                "nombre": "Factor IX · Christmas",
                                "desc": "Su déficit es la hemofilia B",
                                "ficha": {
                                        "que": "Con el VIII, activa el X",
                                        "donde": "Vía intrínseca",
                                        "patologia": "Hemofilia B"
                                },
                                "x": 0.32,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "f8",
                                "img": "A10",
                                "nombre": "Factor VIII · Antihemofílico A",
                                "desc": "Su déficit es la hemofilia A",
                                "ficha": {
                                        "que": "Ayuda al IXa a activar el X (tenasa)",
                                        "donde": "Vía intrínseca",
                                        "patologia": "Hemofilia A; baja en la enfermedad de von Willebrand"
                                },
                                "x": 0.68,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "TENASA: IX + VIII",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F04",
                "overlay": null,
                "personajes": [
                        {
                                "id": "f8",
                                "img": "A10",
                                "nombre": "Factor VIII · Antihemofílico A",
                                "desc": "Su déficit es la hemofilia A",
                                "ficha": {
                                        "que": "Ayuda al IXa a activar el X (tenasa)",
                                        "donde": "Vía intrínseca",
                                        "patologia": "Hemofilia A; baja en la enfermedad de von Willebrand"
                                },
                                "x": 0.32,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "f9",
                                "img": "A11",
                                "nombre": "Factor IX · Christmas",
                                "desc": "Su déficit es la hemofilia B",
                                "ficha": {
                                        "que": "Con el VIII, activa el X",
                                        "donde": "Vía intrínseca",
                                        "patologia": "Hemofilia B"
                                },
                                "x": 0.68,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "HEMOFILIA A (VIII) · HEMOFILIA B (IX)",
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
                        "y": 0.3,
                        "tipo": "gold"
                },
                "personajes": [
                        {
                                "id": "f9",
                                "img": "A11",
                                "nombre": "Factor IX · Christmas",
                                "desc": "Su déficit es la hemofilia B",
                                "ficha": {
                                        "que": "Con el VIII, activa el X",
                                        "donde": "Vía intrínseca",
                                        "patologia": "Hemofilia B"
                                },
                                "x": 0.32,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "f8",
                                "img": "A10",
                                "nombre": "Factor VIII · Antihemofílico A",
                                "desc": "Su déficit es la hemofilia A",
                                "ficha": {
                                        "que": "Ayuda al IXa a activar el X (tenasa)",
                                        "donde": "Vía intrínseca",
                                        "patologia": "Hemofilia A; baja en la enfermedad de von Willebrand"
                                },
                                "x": 0.68,
                                "y": 0.3,
                                "scale": 1.3,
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
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "f10",
                                "img": "A12",
                                "nombre": "Factor X · Stuart-Prower",
                                "desc": "Punto de encuentro de las dos vías",
                                "ficha": {
                                        "que": "Con el V, convierte la protrombina en trombina",
                                        "donde": "Vía común (unión de vías)",
                                        "patologia": "Déficit de factor X; diana del apixabán y rivaroxabán"
                                },
                                "x": 0.32,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "f5",
                                "img": "A07",
                                "nombre": "Factor V · Proacelerina",
                                "desc": "Acelera la protrombinasa",
                                "ficha": {
                                        "que": "Ayuda al Xa a fabricar trombina (protrombinasa)",
                                        "donde": "Vía común",
                                        "patologia": "Factor V Leiden (trombosis); déficit de V o parahemofilia"
                                },
                                "x": 0.68,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR X + FACTOR V",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F05",
                "overlay": null,
                "burst": {
                        "x": 0.5,
                        "y": 0.28,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "f5",
                                "img": "A07",
                                "nombre": "Factor V · Proacelerina",
                                "desc": "Acelera la protrombinasa",
                                "ficha": {
                                        "que": "Ayuda al Xa a fabricar trombina (protrombinasa)",
                                        "donde": "Vía común",
                                        "patologia": "Factor V Leiden (trombosis); déficit de V o parahemofilia"
                                },
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR V LEIDEN: TROMBOSIS",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F07",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.68,
                        "y": 0.28,
                        "tipo": "gold"
                },
                "personajes": [
                        {
                                "id": "f2",
                                "img": "A03",
                                "nombre": "Factor II · Protrombina",
                                "desc": "Precursor de la trombina",
                                "ficha": {
                                        "que": "Se convierte en trombina, la \"jefa de obra\"",
                                        "donde": "Vía común",
                                        "patologia": "Déficit congénito (muy raro); mutación G20210A (trombosis); baja sin vitamina K"
                                },
                                "x": 0.32,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "trom",
                                "img": "A04",
                                "nombre": "Trombina (factor IIa)",
                                "desc": "La jefa de obra",
                                "x": 0.68,
                                "y": 0.28,
                                "scale": 1.4,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "TROMBINA: LA JEFA DE OBRA",
                        "x": 0.68,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F07",
                "overlay": null,
                "personajes": [
                        {
                                "id": "f2",
                                "img": "A03",
                                "nombre": "Factor II · Protrombina",
                                "desc": "Precursor de la trombina",
                                "ficha": {
                                        "que": "Se convierte en trombina, la \"jefa de obra\"",
                                        "donde": "Vía común",
                                        "patologia": "Déficit congénito (muy raro); mutación G20210A (trombosis); baja sin vitamina K"
                                },
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.4,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "MUTACIÓN G20210A",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F07",
                "overlay": null,
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "f1",
                                "img": "A01",
                                "nombre": "Factor I · Fibrinógeno",
                                "desc": "Se convierte en fibrina",
                                "ficha": {
                                        "que": "La trombina lo convierte en fibrina, la red del coágulo",
                                        "donde": "Vía común (final)",
                                        "patologia": "Afibrinogenemia, hipo- y disfibrinogenemia; se gasta en la CID"
                                },
                                "x": 0.32,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "red",
                                "img": "A02",
                                "nombre": "Red de fibrina",
                                "desc": "La red que forma el coágulo",
                                "x": 0.68,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": "slideRight",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FIBRINÓGENO → FIBRINA",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F07",
                "overlay": null,
                "burst": {
                        "x": 0.7,
                        "y": 0.28,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "red",
                                "img": "A02",
                                "nombre": "Red de fibrina",
                                "desc": "La red que forma el coágulo",
                                "x": 0.3,
                                "y": 0.3,
                                "scale": 1.3,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "f13",
                                "img": "A15",
                                "nombre": "Factor XIII · Estabilizador",
                                "desc": "Suelda la red de fibrina",
                                "ficha": {
                                        "que": "Suelda la red de fibrina",
                                        "donde": "Vía común (final)",
                                        "patologia": "Déficit de XIII: sangrado tardío con análisis normales"
                                },
                                "x": 0.7,
                                "y": 0.28,
                                "scale": 1.4,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR XIII · EL SOLDADOR",
                        "x": 0.7,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F07",
                "overlay": null,
                "burst": {
                        "x": 0.5,
                        "y": 0.28,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "f13",
                                "img": "A15",
                                "nombre": "Factor XIII · Estabilizador",
                                "desc": "Suelda la red de fibrina",
                                "ficha": {
                                        "que": "Suelda la red de fibrina",
                                        "donde": "Vía común (final)",
                                        "patologia": "Déficit de XIII: sangrado tardío con análisis normales"
                                },
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "SANGRADOS TARDÍOS, ANÁLISIS NORMALES",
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
                "decorado": "fases_celular",
                "personajes": []
        },
        {
                "fondo": "F05",
                "overlay": null,
                "burst": {
                        "x": 0.5,
                        "y": 0.28,
                        "tipo": "gold"
                },
                "personajes": [
                        {
                                "id": "trom",
                                "img": "A04",
                                "nombre": "Trombina (factor IIa)",
                                "desc": "La jefa de obra",
                                "x": 0.5,
                                "y": 0.28,
                                "scale": 1.45,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "EXPLOSIÓN DE TROMBINA",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F04",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "f2",
                                "img": "A03",
                                "nombre": "Factor II · Protrombina",
                                "desc": "Precursor de la trombina",
                                "ficha": {
                                        "que": "Se convierte en trombina, la \"jefa de obra\"",
                                        "donde": "Vía común",
                                        "patologia": "Déficit congénito (muy raro); mutación G20210A (trombosis); baja sin vitamina K"
                                },
                                "x": 0.14,
                                "y": 0.32,
                                "scale": 1.1,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "f7",
                                "img": "A09",
                                "nombre": "Factor VII · Proconvertina",
                                "desc": "Enciende la vía extrínseca",
                                "ficha": {
                                        "que": "Con el factor tisular, activa el X y el IX",
                                        "donde": "Vía extrínseca",
                                        "patologia": "Déficit de factor VII; es el primero en bajar con Sintrom"
                                },
                                "x": 0.38,
                                "y": 0.32,
                                "scale": 1.1,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "f9",
                                "img": "A11",
                                "nombre": "Factor IX · Christmas",
                                "desc": "Su déficit es la hemofilia B",
                                "ficha": {
                                        "que": "Con el VIII, activa el X",
                                        "donde": "Vía intrínseca",
                                        "patologia": "Hemofilia B"
                                },
                                "x": 0.62,
                                "y": 0.32,
                                "scale": 1.1,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "f10",
                                "img": "A12",
                                "nombre": "Factor X · Stuart-Prower",
                                "desc": "Punto de encuentro de las dos vías",
                                "ficha": {
                                        "que": "Con el V, convierte la protrombina en trombina",
                                        "donde": "Vía común (unión de vías)",
                                        "patologia": "Déficit de factor X; diana del apixabán y rivaroxabán"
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
                "fondo": "F04",
                "overlay": null,
                "personajes": [
                        {
                                "id": "f2",
                                "img": "A03",
                                "nombre": "Factor II · Protrombina",
                                "desc": "Precursor de la trombina",
                                "ficha": {
                                        "que": "Se convierte en trombina, la \"jefa de obra\"",
                                        "donde": "Vía común",
                                        "patologia": "Déficit congénito (muy raro); mutación G20210A (trombosis); baja sin vitamina K"
                                },
                                "x": 0.14,
                                "y": 0.32,
                                "scale": 1.1,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "f7",
                                "img": "A09",
                                "nombre": "Factor VII · Proconvertina",
                                "desc": "Enciende la vía extrínseca",
                                "ficha": {
                                        "que": "Con el factor tisular, activa el X y el IX",
                                        "donde": "Vía extrínseca",
                                        "patologia": "Déficit de factor VII; es el primero en bajar con Sintrom"
                                },
                                "x": 0.38,
                                "y": 0.32,
                                "scale": 1.1,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "f9",
                                "img": "A11",
                                "nombre": "Factor IX · Christmas",
                                "desc": "Su déficit es la hemofilia B",
                                "ficha": {
                                        "que": "Con el VIII, activa el X",
                                        "donde": "Vía intrínseca",
                                        "patologia": "Hemofilia B"
                                },
                                "x": 0.62,
                                "y": 0.32,
                                "scale": 1.1,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        },
                        {
                                "id": "f10",
                                "img": "A12",
                                "nombre": "Factor X · Stuart-Prower",
                                "desc": "Punto de encuentro de las dos vías",
                                "ficha": {
                                        "que": "Con el V, convierte la protrombina en trombina",
                                        "donde": "Vía común (unión de vías)",
                                        "patologia": "Déficit de factor X; diana del apixabán y rivaroxabán"
                                },
                                "x": 0.86,
                                "y": 0.32,
                                "scale": 1.1,
                                "entra": null,
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F08",
                "overlay": null,
                "fondoAnim": "slide-up",
                "personajes": []
        },
        {
                "fondo": "F08",
                "overlay": null,
                "shakeStage": true,
                "burst": {
                        "x": 0.5,
                        "y": 0.4,
                        "tipo": "spark"
                },
                "personajes": []
        },
        {
                "fondo": "F09",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.4,
                        "tipo": "gold"
                },
                "personajes": []
        },
        {
                "fondo": "F09",
                "overlay": null,
                "burst": {
                        "x": 0.5,
                        "y": 0.4,
                        "tipo": "gold"
                },
                "personajes": []
        },
        {
                "fondo": "F09",
                "overlay": null,
                "decorado": "bibliografia",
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
