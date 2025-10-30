const personajes = {
  "afrodita": {
    caracteristicas: "Sin descripcion",
    padre: "zeus",
    madre: "dione",
    hijos: ["priapo"],
    pareja: "Ninguna"
  },
  "anfitrite": {
    caracteristicas: "Sin descripcion",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: [""],
    pareja: "poseidon"
  },
  "apolo": {
    caracteristicas: "Apolo es el dios de la luz, el sol, la profecia, la musica y la medicina, hijo de Zeus y Leto. Hermano gemelo de Artemisa. Patron de las artes y la adivinacion, dirige el coro de las Musas. Representa la armonia, la razon y la curacion",
    padre: "zeus",
    madre: "leto",
    hijos: [""],
    pareja: "Ninguna"
  },
  "ares": {
    caracteristicas: "Ares es el dios de la guerra brutal y la violencia, hijo de Zeus y Hera. Representa la furia sanguinaria del combate, en contraste con la estrategia militar de Atenea. Amante de Afrodita y padre de Eros, Fobos y Deimos",
    padre: "zeus",
    madre: "hera",
    hijos: [""],
    pareja: "Ninguna"
  },
  "artemisa": {
    caracteristicas: "Artemisa es la diosa de la caza, la luna, la naturaleza virgen y los animales salvajes, hija de Zeus y Leto. Hermana gemela de Apolo. Protectora de las jovenes y las parturientas. Diosa virgen que representa la independencia femenina",
    padre: "zeus",
    madre: "leto",
    hijos: [""],
    pareja: "Ninguna"
  },
  "asteria": {
    caracteristicas: "Asteria es una titanide hija de Ceo y Febe, hermana de Leto. Transformada en la isla de Delos o en codorniz para escapar de Zeus, representa las estrellas fugaces y los suenos profeticos. Madre de Hecate con Perses",
    padre: "ceo",
    madre: "febe",
    hijos: [""],
    pareja: "Ninguna"
  },
  "astreo": {
    caracteristicas: "Sin descripcion",
    padre: "crios",
    madre: "eurbia",
    hijos: [""],
    pareja: "Ninguna"
  },
  "atlas": {
    caracteristicas: "Sin descripcion",
    padre: "japeto",
    madre: "climene",
    hijos: [""],
    pareja: "Ninguna"
  },
  "caos": {
    caracteristicas: "Caos es un vacio infinito que existia antes de la creacion del universo, este representa tanto el estado inicial de desorden como la fuente potencial de toda la existencia, de este vacio emergieron entidades como Gea (la tierra)",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: ["gea", "nix", "eros", "erebo", "eter", "hemera"],
    pareja: "Ninguna"
  },
  "ceo": {
    caracteristicas: "Ceo es un titan hijo de Gea y Urano, cuyo nombre significa inteligencia o brillo. Se le asocia con el eje celestial y el poder de la mente que observa el orden del cosmos. Con su esposa Febe, engendro a Leto y Asteria, vinculando su linaje con la luz y la profecia",
    padre: "urano",
    madre: "gea",
    hijos: ["leto", "asteria"],
    pareja: "febe"
  },
  "ciclopes": {
    caracteristicas: "Sin descripcion",
    padre: "urano",
    madre: "gea",
    hijos: [""],
    pareja: "Ninguna"
  },
  "climene": {
    caracteristicas: "Sin descripcion",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: ["atlas", "prometeo", "epimeteo", "menecio"],
    pareja: "Ninguna"
  },
  "crios": {
    caracteristicas: "Crios es un titan hijo de Gea y Urano, menos conocido que sus hermanos, asociado con la constelacion y las estaciones del ano. Representa la fuerza del invierno y la orientacion del cielo hacia el sur. Con su esposa Euribia, fue padre de Perses, Palas y Astreo, vinculados a las estrellas y la guerra",
    padre: "urano",
    madre: "gea",
    hijos: ["astreo", "palas", "perses"],
    pareja: "eurbia"
  },
  "cronos": {
    caracteristicas: "Cronos es el mas joven de los titanes, hijo de Gea y Urano. Armado con una hoz dada por su madre, derroco y castro a su padre Urano, instaurando la era dorada de los titanes. Es el dios del tiempo destructivo y del destino. Fue esposo de Rea, con quien engendro a los principales dioses olimpicos",
    padre: "urano",
    madre: "gea",
    hijos: ["hestia", "demeter", "hera", "hades", "poseidon", "zeus"],
    pareja: "rea"
  },
  "demeter": {
    caracteristicas: "Demeter es la diosa de la agricultura, las cosechas y la fertilidad de la tierra, hija de Cronos y Rea. Madre de Persefone con Zeus. Su dolor por el rapto de su hija causa el invierno, y su alegria al recuperarla trae la primavera",
    padre: "cronos",
    madre: "rea",
    hijos: ["persefone"],
    pareja: "Ninguna"
  },
  "deucalion": {
    caracteristicas: "Deucalion es hijo del titan Prometeo y de Climene o Pandora (segun las versiones). Casado con Pirra, hija de Epimeteo y Pandora. Cuando Zeus envio el diluvio para destruir a la humanidad, Deucalion construyo un arca y sobrevivio junto a su esposa. Despues del diluvio, repoblaron la Tierra lanzando piedras que se transformaron en hombres y mujeres. Representa la perseverancia y la renovacion humana",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: [""],
    pareja: "Ninguna"
  },
  "dione": {
    caracteristicas: "Sin descripcion",
    padre: "oceano",
    madre: "tetis",
    hijos: ["afrodita"],
    pareja: "Ninguna"
  },
  "dioniso": {
    caracteristicas: "Dioniso es el dios del vino, la vid, el extasis y el teatro, hijo de Zeus y Semele. Es el ultimo de los doce dioses olimpicos. Representa la inspiracion divina, la locura sagrada y la union entre la naturaleza y el espiritu. Enseño a los hombres el cultivo de la vid y la celebracion del vino. Tambien simboliza la resurreccion y el ciclo vital de la naturaleza",
    padre: "zeus",
    madre: "semele",
    hijos: ["priapo"],
    pareja: "afrodita"
  },
  "eos": {
    caracteristicas: "Eos es la diosa de la Aurora, hija de los titanes Hiperion y Tea. Anuncia la llegada de su hermano Helios cada manana, tinendo el cielo de colores rosados y dorados. Representa el amanecer, la renovacion y los nuevos comienzos",
    padre: "hiperion",
    madre: "tia",
    hijos: [""],
    pareja: "Ninguna"
  },
  "epimeteo": {
    caracteristicas: "Sin descripcion",
    padre: "japeto",
    madre: "climene",
    hijos: [""],
    pareja: "Ninguna"
  },
  "erebo": {
    caracteristicas: "Erebo era un dios primordial griego de la oscuridad, personificacion de la penumbra que existio desde el comienzo de los tiempos, se dice que era hijo de Caos y esposo de Nix (la Noche). Junto a Nix, engendro a otros seres primordiales como Eter (la luz del cielo) y Hemera (el dia). Otros autores le atribuyen una descendencia mas numerosa, que incluye a Hipnos (sueno), Tanatos (muerte), y Caronte (el barquero del Inframundo)",
    padre: "caos",
    madre: "Desconocida",
    hijos: [""],
    pareja: "nix"
  },
  "eros": {
    caracteristicas: "Eros es el dios del amor, el deseo, la atraccion sexual y la fertilidad. Aunque la version mas popular es que es hijo de Afrodita y Ares, otras tradiciones lo consideran un dios primordial, hijo de Caos, o hijo de Gea y Urano",
    padre: "caos",
    madre: "Desconocida",
    hijos: [""],
    pareja: "Ninguna"
  },
  "eter": {
    caracteristicas: "Eter es el dios primordial de la luz superior y el aire puro que respiran los dioses. Hijo de Nix (la Noche) y Erebo (la Oscuridad), representa la claridad celestial que envuelve el mundo divino, en contraste con el aire oscuro que rodea a los mortales. Simboliza la pureza, la iluminacion y la energia vital del cosmos",
    padre: "caos",
    madre: "Desconocida",
    hijos: [""],
    pareja: "Ninguna"
  },
  "eurbia": {
    caracteristicas: "Sin descripcion",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: ["astreo", "palas", "perses"],
    pareja: "Ninguna"
  },
  "febe": {
    caracteristicas: "Febe es una titanide hija de Gea y Urano, asociada con la luz profetica y la sabiduria. Esposa de Ceo y madre de Leto y Asteria. Su nombre significa la brillante, y fue guardiana del oraculo delfico antes de que lo heredara su nieto Apolo",
    padre: "urano",
    madre: "gea",
    hijos: ["leto", "asteria"],
    pareja: "ceo"
  },
  "gea": {
    caracteristicas: "Gea hija de Caos es la diosa primordial y la personificacion de la Tierra, de su propio ser creo a Urano (el cielo) y a Ponto (el mar). Madre de los Titanes, Ciclopess, Gigantes y Hecatonquiros con Urano",
    padre: "caos",
    madre: "Desconocida",
    hijos: ["urano", "ponto", "tifon", "ourea", "oceano", "hiperion", "ceo", "crios", "japeto", "cronos", "tetis", "tia", "febe", "temis", "mnemosine", "rea", "ciclopes", "gigantes", "hecatonquiros"],
    pareja: "caos"
  },
  "gigantes": {
    caracteristicas: "Sin descripcion",
    padre: "urano",
    madre: "gea",
    hijos: [""],
    pareja: "Ninguna"
  },
  "hades": {
    caracteristicas: "Hades es el dios del Inframundo, hijo de Cronos y Rea. Gobierna el reino de los muertos junto a su esposa Persefone. Dios de las riquezas subterraneas y de la muerte. Participo en la guerra contra los Titanes y obtuvo el dominio del Inframundo",
    padre: "cronos",
    madre: "rea",
    hijos: [""],
    pareja: "persefone"
  },
  "hebe": {
    caracteristicas: "Hebe es la diosa de la juventud, hija de Zeus y Hera. Copa de los dioses en el Olimpo, sirviendo nectar y ambrosia. Representa la eterna juventud y la vitalidad. Se caso con Heracles despues de su apoteosis",
    padre: "zeus",
    madre: "hera",
    hijos: [""],
    pareja: "Ninguna"
  },
  "hecatonquiros": {
    caracteristicas: "Sin descripcion",
    padre: "urano",
    madre: "gea",
    hijos: [""],
    pareja: "Ninguna"
  },
  "hefesto": {
    caracteristicas: "Hefesto es el dios del fuego, la forja y los artesanos, hijo de Zeus y Hera. Maestro herrero que crea las armas y joyas de los dioses. Aunque cojo, es el mas talentoso de los artesanos. Esposo de Afrodita por orden de Zeus",
    padre: "zeus",
    madre: "hera",
    hijos: [""],
    pareja: "Ninguna"
  },
  "helios": {
    caracteristicas: "Helios es el dios del Sol, hijo de los titanes Hiperion y Tea. Conduce su carro dorado a traves del cielo cada dia, iluminando el mundo con su resplandor. Representa la luz solar, la verdad y la observacion de todo lo que ocurre en la Tierra",
    padre: "hiperion",
    madre: "tia",
    hijos: [""],
    pareja: "Ninguna"
  },
  "hemera": {
    caracteristicas: "Hemera es la diosa primordial del Dia, hija de Nix (la Noche) y Erebo (la Oscuridad), y hermana de Eter (la Luz). Cada amanecer, Hemera disipa las sombras de su madre y cubre la Tierra de claridad. Su ciclo diario junto a Nix simboliza la alternancia eterna entre la luz y la oscuridad",
    padre: "caos",
    madre: "Desconocida",
    hijos: [""],
    pareja: "Ninguna"
  },
  "hera": {
    caracteristicas: "Hera es la reina de los dioses olimpicos, hija de Cronos y Rea, esposa y hermana de Zeus. Diosa del matrimonio, la familia y el parto. Con Zeus engendro a Ares, Hebe y Hefesto. Conocida por su caracter celoso hacia las amantes de Zeus",
    padre: "cronos",
    madre: "rea",
    hijos: ["ares", "hebe", "hefesto"],
    pareja: "zeus"
  },
  "hermes": {
    caracteristicas: "Hermes es el dios mensajero, del comercio, los ladrones y los viajeros, hijo de Zeus y Maya. Patron de los pastores y guia de las almas al Inframundo. Inventor de la lira y el primer sacrificio. Representa la elocuencia y la movilidad",
    padre: "zeus",
    madre: "maia",
    hijos: [""],
    pareja: "Ninguna"
  },
  "hestia": {
    caracteristicas: "Hestia es la diosa del hogar, la familia y el fuego sagrado, hija de Cronos y Rea. Representa la estabilidad domestica y la paz familiar. Virgen eterna, renuncio a su trono olimpico en favor de Dionisio para mantener la armonia",
    padre: "cronos",
    madre: "rea",
    hijos: [""],
    pareja: "Ninguna"
  },
  "hiades": {
    caracteristicas: "Las Hiades son ninfas hijas de Atlas y Etra o de Pléyone, hermanas de las Pleyades. Tras la muerte de su hermano Hias, lloraron tanto que Zeus las convirtio en estrellas. Se las asocia con la lluvia y la fertilidad de la tierra. Representan el ciclo agricola y la renovacion de la naturaleza",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: [""],
    pareja: "Ninguna"
  },
  "hiperion": {
    caracteristicas: "Hiperion es un titan, hijo de Gea y Urano, asociado con la luz celestial y el resplandor del sol. Esposo de Tea, con quien engendro a Helios (el Sol), Selene (la Luna) y Eos (la Aurora). Representa la vision divina y la observacion desde las alturas, siendo uno de los pilares del cielo",
    padre: "urano",
    madre: "gea",
    hijos: ["helios", "selene", "eos"],
    pareja: "tia"
  },
  "hombres": {
    caracteristicas: "Los hombres fueron creados por Prometeo a partir del barro y animados con el fuego divino que el robo a los dioses. Inicialmente vivian en paz durante la Edad Dorada bajo Cronos, pero con el tiempo las sucesivas edades (de Plata, Bronce, Heroica y Hierro) trajeron corrupcion y sufrimiento. Representan la fragilidad, la creatividad y la condicion mortal del ser humano",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: [""],
    pareja: "Ninguna"
  },
  "horas": {
    caracteristicas: "Las Horas son diosas hijas de Zeus y Temis, que representan las estaciones del año y el orden natural. Custodian las puertas del Olimpo y regulan el ciclo de la naturaleza. Simbolizan el orden cosmico y el paso del tiempo",
    padre: "zeus",
    madre: "temis",
    hijos: [""],
    pareja: "Ninguna"
  },
  "ilitia": {
    caracteristicas: "Ilitia es la diosa del parto y los nacimientos, hija de Zeus y Hera. Protege a las mujeres durante el alumbramiento y personifica las contracciones del parto. En algunos mitos, Hera la retiene para impedir los nacimientos de los hijos de Zeus, como el de Heracles o Apolo y Artemisa",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: [""],
    pareja: "Ninguna"
  },
  "japeto": {
    caracteristicas: "Japeto es un titan hijo de Gea y Urano, relacionado con la mortalidad y el destino humano. Con su esposa Climene, fue padre de Atlas, Prometeo, Epimeteo y Menecio. Simboliza la inteligencia practica y el limite que separa a los dioses de los hombres",
    padre: "urano",
    madre: "gea",
    hijos: ["atlas", "prometeo", "epimeteo", "menecio"],
    pareja: "climene"
  },
  "leto": {
    caracteristicas: "Leto es una titanide hija de Ceo y Febe, madre de los gemelos Apolo y Artemisa con Zeus. Representa la maternidad protectora y la discrecion, ya que vago por el mundo buscando un lugar seguro para dar a luz, perseguida por los celos de Hera",
    padre: "ceo",
    madre: "febe",
    hijos: ["apolo", "artemisa"],
    pareja: "Ninguna"
  },
  "maia": {
    caracteristicas: "Sin descripcion",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: ["hermes"],
    pareja: "Ninguna"
  },
  "menecio": {
    caracteristicas: "Sin descripcion",
    padre: "japeto",
    madre: "climene",
    hijos: [""],
    pareja: "Ninguna"
  },
  "mnemosine": {
    caracteristicas: "Mnemosine es una titanide hija de Gea y Urano, diosa de la memoria y del recuerdo. Con Zeus engendro a las nueve musas, inspiradoras de las artes y las ciencias. Representa la conciencia del pasado y el poder del conocimiento recordado",
    padre: "urano",
    madre: "gea",
    hijos: ["musas"],
    pareja: "Ninguna"
  },
  "moiras": {
    caracteristicas: "Las Moiras son tres diosas hijas de Zeus y Temis, que controlan el destino de dioses y mortales. Cloto hila el hilo de la vida, Laquesis lo mide y Atropos lo corta. Representan el destino ineludible y el orden universal",
    padre: "zeus",
    madre: "Desconocida",
    hijos: [""],
    pareja: "Ninguna"
  },
  "musas": {
    caracteristicas: "Las Musas son nueve diosas hijas de Zeus y Mnemosine, inspiradoras de las artes, las ciencias y la literatura. Presiden el pensamiento creativo y el conocimiento. Representan las diferentes formas de expresion artistica y cientifica",
    padre: "zeus",
    madre: "mnemosine",
    hijos: [""],
    pareja: "Ninguna"
  },
  "nix": {
    caracteristicas: "Nix es la diosa primordial griega de la Noche, hija de Caos, y representa todas las cualidades de la oscuridad: la Paz, el Misterio, la Tranquilidad, y tambien el Miedo, junto a su esposo, Erebo (la oscuridad), dio a luz a divinidades primordiales como el dia (Hemera) y el aire (Eter), ademas de a otras figuras oscuras como Tanatos (la Muerte), Hipnos (el Sueno) y Nemeis (la Venganza)",
    padre: "caos",
    madre: "Desconocida",
    hijos: [""],
    pareja: "erebo"
  },
  "oceano": {
    caracteristicas: "Oceano es un titan hijo de Gea (la Tierra) y Urano (el Cielo), personificacion del gran rio que rodea el mundo. Representa todas las aguas que fluyen sobre la Tierra: mares, rios y manantiales. Con su esposa Tetis, engendro a todos los rios del mundo y a las tres mil oceanides, ninfas de las aguas",
    padre: "urano",
    madre: "gea",
    hijos: ["dione"],
    pareja: "tetis"
  },
  "ourea": {
    caracteristicas: "Sin descripcion",
    padre: "Desconocido",
    madre: "gea",
    hijos: [""],
    pareja: "Ninguna"
  },
  "palas": {
    caracteristicas: "Sin descripcion",
    padre: "crios",
    madre: "eurbia",
    hijos: [""],
    pareja: "Ninguna"
  },
  "pan": {
    caracteristicas: "Pan es el dios de los pastores, los rebanos, los campos y la fertilidad. Hijo de Hermes y una ninfa. Mitad hombre y mitad cabra, vive en los bosques y toca la flauta de caña (siringa). Representa la naturaleza salvaje, la sexualidad y el miedo repentino, del cual proviene la palabra panico",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: [""],
    pareja: "Ninguna"
  },
  "pandora": {
    caracteristicas: "Pandora fue la primera mujer creada por los dioses por orden de Zeus, moldeada por Hefesto y dotada de dones por los demas dioses. Hera le dio curiosidad, Atenea habilidad, y Afrodita belleza. Llevaba una jarra (mal llamada caja) que contenia todos los males del mundo, los cuales escaparon cuando la abrio, dejando solo la esperanza dentro. Representa la curiosidad humana y el origen del sufrimiento",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: [""],
    pareja: "Ninguna"
  },
  "persefone": {
    caracteristicas: "Persefone es la reina del Inframundo, hija de Zeus y Demeter. Secuestrada por Hades, pasa parte del año con el en el Inframundo (invierno) y parte con su madre en la tierra (primavera/verano). Representa el ciclo de la vida, muerte y renacimiento",
    padre: "zeus",
    madre: "demeter",
    hijos: [""],
    pareja: "hades"
  },
  "perses": {
    caracteristicas: "Sin descripcion",
    padre: "crios",
    madre: "eurbia",
    hijos: [""],
    pareja: "Ninguna"
  },
  "pirra": {
    caracteristicas: "Pirra es hija de Epimeteo y Pandora, esposa de Deucalion. Sobrevivio al diluvio junto a su esposo y juntos repoblaron la Tierra lanzando piedras que se transformaron en mujeres, mientras las de Deucalion se convertian en hombres. Representa la esperanza y la restauracion de la humanidad",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: [""],
    pareja: "Ninguna"
  },
  "pleyades": {
    caracteristicas: "Las Pleyades son siete ninfas hijas del titan Atlas y la oceánide Pléyone: Maya, Electra, Taigete, Alcione, Celeno, Estérope y Merope. Perseguidas por el cazador Orion, Zeus las transformo en un grupo de estrellas del cielo. Representan la belleza, la union familiar y la constelacion que guia a los navegantes",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: [""],
    pareja: "Ninguna"
  },
  "ponto": {
    caracteristicas: "Sin descripcion",
    padre: "Desconocido",
    madre: "gea",
    hijos: [""],
    pareja: "Ninguna"
  },
  "poseidon": {
    caracteristicas: "Poseidon es el dios del mar, los terremotos y los caballos, hijo de Cronos y Rea. Con su tridente controla las aguas y provoca tempestades. Participo en la guerra contra los Titanes y compitio con Atenea por el patronazgo de Atenas",
    padre: "cronos",
    madre: "rea",
    hijos: [""],
    pareja: "anfitrite"
  },
  "priapo": {
    caracteristicas: "Sin descripcion",
    padre: "dioniso",
    madre: "afrodita",
    hijos: [""],
    pareja: "Ninguna"
  },
  "prometeo": {
    caracteristicas: "Sin descripcion",
    padre: "japeto",
    madre: "climene",
    hijos: [""],
    pareja: "Ninguna"
  },
  "rea": {
    caracteristicas: "Rea es una titanide hija de Gea y Urano, esposa de Cronos y madre de los principales dioses olimpicos: Hestia, Demeter, Hera, Hades, Poseidon y Zeus. Es la diosa de la maternidad y la fertilidad, asociada con la continuidad y el ciclo natural de la vida",
    padre: "urano",
    madre: "gea",
    hijos: ["hestia", "demeter", "hera", "hades", "poseidon", "zeus"],
    pareja: "cronos"
  },
  "selene": {
    caracteristicas: "Selene es la diosa de la Luna, hija de los titanes Hiperion y Tea. Conduce su carro de plata a traves del cielo nocturno, iluminando la noche con su luz plateada. Representa la magia lunar, los ciclos y la feminidad",
    padre: "hiperion",
    madre: "tia",
    hijos: [""],
    pareja: "Ninguna"
  },
  "semele": {
    caracteristicas: "Semele fue una princesa mortal, hija de Cadmo y Harmonía, y amante de Zeus. Hera, celosa, la engaño para que pidiera ver a Zeus en todo su esplendor divino, lo que la fulmino. Zeus rescato al hijo que llevaba en su vientre, Dioniso, cosiendolo en su muslo hasta que naciera. Semele fue luego convertida en diosa bajo el nombre de Tione",
    padre: "Desconocido",
    madre: "Desconocida",
    hijos: ["dioniso"],
    pareja: "Ninguna"
  },
  "temis": {
    caracteristicas: "Temis es una titanide hija de Gea y Urano, diosa del orden divino, la justicia y la ley natural. Representa la armonia universal y la rectitud. Fue esposa de Zeus, con quien engendro a las Horas (las estaciones) y a las Moiras (las Parcas)",
    padre: "urano",
    madre: "gea",
    hijos: ["horas"],
    pareja: "Ninguna"
  },
  "tetis": {
    caracteristicas: "Tetis es una titanide hija de Gea y Urano, diosa del mar y de las aguas dulces. Esposa de Oceano, madre de los rios y las oceanides. Representa la fertilidad marina y el fluir constante de la vida",
    padre: "urano",
    madre: "gea",
    hijos: ["dione"],
    pareja: "oceano"
  },
  "tia": {
    caracteristicas: "Tea o Tia es una titanide hija de Gea y Urano, diosa de la vista y de la luz divina. Esposa de Hiperion y madre de Helios, Selene y Eos. Representa la claridad, la percepcion y la brillantez de los cuerpos celestes",
    padre: "urano",
    madre: "gea",
    hijos: ["helios", "selene", "eos"],
    pareja: "hiperion"
  },
  "tifon": {
    caracteristicas: "Sin descripcion",
    padre: "Desconocido",
    madre: "gea",
    hijos: [""],
    pareja: "Ninguna"
  },
  "urano": {
    caracteristicas: "Urano dios primordial del cielo, hijo y esposo de Gea (la Tierra), y el padre de la primera generacion de dioses, incluyendo a los Titanes, los Ciclopess y las Erinias. Temeroso de sus hijos, los encarceló en el Tartaro, hasta que su hijo Cronos lo castro y lo destrono",
    padre: "Desconocido",
    madre: "gea",
    hijos: ["oceano", "hiperion", "ceo", "crios", "japeto", "cronos", "tetis", "tia", "febe", "temis", "mnemosine", "rea", "ciclopes", "gigantes", "hecatonquiros"],
    pareja: "gea"
  },
  "zeus": {
    caracteristicas: "Zeus es el rey de los dioses olimpicos, hijo de Cronos y Rea. Derroco a su padre y a los Titanes, estableciendo el nuevo orden divino. Dios del cielo, el trueno y la justicia. Tuvo numerosos hijos con diferentes diosas y mortales",
    padre: "cronos",
    madre: "rea",
    hijos: ["ares", "hebe", "hefesto", "apolo", "artemisa", "hermes", "persefone", "musas", "horas", "moiras", "afrodita", "dioniso"],
    pareja: "hera"
  }
};
