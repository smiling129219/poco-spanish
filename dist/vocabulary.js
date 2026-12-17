/* Everyday vocabulary. Existing IDs 0–59 stay unchanged so old reviews survive. */
(() => {
  const D = window.POCO;
  D.wordTopics = [
    ['cafe','Cafés & eating out','☕'],['city','Around town','↗'],['market','Food & groceries','🍊'],
    ['weekend','Time & leisure','☀'],['home','Home & belongings','⌂'],['friends','People & feelings','♡'],
    ['transport','Getting around','⇄'],['shopping','Shopping & money','＋'],['study','Study & work','✎'],
    ['routine','Daily routines','◷'],['travel','Travel & stays','▱'],['digital','Phone & messages','✉']
  ].map(([id,name,icon])=>({id,name,icon}));
  for (const w of D.words) w.topic = D.scenes.find(s=>s.words.includes(w.es))?.id || 'friends';
  const groups = {
    cafe: `
té|el|tea|Quiero un té sin azúcar.|I would like tea without sugar.
azúcar|el|sugar|¿Tienes azúcar?|Do you have sugar?
taza|la|cup|Esta taza es para ti.|This cup is for you.
vaso|el|glass (drinking vessel)|Un vaso de agua, por favor.|A glass of water, please.
servilleta|la|napkin / serviette|Necesito una servilleta.|I need a napkin.
cuchara|la|spoon|La cuchara está en la mesa.|The spoon is on the table.
tenedor|el|fork|¿Me traes un tenedor?|Can you bring me a fork?
cuchillo|el|knife|Este cuchillo no corta.|This knife does not cut.
menú|el|menu / set meal|¿Puedo ver el menú?|Can I see the menu?
pedir||to order / to ask for|Voy a pedir una ensalada.|I am going to order a salad.
pagar||to pay|Quiero pagar con tarjeta.|I would like to pay by card.
reservar||to reserve / to book|Quiero reservar una mesa.|I would like to reserve a table.
llevar||to take / to carry|Un café para llevar, por favor.|A coffee to go, please.
sin||without|Para mí, sin leche.|For me, without milk.
con||with|Quiero arroz con verduras.|I would like rice with vegetables.
frío||cold|El agua está fría.|The water is cold.
rico||tasty / delicious|La sopa está muy rica.|The soup is very tasty.
restaurante|el|restaurant|El restaurante abre a las ocho.|The restaurant opens at eight.
camarero|el|waiter|El camarero es muy amable.|The waiter is very kind.
postre|el|dessert|¿Quieres un postre?|Would you like dessert?`,
    city: `
plaza|la|square (town square)|Nos vemos en la plaza.|See you in the square.
tienda|la|shop / store|La tienda está cerrada.|The shop is closed.
supermercado|el|supermarket|Voy al supermercado.|I am going to the supermarket.
farmacia|la|pharmacy / drugstore|Hay una farmacia cerca.|There is a pharmacy nearby.
biblioteca|la|library|Estudio en la biblioteca.|I study at the library.
hospital|el|hospital|El hospital está lejos.|The hospital is far away.
banco|el|bank / bench|El banco abre a las nueve.|The bank opens at nine.
mercado|el|market|Compramos verduras en el mercado.|We buy vegetables at the market.
puente|el|bridge|Cruza el puente.|Cross the bridge.
esquina|la|corner|La cafetería está en la esquina.|The café is on the corner.
semáforo|el|traffic light|Espera en el semáforo.|Wait at the traffic light.
seguir||to follow / to continue|Sigue todo recto.|Go straight ahead.
girar||to turn|Tienes que girar a la derecha.|You have to turn right.
cruzar||to cross|Vamos a cruzar la calle.|We are going to cross the street.
recto||straight / straight ahead|Sigue recto hasta la plaza.|Go straight to the square.
enfrente||opposite / across from|La farmacia está enfrente.|The pharmacy is opposite.
al lado de||next to / beside|La tienda está al lado del banco.|The shop is next to the bank.
detrás de||behind|El jardín está detrás de la casa.|The garden is behind the house.
delante de||in front of|Te espero delante de la biblioteca.|I will wait for you in front of the library.
perdón||excuse me / sorry|Perdón, ¿dónde está la estación?|Excuse me, where is the station?`,
    market: `
tomate|el|tomato|Necesito dos tomates.|I need two tomatoes.
patata|la|potato|Quiero un kilo de patatas.|I would like a kilogram of potatoes.
cebolla|la|onion|La sopa lleva cebolla.|The soup contains onion.
zanahoria|la|carrot|Corto una zanahoria.|I am cutting a carrot.
plátano|el|banana|Como un plátano por la mañana.|I eat a banana in the morning.
limón|el|lemon|Quiero agua con limón.|I would like water with lemon.
arroz|el|rice|El arroz está listo.|The rice is ready.
pasta|la|pasta|Hoy cocino pasta.|Today I am cooking pasta.
huevo|el|egg|Necesito dos huevos.|I need two eggs.
queso|el|cheese|Me gusta el queso.|I like cheese.
pollo|el|chicken|Voy a preparar pollo.|I am going to prepare chicken.
pescado|el|fish (as food)|El pescado está fresco.|The fish is fresh.
carne|la|meat|No como carne.|I do not eat meat.
verdura|la|vegetable / vegetables|Como mucha verdura.|I eat a lot of vegetables.
aceite|el|oil|Necesito aceite para cocinar.|I need oil for cooking.
sal|la|salt|La sopa necesita sal.|The soup needs salt.
botella|la|bottle|Una botella de agua, por favor.|A bottle of water, please.
medio||half|Quiero medio kilo de tomates.|I would like half a kilogram of tomatoes.
fresco||fresh|Estas verduras son frescas.|These vegetables are fresh.
caro||expensive / costly|Este queso es caro.|This cheese is expensive.`,
    weekend: `
ayer||yesterday|Ayer fue un día tranquilo.|Yesterday was a quiet day.
semana|la|week|Esta semana tengo tiempo.|This week I have time.
lunes|el|Monday|La clase es el lunes.|The class is on Monday.
martes|el|Tuesday|El martes voy al cine.|On Tuesday I am going to the cinema.
miércoles|el|Wednesday|Nos vemos el miércoles.|See you on Wednesday.
jueves|el|Thursday|El jueves trabajo en casa.|On Thursday I work at home.
viernes|el|Friday|Los viernes ceno con amigos.|On Fridays I have dinner with friends.
sábado|el|Saturday|El sábado voy al mercado.|On Saturday I am going to the market.
noche|la|night|Leo por la noche.|I read at night.
hora|la|hour / time (clock time)|¿Qué hora es?|What time is it?
minuto|el|minute|Espera un minuto.|Wait a minute.
temprano||early|Me levanto temprano.|I get up early.
pronto||soon|Hasta pronto.|See you soon.
siempre||always|Siempre llevo agua.|I always carry water.
a veces||sometimes|A veces voy al cine.|Sometimes I go to the cinema.
nunca||never|Nunca tomo café por la noche.|I never drink coffee at night.
cine|el|cinema / movie theater|¿Vamos al cine?|Shall we go to the cinema?
pasear||to stroll / to go for a walk|Me gusta pasear por el parque.|I like strolling through the park.
dibujar||to draw|Ana quiere dibujar un árbol.|Ana wants to draw a tree.
quedar||to meet up / to arrange to meet|¿Quedamos a las seis?|Shall we meet at six?`,
    home: `
puerta|la|door|Cierra la puerta, por favor.|Close the door, please.
llave|la|key|No encuentro mi llave.|I cannot find my key.
cama|la|bed|La cama es muy cómoda.|The bed is very comfortable.
sofá|el|sofa / couch|El gato duerme en el sofá.|The cat sleeps on the sofa.
baño|el|bathroom / toilet|¿Dónde está el baño?|Where is the bathroom?
ducha|la|shower|La ducha no funciona.|The shower does not work.
salón|el|living room / lounge|Vemos la película en el salón.|We watch the film in the living room.
jardín|el|garden / yard|Hay flores en el jardín.|There are flowers in the garden.
nevera|la|fridge / refrigerator|La leche está en la nevera.|The milk is in the fridge.
lavadora|la|washing machine|La lavadora está en la cocina.|The washing machine is in the kitchen.
plato|el|plate / dish|Pon los platos en la mesa.|Put the plates on the table.
toalla|la|towel|Necesito una toalla limpia.|I need a clean towel.
limpio||clean|El baño está limpio.|The bathroom is clean.
sucio||dirty|Este vaso está sucio.|This glass is dirty.
grande||big / large|Tenemos una ventana grande.|We have a large window.
cómodo||comfortable / comfy|Este sofá es cómodo.|This sofa is comfortable.
abrir||to open|¿Puedes abrir la ventana?|Can you open the window?
cerrar||to close / to shut|Voy a cerrar la puerta.|I am going to close the door.
necesitar||to need|Necesito una silla más.|I need one more chair.
encontrar||to find|No puedo encontrar mis llaves.|I cannot find my keys.`,
    friends: `
familia|la|family|Mi familia vive aquí.|My family lives here.
madre|la|mother / mom / mum|Mi madre es profesora.|My mother is a teacher.
padre|el|father / dad|Mi padre cocina muy bien.|My father cooks very well.
hermano|el|brother|Tengo un hermano.|I have a brother.
hermana|la|sister|Mi hermana vive cerca.|My sister lives nearby.
pareja|la|partner (romantic)|Mi pareja habla inglés.|My partner speaks English.
vecino|el|neighbor / neighbour|Mi vecino es amable.|My neighbor is kind.
nombre|el|name|¿Cuál es tu nombre?|What is your name?
llamarse||to be called / to be named|Me llamo Sara.|My name is Sara.
conocer||to know (a person or place) / to meet|Quiero conocer a tus amigos.|I want to meet your friends.
hablar||to speak / to talk|Hablo un poco de español.|I speak a little Spanish.
escuchar||to listen / to listen to|Me gusta escuchar música.|I like listening to music.
contento||happy / pleased|Hoy estoy contento.|Today I am happy.
cansado||tired|Estoy un poco cansada.|I am a little tired.
ocupado||busy|Ahora estoy ocupado.|I am busy right now.
libre||free / available|¿Estás libre el sábado?|Are you free on Saturday?
amable||kind / friendly|Tu amiga es muy amable.|Your friend is very kind.
ayudar||to help|¿Me puedes ayudar?|Can you help me?
sentir||to feel / to be sorry|Lo siento mucho.|I am very sorry.
preocuparse||to worry|No te preocupes.|Do not worry.`,
    transport: `
autobús|el|bus|El autobús llega a las cinco.|The bus arrives at five.
tren|el|train|Quiero un billete de tren.|I would like a train ticket.
metro|el|subway / underground / metro|Voy al trabajo en metro.|I go to work by subway.
taxi|el|taxi / cab|Necesito un taxi.|I need a taxi.
bicicleta|la|bicycle / bike|Voy al parque en bicicleta.|I go to the park by bicycle.
coche|el|car|No tengo coche.|I do not have a car.
billete|el|ticket / banknote|¿Cuánto cuesta el billete?|How much is the ticket?
tarjeta|la|card|Pago con tarjeta.|I pay by card.
parada|la|stop (bus stop)|La parada está aquí.|The bus stop is here.
salida|la|exit / departure|¿Dónde está la salida?|Where is the exit?
entrada|la|entrance / admission ticket|La entrada está a la izquierda.|The entrance is on the left.
andén|el|platform (railway)|El tren sale del andén dos.|The train leaves from platform two.
viaje|el|trip / journey|¡Buen viaje!|Have a good trip!
llegar||to arrive / to get there|Voy a llegar a las seis.|I am going to arrive at six.
salir||to leave / to go out|El tren sale pronto.|The train leaves soon.
esperar||to wait / to hope|Tengo que esperar diez minutos.|I have to wait ten minutes.
subir||to get on / to go up|Vamos a subir al autobús.|We are going to get on the bus.
bajar||to get off / to go down|Tengo que bajar en la próxima parada.|I have to get off at the next stop.
ida y vuelta||round trip / return ticket|Quiero un billete de ida y vuelta.|I would like a return ticket.
a pie||on foot / walking|Voy a la biblioteca a pie.|I go to the library on foot.`,
    shopping: `
dinero|el|money|No llevo mucho dinero.|I do not have much money with me.
efectivo|el|cash|¿Puedo pagar en efectivo?|Can I pay in cash?
cambio|el|change (money) / exchange|Aquí tienes el cambio.|Here is your change.
recibo|el|receipt|Necesito un recibo.|I need a receipt.
talla|la|size (clothes)|¿Tienes una talla más grande?|Do you have a larger size?
ropa|la|clothes / clothing|Quiero comprar ropa.|I want to buy clothes.
camiseta|la|T-shirt / tee shirt|Esta camiseta es azul.|This T-shirt is blue.
pantalón|el|trousers / pants|Este pantalón es muy cómodo.|These trousers are very comfortable.
zapato|el|shoe|Este zapato es pequeño.|This shoe is small.
chaqueta|la|jacket|Necesito una chaqueta.|I need a jacket.
color|el|color / colour|¿Qué color prefieres?|Which color do you prefer?
azul||blue|Quiero la bolsa azul.|I want the blue bag.
negro||black|Me gusta el vestido negro.|I like the black dress.
blanco||white|Esta camisa es blanca.|This shirt is white.
probarse||to try on|¿Puedo probarme esta chaqueta?|Can I try on this jacket?
devolver||to return (an item) / to give back|Quiero devolver esta camiseta.|I want to return this T-shirt.
cambiar||to change / to exchange|Quiero cambiar la talla.|I want to exchange the size.
costar||to cost|¿Cuánto cuesta?|How much does it cost?
descuento|el|discount|¿Hay algún descuento?|Is there a discount?
abierto||open|El supermercado está abierto.|The supermarket is open.`,
    study: `
estudiar||to study|Estudio español cada día.|I study Spanish every day.
aprender||to learn|Quiero aprender palabras útiles.|I want to learn useful words.
escribir||to write|Voy a escribir un mensaje.|I am going to write a message.
entender||to understand|No entiendo esta pregunta.|I do not understand this question.
preguntar||to ask / to ask a question|¿Puedo preguntar una cosa?|May I ask something?
responder||to answer / to reply|Voy a responder al mensaje.|I am going to reply to the message.
repetir||to repeat / to say again|¿Puedes repetir, por favor?|Can you repeat that, please?
clase|la|class / lesson|La clase empieza a las nueve.|The class starts at nine.
profesor|el|teacher / professor|El profesor habla despacio.|The teacher speaks slowly.
estudiante|el|student|Soy estudiante.|I am a student.
cuaderno|el|notebook (paper)|Escribo en mi cuaderno.|I write in my notebook.
bolígrafo|el|pen / ballpoint pen|¿Tienes un bolígrafo?|Do you have a pen?
palabra|la|word|¿Qué significa esta palabra?|What does this word mean?
pregunta|la|question|Tengo una pregunta.|I have a question.
respuesta|la|answer / reply|No sé la respuesta.|I do not know the answer.
trabajo|el|work / job|Hoy tengo mucho trabajo.|I have a lot of work today.
reunión|la|meeting|La reunión es a las diez.|The meeting is at ten.
empezar||to start / to begin|Vamos a empezar la clase.|We are going to start the class.
terminar||to finish / to end|Quiero terminar este ejercicio.|I want to finish this exercise.
despacio||slowly|Habla más despacio, por favor.|Please speak more slowly.`,
    routine: `
levantarse||to get up|Me levanto a las siete.|I get up at seven.
desayunar||to have breakfast / to eat breakfast|Desayuno en casa.|I have breakfast at home.
comer||to eat / to have lunch|Quiero comer algo.|I want to eat something.
cenar||to have dinner / to eat dinner|Cenamos a las ocho.|We have dinner at eight.
dormir||to sleep|Necesito dormir más.|I need to sleep more.
acostarse||to go to bed|Me acuesto temprano.|I go to bed early.
ducharse||to shower / to take a shower|Me ducho por la mañana.|I shower in the morning.
lavarse||to wash oneself|Me lavo las manos.|I wash my hands.
vestirse||to get dressed|Voy a vestirme ahora.|I am going to get dressed now.
limpiar||to clean|Tengo que limpiar la cocina.|I have to clean the kitchen.
trabajar||to work|Trabajo de lunes a viernes.|I work from Monday to Friday.
volver||to return / to come back|Vuelvo a casa a las seis.|I come home at six.
hacer||to do / to make|¿Qué quieres hacer hoy?|What do you want to do today?
poner||to put / to place|Voy a poner la mesa.|I am going to set the table.
agua caliente|el|hot water|No hay agua caliente.|There is no hot water.
desayuno|el|breakfast|El desayuno está listo.|Breakfast is ready.
almuerzo|el|lunch|El almuerzo es a la una.|Lunch is at one.
sed|la|thirst|Tengo sed.|I am thirsty.
sueño|el|sleepiness / sleep / dream|Tengo sueño.|I am sleepy.
prisa|la|hurry / haste|No tengo prisa.|I am not in a hurry.`,
    travel: `
hotel|el|hotel|El hotel está en el centro.|The hotel is in the center.
reserva|la|reservation / booking|Tengo una reserva.|I have a reservation.
pasaporte|el|passport|Aquí está mi pasaporte.|Here is my passport.
maleta|la|suitcase|Mi maleta es pequeña.|My suitcase is small.
equipaje|el|luggage / baggage|¿Dónde puedo dejar el equipaje?|Where can I leave my luggage?
recepción|la|reception / front desk|Pregunta en recepción.|Ask at the front desk.
ascensor|el|elevator / lift|El ascensor está a la derecha.|The elevator is on the right.
piso|el|floor (building) / apartment|Mi habitación está en el segundo piso.|My room is on the second floor.
dirección|la|address / direction|¿Cuál es la dirección del hotel?|What is the hotel address?
centro|el|center / centre / downtown|El hotel está en el centro.|The hotel is downtown.
playa|la|beach|Vamos a ir a la playa.|We are going to the beach.
mapa|el|map|Necesito un mapa de la ciudad.|I need a map of the city.
turista|el|tourist|Soy turista.|I am a tourist.
vacaciones|las|vacation / holiday / holidays|Estoy de vacaciones.|I am on vacation.
incluir||to include|¿El precio incluye el desayuno?|Does the price include breakfast?
funcionar||to work (function) / to function|La llave no funciona.|The key does not work.
quedarse||to stay|Voy a quedarme dos noches.|I am going to stay for two nights.
ayuda|la|help / assistance|Necesito ayuda con mi maleta.|I need help with my suitcase.
problema|el|problem / issue|Hay un problema con la ducha.|There is a problem with the shower.
solo||alone / only|Viajo solo.|I travel alone.`,
    digital: `
móvil|el|mobile phone / cell phone / cellphone|Mi móvil no tiene batería.|My phone has no battery.
mensaje|el|message / text message|Te envío un mensaje.|I am sending you a message.
correo electrónico|el|email / e-mail|¿Cuál es tu correo electrónico?|What is your email address?
contraseña|la|password|No recuerdo mi contraseña.|I do not remember my password.
pantalla|la|screen|La pantalla es pequeña.|The screen is small.
cargador|el|charger|Necesito un cargador.|I need a charger.
batería|la|battery|Tengo poca batería.|My battery is low.
foto|la|photo / photograph / picture|Te mando una foto.|I am sending you a photo.
llamada|la|call / phone call|Tengo una llamada a las cinco.|I have a call at five.
enlace|el|link / hyperlink|Abre este enlace.|Open this link.
enviar||to send|Voy a enviar un correo.|I am going to send an email.
recibir||to receive / to get|Quiero recibir el mensaje.|I want to receive the message.
llamar||to call / to phone|Te voy a llamar mañana.|I am going to call you tomorrow.
guardar||to save / to keep|Quiero guardar esta foto.|I want to save this photo.
buscar en internet||to search online / to search the internet|Voy a buscar en internet.|I am going to search online.
conectarse||to connect / to go online|No puedo conectarme.|I cannot connect.
disponible||available|¿Estás disponible ahora?|Are you available now?
ahora||now / right now|Ahora no puedo hablar.|I cannot talk right now.
después||later / after / afterwards|Hablamos después.|We will talk later.
por favor||please|Repite, por favor.|Please repeat.`
  };
  for (const [topic,rows] of Object.entries(groups)) {
    for (const row of rows.trim().split('\n')) {
      const [es,article,en,example,translation]=row.split('|');
      D.words.push({id:D.words.length,topic,es,article,en,example,translation,note:''});
    }
  }
  // Alternative forms and common English equivalents are explicit, never guessed.
  const aliases={
    'patata':{es:['papa']},'plátano':{es:['banana']},'zumo':{es:['jugo']},
    'camarero':{es:['camarera','mesero','mesera']},'vecino':{es:['vecina']},
    'profesor':{es:['profesora','maestro','maestra']},'estudiante':{en:['student','pupil']},
    'móvil':{es:['celular','teléfono móvil'],en:['phone','mobile','cell']},
    'coche':{es:['carro','auto']},'ordenador':{es:['computadora']},
    'billete':{es:['boleto']},'nevera':{es:['refrigerador','heladera']},
    'bolígrafo':{es:['pluma','lapicero']},'pantalón':{es:['pantalones']},
    'café':{en:['coffee']},'té':{en:['tea']},'cena':{en:['dinner','supper']},
    'gustar':{en:['to like','to be pleasing']},'tomar':{en:['to take','to have','to drink']},
    'película':{en:['film','movie']},'pareja':{en:['partner']},'estación':{en:['train station','station']},
    'bajar':{en:['to get off','to go down','to descend']},'subir':{en:['to get on','to go up','to climb']}
  };
  for(const w of D.words){w.esAliases=aliases[w.es]?.es||[];w.enAliases=aliases[w.es]?.en||[];}
})();
