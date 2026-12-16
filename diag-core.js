/* Diagnóstico do Atendimento — dados e relatório (usado pela página e pelo servidor) */
const Q = [
  {s:'A', t:'Em quanto tempo você responde um cliente novo?', f:{"a": "Responda em até 5 minutos com uma boas-vindas pronta", "p": "Deixe esta mensagem salva e envie assim que o cliente chamar, mesmo que você só consiga atender direito depois.", "s": "Oi, [nome]! Que bom falar com você 😊 Já vou te ajudar. Me conta: o que você está procurando hoje?"}, o:[
    'Quando dá, às vezes só no dia seguinte',
    'Depende do dia, não tenho um padrão',
    'Em até uma hora, na maioria das vezes',
    'Em poucos minutos, com uma mensagem de boas-vindas pronta']},
  {s:'A', t:'O cliente pergunta “quanto custa?”. O que você faz?', f:{"a": "Nunca mande só o preço", "p": "Preço sem contexto vira comparação. Acolha, faça uma pergunta e só então apresente o valor ligado ao que ele precisa.", "s": "Oi, [nome]! Te passo sim 😊 O valor depende do que você precisa: é para você ou para presente? Assim te indico a melhor opção."}, o:[
    'Mando o preço e fico esperando a resposta',
    'Mando o preço junto com o catálogo',
    'Faço uma pergunta antes de passar o valor',
    'Acolho, entendo o que ele precisa e depois apresento o valor']},
  {s:'C', t:'Você faz perguntas antes de oferecer o produto ou serviço?', f:{"a": "Use 3 perguntas antes de oferecer", "p": "1) Para que você precisa? 2) O que é mais importante para você nessa escolha? 3) Para quando você precisa? Com isso, a sua oferta fica certeira.", "s": ""}, o:[
    'Não, ofereço direto o que ele pediu',
    'Faço uma pergunta, no máximo',
    'Faço algumas, mas sem um roteiro',
    'Tenho as perguntas certas para entender a real necessidade']},
  {s:'C', t:'O cliente parou de responder. O que você faz?', f:{"a": "Tenha uma mensagem de retomada útil", "p": "Não pergunte “e aí?”. Volte trazendo algo de valor: uma dica, uma foto, uma condição ou uma resposta a uma dúvida comum.", "s": "Oi, [nome]! Lembrei de você: [dica ou novidade útil]. Se ainda fizer sentido, te ajudo a escolher a melhor opção, combinado?"}, o:[
    'Deixo pra lá, se ele quiser ele volta',
    'Espero alguns dias e mando um “e aí?”',
    'Mando mensagem de novo, mas sem saber bem o que dizer',
    'Tenho uma mensagem de retomada que traz algo útil para ele']},
  {s:'V', t:'O cliente diz “tá caro”. Como você reage?', f:{"a": "Descubra o que pesa antes de dar desconto", "p": "Desconto na hora ensina o cliente a pedir desconto. Pergunte se o que pesa é o valor total ou a forma de pagamento.", "s": "Entendo, [nome]! Pra eu te ajudar melhor: o que pesa mais, o valor total ou a forma de pagamento? Consigo dividir em [condição]."}, o:[
    'Dou desconto na hora para não perder a venda',
    'Insisto que o preço é justo',
    'Explico o valor do que estou vendendo',
    'Entendo o que pesa para ele e mostro valor e formas de pagamento']},
  {s:'V', t:'Como você acompanha quem ainda não comprou?', f:{"a": "Monte uma lista de retornos com data", "p": "Todo cliente que não fechou entra numa lista com a data do próximo contato. Sem isso, as vendas ficam esquecidas.", "s": ""}, o:[
    'Não acompanho',
    'De cabeça, quando lembro',
    'Anotações soltas no caderno ou no celular',
    'Uma lista com data de retorno e lembretes para cada um']},
  {s:'V', t:'Você sabe quanto vende e tem meta para o mês?', f:{"a": "Defina uma meta e acompanhe toda semana", "p": "Anote quanto vendeu no último mês, defina a meta deste mês e confira toda segunda-feira se está no ritmo.", "s": ""}, o:[
    'Não faço ideia',
    'Tenho uma noção, mas sem números',
    'Sei quanto vendi, mas não tenho meta',
    'Tenho meta e acompanho meus números toda semana']}
];
const B = [
  {s:'N', k:'equipe', t:'Quantas pessoas atendem clientes no seu negócio?', o:['Só eu','De 2 a 5 pessoas','De 6 a 20 pessoas','Mais de 20 pessoas']},
  {s:'N', k:'tempo', t:'Quanto tempo por dia você gasta com tarefas repetitivas (mensagens iguais, orçamentos, planilhas, cobranças)?', o:['Menos de 30 minutos','De 30 minutos a 1 hora','De 1 a 3 horas','Mais de 3 horas']},
  {s:'N', k:'ia', t:'Você usa inteligência artificial no seu negócio?', o:['Ainda não uso e nem sei por onde começar','Uso o ChatGPT de vez em quando','Uso no dia a dia, mas sem um processo','Já uso e quero automatizar mais coisas']}
];
const ALL = Q.concat(B);
const STAGES = {A:'Acolher', C:'Conduzir', V:'Vender', N:'Seu negócio'};
const WEAK = {
  A:{t:'Acolher: o primeiro contato está esfriando o cliente',
     p:'É no começo da conversa que o cliente decide se confia em você. Respostas lentas, preço “seco” e atendimento genérico fazem ele procurar outro lugar antes mesmo de entender o seu valor.',
     tips:['Responda rápido, com uma mensagem de boas-vindas pronta','Nunca mande só o preço: acolha e faça uma pergunta antes','Chame pelo nome e anote o que o cliente contou']},
  C:{t:'Conduzir: a conversa está sem direção',
     p:'Você até atende bem, mas a conversa não leva o cliente até a decisão. Sem as perguntas certas, a sua oferta parece igual a todas as outras e o cliente some no meio do caminho.',
     tips:['Use 3 perguntas para entender a real necessidade','Ligue cada benefício ao que o cliente disse','Tenha uma mensagem de retomada que traga algo útil']},
  V:{t:'Vender: as vendas estão escapando na reta final',
     p:'O cliente chega perto de comprar, mas objeções como “tá caro” e “vou pensar” acabam a negociação, e quem não fecha na hora fica esquecido.',
     tips:['Transforme o “tá caro” em uma conversa sobre valor e pagamento','Descubra a dúvida por trás do “vou pensar”','Acompanhe cada cliente com data de retorno e lembretes']}
};
const LEVELS = [
  {max:44, n:'Vendendo no improviso', d:'Hoje as suas vendas dependem mais da sorte do que de um processo. A boa notícia: pequenos ajustes no atendimento já trazem resultado rápido.'},
  {max:74, n:'Atendimento em construção', d:'Você já faz várias coisas certas, mas ainda perde vendas por falta de método em algumas etapas. Ajustando o ponto fraco, o resultado aparece.'},
  {max:100, n:'Atendimento que vende', d:'Seu atendimento já tem processo. O próximo nível é ter constância, metas e números acompanhados de perto.'}
];


