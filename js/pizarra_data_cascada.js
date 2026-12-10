/**
 * PIZARRA_DATA_CASCADA.JS — La cascada de coagulación, versión 2 (en orden de activación)
 * pasos[i] se sincroniza con narracion[i]. Narración verbatim de los guiones del usuario.
 * XIV (proteína C): sin sprite. Cuando exista, usar imagenes/assets/A28_proteina_C.png en lugar de la señal STOP en CSS.
 */

window.PIZARRA_SAVE_KEY = "coag_v2";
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
  "A15": "imagenes/assets/A15_factorXIII.png"
},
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
  LISTA_FACTORES: [
  {
    "rom": "I",
    "nombre": "Fibrinógeno",
    "tachado": false
  },
  {
    "rom": "II",
    "nombre": "Protrombina",
    "tachado": false
  },
  {
    "rom": "III",
    "nombre": "Factor tisular",
    "tachado": false
  },
  {
    "rom": "IV",
    "nombre": "Calcio",
    "tachado": false
  },
  {
    "rom": "V",
    "nombre": "Proacelerina",
    "tachado": false
  },
  {
    "rom": "VI",
    "nombre": "No existe",
    "tachado": true
  },
  {
    "rom": "VII",
    "nombre": "Proconvertina",
    "tachado": false
  },
  {
    "rom": "VIII",
    "nombre": "Antihemofílico A",
    "tachado": false
  },
  {
    "rom": "IX",
    "nombre": "Christmas",
    "tachado": false
  },
  {
    "rom": "X",
    "nombre": "Stuart-Prower",
    "tachado": false
  },
  {
    "rom": "XI",
    "nombre": "Antecedente tromboplastínico",
    "tachado": false
  },
  {
    "rom": "XII",
    "nombre": "Hageman",
    "tachado": false
  },
  {
    "rom": "XIII",
    "nombre": "Estabilizador de la fibrina",
    "tachado": false
  }
],
  PATOLOGIAS_GRID: [
  {
    "rom": "I",
    "nombre": "Fibrinógeno",
    "ficha": {
      "items": [
        {
          "k": "Afibrinogenemia",
          "v": "por una mutación hereditaria no hay nada de fibrinógeno. Sin fibrina no hay coágulo, así que hay sangrados graves desde que se nace, como el del cordón umbilical.",
          "ic": "🩸"
        },
        {
          "k": "Disfibrinogenemia",
          "v": "sí hay fibrinógeno, pero sale defectuoso y teje mal la red. Puede dar sangrados, trombosis o nada.",
          "ic": "🩸🧱"
        },
        {
          "k": "CID (coagulación intravascular diseminada)",
          "v": "la coagulación se enciende en todo el cuerpo a la vez (infecciones graves, traumatismos, complicaciones del parto) y gasta el fibrinógeno. Hay trombos y hemorragias al mismo tiempo.",
          "ic": "🩸🧱"
        }
      ],
      "leyenda": "x"
    },
    "img": "A01",
    "nombre_chip": "Fibrinógeno",
    "tarjeta": "Factor I · Fibrinógeno"
  },
  {
    "rom": "II",
    "nombre": "Protrombina",
    "ficha": {
      "items": [
        {
          "k": "Déficit de protrombina",
          "v": "rarísimo y hereditario. Hay poca trombina, con hematomas y sangrados de nariz, encías y tras cirugías.",
          "ic": "🩸"
        },
        {
          "k": "Mutación G20210A",
          "v": "el hígado fabrica más protrombina de la normal y se coagula de más. Aumenta el riesgo de trombosis venosa y embolia pulmonar.",
          "ic": "🧱"
        },
        {
          "k": "Enfermedad hemorrágica del recién nacido",
          "v": "los bebés nacen con poca vitamina K y la protrombina no funciona bien. Por eso se les pone vitamina K al nacer.",
          "ic": "🩸"
        }
      ],
      "leyenda": "x"
    },
    "img": "A03",
    "nombre_chip": "Protrombina",
    "tarjeta": "Factor II · Protrombina"
  },
  {
    "rom": "III",
    "nombre": "Factor tisular",
    "ficha": {
      "nota": "no se conoce ningún déficit, porque sin él no se puede vivir. Sus problemas son por exceso.",
      "items": [
        {
          "k": "CID por sepsis",
          "v": "las bacterias hacen que aparezca factor tisular dentro de los vasos y la sangre coagula por todas partes.",
          "ic": "🩸🧱"
        },
        {
          "k": "Síndrome de Trousseau",
          "v": "muchos tumores fabrican factor tisular y provocan trombos de repetición.",
          "ic": "🧱"
        },
        {
          "k": "Infarto e ictus",
          "v": "las placas de grasa de las arterias están cargadas de factor tisular. Si una se rompe, se forma un trombo que tapa la arteria.",
          "ic": "🧱"
        }
      ],
      "leyenda": "x"
    },
    "img": "A05",
    "nombre_chip": "Factor tisular",
    "tarjeta": "Factor III · Factor tisular"
  },
  {
    "rom": "IV",
    "nombre": "Calcio",
    "ficha": {
      "items": [
        {
          "k": "Transfusión masiva",
          "v": "las bolsas de sangre llevan citrato, que secuestra el calcio. Si se ponen muchas seguidas, el calcio baja y el paciente sangra más.",
          "ic": "🩸"
        },
        {
          "k": "Hipocalcemia grave (por ejemplo, por hipoparatiroidismo)",
          "v": "antes de que falle la coagulación fallan los músculos y el corazón, con calambres y arritmias.",
          "ic": ""
        }
      ],
      "leyenda": "x"
    },
    "img": "A06",
    "nombre_chip": "Calcio",
    "tarjeta": "Factor IV · Calcio"
  },
  {
    "rom": "V",
    "nombre": "Proacelerina",
    "ficha": {
      "items": [
        {
          "k": "Factor V Leiden",
          "v": "una mutación impide que la proteína C lo apague. Es la causa hereditaria de trombosis más frecuente en Europa.",
          "ic": "🧱"
        },
        {
          "k": "Parahemofilia",
          "v": "falta factor V. Hay sangrados de nariz, encías, reglas abundantes y tras cirugías.",
          "ic": "🩸"
        },
        {
          "k": "Déficit combinado de V y VIII",
          "v": "falla la proteína que saca a los dos de la célula y bajan a la vez. Sangrados leves o moderados.",
          "ic": "🩸"
        }
      ],
      "leyenda": "x"
    },
    "img": "A07",
    "nombre_chip": "Proacelerina",
    "tarjeta": "Factor V · Proacelerina"
  },
  {
    "rom": "VI",
    "nombre": "No existe",
    "ficha": {
      "items": [
        {
          "k": "No existe",
          "v": "Se descubrió que era el factor V activado (Va) y se retiró de la lista. Un hueco vacío en la numeración."
        }
      ]
    },
    "img": "A08",
    "tachado": true,
    "nombre_chip": "No existe",
    "tarjeta": "Factor VI"
  },
  {
    "rom": "VII",
    "nombre": "Proconvertina",
    "ficha": {
      "items": [
        {
          "k": "Déficit congénito de VII",
          "v": "el más frecuente de los déficits raros. Va de sangrados de nariz y reglas abundantes hasta hemorragias cerebrales.",
          "ic": "🩸"
        },
        {
          "k": "Cirrosis",
          "v": "el hígado fabrica menos factores, y el VII, que es el que menos dura, es el primero que baja.",
          "ic": "🩸"
        },
        {
          "k": "Exceso de Sintrom",
          "v": "este fármaco bloquea la vitamina K. Si la dosis se pasa, hay hemorragias, y por eso se controla con un análisis llamado INR.",
          "ic": "🩸"
        }
      ],
      "leyenda": "x"
    },
    "img": "A09",
    "nombre_chip": "Proconvertina",
    "tarjeta": "Factor VII · Proconvertina"
  },
  {
    "rom": "VIII",
    "nombre": "Antihemofílico A",
    "ficha": {
      "items": [
        {
          "k": "Hemofilia A",
          "v": "hereditaria y ligada al cromosoma X, por eso casi siempre la tienen hombres. Da sangrados dentro de las articulaciones y los músculos.",
          "ic": "🩸"
        },
        {
          "k": "Enfermedad de von Willebrand",
          "v": "el trastorno hemorrágico hereditario más frecuente. Sin su guardaespaldas, el VIII se destruye antes y hay sangrados de nariz, encías y reglas abundantes.",
          "ic": "🩸"
        },
        {
          "k": "Hemofilia A adquirida",
          "v": "el cuerpo fabrica anticuerpos contra su propio VIII. Aparece en personas mayores o tras el parto, con grandes hematomas.",
          "ic": "🩸"
        }
      ],
      "leyenda": "x"
    },
    "img": "A10",
    "nombre_chip": "Antihemofílico A",
    "tarjeta": "Factor VIII · Antihemofílico A"
  },
  {
    "rom": "IX",
    "nombre": "Christmas",
    "ficha": {
      "items": [
        {
          "k": "Hemofilia B",
          "v": "hereditaria y ligada al cromosoma X, menos frecuente que la A pero con los mismos síntomas.",
          "ic": "🩸"
        },
        {
          "k": "Hemofilia B Leyden",
          "v": "una variante que mejora sola tras la pubertad, porque la testosterona hace que se fabrique más factor IX.",
          "ic": "🩸"
        },
        {
          "k": "Portadoras con síntomas",
          "v": "mujeres con un cromosoma X afectado que tienen el IX bajo y también sangran.",
          "ic": "🩸"
        }
      ],
      "leyenda": "x"
    },
    "img": "A11",
    "nombre_chip": "Christmas",
    "tarjeta": "Factor IX · Christmas"
  },
  {
    "rom": "X",
    "nombre": "Stuart-Prower",
    "ficha": {
      "items": [
        {
          "k": "Déficit congénito de X",
          "v": "muy raro y de los más graves, con sangrados en articulaciones y hemorragias cerebrales.",
          "ic": "🩸"
        },
        {
          "k": "Amiloidosis",
          "v": "unas fibras de proteína anormal atrapan al factor X y lo sacan de la sangre.",
          "ic": "🩸"
        },
        {
          "k": "Exceso de anticoagulantes anti-Xa (rivaroxabán, apixabán)",
          "v": "si se acumulan, dan hemorragias. Tienen un antídoto propio, el andexanet alfa.",
          "ic": "🩸"
        }
      ],
      "leyenda": "x"
    },
    "img": "A12",
    "nombre_chip": "Stuart-Prower",
    "tarjeta": "Factor X · Stuart-Prower"
  },
  {
    "rom": "XI",
    "nombre": "Antecedente tromboplastínico",
    "ficha": {
      "items": [
        {
          "k": "Hemofilia C",
          "v": "hereditaria pero no ligada al sexo. Sangra sobre todo tras cirugías y extracciones de dientes.",
          "ic": "🩸"
        },
        {
          "k": "Factor XI elevado",
          "v": "tener mucho aumenta el riesgo de trombosis venosa e ictus.",
          "ic": "🧱"
        }
      ],
      "leyenda": "x"
    },
    "img": "A13",
    "nombre_chip": "Antecedente tromboplastínico",
    "tarjeta": "Factor XI · Antecedente tromboplastínico"
  },
  {
    "rom": "XII",
    "nombre": "Hageman",
    "ficha": {
      "items": [
        {
          "k": "Déficit de XII",
          "v": "no da sangrados. Se descubre por casualidad en un análisis antes de una operación.",
          "ic": ""
        },
        {
          "k": "Angioedema hereditario por factor XII",
          "v": "el XII se activa de más y causa hinchazón de cara, labios y garganta.",
          "ic": ""
        }
      ],
      "leyenda": "x"
    },
    "img": "A14",
    "nombre_chip": "Hageman",
    "tarjeta": "Factor XII · Hageman"
  },
  {
    "rom": "XIII",
    "nombre": "Estabilizador de la fibrina",
    "ficha": {
      "items": [
        {
          "k": "Déficit congénito de XIII",
          "v": "la fibrina no se grapa y el coágulo se deshace. Sangra el cordón umbilical, cicatriza mal y puede haber hemorragias cerebrales. Los análisis habituales salen normales.",
          "ic": "🩸"
        },
        {
          "k": "Déficit adquirido de XIII",
          "v": "se gasta en cirugías grandes o en una CID. Aparecen sangrados horas después de que la herida parecía cerrada.",
          "ic": "🩸"
        }
      ],
      "leyenda": "x"
    },
    "img": "A15",
    "nombre_chip": "Estabilizador de la fibrina",
    "tarjeta": "Factor XIII · Estabilizador de la fibrina"
  },
  {
    "rom": "XIV",
    "nombre": "Proteína C",
    "ficha": {
      "items": [
        {
          "k": "Déficit de proteína C",
          "v": "el freno no funciona y la sangre coagula de más. Da trombosis venosas en personas jóvenes.",
          "ic": "🧱"
        },
        {
          "k": "Púrpura fulminante del recién nacido",
          "v": "cuando falta del todo, se forman trombos en la piel desde los primeros días de vida. Es muy grave.",
          "ic": "🧱"
        },
        {
          "k": "Necrosis de la piel por Sintrom",
          "v": "al empezar el tratamiento, la proteína C baja antes que los factores de la coagulación y se forman trombos en la piel.",
          "ic": "🧱"
        }
      ],
      "leyenda": "x"
    },
    "stop": true,
    "nombre_chip": "Proteína C",
    "tarjeta": "Factor XIV · Proteína C"
  }
],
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
  },
  {
    "rom": "XIV",
    "nombre": "Proteína C",
    "via": "Freno de la cascada",
    "que": "Apaga la cascada: desactiva al Va y al VIIIa."
  }
],

  ESTACIONES: [
    {
      id: 'recorrido',
      numero: '1',
      fila: 1,
      fondo: 'F01',
      faseNombre: 'Recorrido Completo',
      titulo: "La cascada de coagulación",
      narracion: [
        // S00
        "Me he tomado la licencia de explicar algunas cosas alrededor de los factores de coagulación, pero nada más, porque ya que puedo hacerlo interactivo es mucho más divertido y así aprendo más. Aún así la información pedida en el trabajo está toda.",
        // S01
        "Imaginemos que nos cortamos con un folio. Un corte pequeñito, pero ya hemos roto un vaso sanguíneo, y por ahí se nos escapa la sangre.",
        "Para pararlo, el cuerpo pone en marcha la hemostasia: el conjunto de procesos que detienen una hemorragia. Tiene cuatro fases: la vasoconstricción, la hemostasia primaria, la hemostasia secundaria o coagulación y la fibrinólisis.",
        "Primero, el vaso se estrecha para que salga menos sangre. Después llegan las plaquetas, se pegan a la herida y forman un tapón plaquetario. Pero ese tapón es frágil, como tapar una fuga con un chicle.",
        // S02
        "Y aquí entran los protagonistas de hoy: los factores de coagulación. Son proteínas del plasma (casi todas) que convierten ese chicle en algo resistente.",
        "Hay 13 diferentes. Son los siguientes.",
        "Casi todos se fabrican en el hígado y circulan dormidos, como zimógenos, para no coagular sin motivo. Cuando se activan se les añade una \"a\": el X activado es el Xa.",
        "Pero no los vamos a ver por su número, sino en el orden en el que se van despertando. Porque la coagulación es una cascada: cada factor activado despierta al siguiente, como fichas de dominó que caen una detrás de otra, y en cada paso se fabrica más que en el anterior.",
        // S03
        "Bueno, para saber dónde trabaja cada uno, nos basta un mapa con tres zonas: la vía extrínseca, que arranca con algo de fuera de la sangre, la vía intrínseca, que arranca con algo de dentro, y la vía común, donde las dos se juntan para fabricar la fibrina. Y todo ocurre sobre la superficie de las plaquetas activadas, en la herida.",
        "Y la cascada tiene tres momentos: el arranque, en el que se fabrica un poquito de trombina, la amplificación, en la que esa trombina enciende todo lo demás, y el remate, en el que se teje y se grapa la red.",
        // S04
        "Todo empieza en la herida. El factor III o factor tisular (tromboplastina tisular) es una glucoproteína de membrana: no flota en la sangre, está pegada a las células de fuera de los vasos, como los fibroblastos. Es decir, la alarma escondida detrás de la pared.",
        "Este es el arranque de la vía extrínseca. Cuando el vaso se rompe, la sangre lo toca, se une al factor VII y juntos activan al X (y un poco al IX).",
        // S05
        "Su pareja es el siguiente en despertar. El factor VII o proconvertina (factor estable) es una glucoproteína del hígado que depende de la vitamina K. Es una enzima, y la que menos dura en sangre: unas 4-6 horas.",
        "Este interviene en la vía extrínseca. Se une al factor tisular de la herida y juntos activan al X.",
        // S06
        "Pero para que estos factores trabajen juntos hace falta pegamento. El factor IV es el calcio (Ca²⁺), el único factor que no es una proteína: es un ion. No se fabrica: viene de la dieta y se guarda en los huesos.",
        "Este interviene en casi todos los pasos de las tres vías. Hace de velcro: pega los factores que dependen de la vitamina K a la membrana de las plaquetas para que trabajen juntos. Por eso los tubos de coagulación llevan citrato, que lo secuestra.",
        // S07
        "Con el calcio pegándolo todo, el factor tisular y el VII despiertan al factor X. El factor X o factor Stuart-Prower es una glucoproteína del hígado que depende de la vitamina K. Es una enzima y se llama así por los dos primeros pacientes, Rufus Stuart y Audrey Prower.",
        "Este interviene al inicio de la vía común, justo donde se juntan las dos vías. El Xa, con el V, forma la protrombinasa. Por ser el cruce de caminos, fármacos como el rivaroxabán van a por él.",
        // S08
        "Pero el Xa solo es muy lento, así que necesita un ayudante. El factor V o proacelerina (factor lábil) es una glucoproteína del hígado, y las plaquetas también guardan un poco. No es una enzima: es un cofactor, un ayudante que no corta nada pero hace que la enzima trabaje miles de veces más rápido.",
        "Este interviene en la vía común. Activado por la trombina, se junta con el Xa, que es el factor X ya activado, y forman la protrombinasa, la máquina que fabrica trombina.",
        // S09
        "¿Y el factor VI? No existe. Se descubrió que era el factor V activado (Va) y se retiró de la lista. Un hueco vacío en la numeración.",
        // S10
        "Y la protrombinasa va directa a por el siguiente. El factor II o protrombina es una glucoproteína del hígado que depende de la vitamina K. Es la forma dormida de una enzima, la trombina: la jefa de toda la coagulación.",
        "Este interviene en la vía común. El factor X, ya activado, la despierta sobre las plaquetas y la convierte en trombina. Y la trombina se pone a mandar: corta el fibrinógeno, activa a los factores V, VIII, XI y XIII y activa a más plaquetas.",
        "Pero en este arranque solo sale un poquito de trombina. No basta para cerrar la herida, pero sí para encender la siguiente parte.",
        // S11
        "Ahora toca la vía intrínseca, la que sube el volumen. Su arranque clásico es el factor XII. El factor XII o factor Hageman es una glucoproteína del hígado. Es una enzima, sin vitamina K, y se llama así por John Hageman, un paciente al que le faltaba y que no sangraba nada.",
        "Este es el arranque de la vía intrínseca. Se activa solo al tocar superficies con carga negativa, como el cristal de un tubo (activación por contacto), y activa al XI. Por eso importa mucho en el laboratorio y casi nada para cerrar una herida.",
        // S12
        "Dentro del cuerpo, quien de verdad lo despierta es la trombina del arranque. El factor XI o antecedente tromboplastínico del plasma es una glucoproteína del hígado. Es una enzima, pero no depende de la vitamina K.",
        "Este interviene en la vía intrínseca. Lo activan el XIIa y, sobre todo dentro del cuerpo, la trombina, y él activa al IX. Es decir, un amplificador: sube el volumen cuando la coagulación ya ha empezado.",
        // S13
        "El factor IX o factor Christmas es una glucoproteína del hígado que depende de la vitamina K. Es una enzima, y lleva el nombre de Stephen Christmas, el primer paciente al que le faltaba.",
        "Este interviene en la vía intrínseca. Lo activa el XIa (y también el factor tisular con el VII), y junto al VIII activa al X.",
        // S14
        "Y como el Xa, el IXa también necesita su ayudante. El factor VIII o factor antihemofílico A es una glucoproteína grande que fabrican sobre todo las células de las paredes de los vasos (el endotelio), no los hepatocitos. Es un cofactor, y viaja protegido por el factor de von Willebrand, que lo lleva como un guardaespaldas.",
        "Este interviene en la vía intrínseca. Activado por la trombina, ayuda al IXa, que es el factor IX ya activado, a activar al X sobre las plaquetas (la tenasa).",
        "Y aquí se cierra el círculo: la tenasa fabrica muchísimo Xa, el Xa con el V fabrica muchísima trombina, y esa trombina activa todavía más factores. Es la explosión de trombina, y ahora sí hay de sobra para cerrar la herida.",
        // S15
        "Con tanta trombina, por fin le llega el turno al primero de la lista, que es justo el último en actuar. El factor I o fibrinógeno es una glucoproteína soluble y muy grande que fabrica el hígado, y es el factor que más abunda en la sangre. Es decir, los ladrillos del coágulo.",
        "Este interviene al final de la vía común. La trombina lo corta y lo convierte en fibrina, unos hilos insolubles que forman la red del coágulo. Y antes ya ha trabajado en la hemostasia primaria, haciendo de puente entre plaqueta y plaqueta para formar el tapón.",
        // S16
        "Pero una red de hilos sueltos se deshace, así que falta grapar. El factor XIII o factor estabilizador de la fibrina es una enzima distinta a las demás, una transglutaminasa: no corta, sino que grapa. Circula por el plasma y las plaquetas también lo llevan.",
        "Este interviene en el último paso. La trombina lo activa y él une los hilos de fibrina entre sí para que el coágulo sea firme y no se deshaga.",
        // S17
        "Y por último, alguien tiene que parar la cascada. El factor XIV o proteína C (también llamada autoprotrombina II-A) es una glucoproteína del hígado que depende de la vitamina K, pero no ayuda a coagular, sino todo lo contrario: es el freno.",
        "Este interviene apagando la cascada. La trombina, unida a la pared sana del vaso, la activa, y la proteína C activada, con la ayuda de la proteína S, desactiva al Va y al VIIIa. Así el coágulo se queda en la herida y no se extiende por todo el vaso.",
        // S18
        "En resumen: el factor tisular y el VII arrancan, el X y el V fabrican un poco de trombina, la trombina enciende al XI, al IX y al VIII, que fabrican mucho más X activado, y la explosión de trombina convierte el fibrinógeno en fibrina, que el XIII grapa. Y la proteína C lo apaga cuando ya está.",
        // S19
        "Y si alguno de ellos falla, ¿qué pasa? Toca cada factor para ver sus enfermedades.",
        // S20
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
                                "id": "rojo",
                                "img": "P16",
                                "nombre": "Glóbulo rojo",
                                "desc": "Transporta oxígeno",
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
                "decorado": "lista_factores",
                "personajes": []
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
                        "y": 0.4,
                        "tipo": "gold"
                },
                "personajes": []
        },
        {
                "fondo": "F05",
                "overlay": null,
                "fondoAnim": "slide-up",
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
                        ],
                        "grande": true
                },
                "personajes": []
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
                                "X",
                                "XI",
                                "XII",
                                "XIII"
                        ],
                        "grande": true
                },
                "personajes": []
        },
        {
                "fondo": "F03",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "fIII",
                                "nombre": "Factor III · Factor tisular",
                                "desc": "La alarma escondida",
                                "ficha": {
                                        "nota": "no se conoce ningún déficit, porque sin él no se puede vivir. Sus problemas son por exceso.",
                                        "items": [
                                                {
                                                        "k": "CID por sepsis",
                                                        "v": "las bacterias hacen que aparezca factor tisular dentro de los vasos y la sangre coagula por todas partes.",
                                                        "ic": "🩸🧱"
                                                },
                                                {
                                                        "k": "Síndrome de Trousseau",
                                                        "v": "muchos tumores fabrican factor tisular y provocan trombos de repetición.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Infarto e ictus",
                                                        "v": "las placas de grasa de las arterias están cargadas de factor tisular. Si una se rompe, se forma un trombo que tapa la arteria.",
                                                        "ic": "🧱"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A05",
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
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
                "personajes": [
                        {
                                "id": "fIII",
                                "nombre": "Factor III · Factor tisular",
                                "desc": "La alarma escondida",
                                "ficha": {
                                        "nota": "no se conoce ningún déficit, porque sin él no se puede vivir. Sus problemas son por exceso.",
                                        "items": [
                                                {
                                                        "k": "CID por sepsis",
                                                        "v": "las bacterias hacen que aparezca factor tisular dentro de los vasos y la sangre coagula por todas partes.",
                                                        "ic": "🩸🧱"
                                                },
                                                {
                                                        "k": "Síndrome de Trousseau",
                                                        "v": "muchos tumores fabrican factor tisular y provocan trombos de repetición.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Infarto e ictus",
                                                        "v": "las placas de grasa de las arterias están cargadas de factor tisular. Si una se rompe, se forma un trombo que tapa la arteria.",
                                                        "ic": "🧱"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A05",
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
                "fondo": "F03",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "fVII",
                                "nombre": "Factor VII · Proconvertina",
                                "desc": "Compañero de la chispa",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito de VII",
                                                        "v": "el más frecuente de los déficits raros. Va de sangrados de nariz y reglas abundantes hasta hemorragias cerebrales.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Cirrosis",
                                                        "v": "el hígado fabrica menos factores, y el VII, que es el que menos dura, es el primero que baja.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Exceso de Sintrom",
                                                        "v": "este fármaco bloquea la vitamina K. Si la dosis se pasa, hay hemorragias, y por eso se controla con un análisis llamado INR.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A09",
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR VII · PROCONVERTINA",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F03",
                "overlay": null,
                "personajes": [
                        {
                                "id": "fVII",
                                "nombre": "Factor VII · Proconvertina",
                                "desc": "Compañero de la chispa",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito de VII",
                                                        "v": "el más frecuente de los déficits raros. Va de sangrados de nariz y reglas abundantes hasta hemorragias cerebrales.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Cirrosis",
                                                        "v": "el hígado fabrica menos factores, y el VII, que es el que menos dura, es el primero que baja.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Exceso de Sintrom",
                                                        "v": "este fármaco bloquea la vitamina K. Si la dosis se pasa, hay hemorragias, y por eso se controla con un análisis llamado INR.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A09",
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
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "fIV",
                                "nombre": "Factor IV · Calcio",
                                "desc": "Calcio: el velcro",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Transfusión masiva",
                                                        "v": "las bolsas de sangre llevan citrato, que secuestra el calcio. Si se ponen muchas seguidas, el calcio baja y el paciente sangra más.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hipocalcemia grave (por ejemplo, por hipoparatiroidismo)",
                                                        "v": "antes de que falle la coagulación fallan los músculos y el corazón, con calambres y arritmias.",
                                                        "ic": ""
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A06",
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.35,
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
                "personajes": [
                        {
                                "id": "fIV",
                                "nombre": "Factor IV · Calcio",
                                "desc": "Calcio: el velcro",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Transfusión masiva",
                                                        "v": "las bolsas de sangre llevan citrato, que secuestra el calcio. Si se ponen muchas seguidas, el calcio baja y el paciente sangra más.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hipocalcemia grave (por ejemplo, por hipoparatiroidismo)",
                                                        "v": "antes de que falle la coagulación fallan los músculos y el corazón, con calambres y arritmias.",
                                                        "ic": ""
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A06",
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
                                "id": "fX",
                                "nombre": "Factor X · Stuart-Prower",
                                "desc": "El cruce de caminos",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito de X",
                                                        "v": "muy raro y de los más graves, con sangrados en articulaciones y hemorragias cerebrales.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Amiloidosis",
                                                        "v": "unas fibras de proteína anormal atrapan al factor X y lo sacan de la sangre.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Exceso de anticoagulantes anti-Xa (rivaroxabán, apixabán)",
                                                        "v": "si se acumulan, dan hemorragias. Tienen un antídoto propio, el andexanet alfa.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A12",
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR X · STUART-PROWER",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F05",
                "overlay": null,
                "personajes": [
                        {
                                "id": "fX",
                                "nombre": "Factor X · Stuart-Prower",
                                "desc": "El cruce de caminos",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito de X",
                                                        "v": "muy raro y de los más graves, con sangrados en articulaciones y hemorragias cerebrales.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Amiloidosis",
                                                        "v": "unas fibras de proteína anormal atrapan al factor X y lo sacan de la sangre.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Exceso de anticoagulantes anti-Xa (rivaroxabán, apixabán)",
                                                        "v": "si se acumulan, dan hemorragias. Tienen un antídoto propio, el andexanet alfa.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A12",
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
                                "id": "fV",
                                "nombre": "Factor V · Proacelerina",
                                "desc": "Cofactor: el ayudante",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Factor V Leiden",
                                                        "v": "una mutación impide que la proteína C lo apague. Es la causa hereditaria de trombosis más frecuente en Europa.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Parahemofilia",
                                                        "v": "falta factor V. Hay sangrados de nariz, encías, reglas abundantes y tras cirugías.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Déficit combinado de V y VIII",
                                                        "v": "falla la proteína que saca a los dos de la célula y bajan a la vez. Sangrados leves o moderados.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A07",
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR V · PROACELERINA",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F05",
                "overlay": null,
                "personajes": [
                        {
                                "id": "fV",
                                "nombre": "Factor V · Proacelerina",
                                "desc": "Cofactor: el ayudante",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Factor V Leiden",
                                                        "v": "una mutación impide que la proteína C lo apague. Es la causa hereditaria de trombosis más frecuente en Europa.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Parahemofilia",
                                                        "v": "falta factor V. Hay sangrados de nariz, encías, reglas abundantes y tras cirugías.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Déficit combinado de V y VIII",
                                                        "v": "falla la proteína que saca a los dos de la célula y bajan a la vez. Sangrados leves o moderados.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A07",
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
                                "id": "fVI",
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
                                "img": "A08",
                                "x": 0.5,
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
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "fII",
                                "nombre": "Factor II · Protrombina",
                                "desc": "Forma dormida de la trombina",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit de protrombina",
                                                        "v": "rarísimo y hereditario. Hay poca trombina, con hematomas y sangrados de nariz, encías y tras cirugías.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Mutación G20210A",
                                                        "v": "el hígado fabrica más protrombina de la normal y se coagula de más. Aumenta el riesgo de trombosis venosa y embolia pulmonar.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Enfermedad hemorrágica del recién nacido",
                                                        "v": "los bebés nacen con poca vitamina K y la protrombina no funciona bien. Por eso se les pone vitamina K al nacer.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A03",
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR II · PROTROMBINA",
                        "x": 0.5,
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
                                "id": "fII",
                                "nombre": "Factor II · Protrombina",
                                "desc": "Forma dormida de la trombina",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit de protrombina",
                                                        "v": "rarísimo y hereditario. Hay poca trombina, con hematomas y sangrados de nariz, encías y tras cirugías.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Mutación G20210A",
                                                        "v": "el hígado fabrica más protrombina de la normal y se coagula de más. Aumenta el riesgo de trombosis venosa y embolia pulmonar.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Enfermedad hemorrágica del recién nacido",
                                                        "v": "los bebés nacen con poca vitamina K y la protrombina no funciona bien. Por eso se les pone vitamina K al nacer.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A03",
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
                                "x": 0.62,
                                "y": 0.28,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ]
        },
        {
                "fondo": "F07",
                "overlay": null,
                "personajes": [
                        {
                                "id": "trom",
                                "img": "A04",
                                "nombre": "Trombina (IIa)",
                                "desc": "La jefa de toda la coagulación",
                                "x": 0.62,
                                "y": 0.28,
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
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "fXII",
                                "nombre": "Factor XII · Hageman",
                                "desc": "Arranca la vía intrínseca",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit de XII",
                                                        "v": "no da sangrados. Se descubre por casualidad en un análisis antes de una operación.",
                                                        "ic": ""
                                                },
                                                {
                                                        "k": "Angioedema hereditario por factor XII",
                                                        "v": "el XII se activa de más y causa hinchazón de cara, labios y garganta.",
                                                        "ic": ""
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A14",
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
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
                "personajes": [
                        {
                                "id": "fXII",
                                "nombre": "Factor XII · Hageman",
                                "desc": "Arranca la vía intrínseca",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit de XII",
                                                        "v": "no da sangrados. Se descubre por casualidad en un análisis antes de una operación.",
                                                        "ic": ""
                                                },
                                                {
                                                        "k": "Angioedema hereditario por factor XII",
                                                        "v": "el XII se activa de más y causa hinchazón de cara, labios y garganta.",
                                                        "ic": ""
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A14",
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
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "fXI",
                                "nombre": "Factor XI · Antecedente tromboplastínico",
                                "desc": "El amplificador",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia C",
                                                        "v": "hereditaria pero no ligada al sexo. Sangra sobre todo tras cirugías y extracciones de dientes.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Factor XI elevado",
                                                        "v": "tener mucho aumenta el riesgo de trombosis venosa e ictus.",
                                                        "ic": "🧱"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A13",
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR XI · EL AMPLIFICADOR",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F06",
                "overlay": null,
                "personajes": [
                        {
                                "id": "fXI",
                                "nombre": "Factor XI · Antecedente tromboplastínico",
                                "desc": "El amplificador",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia C",
                                                        "v": "hereditaria pero no ligada al sexo. Sangra sobre todo tras cirugías y extracciones de dientes.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Factor XI elevado",
                                                        "v": "tener mucho aumenta el riesgo de trombosis venosa e ictus.",
                                                        "ic": "🧱"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A13",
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
                                "id": "fIX",
                                "nombre": "Factor IX · Christmas",
                                "desc": "Factor Christmas",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia B",
                                                        "v": "hereditaria y ligada al cromosoma X, menos frecuente que la A pero con los mismos síntomas.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hemofilia B Leyden",
                                                        "v": "una variante que mejora sola tras la pubertad, porque la testosterona hace que se fabrique más factor IX.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Portadoras con síntomas",
                                                        "v": "mujeres con un cromosoma X afectado que tienen el IX bajo y también sangran.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A11",
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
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
                "personajes": [
                        {
                                "id": "fIX",
                                "nombre": "Factor IX · Christmas",
                                "desc": "Factor Christmas",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia B",
                                                        "v": "hereditaria y ligada al cromosoma X, menos frecuente que la A pero con los mismos síntomas.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hemofilia B Leyden",
                                                        "v": "una variante que mejora sola tras la pubertad, porque la testosterona hace que se fabrique más factor IX.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Portadoras con síntomas",
                                                        "v": "mujeres con un cromosoma X afectado que tienen el IX bajo y también sangran.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A11",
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
                "fondo": "F03",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "fVIII",
                                "nombre": "Factor VIII · Antihemofílico A",
                                "desc": "Cofactor protegido por von Willebrand",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia A",
                                                        "v": "hereditaria y ligada al cromosoma X, por eso casi siempre la tienen hombres. Da sangrados dentro de las articulaciones y los músculos.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Enfermedad de von Willebrand",
                                                        "v": "el trastorno hemorrágico hereditario más frecuente. Sin su guardaespaldas, el VIII se destruye antes y hay sangrados de nariz, encías y reglas abundantes.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hemofilia A adquirida",
                                                        "v": "el cuerpo fabrica anticuerpos contra su propio VIII. Aparece en personas mayores o tras el parto, con grandes hematomas.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A10",
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR VIII · ANTIHEMOFÍLICO A",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F03",
                "overlay": null,
                "personajes": [
                        {
                                "id": "fVIII",
                                "nombre": "Factor VIII · Antihemofílico A",
                                "desc": "Cofactor protegido por von Willebrand",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia A",
                                                        "v": "hereditaria y ligada al cromosoma X, por eso casi siempre la tienen hombres. Da sangrados dentro de las articulaciones y los músculos.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Enfermedad de von Willebrand",
                                                        "v": "el trastorno hemorrágico hereditario más frecuente. Sin su guardaespaldas, el VIII se destruye antes y hay sangrados de nariz, encías y reglas abundantes.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hemofilia A adquirida",
                                                        "v": "el cuerpo fabrica anticuerpos contra su propio VIII. Aparece en personas mayores o tras el parto, con grandes hematomas.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A10",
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
                "fondo": "F03",
                "overlay": null,
                "personajes": [
                        {
                                "id": "fVIII",
                                "nombre": "Factor VIII · Antihemofílico A",
                                "desc": "Cofactor protegido por von Willebrand",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Hemofilia A",
                                                        "v": "hereditaria y ligada al cromosoma X, por eso casi siempre la tienen hombres. Da sangrados dentro de las articulaciones y los músculos.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Enfermedad de von Willebrand",
                                                        "v": "el trastorno hemorrágico hereditario más frecuente. Sin su guardaespaldas, el VIII se destruye antes y hay sangrados de nariz, encías y reglas abundantes.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Hemofilia A adquirida",
                                                        "v": "el cuerpo fabrica anticuerpos contra su propio VIII. Aparece en personas mayores o tras el parto, con grandes hematomas.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A10",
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
                "fondo": "F07",
                "overlay": null,
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "fI",
                                "nombre": "Factor I · Fibrinógeno",
                                "desc": "Los ladrillos del coágulo",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Afibrinogenemia",
                                                        "v": "por una mutación hereditaria no hay nada de fibrinógeno. Sin fibrina no hay coágulo, así que hay sangrados graves desde que se nace, como el del cordón umbilical.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Disfibrinogenemia",
                                                        "v": "sí hay fibrinógeno, pero sale defectuoso y teje mal la red. Puede dar sangrados, trombosis o nada.",
                                                        "ic": "🩸🧱"
                                                },
                                                {
                                                        "k": "CID (coagulación intravascular diseminada)",
                                                        "v": "la coagulación se enciende en todo el cuerpo a la vez (infecciones graves, traumatismos, complicaciones del parto) y gasta el fibrinógeno. Hay trombos y hemorragias al mismo tiempo.",
                                                        "ic": "🩸🧱"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A01",
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR I · FIBRINÓGENO",
                        "x": 0.5,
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
                                "id": "fI",
                                "nombre": "Factor I · Fibrinógeno",
                                "desc": "Los ladrillos del coágulo",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Afibrinogenemia",
                                                        "v": "por una mutación hereditaria no hay nada de fibrinógeno. Sin fibrina no hay coágulo, así que hay sangrados graves desde que se nace, como el del cordón umbilical.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Disfibrinogenemia",
                                                        "v": "sí hay fibrinógeno, pero sale defectuoso y teje mal la red. Puede dar sangrados, trombosis o nada.",
                                                        "ic": "🩸🧱"
                                                },
                                                {
                                                        "k": "CID (coagulación intravascular diseminada)",
                                                        "v": "la coagulación se enciende en todo el cuerpo a la vez (infecciones graves, traumatismos, complicaciones del parto) y gasta el fibrinógeno. Hay trombos y hemorragias al mismo tiempo.",
                                                        "ic": "🩸🧱"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A01",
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
                                "x": 0.62,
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
                "fondoAnim": "slide-up",
                "burst": {
                        "x": 0.5,
                        "y": 0.3,
                        "tipo": "spark"
                },
                "personajes": [
                        {
                                "id": "fXIII",
                                "nombre": "Factor XIII · Estabilizador de la fibrina",
                                "desc": "El que grapa la fibrina",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito de XIII",
                                                        "v": "la fibrina no se grapa y el coágulo se deshace. Sangra el cordón umbilical, cicatriza mal y puede haber hemorragias cerebrales. Los análisis habituales salen normales.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Déficit adquirido de XIII",
                                                        "v": "se gasta en cirugías grandes o en una CID. Aparecen sangrados horas después de que la herida parecía cerrada.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A15",
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR XIII · EL ESTABILIZADOR",
                        "x": 0.5,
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
                                "id": "fXIII",
                                "nombre": "Factor XIII · Estabilizador de la fibrina",
                                "desc": "El que grapa la fibrina",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit congénito de XIII",
                                                        "v": "la fibrina no se grapa y el coágulo se deshace. Sangra el cordón umbilical, cicatriza mal y puede haber hemorragias cerebrales. Los análisis habituales salen normales.",
                                                        "ic": "🩸"
                                                },
                                                {
                                                        "k": "Déficit adquirido de XIII",
                                                        "v": "se gasta en cirugías grandes o en una CID. Aparecen sangrados horas después de que la herida parecía cerrada.",
                                                        "ic": "🩸"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "img": "A15",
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
                                "x": 0.62,
                                "y": 0.3,
                                "scale": 1.2,
                                "entra": "pop",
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
                                "id": "fXIV",
                                "nombre": "Factor XIV · Proteína C",
                                "desc": "El freno de la cascada",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit de proteína C",
                                                        "v": "el freno no funciona y la sangre coagula de más. Da trombosis venosas en personas jóvenes.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Púrpura fulminante del recién nacido",
                                                        "v": "cuando falta del todo, se forman trombos en la piel desde los primeros días de vida. Es muy grave.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Necrosis de la piel por Sintrom",
                                                        "v": "al empezar el tratamiento, la proteína C baja antes que los factores de la coagulación y se forman trombos en la piel.",
                                                        "ic": "🧱"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "stop": true,
                                "x": 0.5,
                                "y": 0.3,
                                "scale": 1.35,
                                "entra": "pop",
                                "anim": "float",
                                "sinBadge": true
                        }
                ],
                "callout": {
                        "texto": "FACTOR XIV · PROTEÍNA C",
                        "x": 0.5,
                        "y": 0.49,
                        "flechaDir": "up",
                        "delay": 550
                }
        },
        {
                "fondo": "F05",
                "overlay": null,
                "personajes": [
                        {
                                "id": "fXIV",
                                "nombre": "Factor XIV · Proteína C",
                                "desc": "El freno de la cascada",
                                "ficha": {
                                        "items": [
                                                {
                                                        "k": "Déficit de proteína C",
                                                        "v": "el freno no funciona y la sangre coagula de más. Da trombosis venosas en personas jóvenes.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Púrpura fulminante del recién nacido",
                                                        "v": "cuando falta del todo, se forman trombos en la piel desde los primeros días de vida. Es muy grave.",
                                                        "ic": "🧱"
                                                },
                                                {
                                                        "k": "Necrosis de la piel por Sintrom",
                                                        "v": "al empezar el tratamiento, la proteína C baja antes que los factores de la coagulación y se forman trombos en la piel.",
                                                        "ic": "🧱"
                                                }
                                        ],
                                        "leyenda": "x"
                                },
                                "stop": true,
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
                "fondo": "F05",
                "overlay": null,
                "fondoAnim": "slide-up",
                "decorado": "cascada_diagrama",
                "personajes": []
        },
        {
                "fondo": "F07",
                "overlay": null,
                "fondoAnim": "slide-up",
                "decorado": "patologias",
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
