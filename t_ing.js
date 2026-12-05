const GOLD_ING = `<div class="gold"><h4>⭐ Dica de Ouro: o segredo para nunca confundir</h4><ol>
<li><b>Simple Past</b> = passado <b>com data</b>, terminado; o “quando” importa → lições 01 a 04.</li>
<li><b>Present Perfect</b> = passado <b>sem data</b>, que continua até agora ou tem resultado agora → lições 05 e 06.</li>
<li><b>Regra do auxiliar:</b> did/didn’t + <b>verbo base</b> · have/has + <b>Past Participle</b>.</li>
<li><b>Since × For × Ago</b> → lição 07. <b>Na dúvida entre os dois tempos?</b> → lição 08.</li></ol></div>`;

const tl = (pp) => `<svg viewBox="0 0 300 90" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="45" x2="285" y2="45" stroke="#1C2A4A" stroke-width="2"/><polygon points="285,40 295,45 285,50" fill="#1C2A4A"/>
${pp ? '<line x1="80" y1="45" x2="258" y2="45" stroke="#1F6F8B" stroke-width="7" stroke-linecap="round"/><circle cx="80" cy="45" r="7" fill="#1F6F8B"/><text x="80" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#1F6F8B">começou</text><text x="170" y="72" text-anchor="middle" font-size="12">continua ou tem efeito agora</text>'
 : '<circle cx="110" cy="45" r="8" fill="#D9502B"/><text x="110" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#D9502B">yesterday</text><text x="110" y="72" text-anchor="middle" font-size="12">ação começou e terminou</text>'}
<line x1="262" y1="35" x2="262" y2="55" stroke="#1C2A4A" stroke-width="3"/><text x="262" y="26" text-anchor="middle" font-size="12" font-weight="700">NOW</text></svg>`;
const mk = s => s.split(',').map(x => `<span class="mk">${x.trim()}</span>`).join('');

