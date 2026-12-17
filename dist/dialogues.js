/* Scripted, branching conversations. No model, network request or pretend AI. */
(() => {
  const c=(pattern,reply,slots={},when=null)=>({pattern,reply,slots,when});
  const step=(task,example,hints,choices,clarify,meaning)=>({task,example,hints,choices,clarify,meaning});
  window.POCO.dialogues = [
    {id:'coffee-run',icon:'☕',color:'peach',title:'Your morning coffee',partner:'Lucía · barista',place:'EN LA CAFETERÍA',
      description:'Build your order, choose a size, and take it to go. Your choices change the order.',
      opening:'¡Buenos días! Soy Lucía. ¿Qué quieres tomar: café, té o agua?',
      takeaway:'Quiero… / Para llevar, por favor. / Pago con tarjeta.',
      steps:[
        step('Order coffee, tea or water. You can ask for coffee with milk.','Quiero un café con leche, por favor.',['Quiero…','un café con leche','un té','agua'],[
          c(/\bcafe\b.*\bsin leche\b/,'Un café sin leche. ¿Lo quieres pequeño o grande?',{drink:'café sin leche',drinkPrice:2}),
          c(/\bcafe\b.*\bleche\b/,'Un café con leche, perfecto. ¿Lo quieres pequeño o grande?',{drink:'café con leche',drinkPrice:2.5}),
          c(/\bcafe\b/,'Un café, muy bien. ¿De qué tamaño lo quieres? ¿Pequeño o grande?',{drink:'café',drinkPrice:2}),
          c(/\bte\b(?! (?:pido|digo|llamo|gusta|puedo))/,'Un té, perfecto. ¿Lo quieres pequeño o grande?',{drink:'té',drinkPrice:2}),
          c(/\bagua\b/,'Agua, claro. ¿Una botella pequeña o grande?',{drink:'agua',drinkPrice:1.5})
        ],'Hoy tenemos café, té y agua. ¿Qué quieres tomar?','I would like a coffee with milk, please.'),
        step('Choose a small or large drink.','Lo quiero grande, por favor.',['pequeño / pequeña','grande','Lo quiero…'],[
          c(/\b(grande|grandes)\b/,'Grande. ¿Para tomar aquí o para llevar?',{size:'grande',sizeExtra:.5}),
          c(/\b(peque[nñ]o|peque[nñ]a)\b/,'Pequeño, muy bien. ¿Para tomar aquí o para llevar?',{size:'pequeño',sizeExtra:0})
        ],'Tenemos dos tamaños: pequeño y grande. ¿Cuál prefieres?','I would like it large, please.'),
        step('Say whether you want to stay here or take it away.','Para llevar, por favor.',['para llevar','para tomar aquí'],[
          c(/\b(aqui|dentro)\b/,'Puedes sentarte junto a la ventana. ¿Algo más? Tenemos tostadas y pan.',{where:'aquí'}),
          c(/\b(llevar|fuera)\b/,'Te lo preparo para llevar. ¿Algo más? Tenemos tostadas y pan.',{where:'para llevar'})
        ],'¿Vas a tomarlo aquí o lo quieres para llevar?','To take away, please.'),
        step('Add toast or bread, or say you do not want anything else.','No, nada más. Gracias.',['una tostada','un poco de pan','nada más'],[
          c(/\b(no|nada|solo|solamente|eso es todo)\b/,'Solo la bebida. Son {total} euros. ¿Pagas con tarjeta o en efectivo?',{food:'sin comida',foodExtra:0}),
          c(/\b(tostada|tostadas)\b/,'Una tostada, muy bien. Son {total} euros. ¿Pagas con tarjeta o en efectivo?',{food:'una tostada',foodExtra:2}),
          c(/\bpan\b/,'Un poco de pan. Son {total} euros. ¿Pagas con tarjeta o en efectivo?',{food:'pan',foodExtra:1})
        ],'¿Quieres pan, una tostada o nada más?','No, nothing else. Thank you.'),
        step('Choose card or cash and finish politely.','Pago con tarjeta. Muchas gracias.',['con tarjeta','en efectivo','Muchas gracias.'],[
          c(/\b(tarjeta|visa)\b/,'Puedes pagar aquí. Tu pedido: {drink}, tamaño {size}, {where}. ¡Que tengas un buen día!',{payment:'tarjeta'}),
          c(/\b(efectivo|dinero|monedas)\b/,'Aquí tienes el cambio. Tu pedido: {drink}, tamaño {size}, {where}. ¡Hasta pronto!',{payment:'efectivo'})
        ],'¿Quieres pagar con tarjeta o en efectivo?','I will pay by card. Thank you very much.')
      ]},
    {id:'groceries',icon:'🍊',color:'butter',title:'A quick grocery stop',partner:'Diego · seller',place:'EN EL MERCADO',
      description:'Choose fruit, ask for the amount you need, and bring your own bag.',
      opening:'¡Hola! Hoy tenemos manzanas, naranjas y tomates. ¿Qué necesitas?',
      takeaway:'Quiero medio kilo de… / ¿Cuánto cuesta? / Traigo mi bolsa.',
      steps:[
        step('Ask for apples, oranges or tomatoes.','Quiero naranjas, por favor.',['Quiero…','manzanas','naranjas','tomates'],[
          c(/\bmanzanas?\b/,'Las manzanas están muy buenas. ¿Quieres medio kilo, un kilo o dos kilos?',{fruit:'manzanas'}),
          c(/\bnaranjas?\b/,'Las naranjas están muy frescas. ¿Quieres medio kilo, un kilo o dos kilos?',{fruit:'naranjas'}),
          c(/\btomates?\b/,'Los tomates son de aquí. ¿Quieres medio kilo, un kilo o dos kilos?',{fruit:'tomates'})
        ],'Tenemos manzanas, naranjas y tomates. ¿Cuál de estas opciones quieres?','I would like oranges, please.'),
        step('Ask for half a kilo, one kilo or two kilos.','Medio kilo, por favor.',['medio kilo','un kilo','dos kilos'],[
          c(/\b(medio|0[.,]5)\b/,'Medio kilo de {fruit}. ¿Traes una bolsa o necesitas una?',{amount:'medio kilo',quantity:.5}),
          c(/\b(dos|2)\b/,'Dos kilos de {fruit}. ¿Traes una bolsa o necesitas una?',{amount:'dos kilos',quantity:2}),
          c(/\b(un|uno|1)\b.*\bkilo\b|^kilo$/,'Un kilo de {fruit}. ¿Traes una bolsa o necesitas una?',{amount:'un kilo',quantity:1})
        ],'Puedes pedir medio kilo, un kilo o dos kilos. ¿Cuánto necesitas?','Half a kilogram, please.'),
        step('Say you have a bag, or ask for one.','Traigo mi bolsa.',['Traigo mi bolsa.','Tengo una bolsa.','Necesito una bolsa.'],[
          c(/\b(no tengo|necesito|quiero|dame)\b.*\bbolsa\b/,'Aquí tienes una bolsa. ¿Quieres saber el precio?',{bag:'una bolsa de la tienda'}),
          c(/\b(tengo|traigo|mi|propia)\b.*\bbolsa\b|\bbolsa propia\b/,'Perfecto, usamos tu bolsa. ¿Quieres saber el precio?',{bag:'tu propia bolsa'})
        ],'Puedes decir “Traigo mi bolsa” o “Necesito una bolsa”.','I have brought my own bag.'),
        step('Ask how much it costs.','¿Cuánto cuesta?',['¿Cuánto cuesta?','¿Cuál es el precio?'],[
          c(/\b(cuanto|cuesta|precio|son)\b/,'Son {marketTotal} euros en este mercado imaginario. ¿Pagas con tarjeta o en efectivo?')
        ],'Pregunta por el precio: “¿Cuánto cuesta?”.','How much does it cost?'),
        step('Choose how to pay and say thank you.','Pago en efectivo, gracias.',['Pago con tarjeta.','Pago en efectivo.'],[
          c(/\btarjeta\b/,'Listo: {amount} de {fruit}, con {bag}. Aquí tienes tu recibo. ¡Hasta luego!',{payment:'tarjeta'}),
          c(/\b(efectivo|dinero|monedas)\b/,'Aquí tienes el cambio: {amount} de {fruit}, con {bag}. ¡Que aproveche!',{payment:'efectivo'})
        ],'¿Con tarjeta o en efectivo?','I will pay in cash, thank you.')
      ]},
    {id:'lunch',icon:'♨',color:'rose',title:'Lunch with a friend',partner:'Álex · waiter',place:'EN EL RESTAURANTE',
      description:'Find a table, choose lunch, and ask for the bill. No perfect sentences needed.',
      opening:'¡Buenas tardes! ¿Una mesa para una, dos o tres personas?',
      takeaway:'Una mesa para dos. / No como carne. / La cuenta, por favor.',
      steps:[
        step('Ask for a table for one, two or three people.','Una mesa para dos personas, por favor.',['para una persona','para dos','para tres'],[
          c(/\b(dos|2)\b/,'Una mesa para dos, junto a la ventana. ¿Quieres pollo, pescado o un plato vegetariano?',{people:'dos'}),
          c(/\b(tres|3)\b/,'Una mesa para tres, claro. ¿Quieres pollo, pescado o un plato vegetariano?',{people:'tres'}),
          c(/\b(una|uno|1|solo|sola)\b/,'Una mesa para una persona. ¿Quieres pollo, pescado o un plato vegetariano?',{people:'una'})
        ],'¿Para cuántas personas: una, dos o tres?','A table for two people, please.'),
        step('Order chicken, fish or a vegetarian dish.','No como carne. Quiero un plato vegetariano.',['pollo','pescado','vegetariano','No como carne.'],[
          c(/\b(vegetariano|vegetariana|verduras|sin carne|no como carne)\b/,'Tenemos arroz con verduras, sin carne. ¿Qué quieres beber: agua o té?',{dish:'arroz con verduras'}),
          c(/\bpollo\b/,'Pollo con patatas, muy bien. ¿Qué quieres beber: agua o té?',{dish:'pollo con patatas'}),
          c(/\bpescado\b/,'Pescado con verduras. ¿Qué quieres beber: agua o té?',{dish:'pescado con verduras'})
        ],'Puedes elegir pollo, pescado o un plato vegetariano.','I do not eat meat. I would like a vegetarian dish.'),
        step('Order water or tea.','Agua, por favor.',['agua','un té'],[
          c(/\bagua\b/,'Te traigo agua. Después de comer, ¿quieres fruta, un café o nada más?',{drink:'agua'}),
          c(/\bte\b/,'Te traigo un té. Después de comer, ¿quieres fruta, un café o nada más?',{drink:'té'})
        ],'Para beber, tenemos agua y té. ¿Qué prefieres?','Water, please.'),
        step('Choose fruit, coffee or nothing else.','No quiero nada más, gracias.',['fruta','un café','nada más'],[
          c(/\b(no|nada|solo)\b/,'De acuerdo, nada más. ¿Quieres pedir la cuenta?',{dessert:'nada más'}),
          c(/\bfruta\b/,'Un poco de fruta, perfecto. ¿Quieres pedir la cuenta?',{dessert:'fruta'}),
          c(/\bcafe\b/,'Un café, claro. ¿Quieres pedir la cuenta?',{dessert:'café'})
        ],'¿Fruta, café o nada más?','I do not want anything else, thank you.'),
        step('Ask for the bill politely.','La cuenta, por favor.',['La cuenta, por favor.','Quiero pagar.'],[
          c(/\b(cuenta|pagar)\b/,'Aquí tienes la cuenta. Tu elección de hoy: {dish} y {drink}. ¡Gracias por venir!')
        ],'Puedes pedir “La cuenta, por favor”.','The bill, please.')
      ]},
    {id:'appointment',icon:'◷',color:'blue',title:'Find a time that works',partner:'Nora · salon receptionist',place:'POR TELÉFONO',
      description:'Book or change a fictional haircut appointment, then agree on a new time.',
      opening:'Hola, peluquería Sol. ¿Quieres reservar una cita o cambiar una cita?',
      takeaway:'Quiero cambiar mi cita. / ¿A las seis? / Me viene bien.',
      steps:[
        step('Ask to book an appointment, or change an existing one.','Quiero cambiar mi cita.',['reservar una cita','cambiar mi cita'],[
          c(/\b(cambiar|mover|otra hora)\b/,'Claro, buscamos otra hora. ¿Prefieres mañana o el viernes?',{request:'cambiar una cita'}),
          c(/\b(reservar|reserva|quiero una cita|pedir una cita)\b/,'Claro, buscamos una hora para ti. ¿Prefieres mañana o el viernes?',{request:'reservar una cita'})
        ],'¿Quieres reservar una cita nueva o cambiar una cita?','I would like to change my appointment.'),
        step('Choose tomorrow or Friday.','El viernes, por favor.',['mañana','el viernes'],[
          c(/\bma[nñ]ana\b/,'Mañana por la mañana está completo. ¿Te viene bien a las cinco o a las seis de la tarde?',{day:'mañana'}),
          c(/\bviernes\b/,'El viernes por la mañana está completo. ¿Te viene bien a las cinco o a las seis de la tarde?',{day:'el viernes'})
        ],'Tengo citas mañana y el viernes. ¿Qué día prefieres?','Friday, please.'),
        step('Choose five or six in the afternoon.','A las seis me viene bien.',['a las cinco','a las seis','me viene bien'],[
          c(/\b(seis|6|18)\b/,'A las seis, perfecto. ¿Cómo te llamas? Puedes usar un nombre inventado.',{time:'a las seis de la tarde'}),
          c(/\b(cinco|5|17)\b/,'A las cinco, perfecto. ¿Cómo te llamas? Puedes usar un nombre inventado.',{time:'a las cinco de la tarde'})
        ],'Las horas disponibles son las cinco y las seis de la tarde.','Six works for me.'),
        step('Introduce yourself with a fictional name.','Me llamo Sara.',['Me llamo…','Mi nombre es…'],[
          c(/\b(?:me llamo|mi nombre es|soy)\s+([\p{L}][\p{L} -]{0,30})/u,'Gracias, {name}. Entonces, {day} {time}. ¿Confirmamos?',{captureName:1})
        ],'Para practicar, puedes decir “Me llamo Sara”.','My name is Sara.'),
        step('Confirm, or say the time does not work.','Sí, me viene bien. Muchas gracias.',['Sí, perfecto.','Me viene bien.','No puedo a esa hora.'],[
          c(/\b(no|otra|cambiar)\b/,'De acuerdo, no confirmamos la cita. Puedes volver a practicar y elegir otra hora. ¡Hasta pronto!',{confirmed:false}),
          c(/\b(si|perfecto|confirmo|bien|gracias|acuerdo)\b/,'¡Confirmado en nuestra práctica, {name}! {day} {time}. ¡Hasta pronto!',{confirmed:true})
        ],'¿Confirmamos la hora? Puedes decir “Sí, me viene bien” o “No puedo a esa hora”.','Yes, that works for me. Thank you very much.')
      ]},
    {id:'weekend-plans',icon:'☀',color:'lavender',title:'Make a weekend plan',partner:'Pablo · friend',place:'POR MENSAJE',
      description:'Make a suggestion, handle a scheduling conflict, and agree on a place.',
      opening:'¡Hola! ¿Te apetece ir al cine, al parque o a una cafetería este fin de semana?',
      takeaway:'¿Quedamos el sábado? / No puedo el viernes. / Nos vemos allí.',
      steps:[
        step('Suggest the cinema, the park or a café.','Quiero ir al parque.',['al cine','al parque','a una cafetería'],[
          c(/\bcine\b/,'¡Me gusta el cine! El viernes no puedo. ¿Quedamos el sábado o el domingo?',{plan:'ir al cine'}),
          c(/\bparque\b/,'Un paseo por el parque suena bien. El viernes no puedo. ¿Quedamos el sábado o el domingo?',{plan:'ir al parque'}),
          c(/\b(cafe|cafeteria)\b/,'¡Un café juntos! El viernes no puedo. ¿Quedamos el sábado o el domingo?',{plan:'tomar un café'})
        ],'Para esta práctica podemos elegir cine, parque o cafetería. ¿Qué prefieres?','I want to go to the park.'),
        step('Choose Saturday or Sunday.','¿Quedamos el sábado?',['el sábado','el domingo','¿Quedamos…?'],[
          c(/\bsabado\b/,'El sábado estoy libre. ¿A las diez de la mañana o a las cinco de la tarde?',{day:'el sábado'}),
          c(/\bdomingo\b/,'El domingo me viene bien. ¿A las diez de la mañana o a las cinco de la tarde?',{day:'el domingo'})
        ],'El viernes no puedo. ¿Puedes el sábado o el domingo?','Shall we meet on Saturday?'),
        step('Suggest ten in the morning or five in the afternoon.','A las diez de la mañana.',['a las diez','a las cinco','por la mañana'],[
          c(/\b(diez|10|ma[nñ]ana)\b/,'A las diez, perfecto. ¿Nos vemos en la plaza o en la estación?',{time:'a las diez'}),
          c(/\b(cinco|5|tarde)\b/,'A las cinco, muy bien. ¿Nos vemos en la plaza o en la estación?',{time:'a las cinco'})
        ],'¿Te viene mejor a las diez de la mañana o a las cinco de la tarde?','At ten in the morning.'),
        step('Pick the square or the station as your meeting point.','Nos vemos en la plaza.',['en la plaza','en la estación'],[
          c(/\bplaza\b/,'La plaza es fácil de encontrar. Entonces, {day} {time}, en la plaza. ¿De acuerdo?',{place:'la plaza'}),
          c(/\bestacion\b/,'La estación me viene bien. Entonces, {day} {time}, en la estación. ¿De acuerdo?',{place:'la estación'})
        ],'¿Prefieres la plaza o la estación para encontrarnos?','See you in the square.'),
        step('Confirm your plan, or politely cancel.','¡Perfecto! Nos vemos allí.',['Perfecto.','Nos vemos allí.','Lo siento, no puedo.'],[
          c(/\b(no puedo|cancelar|otro dia|lo siento)\b/,'No pasa nada. Lo dejamos para otro día. ¡Hablamos pronto!',{confirmed:false}),
          c(/\b(si|perfecto|acuerdo|bien|vemos|hasta|gracias)\b/,'¡Hecho! Vamos a {plan}, {day} {time}. Nos vemos en {place}.', {confirmed:true})
        ],'Puedes confirmar con “Perfecto” o cancelar con “Lo siento, no puedo”.','Perfect! See you there.')
      ]},
    {id:'neighbor',icon:'⌂',color:'sage',title:'Meet your new neighbor',partner:'Ana · neighbor',place:'EN TU EDIFICIO',
      description:'Introduce yourself, chat about hobbies, and ask for a small favor.',
      opening:'¡Hola! Soy Ana, tu nueva vecina. ¿Cómo te llamas? Puedes inventar un nombre.',
      takeaway:'Me llamo… / Soy de… / ¿Me puedes prestar…?',
      steps:[
        step('Introduce yourself with a fictional name.','Me llamo Sara. Mucho gusto.',['Me llamo…','Mucho gusto.'],[
          c(/\b(?:me llamo|mi nombre es|soy)\s+([\p{L}][\p{L} -]{0,30})/u,'¡Mucho gusto, {name}! ¿De dónde eres?',{captureName:1})
        ],'Puedes decir “Me llamo Sara”.','My name is Sara. Nice to meet you.'),
        step('Say where you are from. A fictional country or city is fine.','Soy de China.',['Soy de…','Vengo de…'],[
          c(/\b(?:soy de|vengo de)\s+[\p{L}]{2,}/u,'¡Qué bien! Yo soy de Valencia. ¿Te gusta leer, cocinar, caminar o escuchar música?')
        ],'Para decir de dónde eres, usa “Soy de…” más un país o una ciudad.','I am from China.'),
        step('Talk about one hobby: reading, cooking, walking or music.','Me gusta leer.',['Me gusta leer.','Me gusta cocinar.','Me gusta caminar.','Me gusta la música.'],[
          c(/\b(leer|libros|lectura)\b/,'¡A mí también me gusta leer! Si necesitas algo, dime. ¿Quieres pedir un bolígrafo o un poco de azúcar?',{hobby:'leer'}),
          c(/\b(cocinar|cocina)\b/,'Me encanta cocinar. Si necesitas algo, dime. ¿Quieres pedir un bolígrafo o un poco de azúcar?',{hobby:'cocinar'}),
          c(/\b(caminar|pasear)\b/,'Hay un parque muy bonito cerca. Si necesitas algo, dime. ¿Quieres pedir un bolígrafo o un poco de azúcar?',{hobby:'caminar'}),
          c(/\bmusica\b/,'Yo escucho música todos los días. Si necesitas algo, dime. ¿Quieres pedir un bolígrafo o un poco de azúcar?',{hobby:'escuchar música'})
        ],'En esta práctica podemos hablar de leer, cocinar, caminar o escuchar música.','I like reading.'),
        step('Ask to borrow a pen or ask for some sugar.','¿Me puedes prestar un bolígrafo?',['¿Me puedes prestar…?','¿Tienes un poco de azúcar?'],[
          c(/\b(boligrafo|pluma|lapicero)\b/,'Claro, aquí tienes un bolígrafo. Puedes devolvérmelo mañana.',{favor:'un bolígrafo'}),
          c(/\bazucar\b/,'Sí, tengo azúcar. Aquí tienes un poco. ¡Espero que te sirva!',{favor:'un poco de azúcar'})
        ],'Puedes pedirme un bolígrafo o un poco de azúcar.','Can you lend me a pen?'),
        step('Thank your neighbor and say goodbye.','Muchas gracias. ¡Hasta luego!',['Muchas gracias.','Hasta luego.'],[
          c(/\b(gracias|agradezco|hasta|adios)\b/,'¡De nada, {name}! Nos vemos por aquí. ¡Bienvenida o bienvenido al edificio!')
        ],'Termina con “Muchas gracias” y una despedida.','Thank you very much. See you later!')
      ]},
    {id:'hotel-stay',icon:'▱',color:'blue',title:'Check in for the weekend',partner:'Mar · receptionist',place:'EN EL HOTEL',
      description:'Use a fictional reservation, choose your stay, and ask a useful question.',
      opening:'Buenas tardes. Bienvenido al hotel Luna. ¿Tienes una reserva o necesitas una habitación?',
      takeaway:'Tengo una reserva. / Dos noches. / ¿Cuál es la contraseña del wifi?',
      steps:[
        step('Say you have a reservation, or ask for a room.','Tengo una reserva.',['Tengo una reserva.','Necesito una habitación.'],[
          c(/\b(no tengo|necesito|quiero)\b.*\b(reserva|habitacion)\b/,'Tenemos habitaciones disponibles. ¿Para una noche, dos noches o tres noches?',{reservation:'sin reserva previa'}),
          c(/\b(tengo|hay)\b.*\breserva\b/,'Perfecto. Para esta práctica no necesitamos datos personales. ¿Te quedas una noche, dos noches o tres noches?',{reservation:'con reserva'})
        ],'Puedes decir “Tengo una reserva” o “Necesito una habitación”.','I have a reservation.'),
        step('Choose one, two or three nights.','Me quedo dos noches.',['una noche','dos noches','tres noches'],[
          c(/\b(dos|2)\b/,'Dos noches. ¿Quieres incluir el desayuno?',{nights:'dos noches'}),
          c(/\b(tres|3)\b/,'Tres noches. ¿Quieres incluir el desayuno?',{nights:'tres noches'}),
          c(/\b(una|uno|1)\b/,'Una noche. ¿Quieres incluir el desayuno?',{nights:'una noche'})
        ],'¿Una noche, dos noches o tres noches?','I am staying for two nights.'),
        step('Say yes or no to breakfast.','Sí, quiero desayuno, por favor.',['Sí, por favor.','No, gracias.'],[
          c(/\b(no|sin)\b/,'De acuerdo, sin desayuno. ¿Quieres preguntar por el wifi o por la hora de salida?',{breakfast:'sin desayuno'}),
          c(/\b(si|quiero|con|incluir)\b/,'Con desayuno. Se sirve de siete a diez. ¿Quieres preguntar por el wifi o por la hora de salida?',{breakfast:'con desayuno'})
        ],'¿Incluimos el desayuno? Puedes responder sí o no.','Yes, I would like breakfast, please.'),
        step('Ask for the wifi password or check-out time.','¿Cuál es la contraseña del wifi?',['¿Cuál es la contraseña del wifi?','¿A qué hora es la salida?'],[
          c(/\b(wifi|wi fi|contrase[nñ]a|internet)\b/,'La contraseña de nuestro wifi imaginario es “luna”. La salida es a las once. ¿Necesitas algo más?',{question:'wifi'}),
          c(/\b(hora|salida|salir)\b/,'La salida es a las once de la mañana. ¿Necesitas algo más?',{question:'hora de salida'})
        ],'Puedes preguntar por “la contraseña del wifi” o “la hora de salida”.','What is the wifi password?'),
        step('Say that is all and thank the receptionist.','No, nada más. Muchas gracias.',['Nada más.','Muchas gracias.'],[
          c(/\b(no|nada|gracias|todo|perfecto)\b/,'Aquí tienes tu llave imaginaria: {nights}, {breakfast}. El ascensor está a la derecha. ¡Que disfrutes de tu estancia!')
        ],'Para terminar, puedes decir “Nada más, gracias”.','No, nothing else. Thank you very much.')
      ]},
    {id:'change-size',icon:'＋',color:'rose',title:'Find the right size',partner:'Elena · shop assistant',place:'EN LA TIENDA',
      description:'Exchange a T-shirt, explain the problem, and choose a new size and color.',
      opening:'¡Hola! ¿Quieres cambiar tu camiseta? ¿Es demasiado pequeña o demasiado grande?',
      takeaway:'Quiero cambiar esta camiseta. / Una talla más grande. / ¿Puedo probármela?',
      steps:[
        step('Explain that the T-shirt is too small or too big.','Esta camiseta es demasiado pequeña.',['demasiado pequeña','demasiado grande'],[
          c(/\b(peque[nñ]a|peque[nñ]o|apretada|apretado)\b/,'Buscamos una talla más grande. ¿Tienes el recibo?',{size:'más grande'}),
          c(/\b(grande|ancha|ancho)\b/,'Buscamos una talla más pequeña. ¿Tienes el recibo?',{size:'más pequeña'})
        ],'Para esta práctica, dime si la camiseta es pequeña o grande.','This T-shirt is too small.'),
        step('Say whether you have the receipt.','Sí, tengo el recibo.',['Sí, aquí está el recibo.','No tengo el recibo.'],[
          c(/\b(no|sin|perdi)\b/,'En nuestra tienda imaginaria podemos hacer este cambio igualmente. ¿Prefieres la camiseta azul, negra o blanca?',{receipt:'sin recibo'}),
          c(/\b(si|tengo|aqui|recibo)\b/,'Gracias por traer el recibo. ¿Prefieres la camiseta azul, negra o blanca?',{receipt:'con recibo'})
        ],'¿Tienes el recibo? Puedes responder sí o no.','Yes, I have the receipt.'),
        step('Choose blue, black or white.','Prefiero la camiseta azul.',['azul','negra','blanca','Prefiero…'],[
          c(/\bazul\b/,'Una camiseta azul, {size}. ¿Quieres probártela?',{color:'azul'}),
          c(/\b(negra|negro)\b/,'Una camiseta negra, {size}. ¿Quieres probártela?',{color:'negra'}),
          c(/\b(blanca|blanco)\b/,'Una camiseta blanca, {size}. ¿Quieres probártela?',{color:'blanca'})
        ],'Tenemos azul, negro y blanco. ¿Qué color prefieres?','I prefer the blue T-shirt.'),
        step('Ask to try it on, or politely decline.','Sí, ¿puedo probármela?',['¿Puedo probármela?','Sí, por favor.','No, gracias.'],[
          c(/\b(no|sin)\b/,'Muy bien, hacemos el cambio. Aquí tienes la camiseta {color}.', {tried:false}),
          c(/\b(si|probar|probarmela|probador|puedo)\b/,'El probador está a la izquierda. La nueva talla te queda bien. Aquí tienes tu camiseta {color}.',{tried:true})
        ],'¿Quieres probarte la camiseta? Puedes decir sí o no.','Yes, can I try it on?'),
        step('Thank the shop assistant and say goodbye.','Muchas gracias por tu ayuda. ¡Hasta luego!',['Gracias por tu ayuda.','Hasta luego.'],[
          c(/\b(gracias|hasta|adios)\b/,'¡De nada! Te llevas una camiseta {color}, en una talla {size}. ¡Hasta pronto!')
        ],'Termina con “Gracias” y una despedida.','Thank you very much for your help. See you later!')
      ]}
  ];
})();
