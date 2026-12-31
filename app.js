const $=s=>document.querySelector(s);
const app=$('#app');
const TODAS_QUESTOES=QUESTOES.concat(typeof QUESTOES_DIFICEIS!=='undefined'?QUESTOES_DIFICEIS:[]);
let estado;
try{estado=JSON.parse(localStorage.getItem('englishpro')||'{}')}catch(e){estado={}}
estado=Object.assign({lidas:[],acertos:0,respondidas:0,erros:[],simulados:[],sessaoSalva:null,ultimaView:'inicio',stats:{},planoFeito:[],contadores:{vfAcertos:0,flashVistos:[]}},estado);
function salvarSessao(){estado.sessaoSalva=sessao?{tipo:sessao.tipo,questoes:sessao.questoes,i:sessao.i,acertos:sessao.acertos,respostas:sessao.respostas,inicio:sessao.inicio}:null;salvar();}
function salvar(){localStorage.setItem('englishpro',JSON.stringify(estado));progresso();}
function progresso(){
  const total=AULAS.length+TODAS_QUESTOES.length+VF.length;
  const feito=estado.lidas.length+Math.min(estado.respondidas,TODAS_QUESTOES.length+VF.length);
  const pct=Math.round(feito/total*100);
  $('#progresso').style.width=pct+'%';
  $('#progressoTxt').textContent=`Progresso: ${pct}% • Aulas lidas ${estado.lidas.length}/${AULAS.length} • Questões ${estado.respondidas} • Acerto ${estado.respondidas?Math.round(estado.acertos/estado.respondidas*100):0}%`;
}
function embaralhar(a){return [...a].sort(()=>Math.random()-.5)}
function ir(view){
  document.querySelectorAll('#menu button').forEach(b=>b.classList.toggle('on',b.dataset.view===view));
  ({inicio,mentor,ranking,aulas,vf,flash,quiz,simulado,erros,desempenho,plano,conquistas}[view]||inicio)();
  window.scrollTo(0,0);
}
document.querySelectorAll('#menu button').forEach(b=>b.onclick=()=>ir(b.dataset.view));

