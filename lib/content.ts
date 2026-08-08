// =====================================================================
//  AQUÍ PUEDES MODIFICAR TODOS LOS TEXTOS DE LA PÁGINA
// =====================================================================
//  Cambia lo que quieras dentro de las comillas. No borres las comillas
//  ni las comas. Al guardar, la página se actualiza sola.
// =====================================================================

export const content = {
  // --- HERO / PORTADA (primer pantallazo, estilo cartel de cine) ---
  hero: {
    etiqueta: "Una película hecha con amor",
    tituloLinea1: "Feliz cumpleaños",
    tituloLinea2: "a la mejor mujer",
    subtitulo: "Una historia sobre una mujer extraordinaria.",
    boton: "Entrar a la película",
  },

  // --- ACTO I: EL DIRECTOR ---
  director: {
    acto: "Acto I",
    caption: "Pedro — El director",
    // Lo que dice el director invitando a abrir la carta:
    invitacion: "Cariño... hay una carta para ti. Yo que tú la abriría.",
    boton: "Abrir la carta",
  },

  // --- ACTO II: LA CARTA (el corazón emocional de la experiencia) ---
  carta: {
    acto: "Acto II",
    // Texto del sobre cerrado:
    sobre: "Para la mejor mujer",
    // Encabezado dentro de la carta:
    saludo: "Feliz cumpleaños",
    // Párrafos del mensaje (agrega o quita los que quieras):
    parrafos: [
      "Qué alegría celebrar otro año teniéndote con nosotros y acompañándonos en nuestras vidas. Eres una persona tan completa, capaz de abarcarlo todo: desde chef profesional hasta médica, de abogada con maestría a experta en las artes; pero, por encima de todo, eres una gran madre y una gran esposa.",
      "Agradecemos profundamente que estés en nuestras vidas y deseamos que sigas con nosotros muchos, muchos años más. Sabemos que no existe un regalo capaz de expresar por completo todo el amor que te tenemos, pero al menos queríamos tener un detalle contigo y recordarte lo importante que eres para nosotros.",
      "Gracias por tu amor, tu entrega, tu ejemplo y por todo lo que representas en nuestra familia. Hoy celebramos tu vida, todo lo que eres y todo lo que significas para nosotros.",
    ],
    despedida: "Te amamos",
    posdata: "P.D. Todavía no termina la película...",
    boton: "Descubrir tu regalo",
  },

  // --- EL REGALO FINAL: CUPÓN DEL PERFUME ---
  cupon: {
    acto: "El regalo final",
    titulo: "Vale por un perfume",
    lineaA: "El que tú elijas.",
    lineaB: "Donde tú quieras.",
    descripcion:
      "Sabemos que ningún regalo puede representar por completo cuánto te queremos, pero quisimos tener este detalle contigo para que elijas un perfume que te encante.",
    codigo: "FELIZ-CUMPLE",
    nota: "Con todo nuestro cariño.",
    cierre: "Y en cualquier otra perfumería que prefieras. Tú eliges.",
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
    "Lancôme",
    "Yves Saint Laurent Beauté",
    "The Perfume Shop",
    "Sabina",
    "Perfumería Julia",
    "Paco Rabanne",
    "Amazon",
    "Prada Beauty",
    "Jean Paul Gaultier",
    "Maison Francis Kurkdjian",
  ],

  // --- BANDA SONORA (tema del universo de Almodóvar) ---
  //  Para cambiar la canción: abre el video de YouTube que quieras,
  //  copia el código después de "watch?v=" y pégalo en youtubeId.
  //  Ej: youtube.com/watch?v=ABC123  ->  youtubeId: "ABC123"
  cancion: {
    titulo: "Volver",
    artista: "Estrella Morente — película «Volver» de Almodóvar",
    youtubeId: "aH5NAml-NIU",
  },
}
