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

  // ── grupo 2: de Éxodo a Rut ──
  exodo: {
    trata: 'Cómo Dios saca a su pueblo de la esclavitud en Egipto y lo acompaña por el desierto.',
    encontraras: [
      { texto: 'La esclavitud en Egipto y el nacimiento de Moisés', cita: 'cap. 1-2' },
      { texto: 'La zarza que arde: Dios llama a Moisés', cita: 'cap. 3-4' },
      { texto: 'Las plagas y la primera Pascua', cita: 'cap. 7-12' },
      { texto: 'El cruce del mar', cita: 'cap. 14' },
      { texto: 'El maná y el agua en el desierto', cita: 'cap. 16-17' },
      { texto: 'Los Diez Mandamientos', cita: 'cap. 19-20' },
      { texto: 'El becerro de oro y el perdón', cita: 'cap. 32-34' },
      { texto: 'El tabernáculo, un lugar para la presencia de Dios', cita: 'cap. 35-40' },
    ],
    paraQue: 'Para ver a Dios como quien escucha el sufrimiento y libera.',
  },
  levitico: {
    trata: 'Las instrucciones para que el pueblo se acerque a Dios y viva de forma distinta. Es un libro de normas, y con contexto se entiende mucho mejor.',
    encontraras: [
      { texto: 'Las ofrendas y qué significaba cada una', cita: 'cap. 1-7' },
      { texto: 'Los primeros sacerdotes comienzan su servicio', cita: 'cap. 8-10' },
      { texto: 'Normas sobre lo puro y lo impuro: comida y salud', cita: 'cap. 11-15' },
      { texto: 'El Día de la Expiación, dedicado al perdón', cita: 'cap. 16' },
      { texto: '«Amarás a tu prójimo como a ti mismo»', cita: 'cap. 19' },
      { texto: 'Las fiestas del año', cita: 'cap. 23' },
      { texto: 'El jubileo: descanso para la tierra y libertad para las personas', cita: 'cap. 25' },
    ],
    paraQue: 'Para entender de dónde vienen ideas como el sacrificio y el perdón, que después se retoman al hablar de Jesús.',
  },
  numeros: {
    trata: 'Los años del pueblo en el desierto: sus quejas, sus dudas y la paciencia de Dios.',
    encontraras: [
      { texto: 'El conteo del pueblo antes de partir', cita: 'cap. 1-4' },
      { texto: 'Las quejas por el camino', cita: 'cap. 11' },
      { texto: 'Los doce espías y el miedo a entrar en la tierra', cita: 'cap. 13-14' },
      { texto: 'La rebelión de Coré', cita: 'cap. 16' },
      { texto: 'Moisés golpea la roca', cita: 'cap. 20' },
      { texto: 'La serpiente de bronce', cita: 'cap. 21' },
      { texto: 'Balaam y su asna que habla', cita: 'cap. 22-24' },
      { texto: 'Una nueva generación se prepara para entrar', cita: 'cap. 26-27' },
    ],
    paraQue: 'Para verte en las dudas de un pueblo que también se cansó, y descubrir que no fue abandonado.',
  },
  deuteronomio: {
    trata: 'Los discursos de despedida de Moisés: recuerda el camino y anima a la nueva generación a ser fiel.',
    encontraras: [
      { texto: 'Un repaso de lo vivido en el desierto', cita: 'cap. 1-4' },
      { texto: 'Los Diez Mandamientos, otra vez', cita: 'cap. 5' },
      { texto: '«Oye, Israel»: amar a Dios con todo el corazón', cita: 'cap. 6' },
      { texto: 'No olvidar a Dios cuando todo va bien', cita: 'cap. 8' },
      { texto: 'Leyes para vivir en comunidad y cuidar al vulnerable', cita: 'cap. 12-26' },
      { texto: '«Escoge pues la vida»', cita: 'cap. 30' },
      { texto: 'La muerte de Moisés', cita: 'cap. 34' },
    ],
    paraQue: 'Para recordar lo importante antes de empezar una etapa nueva.',
  },
  josue: {
    trata: 'El pueblo entra en la tierra prometida guiado por Josué, el sucesor de Moisés.',
    encontraras: [
      { texto: 'Dios anima a Josué a ser valiente', cita: 'cap. 1' },
      { texto: 'Rahab protege a los espías', cita: 'cap. 2' },
      { texto: 'El cruce del río Jordán', cita: 'cap. 3-4' },
      { texto: 'La caída de Jericó', cita: 'cap. 6' },
      { texto: 'La derrota en Hai y la falta de Acán', cita: 'cap. 7-8' },
      { texto: 'El reparto de la tierra', cita: 'cap. 13-21' },
      { texto: '«Yo y mi casa serviremos a Jehová»', cita: 'cap. 24' },
    ],
    paraQue: 'Para cuando tienes que dar un paso que te asusta.',
  },
  jueces: {
    trata: 'Una época desordenada: el pueblo se aleja de Dios, sufre, pide ayuda y Dios levanta a alguien que lo rescata. Luego se repite.',
    encontraras: [
      { texto: 'El ciclo que marca todo el libro', cita: 'cap. 2' },
      { texto: 'Débora, jueza y profetisa', cita: 'cap. 4-5' },
      { texto: 'Gedeón y sus trescientos hombres', cita: 'cap. 6-8' },
      { texto: 'Jefté y una promesa dolorosa', cita: 'cap. 11' },
      { texto: 'Sansón: su fuerza y sus errores', cita: 'cap. 13-16' },
      { texto: 'El desorden: «cada uno hacía lo recto delante de sus ojos»', cita: 'cap. 17-21' },
    ],
    paraQue: 'Para entender qué pasa cuando se repiten los mismos errores, y ver que Dios vuelve a responder.',
  },
  rut: {
    trata: 'Una historia corta de lealtad: una joven extranjera acompaña a su suegra y encuentra un nuevo comienzo.',
    encontraras: [
      { texto: 'Noemí pierde a su esposo y a sus hijos', cita: 'cap. 1' },
      { texto: 'La promesa de Rut: «Tu pueblo será mi pueblo»', cita: 'cap. 1' },
      { texto: 'Rut recoge espigas en los campos de Booz', cita: 'cap. 2' },
      { texto: 'Rut le pide protección a Booz', cita: 'cap. 3' },
      { texto: 'La boda y el nacimiento de Obed, abuelo de David', cita: 'cap. 4' },
    ],
    paraQue: 'Para quien atraviesa una pérdida y necesita ver un nuevo comienzo. Se lee en un rato.',
  },
};
