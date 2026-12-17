(()=>{
const D=window.POCO;
const sets=[
['basics','Everyday essentials',`
hola|hello|¡Hola! ¿Qué tal?|Hello! How are you?
adiós|goodbye|Adiós, hasta mañana.|Bye, see you tomorrow.
buenos días|good morning|Buenos días, Ana.|Good morning, Ana.
buenas tardes|good afternoon|Buenas tardes, ¿qué desea?|Good afternoon, what would you like?
buenas noches|good night / good evening|Buenas noches, que descanses.|Good night, sleep well.
de nada|you are welcome|De nada, un placer.|You are welcome, my pleasure.
hasta luego|see you later|¡Hasta luego, Marta!|See you later, Marta!
lo siento|I am sorry / sorry|Lo siento, llego tarde.|I am sorry, I am late.
no pasa nada|no worries / no problem|No pasa nada, te espero.|No worries, I will wait for you.
claro|of course / sure|Claro, puedo ayudarte.|Sure, I can help you.
quizá|maybe / perhaps|Quizá mañana.|Maybe tomorrow.
todavía|still / yet|Todavía tengo tiempo.|I still have time.
ya|already / now|Ya estoy aquí.|I am here now.
casi|almost|Ya son casi las tres.|It is almost three.
otra vez|again|¿Puedes decirlo otra vez?|Can you say it again?
un poco|a little / a bit|Hablo un poco de español.|I speak a little Spanish.
nada más|nothing else|Nada más, gracias.|Nothing else, thanks.
para llevar|to go / takeaway|Un té para llevar.|A tea to go.
de acuerdo|okay / agreed|De acuerdo, nos vemos allí.|Okay, see you there.
mucho gusto|nice to meet you|Mucho gusto, soy Leo.|Nice to meet you, I am Leo.`],
['actions','Essential verbs',`
ser|to be (identity)|Soy de Madrid.|I am from Madrid.
estar|to be (state or location)|Estoy en casa.|I am at home.
poder|to be able to / can|¿Puedo pasar?|May I come in?
saber|to know (a fact)|No sé la respuesta.|I do not know the answer.
decir|to say / to tell|¿Qué quieres decir?|What do you mean?
ver|to see / to watch|Quiero ver el mar.|I want to see the sea.
dar|to give|¿Me das un vaso?|Can you give me a glass?
venir|to come|¿Puedes venir hoy?|Can you come today?
traer|to bring|Traigo mi propia bolsa.|I am bringing my own bag.
dejar|to leave behind / to let|Dejo las llaves aquí.|I leave the keys here.
pasar|to pass / to spend time|Paso el día en casa.|I spend the day at home.
creer|to believe / to think|Creo que sí.|I think so.
pensar|to think / to plan|Pienso ir mañana.|I plan to go tomorrow.
preferir|to prefer|Prefiero el té.|I prefer tea.
elegir|to choose|Puedes elegir el color.|You can choose the color.
recordar|to remember|No recuerdo su nombre.|I do not remember their name.
olvidar|to forget|Siempre olvido algo.|I always forget something.
perder|to lose / to miss|No quiero perder el tren.|I do not want to miss the train.
usar|to use|¿Puedo usar tu móvil?|Can I use your phone?
beber|to drink|Quiero beber agua.|I want to drink water.`],
['weather','Weather & outdoors',`
el sol|sun|Hoy hace sol.|It is sunny today.
la lluvia|rain|Me gusta la lluvia.|I like the rain.
el viento|wind|Hace mucho viento.|It is very windy.
la nieve|snow|Hay nieve en la montaña.|There is snow on the mountain.
la nube|cloud|No hay ni una nube.|There is not a single cloud.
el cielo|sky|El cielo está gris.|The sky is gray.
el calor|heat|Hace calor aquí.|It is hot here.
el tiempo|weather / time|¿Qué tiempo hace?|What is the weather like?
llover|to rain|Va a llover.|It is going to rain.
el paraguas|umbrella|Llevo un paraguas.|I am carrying an umbrella.
el abrigo|coat|Ponte el abrigo.|Put on your coat.
la primavera|spring|Es primavera.|It is spring.
el verano|summer|En verano voy al mar.|In summer I go to the sea.
el otoño|autumn / fall|Me gusta el otoño.|I like autumn.
el invierno|winter|En invierno hace frío.|It is cold in winter.
el árbol|tree|Hay un árbol aquí.|There is a tree here.
la flor|flower|Esta flor es roja.|This flower is red.
el río|river|El río está cerca.|The river is nearby.
la montaña|mountain|Vamos a la montaña.|We are going to the mountains.
el mar|sea|Veo el mar.|I see the sea.`],
['cooking','Breakfast & snacks',`
la tostada|toast|Una tostada con tomate.|Toast with tomato.
el bocadillo|sandwich|Quiero un bocadillo de queso.|I would like a cheese sandwich.
la mantequilla|butter|Pan con mantequilla, por favor.|Bread and butter, please.
la mermelada|jam|¿Tienes mermelada?|Do you have jam?
la miel|honey|Tomo té con miel.|I drink tea with honey.
el yogur|yogurt / yoghurt|Desayuno un yogur.|I have yogurt for breakfast.
el zumo|juice|Un zumo de naranja.|An orange juice.
el hielo|ice|Sin hielo, por favor.|No ice, please.
el chocolate|chocolate|Me encanta el chocolate.|I love chocolate.
la galleta|cookie / biscuit|¿Quieres una galleta?|Do you want a cookie?
la tarta|cake|La tarta está rica.|The cake is delicious.
el helado|ice cream|Un helado de limón.|A lemon ice cream.
la sopa|soup|La sopa está caliente.|The soup is hot.
la ensalada|salad|Quiero una ensalada.|I would like a salad.
el jamón|ham|No como jamón.|I do not eat ham.
la fresa|strawberry|Esta fresa es dulce.|This strawberry is sweet.
dulce|sweet|El té está muy dulce.|The tea is very sweet.
salado|salty|El arroz está salado.|The rice is salty.
picante|spicy|¿Es picante?|Is it spicy?
la bebida|drink / beverage|La bebida está incluida.|The drink is included.`],
['planning','Making plans',`
la cita|appointment / date|Tengo una cita mañana.|I have an appointment tomorrow.
la fecha|date (calendar)|¿Cuál es la fecha?|What is the date?
el día|day|¡Que tengas un buen día!|Have a good day!
el mes|month|Este mes viajo poco.|I travel little this month.
el año|year|Este año aprendo español.|This year I am learning Spanish.
el fin de semana|weekend|Descanso el fin de semana.|I rest on the weekend.
pasado mañana|the day after tomorrow|Nos vemos pasado mañana.|See you the day after tomorrow.
antes|before / earlier|Llego antes de las ocho.|I arrive before eight.
entonces|then / so|Entonces, ¿quedamos aquí?|So, shall we meet here?
luego|later / then|Te llamo luego.|I will call you later.
junto a|next to|Estoy junto a la puerta.|I am next to the door.
allí|there|Nos vemos allí.|See you there.
a tiempo|on time|Llegamos a tiempo.|We arrive on time.
el plan|plan|Me gusta tu plan.|I like your plan.
confirmar|to confirm|Quiero confirmar la cita.|I want to confirm the appointment.
cancelar|to cancel|Necesito cancelar la reserva.|I need to cancel the booking.
invitar|to invite|Quiero invitar a Sara.|I want to invite Sara.
acompañar|to accompany / to go with|¿Me puedes acompañar?|Can you come with me?
me viene bien|that works for me|A las seis me viene bien.|Six works for me.
no puedo|I cannot / I can't|Hoy no puedo.|I cannot today.`],
['questions','Questions & connections',`
qué|what|¿Qué quieres?|What do you want?
quién|who|¿Quién viene?|Who is coming?
cuándo|when|¿Cuándo sales?|When do you leave?
cómo|how|¿Cómo estás?|How are you?
cuál|which / which one|¿Cuál prefieres?|Which one do you prefer?
cuánto|how much|¿Cuánto cuesta?|How much does it cost?
por qué|why|¿Por qué estudias español?|Why do you study Spanish?
porque|because|Voy porque quiero.|I am going because I want to.
pero|but|Quiero ir, pero no puedo.|I want to go, but I cannot.
aunque|although / even though|Voy aunque llueve.|I am going even though it is raining.
tampoco|neither / not either|Yo tampoco.|Me neither.
además|also / besides|Además, es barato.|Besides, it is cheap.
por eso|that is why|Por eso estoy aquí.|That is why I am here.
primero|first|Primero vamos a comer.|First we are going to eat.
al final|in the end|Al final, vamos juntos.|In the end, we are going together.
algo|something / anything|¿Quieres algo más?|Do you want anything else?
alguien|someone / somebody|¿Hay alguien aquí?|Is anyone here?
nadie|nobody / no one|No hay nadie.|There is nobody here.
demasiado|too much / too|Es demasiado caro.|It is too expensive.
bastante|enough / quite|Tengo bastante tiempo.|I have enough time.`]];
for(const [topic,name,rows] of sets){
 D.wordTopics.push({id:topic,name});
 for(const line of rows.trim().split('\n')){
 const [term,en,example,translation]=line.split('|'),article=term.match(/^(el|la) /)?.[1]||'';
 D.words.push({id:D.words.length,topic,article,es:article?term.slice(3):term,en,example,translation,esAliases:term==='el zumo'?['jugo']:[]});
 }
}
})();