const RAMO = [
  {k:'Educação', t:'Escolas, cursos e aulas', p:'Em educação, quem decide quase nunca é só o aluno: pais e responsáveis comparam várias opções e só fecham depois de conhecer o lugar e confiar em quem ensina. O seu atendimento precisa levar cada conversa até uma visita ou aula experimental com data marcada.', tips:['Leve todo contato para uma visita ou aula experimental com dia e hora marcados','Pergunte o objetivo do aluno (reforço, vestibular, idioma, carreira) antes de falar de preço e horário','Volte a falar com quem visitou em até 48 horas: depois disso a decisão esfria','Comece a rematrícula antes do fim do período, com uma condição para quem renova cedo','Peça indicação aos pais e alunos logo depois de um bom resultado'], s:'Oi, [nome]! Que bom o seu interesse no [curso]. Para eu te indicar a turma certa: é para você ou para o seu filho(a)? E qual é o objetivo principal? Se quiser, já deixo uma aula experimental agendada para você conhecer a gente.'},
  {k:'Produtos', t:'Lojas, revenda e catálogo', p:'Quem vende produto compete com preço o tempo todo. O que tira você dessa briga é a conversa: entender para que o cliente quer e indicar a opção certa, em vez de mandar o catálogo inteiro.', tips:['Antes de mandar foto ou catálogo, pergunte para quem é e para quando precisa','Mande no máximo 3 opções, já explicando por que cada uma serve para ele','Avise quem já comprou quando chegar novidade parecida com o que levou'], s:'Oi, [nome]! Tenho sim 😊 Para eu te mostrar as opções certas: é para você ou para presente? E tem algum estilo ou cor que você prefere?'},
  {k:'Serviços', t:'Serviços (beleza, saúde, consultoria)', p:'Em serviços, o cliente compra confiança antes de comprar o serviço. Agenda cheia vem de retorno e recorrência, não só de cliente novo.', tips:['Mostre resultado de clientes (com autorização) antes de falar de preço','Saia de todo atendimento com o próximo horário já marcado','Tenha uma lista de quem não volta há mais de 30 dias e chame com uma condição'], s:'Oi, [nome]! Que bom que você me chamou. Me conta o que você quer resolver, que eu te explico como funciona e já vejo um horário para você.'},
  {k:'Venda direta', t:'Venda direta e marketing de rede', p:'Na venda direta, o dinheiro está na recompra e na indicação. Quem acompanha cada cliente depois da primeira compra vende o mês inteiro, não só no lançamento.', tips:['Anote quando cada cliente vai precisar repor e chame alguns dias antes','Depois de cada venda, pergunte quem mais pode gostar do produto','Separe o atendimento de cliente do convite para o negócio: uma conversa de cada vez'], s:'Oi, [nome]! Passando para saber como você está se sentindo com o [produto]. Pelo tempo de uso, ele deve estar acabando: quer que eu já separe o próximo?'},
  {k:'Alimentação', t:'Alimentação', p:'Em alimentação, a venda é rápida e o cliente decide pelo celular. Responder rápido, ter cardápio claro e lembrar o cliente nos dias certos faz o pedido se repetir.', tips:['Deixe uma mensagem pronta com cardápio, horários e forma de pedido','Ofereça um complemento em todo pedido (bebida, sobremesa, porção maior)','Chame quem não pede há duas semanas no dia e horário em que costumava pedir'], s:'Oi, [nome]! Que bom te ver por aqui 😊 Hoje temos [destaque do dia]. Quer que eu já anote o seu pedido?'},
  {k:'Sou vendedor', t:'Vendedor(a) de uma empresa', p:'Como vendedor, o seu resultado depende da sua carteira. Quem organiza os retornos e acompanha os próprios números bate meta com menos esforço.', tips:['Mantenha uma lista dos seus clientes com data do próximo contato','Acompanhe toda semana quantas conversas viraram venda','Peça ao seu gestor os argumentos que mais fecham na sua empresa e treine com eles'], s:'Oi, [nome]! Combinamos de falar hoje. Consegui [condição ou resposta à dúvida]. Fechamos?'}
];
const ramoOf = v => RAMO.find(x => v && v.startsWith(x.k));

