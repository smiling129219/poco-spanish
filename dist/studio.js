(() => {
  'use strict';
  const D=window.POCO;
  const $=s=>document.querySelector(s);
  const clean=(v,n=300)=>typeof v==='string'?v.slice(0,n):'';
  const fold=s=>String(s).toLowerCase().replace(/[áéíóúü]/g,c=>({á:'a',é:'e',í:'i',ó:'o',ú:'u',ü:'u'}[c]));
  const normalize=s=>String(s).normalize('NFC').toLowerCase().replace(/[¿?¡!.,;:”“"'()]/g,' ').replace(/[-–—]/g,' ').replace(/\s+/g,' ').trim();
  const stripEnglish=s=>normalize(s).replace(/^(?:to|a|an|the) /,'');
  const stripSpanish=s=>normalize(s).replace(/^(?:el|la|los|las|un|una|unos|unas) /,'');
  function checkWord(word,input,direction){
    const norm=direction==='es'?stripSpanish:stripEnglish;
    const targets=direction==='es'?[word.es,...(word.esAliases||[])]:[...word.en.split('/').map(t=>t.replace(/\([^)]*\)/g,'').trim()),...(word.enAliases||[])];
    const answer=norm(input);
    if(!answer)return {status:'empty',expected:direction==='es'?word.es:word.en};
    if(targets.some(t=>norm(t)===answer))return {status:'correct',expected:direction==='es'?word.es:word.en};
    if(targets.some(t=>fold(norm(t))===fold(answer)))return {status:'accent',expected:direction==='es'?word.es:word.en};
    return {status:'different',expected:direction==='es'?word.es:word.en};
  }
  function writingNotes(text){
    const notes=[];
    const rules=[
      [/\bsoy (?:muy |un poco )?cansad[oa]\b/iu,'Try “Estoy cansado/cansada”.','Use estar for how you feel.'],
      [/\b(?:soy|estoy) hambre\b/iu,'Try “Tengo hambre”.','Spanish uses tener hambre: literally “to have hunger”.'],
      [/\b(?:soy|estoy) sed\b/iu,'Try “Tengo sed”.','Spanish uses tener sed for being thirsty.'],
      [/\byo querer\b/iu,'Try “Yo quiero…” or simply “Quiero…”.','With yo, the present form of querer is quiero.'],
      [/\byo tener\b/iu,'Try “Tengo…”.','With yo, the present form of tener is tengo.'],
      [/\bme gusto\b/iu,'To say “I like it”, try “Me gusta…”.','With gustar, the thing you like determines gusta or gustan.'],
      [/\bme gusta (?:los libros|las peliculas|las manzanas|las naranjas|las verduras)\b/iu,'Use “Me gustan…” with these plural nouns.','For example: Me gustan los libros.'],
      [/\bme gustan (?:leer|cocinar|caminar|escuchar)\b/iu,'Use “Me gusta…” before an infinitive.','For example: Me gusta cocinar.'],
      [/\b(?:una|la) camiseta (?:negro|blanco|pequeno)\b/iu,'Match the adjective to camiseta: negra, blanca, pequeña.','Camiseta is feminine.'],
      [/\b(?:la|una) casa pequeno\b/iu,'Try “una casa pequeña”.','Casa is feminine singular.'],
      [/\bsoy de el\b/iu,'Use “del” when de meets el.','For example: Soy del norte.']
    ];
    if(/\byo querer\b/i.test(text)&&/\bcaf[eé]/i.test(text))notes.push({title:text.replace(/\byo querer\b/i,'Yo quiero').replace(/\buna caf[eé]/i,'un café').replace(/\bcafe\b/gi,'café'),detail:'Use quiero for “I want”. A coffee is un café.'});
    if(/\bcafe\b/i.test(text))notes.push({title:'Write “café” with an accent.',detail:'The final syllable is stressed.'});
    if(/\buna caf[eé]/i.test(text))notes.push({title:'Try “un café”.',detail:'Café is masculine.'});
    if(/\b(?:yo )?quieres (?:un|una)\b/i.test(text)&&!/[?¿]/.test(text))notes.push({title:'Ordering for yourself? Try “quiero”.',detail:'Quieres means “you want”.'});
    const n=fold(text).replaceAll('ñ','n');
    for(const [pattern,title,detail]of rules)if(pattern.test(n)&&!(notes.length&&title.includes("Yo quiero")))notes.push({title,detail});
    if(/\b(?:i want|i would|can i|please|thank you|hello)\b/.test(n))notes.push({title:'Try writing your reply in Spanish.',detail:'Use the English task and the Spanish phrase bank to help.'});
    return notes.slice(0,2);
  }
  function matchReply(scene,index,text,slots={}){
    const current=scene.steps[index];if(!current)return null;
    let n=fold(text).trim();
    // A declined option followed by a positive preference should not win the match.
    const clauses=n.split(/[,;]|\bpero\b/).map(t=>t.trim()).filter(Boolean);
    if(index===0&&['coffee-run','groceries','lunch','weekend-plans'].includes(scene.id)&&clauses.length>1){const positive=clauses.filter(t=>!/^no\b/.test(t)&&!/^(?:muchas )?gracias[.! ]*$|^por favor[.! ]*$/.test(t));if(positive.length)n=positive.join(' ');}
    if(index===0&&['coffee-run','groceries','lunch','weekend-plans'].includes(scene.id)&&/^no\b/.test(n)&&!/^no como carne\b/.test(n))return null;
    for(const choice of current.choices){
      const match=choice.pattern.exec(n);
      if(match&&(!choice.when||choice.when(slots))){
        const values={...slots,...choice.slots};
        if(values.captureName){values.name=(match[values.captureName]||'Sara').trim().split(/\s+/).slice(0,3).join(' ');values.name=values.name.charAt(0).toUpperCase()+values.name.slice(1);delete values.captureName;}
        return {slots:values,reply:formatReply(choice.reply,values)};
      }
    }
    return null;
  }
  function formatReply(template,slots){
    const values={...slots,total:((Number(slots.drinkPrice)||0)+(Number(slots.sizeExtra)||0)+(Number(slots.foodExtra)||0)).toFixed(2).replace('.',','),marketTotal:((Number(slots.quantity)||1)*3).toFixed(2).replace('.',',')};
    return template.replace(/\{([a-zA-Z]+)\}/g,(_,k)=>values[k]??'');
  }
  function validateExtras(raw={}){
    const customWords=Array.isArray(raw.customWords)?raw.customWords.slice(0,5000).filter(w=>w&&/^u_[a-z0-9_-]{1,70}$/i.test(w.id)&&clean(w.es,80).trim()&&clean(w.en,150).trim()).map(w=>({id:w.id,book:clean(w.book,50),es:clean(w.es,80).trim(),en:clean(w.en,150).trim(),article:['el','la','los','las',''].includes(w.article)?w.article:'',example:clean(w.example,300),translation:clean(w.translation,300),note:'Your own word or phrase.',topic:'mine',esAliases:[],enAliases:[]})):[];
    const seen=new Set();const uniqueWords=customWords.filter(w=>!seen.has(w.id)&&seen.add(w.id));
    const writing={active:null,records:[]};
    function session(s){
      const scenario=D.dialogues.find(d=>d.id===s?.scenario);
      if(!scenario)return null;
      const slots={};for(const [k,v]of Object.entries(s.slots||{}))if(/^[a-zA-Z]{1,30}$/.test(k)&&['string','number','boolean'].includes(typeof v))slots[k]=typeof v==='string'?v.slice(0,100):v;
      const messages=Array.isArray(s.messages)?s.messages.slice(-80).filter(m=>m&&['user','partner'].includes(m.role)&&typeof m.text==='string').map(m=>({role:m.role,text:m.text.slice(0,800),notes:Array.isArray(m.notes)?m.notes.slice(0,2).filter(n=>n&&typeof n.title==='string'&&typeof n.detail==='string').map(n=>({title:n.title.slice(0,180),detail:n.detail.slice(0,250)})):[],miss:!!m.miss})):[];
      if(!messages.length)return null;
      const index=Math.max(0,Math.min(scenario.steps.length,Math.floor(Number(s.index)||0)));
      return {scenario:s.scenario,index,slots,messages,done:index===scenario.steps.length,date:clean(s.date,10),draft:clean(s.draft,400),reflection:clean(s.reflection,500),hints:Math.max(0,Math.min(100,Number(s.hints)||0))};
    }
    writing.active=session(raw.writing?.active);
    writing.records=Array.isArray(raw.writing?.records)?raw.writing.records.slice(0,12).map(session).filter(Boolean):[];
    return {customWords:uniqueWords,wordMode:['es','en','mixed','recall'].includes(raw.wordMode)?raw.wordMode:'es',wordTopic:['mix','mine','retry','due',...uniqueWords.map(w=>'book:'+w.book),...D.wordTopics.map(t=>t.id)].includes(raw.wordTopic)?raw.wordTopic:'mix',writing};
  }
  let api,bag=[],position=0,result=null,wordInput='',hintShown=false,wordBatch=0,browsing=false,search='',showPhrases=false,showExample=false,libraryPage=0;
  const state=()=>api.getState();
  const words=()=>[...D.words,...state().customWords];
  const topicName=id=>id.startsWith('book:')?id.slice(5):id==='retry'?'Tricky words':id==='due'?'Due for review':id==='mine'?'My own words':D.wordTopics.find(t=>t.id===id)?.name||'Daily mix';
  const esc=s=>api.esc(s);
  const currentWord=()=>words().find(w=>String(w.id)===String(bag[position]));
  const direction=()=>state().wordMode==='mixed'?(position%2?'en':'es'):state().wordMode;
  function init(context){
    api=context;
    document.addEventListener('submit',e=>{if(e.target.id==='word-form'){e.preventDefault();checkCurrentWord();}if(e.target.id==='dialogue-form'){e.preventDefault();sendReply();}if(e.target.id==='custom-word-form'){e.preventDefault();saveCustomWord();}});
    document.addEventListener('input',e=>{
      if(e.target.id==='word-input')wordInput=e.target.value;
      if(e.target.id==='dialogue-input'&&state().writing.active){state().writing.active.draft=e.target.value;api.save();const n=$('#draft-counter');if(n)n.textContent=`${e.target.value.length}/400`;}
      if(e.target.id==='word-search'){search=e.target.value;libraryPage=0;const area=$('#library-results');if(area)area.innerHTML=libraryResults();}
      if(e.target.id==='dialogue-reflection'&&state().writing.active){state().writing.active.reflection=e.target.value;const r=state().writing.records.find(item=>item.scenario===active().scenario&&JSON.stringify(item.messages)===JSON.stringify(active().messages));if(r)r.reflection=e.target.value;api.save();}
    });
  }
  function enterWords(){if(!bag.length||(position<bag.length&&!currentWord()))startBatch();}
  function startBatch(forcedId=null){
    const all=words().filter(w=>inScope(w));
    const due=all.filter(w=>state().words[w.id]&&state().words[w.id].due<=Date.now()).sort((a,b)=>state().words[a.id].due-state().words[b.id].due);
    const fresh=all.filter(w=>!state().words[w.id]);
    // Rotate the new-word pool between batches while keeping due reviews first.
    const start=fresh.length?(wordBatch*10)%fresh.length:0;
    let candidates=[...due,...fresh.slice(start),...fresh.slice(0,start)];
    if(!candidates.length||state().wordTopic==='retry')candidates=all;
    if(wordBatch>0&&!forcedId&&candidates.length>1)for(let i=candidates.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[candidates[i],candidates[j]]=[candidates[j],candidates[i]];}
    if(state().wordTopic==='mix')candidates.sort((a,b)=>Number(!state().words[a.id])-Number(!state().words[b.id]));
    bag=[...new Set(candidates.map(w=>w.id))].slice(0,10);
    if(forcedId!==null)bag=[forcedId,...bag.filter(id=>String(id)!==String(forcedId))].slice(0,10);
    position=0;result=null;wordInput='';hintShown=false;wordBatch++;browsing=false;
  }
  function parseBook(raw){
    const seen=new Set(),rows=[],bad=[];let duplicates=0;
    const lines=raw.replace(/^\uFEFF/,'').split(/\r?\n/);
    for(const [i,line] of lines.entries()){
      if(!line.trim()||line.startsWith('#'))continue;
      const sep=['\t','|',';',' — ',' - ',','].find(x=>line.includes(x));
      if(!sep){bad.push(i+1);continue;}
      let cols=[],cell='',quoted=false;
      for(let p=0;p<line.length;p++){
        if(line[p]==='"'){if(quoted&&line[p+1]==='"'){cell+='"';p++;}else quoted=!quoted;}
        else if(!quoted&&line.startsWith(sep,p)){cols.push(cell.trim());cell='';p+=sep.length-1;}
        else cell+=line[p];
      }
      cols.push(cell.trim());
      let [es,en,example='',translation='']=cols;
      if(/^(spanish|es|español|西语|西班牙语)$/i.test(es)&&/^(english|en|inglés|英语|英文|释义)$/i.test(en))continue;
      if(quoted||!es||!en||!/[a-záéíóúüñ]/i.test(es)||cols.length>4||es.length>80||en.length>150||example.length>300||translation.length>300){bad.push(i+1);continue;}
      const article=es.match(/^(el|la|los|las) +/i)?.[1]?.toLowerCase()||'';
      if(article)es=es.slice(article.length).trim();
      if(!es){bad.push(i+1);continue;}
      const k=normalize(es);if(seen.has(k)){duplicates++;continue;}seen.add(k);
      rows.push({es,en,article,example,translation,topic:'mine'});
    }
    return {rows,bad,duplicates};
  }
  let pending=[];
  function importBook(){
    pending=[];
    api.openModal(api.modalHead('Import a wordbook')+`<div class="modal-body importer"><p>Choose a UTF-8 CSV, TSV or TXT file, or paste columns from a spreadsheet. Use one word per line. Spanish and English are required, examples and their translations are optional.</p>
    <label>Book name<input id="book-name" class="word-input" maxlength="50" value="My book ${books().length+1}"></label>
    <input type="file" id="book-file" accept=".csv,.tsv,.txt">
    <label>Or paste your list<textarea id="book-text" class="response-input" rows="5" placeholder="la mochila,backpack&#10;el reloj,watch&#10;quedar,meet up"></textarea></label>
    <button class="secondary" id="sample">Try a sample</button> <button class="primary" id="preview-book">Preview words</button>
    <div id="book-preview" aria-live="polite"></div></div>`);
    const area=$('#book-text'),name=$('#book-name'),preview=$('#book-preview');
    const reset=()=>{pending=[];preview.textContent='';};
    area.oninput=name.oninput=reset;
    $('#sample').onclick=()=>{area.value='Spanish,English,Example,Translation\nla mochila,backpack,Mi mochila es azul.,My backpack is blue.\nel reloj,watch\nquedar,to meet up';reset();};
    $('#book-file').onchange=async e=>{
      reset();const f=e.target.files[0];if(!f)return;
      if(f.size>2000000||!/[.](csv|tsv|txt)$/i.test(f.name)){preview.textContent='Choose a text file under 2 MB.';return;}
      try{area.value=new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer());name.value=f.name.replace(/\.[^.]+$/,'').slice(0,50);$('#preview-book').click();}
      catch{preview.textContent='Save the file as UTF-8 or paste its columns here.';}
    };
    $('#preview-book').onclick=()=>{
      const book=name.value.trim();if(!book){preview.textContent='Give this book a name first.';return;}
      const parsed=parseBook(area.value),known=new Set(state().customWords.filter(w=>w.book===book).map(w=>normalize(w.es)));
      pending=parsed.rows.filter(w=>!known.has(normalize(w.es)));
      const space=5000-state().customWords.length;
      preview.innerHTML=`<p><b>${pending.length} new in this book</b> · ${parsed.duplicates+parsed.rows.length-pending.length} duplicates · ${parsed.bad.length} invalid</p>${parsed.bad.length?'<p>Check lines '+parsed.bad.slice(0,15).join(', ')+'</p>':''}<div class="preview-rows">${pending.map(w=>'<p>'+esc(w.article+' '+w.es)+' · '+esc(w.en)+'</p>').join('')}</div>${pending.length>space?'<p>Room for '+space+' more personal words. Please shorten this list.</p>':pending.length?'<button id="commit-book" class="primary">Import and practice</button>':''}`;
      if($('#commit-book'))$('#commit-book').onclick=()=>{
        const s=state(),stamp=Date.now().toString(36),before=s.customWords,previous=s.wordTopic;
        s.customWords=before.concat(pending.map((w,i)=>({...w,book,id:'u_'+stamp+'_'+i})));
        s.wordTopic='book:'+book;
        if(!api.save()){s.customWords=before;s.wordTopic=previous;preview.textContent='Storage is full or disabled. No changes saved.';return;}
        api.closeModal();search='';libraryPage=0;startBatch();api.render();api.toast('Imported '+pending.length+' words.');pending=[];
      };
    };
  }
  const books=()=>[...new Set(state().customWords.map(w=>w.book).filter(Boolean))];
  function inScope(w){
    const t=state().wordTopic;
    return t==='mix'||t===w.topic||(w.book&&t==='book:'+w.book)||(t==='due'&&state().words[w.id]?.due<=Date.now())||(t==='retry'&&state().words[w.id]?.weak);
  }
  function rail(){
    const w=currentWord();
    return `<aside class="lab-rail"><header><h2>This round</h2><button class="text-button" data-action="studio-new-batch">Shuffle</button></header><div class="round-list">${bag.map((id,i)=>{
      const v=words().find(x=>x.id===id);if(!v)return '';
      return `<button data-action="studio-jump" data-index="${i}" class="${i===position?'current':''}" ${i<position?'disabled':''}><small>${i<position?'✓':String(i+1).padStart(2,'0')}</small><span>${esc((direction()==='en'&&state().wordMode!=='mixed'||state().wordMode==='mixed'&&i%2)?v.es:v.en)}</span><small>${i<position?'Done':i===position?'Now':state().words[id]?'Review':'New'}</small></button>`;
    }).join('')}</div></aside>`;
  }
  function club(){
    return `<section class="club"><div class="section-head"><h1>Story club</h1><button class="secondary" data-action="navigate" data-page="writing">My conversations</button></div><p>Type a conversation in Spanish. Five turns, English hints and a personal review. No microphone needed.</p><div class="scene-grid">${D.dialogues.map(d=>`<button class="scene-card" data-action="studio-club" data-id="${d.id}"><span class="card-icon ${d.color}">${d.icon}</span><h3>${esc(d.title)}</h3><p>${esc(d.partner)}</p></button>`).join('')}</div></section>`;
  }
  function recap(s,d){
    const titles={
      'coffee-run':['la tostada','para llevar','¿Me pone un café descafeinado?','Could I have a decaf coffee?'],
      groceries:['la bolsa','el kilo','¿Me da medio kilo de peras?','Could I have half a kilo of pears?'],
      lunch:['la cuenta','el postre','¿Podemos pagar por separado?','Can we pay separately?'],
      appointment:['la cita','cambiar','¿Tiene un hueco el martes?','Do you have a slot on Tuesday?'],
      'weekend-plans':['quedar','el sábado','¿Y si quedamos un poco más tarde?','What if we meet a little later?'],
      neighbor:['el vecino','ayudar','¿Te apetece tomar algo?','Would you like to get a drink?'],
      'hotel-stay':['la reserva','la maleta','¿Puedo dejar aquí el equipaje?','Can I leave my luggage here?'],
      'change-size':['la talla','el recibo','¿La tiene en otro color?','Do you have it in another color?']
    };
    const [a,b,es,en]=titles[d.id],mistakes=s.messages.filter(m=>m.role==='user'&&m.notes?.length);
    return `<div class="recap"><h3>Review your lines</h3>${mistakes.length?mistakes.map(m=>`<blockquote lang="es">${esc(m.text)}</blockquote>${m.notes.map(n=>'<p><b>'+esc(n.title)+'</b> '+esc(n.detail)+'</p>').join('')}`).join(''):'<p>No matching error patterns. Compare your wording with these examples.</p>'}
    <h3>Words to reuse</h3>${[a,b].map(term=>{const w=D.words.find(w=>w.es===stripSpanish(term));return w?`<button class="secondary" data-action="save-word" data-id="${w.id}">＋ ${esc(term)} · ${esc(w.en)}</button>`:''}).join(' ')}
    <h3>Try a new sentence</h3><p lang="es">${es} <button class="icon-button" data-action="listen" aria-label="Listen to the new sentence" data-text="${es}">${api.icon('sound')}</button></p><p>${en}</p>
    <details><summary>Compare five sample replies</summary>${d.steps.map(t=>'<p>'+esc(t.example)+'<br>'+esc(t.meaning)+'</p>').join('')}</details></div>`;
  }
  function drawWords(){
    const s=state(),w=currentWord(),done=position>=bag.length;
    const header=`<div class="lab-title"><h1>Word lab</h1><div><button class="secondary" data-action="studio-add-word">＋ Add word</button> <button class="primary" data-action="studio-import">Import wordbook</button></div></div>`;
    return `${header}<div class="studio-toolbar"><div class="studio-field"><label for="word-topic">Wordbook or topic</label><select id="word-topic" data-studio-select="topic"><option value="mix" ${s.wordTopic==='mix'?'selected':''}>Daily mix · due & new</option>${[['due','Due for review'],['retry','Tricky words'],...books().map(b=>['book:'+b,b])].map(([id,label])=>`<option value="${esc(id)}" ${s.wordTopic===id?'selected':''}>${esc(label)}</option>`).join('')}${D.wordTopics.map(t=>`<option value="${t.id}" ${s.wordTopic===t.id?'selected':''}>${esc(t.name)}</option>`).join('')}<option value="mine" ${s.wordTopic==='mine'?'selected':''}>My own words (${s.customWords.length})</option></select></div><div class="studio-field"><label for="word-mode">Practice mode</label><select id="word-mode" data-studio-select="mode">${[['es','English → write Spanish'],['en','Spanish → write the English meaning'],['mixed','Mix both directions'],['recall','Recall aloud → reveal']].map(([v,t])=>`<option value="${v}" ${s.wordMode===v?'selected':''}>${t}</option>`).join('')}</select></div></div>
      <div class="studio-stats"><span><b>${D.words.length}</b> everyday words</span><span><b>${s.customWords.length}</b> your own words</span><span><b>${words().filter(w=>s.words[w.id]?.due<=Date.now()).length}</b> ready to revisit</span><div class="studio-links"><button class="text-button" data-action="studio-browse">${browsing?'Back to practice':'All words'}</button><button class="text-button" data-action="studio-tricky">Tricky words · ${Object.values(s.words).filter(v=>v.weak).length}</button></div></div>
      ${browsing?libraryHTML():done?`<div class="empty-state"><div class="complete-mark">✳</div><h2>${bag.length?'Round complete.':'A little breathing room.'}</h2><p>${bag.length?'You practiced this set. You can revisit a tricky word later or try a conversation.':s.wordTopic==='retry'?'No tricky words right now. Choose a topic to start a new round.':s.wordTopic==='mine'?'Add a word or phrase from your textbook to start your own collection.':'No words are due in this mix right now. Choose a topic to practice freely, or try a conversation.'}</p><div class="inline-controls" style="justify-content:center">${api.primary('studio-new-batch','Try another set')}<button class="secondary" data-action="navigate" data-page="writing">Write a little conversation ↗</button></div></div>`:`<div class="typing-layout"><section class="typing-card"><div class="flash-top"><span>${esc(topicName(w.topic)).toUpperCase()} · ${position+1} / ${bag.length}</span>${direction()==='es'&&!result?'':`<button class="icon-button" data-action="listen" data-text="${esc(w.es)}" aria-label="Listen to the word">${api.icon('sound')}</button>`}</div><div class="progress-track"><span style="width:${position/bag.length*100}%"></span></div><div class="type-direction">${direction()==='en'?'READ THE SPANISH · WRITE THE ENGLISH MEANING':direction()==='recall'?'THINK IN ENGLISH · SAY IT IN SPANISH':'READ THE ENGLISH · WRITE THE SPANISH'}</div><div class="typing-prompt" ${direction()==='en'?'lang="es"':''}>${esc(direction()==='en'?`${w.article?w.article+' ':''}${w.es}`:w.en)}</div>
      ${direction()==='recall'?result?answerPanel(w):`<p class="helper">Try saying it aloud before you peek.</p><div class="mt">${api.primary('studio-reveal','Show me the word')}</div>`:`<form id="word-form"><label class="sr-only" for="word-input">${direction()==='en'?'Your English answer':'Your Spanish answer'}</label><input id="word-input" class="word-input" type="text" maxlength="160" lang="${direction()==='en'?'en':'es'}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${direction()==='en'?'What does it mean in English?':'Write the Spanish word or phrase…'}" value="${esc(wordInput)}" ${result?'readonly':''} aria-describedby="word-feedback">${!result?`<div class="input-helpers"><div class="accent-keys" aria-label="Spanish characters">${(direction()==='en'?[]:['á','é','í','ó','ú','ü','ñ']).map(c=>`<button type="button" data-action="studio-accent" data-char="${c}">${c}</button>`).join('')}</div><button type="button" class="text-button" data-action="studio-word-hint">A little hint</button></div>${hintShown?`<div class="typing-hint">${direction()==='es'?`Starts with <b>${esc(w.es[0])}</b> · ${w.es.replace(/\s/g,'').length} letters${w.article?` · article: ${esc(w.article)}`:''}`:`Example: <span lang="es">${esc(w.example||w.es)}</span>`}</div>`:''}<button class="primary" type="submit">Check my answer ${api.icon('arrow')}</button><button type="button" class="text-button reveal-link" data-action="studio-reveal">I don’t know yet · show me</button>`:answerPanel(w)}</form>`}
      </section>${rail()}</div>`}`;
  }
  function answerPanel(w){
    const statuses={correct:['¡Muy bien! You remembered it.','correct'],accent:['You’ve got the word. Check the accent.','accent'],different:['A useful word to come back to.','different'],revealed:['Here’s the word. Try saying it once.','revealed'],self:['You checked your own wording.','self']};
    const [title,status]=statuses[result?.status]||statuses.revealed;
    return `<div id="word-feedback" class="typed-feedback ${status}" role="status"><strong>${title}</strong><div class="typed-solution" lang="es">${esc((w.article?w.article+' ':'')+w.es)}</div><p>${esc(w.en)}</p>${w.example?`<p class="typed-example" lang="es">${esc(w.example)}</p><p class="translation">${esc(w.translation)}</p>`:''}${w.note?`<p class="lesson-hint">${esc(w.note)}</p>`:''}${status==='different'?`<p class="discreet">The local checker recognizes a fixed list of answers. Your wording may still work. Compare meanings before self-checking.</p><button type="button" class="text-button mt" data-action="studio-self-check">My wording means the same thing · self-check</button>`:''}</div><div class="answer-actions"><button class="primary" type="button" data-action="studio-next-word">Next little word ${api.icon('arrow')}</button><button class="secondary" type="button" data-action="studio-retry-word">Write it once more</button></div><p class="discreet">${['correct','self'].includes(status)?'Next schedules a longer review.':'Next keeps this word close for another review.'}</p>`;
  }
  function libraryHTML(){return `<section class="wordbook"><div class="section-head"><h2>Your everyday wordbook</h2><span class="muted small-heading">${esc(topicName(state().wordTopic))}</span></div><label class="sr-only" for="word-search">Search words in Spanish or English</label><input type="search" id="word-search" class="word-input" placeholder="Search in Spanish or English…" value="${esc(search)}"><div id="library-results">${libraryResults()}</div></section>`;}
  function libraryResults(){
    const list=words().filter(w=>(inScope(w))&&fold(`${w.es} ${w.en}`).includes(fold(search)));
    const start=libraryPage*20;
    return `<p class="discreet">${list.length} words found${list.length?` · showing ${start+1}–${Math.min(start+20,list.length)}`:''}</p><div class="wordbook-rows">${list.slice(start,start+20).map(w=>`<div class="wordbook-row"><div><strong lang="es">${esc((w.article?w.article+' ':'')+w.es)}</strong><span>${esc(w.en)}</span>${w.example?`<small lang="es">${esc(w.example)}</small>`:''}</div><div class="inline-controls"><button class="icon-button" data-action="listen" data-text="${esc(w.es)}" aria-label="Listen to ${esc(w.es)}">${api.icon('sound')}</button><button class="secondary compact" data-action="studio-practice-word" data-id="${esc(w.id)}">Practice</button></div></div>`).join('')}</div>${!list.length?'<p class="lesson-hint">No matching words yet. Try a different search or add your own word.</p>':''}<div class="library-paging"><button class="secondary" data-action="studio-library-page" data-page="${libraryPage-1}" ${libraryPage===0?'disabled':''}>← Previous</button><button class="secondary" data-action="studio-library-page" data-page="${libraryPage+1}" ${start+20>=list.length?'disabled':''}>Next →</button></div>`;
  }
  function checkCurrentWord(){const w=currentWord();if(result){nextWord();return;}if(!w)return;wordInput=$('#word-input')?.value||'';result=checkWord(w,wordInput,direction());if(result.status==='empty'){result=null;api.toast('Try a word first, or choose “show me”.');return;}api.render();}
  function nextWord(){const w=currentWord();if(!w||!result)return;const weak=!['correct','self'].includes(result.status);api.rateWord(w,['correct','self'].includes(result.status)?'good':result.status==='accent'?'hard':'again');state().words[w.id].weak=weak;api.save();position++;result=null;wordInput='';hintShown=false;api.render();$('#word-input')?.focus({preventScroll:true});}
  function addWord(){api.openModal(`${api.modalHead('A word from your own life')}<div class="modal-body"><p class="muted small-heading">A word from your textbook, a useful phrase, something you want to say.</p><form id="custom-word-form"><div class="studio-field mt"><label for="custom-es">Spanish word or phrase</label><input id="custom-es" class="word-input" maxlength="80" required placeholder="e.g. hasta mañana"></div><div class="studio-field mt"><label for="custom-en">English meaning</label><input id="custom-en" class="word-input" maxlength="150" required placeholder="e.g. see you tomorrow"></div><div class="studio-field mt"><label for="custom-example">A Spanish example (optional)</label><input id="custom-example" class="word-input" maxlength="300" placeholder="¡Hasta mañana, Sara!"></div><div class="studio-field mt"><label for="custom-translation">Example in English (optional)</label><input id="custom-translation" class="word-input" maxlength="300" placeholder="See you tomorrow, Sara!"></div><button type="submit" class="primary mt">Add to my words ＋</button></form></div>`);}
  function saveCustomWord(){
    const es=$('#custom-es').value.trim(),en=$('#custom-en').value.trim();if(!es||!en){api.toast('Add both the Spanish word and its English meaning.');return;}
    if(state().customWords.length>=5000){api.toast('Your collection holds up to 5,000 personal words. Export a backup to keep a copy.');return;}
    const existing=words().find(w=>normalize(w.es)===normalize(es));
    if(existing){api.toast('That word is already in your wordbook. Try searching for it.');return;}
    const id=`u_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`;
    state().customWords.push({id,es,en,article:'',example:$('#custom-example').value.trim(),translation:$('#custom-translation').value.trim(),note:'Your own word or phrase.',topic:'mine',esAliases:[],enAliases:[]});
    state().wordTopic='mine';api.save();api.closeModal();startBatch(id);api.render();api.toast('A little word, made yours.');
  }
  function dialogue(){return D.dialogues.find(d=>d.id===state().writing.active?.scenario);}
  function active(){return state().writing.active;}
  function startDialogue(id){const d=D.dialogues.find(d=>d.id===id);if(!d)return;state().writing.active={scenario:id,index:0,slots:{},messages:[{role:'partner',text:d.opening}],done:false,date:api.date,draft:'',reflection:'',hints:0};showPhrases=false;showExample=false;api.save();api.render();}
  function drawWriting(){
    const s=active(),d=dialogue();
    if(!s||!d)return writingHome();
    const current=d.steps[s.index];
    return `<button class="text-button back" data-action="studio-writing-home">${api.icon('back')} All little conversations</button><div class="writing-heading">${api.intro('WRITING ROOM · '+d.place,d.title,d.description)}<span class="simulation-badge">LOCAL SIMULATION</span></div><div class="writing-layout"><section class="chat-card"><header class="chat-header"><div class="chat-avatar ${d.color}" aria-hidden="true">${d.icon}</div><div><h2>${esc(d.partner)}</h2><p>${s.done?'A little conversation, completed.':`Turn ${s.index+1} of ${d.steps.length} · your words, your pace`}</p></div><button class="icon-button" data-action="studio-export-chat" aria-label="Download this conversation">↓</button></header><div class="chat-log" id="chat-log" role="log" aria-label="Your practice conversation">${s.messages.map((m,i)=>messageHTML(m,i)).join('')}</div>${s.done?summaryHTML(s,d):`<div class="chat-composer"><div class="current-task"><span class="eyebrow">YOUR LITTLE TASK</span><p>${esc(current.task)}</p></div><form id="dialogue-form"><label class="sr-only" for="dialogue-input">Your reply in Spanish</label><textarea id="dialogue-input" class="response-input" lang="es" maxlength="400" rows="3" placeholder="Write your Spanish reply…" aria-describedby="composer-help">${esc(s.draft)}</textarea><div class="composer-bottom"><span id="draft-counter">${s.draft.length}/400</span><span id="composer-help">Enter to send · Shift + Enter for a new line</span><button class="primary" type="submit">Send reply ${api.icon('arrow')}</button></div></form><div class="chat-help-actions"><button class="text-button" data-action="studio-phrases">${showPhrases?'Hide':'Open'} phrase bank</button><button class="text-button" data-action="studio-example">${showExample?'Hide':'See'} one possible reply</button></div>${showPhrases?`<div class="phrase-bank">${current.hints.map(h=>`<button data-action="studio-insert-phrase" data-text="${esc(h)}" lang="es">${esc(h)}</button>`).join('')}</div>`:''}${showExample?`<div class="example-reply"><p lang="es">${esc(current.example)} <button class="icon-button" data-action="listen" data-text="${esc(current.example)}" aria-label="Listen to a possible reply">${api.icon('sound')}</button></p><p class="translation">${esc(current.meaning)}</p><button class="text-button mt" data-action="studio-use-example">Use this as a starting point ↗</button></div>`:''}</div>`}</section><aside class="writing-aside"><div class="side-note"><div class="eyebrow">A SMALL REAL-LIFE MISSION</div><h3 class="mt">${s.done?'You made yourself understood.':'Get your meaning across.'}</h3><ol class="task-list">${d.steps.map((t,i)=>`<li class="${i<s.index?'task-done':i===s.index?'task-current':''}"><span>${i<s.index?'✓':i+1}</span>${esc(t.task)}</li>`).join('')}</ol><div class="tip-box"><b>A phrase to take with you</b><p lang="es">${esc(d.takeaway)}</p></div><p class="discreet">This partner follows a script and keyword patterns. If it misses your meaning, try the phrase bank. Tips cover a few common patterns, not a full grammar check.</p><p class="discreet">No AI service, keys or per-message fees. Your replies stay in this browser. Every place, price and booking here is fictional.</p></div><button class="text-button mt" data-action="studio-restart-dialogue">Start this scene again ↻</button></aside></div>`;
  }
  function writingHome(){const records=state().writing.records;return `${api.intro('WRITING ROOM','Small replies. Real-life confidence.','Write in Spanish, follow the conversation, and try a different choice next time. English tasks help you along.')}<div class="writing-note"><span class="simulation-dot"></span><div><b>Scripted conversation · no API needed</b><p>Your partner recognizes a set of everyday replies and branches. It can ask you to rephrase. This is a local simulation, with gentle tips for common patterns.</p></div></div><div class="scene-grid writing-scenes">${D.dialogues.map(d=>`<button class="scene-card" data-action="studio-start-dialogue" data-id="${d.id}"><div class="scene-art ${d.color}" aria-hidden="true">${d.icon}</div><div class="eyebrow">${d.place}</div><h3>${esc(d.title)}</h3><p>${esc(d.description)}</p><div class="card-meta"><span>${d.steps.length} TURNS · DIFFERENT PATHS</span><b>↗</b></div></button>`).join('')}</div>${records.length?`<div class="section-head mt"><h2>Little conversations you finished</h2></div><div class="finished-scenes">${records.slice(0,6).map((r,i)=>`<button class="finished-scene" data-action="studio-open-record" data-index="${i}"><span>✓ ${esc(D.dialogues.find(d=>d.id===r.scenario)?.title||r.scenario)}</span><small>${esc(r.date)} · ${wordTotal(r)} written words ↗</small></button>`).join('')}</div>`:''}`;}
  function messageHTML(m,index){return `<div class="chat-message ${m.role==='user'?'from-you':'from-partner'}"><div class="message-label">${m.role==='user'?'YOU':esc(dialogue()?.partner.split(' · ')[0]||'PARTNER')}</div><p lang="es">${esc(m.text)}</p>${m.role==='partner'?`<button class="icon-button message-audio" data-action="listen" data-text="${esc(m.text)}" aria-label="Listen to partner’s message ${index+1}">${api.icon('sound')}</button>`:''}${m.miss?'<small class="script-miss">The script didn’t recognize this reply. Try rephrasing; this does not mean your Spanish is wrong.</small>':''}${m.notes?.length?`<div class="message-notes">${m.notes.map(n=>`<p><b>${esc(n.title)}</b><br>${esc(n.detail)}</p>`).join('')}</div>`:''}</div>`;}
  function wordTotal(s){return s.messages.filter(m=>m.role==='user').reduce((n,m)=>n+(m.text.match(/[\p{L}]+/gu)||[]).length,0);}
  function summaryHTML(s,d){
    const notes=s.messages.flatMap(m=>m.notes||[]),unique=[...new Map(notes.map(n=>[n.title,n])).values()];
    return `<div class="dialogue-summary"><span class="eyebrow">A LITTLE CONVERSATION, WELL SPENT</span><h2>You wrote your way through it.</h2><div class="summary-numbers"><span><b>${d.steps.length}</b> tasks tried</span><span><b>${wordTotal(s)}</b> words written</span><span><b>${s.hints}</b> examples opened</span></div>${recap(s,d)}<label class="reflection-label" for="dialogue-reflection">One thing I want to say more easily next time</label><textarea id="dialogue-reflection" class="response-input" rows="2" maxlength="500" placeholder="A word, a phrase, a little question…">${esc(s.reflection)}</textarea><div class="speech-actions"><button class="primary" data-action="studio-writing-home">Try another little scene ${api.icon('arrow')}</button><button class="secondary" data-action="studio-export-chat">Save this conversation ↓</button></div></div>`;
  }
  function sendReply(){
    const s=active(),d=dialogue();if(!s||s.done||!d)return;
    const text=($('#dialogue-input')?.value||s.draft||'').trim();
    if(!text){api.toast('Try one little reply first. The phrase bank can help.');$('#dialogue-input')?.focus();return;}
    if(s.messages.length>=77){api.toast('This conversation is full. Save a copy, then start the scene again.');return;}
    const current=d.steps[s.index],n=fold(text),notes=writingNotes(text);
    if((text.match(/[\p{L}]+/gu)||[]).length===1&&!notes.length)notes.push({title:'A short reply can work in conversation.',detail:'For writing practice, try expanding it into a sentence using the example.'});
    s.messages.push({role:'user',text,notes});s.draft='';
    if(/\b(no entiendo|puedes repetir|repite|mas despacio|que significa)\b/.test(n)){
      s.messages.push({role:'partner',text:current.clarify});
    }else{
      const match=matchReply(d,s.index,text,s.slots);
      if(match){s.slots=match.slots;s.index++;s.messages.push({role:'partner',text:match.reply});s.done=s.index===d.steps.length;}
      else{s.messages.push({role:'partner',text:`Perdona, no entiendo bien. ${current.clarify}`,miss:true});}
    }
    if(s.done){state().writing.records.unshift(JSON.parse(JSON.stringify(s)));state().writing.records=state().writing.records.slice(0,12);if(api.award(`writing:${d.id}`,`Wrote in “${d.title}”`,15))api.toast('+15 points · A conversation in your own words.');}
    showExample=false;api.save();api.render();scrollChat();if(s.done)document.querySelector('.dialogue-summary')?.scrollIntoView({block:'start'});else $('#dialogue-input')?.focus({preventScroll:true});
  }
  function scrollChat(){const log=$('#chat-log');if(log)log.scrollTop=log.scrollHeight;}
  function downloadChat(){const s=active(),d=dialogue();if(!s||!d)return;const body=[`POCO · ${d.title}`,`${s.date} · Local scripted simulation`,'',...s.messages.flatMap(m=>[`${m.role==='user'?'YOU':d.partner}: ${m.text}`,...(m.notes||[]).map(n=>`Tip: ${n.title} ${n.detail}`),'']),s.reflection?`Next time: ${s.reflection}`:''].join('\n');const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`poco-${d.id}-${s.date}.txt`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);}
  function handleAction(a,b){
    if(!a.startsWith('studio-'))return false;
    if(a==='studio-import')importBook();
    else if(a==='studio-tricky'){state().wordTopic='retry';search='';libraryPage=0;startBatch();api.save();api.render();}
    else if(a==='studio-jump'){const i=Number(b.dataset.index);if(i>position){[bag[i],bag[position]]=[bag[position],bag[i]];wordInput='';result=null;hintShown=false;api.render();}}
    else if(a==='studio-club'){startDialogue(b.dataset.id);location.hash='writing';}
    else if(a==='studio-browse'){libraryPage=0;search='';browsing=!browsing;api.render();}
    else if(a==='studio-new-batch'){startBatch();api.render();}
    else if(a==='studio-word-hint'){hintShown=true;api.render();}
    else if(a==='studio-reveal'){wordInput=$('#word-input')?.value||wordInput;result={status:'revealed'};api.render();}
    else if(a==='studio-next-word')nextWord();
    else if(a==='studio-retry-word'){result=null;wordInput='';api.render();$('#word-input')?.focus({preventScroll:true});}
    else if(a==='studio-self-check'){result={status:'self'};api.render();}
    else if(a==='studio-practice-word'){const w=words().find(w=>String(w.id)===b.dataset.id);if(w){state().wordTopic=w.book?'book:'+w.book:w.topic;api.save();startBatch(w.id);api.render();}}
    else if(a==='studio-add-word')addWord();
    else if(a==='studio-accent'){const input=$('#word-input');if(input&&!input.readOnly){const start=input.selectionStart??input.value.length,end=input.selectionEnd??start;input.value=input.value.slice(0,start)+b.dataset.char+input.value.slice(end);wordInput=input.value;input.focus();input.setSelectionRange(start+1,start+1);}}
    else if(a==='studio-library-page'){libraryPage=Math.max(0,Number(b.dataset.page)||0);$('#library-results').innerHTML=libraryResults();$('#word-search').focus({preventScroll:true});}
    else if(a==='studio-start-dialogue')startDialogue(b.dataset.id);
    else if(a==='studio-writing-home'){if(active()?.done)state().writing.active=null;else if(active()){writingGallery=true;}api.save();api.render();}
    else if(a==='studio-restart-dialogue'){const id=active()?.scenario;if(id)api.openModal(`${api.modalHead('A fresh little conversation')}<div class="modal-body"><p>Start this scene again? Your current conversation will be replaced. Finished scenes are kept in your recent conversations.</p><div class="speech-actions"><button class="primary" data-action="studio-confirm-restart" data-id="${id}">Start fresh</button><button class="secondary" data-action="close-modal">Keep writing</button></div></div>`);}
    else if(a==='studio-confirm-restart'){api.closeModal();startDialogue(b.dataset.id);}
    else if(a==='studio-resume'){writingGallery=false;api.render();scrollChat();}
    else if(a==='studio-phrases'){showPhrases=!showPhrases;api.render();scrollChat();}
    else if(a==='studio-example'){showExample=!showExample;if(showExample){active().hints++;api.save();}api.render();scrollChat();}
    else if(a==='studio-use-example'){active().draft=dialogue().steps[active().index].example;api.save();api.render();$('#dialogue-input')?.focus({preventScroll:true});}
    else if(a==='studio-insert-phrase'){const t=$('#dialogue-input');t.value=(t.value?t.value+' ':'')+b.dataset.text;active().draft=t.value.slice(0,400);t.value=active().draft;api.save();$('#draft-counter').textContent=`${t.value.length}/400`;t.focus({preventScroll:true});}
    else if(a==='studio-export-chat')downloadChat();
    else if(a==='studio-open-record'){const r=state().writing.records[Number(b.dataset.index)];if(r){state().writing.active=JSON.parse(JSON.stringify(r));writingGallery=false;api.save();api.render();}}
    return true;
  }
  let writingGallery=false;
  function renderWriting(){if(writingGallery){return `${active()?`<div class="resume-scene"><span>Your unfinished scene: <b>${esc(dialogue()?.title)}</b></span><button class="secondary" data-action="studio-resume">Continue writing ↗</button></div>`:''}${writingHome()}`;}return drawWriting();}
  const originalStart=startDialogue;
  startDialogue=function(id){writingGallery=false;originalStart(id);};
  document.addEventListener('change',e=>{if(!api)return;if(e.target.dataset.studioSelect==='topic'){state().wordTopic=e.target.value;search='';libraryPage=0;api.save();startBatch();api.render();}if(e.target.dataset.studioSelect==='mode'){state().wordMode=e.target.value;result=null;wordInput='';api.save();api.render();}});
  document.addEventListener('keydown',e=>{if(e.target.id==='dialogue-input'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();sendReply();}});
  window.PocoStudio={club,parseBook,init,validateExtras,enterWords,renderWords:drawWords,renderWriting,handleAction,checkWord,matchReply,writingNotes,normalize,reset(){bag=[];position=0;result=null;writingGallery=false;}};
})();
