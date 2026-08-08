// =====================================================================
//  💌  AQUÍ PUEDES MODIFICAR TODOS LOS TEXTOS DE LA PÁGINA
// =====================================================================
//  Cambia lo que quieras dentro de las comillas. No borres las comillas
//  ni las comas. Después de guardar, la página se actualiza sola.
// =====================================================================

export const content = {
  // --- Nombre de la homenajeada ---
  nombre: "Laura Arias",

  // --- Texto que dice Pedro Almodóvar invitándola a picar la carta ---
  invitacion: "¡Laura, cariño! Acércate... pícale a esa carta. Tiene algo que alguien quiso decirte.",

  // --- Botón para abrir la carta ---
  botonCarta: "Picarle a la carta",

  // --- LA CARTA (este es tu mensaje principal, cámbialo a tu gusto) ---
  carta: {
    saludo: "Querida mamá, Laura Arias:",
    parrafos: [
      "Hoy es tu día y quiero que sepas lo muchísimo que te quiero. Eres una gran madre, una mujer extraordinaria y una profesionista admirable.",
      "Me llena de orgullo ser tu hijo. Gracias por todo lo que has hecho por mí, por tu amor incondicional, por tu ejemplo y por enseñarme tanto sobre la vida.",
      "Que este cumpleaños esté lleno de color, música y alegría, como una buena película de Almodóvar. Te lo mereces todo y más.",
    ],
    despedida: "Te quiero con todo mi corazón. ¡Feliz cumpleaños!",
    firma: "Con todo mi cariño, tu hijo.",
  },

  // --- Botón para revelar el regalo (cupón) al terminar la carta ---
  botonRegalo: "Abrir mi regalo 🎁",

  // --- SECCIÓN DEL CUPÓN ---
  cupon: {
    titulo: "Tu regalo: el perfume que tú elijas",
    subtitulo:
      "Elige el perfume que más te guste en cualquiera de estas tiendas. Yo me encargo de la cuenta.",
    codigo: "LAURA-CUMPLE",
    nota: "Muéstrame este cupón y escoge tu perfume favorito. Sin límites, sin excusas.",
  },

  // --- TIENDAS donde puede elegir el perfume ---
  //  Puedes agregar o quitar tiendas libremente.
  tiendas: [
    "Sephora",
    "El Palacio de Hierro",
    "Liverpool",
    "Douglas",
    "Ulta Beauty",
    "The Perfume Shop",
    "Perfumería Julia",
    "Macy's",
    "Nordstrom",
    "Sabina",
    "Prixz",
    "Amazon",
    "Dior Boutique",
    "Chanel Boutique",
    "Guerlain",
    "Jo Malone London",
    "Yves Saint Laurent Beauté",
    "Carolina Herrera",
    "Paco Rabanne",
    "Lancôme",
  ],

  // --- CANCIÓN (tema de Almodóvar) ---
  //  Por defecto: "Volver" (de la película Volver de Almodóvar).
  //  Para cambiar la canción: abre el video de YouTube que quieras,
  //  copia el código que aparece después de "watch?v=" y pégalo aquí.
  //  Ej: youtube.com/watch?v=ABC123  ->  youtubeId: "ABC123"
  cancion: {
    titulo: "Volver",
    artista: "Estrella Morente · película «Volver» de Almodóvar",
    youtubeId: "aH5NAml-NIU",
  },
}