function computeScores(ans){
  const sum = {A:0,C:0,V:0}, max = {A:0,C:0,V:0};
  Q.forEach((q,i)=>{ sum[q.s]+=ans[i]; max[q.s]+=3; });
  const pct = k => Math.round(sum[k]/max[k]*100);
  const total = Math.round((sum.A+sum.C+sum.V)/(max.A+max.C+max.V)*100);
  const p = {A:pct('A'),C:pct('C'),V:pct('V')};
  const weak = Object.keys(p).sort((a,b)=>p[a]-p[b])[0];
  const lvl = LEVELS.find(l=>total<=l.max);
  return {total,p,weak,lvl};
}
function buildOrder(ans){ return Q.map((q,i)=>({q,i,v:ans[i]})).filter(x=>x.v<3).sort((a,b)=>a.v-b.v || ('ACV'.indexOf(a.q.s)-'ACV'.indexOf(b.q.s))).slice(0,5); }
function buildDays(r){
  const W={A:['Crie e salve sua mensagem de boas-vindas','Responda todos os novos contatos em até 5 minutos'],C:['Escreva suas 3 perguntas de diagnóstico','Reescreva sua apresentação ligando benefício à necessidade'],V:['Prepare suas respostas para “tá caro” e “vou pensar”','Monte sua lista de clientes com data de retorno']};
  const ord=['A','C','V'].sort((a,b)=>r.p[a]-r.p[b]);
  return [W[ord[0]][0],W[ord[0]][1],W[ord[1]][0],W[ord[1]][1],W[ord[2]][0],'Chame 5 clientes que pararam de responder com a mensagem de retomada','Revise a semana: quantas conversas viraram venda? Defina a meta da próxima'];
}
function buildData(nome, ramo, ans){
  const r = computeScores(ans);
  return {nome, r, order: buildOrder(ans), days: buildDays(r), rm: ramoOf(ramo), first: String(nome).split(' ')[0]};
}
const clean = t => String(t||'').replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/[–—]/g,'-').replace(/→/g,'-').replace(/[^\x00-\xFF]/g,'').replace(/ +/g,' ').trim();
function montarPDF(jsPDF, LAST){
  const doc = new jsPDF({unit:'mm',format:'a4'});
  const {nome, r, order, days, rm} = LAST;
  const W=210, M=16, CW=W-2*M; let y=0;
  const gold=[184,137,47], ink=[20,22,26], mut=[95,104,117];
  const page = need => { if (y+need>282){ doc.addPage(); y=18; } };
  const txt = (t,size,color,style,gap) => { doc.setFont('helvetica',style||'normal'); doc.setFontSize(size); doc.setTextColor(...color); const lines=doc.splitTextToSize(clean(t),CW); lines.forEach(l=>{ page(size*0.45); doc.text(l,M,y); y+=size*0.42; }); y+=gap||0; };
  const label = t => { page(10); doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(...gold); doc.text(clean(t).toUpperCase(),M,y,{charSpace:0.6}); y+=5; };
  // capa
  doc.setFillColor(11,14,17); doc.rect(0,0,W,52,'F');
  doc.setFont('helvetica','bold'); doc.setFontSize(9); doc.setTextColor(212,169,79); doc.text('DIAGNÓSTICO DO ATENDIMENTO · MÉTODO A.C.V.',M,16,{charSpace:0.5});
  doc.setFontSize(22); doc.setTextColor(242,244,247); doc.text(clean(nome),M,28);
  doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(170,178,190); doc.text('Por Jones Carneiro · jonescarneiro.com',M,36);
  doc.setFont('helvetica','bold'); doc.setFontSize(30); doc.setTextColor(240,207,122); doc.text(String(r.total),W-M,30,{align:'right'});
  doc.setFontSize(8); doc.setTextColor(170,178,190); doc.text('DE 100',W-M,36,{align:'right'});
  y=64;
  txt(r.lvl.n,16,ink,'bold',1); txt(r.lvl.d,10.5,mut,'normal',5);
  // barras
  ['A','C','V'].forEach(k=>{ const v=r.p[k]; page(12);
    doc.setFont('helvetica','bold'); doc.setFontSize(10.5); doc.setTextColor(...ink); doc.text(STAGES[k],M,y);
    doc.setTextColor(...mut); doc.text(v+'/100',W-M,y,{align:'right'}); y+=2.5;
    doc.setFillColor(230,232,236); doc.roundedRect(M,y,CW,3,1.5,1.5,'F');
    const c = v<45?[214,88,70]:v<75?[212,169,79]:[60,170,110]; doc.setFillColor(...c); if(v>0) doc.roundedRect(M,y,Math.max(3,CW*v/100),3,1.5,1.5,'F'); y+=9; });
  y+=2;
  const w = WEAK[r.weak];
  label('O que mais pede atenção'); txt(w.t,13,ink,'bold',1); txt(w.p,10.5,mut,'normal',2);
  w.tips.forEach(t=>txt('-  '+t,10.5,ink,'normal',1)); y+=5;
  if (rm){ label('No seu ramo: '+rm.t); txt(rm.p,10.5,mut,'normal',2); rm.tips.forEach(t=>txt('-  '+t,10.5,ink,'normal',1)); y+=1; txt('Mensagem pronta: '+rm.s,10,[30,90,60],'italic',6); }
  label('Seu plano de ação');
  if(!order.length) txt('Seu atendimento está redondo em todas as etapas. O próximo nível é constância: metas semanais e acompanhamento dos seus números.',10.5,ink,'normal',4);
  order.forEach((x,k)=>{ page(24); txt((k+1)+'. '+x.q.f.a+'  ('+STAGES[x.q.s]+')',11.5,ink,'bold',1); txt(x.q.f.p,10.5,mut,'normal',1); txt('Hoje: '+x.q.o[x.v],9.5,[170,80,60],'normal',1); if(x.q.f.s) txt('Mensagem pronta: '+x.q.f.s,10,[30,90,60],'italic',1); y+=4; });
  label('Plano de 7 dias'); days.forEach((t,i)=>txt('Dia '+(i+1)+':  '+t,10.5,ink,'normal',1.5)); y+=6;
  page(30); doc.setDrawColor(...gold); doc.setLineWidth(0.4); doc.line(M,y,W-M,y); y+=7;
  txt('Próximo passo: aprenda o Método A.C.V. completo no curso Atendimento que Vende, com scripts para WhatsApp e kit de prompts de IA. Acesse jonescarneiro.com',10.5,ink,'normal',2);
  txt('Quer ajuda individual? Fale com Jones Carneiro no WhatsApp: (17) 99140-0301',10.5,ink,'bold',0);
  const n=doc.getNumberOfPages(); for(let i=1;i<=n;i++){ doc.setPage(i); doc.setFont('helvetica','normal'); doc.setFontSize(8); doc.setTextColor(150,155,165); doc.text('Jones Carneiro · Venda é confiança! · página '+i+' de '+n,W/2,292,{align:'center'}); }
  return doc;
}

if (typeof module !== 'undefined' && module.exports) module.exports = {Q, B, ALL, buildData, montarPDF, clean};