function inicio(){
  const diasProva=Math.ceil((new Date('2027-01-24T08:00:00-03:00')-Date.now())/86400000);
  app.innerHTML=`<h2>🎯 Rumo à aprovação</h2>
  <div class="card prova"><h3>📅 Prova: domingo, 24/01/2027 — faltam ${diasProva} dias</h3>
  <p>Professores de manhã: portões 7h–7h45, início 8h, 50 questões em 4h. Inscrições até <b>08/01 às 14h</b>; cartão com local de prova até 15/01. Confirma sempre no site da IGEDUC.</p>
  <button class="btn" onclick="ir('plano')">🗓️ Ver plano até a prova</button>
  <button class="btn alt" onclick="ir('desempenho')">📊 Meu desempenho</button></div>`+`
  <p>Prova: <b>50 questões</b> — Tecnologia (10) • Legislação (10) • Inglês (15) • Pedagógicos (15).</p>
  <div class="grid">${Object.entries(DISCIPLINAS).map(([k,d])=>`
    <div class="card"><h3>${d.icone} ${d.nome}</h3>
    <p><span class="tag">${d.questoes} questões na prova</span></p>
    <p>${AULAS.filter(a=>a[0]===k).length} aulas resumidas • ${TODAS_QUESTOES.filter(q=>q[0]===k).length} questões comentadas</p>
    <button class="btn" onclick="aulas('${k}')">Estudar</button>
    <button class="btn alt" onclick="iniciarQuiz('${k}')">Quiz</button></div>`).join('')}
  </div>
  <div class="card" style="margin-top:12px"><h3>📅 Plano sugerido</h3>
  <p>1) Leia 5 aulas por dia marcando como lidas. 2) Faça o quiz da disciplina. 3) Revise os erros. 4) Um simulado completo por semana, com cronômetro.</p>
  <button class="btn" onclick="ir('simulado')">Fazer simulado de 50</button>
  <button class="btn alt" onclick="iniciarSimulado(true)">🔥 Simulado difícil IGEDUC</button></div>
  <div class="card" style="margin-top:12px"><h3>💾 Continuar e backup</h3>
  <p>Total no site: <b>${TODAS_QUESTOES.length} questões</b> (${QUESTOES.length} normais + ${QUESTOES_DIFICEIS.length} difíceis) + <b>${VF.length} itens V/F</b> = <b>${TODAS_QUESTOES.length+VF.length} itens</b>, ${AULAS.length} aulas e ${FLASHCARDS.length} flashcards.</p>
  ${estado.sessaoSalva?`<button class="btn" onclick="continuarSessao()">▶️ Continuar de onde parei (${(estado.sessaoSalva.respostas||[]).filter(r=>r!==undefined).length}/${estado.sessaoSalva.questoes.length} respondidas)</button>`:''}
  <button class="btn alt" onclick="exportarBackup()">⬇️ Baixar backup do progresso</button>
  <label class="btn alt" style="display:inline-block">⬆️ Restaurar backup<input type="file" accept=".json,application/json" style="display:none" onchange="importarBackup(this)"></label>
  <p><small>O backup guarda aulas lidas, acertos, erros, simulados e a questão onde tu parou. Guarda o arquivo e restaura em qualquer celular.</small></p></div>`;
}
function aulas(filtro='todas'){
  const lista=AULAS.map((a,i)=>({a,i})).filter(({a})=>filtro==='todas'||a[0]===filtro);
  app.innerHTML=`<h2>📚 Aulas resumidas</h2>
  <select onchange="aulas(this.value)">
    <option value="todas">Todas as disciplinas</option>
    ${Object.entries(DISCIPLINAS).map(([k,d])=>`<option value="${k}" ${k===filtro?'selected':''}>${d.nome}</option>`).join('')}
  </select>
  ${lista.map(({a,i})=>`<details class="card"><summary>${DISCIPLINAS[a[0]].icone} ${a[1]} ${estado.lidas.includes(i)?'✅':''}</summary>
    <p>${a[2]}</p><p class="pegadinha">⚠️ <b>Pegadinha da banca:</b> ${a[3]}</p>
    <button class="btn" onclick="marcarLida(${i},'${filtro}')">${estado.lidas.includes(i)?'Lida ✓':'Marcar como lida'}</button>
  </details>`).join('')}`;
}
function marcarLida(i,filtro){
  if(!estado.lidas.includes(i))estado.lidas.push(i);
  salvar();aulas(filtro);
}
let flashI=0,flashVerso=false;
function flash(){
  estado.contadores=estado.contadores||{vfAcertos:0,flashVistos:[]};estado.contadores.flashVistos=estado.contadores.flashVistos||[];
  if(!estado.contadores.flashVistos.includes(flashI%FLASHCARDS.length)){estado.contadores.flashVistos.push(flashI%FLASHCARDS.length);salvar();}
  const [f,v]=FLASHCARDS[flashI%FLASHCARDS.length];
  app.innerHTML=`<h2>🃏 Flashcards (${flashI%FLASHCARDS.length+1}/${FLASHCARDS.length})</h2>
  <div class="card flash" onclick="flashVerso=!flashVerso;flash()"><div>${flashVerso?v:f}<small>toque para virar</small></div></div>
  <button class="btn alt" onclick="flashI=Math.max(0,flashI-1);flashVerso=false;flash()">← Anterior</button>
  <button class="btn" onclick="flashI++;flashVerso=false;flash()">Próximo →</button>
  <button class="btn alt" onclick="flashI=Math.floor(Math.random()*FLASHCARDS.length);flashVerso=false;flash()">🔀 Aleatório</button>`;
}
// Quiz / simulado
let sessao=null;
function iniciarQuiz(disc){
  sessao={tipo:'quiz',questoes:embaralhar(TODAS_QUESTOES.filter(q=>q[0]===disc)),i:0,acertos:0,respostas:[],inicio:Date.now()};salvarSessao();
  mostrarQuestao();
}
function quiz(){
  app.innerHTML=`<h2>✍️ Quiz por disciplina</h2><div class="grid">
  ${Object.entries(DISCIPLINAS).map(([k,d])=>`<div class="card"><h3>${d.icone} ${d.nome}</h3>
  <p>${TODAS_QUESTOES.filter(q=>q[0]===k).length} questões comentadas, correção na hora.</p>
  <button class="btn" onclick="iniciarQuiz('${k}')">Começar</button></div>`).join('')}</div>`;
}
function simulado(){
  app.innerHTML=`<h2>⏱️ Simulado completo — 50 questões</h2>
  <div class="card"><p>Distribuição igual à prova: Tecnologia 10 • Legislação 10 • Inglês 15 • Pedagógicos 15.</p>
  <p>Cronômetro ligado e correção comentada em cada questão. Se sair no meio, volta em <b>Continuar de onde parei</b> na tela inicial.</p>
  <button class="btn" onclick="iniciarSimulado(false)">Simulado normal</button>
  <button class="btn alt" onclick="iniciarSimulado(true)">🔥 Simulado difícil — nível IGEDUC</button>
  <p><small>O difícil prioriza as ${QUESTOES_DIFICEIS.length} questões elaboradas novas: caso prático, EXCETO, I-II-III, lei seca e texto em inglês.</small></p></div>
  ${estado.simulados.length?`<div class="card" style="margin-top:12px"><h3>Histórico</h3>${estado.simulados.slice(-5).reverse().map(s=>`<p>${s.data} — <b>${s.acertos}/50</b> (${Math.round(s.acertos/50*100)}%) em ${s.tempo}</p>`).join('')}</div>`:''}`;
}
function iniciarSimulado(dificil){
  const qs=[];
  for(const [k,d] of Object.entries(DISCIPLINAS)){
    if(dificil){
      const dif=embaralhar(QUESTOES_DIFICEIS.filter(q=>q[0]===k));
      const norm=embaralhar(QUESTOES.filter(q=>q[0]===k));
      qs.push(...dif.concat(norm).slice(0,d.questoes));
    }else qs.push(...embaralhar(TODAS_QUESTOES.filter(q=>q[0]===k)).slice(0,d.questoes));
  }
  sessao={tipo:dificil?'simulado-dificil':'simulado',questoes:embaralhar(qs),i:0,acertos:0,respostas:[],inicio:Date.now()};
  salvarSessao();mostrarQuestao();
}
function continuarSessao(){
  if(!estado.sessaoSalva)return inicio();
  sessao=estado.sessaoSalva;if(sessao.respostas[sessao.i]!==undefined)sessao.i++;salvarSessao();mostrarQuestao();
}
function exportarBackup(){
  const dados={app:'EnglishPro',versao:'1.6.3',exportadoEm:new Date().toISOString(),estado:estado};
  const blob=new Blob([JSON.stringify(dados,null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='englishpro-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
function importarBackup(input){
  const f=input.files&&input.files[0];if(!f)return;
  f.text().then(t=>{
    try{
      const d=JSON.parse(t);const e=d.estado||d;
      if(!e||!Array.isArray(e.lidas))throw new Error('inválido');
      estado=Object.assign({lidas:[],acertos:0,respondidas:0,erros:[],simulados:[],sessaoSalva:null},e);
      salvar();alert('Backup restaurado! Progresso recuperado.');inicio();
    }catch(err){alert('Esse arquivo não é um backup válido do English Pro.');}
  });
}
function tempo(ms){const s=Math.floor(ms/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
let timerInt=null;
function mostrarQuestao(){
  clearInterval(timerInt);
  const q=sessao.questoes[sessao.i];
  if(!q)return finalizar();
  app.innerHTML=`<p><span class="tag">${DISCIPLINAS[q[0]].icone} ${DISCIPLINAS[q[0]].nome}</span>
  <span class="tag">${q[1]}</span> <b>Questão ${sessao.i+1}/${sessao.questoes.length}</b>
  ${sessao.tipo.startsWith('simulado')?`<span class="timer" id="timer">00:00</span>`:''}</p>
  <div class="card"><h3>${q[2]}</h3>
  ${q[3].map((op,j)=>`<button class="opt" onclick="responder(${j},this)">${'ABCDE'[j]}) ${op}</button>`).join('')}
  <div id="coment"></div></div>`;
  if(sessao.tipo.startsWith('simulado')){
    const t0=sessao.inicio;
    timerInt=setInterval(()=>{const el=$('#timer');if(el)el.textContent=tempo(Date.now()-t0)},500);
  }
}
function responder(j,btn){
  const q=sessao.questoes[sessao.i];
  if(sessao.respostas[sessao.i]!==undefined)return;
  sessao.respostas[sessao.i]=j;
  const certa=j===q[4];
  if(certa)sessao.acertos++;
  estado.respondidas++;if(certa)estado.acertos++;
  estado.stats=estado.stats||{};estado.stats[q[0]]=estado.stats[q[0]]||{a:0,t:0};estado.stats[q[0]].t++;if(certa)estado.stats[q[0]].a++;
  const chave=q[2];
  if(!certa&&!estado.erros.includes(chave))estado.erros.push(chave);
  if(certa)estado.erros=estado.erros.filter(e=>e!==chave);
  salvarSessao();
  document.querySelectorAll('.opt').forEach((b,k)=>{
    b.disabled=true;
    if(k===q[4])b.classList.add('certa');
    if(k===j&&!certa)b.classList.add('errada');
  });
  $('#coment').innerHTML=`<div class="coment">${certa?'✅ <b>Correta!</b>':'❌ <b>Errada.</b> Resposta certa: <b>'+'ABCDE'[q[4]]+'</b>'}<br>${q[5]}</div>
  <button class="btn" onclick="sessao.i++;salvarSessao();mostrarQuestao()">${sessao.i+1>=sessao.questoes.length?'Ver resultado':'Próxima →'}</button>`;
}
function finalizar(){
  clearInterval(timerInt);
  const total=sessao.questoes.length;
  const porDisc={};
  sessao.questoes.forEach((q,i)=>{
    porDisc[q[0]]=porDisc[q[0]]||{a:0,t:0};porDisc[q[0]].t++;
    if(sessao.respostas[i]===q[4])porDisc[q[0]].a++;
  });
  const tempoTxt=tempo(Date.now()-sessao.inicio);
  if(sessao.tipo.startsWith('simulado')){
    estado.simulados.push({data:new Date().toLocaleDateString('pt-BR'),acertos:sessao.acertos,tempo:tempoTxt,pontos:Math.round(((porDisc.tec?porDisc.tec.a*1.25:0)+(porDisc.leg?porDisc.leg.a*1.25:0)+(porDisc.ing?porDisc.ing.a*2.5:0)+(porDisc.ped?porDisc.ped.a*2.5:0))*10)/10});
    salvar();
  }
  estado.sessaoSalva=null;salvar();
  app.innerHTML=`<h2>🏁 Resultado: ${sessao.acertos}/${total} (${Math.round(sessao.acertos/total*100)}%)</h2>
  <p>Tempo: <b>${tempoTxt}</b></p>
  <div class="card"><table><tr><th>Disciplina</th><th>Acertos</th></tr>
  ${Object.entries(porDisc).map(([k,v])=>`<tr><td>${DISCIPLINAS[k].icone} ${DISCIPLINAS[k].nome}</td><td><b>${v.a}/${v.t}</b></td></tr>`).join('')}
  </table>
  ${Object.entries(porDisc).map(([k,v])=>`<p>${DISCIPLINAS[k].icone} ${DISCIPLINAS[k].nome} — <b>${v.a}/${v.t} (${Math.round(v.a/v.t*100)}%)</b></p><div class="bar"><div style="width:${Math.round(v.a/v.t*100)}%"></div></div>`).join('')}
  </div>
  <h3>📋 Gabarito — o que tu marcou × resposta certa</h3>
  <p>✅ ${sessao.acertos} acertos • ❌ ${total-sessao.acertos} erros</p>
  ${sessao.questoes.map((q,i)=>{const m=sessao.respostas[i];const ok=m===q[4];return `<div class="card gab ${ok?'ok':'no'}"><p><b>${i+1}. ${ok?'✅ Acertou':'❌ Errou'}</b> <span class="tag">${DISCIPLINAS[q[0]].nome}</span> <span class="tag">${q[1]}</span></p>
  <p><b>${q[2]}</b></p>
  <p>Tu marcou: <b>${m===undefined?'—': 'ABCDE'[m]+') '+q[3][m]}</b></p>
  <p>Gabarito: <b>${'ABCDE'[q[4]]}) ${q[3][q[4]]}</b></p>
  <p class="dica">${q[5]}</p></div>`}).join('')}
  <button class="btn" onclick="ir('erros')">🔁 Revisar erros</button>
  <button class="btn alt" onclick="ir('inicio')">Voltar ao início</button>`;
}
function erros(){
  const lista=TODAS_QUESTOES.filter(q=>estado.erros.includes(q[2]));
  app.innerHTML=`<h2>🔁 Revisão de erros (${lista.length})</h2>`+(lista.length?
    lista.map(q=>`<details class="card"><summary>${DISCIPLINAS[q[0]].icone} ${q[2]}</summary>
    <p>Resposta certa: <b>${'ABCDE'[q[4]]}) ${q[3][q[4]]}</b></p><p class="dica">${q[5]}</p></details>`).join('')+
    `<button class="btn" onclick="revisarErros()">Refazer questões erradas</button>`
    :`<div class="card"><p>Nenhum erro registrado. Faça um quiz ou simulado! 🎉</p></div>`);
}
function revisarErros(){
  sessao={tipo:'quiz',questoes:embaralhar(TODAS_QUESTOES.filter(q=>estado.erros.includes(q[2]))),i:0,acertos:0,respostas:[],inicio:Date.now()};salvarSessao();
  mostrarQuestao();
}

function ranking(){
  app.innerHTML=`<h2>🔥 O que mais cai na IGEDUC</h2>
  <p>Ranking feito das provas anteriores de Professor de Inglês da banca: Surubim-PE 2023, Pombos-PE 2023, São José do Seridó-RN 2025 e Teotônio Vilela-AL 2026. % = incidência aproximada nesses concursos.</p>
  ${RANKING.map((r,i)=>`<div class="card"><h3>${i+1}º ${r[0]}</h3>
  <div class="bar"><div style="width:${r[1]}%"></div></div>
  <p><span class="tag">${r[1]}% de incidência</span> <span class="tag">${r[2]}</span></p>
  <p>${r[4]}</p>
  <button class="btn" onclick="aulas('${r[3]}')">Estudar ${DISCIPLINAS[r[3]].nome}</button>
  <button class="btn alt" onclick="iniciarQuiz('${r[3]}')">Treinar questões</button></div>`).join('')}
  <div class="card"><h3>✔️ Formato antigo da banca</h3><p>Em 2023 a IGEDUC usou itens Verdadeiro/Falso julgando frase. Treine esse formato:</p>
  <button class="btn" onclick="ir('vf')">Treino V/F (${VF.length} itens)</button></div>`;
}
let vfSessao=null;
function vf(){
  app.innerHTML=`<h2>✔️ Treino V/F — estilo IGEDUC 2023</h2>
  <div class="card"><p>${VF.length} itens originais no formato das provas de Surubim e Pombos 2023: julgue a afirmação como Verdadeira ou Falsa. Correção comentada na hora.</p>
  <button class="btn" onclick="iniciarVF()">Começar treino V/F</button></div>`;
}
function iniciarVF(){vfSessao={itens:embaralhar(VF),i:0,acertos:0};mostrarVF();}
function mostrarVF(){
  const it=vfSessao.itens[vfSessao.i];
  if(!it){app.innerHTML=`<h2>🏁 V/F: ${vfSessao.acertos}/${vfSessao.itens.length} (${Math.round(vfSessao.acertos/vfSessao.itens.length*100)}%)</h2>
  <button class="btn" onclick="iniciarVF()">Refazer</button> <button class="btn alt" onclick="ir('ranking')">Ver o que mais cai</button>`;return;}
  app.innerHTML=`<p><span class="tag">${it[0]}</span> <b>Item ${vfSessao.i+1}/${vfSessao.itens.length}</b></p>
  <div class="card"><h3>${it[1]}</h3>
  <button class="opt" onclick="responderVF(true,this)">✔️ Verdadeiro</button>
  <button class="opt" onclick="responderVF(false,this)">❌ Falso</button>
  <div id="coment"></div></div>`;
}
function responderVF(resp,btn){
  const it=vfSessao.itens[vfSessao.i];
  if(btn.disabled)return;
  const certa=resp===it[2];
  if(certa)vfSessao.acertos++;
  estado.respondidas++;if(certa){estado.acertos++;estado.contadores=estado.contadores||{vfAcertos:0,flashVistos:[]};estado.contadores.vfAcertos=(estado.contadores.vfAcertos||0)+1;}salvar();
  document.querySelectorAll('.opt').forEach(b=>b.disabled=true);
  btn.classList.add(certa?'certa':'errada');
  document.getElementById('coment').innerHTML=`<div class="coment">${certa?'✅ <b>Correto!</b>':'❌ <b>Errado.</b> É <b>'+(it[2]?'Verdadeiro':'Falso')+'</b>'}<br>${it[3]}</div>
  <button class="btn" onclick="vfSessao.i++;mostrarVF()">${vfSessao.i+1>=vfSessao.itens.length?'Ver resultado':'Próximo →'}</button>`;
}


function projecaoPontos(){
  const stats=estado.stats||{};const pesos={tec:12.5,leg:12.5,ing:37.5,ped:37.5};let total=0,comDados=0;
  for(const k in pesos){const st=stats[k];if(st&&st.t>=3){total+=st.a/st.t*pesos[k];comDados++;}}
  return {total,comDados};
}
function mentor(){
  const hoje=new Date();const hojeTxt=String(hoje.getDate()).padStart(2,'0')+'/'+String(hoje.getMonth()+1).padStart(2,'0');
  const missao=PLANO.find(d=>d[0]===hojeTxt);
  const dias=Math.ceil((new Date('2027-01-24T08:00:00-03:00')-Date.now())/86400000);
  const proj=projecaoPontos();
  const stats=estado.stats||{};
  const linhas=Object.entries(DISCIPLINAS).map(([k,d])=>{const st=stats[k]||{a:0,t:0};return{k,d,st,pct:st.t?Math.round(st.a/st.t*100):0}}).filter(l=>l.st.t>=3).sort((a,b)=>a.pct-b.pct);
  const fraca=linhas[0];
  app.innerHTML=`<h2>🎓 Mentor — método de quem passou</h2>
  <div class="card prova"><h3>🎯 Missão de hoje (${hojeTxt}) — faltam ${dias} dias</h3>
  ${missao?`<p><b>${missao[1]}</b><br>${missao[2]}</p>`:'<p>Revisão leve e descanso.</p>'}
  <button class="btn" onclick="ir('plano')">Ver plano completo</button></div>

  <div class="card" style="margin-top:10px"><h3>🧮 A conta da aprovação</h3>
  <p>Prova de 100 pontos: <b>Inglês 37,5 + Pedagógicos 37,5</b> (2,50/questão) e Tecnologia 12,5 + Legislação 12,5 (1,25/questão).</p>
  <p><b>Corte: 70 pontos</b>, sem zerar disciplina. Meta segura de aprovado: <b>80+</b>.</p>
  <p>Exemplo de nota segura: Inglês 12/15 + Pedagógicos 12/15 + Tecnologia 8/10 + Legislação 8/10 = <b>80 pontos</b>.</p>
  ${proj.comDados===4?`<p>📈 Pela tua % atual nas 4 disciplinas, projeção: <b>${proj.total.toFixed(1).replace('.',',')} pontos</b> ${proj.total>=80?'— ritmo de aprovado 🏆':proj.total>=70?'— acima do corte, busca folga':'— abaixo do corte: foco na disciplina fraca'}.</p><div class="bar"><div style="width:${Math.min(100,proj.total)}%"></div></div>`
  :'<p>📈 Responde 3+ questões de cada disciplina que eu calculo tua projeção de pontos.</p>'}
  ${fraca?`<p>🔴 Teu ponto fraco agora: <b>${fraca.d.nome} (${fraca.pct}%)</b>. É aí que tu ganha ponto mais rápido.</p>
  <button class="btn" onclick="iniciarQuiz('${fraca.k}')">Atacar ${fraca.d.nome}</button>`:''}</div>

  <div class="card" style="margin-top:10px"><h3>📚 Como aprovado estuda (regras da casa)</h3>
  <p>1) <b>Questão todo dia</b> — aula sem questão é ilusão de estudo.<br>
  2) <b>Errou, anotou o porquê</b> — revisa os erros em 24h e de novo em 7 dias.<br>
  3) <b>Inglês + Pedagógicos primeiro</b> — valem o dobro.<br>
  4) <b>Simulado com cronômetro</b> toda semana, gabarito revisado questão por questão.<br>
  5) <b>Lei seca</b> em Legislação: LDB, ECA, LBI — artigo que cai, não resumo bonito.<br>
  6) <b>Nada de zerar</b>: mesmo a disciplina chata precisa de acerto.</p></div>

  <div class="card" style="margin-top:10px"><h3>⏱️ Estratégia no dia da prova (4h)</h3>
  <p>1ª passada: questões fáceis de todas as disciplinas, sem travar.<br>
  2ª passada: Inglês e Pedagógicos (valem 2,50) com calma.<br>
  Texto longo em inglês: lê as perguntas antes, procura a resposta no texto (scanning).<br>
  Últimos 30 min: só conferir gabarito e preencher cartão com calma.<br>
  Nunca deixa questão em branco — chute entre 2 alternativas vale ponto.</p></div>

  <div class="card" style="margin-top:10px"><h3>✅ Checklist fora do estudo</h3>
  <p>☐ Inscrição feita e boleto pago (até 08/01, 14h)<br>
  ☐ Títulos enviados, se tiver (até 15/01, vale até 5 pontos)<br>
  ☐ Cartão com local de prova conferido (até 15/01)<br>
  ☐ Documento com foto separado na véspera<br>
  ☐ Chegar antes das 7h45 — portão fechou, acabou</p></div>`;
}

function desempenho(){
  const stats=estado.stats||{};
  const linhas=Object.entries(DISCIPLINAS).map(([k,d])=>{
    const st=stats[k]||{a:0,t:0};const pct=st.t?Math.round(st.a/st.t*100):0;
    const aulasLidas=AULAS.filter((a,i)=>a[0]===k&&estado.lidas.includes(i)).length;
    const aulasTotal=AULAS.filter(a=>a[0]===k).length;
    return {k,d,st,pct,aulasLidas,aulasTotal};
  });
  const comDados=linhas.filter(l=>l.st.t>=3).sort((a,b)=>a.pct-b.pct);
  const fraca=comDados[0];
  app.innerHTML=`<h2>📊 Desempenho por disciplina</h2>
  ${fraca?`<div class="card prova"><h3>🎯 Estuda mais: ${fraca.d.icone} ${fraca.d.nome}</h3>
  <p>É tua disciplina mais fraca até agora: <b>${fraca.pct}%</b> (${fraca.st.a}/${fraca.st.t}). Prioriza ela no plano.</p>
  <button class="btn" onclick="aulas('${fraca.k}')">Estudar aulas</button>
  <button class="btn alt" onclick="iniciarQuiz('${fraca.k}')">Treinar questões</button></div>`
  :`<div class="card"><p>Responde pelo menos 3 questões de cada disciplina (quiz ou simulado) que eu mostro onde tu precisa estudar mais.</p></div>`}
  ${linhas.map(l=>`<div class="card" style="margin-top:10px"><h3>${l.d.icone} ${l.d.nome}</h3>
  <p>Acertos: <b>${l.st.a}/${l.st.t} (${l.pct}%)</b> • Aulas lidas: <b>${l.aulasLidas}/${l.aulasTotal}</b> • Na prova: ${l.d.questoes} questões</p>
  <div class="bar"><div style="width:${l.pct}%"></div></div>
  <p>${l.st.t===0?'Sem questões respondidas ainda.':l.pct>=80?'🟢 Forte — mantém revisão.':l.pct>=60?'🟡 Médio — reforça os erros.':'🔴 Fraco — prioridade de estudo.'}</p>
  <button class="btn alt" onclick="iniciarQuiz('${l.k}')">Treinar</button></div>`).join('')}
  <div class="card" style="margin-top:10px"><h3>⏱️ Histórico de simulados</h3>
  ${estado.simulados.length?estado.simulados.slice(-10).map(s=>`<p>${s.data} — <b>${s.acertos}/50 (${Math.round(s.acertos/50*100)}%)</b> em ${s.tempo}</p><div class="bar"><div style="width:${Math.round(s.acertos/50*100)}%"></div></div>`).join(''):'<p>Nenhum simulado feito ainda.</p>'}
  </div>`;
}
const PLANO=[
['31/12','Inglês: interpretação + gramática aplicada','10 aulas/questões de inglês; marca o que errar'],
['01/01','Pedagógicos: BNCC, Piaget e Vygotsky','Quiz de pedagógicos + revisar erros'],
['02/01','Tecnologia: AVA, híbrido, gamificação','Quiz de tecnologia'],
['03/01','Legislação: LDB e ECA (lei seca)','Ler artigos principais + quiz de legislação'],
['04/01','Inglês: artigos, preposições, conectivos','Treino V/F completo'],
['05/01','Pedagógicos: avaliação formativa e PPP','Quiz + flashcards'],
['06/01','Simulado normal 50 (cronômetro)','Anotar disciplinas mais fracas no Desempenho'],
['07/01','Revisão dos erros do simulado','Refazer questões erradas'],
['08/01','⚠️ Último dia de inscrição (14h) + Inglês','Confirmar inscrição/pagamento; quiz de inglês'],
['09/01','Legislação: LBI, 11.645, Fundeb, piso','Quiz de legislação'],
['10/01','Tecnologia: inclusão, segurança, letramento','Quiz de tecnologia'],
['11/01','Inglês: present perfect, passiva, modais','Questões difíceis de inglês'],
['12/01','Pedagógicos: tendências e inclusão','Quiz de pedagógicos'],
['13/01','Simulado difícil IGEDUC 50','Gabarito completo: revisar cada erro'],
['14/01','Revisão dos erros + flashcards','Só o que errou'],
['15/01','⚠️ Cartão de prova / títulos + revisão leve','Conferir local de prova; flashcards'],
['16/01','Inglês: textos longos e vocabulário','Interpretação cronometrada'],
['17/01','Legislação + Tecnologia (revisão mista)','Quiz das duas'],
['18/01','Simulado difícil IGEDUC 50','Meta: subir em relação ao anterior'],
['19/01','Revisão dos erros do simulado','Refazer erradas'],
['20/01','Disciplina mais fraca (ver Desempenho)','Aulas + quiz só dela'],
['21/01','Revisão geral: ranking do que mais cai','Flashcards + V/F'],
['22/01','Simulado final 50, horário da prova (8h)','Simular o dia: sem pausa longa'],
['23/01','Véspera: revisão leve e descanso','Separar documento/cartão; dormir cedo'],
['24/01','🎓 DIA DA PROVA — portões 7h–7h45, início 8h','Chegar cedo, com documento e cartão']];
function plano(){
  const hoje=new Date();const dias=Math.ceil((new Date('2027-01-24T08:00:00-03:00')-Date.now())/86400000);
  const hojeTxt=String(hoje.getDate()).padStart(2,'0')+'/'+String(hoje.getMonth()+1).padStart(2,'0');
  estado.planoFeito=estado.planoFeito||[];
  app.innerHTML=`<h2>🗓️ Plano de estudo até a prova</h2>
  <div class="card prova"><h3>Prova: domingo, 24/01/2027 — faltam ${dias} dias</h3>
  <p>Professores de manhã (portões 7h–7h45, início 8h, 50 questões/4h, polos Custódia e Arcoverde). Inscrições até <b>08/01 às 14h</b>, cartão com local até 15/01. Datas do edital atualizado em 18/12/2026 — confirma na IGEDUC, pode retificar.</p>
  <p>Meta diária: <b>1 bloco de estudo + questões + revisar erros</b>. Marca cada dia feito ✔️</p></div>
  ${PLANO.map((d,i)=>`<div class="card ${d[0]===hojeTxt?'hoje':''}" style="margin-top:10px">
  <p><b>${d[0]}${d[0]===hojeTxt?' — HOJE':''}</b> ${estado.planoFeito.includes(i)?'✅':''}</p>
  <h3>${d[1]}</h3><p>${d[2]}</p>
  <button class="btn ${estado.planoFeito.includes(i)?'alt':''}" onclick="marcarPlano(${i})">${estado.planoFeito.includes(i)?'Feito ✓ (desmarcar)':'Marcar como feito'}</button></div>`).join('')}`;
}
function marcarPlano(i){
  estado.planoFeito=estado.planoFeito||[];
  estado.planoFeito=estado.planoFeito.includes(i)?estado.planoFeito.filter(x=>x!==i):[...estado.planoFeito,i];
  salvar();plano();
}


function listaConquistas(){
  const c=estado.contadores||{vfAcertos:0,flashVistos:[]};
  const stats=estado.stats||{};
  const pct=k=>{const st=stats[k];return st&&st.t>=15?st.a/st.t*100:0};
  const melhorSim=Math.max(0,...estado.simulados.map(s=>s.pontos||0));
  return [
  ['🌱','Primeiro passo','Responder a primeira questão',estado.respondidas,1],
  ['🎯','Aquecendo','10 acertos no total',estado.acertos,10],
  ['🔥','Em chamas','50 acertos no total',estado.acertos,50],
  ['🏆','Centenário','100 acertos no total',estado.acertos,100],
  ['👑','Lenda da semana','150 acertos no total',estado.acertos,150],
  ['📚','Leitor','10 aulas lidas',estado.lidas.length,10],
  ['📖','Estudioso','25 aulas lidas',estado.lidas.length,25],
  ['🎓','Edital dominado','40 aulas lidas',estado.lidas.length,40],
  ['⏱️','Primeira prova','Terminar um simulado de 50',estado.simulados.length,1],
  ['✅','Acima do corte','70+ pontos num simulado',melhorSim,70],
  ['🏅','Nota de aprovado','80+ pontos num simulado',melhorSim,80],
  ['💎','Quase gabarito','85+ pontos num simulado',melhorSim,85],
  ['🗓️','Semana perfeita','7 dias do plano feitos',(estado.planoFeito||[]).length,7],
  ['✔️','Olho de banca','20 acertos no treino V/F',c.vfAcertos||0,20],
  ['🃏','Memória afiada','25 flashcards vistos',(c.flashVistos||[]).length,25],
  ['🇬🇧','English Master','Inglês com 75%+ (15+ questões)',Math.round(pct('ing')),75],
  ['🧑‍🏫','Mestre pedagógico','Pedagógicos com 75%+ (15+ questões)',Math.round(pct('ped')),75],
  ['⚖️','Guardião da lei','Legislação com 75%+ (15+ questões)',Math.round(pct('leg')),75],
  ['💻','Tech teacher','Tecnologia com 75%+ (15+ questões)',Math.round(pct('tec')),75],
  ['🥇','Completo','Todas as disciplinas com 70%+',Object.keys(DISCIPLINAS).filter(k=>pct(k)>=70).length,4],
  ];
}
function conquistas(){
  const lista=listaConquistas();
  const abertas=lista.filter(x=>x[3]>=x[4]).length;
  app.innerHTML=`<h2>🏅 Conquistas — álbum de selos</h2>
  <div class="card prova"><h3>${abertas}/${lista.length} selos conquistados</h3>
  <div class="bar"><div style="width:${Math.round(abertas/lista.length*100)}%"></div></div>
  <p>Igual game: bateu a meta, o selo acende. Os cinzas mostram quanto falta.</p>
  <p>🎯 <b>Meta: fechar o álbum em 1 semana perfeita.</b> Não fechou? Continua tentando — selo conquistado não se perde.</p></div>
  <div class="album">${lista.map(([icone,nome,desc,atual,meta])=>{
    const ok=atual>=meta;const p=Math.min(100,Math.round(atual/meta*100));
    return `<div class="selo ${ok?'aberto':'fechado'}">
    <div class="selo-icone">${ok?icone:'🔒'}</div>
    <b>${nome}</b><small>${desc}</small>
    <div class="bar"><div style="width:${p}%"></div></div>
    <small>${ok?'✅ Conquistado!':Math.min(atual,meta)+' / '+meta}</small></div>`}).join('')}
  </div>`;
}

progresso();inicio();

document.getElementById('zerar').onclick=()=>{if(confirm('Zerar tudo e refazer as questões do começo?')){localStorage.removeItem('englishpro');location.reload()}};
