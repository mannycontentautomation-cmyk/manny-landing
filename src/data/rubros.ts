// Ideas de posteos por rubro (/ideas-de-posteos/[slug]/ y el generador).
// Escritas a mano. Voz: de vos, sin prometer ventas ni resultados.
export type Tipo = 'oficio' | 'producto' | 'persona' | 'pregunta' | 'fecha';
export const tipos: Record<Tipo, { n: string; q: string }> = {
  oficio: { n: 'Mostrar el oficio', q: 'Lo que hacés todos los días y nadie ve.' },
  producto: { n: 'Contar un producto', q: 'Uno por vez, con un motivo para elegirlo.' },
  persona: { n: 'Presentarte', q: 'Quién está del otro lado.' },
  pregunta: { n: 'Responder preguntas', q: 'Lo que ya te preguntan por mensaje.' },
  fecha: { n: 'Una fecha que se viene', q: 'Con tiempo para que la gente se organice.' },
};
export interface Rubro {
  slug: string; nombre: string; corto: string; titulo: string; desc: string; intro: string[];
  ideas: Record<Tipo, string[]>;
  ejemplos: { t: string; red: string; texto: string; foto: string }[];
  semana: [string, string][]; evitar: string[]; faqs: [string, string][];
}
export const rubros: Rubro[] = [
  {
    slug: 'panaderia-pasteleria', nombre: 'Panadería y pastelería', corto: 'panadería',
    titulo: 'Qué publicar en Instagram si tenés una panadería o pastelería',
    desc: '23 ideas de posteos para panaderías y pastelerías, 3 textos para copiar y una semana armada. Pensado para Argentina.',
    intro: [
      'Una panadería tiene algo que pocos negocios tienen: todos los días pasa algo que vale la pena mostrar. El horno, la masa que leva, la bandeja que se vacía. El problema es que a las cinco de la mañana nadie está pensando en Instagram.',
      'Por eso conviene tener la lista hecha de antes. Elegí dos o tres ideas por semana, sacá las fotos mientras trabajás y dejá los textos escritos un día tranquilo.',
    ],
    ideas: {
      oficio: ['La hora a la que se prende el horno y qué sale primero', 'Cómo levanta la masa madre, foto de la noche y foto de la mañana', 'El armado de una bandeja de facturas, paso a paso', 'Una torta por encargo, del boceto a la caja', 'Qué se hace con el pan que queda al cierre'],
      producto: ['El pan que se termina primero y a qué hora conviene ir', 'Una factura menos conocida y por qué la seguís haciendo', 'Con qué comer cada pan: tostadas, picada, sándwich', 'La torta más pedida del mes y cuántas porciones rinde', 'Un producto que solo sale un día por semana'],
      persona: ['Quién está detrás del mostrador', 'Cómo empezó la panadería y qué se hacía al principio', 'La receta que vino de tu familia', 'Lo que desayunás vos antes de abrir'],
      pregunta: ['Cómo conservar el pan para que dure', '¿Se puede congelar? Qué sí y qué no', 'Con cuánta anticipación encargar una torta', 'Qué tienen y qué no tienen las opciones sin azúcar o sin gluten', 'Qué diferencia hay entre masa madre y levadura'],
      fecha: ['Roscas de Pascua y de Reyes: hasta cuándo se encargan', 'Mesa dulce para el Día de la Madre', 'Día del Panadero, 4 de agosto: el saludo a quienes amasan', 'Pan dulce: cuándo empieza la temporada y qué sabores hay'],
    },
    ejemplos: [
      { t: 'El pan que se termina primero', red: 'Instagram', texto: 'El horno se prende a las cuatro. A las ocho, el pan ya está en el mostrador. Pasá temprano, que vuela.', foto: 'El pan recién salido, con el vapor todavía a la vista.' },
      { t: 'Encargos de torta', red: 'Historia', texto: 'Para el fin de semana tomamos encargos hasta el miércoles. Contanos para cuántos es y qué sabor les gusta, y te pasamos opciones.', foto: 'Una torta terminada, de costado, para que se vean las capas.' },
      { t: 'Cómo conservar el pan', red: 'Carrusel', texto: '¿Te sobró pan? En bolsa de tela te dura dos días. Si lo cortás en rebanadas y lo congelás, va directo a la tostadora. En la heladera, mejor no: se pone duro antes.', foto: 'Tres fotos: la bolsa de tela, las rebanadas en el freezer y la tostada.' },
    ],
    semana: [['Martes', 'El armado de una bandeja de facturas, en un video corto'], ['Jueves', 'Cómo conservar el pan para que dure'], ['Sábado', 'El pan que se termina primero y a qué hora ir']],
    evitar: ['Publicar solo fotos del mostrador lleno. Un solo pan visto de cerca cuenta más que veinte de lejos.', 'Avisar los encargos de una fecha el día anterior. La gente necesita una semana, por lo menos.', 'Escribir "artesanal" y nada más. Contá qué hacés distinto: las horas de fermentación, la harina, el horno.'],
    faqs: [['¿Cuántas veces por semana conviene publicar?', 'Las que puedas sostener. Dos posteos por semana durante todo el año suman más que uno por día durante dos semanas.'], ['¿Qué fotos salen bien sin cámara profesional?', 'Las que sacás cerca de una ventana, a la mañana, con un solo producto y sin flash. El celular alcanza.'], ['¿Conviene poner los precios?', 'Si cambian seguido, ponelos en historias, que duran un día. En el posteo contá qué es y cómo se pide.']],
  },
  {
    slug: 'peluqueria-barberia', nombre: 'Peluquería y barbería', corto: 'peluquería',
    titulo: 'Qué publicar en Instagram si tenés una peluquería o barbería',
    desc: '23 ideas de posteos para peluquerías y barberías, 3 textos para copiar y una semana armada. Más allá del antes y después.',
    intro: [
      'El antes y después funciona, pero si es lo único que publicás, tu perfil se parece a todos los demás. Quien busca peluquería también quiere saber cómo atendés, cuánto se tarda y si vas a entender lo que pide.',
      'Estas ideas mezclan trabajos terminados con todo lo otro: consejos para la casa, dudas de siempre y las personas que cortan.',
    ],
    ideas: {
      oficio: ['Un cambio de color contado en etapas, con el tiempo que llevó cada una', 'Qué mirás antes de cortar: forma de la cara, remolinos, textura', 'Cómo se limpian y desinfectan las herramientas', 'Un degradé explicado por quien lo hace', 'La charla previa: qué preguntás antes de tocar una tijera'],
      producto: ['Un servicio que la gente no sabe que hacés', 'Qué incluye un corte, desde que llegás hasta que te vas', 'El tratamiento indicado para pelo con decoloración', 'Un producto que usás en el salón y cómo se aplica en casa', 'Corte y barba en el mismo turno: cuánto se tarda'],
      persona: ['Quién corta los martes y qué le gusta hacer', 'El primer corte que hiciste y a quién', 'La música que suena en el salón esta semana', 'Dónde seguís aprendiendo'],
      pregunta: ['Cada cuánto conviene cortarse según el largo', 'Cómo mostrarle a tu peluquero lo que querés', 'Qué hacer para que el color dure más', '¿Hay que ir con el pelo lavado?', 'Cómo sacar turno y qué pasa si llegás tarde'],
      fecha: ['Vuelta a clases: turnos para los más chicos', 'Turnos para las fiestas: cuándo se llena la agenda', 'Día del Peluquero, 25 de agosto', 'Peinados para egresos y casamientos: con cuánto tiempo reservar'],
    },
    ejemplos: [
      { t: 'Cómo mostrar lo que querés', red: 'Carrusel', texto: 'Traé fotos, pero también contanos qué no te gustó del último corte. Con eso solo ya sabemos por dónde no ir. Y si la foto es de otro tipo de pelo, te decimos qué se puede hacer en el tuyo.', foto: 'Las manos con el celular mostrando una referencia, en el sillón.' },
      { t: 'Cuánto lleva un cambio de color', red: 'Instagram', texto: 'Este color llevó cuatro horas y dos cafés. Primero aclaramos, después matizamos y al final cortamos. Si estás pensando en un cambio así, venite un día sin apuro.', foto: 'El resultado con luz natural, de espaldas y de costado.' },
      { t: 'Turnos de diciembre', red: 'Historia', texto: 'La semana del 24 se llena primero. Si ya sabés qué día podés, escribinos y te guardamos el lugar.', foto: 'La agenda abierta, sin que se lean los nombres.' },
    ],
    semana: [['Lunes', 'Quién corta los martes y qué le gusta hacer'], ['Miércoles', 'Un cambio de color contado en etapas'], ['Viernes', 'Cada cuánto conviene cortarse según el largo']],
    evitar: ['Publicar la foto de alguien sin preguntarle antes. Un "¿te puedo sacar una foto para el Instagram?" alcanza.', 'Usar filtros en los trabajos de color. Después llega gente pidiendo un tono que no existe.', 'Contestar "precio por privado" sin más. Decí al menos de qué depende.'],
    faqs: [['¿Y si no me animo a pedir fotos a mis clientes?', 'Empezá por lo que no necesita caras: las manos trabajando, las herramientas, el salón vacío a la mañana, un consejo escrito.'], ['¿Sirven más los videos o las fotos?', 'Para un corte, el video muestra el movimiento del pelo. Para el color, una foto con luz natural es más fiel. Usá los dos.'], ['¿Qué publico los días sin turnos?', 'Avisá que hay lugar, con día y horario concretos, en una historia. Es útil y no parece un pedido.']],
  },
  {
    slug: 'gimnasio-pilates-yoga', nombre: 'Gimnasio, pilates y yoga', corto: 'gimnasio o estudio',
    titulo: 'Qué publicar en Instagram si tenés un gimnasio o un estudio de pilates o yoga',
    desc: '23 ideas de posteos para gimnasios y estudios de pilates o yoga, 3 textos para copiar y una semana armada para quienes nunca fueron.',
    intro: [
      'La mayoría de las personas que miran tu perfil no están entrenando. Están juntando coraje. Tienen miedo de no saber, de no poder o de que las miren.',
      'Por eso rinde tanto contar lo básico: cómo es la primera clase, qué ropa llevar, qué pasa si faltás. Lo que para vos es obvio, para quien recién empieza es la duda que lo frena.',
    ],
    ideas: {
      oficio: ['La primera clase, contada paso a paso', 'Un ejercicio explicado con el error más común', 'Cómo adaptás un movimiento para alguien con una molestia', 'Preparar la sala antes del primer turno', 'Qué mirás cuando corregís una postura'],
      producto: ['Diferencia entre las clases que das y para quién es cada una', 'Qué incluye la cuota y qué no', 'El horario más tranquilo de la semana', 'La clase de prueba: cómo se pide', 'Clases en grupo o individuales: cómo elegir'],
      persona: ['Quién da la clase de las ocho y cómo llegó hasta ahí', 'Por qué abriste el espacio', 'Alguien que empezó hace un año cuenta qué le costó, con su permiso', 'Tu propia rutina, en una semana real'],
      pregunta: ['¿Hace falta experiencia previa?', 'Qué ropa y qué llevar el primer día', 'Qué pasa si falto: recuperos y avisos', '¿Puedo ir si hace años que no me muevo?', 'Cuántas veces por semana conviene empezar'],
      fecha: ['Enero y febrero: horarios de verano', 'Volver en marzo sin exigirse de más', 'Día Internacional del Yoga, 21 de junio', 'Cierre del año: la última clase y el brindis'],
    },
    ejemplos: [
      { t: 'La primera clase, paso a paso', red: 'Carrusel', texto: '¿Nunca hiciste pilates? Te contamos cómo es tu primera clase: llegás, charlamos un rato y arrancamos a tu ritmo. No hace falta saber nada de antes.', foto: 'La sala vacía con una colchoneta lista, y después una clase real.' },
      { t: 'Qué llevar el primer día', red: 'Instagram', texto: 'Ropa cómoda, medias y una botella de agua. Nada más. Lo que falte lo tenemos acá.', foto: 'Las tres cosas sobre un banco, desde arriba.' },
      { t: 'El horario más tranquilo', red: 'Historia', texto: 'Los martes y jueves a las 15 somos pocos. Si te da vergüenza empezar, ese es tu horario. Escribinos y te guardamos un lugar.', foto: 'La sala a esa hora, con buena luz.' },
    ],
    semana: [['Lunes', 'Un ejercicio explicado con el error más común'], ['Miércoles', '¿Hace falta experiencia previa?'], ['Viernes', 'Quién da la clase de las ocho y cómo llegó hasta ahí']],
    evitar: ['Las fotos de cuerpos como promesa. Alejan justo a quien está dudando.', 'Prometer resultados en días o kilos. Contá qué se trabaja y cómo se siente.', 'Hablar en difícil. Si usás una palabra técnica, explicala en la misma frase.'],
    faqs: [['¿Puedo mostrar a la gente entrenando?', 'Sí, si te dan permiso. Preguntá antes de cada grabación y ofrecé quedar fuera de cuadro a quien no quiera salir.'], ['¿Qué publico en enero, si se va todo el mundo?', 'Horarios de verano, rutinas cortas para hacer de viaje y cómo reservar lugar para marzo.'], ['¿Sirve dar ejercicios gratis en Instagram?', 'Sí. Muestra cómo enseñás. Aclará siempre para quién es y cuándo conviene no hacerlo.']],
  },
  {
    slug: 'cafeteria-restaurante', nombre: 'Cafetería y restaurante', corto: 'cafetería o restaurante',
    titulo: 'Qué publicar en Instagram si tenés una cafetería o un restaurante',
    desc: '23 ideas de posteos para cafeterías, bares y restaurantes, 3 textos para copiar y una semana armada, además de la foto del plato.',
    intro: [
      'La foto del plato es el punto de partida, no el plan. Quien decide dónde comer quiere saber también si hay lugar, si se puede ir con chicos, qué hay para quien no come carne y si el jueves a la noche está abierto.',
      'Tu perfil hace de vidriera y de recepción al mismo tiempo. Estas ideas cubren las dos cosas.',
    ],
    ideas: {
      oficio: ['Lo que pasa en la cocina una hora antes de abrir', 'Cómo se hace un plato que parece simple', 'De dónde viene un ingrediente y quién te lo trae', 'Un café, desde el grano hasta la taza', 'El plato que probaste y no llegó a la carta'],
      producto: ['El plato que piden los que ya vienen siempre', 'Un plato de la carta para quien no come carne', 'Qué tomar con cada cosa', 'El menú del mediodía: qué incluye y en qué horario', 'Lo nuevo de la carta y por qué entró'],
      persona: ['Quién cocina', 'La mesa más pedida y por qué', 'Cómo elegiste el nombre del lugar', 'Un cliente de siempre y lo que pide, con su permiso'],
      pregunta: ['¿Hace falta reservar? Qué días sí', '¿Se puede ir con chicos o con perro?', 'Qué opciones sin gluten hay y cómo se preparan', 'Medios de pago y horarios, en un solo posteo fijado', 'Si llueve, ¿abren el patio?'],
      fecha: ['25 de mayo: locro, desde cuándo se reserva', 'Día del Amigo, 20 de julio: mesas grandes', 'Día Internacional del Café, 1 de octubre', 'Fiestas: qué días abren y hasta qué hora'],
    },
    ejemplos: [
      { t: 'El plato de siempre', red: 'Instagram', texto: 'Hay gente que hace seis años pide lo mismo. Sorrentinos de calabaza, manteca y salvia. No lo sacamos de la carta porque no nos dejan.', foto: 'El plato servido, a la altura de la mesa, con alguien enfrente.' },
      { t: 'Una hora antes de abrir', red: 'Video corto', texto: 'Siete de la tarde. Todavía no hay nadie y ya está todo pasando. A las ocho abrimos.', foto: 'Planos cortos: el fuego, las manos cortando, las mesas a medio armar.' },
      { t: 'Reservas del 20 de julio', red: 'Historia', texto: 'Para el Día del Amigo tomamos mesas de hasta diez. Escribinos cuántos son y a qué hora, y te confirmamos.', foto: 'La mesa grande, vacía y puesta.' },
    ],
    semana: [['Martes', 'De dónde viene un ingrediente y quién te lo trae'], ['Jueves', 'El plato que piden los que ya vienen siempre'], ['Viernes', '¿Hace falta reservar? Lugares para el fin de semana']],
    evitar: ['Subir la carta como foto borrosa. Escribí los platos o dejá un link que se lea en el celular.', 'Olvidarte de los horarios en feriados. Es lo que más se pregunta y lo que menos se avisa.', 'Usar fotos que no son de tu cocina. Se nota cuando llega el plato.'],
    faqs: [['¿A qué hora conviene publicar?', 'Antes de que la gente decida: a media mañana si vendés almuerzos y a media tarde si abrís de noche. Probá dos semanas y quedate con lo que te funcione.'], ['¿Tengo que contestar los comentarios malos?', 'Sí, corto y sin discutir. Agradecé, contá qué vas a hacer y seguí por mensaje privado.'], ['¿Sirve invitar a alguien con muchos seguidores?', 'Puede servir si vive cerca y le habla a gente que iría. Antes de eso, ocupate de tener horarios, carta y ubicación al día.']],
  },
  {
    slug: 'tienda-de-ropa', nombre: 'Tienda de ropa', corto: 'tienda de ropa',
    titulo: 'Qué publicar en Instagram si tenés una tienda de ropa',
    desc: '23 ideas de posteos para tiendas de ropa y showrooms, 3 textos para copiar y una semana armada que no depende de las ofertas.',
    intro: [
      'Comprar ropa por el celular tiene un problema: no te la podés probar. Todo lo que publiques para resolver esa duda te acerca a la persona que está mirando. Cómo calza, cómo se siente la tela, qué talle llevaría.',
      'Las promociones tienen su lugar, pero si son lo único que publicás, la gente aprende a esperarlas.',
    ],
    ideas: {
      oficio: ['Cómo elegís las prendas de la temporada', 'Una prenda, de la tela al perchero', 'Cómo preparás un pedido antes de mandarlo', 'La vidriera nueva: el antes y el después', 'Qué mirás en una costura para saber si va a durar'],
      producto: ['Una prenda en tres talles distintos, en tres cuerpos distintos', 'Una camisa, cuatro maneras de usarla', 'La tela de cerca: cómo cae, si transparenta, si se arruga', 'Lo que volvió a entrar después de agotarse', 'Un conjunto completo con el precio de cada cosa'],
      persona: ['Quién está detrás de los mensajes', 'Lo que te pusiste hoy vos', 'Por qué empezaste a vender ropa', 'La prenda que no venderías nunca'],
      pregunta: ['Cómo medir una prenda que ya tenés para elegir talle', 'Cambios y devoluciones, explicado fácil', 'Cuánto tarda un envío según la zona', 'Cómo lavar cada tela para que no se arruine', '¿Se puede ir a probar? Días y horarios'],
      fecha: ['Cambio de temporada: lo primero que entra', 'Regalos para el Día de la Madre y del Padre, por presupuesto', 'Hot Sale y CyberMonday: avisá qué va a estar y qué no', 'Qué ponerse en las fiestas si hace treinta grados'],
    },
    ejemplos: [
      { t: 'Una prenda, tres talles', red: 'Carrusel', texto: 'El mismo pantalón en S, L y XXL. Mirá dónde calza la cintura en cada uno. Si estás entre dos talles, contanos cuánto medís de cadera y te decimos.', foto: 'Tres personas, misma pose, misma luz.' },
      { t: 'La tela de cerca', red: 'Video corto', texto: 'Es lino con algodón. Se arruga un poco, sí. A cambio, no te enterás de que la tenés puesta en pleno enero.', foto: 'La mano pasando por la tela, con luz de costado.' },
      { t: 'Cambios', red: 'Instagram', texto: 'Si no te queda, lo cambiás. Tenés 30 días, con la etiqueta puesta. Escribinos y coordinamos el retiro.', foto: 'La prenda doblada en su bolsa, con la etiqueta a la vista.' },
    ],
    semana: [['Lunes', 'Una camisa, cuatro maneras de usarla'], ['Miércoles', 'Cómo medir una prenda que ya tenés para elegir talle'], ['Sábado', 'Lo que volvió a entrar después de agotarse']],
    evitar: ['Mostrar la ropa solo en percha. Alguien tiene que tenerla puesta.', 'Esconder el talle más grande o no decir hasta dónde llegás. Decilo de entrada.', 'Poner "últimas unidades" cuando no lo son. Se nota la segunda vez.'],
    faqs: [['¿Necesito modelos?', 'No. Vos, una amiga o alguien que trabaje con vos. Lo que importa es que se vea cómo calza y que digas talle y altura de quien la usa.'], ['¿Conviene mostrar el precio?', 'Sí, casi siempre. Ahorra mensajes y filtra a quien no va a comprar. Si cambia seguido, usá historias.'], ['¿Qué hago con lo que quedó de la temporada pasada?', 'Mostralo combinado con algo nuevo. Cuenta mejor que un cartel de liquidación.']],
  },
  {
    slug: 'estetica-unas', nombre: 'Estética y uñas', corto: 'centro de estética',
    titulo: 'Qué publicar en Instagram si tenés un centro de estética o hacés uñas',
    desc: '23 ideas de posteos para centros de estética, cosmetólogas y manicuras, 3 textos para copiar y una semana armada que da confianza.',
    intro: [
      'En estética se compra confianza. Antes de sacar un turno, la persona quiere saber quién la va a atender, si el lugar está limpio, si duele y cuánto dura.',
      'Un perfil que responde eso con calma vale más que una galería de resultados perfectos.',
    ],
    ideas: {
      oficio: ['Cómo esterilizás los instrumentos, paso a paso', 'Un diseño de uñas, de la idea al resultado', 'Qué mirás en la piel antes de recomendar algo', 'Cómo preparás el gabinete entre una persona y otra', 'Un retiro bien hecho y por qué lleva tiempo'],
      producto: ['Diferencia entre esmaltado semipermanente, kapping y esculpidas', 'Qué incluye una limpieza facial y cuánto dura', 'El servicio ideal si tenés poco tiempo', 'Un tratamiento, para quién sí y para quién no', 'Los colores que más se pidieron este mes'],
      persona: ['Dónde te formaste y qué estás estudiando ahora', 'Por qué te dedicás a esto', 'Un día de agenda completa, en fotos', 'El diseño que más te costó'],
      pregunta: ['¿Duele? Contado con honestidad', 'Cuánto dura y cómo cuidarlo en casa', 'Qué no hacer el día antes de venir', 'Cada cuánto conviene volver', 'Cómo cancelar o cambiar un turno'],
      fecha: ['Turnos para las fiestas: cuándo abrir la agenda', 'Antes de las vacaciones: qué conviene hacer y qué no si vas a tomar sol', 'Regalos para el Día de la Madre: un turno', 'Diseños de primavera, en septiembre'],
    },
    ejemplos: [
      { t: 'Semipermanente, kapping o esculpidas', red: 'Carrusel', texto: '¿Uñas cortas y cuidadas? Semipermanente. ¿Se te quiebran? Kapping. ¿Querés largo? Esculpidas. Si tenés dudas, vení y lo vemos con tus manos adelante.', foto: 'Tres manos, una por técnica, sobre el mismo fondo.' },
      { t: 'Cómo esterilizamos', red: 'Video corto', texto: 'Esto pasa entre una persona y otra. Se lava, se desinfecta, se esteriliza y se abre adelante tuyo.', foto: 'El proceso completo en cuatro planos cortos.' },
      { t: 'Antes de sacar turno', red: 'Instagram', texto: 'Contanos si estás embarazada, si tomás alguna medicación o si tenés la piel sensible. Hay cosas que es mejor hacer en otro momento, y te lo vamos a decir.', foto: 'El gabinete listo, con luz suave.' },
    ],
    semana: [['Martes', 'Un diseño de uñas, de la idea al resultado'], ['Jueves', 'Cuánto dura y cómo cuidarlo en casa'], ['Viernes', 'Turnos libres de la semana que viene']],
    evitar: ['Prometer resultados médicos o definitivos. Contá qué hace el tratamiento y sus límites.', 'Publicar un antes y después sin permiso por escrito.', 'Retocar las fotos de piel. Lo que mostrás es lo que la persona espera.'],
    faqs: [['¿Está bien publicar un antes y después?', 'Con permiso de la persona, la misma luz y sin retoque, sí. Aclarale también cuántas sesiones pasaron.'], ['¿Qué muestro si recién empiezo y tengo pocos trabajos?', 'Practicá sobre vos, contá lo que estás aprendiendo y respondé preguntas. La formación también se muestra.'], ['¿Cómo evito que me escriban solo para preguntar precios?', 'Fijá un posteo con lo que incluye cada servicio, desde qué valor y cómo reservar. No los evita a todos, pero ordena.']],
  },
  {
    slug: 'veterinaria-petshop', nombre: 'Veterinaria y pet shop', corto: 'veterinaria',
    titulo: 'Qué publicar en Instagram si tenés una veterinaria o un pet shop',
    desc: '23 ideas de posteos para veterinarias, pet shops y peluquerías caninas, 3 textos para copiar y una semana armada.',
    intro: [
      'Tenés la mitad del trabajo hecho: a todo el mundo le gusta ver animales. La otra mitad es que, cuando alguien se asuste a la noche porque el perro comió algo raro, se acuerde de vos.',
      'Eso se logra explicando cosas útiles con calma, antes de que hagan falta.',
    ],
    ideas: {
      oficio: ['Qué se revisa en un control anual', 'Cómo es un baño con un perro que le tiene miedo al agua', 'Lo que hay en un botiquín para mascotas', 'Cómo leer el cuerpo de un gato que no quiere que lo toquen', 'El detrás de una mañana de vacunación'],
      producto: ['Cómo elegir el alimento según edad y tamaño', 'Un juguete para perros que rompen todo', 'Collar, pretal o arnés: cuál para quién', 'Qué incluye la peluquería y cuánto se tarda', 'Pipeta, collar o comprimido: preguntá cuál va con el tuyo'],
      persona: ['Quién atiende y qué animales tiene en su casa', 'El paciente que viene hace más años', 'Por qué elegiste ser veterinario o veterinaria', 'La mascota del local'],
      pregunta: ['Calendario de vacunas del cachorro, para guardar', 'Alimentos de la mesa que no les podés dar', 'Señales para llamar ya y señales para esperar', 'Cada cuánto se los desparasita', 'Cómo prepararlo para un viaje en auto'],
      fecha: ['Verano: golpe de calor y paseos en las horas frescas', 'Día del Animal, 29 de abril', 'Fiestas y pirotecnia: qué hacer desde una semana antes', 'Primavera: alergias, pulgas y garrapatas'],
    },
    ejemplos: [
      { t: 'Antes de las fiestas', red: 'Carrusel', texto: 'Si a tu perro lo asustan los ruidos, empezá ahora. Armale un rincón cerrado y conocido, dejale algo con tu olor y pasealo más temprano ese día. Si el año pasado la pasó muy mal, consultanos con tiempo.', foto: 'Un perro tranquilo en su cucha, con luz baja.' },
      { t: 'Control anual', red: 'Video corto', texto: 'Dientes, oídos, corazón, peso y vacunas. Son veinte minutos una vez por año. ¿Cuándo fue la última vez del tuyo?', foto: 'Planos cortos de cada paso de la revisión.' },
      { t: 'Paciente de siempre', red: 'Instagram', texto: 'Ella es Mora. Viene desde que entraba en una mano. Hoy cumplió catorce y se portó mejor que nosotros.', foto: 'Mora en la camilla o en brazos, mirando a cámara.' },
    ],
    semana: [['Lunes', 'Alimentos de la mesa que no les podés dar'], ['Miércoles', 'El paciente que viene hace más años'], ['Viernes', 'Un juguete para perros que rompen todo']],
    evitar: ['Diagnosticar por comentarios. Contestá con calma y pedí que lo traigan o te llamen.', 'Mostrar imágenes duras sin aviso.', 'Recomendar dosis o medicamentos en un posteo. Cada animal es distinto.'],
    faqs: [['¿Puedo publicar fotos de las mascotas de mis clientes?', 'Pedí permiso a la familia, aunque sea por mensaje. Casi siempre les encanta y lo comparten.'], ['¿Qué hago con las consultas urgentes que llegan por Instagram?', 'Dejá un teléfono de guardia a la vista en la biografía y en un posteo fijado, y aclará en qué horario se responden los mensajes.'], ['¿Sirve compartir animales en adopción?', 'Sí, si podés seguir el caso. Poné zona, edad, contacto y avisá cuando se adoptó.']],
  },
  {
    slug: 'inmobiliaria', nombre: 'Inmobiliaria', corto: 'inmobiliaria',
    titulo: 'Qué publicar en Instagram si tenés una inmobiliaria',
    desc: '23 ideas de posteos para inmobiliarias y corredores, 3 textos para copiar y una semana armada que no es solo mostrar propiedades.',
    intro: [
      'Un perfil lleno de propiedades se parece a un portal, y en eso el portal gana. Lo que no puede hacer un portal es explicar un contrato, contar cómo es vivir en el barrio o decirte de frente que a ese departamento le falta luz.',
      'Quien compra o alquila lo hace pocas veces en la vida y con dudas. Publicá para esas dudas.',
    ],
    ideas: {
      oficio: ['Cómo se tasa una propiedad: qué se mira', 'Preparar un departamento antes de las fotos', 'Qué pasa entre la reserva y la escritura, en orden', 'Una visita, contada desde tu lado', 'Los papeles que pedís y para qué sirve cada uno'],
      producto: ['Una propiedad en tres datos que no están en la ficha', 'Un ambiente y dos maneras de usarlo', 'Lo bueno y lo que hay que saber de esta casa', 'Lo que entró esta semana', 'Cuánto se gasta por mes en este departamento, además del alquiler'],
      persona: ['Quién te muestra la propiedad', 'Tu esquina preferida del barrio', 'La operación que más te enseñó, sin nombres', 'Cuántos años hace que trabajás en la zona'],
      pregunta: ['Qué preguntar en una visita', 'Qué revisar antes de firmar un alquiler', 'Qué gastos tiene una compra, además del precio', 'Garantías: cuáles se aceptan', 'Reserva, seña y boleto: en qué se diferencian'],
      fecha: ['Enero: alquileres temporarios, qué mirar antes de pagar', 'Febrero y marzo: estudiantes que buscan departamento', 'Fin de año: qué trámites conviene dejar hechos', 'Aniversario del barrio o de la ciudad'],
    },
    ejemplos: [
      { t: 'Lo bueno y lo que hay que saber', red: 'Instagram', texto: 'Lo bueno: patio propio, cocina grande y silencio. Lo que hay que saber: es un segundo piso por escalera. Si eso no es problema para vos, te va a gustar.', foto: 'El patio a la hora en que le da el sol.' },
      { t: 'Qué preguntar en una visita', red: 'Carrusel', texto: 'Cinco preguntas para llevar anotadas: cuánto son las expensas, qué arreglos hay pendientes, cómo es la presión del agua, qué orientación tiene y quién vive arriba.', foto: 'Una placa por pregunta, sobre fondo liso.' },
      { t: 'Cómo es el barrio', red: 'Video corto', texto: 'A tres cuadras tenés la plaza, a cinco el colectivo y en la esquina la panadería que abre a las siete. Así se vive acá.', foto: 'Una caminata corta, a la altura de los ojos.' },
    ],
    semana: [['Martes', 'Qué preguntar en una visita'], ['Jueves', 'Una propiedad en tres datos que no están en la ficha'], ['Sábado', 'Tu esquina preferida del barrio']],
    evitar: ['Usar fotos con gran angular que agrandan todo. La decepción llega en la visita.', 'Dejar publicadas propiedades que ya no están.', 'Dar información legal o de costos sin aclarar la fecha. Cambia seguido.'],
    faqs: [['¿Conviene publicar todas las propiedades?', 'No hace falta. Elegí una o dos por semana y contalas bien. El resto puede estar en tu página.'], ['¿Qué hago si tengo pocas propiedades?', 'Hablá del barrio, de los trámites y de las preguntas de siempre. Te posiciona como alguien que sabe, no como un catálogo.'], ['¿Tengo que salir hablando a cámara?', 'Ayuda, porque la gente quiere saber quién la va a atender. Si no te sale, empezá con tu voz sobre imágenes del lugar.']],
  },
];
