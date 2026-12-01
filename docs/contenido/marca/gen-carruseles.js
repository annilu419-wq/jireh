// Genera los HTML de los carruseles a partir de la plantilla carrusel-5-razones.html
const fs=require('fs');
const base=fs.readFileSync('carrusel-5-razones.html','utf8');
const cta='Lista de espera: link en mi perfil';
const sets={
 'carrusel-5-partes':[
  {t:'La Biblia en <em>5 partes</em>',p:'El mapa que nadie te dio. Guárdalo y desliza 👉'},
  {n:'1',t:'La <em>Ley</em>',p:'Génesis a Deuteronomio: el comienzo de todo y cómo nace el pueblo de Israel.'},
  {n:'2',t:'Los <em>Históricos</em>',p:'Josué a Ester: la tierra, los reyes, el exilio y el regreso.'},
  {n:'3',t:'Los <em>Poéticos</em>',p:'Job a Cantares: oraciones, canciones y sabiduría para la vida diaria.'},
  {n:'4',t:'Los <em>Profetas</em>',p:'Isaías a Malaquías: mensajes de Dios en momentos difíciles.'},
  {n:'5',t:'El <em>Nuevo Testamento</em>',p:'La vida de Jesús, la primera iglesia, las cartas y el Apocalipsis.'},
  {t:'Léela <em>en orden</em>',p:'Jireh te acompaña en 5 minutos al día. Sin culpa.',cta}],
 'carrusel-sin-culpa':[
  {t:'Cómo volver a la Biblia <em>sin culpa</em>',p:'Si dejaste de leer, esto es para ti. Desliza 👉'},
  {n:'1',t:'Fallar un día <em>no borra</em> lo leído',p:'Lo que ya entendiste sigue contigo.'},
  {n:'2',t:'Vuelve <em>donde quedaste</em>',p:'No hace falta empezar de cero ni ponerte al día en una noche.'},
  {n:'3',t:'Empieza <em>pequeño</em>',p:'Un capítulo hoy. Mañana, otro.'},
  {n:'4',t:'Elige un <em>momento fijo</em>',p:'Con el café, en el bus o antes de dormir. El que de verdad puedas cumplir.'},
  {n:'5',t:'5 minutos <em>valen</em>',p:'Es mejor leer poco y entenderlo que mucho y sin saber qué dice.'},
  {t:'Hoy puedes <em>volver</em>',p:'Jireh: la Biblia en orden, en 5 minutos al día.',cta}],
 'carrusel-genesis':[
  {t:'Génesis en <em>5 ideas</em>',p:'El primer libro, en menos de 2 minutos. Desliza 👉'},
  {n:'1',t:'Dios crea y lo llama <em>bueno</em>',p:'El mundo comienza con intención y cuidado. (Génesis 1)'},
  {n:'2',t:'Fallamos y Dios <em>nos busca</em>',p:'«¿Dónde estás tú?» es su pregunta después de la caída. (Génesis 3:9)'},
  {n:'3',t:'Un <em>nuevo comienzo</em>',p:'Con Noé, Dios juzga el mal y también salva. (Génesis 6-9)'},
  {n:'4',t:'Una <em>promesa</em>',p:'Dios llama a Abraham para bendecir a todas las familias de la tierra. (Génesis 12)'},
  {n:'5',t:'Del mal, <em>un bien</em>',p:'José perdona a sus hermanos: Dios usó lo que ellos hicieron para salvar vidas. (Génesis 50:20)'},
  {t:'Entiende <em>lo que lees</em>',p:'Jireh te explica la Biblia en orden, en 5 minutos al día.',cta}]
};
for(const [nombre,D] of Object.entries(sets)){
  const bloque='const D='+JSON.stringify(D)+';';
  fs.writeFileSync(nombre+'.html',base.replace(/const D=\[[\s\S]*?\n\];/,()=>bloque));
  console.log(nombre,'ok');
}