const LESSONS_ING = [
{ id:'i1', short:'Quando usar o Simple Past', sub:'Simple Past', title:'Quando usar o Simple Past', when:'Ações que começaram e terminaram num momento definido do passado.',
  idea:'Pense numa foto: a ação aconteceu <b>naquele momento</b> e acabou. Se a frase diz <b>quando</b> foi, é Simple Past.',
  extra:`<div><p class="lab">🔎 Marcadores de tempo (palavras‑pista)</p>${mk('yesterday, last night, last week, last year, two days ago, in 2020, when I was a child, this morning (já acabou)')}</div>`,
  fig:tl(false), figcap:'Um ponto fechado no passado',
  steps:['Procure na frase uma <b>expressão de tempo</b>.','Se ela marca um momento <b>terminado</b> (yesterday, ago, last…), use Simple Past.','Perguntas com <b>When…?</b> também pedem Simple Past.'],
  ex:{ q:'Complete: “I ______ (visit) my grandmother last Sunday.”',
    steps:[['Pista:','“last Sunday”, um momento definido e terminado.'],['Tempo:','Simple Past.'],['Verbo:','visit é regular → visit + ed.']], ans:'I visited my grandmother last Sunday.' },
  trap:'“Have visited last Sunday” está <b>errado</b>: o Present Perfect nunca aceita data definida.' },

{ id:'i2', short:'Formar o passado', sub:'Simple Past', title:'Verbos regulares e irregulares no passado', when:'Como escrever o verbo na forma afirmativa do passado.',
  idea:'<b>Regulares</b> ganham -ed. <b>Irregulares</b> têm forma própria e precisam ser decorados (2ª coluna da tabela).',
  extra:`<div><p class="lab">✏️ Regras de ortografia do -ed</p><table class="tb"><tr><th>Regra</th><th>Exemplo</th></tr>
<tr><td>Regra geral: + ed</td><td>work → worked · play → played</td></tr>
<tr><td>Termina em -e: só + d</td><td>live → lived · dance → danced</td></tr>
<tr><td>Consoante + y → ied</td><td>study → studied · cry → cried</td></tr>
<tr><td>Vogal + y: + ed normal</td><td>play → played · enjoy → enjoyed</td></tr>
<tr><td>Consoante‑vogal‑consoante curta: dobra</td><td>stop → stopped · plan → planned</td></tr></table></div>`,
  steps:['Verifique se o verbo é irregular (tabela da lição 09).','Se for irregular, use a forma da 2ª coluna (go → went).','Se for regular, aplique a regra de ortografia pela terminação.'],
  ex:{ q:'Escreva o passado de: stop, live, study, play, go.',
    steps:[['stop:','consoante‑vogal‑consoante → dobra o p → stopped'],['live:','termina em e → lived'],['study:','consoante + y → studied'],['play:','vogal + y → played'],['go:','irregular → went']], ans:'stopped · lived · studied · played · went' } },

{ id:'i3', short:'Afirmar, negar e perguntar', sub:'Simple Past', title:'Afirmativa, negativa e interrogativa', when:'Como montar as frases com o auxiliar did.',
  flabel:'As três estruturas',
  formula:`<b>(+)</b> Sujeito + verbo no passado<br><b>(−)</b> Sujeito + <u>didn’t</u> + verbo base<br><b>(?)</b> <u>Did</u> + sujeito + verbo base?`,
  legend:[['did','auxiliar que já marca o passado'],['verbo base','infinitivo sem “to” (go, watch, buy)']],
  idea:'Quando o <b>did</b> aparece, ele “carrega” o passado sozinho. Por isso o verbo principal <b>volta para a forma base</b>.',
  steps:['Para negar: coloque didn’t antes do verbo e tire o passado dele.','Para perguntar: leve Did para o começo e tire o passado do verbo.','Resposta curta: Yes, I did. / No, I didn’t.'],
  ex:{ q:'Passe “She bought a new phone.” para a negativa e para a interrogativa.',
    steps:[['Verbo base:','bought vem de buy.'],['Negativa:','She + didn’t + buy → She didn’t buy a new phone.'],['Interrogativa:','Did + she + buy → Did she buy a new phone?']], ans:'She didn’t buy a new phone. / Did she buy a new phone?' },
  trap:'“Did she <b>bought</b>?” e “She didn’t <b>bought</b>” estão errados: são dois passados na mesma frase.' },

{ id:'i4', short:'Was / Were', sub:'Simple Past', title:'O verbo to be no passado', when:'Para “era, estava, foi, esteve”.',
  formula:'I / he / she / it → <b>was</b><br>you / we / they → <b>were</b>',
  idea:'O to be é diferente: ele <b>não usa did</b>. Para negar, acrescente not; para perguntar, inverta.',
  extra:`<div class="cmp"><div><h5>(−) Negativa</h5>I wasn’t tired.<br>They weren’t at home.</div><div><h5>(?) Interrogativa</h5>Was she happy?<br>Were you at school?</div></div>`,
  steps:['Veja o sujeito: singular (menos you) → was; plural ou you → were.','Negativa: was not = wasn’t; were not = weren’t.','Pergunta: Was/Were vem antes do sujeito.'],
  ex:{ q:'Complete: “______ you at the party last night?” “No, I ______.”',
    steps:[['1ª lacuna:','sujeito you → Were.'],['2ª lacuna:','resposta com I → was + not.']], ans:'Were you at the party last night? No, I wasn’t.' },
  trap:'“Did you were…?” está errado: o to be nunca usa did.' },

{ id:'i5', short:'Present Perfect', sub:'Present Perfect', title:'Present Perfect: quando usar e como formar', when:'Passado sem data, ou que continua até agora, ou com resultado no presente.',
  formula:'Sujeito + <b>have / has</b> + <b>Past Participle</b>',
  legend:[['has','he, she, it (3ª pessoa do singular)'],['have','I, you, we, they'],['PP','3ª coluna: worked, seen, gone, eaten']],
  fig:tl(true), figcap:'Começou no passado e se liga ao presente',
  extra:`<div><p class="lab">🎯 Os 3 usos</p><ol class="steps"><li><b>Experiência de vida</b> (sem data): I have visited Paris.</li><li><b>Começou e continua</b>: She has lived here since 2015.</li><li><b>Resultado agora</b>: I have lost my keys! (estou sem elas)</li></ol></div>`,
  steps:['Escolha have ou has pelo sujeito.','Coloque o verbo no Past Participle (regular = -ed; irregular = 3ª coluna).','Negativa: haven’t/hasn’t + PP. Pergunta: Have/Has + sujeito + PP?'],
  ex:{ q:'Complete: “My sister ______ (live) in Fortaleza since 2015.”',
    steps:[['Uso:','since 2015 → começou e continua até hoje.'],['Auxiliar:','my sister = she → has.'],['Particípio:','live é regular → lived.']], ans:'My sister has lived in Fortaleza since 2015.' },
  trap:'Com has/have o verbo nunca fica na base nem no passado irregular: “has <b>eat</b>” e “has <b>ate</b>” estão errados; o certo é has <b>eaten</b>.' },

{ id:'i6', short:'just · already · yet · ever · never', sub:'Present Perfect', title:'Os advérbios do Present Perfect', when:'Palavras que quase sempre indicam Present Perfect.',
  extra:`<table class="tb"><tr><th>Palavra</th><th>Sentido</th><th>Onde fica</th><th>Exemplo</th></tr>
<tr><td><b>just</b></td><td>acabou de</td><td>entre have e PP</td><td>She has just arrived.</td></tr>
<tr><td><b>already</b></td><td>já (afirmativa)</td><td>entre have e PP</td><td>I have already eaten.</td></tr>
<tr><td><b>yet</b></td><td>já (pergunta) / ainda (negativa)</td><td>no final</td><td>Have you finished yet? · He hasn’t called yet.</td></tr>
<tr><td><b>ever</b></td><td>alguma vez</td><td>perguntas, antes do PP</td><td>Have you ever seen snow?</td></tr>
<tr><td><b>never</b></td><td>nunca (sem not)</td><td>entre have e PP</td><td>I have never flown.</td></tr></table>`,
  steps:['Veja se a frase é afirmativa, negativa ou pergunta.','Afirmativa: just, already ou never no meio. Negativa e pergunta: yet no final.','Pergunta sobre experiência de vida: ever.'],
  ex:{ q:'Complete o diálogo:<br>— Have you done your homework ______?<br>— Yes, I have ______ done it. I have ______ sent it to the teacher. It arrived seconds later!<br>— Great! Have you ______ forgotten a homework?<br>— No, I have ______ forgotten one.',
    steps:[['1ª:','fim de pergunta, “já” → yet'],['2ª:','afirmativa, “já” → already'],['3ª:','acabou de acontecer → just'],['4ª:','pergunta sobre experiência, “alguma vez” → ever'],['5ª:','“nunca”, sem usar not → never']], ans:'yet · already · just · ever · never' },
  trap:'“I haven’t never…” é dupla negação. Use I have never… ou I haven’t ever….' },

{ id:'i7', short:'since · for · ago', sub:'Expressões de tempo', title:'Since, For e Ago', when:'Três palavras de tempo que caem sempre.',
  extra:`<div class="cmp"><div><h5>since = desde</h5>ponto de início<br>${mk('since 2019, since Monday, since I was 10')}</div><div><h5>for = por / há</h5>duração<br>${mk('for 5 years, for two hours, for a long time')}</div></div>
<div class="cmp" style="margin-top:10px"><div><h5>ago = atrás</h5>só com <b>Simple Past</b><br>${mk('two days ago, a year ago')}</div><div><h5>Teste rápido</h5>Responde “desde quando?” → since<br>Responde “quanto tempo?” → for</div></div>`,
  steps:['Olhe o que vem depois da lacuna.','É uma data, dia ou acontecimento? → since.','É uma quantidade de tempo? → for.','É “tanto tempo atrás” com verbo no passado? → ago.'],
  ex:{ q:'Complete: “I have worked here ______ 2020. That is, I have worked here ______ six years. I started six years ______.”',
    steps:[['1ª:','2020 é ponto de início → since'],['2ª:','six years é duração → for'],['3ª:','started está no Simple Past e significa “há seis anos” → ago']], ans:'since · for · ago' } },

{ id:'i8', short:'Como decidir', sub:'Contraste', title:'Simple Past ou Present Perfect? Como decidir', when:'O raciocínio para as questões de contraste e interpretação.',
  extra:`<div class="cmp"><div><h5>Simple Past</h5>tem data ou momento terminado<br>${mk('yesterday, ago, last…, in 2010, When?')}</div><div><h5>Present Perfect</h5>sem data, até agora ou resultado agora<br>${mk('ever, never, just, already, yet, since, for, so far, How long?')}</div></div>`,
  steps:['Procure um <b>marcador de tempo</b>. Se houver, ele decide.','Sem marcador: o “quando” foi dito ou importa? → Simple Past.','A ação continua ou tem efeito agora, ou é experiência de vida? → Present Perfect.','Confira a forma: did + base ou have/has + PP.'],
  ex:{ q:'“Clara <u>has visited</u> twelve countries so far. Last month, she <u>traveled</u> to Peru.” Por que o autor usou dois tempos diferentes?',
    steps:[['1ª frase:','“so far” (até agora) → experiência acumulada, sem data → Present Perfect.'],['2ª frase:','“Last month” → momento definido e terminado → Simple Past.']], ans:'A primeira é uma experiência de vida até o presente; a segunda é uma viagem com data definida.' },
  tip:'Pergunta com <b>Have you ever…?</b> e resposta com data: a resposta muda para Simple Past. “Have you ever eaten sushi?” “Yes, I <b>ate</b> it last year.”' },

{ id:'i9', short:'Irregulares', sub:'Vocabulário', title:'Verbos irregulares campeões de prova', when:'As três colunas: base, passado e particípio.',
  extra:`<table class="tb"><tr><th>Base</th><th>Simple Past (2ª)</th><th>Past Participle (3ª)</th><th>Tradução</th></tr>
<tr><td>be</td><td>was / were</td><td>been</td><td>ser / estar</td></tr><tr><td>buy</td><td>bought</td><td>bought</td><td>comprar</td></tr><tr><td>do</td><td>did</td><td>done</td><td>fazer</td></tr><tr><td>eat</td><td>ate</td><td>eaten</td><td>comer</td></tr><tr><td>go</td><td>went</td><td>gone / been</td><td>ir</td></tr><tr><td>make</td><td>made</td><td>made</td><td>fazer</td></tr><tr><td>see</td><td>saw</td><td>seen</td><td>ver</td></tr><tr><td>speak</td><td>spoke</td><td>spoken</td><td>falar</td></tr><tr><td>take</td><td>took</td><td>taken</td><td>pegar / levar</td></tr><tr><td>write</td><td>wrote</td><td>written</td><td>escrever</td></tr></table>
<div class="cmp" style="margin-top:10px"><div><h5>has gone to Paris</h5>foi e <b>está lá</b> agora</div><div><h5>has been to Paris</h5>já esteve lá e <b>voltou</b></div></div>`,
  steps:['Simple Past afirmativo → 2ª coluna.','Depois de have/has → 3ª coluna.','Depois de did/didn’t → 1ª coluna (base).'],
  ex:{ q:'Complete: “Yesterday I ______ (write) a letter. I have ______ (write) three letters this week. Did you ______ (write) one too?”',
    steps:[['1ª:','yesterday → Simple Past → 2ª coluna: wrote'],['2ª:','have + → 3ª coluna: written'],['3ª:','Did + → base: write']], ans:'wrote · written · write' },
  tip:'Leia a tabela em voz alta como uma música: “do‑did‑done, go‑went‑gone, see‑saw‑seen…”.' }
];
