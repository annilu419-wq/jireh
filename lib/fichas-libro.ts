// Ficha de cada libro: de qué trata, qué encontrarás (en el orden del libro) y para qué leerlo.
// Primer grupo: los 8 libros con guía. Los demás muestran la frase corta de lib/biblia.ts
// hasta que tengan su ficha. Cada punto debe poder comprobarse en el texto del libro.

export interface FichaLibro {
  trata: string;
  encontraras: { texto: string; cita: string }[];
  paraQue: string;
}

export const FICHAS_LIBRO: Record<string, FichaLibro> = {
  genesis: {
    trata: 'Los comienzos: cómo empieza el mundo, cómo las personas se alejan de Dios y cómo él hace una promesa a una familia.',
    encontraras: [
      { texto: 'La creación del mundo y del ser humano', cita: 'cap. 1-2' },
      { texto: 'La primera desobediencia, y la historia de Caín y Abel', cita: 'cap. 3-4' },
      { texto: 'Noé y el diluvio', cita: 'cap. 6-9' },
      { texto: 'La torre de Babel', cita: 'cap. 11' },
      { texto: 'La promesa a Abraham y el nacimiento de Isaac', cita: 'cap. 12-22' },
      { texto: 'Jacob y sus doce hijos', cita: 'cap. 25-36' },
      { texto: 'José: vendido por sus hermanos y después gobernante en Egipto', cita: 'cap. 37-50' },
    ],
    paraQue: 'Para entender de dónde viene todo y las promesas que explican el resto de la Biblia.',
  },
  salmos: {
    trata: 'El cancionero de la Biblia: 150 oraciones y poemas para la alegría, el miedo, la culpa y la esperanza. Muchos se atribuyen a David.',
    encontraras: [
      { texto: 'Dos caminos para vivir: la puerta de entrada al libro', cita: 'Salmo 1' },
      { texto: 'Preguntas honestas cuando Dios parece lejos', cita: 'Salmos 13 y 22' },
      { texto: '«Jehová es mi pastor»: confianza en los días difíciles', cita: 'Salmo 23' },
      { texto: 'Una oración de arrepentimiento', cita: 'Salmo 51' },
      { texto: 'Gratitud por el perdón y el cuidado de Dios', cita: 'Salmo 103' },
      { texto: 'El amor por la Palabra de Dios, en el capítulo más largo', cita: 'Salmo 119' },
      { texto: 'Un cierre lleno de alabanza', cita: 'Salmo 150' },
    ],
    paraQue: 'Para cuando no sabes cómo orar: aquí encuentras palabras para lo que sientes.',
  },
  proverbios: {
    trata: 'Sabiduría práctica para la vida diaria, en frases cortas. Muchas se atribuyen al rey Salomón.',
    encontraras: [
      { texto: 'El punto de partida: el respeto a Dios es el principio de la sabiduría', cita: 'cap. 1' },
      { texto: 'Consejos de un padre a su hijo', cita: 'cap. 1-7' },
      { texto: 'La sabiduría habla como si fuera una persona', cita: 'cap. 8-9' },
      { texto: 'El poder de las palabras y el cuidado al hablar', cita: 'cap. 10-18' },
      { texto: 'Trabajo, pereza, dinero y amistad', cita: 'cap. 10-29' },
      { texto: 'El retrato de una mujer admirable', cita: 'cap. 31' },
    ],
    paraQue: 'Para tomar mejores decisiones hoy. Un capítulo al día alcanza para un mes.',
  },
  mateo: {
    trata: 'La vida de Jesús presentado como el Rey prometido, conectando su historia con el Antiguo Testamento.',
    encontraras: [
      { texto: 'Su familia, su nacimiento y la visita de los sabios', cita: 'cap. 1-2' },
      { texto: 'Su bautismo y las tentaciones en el desierto', cita: 'cap. 3-4' },
      { texto: 'El Sermón del monte', cita: 'cap. 5-7' },
      { texto: 'Milagros y parábolas sobre el reino', cita: 'cap. 8-13' },
      { texto: 'El anuncio de su propia muerte', cita: 'cap. 16-17' },
      { texto: 'La última cena, el arresto y la crucifixión', cita: 'cap. 26-27' },
      { texto: 'La resurrección y el encargo a sus discípulos', cita: 'cap. 28' },
    ],
    paraQue: 'Para ver cómo Jesús cumple lo que el Antiguo Testamento venía anunciando.',
  },
  marcos: {
    trata: 'La vida de Jesús contada con ritmo rápido: lo que hizo, cómo sirvió y su camino hacia la cruz.',
    encontraras: [
      { texto: 'El bautismo de Jesús y el comienzo de su misión', cita: 'cap. 1' },
      { texto: 'Parábolas como la del sembrador', cita: 'cap. 4' },
      { texto: 'Milagros: calma la tormenta y alimenta a multitudes', cita: 'cap. 4-8' },
      { texto: 'Anuncia su muerte a sus discípulos', cita: 'cap. 8-10' },
      { texto: 'La entrada en Jerusalén', cita: 'cap. 11' },
      { texto: 'La última cena, el arresto y la crucifixión', cita: 'cap. 14-15' },
      { texto: 'La resurrección', cita: 'cap. 16' },
    ],
    paraQue: 'Para conocer a Jesús empezando por el evangelio más corto.',
  },
  lucas: {
    trata: 'La vida de Jesús con atención especial a los olvidados: los pobres, los enfermos y los rechazados.',
    encontraras: [
      { texto: 'El anuncio y el nacimiento de Jesús', cita: 'cap. 1-2' },
      { texto: 'Jesús a los doce años en el templo', cita: 'cap. 2' },
      { texto: 'El buen samaritano', cita: 'cap. 10' },
      { texto: 'La oveja perdida y el hijo pródigo', cita: 'cap. 15' },
      { texto: 'Zaqueo, el cobrador de impuestos', cita: 'cap. 19' },
      { texto: 'La última cena, el juicio y la crucifixión', cita: 'cap. 22-23' },
      { texto: 'La resurrección y el camino a Emaús', cita: 'cap. 24' },
    ],
    paraQue: 'Para descubrir cómo trata Jesús a quienes sienten que no encajan.',
  },
  juan: {
    trata: 'Quién es Jesús en profundidad: sus señales, sus conversaciones y la vida que ofrece.',
    encontraras: [
      { texto: '«En el principio era el Verbo»', cita: 'cap. 1' },
      { texto: 'La boda en Caná, su primera señal', cita: 'cap. 2' },
      { texto: 'Sus conversaciones con Nicodemo y con la mujer samaritana', cita: 'cap. 3-4' },
      { texto: 'Frases «Yo soy», como el pan de vida y el buen pastor', cita: 'cap. 6-15' },
      { texto: 'La resurrección de Lázaro', cita: 'cap. 11' },
      { texto: 'Jesús lava los pies a sus discípulos', cita: 'cap. 13' },
      { texto: 'La cruz, la resurrección y el perdón a Pedro', cita: 'cap. 18-21' },
    ],
    paraQue: 'Para quien quiere conocer a Jesús de cerca, conversación por conversación.',
  },
  hechos: {
    trata: 'Cómo empezó la iglesia y cómo el mensaje de Jesús viajó desde Jerusalén hasta Roma.',
    encontraras: [
      { texto: 'Jesús sube al cielo', cita: 'cap. 1' },
      { texto: 'El Espíritu Santo llega en Pentecostés', cita: 'cap. 2' },
      { texto: 'La vida de la primera comunidad', cita: 'cap. 2-6' },
      { texto: 'Esteban, el primero en morir por su fe', cita: 'cap. 7' },
      { texto: 'La transformación de Saulo (Pablo)', cita: 'cap. 9' },
      { texto: 'El mensaje llega a quienes no eran judíos', cita: 'cap. 10' },
      { texto: 'Los viajes de Pablo y su llegada a Roma', cita: 'cap. 13-28' },
    ],
    paraQue: 'Para saber qué pasó después de la resurrección y de dónde salen las cartas del Nuevo Testamento.',
  },
};
