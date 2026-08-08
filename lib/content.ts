// =====================================================================
//  AQUI PUEDES MODIFICAR TODOS LOS TEXTOS DE LA PAGINA
// =====================================================================
//  Cambia lo que quieras dentro de las comillas. No borres las comillas
//  ni las comas. Al guardar, la pagina se actualiza sola.
// =====================================================================

export const content = {
  // --- HERO / PORTADA (primer pantallazo, estilo cartel de cine) ---
  hero: {
    etiqueta: "Una pelicula hecha con amor",
    tituloLinea1: "Feliz cumpleanos",
    tituloLinea2: "a la mejor mujer",
    subtitulo: "Una historia sobre una mujer extraordinaria.",
    boton: "Entrar a la pelicula",
  },

  // --- ACTO I: EL DIRECTOR ---
  director: {
    acto: "Acto I",
    caption: "Pedro — El director",
    // Lo que dice el director invitando a abrir la carta:
    invitacion: "Carino... hay una carta para ti. Yo que tu la abriria.",
    boton: "Abrir la carta",
  },

  // --- ACTO II: LA CARTA (el corazon emocional de la experiencia) ---
  carta: {
    acto: "Acto II",
    // Texto del sobre cerrado:
    sobre: "Para la mejor mujer",
    // Encabezado dentro de la carta:
    saludo: "Feliz cumpleanos",
    // Parrafos del mensaje (agrega o quita los que quieras):
    parrafos: [
      "Que alegria celebrar otro ano teniendote con nosotros y acompanandonos en nuestras vidas. Eres una persona tan completa, capaz de abarcarlo todo: desde chef profesional hasta medica, de abogada con maestria a experta en las artes; pero, por encima de todo, eres una gran madre y una gran esposa.",
      "Agradecemos profundamente que estes en nuestras vidas y deseamos que sigas con nosotros muchos, muchos anos mas. Sabemos que no existe un regalo capaz de expresar por completo todo el amor que te tenemos, pero al menos queriamos tener un detalle contigo y recordarte lo importante que eres para nosotros.",
      "Gracias por tu amor, tu entrega, tu ejemplo y por todo lo que representas en nuestra familia. Hoy celebramos tu vida, todo lo que eres y todo lo que significas para nosotros.",
    ],
    despedida: "Te amamos",
    posdata: "P.D. Todavia no termina la pelicula...",
    boton: "Descubrir tu regalo",
  },

  // --- EL REGALO FINAL: CUPON DEL PERFUME ---
  cupon: {
    acto: "El regalo final",
    titulo: "Vale por un perfume",
    lineaA: "El que tu elijas.",
    lineaB: "Donde tu quieras.",
    descripcion:
      "Sabemos que ningun regalo puede representar por completo cuanto te queremos, pero quisimos tener este detalle contigo para que elijas un perfume que te encante.",
    codigo: "FELIZ-CUMPLE",
    nota: "Con todo nuestro carino.",
    cierre: "Y en cualquier otra perfumeria que prefieras. Tu eliges.",
  },

  // --- TIENDAS (se muestran en marquesinas animadas) ---
  //  Agrega o quita tiendas libremente.
  tiendas: [
    "Sephora",
    "El Palacio de Hierro",
    "Liverpool",
    "Douglas",
    "Ulta Beauty",
    "Macy's",
    "Nordstrom",
    "Dior Boutique",
    "Chanel Boutique",
    "Guerlain",
    "Jo Malone London",
    "Carolina Herrera",
    "Lancome",
    "Yves Saint Laurent Beaute",
    "The Perfume Shop",
    "Sabina",
    "Perfumeria Julia",
    "Paco Rabanne",
    "Amazon",
    "Prada Beauty",
    "Jean Paul Gaultier",
    "Maison Francis Kurkdjian",
  ],

  // --- BANDA SONORA (tema del universo de Almodovar) ---
  //  Para cambiar la cancion: abre el video de YouTube que quieras,
  //  copia el codigo despues de "watch?v=" y pegalo en youtubeId.
  //  Ej: youtube.com/watch?v=ABC123  ->  youtubeId: "ABC123"
  cancion: {
    titulo: "Volver",
    artista: "Estrella Morente — pelicula «Volver» de Almodovar",
    youtubeId: "aH5NAml-NIU",
  },
}
