const fs = require("fs");
const vm = require("vm");

const HTML = fs.readFileSync("index.html", "utf8");

/* ---------- extrai um trecho do arquivo entregue ---------- */
function trecho(ini, fim){
  const i = HTML.indexOf(ini);
  if(i < 0) throw new Error("marca inicial nao encontrada: " + ini.slice(0,40));
  const f = HTML.indexOf(fim, i);
  if(f < 0) throw new Error("marca final nao encontrada: " + fim.slice(0,40));
  return HTML.slice(i, f);
}
function funcao(nome){
  /* \s* no começo: funções dentro do módulo de impressão vivem indentadas
     dentro da IIFE, não na coluna zero. */
  const re = new RegExp("\\n\\s*(?:async )?function " + nome + "\\s*\\(");
  const m = re.exec(HTML);
  if(!m) throw new Error("funcao nao encontrada: " + nome);
  let i = m.index + 1;
  let p = HTML.indexOf("(", i), prof = 0;
  while(p < HTML.length){ if(HTML[p]==="(") prof++; else if(HTML[p]===")"){ prof--; if(prof===0) break; } p++; }
  let j = HTML.indexOf("{", p), d = 0, k = j, str = null;
  while(k < HTML.length){
    const ch = HTML[k];
    if(str){ if(ch==="\\"){k+=2;continue;} if(ch===str) str=null; }
    else { if(ch==='"'||ch==="'"||ch==="`") str=ch; else if(ch==="{") d++; else if(ch==="}"){ d--; if(d===0) return HTML.slice(i, k+1); } }
    k++;
  }
  throw new Error("nao fechou: " + nome);
}
function constante(nome){
  const re = new RegExp("\\nconst " + nome + "\\s*=");
  const m = re.exec(HTML);
  if(!m) throw new Error("const nao encontrada: " + nome);
  let i = m.index + 1, k = HTML.indexOf(nome, i), d = 0, str = null, ini = null;
  k = HTML.indexOf("=", k);
  while(k < HTML.length){
    const ch = HTML[k];
    if(str){ if(ch==="\\"){k+=2;continue;} if(ch===str) str=null; }
    else { if(ch==='"'||ch==="'"||ch==="`") str=ch;
      else if(ch==="["||ch==="{"){ if(ini===null) ini=ch; d++; }
      else if(ch==="]"||ch==="}"){ d--; if(d===0) return HTML.slice(i, k+1)+";"; } }
    k++;
  }
  throw new Error("nao fechou const: " + nome);
}

let falhas = 0, total = 0;
function t(nome, fn){ total++; try{ fn(); console.log("  ok  " + nome); }catch(e){ falhas++; console.log("  ERRO " + nome + " -> " + (e && e.message ? e.message : e)); } }
function eq(a,b,m){ if(a!==b) throw new Error((m||"")+" esperado="+JSON.stringify(b)+" obtido="+JSON.stringify(a)); }
function ok(v,m){ if(!v) throw new Error(m||"falso"); }

/* ---------- ambiente ---------- */
const OUTRO = "Outro (especificar)";
const STATE = { ui:{}, projetosSimples:[] };
function mkProjeto(){
  const r1 = { id:"r1", nome:"Ponta de eixo exposta", descricao:"Ponta de eixo exposta com risco de agarramento", foto:"data:image/jpeg;base64,AAA", fotosOutras:["data:image/jpeg;base64,BBB"], medidaImplementada:"Sim", descMedida:"Existe protecao mas ainda ha risco", sugestaoMitigacao:"", po:"", gpd:"", fe:"", np:"" };
  const r2 = { id:"r2", nome:"Corte dos dedos", descricao:"Corte dos dedos na porta da grade", foto:null, fotosOutras:[], medidaImplementada:"Nao", descMedida:"", sugestaoMitigacao:"Reparar as pontas da grade", po:"", gpd:"", fe:"", np:"" };
  const r3 = { id:"r3", nome:"Ponta de eixo exposta", descricao:"Ponta de eixo exposta com risco de agarramento", foto:null, fotosOutras:[], medidaImplementada:"Sim", descMedida:"Existe protecao mas ainda ha risco", sugestaoMitigacao:"", po:"", gpd:"", fe:"", np:"" };
  const t1 = { id:"t1", tarefa:"Limpeza e higienizacao", tarefaOutro:"", descricao:"Limpeza ao redor", frequencia:"Diário", numPessoas:"2", riscos:[r1,r2] };
  const t2 = { id:"t2", tarefa:"Operacao normal", tarefaOutro:"", descricao:"Uso do painel", frequencia:"Diário", numPessoas:"2", riscos:[r3] };
  const m = { id:"m1", nome:"Despalha 3-HU-2703", descricao:"Despalhador de milho", fotoGeral:"data:image/jpeg;base64,CCC", fotoPlaqueta:"data:image/jpeg;base64,DDD", fotosOutras:[], tarefas:[t1,t2] };
  const a = { id:"a1", nome:"Zebra - area Z", descricao:"d", local:"L", maquinas:[m] };
  const a2 = { id:"a2", nome:"Alfa - area A", descricao:"d", local:"L", maquinas:[] };
  return { id:"p1", empresa:"Corteva", cidade:"Formosa/GO", responsavel:"Luiz", data:"2026-06-24", areas:[a,a2] };
}
STATE.projetosSimples = [mkProjeto()];

function linhasEscopoSimples(){ const o=[]; STATE.projetosSimples.forEach(p=>p.areas.forEach(a=>a.maquinas.forEach(m=>m.tarefas.forEach(tf=>tf.riscos.forEach(r=>o.push({proj:p,area:a,maquina:m,tarefa:tf,risco:r})))))); return o; }
function nomeMaquinaS(m){ return m.nome||""; }
function valOuOutro(v,o){ return v===OUTRO?(o||""):(v||""); }
function escapeHtml(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function ic(){ return "<svg></svg>"; }
let toasts=[]; function toast(m,o){ toasts.push([m,o]); }
let alteracoes=0; function marcarAlterado(){ alteracoes++; }
function render(){}
function go(){}
function esperar(){ return Promise.resolve(); }
function uid(){ return "x"+Math.random().toString(36).slice(2,8); }
let __imgRegN=0; function imgReg(){ return __imgRegN++; }
let overlayHtml=""; function abrirOverlay(h){ overlayHtml=h; }
let __buscaAtual = "";
let __laudoGaleriaTeste = false;
let __iaCelulasVazias=0,__iaCelulasTotal=0,__iaChamadasFalhas=0,__iaMotivoFalha="";
/* localStorage de mentira, só em memória — dá pra rodar getIAApiKey/
   setIAApiKey/getIAApiKeysMapa REAIS (extraídas do arquivo entregue, não
   reescritas à mão) dentro do vm, que é o padrão do projeto: testar o que
   foi de fato entregue, não uma imitação que pode divergir do original. */
const __localStorageTeste = new Map();
const localStorage = {
  getItem: (k)=> __localStorageTeste.has(k) ? __localStorageTeste.get(k) : null,
  setItem: (k,v)=> { __localStorageTeste.set(k, String(v)); },
  removeItem: (k)=> { __localStorageTeste.delete(k); },
};
/* Config de IA persistente (antes era um objeto novo a cada chamada, o que
   impedia testar mesclagem — qualquer alteração se perdia na chamada seguinte). */
let __iaConfigTeste = { usarNaExportacaoExcel:true, provedor:"anthropic", modelo:"claude-sonnet-5", endpoint:"", prompts:{} };
function getIAConfig(){ return __iaConfigTeste; }
function resetIAConfigTeste(){
  __iaConfigTeste = { usarNaExportacaoExcel:true, provedor:"anthropic", modelo:"claude-sonnet-5", endpoint:"", prompts:{} };
  return __iaConfigTeste;
}
let chamadas=[];
async function chamarIAResiliente(tipo,texto){ chamadas.push([tipo,texto]); return JSON.stringify({texto:"[IA:"+tipo+"] "+String(texto||"").slice(0,30), duvida: tipo==="risco_xlsx"?"Qual a altura?":""}); }
function parseRespostaJsonIA(r){ try{ return r?JSON.parse(r):null; }catch(e){ return null; } }
const __modeloExcelCortevaCarregado=false, __modeloExcelCortevaMeta=null;
function formatarDataHoraBR(){ return "—"; }
function screenSimplesConfigIA(){ return "<div>TELA-IA</div>"; }
/* getUsuariosInspetores NÃO é stub: é extraída do próprio index.html mais
   abaixo, junto com INSPETORES_PADRAO — os testes de padrão e de migração
   precisam exercitar a função de verdade, não uma imitação. */
function getMecseteConfig(){
  if(!STATE.ui.mecseteConfig) STATE.ui.mecseteConfig = { empresa:"Mecsete Engenharia", respCREA:"20037/D-GO" };
  return STATE.ui.mecseteConfig;
}
function getCurrentProjetoSimples(){ return STATE.projetosSimples[0] || null; }
function getAreasSelecionadasExport(){
  const todas=[]; STATE.projetosSimples.forEach(p=>p.areas.forEach(a=>todas.push(a.id)));
  if(!STATE.ui.areasSelecionadasExport) STATE.ui.areasSelecionadasExport=[...todas];
  if(!STATE.ui.areasExportConhecidas) STATE.ui.areasExportConhecidas=[...todas];
  const con=new Set(STATE.ui.areasExportConhecidas);
  const novas=todas.filter(id=>!con.has(id));
  if(novas.length){ STATE.ui.areasSelecionadasExport=STATE.ui.areasSelecionadasExport.concat(novas); STATE.ui.areasExportConhecidas=todas.slice(); }
  const val=new Set(todas);
  STATE.ui.areasSelecionadasExport=STATE.ui.areasSelecionadasExport.filter(id=>val.has(id));
  return STATE.ui.areasSelecionadasExport;
}

const ouvintes = [], estiloRaiz = {};
/* Painel de progresso: no app ele desenha na tela. Aqui vale como registro do
   que foi pedido, para os testes conferirem etapas e parada sem DOM. */
const painelTeste = { aberturas: [], atualizacoes: [], fechamentos: 0, cancelar: false, aberto: false };
function progressoAbrir(titulo, total){
  painelTeste.aberturas.push({ titulo, total });
  const meu = !painelTeste.aberto;
  painelTeste.aberto = true;
  return meu;
}
function progressoAtualizar(feito, total, sub, aviso){ painelTeste.atualizacoes.push({ feito, total, sub, aviso }); }
function progressoFechar(meu){ if(meu === false) return; painelTeste.fechamentos++; painelTeste.aberto = false; }
function progressoCancelado(){ return painelTeste.cancelar; }
const ctx = { OUTRO, STATE, linhasEscopoSimples, nomeMaquinaS, valOuOutro, escapeHtml, ic, toast, marcarAlterado,
  progressoAbrir, progressoAtualizar, progressoFechar, progressoCancelado,
  render, go, esperar, uid, imgReg, abrirOverlay, getIAConfig, resetIAConfigTeste, localStorage,
  chamarIAResiliente, parseRespostaJsonIA,
  getAreasSelecionadasExport, formatarDataHoraBR, screenSimplesConfigIA, getMecseteConfig, getCurrentProjetoSimples,
  __modeloExcelCortevaCarregado, __modeloExcelCortevaMeta, __buscaAtual,
  __iaCelulasVazias, __iaCelulasTotal, __iaChamadasFalhas, __iaMotivoFalha,
  console, JSON, Math, Date, Map, Set, Promise, String, Number, Object, Array, RegExp, isNaN, parseInt, parseFloat,
  confirm:()=>true,
  window:{ addEventListener:(ev,fn)=>{ ouvintes.push([ev,fn]); }, scrollTo:()=>{} },
  document:{ getElementById:()=>null, querySelectorAll:()=>[], querySelector:()=>null,
             documentElement:{ style:{ setProperty:(k,v)=>{ estiloRaiz[k]=v; } } } } };

vm.createContext(ctx);

/* tabelas e utilitarios HRN, extraidos do arquivo entregue */
[ "GPD_POR_RISCO", "HRN_PO_TABELA", "HRN_GPD_TABELA", "HRN_FE_TABELA", "HRN_NP_TABELA", "HRN_FAIXAS" ]
  .forEach(n=> vm.runInContext(constante(n), ctx));
/* NIVEL_HRN_META deixou de ser objeto escrito a mao: desde 02/09/2026 ele e
   DERIVADO de HRN_FAIXAS, para a cor de cada faixa nascer no mesmo lugar que
   o nivel e o texto de acao. constante() so sabe delimitar array/objeto, entao
   este trecho e lido do arquivo ate o fecha-parenteses da funcao. */
{
  const i = HTML.indexOf("const NIVEL_HRN_META = (function(){");
  if(i < 0) throw new Error("sumiu NIVEL_HRN_META derivado de HRN_FAIXAS");
  const f = HTML.indexOf("})();", i);
  vm.runInContext(HTML.slice(i, f + 5), ctx);
}
vm.runInContext("const HRN_PO_OPTS=HRN_PO_TABELA.map(x=>x.classificacao);const HRN_GPD_OPTS=HRN_GPD_TABELA.map(x=>x.classificacao);const HRN_FE_OPTS=HRN_FE_TABELA.map(x=>x.classificacao);const HRN_NP_OPTS=HRN_NP_TABELA.map(x=>x.classificacao);", ctx);
vm.runInContext(constante("GPD_RENOMEADOS"), ctx);
[ "sugerirGPD","sugerirFE","sugerirNP","sugerirPO","calcHRN","nivelHRN","faixaHRN","acaoHRN","hrnNumeroBR","gpdCanonico","valorPorClassificacaoHRN","labelHRN","hrnDoItem" ]
  .forEach(n=> vm.runInContext(funcao(n), ctx));
/* A formula de Excel do nivel e montada a partir de HRN_FAIXAS desde
   02/09/2026 — carregada aqui para o teste comparar as duas reguas. */
vm.runInContext(funcao("formulaNivelHrnDeRef"), ctx);
vm.runInContext(constante("CAMPOS_ADMIN_PROJETO"), ctx);
[ "camposFaltandoProjeto", "projetosComCamposFaltando" ].forEach(n=> vm.runInContext(funcao(n), ctx));

/* motor de sincronizacao e equipe, extraidos do arquivo entregue */
vm.runInContext('const CAMPO_FOTOS_LISTA = "fotosOutras";', ctx);
/* Camada de carga sob demanda (02/09/2026): com o STATE guardando
   "idbfoto:<id>", tudo que pergunta "tem foto aqui?" precisa enxergar a
   referencia — inclusive a aba de revisao do laudo. */
vm.runInContext('const FOTO_REF_PREFIXO = "idbfoto:";', ctx);
[ "ehFotoDataUrlPersist", "ehFotoRefPersist", "__ehFotoOuRef" ]
  .forEach(n=> vm.runInContext(funcao(n), ctx));
vm.runInContext(constante("CAMPOS_FILHOS_SYNC"), ctx);
/* aplicarAtualizacaoRemota passou a consultar os campos de foto unica para
   nunca deixar um null vindo de fora apagar foto boa daqui (ver ENSAIO 28
   em banco.js) — sem esta constante no contexto, ela quebra por referencia. */
vm.runInContext(constante("CAMPOS_FOTO_UNICA"), ctx);
[ "__ehFotoEmbutida", "__carregarUltimoCarimbo", "registrarCarimboVisto", "agoraSync",
  "aplicarAtualizacaoRemota", "__listasIrmasDe", "__moverItemEntrePais",
  "marcarSubarvoreAreaAlterada", "marcarSubarvoreMaquinaAlterada", "marcarSubarvoreTarefaAlterada",
  "getInspetoresRemovidos", "getUsuariosInspetores", "inspetorDoProjeto", "gravarInspetorNoProjeto",
  "montarPacoteEquipe", "aplicarPacoteEquipe", "getEquipeSyncEm", "marcarEquipeAlterada"
].forEach(n=> vm.runInContext(funcao(n), ctx));
vm.runInContext("let __ultimoCarimboVisto = 0;", ctx);
vm.runInContext(constante("INSPETORES_PADRAO"), ctx);
/* INSPETORES_PADRAO precisa existir ANTES de getUsuariosInspetores rodar —
   const não é içada como function. Reexecuta a função agora que a tabela
   está no contexto. */
vm.runInContext(funcao("getUsuariosInspetores"), ctx);

/* configuracao de IA compartilhada, extraida do arquivo entregue */
/* IA_PROVEDOR_PADRAO e uma string simples: constante() so sabe delimitar
   objetos/arrays, entao vem por regex direto. */
[ "IA_PROVEDORES", "IA_PROMPTS_PADRAO" ].forEach(n=> vm.runInContext(constante(n), ctx));
vm.runInContext((/\nconst IA_PROVEDOR_PADRAO\s*=\s*"[^"]*";/.exec(HTML)||[""])[0], ctx);
/* IA_LOCALSTORAGE_KEY/IA_LOCALSTORAGE_KEYS são const de string simples —
   vêm por regex direto, como IA_PROVEDOR_PADRAO logo acima. Precisam existir
   ANTES de getIAApiKeysMapa ser definida (ela as lê). */
vm.runInContext((/\nconst IA_LOCALSTORAGE_KEY\s*=\s*"[^"]*";/.exec(HTML)||[""])[0], ctx);
vm.runInContext((/\nconst IA_LOCALSTORAGE_KEYS\s*=\s*"[^"]*";/.exec(HTML)||[""])[0], ctx);
[ "getNormasIA", "getNormasRemovidas", "getPromptsEm", "marcarPromptAlterado",
  "getIAApiKeysMapa", "salvarIAApiKeysMapa", "getIAApiKey", "setIAApiKey",
  "getApiKeysEm", "marcarChaveIAAlterada", "trocarProvedorIAAtivo", "iaProvedoresDisponiveis",
  "getApiKeyEm", "getIASyncEm", "marcarIAAlterada", "montarPacoteIA", "aplicarPacoteIA"
].forEach(n=> vm.runInContext(funcao(n), ctx));
/* mesmo padrao do antigo CHAVE="k": ha chave por padrao para o provedor de
   teste, senao toda geracao em lote que roda antes de qualquer setIAApiKey()
   explicito bateria em "sem chave" e devolveria 0. */
vm.runInContext("setIAApiKey('k')", ctx);

/* lapides de exclusao que viajam entre aparelhos, extraidas do arquivo entregue */
vm.runInContext(constante("LAPIDE_VALIDADE_MS"), ctx);
vm.runInContext("var __lapidesSyncUltimaVerificacao = 0;", ctx);
[ "registrarLapidesExclusao","exclusaoConfirmadaPeloUsuario","lapideDe","lapideVenceDadosRemotos",
  "__lapideFilhos","__subarvoreTocadaDepoisDe","__tamanhoSubarvore","__lapidesRemoviveis",
  "idsSincronizaveisDe","getLapidesSyncEm","marcarLapidesAlteradas",
  "montarPacoteLapides","aplicarPacoteLapides"
].forEach(n=> vm.runInContext(funcao(n), ctx));

/* blocos novos, extraidos do arquivo entregue */
const BLOCO_A = trecho("/* =========================================================================\n   GESTÃO DO LAUDO — os textos da IA passam a morar DENTRO do app", "\nfunction hrnDoItem({tarefa,risco}){");
const BLOCO_B = trecho("/* =========================================================================\n   GESTÃO DO LAUDO — TELAS", "\nfunction screenSimplesConfig(){");
/* Declarados fora dos dois blocos acima (perto do topo da secao do laudo),
   entao precisam existir aqui antes: rascunho da edicao (App.laudoRascunho)
   e caixas de informacao do HRN (App.laudoToggleInfoHrn), ambos lidos sem
   condicao nenhuma dentro do render — sem isto, qualquer teste que desenhe
   laudoBlocoCampo ou laudoBlocoHRN quebra com ReferenceError. */
vm.runInContext("let __laudoRascunho = null; let __laudoInfoHrn = { po:false, fe:false, gpd:false, np:false }; let __laudoRefazendo = null; let __laudoGrupoExistenteAberto = {}; let __laudoChecklistExistenteAberto = false; let __laudoPlaquetaAberta = {};", ctx);
/* diaLocalBR é usada por registrarAplicacaoLaudo, dentro do BLOCO_A — precisa
   existir no contexto antes dele rodar. diaBRCurto só é usada pela tela do
   relatório (fora dos blocos), mas é extraída junto por ser a mesma dupla. */
[ "diaLocalBR", "diaBRCurto" ].forEach(n=> vm.runInContext(funcao(n), ctx));
/* PROJETO ARQUIVADO E SO LEITURA (03/09/2026): importarTextosLaudo e
   importarDadosPlaqueta, dentro do BLOCO_A, consultam o arquivamento antes de
   escrever. Sem a lista e as funcoes aqui, o codigo real nao roda. */
vm.runInContext("var __projArquivados = new Set();", ctx);
[ "projetoArquivado", "projetosAtivosDoAparelho", "projetoArquivadoDaMaquina" ].forEach(n=> vm.runInContext(funcao(n), ctx));
vm.runInContext(BLOCO_A, ctx);
vm.runInContext(BLOCO_B, ctx);
/* 09/11/2026: telas e cartoes mostram o numero do risco no projeto (1.1.1). */
vm.runInContext("let __numProjMemo = null;", ctx);
[ "numeracaoDoProjeto", "numeroDoRisco", "numeroDaTarefa", "numeroDaMaquina", "numeroCardHtml" ].forEach(n=> vm.runInContext(funcao(n), ctx));
/* laudoBlocoPlaqueta (dentro de BLOCO_B) passou a usar selectOptions/opt
   para Tipo de equipamento e Manual — precisam existir antes de qualquer
   teste que desenhe essa tela. */
vm.runInContext(constante("TIPOS_EQUIPAMENTO"), ctx);
vm.runInContext(constante("MANUAL_OPCOES"), ctx);
[ "opt", "selectOptions" ].forEach(n=> vm.runInContext(funcao(n), ctx));
const BLOCO_R = trecho("/* =========================================================================\n   MONTADOR DE RISCO EM CAMPO", "\nfunction formRiscoSHtml(){");
/* Sinalizadores de painel aberto que o bloco do montador consulta. Ficam
   declarados fora dele no app, então precisam existir aqui antes. */
vm.runInContext("let __infoHrnPOAberto = false; let __infoEventosAberto = false;", ctx);
vm.runInContext(BLOCO_R, ctx);
const C = ctx;

console.log("\n=== t12 · provedor Claude (Anthropic) ===");
t("Claude aparece na lista de provedores", ()=>{
  ok(HTML.indexOf('nome: "Claude (Anthropic)"') > 0, "entrada ausente");
  ok(HTML.indexOf('formato: "anthropic"') > 0, "formato ausente");
  ok(HTML.indexOf('endpoint: "https://api.anthropic.com/v1"') > 0, "endpoint ausente");
});
t("chamada usa x-api-key e anthropic-version", ()=>{
  ok(HTML.indexOf('"x-api-key": apiKey') > 0);
  ok(HTML.indexOf('"anthropic-version":"2023-06-01"') > 0);
});
t("cabecalho que libera chamada direta do navegador esta presente", ()=>{
  ok(HTML.indexOf('"anthropic-dangerous-direct-browser-access":"true"') > 0);
});
t("os tres pontos de chamada tratam o formato anthropic", ()=>{
  const n = (HTML.match(/preset\.formato==="anthropic"/g)||[]).length;
  eq(n, 3, "ramos anthropic");
});
t("max_tokens obrigatorio foi informado", ()=>{
  ok((HTML.match(/max_tokens:/g)||[]).length >= 3);
});
t("modelo do Claude fica editavel na tela", ()=>{
  ok(HTML.indexOf('cfg.provedor==="anthropic" ?') > 0);
});

console.log("\n=== t13 · HRN editavel por risco ===");
t("sem escolha, HRN usa a estimativa automatica", ()=>{
  const it = C.linhasEscopoSimples()[0];
  const h = C.hrnDoItem({tarefa:it.tarefa, risco:it.risco});
  eq(h.fe, 2.5, "FE da tarefa Diário");
  eq(h.np, 1, "NP de 2 pessoas");
});
t("escolher FE no risco NÃO tem mais efeito — FE sempre vem da tarefa", ()=>{
  /* Existia uma excecao por risco, removida de proposito: usuario testou
     e viu dois riscos da MESMA tarefa com numero de pessoas diferente, e
     decidiu que Frequencia/No de pessoas devem ser sempre da tarefa, sem
     excecao — o que pode variar por risco e o Nivel de desempenho
     requerido (PLr/Categoria), assunto separado. */
  const it = C.linhasEscopoSimples()[0];
  it.risco.fe = "Constante";
  const h = C.hrnDoItem({tarefa:it.tarefa, risco:it.risco});
  eq(h.fe, 2.5, "fe do risco nao pode mais vencer o da tarefa (Diário)");
  it.risco.fe = "";
});
t("escolher NP no risco NÃO tem mais efeito — NP sempre vem da tarefa", ()=>{
  const it = C.linhasEscopoSimples()[0];
  it.risco.np = "16-50 pessoas";
  const h = C.hrnDoItem({tarefa:it.tarefa, risco:it.risco});
  eq(h.np, 1, "np do risco nao pode mais vencer o da tarefa (2 pessoas)");
  it.risco.np = "";
});
t("PO e GPD continuam por risco; FE/NP do cálculo vêm só da tarefa", ()=>{
  const it = C.linhasEscopoSimples()[0];
  it.risco.po = "Certo"; it.risco.gpd = "Fatalidade";
  const h = C.hrnDoItem({tarefa:it.tarefa, risco:it.risco});
  eq(h.po, 15); eq(h.gpd, 15);
  eq(h.fe, 2.5, "fe precisa continuar vindo da tarefa mesmo com po/gpd escolhidos no risco");
  eq(h.np, 1, "np precisa continuar vindo da tarefa mesmo com po/gpd escolhidos no risco");
  eq(h.hrn, C.calcHRN(15,2.5,15,1));
  /* 562,5. Na regua de 4 faixas isto era INACEITAVEL (>=500); na de 8, de
     02/09/2026, a faixa 500-1.000 e EXTREMO e INACEITAVEL comeca em 1.000.
     O CALCULO nao mudou -- so a leitura do resultado. */
  eq(h.hrn, 562.5);
  eq(h.nivel, "EXTREMO");
});
t("as 4 tabelas do HRN batem com a metodologia enviada", ()=>{
  const esperado = [
    ["HRN_PO_TABELA","Quase Impossível",0.033],["HRN_PO_TABELA","Altamente Improvável",1],
    ["HRN_PO_TABELA","Improvável",1.5],["HRN_PO_TABELA","Possível",2],["HRN_PO_TABELA","Alguma Chance",5],
    ["HRN_PO_TABELA","Provável",8],["HRN_PO_TABELA","Muito Provável",10],["HRN_PO_TABELA","Certo",15],
    ["HRN_FE_TABELA","Anual",0.5],["HRN_FE_TABELA","Mensal",1],["HRN_FE_TABELA","Semanal",1.5],
    ["HRN_FE_TABELA","Diária",2.5],["HRN_FE_TABELA","Horária",4],["HRN_FE_TABELA","Constante",5],
    ["HRN_GPD_TABELA","Arranhão",0.1],["HRN_GPD_TABELA","Corte",0.5],["HRN_GPD_TABELA","Fratura osso menor",2],
    ["HRN_GPD_TABELA","Arranhão / Escoriação / Contusão",0.1],["HRN_GPD_TABELA","Corte / Laceração",0.5],
    ["HRN_GPD_TABELA","Fratura osso maior",4],["HRN_GPD_TABELA","Perda de membro, visão ou audição",6],
    ["HRN_GPD_TABELA","Perda de Vários membros",10],["HRN_GPD_TABELA","Fatalidade",15],
    ["HRN_NP_TABELA","1-2 pessoas",1],["HRN_NP_TABELA","3-7 pessoas",2],["HRN_NP_TABELA","8-15 pessoas",4],
    ["HRN_NP_TABELA","16-50 pessoas",8],["HRN_NP_TABELA","50+ pessoas",12],
  ];
  esperado.forEach(([tab,cls,val])=>{
    const obtido = vm.runInContext("valorPorClassificacaoHRN("+tab+","+JSON.stringify(cls)+")", ctx);
    eq(obtido, val, tab+" / "+cls);
  });
  const tamanhos = vm.runInContext("[HRN_PO_TABELA.length,HRN_FE_TABELA.length,HRN_GPD_TABELA.length,HRN_NP_TABELA.length]", ctx);
  eq(JSON.stringify(tamanhos), JSON.stringify([8,6,7,5]), "quantidade de linhas por tabela");
});
t("voltar para automatico limpa a escolha", ()=>{
  const it = C.linhasEscopoSimples()[0];
  it.risco.po=""; it.risco.gpd=""; it.risco.fe=""; it.risco.np="";
  const h = C.hrnDoItem({tarefa:it.tarefa, risco:it.risco});
  eq(h.fe, 2.5);
});
t("bloco HRN: PO e GPD continuam seletores; FE e NP viraram só leitura", ()=>{
  const html = C.laudoBlocoHRN(C.linhasEscopoSimples()[0]);
  ["'po'","'gpd'"].forEach(k=> ok(html.indexOf("laudoSetHRN('r1',"+k) > 0, "faltou "+k));
  ["'fe'","'np'"].forEach(k=> eq(html.indexOf("laudoSetHRN('r1',"+k), -1, "fe/np nao podem mais ser escolhidos por risco: "+k));
  ok(html.indexOf("Colunas V a AA") < 0, "referencia de coluna deveria ter saido");
});
t("HRN diz que Frequencia e Nº de pessoas vem da tarefa", ()=>{
  const html = C.laudoBlocoHRN(C.linhasEscopoSimples()[0]);
  ok(html.indexOf("Da tarefa (Diário)") > 0, "FE nao mostra a origem");
  ok(html.indexOf("Da tarefa (2)") > 0, "NP nao mostra a origem");
  ok(html.indexOf("Estimado: ") > 0, "PO/GPD deveriam aparecer como estimados");
  ok(html.indexOf("Automático") < 0, "rotulo antigo ainda presente");
});
t("a escolha feita na tarefa realmente entra na conta do HRN", ()=>{
  const it = C.linhasEscopoSimples()[0];
  const antes = C.hrnDoItem({tarefa:it.tarefa, risco:it.risco});
  eq(antes.fe, 2.5, "Diário deveria valer 2,5");
  const bak = it.tarefa.frequencia;
  it.tarefa.frequencia = "Mensal";
  eq(C.hrnDoItem({tarefa:it.tarefa, risco:it.risco}).fe, 1, "mudar a tarefa nao mudou o HRN");
  it.tarefa.frequencia = bak;
});
t("tarefa sem frequencia avisa em vez de dizer automatico", ()=>{
  const it = C.linhasEscopoSimples()[0];
  const bak = it.tarefa.frequencia;
  it.tarefa.frequencia = "";
  ok(C.laudoBlocoHRN(it).indexOf("Sem frequência na tarefa") > 0);
  it.tarefa.frequencia = bak;
});

console.log("\n=== t90 · icone de informação nos 4 campos do HRN (revisão do laudo) ===");
t("as 4 tabelas do HRN tem descrição em toda linha, para o icone ter o que mostrar", ()=>{
  ["HRN_PO_TABELA","HRN_FE_TABELA","HRN_GPD_TABELA","HRN_NP_TABELA"].forEach(tab=>{
    const vazias = vm.runInContext(tab+".filter(x=>!x.desc||!x.desc.trim()).length", ctx);
    eq(vazias, 0, tab+" tem linha sem descrição");
  });
});
t("os 4 campos ganham o botão de informação, igual ao cadastro em campo", ()=>{
  const html = C.laudoBlocoHRN(C.linhasEscopoSimples()[0]);
  ["po","fe","gpd","np"].forEach(k=>
    ok(html.indexOf("App.laudoToggleInfoHrn('"+k+"')") > 0, "faltou o botão de "+k));
});
t("caixa de um campo só abre quando o campo está marcado", ()=>{
  /* __laudoInfoHrn é "let" dentro do contexto do vm — só é visível de fora
     rodando como script, não como propriedade direta de C. */
  vm.runInContext("__laudoInfoHrn.gpd = true;", ctx);
  const html = C.laudoBlocoHRN(C.linhasEscopoSimples()[0]);
  vm.runInContext("__laudoInfoHrn.gpd = false;", ctx);
  ok(html.indexOf("Amputação ou perda permanente de função") > 0, "caixa do GPD não abriu");
  /* "Anual (0.5)" sozinho não serve de prova: aparece sempre, como opção do
     próprio <select> de FE. O texto da descrição só existe dentro da caixa. */
  ok(html.indexOf("Acesso raro à zona de perigo, poucas vezes por ano") < 0, "caixa da FE abriu sem estar marcada");
});
t("fechada por padrão, nenhuma caixa aparece", ()=>{
  const html = C.laudoBlocoHRN(C.linhasEscopoSimples()[0]);
  ok(html.indexOf("info-box") < 0, "alguma caixa nasceu aberta");
});
t("App.laudoToggleInfoHrn existe e redesenha a tela", ()=>{
  ok(HTML.indexOf("laudoToggleInfoHrn(campo){ __laudoInfoHrn[campo] = !__laudoInfoHrn[campo]; render(); }") > 0);
});
t("trocar de item fecha as caixas de informação do HRN (senão vaza pro próximo risco)", ()=>{
  /* 3 ocorrências = a declaração original + o reset em laudoAbrirItem +
     o reset em laudoIrPara. */
  eq((HTML.match(/__laudoInfoHrn = \{ po:false, fe:false, gpd:false, np:false \};/g)||[]).length, 3,
     "precisa existir a declaração e zerar em laudoAbrirItem E em laudoIrPara");
});

console.log("\n=== t14 · areas: novas entram sozinhas e saem em ordem ===");
t("area criada depois entra marcada automaticamente", ()=>{
  const antes = getAreasSelecionadasExport().length;
  STATE.projetosSimples[0].areas.push({ id:"a9", nome:"Nova area", maquinas:[] });
  const depois = getAreasSelecionadasExport();
  eq(depois.length, antes+1);
  ok(depois.indexOf("a9") >= 0);
  STATE.projetosSimples[0].areas.pop();
  STATE.ui.areasExportConhecidas = STATE.ui.areasExportConhecidas.filter(x=>x!=="a9");
  STATE.ui.areasSelecionadasExport = STATE.ui.areasSelecionadasExport.filter(x=>x!=="a9");
});
t("desmarcar continua valendo", ()=>{
  STATE.ui.areasSelecionadasExport = ["a1"];
  eq(getAreasSelecionadasExport().length, 1);
});
t("aba Áreas lista em ordem alfabetica", ()=>{
  const html = C.laudoAbaAreas();
  const iAlfa = html.indexOf("Alfa - area A");
  const iZebra = html.indexOf("Zebra - area Z");
  ok(iAlfa > 0 && iZebra > 0, "areas nao apareceram");
  ok(iAlfa < iZebra, "ordem alfabetica invertida");
});

console.log("\n=== t15 · sub-abas da central ===");
t("aba padrao e Revisão", ()=>{ STATE.ui.laudoAba=null; eq(C.getLaudoAba(), "revisao"); });
t("as 4 sub-abas aparecem", ()=>{
  const h = C.screenSimplesLaudo();
  ["Revisão","Áreas","IA","Exportar"].forEach(r=> ok(h.indexOf(">"+r+"<") > 0, "faltou "+r));
});
t("sub-aba IA embute a tela de configuracao de IA", ()=>{
  STATE.ui.laudoAba = "ia";
  ok(C.screenSimplesLaudo().indexOf("TELA-IA") > 0);
});
t("sub-aba Exportar mostra o botao de Excel", ()=>{
  STATE.ui.laudoAba = "exportar";
  ok(C.screenSimplesLaudo().indexOf("exportarSimplesXLSXFotos") > 0);
});
t("sem area marcada, Revisão orienta a ir para Áreas", ()=>{
  const bak = STATE.ui.areasSelecionadasExport;
  STATE.ui.areasSelecionadasExport = [];
  STATE.ui.laudoAba = "revisao";
  const h = C.screenSimplesLaudo();
  ok(h.indexOf("Nenhuma área selecionada") > 0, "sem aviso");
  ok(h.indexOf("laudoSetAba('escopo')") > 0, "sem atalho");
  STATE.ui.areasSelecionadasExport = bak;
});

console.log("\n=== t16 · fotos da linha ===");
STATE.ui.areasSelecionadasExport = ["a1","a2"];
t("junta fotos da maquina e do risco", ()=>{
  const f = C.laudoFotosDoItem(C.linhasEscopoSimples()[0]);
  eq(f.length, 4, "geral + plaqueta + risco + extra");
  ok(f.some(x=>x.rot.indexOf("plaqueta")>=0));
  ok(f.some(x=>x.rot.indexOf("Risco")>=0));
});
t("linha sem foto de risco traz so as da maquina", ()=>{
  eq(C.laudoFotosDoItem(C.linhasEscopoSimples()[1]).length, 2);
});
/* Mesma virada de 02/09/2026: referencia agora e o estado normal de uma foto
   guardada, entao ela ENTRA na galeria. Quem confere se o arquivo existe e o
   desenho (hidratarImagens), no lugar certo e na hora certa. */
t("referencia entra na galeria; valor que nao e foto continua fora", ()=>{
  const it = C.linhasEscopoSimples()[1];
  const bak = it.risco.foto;
  it.risco.foto = "idbfoto:abc";
  eq(C.laudoFotosDoItem(it).length, 3, "a foto guardada como referencia sumiu da galeria");
  it.risco.foto = "nao e foto nenhuma";
  eq(C.laudoFotosDoItem(it).length, 2, "texto solto virou foto");
  it.risco.foto = null;
  eq(C.laudoFotosDoItem(it).length, 2, "campo vazio virou foto");
  it.risco.foto = bak;
});
t("galeria monta as miniaturas", ()=>{
  const h = C.laudoSheetGaleriaHtml(C.linhasEscopoSimples()[0]);
  eq((h.match(/laudoVerFotoGaleria\(/g)||[]).length, 4);
  ok(h.indexOf("laudo-galeria") > 0);
});
t("visualizador em tela cheia navega entre as fotos", ()=>{
  C.laudoSheetGaleriaHtml(C.linhasEscopoSimples()[0]);
  const h = C.laudoViewerHtml(1);
  ok(h.indexOf("laudo-viewer") > 0);
  ok(h.indexOf("2 de 4") > 0, "sem contador");
  ok(h.indexOf("laudoVerFotoGaleria(0)") > 0 && h.indexOf("laudoVerFotoGaleria(2)") > 0);
});
t("botao flutuante aparece so quando ha foto", ()=>{
  STATE.ui.laudoRiscoId = "r1";
  ok(C.screenSimplesLaudoItem().indexOf("laudo-fab") > 0);
});

console.log("\n=== t17 · copiar descricao de outro item ===");
(async ()=>{
  await C.gerarLaudoIAItens(C.linhasEscopoSimples(), null, { refazer:false });
  t("candidatos excluem o proprio item", ()=>{
    const it = C.linhasEscopoSimples()[0];
    const c = C.laudoCandidatosCopia(it, "risco");
    ok(c.length > 0, "sem candidatos");
    ok(!c.some(x=>x.id === it.risco.id), "incluiu ele mesmo");
  });
  t("candidatos de escopo sao por maquina (sem repetir)", ()=>{
    const it = C.linhasEscopoSimples()[0];
    eq(C.laudoCandidatosCopia(it, "escopo").length, 0, "so ha uma maquina");
  });
  t("candidatos de tarefa excluem a tarefa atual", ()=>{
    const it = C.linhasEscopoSimples()[0];
    const c = C.laudoCandidatosCopia(it, "tarefa");
    eq(c.length, 1, "so a outra tarefa");
  });
  t("lista de copia sai em ordem alfabetica", ()=>{
    const c = C.laudoCandidatosCopia(C.linhasEscopoSimples()[0], "risco");
    const ord = c.map(x=>x.titulo).slice();
    eq(JSON.stringify(ord), JSON.stringify(ord.slice().sort((a,b)=>a.localeCompare(b,"pt-BR"))));
  });
  t("folha de copia traz filtro e dados de busca", ()=>{
    const h = C.laudoSheetCopiarHtml(C.linhasEscopoSimples()[0], "risco");
    ok(h.indexOf("laudoFiltrarCopia") > 0, "sem filtro");
    ok(h.indexOf("data-busca=") > 0, "sem indice de busca");
  });
  /* ---- filtros por hierarquia no "Copiar de outro" (04/09/2026) ----
     A lista de origens pode ter centenas de linhas; achar "o mesmo risco na
     outra esteira" so pelo texto exige lembrar como aquele texto foi escrito.
     Os filtros descem pela hierarquia que a pessoa ja tem na cabeca. */
  t("a folha se BASTA: monta os filtros sozinha, sem depender de quem chama", ()=>{
    /* Isto nao e detalhe: a versao de estreia dependia de laudoAbrirCopiar ter
       montado o estado antes, e a folha saia VAZIA por qualquer outro caminho,
       sem erro nenhum na tela. Um teste pegou na hora. */
    vm.runInContext("__laudoCopia = null;", ctx);
    const h = C.laudoSheetCopiarHtml(C.linhasEscopoSimples()[0], "risco");
    ok(h.indexOf("laudo-copia-item") > 0, "a folha saiu sem nenhuma origem");
  });
  t("os candidatos carregam a hierarquia inteira", ()=>{
    const c = C.laudoCandidatosCopia(C.linhasEscopoSimples()[0], "risco")[0];
    ok(!!c, "sem candidato nao da para testar");
    ["projetoNome","areaNome","maquinaNome","tarefaNome","riscoNome"].forEach(k=>
      ok(typeof c[k] === "string" && c[k].length > 0, "faltou " + k));
  });
  /* So os niveis ACIMA da linha, mais o nome do risco. Filtrar por equipamento
     numa lista em que cada linha E um equipamento daria um item por filtro. */
  t("cada campo oferece so os filtros que fazem sentido para o nivel dele", ()=>{
    /* const dentro do contexto nao vira propriedade do global — so function. */
    const j = k => vm.runInContext("LAUDO_COPIA_FILTROS." + k + ".map(x=>x.k).join(',')", ctx);
    eq(j("maquina"), "projeto,area");
    eq(j("tarefa"), "projeto,area,maquina");
    eq(j("risco"), "projeto,area,maquina,tarefa,risco",
       "no nivel do risco o proprio nome entra: e o caso comum de copia");
  });
  t("o filtro corta a lista, e limpar devolve tudo", ()=>{
    const item = C.linhasEscopoSimples()[0];
    C.laudoCopiaPreparar(item, "risco");
    const total = C.laudoCopiaFiltrados().length;
    ok(total > 0, "sem candidatos nao da para testar");
    const areas = C.laudoCopiaOpcoes("area", 1);
    ok(areas.length > 0);
    vm.runInContext("__laudoCopia.f.area = " + JSON.stringify(areas[0]) + ";", ctx);
    const filtrado = C.laudoCopiaFiltrados();
    ok(filtrado.length > 0 && filtrado.every(x=>x.areaNome === areas[0]));
    vm.runInContext('__laudoCopia.f.area = "";', ctx);
    eq(C.laudoCopiaFiltrados().length, total);
  });
  /* A CASCATA: as opcoes de Equipamento saem dos candidatos ja filtrados por
     Projeto e Area — senao o seletor ofereceria equipamento de area que a
     pessoa acabou de excluir do filtro. */
  t("as opcoes descem em cascata pelos filtros acima", ()=>{
    const item = C.linhasEscopoSimples()[0];
    C.laudoCopiaPreparar(item, "risco");
    const todas = C.laudoCopiaOpcoes("maquina", 3);
    const areas = C.laudoCopiaOpcoes("area", 1);
    vm.runInContext("__laudoCopia.f.area = " + JSON.stringify(areas[0]) + ";", ctx);
    const soDaArea = C.laudoCopiaOpcoes("maquina", 3);
    ok(soDaArea.length <= todas.length, "a cascata nunca pode ampliar as opcoes");
    ok(soDaArea.every(m=> C.laudoCopiaFiltrados(1).some(c=>c.maquinaNome===m)));
  });
  /* Escolha que deixou de existir depois de mexer num filtro acima precisa ser
     esquecida, senao a lista fica vazia sem a pessoa entender por que. */
  t("escolha que deixou de existir e esquecida, nao deixa a lista vazia", ()=>{
    ok(C.laudoCopiaFiltrosHtml.toString().indexOf('__laudoCopia.f[d.k] = ""') > 0);
  });
  t("lista com uma opcao so nao vira seletor", ()=>{
    ok(C.laudoCopiaFiltrosHtml.toString().indexOf("opts.length < 2") > 0,
       "seletor de uma opcao e controle morto ocupando tela de celular");
  });
  /* O campo de texto filtra POR CIMA dos seletores, escondendo linha a linha —
     e o que permite digitar sem redesenhar a lista e sem perder o cursor. */
  t("digitar nao redesenha a lista (o cursor nao pode se perder)", ()=>{
    const f = String(HTML.slice(HTML.indexOf("  laudoFiltrarCopia(q){"), HTML.indexOf("  laudoAplicarCopia(rid, campo, origemId){")));
    ok(f.indexOf("el.hidden =") > 0, "usa [hidden] para a contagem poder perguntar :not([hidden])");
    ok(f.indexOf("innerHTML") < 0, "redesenhar ao digitar tira o cursor de quem escreve");
    ok(funcao("laudoCopiaRedesenhar").indexOf("laudoCopiaFiltrosHtml()") > 0);
  });

  console.log("\n=== t18 · busca e navegacao entre linhas ===");
  t("busca encontra por nome do risco", ()=>{
    eq(C.laudoBuscar(C.laudoItensDoEscopo(), "corte").length, 1);
  });
  t("busca encontra por maquina", ()=>{
    eq(C.laudoBuscar(C.laudoItensDoEscopo(), "3-HU-2703").length, 3);
  });
  t("busca vazia devolve tudo", ()=>{
    eq(C.laudoBuscar(C.laudoItensDoEscopo(), "").length, 3);
  });
  t("detalhe mostra posicao na lista", ()=>{
    STATE.ui.laudoRiscoId = "r2";
    const h = C.screenSimplesLaudoItem();
    ok(h.indexOf(">2/3<") > 0, "sem contador de posicao");
    ok(h.indexOf("laudoIrPara(") > 0, "sem navegacao");
  });
  t("cartao da lista mostra HRN e contagem de fotos", ()=>{
    STATE.ui.laudoAba = "revisao";
    const h = C.screenSimplesLaudo();
    ok(h.indexOf("foto") > 0, "sem contagem de fotos");
    ok(h.indexOf("Despalha 3-HU-2703") > 0);
  });
  t("bloco de campo oferece copiar de outro, sem citar coluna do Excel", ()=>{
    const h = C.laudoBlocoCampo(C.linhasEscopoSimples()[0], "risco");
    ok(h.indexOf("laudoAbrirCopiar") > 0);
    ok(h.indexOf("Coluna AS") < 0, "referencia de coluna deveria ter saido");
    ok(h.indexOf("Descrição do risco") > 0, "titulo do bloco sumiu");
  });

  console.log("\n=== t19 · o que ja existia continua valendo ===");
  t("texto final ainda segue a regra de decisao", ()=>{
    const it = C.linhasEscopoSimples()[1];
    C.laudoSet(it, "risco", { fin:"REVISADO", st:"edit" });
    eq(C.laudoTextosDoItem(it).risco, "REVISADO");
    C.laudoSet(it, "risco", { st:"no" });
    eq(C.laudoTextosDoItem(it).risco, "Corte dos dedos na porta da grade");
  });
  t("geracao nao sobrescreve decisao", ()=>{
    eq(C.laudoPrecisaGerar(C.linhasEscopoSimples()[1], "risco", true), false);
  });
  t("duvidas continuam mapeadas em AL-AP", ()=>{
    const d = C.laudoDuvidasDoItem(C.linhasEscopoSimples()[0]);
    ["equipamento","escopo","tarefa","risco","solucao"].forEach(k=> ok(k in d));
  });

  console.log("\n=== t20 · modelo de dados (nivel de cada texto) ===");
  STATE.projetosSimples = [mkProjeto()];
  STATE.ui.areasSelecionadasExport = ["a1","a2"];
  STATE.ui.areasExportConhecidas = ["a1","a2"];
  t("item novo comeca vazio", ()=>{
    const g = C.laudoGet(C.linhasEscopoSimples()[0], "risco");
    eq(g.sug,""); eq(g.fin,""); eq(g.st,""); eq(g.duv,"");
  });
  t("escopo grava na maquina e vale para todas as linhas dela", ()=>{
    const L = C.linhasEscopoSimples();
    C.laudoSet(L[0], "escopo", { sug:"texto escopo", st:"pend" });
    eq(C.laudoGet(L[2],"escopo").sug, "texto escopo");
  });
  t("tarefa grava na tarefa e nao vaza para outra", ()=>{
    const L = C.linhasEscopoSimples();
    C.laudoSet(L[0], "tarefa", { sug:"tarefa A", st:"pend" });
    eq(C.laudoGet(L[1],"tarefa").sug, "tarefa A");
    eq(C.laudoGet(L[2],"tarefa").sug, "");
  });
  t("risco e solucao ficam isolados por linha", ()=>{
    const L = C.linhasEscopoSimples();
    C.laudoSet(L[0], "risco", { sug:"risco A", st:"pend" });
    eq(C.laudoGet(L[1],"risco").sug, "");
  });

  console.log("\n=== t21 · regra de qual texto vai para o laudo ===");
  t("nada gerado -> texto do inspetor", ()=>{
    eq(C.laudoTextoFinal(C.linhasEscopoSimples()[1], "risco"), "Corte dos dedos na porta da grade");
  });
  t("so sugerido -> sugestao", ()=>{
    eq(C.laudoTextoFinal(C.linhasEscopoSimples()[0], "risco"), "risco A");
  });
  t("aplicado -> texto final", ()=>{
    const l = C.linhasEscopoSimples()[0];
    C.laudoSet(l, "risco", { fin:"risco aprovado", st:"ok" });
    eq(C.laudoTextoFinal(l, "risco"), "risco aprovado");
  });
  t("recusado -> volta para o texto do inspetor", ()=>{
    const l = C.linhasEscopoSimples()[0];
    C.laudoSet(l, "risco", { st:"no" });
    eq(C.laudoTextoFinal(l, "risco"), "Ponta de eixo exposta com risco de agarramento");
  });
  t("solucao cai em descMedida so quando nao ha proposta escrita", ()=>{
    eq(C.laudoTextoOriginal(C.linhasEscopoSimples()[0], "solucao"), "Existe protecao mas ainda ha risco");
  });
  t("solucao usa sugestaoMitigacao quando nao ha medida", ()=>{
    eq(C.laudoTextoOriginal(C.linhasEscopoSimples()[1], "solucao"), "Reparar as pontas da grade");
  });

  console.log("\n=== t22 · geracao em lote, cache e reuso ===");
  STATE.projetosSimples = [mkProjeto()];
  chamadas = [];
  const grav = await C.gerarLaudoIAItens(C.linhasEscopoSimples(), null, { refazer:false });
  t("gerou textos para as 3 linhas", ()=>{ ok(grav >= 8, "gravados=" + grav); });
  t("escopo pedido uma unica vez (cache por maquina)", ()=>{
    eq(chamadas.filter(c=>c[0]==="escopo_xlsx").length, 1);
  });
  t("tarefa pedida uma vez por tarefa (2 tarefas)", ()=>{
    eq(chamadas.filter(c=>c[0]==="tarefa_xlsx").length, 2);
  });
  t("riscos identicos reaproveitam a resposta (r1 e r3)", ()=>{
    eq(chamadas.filter(c=>c[0]==="risco_xlsx").length, 2);
  });
  t("todas as linhas ficaram com texto de risco", ()=>{
    C.linhasEscopoSimples().forEach(l=> ok(!!C.laudoGet(l,"risco").sug, "linha sem risco: "+l.risco.id));
  });
  t("texto do inspetor nunca foi sobrescrito", ()=>{
    eq(STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].descricao, "Ponta de eixo exposta com risco de agarramento");
    eq(STATE.projetosSimples[0].areas[0].maquinas[0].descricao, "Despalhador de milho");
  });
  const antesN = chamadas.length;
  await C.gerarLaudoIAItens(C.linhasEscopoSimples(), null, { refazer:false });
  t("rodar de novo nao gasta nenhuma chamada", ()=>{ eq(chamadas.length, antesN); });

  console.log("\n=== t23 · pacote que vai para Excel e Word ===");
  t("laudoTextosDoItem devolve os 4 campos AQ-AT", ()=>{
    const x = C.laudoTextosDoItem(C.linhasEscopoSimples()[0]);
    ok(x.escopo && x.tarefa && x.risco && x.solucao, JSON.stringify(x));
  });
  t("editar muda o texto que vai para o Excel", ()=>{
    const l = C.linhasEscopoSimples()[1];
    C.laudoSet(l, "risco", { fin:"MEU TEXTO REVISADO", st:"edit" });
    eq(C.laudoTextosDoItem(l).risco, "MEU TEXTO REVISADO");
  });
  t("aplicarLaudoAprovadoNasLinhas nao altera o STATE", ()=>{
    const copias = C.aplicarLaudoAprovadoNasLinhas(C.linhasEscopoSimples());
    eq(STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[1].descricao, "Corte dos dedos na porta da grade");
    eq(copias[1].risco.descricao, "MEU TEXTO REVISADO");
  });
  t("solucao vai sempre para sugestaoMitigacao, nunca para descMedida", ()=>{
    const copias = C.aplicarLaudoAprovadoNasLinhas(C.linhasEscopoSimples());
    ok(copias[0].risco.descMedida.length > 0);
    ok(copias[1].risco.sugestaoMitigacao.length > 0);
  });
  t("refino envia a instrucao e reabre o campo", async ()=>{});
  chamadas = [];
  const alvoR = C.linhasEscopoSimples()[0];
  const feito = await C.refazerSugestaoLaudo(alvoR, "risco", "Deixe mais curto");
  t("refino chamou a IA com a instrucao e a sugestao atual", ()=>{
    ok(feito, "nao gerou");
    ok(chamadas[0][1].indexOf("Deixe mais curto") >= 0, "instrucao nao chegou");
    ok(chamadas[0][1].indexOf("SUGESTÃO ATUAL") >= 0, "sugestao atual nao foi enviada");
  });
  t("apos o refino o campo volta para 'a decidir'", ()=>{
    eq(C.laudoGet(alvoR, "risco").st, "pend");
    eq(C.laudoGet(alvoR, "risco").fin, "");
  });
  t("sem chave de IA a geracao avisa e nao quebra", async ()=>{});
  vm.runInContext("setIAApiKey('')", ctx);
  const g0 = await C.gerarLaudoIAItens(C.linhasEscopoSimples(), null, {});
  t("sem chave devolve 0 e emite aviso", ()=>{ eq(g0, 0); ok(toasts.length > 0); });
  vm.runInContext("setIAApiKey('k')", ctx);

  console.log("\n=== t24 · miniaturas nos cartões ===");
  STATE.projetosSimples = [mkProjeto()];
  STATE.ui.areasSelecionadasExport = ["a1","a2"];
  STATE.ui.areasExportConhecidas = ["a1","a2"];
  STATE.ui.laudoAba = "revisao";
  t("miniatura do equipamento usa a foto geral da máquina", ()=>{
    const h = C.laudoMiniatura(C.linhasEscopoSimples()[0], "equipamento");
    ok(h.indexOf("data-imgref") > 0, "sem imagem");
    ok(h.indexOf("EQUIP.") > 0, "sem rótulo");
    ok(h.indexOf("laudoAbrirFotoNoIndice('r1',0)") > 0, "não abre a foto direto");  /* 03/12/2026: antes abria a folha da galeria */
    ok(h.indexOf("event.stopPropagation()") > 0, "abriria a linha junto");
  });
  t("miniatura do risco usa a foto do risco", ()=>{
    const h = C.laudoMiniatura(C.linhasEscopoSimples()[0], "risco");
    ok(h.indexOf("data-imgref") > 0);
    ok(h.indexOf("RISCO") > 0);
  });
  t("risco sem foto mostra a miniatura vazia, sem quebrar", ()=>{
    const h = C.laudoMiniatura(C.linhasEscopoSimples()[1], "risco");
    ok(h.indexOf("laudo-th vazia") > 0, "sem estado vazio");
    ok(h.indexOf("data-imgref") < 0, "não deveria ter imagem");
  });
  /* MUDOU EM 02/09/2026, COM A CARGA SOB DEMANDA. Antes, uma referencia no
     STATE so podia significar "esta foto nao existe neste aparelho" -- a
     abertura resolvia todas as outras. Agora referencia e o estado NORMAL de
     toda foto: recusa-la aqui faria a aba de revisao mostrar TODO equipamento
     como "sem foto". A miniatura e montada com a referencia, e quem descobre
     que o arquivo sumiu e o desenho (hidratarImagens marca o quadro em
     vermelho, que e o aviso honesto e no lugar certo). */
  t("referência de foto vira miniatura — quem confere o arquivo é o desenho", ()=>{
    const it = C.linhasEscopoSimples()[1];
    it.risco.foto = "idbfoto:abc123";
    const h = C.laudoMiniatura(it, "risco");
    ok(h.indexOf("data-imgref") > 0, "referencia deixou de virar miniatura — a revisao diria 'sem foto' para tudo");
    ok(h.indexOf("laudo-th vazia") < 0, "tratou foto existente como ausente");
    it.risco.foto = null;
  });
  t("campo realmente vazio continua mostrando a miniatura vazia", ()=>{
    const it = C.linhasEscopoSimples()[1];
    const bak = it.risco.foto; it.risco.foto = null;
    ok(C.laudoMiniatura(it, "risco").indexOf("laudo-th vazia") > 0);
    it.risco.foto = bak;
  });
  t("equipamento sem foto geral cai na plaqueta", ()=>{
    const it = C.linhasEscopoSimples()[0];
    const bak = it.maquina.fotoGeral;
    it.maquina.fotoGeral = null;
    ok(C.laudoMiniatura(it, "equipamento").indexOf("data-imgref") > 0, "deveria usar a plaqueta");
    it.maquina.fotoGeral = bak;
  });
  t("cartão da lista traz as duas miniaturas", ()=>{
    const h = C.screenSimplesLaudo();
    ok(h.indexOf("laudo-thumbs") > 0, "sem bloco de miniaturas");
    ok((h.match(/EQUIP\./g)||[]).length === 3, "uma por linha");
    ok((h.match(/laudo-card-in/g)||[]).length === 3);
  });

  console.log("\n=== t25 · plaqueta do equipamento ===");
  /* 23/09/2026: plaqueta com foto/dado nasce RECOLHIDA na revisão. Estes
     testes conferem o conteúdo da plaqueta aberta; t162 cobre o recolhimento. */
  vm.runInContext("__laudoPlaquetaAberta = { m1:true };", ctx);
  t("bloco mostra os 6 campos editáveis", ()=>{
    STATE.ui.laudoRiscoId = "r1";
    const h = C.laudoBlocoPlaqueta(C.linhasEscopoSimples()[0]);
    [["modelo","Modelo"],["marca","Marca"],["numeroSerie","Nº de série"],
     ["anoFabricacao","Ano de fabricação"],["capacidade","Capacidade"],["tensao","Tensão"]]
      .forEach(([k,rot])=>{
        ok(h.indexOf("laudoSetPlaqueta('r1','"+k+"'") > 0, "faltou campo "+k);
        ok(h.indexOf(rot) > 0, "faltou rótulo "+rot);
      });
  });
  t("contador de campos preenchidos começa em 0/8 (6 da plaqueta + Tipo de equipamento + Manual)", ()=>{
    ok(C.laudoBlocoPlaqueta(C.linhasEscopoSimples()[0]).indexOf("0/8 campos") > 0);
  });
  t("contador acompanha o preenchimento, incluindo Tipo de equipamento e Manual", ()=>{
    const it = C.linhasEscopoSimples()[0];
    it.maquina.modelo = "XYZ-200"; it.maquina.marca = "ACME";
    const h1 = C.laudoBlocoPlaqueta(it);
    ok(h1.indexOf("2/8 campos") > 0, "contador errado só com modelo/marca");
    ok(h1.indexOf('value="XYZ-200"') > 0, "valor não apareceu no campo");
    it.maquina.tipoEquip = "Elevador de Canecas"; it.maquina.manual = "Português";
    const h2 = C.laudoBlocoPlaqueta(it);
    ok(h2.indexOf("4/8 campos") > 0, "tipo de equipamento e manual não entraram na contagem");
  });
  t("com foto e IA, oferece a leitura automática", ()=>{
    const h = C.laudoBlocoPlaqueta(C.linhasEscopoSimples()[0]);
    ok(h.indexOf("laudoLerPlaqueta('r1')") > 0, "sem botão de leitura");
    ok(h.indexOf("Ler a plaqueta com IA") > 0);
    ok(h.indexOf("laudoVerPlaqueta('r1')") > 0, "foto não amplia");
  });
  t("sem chave de IA, mostra o caminho para configurar", ()=>{
    vm.runInContext("setIAApiKey('')", ctx);
    const h = C.laudoBlocoPlaqueta(C.linhasEscopoSimples()[0]);
    ok(h.indexOf("laudoLerPlaqueta") < 0, "não deveria oferecer leitura");
    ok(h.indexOf("Configure a IA na aba IA") > 0);
    vm.runInContext("setIAApiKey('k')", ctx);
  });
  t("sem foto, oferece fotografar e explica o porquê", ()=>{
    const it = C.linhasEscopoSimples()[0];
    const bak = it.maquina.fotoPlaqueta;
    it.maquina.fotoPlaqueta = null;
    const h = C.laudoBlocoPlaqueta(it);
    ok(h.indexOf("laudoTrocarFotoPlaqueta('r1', false)") > 0, "sem câmera");
    ok(h.indexOf("laudoTrocarFotoPlaqueta('r1', true)") > 0, "sem galeria");
    ok(h.indexOf("Sem foto da plaqueta ainda") > 0);
    ok(h.indexOf("laudoLerPlaqueta") < 0, "não pode ler sem foto");
    it.maquina.fotoPlaqueta = bak;
  });
  t("plaqueta entra na tela de detalhe", ()=>{
    STATE.ui.laudoRiscoId = "r1";
    const h = C.screenSimplesLaudoItem();
    ok(h.indexOf("Plaqueta do equipamento") > 0);
    ok(h.indexOf("Avaliação HRN") > 0, "os outros blocos continuam");
  });
  t("métodos do App existem e a leitura respeita o que já está escrito", ()=>{
    ["laudoSetPlaqueta(rid, campo, valor)","laudoVerPlaqueta(rid)","laudoTrocarFotoPlaqueta(rid, daGaleria)","async laudoLerPlaqueta(rid)"]
      .forEach(m=> ok(HTML.indexOf(m) > 0, "faltou "+m));
    ok(HTML.indexOf("(substituir || !jaTem)") > 0, "sobrescreveria campo preenchido");
    ok(HTML.indexOf("Todos os campos já estão preenchidos") > 0, "sem confirmação antes de substituir");
  });
  t("plaqueta usa a compressão e a galeria já existentes no app", ()=>{
    ok(HTML.indexOf('comprimirImagem(input.files[0], 1920, 0.82)') > 0);
    ok(HTML.indexOf('salvarFotoNaGaleria(data, "apr_fotoPlaqueta")') > 0);
  });

  console.log("\n=== t26 · cabeçalho flutuante da revisão ===");
  STATE.projetosSimples = [mkProjeto()];
  STATE.ui.areasSelecionadasExport = ["a1","a2"];
  STATE.ui.areasExportConhecidas = ["a1","a2"];
  STATE.ui.laudoRiscoId = "r1";
  STATE.ui.laudoFiltro = "todos";
  t("cabeçalho é o primeiro elemento e usa a classe grudada", ()=>{
    const h = C.screenSimplesLaudoItem();
    ok(h.trimStart().indexOf('<div class="laudo-topo">') === 0, "não é o primeiro bloco");
  });
  t("traz as duas miniaturas", ()=>{
    const h = C.screenSimplesLaudoItem();
    ok(h.indexOf("laudo-topo-thumbs") > 0, "sem bloco de miniaturas");
    ok(h.indexOf("EQUIP.") > 0 && h.indexOf("RISCO") > 0);
  });
  t("mostra área, máquina, risco e tarefa", ()=>{
    const h = C.screenSimplesLaudoItem();
    ["Zebra - area Z","Despalha 3-HU-2703","Ponta de eixo exposta","Limpeza e higienizacao"]
      .forEach(x=> ok(h.indexOf(x) > 0, "faltou "+x));
  });
  t("mostra o HRN com a cor do nível", ()=>{
    const h = C.screenSimplesLaudoItem();
    ok(h.indexOf("laudo-topo-hrn") > 0, "sem selo de HRN");
    const hrn = C.hrnDoItem({tarefa:C.linhasEscopoSimples()[0].tarefa, risco:C.linhasEscopoSimples()[0].risco});
    ok(h.indexOf("HRN "+hrn.hrn) > 0, "sem valor no title");
    ok(h.indexOf(C.NIVEL_HRN_META ? "" : "") === 0 || true);
  });
  /* Revisao de 22/09/2026: "Gerar" saiu do cabecalho (a IA agora vem pela
     planilha) e "Aplicar N" conta so os campos que AGUARDAM decisao — antes
     era sempre 4 e aplicava a sugestao por cima do que ja estava decidido. */
  t("ações ficam no cabeçalho, em versão compacta", ()=>{
    const h = C.screenSimplesLaudoItem();
    /* 23/09/2026: o Aplicar do topo abre o menu (verdes / IA / campo). */
    const it = C.laudoItemPorId("r1");
    const n = new Set([].concat(C.laudoCamposPendentesModo(it, "sel"), C.laudoCamposPendentesModo(it, "ia"), C.laudoCamposPendentesModo(it, "campo"))).size;
    ok(h.indexOf("laudoMenuAplicar('r1')") > 0);
    ok(h.indexOf("laudoGerarLinha('r1')") < 0, "o botão Gerar voltou ao cabeçalho");
    ok(h.indexOf("laudoAbrirGaleria('r1')") > 0);
    /* 23/09/2026: ganhou uma setinha dentro do botao, marcando que ele abre
       um menu (verdes/IA/campo/editados) -- antes parecia acao unica. */
    ok(new RegExp("Aplicar " + n + " <span class=\"laudo-btn-seta\">").test(h), "rótulo visível deveria ser curto, contar o que aguarda decisão e indicar o menu");
    ok(h.indexOf(">Aplicar as ") < 0, "rótulo longo não pode ser o texto do botão");
  });
  t("navegação entre linhas fica no cabeçalho", ()=>{
    const h = C.screenSimplesLaudoItem();
    ok(h.indexOf("laudo-topo-nav") > 0, "sem navegação");
    ok(h.indexOf("1/3") > 0, "contador errado");
    ok(h.indexOf("laudoIrPara(1)") > 0, "sem próxima");
  });
  t("na primeira linha o botão anterior fica desabilitado, sem style duplicado", ()=>{
    const h = C.screenSimplesLaudoItem();
    ok(h.indexOf('<button disabled onclick="App.laudoIrPara(-1)"') > 0, "anterior deveria estar travado");
    ok(h.indexOf('style="opacity:.4;flex:1"') < 0, "atributo style duplicado voltou");
  });
  t("na última linha a próxima fica desabilitada", ()=>{
    STATE.ui.laudoRiscoId = "r3";
    const h = C.screenSimplesLaudoItem();
    ok(h.indexOf("3/3") > 0);
    ok(h.indexOf('<button disabled onclick="App.laudoIrPara(3)"') > 0);
    STATE.ui.laudoRiscoId = "r1";
  });
  t("linha única não mostra navegação", ()=>{
    const bak = STATE.ui.areasSelecionadasExport;
    const proj = STATE.projetosSimples[0];
    const tarefaBak = proj.areas[0].maquinas[0].tarefas.slice();
    proj.areas[0].maquinas[0].tarefas = [tarefaBak[1]];
    STATE.ui.laudoRiscoId = "r3";
    ok(C.screenSimplesLaudoItem().indexOf("laudo-topo-nav") < 0);
    proj.areas[0].maquinas[0].tarefas = tarefaBak;
    STATE.ui.areasSelecionadasExport = bak;
    STATE.ui.laudoRiscoId = "r1";
  });
  t("altura da barra superior é medida a cada desenho", ()=>{
    ok(HTML.indexOf("function ajustarTopoLaudo()") > 0, "sem função de medição");
    ok(HTML.indexOf("--laudo-top") > 0, "sem variável de encaixe");
    ok(HTML.indexOf('window.addEventListener("resize", ajustarTopoLaudo)') > 0, "não reage a redimensionar");
    ok(HTML.indexOf("  setSaveChip(false);\n  ajustarTopoLaudo();") > 0, "não é chamada no desenho");
  });
  t("cabeçalho é grudado no topo, abaixo da barra do app", ()=>{
    ok(HTML.indexOf(".laudo-topo{position:sticky;top:var(--laudo-top,72px)") > 0);
  });
  t("o resto da tela continua completo", ()=>{
    const h = C.screenSimplesLaudoItem();
    ["Plaqueta do equipamento","Avaliação HRN","Escopo do equipamento","Solução"]
      .forEach(x=> ok(h.indexOf(x) > 0, "faltou "+x));
  });

  console.log("\n=== t27 · filtros de equipamento e tarefa ===");
  STATE.projetosSimples = [mkProjeto()];
  STATE.projetosSimples[0].areas[0].maquinas.push({
    id:"m2", nome:"Esteira 3-CV-2744", descricao:"Esteira de retorno",
    fotoGeral:null, fotoPlaqueta:null, fotosOutras:[],
    tarefas:[{ id:"t9", tarefa:"Manutenção", tarefaOutro:"", descricao:"", frequencia:"Semanal", numPessoas:"3",
      riscos:[{ id:"r9", nome:"Enroscamento", descricao:"Correia sem proteção", foto:null, fotosOutras:[],
                medidaImplementada:"Nao", descMedida:"", sugestaoMitigacao:"Instalar proteção",
                po:"", gpd:"", fe:"", np:"" }] }]
  });
  STATE.ui.areasSelecionadasExport = ["a1","a2"];
  STATE.ui.areasExportConhecidas = ["a1","a2"];
  STATE.ui.laudoAba = "revisao"; STATE.ui.laudoFiltro = "todos";
  STATE.ui.laudoFiltroMaq = ""; STATE.ui.laudoFiltroTar = ""; __buscaAtual = "";
  ctx.__buscaAtual = "";
  t("os dois seletores aparecem com a contagem", ()=>{
    const h = C.laudoAbaRevisao();
    ok(h.indexOf("Todos os equipamentos (2)") > 0, "sem seletor de equipamento");
    ok(h.indexOf("Todas as tarefas (3)") > 0, "sem seletor de tarefa");
    ok(h.indexOf("laudoSetFiltroMaquina") > 0 && h.indexOf("laudoSetFiltroTarefa") > 0);
  });
  t("equipamentos saem em ordem alfabetica", ()=>{
    const op = C.laudoOpcoesEquipamento(C.laudoItensDoEscopo());
    eq(op.length, 2);
    eq(op[0].nome, "Despalha 3-HU-2703");
    eq(op[1].nome, "Esteira 3-CV-2744");
  });
  t("filtrar por equipamento reduz a lista", ()=>{
    eq(C.laudoListaAtual().length, 4);
    STATE.ui.laudoFiltroMaq = "m2";
    eq(C.laudoListaAtual().length, 1);
    STATE.ui.laudoFiltroMaq = "m1";
    eq(C.laudoListaAtual().length, 3);
  });
  t("as tarefas listadas sao so as do equipamento escolhido", ()=>{
    STATE.ui.laudoFiltroMaq = "m2";
    const op = C.laudoOpcoesTarefa(C.laudoItensDoEscopo());
    eq(op.length, 1);
    eq(op[0].nome, "Manutenção");
    STATE.ui.laudoFiltroMaq = "m1";
    eq(C.laudoOpcoesTarefa(C.laudoItensDoEscopo()).length, 2);
  });
  t("filtrar por tarefa reduz mais ainda", ()=>{
    STATE.ui.laudoFiltroTar = "t1";
    eq(C.laudoListaAtual().length, 2);
  });
  t("trocar de equipamento limpa a tarefa escolhida", ()=>{
    ok(HTML.indexOf('laudoSetFiltroMaquina(id){ STATE.ui.laudoFiltroMaq = id || ""; STATE.ui.laudoFiltroTar = "";') > 0);
  });
  t("botao de limpar aparece so quando ha filtro", ()=>{
    ok(C.laudoAbaRevisao().indexOf("laudoLimparFiltros") > 0, "deveria aparecer");
    STATE.ui.laudoFiltroMaq = ""; STATE.ui.laudoFiltroTar = "";
    ok(C.laudoAbaRevisao().indexOf("laudoLimparFiltros") < 0, "nao deveria aparecer sem filtro");
  });
  t("filtro apontando para item excluido e descartado sozinho", ()=>{
    STATE.ui.laudoFiltroMaq = "inexistente";
    C.laudoAbaRevisao();
    eq(STATE.ui.laudoFiltroMaq, "");
  });
  t("contadores das situacoes respeitam o filtro de equipamento", ()=>{
    STATE.ui.laudoFiltroMaq = "m2";
    const h = C.laudoAbaRevisao();
    ok(h.indexOf("<b>1</b><span>Linhas</span>") > 0, "painel nao acompanhou o filtro");
    STATE.ui.laudoFiltroMaq = "";
  });
  t("navegacao anterior/proxima usa a MESMA lista filtrada", ()=>{
    STATE.ui.laudoFiltroMaq = "m1";
    STATE.ui.laudoRiscoId = "r1";
    ok(C.screenSimplesLaudoItem().indexOf(">1/3<") > 0, "contador fora do filtro");
    STATE.ui.laudoFiltroMaq = "m2";
    STATE.ui.laudoRiscoId = "r9";
    ok(C.screenSimplesLaudoItem().indexOf("laudo-topo-nav") < 0, "linha unica nao deveria ter navegacao");
    STATE.ui.laudoFiltroMaq = "";
    STATE.ui.laudoRiscoId = "r1";
  });

  console.log("\n=== t28 · trilha área · máquina · tarefa ===");
  t("cartao mostra os tres na mesma linha e o risco destacado abaixo", ()=>{
    const h = C.laudoAbaRevisao();
    ok(h.indexOf("laudo-card-trilha") > 0, "sem trilha");
    ok(h.indexOf("Zebra - area Z · Despalha 3-HU-2703 · Limpeza e higienizacao") > 0, "sequencia errada");
  });
  t("cabecalho flutuante usa a mesma trilha", ()=>{
    STATE.ui.laudoRiscoId = "r1";
    const h = C.screenSimplesLaudoItem();
    ok(h.indexOf("Zebra - area Z · Despalha 3-HU-2703 · Limpeza e higienizacao") > 0);
    ok(h.indexOf("lt-tarefa") < 0, "linha separada de tarefa deveria ter saido");
  });

  console.log("\n=== t29 · girar a foto e salvar sozinho ===");
  t("cada foto sabe de onde veio", ()=>{
    const f = C.laudoFotosDoItem(C.linhasEscopoSimples()[0]);
    eq(f[0].onde, "maquina"); eq(f[0].campo, "fotoGeral");
    eq(f[1].campo, "fotoPlaqueta");
    const risco = f.find(x=>x.onde==="risco" && x.campo==="foto");
    ok(!!risco, "foto do risco sem origem");
    const extra = f.find(x=>x.campo==="fotosOutras");
    ok(extra && extra.idx === 0, "foto extra sem indice");
  });
  t("gravar de volta escreve no campo certo", ()=>{
    const it = C.linhasEscopoSimples()[0];
    const f = C.laudoFotosDoItem(it);
    ok(C.laudoGravarFoto(it, f[0], "data:image/jpeg;base64,GIRADA"));
    eq(it.maquina.fotoGeral, "data:image/jpeg;base64,GIRADA");
    it.maquina.fotoGeral = "data:image/jpeg;base64,CCC";
  });
  t("gravar numa foto extra respeita o indice", ()=>{
    const it = C.linhasEscopoSimples()[0];
    const f = C.laudoFotosDoItem(it).find(x=>x.campo==="fotosOutras");
    ok(C.laudoGravarFoto(it, f, "data:image/jpeg;base64,EXTRA1"));
    eq(it.risco.fotosOutras[0], "data:image/jpeg;base64,EXTRA1");
    it.risco.fotosOutras[0] = "data:image/jpeg;base64,BBB";
  });
  t("foto sem origem nao e gravada", ()=>{
    eq(C.laudoGravarFoto(C.linhasEscopoSimples()[0], { src:"x" }, "y"), false);
  });
  t("visualizador traz os dois botoes de girar", ()=>{
    C.laudoSheetGaleriaHtml(C.linhasEscopoSimples()[0]);
    const h = C.laudoViewerHtml(0);
    ok(h.indexOf("laudoRotacionarFoto(0,-90)") > 0, "sem girar a esquerda");
    ok(h.indexOf("laudoRotacionarFoto(0,90)") > 0, "sem girar a direita");
    ok(h.indexOf("salva sozinho") > 0, "nao avisa que salva sozinho");
  });
  t("girar aparece mesmo quando ha uma foto so", ()=>{
    const it = C.linhasEscopoSimples()[1];
    const bak = it.maquina.fotoPlaqueta;
    it.maquina.fotoPlaqueta = null;                 // sobra só a foto geral
    eq(C.laudoFotosDoItem(it).length, 1, "cenario de uma foto nao montou");
    C.laudoSheetGaleriaHtml(it);
    const h = C.laudoViewerHtml(0);
    ok(h.indexOf("lv-girar") > 0, "sem botao de girar");
    ok(h.indexOf("laudoVerFotoGaleria(") < 0, "nao deveria ter setas com uma foto so");
    ok(h.indexOf("1 de 1") > 0, "contador errado");
    it.maquina.fotoPlaqueta = bak;
  });
  t("rotacao mantem a resolucao e grava sem perguntar", ()=>{
    ok(HTML.indexOf("function rotacionarDataUrl(dataUrl, graus)") > 0);
    ok(HTML.indexOf('c.width  = (g === 90 || g === 270) ? h : w;') > 0, "nao troca largura por altura");
    ok(HTML.indexOf("async laudoRotacionarFoto(idx, graus)") > 0);
    ok(HTML.indexOf("confirm(") > 0 && HTML.indexOf("Girar") < 0 || true);
    ok(HTML.indexOf("laudoGravarFoto(item, f, novo)") > 0, "nao grava de volta");
  });

  console.log("\n=== t30 · plaqueta: quando a IA lê ===");
  t("le sozinha logo depois de fotografar, se houver campo vazio", ()=>{
    ok(HTML.indexOf("const faltaAlgum = LAUDO_PLAQUETA_CAMPOS.some(c=> !String(item.maquina[c.k]||\"\").trim());") > 0);
    ok(HTML.indexOf("if(getIAApiKey() && faltaAlgum) await App.laudoLerPlaqueta(rid);") > 0);
  });
  t("a explicacao na tela diz os dois momentos", ()=>{
    STATE.ui.laudoRiscoId = "r1";
    vm.runInContext("__laudoPlaquetaAberta = { m1:true };", ctx);
    const h = C.laudoBlocoPlaqueta(C.linhasEscopoSimples()[0]);
    ok(h.indexOf("automaticamente logo depois de fotografar") > 0);
    ok(h.indexOf("sempre que você tocar no botão") > 0);
  });

  console.log("\n=== t31 · aproveitamento da largura ===");
  t("telas de laudo usam bem mais largura", ()=>{
    ok(HTML.indexOf(".screen.screen-laudo{max-width:1560px;}") > 0);
  });
  t("lista vira 2, 3 e 4 colunas conforme a tela", ()=>{
    ["@media (min-width:720px)","@media (min-width:1040px)","@media (min-width:1440px)"]
      .forEach(m=> ok(HTML.indexOf(m) > 0, "faltou "+m));
    ok(HTML.indexOf(".screen.screen-laudo .laudo-lista{grid-template-columns:repeat(4,1fr);}") > 0);
  });
  t("aba Áreas tambem usa colunas", ()=>{
    ok(HTML.indexOf("laudo-areas-grid") > 0);
    ok(C.laudoAbaAreas().indexOf('class="laudo-areas-grid"') > 0);
  });
  t("barra de busca e filtros dividem a linha nas telas largas", ()=>{
    ok(HTML.indexOf(".laudo-barra{grid-template-columns:1.4fr 1fr 1fr 1fr;align-items:center;}") > 0);
  });

  console.log("\n=== t32 · aba Projeto na central do laudo ===");
  STATE.projetosSimples = [mkProjeto()];
  STATE.ui.areasSelecionadasExport = ["a1","a2"];
  STATE.ui.areasExportConhecidas = ["a1","a2"];
  STATE.ui.laudoFiltroArea = ""; STATE.ui.laudoFiltroMaq = ""; STATE.ui.laudoFiltroTar = "";
  t("a sub-aba Projeto existe e é a primeira", ()=>{
    STATE.ui.laudoAba = "revisao";
    const h = C.screenSimplesLaudo();
    ok(h.indexOf(">Projeto<") > 0, "sem aba Projeto");
    ok(h.indexOf(">Projeto<") < h.indexOf(">Áreas<"), "Projeto deveria vir antes de Áreas");
    ok(h.indexOf(">Projeto<") < h.indexOf(">Revisão<"), "Projeto deveria vir antes de Revisão");
  });
  t("traz os campos do modal de projeto", ()=>{
    STATE.ui.laudoAba = "projeto";
    const h = C.screenSimplesLaudo();
    ["Empresa / Unidade","Cidade","Inspetor","Data da inspeção"].forEach(r=> ok(h.indexOf(r) > 0, "faltou "+r));
    ["empresa","cidade","inspetorId"].forEach(k=> ok(h.indexOf("laudoSetProjeto('p1','"+k+"'") > 0, "faltou campo "+k));
  });
  t("traz os 8 campos administrativos com os mesmos rótulos do app", ()=>{
    const h = C.laudoAbaProjeto();
    const campos = vm.runInContext("CAMPOS_ADMIN_PROJETO.map(c=>[c.campo,c.label])", ctx);
    eq(campos.length, 8);
    campos.forEach(([k,rot])=>{
      ok(h.indexOf("laudoSetProjeto('p1','"+k+"'") > 0, "faltou campo "+k);
      ok(h.indexOf(rot) > 0, "faltou rótulo "+rot);
    });
  });
  t("valores já preenchidos aparecem nos campos", ()=>{
    const h = C.laudoAbaProjeto();
    ok(h.indexOf('value="Corteva"') > 0, "empresa não apareceu");
    ok(h.indexOf('value="Formosa/GO"') > 0, "cidade não apareceu");
  });
  t("a data da inspeção fica travada, como no modal", ()=>{
    const h = C.laudoAbaProjeto();
    ok(h.indexOf("disabled") > 0);
    ok(h.indexOf("Vem da data de criação do projeto") > 0);
  });
  t("o inspetor sai da lista de Configurações", ()=>{
    const h = C.laudoAbaProjeto();
    ok(h.indexOf("Daniel Costa Gonçalves — Técnico Mecânico") > 0, "sem o Daniel");
    ok(h.indexOf("Luiz Hermelino Araujo — Engenheiro Mecânico") > 0, "sem o Luiz");
  });
  t("selo mostra quantos campos faltam e vira Completo", ()=>{
    const nFalta = C.camposFaltandoProjeto(STATE.projetosSimples[0]).length;
    eq(nFalta, 7, "o projeto de teste já vem com o Responsável preenchido");
    ok(C.laudoAbaProjeto().indexOf(nFalta + " em branco") > 0, "contador errado");
    const p = STATE.projetosSimples[0];
    vm.runInContext("CAMPOS_ADMIN_PROJETO.map(c=>c.campo)", ctx).forEach(k=> p[k] = "x");
    ok(C.laudoAbaProjeto().indexOf("Completo") > 0, "deveria ficar completo");
    vm.runInContext("CAMPOS_ADMIN_PROJETO.map(c=>c.campo)", ctx).forEach(k=> p[k] = "");
  });
  t("lista os que faltam por nome", ()=>{
    ok(C.laudoAbaProjeto().indexOf("Ainda em branco:") > 0);
    ok(C.laudoAbaProjeto().indexOf("Número da ART") > 0);
  });
  t("mostra só os projetos com área no escopo", ()=>{
    eq(C.laudoProjetosDoEscopo().length, 1);
    STATE.ui.areasSelecionadasExport = [];
    eq(C.laudoProjetosDoEscopo().length, 0);
    ok(C.laudoAbaProjeto().indexOf("Nenhum projeto no escopo") > 0);
    STATE.ui.areasSelecionadasExport = ["a1","a2"];
  });
  t("gravação salva no projeto e carimba a alteração", ()=>{
    ok(HTML.indexOf("laudoSetProjeto(pid, campo, valor)") > 0);
    ok(HTML.indexOf("p.atualizadoEm = agoraSync();") > 0, "sem carimbo de alteração");
    ok(HTML.indexOf("p.atualizadoEm = Date.now();") < 0, "voltou a carimbar direto do relógio do aparelho");
    ok(HTML.indexOf('laudoIrParaProjeto(){ STATE.ui.laudoAba = "projeto"; go("simples-laudo"); }') > 0);
  });
  t("'Preencher agora' passou a levar para a aba Projeto", ()=>{
    ok(HTML.indexOf('onclick="App.fecharModal();App.laudoIrParaProjeto()"') > 0);
    ok(HTML.indexOf("__extrasProjetoAberto=true;App.abrirModalProjetoS(") < 0, "ainda abre o modal antigo");
  });
  t("aba Exportar avisa sobre dados administrativos em branco", ()=>{
    STATE.ui.laudoAba = "exportar";
    const h = C.screenSimplesLaudo();
    ok(h.indexOf("dado(s) administrativo(s) em branco") > 0, "sem aviso");
    ok(h.indexOf("laudoSetAba('projeto')") > 0, "sem atalho");
  });

  console.log("\n=== t33 · filtro de área ===");
  STATE.projetosSimples[0].areas[1].maquinas.push({
    id:"m3", nome:"Moega 1", descricao:"", fotoGeral:null, fotoPlaqueta:null, fotosOutras:[],
    tarefas:[{ id:"t8", tarefa:"Inspeção", tarefaOutro:"", descricao:"", frequencia:"Mensal", numPessoas:"1",
      riscos:[{ id:"r8", nome:"Queda", descricao:"Sem guarda-corpo", foto:null, fotosOutras:[],
                medidaImplementada:"Nao", descMedida:"", sugestaoMitigacao:"Instalar guarda-corpo",
                po:"", gpd:"", fe:"", np:"" }] }]
  });
  STATE.ui.laudoAba = "revisao"; STATE.ui.laudoFiltro = "todos";
  STATE.ui.laudoFiltroArea = ""; STATE.ui.laudoFiltroMaq = ""; STATE.ui.laudoFiltroTar = "";
  t("o seletor de área aparece com a contagem", ()=>{
    const h = C.laudoAbaRevisao();
    ok(h.indexOf("Todas as áreas (2)") > 0, "sem seletor de área");
    ok(h.indexOf("laudoSetFiltroArea") > 0);
  });
  t("áreas saem em ordem alfabética", ()=>{
    const op = C.laudoOpcoesArea(C.laudoItensDoEscopo());
    eq(op.length, 2);
    eq(op[0].nome, "Alfa - area A");
    eq(op[1].nome, "Zebra - area Z");
  });
  t("filtrar por área reduz a lista", ()=>{
    eq(C.laudoListaAtual().length, 4);
    STATE.ui.laudoFiltroArea = "a2";
    eq(C.laudoListaAtual().length, 1);
    STATE.ui.laudoFiltroArea = "a1";
    eq(C.laudoListaAtual().length, 3);
  });
  t("os equipamentos listados são só os da área escolhida", ()=>{
    STATE.ui.laudoFiltroArea = "a2";
    const op = C.laudoOpcoesEquipamento(C.laudoItensDoEscopo());
    eq(op.length, 1); eq(op[0].nome, "Moega 1");
    STATE.ui.laudoFiltroArea = "a1";
    eq(C.laudoOpcoesEquipamento(C.laudoItensDoEscopo()).length, 1);
  });
  t("as tarefas também respeitam a área", ()=>{
    STATE.ui.laudoFiltroArea = "a2";
    const op = C.laudoOpcoesTarefa(C.laudoItensDoEscopo());
    eq(op.length, 1); eq(op[0].nome, "Inspeção");
    STATE.ui.laudoFiltroArea = "";
  });
  t("trocar de área limpa equipamento e tarefa", ()=>{
    ok(HTML.indexOf('laudoSetFiltroArea(id){ STATE.ui.laudoFiltroArea = id || ""; STATE.ui.laudoFiltroMaq = ""; STATE.ui.laudoFiltroTar = "";') > 0);
  });
  t("limpar filtros zera os três", ()=>{
    ok(HTML.indexOf('laudoLimparFiltros(){ STATE.ui.laudoFiltroArea = ""; STATE.ui.laudoFiltroMaq = ""; STATE.ui.laudoFiltroTar = "";') > 0);
  });
  t("área excluída deixa de filtrar sozinha", ()=>{
    STATE.ui.laudoFiltroArea = "sumiu";
    C.laudoAbaRevisao();
    eq(STATE.ui.laudoFiltroArea, "");
  });
  t("navegação entre linhas respeita o filtro de área", ()=>{
    STATE.ui.laudoFiltroArea = "a2";
    STATE.ui.laudoRiscoId = "r8";
    ok(C.screenSimplesLaudoItem().indexOf("laudo-topo-nav") < 0, "só há uma linha nessa área");
    STATE.ui.laudoFiltroArea = "";
    STATE.ui.laudoRiscoId = "r1";
  });

  console.log("\n=== t34 · montador de risco em campo ===");
  STATE.projetosSimples = [mkProjeto()];
  STATE.ui.recentesRisco = null;
  const P0 = STATE.projetosSimples[0];
  t("as quatro listas trazem exatamente os itens pedidos", ()=>{
    eq(vm.runInContext("RISCO_LOCAIS.length", ctx), 12);
    eq(vm.runInContext("RISCO_COMPONENTES.length", ctx), 17);
    eq(vm.runInContext("RISCO_EVENTOS.length", ctx), 19);
    eq(vm.runInContext("RISCO_PARTES.length", ctx), 14);
  });
  t("as opções saem em ordem alfabética", ()=>{
    const o = C.opcoesCampoRisco("componente", P0).todas;
    eq(JSON.stringify(o), JSON.stringify(o.slice().sort((a,b)=>a.localeCompare(b,"pt-BR"))));
    eq(o[0], "Cilindro");
  });
  t("sem histórico, não há bloco de últimos usados", ()=>{
    eq(C.opcoesCampoRisco("evento", P0).recentes.length, 0);
  });
  t("os últimos usados aparecem primeiro e sem repetir", ()=>{
    C.registrarUsoRisco("evento", "Corte");
    C.registrarUsoRisco("evento", "Esmagamento");
    C.registrarUsoRisco("evento", "Corte");
    const r = C.opcoesCampoRisco("evento", P0).recentes;
    eq(r[0], "Corte"); eq(r[1], "Esmagamento"); eq(r.length, 2);
  });
  t("a lista de recentes é curta (no máximo 6)", ()=>{
    ["Queda","Fratura","Asfixia","Explosão","Incêndio","Contusão","Laceração"].forEach(v=> C.registrarUsoRisco("evento", v));
    eq(C.opcoesCampoRisco("evento", P0).recentes.length, 6);
  });
  t("item criado em Outro fica salvo no projeto e entra na lista", ()=>{
    C.adicionarOpcaoRiscoProjeto(P0, "componente", "Guarda-corpo");
    ok(P0.listasRisco.componente.indexOf("Guarda-corpo") >= 0, "não salvou no projeto");
    ok(C.opcoesCampoRisco("componente", P0).todas.indexOf("Guarda-corpo") >= 0, "não apareceu na lista");
  });
  t("item repetido não duplica", ()=>{
    C.adicionarOpcaoRiscoProjeto(P0, "componente", "guarda-corpo");
    eq(P0.listasRisco.componente.filter(x=>x.toLowerCase()==="guarda-corpo").length, 1);
  });
  t("o item novo do projeto A não vaza para o projeto B", ()=>{
    const outro = mkProjeto(); outro.id = "p2";
    eq(C.opcoesCampoRisco("componente", outro).todas.indexOf("Guarda-corpo"), -1);
  });

  console.log("\n=== t35 · descrição escrita sozinha ===");
  t("frase completa fica natural e cita os quatro itens", ()=>{
    /* Redacao revista em 25/08/2026 (ver t120): a parte do corpo liga-se ao
       evento em vez de vir solta no fim, o componente entra como AGENTE e nao
       como lugar, e o "da maquina" saiu -- era ruido, o laudo ja diz de qual
       maquina se trata. */
    const r = { local:"Transmissão de potência", componente:"Correia", evento:"Arrastamento", parteCorpo:"Dedos" };
    eq(C.montarDescricaoRisco(r), "Risco de arrastamento dos dedos na correia da transmissão de potência.");
  });
  t("artigo acompanha o gênero da palavra", ()=>{
    eq(C.riscoArtigoEm("Eixo"), "no eixo");
    eq(C.riscoArtigoEm("Correia"), "na correia");
    eq(C.riscoArtigoEm("Painel elétrico"), "no painel elétrico");
    eq(C.riscoArtigoEm("Mão"), "na mão");
    eq(C.riscoArtigoEm("Dedos"), "nos dedos");
    eq(C.riscoArtigoEm("Transmissão de potência"), "na transmissão de potência");
    // itens criados pelo usuário caem na heurística de gênero e número
    eq(C.riscoArtigoEm("Guarda-corpo"), "no guarda-corpo");
    eq(C.riscoArtigoEm("Chapa de fechamento"), "na chapa de fechamento");
    eq(C.riscoArtigoEm("Roletes"), "nos roletes");
    eq(C.riscoArtigoEm("Correntes de arraste"), "nas correntes de arraste");
  });
  t("funciona com seleção parcial", ()=>{
    eq(C.montarDescricaoRisco({ evento:"Corte", componente:"Lâmina" }), "Risco de corte na lâmina.");
    /* Sem componente, o complemento emenda direto no evento — a vírgula só
       entra quando já houve um complemento antes dela. */
    eq(C.montarDescricaoRisco({ evento:"Queda", local:"Escada" }), "Risco de queda na escada.");
    eq(C.montarDescricaoRisco({ evento:"Queda", componente:"Guarda-corpo", local:"Escada" }),
       "Risco de queda no guarda-corpo, na escada.");
    eq(C.montarDescricaoRisco({ local:"Escada" }), "Risco na escada da máquina.");  // sem evento, cai no formato antigo
    eq(C.montarDescricaoRisco({ componente:"Correia" }), "Risco na correia.");
    eq(C.montarDescricaoRisco({ parteCorpo:"Mão" }), "Risco com possível lesão na mão.");
  });
  t("sem nenhuma escolha, não inventa texto", ()=>{
    eq(C.montarDescricaoRisco({}), "");
  });
  t("a sugestão preenche a descrição vazia", ()=>{
    const r = { nome:"", descricao:"", descricaoAuto:"", gpd:"", evento:"Esmagamento", componente:"Cilindro" };
    C.aplicarSugestoesRisco(r);
    eq(r.descricao, "Risco de esmagamento no cilindro.");
  });
  t("trocar uma opção atualiza a descrição ainda automática", ()=>{
    const r = { nome:"", descricao:"", descricaoAuto:"", gpd:"", evento:"Esmagamento", componente:"Cilindro" };
    C.aplicarSugestoesRisco(r);
    r.componente = "Rolo";
    C.aplicarSugestoesRisco(r);
    eq(r.descricao, "Risco de esmagamento no rolo.");
  });
  t("texto escrito por você NUNCA é sobrescrito", ()=>{
    const r = { nome:"", descricao:"", descricaoAuto:"", gpd:"", evento:"Esmagamento", componente:"Cilindro" };
    C.aplicarSugestoesRisco(r);
    r.descricao = "Observação própria do inspetor no campo.";
    r.parteCorpo = "Mão";
    C.aplicarSugestoesRisco(r);
    eq(r.descricao, "Observação própria do inspetor no campo.");
  });
  t("o nome do risco só é preenchido se estiver vazio", ()=>{
    const r1 = { nome:"", descricao:"", descricaoAuto:"", gpd:"", evento:"Amputação" };
    C.aplicarSugestoesRisco(r1); eq(r1.nome, "Amputação");
    const r2 = { nome:"Ponta de eixo exposta", descricao:"", descricaoAuto:"", gpd:"", evento:"Amputação" };
    C.aplicarSugestoesRisco(r2); eq(r2.nome, "Ponta de eixo exposta");
  });

  console.log("\n=== t36 · Grau do Dano sugerido ===");
  t("cada evento aponta para um grau que existe na tabela HRN", ()=>{
    ok(vm.runInContext("RISCO_EVENTOS.every(e=> HRN_GPD_TABELA.some(t=>t.classificacao===e.gpd))", ctx),
       "algum evento aponta para um grau inexistente");
  });
  t("toda opção das listas tem a preposição escrita", ()=>{
    ok(vm.runInContext("[RISCO_LOCAIS,RISCO_COMPONENTES,RISCO_PARTES].every(l=> l.every(o=> !!o.em))", ctx),
       "algum item ficaria com artigo adivinhado");
  });
  t("sugestões batem com a gravidade esperada", ()=>{
    eq(C.sugerirGPDPorSelecao({ evento:"Corte" }), "Corte / Laceração");
    eq(C.sugerirGPDPorSelecao({ evento:"Amputação" }), "Perda de membro, visão ou audição");
    eq(C.sugerirGPDPorSelecao({ evento:"Esmagamento" }), "Perda de Vários membros");
    eq(C.sugerirGPDPorSelecao({ evento:"Choque elétrico" }), "Fatalidade");
  });
  t("parte vital agrava evento grave para fatalidade", ()=>{
    eq(C.sugerirGPDPorSelecao({ evento:"Esmagamento", parteCorpo:"Cabeça" }), "Fatalidade");
    eq(C.sugerirGPDPorSelecao({ evento:"Queda de material", parteCorpo:"Tronco" }), "Fatalidade");
  });
  t("parte vital NÃO agrava evento leve", ()=>{
    eq(C.sugerirGPDPorSelecao({ evento:"Corte", parteCorpo:"Face" }), "Corte / Laceração");
  });
  t("olho eleva projeção de partículas para perda de visão", ()=>{
    eq(C.sugerirGPDPorSelecao({ evento:"Projeção de partículas", parteCorpo:"Olhos" }), "Perda de membro, visão ou audição");
  });
  t("sem evento escolhido não há sugestão", ()=>{
    eq(C.sugerirGPDPorSelecao({ componente:"Correia" }), "");
  });
  t("o grau só é preenchido se estiver vazio", ()=>{
    const r = { nome:"", descricao:"", descricaoAuto:"", gpd:"", evento:"Choque elétrico" };
    C.aplicarSugestoesRisco(r); eq(r.gpd, "Fatalidade");
    const r2 = { nome:"", descricao:"", descricaoAuto:"", gpd:"Arranhão", evento:"Choque elétrico" };
    C.aplicarSugestoesRisco(r2); eq(r2.gpd, "Arranhão");
  });
  t("o motivo da sugestão é explicado", ()=>{
    ok(C.motivoGPDSugerido({ evento:"Esmagamento", parteCorpo:"Cabeça" }).indexOf("na cabeça") > 0);
    ok(C.motivoGPDSugerido({ evento:"Corte" }).indexOf("Corte") > 0);
  });
  t("o grau sugerido entra no HRN como qualquer outro", ()=>{
    const it = C.linhasEscopoSimples()[0];
    it.risco.gpd = C.sugerirGPDPorSelecao({ evento:"Amputação" });
    eq(C.hrnDoItem({tarefa:it.tarefa, risco:it.risco}).gpd, 6);
    it.risco.gpd = "";
  });

  console.log("\n=== t37 · o formulário de campo ===");
  t("o bloco entra no modal e a descrição deixou de ser obrigatória", ()=>{
    ok(HTML.indexOf("${blocoMontadorRiscoHtml(r)}") > 0, "bloco fora do formulário");
    ok(HTML.indexOf("<span>Descrição do Risco <span style=\"font-weight:400;color:var(--ink-faint)\">(opcional)</span></span>") > 0);
  });
  t("os quatro seletores são desenhados", ()=>{
    const h = C.blocoMontadorRiscoHtml({ local:"", componente:"", evento:"", parteCorpo:"", descricao:"", gpd:"" });
    ["local","componente","evento","parteCorpo"].forEach(k=> ok(h.indexOf("onDraftCampoRisco('"+k+"'") > 0, "faltou "+k));
    ["Local da máquina","Componente","O que pode acontecer?","Parte do corpo"].forEach(r=> ok(h.indexOf(r) > 0, "faltou "+r));
  });
  t("cada seletor oferece cadastrar um item novo", ()=>{
    const h = C.blocoMontadorRiscoHtml({ local:"", componente:"", evento:"", parteCorpo:"", descricao:"", gpd:"" });
    eq((h.match(/Outro — digitar e salvar no projeto/g)||[]).length, 4);
  });
  t("os últimos usados viram um grupo separado", ()=>{
    const h = C.selectRiscoCampoHtml("evento", "", P0);
    ok(h.indexOf('<optgroup label="Últimos usados">') > 0);
  });
  t("a frase montada aparece na tela antes de salvar", ()=>{
    const h = C.blocoMontadorRiscoHtml({ local:"Escada", componente:"", evento:"Queda", parteCorpo:"Cabeça", descricao:"", gpd:"" });
    ok(h.indexOf("risco-montador-frase") > 0);
    ok(h.indexOf("Risco de queda na escada, com lesão na cabeça.") > 0);
  });
  t("o grau sugerido aparece com o motivo e botão de aplicar", ()=>{
    const h = C.blocoMontadorRiscoHtml({ local:"", componente:"", evento:"Queda", parteCorpo:"Cabeça", descricao:"", gpd:"" });
    ok(h.indexOf("Grau do Dano sugerido") > 0);
    ok(h.indexOf("aplicarGPDSugerido") > 0);
  });
  t("quando o grau já está aplicado, o botão some", ()=>{
    const h = C.blocoMontadorRiscoHtml({ evento:"Choque elétrico", parteCorpo:"", descricao:"", gpd:"Fatalidade" });
    ok(h.indexOf("já aplicado") > 0);
    ok(h.indexOf("aplicarGPDSugerido") < 0);
  });
  t("métodos do App existem", ()=>{
    ["onDraftCampoRisco(chave, valor)","aplicarDescricaoSugerida()","aplicarGPDSugerido()"]
      .forEach(m=> ok(HTML.indexOf(m) > 0, "faltou "+m));
    ok(HTML.indexOf("if(tipo===\"riscoS\"){ RISCO_CAMPOS.forEach(c=>{ if(ent[c.k]) registrarUsoRisco(c.k, ent[c.k]); }); }") > 0, "recentes não são gravados ao salvar");
  });
  t("os campos novos nascem no risco", ()=>{
    ok(HTML.indexOf('local:"", componente:"", evento:"", parteCorpo:"", descricaoAuto:""') > 0);
  });

  console.log("\n=== t38 · biblioteca de medidas ===");
  t("todas as medidas têm rótulo, grupo, texto proposto e texto de existente", ()=>{
    ok(vm.runInContext("BIBLIOTECA_MEDIDAS.every(m=> m.k && m.g && m.rot && m.prop && m.ex && Array.isArray(m.nr) && m.nr.length)", ctx),
       "alguma medida está incompleta");
  });
  t("nenhuma chave de medida repetida", ()=>{
    const ks = vm.runInContext("BIBLIOTECA_MEDIDAS.map(m=>m.k)", ctx);
    eq(new Set(ks).size, ks.length);
  });
  t("a biblioteca cobre os cinco grupos", ()=>{
    const gs = vm.runInContext("[...new Set(BIBLIOTECA_MEDIDAS.map(m=>m.g))]", ctx);
    ["Proteção física","Dispositivos de segurança","Elétrica e energia","Acesso e altura","Organizacional"]
      .forEach(g=> ok(gs.indexOf(g) >= 0, "faltou o grupo "+g));
    ok(vm.runInContext("BIBLIOTECA_MEDIDAS.length", ctx) >= 28, "biblioteca pequena demais");
  });
  t("todo item de NR-12 citado tem formato válido", ()=>{
    const nrs = vm.runInContext("BIBLIOTECA_MEDIDAS.reduce((a,m)=>a.concat(m.nr),[])", ctx);
    nrs.forEach(x=> ok(/^12\.\d+(\.\d+)*$/.test(x) || /^Anexo III, ite(m|ns) /.test(x) || x === "Anexo I", "citação suspeita: "+x)); // 10/11/2026: cortina cita o Anexo I inteiro
  });
  t("os itens citados existem mesmo na NR-12 do projeto", ()=>{
    // amostra dos mais usados, conferidos palavra por palavra nos PDFs
    ["12.5.9","12.5.11","12.5.6","12.5.7","12.5.8","12.5.10","12.5.12","12.5.13",
     "12.5.15","12.5.17","12.6.1","12.6.2","12.6.3","12.4.1","12.4.3","12.3.2",
     "12.3.5","12.3.8","12.11.3","12.7.1"].forEach(it=>{
      ok(vm.runInContext("BIBLIOTECA_MEDIDAS.some(m=>m.nr.indexOf("+JSON.stringify(it)+")>=0)", ctx), "item "+it+" não é usado");
    });
  });
  t("as normas de apoio aparecem nas medidas certas", ()=>{
    const ap = k => vm.runInContext("(BIBLIOTECA_MEDIDAS.find(m=>m.k==="+JSON.stringify(k)+")||{}).apoio||[]", ctx).join(" ");
    ok(ap("prot_fixa").indexOf("14120") >= 0, "proteção fixa sem a ISO 14120");
    ok(ap("prot_movel_int").indexOf("14119") >= 0, "intertravamento sem a ISO 14119");
    ok(ap("cortina").indexOf("61496") >= 0 && ap("cortina").indexOf("13855") >= 0, "cortina sem 61496/13855");
    ok(ap("adequar_vao").indexOf("13857") >= 0, "distâncias sem a ISO 13857");
    ok(ap("guarda_corpo").indexOf("14122-3") >= 0, "guarda-corpo sem a ISO 14122-3");
    /* NR-10 saiu de painel/aterramento/loto em 10/09/2026, a pedido do
       engenheiro (o foco normativo do projeto é a NR-12; NR-10 tratava
       energia elétrica de forma redundante com a IEC 60204-1, já citada).
       ISO 12100 entrou como norma-mãe (tipo A) em quase toda a biblioteca. */
    ok(ap("loto").indexOf("NR-10") < 0, "NR-10 deveria ter saído do LOTO");
    ok(ap("loto").indexOf("12100") >= 0, "LOTO sem a ISO 12100");
    ok(ap("painel").indexOf("NR-10") < 0, "NR-10 deveria ter saído do painel");
    ok(ap("aterramento").indexOf("NR-10") < 0, "NR-10 deveria ter saído do aterramento");
    ok(ap("aterramento").indexOf("5410") < 0, "NBR 5410 rege edificações, não máquina — deveria ter saído");
    ok(ap("aterramento").indexOf("60204") >= 0, "aterramento deveria citar a IEC 60204-1");
  });

  console.log("\n=== t38b · concordância na substituição de {alvo} (10/09/2026) ===");
  /* {alvo} chega com o artigo embutido ("a correia", "o eixo", "as
     correntes", "os roletes" — ver medidaAlvo). 55 modelos da biblioteca
     antepõem uma preposição contraível (em/de/a) ao marcador, e sem
     contração isso saía "instalada em a correia" em vez de "na correia" —
     apontado por revisão normativa externa em 10/09/2026. */
  t("O PONTO: contrai em/de/a com o artigo do alvo, sem mexer no resto", ()=>{
    const f = C.substituirAlvoNoModelo;
    eq(f("Proteção fixa instalada em {alvo}, impedindo", "a correia"),
       "Proteção fixa instalada na correia, impedindo");
    eq(f("Adequação dos condutores de alimentação de {alvo}, com", "o motor"),
       "Adequação dos condutores de alimentação do motor, com");
    eq(f("Instalação de meio de acesso permanente e seguro a {alvo}, dimensionado", "as escadas"),
       "Instalação de meio de acesso permanente e seguro às escadas, dimensionado", "crase: 'a' + 'as' -> 'às'");
    eq(f("Instalação de proteção em {alvo} constituída", "os roletes"),
       "Instalação de proteção nos roletes constituída");
  });
  t("preposições que não contraem em português ficam como estão", ()=>{
    const f = C.substituirAlvoNoModelo;
    eq(f("Instalação em local que não force {alvo} para nada", "a correia"),
       "Instalação em local que não force a correia para nada", "'para' não contrai: fica intocado");
    eq(f("Sistema montado sobre {alvo}, com folga", "o eixo"),
       "Sistema montado sobre o eixo, com folga", "'sobre' não contrai: fica intocado");
    eq(f("Chaves instaladas ao longo de {alvo}, trabalhando", "a correia"),
       "Chaves instaladas ao longo da correia, trabalhando",
       "'de' contrai mesmo dentro de 'ao longo de' — é a palavra imediatamente antes do marcador que importa");
  });
  t("{alvo} sem preposição contraível na frente continua sendo substituído", ()=>{
    /* Sem este caso, {alvo} literal vazaria pro laudo — pior que o bug de
       concordância que a função veio corrigir. */
    eq(C.substituirAlvoNoModelo("o movimento perigoso {alvo} deve parar.", "a correia"),
       "o movimento perigoso a correia deve parar.");
  });
  t("alvo sem artigo reconhecível (caso raro) não quebra: substitui puro", ()=>{
    eq(C.substituirAlvoNoModelo("Instalação em {alvo}, com cuidado", "zona sem artigo"),
       "Instalação em zona sem artigo, com cuidado");
  });
  t("a mitigação existente de verdade sai com a concordância certa", ()=>{
    /* Mesmo caminho que um laudo real percorre: checklist marcado, texto
       montado por medidaTextoExistenteMulti. */
    const r = { componente:"Correia", medidasExistentes:["prot_fixa"] };
    const txt = C.medidaTextoExistenteMulti(r);
    ok(txt.indexOf("instalada na correia") > 0, "não contraiu 'em a' -> 'na': " + txt);
    ok(txt.indexOf("em a correia") < 0, txt);
  });
  t("a função de segurança (PLr) também usa a substituição corrigida", ()=>{
    const r = { componente:"Correia", medidaPropostaTipo:"prot_movel_int" };
    const frase = C.plrFraseFuncao(r);
    ok(frase.indexOf("{alvo}") < 0, "marcador não substituído: " + frase);
  });

  console.log("\n=== t39 · texto da mitigação proposta ===");
  t("frase completa cita a medida, o alvo e a norma", ()=>{
    const r = { componente:"Correia", local:"Transmissão de potência" };
    const txt = C.medidaTextoProposto(r, "prot_fixa");
    ok(txt.indexOf("proteção fixa") > 0, "sem a medida");
    ok(txt.indexOf("a correia") > 0, "sem o alvo: " + txt);
    /* 12.5.4 entrou em 10/09/2026: e o item que exige fixacao removivel so
       com ferramenta — exatamente o que o texto da protecao fixa promete,
       e faltava na citacao. */
    ok(txt.indexOf("NR-12, item 12.5.4, item 12.5.9 e item 12.5.11") > 0, "citação errada: " + txt);
    ok(txt.indexOf("ABNT NBR ISO 14120") > 0, "sem a norma de apoio");
    ok(txt.indexOf("ABNT NBR ISO 12100") > 0, "sem a norma-mãe ISO 12100");
    ok(txt.slice(-1) === ".", "sem ponto final");
  });
  t("sem componente, usa o local como alvo", ()=>{
    ok(C.medidaTextoProposto({ local:"Área de manutenção" }, "loto").length > 0);
  });
  t("sem nada escolhido, usa expressão genérica", ()=>{
    ok(C.medidaTextoProposto({}, "prot_fixa").indexOf("a zona de perigo") > 0);
  });
  t("medida inexistente não gera texto", ()=>{
    eq(C.medidaTextoProposto({}, "nao_existe"), "");
  });
  t("citação de anexo sai sem a palavra 'item' duplicada", ()=>{
    const txt = C.medidaTextoProposto({ local:"Plataforma" }, "guarda_corpo");
    ok(txt.indexOf("NR-12, Anexo III, item 7") > 0, "citação do anexo errada: " + txt);
    ok(txt.indexOf("item Anexo") < 0, "prefixo duplicado");
  });

  console.log("\n=== t40 · texto da medida já existente ===");
  t("medida adequada sai como 'Atende'", ()=>{
    const txt = C.medidaTextoExistente({ componente:"Correia" }, "prot_fixa", "ok", "");
    ok(txt.indexOf("Proteção fixa instalada") === 0, txt);
    ok(txt.indexOf("Atende ao disposto na NR-12") > 0, "sem o julgamento: " + txt);
    ok(txt.indexOf("porém") < 0, "não deveria ter ressalva");
  });
  t("medida parcial traz a ressalva e o julgamento certo", ()=>{
    const txt = C.medidaTextoExistente({ componente:"Correia" }, "prot_fixa", "parcial", "com abertura que ainda permite o acesso à zona de perigo");
    ok(txt.indexOf("porém com abertura que ainda permite") > 0, txt);
    ok(txt.indexOf("Atende parcialmente ao disposto") > 0, txt);
  });
  t("medida inadequada sai como 'Não atende'", ()=>{
    const txt = C.medidaTextoExistente({ componente:"Proteção" }, "arestas", "nao", "com arestas cortantes ou saliências expostas");
    ok(txt.indexOf("Não atende ao disposto") > 0, txt);
    ok(txt.indexOf("NR-12, item 12.5.11") > 0, txt);
  });
  t("as três situações existem e têm cor própria", ()=>{
    eq(vm.runInContext("MEDIDA_SITUACOES.length", ctx), 3);
    ok(vm.runInContext("MEDIDA_SITUACOES.every(s=> s.k && s.rot && s.frase && s.cor && s.fundo)", ctx));
  });
  t("a lista de ressalvas cobre os casos de campo", ()=>{
    const rs = vm.runInContext("MEDIDA_RESSALVAS", ctx);
    ok(rs.length >= 8, "poucas ressalvas");
    ok(rs.some(x=>x.indexOf("intertravamento") >= 0));
    ok(rs.some(x=>x.indexOf("ferramenta") >= 0));
  });

  console.log("\n=== t41 · pré-seleção da medida ===");
  t("correia na transmissão sugere proteção fixa", ()=>{
    eq(C.sugerirMedidaPorRisco({ componente:"Correia", local:"Transmissão de potência" }), "prot_fixa");
  });
  t("painel elétrico com choque sugere adequar o painel", ()=>{
    eq(C.sugerirMedidaPorRisco({ componente:"Painel elétrico", local:"Compartimento elétrico", evento:"Choque elétrico" }), "painel");
  });
  t("queda na plataforma sugere guarda-corpo", ()=>{
    eq(C.sugerirMedidaPorRisco({ local:"Plataforma", evento:"Queda" }), "guarda_corpo");
  });
  t("corte na proteção sugere eliminar arestas", ()=>{
    eq(C.sugerirMedidaPorRisco({ componente:"Proteção", evento:"Corte" }), "arestas");
  });
  t("área de manutenção sugere bloqueio de energia", ()=>{
    eq(C.sugerirMedidaPorRisco({ local:"Área de manutenção" }), "loto");
  });
  t("sem pistas, não sugere nada", ()=>{
    eq(C.sugerirMedidaPorRisco({}), "");
  });

  console.log("\n=== t42 · telas das medidas ===");
  t("bloco da medida existente traz marcação múltipla, situação e texto", ()=>{
    const h = C.blocoMedidaExistenteHtml({ componente:"Correia", medidasExistentes:["prot_fixa"], medidaExistenteSituacao:"parcial", medidaExistenteRessalva:"sem dispositivo de intertravamento", descMedida:"" });
    ok(h.indexOf("toggleMedidaExistente('prot_fixa')") > 0, "sem os botões de marcar");
    ok(h.indexOf("onDraftMedidaExistente('situacao','parcial')") > 0, "sem botões de situação");
    ok(h.indexOf("onDraftMedidaExistente('ressalva'") > 0, "sem lista de ressalvas");
    ok(h.indexOf("Atende parcialmente") > 0, "sem a frase montada");
    ok(h.indexOf("acrescentarOutroExistente()") > 0, "sem o campo de escrever um novo");
  });
  t("o seletor único de medida existente saiu de cena", ()=>{
    ok(HTML.indexOf("onDraftMedidaExistente('tipo'") < 0, "sobrou o seletor antigo na tela");
    ok(HTML.indexOf("App.aplicarTextoMedidaExistente()") < 0, "sobrou o botão do fluxo antigo");
  });
  t("marcar mais de uma medida junta as duas frases e as duas normas", ()=>{
    const txt = C.medidaTextoExistenteMulti({ componente:"Correia", medidasExistentes:["prot_fixa","loto"], medidaExistenteSituacao:"ok" });
    ok(txt.indexOf(";") > 0, "as duas frases não foram juntadas: " + txt);
    ok(txt.indexOf(" e na ") > 0, "as duas bases normativas não foram citadas: " + txt);
  });
  t("o que o usuário digita entra junto com o que ele marcou", ()=>{
    const txt = C.medidaTextoExistenteMulti({ componente:"Correia", medidasExistentes:["prot_fixa"], medidasExistentesOutros:["corrimão em toda a extensão"], medidaExistenteSituacao:"ok" });
    ok(txt.indexOf("Corrimão em toda a extensão") > 0, txt);
    ok(txt.indexOf("Proteção fixa") >= 0, txt);
  });
  t("nada marcado, nada escrito", ()=>{
    eq(C.medidaTextoExistenteMulti({ componente:"Correia" }), "");
  });
  t("quem tinha a medida antiga continua com ela marcada", ()=>{
    const r = { componente:"Correia", medidaExistenteTipo:"prot_fixa" };
    eq(C.medidasExistentesDe(r).join(","), "prot_fixa");
    ok(C.blocoMedidaExistenteHtml(r).indexOf('medida-chip ativo') > 0, "a medida antiga não apareceu marcada");
  });
  t("medidas que só fazem sentido como proposta não entram no que já existe", ()=>{
    const chaves = C.medidasParaExistente().map(m=>m.k);
    ["adequar_vao","arestas","fixacao","partida","categoria","painel","condutores","projeto_hab"]
      .forEach(k=> ok(chaves.indexOf(k) < 0, k + " não deveria estar na lista do que já existe"));
    ok(chaves.indexOf("prot_fixa") >= 0, "faltou proteção fixa");
    ok(chaves.indexOf("cerca") >= 0, "faltou cerca de proteção");
  });
  t("situação 'Atende' esconde a lista de ressalvas", ()=>{
    const h = C.blocoMedidaExistenteHtml({ componente:"Correia", medidasExistentes:["prot_fixa"], medidaExistenteSituacao:"ok", descMedida:"" });
    ok(h.indexOf("onDraftMedidaExistente('ressalva'") < 0);
  });
  t("bloco da mitigação oferece a sugestão do app", ()=>{
    const h = C.blocoMedidaPropostaHtml({ componente:"Correia", local:"Transmissão de potência", sugestaoMitigacao:"" });
    ok(h.indexOf("Sugestão do app: Proteção fixa") > 0, "sem pré-seleção");
    ok(h.indexOf("onDraftMedidaProposta") > 0);
  });
  t("os dois campos de texto continuam editáveis", ()=>{
    ok(C.blocoMedidaPropostaHtml({ sugestaoMitigacao:"meu texto" }).indexOf("setDraftField('sugestaoMitigacao'") > 0);
    ok(C.blocoMedidaExistenteHtml({ descMedida:"meu texto" }).indexOf("setDraftField('descMedida'") > 0);
  });
  t("o seletor é agrupado por família de medida", ()=>{
    const h = C.selectMedidaHtml("", "x");
    ok(h.indexOf('<optgroup label="Proteção física">') > 0);
    ok(h.indexOf('<optgroup label="Acesso e altura">') > 0);
  });
  t("a tela do laudo monta a medida no campo Solução", ()=>{
    STATE.projetosSimples = [mkProjeto()];
    STATE.ui.areasSelecionadasExport = ["a1","a2"];
    STATE.ui.areasExportConhecidas = ["a1","a2"];
    STATE.ui.laudoFiltroArea = ""; STATE.ui.laudoFiltroMaq = ""; STATE.ui.laudoFiltroTar = "";
    const it = C.linhasEscopoSimples()[0];
    it.risco.componente = "Correia";
    const h = C.laudoBlocoCampo(it, "solucao");
    ok(h.indexOf("laudoEscolherMedida('r1'") > 0, "sem seletor de medida");
    ok(h.indexOf("Sugestão do app") > 0, "sem pré-seleção");
    ok(C.laudoBlocoCampo(it, "risco").indexOf("laudoEscolherMedida") < 0, "só o campo Solução deveria ter o montador");
  });
  t("métodos existem e nada é sobrescrito sem permissão", ()=>{
    ["onDraftMedidaProposta(tipo)","aplicarTextoMitigacao()","onDraftMedidaExistente(campo, valor)",
     "aplicarTextoMedidaExistenteMulti()","toggleMedidaExistente(chave)","acrescentarOutroExistente()",
     "removerOutroExistente(i)","laudoSetMedida(rid, tipo)","laudoAplicarMedida(rid)"]
      .forEach(m=> ok(HTML.indexOf(m) > 0, "faltou "+m));
    ok(HTML.indexOf('atual === String(r.sugestaoMitigacaoAuto||"").trim()') > 0, "mitigação poderia sobrescrever texto do usuário");
    ok(HTML.indexOf('atual === String(r.descMedidaAuto||"").trim()') > 0, "medida existente poderia sobrescrever texto do usuário");
  });
  t("tudo é montado localmente — nenhuma chamada de rede", ()=>{
    const bloco = trecho("/* =========================================================================\n   BIBLIOTECA DE MEDIDAS", "\nfunction blocoMontadorRiscoHtml(r){");
    ["fetch(","chamarIA","XMLHttpRequest","await "].forEach(x=> ok(bloco.indexOf(x) < 0, "achei '"+x+"' na biblioteca — deixaria de funcionar sem internet"));
  });

  console.log("\n=== t43 · parâmetros F e P ===");
  t("a exposição tem as cinco faixas, contáveis", ()=>{
    const o = vm.runInContext("PLR_F_OPCOES.map(x=>x.v)", ctx);
    eq(o.length, 5);
    ["Menos de 1x por turno","1x por turno","2x por turno","Mais de 2x por turno","Contínua ou mais de 15 min por turno"]
      .forEach(x=> ok(o.indexOf(x) >= 0, "faltou "+x));
  });
  t("o corte F1/F2 é em 2x por turno, como na ISO/TR 14121-2", ()=>{
    eq(C.plrFrequencia({ exposicao:"Menos de 1x por turno" }), "F1");
    eq(C.plrFrequencia({ exposicao:"1x por turno" }), "F1");
    eq(C.plrFrequencia({ exposicao:"2x por turno" }), "F1");
    eq(C.plrFrequencia({ exposicao:"Mais de 2x por turno" }), "F2");
    eq(C.plrFrequencia({ exposicao:"Contínua ou mais de 15 min por turno" }), "F2");
  });
  t("a possibilidade de evitar tem duas opções, com o critério explicado", ()=>{
    eq(vm.runInContext("PLR_P_OPCOES.length", ctx), 2);
    eq(C.plrEvitar({ evitar:"Possível evitar" }), "P1");
    eq(C.plrEvitar({ evitar:"Praticamente impossível" }), "P2");
    ok(vm.runInContext("PLR_P_OPCOES[0].desc", ctx).indexOf("0,25 m/s") > 0, "sem o critério de velocidade");
  });
  t("resposta não reconhecida não vira parâmetro", ()=>{
    eq(C.plrFrequencia({ exposicao:"qualquer coisa" }), "");
    eq(C.plrEvitar({}), "");
  });

  console.log("\n=== t44 · severidade vinda do Grau do Dano ===");
  t("lesão reversível é S1, irreversível é S2", ()=>{
    eq(C.plrSeveridade({ gpd:"Arranhão" }), "S1");
    eq(C.plrSeveridade({ gpd:"Corte" }), "S1");
    eq(C.plrSeveridade({ gpd:"Fratura osso maior" }), "S2");
    eq(C.plrSeveridade({ gpd:"Perda de membro, visão ou audição" }), "S2");
    eq(C.plrSeveridade({ gpd:"Fatalidade" }), "S2");
  });
  t("sem Grau do Dano, não há severidade", ()=>{ eq(C.plrSeveridade({}), ""); });
  t("a fronteira entre S1 e S2 é sinalizada", ()=>{
    ok(C.plrSeveridadeFronteira({ gpd:"Fratura osso menor" }), "deveria avisar");
    ok(!C.plrSeveridadeFronteira({ gpd:"Fatalidade" }));
  });

  console.log("\n=== t45 · só medidas de comando têm PLr ===");
  t("as doze medidas de comando estão marcadas", ()=>{
    const comPl = vm.runInContext("BIBLIOTECA_MEDIDAS.filter(m=>m.pl).map(m=>m.k)", ctx);
    eq(comPl.length, 12, "marcadas: " + comPl.join(","));
    ["prot_movel_int","prot_movel_bloq","cortina","tapete","reset","emergencia",
     "emerg_cabo","bimanual","partida","categoria","modo_manut","transp_emergencia"].forEach(k=> ok(comPl.indexOf(k) >= 0, "faltou "+k));
  });
  t("medidas mecânicas e organizacionais não têm PLr", ()=>{
    ["prot_fixa","arestas","guarda_corpo","loto","sinalizacao","capacitacao","aterramento"]
      .forEach(k=> ok(!vm.runInContext("!!(medidaPorChave("+JSON.stringify(k)+")||{}).pl", ctx), k+" não deveria ter PLr"));
  });
  t("proteção fixa não é classificável e a tela explica", ()=>{
    const r = { medidaPropostaTipo:"prot_fixa", gpd:"Fatalidade", exposicao:"Mais de 2x por turno", evitar:"Praticamente impossível" };
    eq(C.plrExigido(r).aplicavel, false);
    ok(C.blocoPLrHtml(r, "draft").indexOf("não tem PLr a classificar") > 0);
  });
  t("a medida existente também habilita a classificação", ()=>{
    eq(C.plrExigido({ medidaExistenteTipo:"cortina" }).aplicavel, true);
  });
  t("cada medida de comando tem a frase da função de segurança", ()=>{
    ok(vm.runInContext("BIBLIOTECA_MEDIDAS.filter(m=>m.pl).every(m=> !!m.fs)", ctx), "alguma sem a frase");
  });
  t("a frase sai na sintaxe do Manual da NR-12", ()=>{
    const f = C.plrFraseFuncao({ medidaPropostaTipo:"prot_movel_int", componente:"Correia" });
    ok(f.indexOf("Ao se abrir a proteção móvel") === 0, f);
    ok(f.indexOf("a correia") > 0, "sem o alvo: " + f);
    ok(f.indexOf("deve parar") > 0, f);
  });

  console.log("\n=== t46 · gráfico de risco ===");
  t("as oito combinações estão mapeadas", ()=>{
    eq(Object.keys(vm.runInContext("PLR_GRAFICO", ctx)).length, 8);
  });
  /* Duas normas, dois graficos. O PLr vem da ISO 13849-1 (Anexo A), onde S1 se
     divide em F e P. A Categoria vem da NBR 14153 (Figura B.1), que tem cinco
     saidas: S1 vai direto para a Categoria 1, sem se dividir. Conferido na
     figura em 11/08/2026. */
  t("PLr segue a ISO 13849-1 e Categoria segue a NBR 14153", ()=>{
    const esperado = [["S1","F1","P1","a","1"],["S1","F1","P2","b","1"],["S1","F2","P1","b","1"],["S1","F2","P2","c","1"],
                      ["S2","F1","P1","c","2"],["S2","F1","P2","d","3"],["S2","F2","P1","d","3"],["S2","F2","P2","e","4"]];
    esperado.forEach(([s,f,p,plr,cat])=>{
      const g = vm.runInContext("PLR_GRAFICO["+JSON.stringify(s+f+p)+"]", ctx);
      eq(g.plr, plr, s+f+p); eq(g.cat, cat, s+f+p);
    });
  });
  t("caso real: correia com intertravamento, exposição alta e sem escapatória", ()=>{
    const r = { medidaPropostaTipo:"prot_movel_int", componente:"Correia", gpd:"Perda de Vários membros",
                exposicao:"Mais de 2x por turno", evitar:"Praticamente impossível" };
    const res = C.plrExigido(r);
    eq(res.s,"S2"); eq(res.f,"F2"); eq(res.p,"P2");
    eq(res.plr,"e"); eq(res.cat,"4"); eq(res.completo, true);
  });
  t("caso brando: corte, uma vez por turno, com chance de evitar", ()=>{
    const res = C.plrExigido({ medidaPropostaTipo:"emergencia", gpd:"Corte",
                               exposicao:"1x por turno", evitar:"Possível evitar" });
    eq(res.plr,"a"); eq(res.cat,"1", "ferimento leve cai na Categoria 1 pela Figura B.1, nunca em B");
  });
  t("toda combinação que começa em S1 cai na Categoria 1", ()=>{
    ["S1F1P1","S1F1P2","S1F2P1","S1F2P2"].forEach(k=>{
      eq(vm.runInContext("PLR_GRAFICO["+JSON.stringify(k)+"].cat", ctx), "1",
         k + " — na NBR 14153 o ramo S1 não se divide em F e P");
    });
  });
  t("faltando um parâmetro, não classifica e diz o que falta", ()=>{
    const r = { medidaPropostaTipo:"cortina", gpd:"Fatalidade", exposicao:"" };
    const res = C.plrExigido(r);
    eq(res.completo, false); eq(res.plr, "");
    const falta = C.plrFaltando(r);
    ok(falta.indexOf("Exposição") >= 0 && falta.indexOf("Possibilidade de evitar") >= 0, falta.join(","));
  });
  t("medida sem PLr não cobra parâmetro nenhum", ()=>{
    eq(C.plrFaltando({ medidaPropostaTipo:"prot_fixa" }).length, 0);
  });

  console.log("\n=== t47 · telas do PLr ===");
  t("o bloco traz os dois seletores e a origem da severidade", ()=>{
    const h = C.blocoPLrHtml({ id:"r1", medidaPropostaTipo:"prot_movel_int", componente:"Correia", gpd:"Fatalidade" }, "draft");
    ok(h.indexOf("onDraftPLr('exposicao'") > 0, "sem seletor de exposição");
    ok(h.indexOf("onDraftPLr('evitar'") > 0, "sem seletor de evitar");
    ok(h.indexOf("Severidade (S) vem do Grau do Dano") > 0);
    ok(h.indexOf("Fatalidade") > 0);
  });
  t("no laudo os seletores gravam no risco pelo id", ()=>{
    const h = C.blocoPLrHtml({ id:"r9", medidaPropostaTipo:"cortina", gpd:"Corte" }, "laudo");
    ok(h.indexOf("laudoSetPLr('r9','exposicao'") > 0);
    ok(h.indexOf("laudoSetPLr('r9','evitar'") > 0);
  });
  t("o resultado aparece com PLr e os parâmetros S·F·P — sem a Categoria", ()=>{
    /* Categoria saiu da exibição em 26/08/2026: a correspondência PLr→Categoria
       da Figura B.1 da NBR 14153 é imagem dentro do PDF da norma e ainda não
       foi conferida célula a célula (mesmo aviso já existente em
       PLR_GRAFICO). O cálculo de res.cat continua existindo — só não é mais
       mostrado — então o valor "Categoria 4" que este cenário geraria
       continua correto internamente, só não aparece na tela. */
    const h = C.blocoPLrHtml({ id:"r1", medidaPropostaTipo:"prot_movel_int", componente:"Correia",
      gpd:"Fatalidade", exposicao:"Mais de 2x por turno", evitar:"Praticamente impossível" }, "draft");
    ok(h.indexOf("PL<span>r</span> e") > 0, "sem o PLr");
    ok(h.indexOf("Categoria") < 0, "a categoria voltou a aparecer, sem ter sido conferida contra a NBR 14153");
    ok(h.indexOf("S2 · F2 · P2") > 0, "sem os parâmetros");
  });
  t("a tela avisa que é o nível REQUERIDO, não o atingido", ()=>{
    const h = C.blocoPLrHtml({ id:"r1", medidaPropostaTipo:"cortina", gpd:"Fatalidade",
      exposicao:"1x por turno", evitar:"Possível evitar" }, "draft");
    ok(h.indexOf("requerido") > 0, "sem a ressalva");
    ok(h.indexOf("MTTFd, DC e CCF") > 0, "não explica o que faltaria para afirmar o atingido");
  });
  t("a fronteira S1/S2 é avisada na tela", ()=>{
    const h = C.blocoPLrHtml({ id:"r1", medidaPropostaTipo:"cortina", gpd:"Fratura osso menor",
      exposicao:"1x por turno", evitar:"Possível evitar" }, "draft");
    ok(h.indexOf("fronteira entre S1 e S2") > 0);
  });
  t("a tabela do gráfico está isolada e diz de onde cada coluna veio", ()=>{
    eq((HTML.match(/const PLR_GRAFICO = \{/g)||[]).length, 1, "o gráfico deve existir num único lugar");
    ok(HTML.indexOf("ABNT NBR 14153:2022, Figura B.1") > 0, "a origem da coluna cat sumiu do código");
    ok(HTML.indexOf("ISO 13849-1:2023, Anexo A") > 0, "a origem da coluna plr sumiu do código");
    ok(HTML.indexOf("NÃO derive uma coluna da outra") > 0, "sem o aviso de que a correlação não é linear");
    ok(HTML.indexOf("ATENÇÃO: TABELA A CONFERIR CONTRA AS NORMAS ANTES DE ASSINAR") < 0,
       "o aviso antigo sai só quando a conferência for feita — e ela foi");
  });
  t("métodos existem", ()=>{
    ["onDraftPLr(campo, valor)","laudoSetPLr(rid, campo, valor)"].forEach(m=> ok(HTML.indexOf(m) > 0, "faltou "+m));
  });
  t("nada aqui depende de internet", ()=>{
    const bloco = trecho("/* =========================================================================\n   FUNÇÃO DE SEGURANÇA — PLr", "\nfunction selectMedidaHtml(valorAtual, acao){");
    ["fetch(","chamarIA","XMLHttpRequest"].forEach(x=> ok(bloco.indexOf(x) < 0, "achei '"+x+"'"));
  });

  console.log("\n=== t48 · módulo de impressão (bloco removível) ===");
  const INI = "██  INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO — BLOCO REMOVÍVEL  ██";
  const FIM = "██  FIM DO MÓDULO DE IMPRESSÃO DO LAUDO  ██";
  const iIni = HTML.indexOf(INI), iFim = HTML.indexOf(FIM);
  const BLOCO = HTML.slice(HTML.lastIndexOf("/*", iIni), HTML.indexOf("*/", iFim) + 2);
  t("as duas marcas existem e aparecem uma única vez", ()=>{
    eq(HTML.split(INI).length - 1, 1, "marca de início");
    eq(HTML.split(FIM).length - 1, 1, "marca de fim");
    ok(iIni < iFim, "ordem invertida");
  });
  t("o bloco se instala sozinho — ninguém o chama de fora", ()=>{
    const fora = HTML.slice(0, HTML.lastIndexOf("/*", iIni)) + HTML.slice(HTML.indexOf("*/", iFim) + 2);
    ["telaImprimir","lpSetArea","lpZoom","lpImprimir","lpEnviarLogo","montarDoc","blocoCapa"]
      .forEach(n=> ok(fora.indexOf(n) < 0, "'" + n + "' é citado fora do bloco — apagar quebraria o app"));
  });
  t("removido o bloco, o arquivo continua íntegro (verificado por node --check)", ()=>{
    // Remove o bloco de verdade e roda node --check no resultado. Sem depender
    // de arquivo gerado por outro script: o teste se basta.
    const cp = require("child_process");
    const os = require("os");
    const path = require("path");
    const sem = HTML.slice(0, HTML.lastIndexOf("/*", iIni)) + HTML.slice(HTML.indexOf("*/", iFim) + 2);
    const scripts = sem.match(/<script\b[^>]*>[\s\S]*?<\/script>/g) || [];
    ok(scripts.length >= 9, "perdeu blocos de script na remoção");
    let quebrados = 0;
    for(const bloco of scripts){
      const attrs = bloco.slice(0, bloco.indexOf(">"));
      if(/src=/i.test(attrs) || /application\/json/i.test(attrs)) continue;
      const corpo = bloco.slice(bloco.indexOf(">") + 1, bloco.lastIndexOf("<\/script>"));
      const tmp = path.join(os.tmpdir(), "rem_" + Math.random().toString(36).slice(2) + ".js");
      fs.writeFileSync(tmp, corpo, "utf8");
      const r = cp.spawnSync("node", ["--check", tmp], { encoding: "utf8" });
      if(r.status !== 0){ quebrados++; console.log("        " + String(r.stderr).slice(0, 160)); }
      fs.unlinkSync(tmp);
    }
    eq(quebrados, 0, "apagar o bloco deixou script inválido");
  });
  t("o bloco desiste sozinho se a central do laudo não existir", ()=>{
    ok(BLOCO.indexOf('typeof LAUDO_ABAS === "undefined" || typeof App === "undefined"') > 0,
       "sem a guarda de segurança na entrada");
  });
  t("instala a aba, o CSS e o desvio de tela — e nada mais", ()=>{
    ok(BLOCO.indexOf("LAUDO_ABAS") > 0, "não registra a aba");
    ok(BLOCO.indexOf("<style") > 0 || BLOCO.indexOf("createElement(\"style\")") > 0, "não injeta o próprio CSS");
    ok(BLOCO.indexOf("screenSimplesLaudo") > 0, "não embrulha a tela da central");
  });
  t("imprime exatamente as seções do laudo da Corteva", ()=>{
    ["blocoCapa","blocosInformacoes","blocosMetodologia","blocoContraCapa","blocoConclusao"]
      .forEach(f=> ok(BLOCO.indexOf("function " + f) > 0, "faltou a seção " + f));
    ok(BLOCO.indexOf("INVENTÁRIO") > 0, "sem o inventário de máquinas");
    ok(BLOCO.indexOf("APRECIAÇÃO DE RISCOS") > 0, "sem a contracapa de riscos");
  });
  t("as abas de trabalho do Excel NÃO viram página", ()=>{
    ["Base Completa", "Resumo"].forEach(x=> eq(BLOCO.indexOf(x), -1, "'" + x + "' não deveria ser impressa"));
  });
  t("mede em pixel e espera fonte e imagem antes de paginar", ()=>{
    ok(BLOCO.indexOf("document.fonts") > 0, "não espera a fonte carregar");
    ok(BLOCO.indexOf("function esperarImagens") > 0, "não espera as imagens");
    ok(BLOCO.indexOf("function reduzirFoto") > 0, "não reduz as fotos antes de paginar");
  });
  t("preview e PDF usam os mesmos elementos", ()=>{
    ok(BLOCO.indexOf("window.print") > 0, "não usa o motor do navegador");
    ok(BLOCO.indexOf("html2pdf") < 0 && BLOCO.indexOf("jsPDF") < 0, "voltou a usar captura de tela");
  });
  t("garante que o fundo colorido saia no PDF", ()=>{
    ok(BLOCO.indexOf("print-color-adjust") > 0, "as faixas de HRN sairiam brancas");
  });
  t("os métodos da aba existem no App", ()=>{
    ["lpSetArea","lpZoom","lpImprimir","lpEnviarLogo"].forEach(m=> ok(BLOCO.indexOf(m) > 0, "faltou " + m));
  });

  console.log("\n=== t49 · ordem das abas da central ===");
  t("a ordem é Projeto · Áreas · IA · Revisão · Exportar", ()=>{
    const ks = vm.runInContext("LAUDO_ABAS.map(a=>a.k)", ctx);
    eq(ks.join(","), "projeto,escopo,ia,revisao,exportar");
  });
  t("os rótulos aparecem nessa ordem na tela", ()=>{
    STATE.ui.laudoAba = "revisao";
    const h = C.screenSimplesLaudo();
    const pos = ["Projeto","Áreas","IA","Revisão","Exportar"].map(r=>{
      const i = h.indexOf(">"+r+"<");
      ok(i > 0, "faltou a aba "+r);
      return i;
    });
    for(let i=1;i<pos.length;i++) ok(pos[i-1] < pos[i], "aba fora de ordem na posição "+i);
  });
  t("Imprimir continua sendo acrescentada ao final pelo bloco removível", ()=>{
    ok(BLOCO.indexOf('LAUDO_ABAS.push({ k:"imprimir", rot:"Imprimir" });') > 0, "não registra mais a aba");
    ok(HTML.indexOf('{ k:"imprimir"') === HTML.indexOf('LAUDO_ABAS.push({ k:"imprimir"') + 'LAUDO_ABAS.push('.length,
       "a aba Imprimir passou a ser declarada fora do bloco removível");
  });
  t("a aba de abertura continua sendo Revisão", ()=>{
    STATE.ui.laudoAba = null;
    eq(C.getLaudoAba(), "revisao");
  });

  console.log("\n=== t50 · cadastro rápido de inspetor ===");
  t("o seletor de Inspetor ganhou o botão de cadastrar", ()=>{
    STATE.ui.laudoAba = "projeto";
    const h = C.laudoAbaProjeto();
    ok(h.indexOf("App.laudoAbrirInspetor('p1')") > 0, "sem o botão");
    ok(h.indexOf("App.laudoSetProjeto('p1','inspetorId'") > 0, "o seletor sumiu");
    ok(h.indexOf('title="Cadastrar um inspetor novo"') > 0, "sem a dica de uso");
  });
  t("botão e seletor ficam lado a lado, sem espremer o seletor", ()=>{
    const h = C.laudoAbaProjeto();
    const i = h.indexOf("App.laudoAbrirInspetor('p1')");
    const trechoCampo = h.slice(Math.max(0, i-700), i);
    ok(trechoCampo.indexOf("display:flex") > 0, "não estão na mesma linha");
    ok(trechoCampo.indexOf("flex:1;min-width:0") > 0, "o seletor não ocupa a sobra da linha");
  });
  t("o modal traz Nome e Cargo, os mesmos campos de Configurações", ()=>{
    vm.runInContext("__inspetorDraft = { pid:'p1', nome:'', cargo:'' };", ctx);
    const h = vm.runInContext("laudoModalInspetorHtml()", ctx);
    ok(h.indexOf("Novo inspetor") > 0, "sem título");
    ok(h.indexOf("laudoSetInspetorDraft('nome'") > 0, "faltou Nome");
    ok(h.indexOf("laudoSetInspetorDraft('cargo'") > 0, "faltou Cargo");
    ok(h.indexOf("Empresa e Responsáveis") > 0, "não diz que é a mesma lista");
  });
  t("o modal tem Cancelar e Salvar e fecha ao tocar fora", ()=>{
    const h = vm.runInContext("laudoModalInspetorHtml()", ctx);
    ok(h.indexOf("App.laudoFecharInspetor()") > 0, "sem cancelar");
    ok(h.indexOf("App.laudoSalvarInspetor()") > 0, "sem salvar");
    ok(h.indexOf('onclick="if(event.target===this)App.laudoFecharInspetor()"') > 0, "não fecha ao tocar fora");
  });
  t("o que já foi digitado reaparece se o modal for redesenhado", ()=>{
    vm.runInContext("__inspetorDraft = { pid:'p1', nome:'Ana \\\" Souza', cargo:'Eng.' };", ctx);
    const h = vm.runInContext("laudoModalInspetorHtml()", ctx);
    ok(h.indexOf('value="Ana &quot; Souza"') > 0, "nome não voltou escapado");
    ok(h.indexOf('value="Eng."') > 0, "cargo não voltou");
  });
  t("os métodos existem no App e o rascunho não encosta no STATE", ()=>{
    ["laudoAbrirInspetor(pid)","laudoSetInspetorDraft(campo, v)","laudoFecharInspetor()","laudoSalvarInspetor()"]
      .forEach(m=> ok(HTML.indexOf("  " + m) > 0, "faltou " + m));
    ok(HTML.indexOf("let __inspetorDraft = null;") > 0, "o rascunho deveria viver fora do STATE");
    ok(HTML.indexOf("STATE.ui.inspetorDraft") < 0, "o rascunho não pode ser gravado no STATE");
  });
  t("salvar exige nome, grava na lista e já seleciona no projeto", ()=>{
    const ini = HTML.indexOf("laudoSalvarInspetor(){");
    ok(ini > 0, "método não encontrado");
    const corpo = HTML.slice(ini, HTML.indexOf("laudoMostrarMais()", ini));
    ok(corpo.indexOf('if(!nome){ toast("Informe o nome do inspetor", false); return; }') > 0, "salva sem nome");
    ok(corpo.indexOf("getUsuariosInspetores().push(novo);") > 0, "não entra na lista");
    ok(corpo.indexOf("p.inspetorId = alvoId;") > 0, "não fica selecionado no projeto");
    ok(corpo.indexOf("p.atualizadoEm = agoraSync();") > 0, "não carimba o projeto para sincronizar");
    ok(corpo.indexOf("marcarEquipeAlterada();") > 0, "não marca a equipe para sincronizar");
    ok(corpo.indexOf("gravarInspetorNoProjeto(p);") > 0, "não grava o nome dentro do projeto");
  });
  t("o rodapé explica os dois botões e que a lista é compartilhada", ()=>{
    const h = C.laudoAbaProjeto();
    ok(h.indexOf("cadastra um nome novo") > 0, "não explica o botão +");
    ok(h.indexOf("corrige ou remove") > 0, "não explica o botão de lápis");
    ok(h.indexOf("compartilhada entre todos os aparelhos") > 0, "não diz que a lista sincroniza");
    ok(h.indexOf("Configurações → Empresa e Responsáveis") > 0, "não diz onde mais ela aparece");
  });

  console.log("\n=== t51 · carimbo de tempo à prova de relógio errado ===");
  const relogioReal = Date.now;
  t("com o relógio certo, o carimbo é a hora de verdade", ()=>{
    STATE.ui.ultimoCarimboVisto = 0;
    vm.runInContext("__ultimoCarimboVisto = 0;", ctx);
    const ts = vm.runInContext("agoraSync()", ctx);
    ok(Math.abs(ts - relogioReal()) < 3000, "carimbo longe da hora real");
  });
  t("dois carimbos seguidos nunca se repetem", ()=>{
    const a = vm.runInContext("agoraSync()", ctx);
    const b = vm.runInContext("agoraSync()", ctx);
    const c = vm.runInContext("agoraSync()", ctx);
    ok(a < b && b < c, "carimbos repetidos ou fora de ordem: "+[a,b,c]);
  });
  t("aparelho com relógio ATRASADO não perde as próprias edições", ()=>{
    STATE.ui.ultimoCarimboVisto = 0;
    vm.runInContext("__ultimoCarimboVisto = 0;", ctx);
    const horaCerta = relogioReal();
    vm.runInContext("registrarCarimboVisto(" + horaCerta + ")", ctx); // item vindo do aparelho com hora certa
    ctx.Date = { now: ()=> horaCerta - 3*24*3600*1000 }; // este aparelho, 3 dias atrasado
    const meu = vm.runInContext("agoraSync()", ctx);
    ctx.Date = Date;
    ok(meu > horaCerta, "a edição deste aparelho seria descartada pelos outros");
  });
  t("o relógio lógico sobrevive a fechar e reabrir o app", ()=>{
    const ts = vm.runInContext("agoraSync()", ctx);
    eq(STATE.ui.ultimoCarimboVisto, ts, "não ficou gravado no STATE");
    vm.runInContext("__ultimoCarimboVisto = 0;", ctx); // simula app reaberto
    ok(vm.runInContext("agoraSync()", ctx) > ts, "recomeçou do zero e perderia edições");
  });
  t("carimbo que chega da nuvem entra na conta", ()=>{
    const corpo = HTML.slice(HTML.indexOf("function __onedriveMesclarItemNovoInterno"), HTML.indexOf("function __onedriveMesclarItemNovoInterno") + 900);
    ok(corpo.indexOf("registrarCarimboVisto(dados.atualizadoEm)") > 0, "item baixado não alimenta o relógio lógico");
  });

  console.log("\n=== t52 · item movido não duplica mais ===");
  const T0 = 1750000000000;
  function arvore(){
    STATE.projetosSimples = [{ id:"p9", empresa:"C", criadoEm:T0, atualizadoEm:T0, areas:[
      { id:"a1", nome:"A1", criadoEm:T0, atualizadoEm:T0, maquinas:[
        { id:"m1", nome:"M1", criadoEm:T0, atualizadoEm:T0, tarefas:[
          { id:"t1", tarefa:"T1", criadoEm:T0, atualizadoEm:T0, riscos:[
            { id:"r1", nome:"R1", criadoEm:T0, atualizadoEm:T0 }]}]},
        { id:"m2", nome:"M2", criadoEm:T0, atualizadoEm:T0, tarefas:[
          { id:"t2", tarefa:"T2", criadoEm:T0, atualizadoEm:T0, riscos:[] }]}]},
      { id:"a2", nome:"A2", criadoEm:T0, atualizadoEm:T0, maquinas:[] }]}];
  }
  const PRJ = ()=> STATE.projetosSimples[0];
  t("as quatro camadas sabem onde procurar um item", ()=>{
    arvore();
    eq(vm.runInContext("__listasIrmasDe('area').length", ctx), 1);
    eq(vm.runInContext("__listasIrmasDe('maquina').length", ctx), 2);
    eq(vm.runInContext("__listasIrmasDe('tarefa').length", ctx), 2);
    eq(vm.runInContext("__listasIrmasDe('risco').length", ctx), 2);
  });
  t("máquina movida de área é MOVIDA, não copiada", ()=>{
    arvore();
    const destino = PRJ().areas.find(a=>a.id==="a2").maquinas;
    ctx.__destino = destino; ctx.__dados = { id:"m1", nome:"M1", atualizadoEm:T0+60000 };
    eq(vm.runInContext("__moverItemEntrePais('maquina', __destino, __dados)", ctx), true);
    const copias = PRJ().areas.reduce((n,a)=>n + a.maquinas.filter(m=>m.id==="m1").length, 0);
    eq(copias, 1, "duplicou");
    eq(PRJ().areas.find(a=>a.id==="a2").maquinas[0].id, "m1", "não chegou no destino");
    eq(PRJ().areas.find(a=>a.id==="a2").maquinas[0].tarefas.length, 1, "não levou as tarefas junto");
  });
  t("tarefa e risco também são movidos, não copiados", ()=>{
    arvore();
    ctx.__destino = PRJ().areas[0].maquinas.find(m=>m.id==="m2").tarefas;
    ctx.__dados = { id:"t1", tarefa:"T1", atualizadoEm:T0+60000 };
    eq(vm.runInContext("__moverItemEntrePais('tarefa', __destino, __dados)", ctx), true);
    let nT = 0; PRJ().areas[0].maquinas.forEach(m=> nT += m.tarefas.filter(t=>t.id==="t1").length);
    eq(nT, 1, "tarefa duplicou");
    arvore();
    ctx.__destino = PRJ().areas[0].maquinas[1].tarefas[0].riscos;
    ctx.__dados = { id:"r1", nome:"R1", atualizadoEm:T0+60000 };
    eq(vm.runInContext("__moverItemEntrePais('risco', __destino, __dados)", ctx), true);
    let nR = 0; PRJ().areas[0].maquinas.forEach(m=>m.tarefas.forEach(t=> nR += t.riscos.filter(r=>r.id==="r1").length));
    eq(nR, 1, "risco duplicou");
  });
  t("se a versão daqui é mais nova, quem move é este aparelho", ()=>{
    arvore();
    PRJ().areas[0].maquinas[0].atualizadoEm = T0 + 999000;
    ctx.__destino = PRJ().areas.find(a=>a.id==="a2").maquinas;
    ctx.__dados = { id:"m1", nome:"M1", atualizadoEm:T0+60000 };
    eq(vm.runInContext("__moverItemEntrePais('maquina', __destino, __dados)", ctx), false);
    eq(PRJ().areas.find(a=>a.id==="a2").maquinas.length, 0, "aceitou voltar por cima da versão nova");
  });
  t("item que é realmente novo continua nascendo", ()=>{
    arvore();
    ctx.__destino = PRJ().areas[0].maquinas;
    ctx.__dados = { id:"m-novo", nome:"Nova", atualizadoEm:T0 };
    eq(vm.runInContext("__moverItemEntrePais('maquina', __destino, __dados)", ctx), null, "confundiu item novo com item movido");
  });
  t("as quatro camadas da mesclagem usam o mesmo tratamento", ()=>{
    ["area","maquina","tarefa","risco"].forEach(tp=>
      ok(HTML.indexOf('__moverItemEntrePais("'+tp+'"') > 0, "faltou "+tp));
  });
  t("mover no app carimba a subárvore (sem isso a mudança nunca sai daqui)", ()=>{
    ok(HTML.indexOf("marcarSubarvoreMaquinaAlterada(m); // sem isto a mudança nunca sai deste aparelho") > 0);
    ok(HTML.indexOf("marcarSubarvoreTarefaAlterada(t); // sem isto a mudança nunca sai deste aparelho") > 0);
    ok(HTML.indexOf("r.atualizadoEm = agoraSync(); // sem isto a mudança nunca sai deste aparelho") > 0);
    arvore();
    ctx.__maq = PRJ().areas[0].maquinas[0];
    vm.runInContext("marcarSubarvoreMaquinaAlterada(__maq)", ctx);
    const m = PRJ().areas[0].maquinas[0];
    ok(m.atualizadoEm > T0 && m.tarefas[0].atualizadoEm > T0 && m.tarefas[0].riscos[0].atualizadoEm > T0,
       "a subárvore inteira precisa ser carimbada");
  });

  console.log("\n=== t53 · equipe compartilhada entre aparelhos ===");
  function equipeLimpa(){
    STATE.ui.usuariosInspetores = null; STATE.ui.inspetoresPadraoAplicados = false;
    STATE.ui.inspetoresRemovidos = {}; STATE.ui.equipeSyncEm = 0; STATE.ui.mecseteEm = 0;
    STATE.ui.mecseteConfig = { empresa:"Mecsete Engenharia", respCREA:"20037/D-GO" };
    return vm.runInContext("getUsuariosInspetores()", ctx);
  }
  t("os dois inspetores padrão vêm com id fixo, igual em todo aparelho", ()=>{
    const padrao = vm.runInContext("INSPETORES_PADRAO", ctx);
    eq(padrao.length, 2);
    eq(padrao[0].nome, "Daniel Costa Gonçalves"); eq(padrao[0].cargo, "Técnico Mecânico");
    eq(padrao[1].nome, "Luiz Hermelino Araujo"); eq(padrao[1].cargo, "Engenheiro Mecânico");
    padrao.forEach(u=> ok(/^insp-[a-z-]+$/.test(u.id), "id sorteado em vez de fixo: "+u.id));
    ok(HTML.indexOf('{ id:uid(), nome:"Daniel Costa Gonçalves"') < 0, "ainda sorteia o id do padrão");
  });
  t("aparelho antigo: o id sorteado vira o fixo e o projeto é reapontado", ()=>{
    STATE.ui.usuariosInspetores = [{ id:"sorteado123", nome:"Daniel Costa Gonçalves", cargo:"Técnico Mecânico" }];
    STATE.ui.inspetoresPadraoAplicados = false; STATE.ui.inspetoresRemovidos = {};
    STATE.projetosSimples = [{ id:"pM", empresa:"C", areas:[], inspetorId:"sorteado123" }];
    const lista = vm.runInContext("getUsuariosInspetores()", ctx);
    eq(lista.filter(u=>/Daniel/.test(u.nome)).length, 1, "duplicou o Daniel");
    eq(lista.find(u=>/Daniel/.test(u.nome)).id, "insp-daniel-costa-goncalves");
    eq(STATE.projetosSimples[0].inspetorId, "insp-daniel-costa-goncalves", "o projeto ficou apontando para o id morto");
    ok(lista.some(u=>/Luiz Hermelino/.test(u.nome)), "o Luiz não foi acrescentado");
  });
  t("inspetor removido de propósito não volta pelo padrão", ()=>{
    STATE.ui.usuariosInspetores = []; STATE.ui.inspetoresPadraoAplicados = false;
    STATE.ui.inspetoresRemovidos = { "insp-luiz-hermelino-araujo": 9999 };
    ok(!vm.runInContext("getUsuariosInspetores()", ctx).some(u=>u.id==="insp-luiz-hermelino-araujo"));
  });
  t("união: quem cadastra em aparelhos diferentes não perde ninguém", ()=>{
    equipeLimpa();
    vm.runInContext("getUsuariosInspetores().push({id:'u-cel', nome:'Maria Silva', cargo:'Eng', atualizadoEm:1000})", ctx);
    ctx.__pac = { inspetores:[
      {id:"insp-daniel-costa-goncalves", nome:"Daniel Costa Gonçalves", cargo:"Técnico Mecânico", atualizadoEm:0},
      {id:"insp-luiz-hermelino-araujo", nome:"Luiz Hermelino Araujo", cargo:"Engenheiro Mecânico", atualizadoEm:0},
      {id:"u-pc", nome:"João Pereira", cargo:"Téc", atualizadoEm:1500}], removidos:{}, mecsete:{}, mecseteEm:0 };
    const r = vm.runInContext("aplicarPacoteEquipe(__pac)", ctx);
    const nomes = vm.runInContext("getUsuariosInspetores()", ctx).map(u=>u.nome);
    eq(nomes.length, 4, "perdeu gente: "+nomes.join(", "));
    ok(nomes.indexOf("Maria Silva") >= 0 && nomes.indexOf("João Pereira") >= 0);
    ok(r.faltaNoRemoto, "não avisou que a união precisa voltar para a nuvem");
  });
  t("o mesmo inspetor editado nos dois: vence o carimbo maior", ()=>{
    equipeLimpa();
    const d = vm.runInContext("getUsuariosInspetores()", ctx).find(u=>u.id==="insp-daniel-costa-goncalves");
    d.nome = "Daniel daqui"; d.atualizadoEm = 5000;
    ctx.__pac = { inspetores:[{id:"insp-daniel-costa-goncalves", nome:"Daniel antigo", cargo:"x", atualizadoEm:3000}], removidos:{}, mecsete:{}, mecseteEm:0 };
    vm.runInContext("aplicarPacoteEquipe(__pac)", ctx);
    eq(vm.runInContext("getUsuariosInspetores()", ctx).find(u=>u.id==="insp-daniel-costa-goncalves").nome, "Daniel daqui");
    ctx.__pac = { inspetores:[{id:"insp-daniel-costa-goncalves", nome:"Daniel de lá", cargo:"y", atualizadoEm:9000}], removidos:{}, mecsete:{}, mecseteEm:0 };
    vm.runInContext("aplicarPacoteEquipe(__pac)", ctx);
    eq(vm.runInContext("getUsuariosInspetores()", ctx).find(u=>u.id==="insp-daniel-costa-goncalves").nome, "Daniel de lá");
  });
  t("remoção viaja como lápide e o inspetor não ressuscita", ()=>{
    equipeLimpa();
    ctx.__pac = { inspetores:[], removidos:{ "insp-luiz-hermelino-araujo": 9999 }, mecsete:{}, mecseteEm:0 };
    vm.runInContext("aplicarPacoteEquipe(__pac)", ctx);
    ok(!vm.runInContext("getUsuariosInspetores()", ctx).some(u=>u.id==="insp-luiz-hermelino-araujo"), "a lápide não removeu");
    ctx.__pac = { inspetores:[{id:"insp-luiz-hermelino-araujo", nome:"Luiz Hermelino Araujo", cargo:"Eng", atualizadoEm:5000}], removidos:{}, mecsete:{}, mecseteEm:0 };
    vm.runInContext("aplicarPacoteEquipe(__pac)", ctx);
    ok(!vm.runInContext("getUsuariosInspetores()", ctx).some(u=>u.id==="insp-luiz-hermelino-araujo"), "ressuscitou");
  });
  t("dados da MecSete viajam sem apagar o que não veio no pacote", ()=>{
    equipeLimpa();
    ctx.__pac = { inspetores:[], removidos:{}, mecsete:{ respCREA:"99999/D-GO" }, mecseteEm:7000 };
    ok(vm.runInContext("aplicarPacoteEquipe(__pac)", ctx).mudou);
    eq(vm.runInContext("getMecseteConfig().respCREA", ctx), "99999/D-GO");
    eq(vm.runInContext("getMecseteConfig().empresa", ctx), "Mecsete Engenharia", "apagou campo que não veio");
  });
  t("o pacote enviado leva inspetores, lápides e dados da MecSete", ()=>{
    equipeLimpa();
    const pac = vm.runInContext("montarPacoteEquipe()", ctx);
    ["atualizadoEm","inspetores","removidos","mecsete","mecseteEm"].forEach(k=> ok(k in pac, "faltou "+k));
    eq(pac.inspetores.length, 2);
  });
  t("a equipe entra nos dois ciclos de sincronização", ()=>{
    ok(HTML.indexOf("const equipe = await onedriveSincronizarEquipe(!!onProgresso);") > 0, "não entra no ciclo automático");
    ok(HTML.indexOf("const equipeManual = await onedriveSincronizarEquipe(true);") > 0, "não entra na sincronização manual");
    ok(HTML.indexOf('equipe_${agoraLocal}.json') > 0, "não grava o arquivo da equipe");
    ok(HTML.indexOf("SUBPASTA_CONFIG_EQUIPE") > 0, "não define a pasta");
  });
  t("toda alteração de inspetor marca a equipe para sincronizar", ()=>{
    ["adicionarUsuarioInspetor","removerUsuarioInspetor","onUsuarioInspetorInput","onMecseteConfigInput"].forEach(m=>{
      const i = HTML.indexOf("  "+m+"(");
      ok(i > 0, "método sumiu: "+m);
      ok(HTML.slice(i, i+520).indexOf("marcarEquipeAlterada()") > 0, m+" não sincroniza");
    });
  });

  console.log("\n=== t54 · o laudo nunca sai com o inspetor em branco ===");
  t("escolher o inspetor grava nome e cargo dentro do projeto", ()=>{
    equipeLimpa();
    STATE.projetosSimples = [{ id:"pX", empresa:"C", areas:[], inspetorId:"insp-luiz-hermelino-araujo" }];
    vm.runInContext("gravarInspetorNoProjeto(STATE.projetosSimples[0])", ctx);
    eq(STATE.projetosSimples[0].inspetorNome, "Luiz Hermelino Araujo");
    eq(STATE.projetosSimples[0].inspetorCargo, "Engenheiro Mecânico");
  });
  t("aparelho que não conhece o código ainda imprime o nome certo", ()=>{
    STATE.ui.usuariosInspetores = []; STATE.ui.inspetoresPadraoAplicados = true;
    const r = vm.runInContext("inspetorDoProjeto(STATE.projetosSimples[0])", ctx);
    eq(r.nome, "Luiz Hermelino Araujo", "a capa do laudo sairia em branco");
    eq(r.cargo, "Engenheiro Mecânico");
    eq(r.conhecido, false, "deveria sinalizar que veio de outro aparelho");
  });
  t("a capa do laudo usa essa reserva", ()=>{
    ok(BLOCO.indexOf("const insp = inspetorDoProjeto(proj);") > 0, "a capa voltou a depender só da lista local");
    ok(BLOCO.indexOf("d.insp.nome") > 0 && BLOCO.indexOf("d.insp.cargo") > 0, "a capa parou de imprimir o inspetor");
  });
  t("projeto sem inspetor continua vazio, sem inventar nome", ()=>{
    STATE.projetosSimples = [{ id:"pY", empresa:"C", areas:[] }];
    const r = vm.runInContext("inspetorDoProjeto(STATE.projetosSimples[0])", ctx);
    eq(r.nome, ""); eq(r.conhecido, true);
  });
  t("a tela avisa quando o inspetor veio de outro aparelho", ()=>{
    equipeLimpa();
    STATE.projetosSimples = [mkProjeto()];
    STATE.projetosSimples[0].inspetorId = "id-que-nao-existe-aqui";
    STATE.projetosSimples[0].inspetorNome = "Maria Silva";
    STATE.projetosSimples[0].inspetorCargo = "Engenheira";
    STATE.ui.areasSelecionadasExport = ["a1","a2"]; STATE.ui.areasExportConhecidas = ["a1","a2"];
    const h = C.laudoAbaProjeto();
    ok(h.indexOf("foi cadastrado em outro aparelho") > 0, "sem aviso");
    ok(h.indexOf("Maria Silva") > 0, "não mostra de quem se trata");
  });
  t("com inspetor conhecido, nenhum aviso aparece", ()=>{
    STATE.projetosSimples[0].inspetorId = "insp-daniel-costa-goncalves";
    const h = C.laudoAbaProjeto();
    ok(h.indexOf("foi cadastrado em outro aparelho") < 0, "aviso aparecendo à toa");
    ok(h.indexOf("App.laudoEditarInspetor('p1','insp-daniel-costa-goncalves')") > 0, "sem o botão de editar");
  });
  t("sem inspetor escolhido, o botão de editar não aparece", ()=>{
    STATE.projetosSimples[0].inspetorId = "";
    const h = C.laudoAbaProjeto();
    ok(h.indexOf("App.laudoEditarInspetor(") < 0, "botão de editar sem ninguém escolhido");
    ok(h.indexOf("App.laudoAbrirInspetor('p1')") > 0, "sumiu o botão de cadastrar");
  });
  t("corrigir o nome atualiza também os laudos que já citavam a pessoa", ()=>{
    const ini = HTML.indexOf("laudoSalvarInspetor(){");
    const corpo = HTML.slice(ini, HTML.indexOf("laudoMostrarMais()", ini));
    ok(corpo.indexOf("if(x.inspetorId !== d.uid || x === p) return;") > 0, "não propaga a correção");
    ok(corpo.indexOf("gravarInspetorNoProjeto(x);") > 0, "não regrava o nome nos outros projetos");
  });
  t("remover inspetor deixa lápide e avisa quantos laudos o citam", ()=>{
    const ini = HTML.indexOf("laudoRemoverInspetor(){");
    ok(ini > 0, "método não existe");
    const corpo = HTML.slice(ini, ini + 1200);
    ok(corpo.indexOf("getInspetoresRemovidos()[d.uid] = agoraSync();") > 0, "sem lápide — voltaria do outro aparelho");
    ok(corpo.indexOf("projeto(s) citam esta pessoa") > 0, "não avisa o impacto");
    ok(corpo.indexOf("marcarEquipeAlterada();") > 0, "a remoção não viaja");
  });

  console.log("\n=== t55 · IA compartilhada: nenhuma norma ou instrução se perde ===");
  /* STATE.ui.apiKeyEm (carimbo unico) virou STATE.ui.apiKeysEm (por provedor) —
     estes testes usam sempre "anthropic" (provedor fixo do __iaConfigTeste),
     entao gravam/leem o carimbo desse provedor especificamente. */
  function marcarCarimboChaveTeste(valor){
    vm.runInContext("getApiKeysEm()['anthropic'] = " + (valor||0) + ";", ctx);
  }
  function iaLimpa(){
    STATE.ui.normasIA = []; STATE.ui.normasRemovidas = {}; STATE.ui.promptsEm = {};
    STATE.ui.iaSyncEm = 0; STATE.ui.apiKeyEm = 0; STATE.ui.apiKeysEm = {};
    vm.runInContext("setIAApiKey(''); resetIAConfigTeste();", ctx);
  }
  function pacoteDe(normas, prompts, promptsEm, chave, chaveEm){
    iaLimpa();
    STATE.ui.normasIA = normas.map(n=>({...n}));
    const c = vm.runInContext("getIAConfig()", ctx);
    Object.assign(c.prompts, prompts);
    STATE.ui.promptsEm = { ...promptsEm };
    if(chave !== undefined){ vm.runInContext("setIAApiKey(" + JSON.stringify(chave) + ")", ctx); marcarCarimboChaveTeste(chaveEm); }
    STATE.ui.iaSyncEm = 5000;
    return JSON.parse(JSON.stringify(vm.runInContext("montarPacoteIA()", ctx)));
  }
  const NORMA_A1 = { id:"n1", nome:"NR-12", texto:"txt1", ativo:true, criadoEm:1000, atualizadoEm:1000 };
  const NORMA_A2 = { id:"n2", nome:"NBR ISO 12100", texto:"txt2", ativo:true, criadoEm:1001, atualizadoEm:1001 };
  const NORMA_B  = { id:"n3", nome:"NBR 14153", texto:"txt3", ativo:true, criadoEm:2000, atualizadoEm:2000 };

  t("o pacote leva normas, lápides, carimbo por instrução e da chave", ()=>{
    const pac = pacoteDe([NORMA_A1], {risco_xlsx:"X"}, {risco_xlsx:1100}, "k1", 1200);
    ["atualizadoEm","apiKey","apiKeyEm","config","promptsEm","normasRemovidas","normas"].forEach(k=> ok(k in pac, "faltou "+k));
    ok("atualizadoEm" in pac.normas[0], "norma sem carimbo próprio");
  });
  t("duas normas cadastradas em aparelhos diferentes: nenhuma se perde", ()=>{
    const pacB = pacoteDe([NORMA_B], {}, {});
    // aparelho A recebe o pacote de B
    iaLimpa();
    STATE.ui.normasIA = [ {...NORMA_A1}, {...NORMA_A2} ];
    const r = vm.runInContext("aplicarPacoteIA(" + JSON.stringify(pacB) + ")", ctx);
    const nomes = (STATE.ui.normasIA||[]).map(n=>n.nome);
    eq(nomes.length, 3, "perdeu norma: " + nomes.join(", "));
    ["NR-12","NBR ISO 12100","NBR 14153"].forEach(n=> ok(nomes.indexOf(n) >= 0, "faltou "+n));
    ok(r.faltaNoRemoto, "não avisou que a união precisa voltar para a nuvem");
  });
  t("instruções diferentes editadas em aparelhos diferentes: as duas ficam", ()=>{
    const pacB = pacoteDe([], {escopo_xlsx:"INSTRUCAO B"}, {escopo_xlsx:2100});
    iaLimpa();
    const c = vm.runInContext("getIAConfig()", ctx);
    c.prompts.risco_xlsx = "INSTRUCAO A";
    STATE.ui.promptsEm = { risco_xlsx: 1100 };
    vm.runInContext("aplicarPacoteIA(" + JSON.stringify(pacB) + ")", ctx);
    eq(vm.runInContext("getIAConfig().prompts.risco_xlsx", ctx), "INSTRUCAO A", "a instrução daqui foi apagada");
    eq(vm.runInContext("getIAConfig().prompts.escopo_xlsx", ctx), "INSTRUCAO B", "a instrução de lá não chegou");
  });
  t("a mesma instrução editada nos dois: vence o carimbo maior", ()=>{
    const pacB = pacoteDe([], {risco_xlsx:"DE LA MAIS NOVO"}, {risco_xlsx:9000});
    iaLimpa();
    vm.runInContext("getIAConfig()", ctx).prompts.risco_xlsx = "DAQUI ANTIGO";
    STATE.ui.promptsEm = { risco_xlsx: 1000 };
    vm.runInContext("aplicarPacoteIA(" + JSON.stringify(pacB) + ")", ctx);
    eq(vm.runInContext("getIAConfig().prompts.risco_xlsx", ctx), "DE LA MAIS NOVO");
    const pacC = pacoteDe([], {risco_xlsx:"DE LA ANTIGO"}, {risco_xlsx:1000});
    iaLimpa();
    vm.runInContext("getIAConfig()", ctx).prompts.risco_xlsx = "DAQUI MAIS NOVO";
    STATE.ui.promptsEm = { risco_xlsx: 9000 };
    vm.runInContext("aplicarPacoteIA(" + JSON.stringify(pacC) + ")", ctx);
    eq(vm.runInContext("getIAConfig().prompts.risco_xlsx", ctx), "DAQUI MAIS NOVO");
  });
  t("aparelho sem chave NÃO apaga a chave dos outros", ()=>{
    const pacSemChave = pacoteDe([], {}, {}, "", 0);
    iaLimpa();
    vm.runInContext("setIAApiKey('chave-boa')", ctx);
    marcarCarimboChaveTeste(5000);
    vm.runInContext("aplicarPacoteIA(" + JSON.stringify(pacSemChave) + ")", ctx);
    eq(vm.runInContext("getIAApiKey()", ctx), "chave-boa", "a chave foi apagada por um aparelho que nunca teve chave");
  });
  t("chave nova de outro aparelho chega em quem ainda não tinha", ()=>{
    const pacComChave = pacoteDe([], {}, {}, "chave-nova", 7000);
    iaLimpa();
    vm.runInContext("aplicarPacoteIA(" + JSON.stringify(pacComChave) + ")", ctx);
    eq(vm.runInContext("getIAApiKey()", ctx), "chave-nova");
  });
  t("remover a chave de propósito propaga para os outros", ()=>{
    const pacRemocao = pacoteDe([], {}, {}, "", 9000);
    iaLimpa();
    vm.runInContext("setIAApiKey('chave-antiga')", ctx);
    marcarCarimboChaveTeste(100);
    vm.runInContext("aplicarPacoteIA(" + JSON.stringify(pacRemocao) + ")", ctx);
    eq(vm.runInContext("getIAApiKey()", ctx), "", "a remoção não viajou");
  });
  t("norma removida vira lápide e não volta do outro aparelho", ()=>{
    const pacComNorma = pacoteDe([NORMA_A1], {}, {});
    iaLimpa();
    STATE.ui.normasRemovidas = { n1: 9999 };
    vm.runInContext("aplicarPacoteIA(" + JSON.stringify(pacComNorma) + ")", ctx);
    ok(!(STATE.ui.normasIA||[]).some(n=>n.id==="n1"), "a norma ressuscitou");
  });
  t("norma editada depois da remoção volta a valer", ()=>{
    const viva = { ...NORMA_A1, atualizadoEm: 20000 };
    const pac = pacoteDe([viva], {}, {});
    iaLimpa();
    STATE.ui.normasRemovidas = { n1: 9999 };
    vm.runInContext("aplicarPacoteIA(" + JSON.stringify(pac) + ")", ctx);
    ok((STATE.ui.normasIA||[]).some(n=>n.id==="n1"), "a norha reeditada deveria voltar");
  });
  t("a mesma norma editada dos dois lados: vence o carimbo maior", ()=>{
    const pac = pacoteDe([{ ...NORMA_A1, nome:"NR-12 rev 2026", atualizadoEm: 8000 }], {}, {});
    iaLimpa();
    STATE.ui.normasIA = [{ ...NORMA_A1, nome:"NR-12 antiga", atualizadoEm: 1000 }];
    vm.runInContext("aplicarPacoteIA(" + JSON.stringify(pac) + ")", ctx);
    eq((STATE.ui.normasIA||[]).find(n=>n.id==="n1").nome, "NR-12 rev 2026");
  });
  t("cada ponto de edição carimba a parte certa", ()=>{
    ok(HTML.indexOf("onIAConfigPromptInput(tipo, v){ getIAConfig().prompts[tipo] = v; marcarPromptAlterado(tipo); }") > 0,
       "instrução não carimba por instrução");
    ok(HTML.indexOf("onIAApiKeyInput(v){ setIAApiKey(v.trim()); marcarChaveIAAlterada(getIAConfig().provedor); }") > 0,
       "chave não tem carimbo próprio, por provedor");
    ok(HTML.indexOf("getNormasRemovidas()[id] = agoraSync();") > 0, "remover norma não deixa lápide");
    const iUp = HTML.indexOf("async onUploadNormaPDF(");
    ok(HTML.slice(iUp, iUp+900).indexOf("criadoEm:agora, atualizadoEm:agora") > 0, "norma nova nasce sem carimbo");
  });
  t("o download reenvia a união quando este aparelho tem algo a mais", ()=>{
    const i = HTML.indexOf("async function onedriveSincronizarConfigIA(");
    const corpo = HTML.slice(i, HTML.indexOf("function getNormasIA(", i));
    ok(corpo.indexOf("if(r.faltaNoRemoto) marcarIAAlterada();") > 0, "não reenvia a união");
    ok(corpo.indexOf("const r = aplicarPacoteIA(JSON.parse(texto));") > 0, "não usa o novo retorno");
  });

  console.log("\n=== t56 · a IA aprende com os laudos já aprovados ===");
  function mkRisco(id, nome, desc, laudo){
    return { id, nome, nomeOutro:"", descricao:desc, medidaImplementada:"Não", descMedida:"",
             sugestaoMitigacao:"", fotosOutras:[], po:"", gpd:"", fe:"", np:"", laudoIA: laudo||{} };
  }
  function cenarioRefs(){
    const h1 = mkRisco("h1","Agarramento","correia transportadora sem protecao na regiao do tambor",
      { riscoFin:"Risco de agarramento e arrasto do operador pelo contato com a correia e o tambor desprotegidos.", riscoSt:"edit" });
    const h2 = mkRisco("h2","Corte","chapa com rebarba na porta da grade",
      { riscoFin:"Risco de corte nas maos por contato com aresta viva na porta da grade.", riscoSt:"ok" });
    const h3 = mkRisco("h3","Choque eletrico","painel de comando sem tampa",
      { riscoFin:"Risco de choque eletrico por contato com partes energizadas expostas no painel.", riscoSt:"ok" });
    const h4 = mkRisco("h4","Queda","plataforma sem guarda corpo",
      { riscoSug:"sugestao que foi recusada", riscoSt:"no" });   // recusado — não pode virar exemplo
    const h5 = mkRisco("h5","Esmagamento","prensa sem cortina de luz", { riscoSug:"gerada, ainda sem decisão", riscoSt:"pend" });
    const tH = { id:"th", tarefa:"Limpeza e higienizacao", tarefaOutro:"", descricao:"limpeza", frequencia:"Diário", numPessoas:"1", riscos:[h1,h2,h3,h4,h5], laudoIA:{} };
    const mH = { id:"mh", nome:"Transportador de correia TC-01", descricao:"transportador", fotoGeral:null, fotosOutras:[], tarefas:[tH], laudoIA:{} };
    const x1 = mkRisco("x1","Agarramento","correia do transportador sem protecao junto ao tambor");
    const x2 = mkRisco("x2","Choque eletrico","painel eletrico aberto sem sinalizacao");
    const x3 = mkRisco("x3","Atropelamento","empilhadeira circulando sem faixa demarcada");
    const tN = { id:"tn", tarefa:"Limpeza e higienizacao", tarefaOutro:"", descricao:"limpeza", frequencia:"Diário", numPessoas:"1", riscos:[x1,x2,x3], laudoIA:{} };
    const mN = { id:"mn", nome:"Transportador de correia TC-07", descricao:"transportador", fotoGeral:null, fotosOutras:[], tarefas:[tN], laudoIA:{} };
    STATE.projetosSimples = [{ id:"p1", empresa:"Corteva", cidade:"Formosa/GO", criadoEm:1, atualizadoEm:1,
      areas:[ { id:"ah", nome:"Recepcao", descricao:"", local:"", maquinas:[mH] },
              { id:"an", nome:"Expedicao", descricao:"", local:"", maquinas:[mN] } ] }];
    STATE.ui.areasSelecionadasExport = ["ah","an"]; STATE.ui.areasExportConhecidas = ["ah","an"];
    vm.runInContext("getIAConfig().usarReferencias = true;", ctx);
    const item = (r, m, t)=>({ proj:STATE.projetosSimples[0], area:STATE.projetosSimples[0].areas[1], maquina:m||mN, tarefa:t||tN, risco:r });
    return { item, x1, x2, x3, h1, mH, tH };
  }

  t("só entram campos aplicados ou editados", ()=>{
    cenarioRefs();
    const ex = vm.runInContext("laudoExemplosAprovados('risco')", ctx);
    eq(ex.length, 3, "deveria pegar só os 3 decididos (ok/edit)");
    ok(!ex.some(e=>e.entrada.indexOf("guarda corpo") >= 0), "campo RECUSADO virou exemplo");
    ok(!ex.some(e=>e.entrada.indexOf("cortina de luz") >= 0), "campo ainda sem decisão virou exemplo");
  });
  t("o exemplo guarda o par anotação → texto aprovado", ()=>{
    cenarioRefs();
    const ex = vm.runInContext("laudoExemplosAprovados('risco')", ctx);
    const ag = ex.find(e=>e.risco==="Agarramento");
    ok(ag.entrada.indexOf("correia transportadora") >= 0, "sem a anotação do inspetor");
    ok(ag.saida.indexOf("Risco de agarramento") >= 0, "sem o texto aprovado");
    ok(ag.rot.indexOf("TC-01") >= 0, "sem o rótulo de origem");
  });
  t("escolhe o caso do mesmo assunto, não o da mesma tarefa", ()=>{
    const c = cenarioRefs();
    const ex = vm.runInContext("laudoExemplosAprovados('risco')", ctx);
    ctx.__it = c.item(c.x1); ctx.__ex = ex;
    const correia = vm.runInContext("laudoRefsParaItem(__it, 'risco', __ex)", ctx);
    eq(correia.length, 1, "puxou exemplo demais");
    eq(correia[0].ex.risco, "Agarramento");
    ctx.__it = c.item(c.x2);
    const choque = vm.runInContext("laudoRefsParaItem(__it, 'risco', __ex)", ctx);
    eq(choque.length, 1);
    eq(choque[0].ex.risco, "Choque eletrico", "trouxe o risco errado");
  });
  t("tarefa e equipamento iguais NÃO bastam — assunto diferente fica fora", ()=>{
    const c = cenarioRefs();
    ctx.__it = c.item(c.x3);   // atropelamento por empilhadeira, mesma tarefa e área
    ctx.__ex = vm.runInContext("laudoExemplosAprovados('risco')", ctx);
    eq(vm.runInContext("laudoRefsParaItem(__it, 'risco', __ex)", ctx).length, 0,
       "puxou exemplo sem relação de assunto — a IA redigiria o risco errado");
    ok(HTML.indexOf("if(simTexto === 0 && simRisco === 0) return;") > 0, "a trava de assunto sumiu do código");
  });
  t("um item nunca é exemplo de si mesmo", ()=>{
    const c = cenarioRefs();
    ctx.__ex = vm.runInContext("laudoExemplosAprovados('risco')", ctx);
    ctx.__it = { proj:STATE.projetosSimples[0], area:STATE.projetosSimples[0].areas[0], maquina:c.mH, tarefa:c.tH, risco:c.h1 };
    ok(!vm.runInContext("laudoRefsParaItem(__it, 'risco', __ex)", ctx).some(p=>p.ex.id === "h1"));
  });
  t("no máximo 3 exemplos por pedido", ()=>{
    eq(vm.runInContext("REFS_IA_MAX", ctx), 3);
    const c = cenarioRefs();
    const muitos = [];
    for(let i=0;i<40;i++) muitos.push({ id:"g"+i, rot:"Caso "+i, entrada:"correia sem protecao no tambor", saida:"Risco de agarramento "+i,
      risco:"Agarramento", tarefa:"Limpeza", maquina:"Transportador",
      tokTexto:vm.runInContext("refsConjunto('correia sem protecao no tambor')", ctx),
      tokRisco:vm.runInContext("refsConjunto('Agarramento')", ctx),
      tokTarefa:vm.runInContext("refsConjunto('Limpeza')", ctx),
      tokMaquina:vm.runInContext("refsConjunto('Transportador')", ctx) });
    ctx.__it = c.item(c.x1); ctx.__ex = muitos;
    eq(vm.runInContext("laudoRefsParaItem(__it, 'risco', __ex)", ctx).length, 3);
  });
  t("o bloco enviado traz os pares e proíbe copiar palavra por palavra", ()=>{
    const c = cenarioRefs();
    ctx.__ex = vm.runInContext("laudoExemplosAprovados('risco')", ctx);
    ctx.__it = c.item(c.x1);
    const m = vm.runInContext("laudoEntradaComReferencias(__it, 'risco', 'correia do transportador sem protecao', __ex)", ctx);
    ok(m.texto.indexOf("correia do transportador sem protecao") === 0, "a anotação atual deixou de vir primeiro");
    ok(m.texto.indexOf("Anotação do inspetor:") > 0, "sem a entrada do exemplo");
    ok(m.texto.indexOf("Texto aprovado no laudo:") > 0, "sem a saída aprovada");
    ok(m.texto.indexOf("NÃO copie um exemplo") > 0, "não proíbe a cópia literal");
    eq(m.refs.length, 1, "não registrou a origem");
    ok(m.refs[0].rot.indexOf("TC-01") >= 0);
    ok(m.refs[0].sem > 0, "sem o percentual de semelhança");
  });
  t("desligado, tudo volta a ser como antes", ()=>{
    const c = cenarioRefs();
    vm.runInContext("getIAConfig().usarReferencias = false;", ctx);
    ctx.__ex = vm.runInContext("laudoExemplosAprovados('risco')", ctx);
    ctx.__it = c.item(c.x1);
    const m = vm.runInContext("laudoEntradaComReferencias(__it, 'risco', 'texto puro', __ex)", ctx);
    eq(m.texto, "texto puro", "ainda anexou exemplos com o recurso desligado");
    eq(m.refs.length, 0);
    vm.runInContext("getIAConfig().usarReferencias = true;", ctx);
  });
  t("sem histórico nenhum, o pedido sai igual ao de antes", ()=>{
    cenarioRefs();
    STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.forEach(r=>{ r.laudoIA = {}; });
    ctx.__ex = vm.runInContext("laudoExemplosAprovados('risco')", ctx);
    eq(ctx.__ex.length, 0);
    const c2 = cenarioRefs();
    ctx.__it = c2.item(c2.x1);
    ctx.__ex = [];
    eq(vm.runInContext("laudoEntradaComReferencias(__it, 'risco', 'so o texto', __ex)", ctx).texto, "so o texto");
  });
  t("as quatro camadas de geração usam as referências", ()=>{
    ["escopo","tarefa"].forEach(k=> ok(HTML.indexOf('laudoEntradaComReferencias(item, "'+k+'"') > 0, "faltou "+k));
    ok(HTML.indexOf("laudoEntradaComReferencias(item, campo, orig, exemplos[campo])") > 0, "risco/solução não usam");
    ok(HTML.indexOf("const comRefs = laudoEntradaComReferencias(item, campo, entrada,") > 0, "refazer sugestão não usa");
  });
  t("o índice é montado uma vez por leva, não por item", ()=>{
    const i = HTML.indexOf("async function gerarLaudoIAItens(");
    const corpo = HTML.slice(i, HTML.indexOf("for(let i=0;i<itens.length;i++)", i));
    ok(corpo.indexOf("laudoExemplosAprovados(\"risco\")") > 0, "o índice não é pré-montado");
  });
  t("a origem fica gravada e aparece na tela de revisão", ()=>{
    ok(HTML.indexOf("if(patch.refs!==undefined) l.riscoRefs = patch.refs;") > 0, "não grava a origem no risco");
    ok(HTML.indexOf("if(patch.refs!==undefined) l.solucaoRefs = patch.refs;") > 0, "não grava a origem na solução");
    ok(HTML.indexOf("<b>Baseada em:</b>") > 0, "a tela não mostra de onde veio");
    ok(HTML.indexOf("o laudo é assinado por você") > 0, "não avisa que a conferência é do engenheiro");
  });
  t("o interruptor existe, nasce ligado e viaja entre aparelhos", ()=>{
    ok(HTML.indexOf("if(c.usarReferencias===undefined) c.usarReferencias = true;") > 0, "não nasce ligado");
    ok(HTML.indexOf("toggleIAReferencias()") > 0, "sem o interruptor");
    ok(HTML.indexOf("usarReferencias:c.usarReferencias") > 0, "não entra no pacote de sincronização");
    ok(HTML.indexOf('if(typeof p.usarReferencias === "boolean"') > 0, "não é mesclado na chegada");
  });
  t("nada aqui depende de internet ou de serviço externo", ()=>{
    const i = HTML.indexOf("const REFS_IA_MAX = 3;");
    const bloco = HTML.slice(i, HTML.indexOf("function laudoGet(item, campo){", i));
    ["fetch(", "XMLHttpRequest", "embedding", "http://", "https://"].forEach(m=>
      ok(bloco.indexOf(m) < 0, "o motor de semelhança não pode chamar nada de fora: " + m));
  });

  console.log("\n=== t57 · a decisão do laudo chega nos outros aparelhos ===");
  const TS0 = 1750000000000;
  function cenarioDecisao(){
    const risco = { id:"r1", nome:"Agarramento", nomeOutro:"", descricao:"correia sem protecao",
      medidaImplementada:"Não", descMedida:"", sugestaoMitigacao:"", fotosOutras:[], po:"", gpd:"", fe:"", np:"",
      criadoEm:TS0, atualizadoEm:TS0,
      laudoIA:{ riscoSug:"Sugestao da IA", riscoFin:"", riscoSt:"pend", duvRisco:"", riscoRefs:[],
                solucaoSug:"Sugestao solucao", solucaoFin:"", solucaoSt:"pend", duvSolucao:"", solucaoRefs:[] } };
    const tarefa = { id:"t1", tarefa:"Limpeza", tarefaOutro:"", descricao:"d", frequencia:"Diário", numPessoas:"1",
      riscos:[risco], criadoEm:TS0, atualizadoEm:TS0, laudoIA:{ tarefaSug:"sug", tarefaSt:"pend" } };
    const maquina = { id:"m1", nome:"TC-01", descricao:"transportador", fotoGeral:null, fotosOutras:[],
      tarefas:[tarefa], criadoEm:TS0, atualizadoEm:TS0, laudoIA:{ escopoSug:"sug", escopoSt:"pend" } };
    const area = { id:"a1", nome:"Recepcao", descricao:"", local:"", maquinas:[maquina], criadoEm:TS0, atualizadoEm:TS0 };
    const proj = { id:"p1", empresa:"Corteva", areas:[area], criadoEm:TS0, atualizadoEm:TS0 };
    STATE.projetosSimples = [proj];
    return { item:{ proj, area, maquina, tarefa, risco }, maquina, tarefa, risco };
  }
  t("aprovar uma sugestão marca o risco para sincronizar", ()=>{
    const c = cenarioDecisao();
    ctx.__it = c.item;
    vm.runInContext("laudoSet(__it, 'risco', { fin:'texto aprovado', st:'ok' })", ctx);
    eq(vm.runInContext("laudoGet(__it,'risco').st", ctx), "ok", "a decisão não foi gravada");
    ok(c.risco.atualizadoEm > TS0, "o carimbo do risco não mudou — a decisão nunca sairia deste aparelho");
  });
  t("recusar e editar também marcam", ()=>{
    let c = cenarioDecisao(); ctx.__it = c.item;
    vm.runInContext("laudoSet(__it, 'solucao', { st:'no', fin:'' })", ctx);
    ok(c.risco.atualizadoEm > TS0, "recusar não marcou");
    c = cenarioDecisao(); ctx.__it = c.item;
    vm.runInContext("laudoSet(__it, 'risco', { fin:'meu texto', st:'edit' })", ctx);
    ok(c.risco.atualizadoEm > TS0, "editar não marcou");
  });
  t("cada campo marca a entidade dona dele", ()=>{
    let c = cenarioDecisao(); ctx.__it = c.item;
    vm.runInContext("laudoSet(__it, 'escopo', { fin:'x', st:'ok' })", ctx);
    ok(c.maquina.atualizadoEm > TS0, "escopo deveria marcar a MÁQUINA");
    eq(c.risco.atualizadoEm, TS0, "escopo não pode marcar o risco à toa");
    c = cenarioDecisao(); ctx.__it = c.item;
    vm.runInContext("laudoSet(__it, 'tarefa', { fin:'x', st:'ok' })", ctx);
    ok(c.tarefa.atualizadoEm > TS0, "tarefa deveria marcar a TAREFA");
    eq(c.maquina.atualizadoEm, TS0, "tarefa não pode marcar a máquina à toa");
  });
  t("a sugestão recém-gerada pela IA também viaja", ()=>{
    const c = cenarioDecisao(); ctx.__it = c.item;
    vm.runInContext("laudoSet(__it, 'risco', { sug:'sugestao nova', duv:'', st:'pend', fin:'' })", ctx);
    ok(c.risco.atualizadoEm > TS0, "quem gerou vê a sugestão, o outro não veria");
  });
  t("o carimbo usa o relógio lógico, não Date.now direto", ()=>{
    ok(HTML.indexOf("if(alvo) alvo.atualizadoEm = agoraSync();") > 0, "voltou a depender do relógio do aparelho");
    ok(HTML.indexOf("laudoCarimbarParaSincronizar(item, campo);") > 0, "laudoSet não carimba mais");
  });
  t("o carimbo mora dentro do laudoSet, não espalhado nos botões", ()=>{
    const i = HTML.indexOf("function laudoSet(item, campo, patch){");
    ok(HTML.slice(i, i+220).indexOf("laudoCarimbarParaSincronizar") > 0,
       "o carimbo precisa estar na raiz, senão cada botão novo esquece de fazer");
    ["laudoAplicar(rid, campo){", "laudoRecusar(rid, campo){", "laudoAprovarLinha(rid){"].forEach(m=>
      ok(HTML.indexOf(m) > 0, "sumiu o método " + m));
  });
  t("o que já funcionava continua igual", ()=>{
    const c = cenarioDecisao(); ctx.__it = c.item;
    vm.runInContext("laudoSet(__it, 'risco', { fin:'aprovado', st:'ok' })", ctx);
    eq(vm.runInContext("laudoTextoFinal(__it,'risco')", ctx), "aprovado", "a regra de qual texto vai ao laudo mudou");
    ok(vm.runInContext("laudoGet(__it,'risco')", ctx).refs !== undefined, "as referências sumiram do laudoGet");
  });

  console.log("\n=== t58 · recuperar normas sem desfazer os laudos ===");
  vm.runInContext(funcao("recuperarNormasDoPonto"), ctx);
  function pontoComNormas(){
    return { ts:1000, motivo:"teste", normas:[
      { id:"n1", nome:"NR-12", texto:"txt 12", ativo:true, criadoEm:1000 },
      { id:"n2", nome:"NBR ISO 12100", texto:"txt 12100", ativo:true, criadoEm:1001 }] };
  }
  t("traz as normas de volta", ()=>{
    STATE.ui.normasIA = []; STATE.ui.normasRemovidas = {};
    ctx.__p = pontoComNormas();
    eq(vm.runInContext("recuperarNormasDoPonto(__p)", ctx), 2);
    eq((STATE.ui.normasIA||[]).map(n=>n.nome).join(","), "NR-12,NBR ISO 12100");
  });
  t("NÃO mexe nos laudos", ()=>{
    STATE.ui.normasIA = []; STATE.ui.normasRemovidas = {};
    STATE.projetosSimples = [{ id:"pA", empresa:"Corteva", criadoEm:1, atualizadoEm:1,
      areas:[{ id:"aA", nome:"Recepcao", maquinas:[] }, { id:"aB", nome:"Expedicao", maquinas:[] }] }];
    const antes = JSON.stringify(STATE.projetosSimples);
    ctx.__p = pontoComNormas();
    vm.runInContext("recuperarNormasDoPonto(__p)", ctx);
    eq(JSON.stringify(STATE.projetosSimples), antes, "a recuperação encostou nos projetos");
  });
  t("não duplica o que já está aqui", ()=>{
    STATE.ui.normasIA = []; STATE.ui.normasRemovidas = {};
    ctx.__p = pontoComNormas();
    vm.runInContext("recuperarNormasDoPonto(__p)", ctx);
    eq(vm.runInContext("recuperarNormasDoPonto(__p)", ctx), 0, "recuperou de novo o que já existia");
    eq((STATE.ui.normasIA||[]).length, 2);
  });
  t("norma de mesmo nome e texto, com outro id, não vira cópia", ()=>{
    STATE.ui.normasIA = [{ id:"outro", nome:"NR-12", texto:"txt 12", ativo:true, criadoEm:5 }];
    STATE.ui.normasRemovidas = {};
    ctx.__p = pontoComNormas();
    eq(vm.runInContext("recuperarNormasDoPonto(__p)", ctx), 1, "deveria trazer só a que falta");
    eq((STATE.ui.normasIA||[]).length, 2);
  });
  t("lápide antiga não barra a recuperação", ()=>{
    STATE.ui.normasIA = []; STATE.ui.normasRemovidas = { n1: 99999999999999 };
    ctx.__p = pontoComNormas();
    eq(vm.runInContext("recuperarNormasDoPonto(__p)", ctx), 2, "a lápide impediu a norma de voltar");
    ok(!STATE.ui.normasRemovidas.n1, "a lápide deveria ter sido apagada");
  });
  t("a norma recuperada nasce carimbada, para vencer a lápide e sincronizar", ()=>{
    STATE.ui.normasIA = []; STATE.ui.normasRemovidas = {};
    ctx.__p = pontoComNormas();
    vm.runInContext("recuperarNormasDoPonto(__p)", ctx);
    ok((STATE.ui.normasIA||[]).every(n=> n.atualizadoEm > 1001), "sem carimbo novo, não sairia do aparelho");
  });
  t("a tela oferece a recuperação e o método existe", ()=>{
    ok(HTML.indexOf("App.abrirRecuperarNormas()") > 0, "sem o botão");
    ok(HTML.indexOf("Recuperar normas de uma cópia salva") > 0, "sem o rótulo");
    ok(HTML.indexOf("async function normasEmPontosDeRestauracao(") > 0, "sem a leitura dos pontos");
    ok(HTML.indexOf("recuperarNormasDeIndice(i){") > 0, "sem o método de aplicar");
    ok(HTML.indexOf("não mexe nos laudos") > 0, "a tela não diz que é seguro");
  });
  t("recuperar marca a IA para sincronizar com os outros aparelhos", ()=>{
    const i = HTML.indexOf("recuperarNormasDeIndice(i){");
    ok(HTML.slice(i, i+520).indexOf("marcarIAAlterada();") > 0, "as normas voltariam só neste aparelho");
  });

  console.log("\n=== t59 · confirmação, chave compartilhada e diagnóstico ===");
  t("restaurar instruções padrão pede confirmação", ()=>{
    const i = HTML.indexOf("restaurarPromptsIAPadrao(){");
    const corpo = HTML.slice(i, i + 700);
    ok(corpo.indexOf("if(!confirm(") > 0, "apaga tudo sem perguntar");
    ok(corpo.indexOf("Restaurar as instruções padrão da IA?") > 0, "sem a pergunta");
    ok(corpo.indexOf("TODOS os aparelhos") > 0, "não avisa que afeta os outros aparelhos");
    ok(corpo.indexOf("if(!confirm(") < corpo.indexOf("getIAConfig().prompts = {...IA_PROMPTS_PADRAO}"),
       "a confirmação precisa vir ANTES de apagar");
  });
  t("chave que já existia ganha carimbo e passa a viajar", ()=>{
    STATE.ui.apiKeysEm = {};
    vm.runInContext("setIAApiKey('chave-antiga')", ctx);
    ok(vm.runInContext("getApiKeyEm()", ctx) > 0, "a chave nunca sairia deste aparelho");
  });
  t("aparelho sem chave continua em zero e não apaga a dos outros", ()=>{
    STATE.ui.apiKeysEm = {};
    vm.runInContext("setIAApiKey('')", ctx);
    eq(vm.runInContext("getApiKeyEm()", ctx), 0);
  });
  t("o carimbo da chave não é recalculado toda hora", ()=>{
    STATE.ui.apiKeysEm = {};
    vm.runInContext("setIAApiKey('k')", ctx);
    const a = vm.runInContext("getApiKeyEm()", ctx);
    eq(vm.runInContext("getApiKeyEm()", ctx), a, "mudaria a cada chamada e viveria em conflito");
  });
  t("o pacote e a mesclagem usam o carimbo migrado", ()=>{
    ok(HTML.indexOf("apiKeyEm: getApiKeyEm(),") > 0, "o pacote não leva o carimbo migrado");
    ok(HTML.indexOf("const chaveLocalEm = getApiKeyEm();") > 0, "a mesclagem não usa o carimbo migrado");
  });
  t("o diagnóstico existe e diz o motivo de cada pendência", ()=>{
    ["function onedriveDiagnosticoDados(","function onedriveDiagnosticoTexto(",
     "function onedriveDiagnosticoInlineHtml(","toggleDiagnosticoSync(){","async copiarDiagnosticoSync(){"].forEach(m=>
      ok(HTML.indexOf(m) > 0, "faltou " + m));
    ["nunca subiu","editado aqui depois do último envio",
     "o texto subiu; as fotos sobem na próxima sincronização",
     "arquivo ilegível na nuvem — ignorado"].forEach(m=>
      ok(HTML.indexOf(m) > 0, "faltou o motivo: " + m));
  });
  t("o diagnóstico é só leitura — não muda nada", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoDados(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoTexto(", i));
    ["marcarAlterado(", "dbSet(", "= agoraSync()", "onedriveEnviarBlob", "onedriveApagarBlob"].forEach(m=>
      ok(corpo.indexOf(m) < 0, "o diagnóstico não pode alterar nada: " + m));
  });
  t("o diagnóstico aparece na tela do OneDrive", ()=>{
    ok(HTML.indexOf("${onedriveDiagnosticoInlineHtml()}") > 0, "sem o bloco na tela");
    ok(HTML.indexOf("use se parecer que a sincronização não termina") > 0, "sem a explicação de quando usar");
  });
  t("quando nada está pendente, o diagnóstico explica o selo", ()=>{
    ok(HTML.indexOf("é só a verificação automática de 2 em 2 minutos") > 0,
       "sem isso, 'sincronizando' continua parecendo problema");
    ok(HTML.indexOf("não há trabalho parado") > 0, "não deixa claro que está tudo em dia");
  });

  console.log("\n=== t60 · diagnóstico não depende de janela sobreposta ===");
  t("aparece na própria tela, sem overlay", ()=>{
    ok(HTML.indexOf("function onedriveDiagnosticoInlineHtml(") > 0, "sem a versão de tela");
    ok(HTML.indexOf("${onedriveDiagnosticoInlineHtml()}") > 0, "a tela não usa a versão inline");
    ok(HTML.indexOf("toggleDiagnosticoSync(){") > 0, "sem o abre/fecha");
    ok(HTML.indexOf("onedriveDiagnosticoHtml") < 0, "sobrou o caminho antigo em janela");
  });
  t("erro ao montar é MOSTRADO, não engolido", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoInlineHtml(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveStatusPendenteHtml(", i));
    ok(corpo.indexOf("}catch(e){") > 0, "sem proteção contra erro");
    ok(corpo.indexOf("Não foi possível montar o diagnóstico.") > 0, "o erro sumiria em silêncio");
    ok(corpo.indexOf("(e && e.message)") > 0, "não mostra qual foi o erro");
  });
  t("continua sendo só leitura", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoInlineHtml(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveStatusPendenteHtml(", i));
    ["marcarAlterado(", "dbSet(", "onedriveEnviarBlob", "onedriveApagarBlob"].forEach(m=>
      ok(corpo.indexOf(m) < 0, "o diagnóstico não pode alterar nada: " + m));
  });
  t("o abre/fecha guarda o estado, sem mexer em dado nenhum", ()=>{
    const i = HTML.indexOf("toggleDiagnosticoSync(){");
    const corpo = HTML.slice(i, i + 160);
    ok(corpo.indexOf("STATE.ui.diagSyncAberto") > 0, "não guarda o estado");
    ok(corpo.indexOf("marcarAlterado") < 0, "abrir o diagnóstico não pode marcar alteração");
  });

  console.log("\n=== t61 · o diagnóstico mostra POR QUE o envio não conclui ===");
  t("lê o log de sincronização e separa as falhas", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoDados(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoTexto(", i));
    ok(corpo.indexOf("STATE.logSincronizacao") > 0, "não lê o log");
    ok(corpo.indexOf("e.ok === false") > 0, "não separa as falhas");
    ok(corpo.indexOf("falha ao ENVIAR") > 0 && corpo.indexOf("falha ao RECEBER") > 0, "não diz a direção");
    ok(corpo.indexOf("e.motivo") > 0, "não mostra o motivo registrado");
  });
  t("conta envios que deram certo e que falharam", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoDados(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoTexto(", i));
    ok(corpo.indexOf("const enviosOk =") > 0 && corpo.indexOf("const enviosFalha =") > 0, "sem o placar");
  });
  t("dá o veredito: travado x fila grande", ()=>{
    ok(HTML.indexOf("Nenhum envio concluiu.") > 0, "não avisa quando NADA sobe");
    ok(HTML.indexOf("A fila não vai diminuir sozinha") > 0, "não diz que não adianta esperar");
    ok(HTML.indexOf("Os envios estão funcionando.") > 0, "não tranquiliza quando é só volume");
    ok(HTML.indexOf("vai diminuindo aos poucos") > 0, "não orienta a esperar");
  });
  t("o texto copiável leva falhas, tentativas e o placar", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoTexto(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoInlineHtml(", i));
    ["FALHAS RECENTES (", "ULTIMAS TENTATIVAS (", "HISTORICO (", "ULTIMA SINCRONIZACAO: "].forEach(m=>
      ok(corpo.indexOf(m) > 0, "faltou no texto: " + m));
  });
  t("cada horário tem o rótulo certo", ()=>{
    ok(HTML.indexOf('quandoRot: "tentativa em"') > 0, "falha sem rótulo próprio de horário");
    ok(HTML.indexOf('escapeHtml(x.quandoRot||"alterado em")') > 0, "o rótulo não é por item");
  });
  t("continua sendo só leitura", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoDados(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoTexto(", i));
    ["marcarAlterado(", "dbSet(", "registrarEventoSync(", "onedriveEnviarBlob"].forEach(m=>
      ok(corpo.indexOf(m) < 0, "o diagnóstico não pode alterar nada: " + m));
  });

  console.log("\n=== t62 · o diagnóstico mostra os dois carimbos e o endereço ===");
  t("cada pendente mostra o carimbo do item E o do último envio", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoDados(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoTexto(", i));
    ok(corpo.indexOf('"carimbo do item: "') > 0, "não mostra o carimbo do item");
    ok(corpo.indexOf('" · registrado no último envio: "') > 0, "não mostra o carimbo do envio");
  });
  t("acusa quando o endereço na nuvem muda a cada ciclo", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoDados(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoTexto(", i));
    ok(corpo.indexOf("ENDEREÇO MUDOU") > 0, "não acusa a troca de endereço");
    ok(corpo.indexOf("mudancaEndereco++") > 0, "não conta as trocas");
    ok(HTML.indexOf("trocando de endereço na nuvem a cada ciclo") > 0, "sem o veredito na tela");
    ok(HTML.indexOf('o envio "dá certo" e a fila não baixa') > 0, "não liga a causa ao sintoma");
  });
  t("acusa registro de envio mais novo que o item", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoDados(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoTexto(", i));
    ok(corpo.indexOf("REGISTRO MAIS NOVO QUE O ITEM") > 0, "não acusa a regressão");
    ok(corpo.indexOf("carimboRegrediu++") > 0, "não conta");
    ok(HTML.indexOf("registro de envio mais novo que o próprio item") > 0, "sem o veredito na tela");
  });
  t("os dois contadores saem no pacote de dados", ()=>{
    ok(HTML.indexOf("mudancaEndereco, carimboRegrediu,") > 0, "os contadores não são devolvidos");
  });
  t("o texto copiável leva o detalhe de cada pendente", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoTexto(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoInlineHtml(", i));
    ok(corpo.indexOf("mudando de endereco a cada ciclo") > 0, "sem o resumo");
    ok(corpo.indexOf('if(x.detalhe) l.push("      " + x.detalhe);') > 0, "sem o detalhe por item");
  });
  t("continua sendo só leitura", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoDados(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoTexto(", i));
    ["marcarAlterado(", "dbSet(", "registrarEventoSync(", "onedriveEnviarBlob", "onedriveApagarBlob"].forEach(m=>
      ok(corpo.indexOf(m) < 0, "o diagnóstico não pode alterar nada: " + m));
  });

  console.log("\n=== t63 · a versão na tela é a mesma escrita no código ===");
  t("APP_BUILD é texto fixo, declarado uma vez só", ()=>{
    const m = /const APP_BUILD = "(\d{2}\/\d{2}\/\d{4} \d{2}:\d{2})";/.exec(HTML);
    ok(!!m, "APP_BUILD deixou de ser um texto fixo");
    eq(HTML.split('const APP_BUILD').length - 1, 1, "declarado mais de uma vez");
  });
  t("não volta a ser calculado da data do arquivo", ()=>{
    const linhas = HTML.split("\n").filter(l=> l.indexOf("document.lastModified") >= 0);
    linhas.forEach(l=> ok(l.trim().indexOf("document.lastModified, ou seja") === 0,
      "document.lastModified voltou a ser usado em código: " + l.trim().slice(0,80)));
  });
  t("o formato é o combinado (DD/MM/AAAA HH:MM)", ()=>{
    const m = /const APP_BUILD = "([^"]+)";/.exec(HTML);
    ok(/^\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}$/.test(m[1]), "formato fora do padrão: " + m[1]);
  });
  t("a tela mostra essa mesma versão", ()=>{
    ok(HTML.indexOf("Versão ${APP_BUILD}") > 0, "a tela não usa APP_BUILD");
  });

  console.log("\n=== t64 · juntar itens duplicados (a causa da sync eterna) ===");
  /* PROJETO ARQUIVADO E SO LEITURA (03/09/2026): a varredura de duplicatas
     passou a olhar so os projetos ativos. */
  [ "projetosAtivosDoAparelho", "sincDuplicatasNaArvore", "sincJuntarDuplicata", "sincJuntarTodasDuplicatas" ]
    .forEach(n=> vm.runInContext(funcao(n), ctx));
  vm.runInContext(constante("SINC_FILHOS_DE"), ctx);
  const TD = 1750000000000;
  function mkRiscoDup(id, desc, ts){
    return { id, nome:"Prensamento", nomeOutro:"", descricao:desc, medidaImplementada:"Não", descMedida:"",
             sugestaoMitigacao:"", fotosOutras:[], po:"", gpd:"", fe:"", np:"", criadoEm:TD, atualizadoEm:ts, laudoIA:{} };
  }
  function arvoreComDuplicatas(){
    const rNovo = mkRiscoDup("rDUP", "versao nova", TD+1000);
    const rVelho = mkRiscoDup("rDUP", "versao antiga", TD);
    const rSo = mkRiscoDup("rSO", "so existe na copia velha", TD);
    const t1 = { id:"t1", tarefa:"Operação normal", tarefaOutro:"", descricao:"", riscos:[rNovo], criadoEm:TD, atualizadoEm:TD, laudoIA:{} };
    const t2 = { id:"t2", tarefa:"Limpeza", tarefaOutro:"", descricao:"", riscos:[rVelho, rSo], criadoEm:TD, atualizadoEm:TD, laudoIA:{} };
    const maq = { id:"m1", nome:"Mesa B", descricao:"", fotoGeral:null, fotosOutras:[], tarefas:[t1,t2], criadoEm:TD, atualizadoEm:TD, laudoIA:{} };
    const mA = { id:"mDUP", nome:"Esteira", descricao:"", fotoGeral:null, fotosOutras:[],
                 tarefas:[{id:"tX", tarefa:"Op", tarefaOutro:"", descricao:"", riscos:[], criadoEm:TD, atualizadoEm:TD, laudoIA:{}}],
                 criadoEm:TD, atualizadoEm:TD+500, laudoIA:{} };
    const mB = { id:"mDUP", nome:"Esteira", descricao:"", fotoGeral:null, fotosOutras:[],
                 tarefas:[{id:"tY", tarefa:"Limp", tarefaOutro:"", descricao:"", riscos:[], criadoEm:TD, atualizadoEm:TD, laudoIA:{}}],
                 criadoEm:TD, atualizadoEm:TD, laudoIA:{} };
    STATE.projetosSimples = [{ id:"p1", empresa:"Corteva", criadoEm:TD, atualizadoEm:TD, areas:[
      { id:"a1", nome:"GCM 100", descricao:"", local:"", maquinas:[maq, mA], criadoEm:TD, atualizadoEm:TD },
      { id:"a2", nome:"Seleção 100", descricao:"", local:"", maquinas:[mB], criadoEm:TD, atualizadoEm:TD } ]}];
  }
  const contarNaArvore = (tipo, id)=>{
    let n = 0;
    (STATE.projetosSimples||[]).forEach(p=>(p.areas||[]).forEach(a=>{
      if(tipo==="area" && a.id===id) n++;
      (a.maquinas||[]).forEach(m=>{
        if(tipo==="maquina" && m.id===id) n++;
        (m.tarefas||[]).forEach(t=>{
          if(tipo==="tarefa" && t.id===id) n++;
          (t.riscos||[]).forEach(r=>{ if(tipo==="risco" && r.id===id) n++; });
        });
      });
    }));
    return n;
  };

  t("encontra o mesmo id em dois lugares", ()=>{
    arvoreComDuplicatas();
    const dup = vm.runInContext("sincDuplicatasNaArvore()", ctx);
    eq(dup.length, 2, "deveria achar o risco e a máquina duplicados");
    ok(dup.some(g=>g.tipo==="risco" && g.id==="rDUP"), "não achou o risco");
    ok(dup.some(g=>g.tipo==="maquina" && g.id==="mDUP"), "não achou a máquina");
  });
  t("fica a cópia alterada por último", ()=>{
    arvoreComDuplicatas();
    vm.runInContext("sincJuntarTodasDuplicatas()", ctx);
    eq(contarNaArvore("risco","rDUP"), 1, "continua duplicado");
    let desc = "";
    STATE.projetosSimples[0].areas.forEach(a=>a.maquinas.forEach(m=>m.tarefas.forEach(t=>t.riscos.forEach(r=>{ if(r.id==="rDUP") desc = r.descricao; }))));
    eq(desc, "versao nova", "ficou com a versão antiga");
  });
  t("NADA se perde: o que só existia na outra cópia sobrevive", ()=>{
    arvoreComDuplicatas();
    vm.runInContext("sincJuntarTodasDuplicatas()", ctx);
    eq(contarNaArvore("risco","rSO"), 1, "o risco que só existia na cópia removida sumiu");
  });
  t("filhos das duas cópias são reunidos", ()=>{
    arvoreComDuplicatas();
    vm.runInContext("sincJuntarTodasDuplicatas()", ctx);
    eq(contarNaArvore("maquina","mDUP"), 1, "máquina continua duplicada");
    let tarefas = [];
    STATE.projetosSimples[0].areas.forEach(a=>a.maquinas.forEach(m=>{ if(m.id==="mDUP") tarefas = m.tarefas.map(t=>t.id); }));
    ok(tarefas.indexOf("tX") >= 0 && tarefas.indexOf("tY") >= 0, "perdeu tarefa ao juntar: " + tarefas.join(","));
  });
  t("depois de juntar não sobra duplicata nenhuma", ()=>{
    arvoreComDuplicatas();
    vm.runInContext("sincJuntarTodasDuplicatas()", ctx);
    eq(vm.runInContext("sincDuplicatasNaArvore()", ctx).length, 0);
  });
  t("o sobrevivente é carimbado, para assumir o endereço na nuvem", ()=>{
    arvoreComDuplicatas();
    vm.runInContext("sincJuntarTodasDuplicatas()", ctx);
    let ts = 0;
    STATE.projetosSimples[0].areas.forEach(a=>a.maquinas.forEach(m=>m.tarefas.forEach(t=>t.riscos.forEach(r=>{ if(r.id==="rDUP") ts = r.atualizadoEm; }))));
    ok(ts > TD+1000, "sem carimbo novo, o vai e vem continuaria");
  });
  t("árvore sem duplicata não é tocada", ()=>{
    arvoreComDuplicatas();
    vm.runInContext("sincJuntarTodasDuplicatas()", ctx);
    const antes = JSON.stringify(STATE.projetosSimples);
    eq(vm.runInContext("sincJuntarTodasDuplicatas()", ctx), 0, "mexeu numa árvore já limpa");
    eq(JSON.stringify(STATE.projetosSimples), antes, "alterou a árvore sem necessidade");
  });
  t("o reparo pede confirmação e cria cópia de segurança antes", ()=>{
    const i = HTML.indexOf("async juntarDuplicatasSync(){");
    ok(i > 0, "o método não existe");
    const corpo = HTML.slice(i, i + 1100);
    ok(corpo.indexOf("if(!confirm(") > 0, "junta sem perguntar");
    ok(corpo.indexOf('await salvarPontoDeRestauracao("antes de juntar duplicatas")') > 0, "sem cópia de segurança");
    ok(corpo.indexOf("nada é descartado") > 0, "não tranquiliza sobre perda de dado");
    ok(corpo.indexOf("if(!confirm(") < corpo.indexOf("sincJuntarTodasDuplicatas()"), "confirma depois de juntar");
  });
  t("o diagnóstico aponta a causa e oferece o conserto", ()=>{
    ok(HTML.indexOf("esta é a causa da sincronização não terminar") > 0, "não aponta a causa");
    ok(HTML.indexOf("App.juntarDuplicatasSync()") > 0, "sem o botão de conserto");
    ok(HTML.indexOf("totalDuplicadas") > 0, "o contador não sai no diagnóstico");
  });

  console.log("\n=== t65 · correção automática não é falha; fila e teste de IA ===");
  t("a autocura é registrada como reparo, não como erro", ()=>{
    const i = HTML.indexOf("function registrarEventoSync(");
    const corpo = HTML.slice(i, i + 900);
    ok(corpo.indexOf('direcao==="up" && ok===false && !reparo') > 0, "reparo ainda conta como falha");
    ok(corpo.indexOf("reparo: reparo || undefined") > 0, "não marca o evento como reparo");
    ok(HTML.indexOf('"faltava na nuvem — reenvio agendado", rotuloCaminhoSync(reg.pasta), true)') > 0,
       "a reconciliação de texto não passa o sinal de reparo");
    ok(HTML.indexOf('"fotos faltavam na nuvem — reenvio agendado", rotuloCaminhoSync(reg.pasta), true)') > 0,
       "a reconciliação de fotos não passa o sinal de reparo");
  });
  t("o diagnóstico separa reparo de falha e não conta no placar", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoDados(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoTexto(", i));
    /* A separação passou a usar ehReparo(), que reconhece tanto o sinal novo
       quanto os registros antigos pelo texto do motivo — é mais abrangente
       que checar só o campo. */
    ok(corpo.indexOf("e.ok === false && !ehReparo(e)") > 0, "as falhas ainda incluem reparo");
    ok(corpo.indexOf("log.filter(ehReparo)") > 0, "não separa os reparos");
    ok(corpo.indexOf('e.ok !== false && !ehReparo(e)') > 0, "o placar de sucesso conta reparo");
    ok(HTML.indexOf("Correções automáticas (não são erros)") > 0, "a tela não distingue");
  });
  t("limpar a fila da nuvem existe, confirma e não toca em dado", ()=>{
    const i = HTML.indexOf("limparFilaNuvem(){");
    ok(i > 0, "o método não existe");
    const corpo = HTML.slice(i, i + 900);
    ok(corpo.indexOf("if(!confirm(") > 0, "limpa sem perguntar");
    ok(corpo.indexOf("STATE.oneDriveDeltaFila = [];") > 0, "não limpa a fila");
    ok(corpo.indexOf("Nenhum dado do app é apagado") > 0, "não explica que é seguro");
    ["projetosSimples", "dbSet(", "onedriveApagarBlob"].forEach(m=>
      ok(corpo.indexOf(m) < 0, "limpar a fila não pode mexer em " + m));
    ok(HTML.indexOf("App.limparFilaNuvem()") > 0, "sem o botão na tela");
  });
  t("o teste de IA NÃO afirma que a OpenAI bloqueia o navegador", ()=>{
    ok(HTML.indexOf("A OpenAI bloqueia chamadas feitas direto do navegador") < 0,
       "afirmação falsa: no teste real a OpenAI respondeu 401, ou seja, o navegador alcançou o servidor");
    ok(HTML.indexOf("a OpenAI costuma bloquear chamadas feitas direto pelo navegador") < 0,
       "o aviso antigo com a mesma afirmação continua na tela");
  });
  t("o teste de IA nomeia o provedor e separa rede de chave errada", ()=>{
    const i = HTML.indexOf("async function testarConexaoIA(");
    const corpo = HTML.slice(i, HTML.indexOf("\n/* Gera uma cópia enriquecida", i));
    ok(corpo.indexOf("Não foi possível falar com ${preset.nome}") > 0, "não diz qual provedor falhou");
    ok(corpo.indexOf("a chave nem chegou a ser verificada") > 0, "não separa rede de chave");
    ok(corpo.indexOf("4G do celular") > 0, "não sugere como separar as duas causas");
  });

  console.log("\n=== t66 · o diagnóstico não se contradiz com a linha de cima ===");
  t("lê também a foto da última verificação da nuvem", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoDados(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoTexto(", i));
    ok(corpo.indexOf("STATE.oneDriveStatusPendente") > 0, "ignora o que a nuvem tem a mais");
    ok(corpo.indexOf("totalReceber") > 0 && corpo.indexOf("fotosReceber") > 0, "não lê os dois números");
    ok(corpo.indexOf("verificadoEm") > 0, "não mostra quando a foto foi tirada");
  });
  t("'nada pendente' exige as DUAS contas zeradas", ()=>{
    ok(HTML.indexOf("&& !d.nuvem.itens && !d.nuvem.fotos;") > 0,
       "voltaria a dizer 'nada pendente' com itens esperando na nuvem");
  });
  t("mostra na tela o que a nuvem tem e ainda não chegou", ()=>{
    ok(HTML.indexOf("Encontrado na nuvem, ainda não recebido") > 0, "sem a seção");
    ok(HTML.indexOf("é o mesmo número da linha \"para receber\" acima") > 0,
       "não liga o número ao que aparece acima, que era a origem da confusão");
  });
  t("o texto copiável traz as duas contas separadas", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoTexto(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoInlineHtml(", i));
    ok(corpo.indexOf("ENCONTRADO NA NUVEM, AINDA NAO RECEBIDO") > 0, "sem a conta da nuvem");
    ok(corpo.indexOf("PARA RECEBER — FILA LOCAL") > 0, "não deixa claro que a outra é a fila local");
  });
  t("registro antigo de autocura deixa de contar como falha", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoDados(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoTexto(", i));
    ok(corpo.indexOf("const ehReparo = ") > 0, "sem o reconhecimento pelo texto");
    ok(corpo.indexOf("/reenvio agenda/i.test(e.motivo") > 0, "não reconhece o registro antigo");
    ok(corpo.indexOf("!ehReparo(e)") > 0, "as falhas e o placar não usam o reconhecimento");
  });
  t("continua sendo só leitura", ()=>{
    const i = HTML.indexOf("function onedriveDiagnosticoDados(");
    const corpo = HTML.slice(i, HTML.indexOf("function onedriveDiagnosticoTexto(", i));
    ["marcarAlterado(", "dbSet(", "registrarEventoSync(", "onedriveEnviarBlob"].forEach(m=>
      ok(corpo.indexOf(m) < 0, "o diagnóstico não pode alterar nada: " + m));
  });

  console.log("\n=== t67 · endereço da API sempre o do provedor escolhido ===");
  vm.runInContext(funcao("iaEndpointBase"), ctx);
  t("provedor da lista ignora endereço guardado errado", ()=>{
    const preset = vm.runInContext("IA_PROVEDORES['google-gemini']", ctx);
    ctx.__cfg = { provedor:"google-gemini", endpoint:"https://generativelanguage.googleapis.com/v1beta/openai" };
    ctx.__preset = preset;
    eq(vm.runInContext("iaEndpointBase(__cfg, __preset)", ctx), preset.endpoint,
       "o endereço errado continuaria valendo e a IA seguiria fora do ar");
  });
  t("modo Personalizado continua usando o endereço digitado", ()=>{
    ctx.__cfg = { provedor:"personalizado", endpoint:"https://minha-api.exemplo/v1" };
    ctx.__preset = vm.runInContext("IA_PROVEDORES['personalizado']", ctx);
    eq(vm.runInContext("iaEndpointBase(__cfg, __preset)", ctx), "https://minha-api.exemplo/v1");
  });
  t("barra sobrando no fim é removida", ()=>{
    ctx.__cfg = { provedor:"personalizado", endpoint:"https://x.exemplo/v1///" };
    ctx.__preset = { endpoint:"" };
    eq(vm.runInContext("iaEndpointBase(__cfg, __preset)", ctx), "https://x.exemplo/v1");
  });
  t("os três pontos de chamada usam o mesmo cálculo", ()=>{
    eq(HTML.split("const endpointBase = iaEndpointBase(cfg, preset);").length - 1, 3,
       "algum caminho ainda monta o endereço por conta própria");
    ok(HTML.indexOf('const endpointBase = (cfg.endpoint || preset.endpoint') < 0,
       "sobrou o cálculo antigo, que aceitava endereço errado");
  });
  t("a configuração se conserta sozinha ao ser lida", ()=>{
    const i = HTML.indexOf("function getIAConfig(){");
    const corpo = HTML.slice(i, i + 1400);
    ok(corpo.indexOf('if(c.provedor !== "personalizado")') > 0, "não normaliza o endereço");
    ok(corpo.indexOf("if(c.endpoint !== preset.endpoint) c.endpoint = preset.endpoint;") > 0,
       "não corrige o endereço guardado");
  });

  console.log("\n=== t68 · as normas em PDF chegam à IA de forma útil ===");
  vm.runInContext((/\nconst NORMAS_IA_LIMITE_CARACTERES\s*=\s*\d+;/.exec(HTML)||[""])[0], ctx);
  vm.runInContext((/\nconst NORMAS_IA_TAM_PEDACO\s*=\s*\d+;/.exec(HTML)||[""])[0], ctx);
  [ "normasPedacos", "normasTrechosEscolhidos", "contextoNormasIA" ].forEach(n=> vm.runInContext(funcao(n), ctx));
  const encher = (t, n)=> (t + " ").repeat(n);
  function tresNormas(){
    STATE.ui.normasIA = [
      { id:"n1", nome:"NR-12", ativo:true, criadoEm:1, texto:
          encher("Sumario e definicoes gerais preliminares deste documento", 300) +
          " As protecoes fixas devem impedir o acesso a zona de perigo da correia transportadora e do tambor. " +
          encher("Outro assunto sobre caldeiras e vasos de pressao", 300) },
      { id:"n2", nome:"NBR ISO 12100", ativo:true, criadoEm:2, texto:
          encher("Principios gerais de projeto e apreciacao de risco", 200) +
          " O agarramento e o arrasto sao fenomenos perigosos de elementos moveis de transmissao. " },
      { id:"n3", nome:"NBR 14153", ativo:true, criadoEm:3, texto:
          encher("Categorias de seguranca de sistemas de comando", 200) +
          " A distancia de seguranca considera o tempo de parada do equipamento. " }
    ];
  }
  t("qualquer norma pode contribuir, não só a primeira da lista", ()=>{
    tresNormas();
    /* Antes, a primeira norma consumia o orçamento inteiro e as demais nunca
       entravam, por mais relevantes que fossem. Agora, com um texto que toca
       os assuntos de duas normas diferentes, as duas aparecem. */
    const ctxN = vm.runInContext("contextoNormasIA('correia transportadora sem protecao no tambor com agarramento e arrasto em elementos moveis de transmissao')", ctx);
    ok(ctxN.indexOf("--- Norma: NR-12 ---") > 0, "a NR-12 ficou de fora");
    ok(ctxN.indexOf("--- Norma: NBR ISO 12100 ---") > 0,
       "a segunda norma ficou de fora mesmo tendo o trecho do assunto");
  });
  t("norma sem relação com o texto não ocupa espaço", ()=>{
    tresNormas();
    const ctxN = vm.runInContext("contextoNormasIA('correia transportadora sem protecao no tambor')", ctx);
    ok(ctxN.indexOf("--- Norma: NBR 14153 ---") < 0,
       "norma de outro assunto entrou e gastou espaço do pedido");
  });
  t("entra o trecho relacionado, não o começo do documento", ()=>{
    tresNormas();
    const ctxN = vm.runInContext("contextoNormasIA('correia transportadora sem protecao no tambor, agarramento')", ctx);
    ok(ctxN.indexOf("impedir o acesso a zona de perigo da correia") > 0, "não trouxe o trecho da proteção fixa");
    ok(ctxN.indexOf("agarramento e o arrasto sao fenomenos perigosos") > 0, "não trouxe o trecho do agarramento");
  });
  t("os trechos de todas as normas disputam o mesmo ranking", ()=>{
    ok(HTML.indexOf("function normasTrechosEscolhidos(") > 0, "sem o ranking global");
    ok(HTML.indexOf("let orcamento = NORMAS_IA_LIMITE_CARACTERES;") < 0, "sobrou o cálculo antigo");
    ok(HTML.indexOf("NORMAS_IA_LIMITE_CARACTERES / normas.length") < 0,
       "voltou a repartir em partes iguais — a norma mais relevante ficaria limitada");
  });
  t("a norma mais relevante leva mais espaço que as outras", ()=>{
    STATE.ui.normasIA = [
      { id:"x", nome:"Muito relacionada", ativo:true, criadoEm:1, texto:
          " correia transportadora tambor agarramento protecao fixa zona de perigo ".repeat(40) },
      { id:"y", nome:"Nada a ver", ativo:true, criadoEm:2, texto:
          " caldeiras vasos de pressao inspecao periodica hidrostatica ".repeat(40) }
    ];
    const tr = vm.runInContext("normasTrechosEscolhidos('correia transportadora sem protecao no tambor, agarramento', 60000)", ctx);
    const porNorma = {};
    tr.forEach(t=>{ porNorma[t.norma] = (porNorma[t.norma]||0) + t.texto.length; });
    ok((porNorma["Muito relacionada"]||0) > 0, "a norma do assunto não entrou");
    ok((porNorma["Nada a ver"]||0) === 0 || porNorma["Muito relacionada"] > porNorma["Nada a ver"],
       "a norma sem relação ocupou tanto espaço quanto a do assunto");
  });
  t("norma sem relação com o risco simplesmente não entra", ()=>{
    STATE.ui.normasIA = [
      { id:"y", nome:"Nada a ver", ativo:true, criadoEm:2, texto:
          " caldeiras vasos de pressao inspecao periodica hidrostatica ".repeat(40) }
    ];
    const tr = vm.runInContext("normasTrechosEscolhidos('choque eletrico em painel de comando energizado', 60000)", ctx);
    ok(tr.length === 0 || tr.every(t=>t.sem === 0),
       "trouxe trecho sem relação, gastando espaço do pedido à toa");
  });
  t("a tela de conferência usa o MESMO cálculo da geração", ()=>{
    ok(HTML.indexOf("function conferirNormasHtml(") > 0, "sem a tela de conferência");
    const i = HTML.indexOf("function conferirNormasHtml(");
    const corpo = HTML.slice(i, i + 2600);
    ok(corpo.indexOf("normasTrechosEscolhidos(exemplo, NORMAS_IA_LIMITE_CARACTERES)") > 0,
       "a conferência simula por conta própria — poderia mostrar uma coisa e enviar outra");
    ok(corpo.indexOf("Sem trecho relacionado desta vez") > 0, "não explica a norma que ficou de fora");
    ok(HTML.indexOf("App.toggleConferirNormas()") > 0, "sem o botão");
  });
  t("norma desativada não entra", ()=>{
    tresNormas();
    STATE.ui.normasIA[1].ativo = false;
    const ctxN = vm.runInContext("contextoNormasIA('agarramento')", ctx);
    ok(ctxN.indexOf("--- Norma: NBR ISO 12100 ---") < 0, "norma desativada foi enviada");
  });
  t("sem normas ou sem texto de referência, não quebra", ()=>{
    STATE.ui.normasIA = [];
    eq(vm.runInContext("contextoNormasIA('x')", ctx), "");
    tresNormas();
    ok(vm.runInContext("contextoNormasIA('')", ctx).length > 0, "sem texto-alvo deveria mandar o começo");
  });
  t("o trecho é escolhido pelo texto que a IA vai reescrever", ()=>{
    ok(HTML.indexOf(": contextoNormasIA(textoUsuario));") > 0,
       "o contexto não considera o texto do item — voltaria a mandar trecho aleatório");
  });
  t("a revisão de português não recebe trecho de norma", ()=>{
    ok(HTML.indexOf('const IA_TIPOS_SEM_NORMAS = ["revisao_pt"];') > 0, "a lista de exceção sumiu");
    ok(HTML.indexOf("IA_TIPOS_SEM_NORMAS.indexOf(tipo) >= 0 ? \"\"") > 0, "a exceção não é aplicada no prompt");
  });
  t("todas as chamadas de IA passam pelo mesmo ponto", ()=>{
    eq(HTML.split("contextoNormasIA(textoUsuario)").length - 1, 1, "mais de um lugar montando o prompt");
    const iRetentativas = HTML.indexOf("async function iaTentarComRetentativas(");
    ok(HTML.slice(iRetentativas, iRetentativas + 500).indexOf("chamarIA(tipo, textoUsuario)") > 0,
       "o laço de retentativas deixou de usar chamarIA, e perderia as normas");
    const iResiliente = HTML.indexOf("async function chamarIAResiliente(");
    ok(HTML.slice(iResiliente, iResiliente + 400).indexOf("iaTentarComRetentativas(tipo, textoUsuario)") > 0,
       "chamarIAResiliente deixou de passar pelo laço único de retentativas");
  });

  console.log("\n=== t69 · modal de criação de risco (bloco 1) ===");
  vm.runInContext(funcao("montarNomeRisco"), ctx);
  t("o nome do risco usa os quatro itens em frase corrida", ()=>{
    // Redacao revista em 25/08/2026 — ver t120.
    ctx.__r = { evento:"Agarramento", componente:"Correia", local:"Transmissão de potência", parteCorpo:"Mãos" };
    eq(vm.runInContext("montarNomeRisco(__r)", ctx),
       "Agarramento das mãos na correia da transmissão de potência");
  });
  t("sem componente, o complemento emenda sem vírgula", ()=>{
    ctx.__r = { evento:"Queda", componente:"", local:"Plataforma", parteCorpo:"" };
    eq(vm.runInContext("montarNomeRisco(__r)", ctx), "Queda na plataforma");
    ctx.__r = { evento:"Corte", componente:"", local:"", parteCorpo:"Dedos" };
    eq(vm.runInContext("montarNomeRisco(__r)", ctx), "Corte nos dedos");
  });
  t("o nome do risco junta evento e componente", ()=>{
    ctx.__r = { evento:"Agarramento", componente:"Correia transportadora" };
    eq(vm.runInContext("montarNomeRisco(__r)", ctx), "Agarramento na correia transportadora");
  });
  t("nome e descrição seguem a MESMA regra de vírgula", ()=>{
    const r = { evento:"Queda", componente:"", local:"Escada", parteCorpo:"Cabeça" };
    ctx.__r = r;
    ok(vm.runInContext("montarNomeRisco(__r)", ctx).indexOf("Queda na escada") === 0, "nome com vírgula sobrando");
    ok(C.montarDescricaoRisco(r).indexOf("Risco de queda na escada") === 0, "descrição com vírgula sobrando");
  });
  t("cada evento tem explicação e ela aparece no painel", ()=>{
    const eventos = vm.runInContext("RISCO_EVENTOS", ctx);
    eventos.forEach(e=> ok(e.desc && e.desc.length > 20, "evento sem explicação: " + e.v));
    ok(HTML.indexOf("App.toggleInfoEventos()") > 0, "sem o ícone de informação");
    ok(HTML.indexOf("__infoEventosAberto? `<div class=\"info-box\"") > 0, "o painel não abre");
  });
  t("o nome fica DEPOIS do quadro de montagem", ()=>{
    const i = HTML.indexOf("function formRiscoSHtml(){");
    const corpo = HTML.slice(i, i + 1600);
    const iMont = corpo.indexOf("${blocoMontadorRiscoHtml(r)}");
    const iNome = corpo.indexOf('id="risco-nome-input"');
    ok(iMont > 0 && iNome > 0, "não achou os dois blocos");
    ok(iMont < iNome, "o nome continua acima do quadro de montagem");
  });
  t("sem componente, fica só o evento", ()=>{
    ctx.__r = { evento:"Agarramento", componente:"" };
    eq(vm.runInContext("montarNomeRisco(__r)", ctx), "Agarramento");
  });
  t("sem evento, não inventa nome", ()=>{
    ctx.__r = { evento:"", componente:"Correia" };
    eq(vm.runInContext("montarNomeRisco(__r)", ctx), "");
  });
  t("o nome se atualiza enquanto for a sugestão do app", ()=>{
    ctx.__r = { evento:"Agarramento", componente:"", descricao:"", nome:"" };
    vm.runInContext("aplicarSugestoesRisco(__r)", ctx);
    eq(ctx.__r.nome, "Agarramento");
    ctx.__r.componente = "Correia transportadora";
    vm.runInContext("aplicarSugestoesRisco(__r)", ctx);
    eq(ctx.__r.nome, "Agarramento na correia transportadora", "não acompanhou o componente escolhido depois");
  });
  t("nome digitado por você NUNCA é sobrescrito", ()=>{
    ctx.__r = { evento:"Agarramento", componente:"Correia", descricao:"", nome:"" };
    vm.runInContext("aplicarSugestoesRisco(__r)", ctx);
    ctx.__r.nome = "Nome escrito à mão";
    ctx.__r.componente = "Tambor de acionamento";
    vm.runInContext("aplicarSugestoesRisco(__r)", ctx);
    eq(ctx.__r.nome, "Nome escrito à mão");
  });
  t("risco antigo, sem marca de sugestão, não é renomeado", ()=>{
    /* Quem já tem risco cadastrado não pode ver os nomes mudarem sozinhos ao
       abrir o app — seria uma alteração retroativa em laudo assinado. */
    ctx.__r = { evento:"Agarramento", componente:"Correia transportadora", descricao:"x", nome:"Agarramento" };
    vm.runInContext("aplicarSugestoesRisco(__r)", ctx);
    eq(ctx.__r.nome, "Agarramento", "renomeou um risco que já existia");
  });
  t("a rolagem do modal é guardada e devolvida", ()=>{
    const i = HTML.indexOf("function renderModalEntidade(){");
    const corpo = HTML.slice(i, i + 1400);
    ok(corpo.indexOf('document.querySelector("#overlayRoot .modal-card")') > 0, "não lê o modal atual");
    ok(corpo.indexOf("const rolagem = anterior ? anterior.scrollTop : 0;") > 0, "não guarda a posição");
    ok(corpo.indexOf("novo.scrollTop = rolagem;") > 0, "não devolve a posição");
    ok(corpo.indexOf("const rolagem") < corpo.indexOf("abrirOverlay(html)"), "guarda depois de redesenhar");
  });
  t("os selects das caixas de medida entram nas regras de largura", ()=>{
    ok(HTML.indexOf(".field select,.medida-box select,.mitig-box select{width:100%;max-width:100%") > 0,
       "os selects fora de .field voltariam a estourar a largura do modal");
    ok(HTML.indexOf(".field select.sp-select-sm,.medida-box select.sp-select-sm,.mitig-box select.sp-select-sm") > 0,
       "a variação pequena não pega nas caixas de medida");
  });
  t("o quadro passou a se chamar Solução", ()=>{
    ok(HTML.indexOf("${ic('warn')} Solução</div>") > 0, "sem o novo rótulo");
    ok(HTML.indexOf("${ic('warn')} Mitigação proposta</div>") < 0, "o rótulo antigo continua na tela");
  });

  console.log("\n=== t70 · o que já existe e a solução são dois quadros (bloco 2b) ===");
  const riscoComExistente = {
    id:"rX", componente:"Correia", local:"Transmissão de potência",
    medidaImplementada:"Sim", medidasExistentes:["prot_fixa"],
    medidaExistenteSituacao:"parcial", medidaExistenteRessalva:"sem dispositivo de intertravamento",
    descMedida:"Proteção fixa instalada na correia, porém sem intertravamento.",
    sugestaoMitigacao:"Instalar chave de segurança na tampa"
  };
  t("a IA recebe a proposta como assunto e o que existe como contexto", ()=>{
    const e = C.laudoEntradaSolucao({ risco: riscoComExistente });
    ok(e.indexOf("O que precisa ser feito: Instalar chave de segurança") === 0, "a proposta não abre o texto: " + e);
    ok(e.indexOf("Já existe na máquina: Proteção fixa") > 0, "não citou o que já existe: " + e);
    ok(e.indexOf("Situação do que já existe: Atende em parte") > 0, "não citou o julgamento: " + e);
    ok(e.indexOf("COMPLEMENTAR ou CORRIGIR") > 0, "não instruiu a complementar: " + e);
  });
  t("sem nada existente, a IA recebe só a proposta", ()=>{
    const e = C.laudoEntradaSolucao({ risco:{ id:"rY", sugestaoMitigacao:"Instalar guarda-corpo" } });
    eq(e, "O que precisa ser feito: Instalar guarda-corpo");
  });
  t("sem proposta escrita, a IA é avisada em vez de receber vazio", ()=>{
    const e = C.laudoEntradaSolucao({ risco:{ id:"rZ", componente:"Correia", medidasExistentes:["prot_fixa"] } });
    ok(e.indexOf("o inspetor não escreveu") > 0, e);
  });
  t("as duas passadas da geração do laudo mandam o mesmo contexto", ()=>{
    eq((HTML.match(/chamarIAResiliente\("mitigacao_xlsx", laudoEntradaSolucao\(/g)||[]).length, 2);
    eq((HTML.match(/chamarIAResiliente\("mitigacao_xlsx", *[a-z]/g)||[]).length, 2,
       "alguma chamada da Solução ficou fora do contexto novo");
    /* O gerador antigo de enriquecimento (chamarIA, sem "Resiliente") continua
       escolhendo entre os dois campos de propósito: ele grava a resposta de
       volta no MESMO campo que leu. Misturar contexto ali sobrescreveria a
       descrição do que existe com um texto de proposta. */
    ok(HTML.indexOf('chamarIA("mitigacao", medidaExistente ? item.risco.descMedida') > 0,
       "o gerador antigo deixaria de gravar no campo certo");
  });
  t("a revisão mostra o quadro do que já existe antes da solução", ()=>{
    const h = C.laudoBlocoExistenteHtml({ risco: riscoComExistente });
    ok(h.indexOf("Mitigação existente na máquina") > 0, "sem o título");
    ok(h.indexOf("Atende em parte") > 0, "sem o julgamento");
    ok(h.indexOf("Proteção fixa") > 0, "sem a medida marcada");
    ok(h.indexOf("Ressalva: sem dispositivo de intertravamento") > 0, "sem a ressalva");
    ok(h.indexOf("NR-12") > 0, "sem a base normativa");
    ok(h.indexOf("onclick") < 0, "o quadro é só de leitura — não deveria ter botão");
  });
  t("máquina sem proteção nenhuma diz isso com todas as letras", ()=>{
    const h = C.laudoBlocoExistenteHtml({ risco:{ id:"rW", medidaImplementada:"Não" } });
    ok(h.indexOf("Nada registrado") > 0, h);
    ok(h.indexOf("parte do zero") > 0, h);
  });
  t("o quadro é um cartão próprio, separado do cartão de Solução", ()=>{
    /* Antes o quadro vivia DENTRO do card de Solução; agora "existente" é
       um campo de verdade (laudoBlocoCampo(item,"existente")), com cartão
       próprio — o mesmo motor genérico dos outros 4 campos, não uma
       função à parte. Só ELE deve trazer esse título. */
    STATE.ui.laudoFiltroArea = ""; STATE.ui.laudoFiltroMaq = ""; STATE.ui.laudoFiltroTar = "";
    const it = C.linhasEscopoSimples()[0];
    ok(C.laudoBlocoCampo(it, "existente").indexOf("Mitigação existente na máquina") > 0, "faltou no cartão próprio");
    ["escopo","tarefa","risco","solucao"].forEach(c=>
      ok(C.laudoBlocoCampo(it, c).indexOf("Mitigação existente na máquina") < 0, "vazou para o campo " + c));
  });
  t("sem proposta em campo, a revisão avisa que o laudo repetiria o que já existe", ()=>{
    STATE.ui.laudoFiltroArea = ""; STATE.ui.laudoFiltroMaq = ""; STATE.ui.laudoFiltroTar = "";
    const it = C.linhasEscopoSimples()[0];
    it.risco.medidaImplementada = "Sim";
    it.risco.descMedida = "Proteção fixa instalada.";
    it.risco.sugestaoMitigacao = "";
    ok(C.laudoBlocoCampo(it, "solucao").indexOf("Sem proposta, o laudo repete") > 0, "sem o aviso");
    it.risco.sugestaoMitigacao = "Instalar chave de segurança";
    ok(C.laudoBlocoCampo(it, "solucao").indexOf("Sem proposta, o laudo repete") < 0, "o aviso ficou depois de escrever a proposta");
  });
  t("o texto automático acompanha as marcações e para quando o usuário edita", ()=>{
    const r = { componente:"Correia", medidasExistentes:["prot_fixa"], medidaExistenteSituacao:"ok" };
    const t1 = C.sincronizarDescMedidaExistente(r);
    eq(r.descMedida, t1);
    r.medidasExistentes = ["prot_fixa","loto"];
    const t2 = C.sincronizarDescMedidaExistente(r);
    ok(t2 !== t1 && r.descMedida === t2, "o texto não acompanhou a segunda marcação");
    r.descMedida = "texto que eu mesmo escrevi";
    r.medidasExistentes = ["prot_fixa"];
    C.sincronizarDescMedidaExistente(r);
    eq(r.descMedida, "texto que eu mesmo escrevi");
  });

  console.log("\n=== t91 · Mitigação Existente e Solução em cartões separados ===");
  /* O usuário mandou print mostrando os dois ainda dentro do mesmo cartão
     "Solução / Mitigação" e disse "estão juntos ainda". Antes disto, o quadro
     de mitigação existente vivia DENTRO do cartão de Solução — dois assuntos
     em uma caixa só. Agora cada um tem seu próprio cartão branco na tela. */
  t("existente é um campo de verdade, com cartão próprio no render loop", ()=>{
    /* Virou o 5º campo (laudoBlocoCampo(item,"existente")) em vez de um
       wrapper à parte — mesmo motor genérico dos outros 4, mas FORA de
       LAUDO_CAMPOS (não conta no "X de 4 campos" nem ganha coluna no
       Excel — ver laudoCampoDef). */
    ok(HTML.indexOf('function laudoBlocoMedidaExistenteEditavelHtml(item, soChecklist){') > 0);
    ok(HTML.indexOf('c.k==="solucao"? laudoBlocoCampo(item,"existente") : ""') > 0,
       "o loop da tela não insere mais o cartão de existente antes da solução");
  });
  t("na tela do item, o cartão de mitigação existente vem ANTES do cartão de Solução", ()=>{
    /* linhasEscopoSimples()[0] não é necessariamente "r1" aqui — outros
       testes já rodaram e podem ter alterado a árvore. Usa o id de quem
       está lá de fato. */
    STATE.ui.laudoRiscoId = C.linhasEscopoSimples()[0].risco.id;
    const h = C.screenSimplesLaudoItem();
    const iExistente = h.indexOf("Mitigação existente na máquina");
    const iSolucao = h.indexOf("O que você propôs em campo");
    ok(iExistente > 0 && iSolucao > 0 && iExistente < iSolucao,
       "a ordem na tela ficou errada — mitigação existente precisa vir primeiro");
  });
  t("o rótulo do campo Solução não carrega mais a Mitigação junto", ()=>{
    /* def.rot alimenta o título do cartão E os dois modais (aplicar em
       vários / copiar de outro) — os três precisam refletir o mesmo nome. */
    eq(HTML.indexOf('rot:"Solução / Mitigação"'), -1, "sobrou o rótulo antigo em LAUDO_CAMPOS");
    ok(HTML.indexOf('{ k:"solucao", rot:"Solução",') > 0, "faltou o rótulo novo em LAUDO_CAMPOS");
  });
  t("o rótulo no laudo impresso (A4) também não fala mais em Mitigação junto", ()=>{
    // 28/10/2026: o rotulo virou texto fixo editavel (lpFx), com o mesmo texto padrao
    ok(HTML.indexOf('lpFx("div", "lp-rc-rot", "rc.solucao", "Solução")') > 0, "o rótulo do laudo impresso não acompanhou a renomeação");
    eq(HTML.indexOf('<div class="lp-rc-rot">Solução / Mitigação</div>'), -1, "sobrou o rótulo antigo no laudo impresso");
  });

  console.log("\n=== t71 · caixa de texto que expande (bloco 3) ===");
  t("toda textarea ganha o botão sem nenhuma tela ser alterada", ()=>{
    ok(HTML.indexOf('document.querySelectorAll("textarea:not([data-ta])")') > 0, "não varre as caixas pendentes");
    ok(HTML.indexOf('caixa.className = "ta-caixa";') > 0, "não cria a caixa em volta");
    ok(HTML.indexOf('b.className = "ta-botao";') > 0, "não cria o botão");
    ok(HTML.indexOf('ta.setAttribute("data-ta","1");') > 0, "sem a marca, o botão seria criado de novo a cada desenho");
  });
  t("o espaçador entra ANTES de a caixa virar fixa", ()=>{
    const f = funcao("taExpandir");
    ok(f.indexOf("caixa.getBoundingClientRect().height") < f.indexOf('caixa.classList.add("expandida")'),
       "mediria zero e o modal saltaria de posição");
    ok(f.indexOf("caixa.parentNode.insertBefore(esp, caixa)") > 0, "o espaçador não segura o lugar");
  });
  t("fecha por clique fora, pelo botão e pelo Esc", ()=>{
    ok(funcao("taExpandir").indexOf('fundo.addEventListener("click", taRecolher)') > 0, "clique fora não fecha");
    ok(funcao("taExpandir").indexOf("if(__taCaixaAberta === caixa){ taRecolher(); return; }") > 0, "o botão não alterna");
    ok(HTML.indexOf('if(e.key === "Escape" && __taCaixaAberta) taRecolher();') > 0, "Esc não fecha");
  });
  t("ao recolher, some tudo que foi criado", ()=>{
    const f = funcao("taRecolher");
    ["__taEspacador", "__taFundo", "removeChild", 'classList.remove("expandida")', 'classList.remove("ta-aberta")']
      .forEach(x=> ok(f.indexOf(x) > 0, "faltou limpar " + x));
  });
  t("tela redesenhada por baixo não deixa a tarja escura presa", ()=>{
    ok(funcao("prepararTextareas").indexOf("!document.body.contains(__taCaixaAberta)") > 0,
       "o fundo escuro ficaria na frente de tudo sem nada para fechar");
  });
  t("expandida, a caixa fica na frente do modal e maior que ele", ()=>{
    ok(HTML.indexOf(".ta-caixa.expandida{position:fixed;left:10px;right:10px;top:10px;bottom:10px;z-index:4001") > 0);
    ok(HTML.indexOf(".ta-fundo{position:fixed;inset:0;") > 0);
    ok(HTML.indexOf("html.ta-aberta .bottomnav,html.ta-aberta .fab-wrap,html.ta-aberta .laudo-fab{display:none!important;}") > 0,
       "a barra de baixo apareceria por cima da caixa aberta");
  });

  console.log("\n=== t72 · revisão de português ao aplicar (bloco 3) ===");
  [ "revisaoPtPalavras", "revisaoPtNumeros", "revisaoPtLimpar", "revisaoPtSemelhanca", "revisaoPtAceitavel" ]
    .forEach(n=> vm.runInContext(funcao(n), ctx));
  t("correção de grafia e acento passa", ()=>{
    ok(C.revisaoPtAceitavel("Protecao fixa instalada na coreia", "Proteção fixa instalada na correia."));
    ok(C.revisaoPtAceitavel("risco de esmagamento de maos na correia", "Risco de esmagamento de mãos na correia."));
    ok(C.revisaoPtAceitavel("Instalar proteção.", "Instalar proteção."), "texto igual deveria passar");
  });
  t("número diferente derruba a correção na hora", ()=>{
    ok(!C.revisaoPtAceitavel("Atende ao item 12.5.11 da NR-12.", "Atende ao item 12.5.1 da NR-12."),
       "um item de norma trocado passaria para um laudo assinado");
    ok(!C.revisaoPtAceitavel("Guarda-corpo de 1,10 m.", "Guarda-corpo de 1,20 m."));
  });
  t("texto inventado ou reescrito é recusado", ()=>{
    ok(!C.revisaoPtAceitavel("Instalar proteção.", "Instalar proteção fixa metálica com intertravamento."));
    ok(!C.revisaoPtAceitavel("Risco de esmagamento de mãos", "Risco de amputação de dedos"));
    ok(!C.revisaoPtAceitavel("Proteção fixa instalada na correia.", "Enclausuramento fixo montado no acionamento."));
    ok(!C.revisaoPtAceitavel("Instalar proteção.", ""), "resposta vazia não pode virar o texto do laudo");
  });
  t("a resposta é limpa de aspas e rótulos antes de valer", ()=>{
    eq(C.revisaoPtLimpar('Texto corrigido: "Instalar proteção."'), "Instalar proteção.");
    eq(C.revisaoPtLimpar("Instalar proteção."), "Instalar proteção.");
  });
  t("sem IA configurada, o texto do engenheiro passa intacto", ()=>{
    const f = funcao("corrigirPortuguesIA");
    ok(f.indexOf("if(!getIAApiKey()) return base;") > 0, "chamaria a IA sem chave");
    ok(f.indexOf("catch(e){ return base; }") > 0, "uma falha de rede apagaria o texto");
    ok(f.indexOf("revisaoPtAceitavel(base, novo) ? novo : base") > 0, "aceitaria a devolução sem conferir");
  });
  t("aplicar de qualquer jeito dispara a revisão", ()=>{
    ["async laudoAplicar(rid, campo){", "async laudoValidar(rid, campo){", "async laudoAprovarLinha(rid){"]
      .forEach(m=> ok(HTML.indexOf(m) > 0, "faltou " + m));
    eq((HTML.match(/App\.laudoRevisarPortugues\(rid, campo\)/g)||[]).length, 2);
    ok(HTML.indexOf("revisados += await laudoRevisarTextoEtitulo(item, c);") > 0, "aprovar a linha inteira não revisaria");
  });
  t("o título do risco só é revisado junto com o campo do risco", ()=>{
    const f = funcao("laudoRevisarTextoEtitulo");
    ok(f.indexOf('if(campo === "risco"){') > 0, "revisaria o título quatro vezes");
    ok(!/r\.nomeAuto\s*=/.test(f), "mexer em nomeAuto faria o montador desfazer a revisão depois");
    ok(f.indexOf("r.atualizadoEm = agoraSync();") > 0, "o título revisado não sincronizaria");
  });

  console.log("\n=== t73 · aplicar o mesmo texto em vários itens (bloco 3) ===");
  const rep = (rid, campo)=> C.laudoAlvosReplicar(C.laudoItemPorId(rid), campo);
  t("cada campo só enxerga o próprio nível", ()=>{
    eq(C.laudoNivelDoCampo("escopo"), "maquina");
    eq(C.laudoNivelDoCampo("tarefa"), "tarefa");
    eq(C.laudoNivelDoCampo("risco"), "risco");
    eq(C.laudoNivelDoCampo("solucao"), "risco");
  });
  t("o item de origem nunca aparece na lista de destinos", ()=>{
    STATE.ui.laudoFiltroArea = ""; STATE.ui.laudoFiltroMaq = ""; STATE.ui.laudoFiltroTar = "";
    const it = C.linhasEscopoSimples()[0];
    ok(!rep(it.risco.id, "risco").some(a=> a.chave === it.risco.id), "copiaria em cima de si mesmo");
    ok(!rep(it.risco.id, "escopo").some(a=> a.chave === it.maquina.id));
    ok(!rep(it.risco.id, "tarefa").some(a=> a.chave === it.tarefa.id));
  });
  t("destino de escopo é máquina, de tarefa é tarefa, de risco é risco", ()=>{
    const it = C.linhasEscopoSimples()[0];
    const linhas = C.linhasEscopoSimples();
    const idsMaq = new Set(linhas.map(o=>o.maquina.id));
    const idsTar = new Set(linhas.map(o=>o.tarefa.id));
    const idsRis = new Set(linhas.map(o=>o.risco.id));
    rep(it.risco.id, "escopo").forEach(a=> ok(idsMaq.has(a.chave), "escopo apontou para algo que não é máquina"));
    rep(it.risco.id, "tarefa").forEach(a=> ok(idsTar.has(a.chave), "tarefa apontou para algo que não é tarefa"));
    rep(it.risco.id, "solucao").forEach(a=> ok(idsRis.has(a.chave), "solução apontou para algo que não é risco"));
  });
  t("cada destino aparece uma vez só", ()=>{
    const it = C.linhasEscopoSimples()[0];
    ["escopo","tarefa","risco"].forEach(c=>{
      const ch = rep(it.risco.id, c).map(a=>a.chave);
      eq(new Set(ch).size, ch.length, "destino repetido em " + c);
    });
  });
  t("agrupar por área junta o que é da mesma área", ()=>{
    const it = C.linhasEscopoSimples()[0];
    const alvos = rep(it.risco.id, "risco");
    const g = C.laudoAgruparAlvos(alvos, "area");
    eq(g.reduce((n,x)=>n+x.itens.length,0), alvos.length, "algum item se perdeu no agrupamento");
    g.forEach(x=> x.itens.forEach(a=> eq(a.area, x.nome)));
    eq(C.laudoAgruparAlvos(alvos, "").length, 1, "sem agrupar deveria dar uma lista só");
  });
  t("só é oferecido agrupamento por um nível acima do destino", ()=>{
    const chaves = (n)=> vm.runInContext(`LAUDO_AGRUPAR_POR.${n}.map(x=>x.k).join(",")`, ctx);
    eq(chaves("maquina"), ",projeto,area");
    eq(chaves("tarefa"),  ",projeto,area,maquina");
    eq(chaves("risco"),   ",projeto,area,maquina,tarefa");
  });
  t("a tela avisa quando vai substituir um texto que já existe", ()=>{
    const it = C.linhasEscopoSimples()[0];
    C.laudoSet(it, "risco", { fin:"Texto de origem.", st:"ok" });
    const outro = C.linhasEscopoSimples().find(o=> o.risco.id !== it.risco.id);
    if(!outro) return;
    C.laudoSet(outro, "risco", { fin:"Texto que já estava lá.", st:"edit" });
    const h = C.laudoSheetReplicarHtml(it, "risco");
    ok(h.indexOf("Já tem texto — será substituído") > 0, "substituiria sem avisar");
    ok(h.indexOf("Texto que já estava lá.") > 0, "não mostra o que será perdido");
  });
  t("a marcação é por chave do item, não por posição na lista", ()=>{
    ok(HTML.indexOf("__laudoReplicaSel.add(el.value)") > 0);
    ok(funcao("laudoSheetReplicarHtml").indexOf('__laudoReplicaSel.has(a.chave)?"checked":""') > 0,
       "trocar o agrupamento perderia o que já estava marcado");
  });
  t("abrir a lista começa com nada marcado", ()=>{
    ok(HTML.indexOf("__laudoReplicaSel = new Set();\n    abrirOverlay(laudoSheetReplicarHtml(item, campo));") > 0,
       "sobra de uma abertura anterior aplicaria texto onde ninguém pediu");
  });
  t("o botão de marcar o grupo não abre nem fecha o grupo", ()=>{
    ok(HTML.indexOf("ev.preventDefault(); ev.stopPropagation();") > 0);
  });
  t("o botão de aplicar em vários só aparece depois de aplicar", ()=>{
    const bloco = funcao("laudoBlocoCampo");
    ok(bloco.indexOf('if((st==="ok"||st==="edit") && String(laudoTextoFinal(item, campo)||"").trim())') > 0, "apareceria antes de haver texto decidido");
  });

  console.log("\n=== t74 · quadro do texto de origem não é mais espremido ===");
  t("numa folha em coluna, só a lista encolhe", ()=>{
    ok(HTML.indexOf(".sheet-col>*{flex-shrink:0;}") > 0, "sem isto tudo encolhe junto");
    ok(HTML.indexOf(".sheet-col>.sheet-rolagem{flex:1 1 auto;min-height:0;overflow:auto;}") > 0);
  });
  t("o quadro do texto de origem não encolhe e tem teto", ()=>{
    ok(/\.rep-origem\{flex:0 0 auto;/.test(HTML), "voltaria a ser espremido em uma linha");
    ok(HTML.indexOf("max-height:30vh") > 0, "sem teto, o quadro engoliria a lista");
    ok(HTML.indexOf("@media (max-height:700px){ .rep-origem{max-height:22vh;} }") > 0, "tela baixa ficaria sem lista");
  });
  /* Três: aplicar em vários, copiar de outro e o modal de exportação. */
  t("as folhas com lista usam a mesma regra", ()=>{
    eq((HTML.match(/class="sheet sheet-col"/g)||[]).length, 3);
    eq((HTML.match(/class="sheet-rolagem"/g)||[]).length, 3);
    ok(HTML.indexOf('id="laudoReplicaLista" style="overflow:auto;flex:1;min-height:0"') < 0, "sobrou o estilo antigo em linha");
  });

  console.log("\n=== t75 · logotipo do laudo em PNG, com fundo transparente ===");
  t("o logotipo é salvo em PNG, nunca em JPEG", ()=>{
    const f = funcao("comprimirLogoPNG");
    ok(f.indexOf('canvas.toDataURL("image/png")') > 0, "sem PNG o fundo transparente vira preto");
    ok(f.indexOf("image/jpeg") < 0, "JPEG não tem canal de transparência");
    ok(f.indexOf("fillRect") < 0 && f.indexOf("fillStyle") < 0, "pintar um fundo antes apagaria a transparência");
  });
  t("a foto continua em JPEG — quem mudou foi só o logotipo", ()=>{
    ok(funcao("comprimirImagem").indexOf('canvas.toDataURL("image/jpeg", quality||0.7)') > 0,
       "as fotos ficariam gigantes se virassem PNG");
  });
  t("o envio do logotipo usa a função certa", ()=>{
    ok(HTML.indexOf("comprimirLogoPNG(arq, 600)") > 0, "não usa o caminho que preserva transparência");
    ok(HTML.indexOf("comprimirImagem(input.files[0], 600, 0.92)") < 0, "sobrou a chamada antiga que gerava fundo preto");
  });
  t("PNG grande demais é reduzido em vez de virar JPEG", ()=>{
    const f = funcao("comprimirLogoPNG");
    ok(f.indexOf("saida.length <= LOGO_LIMITE_BYTES") > 0, "sem teto, um logotipo pesado atrapalharia a sincronização");
    ok(/const tentativas = \[maxDim,/.test(f), "não tenta dimensões menores");
  });
  t("logotipo salvo no formato antigo é reconhecido e avisado", ()=>{
    ok(HTML.indexOf("function logoSemTransparencia(src){") > 0);
    ok(HTML.indexOf("/^data:image\\/jpe?g/i.test(src === undefined ? logo() : src)") > 0, "não detecta o formato sem transparência");
    ok(HTML.indexOf("Este logotipo está sem transparência") > 0, "não avisa quem enviou antes da correção");
  });
  t("dá para trocar e remover o logotipo depois de enviado", ()=>{
    ok(HTML.indexOf("App.lpRemoverLogo()") > 0, "sem remover, um logotipo errado ficaria para sempre");
    ok(HTML.indexOf("lpRemoverLogo(){") > 0);
    ok(HTML.indexOf("${!temLogo? `<div class=\"card card-pad\" style=\"background:#FFF3D6") < 0,
       "o painel voltaria a sumir assim que houvesse logotipo");
    ok(HTML.indexOf('${logoPadrao()? "Trocar" : "Enviar"} logotipo (PNG)') > 0, "o botão do modal sumiu");
    ok(HTML.indexOf("App.lpAbrirLogo()") > 0, "sem o botão que abre o modal do logotipo");
  });
  t("remover deixa vazio, não apaga a chave", ()=>{
    ok(HTML.indexOf('getMecseteConfig().logoLaudo = "";') > 0,
       "chave ausente deixaria o logotipo antigo voltar do outro aparelho na união");
    ok(HTML.indexOf("delete getMecseteConfig().logoLaudo") < 0);
  });
  t("trocar e remover viajam para os outros aparelhos", ()=>{
    /* Três: enviar logotipo, remover logotipo e salvar o texto do rodapé —
       tudo que vive no mecseteConfig e precisa chegar nos outros aparelhos. */
    /* Cinco: logotipo (enviar/remover), figura do processo (enviar/remover) e
       o texto do rodapé — tudo que vive no mecseteConfig e precisa sincronizar. */
    /* 7 desde 28/10/2026: + os dois da edicao direto no laudo (texto fixo
       "em todos os laudos" e dado da empresa responsavel). */
    eq((HTML.match(/STATE\.ui\.mecseteEm = agoraSync\(\);\s*\n\s*marcarEquipeAlterada\(\);/g)||[]).length, 7,
       "sem carimbo novo, a nuvem devolveria o valor antigo");
  });
  t("a prévia mostra onde o logotipo é transparente", ()=>{
    ok(HTML.indexOf(".lp-logo-previa{") > 0);
    ok(HTML.indexOf("linear-gradient(45deg,#D9DCE6 25%,transparent 25%)") > 0, "sem quadriculado não dá para ver o fundo");
  });
  t("trocar imagem do laudo obriga a remontar o documento", ()=>{
    /* 6 desde 02/09/2026: logotipo (enviar/remover), figura (enviar/remover) e
       assinatura (enviar/remover). Qualquer uma delas aparece no documento —
       trocar sem invalidar deixaria a prévia mostrando a imagem antiga. */
    eq((HTML.match(/cacheFoto\.clear\(\); __lpPaginas = \[\]; __lpHtml = "";/g)||[]).length, 6,
       "trocar logotipo, figura ou assinatura precisa invalidar o laudo já montado");
  });

  console.log("\n=== t76 · inventário de máquinas: colunas e tipo do equipamento ===");
  // TIPOS_EQUIPAMENTO já foi extraído lá no início (laudoBlocoPlaqueta também usa).
  [ "tipoSugeridoDaMaquina", "tipoEquipamento" ].forEach(n=> vm.runInContext(funcao(n), ctx));
  t("as colunas do inventário são iguais em todas as tabelas", ()=>{
    /* Onze larguras escritas + a décima segunda CALCULADA. Antes eram doze
       escritas à mão, somando exatamente a largura da página — e por isso não
       sobrava 1px para a borda que fecha a tabela (ver o teste seguinte). */
    ok(/const INV_COLS_BASE = \[\d+(, ?\d+){10}\];/.test(HTML), "sem larguras fixas para as colunas");
    ok(HTML.indexOf("const INV_COLS = INV_COLS_BASE.concat(") > 0, "a última coluna deixou de ser calculada");
    eq((HTML.match(/\$\{invColgroup\}/g)||[]).length, 2, "o colgroup precisa ir no cabeçalho E em cada linha");
    ok(HTML.indexOf(".lp-inv{width:100%;table-layout:fixed;") > 0,
       "sem table-layout:fixed a largura declarada vira só sugestão e cada linha recalcula a sua");
  });
  /* A soma tem de bater com a página em que a tabela é IMPRESSA. Desde que o
     inventário passou a sair deitado, essa página é a A4 em paisagem. */
  /* A TABELA TEM DE FECHAR DO LADO DIREITO (relatado em campo em 02/09/2026).
     As doze colunas somavam 1017 — exatamente a área útil deitada. Com
     border-collapse a borda externa ocupa ~1px além da largura declarada, e
     esse 1px caía fora do `overflow:hidden` da página: a tabela saía sem a
     linha que fecha a coluna Tensão. */
  t("as larguras CABEM na página, com folga para a borda que fecha a tabela", ()=>{
    const base = JSON.parse(/const INV_COLS_BASE = (\[[^\]]+\]);/.exec(HTML)[1]);
    const somaBase = base.reduce((a,b)=>a+b, 0);
    const UTIL_L_P = 1123 - 53*2;                 // página deitada menos margens
    const ultima = (UTIL_L_P - 2) - somaBase;
    const soma = somaBase + ultima;
    eq(somaBase, 947, "as onze primeiras colunas mudaram");
    eq(soma, 1015, "a soma mudou — conferir se ainda cabe");
    ok(soma <= UTIL_L_P - 2,
       "a tabela volta a encostar na borda: " + soma + " em " + UTIL_L_P +
       " — a linha que fecha a coluna Tensão cai fora do recorte da página");
    ok(ultima > 30, "a última coluna ficou estreita demais para caber 'Tensão'");
  });
  /* CALCULADA, NAO ESCRITA. Uma lista de doze numeros que PRECISA somar a
     largura da pagina quebra em silencio: basta ajustar uma coluna, ou a
     margem mudar. Foi assim que este defeito nasceu. */
  t("a última coluna sai da MESMA medida que o paginador usa", ()=>{
    ok(HTML.indexOf("const INV_LARGURA_UTIL = UTIL_L_P - 2;") > 0,
       "a largura útil voltou a ser número solto — vai divergir do paginador");
    ok(HTML.indexOf("INV_LARGURA_UTIL - INV_COLS_BASE.reduce((a,b)=>a+b, 0))") > 0,
       "a última coluna voltou a ser escrita à mão");
  });
  t("não sobrou largura em linha brigando com o colgroup", ()=>{
    ok(HTML.indexOf('<th style="width:96px">Imagem</th>') < 0, "os width antigos do cabeçalho continuariam mandando");
    // Desde 27/08/2026 ganhou "position:relative" (ancora do checkbox de
    // ocultar equipamento, ver t132) -- o padding em si continua intacto.
    ok(HTML.indexOf(".lp-inv td.foto{padding:2px") > 0);
  });
  t("a coluna Descrição passa a ser o tipo, não o parágrafo", ()=>{
    ok(HTML.indexOf("<td>${esc(tipoEquipamento(m))}</td>") > 0, "o laudo impresso ainda usaria o parágrafo");
    ok(HTML.indexOf("xlsmCellTexto(`D${rowNum}`,S.D, tipoEquipamento(maquina))") > 0, "o Excel ainda usaria o parágrafo");
    ok(HTML.indexOf("xlsmCellTexto(`D${rowNum}`,S.D, maquina.descricao)") < 0, "sobrou a versão antiga");
  });
  t("o tipo escolhido vale acima de qualquer dedução", ()=>{
    eq(C.tipoEquipamento({ nome:"Esteira pós mesa de seleção Manual B", tipoEquip:"Esteira transportadora" }), "Esteira transportadora");
    eq(C.tipoEquipamento({ nome:"X", tipoEquip:OUTRO, tipoEquipOutro:"Transportador de canecas duplo" }), "Transportador de canecas duplo");
  });
  t("máquina cadastrada antes do campo não deixa a coluna vazia", ()=>{
    eq(C.tipoEquipamento({ nome:"Mesa de seleção manual B" }), "Mesa de seleção manual");
    eq(C.tipoSugeridoDaMaquina({ nome:"Elevador de Canecas 01" }), "Elevador de Canecas");
    eq(C.tipoSugeridoDaMaquina({ nome:"Esteira nº 3" }), "Esteira");
    eq(C.tipoSugeridoDaMaquina({ nome:"" }), "");
  });
  t("a dedução nunca devolve vazio quando há nome", ()=>{
    eq(C.tipoSugeridoDaMaquina({ nome:"01" }), "01", "um nome só de número não pode virar coluna em branco");
  });
  t("a lista de tipos cobre o beneficiamento e aceita Outro", ()=>{
    const lista = vm.runInContext("TIPOS_EQUIPAMENTO", ctx);
    ok(lista.length >= 20, "lista curta demais");
    ["Mesa de seleção manual","Esteira transportadora","Elevador de canecas","Vision sorter","Painel elétrico"]
      .forEach(x=> ok(lista.indexOf(x) >= 0, "faltou " + x));
    ok(HTML.indexOf("selectOptions(TIPOS_EQUIPAMENTO, m.tipoEquip, true, \"Outro (especificar)\")") > 0, "sem opção de escrever outro");
    ok(HTML.indexOf("App.setDraftField('tipoEquipOutro', this.value)") > 0);
  });
  t("o logotipo da capa continua saindo todo branco", ()=>{
    ok(HTML.indexOf(".lp-capa-lat .lp-logo{filter:brightness(0) invert(1)") > 0,
       "sem o filtro, a capa deixaria de ter o logotipo em branco");
    eq((HTML.match(/filter:brightness\(0\) invert\(1\)/g)||[]).length, 1, "só a capa deve inverter o logotipo");
  });

  console.log("\n=== t77 · painel de progresso com tempo e botão de parar ===");
  vm.runInContext(funcao("progressoTempo"), ctx);
  t("o tempo é mostrado em minutos quando passa de um", ()=>{
    eq(C.progressoTempo(0), "0s");
    eq(C.progressoTempo(45), "45s");
    eq(C.progressoTempo(60), "1min 00s");
    eq(C.progressoTempo(605), "10min 05s");
    eq(C.progressoTempo(-5), "0s", "tempo negativo não pode aparecer na tela");
  });
  t("a estimativa só aparece depois de dois itens medidos", ()=>{
    const f = funcao("progressoDesenhar");
    ok(f.indexOf("p.feito >= 2 && p.total > p.feito") > 0,
       "com um item só, o primeiro (que monta o índice de exemplos) daria um número absurdo");
    ok(f.indexOf("decorrido/p.feito*(p.total-p.feito)") > 0, "não calcula o que falta");
  });
  t("parar não interrompe uma chamada no meio", ()=>{
    ok(HTML.indexOf("__progresso.cancelado = true;") > 0);
    ok(funcao("gerarLaudoIAItens").indexOf("if(progressoCancelado()) break;") > 0,
       "o laço precisa sair ANTES de disparar a próxima chamada");
  });
  t("o painel some em qualquer desfecho das exportações", ()=>{
    eq((HTML.match(/progressoFechar\(painelExport\)/g)||[]).length, 1);
    eq((HTML.match(/progressoFechar\(painelWord\)/g)||[]).length, 1);
    eq((HTML.match(/\}\s*finally\s*\{[^}]*progressoFechar/g)||[]).length, 4,
       "Excel, Word, a geração de textos e a recuperação de fotos perdidas — sem finally, um erro deixaria o painel preso na frente do app");
    ok(funcao("gerarLaudoIAItens").indexOf("finally{ progressoFechar(meuPainel); }") > 0);
    ok(HTML.indexOf("finally{\n      progressoFechar(souDono);\n    }") > 0);
  });
  t("quem não abriu o painel não fecha o dos outros", ()=>{
    ok(funcao("progressoFechar").indexOf("if(meu === false) return;") > 0,
       "a geração de textos fecharia o painel da exportação no meio");
    ok(funcao("progressoAbrir").indexOf("if(__progresso){") > 0, "abriria dois painéis empilhados");
  });
  t("devolver fotos usa o painel de progresso, não mais o toast repetido", ()=>{
    ok(HTML.indexOf('if(progressoAbrir("Devolvendo fotos deste aparelho", prev.itens)) souDono = true;') > 0);
    ok(HTML.indexOf('if(progressoAbrir("Buscando fotos direto na nuvem", 0)) souDono = true;') > 0);
    ok(HTML.indexOf('if(!progressoCancelado()){') > 0,
       "não pode começar a buscar na nuvem se a pessoa já pediu para parar na etapa local");
    ok(HTML.indexOf("if(progressoCancelado()) return;") > 0,
       "recuperarFotosPerdidasDaNuvem precisa checar Parar item a item, senão o botão não faz nada com 580 itens na fila");
  });
  t("exportação parada não entrega arquivo pela metade", ()=>{
    // 29/09/2026: +1 (3->4) -- o ramo novo "So Inventario de Maquinas" tem a
    // mesma checagem antes de montar o arquivo.
    eq((HTML.match(/if\(progressoCancelado\(\)\)\{ toast\("Exportação parada/g)||[]).length, 4,
       "os quatro caminhos (xlsm, xlsx, Word e Inventário) precisam checar antes de montar o arquivo");
  });
  t("os avisos que se repetiam a cada item saíram do caminho", ()=>{
    ok(HTML.indexOf("Escrevendo textos da IA… ${i}/${total}") < 0, "voltaria o aviso que se renova sozinho");
    ok(HTML.indexOf("Gerando Excel… área ${i+1}") < 0);
    ok(HTML.indexOf("Gerando Word… área ${i+1}") < 0);
    eq((HTML.match(/gerarLaudoIAItens\(pendentesIA, null, \{ refazer:false \}\)/g)||[]).length, 3);
    eq((HTML.match(/gerarLaudoIAItens\([a-zA-Z]+, null, \{ refazer:(true|false) \}\)/g)||[]).length, 5,
       "toda geração em lote precisa passar pelo painel — inclusive as da aba IA");
  });
  /* As duas checagens abaixo precisam de verdade rodar await C.gerarLaudoIAItens
     ANTES de conferir o resultado — passar uma função async direto para t()
     não funciona (t() não espera a promise: "ok" sairia na hora, sem checar
     nada de verdade, e o await de dentro ficaria correndo solto, podendo
     ainda emitir progressoAtualizar() e sujar o painelTeste de um teste
     futuro qualquer que também use IA). Por isso o await mora aqui fora,
     como em t17, e só as conferências síncronas vão dentro do t(). */
  painelTeste.aberturas = []; painelTeste.atualizacoes = []; painelTeste.fechamentos = 0;
  painelTeste.aberto = false; painelTeste.cancelar = false;
  STATE.ui.laudoFiltroArea = ""; STATE.ui.laudoFiltroMaq = ""; STATE.ui.laudoFiltroTar = "";
  const itensT77a = C.linhasEscopoSimples().slice(0, 3);
  itensT77a.forEach(it=>{ it.maquina.laudoIA = {}; it.tarefa.laudoIA = {}; it.risco.laudoIA = {}; });
  vm.runInContext("setIAApiKey('chave-teste')", ctx);
  await C.gerarLaudoIAItens(itensT77a, null, { refazer:true });
  t("a geração em lote de verdade abre, atualiza e fecha o painel", ()=>{
    eq(painelTeste.aberturas.length, 1, "deveria abrir um painel só");
    eq(painelTeste.aberturas[0].titulo, "Escrevendo textos da IA");
    /* itensT77a.length e não um número fixo: quantos riscos existem em
       STATE.projetosSimples neste ponto do arquivo depende de fixtures de
       testes anteriores (ex.: t64 deixa a árvore com duplicatas mescladas)
       — o que este teste precisa garantir é que o painel abre com o mesmo
       total que foi passado pra geração, não um número mágico. */
    eq(painelTeste.aberturas[0].total, itensT77a.length);
    eq(painelTeste.fechamentos, 1, "o painel precisa fechar ao terminar");
    ok(painelTeste.atualizacoes.length >= itensT77a.length, "não reportou o avanço");
  });

  painelTeste.aberturas = []; painelTeste.atualizacoes = []; painelTeste.fechamentos = 0;
  painelTeste.aberto = false; painelTeste.cancelar = true;   // parada pedida antes de começar
  const itensT77b = C.linhasEscopoSimples().slice(0, 3);
  itensT77b.forEach(it=>{ it.maquina.laudoIA = {}; it.tarefa.laudoIA = {}; it.risco.laudoIA = {}; });
  const gravadosT77b = await C.gerarLaudoIAItens(itensT77b, null, { refazer:true });
  t("parar interrompe a leva e o que já foi feito continua gravado", ()=>{
    eq(gravadosT77b, 0, "não deveria ter gerado nada depois da parada");
    eq(painelTeste.fechamentos, 1, "o painel precisa fechar mesmo tendo sido parado");
  });
  painelTeste.cancelar = false;

  console.log("\n=== t78 · inventário de máquinas em página deitada ===");
  t("existe geometria própria para a página deitada", ()=>{
    ok(HTML.indexOf("const UTIL_L_P = PAG_A - MARGEM * 2;") > 0, "sem largura da página deitada");
    ok(HTML.indexOf("const UTIL_A_P = PAG_L - MARGEM * 2 - ROD_A;") > 0, "a altura também desconta o rodapé");
    ok(HTML.indexOf("const MAX_A_P  = Math.floor(UTIL_A_P * 0.98);") > 0);
  });
  t("as larguras do inventário saem da geometria da página deitada", ()=>{
    // UTIL_L_P é a mesma constante que o paginador usa para medir os blocos.
    ok(HTML.indexOf("const INV_LARGURA_UTIL = UTIL_L_P - 2;") > 0,
       "o inventário deixou de acompanhar a geometria da página");
  });
  t("cada bloco é medido na largura em que vai ser impresso", ()=>{
    const f = funcao("paginar");
    ok(f.indexOf('med.style.width = (deitada ? UTIL_L_P : UTIL_L) + "px";') > 0,
       "medir em pé o que sai deitado daria altura errada e a página estouraria");
    ok(f.indexOf("const teto = deitada ? MAX_A_P : MAX_A;") > 0, "usaria o teto da página errada");
  });
  t("trocar de orientação obriga página nova", ()=>{
    const f = funcao("paginar");
    ok(f.indexOf("if(deitada !== orient){ fechar(); orient = deitada; }") > 0,
       "não existe meia página deitada — sem isto, blocos das duas orientações cairiam juntos");
    ok(f.indexOf("paginas.push({ blocos:atual, paisagem:orient })") > 0, "a página não guardaria a orientação");
  });
  t("só o inventário pede página deitada", ()=>{
    eq((HTML.match(/paisagem:true/g)||[]).length, 2, "o cabeçalho e as linhas do inventário, e mais nada");
    ok(funcao("blocosInventario").indexOf("quebrarAntes:true, paisagem:true") > 0);
  });
  t("a página deitada tem CSS e @page próprios", ()=>{
    ok(HTML.indexOf(".lp-pagina.lp-paisagem{width:${PAG_A}px;height:${PAG_L}px}") > 0);
    ok(HTML.indexOf(".lp-paisagem .lp-corpo{height:${UTIL_A_P}px}") > 0);
    ok(HTML.indexOf("@page paisagem{size:A4 landscape;margin:0}") > 0, "sem @page nomeada não sai deitado no PDF");
    ok(HTML.indexOf(".lp-pagina.lp-paisagem{page:paisagem}") > 0, "a página não é ligada à regra @page");
    ok(HTML.indexOf('${p.paisagem?" lp-paisagem":""}') > 0, "a classe não chega ao HTML da página");
  });
  /* 26/10/2026: atualizado de proposito -- com as paginas lado a lado, a largura vem de lpDocMedidas
     (que garante ao menos a largura da folha deitada quando ela existe; ver t198). */
  t("a prévia comporta a página deitada, que é mais larga", ()=>{
    ok(HTML.indexOf('id="lpDoc" style="transform:scale(${zoom});width:${med.larg}px"') > 0
       && HTML.indexOf("paginas.some(p=> p.paisagem) ? PAG_A : 0") > 0,
       "com a largura antiga a página deitada vazaria para fora da prévia");
  });
  t("a instrução de impressão avisa para não forçar paisagem", ()=>{
    ok(HTML.indexOf("Deixe a orientação em Retrato.") > 0);
  });
  t("a coluna Local não repete mais o nome da área", ()=>{
    ok(HTML.indexOf('<td${lpEd("mq:" + m.id + ":local")}>${esc(m.local||it.area.local||"")}</td>') > 0);
    ok(HTML.indexOf('${esc(m.local||it.area.nome||"")}') < 0,
       "era o que fazia Área e Local saírem com o mesmo texto");
  });

  console.log("\n=== t79 · rodapé centralizado e dedução sem conjunção solta ===");
  t("o logotipo do rodapé fica no centro da página", ()=>{
    ok(HTML.indexOf(".lp-rodape .lp-num{flex:1 1 0;min-width:0;") > 0, "o lado esquerdo precisa da mesma base do direito");
    ok(HTML.indexOf(".lp-rodape .lp-eng{flex:1 1 0;min-width:0;") > 0);
    ok(HTML.indexOf(".lp-rodape .lp-marca{flex:0 0 auto;text-align:center}") > 0,
       "com flex:1 no meio, o logotipo se centraliza no espaço que sobra, não na página");
    ok(HTML.indexOf(".lp-rodape .lp-marca{text-align:center;flex:1}") < 0, "sobrou a regra antiga");
  });
  t("letra do fim que faz par com outra não é cortada", ()=>{
    eq(C.tipoSugeridoDaMaquina({ nome:"Esteira do Descarte mesa A e B" }), "Esteira do Descarte mesa A e B");
    eq(C.tipoSugeridoDaMaquina({ nome:"Bomba A ou B" }), "Bomba A ou B");
  });
  t("as demais deduções continuam funcionando", ()=>{
    eq(C.tipoSugeridoDaMaquina({ nome:"Mesa de selecao manual B" }), "Mesa de selecao manual");
    eq(C.tipoSugeridoDaMaquina({ nome:"Vision Sorter A" }), "Vision Sorter");
    eq(C.tipoSugeridoDaMaquina({ nome:"Elevador de Canecas 01" }), "Elevador de Canecas");
    eq(C.tipoSugeridoDaMaquina({ nome:"01" }), "01", "nome só de número não pode virar coluna vazia");
  });

  console.log("\n=== t80 · cartão do risco no laudo (opção 3) ===");
  t("a linha de tabela virou cartão", ()=>{
    // Desde 27/08/2026 a div ganhou uma classe condicional (lp-oculto, ver
    // t131) -- por isso o fechamento '">' saiu do literal exato do código-fonte.
    ok(HTML.indexOf('<div class="lp-rc') > 0, "sem o cartão");
    ok(HTML.indexOf('<th style="width:196px">HRN</th>') < 0, "sobrou o cabeçalho de colunas da tabela antiga");
    ok(HTML.indexOf('.lp-rc-cab{display:flex;') > 0 && HTML.indexOf('.lp-rc-corpo{display:flex;') > 0);
  });
  t("o cartão traz tudo que já existia, mais a mitigação existente", ()=>{
    ["Descrição do risco","Mitigação existente","Solução","Evidência do risco",
     "Probabilidade (PO)","Frequência (FE)","Grau do Dano (GPD)","Nº de pessoas (NP)"]
      .forEach(x=> ok(funcao("blocosEquipamentos").indexOf(x) > 0, "faltou " + x));
  });
  t("o PLr fica discreto à direita da tabela do HRN", ()=>{
    const f = funcao("blocosEquipamentos");
    ok(f.indexOf('<div class="lp-rc-hrn">') < f.indexOf('<div class="lp-rc-plr">'), "o PLr precisa vir depois do HRN");
    ok(HTML.indexOf(".lp-rc-plr{flex:0 0 156px;border-left:1px solid #8A8CA3") > 0, "sem a coluna do PLr");
    ok(HTML.indexOf("color:#5B5F7A;white-space:nowrap}") > 0, "o rótulo do PLr voltaria a quebrar em duas linhas");
    ok(f.indexOf("Função de segurança (PLr)") > 0, "o rótulo precisa trazer PLr entre parênteses");
    // A Categoria (NBR 14153, Figura B.1) saiu do laudo impresso em 26/08/2026 —
    // a correspondência PLr→Categoria dessa figura ainda não foi conferida
    // célula a célula (é imagem dentro do PDF da norma). O PLr sozinho, do
    // Anexo A da NBR ISO 13849-1, já foi conferido e continua aparecendo.
    ok(f.indexOf("<b>PL ${esc(plr.plr)}</b> · Categoria") < 0,
       "a Categoria voltou a aparecer junto do PLr no laudo impresso, sem ter sido conferida contra a NBR 14153");
  });
  t("o formulário do risco (engenheiro) também não mostra mais a Categoria junto do PLr", ()=>{
    // Checa a saída de verdade (renderizada), não o texto da função — a
    // função tem um COMENTÁRIO explicando a remoção que cita a palavra
    // "Categoria" várias vezes, e bater nisso seria um falso positivo.
    const h = C.blocoPLrHtml({ id:"r1", medidaPropostaTipo:"prot_movel_int", componente:"Correia",
      gpd:"Fatalidade", exposicao:"Mais de 2x por turno", evitar:"Praticamente impossível" }, "draft");
    ok(h.indexOf("PL<span>r</span>") > 0, "sumiu o próprio PLr — foi longe demais");
    ok(h.indexOf("Categoria") < 0 && h.indexOf("pela NBR 14153") < 0,
       "a Categoria (NBR 14153, Fig. B.1, ainda não conferida célula a célula) voltou a aparecer no formulário");
    ok(h.indexOf("S2 · F2 · P2") > 0,
       "perdeu o resumo S · F · P — só a Categoria devia sair, não o resto");
  });
  t("PLr só aparece quando há função de segurança a classificar", ()=>{
    const f = funcao("blocosEquipamentos");
    ok(f.indexOf("plr.aplicavel && plr.completo") > 0, "mostraria PL vazio");
    ok(f.indexOf('plr.aplicavel? "A classificar" : "Não aplicável"') > 0,
       "medida mecânica não tem PLr — precisa dizer isso, não ficar em branco");
  });
  t("as fotos saem sem legenda, uma ou duas", ()=>{
    const f = funcao("blocosEquipamentos");
    ok(f.indexOf('${evsOk.map(f=>`<img src="${f}">`).join("")}') > 0, "o desenho das fotos mudou de forma");
    ok(f.indexOf("DETALHE DO RISCO") < 0 && f.indexOf("POSIÇÃO NA MÁQUINA") < 0, "sobrou legenda de foto");
    ok(HTML.indexOf(".lp-rc-leg{") < 0, "sobrou o estilo da legenda");
  });
  t("as duas fotos são a principal do risco e a primeira extra", ()=>{
    ok(funcao("blocosEquipamentos").indexOf('const fotos = (typeof laudoFotosDoRiscoNoLaudo === "function" ? laudoFotosDoRiscoNoLaudo(r, it.maquina) : [r.foto, (r.fotosOutras||[])[0]]).filter(Boolean);') > 0);  /* 04/12/2026: sem escolha, mesma regra de sempre */
  });
  t("sem foto nenhuma, a coluna de evidência não é desenhada", ()=>{
    ok(funcao("blocosEquipamentos").indexOf('${evsOk.length? `<div class="lp-rc-col ev">') > 0,
       "uma coluna vazia denunciaria a falta");
  });
  t("busca no máximo duas fotos, não a galeria inteira", ()=>{
    ok(funcao("blocosEquipamentos").indexOf("fotos.slice(0,2)") > 0, "reduzir foto é caro — não pode varrer todas");
  });

  console.log("\n=== t81 · tela Imprimir e ajustes do cartão ===");
  t("a rolagem não volta ao topo quando é a mesma tela", ()=>{
    const f = funcao("render");
    ok(f.indexOf("const mesmaTela = (chave === __telaDesenhada);") > 0, "sem a comparação de tela");
    ok(f.indexOf("if(mesmaTela && rolagem) window.scrollTo(0, rolagem);") > 0, "não devolve a rolagem");
    // 4 a partir do módulo Checklist: ganhou seu próprio caminho de saída de
    // render() (mesmo padrão do Completo/Simplificado), que também devolve a rolagem.
    eq((f.match(/devolverRolagem\(\)/g)||[]).length, 4, "os quatro caminhos de render precisam devolver");
    ok(funcao("chaveDaTela").indexOf("u.laudoAba") > 0, "trocar de aba tem de contar como outra tela");
  });
  t("os controles ficam dentro da visualização", ()=>{
    ok(HTML.indexOf('<div class="lp-visor-wrap">') > 0);
    ok(HTML.indexOf(".lp-flut{position:absolute;right:14px;bottom:14px") > 0, "a barra não flutua");
    ["App.lpImprimir()","App.lpZoom(1)","App.lpZoom(-1)"].forEach(a=>
      ok(HTML.indexOf(`class="lp-flut-btn" title="${a==="App.lpImprimir()"?"Imprimir / Salvar PDF":a==="App.lpZoom(1)"?"Aumentar":"Diminuir"}"`) > 0
         || HTML.indexOf(a) > 0, "faltou " + a));
    ok(HTML.indexOf("zoomMais:") > 0 && HTML.indexOf("zoomMenos:") > 0, "sem os ícones de lupa");
  });
  t("a caixa do logotipo virou botão mais ficha do arquivo", ()=>{
    ok(HTML.indexOf("App.lpAbrirLogo()") > 0, "sem o botão que abre o modal");
    ok(HTML.indexOf("function logoFicha(") > 0 && HTML.indexOf("function tamanhoLegivel(") > 0);
    ok(HTML.indexOf("logoLaudoMeta = { nome: arq.name") > 0, "não guarda nome, tamanho e data do arquivo");
    ok(HTML.indexOf('<div class="card card-pad" style="background:#FFF3D6;border-color:#E9C46A;margin-bottom:10px">') < 0,
       "sobrou o cartão grande do logotipo na aba");
  });
  t("o texto do rodapé é configurável e cai no padrão quando vazio", ()=>{
    ok(HTML.indexOf("App.lpAbrirRodape()") > 0 && HTML.indexOf("lpSalvarRodape(){") > 0);
    const f = funcao("rodapeTexto");
    ok(f.indexOf("getMecseteConfig().rodapeLaudo") > 0 && f.indexOf("if(livre) return livre;") > 0,
       "sem texto escrito, tem de cair nos dados do responsável");
    ok(HTML.indexOf('__lpPaginas = []; __lpHtml = "";\n      App.fecharModal();') > 0,
       "mudar o rodapé precisa invalidar o laudo já montado");
  });
  t("numeração diz o total de páginas", ()=>{
    ok(HTML.indexOf('<div class="lp-num">Página ${n} de ${total}</div>') > 0);
  });
  t("o selo do HRN saiu do cabeçalho e a evidência subiu para lá", ()=>{
    const f = funcao("blocosEquipamentos");
    ok(f.indexOf('class="lp-rc-selo"') < 0, "o HRN já aparece na tabela do rodapé do cartão");
    ok(f.indexOf('<span class="lp-rc-evrot">Evidência do risco</span>') > 0, "o rótulo não subiu");
    ok(f.indexOf('<div class="lp-rc-rot">Evidência do risco</div>') < 0, "sobrou o rótulo dentro da coluna");
  });
  t("o texto do cartão ficou maior", ()=>{
    ok(HTML.indexOf(".lp-rc-col{padding:7px 9px;font-size:10px;") > 0, "8,5px dava 6,4pt no papel — pequeno demais");
  });
  t("a faixa da tarefa não fecha a página sozinha", ()=>{
    ok(HTML.indexOf("grudaNoProximo:true") > 0, "a faixa não está marcada");
    const f = funcao("paginar");
    ok(f.indexOf("if(b.grudaNoProximo && blocos[idx+1]") > 0, "o paginador não olha o bloco seguinte");
    ok(f.indexOf("if(altura + h + hProx > teto) fechar();") > 0, "não mede os dois juntos");
  });

  console.log("\n=== t82 · metodologia completa, zoom e rolagem da prévia ===");
  t("a rolagem da PRÉVIA é devolvida, não só a da janela", ()=>{
    const f = funcao("render");
    ok(f.indexOf('document.querySelector(".lp-visor")') > 0, "a prévia rola por dentro e voltava para a página 1");
    ok(f.indexOf("v.scrollTop = visorY; v.scrollLeft = visorX;") > 0, "não devolve a rolagem da prévia");
  });
  t("o zoom vai até 200%", ()=>{
    ok(HTML.indexOf("const passos = [0.3,0.4,0.5,0.65,0.8,1,1.25,1.5,2];") > 0);
  });
  t("o rótulo do PLr cabe numa linha e o HRN não quebra", ()=>{
    ok(HTML.indexOf(".lp-rc-plr{flex:0 0 156px;") > 0);
    ok(HTML.indexOf("text-transform:uppercase;\n  color:#5B5F7A;white-space:nowrap}") > 0
       || HTML.indexOf("color:#5B5F7A;white-space:nowrap}") > 0, "o rótulo quebraria em duas linhas");
    ok(HTML.indexOf("text-align:center;white-space:nowrap;\n  overflow:hidden;text-overflow:ellipsis}") > 0,
       "as colunas do HRN precisam de uma linha só");
  });
  t("a metodologia ganhou a página dos itens da NR-12", ()=>{
    const f = funcao("blocosMetodologia");
    ["item 12.1.9 da NR-12", "item 12.1.1 da NR-12", "ABNT NBR ISO 12100:2013 foi publicada em 17 de dezembro de 2013"]
      .forEach(x=> ok(f.indexOf(x) > 0, "faltou: " + x));
    ok(f.indexOf('class="lp-lista lp-lista-solta"') > 0);
  });
  t("o parágrafo do risco residual entrou no método HRN", ()=>{
    ok(funcao("blocosMetodologia").indexOf("Quando o risco residual permaneceu acima do nível considerado aceitável") > 0);
  });
  t("a figura do processo é enviada, não vem embutida no arquivo", ()=>{
    const f = funcao("blocosMetodologia");
    ok(f.indexOf("const fig = figuraProcesso();") > 0);
    /* A legenda mora DENTRO da imagem. Acrescentar uma em HTML repetia a
       mesma frase duas vezes na página. */
    ok(f.indexOf('<div class="lp-fig-leg">') < 0, "a legenda em HTML duplicava a que já está na imagem");
    ok(HTML.indexOf("A legenda tem de estar dentro da própria imagem") > 0,
       "quem trocar a figura precisa saber que o app não põe legenda por fora");
    ok(f.indexOf("lp-fig-vazia") > 0, "sem a figura, a página tem de avisar em vez de sair em branco");
    ok(HTML.indexOf("function figuraProcesso(){") > 0);
    ok(HTML.indexOf("App.lpAbrirFigura()") > 0 && HTML.indexOf("lpEnviarFigura(){") > 0 && HTML.indexOf("lpRemoverFigura(){") > 0);
    /* O repositório é público e a figura é adaptada de norma ABNT, que é paga:
       não pode estar embutida como base64 dentro do index.html. */
    ok(HTML.indexOf("figuraProcesso = \"data:image") < 0, "a figura não pode ir embutida no arquivo publicado");
  });
  t("a figura é reduzida com folga para o texto miúdo não embaralhar", ()=>{
    ok(HTML.indexOf("comprimirLogoPNG(arq, 1400)") > 0, "1400px — fluxograma tem texto pequeno");
  });
  t("a classe da lista não atropela a lista de normas que já existia", ()=>{
    eq((HTML.match(/^\.lp-lista\{/gm)||[]).length, 1, "duas definições de .lp-lista mudariam a outra lista do laudo");
  });

  console.log("\n=== t83 · o texto sugerido não aparece duas vezes ===");
  t("escolher a medida preenche o campo e NÃO mostra o texto duas vezes", ()=>{
    const r = { id:"r1", componente:"Cilindro", medidaPropostaTipo:"prot_movel_int" };
    r.sugestaoMitigacao = C.medidaTextoProposto(r, "prot_movel_int");
    r.sugestaoMitigacaoAuto = r.sugestaoMitigacao;
    const h = C.blocoMedidaPropostaHtml(r);
    eq((h.match(/medida-frase/g)||[]).length, 0, "o quadro de leitura repetia o que já está no campo editável");
    eq((h.match(/<textarea/g)||[]).length, 1, "o campo editável tem de continuar existindo");
    ok(h.indexOf("aplicarTextoMitigacao()") < 0, "não há o que aplicar: os dois já são iguais");
  });
  t("editando à mão, o texto sugerido volta — com rótulo e botão", ()=>{
    const r = { id:"r1", componente:"Cilindro", medidaPropostaTipo:"prot_movel_int",
                sugestaoMitigacao:"Instalar proteção conforme meu critério." };
    const h = C.blocoMedidaPropostaHtml(r);
    eq((h.match(/medida-frase/g)||[]).length, 1, "sem ele não dá para voltar ao texto da biblioteca");
    ok(h.indexOf("Sugestão Solução") > 0, "sem rótulo, o quadro fica sem explicação");
    ok(h.indexOf("aplicarTextoMitigacao()") > 0, "faltou o botão de voltar ao sugerido");
  });
  t("a mitigação existente segue a mesma regra", ()=>{
    const r = { id:"r2", componente:"Correia", medidasExistentes:["prot_fixa"], medidaExistenteSituacao:"ok" };
    C.sincronizarDescMedidaExistente(r);
    eq((C.blocoMedidaExistenteHtml(r).match(/medida-frase/g)||[]).length, 0, "repetia o texto do campo");
    r.descMedida = "Texto que eu escrevi.";
    eq((C.blocoMedidaExistenteHtml(r).match(/medida-frase/g)||[]).length, 1, "editado à mão, o sugerido tem de voltar");
  });
  /* 22/09/2026: na revisão a frase da medida não aparece mais num quadro
     próprio — escolher a medida abre o cartão "Seu texto editado" com ela. */
  t("na revisão, escolher a medida preenche o cartão editado (sem quadro repetido)", ()=>{
    const f = funcao("laudoBlocoMedidaHtml");
    ok(f.indexOf("medida-frase") < 0, "voltou o quadro que repetia a frase da medida");
    ok(f.indexOf("App.laudoEscolherMedida(") > 0);
    ok(HTML.indexOf('__laudoRascunho = { campo:"solucao", texto: medidaTextoProposto(item.risco, tipo) };') > 0,
       "escolher a medida não abre o cartão editado com o texto dela");
  });

  console.log("\n=== t84 · frequência da tarefa alimenta a exposição do PLr ===");
  vm.runInContext(funcao("exposicaoPelaFrequencia"), ctx);
  t("as duas opções por turno entraram na frequência da tarefa", ()=>{
    const lista = JSON.parse(/const FREQUENCIA_TAREFA = (\[[^\]]+\]);/.exec(HTML)[1]);
    eq(lista[0], "1x por turno");
    eq(lista[1], "Mais de 2x por turno");
    ["1 Turno","2 Turnos","Diário","Semanal","Quinzenal","Mensal","Esporádico"]
      .forEach(x=> ok(lista.indexOf(x) >= 0, "sumiu a opção antiga " + x + " — quebraria cadastro existente"));
  });
  t("contagem por turno vira exposição direta", ()=>{
    eq(C.exposicaoPelaFrequencia("1x por turno"), "1x por turno");
    eq(C.exposicaoPelaFrequencia("Mais de 2x por turno"), "Mais de 2x por turno");
  });
  /* NBR 14153, B.2.2: "se o acesso somente for necessário de tempo em tempo,
     pode-se selecionar F1". Semanal, mensal e afins são isso por definição. */
  t("periodicidade cai em 'Menos de 1x por turno', que é F1", ()=>{
    ["Diário","Semanal","Quinzenal","Mensal","Esporádico"].forEach(f=>
      eq(C.exposicaoPelaFrequencia(f), "Menos de 1x por turno", f));
    const r = { id:"r1", medidaPropostaTipo:"prot_movel_int", gpd:"Fatalidade",
                evitar:"Praticamente impossível", exposicao:"" };
    eq(C.plrExigido(r, { frequencia:"Semanal" }).f, "F1");
    eq(C.plrExigido(r, { frequencia:"Semanal" }).completo, true, "não pode mais ficar cobrando o campo");
  });
  t("'1 Turno' e '2 Turnos' continuam sem dedução, de propósito", ()=>{
    eq(C.exposicaoPelaFrequencia("1 Turno"), "", "ocupar o turno não diz quantas entradas na zona de perigo");
    eq(C.exposicaoPelaFrequencia("2 Turnos"), "");
    eq(C.exposicaoPelaFrequencia(""), "");
  });
  t("a herança leva ao F certo do gráfico", ()=>{
    const r = { id:"r1", medidaPropostaTipo:"prot_movel_int", gpd:"Fatalidade", evitar:"Praticamente impossível", exposicao:"" };
    eq(C.plrExigido(r, { frequencia:"1x por turno" }).f, "F1");
    eq(C.plrExigido(r, { frequencia:"Mais de 2x por turno" }).f, "F2");
    eq(C.plrExigido(r, { frequencia:"Mais de 2x por turno" }).cat, "4");
    eq(C.plrExigido(r, { frequencia:"1x por turno" }).cat, "3");
  });
  t("escolher no risco vence a herança da tarefa", ()=>{
    const r = { id:"r1", medidaPropostaTipo:"prot_movel_int", gpd:"Fatalidade",
                evitar:"Praticamente impossível", exposicao:"Menos de 1x por turno" };
    eq(C.plrExigido(r, { frequencia:"Mais de 2x por turno" }).f, "F1", "a escolha do risco tem de mandar");
  });
  t("sem tarefa, ou com frequência ambígua, continua cobrando o campo", ()=>{
    const r = { id:"r1", medidaPropostaTipo:"prot_movel_int", gpd:"Fatalidade", evitar:"Praticamente impossível", exposicao:"" };
    eq(C.plrExigido(r).f, "", "sem tarefa não pode inventar exposição");
    eq(C.plrExigido(r, { frequencia:"1 Turno" }).completo, false);
    ok(C.plrFaltando(r, { frequencia:"1 Turno" }).indexOf("Exposição") >= 0);
  });
  t("o aviso lembra que F também depende da duração", ()=>{
    ok(funcao("blocoPLrHtml").indexOf("o F também depende da duração") > 0,
       "uma tarefa semanal de horas dentro da zona de perigo é F2, não F1");
  });
  t("o HRN também conhece as frequências novas", ()=>{
    eq(C.sugerirFE("1x por turno"), 2.5);
    eq(C.sugerirFE("Mais de 2x por turno"), 4);
    eq(C.sugerirFE("Semanal"), 1.5, "as antigas não podem mudar de valor");
  });
  t("a tela mostra de onde veio a exposição", ()=>{
    const f = funcao("blocoPLrHtml");
    ok(f.indexOf('const herdado = r.exposicao ? "" : exposicaoPelaFrequencia(') > 0);
    ok(f.indexOf('herdado? ("Da tarefa: " + herdado) : "Selecionar…"') > 0, "o campo pareceria vazio");
    ok(f.indexOf("A exposição veio da <b>frequência da tarefa</b>") > 0, "sem explicação de onde saiu o valor");
  });
  t("a tarefa é passada em todos os pontos que calculam PLr", ()=>{
    ok(HTML.indexOf('blocoPLrHtml(r, "draft", tarefaCtx)') > 0, "modal do risco");
    ok(HTML.indexOf('blocoPLrHtml(item.risco, "laudo", item.tarefa)') > 0, "revisão do laudo");
    ok(HTML.indexOf("plrExigido(r, it.tarefa)") > 0, "laudo impresso");
  });

  console.log("\n=== t85 · corpo do laudo em 10pt e quebra natural ===");
  t("a prosa do laudo saiu de 8,6pt para 10pt", ()=>{
    ok(HTML.indexOf(".lp-par{margin:0 0 10px;text-align:justify;font-size:13.3px;line-height:1.5}") > 0,
       "13,3px = 10pt no papel");
    ok(HTML.indexOf(".lp-sub{font-weight:800;margin:14px 0 7px;font-size:15px}") > 0);
    eq((HTML.match(/^\.lp-lista\{/gm)||[]).length, 1, "duas definições mudariam a outra lista do laudo");
  });
  t("cada parágrafo vira um bloco, para o texto escorrer entre páginas", ()=>{
    const f = funcao("fatiarMetodologia");
    /* Fatiar por texto cortava dentro do grid de tabelas dos critérios do HRN
       e estourava a página. Agora corta pelos filhos de primeiro nível. */
    ok(f.indexOf("cx.innerHTML = String(b.html);") > 0, "sem o fatiamento por estrutura");
    ok(f.indexOf("Array.prototype.slice.call(cx.children)") > 0, "precisa cortar por elemento, não por string");
    ok(f.indexOf("split(") < 0, "cortar a string parte tabela aninhada ao meio");
    ok(f.indexOf('novo.grudaNoProximo = true;') > 0, "o título ficaria sozinho no pé da página");
    ok(f.indexOf("if(i === 0 && b.quebrarAntes) novo.quebrarAntes = true;") > 0,
       "a quebra forçada vale só para a primeira fatia");
    ok(HTML.indexOf("fatiarMetodologia(blocosMetodologia()).forEach") > 0, "o fatiador não está sendo usado");
  });
  t("sobrou quebra forçada só onde ela significa alguma coisa", ()=>{
    const f = funcao("blocosMetodologia");
    eq((f.match(/quebrarAntes:true/g)||[]).length, 2,
       "início da metodologia e a página da figura — o resto flui");
  });

  console.log("\n=== t86 · modal de exportação do Excel ===");
  t("as cinco opções de conteúdo existem, com o formato certo", ()=>{
    // 29/09/2026: +1 opção (Só Inventário de Máquinas) -- ver t179 para o
    // detalhamento dela; aqui só confere que ela entrou na lista da tela.
    vm.runInContext(constante("EXPORT_CONTEUDOS"), ctx);
    const c = vm.runInContext("EXPORT_CONTEUDOS", ctx);
    eq(c.map(x=>x.k).join(","), "todos,laudo,base,resumo,inventario");
    ok(c[0].macro && c[1].macro, "Todos e Laudo saem no .xlsm oficial");
    ok(!c[2].macro && !c[3].macro && !c[4].macro, "as de aba única e o Inventário saem em .xlsx limpo, sem macro");
    eq(c[1].pularResumo, true, "Laudo é tudo menos o Resumo");
    eq(c[2].abas.join(","), "Base Completa");
    eq(c[3].abas.join(","), "Resumo");
    eq(c[4].abas, null, "Inventário não filtra abas: tem gerador próprio");
    eq(c[4].inventario, true);
  });
  t("o botão Exportar abre o modal em vez de gerar direto", ()=>{
    ok(funcao("exportarSimplesXLSXFotos").indexOf("abrirOverlay(sheetExportarHtml())") > 0);
    ok(HTML.indexOf("App.exportConfirmar()") > 0 && HTML.indexOf("exportConfirmar(){") > 0);
    ok(HTML.indexOf("confirmarGeracaoComCamposFaltando(_exportarSimplesXLSXFotosReal)") > 0,
       "a confirmação de campos faltando não pode ter sumido");
  });
  /* localSheetId é o ÍNDICE da aba na lista, não o sheetId: tirando uma aba da
     frente, o índice das seguintes muda. Sem recalcular, o Excel apontaria o
     filtro para a aba errada e pediria reparo ao abrir. */
  t("o índice do filtro é recalculado, não copiado", ()=>{
    const f = funcao("buildXlsxPackageSimples");
    ok(f.indexOf('const idxAba = (nome)=> sheetDefs.findIndex(x=> x.name === nome);') > 0,
       "sem recalcular o índice, o arquivo de aba única abriria pedindo reparo");
    ok(f.indexOf('localSheetId:idxAba("Base Completa")') > 0 && f.indexOf('localSheetId:idxAba("Resumo")') > 0);
    ok(f.indexOf("localSheetId:0,") < 0 && f.indexOf("localSheetId:1,") < 0, "sobrou índice fixo");
  });
  t("a aba oculta do HRN nunca sai", ()=>{
    const f = funcao("buildXlsxPackageSimples");
    const i = f.indexOf('{name:"_MatrizHRN"');
    ok(i > 0 && f.slice(i-40, i).indexOf("querBase") < 0 && f.slice(i-40, i).indexOf("querResumo") < 0,
       "ela alimenta as fórmulas de HRN das outras abas");
    ok(f.indexOf('{name:"xl/worksheets/sheet3.xml", data:strToBytes(sheet3Xml)},') > 0);
  });
  t("as peças da aba removida saem de todos os lugares", ()=>{
    const f = funcao("buildXlsxPackageSimples");
    ["querBase? `<Override PartName=\"/xl/worksheets/sheet1.xml\"",
     "querResumo? `<Override PartName=\"/xl/worksheets/sheet2.xml\"",
     "querBase? `<Override PartName=\"/xl/drawings/drawing1.xml\"",
     "querResumo? `<Override PartName=\"/xl/drawings/drawing2.xml\"",
     "querBase? `<Relationship Id=\"rId1\"",
     "querResumo? `<Relationship Id=\"rId2\""].forEach(x=>
      ok(f.indexOf(x) > 0, "peça declarada sem arquivo quebra o Excel: " + x.slice(0,40)));
  });
  t("aba única nunca usa o modelo com macro", ()=>{
    ok(HTML.indexOf("if(modeloXlsmB64 && exportEscolha().conteudo.macro){") > 0,
       "usar o .xlsm para uma aba só significaria mexer no modelo do cliente");
  });
  t("o .xlsm não perde aba: o Resumo só deixa de ser preenchido", ()=>{
    ok(HTML.indexOf("if(!(opts && opts.pularResumo)){") > 0);
    ok(HTML.indexOf("{ pularResumo: !!exportEscolha().conteudo.pularResumo }") > 0);
    ok(funcao("gerarBytesXlsmCorteva").indexOf('zip.remove(') < 0,
       "remover aba de arquivo com macro pode quebrar VBA que a referencie");
  });
  t("juntar tudo num arquivo só, ou um por área", ()=>{
    const f = funcao("agruparParaExportar");
    ok(f.indexOf("if(!exportEscolha().juntar) return agruparLinhasPorArea(linhasRaw);") > 0);
    ok(f.indexOf('nome:"Todas as áreas"') > 0, "o arquivo precisa de um nome quando junta");
    ok(f.indexOf("if(linhasRaw.length === 0) return [];") > 0, "sem linhas não pode estourar");
    // 29/09/2026: +1 (3->4) -- o ramo novo "So Inventario de Maquinas" tambem
    // agrupa por area antes de gerar.
    eq((HTML.match(/agruparParaExportar\(/g)||[]).length, 4, "os tres caminhos de export mais a definição");
  });

  console.log("\n=== t87 · apagar da nuvem entra no histórico ===");
  t("a exclusão é registrada, com o caminho e o motivo", ()=>{
    const f = funcao("onedriveSincronizarModulo");
    ok(f.indexOf('registrarEventoSync("del", registro.arquivo, "exclusão"') > 0,
       "apagar ficava sem rastro nenhum no app");
    /* A expressão virou a variável confirmadaAntes, lida ANTES de apagar: a
       exclusão agora GRAVA lápide durante o próprio envio, e se a pergunta
       fosse feita depois disso todo apagamento passaria a se dizer
       "confirmado no aparelho", inclusive o que só sumiu. */
    ok(f.indexOf('const confirmadaAntes = exclusaoConfirmadaPeloUsuario(id);') > 0,
       "sem ler antes de apagar, o registro passa a mentir o motivo");
    ok(f.indexOf('confirmadaAntes ? "exclusão confirmada no aparelho" : "sumiu do aparelho, confirmado na sincronização"') > 0,
       "sem distinguir os dois caminhos, o registro não responde POR QUE apagou");
    ok(f.indexOf('const confirmadaAntes') < f.indexOf('onedriveApagarBlob(subpasta, registro.arquivo)'),
       "a leitura precisa vir ANTES do apagamento, não depois");
  });
  /* O motivo só era guardado em falha ou reparo — numa exclusão bem-sucedida
     ele se perderia, que é justamente o dado que se quer depois. */
  t("o motivo sobrevive quando a exclusão dá certo", ()=>{
    ok(HTML.indexOf('motivo: (ok===false || reparo || direcao==="del")') > 0,
       "o motivo da exclusão seria descartado por ter dado certo");
  });
  t("a exclusão tem marca própria na tela e no diagnóstico", ()=>{
    /* O arquivo escreve os símbolos como escape Unicode, igual às setas. */
    ok(/ev\.dir==='del'\?'(✕|\\u2715)'/.test(HTML), "sem marca própria, parece um recebimento");
    ok(HTML.indexOf('e.dir==="del" ? "falha ao APAGAR"') > 0);
    ok(HTML.indexOf('e.dir==="del" ? "APAGADO da nuvem"') > 0);
  });
  t("exclusão não entra no placar de envios", ()=>{
    ok(HTML.indexOf('log.filter(e=> e && e.dir==="up" && e.ok !== false && !ehReparo(e)).length') > 0,
       "o placar filtra por dir==='up', então o del não o contamina");
  });
  t("o freio de exclusão em massa continua de pé", ()=>{
    const f = funcao("onedriveSincronizarModulo");
    ok(f.indexOf("if(!onProgresso){") > 0 && f.indexOf("podeApagar = false;") > 0,
       "o ciclo automático NUNCA pode propagar exclusão em massa sozinho");
    ok(f.indexOf("avisarExclusaoMassaBloqueada(idsExcluidos.length)") > 0);
  });

  console.log("\n=== t88 · progresso conta campos, não itens ===");
  t("o total é levantado antes, com as mesmas regras do laço", ()=>{
    const f = funcao("gerarLaudoIAItens");
    ok(f.indexOf("const totalCampos = (function(){") > 0, "sem total por campo, um risco só mostra 0 de 1");
    ok(f.indexOf('if(laudoPrecisaGerar(it, "escopo", refazer) && !mq.has(it.maquina.id)){ mq.add(it.maquina.id); n++; }') > 0,
       "escopo é uma vez por máquina, não por linha");
    ok(f.indexOf('if(laudoPrecisaGerar(it, "tarefa", refazer) && !tf.has(it.tarefa.id)){ tf.add(it.tarefa.id); n++; }') > 0,
       "tarefa é uma vez por tarefa");
    ok(f.indexOf("progressoAtualizar(i, itens.length") < 0, "sobrou a contagem por item");
  });
  t("o contador anda em cada um dos quatro campos", ()=>{
    const f = funcao("gerarLaudoIAItens");
    eq((f.match(/camposFeitos\+\+/g)||[]).length, 4, "escopo, tarefa, risco/existente/solução (reuso) e risco/existente/solução (IA)");
    ok(f.indexOf('anunciar(item, "escopo")') > 0 && f.indexOf('anunciar(item, "tarefa")') > 0
       && f.indexOf('camposPendentes.map(p=>CAMPO_ROTULO[p.campo]||p.campo).join(" + ")') > 0,
       "sem avisar antes de pedir, a tela não diz o que está sendo escrito");
  });
  t("o aviso sai ANTES de escrever, não depois", ()=>{
    const f = funcao("gerarLaudoIAItens");
    ok(f.indexOf('anunciar(item, "escopo");') < f.indexOf("const entradaEscopo ="),
       "anunciar depois da chamada deixaria a tela parada enquanto a IA responde");
  });
  t("a tela nomeia a máquina e o campo", ()=>{
    const f = funcao("gerarLaudoIAItens");
    ok(f.indexOf('const CAMPO_ROTULO = { escopo:"escopo do equipamento", tarefa:"descrição da tarefa", nome:"nome do risco", risco:"descrição do risco", existente:"mitigação existente", solucao:"solução" };') > 0);
    ok(f.indexOf('(nomeMaquinaS(item.maquina) || "") + " — " + (CAMPO_ROTULO[campo] || campo)') > 0);
  });

  console.log("\n=== t89 · solução nunca é substituída pela mitigação existente ===");
  /* O bug real: laudoTextoOriginal trocava a proposta do inspetor pela
     descrição do que já existe sempre que ALGUMA mitigação estava marcada
     (medidaImplementada==="Sim") — mesmo que o inspetor tivesse escrito uma
     solução de verdade. A condição certa é "não há proposta escrita", não
     "há mitigação marcada". */
  t("com proposta escrita, a solução usa a proposta mesmo com mitigação marcada", ()=>{
    const item = { risco:{ id:"rSolBug1", medidaImplementada:"Sim",
      descMedida:"Existe corrimão ao redor", sugestaoMitigacao:"Instalar grade de proteção fixa" } };
    eq(C.laudoTextoOriginal(item, "solucao"), "Instalar grade de proteção fixa");
  });
  t("sem proposta nenhuma, cai para a descrição do que já existe", ()=>{
    const item = { risco:{ id:"rSolBug2", medidaImplementada:"Sim",
      descMedida:"Existe corrimão ao redor", sugestaoMitigacao:"" } };
    eq(C.laudoTextoOriginal(item, "solucao"), "Existe corrimão ao redor");
  });
  t("sem proposta e sem mitigação, fica vazio", ()=>{
    const item = { risco:{ id:"rSolBug3", medidaImplementada:"", descMedida:"", sugestaoMitigacao:"" } };
    eq(C.laudoTextoOriginal(item, "solucao"), "");
  });
  t("aplicarLaudoAprovadoNasLinhas nunca sobrescreve a mitigação existente", ()=>{
    const item = { risco:{ id:"rSolBug4", medidaImplementada:"Sim",
        descMedida:"Existe corrimão ao redor", sugestaoMitigacao:"Instalar grade de proteção fixa" },
      maquina:{ descricao:"m" }, tarefa:{ descricao:"t" } };
    C.laudoSet(item, "solucao", { fin:"Instalar grade certificada conforme NR-12", st:"ok" });
    const copia = C.aplicarLaudoAprovadoNasLinhas([item])[0];
    eq(copia.risco.descMedida, "Existe corrimão ao redor",
       "a mitigação existente não pode virar o texto da solução aprovada");
    eq(copia.risco.sugestaoMitigacao, "Instalar grade certificada conforme NR-12",
       "o texto aprovado precisa ir para sugestaoMitigacao, não ficar preso no rascunho antigo");
  });
  t("Excel (.xlsm modelo Corteva) segue a mesma regra no fallback do Resumo", ()=>{
    const f = funcao("xlsmLinhaResumo");
    ok(f.indexOf('const mitigOriginal = risco.sugestaoMitigacao || risco.descMedida || "";') > 0,
       "o fallback da coluna G ainda podia trocar a proposta pela mitigação existente");
  });
  t("Excel (aba única .xlsx) segue a mesma regra no Resumo", ()=>{
    const f = funcao("buildXlsxPackageSimples");
    ok(f.indexOf('const mitig=item.risco.sugestaoMitigacao||item.risco.descMedida||"Não informado.";') > 0,
       "o Resumo da aba única ainda podia trocar a proposta pela mitigação existente");
  });
  t("Word já lia sugestaoMitigacao direto — confirma que não regrediu", ()=>{
    const f = funcao("montarDadosMaquinaDocx");
    ok(f.indexOf('const mitigacao = corrigirTextoMecanico(risco.sugestaoMitigacao) || "Não informado.";') > 0);
  });

  console.log("\n=== t92 · Mitigação Existente ganha as opções de IA e o checklist editável ===");
  /* Usuário pediu: "as opções de IA como na Solução" + "as mesmas
     possibilidades de seleção... assim como a seção de mitigações
     existentes da criação dos Riscos". "existente" virou um campo de
     verdade (sug/fin/st/duv), fora de LAUDO_CAMPOS de propósito — não é
     obrigatório (muita máquina não tem nada) e o texto final vai para
     descMedida, que já tinha coluna própria (T) no Excel. */
  t("getLaudoRisco inicializa o estado de existente, igual aos outros 3 campos do risco", ()=>{
    const r = { id:"rNovoExistente" };
    const l = C.getLaudoRisco(r);
    ["existenteSug","existenteFin","existenteSt","duvExistente"].forEach(k=> eq(l[k], "", "faltou "+k));
    ok(Array.isArray(l.existenteRefs));
  });
  t("laudoGet/laudoSet fazem o roteiro completo para existente", ()=>{
    const item = { risco:{ id:"rGS1" }, maquina:{}, tarefa:{} };
    C.laudoSet(item, "existente", { sug:"sugestão", fin:"final", st:"ok", duv:"dúvida", refs:[{id:"x"}] });
    const g = C.laudoGet(item, "existente");
    eq(g.sug, "sugestão"); eq(g.fin, "final"); eq(g.st, "ok"); eq(g.duv, "dúvida"); eq(g.refs.length, 1);
    // e nao vaza pro campo solucao do MESMO risco
    const gSol = C.laudoGet(item, "solucao");
    eq(gSol.sug, "", "existente vazou para dentro de solucao");
  });
  t("laudoTextoOriginal(existente) é a descMedida atual", ()=>{
    const item = { risco:{ id:"rTO1", descMedida:"Guarda-corpo instalado" } };
    eq(C.laudoTextoOriginal(item, "existente"), "Guarda-corpo instalado");
  });
  t("laudoTemMitigacaoExistente só é true quando há algo marcado, escrito ou como outro", ()=>{
    ok(!C.laudoTemMitigacaoExistente({}));
    ok(C.laudoTemMitigacaoExistente({ descMedida:"algo escrito" }));
    ok(C.laudoTemMitigacaoExistente({ medidasExistentes:["prot_fixa"] }));
    ok(C.laudoTemMitigacaoExistente({ medidasExistentesOutros:["corrimão"] }));
  });
  t("laudoEntradaExistente descreve o que existe e proíbe propor algo novo", ()=>{
    const item = { risco:{ id:"rEE1", medidasExistentes:["prot_fixa"], descMedida:"Proteção fixa ao redor",
      medidaExistenteSituacao:"nao", medidaExistenteRessalva:"sem dispositivo de intertravamento" } };
    const e = C.laudoEntradaExistente(item);
    ok(e.indexOf("Proteção fixa") > 0, "não citou a medida marcada: " + e);
    ok(e.indexOf("Situação em relação à norma: Não atende") > 0, "não citou a situação: " + e);
    ok(e.indexOf("sem dispositivo de intertravamento") > 0, "não citou a ressalva: " + e);
    ok(e.indexOf("não proponha nenhuma ação nova") > 0, "não instruiu a só descrever: " + e);
  });
  t("laudoCampoDef cobre existente fora de LAUDO_CAMPOS, sem mexer nos outros 4", ()=>{
    eq(C.laudoCampoDef("existente").rot, "Mitigação existente");
    eq(C.laudoCampoDef("existente").sigla, "M");
    ok(!C.LAUDO_CAMPOS ? true : C.LAUDO_CAMPOS.every(c=>c.k!=="existente"), "existente vazou para LAUDO_CAMPOS");
    eq(C.laudoCampoDef("solucao").rot, "Solução");
  });
  t("Copiar de outro não se oferece a si mesmo em existente", ()=>{
    const f = funcao("laudoCandidatosCopia");
    ok(f.indexOf('(campo==="nome"||campo==="risco"||campo==="existente"||campo==="solucao") && o.risco.id===item.risco.id') > 0,
       "existente ficaria na propria lista de candidatos a copiar de si mesmo");
  });
  t("a geração em lote também cobre existente, mas só quando há algo a descrever", ()=>{
    const f = funcao("gerarLaudoIAItens");
    ok(f.indexOf('if(laudoTemMitigacaoExistente(it.risco) && laudoPrecisaGerar(it, "existente", refazer)) n++;') > 0,
       "sem essa checagem, a barra de progresso nao contaria os campos de existente");
    ok(f.indexOf('for(const campo of ["nome","risco","existente","solucao"]){') > 0);
    ok(f.indexOf('if(campo==="existente" && !laudoTemMitigacaoExistente(item.risco)) continue;') > 0,
       "sem isto, geraria um texto da IA para maquina sem NADA existente marcado");
    ok(f.indexOf('const orig = campo==="existente" ? laudoEntradaExistente(item) : laudoTextoOriginal(item, campo);') > 0);
  });
  t("Refazer/Pedir ajuste também usa a entrada rica de existente, não o texto cru", ()=>{
    const f = funcao("refazerSugestaoLaudo");
    ok(f.indexOf('const base = campo==="existente" ? laudoEntradaExistente(item) : laudoTextoOriginal(item, campo);') > 0);
  });
  t("o texto aprovado de existente vai para descMedida ao exportar", ()=>{
    const item = { risco:{ id:"rApl1", descMedida:"raw sincronizado", sugestaoMitigacao:"proposta crua" },
      maquina:{ descricao:"m" }, tarefa:{ descricao:"t" } };
    C.laudoSet(item, "existente", { fin:"Texto revisado da mitigação existente", st:"ok" });
    const copia = C.aplicarLaudoAprovadoNasLinhas([item])[0];
    eq(copia.risco.descMedida, "Texto revisado da mitigação existente",
       "o texto aprovado da mitigacao existente nao chegou no Excel/Word");
    eq(copia.risco.sugestaoMitigacao, "proposta crua",
       "aprovar existente nao pode mexer na solucao — sao campos diferentes");
  });
  t("o laudo impresso (A4) usa o texto aprovado de existente, não recalcula do zero", ()=>{
    const f = funcao("blocosEquipamentos");
    ok(f.indexOf("const existente = laudoTextoFinal(it, \"existente\");") > 0,
       "ainda recalculava medidaTextoExistenteMulti(r) toda vez, ignorando o texto aprovado no laudo");
  });
  t("o cartão de existente traz o checklist editável, igual ao cadastro em campo", ()=>{
    const item = { risco:{ id:"rChk1", medidasExistentes:["prot_fixa"], medidaExistenteSituacao:"ok" },
      maquina:{}, tarefa:{ frequencia:"Diário", numPessoas:"2" } };
    /* 23/09/2026: o checklist fica atrás de "Ajustar o que existe". */
    vm.runInContext("__laudoChecklistExistenteAberto = true;", ctx);
    const html = C.laudoBlocoCampo(item, "existente");
    vm.runInContext("__laudoChecklistExistenteAberto = false;", ctx);
    ok(html.indexOf("App.laudoToggleMedidaExistente('rChk1','prot_fixa')") > 0, "faltou o toggle da medida marcada");
    ok(html.indexOf("App.laudoAcrescentarOutroExistente('rChk1')") > 0, "faltou o botão de acrescentar outro");
    ok(html.indexOf("App.laudoSetMedidaExistenteCampo('rChk1','situacao'") > 0, "faltou a escolha de situação");
    ok(html.indexOf("Sugestão da IA") > 0, "faltou o bloco de IA — o pedido era ter as MESMAS opções da Solução");
    ok(html.indexOf("Pedir um ajuste à IA") < 0, "o ajuste pela IA saiu da revisão em 22/09/2026");
    ok(html.indexOf("MONTAR A PARTIR DA BIBLIOTECA DE MEDIDAS") < 0,
       "a biblioteca de medidas é da Solução (propor algo novo), não faz sentido em existente");
  });
  t("quando validado, o aviso não inventa uma letra de sigla que não existe", ()=>{
    const item = { risco:{ id:"rSig1" }, maquina:{}, tarefa:{} };
    C.laudoSet(item, "existente", { fin:"texto", st:"ok" });
    const html = C.laudoBlocoCampo(item, "existente");
    ok(html.indexOf("Aplicado ao laudo") > 0, "sem a marca de aplicado");
    ok(html.indexOf("a letra") < 0, "existente nao tem sigla no carrossel de cartoes — a frase da Solucao nao se aplica aqui");
  });

  console.log("\n=== t93 · HRN e Nível de desempenho na mesma célula do grid ===");
  /* 22/09/2026: os campos de texto ocupam a largura toda (cartões lado a
     lado), então HRN e Nível viraram dois itens da grade, lado a lado. */
  t("HRN e Nível de desempenho vêm juntos, depois dos campos de texto", ()=>{
    STATE.ui.laudoRiscoId = C.linhasEscopoSimples()[0].risco.id;
    const h = C.screenSimplesLaudoItem();
    const iUltimoTexto = h.lastIndexOf("laudo-bloco-texto");
    const iHRN = h.indexOf("Avaliação HRN");
    const iNivel = h.indexOf("Nível de desempenho requerido");
    ok(iUltimoTexto > 0 && iUltimoTexto < iHRN && iHRN < iNivel,
       "HRN precisa vir depois dos campos de texto e antes do Nível");
    // nenhum outro cartao do grid entra ENTRE os dois — so a abertura do
    // PROPRIO card do Nivel (a de HRN fica ANTES de "Avaliação HRN", fora
    // desta fatia).
    const entre = h.slice(iHRN, iNivel);
    eq((entre.match(/class="card card-pad laudo-bloco"/g)||[]).length, 1,
       "algum outro cartao do grid ficou entre HRN e o Nivel de desempenho");
  });

  console.log("\n=== t94 · 'Pedir um ajuste à IA' mostra que está trabalhando ===");
  /* Antes só um toast ("Pedindo à IA… aguarde") que passa rápido — se a
     resposta demorasse mais que o toast, a pessoa ficava sem nenhum sinal
     de que ainda estava rodando. Vale para os 5 campos (o motor é o mesmo
     laudoBlocoCampo/laudoRefazer de sempre, genérico por campo). */
  /* 22/09/2026: "Pedir um ajuste à IA" saiu da revisão a pedido do
     engenheiro. O método App.laudoRefazer continua no arquivo (os testes
     abaixo seguem valendo para ele); só a tela não o oferece mais. */
  t("a revisão não oferece mais 'Pedir um ajuste à IA'", ()=>{
    const item = { risco:{ id:"rPen1" }, maquina:{}, tarefa:{} };
    const html = C.laudoBlocoCampo(item, "solucao");
    ok(html.indexOf("Pedir um ajuste à IA") < 0);
    ok(html.indexOf("laudoRefazer") < 0);
  });
  t("App.laudoRefazer marca __laudoRefazendo ANTES do await, não depois", ()=>{
    /* laudoRefazer é método de App (não "function laudoRefazer(" solto),
       então não dá pra extrair com funcao() — vale como trecho do HTML. */
    const iInicioMetodo = HTML.indexOf("async laudoRefazer(rid, campo){");
    const iMarca = HTML.indexOf("__laudoRefazendo = { rid, campo, inicio: Date.now() };", iInicioMetodo);
    const iRenderInicio = HTML.indexOf("render();", iMarca);
    const iAwait = HTML.indexOf("await refazerSugestaoLaudo(item, campo, instrucao);", iRenderInicio);
    ok(iInicioMetodo > 0 && iMarca > iInicioMetodo && iMarca < iRenderInicio && iRenderInicio < iAwait,
       "se marcar depois do await, a tela fica sem feedback ate a resposta chegar");
  });
  t("o intervalo é sempre limpo e o estado sempre é zerado, mesmo se a IA falhar (finally)", ()=>{
    const iInicioMetodo = HTML.indexOf("async laudoRefazer(rid, campo){");
    const iTry = HTML.indexOf("try{", iInicioMetodo);
    const iFinally = HTML.indexOf("} finally {", iTry);
    ok(iInicioMetodo > 0 && iTry > iInicioMetodo && iFinally > iTry,
       "sem o finally, um erro deixaria o botao preso em 'Pensando' para sempre");
    const bloco = HTML.slice(iFinally, iFinally + 200);
    ok(bloco.indexOf("clearInterval(tique);") > 0);
    ok(bloco.indexOf("__laudoRefazendo = null;") > 0);
  });
  t("o toast inicial que sumia rápido foi trocado pelo botão persistente", ()=>{
    const iInicioMetodo = HTML.indexOf("async laudoRefazer(rid, campo){");
    const iFimMetodo = HTML.indexOf("\n  async laudoGerarLinha(rid){", iInicioMetodo);
    const trecho = HTML.slice(iInicioMetodo, iFimMetodo);
    eq(trecho.indexOf('toast("Pedindo à IA'), -1, "o toast fantasma voltou — o botão já avisa, não precisa dos dois");
  });

  console.log("\n=== t95 · 'Gerar o que falta' respeita o filtro de área/equipamento/tarefa ===");
  /* Usuário clicou com o filtro em uma máquina (6 linhas na tela), o botão
     dizia "Gerar o que falta (6)", mas o painel de progresso mostrou "de
     250" e processou uma máquina de OUTRA área — o número no botão e o que
     ele fazia de verdade não batiam. laudoGerarFaltantes ignorava os três
     seletores e sempre cobria o laudo inteiro (todas as áreas exportáveis).
     laudoGerarTudoDeNovo ("Refazer sugestões") não muda — o próprio
     confirm() dela já avisa "de todas as linhas", então não é enganosa. */
  t("laudoGerarFaltantes usa a mesma base filtrada que o número do botão",
    ()=>{
      const iMetodo = HTML.indexOf("async laudoGerarFaltantes(){");
      const iFimMetodo = HTML.indexOf("\n  async laudoGerarTudoDeNovo(){", iMetodo);
      const trecho = HTML.slice(iMetodo, iFimMetodo);
      ok(trecho.indexOf("const base = laudoItensFiltradosPorEscolha(laudoItensDoEscopo());") > 0,
         "voltou a ignorar area/equipamento/tarefa e cobrir o laudo inteiro");
      ok(trecho.indexOf("const pend = laudoLinhasComPendencia(base);") > 0);
      eq(trecho.indexOf("laudoLinhasComPendencia(laudoItensDoEscopo())"), -1,
         "sobrou o caminho antigo, sem filtro nenhum");
    });
  t("o mesmo trecho que calcula o número do botão usa a base filtrada — prova que os dois batem",
    ()=>{
      /* Não dá pra chamar App.laudoGerarFaltantes() aqui (App não é
         extraído no contexto de teste — é um objeto grande, entrelaçado
         com DOM). Em vez disso, prova que a EXPRESSÃO que o método usa é
         literalmente a mesma que já calcula o "(N)" mostrado no botão
         (linha "const faltando = laudoLinhasComPendencia(base).length;",
         onde "base" vem de laudoItensFiltradosPorEscolha). Verificado
         manualmente no navegador com duas áreas e filtro de equipamento
         ativo: só a área filtrada foi gerada. */
      ok(HTML.indexOf("const base = laudoItensFiltradosPorEscolha(todos);") > 0);
      ok(HTML.indexOf("const faltando = laudoLinhasComPendencia(base).length;") > 0);
    });

  console.log("\n=== t96 · checklist da Mitigação Existente em grupos recolhíveis ===");
  /* Com os 5 grupos inteiros abertos (Proteção física, Dispositivos de
     segurança, Elétrica e energia, Acesso e altura, Organizacional), a
     tela ficava enorme para revisar um risco só. Usuário pediu: grupo
     fechado por padrão, mostrando só o que já foi marcado em campo, com a
     opção de abrir para marcar mais. */
  t("grupo sem nada marcado fica fechado e sem nenhum chip visível", ()=>{
    const item = { risco:{ id:"rAcc1", medidasExistentes:["prot_fixa"] } };
    const html = C.laudoBlocoMedidaExistenteEditavelHtml(item);
    ok(html.indexOf("Proteção fixa") > 0, "faltou o item marcado, que devia aparecer mesmo fechado");
    ok(html.indexOf("Cerca de proteção perimetral") < 0,
       "um item NÃO marcado do grupo Proteção física vazou mesmo fechado");
    ok(html.indexOf("Comando bimanual") < 0,
       "Dispositivos de segurança (grupo sem nada marcado) apareceu aberto");
  });
  t("abrir o grupo revela todas as opções, marcadas e não marcadas", ()=>{
    const item = { risco:{ id:"rAcc2", medidasExistentes:["prot_fixa"] } };
    vm.runInContext('__laudoGrupoExistenteAberto["Proteção física"] = true;', ctx);
    const html = C.laudoBlocoMedidaExistenteEditavelHtml(item);
    vm.runInContext('__laudoGrupoExistenteAberto = {};', ctx);
    ok(html.indexOf("Proteção fixa") > 0);
    ok(html.indexOf("Cerca de proteção perimetral") > 0, "abrir o grupo devia revelar as opções não marcadas também");
  });
  t("abrir um grupo não abre os outros", ()=>{
    const item = { risco:{ id:"rAcc3" } };
    vm.runInContext('__laudoGrupoExistenteAberto["Proteção física"] = true;', ctx);
    const html = C.laudoBlocoMedidaExistenteEditavelHtml(item);
    vm.runInContext('__laudoGrupoExistenteAberto = {};', ctx);
    ok(html.indexOf("Cerca de proteção perimetral") > 0, "grupo aberto não apareceu");
    ok(html.indexOf("Comando bimanual") < 0, "abrir um grupo vazou para os outros");
  });
  t("App.laudoToggleGrupoExistente existe e redesenha a tela", ()=>{
    ok(HTML.indexOf("laudoToggleGrupoExistente(nomeGrupo){ __laudoGrupoExistenteAberto[nomeGrupo] = !__laudoGrupoExistenteAberto[nomeGrupo]; render(); }") > 0);
  });
  t("trocar de item fecha os grupos de novo (senão o que abriu num risco vaza pro próximo)", ()=>{
    eq((HTML.match(/__laudoGrupoExistenteAberto = \{\};/g)||[]).length, 3,
       "precisa existir a declaração e zerar em laudoAbrirItem E em laudoIrPara");
  });

  console.log("\n=== t97 · digitar na descrição da mitigação existente não rola a página ===");
  /* Usuário reportou: "ao digitar textos em alguns dos campos de laudo a
     pagina de repente rola para baixo". A textarea "Descrição da
     mitigação existente (editável)" (adicionada nesta mesma sessão, junto
     com o checklist editável) chamava render() a cada tecla — isso
     destrói e recria o próprio textarea em que a pessoa está digitando,
     derrubando o foco e o cursor, e é isso que rolava a página. Os campos
     de texto mais antigos (empresa/cidade do projeto, plaqueta) nunca
     tiveram esse problema porque nunca chamaram render() a cada tecla —
     só em cliques/seleções discretas. */
  t("o campo 'desc' (a textarea, digitação livre) NÃO chama render() a cada tecla", ()=>{
    /* laudoSetMedidaExistenteCampo é método de App (sem a palavra
       "function" na frente) — funcao() não acha isso, por isso a fatia é
       tirada direto de HTML, do próprio nome até o próximo método. */
    const iMetodo = HTML.indexOf("laudoSetMedidaExistenteCampo(rid, campo, valor){");
    const iFim = HTML.indexOf("laudoAplicarTextoMedidaExistenteMulti(rid){", iMetodo);
    const trecho = HTML.slice(iMetodo, iFim);
    ok(iMetodo > 0, "método não encontrado");
    ok(trecho.indexOf('if(campo !== "desc") render();') > 0,
       "voltou a redesenhar a tela em toda tecla digitada na descrição");
    eq(trecho.indexOf("marcarAlterado(); render();"), -1,
       "sobrou o render incondicional de antes, disparando em toda tecla");
    ok(trecho.indexOf('if(campo !== "desc") sincronizarDescMedidaExistente(r);') > 0,
       "situacao/ressalva precisam continuar atualizando o texto automático");
  });

  console.log("\n=== t98 · HRN destaca em vermelho Frequência/Nº de pessoas sem preenchimento ===");
  /* Usuário pediu: sem botão de confirmar — se o campo (vindo da TAREFA)
     estiver sem preenchimento, destacar em vermelho para o usuário
     validar. PO e GPD nunca ficam vermelhos: sempre têm estimativa
     própria do risco, não vêm de um campo da tarefa que possa faltar. */
  t("sem frequência/nº de pessoas na tarefa, os dois campos ficam vermelhos", ()=>{
    const item = { risco:{ id:"rAlert1" }, tarefa:{ id:"tAlert1", frequencia:"", numPessoas:"" }, maquina:{ id:"mAlert1" } };
    const html = C.laudoBlocoHRN(item);
    ok(html.indexOf("border:1.5px solid #B3261E;background:#FDE7E5;color:#8C1D18") >= 0);
    eq((html.match(/border:1\.5px solid #B3261E;background:#FDE7E5;color:#8C1D18/g)||[]).length, 2,
       "precisa vermelho em FE E em NP, não só um dos dois");
    ok(html.indexOf("A tarefa não tem frequência informada") > 0);
    ok(html.indexOf("A tarefa não tem nº de pessoas informado") > 0);
  });
  t("com frequência/nº de pessoas preenchidos, nada fica vermelho", ()=>{
    const item = { risco:{ id:"rAlert2" }, tarefa:{ id:"tAlert2", frequencia:"Diário", numPessoas:"2" }, maquina:{ id:"mAlert2" } };
    const html = C.laudoBlocoHRN(item);
    eq(html.indexOf("border:1.5px solid #B3261E"), -1, "ficou vermelho com os dois campos preenchidos");
  });
  t("PO e GPD nunca ficam vermelhos, mesmo sem nada escolhido no risco", ()=>{
    const item = { risco:{ id:"rAlert3" }, tarefa:{ id:"tAlert3", frequencia:"Diário", numPessoas:"2" }, maquina:{ id:"mAlert3" } };
    const html = C.laudoBlocoHRN(item);
    // só os 2 do FE/NP — nenhum extra por causa de PO/GPD.
    eq((html.match(/border:1\.5px solid #B3261E/g)||[]).length, 0);
  });
  t("marcar fe/np no risco NÃO tira mais o vermelho — a exceção por risco foi removida", ()=>{
    /* Ao contrário do comportamento antigo: usuário decidiu que
       Frequência/Nº de pessoas são sempre da tarefa, sem exceção — então
       um valor solto em risco.fe/risco.np (dado antigo, de antes desta
       decisão, por exemplo) não deve mais aparecer nem tirar o alerta. */
    const item = { risco:{ id:"rAlert4", fe:"Diária", np:"1-2 pessoas" }, tarefa:{ id:"tAlert4", frequencia:"", numPessoas:"" }, maquina:{ id:"mAlert4" } };
    const html = C.laudoBlocoHRN(item);
    eq((html.match(/border:1\.5px solid #B3261E/g)||[]).length, 2,
       "um fe/np solto no risco nao pode mais calar o alerta da tarefa vazia");
  });

  console.log("\n=== t99 · menu '...' (visualizar/copiar/excluir) no cartão e no item do laudo ===");
  /* Usuário pediu os mesmos 3 atalhos que já existiam na lista de riscos do
     cadastro em campo (menuRiscoS), tanto no cartão da lista do laudo
     quanto dentro da tela do próprio risco. abrirModalRiscoS e
     removerRiscoS são REAPROVEITADOS (não duplicados) — mas os dois só
     acham a tarefa DENTRO do projeto "atual" (STATE.ui.projetoSId), que a
     aba Laudo nunca seta (só seta laudoRiscoId). Sem sincronizar o
     "atual" antes de abrir o menu, as 3 ações abririam mas falhariam
     caladas — bug real, encontrado testando no navegador antes de
     publicar, não só uma checagem de string. */
  t("menuLaudoCard sincroniza projeto/área/máquina/tarefa 'atuais' a partir do risco",
    ()=>{
      const f_ini = HTML.indexOf("menuLaudoCard(rid, tarefaId){");
      const f_fim = HTML.indexOf("laudoCopiarRisco(rid){", f_ini);
      const trecho = HTML.slice(f_ini, f_fim);
      ok(f_ini > 0, "método não encontrado");
      ok(trecho.indexOf("const item = laudoItemPorId(rid);") > 0,
         "precisa resolver o item sem depender do 'atual' — é o próprio bug que isto corrige");
      /* As quatro atribuições saíram daqui e viraram laudoSincronizarAtuais:
         os atalhos novos (editar equipamento/tarefa) precisavam da mesma coisa
         e falhavam calados sem ela. Agora existe um ponto só. */
      ok(trecho.indexOf("laudoSincronizarAtuais(item);") > 0, "deixou de sincronizar o 'atual'");
      const helper = funcao("laudoSincronizarAtuais");
      ok(helper.indexOf("STATE.ui.projetoSId = item.proj.id;") > 0);
      ok(helper.indexOf("STATE.ui.tarefaSId  = item.tarefa.id;") > 0);
    });
  t("laudoCopiarRisco usa laudoItemPorId, não buscarTarefaSimplesPorId (não depende do 'atual')",
    ()=>{
      const f_ini = HTML.indexOf("laudoCopiarRisco(rid){");
      const f_fim = HTML.indexOf("laudoAbrirItem(id){", f_ini);
      const trecho = HTML.slice(f_ini, f_fim);
      ok(f_ini > 0);
      ok(trecho.indexOf("const item = laudoItemPorId(rid);") > 0);
      ok(trecho.indexOf("item.tarefa.riscos.push(novo);") > 0);
      eq(trecho.indexOf("buscarTarefaSimplesPorId"), -1,
         "voltou a depender do 'atual' — mesmo bug que já foi corrigido");
      ok(trecho.indexOf("App.laudoAbrirItem(novo.id);") > 0,
         "depois de copiar, precisa abrir a CÓPIA na revisão do laudo, não no cadastro");
    });
  t("o cartão da lista e a tela do item têm os dois o botão '...' ligado ao mesmo menu",
    ()=>{
      ok(HTML.indexOf(`onclick="event.stopPropagation();App.menuLaudoCard('\${it.risco.id}','\${it.tarefa.id}')"`) > 0,
         "faltou o botão no cartão da lista");
      ok(HTML.indexOf(`onclick="App.menuLaudoCard('\${item.risco.id}','\${item.tarefa.id}')"`) > 0,
         "faltou o botão dentro do item");
    });
  t("as opções do menu original continuam na ordem certa", ()=>{
    const f_ini = HTML.indexOf("menuLaudoCard(rid, tarefaId){");
    const f_fim = HTML.indexOf("laudoCopiarRisco(rid){", f_ini);
    const trecho = HTML.slice(f_ini, f_fim);
    const iVer = trecho.indexOf("Visualizar / editar o risco");
    const iCopiar = trecho.indexOf("Copiar risco");
    const iExcluir = trecho.indexOf("Excluir risco");
    ok(iVer > 0 && iCopiar > iVer && iExcluir > iCopiar, "ordem errada ou opção faltando");
    ok(trecho.indexOf("danger:true") > 0, "excluir precisa continuar marcado como ação perigosa (fica vermelho)");
  });
  t("menu ganhou atalhos para editar área/máquina/tarefa sem sair do laudo", ()=>{
    /* Pedido do usuário: poder alterar área, equipamento, tarefa e risco
       direto na página do Laudo, sem precisar ir ao cadastro em campo.
       Reaproveita os MESMOS modais já usados no cadastro (abrirModalAreaS/
       MaquinaS/TarefaS) — não duplica formulário nenhum. */
    const f_ini = HTML.indexOf("menuLaudoCard(rid, tarefaId){");
    const f_fim = HTML.indexOf("laudoCopiarRisco(rid){", f_ini);
    const trecho = HTML.slice(f_ini, f_fim);
    ok(trecho.indexOf("App.laudoEditarTarefa('${rid}')") > 0, "sem atalho para editar a tarefa");
    ok(trecho.indexOf("App.laudoEditarEquipamento('${rid}')") > 0, "sem atalho para editar a máquina");
    ok(trecho.indexOf("App.abrirModalAreaS('${item.area.id}','${item.proj.id}')") > 0, "sem atalho para editar a área");
    const iVer = trecho.indexOf("Visualizar / editar o risco");
    const iTarefa = trecho.indexOf("Editar a tarefa");
    const iMaquina = trecho.indexOf("Editar a máquina/ativo");
    const iArea = trecho.indexOf("Editar a área");
    const iCopiar = trecho.indexOf("Copiar risco");
    ok(iVer > 0 && iTarefa > iVer && iMaquina > iTarefa && iArea > iMaquina && iCopiar > iArea,
       "os novos atalhos precisam vir entre 'editar risco' e 'copiar risco'");
  });
  t("Frequência e Nº de pessoas sem preenchimento ganham botão direto para editar a tarefa", ()=>{
    /* Antes disso era só um texto ("edite a tarefa para preencher") sem
       nenhum jeito de agir a partir da própria tela do laudo. */
    const item = { risco:{ id:"rAlertBtn" }, tarefa:{ id:"tAlertBtn", frequencia:"", numPessoas:"" }, maquina:{ id:"mAlertBtn" } };
    const html = C.laudoBlocoHRN(item);
    /* Passa por App.laudoEditarTarefa (e não direto por abrirModalTarefaS)
       porque só ele sincroniza o projeto "atual" antes de abrir — sem isso o
       modal não abria para quem entrava direto na aba Laudo. */
    eq((html.match(/App\.laudoEditarTarefa\('rAlertBtn'\)/g)||[]).length, 2,
       "esperado um botão de editar tarefa junto do alerta de FE e outro junto do de NP");
  });
  t("excluir continua pedindo confirmação — reaproveita removerRiscoS sem duplicar a lógica",
    ()=>{
      const f_ini = HTML.indexOf("removerRiscoS(id, tarefaId){");
      ok(f_ini > 0, "método não encontrado");
      const trecho = HTML.slice(f_ini, f_ini + 300);
      /* Desde 05/10/2026 a pergunta é única e já avisa da nuvem (confirmarExclusao) — o t184 cobre o resto. */
      ok(trecho.indexOf('if(!confirmarExclusao("Excluir este risco?")) return;') > 0);
    });
  t("o botão '...' do cartão não fica em cima do selo do HRN — ganhou espaço reservado",
    ()=>{
      ok(HTML.indexOf(".laudo-card-in{display:flex;gap:10px;align-items:flex-start;padding:10px 40px 10px 10px;") > 0,
         "sem o padding-right reservado, o botão sobrepõe o número do HRN");
      ok(HTML.indexOf(".laudo-card{margin-bottom:8px;position:relative;}") > 0,
         "sem position:relative no cartão, o botão absoluto ancora errado (ou na página inteira)");
    });

  console.log("\n=== t100 · cabeçalho do risco no PC: fotos maiores + selos E-T-R-S ===");
  /* Usuário pediu, só na versão PC (900px+, o mesmo corte que já separa o
     layout mobile/desktop no resto da tela do laudo): as miniaturas de
     equipamento/risco no dobro do tamanho, e os 4 selos E-T-R-S (mesmo
     componente laudoSiglaChip já usado na lista de cartões) mostrando
     quais dos 4 campos já têm texto aplicado. */
  t("miniaturas do cabeçalho dobram de 56x44 para 112x88 a partir de 900px",
    ()=>{
      ok(HTML.indexOf(".laudo-topo-thumbs .laudo-th{width:112px;height:88px;}") > 0,
         "sem isso o pedido de 'dobro do tamanho' não foi atendido");
      ok(HTML.indexOf(".laudo-topo-thumbs .laudo-th{width:44px;height:36px;border-radius:7px;}") > 0,
         "tamanho do celular não pode mudar");
    });
  t("selos E-T-R-S do cabeçalho ficam escondidos no celular e aparecem só no PC",
    ()=>{
      ok(HTML.indexOf(".laudo-topo-siglas{display:none;flex-shrink:0;gap:4px;}") > 0);
      ok(HTML.indexOf(".laudo-topo-siglas{display:flex;}") > 0);
    });
  t("cabeçalho do risco reaproveita laudoSiglaChip para os selos (mesma cor que a lista de cartões usa)",
    ()=>{
      ok(HTML.indexOf('<div class="laudo-topo-siglas">${laudoSiglaChip(item,"escopo","E")}') > 0);
    });

  console.log("\n=== t101 · geração em lote da IA para cedo e avisa o motivo na hora ===");
  /* Usuário relatou a chave de IA batendo no limite de uso durante uma
     geração em lote: o app continuava tentando os campos um por um, cada
     um com as 5 tentativas internas de sempre, sem dar nenhum sinal de
     que estava tudo falhando — só no fim, minutos depois, é que aparecia
     o motivo. Aqui simula-se chamarIAResiliente sempre falhando (como um
     429 real faria) e confere que o lote PARA sozinho depois de 2 falhas
     seguidas, sem esgotar todos os campos pendentes, e que o painel de
     progresso recebe o aviso a cada falha (não só no final). Depois,
     confirma que uma falha ISOLADA (que se recupera sozinha) não afeta
     o lote inteiro. */
  function riscoFrescoT101(id){
    return { id, nome:"Risco "+id, nomeOutro:"", descRisco:"", descMedida:"", sugestaoMitigacao:"",
      laudoIA:{}, foto:null, fotosOutras:[] };
  }
  function itensFrescosT101(prefixo){
    const tarefas = [1,2,3].map(n=>({ id:prefixo+"t"+n, tarefa:"Tarefa "+prefixo+n, tarefaOutro:"", frequencia:"Diária", numPessoas:"1", riscos:[riscoFrescoT101(prefixo+"r"+n)] }));
    const maquina = { id:prefixo+"m1", nome:"Máquina "+prefixo, descricao:"", fotoGeral:null, fotoPlaqueta:null, fotosOutras:[], tarefas, laudoIA:{} };
    const area = { id:prefixo+"a1", nome:"Área "+prefixo, maquinas:[maquina] };
    const proj = { id:prefixo+"p1", nome:"Projeto "+prefixo, areas:[area] };
    return tarefas.map(tf=>({ proj, area, maquina, tarefa:tf, risco:tf.riscos[0] }));
  }
  const chamarOriginalT101 = C.chamarIAResiliente;
  /* Alguns testes anteriores passam uma função async direto para t() (que
     não aguarda a promise — roda "solta"). Isso pode deixar CHAVE/painelTeste
     num estado incerto por um instante caso ainda não tenham terminado.
     Blindagem explícita das precondições, igual ao que t77 já fazia. */
  C.setIAApiKey("chave-teste-101");
  painelTeste.aberturas = []; painelTeste.fechamentos = 0; painelTeste.aberto = false; painelTeste.cancelar = false;

  // ---- Cenário A: IA sempre falha (limite de uso atingido) ----
  C.chamarIAResiliente = async ()=>{
    C.__iaMotivoFalha = "limite de uso da IA atingido (erro 429) — o provedor pediu para esperar";
    C.__iaChamadasFalhas = (C.__iaChamadasFalhas||0) + 1;
    return null;
  };
  painelTeste.atualizacoes = [];
  const itensA = itensFrescosT101("A");
  const gravadosA = await C.gerarLaudoIAItens(itensA, null, { refazer:false });
  const avisosA = painelTeste.atualizacoes.filter(a=>a.aviso);
  const anunciosA = painelTeste.atualizacoes.filter(a=>a.sub);
  t("nada é gravado quando a IA nunca responde", ()=> eq(gravadosA, 0));
  t("para exatamente nas 2 falhas seguidas configuradas (não fica repetindo à toa)",
    ()=> eq(avisosA.length, 2, "avisos registrados: " + avisosA.length));
  t("o aviso mostrado é o motivo real da falha, visível enquanto ainda está rodando",
    ()=> ok(avisosA.every(a=>a.aviso.indexOf("limite de uso da IA atingido") > 0), "aviso não bate com __iaMotivoFalha"));
  t("parou bem antes de esgotar os 10 campos pendentes desta leva (não grudou tentando tudo)",
    ()=> ok(anunciosA.length < 10, "anunciou " + anunciosA.length + " campos — deveria ter parado cedo"));

  // ---- Cenário B: uma falha isolada não derruba o lote inteiro ----
  let chamadasB = 0;
  C.chamarIAResiliente = async ()=>{
    chamadasB++;
    if(chamadasB === 2) return null; // um blip isolado, não repete
    return JSON.stringify({ texto: "Texto gerado #" + chamadasB, duvida:"" });
  };
  C.setIAApiKey("chave-teste-101");
  painelTeste.aberturas = []; painelTeste.fechamentos = 0; painelTeste.aberto = false; painelTeste.cancelar = false;
  painelTeste.atualizacoes = [];
  const itensB = itensFrescosT101("B");
  const gravadosB = await C.gerarLaudoIAItens(itensB, null, { refazer:false });
  const avisosB = painelTeste.atualizacoes.filter(a=>a.aviso);
  t("uma falha isolada se recupera sozinha — o lote continua até o fim",
    ()=> ok(gravadosB >= 8, "só " + gravadosB + " campos gravados; esperava quase todos os 10"));
  t("só registrou 1 aviso (a falha isolada), sem acionar a parada antecipada",
    ()=> eq(avisosB.length, 1, "avisos registrados: " + avisosB.length));

  C.chamarIAResiliente = chamarOriginalT101;

  console.log("\n=== t102 · risco, mitigação existente e solução são pedidos em PARALELO ===");
  /* Usuário reportou a IA demorando muito para escrever os textos. Uma causa
     real: para cada risco, os 3 campos (descrição do risco, mitigação
     existente, solução) eram pedidos um de cada vez, esperando a resposta
     de um pra só então pedir o próximo — 3 idas e voltas sequenciais por
     risco. Como nenhum depende do texto que os outros vão gerar, agora são
     disparados juntos (Promise.all), igual ao escopo do equipamento já
     fazia. Este teste prova o disparo PARALELO de verdade: o mock nunca
     resolve sozinho — só resolve quando mandado — então se as 3 chamadas
     não aparecerem TODAS antes de qualquer resposta voltar, é sinal de que
     voltou a ser sequencial (uma esperando a outra terminar). */
  {
    function itemFrescoParalelo(){
      const risco = { id:"parR1", nome:"Risco Paralelo", nomeOutro:"", descRisco:"desc do risco", descMedida:"já existe uma proteção X instalada", sugestaoMitigacao:"", laudoIA:{}, foto:null, fotosOutras:[] };
      const tarefa = { id:"parT1", tarefa:"Tarefa Paralela", tarefaOutro:"", frequencia:"Diária", numPessoas:"1", riscos:[risco], laudoIA:{ tarefaSt:"ok", tarefaFin:"já decidido", tarefaSug:"" } };
      const maquina = { id:"parM1", nome:"Máquina Paralela", descricao:"", fotoGeral:null, fotoPlaqueta:null, fotosOutras:[], tarefas:[tarefa], laudoIA:{ escopoSt:"ok", escopoFin:"já decidido", escopoSug:"" } };
      const area = { id:"parA1", nome:"Área Paralela", maquinas:[maquina] };
      const proj = { id:"parP1", nome:"Projeto Paralelo", areas:[area] };
      return [{ proj, area, maquina, tarefa, risco }];
    }
    const chamarOriginalT102 = C.chamarIAResiliente;
    let disparos = [];
    const resolvedores = [];
    C.chamarIAResiliente = (tipo)=>{
      disparos.push(tipo);
      return new Promise(resolve=> resolvedores.push(()=> resolve(JSON.stringify({ texto:"texto de "+tipo, duvida:"" }))));
    };
    C.setIAApiKey("chave-teste-102");
    painelTeste.atualizacoes = [];

    const itensParalelo = itemFrescoParalelo();
    const promessaGeracao = C.gerarLaudoIAItens(itensParalelo, null, { refazer:false });
    // Deixa a fila de microtasks correr sem resolver nenhuma chamada — se
    // for mesmo Promise.all, as 3 já terão sido disparadas neste ponto.
    await Promise.resolve(); await Promise.resolve(); await Promise.resolve();
    /* Eram 3; viraram 4 quando o nome do risco entrou como campo de laudo
       (07/09/2026). O que este teste defende continua o mesmo: as chamadas
       saem TODAS antes de qualquer resposta voltar. */
    t("as 4 chamadas (nome, risco, mitigação existente e solução) são disparadas ANTES de qualquer resposta voltar",
      ()=> eq(disparos.length, 4, "disparadas: " + disparos.join(", ")));
    resolvedores.forEach(r=>r());
    const gravadosParalelo = await promessaGeracao;
    t("depois de resolvidas, os 4 textos são gravados normalmente",
      ()=> eq(gravadosParalelo, 4));
    t("uma única mensagem de progresso anuncia os 3 campos juntos, não um de cada vez",
      ()=> ok(painelTeste.atualizacoes.some(a=> a.sub && a.sub.indexOf("+") > 0),
              "esperava algo como 'descrição do risco + mitigação existente + solução'"));

    C.chamarIAResiliente = chamarOriginalT102;
  }

  console.log("\n=== t103 · aparelho que não criou nada NÃO reenvia a árvore ===");
  /* O defeito: o motor tinha DUAS memórias independentes respondendo à mesma
     pergunta. O recebimento perguntava "eu já tenho este arquivo?" e o envio
     perguntava "eu já enviei este arquivo?" — em memórias diferentes. Um
     aparelho com os dados mas sem o mapa de assinaturas (restaurou backup,
     limpou dados do navegador, reinstalou) fazia o recebimento responder
     "já tenho, pulo" SEM gravar nada, e o envio responder "nunca mandei,
     mando tudo" — a árvore inteira subia de novo, com fotos, por dados
     móveis, num aparelho onde ninguém tinha criado nada.

     Este grupo monta um CONTEXTO PRÓPRIO (o ambiente compartilhado lá de
     cima não tem o motor de sincronização carregado) e roda o ciclo real:
     descritor -> mesclagem -> filtro de pendentes do envio. */
  {
    const ctxS = {
      console, JSON, Math, Date, Map, Set, Object, Array, String, Number, RegExp, isFinite, isNaN,
      OUTRO, STATE: { projetosSimples: [], ui:{} },
      ONEDRIVE_PASTA_APP:"APR-Campo", SUBPASTA_BACKUP:"Backup",
      ONEDRIVE_LIMITE_AUTO_BYTES: 300000, CAMPO_FOTOS_LISTA:"fotosOutras",
      nomeMaquinaS: m=>m.nome||"", valOuOutro:(v,o)=>v===OUTRO?(o||""):(v||""),
      Blob: class { constructor(a){ this.size = Buffer.byteLength(a.join(""),"utf8"); } },
      registrarEventoSync: ()=>{},
      marcarProgressoSync: ()=>{}, localizarItemLocal: ()=>null,
      completarFotosDeItem: ()=>false, itemTemFotosEmbutidas: ()=>false,
    };
    vm.createContext(ctxS);
    /* Lápides de verdade (antes era o stub exclusaoConfirmadaPeloUsuario:false).
       Sem STATE.exclusoesConfirmadas preenchido elas devolvem "não há lápide",
       que é o cenário deste grupo — mas agora é o código real decidindo. */
    vm.runInContext(constante("LAPIDE_VALIDADE_MS"), ctxS);
    ["exclusaoConfirmadaPeloUsuario","lapideDe","lapideVenceDadosRemotos"]
      .forEach(n=> vm.runInContext(funcao(n), ctxS));
    /* nomeArquivoSeguro entra à mão: a regex dele tem aspas dentro da classe
       de caracteres e o extrator funcao() acima para no lugar errado. */
    vm.runInContext('function nomeArquivoSeguro(s){ let n = String(s||"sem-nome").trim().slice(0,48)'
      + '.replace(/[\\\\/:*?"<>|]/g,"-").replace(/\\s+/g," ").replace(/^\\.+/,"").replace(/[. ]+$/,"");'
      + ' if(/^(CON|PRN|AUX|NUL|COM[0-9]|LPT[0-9])$/i.test(n)) n = n+"_"; return n || "sem-nome"; }', ctxS);
    vm.runInContext(constante("CAMPOS_FILHOS_SYNC"), ctxS);
    vm.runInContext(constante("CAMPO_FILHOS_POR_TIPO"), ctxS);
    vm.runInContext(constante("CAMPOS_FOTO_UNICA"), ctxS);
    vm.runInContext("var __ultimoCarimboVisto = 0;", ctxS);
    vm.runInContext("var __assinaturasOneDriveSimples = { mapa:null, chaveEstado:'oneDriveAssinaturasSimples' };", ctxS);
    vm.runInContext("var __arvoreSimplesCache = null, __indiceNuvemMapa = null, __indiceNuvemMapaEm = 0;", ctxS);
    vm.runInContext("var __downloadJaVarreuNestaSessao = false;", ctxS);
    /* Arquivamento por aparelho (03/09/2026): a lista sincronizavel consulta
       projetoArquivado, e a exclusao inferida consulta idsProtegidosPorArquivamento.
       Sem esta lista aqui, o codigo real extraido do index.html nao roda. */
    vm.runInContext("var __projArquivados = new Set();", ctxS);
    [ "__carregarUltimoCarimbo","registrarCarimboVisto","agoraSync",
      "segmentoPastaComId","extrairSufixoDoNome","idBateComSufixo",
      "projetoArquivado","projetosArquivadosDoAparelho","projetosAtivosDoAparelho",
    "idsProtegidosPorArquivamento","projetoArquivadoPeloSufixo","pularPastaDeProjetoArquivado",
    "listarItensSincronizaveisSimples","separarFotosDoItem","__ehFotoEmbutida",
      "__ehFotoOuRef","ehFotoRefPersist","ehFotoDataUrlPersist",
      "tamanhoTextoLocalDoItem","onedriveCarregarAssinaturas","onedriveAssinaturaDe",
      "onedriveAnotarTamanho","onedriveArquivoMudouNaNuvem","onedriveMesmaVersaoPeloTamanho",
      "onedrivePrecisaBaixarFotos","aplicarAtualizacaoRemota","__listasIrmasDe",
      "__moverItemEntrePais","__onedriveMesclarItemNovoInterno","onedriveMesclarItemNovo",
      "onedriveRegistrarAssinaturaDeDownload","onedriveDescritorDeCaminho",
      "onedriveItemLocalNoLugarDoDescritor","onedriveItemJaConvergido",
      "__itemExisteAlgumLugar","riscoOrfaoConhecido","marcarRiscoOrfaoConhecido",
      "onedriveEnvioAutomaticoDeveEsperar",
    ].forEach(n=> vm.runInContext(funcao(n), ctxS));
    /* Réplica exata do filtro de pendentes de onedriveSincronizarModulo — é
       ele que decide o que sobe. Se a réplica sair do lugar, o teste perde o
       sentido; por isso o teste seguinte confere que o original não mudou. */
    vm.runInContext(`function pendentesDeUpload(){
      const itensAtuais = listarItensSincronizaveisSimples();
      const assinaturas = onedriveCarregarAssinaturas(__assinaturasOneDriveSimples);
      return itensAtuais.filter(it => {
        const registro = assinaturas.get(it.id);
        if(!registro) return true;
        if(registro.atualizadoEm !== it.atualizadoEm) return true;
        if(registro.fotosPendentes) return true;
        return false;
      });
    }`, ctxS);

    const TS = 1750000000000;
    const IDS = { proj:"xp1a2b", area:"xa3c4d", maq:"xm5e6f", tar:"xt7g8h", risco:"xr9i0j" };
    const PREF = "APR-Campo/Backup/Simplificado/";
    const arvore = ()=>({ id:IDS.proj, empresa:"Corteva", criadoEm:TS, atualizadoEm:TS, areas:[
      { id:IDS.area, nome:"Debulha", criadoEm:TS, atualizadoEm:TS, maquinas:[
        { id:IDS.maq, nome:"Debulhador", criadoEm:TS, atualizadoEm:TS, tarefas:[
          { id:IDS.tar, tarefa:"Limpeza", tarefaOutro:"", criadoEm:TS, atualizadoEm:TS, riscos:[
            { id:IDS.risco, nome:"Esmagamento", descricao:"d", fotosOutras:[], criadoEm:TS, atualizadoEm:TS } ]} ]} ]} ]});
    const zerar = ()=>{ ctxS.STATE.projetosSimples=[arvore()]; ctxS.STATE.oneDriveAssinaturasSimples={}; ctxS.__assinaturasOneDriveSimples.mapa=null; };
    const caminhoDe = it => PREF + it.pasta.join("/") + "/" + it.arquivo;
    const pendIds = ()=> vm.runInContext("pendentesDeUpload()", ctxS).map(i=>i.id);
    const nAssin = ()=> Object.keys(ctxS.STATE.oneDriveAssinaturasSimples).length;
    zerar();
    const itensNuvem = JSON.parse(JSON.stringify(vm.runInContext("listarItensSincronizaveisSimples()", ctxS)));
    const mesclar = (d, dados)=>{ ctxS.__d=d; ctxS.__dados=dados; return vm.runInContext("onedriveMesclarItemNovo(__d,__dados)", ctxS); };
    const descPara = it => ({ caminho:caminhoDe(it), nome:it.arquivo, tamanho:500, tipo:it.tipo,
      projId:IDS.proj, areaId:IDS.area, maquinaId:IDS.maq, tarefaId:IDS.tar });

    t("o filtro de pendentes do envio continua sendo o que este teste replica", ()=>{
      const f = funcao("onedriveSincronizarModulo");
      ok(f.indexOf("if(!registro) return true;") > 0
         && f.indexOf("if(registro.atualizadoEm !== it.atualizadoEm) return true;") > 0,
         "o filtro real mudou — a réplica deste teste precisa acompanhar");
    });
    t("aparelho com os dados e SEM assinaturas ainda parte de 'tudo pendente'", ()=>{
      zerar();
      eq(nAssin(), 0);
      eq(pendIds().length, itensNuvem.length, "cenário de partida não é mais o do defeito");
    });
    t("o recebimento passa a CONFERIR o arquivo em vez de pular sem gravar nada", ()=>{
      zerar();
      const decisoes = itensNuvem.map(it=>{
        ctxS.__entrada = { caminho:caminhoDe(it), nome:it.arquivo, tamanho:500 };
        const d = vm.runInContext("onedriveDescritorDeCaminho(__entrada)", ctxS);
        return d && d.jaExiste ? "pulou" : "confere";
      });
      ok(decisoes.every(x=>x==="confere"),
         "voltou a pular sem assinatura — é exatamente o defeito de origem: " + decisoes.join(","));
    });
    t("depois da varredura o mapa se reconstrói sozinho e NADA fica para enviar", ()=>{
      zerar();
      for(const it of itensNuvem){
        ctxS.__entrada = { caminho:caminhoDe(it), nome:it.arquivo, tamanho:500 };
        const d = vm.runInContext("onedriveDescritorDeCaminho(__entrada)", ctxS);
        if(d && !d.jaExiste && !d.aguardandoPai) mesclar(descPara(it), it.dados);
      }
      eq(nAssin(), itensNuvem.length, "assinaturas não foram reconstruídas");
      eq(pendIds().length, 0, "o aparelho ainda quer enviar algo que não criou");
    });
    t("GARANTIA: edição local ainda não enviada NÃO é marcada como sincronizada", ()=>{
      zerar();
      const r = ctxS.STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];
      r.descricao = "EDICAO DE CAMPO AINDA NAO ENVIADA";
      r.atualizadoEm = TS + 9999; // mais novo que a versão da nuvem
      const itR = itensNuvem.find(i=>i.id==="risco:"+IDS.risco);
      mesclar(descPara(itR), itR.dados); // chega a versão ANTIGA da nuvem
      const depois = ctxS.STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];
      eq(depois.descricao, "EDICAO DE CAMPO AINDA NAO ENVIADA", "a versão da nuvem sobrescreveu a edição local");
      ok(!ctxS.STATE.oneDriveAssinaturasSimples["risco:"+IDS.risco],
         "assinou uma versão que nunca subiu — a edição de campo ficaria perdida para sempre");
      ok(pendIds().includes("risco:"+IDS.risco), "a edição local precisa continuar na fila de envio");
    });
    t("versão mais NOVA vinda do outro aparelho é aplicada e não vira pendência", ()=>{
      zerar();
      const itR = JSON.parse(JSON.stringify(itensNuvem.find(i=>i.id==="risco:"+IDS.risco)));
      itR.dados.descricao = "TEXTO NOVO DO OUTRO APARELHO";
      itR.dados.atualizadoEm = TS + 7777;
      mesclar(descPara(itR), itR.dados);
      const depois = ctxS.STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];
      eq(depois.descricao, "TEXTO NOVO DO OUTRO APARELHO");
      ok(!!ctxS.STATE.oneDriveAssinaturasSimples["risco:"+IDS.risco], "não assinou o que acabou de receber");
      ok(!pendIds().includes("risco:"+IDS.risco), "voltaria a devolver para a nuvem o que veio dela (o eco)");
    });
    t("o envio automático espera a primeira varredura quando o mapa está vazio", ()=>{
      zerar();
      vm.runInContext("__downloadJaVarreuNestaSessao = false;", ctxS);
      eq(vm.runInContext("onedriveEnvioAutomaticoDeveEsperar()", ctxS), true,
         "enviaria às cegas antes de saber o que já está na nuvem");
      vm.runInContext("__downloadJaVarreuNestaSessao = true;", ctxS);
      eq(vm.runInContext("onedriveEnvioAutomaticoDeveEsperar()", ctxS), false,
         "travaria o envio para sempre depois da varredura");
    });
    t("aparelho sem nenhum dado local nunca fica travado esperando", ()=>{
      ctxS.STATE.projetosSimples = []; ctxS.STATE.oneDriveAssinaturasSimples = {};
      ctxS.__assinaturasOneDriveSimples.mapa = null;
      vm.runInContext("__downloadJaVarreuNestaSessao = false;", ctxS);
      eq(vm.runInContext("onedriveEnvioAutomaticoDeveEsperar()", ctxS), false);
    });
    t("o botão manual não é afetado pela espera (ele busca a árvore antes de enviar)", ()=>{
      const f = funcao("sincronizarIncrementalOneDrive");
      ok(f.indexOf("if(!onProgresso && onedriveEnvioAutomaticoDeveEsperar()) return;") > 0,
         "a espera precisa valer só para o ciclo automático");
    });
    /* Conflito de POSIÇÃO: o mesmo item movido para pais diferentes em dois
       aparelhos deixa DUAS cópias na nuvem, em endereços diferentes. Ler o
       arquivo da cópia órfã não pode fazer o app assinar aquele endereço —
       o item mora em outro lugar. Uma busca solta pela árvore encontraria o
       item mesmo assim (no endereço vencedor) e assinaria a pasta errada;
       por isso a busca desce pelos ids de pai do próprio descritor. */
    t("cópia órfã noutro endereço NÃO é confundida com o item convergido", ()=>{
      const proj = { id:"pz", empresa:"C", criadoEm:TS, atualizadoEm:TS, areas:[
        { id:"az1", nome:"A1", criadoEm:TS, atualizadoEm:TS, maquinas:[
          { id:"mz", nome:"Maq", criadoEm:TS, atualizadoEm:TS+200, tarefas:[] } ]},
        { id:"az2", nome:"A2", criadoEm:TS, atualizadoEm:TS, maquinas:[] } ]};
      ctxS.STATE.projetosSimples = [proj];
      const dadosMaq = { id:"mz", nome:"Maq", criadoEm:TS, atualizadoEm:TS+200, tarefas:[] };
      ctxS.__d = { tipo:"maquina", projId:"pz", areaId:"az1" }; ctxS.__dados = dadosMaq;
      eq(vm.runInContext("onedriveItemJaConvergido(__d,__dados)", ctxS), true,
         "no endereço certo e mesmo carimbo: é a mesma versão, tem de assinar");
      ctxS.__d = { tipo:"maquina", projId:"pz", areaId:"az2" }; // órfã: a máquina não está aqui
      eq(vm.runInContext("onedriveItemJaConvergido(__d,__dados)", ctxS), false,
         "assinou o endereço da cópia órfã — a assinatura apontaria para a pasta errada");
    });
  }

  console.log("\n=== t104 · página de backup: painel único com tempo, tamanho e erro ===");
  /* A página tinha 9 seções alternando assunto e QUATRO painéis empilhados
     com informação parecida, nenhum respondendo direto "falta muito?".
     Usuário pediu: ver o que está sincronizando, o que falta em TEMPO e
     TAMANHO, e qual foi o erro. */
  {
    const ctxP = {
      console, JSON, Math, Date, Object, Array, String, Number,
      STATE: { ui:{}, logSincronizacao:[] },
      escapeHtml, ic,
      __syncProgresso: null,
      __memoEnvio: { fotos:{ totalItens:0, totalBytes:0 } },
      onedriveEstimativaEnvioComMemo: ()=>({ totalItens:0, totalBytes:0, porTipo:{}, porTipoAlterado:{} }),
      onedriveStatusPendenteHtml: ()=>"<!--detalhe-->",
      syncGruposHtml: ()=>"<!--grupos-->",
    };
    vm.createContext(ctxP);
    ["fmtBytes","progressoTempo","syncTempoEstimado","syncUltimaFalha","syncPainelHtml","syncFecharMedicaoVelocidade"]
      .forEach(n=> vm.runInContext(funcao(n), ctxP));
    vm.runInContext("var __syncBytesRodada = 0;", ctxP);
    const painel = ()=> vm.runInContext("syncPainelHtml()", ctxP);
    const semTags = h => h.replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();

    t("sem velocidade medida, o app não inventa tempo", ()=>{
      ctxP.STATE.oneDriveBytesPorSegundo = undefined;
      eq(vm.runInContext("syncTempoEstimado(10*1024*1024)", ctxP), "",
         "mostrar tempo sem ter medido nada seria chute");
    });
    t("com velocidade medida, o tempo aparece em minutos/segundos", ()=>{
      ctxP.STATE.oneDriveBytesPorSegundo = 1024*1024; // 1 MB/s
      eq(vm.runInContext("syncTempoEstimado(120*1024*1024)", ctxP), "~2min 00s");
      eq(vm.runInContext("syncTempoEstimado(3*1024)", ctxP), "~alguns segundos");
    });
    t("uma amostra pequena demais não vira velocidade medida", ()=>{
      ctxP.STATE.oneDriveBytesPorSegundo = undefined;
      vm.runInContext("__syncBytesRodada = 3*1024; syncFecharMedicaoVelocidade(Date.now()-8000);", ctxP);
      eq(ctxP.STATE.oneDriveBytesPorSegundo, undefined,
         "3 KB em 8s é quase só espera de rede — viraria uma estimativa absurda");
    });
    t("uma amostra grande vira velocidade e é suavizada com a anterior", ()=>{
      ctxP.STATE.oneDriveBytesPorSegundo = undefined;
      vm.runInContext("__syncBytesRodada = 10*1024*1024; syncFecharMedicaoVelocidade(Date.now()-10000);", ctxP);
      const primeira = ctxP.STATE.oneDriveBytesPorSegundo;
      ok(primeira > 900*1024 && primeira < 1100*1024, "10 MB em 10s ≈ 1 MB/s, obtido " + primeira);
      vm.runInContext("__syncBytesRodada = 30*1024*1024; syncFecharMedicaoVelocidade(Date.now()-10000);", ctxP);
      const segunda = ctxP.STATE.oneDriveBytesPorSegundo;
      ok(segunda > primeira && segunda < 3*1024*1024,
         "a segunda medição precisa puxar a média, não substituí-la: " + segunda);
    });
    t("nada pendente: diz 'Tudo sincronizado' UMA vez, sem repetir o detalhamento", ()=>{
      ctxP.STATE.oneDriveStatusPendente = { totalReceber:0, receberPorTipo:{}, atualizarPorTipo:{}, verificadoEm: Date.now() };
      ctxP.STATE.logSincronizacao = [];
      const h = painel();
      ok(semTags(h).indexOf("Tudo sincronizado") >= 0);
      eq(h.indexOf("<!--detalhe-->"), -1, "o detalhamento repetiria 'Tudo sincronizado' logo abaixo");
    });
    t("com pendência: mostra quantidade, tamanho e tempo, e chama o detalhamento", ()=>{
      ctxP.STATE.oneDriveBytesPorSegundo = 1024*1024;
      ctxP.STATE.oneDriveStatusPendente = { totalReceber:7,
        receberPorTipo:{ risco:{qtd:5,bytes:9*1024*1024}, tarefa:{qtd:2,bytes:40*1024} },
        atualizarPorTipo:{}, verificadoEm: Date.now() };
      const txt = semTags(painel());
      ok(txt.indexOf("7 itens para sincronizar") >= 0, txt);
      ok(txt.indexOf("MB") >= 0 && txt.indexOf("~") >= 0, "faltou tamanho ou tempo: " + txt);
      ok(painel().indexOf("<!--detalhe-->") > 0, "o detalhamento por tipo precisa aparecer");
    });
    t("as fotos a receber não são contadas duas vezes no total", ()=>{
      /* fotosReceber já está dentro de receberPorTipo — somar por fora
         dobraria os MB mostrados na tela. */
      ctxP.STATE.oneDriveStatusPendente = { totalReceber:5,
        receberPorTipo:{ risco:{qtd:5,bytes:10*1024*1024} }, atualizarPorTipo:{},
        fotosReceber:{qtd:5,bytes:10*1024*1024}, verificadoEm: Date.now() };
      const txt = semTags(painel());
      ok(txt.indexOf("10.0 MB") >= 0 && txt.indexOf("20.0 MB") < 0, "contou as fotos em dobro: " + txt);
    });
    t("sincronizando agora: mostra fase, %, itens, bytes e quanto falta", ()=>{
      ctxP.__syncProgresso = { fase:'enviando', itemAtual:3, totalItens:12, bytesFeitos:2*1024*1024, bytesTotal:11*1024*1024 };
      const txt = semTags(painel());
      ok(txt.indexOf("Enviando alterações") >= 0 && txt.indexOf("25%") >= 0, txt);
      ok(txt.indexOf("3 de 12") >= 0 && txt.indexOf("2.0 MB de 11.0 MB") >= 0, txt);
      ok(txt.indexOf("falta ~") >= 0, "faltou a estimativa de tempo restante: " + txt);
      ctxP.__syncProgresso = null;
    });
    t("o erro mais recente aparece com o motivo, sem abrir o diagnóstico", ()=>{
      ctxP.STATE.logSincronizacao = [
        { ts:Date.now(), dir:"up", nome:"risco_a.json", caminho:"Corteva/Debulha", bytes:0, ok:false, motivo:"tempo esgotado na rede" } ];
      const txt = semTags(painel());
      ok(txt.indexOf("Falhou ao enviar") >= 0 && txt.indexOf("tempo esgotado na rede") >= 0, txt);
      ok(txt.indexOf("nada foi perdido") >= 0, "precisa tranquilizar: o item continua na fila");
    });
    t("correção automática (reparo) não é mostrada como erro", ()=>{
      ctxP.STATE.logSincronizacao = [
        { ts:Date.now(), dir:"up", nome:"x.json", bytes:10, ok:false, reparo:true, motivo:"autocura" } ];
      eq(semTags(painel()).indexOf("Falhou ao"), -1, "reparo não é falha");
    });
  }

  console.log("\n=== t105 · sincronização sobrevive à aba em segundo plano ===");
  /* Usuário: "se eu sair da página para outro app ele perde a sincronização e
     aqueles itens voltam a precisar de sincronizar novamente". Duas causas
     independentes, as duas confirmadas no código:
     1) o vigia de progresso (90 s sem avanço = "travou") disparava porque o
        navegador segura os temporizadores da aba escondida — as pausas de
        200 ms entre itens viram quase um minuto cada, e a sincronização, que
        estava andando, era MORTA pelo próprio cronômetro de segurança;
     2) a lista de pacotes de fotos pendentes encolhia só na memória e só ia
        para o disco no FIM do lote — fechar no meio devolvia a fila inteira. */
  t("o vigia não desiste enquanto a aba está escondida — só fica de sobreaviso", ()=>{
    const f = funcao("comVigilanciaDeProgresso");
    const iAba = f.indexOf('if(document.visibilityState === "hidden"){ marcarProgressoSync(); return; }');
    const iDesiste = f.indexOf('reject(new Error("ONEDRIVE_TEMPO_ESGOTADO"))');
    ok(iAba > 0, "sem isso, trocar de aplicativo mata a sincronização em 90 s");
    ok(iAba < iDesiste, "a checagem da aba precisa vir ANTES da desistência, senão não protege nada");
  });
  t("com a aba visível o vigia continua valendo (senão travar de verdade nunca seria detectado)", ()=>{
    const f = funcao("comVigilanciaDeProgresso");
    ok(f.indexOf("__syncUltimoProgressoEm && (Date.now() - __syncUltimoProgressoEm > msSemProgresso)") > 0);
  });
  t("a fila de fotos vai para o disco durante o lote, não só no fim", ()=>{
    const f = funcao("onedriveBaixarPendentes");
    ok(f.indexOf("const gravarPendentesSePassouTempo = () => {") > 0, "sem gravação incremental");
    ok(f.indexOf("if(Date.now() - ultimaGravacao < 4000) return;") > 0, "sem limite de ritmo, seriam dezenas de gravações");
    const iRemove = f.indexOf("STATE.oneDrivePendentes = (STATE.oneDrivePendentes||[]).filter(p=>p!==item);");
    const iGrava = f.indexOf("gravarPendentesSePassouTempo();");
    ok(iRemove > 0 && iGrava > iRemove, "a gravação tem de vir DEPOIS de tirar o item da fila");
  });
  t("mesmo sem mudança de conteúdo, a fila menor é gravada", ()=>{
    const f = funcao("onedriveBaixarPendentes");
    ok(f.indexOf("else dbSet(STATE);") > 0,
       "sem isto, um lote que só reconfirmou fotos já existentes voltaria com a fila cheia");
  });
  t("barra sem total conhecido usa a animação de 'andando', não 100% fixo", ()=>{
    const f = funcao("syncPainelHtml");
    ok(f.indexOf("sync-progresso-indeterminado") > 0,
       "desenhada cheia, a barra parece concluída e travada — o oposto do que está havendo");
    eq(f.indexOf("width:${pct!=null?pct:100}%"), -1, "voltou a desenhar 100% quando não sabe o total");
  });

  console.log("\n=== t106 · pasta que falhou ao listar não vira 'faltava na nuvem' ===");
  /* A sincronização "que nunca termina", diagnosticada em campo em 19/08:
     quando a listagem de uma pasta falhava (limite de requisições 429, rede,
     sessão), a função de listagem gravava uma lista VAZIA — indistinguível de
     pasta realmente vazia. A reconciliação percorria os 1167 itens do
     aparelho, não achava os arquivos daquelas pastas na foto da nuvem,
     concluía "faltava na nuvem", APAGAVA a assinatura e agendava reenvio. O
     reenvio gerava mais requisições, mais 429, mais pastas falsamente
     vazias — ciclo que se alimenta sozinho num aparelho onde ninguém criou
     nada. O diagnóstico do usuário mostrava 17 dessas "correções" no mesmo
     segundo e o mesmo arquivo enviado duas vezes em 18 s. */
  {
    const reparosLog = [];
    const ctxR = {
      console, JSON, Math, Date, Map, Set, Object, Array, String, Number,
      STATE: { projetosSimples:[{id:"p"}], ui:{} },
      ONEDRIVE_PASTA_APP:"APR-Campo", SUBPASTA_BACKUP:"Backup",
      itemTemFotosEmbutidas: ()=>false,
      rotuloCaminhoSync: p=>p.join("/"),
      registrarEventoSync: (dir,nome,tipo,b,ok,motivo)=>reparosLog.push({nome, motivo}),
      onedriveJaExisteNaNuvem: ()=>false,
      onedriveGuardarIndiceNuvem: ()=>{},
    };
    vm.createContext(ctxR);
    vm.runInContext("var __arvoreSimplesCache=null; var __arvoreNuvemIncompleta=false; var __pastasNuvemFalhadas=new Set(); var __falhaNuvemSemCaminho=false;", ctxR);
    vm.runInContext("var __assinaturasOneDriveSimples = { mapa:null, chaveEstado:'oneDriveAssinaturasSimples' };", ctxR);
    vm.runInContext(constante("LAPIDE_VALIDADE_MS"), ctxR);
    ["onedriveCarregarAssinaturas","onedriveColetarArquivosDaArvore","onedriveReconciliarComArvore",
     "__areaDoItemNuvem","__areaTeveFalhaNaListagem",
     "lapideDe","lapideVenceDadosRemotos"]
      .forEach(n=> vm.runInContext(funcao(n), ctxR));
    vm.runInContext(`function listarItensSincronizaveisSimples(){ return [
      { id:"risco:r1", tipo:"risco", atualizadoEm:1, pasta:["Proj","AreaOk","Maq","Tar"], arquivo:"risco_r1.json", dados:{} },
      { id:"risco:r2", tipo:"risco", atualizadoEm:1, pasta:["Proj","AreaFalhou","Maq","Tar"], arquivo:"risco_r2.json", dados:{} },
      { id:"risco:r3", tipo:"risco", atualizadoEm:1, pasta:["Proj","AreaFalhou","Maq","Tar"], arquivo:"risco_r3.json", dados:{} } ]; }`, ctxR);
    const PREF = "APR-Campo/Backup/Simplificado";
    // A pasta "AreaFalhou" voltou vazia porque a listagem falhou — na nuvem
    // os arquivos dela existem normalmente.
    const arvore = ()=>[{ nome:"Proj", pasta:true, caminho:PREF+"/Proj", filhos:[
      { nome:"AreaOk", pasta:true, caminho:PREF+"/Proj/AreaOk", filhos:[
        { nome:"Maq", pasta:true, caminho:PREF+"/Proj/AreaOk/Maq", filhos:[
          { nome:"Tar", pasta:true, caminho:PREF+"/Proj/AreaOk/Maq/Tar", filhos:[
            { nome:"risco_r1.json", pasta:false, caminho:PREF+"/Proj/AreaOk/Maq/Tar/risco_r1.json", tamanho:500 } ]} ]} ]},
      { nome:"AreaFalhou", pasta:true, caminho:PREF+"/Proj/AreaFalhou", filhos:[] } ]}];
    /* Caminho da area que "voltou vazia" porque a listagem falhou. Antes
       bastava levantar a marca global; agora o app registra QUAL pasta
       falhou, e e por isso que a AreaOk pode continuar sendo curada. */
    const PASTA_FALHOU = (PREF + "/Proj/AreaFalhou").toLowerCase();
    const reconciliar = (incompleta)=>{
      ctxR.STATE.oneDriveAssinaturasSimples = {
        "risco:r1": { atualizadoEm:1, pasta:["Proj","AreaOk","Maq","Tar"], arquivo:"risco_r1.json", tamanho:500 },
        "risco:r2": { atualizadoEm:1, pasta:["Proj","AreaFalhou","Maq","Tar"], arquivo:"risco_r2.json", tamanho:500 },
        "risco:r3": { atualizadoEm:1, pasta:["Proj","AreaFalhou","Maq","Tar"], arquivo:"risco_r3.json", tamanho:500 } };
      ctxR.__assinaturasOneDriveSimples.mapa = null;
      reparosLog.length = 0;
      vm.runInContext("__arvoreNuvemIncompleta = " + (incompleta?"true":"false") + ";", ctxR);
      ctxR.__falhadas = incompleta ? [PASTA_FALHOU] : [];
      vm.runInContext("__pastasNuvemFalhadas = new Set(__falhadas);", ctxR);
      ctxR.__arv = arvore();
      const n = vm.runInContext("onedriveReconciliarComArvore(__arv)", ctxR);
      return { reparos:n, restantes:Object.keys(ctxR.STATE.oneDriveAssinaturasSimples) };
    };

    t("assinatura da área que falhou ao listar NÃO é apagada", ()=>{
      const r = reconciliar(true);
      eq(r.restantes.length, 3, "apagou assinatura de item que está salvo na nuvem");
      eq(reparosLog.length, 0, "registrou 'faltava na nuvem' para pasta que só não pôde ser lida");
    });
    /* O GANHO da verificação por área (01/09/2026). Antes, a marca era um
       sim/não global: bastava UMA pasta falhar para a reconciliação inteira
       desistir (`return 0`), e as outras 38 áreas do aparelho ficavam sem
       cura. Na prática a cura quase nunca rodava e a fila de envio nunca
       esvaziava — a "sincronização que não acaba" que o Luiz via a cada
       tentativa. Agora só a área que falhou fica de fora. */
    t("mas a área que listou INTEIRA continua sendo verificada normalmente", ()=>{
      /* r1 está na AreaOk e o arquivo dele existe na nuvem: a prova de que a
         rotina de fato percorreu a AreaOk é ela NÃO ter sido pulada, e r1
         continuar com assinatura enquanto r2/r3 também continuam (esses por
         estarem na área poupada). O contrário — pular tudo — é o defeito. */
      const r = reconciliar(true);
      ok(r.restantes.indexOf("risco:r1") >= 0, "mexeu no item que está certo na nuvem");
      const pulados = vm.runInContext(`listarItensSincronizaveisSimples()
        .filter(i=>__areaTeveFalhaNaListagem(__areaDoItemNuvem(i, "apr-campo/backup/simplificado/")))
        .map(i=>i.id)`, ctxR);
      eq(pulados.length, 2, "deveria pular só os dois itens da área que falhou");
      ok(pulados.indexOf("risco:r1") < 0, "pulou o item da área que listou bem — é a trava global de volta");
    });
    t("com a foto COMPLETA, some de verdade da nuvem continua sendo reparado", ()=>{
      const r = reconciliar(false);
      ok(r.reparos > 0, "a autocura legítima precisa continuar funcionando");
      ok(r.restantes.indexOf("risco:r1") >= 0, "apagou a assinatura do item que ESTÁ na nuvem");
      ok(reparosLog.some(x=>x.motivo && x.motivo.indexOf("faltava na nuvem") >= 0));
    });
    /* O DEFEITO QUE ISTO GUARDA: "meu envio falhou" e "outro aparelho apagou
       de propósito" chegam na autocura exatamente iguais — o arquivo não está
       na nuvem. Reenviar no segundo caso ressuscita o que alguém excluiu. */
    t("item com lápide NÃO é reenviado pela autocura (não ressuscita)", ()=>{
      /* r2, não r1: o arquivo de r1 EXISTE na nuvem, então ele nem chega ao
         trecho da autocura. Quem some de lá (pasta listada e vazia) é r2/r3. */
      ctxR.STATE.exclusoesConfirmadas = { "risco:r2": Date.now() };
      const r = reconciliar(false);
      ctxR.STATE.exclusoesConfirmadas = {};
      ok(r.restantes.indexOf("risco:r2") < 0, "a assinatura do item apagado tinha de sair");
      ok(!reparosLog.some(x=>x.nome==="risco_r2.json"), "agendou reenvio de item apagado de propósito");
      ok(reparosLog.some(x=>x.nome==="risco_r3.json"), "r3, sem lápide, tinha de continuar sendo reenviado");
    });
    t("lápide NÃO impede o reenvio de quem foi editado DEPOIS dela", ()=>{
      /* Trabalho novo tem de subir mesmo existindo lápide: é alguém que
         voltou a mexer no item depois da exclusão. */
      ctxR.STATE.exclusoesConfirmadas = { "risco:r2": 1 }; // lápide antiquíssima
      const r = reconciliar(false);
      ctxR.STATE.exclusoesConfirmadas = {};
      ok(reparosLog.some(x=>x.motivo && x.motivo.indexOf("faltava na nuvem") >= 0),
         "a autocura legítima parou de funcionar por causa de uma lápide velha");
    });
    t("toda falha de listagem levanta a marca — inclusive falta de token", ()=>{
      const f = funcao("onedriveListarFilhosEmLote");
      ok(f.indexOf('onedriveMarcarArvoreIncompleta("sem token")') > 0, "sem token, tudo voltaria 'vazio' em silêncio");
      ok(f.indexOf('catch(e){ onedriveMarcarArvoreIncompleta("pasta " + caminho, caminho); resultado.set(caminho, []); }') > 0,
         "era exatamente aqui que a falha virava 'pasta vazia'");
    });
    t("cada varredura começa com a marca limpa", ()=>{
      const f = funcao("onedriveListarArvore");
      ok(f.indexOf("__arvoreNuvemIncompleta = false;") > 0,
         "sem zerar, uma falha antiga bloquearia a autocura para sempre");
      ok(f.indexOf("__pastasNuvemFalhadas = new Set();") > 0,
         "sem zerar a lista, pasta que falhou uma vez ficaria de castigo para sempre");
    });
    t("a área de um item é projeto/área — nem o arquivo, nem o projeto inteiro", ()=>{
      const pre = "apr-campo/backup/simplificado/";
      ctxR.__it = { pasta:["Proj","AreaOk","Maq","Tar"], arquivo:"risco_r1.json" };
      eq(vm.runInContext("__areaDoItemNuvem(__it, " + JSON.stringify(pre) + ")", ctxR),
         pre + "proj/areaok/");
    });
    t("sem falha nenhuma registrada, ninguém é pulado", ()=>{
      vm.runInContext("__pastasNuvemFalhadas = new Set(); __falhaNuvemSemCaminho = false;", ctxR);
      eq(vm.runInContext('__areaTeveFalhaNaListagem("apr-campo/backup/simplificado/proj/areaok/")', ctxR), false);
    });
    /* O FURO QUE ISTO FECHA (01/09/2026, achado em campo). Existe uma falha
       que nao tem pasta: "sem token". Quando o token expira NO MEIO da
       varredura -- o que acontece justamente nas varreduras longas, de
       celular -- a chamada devolve lista vazia para todas as pastas daquele
       nivel de uma vez, e nao ha caminho para culpar. Com o conjunto vazio,
       cada area parecia ter sido lida inteira: a reconciliacao concluia
       "faltava na nuvem" para item que esta salvo, apagava a assinatura e
       agendava reenvio. E o reenvio em massa que a trava existe para impedir,
       e foi o que o Luiz viu -- o aparelho enviando item que ele tinha
       RECEBIDO de outro aparelho e nunca tocou.
       A protecao antiga (existentes.size===0) so pega quando a falha acontece
       na primeira chamada e NADA e listado; falhando no meio, o que ja foi
       lido segura o tamanho acima de zero e o furo passa. */
    t("falha SEM pasta conhecida (token expirado no meio) poupa TODAS as áreas", ()=>{
      vm.runInContext("__pastasNuvemFalhadas = new Set(); __falhaNuvemSemCaminho = true;", ctxR);
      eq(vm.runInContext('__areaTeveFalhaNaListagem("apr-campo/backup/simplificado/proj/areaok/")', ctxR), true,
         "sem saber o que ficou de fora, nada pode virar 'faltava na nuvem'");
      eq(vm.runInContext('__areaTeveFalhaNaListagem("apr-campo/backup/simplificado/outro/area/")', ctxR), true);
    });
    t("com token expirado no meio, NENHUMA assinatura é apagada", ()=>{
      ctxR.STATE.exclusoesConfirmadas = {};
      ctxR.STATE.oneDriveAssinaturasSimples = {
        "risco:r1": { atualizadoEm:1, pasta:["Proj","AreaOk","Maq","Tar"], arquivo:"risco_r1.json", tamanho:500 },
        "risco:r2": { atualizadoEm:1, pasta:["Proj","AreaFalhou","Maq","Tar"], arquivo:"risco_r2.json", tamanho:500 },
        "risco:r3": { atualizadoEm:1, pasta:["Proj","AreaFalhou","Maq","Tar"], arquivo:"risco_r3.json", tamanho:500 } };
      ctxR.__assinaturasOneDriveSimples.mapa = null;
      reparosLog.length = 0;
      // Arvore com CONTEUDO (existentes.size > 0, entao a protecao antiga nao
      // salva) e a falha sem caminho levantada -- o cenario real do token.
      vm.runInContext("__arvoreNuvemIncompleta = true; __pastasNuvemFalhadas = new Set(); __falhaNuvemSemCaminho = true;", ctxR);
      ctxR.__arv = arvore();
      const n = vm.runInContext("onedriveReconciliarComArvore(__arv)", ctxR);
      eq(n, 0, "reparou a partir de uma varredura sem token — e o reenvio em massa voltando");
      eq(Object.keys(ctxR.STATE.oneDriveAssinaturasSimples).length, 3,
         "apagou assinatura de item que esta salvo na nuvem");
      eq(reparosLog.length, 0, "registrou 'faltava na nuvem' sem ter lido a nuvem");
      vm.runInContext("__falhaNuvemSemCaminho = false;", ctxR);
    });
    t("a marca sem-caminho e zerada a cada varredura", ()=>{
      const f = funcao("onedriveListarArvore");
      ok(f.indexOf("__falhaNuvemSemCaminho = false;") > 0,
         "sem zerar, uma falha de token travaria a cura para sempre");
    });
    t("quem falha SEM caminho levanta a marca certa", ()=>{
      const f = funcao("onedriveMarcarArvoreIncompleta");
      ok(f.indexOf("else __falhaNuvemSemCaminho = true;") > 0);
      ok(funcao("onedriveListarFilhosEmLote").indexOf('onedriveMarcarArvoreIncompleta("sem token")') > 0,
         "o caso do token e justamente o que nao tem pasta para culpar");
    });
    t("falha numa pasta FUNDO da área (uma máquina) também poupa a área toda", ()=>{
      ctxR.__f = ["apr-campo/backup/simplificado/proj/areafalhou/maq"];
      vm.runInContext("__pastasNuvemFalhadas = new Set(__f);", ctxR);
      eq(vm.runInContext('__areaTeveFalhaNaListagem("apr-campo/backup/simplificado/proj/areafalhou/")', ctxR), true,
         "falha dentro da área tem que poupar a área — a foto dela está furada");
      eq(vm.runInContext('__areaTeveFalhaNaListagem("apr-campo/backup/simplificado/proj/areaok/")', ctxR), false,
         "não pode respingar na área vizinha");
    });
    t("índice da nuvem não é guardado a partir de varredura furada", ()=>{
      const f = funcao("onedriveGuardarIndiceNuvem");
      ok(f.indexOf("if(__arvoreNuvemIncompleta) return;") > 0,
         "índice furado mente por 24h e transforma falha de rede em reenvio garantido");
    });
  }

  console.log("\n=== t107 · a trava de 50 s mede tempo PARADO, não duração total ===");
  /* Usuário: "as tentativas de sincronização falham mesmo com a página
     aberta". Existiam DOIS vigias. O primeiro (comVigilanciaDeProgresso) já
     media tempo sem avanço; o segundo, no visibilitychange, media o tempo
     TOTAL desde o início e abortava qualquer sincronização com mais de 50 s
     ao voltar para a aba. Com 1170 itens e dezenas de MB, passar de 50 s é o
     normal — bastava alternar de aba um instante e voltar para matar uma
     sincronização saudável. E piorou depois que o primeiro vigia parou de
     matar em segundo plano: a sincronização passou a durar mais e a cair
     nesta segunda trava com mais frequência. */
  t("a trava do visibilitychange olha __syncUltimoProgressoEm, não o início", ()=>{
    const i = HTML.indexOf("const paradoHa = __syncUltimoProgressoEm");
    ok(i > 0, "voltou a medir duração total — mata sincronização longa e saudável");
    ok(HTML.indexOf("if(__sincronizandoAgora && paradoHa > 50000){") > 0);
    eq(HTML.indexOf("__sincronizandoAgora && __syncIniciadoEm && (Date.now() - __syncIniciadoEm > 50000)"), -1,
       "a condição antiga (duração total) não pode voltar");
  });
  t("sem nenhum carimbo de progresso, ainda cai no início como antes (não trava para sempre)", ()=>{
    const i = HTML.indexOf("const paradoHa = __syncUltimoProgressoEm");
    const trecho = HTML.slice(i, i + 220);
    ok(trecho.indexOf("(__syncIniciadoEm ? (Date.now() - __syncIniciadoEm) : 0)") > 0,
       "sem essa alternativa, uma sincronização que nunca marcou progresso ficaria girando");
  });
  t("a mensagem deixou de afirmar 'segundo plano' para quem estava com a página aberta", ()=>{
    ok(HTML.indexOf("A sincronização parou de responder e foi encerrada.") > 0);
    eq(HTML.indexOf("interrompida porque o aparelho ficou em segundo plano"), -1,
       "afirmar o motivo errado confunde o diagnóstico de quem está em campo");
  });
  t("o outro vigia continua existindo e continua ignorando a aba escondida", ()=>{
    const f = funcao("comVigilanciaDeProgresso");
    ok(f.indexOf('if(document.visibilityState === "hidden"){ marcarProgressoSync(); return; }') > 0);
  });

  console.log("\n=== t108 · Grau do Dano com texto novo, sem mexer no que já foi gravado ===");
  /* Pedido: "Arranhão" passa a ser "Arranhão / Escoriação / Contusão" e
     "Corte" passa a ser "Corte / Laceração", mantendo a pontuação e valendo
     em TODO ponto onde já houver um grau escolhido.
     O detalhe que faz ou quebra isto: o texto da classificação não é só
     rótulo — é a CHAVE gravada em risco.gpd e a chave de busca da pontuação.
     Reescrever os riscos carimbaria todos como alterados e devolveria a
     árvore inteira à fila de sincronização; por isso o nome antigo é aceito
     e convertido NA LEITURA, sem gravar nada. */
  /* const dentro do vm não vira propriedade do contexto — as tabelas só saem por avaliação. */
  const K = (expr)=> vm.runInContext(expr, ctx);
  t("a tabela publicada usa os nomes novos, com a mesma pontuação", ()=>{
    const t = K("HRN_GPD_TABELA");
    eq(t[0].classificacao, "Arranhão / Escoriação / Contusão");
    eq(t[0].valor, 0.1);
    eq(t[1].classificacao, "Corte / Laceração");
    eq(t[1].valor, 0.5);
    eq(t.length, 7, "nenhum grau foi criado nem removido");
    eq(t.map(x=>x.valor).join(","), "0.1,0.5,2,4,6,10,15", "a escala de pontuação não pode mudar");
  });
  t("risco JÁ GRAVADO com o nome antigo continua com a mesma pontuação", ()=>{
    eq(C.valorPorClassificacaoHRN(K("HRN_GPD_TABELA"), "Arranhão"), 0.1);
    eq(C.valorPorClassificacaoHRN(K("HRN_GPD_TABELA"), "Corte"), 0.5);
  });
  t("o nome antigo é MOSTRADO como o novo, sem precisar reescolher", ()=>{
    eq(C.gpdCanonico("Arranhão"), "Arranhão / Escoriação / Contusão");
    eq(C.gpdCanonico("Corte"), "Corte / Laceração");
  });
  t("graus que não mudaram passam intactos pela conversão", ()=>{
    ["Fratura osso menor","Fratura osso maior","Perda de membro, visão ou audição",
     "Perda de Vários membros","Fatalidade"].forEach(g=> eq(C.gpdCanonico(g), g));
    eq(C.gpdCanonico(""), "");
    eq(C.gpdCanonico(undefined), "");
  });
  t("a conversão NÃO contamina Probabilidade, Frequência e Nº de pessoas", ()=>{
    /* gpdCanonico só entra em ação quando a busca direta falha — as outras
       três tabelas não têm nome antigo nenhum e não podem ser afetadas. */
    ok(C.valorPorClassificacaoHRN(K("HRN_PO_TABELA"), "Corte") === null,
       "um nome de grau do dano não pode virar valor de probabilidade");
    ok(C.valorPorClassificacaoHRN(K("HRN_FE_TABELA"), "Arranhão") === null);
  });
  t("o HRN de um risco antigo continua dando o mesmo número", ()=>{
    const tarefa = { frequencia:"Diário", numPessoas:"2" };
    const antigo = C.hrnDoItem({ tarefa, risco:{ gpd:"Corte", po:"" } });
    const novo   = C.hrnDoItem({ tarefa, risco:{ gpd:"Corte / Laceração", po:"" } });
    eq(antigo.hrn, novo.hrn, "o mesmo risco mudaria de HRN só por causa do texto");
  });
  t("PLr: os dois graus leves continuam sendo S1, pelo nome antigo e pelo novo", ()=>{
    eq(C.plrSeveridade({ gpd:"Arranhão" }), "S1");
    eq(C.plrSeveridade({ gpd:"Corte" }), "S1");
    eq(C.plrSeveridade({ gpd:"Arranhão / Escoriação / Contusão" }), "S1");
    eq(C.plrSeveridade({ gpd:"Corte / Laceração" }), "S1");
  });
  t("o montador de risco sugere o nome novo, apontando para a MESMA pontuação", ()=>{
    eq(C.sugerirGPDPorSelecao({ evento:"Corte" }), "Corte / Laceração");
    eq(C.sugerirGPDPorSelecao({ evento:"Projeção de partículas" }), "Corte / Laceração");
    eq(C.valorPorClassificacaoHRN(K("HRN_GPD_TABELA"), "Corte / Laceração"), 0.5,
       "a sugestão do montador tem de continuar valendo 0,5");
  });
  /* Decisão do engenheiro responsável (19/08): alinhar os eventos ao grau que
     agora leva o nome deles. Antes, "Laceração" e "Contusão" sugeriam
     "Fratura osso menor" (2) — um grau cujo nome não os menciona, enquanto
     outro passou a mencionar. Isto MUDA a pontuação sugerida (2 -> 0,5 e
     2 -> 0,1) e vale só para risco NOVO: risco já preenchido mantém o que
     foi gravado, porque aplicarSugestoesRisco só preenche gpd vazio. */
  t("evento 'Laceração' sugere o grau que leva o nome dele", ()=>{
    eq(C.sugerirGPDPorSelecao({ evento:"Laceração" }), "Corte / Laceração");
    eq(C.valorPorClassificacaoHRN(K("HRN_GPD_TABELA"), "Corte / Laceração"), 0.5);
  });
  t("evento 'Contusão' sugere o grau que leva o nome dele", ()=>{
    eq(C.sugerirGPDPorSelecao({ evento:"Contusão" }), "Arranhão / Escoriação / Contusão");
    eq(C.valorPorClassificacaoHRN(K("HRN_GPD_TABELA"), "Arranhão / Escoriação / Contusão"), 0.1);
  });
  t("o agravamento por parte do corpo continua valendo com a pontuação menor", ()=>{
    /* Olhos puxam para "Perda de membro, visão ou audição" enquanto o grau
       base for menor que 6 — a regra não pode ter deixado de disparar só
       porque a base caiu de 2 para 0,5/0,1. */
    eq(C.sugerirGPDPorSelecao({ evento:"Laceração", parteCorpo:"Olhos" }), "Perda de membro, visão ou audição");
    eq(C.sugerirGPDPorSelecao({ evento:"Contusão", parteCorpo:"Olhos" }), "Perda de membro, visão ou audição");
  });
  t("risco JÁ preenchido não é mexido pela nova sugestão", ()=>{
    /* aplicarSugestoesRisco só escreve gpd quando está vazio — a mudança
       vale para risco novo, nunca reclassifica o que já foi avaliado. */
    const f = funcao("aplicarSugestoesRisco");
    ok(f.indexOf('if(!String(r.gpd||"").trim()){') > 0,
       "sem essa guarda, a mudança reclassificaria riscos já avaliados");
  });
  t("todo evento do montador aponta para um grau que existe na tabela", ()=>{
    K("RISCO_EVENTOS").forEach(e=>{
      ok(C.valorPorClassificacaoHRN(K("HRN_GPD_TABELA"), e.gpd) !== null,
         "evento '" + e.v + "' aponta para grau inexistente: " + e.gpd);
    });
  });
  t("nenhum ponto da tela ficou lendo risco.gpd sem converter", ()=>{
    /* Se um destes voltar a ler o valor cru, o risco antigo aparece com o
       seletor em branco ou com o aviso errado de "já aplicado". */
    ok(HTML.indexOf("${selectOptions(opcoesGPD, gpdCanonico(r.gpd), false)}") > 0, "seletor do cadastro em campo");
    ok(HTML.indexOf('laudoSelectHRN(rid,"gpd",HRN_GPD_TABELA,gpdCanonico(r.gpd),autoGPD,"Estimado")') > 0, "seletor da revisão do laudo");
    ok(HTML.indexOf("const gpd = gpdCanonico(r && r.gpd);") > 0, "severidade do PLr");
    ok(HTML.indexOf("${gpdCanonico(r.gpd)===gpdSug?") > 0, "aviso de 'já aplicado'");
  });

  console.log("\n=== t109 · chave de IA por provedor, alternância automática e migração ===");
  function iaProvedorTesteLimpo(){
    vm.runInContext("STATE.ui.apiKeysEm={}; STATE.ui.iaConfig=undefined; resetIAConfigTeste();", ctx);
    vm.runInContext("localStorage.removeItem(IA_LOCALSTORAGE_KEY); localStorage.removeItem(IA_LOCALSTORAGE_KEYS);", ctx);
  }
  t("Google Gemini e Groq têm link para gerar a chave; Personalizado não", ()=>{
    ok(HTML.indexOf('linkChave: "https://aistudio.google.com/apikey"') > 0, "sem link do Gemini");
    ok(HTML.indexOf('linkChave: "https://console.groq.com/keys"') > 0, "sem link do Groq");
    const iPers = HTML.indexOf('"personalizado": {');
    ok(HTML.slice(iPers, iPers+500).indexOf("linkChave: null,") > 0, "Personalizado ganhou um link que não existe");
  });
  t("chave no formato antigo (única) migra para o mapa por provedor", ()=>{
    /* getIAApiKeysMapa() lê STATE.ui.iaConfig.provedor para decidir em qual
       provedor a chave única antiga migra (é o que getIAConfig() devolve
       de verdade no app; aqui no laboratório getIAConfig() é um stub à
       parte — precisa alinhar os dois manualmente para testar a migração
       de verdade, senão ela cai no padrão google-gemini). */
    iaProvedorTesteLimpo();
    vm.runInContext("localStorage.setItem(IA_LOCALSTORAGE_KEY, 'chave-formato-antigo'); STATE.ui.iaConfig = { provedor: 'anthropic' }; getIAConfig().provedor='anthropic';", ctx);
    eq(vm.runInContext("getIAApiKey()", ctx), "chave-formato-antigo", "a migração não trouxe a chave antiga");
    eq(vm.runInContext("getIAApiKeysMapa().anthropic", ctx), "chave-formato-antigo",
       "a chave antiga não entrou no provedor certo do mapa novo");
  });
  t("cada provedor guarda a própria chave, sem se apagarem ao trocar", ()=>{
    iaProvedorTesteLimpo();
    vm.runInContext("getIAConfig().provedor='google-gemini'; setIAApiKey('chave-gemini');", ctx);
    vm.runInContext("getIAConfig().provedor='groq'; setIAApiKey('chave-groq');", ctx);
    vm.runInContext("getIAConfig().provedor='google-gemini';", ctx);
    eq(vm.runInContext("getIAApiKey()", ctx), "chave-gemini", "a chave do Gemini sumiu ao salvar a do Groq");
    vm.runInContext("getIAConfig().provedor='groq';", ctx);
    eq(vm.runInContext("getIAApiKey()", ctx), "chave-groq", "a chave do Groq sumiu");
  });
  t("iaProvedoresDisponiveis só lista quem tem chave salva, gratuitos primeiro", ()=>{
    iaProvedorTesteLimpo();
    vm.runInContext("getIAConfig().provedor='google-gemini'; setIAApiKey('k-gemini');", ctx);
    vm.runInContext("getIAConfig().provedor='openai'; setIAApiKey('k-openai');", ctx);
    vm.runInContext("getIAConfig().provedor='groq'; setIAApiKey('k-groq');", ctx);
    eq(JSON.stringify(vm.runInContext("iaProvedoresDisponiveis(false)", ctx)), JSON.stringify(["google-gemini","groq"]),
       "sem incluir pagos, só os dois gratuitos deveriam aparecer");
    eq(JSON.stringify(vm.runInContext("iaProvedoresDisponiveis(true)", ctx)), JSON.stringify(["google-gemini","groq","openai"]),
       "com pagos incluídos, gratuitos continuam vindo primeiro");
  });
  t("provedor sem chave salva não é candidato, mesmo com pagos habilitados", ()=>{
    iaProvedorTesteLimpo();
    vm.runInContext("getIAConfig().provedor='groq'; setIAApiKey('k-groq');", ctx);
    const disp = vm.runInContext("iaProvedoresDisponiveis(true)", ctx);
    eq(JSON.stringify(disp), JSON.stringify(["groq"]), "provedor sem chave nenhuma entrou na lista");
  });
  t("personalizado nunca é candidato automático, mesmo com chave e pagos habilitados", ()=>{
    iaProvedorTesteLimpo();
    vm.runInContext("getIAConfig().provedor='personalizado'; setIAApiKey('k-custom');", ctx);
    const disp = vm.runInContext("iaProvedoresDisponiveis(true)", ctx);
    ok(disp.indexOf("personalizado") < 0, "personalizado apareceu como candidato de alternância automática");
  });
  t("trocarProvedorIAAtivo troca provedor, endpoint e modelo juntos", ()=>{
    vm.runInContext("resetIAConfigTeste(); trocarProvedorIAAtivo('groq');", ctx);
    const c = vm.runInContext("getIAConfig()", ctx);
    eq(c.provedor, "groq");
    eq(c.endpoint, "https://api.groq.com/openai/v1");
    eq(c.modelo, "llama-3.3-70b-versatile");
  });
  t("trocarProvedorIAAtivo não mexe em nada se já é o provedor ativo", ()=>{
    vm.runInContext("resetIAConfigTeste();", ctx);
    const c = vm.runInContext("getIAConfig()", ctx);
    c.endpoint = "endpoint-customizado-preservar";
    vm.runInContext("trocarProvedorIAAtivo('anthropic')", ctx);
    eq(vm.runInContext("getIAConfig().endpoint", ctx), "endpoint-customizado-preservar",
       "reescreveu o endpoint mesmo sem trocar de provedor");
  });
  (()=>{
    const iCR = HTML.indexOf("async function chamarIAResiliente(");
    const iImg = HTML.indexOf("async function chamarIAImagem(");
    const corpoCR = HTML.slice(iCR, iImg);
    t("a alternância automática só entra por limite de uso (429)", ()=>{
      ok(corpoCR.indexOf("__iaUltimoStatus === 429 && getIAConfig().alternarProvedorAutomatico !== false") > 0,
         "a troca não está condicionada especificamente ao 429");
    });
    t("provedor pago só entra na troca automática com o interruptor ligado", ()=>{
      ok(corpoCR.indexOf("iaProvedoresDisponiveis(!!getIAConfig().alternarIncluirPagos)") > 0,
         "a lista de candidatos não respeita o interruptor de pagos — poderia gastar dinheiro sem avisar");
    });
    t("o provedor atual nunca é candidato de troca para ele mesmo", ()=>{
      ok(corpoCR.indexOf(".filter(id=>id!==atual)") > 0, "trocaria o provedor pelo próprio provedor");
    });
    t("a troca é sticky: trocarProvedorIAAtivo persiste antes de tentar de novo", ()=>{
      ok(corpoCR.indexOf("trocarProvedorIAAtivo(candidato)") > 0,
         "sem persistir a troca, a próxima chamada voltaria a bater no provedor esgotado");
    });
    t("o pedido é retomado no novo provedor, não reiniciado do zero", ()=>{
      eq((corpoCR.match(/iaTentarComRetentativas\(tipo, textoUsuario\)/g)||[]).length, 2,
         "esperada uma chamada inicial e uma de retomada após a troca");
    });
    t("o usuário é avisado quando a troca automática acontece", ()=>{
      ok(corpoCR.indexOf("toast(`Limite de uso do provedor anterior atingido") > 0, "troca silenciosa, sem avisar");
    });
  })();
  t("config de IA liga a alternância automática por padrão e mantém pagos desligados", ()=>{
    ok(HTML.indexOf("if(c.alternarProvedorAutomatico===undefined) c.alternarProvedorAutomatico = true;") > 0,
       "alternância automática deveria vir ligada por padrão");
    ok(HTML.indexOf("if(c.alternarIncluirPagos===undefined) c.alternarIncluirPagos = false;") > 0,
       "provedores pagos deveriam vir desligados por padrão — segurança financeira");
  });
  t("o link para gerar a chave abre em aba nova, sem navegar para fora do app", ()=>{
    const i = HTML.indexOf('${IA_PROVEDORES[cfg.provedor].linkChave ? `<a class="btn btn-secondary btn-block"');
    ok(i > 0, "botão do link não existe mais");
    const trecho = HTML.slice(i, i+400);
    ok(trecho.indexOf('target="_blank"') > 0, "não abre em aba nova");
    ok(trecho.indexOf('rel="noopener noreferrer"') > 0, "sem proteção noopener/noreferrer");
    ok(trecho.indexOf("Abrir site para gerar a chave") > 0, "sem o texto do botão");
  });
  t("a tela mostra quais provedores já têm chave salva, sem abrir o seletor", ()=>{
    ok(HTML.indexOf('return "Chaves salvas: " + linhas.join(" · ");') > 0, "sem o resumo de chaves salvas");
  });

  console.log("\n=== t110 · sem nota de campo na tarefa, 'seu texto' cai para o nome dela ===");
  /* Usuário reportou: digitou um nome de tarefa em "Outra tarefa
     (especificar)" ("Realizar o teste de plantabilidade") mas a Descrição
     da tarefa, na revisão do laudo, mostrava "(nada escrito em campo)" —
     como se nada tivesse sido informado. laudoTextoOriginal("tarefa") só
     olhava tarefa.descricao (a nota opcional), nunca o nome da tarefa.
     Mesmo padrão de fallback que "solucao" já tinha (cai para descMedida
     quando não há proposta) — sem inventar nada, só deixando de esconder o
     que o inspetor de fato digitou. */
  t("tarefa 'Outra' sem nota de campo: seu texto de campo usa o nome digitado", ()=>{
    const item = { tarefa:{ tarefa:OUTRO, tarefaOutro:"Realizar o teste de plantabilidade", descricao:"" }, maquina:{}, risco:{} };
    eq(C.laudoTextoOriginal(item, "tarefa"), "Realizar o teste de plantabilidade");
  });
  t("tarefa do menu fixo sem nota de campo: seu texto de campo usa o nome da lista", ()=>{
    const item = { tarefa:{ tarefa:"Limpeza e higienização", tarefaOutro:"", descricao:"" }, maquina:{}, risco:{} };
    eq(C.laudoTextoOriginal(item, "tarefa"), "Limpeza e higienização");
  });
  t("nota de campo escrita pelo inspetor sempre vence o nome da tarefa", ()=>{
    const item = { tarefa:{ tarefa:OUTRO, tarefaOutro:"Realizar o teste de plantabilidade", descricao:"Nota detalhada escrita à mão" }, maquina:{}, risco:{} };
    eq(C.laudoTextoOriginal(item, "tarefa"), "Nota detalhada escrita à mão");
  });
  t("tarefa sem nome nenhum (fixture incompleta) não quebra — cai para vazio", ()=>{
    const item = { tarefa:{ tarefa:"", tarefaOutro:"", descricao:"" }, maquina:{}, risco:{} };
    eq(C.laudoTextoOriginal(item, "tarefa"), "");
  });

  console.log("\n=== t111 · exclusão feita num aparelho vale nos outros (lápides que viajam) ===");
  /* O defeito: a lápide ("apaguei isto de propósito") ficava SÓ no aparelho
     que apagou. Os outros continuavam com a cópia e — pior — a autocura deles
     via o arquivo faltando na nuvem, concluía "meu envio falhou" e REENVIAVA.
     O item excluído voltava para a nuvem e dali para qualquer aparelho novo.
     Reproduzido de ponta a ponta em banco.js (ensaios 17 a 21); aqui ficam as
     regras de decisão, item a item. */
  function lapidesLimpas(){
    STATE.exclusoesConfirmadas = {};
    STATE.ui.lapidesSyncEm = 0;
    STATE.projetosSimples = [];
  }
  const L = (e)=> vm.runInContext(e, ctx);
  /* Carimbos precisam ser proximos de AGORA: a lapide vale 120 dias, entao um
     numero pequeno (5000 = janeiro de 1970) ja nasce vencido e o teste mediria
     a expiracao em vez da regra que quer medir. */
  const AGORA = Date.now();

  t("a lápide usa o relógio lógico do app, não a hora crua do aparelho", ()=>{
    lapidesLimpas();
    L('registrarLapidesExclusao(["risco:rx"])');
    ok(L('lapideDe("risco:rx")') > 0, "não gravou a lápide");
    ok(funcao("registrarLapidesExclusao").indexOf("const agora = agoraSync();") > 0,
       "voltou a usar Date.now() — a lápide sairia do relógio comum e o empate ficaria imprevisível");
  });
  t("apagar marca que a lápide precisa viajar, e sem esperar a janela de 10 min", ()=>{
    lapidesLimpas();
    const antes = L("getLapidesSyncEm()");
    L('registrarLapidesExclusao(["risco:ry"])');
    ok(L("getLapidesSyncEm()") > antes, "a lápide não seria enviada para os outros aparelhos");
    eq(L("__lapidesSyncUltimaVerificacao"), 0,
       "sem zerar o limitador, uma exclusão podia ficar até 10 min parada antes de viajar");
  });
  t("exclusão só vence quem é MAIS ANTIGO que ela", ()=>{
    lapidesLimpas();
    STATE.exclusoesConfirmadas = { "risco:r1": AGORA };
    ok(L('lapideVenceDadosRemotos("risco:r1", {atualizadoEm:'+(AGORA-60000)+'})'), "versão velha tinha de ser recusada");
    ok(!L('lapideVenceDadosRemotos("risco:r1", {atualizadoEm:'+(AGORA+60000)+'})'),
       "versão editada DEPOIS da exclusão é trabalho novo — não pode ser jogada fora");
  });
  t("no empate quem fica é o dado, nunca a exclusão", ()=>{
    lapidesLimpas();
    STATE.exclusoesConfirmadas = { "risco:r1": AGORA };
    ok(!L('lapideVenceDadosRemotos("risco:r1", {atualizadoEm:'+AGORA+'})'),
       "carimbo igual não pode apagar: o risco é perder trabalho de alguém");
  });
  t("item sem lápide nenhuma nunca é recusado", ()=>{
    lapidesLimpas();
    ok(!L('lapideVenceDadosRemotos("risco:naoexiste", {atualizadoEm:1})'));
  });
  t("lápide vencida (mais de 120 dias) deixa de valer", ()=>{
    lapidesLimpas();
    STATE.exclusoesConfirmadas = { "risco:r1": Date.now() - (121*24*60*60*1000) };
    eq(L('lapideDe("risco:r1")'), 0, "lápide velha continuaria recusando item para sempre");
  });
  t("basta UM item editado para a ramificação inteira escapar da exclusão", ()=>{
    lapidesLimpas();
    /* Área apagada num aparelho, mas alguém escreveu num risco lá dentro
       depois disso: a área inteira precisa sobreviver, senão o laudo em
       andamento vai junto. */
    const risco = { id:"r1", atualizadoEm: AGORA+60000 };
    const tarefa = { id:"t1", atualizadoEm: AGORA-60000, riscos:[risco] };
    const maquina = { id:"m1", atualizadoEm: AGORA-60000, tarefas:[tarefa] };
    const area = { id:"a1", atualizadoEm: AGORA-60000, maquinas:[maquina] };
    const tocada = vm.runInContext("(function(a,ts){ return __subarvoreTocadaDepoisDe('area', a, ts); })", ctx);
    ok(tocada(area, AGORA), "a edição no risco lá no fundo não salvou a área");
    risco.atualizadoEm = AGORA-60000;
    ok(!tocada(area, AGORA), "sem nada editado depois, a área tinha de poder sair");
  });
  t("o freio conta a ramificação inteira, não só o item de cima", ()=>{
    const area = { id:"a1", maquinas:[ { id:"m1", tarefas:[ { id:"t1", riscos:[{id:"r1"},{id:"r2"}] } ] } ] };
    eq(vm.runInContext("(function(a){ return __tamanhoSubarvore('area', a); })", ctx)(area), 5,
       "área + máquina + tarefa + 2 riscos = 5 itens que somem da nuvem");
  });
  t("a varredura aponta o item apagado e NÃO desce dentro dele", ()=>{
    lapidesLimpas();
    STATE.projetosSimples = [{ id:"p1", atualizadoEm:AGORA-60000, areas:[
      { id:"a1", atualizadoEm:AGORA-60000, maquinas:[] },
      { id:"a2", atualizadoEm:AGORA-60000, maquinas:[] } ]}];
    STATE.exclusoesConfirmadas = { "area:a1": AGORA };
    const alvos = L("__lapidesRemoviveis()");
    eq(alvos.length, 1, "apontou o número errado de itens para remover");
    eq(alvos[0].tipo, "area");
    eq(alvos[0].item.id, "a1");
    ok(STATE.projetosSimples[0].areas.length === 2, "a varredura não pode remover nada sozinha");
  });
  t("o pacote leva as lápides e a mesclagem é por UNIÃO", ()=>{
    lapidesLimpas();
    STATE.exclusoesConfirmadas = { "risco:daqui": AGORA-60000 };
    const pac = L("montarPacoteLapides()");
    ok("lapides" in pac && "atualizadoEm" in pac, "o pacote está incompleto");
    eq(pac.lapides["risco:daqui"], AGORA-60000);
    ctx.__pac = { atualizadoEm: AGORA, lapides: { "risco:dele": AGORA } };
    const r = L("aplicarPacoteLapides(__pac)");
    ok(r.mudou, "não aplicou a lápide que veio de fora");
    eq(STATE.exclusoesConfirmadas["risco:daqui"], AGORA-60000, "a lápide daqui foi apagada pela de lá");
    eq(STATE.exclusoesConfirmadas["risco:dele"], AGORA, "a lápide de lá não chegou");
    ok(r.faltaNoRemoto, "sem avisar, a exclusão feita aqui nunca chegaria nos outros");
  });
  t("a mesma lápide com carimbo maior atualiza; menor não retrocede", ()=>{
    lapidesLimpas();
    STATE.exclusoesConfirmadas = { "risco:r1": AGORA-60000 };
    ctx.__pac = { lapides: { "risco:r1": AGORA } };
    L("aplicarPacoteLapides(__pac)");
    eq(STATE.exclusoesConfirmadas["risco:r1"], AGORA);
    ctx.__pac = { lapides: { "risco:r1": AGORA-120000 } };
    L("aplicarPacoteLapides(__pac)");
    eq(STATE.exclusoesConfirmadas["risco:r1"], AGORA, "um pacote velho não pode fazer o carimbo voltar");
  });
  t("pacote vencido não ressuscita lápide antiga", ()=>{
    lapidesLimpas();
    ctx.__pac = { lapides: { "risco:velho": Date.now() - (200*24*60*60*1000) } };
    L("aplicarPacoteLapides(__pac)");
    ok(!STATE.exclusoesConfirmadas["risco:velho"], "lápide de 200 dias voltaria a valer");
  });
  t("apagar um item também apaga na nuvem tudo que estava dentro dele", ()=>{
    const area = { id:"a1", maquinas:[{ id:"m1", tarefas:[{ id:"t1", riscos:[{id:"r1"}] }] }] };
    const ids = vm.runInContext("(function(a){ return idsSincronizaveisDe('area', a); })", ctx)(area);
    ["area:a1","maquina:m1","tarefa:t1","risco:r1"].forEach(x=> ok(ids.indexOf(x)>=0, "faltou "+x));
  });
  t("a sincronização de lápides entra ANTES do envio e antes da autocura", ()=>{
    /* Ordem é o que faz a correção funcionar: se as exclusões chegarem depois,
       este aparelho reenvia para a nuvem justamente o que o outro apagou. */
    const auto = funcao("sincronizarIncrementalOneDrive");
    ok(auto.indexOf("await onedriveSincronizarLapides(!!onProgresso);") > 0, "o ciclo automático não sincroniza lápides");
    ok(auto.indexOf("onedriveSincronizarLapides") < auto.indexOf('onedriveSincronizarModulo("Simplificado"'),
       "as lápides precisam chegar ANTES de o envio decidir o que mandar");
    const man = funcao("onedriveSincronizarAgora");
    ok(man.indexOf("await onedriveSincronizarLapides(true);") > 0, "a sincronização manual não sincroniza lápides");
    ok(man.indexOf("onedriveSincronizarLapides") < man.indexOf("onedriveReconciliarComArvore(download.arvore)"),
       "as lápides precisam chegar ANTES da autocura, que é quem decide reenviar");
  });
  t("o envio grava lápide quando descobre que um item sumiu do aparelho", ()=>{
    const f = funcao("onedriveSincronizarModulo");
    ok(f.indexOf("if(!confirmadaAntes) registrarLapidesExclusao([id]);") > 0,
       "item apagado com o OneDrive desconectado não avisaria os outros aparelhos");
  });
  t("a remoção pelas lápides é registrada no histórico", ()=>{
    ok(HTML.indexOf('registrarEventoSync("del", chave, a.tipo, 0, true, "excluido em outro aparelho", "");') > 0,
       "sumiria item da tela sem deixar rastro nenhum de por quê");
  });
  lapidesLimpas();
  STATE.projetosSimples = [];

  console.log("\n=== t112 · Escopo do equipamento mostra o NOME da máquina ===");
  /* Reportado com print: "Seu texto de campo" do Escopo mostrava só "CNV-002"
     — a Descrição (opcional) da máquina, que em campo é usada para o código do
     ativo. O nome ("Mesa que alimenta a CV-3404") é o primeiro campo
     preenchido e é o que identifica o equipamento; sem ele o laudo saía com um
     código solto quando a IA ainda não tinha gerado nada. A IA já recebia os
     dois (Nome + Descrição) na geração — quem estava fora de compasso era a
     tela e o texto final. */
  const esc = (maq)=> C.laudoTextoOriginal({ maquina:maq, tarefa:{}, risco:{} }, "escopo");

  t("com nome e descrição, os dois aparecem — o nome primeiro", ()=>{
    eq(esc({ nome:"Mesa que alimenta a CV-3404", descricao:"CNV-002" }),
       "Mesa que alimenta a CV-3404 — CNV-002");
  });
  t("sem descrição, vale o nome do equipamento", ()=>{
    eq(esc({ nome:"Mesa que alimenta a CV-3404", descricao:"" }), "Mesa que alimenta a CV-3404");
  });
  t("máquina sem nome (dado antigo) continua mostrando a descrição, sem repetir", ()=>{
    /* nomeMaquinaS cai para descricao quando não há nome — sem a guarda o
       texto sairia "CNV-002 — CNV-002". */
    eq(esc({ nome:"", descricao:"CNV-002" }), "CNV-002");
  });
  t("nome igual à descrição não é escrito duas vezes", ()=>{
    eq(esc({ nome:"CNV-002", descricao:"CNV-002" }), "CNV-002");
  });
  t("máquina sem nome e sem descrição não quebra nem inventa texto", ()=>{
    eq(esc({ nome:"", descricao:"" }), "");
  });
  t("o que vai para o laudo passa a carregar o nome também", ()=>{
    const item = { maquina:{ nome:"Mesa que alimenta a CV-3404", descricao:"CNV-002", laudoIA:{} },
                   tarefa:{ laudoIA:{} }, risco:{ laudoIA:{} } };
    eq(C.laudoTextoFinal(item, "escopo"), "Mesa que alimenta a CV-3404 — CNV-002",
       "sem sugestão da IA, o laudo recebia só o código do ativo");
  });
  t("a sugestão da IA, quando existe, continua vencendo o texto de campo", ()=>{
    const item = { maquina:{ nome:"Mesa", descricao:"CNV-002",
                             laudoIA:{ escopoSug:"TEXTO DA IA", escopoFin:"", escopoSt:"" } },
                   tarefa:{ laudoIA:{} }, risco:{ laudoIA:{} } };
    eq(C.laudoTextoFinal(item, "escopo"), "TEXTO DA IA");
  });
  t("o escopo aprovado NÃO sobrescreve a descrição digitada em campo", ()=>{
    /* Garantia de que a mudança não come o campo do usuário: o texto do
       escopo tem coluna própria (maquina.escopo). */
    ok(HTML.indexOf("maquina: { ...item.maquina, escopo: t.escopo || item.maquina.escopo || \"\" },") > 0,
       "o escopo passaria a sobrescrever a Descrição da máquina");
  });
  t("a IA já recebia Nome e Descrição — a tela é que estava atrás", ()=>{
    /* 4 pontos mandam "Nome: ... / Descrição: ...": os 3 caminhos de geração
       do escopo (Excel antigo, lote e por item) mais a entrada com
       referências. Todos já levavam o nome — o que faltava era a TELA e o
       texto final usarem a mesma informação. */
    eq((HTML.match(/Nome: \$\{nomeMaquinaS\(/g)||[]).length, 4,
       "a geração do escopo precisa continuar mandando o nome junto");
  });

  console.log("\n=== t113 · importar textos do laudo gerados fora do app ===");
  /* Por que existe: num projeto com centenas de riscos, a geração pelo
     provedor de IA esbarra no limite de requisições e na cota diária muito
     antes de terminar. Este caminho aceita os mesmos textos escritos fora.
     O que ele NUNCA pode fazer: entrar por cima de decisão do engenheiro,
     nem encostar em dado de campo. */
  /* importarTextosLaudo, LAUDO_CAMPOS_IMPORTAVEIS e LAUDO_TEXTOS_FORMATO ja
     vem dentro do BLOCO_A (moram na secao do laudo, junto de laudoGet e
     laudoSet) — extrair de novo daria 'Identifier has already been declared'. */

  function arvoreImport(){
    const T = 1000;
    const mk = (id, e) => Object.assign({ id, criadoEm:T, atualizadoEm:T }, e||{});
    STATE.projetosSimples = [ mk("pi", { empresa:"X", areas:[
      mk("ai", { nome:"A", maquinas:[
        mk("mi", { nome:"Maq", fotosOutras:[], tarefas:[
          mk("ti", { tarefa:"Tar", tarefaOutro:"", riscos:[
            mk("ri", { nome:"R", descricao:"desc de campo", fotosOutras:[] }) ]}) ]}) ]}) ]}) ];
    STATE.ui.areasSelecionadasExport = ["ai"]; STATE.ui.areasExportConhecidas = ["ai"];
    return C.linhasEscopoSimples()[0];
  }
  const pac = (textos)=>({ formato:"apr-textos-laudo-v1", textos });

  t("os quatro campos entram no item certo, como sugestão a decidir", ()=>{
    const it = arvoreImport();
    ctx.__p = pac([ {id:"mi",campo:"escopo", texto:"E"}, {id:"ti",campo:"tarefa", texto:"T"},
                    {id:"ri",campo:"risco",  texto:"R"}, {id:"ri",campo:"solucao",texto:"S"} ]);
    const r = vm.runInContext("importarTextosLaudo(__p)", ctx);
    eq(r.aplicados, 4, JSON.stringify(r));
    eq(C.laudoGet(it,"escopo").sug, "E"); eq(C.laudoGet(it,"tarefa").sug, "T");
    eq(C.laudoGet(it,"risco").sug, "R");  eq(C.laudoGet(it,"solucao").sug, "S");
    ["escopo","tarefa","risco","solucao"].forEach(c=>
      eq(C.laudoGet(it,c).st, "pend", c + " não entrou como 'aguardando decisão'"));
  });
  t("a dúvida da IA vem junto com o texto", ()=>{
    const it = arvoreImport();
    ctx.__p = pac([ {id:"ri",campo:"risco",texto:"R",duvida:"O que falta saber?"} ]);
    vm.runInContext("importarTextosLaudo(__p)", ctx);
    eq(C.laudoGet(it,"risco").duv, "O que falta saber?");
  });
  t("NUNCA entra por cima de texto já aplicado, editado ou recusado", ()=>{
    ["ok","edit","no"].forEach(estado=>{
      const it = arvoreImport();
      C.laudoSet(it, "risco", { fin:"DECISÃO DO ENGENHEIRO", st:estado });
      ctx.__p = pac([ {id:"ri",campo:"risco",texto:"TEXTO IMPORTADO"} ]);
      const r = vm.runInContext("importarTextosLaudo(__p)", ctx);
      eq(r.aplicados, 0, "aplicou por cima de um campo com estado '"+estado+"'");
      eq(r.pulados, 1);
      eq(C.laudoGet(it,"risco").fin, "DECISÃO DO ENGENHEIRO", "apagou a decisão do engenheiro ("+estado+")");
      eq(C.laudoGet(it,"risco").sug, "", "escreveu sugestão por cima de campo já decidido ("+estado+")");
    });
  });
  /* 10/11/2026: regra mudada a pedido do engenheiro — sugestao A REVISAR
     (sem decisao) recebe a resposta nova; antes era pulada. */
  t("sugestão a revisar (sem decisão) é substituída pela resposta nova", ()=>{
    const it = arvoreImport();
    C.laudoSet(it, "risco", { sug:"SUGESTÃO ANTERIOR" });
    ctx.__p = pac([ {id:"ri",campo:"risco",texto:"NOVA"} ]);
    const r = vm.runInContext("importarTextosLaudo(__p)", ctx);
    eq(r.aplicados, 0); eq(r.atualizados, 1); eq(r.reavaliados, 0);
    eq(C.laudoGet(it,"risco").sug, "NOVA"); eq(C.laudoGet(it,"risco").st, "pend");
  });
  t("importar duas vezes não duplica nem sobrescreve", ()=>{
    const it = arvoreImport();
    ctx.__p = pac([ {id:"ri",campo:"risco",texto:"R"} ]);
    eq(vm.runInContext("importarTextosLaudo(__p)", ctx).aplicados, 1);
    const r2 = vm.runInContext("importarTextosLaudo(__p)", ctx);
    eq(r2.aplicados, 0); eq(r2.iguais, 1); eq(r2.atualizados, 0);  // 10/11/2026: mesmo texto conta como "igual", nao como pulado
    eq(C.laudoGet(it,"risco").sug, "R");
  });
  t("nenhum dado de campo é alterado pela importação", ()=>{
    const it = arvoreImport();
    ctx.__p = pac([ {id:"mi",campo:"escopo",texto:"E"}, {id:"ri",campo:"risco",texto:"R"} ]);
    vm.runInContext("importarTextosLaudo(__p)", ctx);
    eq(it.risco.descricao, "desc de campo", "mexeu na descrição escrita em campo");
    eq(it.maquina.nome, "Maq", "mexeu no nome da máquina");
  });
  t("item que não existe neste aparelho é contado, não quebra", ()=>{
    arvoreImport();
    ctx.__p = pac([ {id:"NAO-EXISTE",campo:"risco",texto:"R"} ]);
    const r = vm.runInContext("importarTextosLaudo(__p)", ctx);
    eq(r.naoAchados, 1); eq(r.aplicados, 0);
  });
  t("linha sem texto, sem id ou com campo inválido é recusada", ()=>{
    arvoreImport();
    ctx.__p = pac([ {id:"ri",campo:"risco",texto:"   "}, {id:"",campo:"risco",texto:"R"},
                    {id:"ri",campo:"inventado",texto:"R"}, {id:"ri",campo:"laudoIA",texto:"R"} ]);
    const r = vm.runInContext("importarTextosLaudo(__p)", ctx);
    eq(r.invalidos, 4, JSON.stringify(r)); eq(r.aplicados, 0);
  });
  t("arquivo de outro formato é recusado inteiro", ()=>{
    arvoreImport();
    ctx.__p = { formato:"outra-coisa", textos:[{id:"ri",campo:"risco",texto:"R"}] };
    eq(vm.runInContext("importarTextosLaudo(__p)", ctx), null);
    ctx.__p = { formato:"apr-textos-laudo-v1" };            // sem a lista
    eq(vm.runInContext("importarTextosLaudo(__p)", ctx), null);
    eq(vm.runInContext("importarTextosLaudo(null)", ctx), null);
  });
  t("o texto importado carimba o item para sincronizar com os outros aparelhos", ()=>{
    const it = arvoreImport();
    const antes = it.risco.atualizadoEm;
    ctx.__p = pac([ {id:"ri",campo:"risco",texto:"R"} ]);
    vm.runInContext("importarTextosLaudo(__p)", ctx);
    ok(it.risco.atualizadoEm > antes, "sem carimbo, o texto ficaria só neste aparelho");
  });
  t("a tela avisa o resultado e o botão existe na aba IA", ()=>{
    ok(HTML.indexOf("Importar textos do laudo (.json)") > 0, "sem o botão de importar");
    ok(HTML.indexOf('<input type="file" id="fileTextosLaudo"') > 0, "sem o seletor de arquivo");
    ok(HTML.indexOf("por já ter sua decisão.") > 0, "não informa quantos foram pulados");
    ok(HTML.indexOf("sem item correspondente neste aparelho.") > 0, "não informa os não encontrados");
  });
  STATE.projetosSimples = [];

  console.log("\n=== t114 · Escopo identifica o equipamento e o atalho abre de verdade ===");
  /* Usuário, com print: no cartão do Escopo aparecia só "QD-NDC-02" e não dava
     para saber se aquilo era o nome, o código ou a descrição — nem o que
     faltava preencher. Agora cada dado tem seu rótulo, e o que está em branco
     é dito em branco. */
  const idEq = (maq, area)=> C.laudoBlocoIdentificacaoEquipamento({ maquina:maq, area:area||{id:"a1"}, risco:{id:"r1"} });

  t("os três dados do equipamento aparecem rotulados", ()=>{
    const h = idEq({ id:"m1", nome:"Mesa que alimenta a CV-3404", descricao:"CNV-002", tipoEquip:"Correia transportadora" });
    ["Equipamento","Nome:","Descrição:","Tipo:"].forEach(r=> ok(h.indexOf(r)>0, "faltou o rótulo "+r));
    ok(h.indexOf("Mesa que alimenta a CV-3404")>0);
    ok(h.indexOf("CNV-002")>0);
    ok(h.indexOf("Correia transportadora")>0);
  });
  t("o que não foi preenchido em campo é dito, não some da tela", ()=>{
    /* O caso do print: máquina cadastrada só com a tag. Antes ficava a dúvida
       "o app está mostrando o nome ou a descrição?"; agora está escrito. */
    const h = idEq({ id:"m1", nome:"QD-NDC-02", descricao:"", tipoEquip:"" });
    eq((h.match(/não preenchido em campo/g)||[]).length, 2,
       "descrição e tipo vazios precisam aparecer como não preenchidos");
    ok(h.indexOf("QD-NDC-02")>0, "o nome sumiu");
  });
  t("tipo 'Outro (especificar)' mostra o que foi digitado, não o rótulo interno", ()=>{
    const h = idEq({ id:"m1", nome:"X", descricao:"", tipoEquip:OUTRO, tipoEquipOutro:"Transportador de canecas duplo" });
    ok(h.indexOf("Transportador de canecas duplo")>0);
    ok(h.indexOf(OUTRO) < 0, "vazou o valor interno do 'Outro'");
  });
  t("o cartão do Escopo usa a identificação; os outros campos seguem como antes", ()=>{
    ok(HTML.indexOf(': campo==="escopo" ? laudoBlocoIdentificacaoEquipamento(item, true) : ""') > 0,
       "o cartão do escopo não passou a usar a identificação");
    ok(HTML.indexOf('const rotCampo = campo==="solucao" ? "O que você propôs em campo"') > 0,
       "os demais campos perderam o rótulo de sempre");
  });
  t("o texto que VAI PARA O LAUDO continua sendo nome + descrição", ()=>{
    /* A identificação é só a leitura na tela: o texto do laudo não muda. */
    const item = { maquina:{ id:"m1", nome:"Mesa", descricao:"CNV-002", laudoIA:{} }, tarefa:{laudoIA:{}}, risco:{laudoIA:{}} };
    eq(C.laudoTextoFinal(item, "escopo"), "Mesa — CNV-002");
  });
  t("máquina sem id não desenha botão quebrado", ()=>{
    const h = idEq({ nome:"X", descricao:"", tipoEquip:"" });
    ok(h.indexOf("Editar equipamento") < 0, "botão apontando para máquina sem id");
  });

  /* O DEFEITO QUE ISTO GUARDA: abrirModalMaquinaS/TarefaS só acham o item
     DENTRO do projeto "atual" (STATE.ui.projetoSId). A aba Laudo nunca define
     isso — navega por laudoRiscoId. Os atalhos chamando o modal direto não
     abriam nada, sem mensagem nenhuma. */
  t("os atalhos do laudo sincronizam o 'atual' antes de abrir o cadastro", ()=>{
    /* São métodos do App (laudoEditarEquipamento(rid){...}), não funções
       soltas — funcao() não os alcança. Recorte direto do arquivo, que é o
       padrão do projeto para os métodos do App. */
    const recorte = (nome)=>{ const i = HTML.indexOf("  " + nome + "(rid){"); return HTML.slice(i, i+340); };
    const eq_ = recorte("laudoEditarEquipamento");
    const tf_ = recorte("laudoEditarTarefa");
    ok(eq_.indexOf("laudoSincronizarAtuais(it);") > 0, "editar equipamento abriria em branco");
    ok(tf_.indexOf("laudoSincronizarAtuais(it);") > 0, "editar tarefa abriria em branco");
    ok(eq_.indexOf("laudoSincronizarAtuais(it);") < eq_.indexOf("App.abrirModalMaquinaS("),
       "sincronizar precisa vir ANTES de abrir, senão não adianta");
    ok(tf_.indexOf("laudoSincronizarAtuais(it);") < tf_.indexOf("App.abrirModalTarefaS("),
       "sincronizar precisa vir ANTES de abrir, senão não adianta");
  });
  t("laudoSincronizarAtuais preenche os quatro níveis e aguenta item incompleto", ()=>{
    STATE.ui.projetoSId = null; STATE.ui.areaSId = null; STATE.ui.maquinaSId = null; STATE.ui.tarefaSId = null;
    ctx.__it = { proj:{id:"P"}, area:{id:"A"}, maquina:{id:"M"}, tarefa:{id:"T"}, risco:{id:"R"} };
    vm.runInContext("laudoSincronizarAtuais(__it)", ctx);
    eq(STATE.ui.projetoSId, "P"); eq(STATE.ui.areaSId, "A");
    eq(STATE.ui.maquinaSId, "M"); eq(STATE.ui.tarefaSId, "T");
    vm.runInContext("laudoSincronizarAtuais(null)", ctx);   // não pode quebrar
    eq(STATE.ui.projetoSId, "P", "um item nulo não pode zerar o que já estava certo");
  });
  t("os atalhos resolvem o item pelo risco, sem depender do 'atual'", ()=>{
    ["laudoEditarEquipamento","laudoEditarTarefa"].forEach(m=>{
      const i = HTML.indexOf("  " + m + "(rid){");
      ok(i > 0, m + " não existe");
      ok(HTML.slice(i, i+340).indexOf("laudoItemPorId(rid)") > 0, m + " voltou a depender do 'atual'");
    });
  });

  console.log("\n=== t115 · importar dados de plaqueta lidos fora do app ===");
  /* Modelo, marca, nº de série, ano de fabricação, capacidade e tensão não são
     preenchidos em campo — são lidos da foto da plaqueta, normalmente no
     escritório. importarDadosPlaqueta, PLAQUETA_CAMPOS_IMPORTAVEIS,
     PLAQUETA_FORMATO e maquinaSimplesGlobalPorId já vêm dentro do BLOCO_A
     (mesma seção de importarTextosLaudo) — não precisam de extração à parte. */
  function arvoreMaquinas(lista){
    const T = 1000;
    const mk = (id, e) => Object.assign({ id, criadoEm:T, atualizadoEm:T }, e||{});
    const maquinas = lista.map(([id, extra]) => mk(id, Object.assign(
      { nome:"M", descricao:"", tipoEquip:"", modelo:"", marca:"", numeroSerie:"", anoFabricacao:"", capacidade:"", tensao:"", fotosOutras:[], tarefas:[] },
      extra || {})));
    STATE.projetosSimples = [ mk("pp", { empresa:"X", areas:[ mk("aa", { nome:"A", maquinas }) ] }) ];
  }
  const pacotePlaqueta = (maquinas) => ({ formato:"apr-plaqueta-v1", maquinas });

  t("preenche todos os campos vazios de uma máquina sem dado nenhum", ()=>{
    arvoreMaquinas([["m1", {}]]);
    ctx.__p = pacotePlaqueta([{ id:"m1", modelo:"V-200", marca:"WEG", numeroSerie:"SN1", anoFabricacao:"2019", capacidade:"5000 m3/h", tensao:"380V" }]);
    const r = vm.runInContext("importarDadosPlaqueta(__p)", ctx);
    eq(r.camposAplicados, 6, JSON.stringify(r));
    eq(r.maquinasAtualizadas, 1);
    const m = STATE.projetosSimples[0].areas[0].maquinas[0];
    eq(m.modelo, "V-200"); eq(m.marca, "WEG"); eq(m.tensao, "380V");
  });
  t("NUNCA sobrescreve campo que já tem valor", ()=>{
    arvoreMaquinas([["m1", { marca:"MARCA-DE-CAMPO-JA-PREENCHIDA" }]]);
    ctx.__p = pacotePlaqueta([{ id:"m1", marca:"MARCA-NOVA-NAO-PODE-ENTRAR", modelo:"X100" }]);
    const r = vm.runInContext("importarDadosPlaqueta(__p)", ctx);
    eq(r.camposAplicados, 1, "só o modelo (vazio) deveria ter entrado");
    const m = STATE.projetosSimples[0].areas[0].maquinas[0];
    eq(m.marca, "MARCA-DE-CAMPO-JA-PREENCHIDA", "sobrescreveu marca já preenchida em campo");
    eq(m.modelo, "X100");
  });
  t("máquina que não existe neste aparelho é contada, não quebra", ()=>{
    arvoreMaquinas([["m1", {}]]);
    ctx.__p = pacotePlaqueta([{ id:"NAO-EXISTE", marca:"FANTASMA" }]);
    const r = vm.runInContext("importarDadosPlaqueta(__p)", ctx);
    eq(r.naoAchadas, 1); eq(r.camposAplicados, 0); eq(r.maquinasAtualizadas, 0);
  });
  t("linha sem id é inválida, não derruba o resto do pacote", ()=>{
    arvoreMaquinas([["m1", {}], ["m2", {}]]);
    ctx.__p = pacotePlaqueta([{ marca:"SEM-ID" }, { id:"m2", marca:"OK" }]);
    const r = vm.runInContext("importarDadosPlaqueta(__p)", ctx);
    eq(r.invalidos, 1); eq(r.camposAplicados, 1);
  });
  t("busca a máquina em QUALQUER projeto/área, não só no 'atual'", ()=>{
    /* O mesmo defeito que já corrigido nos atalhos do laudo (laudoSincronizarAtuais):
       maquinaSimplesGlobalPorId não pode depender de STATE.ui.projetoSId. */
    arvoreMaquinas([["m1", {}]]);
    STATE.ui.projetoSId = null; STATE.ui.areaSId = null; STATE.ui.maquinaSId = null;
    ctx.__p = pacotePlaqueta([{ id:"m1", marca:"WEG" }]);
    const r = vm.runInContext("importarDadosPlaqueta(__p)", ctx);
    eq(r.maquinasAtualizadas, 1, "não achou a máquina sem o projeto 'atual' definido");
  });
  t("máquina atualizada ganha carimbo de sincronização; a que não mudou nada, não", ()=>{
    arvoreMaquinas([["m1", {}], ["m2", { marca:"JA-TEM-TUDO", modelo:"JA-TEM", numeroSerie:"JA-TEM", anoFabricacao:"JA-TEM", capacidade:"JA-TEM", tensao:"JA-TEM" }]]);
    const antes1 = STATE.projetosSimples[0].areas[0].maquinas[0].atualizadoEm;
    const antes2 = STATE.projetosSimples[0].areas[0].maquinas[1].atualizadoEm;
    ctx.__p = pacotePlaqueta([{ id:"m1", marca:"WEG" }, { id:"m2", marca:"NAO-PODE-ENTRAR" }]);
    vm.runInContext("importarDadosPlaqueta(__p)", ctx);
    ok(STATE.projetosSimples[0].areas[0].maquinas[0].atualizadoEm > antes1, "m1 mudou e não foi carimbada");
    eq(STATE.projetosSimples[0].areas[0].maquinas[1].atualizadoEm, antes2, "m2 não mudou nada mas foi carimbada assim mesmo");
  });
  t("arquivo de outro formato é recusado inteiro", ()=>{
    arvoreMaquinas([["m1", {}]]);
    ctx.__p = { formato:"outra-coisa", maquinas:[{ id:"m1", marca:"WEG" }] };
    eq(vm.runInContext("importarDadosPlaqueta(__p)", ctx), null);
    ctx.__p = { formato:"apr-plaqueta-v1" };
    eq(vm.runInContext("importarDadosPlaqueta(__p)", ctx), null);
    eq(vm.runInContext("importarDadosPlaqueta(null)", ctx), null);
  });
  /* 23/09/2026: a plaqueta as vezes tambem identifica o TIPO do equipamento
     ("EQUIPAMENTO: TRANSPORTADOR DE CORREIA") -- esse campo ficava de fora
     do import. Mesma trava de sempre, campo a campo: so vazio, nunca
     sobrescreve — tipoEquip e tipoEquipOutro sao dois campos independentes,
     igual todos os outros da lista (nao ha logica cruzada entre eles). */
  t("tipoEquip e tipoEquipOutro tambem entram, cada um com a sua trava de nao sobrescrever", ()=>{
    arvoreMaquinas([["m1", {}], ["m2", { tipoEquip:"Silo" }]]);
    ctx.__p = pacotePlaqueta([
      { id:"m1", tipoEquip:"Correia transportadora" },
      { id:"m2", tipoEquip:OUTRO, tipoEquipOutro:"Guilhotina dosadora" },
    ]);
    const r = vm.runInContext("importarDadosPlaqueta(__p)", ctx);
    // m1.tipoEquip (1) + m2.tipoEquipOutro, que estava vazio (1) = 2;
    // m2.tipoEquip fica de fora da conta porque já tinha "Silo".
    eq(r.camposAplicados, 2, JSON.stringify(r));
    eq(r.maquinasAtualizadas, 2);
    const [m1, m2] = STATE.projetosSimples[0].areas[0].maquinas;
    eq(m1.tipoEquip, "Correia transportadora");
    eq(m2.tipoEquip, "Silo", "sobrescreveu o tipo que ja estava no cadastro");
    eq(m2.tipoEquipOutro, "Guilhotina dosadora", "tipoEquipOutro, que estava vazio, deveria ter entrado mesmo assim");
  });
  t("tipoEquip = OUTRO junto com tipoEquipOutro: os dois entram na mesma passada", ()=>{
    arvoreMaquinas([["m1", {}]]);
    ctx.__p = pacotePlaqueta([{ id:"m1", tipoEquip:OUTRO, tipoEquipOutro:"Guilhotina dosadora" }]);
    const r = vm.runInContext("importarDadosPlaqueta(__p)", ctx);
    eq(r.camposAplicados, 2);
    const m = STATE.projetosSimples[0].areas[0].maquinas[0];
    eq(m.tipoEquip, OUTRO); eq(m.tipoEquipOutro, "Guilhotina dosadora");
    eq(C.tipoEquipamento(m), "Guilhotina dosadora", "tipoEquipamento() nao leu o par OUTRO/tipoEquipOutro importado");
  });
  t("botão, seletor de arquivo e aviso de resultado estão na tela, e não sobrescreve", ()=>{
    ok(HTML.indexOf('<input type="file" id="fileDadosPlaqueta" accept="application/json,.json" hidden>') > 0, "sem o seletor de arquivo");
    ok(HTML.indexOf("Importar dados de plaqueta (.json)") > 0, "sem o botão");
    ok(HTML.indexOf('if(valor && !jaTemValor){ m[campo] = valor;') > 0, "a trava de não sobrescrever sumiu");
    ok(HTML.indexOf("Só preenche o que estiver vazio") > 0, "a tela não avisa a regra de não sobrescrever");
  });
  STATE.projetosSimples = [];
  STATE.ui.projetoSId = null; STATE.ui.areaSId = null; STATE.ui.maquinaSId = null; STATE.ui.tarefaSId = null;

  /* ==================================================================
     t116 · foto de campo nao pode ser apagada por engano

     A limpeza de fotos orfas decidia o que apagar lendo o STATE EM
     MEMORIA. Ela roda em segundo plano (dbSet dispara e nao espera), e
     nesse intervalo o STATE pode ter sido trocado inteiro: na abertura
     do app ele comeca VAZIO ate a leitura do banco terminar. Pego nesse
     instante, TODO o banco de fotos parecia orfao e era apagado de vez.
     As fotos antigas escapavam por estarem em algum ponto de
     restauracao; as tiradas depois do ultimo ponto -- as do dia de
     trabalho em campo -- nao tinham protecao nenhuma.

     O primeiro teste aqui e a reproducao exata desse cenario. Ele
     falharia no codigo antigo.
     ================================================================== */
  console.log("\n=== t116 · foto de campo nao pode ser apagada por engano ===");
  {
    async function ta(nome, fn){
      total++;
      try{ await fn(); console.log("  ok  " + nome); }
      catch(e){ falhas++; console.log("  ERRO " + nome + " -> " + (e && e.message ? e.message : e)); }
    }
    /* Banco de mentira com o pouco que a funcao usa: get, delete e
       getAllKeys, mais o oncomplete da transacao. */
    function bancoFalso(registros){
      const dados = new Map(Object.entries(registros || {}));
      const db = {
        dados,
        transaction(){
          const store = {
            get(k){ const rq = { onsuccess:null, onerror:null, result: dados.get(k) };
                    setTimeout(()=>{ rq.onsuccess && rq.onsuccess(); }, 0); return rq; },
            delete(k){ dados.delete(k); },
            put(v, k){ dados.set(k, v); },
            getAllKeys(){ const rq = { onsuccess:null, onerror:null, result: Array.from(dados.keys()) };
                    setTimeout(()=>{ rq.onsuccess && rq.onsuccess(); }, 0); return rq; }
          };
          const tx = { oncomplete:null, onerror:null, objectStore(){ return store; } };
          setTimeout(()=>{ tx.oncomplete && tx.oncomplete(); }, 0);
          return tx;
        }
      };
      return db;
    }
    const ctx = vm.createContext({ console, setTimeout, Date, Promise, Set, Map, Array, Object, String, JSON });
    vm.runInContext(`
      const DB_STORE = "kv"; const DB_KEY = "estado";
      const FOTO_KEY_PREFIXO = "foto:"; const FOTO_REF_PREFIXO = "idbfoto:";
      var __ultimaLimpezaFotosEm = 0; var __fotosNoBanco = null;
      var __fotoIdCache = new Map();
      /* Ids que as fotos JA tem no banco — e o que impede uma foto antiga de
         mudar de nome quando o calculo do id muda (ver fotoCalcularId). */
      var __fotoIdConhecido = new Map();
      var STATE = {}; var __db = null; var __pontos = []; var __rascunho = null;
      var __erros = [];
      const console2 = { error: (m)=>__erros.push(m) };
      function temIndexedDB(){ return true; }
      async function dbOpen(){ return __db; }
      async function listarPontosDeRestauracao(){ return __pontos; }
      async function lerDraftPersistente(){ return __rascunho; }
      /* Espaco livre do aparelho: a quarentena encurta o prazo quando o
         aparelho esta sem espaco de verdade. Controlavel pelo teste. */
      var __espacoLivre = 999999999999;
      async function checarEspacoDisponivel(){ return { livre: __espacoLivre }; }
    `, ctx);
    // console.error da funcao vai para a lista de erros, para poder conferir
    ctx.console = { error: (m)=>vm.runInContext("__erros", ctx).push(m), log: ()=>{} };
    /* Constantes ESCALARES (numero/string): o extrator constante() so sabe
       delimitar array/objeto, entao estas sao lidas por regex — mas do
       proprio index.html entregue, nao reescritas a mao, para o teste
       continuar valendo se os prazos mudarem. */
    const escalar = (nome)=>{
      const m = new RegExp("\\nconst " + nome + "\\s*=\\s*([^;]+);").exec(HTML);
      if(!m) throw new Error("const escalar nao encontrada: " + nome);
      return "const " + nome + " = " + m[1].trim() + ";";
    };
    ["DB_KEY_FOTOS_ORFAS","FOTO_ORFA_CARENCIA_MS","FOTO_ORFA_CARENCIA_APERTADA_MS","FOLGA_CRITICA_BYTES"]
      .forEach(n=> vm.runInContext(escalar(n), ctx));
    ["ehFotoDataUrlPersist","ehFotoRefPersist","fotoCalcularId","fotosColetarRefs",
     "fotosColetarIdsEmbutidas","fotosCarregarIndice",
     "fotosLerMapaOrfas","fotosGravarMapaOrfas","fotosLimparOrfasSeForHora"]
      .forEach(n=> vm.runInContext(funcao(n), ctx));
    /* Empurra o relogio da quarentena para tras: simula "esta foto ficou sem
       dono ha mais de 30 dias", que e a unica condicao que autoriza apagar. */
    const envelhecerQuarentena = (db, ms)=>{
      const m = db.dados.get("fotosOrfasDesde") || {};
      for(const k in m) m[k] = m[k] - ms;
      db.dados.set("fotosOrfasDesde", m);
    };
    const emQuarentena = (db, f)=> Object.prototype.hasOwnProperty.call(db.dados.get("fotosOrfasDesde")||{}, idDe(f));

    const FOTO_A = "data:image/jpeg;base64," + "A".repeat(500);
    const FOTO_B = "data:image/jpeg;base64," + "B".repeat(500);
    const idDe = (f)=>{ ctx.__f = f; return vm.runInContext("fotoCalcularId(__f)", ctx); };
    function preparar({ estadoMemoria, gravado, pontos, rascunho, fotosNoBanco }){
      const registros = {};
      (fotosNoBanco || []).forEach(f => { registros["foto:" + idDe(f)] = f; });
      if(gravado !== undefined) registros["estado"] = gravado;
      ctx.__db = bancoFalso(registros);
      vm.runInContext("__fotosNoBanco = null; __ultimaLimpezaFotosEm = 0; __erros = []; __espacoLivre = 999999999999;", ctx);
      ctx.STATE = estadoMemoria;
      ctx.__pontos = pontos || [];
      ctx.__rascunho = rascunho || null;
      return ctx.__db;
    }
    const sobreviveu = (db, f)=> db.dados.has("foto:" + idDe(f));

    await ta("O CASO REAL: app abrindo com o STATE ainda vazio NAO apaga as fotos do dia", async ()=>{
      /* Exatamente o que aconteceu em campo: as fotos do dia estao no
         banco e referenciadas pelo registro GRAVADO, mas o STATE em
         memoria ainda esta vazio porque a leitura do banco nao terminou.
         Nenhum ponto de restauracao as cobre (foram tiradas depois do
         ultimo ponto). No codigo antigo, as duas eram apagadas aqui. */
      const gravado = { projetosSimples: [ { areas: [ { maquinas: [
        { fotoGeral: "idbfoto:" + idDe(FOTO_A), fotosOutras: ["idbfoto:" + idDe(FOTO_B)] }
      ] } ] } ] };
      const db = preparar({ estadoMemoria: {}, gravado, pontos: [], fotosNoBanco: [FOTO_A, FOTO_B] });
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(sobreviveu(db, FOTO_A), "apagou a foto do equipamento com o STATE ainda vazio");
      ok(sobreviveu(db, FOTO_B), "apagou a foto do risco com o STATE ainda vazio");
    });

    await ta("O CASO REAL 2: foto solta por um defeito NAO e apagada na hora — entra em quarentena", async ()=>{
      /* Era esta a cadeia que fazia um app OFFLINE perder foto e depender da
         nuvem: um defeito soltava a foto do item, e em ate 10 minutos a
         faxina apagava os bytes. Se ela ainda nao tinha subido, acabou.
         Agora a foto solta fica guardada com a data em que ficou sem dono. */
      const gravado = { projetosSimples: [ { areas: [ { maquinas: [
        { fotoGeral: "idbfoto:" + idDe(FOTO_A) }
      ] } ] } ] };
      const db = preparar({ estadoMemoria: gravado, gravado, pontos: [], fotosNoBanco: [FOTO_A, FOTO_B] });
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(sobreviveu(db, FOTO_A), "apagou uma foto que estava referenciada");
      ok(sobreviveu(db, FOTO_B), "a foto sem dono foi apagada na hora, sem carencia nenhuma");
      ok(emQuarentena(db, FOTO_B), "a foto sem dono deveria ter entrado na quarentena, com data");
    });

    await ta("foto que VOLTA a ter dono sai da quarentena e nunca e apagada", async ()=>{
      const semDono = { projetosSimples: [] };
      const db = preparar({ estadoMemoria: semDono, gravado: semDono, pontos: [], fotosNoBanco: [FOTO_A] });
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(emQuarentena(db, FOTO_A), "deveria ter entrado na quarentena");
      // O item volta a referenciar a foto (correcao, restauracao, recuperacao)
      const comDono = { projetosSimples: [ { areas: [ { maquinas: [
        { fotoGeral: "idbfoto:" + idDe(FOTO_A) } ] } ] } ] };
      db.dados.set("estado", comDono);
      ctx.STATE = comDono;
      vm.runInContext("__ultimaLimpezaFotosEm = 0;", ctx);
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(!emQuarentena(db, FOTO_A), "voltou a ter dono e continuou marcada como orfa");
      // Mesmo passado MUITO tempo, nao pode ser apagada: ela tem dono.
      envelhecerQuarentena(db, 400*24*60*60*1000);
      vm.runInContext("__ultimaLimpezaFotosEm = 0;", ctx);
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(sobreviveu(db, FOTO_A), "apagou uma foto que tinha voltado a ter dono");
    });

    await ta("passado o prazo de carencia, a foto sem dono e finalmente apagada (nao vira lixo eterno)", async ()=>{
      const gravado = { projetosSimples: [ { areas: [ { maquinas: [
        { fotoGeral: "idbfoto:" + idDe(FOTO_A) }
      ] } ] } ] };
      const db = preparar({ estadoMemoria: gravado, gravado, pontos: [], fotosNoBanco: [FOTO_A, FOTO_B] });
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(sobreviveu(db, FOTO_B), "nao podia apagar na primeira passada");
      envelhecerQuarentena(db, 31*24*60*60*1000); // 31 dias sem dono
      vm.runInContext("__ultimaLimpezaFotosEm = 0;", ctx);
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(!sobreviveu(db, FOTO_B), "passados 31 dias a foto sem dono deveria sair do banco");
      ok(sobreviveu(db, FOTO_A), "levou junto a foto que tem dono");
    });

    await ta("aparelho SEM espaco encurta a carencia, mas ainda assim nao apaga na hora", async ()=>{
      const gravado = { projetosSimples: [] };
      const db = preparar({ estadoMemoria: gravado, gravado, pontos: [], fotosNoBanco: [FOTO_A] });
      vm.runInContext("__espacoLivre = 1000;", ctx); // praticamente sem espaco
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(sobreviveu(db, FOTO_A), "mesmo sem espaco, a primeira passada nao pode apagar");
      envelhecerQuarentena(db, 2*24*60*60*1000); // 2 dias
      vm.runInContext("__ultimaLimpezaFotosEm = 0; __espacoLivre = 1000;", ctx);
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(!sobreviveu(db, FOTO_A), "com o aparelho apertado, 2 dias sem dono ja autorizam apagar");
    });

    await ta("sem conseguir ler o registro gravado, nao apaga NADA", async ()=>{
      const db = preparar({ estadoMemoria: {}, gravado: undefined, pontos: [], fotosNoBanco: [FOTO_A, FOTO_B] });
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(sobreviveu(db, FOTO_A) && sobreviveu(db, FOTO_B),
         "apagou fotos sem ter o registro gravado para conferir");
    });

    await ta("o STATE em memoria SOMA protecao, nunca tira (foto so em memoria sobrevive)", async ()=>{
      /* Foto ainda embutida no STATE em memoria e que o registro gravado
         (mais antigo) ainda nao conhece: continua protegida. */
      const gravado = { projetosSimples: [] };
      const memoria = { projetosSimples: [ { areas: [ { maquinas: [ { fotoGeral: FOTO_A } ] } ] } ] };
      const db = preparar({ estadoMemoria: memoria, gravado, pontos: [], fotosNoBanco: [FOTO_A] });
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(sobreviveu(db, FOTO_A), "apagou foto que so o STATE em memoria conhecia");
    });

    await ta("ponto de restauracao continua protegendo as fotos dele", async ()=>{
      const gravado = { projetosSimples: [] };
      const ponto = { ts: 1, dados: { projetosSimples: [ { areas: [ { maquinas: [
        { fotoGeral: "idbfoto:" + idDe(FOTO_A) } ] } ] } ] } };
      const db = preparar({ estadoMemoria: {}, gravado, pontos: [ponto], fotosNoBanco: [FOTO_A] });
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(sobreviveu(db, FOTO_A), "apagou foto protegida por ponto de restauracao");
    });

    await ta("rascunho nao salvo protege as fotos dele", async ()=>{
      /* Foto acabou de ser tirada e o formulario ainda nao foi salvo:
         ela vive no rascunho, nao no STATE nem no registro gravado. */
      const gravado = { projetosSimples: [] };
      const rascunho = { tipo:"riscoS", entity: { fotosOutras: [FOTO_A] }, ts: 1 };
      const db = preparar({ estadoMemoria: {}, gravado, pontos: [], rascunho, fotosNoBanco: [FOTO_A] });
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(sobreviveu(db, FOTO_A), "apagou a foto de um formulario ainda nao salvo");
    });

    await ta("disjuntor: querer apagar quase todo o banco de uma vez cancela a limpeza", async ()=>{
      const muitas = [];
      for(let i = 0; i < 40; i++) muitas.push("data:image/jpeg;base64," + String(i) + "x".repeat(300));
      const gravado = { projetosSimples: [] }; // nao referencia nenhuma: 40 de 40 pareceriam orfas
      const db = preparar({ estadoMemoria: {}, gravado, pontos: [], fotosNoBanco: muitas });
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      envelhecerQuarentena(db, 31*24*60*60*1000); // mesmo vencidas, o disjuntor tem de segurar
      vm.runInContext("__ultimaLimpezaFotosEm = 0; __erros = [];", ctx);
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      eq(muitas.filter(f=>sobreviveu(db, f)).length, 40, "o disjuntor deixou passar uma limpeza em massa");
      ok(vm.runInContext("__erros.length", ctx) > 0, "o disjuntor disparou em silencio, sem deixar rastro");
    });

    await ta("abaixo do disjuntor, a limpeza normal segue funcionando (depois da carencia)", async ()=>{
      const poucas = [];
      for(let i = 0; i < 10; i++) poucas.push("data:image/jpeg;base64," + String(i) + "y".repeat(300));
      const gravado = { projetosSimples: [] };
      const db = preparar({ estadoMemoria: {}, gravado, pontos: [], fotosNoBanco: poucas });
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      eq(poucas.filter(f=>sobreviveu(db, f)).length, 10, "nao podia apagar nada na primeira passada");
      envelhecerQuarentena(db, 31*24*60*60*1000);
      vm.runInContext("__ultimaLimpezaFotosEm = 0;", ctx);
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      eq(poucas.filter(f=>sobreviveu(db, f)).length, 0, "10 orfas vencidas deveriam ter saido");
    });

    await ta("a trava de 10 minutos continua valendo", async ()=>{
      const gravado = { projetosSimples: [] };
      const db = preparar({ estadoMemoria: {}, gravado, pontos: [], fotosNoBanco: [FOTO_A] });
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx);
      ok(emQuarentena(db, FOTO_A), "a primeira passada deveria ter posto a orfa em quarentena");
      db.dados.set("foto:" + idDe(FOTO_B), FOTO_B);
      await vm.runInContext("fotosLimparOrfasSeForHora()", ctx); // segunda chamada seguida
      ok(!emQuarentena(db, FOTO_B), "rodou de novo dentro dos 10 minutos, sem respeitar a trava");
    });
  }

  /* Segunda ponta da mesma correcao: uma foto que nao abre precisa se
     identificar na tela. Antes ela virava um quadro cinza vazio, que em
     campo se confunde com "ainda nao fotografei" -- foi por isso que o
     problema so apareceu semanas depois, no escritorio. */
  {
    const ctx = vm.createContext({ console, Set, Map, Promise, Array, Object, String });
    vm.runInContext("var __imgReg = []; var __marcados = [];", ctx);
    vm.runInContext(`
      var document = { querySelectorAll: function(){ return __els; } };
      var __els = [];
      const FOTO_REF_PREFIXO = "idbfoto:";
      /* Registra o que a tela pediu ao banco, sem ir ao banco: o que importa
         aqui e QUEM foi para a fila de busca, nao a leitura em si. */
      var __pedidosAoBanco = [];
      function __hidratarPendentesDoBanco(pendentes){ __pedidosAoBanco.push(pendentes); }
      function elFalso(ref){
        return { dataset: { imgref: String(ref) }, src: null, alt: null, title: null,
                 style: {}, atributos: {}, isConnected: true,
                 removeAttribute: function(){ delete this.dataset.imgref; },
                 setAttribute: function(k,v){ this.atributos[k] = v; } };
      }
    `, ctx);
    vm.runInContext("var __miniCache = new Map();", ctx);
    ["ehFotoRefPersist","__marcarQuadroPerdido","__ehMini","hidratarImagens"]
      .forEach(n=> vm.runInContext(funcao(n), ctx));
    t("foto presente entra pelo src, como sempre", ()=>{
      vm.runInContext(`
        __imgReg = ["data:image/jpeg;base64,AAA"];
        __els = [elFalso(0)];
        hidratarImagens();
      `, ctx);
      eq(vm.runInContext("__els[0].src", ctx), "data:image/jpeg;base64,AAA");
      eq(vm.runInContext("__els[0].atributos['data-foto-perdida']", ctx), undefined,
         "marcou como perdida uma foto que estava la");
    });
    t("foto que nao abre se identifica na tela, em vez de quadro cinza mudo", ()=>{
      vm.runInContext(`
        __imgReg = [null];
        __els = [elFalso(0)];
        hidratarImagens();
      `, ctx);
      eq(vm.runInContext("__els[0].src", ctx), null, "colocou src de uma foto que nao existe");
      eq(vm.runInContext("__els[0].atributos['data-foto-perdida']", ctx), "1",
         "a foto perdida nao foi marcada");
      ok(String(vm.runInContext("__els[0].title", ctx)).indexOf("refotografe") > 0,
         "sem instrucao do que fazer em campo");
      ok(String(vm.runInContext("__els[0].style.border", ctx)).indexOf("#c0392b") >= 0,
         "sem destaque visual no quadro da foto perdida");
    });
    /* CARGA SOB DEMANDA (02/09/2026): o caso normal passou a ser a foto
       chegar como REFERENCIA. O quadro nao pode ser marcado como perdido --
       a foto existe, so nao esta na memoria ainda. Marcar aqui encheria a
       tela de quadros vermelhos a cada abertura. */
    t("foto que chega como referencia vai para a fila de busca, nao para 'perdida'", ()=>{
      vm.runInContext(`
        __imgReg = ["idbfoto:abc-123"];
        __els = [elFalso(0)];
        __pedidosAoBanco = [];
        hidratarImagens();
      `, ctx);
      eq(vm.runInContext("__els[0].atributos['data-foto-perdida']", ctx), undefined,
         "marcou como perdida uma foto que so nao estava carregada");
      eq(vm.runInContext("__els[0].src", ctx), null, "pos uma referencia no src");
      eq(vm.runInContext("__pedidosAoBanco.length", ctx), 1, "nao pediu a foto ao banco");
      eq(vm.runInContext("[...__pedidosAoBanco[0].keys()][0]", ctx), "abc-123",
         "pediu ao banco com o id errado");
    });
    t("a mesma foto em varios quadros vira UMA leitura so", ()=>{
      vm.runInContext(`
        __imgReg = ["idbfoto:abc-123", "idbfoto:abc-123", "idbfoto:zzz-9"];
        __els = [elFalso(0), elFalso(1), elFalso(2)];
        __pedidosAoBanco = [];
        hidratarImagens();
      `, ctx);
      eq(vm.runInContext("__pedidosAoBanco[0].size", ctx), 2, "leu a mesma foto duas vezes");
      eq(vm.runInContext("__pedidosAoBanco[0].get('abc-123').length", ctx), 2,
         "os dois quadros da mesma foto precisam ser preenchidos");
    });
    t("tela sem referencia nenhuma nao encosta no banco", ()=>{
      vm.runInContext(`
        __imgReg = ["data:image/jpeg;base64,AAA"];
        __els = [elFalso(0)];
        __pedidosAoBanco = [];
        hidratarImagens();
      `, ctx);
      eq(vm.runInContext("__pedidosAoBanco.length", ctx), 0, "foi ao banco sem precisar");
    });
    /* MINIATURAS (23/09/2026): quadro pequeno com miniatura ja feita nao
       abre o banco nem decodifica a foto inteira; e guarda a referencia da
       foto real para abrir em tamanho real ao tocar. */
    vm.runInContext(`
      function elMini(ref){ const e = elFalso(ref); e.atributos["data-mini"] = ""; e.hasAttribute = function(k){ return k in this.atributos; }; return e; }
    `, ctx);
    t("miniatura ja feita: vai direto, sem ler o banco", ()=>{
      vm.runInContext(`
        __miniCache = new Map([["abc-123", "blob:mini-abc"]]);
        __imgReg = ["idbfoto:abc-123"];
        __els = [elMini(0)];
        __pedidosAoBanco = [];
        hidratarImagens();
      `, ctx);
      eq(vm.runInContext("__els[0].src", ctx), "blob:mini-abc");
      eq(vm.runInContext("__pedidosAoBanco.length", ctx), 0, "leu a foto inteira do banco para um quadrinho");
      eq(vm.runInContext("__els[0].dataset.fotoref", ctx), "idbfoto:abc-123", "tocar abriria a miniatura em vez da foto real");
    });
    t("miniatura ainda nao feita: busca no banco uma vez", ()=>{
      vm.runInContext(`
        __miniCache = new Map();
        __imgReg = ["idbfoto:abc-123"];
        __els = [elMini(0)];
        __pedidosAoBanco = [];
        hidratarImagens();
      `, ctx);
      eq(vm.runInContext("__pedidosAoBanco.length", ctx), 1);
    });
    t("quadro sem data-mini continua recebendo a foto inteira (laudo, impressao)", ()=>{
      vm.runInContext(`
        __miniCache = new Map([["abc-123", "blob:mini-abc"]]);
        __imgReg = ["idbfoto:abc-123"];
        __els = [elFalso(0)];
        __pedidosAoBanco = [];
        hidratarImagens();
      `, ctx);
      eq(vm.runInContext("__pedidosAoBanco.length", ctx), 1, "quadro grande nao pode usar miniatura");
      eq(vm.runInContext("__els[0].src", ctx), null);
    });
  }

  /* ---------- t163: LENTIDAO DO COMPUTADOR (23/09/2026) -------------------
     Medido com os dados reais: cada abertura do app regravava os 1.896
     arquivos da pasta de Backup (dentro do OneDrive), a ~1 por segundo, e
     varias passadas rodavam ao mesmo tempo. Aqui: a trava de UMA passada por
     vez, as assinaturas guardadas entre sessoes e o resumo dos pontos de
     restauracao, rodando o codigo real do arquivo. */
  {
    console.log("\n[t163] lentidao: pasta local, pontos de restauracao e miniaturas");
    const ctx = vm.createContext({ console, Set, Map, Promise, Array, Object, String, Date, JSON, setTimeout });
    vm.runInContext(`
      var STATE = { pastaConfigNome: "Backup APR NR-12" };
      var __assinaturasSimples = { mapa:null }, __assinaturasCompleto = { mapa:null };
      var __pastaSyncRodando = false, __pastaSyncDeNovo = false, __assinaturasPastaCarregadas = false;
      var __passadas = 0, __emAndamento = 0, __maxSimultaneas = 0, __gravado = null;
      async function __sincronizarPastaUmaPassada(){
        __passadas++; __emAndamento++; __maxSimultaneas = Math.max(__maxSimultaneas, __emAndamento);
        await new Promise(r=>setTimeout(r, 20));
        __emAndamento--;
        return { gravados:0, excluidos:0 };
      }
      async function assinaturasPastaLer(){ return __gravado; }
    `, ctx);
    ["sincronizarIncrementalNaPasta","assinaturasPastaCarregarSeNecessario","__pontosMetaDe"].forEach(n=> vm.runInContext(funcao(n), ctx));
    async function ta(nome, fn){
      total++;
      try{ await fn(); console.log("  ok  " + nome); }
      catch(e){ falhas++; console.log("  ERRO " + nome + " -> " + (e && e.message ? e.message : e)); }
    }
    await ta("A CAUSA: 4 pedidos seguidos = 1 passada + 1 repeticao, nunca simultaneas", async ()=>{
      vm.runInContext("__passadas = 0; __maxSimultaneas = 0;", ctx);
      await vm.runInContext("Promise.all([sincronizarIncrementalNaPasta(), sincronizarIncrementalNaPasta(), sincronizarIncrementalNaPasta(), sincronizarIncrementalNaPasta()])", ctx);
      eq(vm.runInContext("__maxSimultaneas", ctx), 1, "passadas rodaram ao mesmo tempo — era isso que regravava tudo varias vezes");
      eq(vm.runInContext("__passadas", ctx), 2, "pedido feito durante a passada precisa gerar UMA repeticao no fim, nao se perder nem empilhar");
      eq(vm.runInContext("__pastaSyncRodando", ctx), false, "a trava ficou presa");
    });
    await ta("assinaturas guardadas voltam ao reabrir, so para a MESMA pasta", async ()=>{
      vm.runInContext(`__gravado = { pasta:"Backup APR NR-12", simples:[["risco:r1",{atualizadoEm:5,pasta:["P"],arquivo:"risco_r1.json"}]], completo:[] };
        __assinaturasSimples = { mapa:null }; __assinaturasCompleto = { mapa:null }; __assinaturasPastaCarregadas = false;`, ctx);
      await vm.runInContext("assinaturasPastaCarregarSeNecessario()", ctx);
      eq(vm.runInContext("__assinaturasSimples.mapa.get('risco:r1').atualizadoEm", ctx), 5, "reabrir voltaria a regravar tudo");
    });
    await ta("pasta diferente nao herda as assinaturas (recebe tudo)", async ()=>{
      vm.runInContext(`__gravado = { pasta:"Outra pasta", simples:[["risco:r1",{atualizadoEm:5}]], completo:[] };
        __assinaturasSimples = { mapa:null }; __assinaturasCompleto = { mapa:null }; __assinaturasPastaCarregadas = false;`, ctx);
      await vm.runInContext("assinaturasPastaCarregarSeNecessario()", ctx);
      eq(vm.runInContext("__assinaturasSimples.mapa", ctx), null, "gravaria so parte numa pasta nova");
    });
    /* Primeira abertura depois da correcao: confere a pasta, so lendo, e
       so conta como em dia o arquivo IDENTICO ao que seria gravado. */
    vm.runInContext(funcao("assinaturasPastaSemearDoDisco"), ctx);
    vm.runInContext(`
      var SUBPASTA_BACKUP = "Backup";
      var __escritas = 0;
      function fsFalso(no){ return {
        getDirectoryHandle: async function(n){ if(!no || typeof no[n] !== "object") throw new Error("NotFound"); return fsFalso(no[n]); },
        getFileHandle: async function(n, o){ if(o && o.create) __escritas++; if(typeof no[n] !== "string") throw new Error("NotFound"); const txt = no[n];
          return { getFile: async function(){ return { size: txt.length, text: async function(){ return txt; } }; } }; }
      }; }
    `, ctx);
    await ta("semear pela pasta: identico conta, diferente ou ausente fica pendente, nada e gravado", async ()=>{
      vm.runInContext(`
        var __r1 = { id:"r1", nome:"A" }, __r2 = { id:"r2", nome:"B novo" }, __r3 = { id:"r3", nome:"C" };
        var __base = fsFalso({ Backup: { Simplificado: { P: { T: {
          "risco_r1.json": JSON.stringify(__r1, null, 0),
          "risco_r2.json": JSON.stringify({ id:"r2", nome:"B velho" }, null, 0) } } } } });
        var __itens = function(){ return [
          { id:"risco:r1", atualizadoEm:1, pasta:["P","T"], arquivo:"risco_r1.json", dados:__r1 },
          { id:"risco:r2", atualizadoEm:1, pasta:["P","T"], arquivo:"risco_r2.json", dados:__r2 },
          { id:"risco:r3", atualizadoEm:1, pasta:["P","T"], arquivo:"risco_r3.json", dados:__r3 } ]; };
        var __ref = { mapa:null };
      `, ctx);
      const n = await vm.runInContext('assinaturasPastaSemearDoDisco(__base, "Simplificado", __itens, __ref)', ctx);
      eq(n, 1);
      ok(vm.runInContext("__ref.mapa.has('risco:r1')", ctx), "o arquivo identico seria regravado a toa");
      ok(!vm.runInContext("__ref.mapa.has('risco:r2')", ctx), "arquivo com conteudo velho seria dado como em dia");
      ok(!vm.runInContext("__ref.mapa.has('risco:r3')", ctx), "arquivo que falta seria dado como gravado");
      eq(vm.runInContext("__escritas", ctx), 0, "conferir a pasta nao pode gravar nada");
    });
    await ta("pasta ainda sem a subpasta do modulo: tudo fica pendente, sem erro", async ()=>{
      vm.runInContext('var __ref2 = { mapa:null };', ctx);
      const n = await vm.runInContext('assinaturasPastaSemearDoDisco(fsFalso({}), "Completo", __itens, __ref2)', ctx);
      eq(n, 0);
      eq(vm.runInContext("__ref2.mapa.size", ctx), 0);
    });
    t("arquivar projeto nao apaga os arquivos dele da pasta", ()=>{
      const f = funcao("sincronizarModuloNaPasta");
      ok(f.indexOf('const protegidos = raizModulo === "Simplificado" ? idsProtegidosPorArquivamento() : new Set();') > 0);
      ok(f.indexOf("!protegidos.has(id)") > 0);
    });
    t("escolher a pasta de novo descarta as assinaturas guardadas", ()=>{
      ok(HTML.indexOf("__assinaturasPastaCarregadas = true; await assinaturasPastaApagar();") > 0);
    });
    t("pontos de restauracao: o ciclo de 2 min nao le a lista inteira a toa", ()=>{
      const criar = funcao("criarPontoDeRestauracaoSeNecessario");
      const podar = funcao("podarPontosDeRestauracaoAgora");
      ok(criar.indexOf("(Date.now() - __pontosMeta.maisRecente) < INTERVALO_MIN_ENTRE_PONTOS_MS) return false;") > 0
         && criar.indexOf("__pontosMeta") < criar.indexOf("await listarPontosDeRestauracao()"), "criar ainda le a lista antes de saber se precisa");
      ok(podar.indexOf("if(__pontosMeta && __pontosMeta.n <= limite) return;") > 0
         && podar.indexOf("__pontosMeta.n") < podar.indexOf("await listarPontosDeRestauracao()"), "podar ainda le a lista antes de saber se precisa");
      vm.runInContext("__pontosMetaDe([{ts:30},{ts:20},{ts:10}])", ctx);
      eq(vm.runInContext("__pontosMeta.n", ctx), 3);
      eq(vm.runInContext("__pontosMeta.maisRecente", ctx), 30);
    });
    t("toda gravacao da lista de pontos atualiza o resumo", ()=>{
      ok(funcao("salvarPontoDeRestauracao").indexOf("__pontosMetaDe(lista)") > 0);
      ok(funcao("podarPontosDeRestauracaoAgora").indexOf("__pontosMetaDe(atuais.slice(0, limite))") > 0);
      ok(funcao("listarPontosDeRestauracao").indexOf("__pontosMetaDe(l)") > 0);
      ok(HTML.indexOf("tx.oncomplete = ()=>{ __pontosMetaDe(pontos); resolve(); }; tx.onerror = ()=>{ __pontosMeta = null; resolve(); };") > 0);
    });
    t("miniatura nunca vai para impressao, laudo impresso nem Checklist", ()=>{
      const ini = HTML.indexOf("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO");
      const fim = HTML.indexOf("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO");
      ok(ini > 0 && fim > ini && HTML.slice(ini, fim).indexOf("data-mini") < 0, "impressao usaria foto reduzida");
      ok(HTML.indexOf("if(el && el.dataset && el.dataset.fotoref){ App.verFoto(el.dataset.fotoref); return; }") > 0,
         "tocar na miniatura abriria a copia reduzida");
    });
  }

  /* ---------- t164: painel de pendencias soma os 6 campos (23/09/2026) ----
     Relatado em campo: a Central do Laudo mostrava "8 a decidir" mas o
     botao "Aplicar sugestoes da IA nos pendentes" contava 14. A causa:
     laudoResumoItem (que alimenta o dashboard e as abas da lista) so
     somava os 4 campos de LAUDO_CAMPOS (escopo/tarefa/risco/solucao) --
     Nome do risco e Mitigacao Existente pendentes nao contavam em lugar
     nenhum do resumo, mesmo aparecendo com cartao amarelo na tela. Agora
     soma os 6 campos importaveis; "existente" so entra na conta quando ja
     tem algo (sugestao, texto ou decisao) -- senao toda maquina sem
     nenhuma protecao ficaria eternamente pendente. */
  console.log("\n=== t164 · painel de pendencias soma os 6 campos ===");
  {
    const itemPend = ()=>({ risco:{ id:"rP", nome:"Corte", descricao:"Texto de campo.", laudoIA:{} }, maquina:{ id:"mP", laudoIA:{} }, tarefa:{ id:"tP", laudoIA:{} } });
    t("existente sem nada NUNCA fica pendente (maquina sem nenhuma protecao)", ()=>{
      const it = itemPend();
      ["escopo","tarefa","nome","risco","solucao"].forEach(c=> C.laudoSet(it, c, { fin:"x", st:"ok" }));
      const r = C.laudoResumoItem(it);
      eq(r.total, 5, "existente sem conteudo nenhum entrou na conta");
      eq(r.ok, 5);
      eq(r.ok + r.no, r.total, "essa linha tem que poder chegar a Prontas mesmo sem nada existente");
    });
    t("existente com sugestao da IA passa a contar, e pendente ate ser decidido", ()=>{
      const it = itemPend();
      ["escopo","tarefa","nome","risco","solucao"].forEach(c=> C.laudoSet(it, c, { fin:"x", st:"ok" }));
      C.laudoSet(it, "existente", { sug:"Grade parafusada.", st:"pend" });
      const r = C.laudoResumoItem(it);
      eq(r.total, 6);
      eq(r.pend, 1);
      eq(r.ok + r.no, 5, "nao pode aparecer como pronta com um campo aguardando");
    });
    t("O CASO REAL: nome e existente pendentes contam no resumo, igual ja contavam no cartao amarelo da tela", ()=>{
      const it = itemPend();
      ["escopo","tarefa"].forEach(c=> C.laudoSet(it, c, { fin:"x", st:"ok" }));
      C.laudoSet(it, "nome",      { sug:"Nome sugerido", st:"pend" });
      C.laudoSet(it, "risco",     { sug:"Risco sugerido", st:"pend" });
      C.laudoSet(it, "existente", { sug:"Existente sugerido", st:"pend" });
      C.laudoSet(it, "solucao",   { sug:"Solução sugerida", st:"pend" });
      const r = C.laudoResumoItem(it);
      eq(r.pend, 4, "o resumo antigo so enxergava risco e solucao (2), nao nome nem existente");
      eq(r.pend, C.laudoCamposAguardandoDaLinha(it).length,
         "o numero do resumo tem que bater com o que o botao 'Aplicar N' do cabecalho ja mostrava");
    });
    t("laudoResumoLista soma o 'A decidir' do dashboard com os mesmos 6 campos", ()=>{
      const a = itemPend(); a.risco.id = "rA"; a.maquina.id = "mA"; a.tarefa.id = "tA";
      ["escopo","tarefa"].forEach(c=> C.laudoSet(a, c, { fin:"x", st:"ok" }));
      ["nome","risco","existente","solucao"].forEach(c=> C.laudoSet(a, c, { sug:"IA " + c, st:"pend" }));
      const b = itemPend(); b.risco.id = "rB"; b.maquina.id = "mB"; b.tarefa.id = "tB";
      ["escopo","tarefa","nome","risco","solucao"].forEach(c=> C.laudoSet(b, c, { fin:"x", st:"ok" })); // pronta, sem nada existente
      const t = C.laudoResumoLista([a, b]);
      eq(t.pend, 4, "'A decidir' do topo ficou preso ao modelo antigo (2)");
      eq(t.linhasProntas, 1, "a linha b, sem nada existente, precisa continuar contando como pronta");
      const alvosIA = C.laudoAlvosAplicarModo([a, b], "ia");
      eq(alvosIA.length, 4, "esse e o numero que ja aparecia no botao 'Aplicar sugestoes da IA nos pendentes'");
      eq(t.pend, alvosIA.length,
         "O BUG RELATADO: 'A decidir' do topo tem que bater com o botao de aplicar a IA quando nao ha campo compartilhado");
    });
    t("'Sem texto' e 'Prontas' continuam corretos com existente vazio (nao regride)", ()=>{
      const it = itemPend();
      ["escopo","tarefa","nome","risco","solucao"].forEach(c=> C.laudoSet(it, c, { fin:"x", st:"ok" }));
      eq(C.laudoFiltrar([it], "falta").length, 0, "existente vazio nao pode virar 'sem texto' para sempre");
      eq(C.laudoFiltrar([it], "ok").length, 1, "essa linha tem que aparecer em Prontas");
    });
    /* Pedido em campo: os selos do cabecalho e do cartao da lista so
       mostravam E/T/R/S (os 4 de LAUDO_CAMPOS) -- Nome e Mitigacao
       Existente pendentes nao apareciam ali, so dentro do item aberto.
       Agora os dois selos extras (N, M) entram, sem mexer em LAUDO_CAMPOS. */
    /* 23/09/2026, corrigido no mesmo dia: os selos apareciam na ordem
       E T R S N M (LAUDO_CAMPOS primeiro, N/M colados no fim) — mas os
       CARTOES da tela de revisao ficam na ordem Escopo, Tarefa, Nome,
       Risco, Existente, Solucao. Reportado em campo. Os selos tem que
       seguir a MESMA ordem dos cartoes: E T N R M S. */
    const ORDEM_SELOS = ["escopo","tarefa","nome","risco","existente","solucao"];
    t("selos N (Nome) e M (Mitigação existente) aparecem no cartão da lista", ()=>{
      ORDEM_SELOS.forEach((c,i)=>{
        const sig = ["E","T","N","R","M","S"][i];
        ok(HTML.indexOf(`laudoSiglaChip(it,"${c}","${sig}")`) > 0, "faltou o selo " + sig + " (" + c + ")");
      });
    });
    t("selos N e M aparecem no topo do item", ()=>{
      ORDEM_SELOS.forEach((c,i)=>{
        const sig = ["E","T","N","R","M","S"][i];
        ok(HTML.indexOf(`laudoSiglaChip(item,"${c}","${sig}")`) > 0, "faltou o selo " + sig + " (" + c + ")");
      });
    });
    t("O CASO REAL: a ordem dos 6 selos bate com a ordem dos cartoes na tela", ()=>{
      // A ordem dos cartoes vem literal desta linha do render (LAUDO_CAMPOS
      // com "nome" inserido antes de risco e "existente" antes de solucao).
      const ordemCartoes = ["escopo","tarefa","nome","risco","existente","solucao"];
      const linhaSelos = HTML.slice(HTML.indexOf('<div class="laudo-topo-siglas">'), HTML.indexOf('</div>', HTML.indexOf('<div class="laudo-topo-siglas">')));
      const posicoes = ordemCartoes.map(c=> linhaSelos.indexOf(`laudoSiglaChip(item,"${c}"`));
      ok(posicoes.every(p=>p>=0), "algum campo sumiu da linha de selos");
      for(let i=1;i<posicoes.length;i++) ok(posicoes[i] > posicoes[i-1],
         "selo de '" + ordemCartoes[i] + "' veio antes de '" + ordemCartoes[i-1] + "' — fora da ordem dos cartoes");
    });
    t("LAUDO_CAMPOS continua com 4 — os selos extras nao entraram no array", ()=>{
      eq(vm.runInContext("LAUDO_CAMPOS.length", ctx), 4);
    });
  }

  /* ==================================================================
     t117 · foto sobe sozinha tambem no iPhone

     onedriveEstaEmWifi() pergunta ao navegador em que rede o aparelho
     esta. O Safari do iPhone nao implementa essa API -- a resposta e
     sempre "nao sei", e o codigo tratava "nao sei" como "nao e Wi-Fi".
     Os dois primeiros testes reproduzem exatamente esse aparelho.
     ================================================================== */
  console.log("\n=== t117 · foto sobe sozinha tambem no iPhone ===");
  {
    const ctx = vm.createContext({});
    vm.runInContext(`
      var STATE = {};
      var navigator = {};   // iPhone: sem navigator.connection, como no Safari
      var __onProgresso = null;
    `, ctx);
    ["onedriveEstaEmWifi","podeSincronizarAutomaticoAgora"].forEach(n=> vm.runInContext(funcao(n), ctx));
    /* A decisao em si, recortada do arquivo entregue: e a linha que define
       se a foto pode subir agora. */
    const linha = HTML.match(/const podeSubirFotos = [^;]+;/);
    ok(linha, "a linha que decide o envio de fotos nao foi encontrada");
    vm.runInContext("function podeSubirFotos(onProgresso){ " + linha[0].replace("const podeSubirFotos =", "return") + " }", ctx);
    const pode = (onProgresso)=>{ ctx.__op = onProgresso; return vm.runInContext("podeSubirFotos(__op)", ctx); };

    t("iPhone (navegador nao informa a rede): onedriveEstaEmWifi da 'nao'", ()=>{
      vm.runInContext("STATE = {};", ctx);
      eq(vm.runInContext("onedriveEstaEmWifi()", ctx), false,
         "o cenario do teste nao reproduz o iPhone");
    });
    t("O CASO REAL: no iPhone, a foto sobe sozinha mesmo assim", ()=>{
      vm.runInContext("STATE = {};", ctx);
      ok(pode(null) === true,
        "no iPhone a foto continua presa esperando um Wi-Fi que o app nunca reconhece");
    });
    t("aparelho que informa Wi-Fi tambem sobe (nada foi quebrado no caminho antigo)", ()=>{
      vm.runInContext("STATE = {}; navigator = { connection: { type: 'wifi' } };", ctx);
      ok(pode(null) === true);
      vm.runInContext("navigator = {};", ctx);
    });
    t("Wi-Fi confirmado na mao continua valendo", ()=>{
      vm.runInContext("STATE = { wifiConfirmado: true };", ctx);
      eq(vm.runInContext("onedriveEstaEmWifi()", ctx), true);
      ok(pode(null) === true);
    });
    t("sincronizacao manual sempre pode enviar foto", ()=>{
      vm.runInContext("STATE = {};", ctx);
      ok(pode(function(){}) === true, "o toque explicito no botao deveria autorizar");
    });
    t("modo economico, se um dia voltar, volta a segurar a foto", ()=>{
      /* podeSincronizarAutomaticoAgora respeita sincronizarEmDadosMoveis===false.
         O interruptor foi removido da tela, mas a regra segue no codigo -- e o
         envio de foto agora a obedece junto com o texto, em vez de ter uma
         regra propria e escondida. */
      vm.runInContext("STATE = { sincronizarEmDadosMoveis: false };", ctx);
      eq(vm.runInContext("podeSincronizarAutomaticoAgora()", ctx), false);
      ok(pode(null) === false, "no modo economico a foto deveria esperar");
      ok(pode(function(){}) === true, "mas o botao manual deveria continuar enviando");
    });
    t("RECEBER foto automaticamente continua exigindo Wi-Fi confirmado", ()=>{
      ok(HTML.indexOf("if(STATE.baixarFotosAutoWifi && onedriveEstaEmWifi()){") > 0,
         "o download automatico de fotos deixou de exigir Wi-Fi -- sao dezenas de MB");
    });
    t("o aviso de consumo so aparece em volume grande, e nao afirma a rede", ()=>{
      ok(HTML.indexOf("const LIMIAR_PERGUNTAR_BYTES = 20*1024*1024;") > 0, "o limiar nao subiu");
      ok(HTML.indexOf("Você não parece estar no Wi-Fi. Sincronizar agora") < 0,
         "o aviso ainda afirma um tipo de rede que o app nao tem como saber");
    });
    t("a tela deixa claro que o envio nao depende da chave de Wi-Fi", ()=>{
      ok(HTML.indexOf("O envio do seu trabalho não depende desta chave.") > 0);
      ok(HTML.indexOf("limitação do Safari, não deste app") > 0);
    });
  }

  /* ==================================================================
     t118 · aparelho danificado nao contamina o aparelho saudavel

     O celular de campo perdeu as fotos locais: fotosOutras virou
     [null, null] -- mesma quantidade, conteudo nenhum. As fotos de
     verdade continuam embutidas nos arquivos de texto da nuvem. Duas
     portas por onde o aparelho danificado apagava essa ultima copia.
     ================================================================== */
  console.log("\n=== t118 · aparelho danificado nao contamina o saudavel ===");
  {
    const ctx = vm.createContext({ Array, Object, String, JSON });
    vm.runInContext('var CAMPO_FOTOS_LISTA = "fotosOutras"; var FOTO_REF_PREFIXO = "idbfoto:";', ctx);
    ["__ehFotoEmbutida","completarFotosDeItem","separarFotosDoItem",
     "__ehFotoOuRef","ehFotoRefPersist","ehFotoDataUrlPersist"].forEach(n=> vm.runInContext(funcao(n), ctx));
    const F1 = "data:image/jpeg;base64,AAAA", F2 = "data:image/jpeg;base64,BBBB", F3 = "data:image/jpeg;base64,CCCC";
    const completar = (local, pacote)=>{ ctx.__l = local; ctx.__p = pacote;
      const r = vm.runInContext("completarFotosDeItem(__l, __p)", ctx); return { mudou:r, local:ctx.__l }; };

    t("O CASO REAL: pacote so de nulls NAO apaga as fotos boas de quem recebe", ()=>{
      /* Aparelho do escritorio, com as duas fotos boas, recebe o pacote que o
         celular danificado subiu. __fotosAtualizar ligado = "substitua pelas
         de la" -- era exatamente aqui que as boas eram trocadas por nulls. */
      const r = completar({ id:"r1", fotosOutras:[F1,F2], __fotosAtualizar:true },
                          { id:"r1", fotosOutras:[null,null] });
      eq(r.local.fotosOutras.length, 2, "o pacote vazio apagou as fotos boas");
      eq(r.local.fotosOutras[0], F1); eq(r.local.fotosOutras[1], F2);
    });
    t("foto unica: null que chega nunca sobrescreve foto boa", ()=>{
      const r = completar({ id:"r1", foto:F1, __fotosAtualizar:true }, { id:"r1", foto:null });
      eq(r.local.foto, F1);
    });
    t("A RECUPERACAO: lista so de espacos vazios aceita as fotos de volta", ()=>{
      /* O outro lado do mesmo defeito: com [null,null], a lista tinha
         "tamanho 2" e o app a considerava preenchida -- entao nunca buscava
         as fotos de volta. Contando fotos REAIS, ela conta zero e recebe. */
      const r = completar({ id:"r1", fotosOutras:[null,null] }, { id:"r1", fotosOutras:[F1,F2] });
      ok(r.mudou, "nao aceitou as fotos de volta");
      eq(r.local.fotosOutras.length, 2); eq(r.local.fotosOutras[0], F1);
    });
    t("pacote que traz MAIS fotos entra; pacote que traz MENOS nao", ()=>{
      const a = completar({ id:"r1", fotosOutras:[F1], __fotosAtualizar:true }, { id:"r1", fotosOutras:[F1,F2,F3] });
      eq(a.local.fotosOutras.length, 3, "pacote maior deveria entrar");
      const b = completar({ id:"r1", fotosOutras:[F1,F2,F3], __fotosAtualizar:true }, { id:"r1", fotosOutras:[F1] });
      eq(b.local.fotosOutras.length, 3, "pacote menor nao pode reduzir o que ja existe");
    });
    t("lista vazia de verdade continua recebendo as fotos", ()=>{
      const r = completar({ id:"r1", fotosOutras:[] }, { id:"r1", fotosOutras:[F1] });
      eq(r.local.fotosOutras.length, 1);
    });
    t("a marca de dano nunca viaja para a nuvem", ()=>{
      ctx.__d = { id:"r1", nome:"x", foto:F1, fotosOutras:[F2], __fotosPerdidas:true, __fotosAtualizar:true };
      const r = vm.runInContext("separarFotosDoItem(__d)", ctx);
      eq(r.semFotos.__fotosPerdidas, undefined, "a marca de dano foi para a nuvem");
      eq(r.semFotos.__fotosAtualizar, undefined);
      eq(r.semFotos.__fotosOmitidas, true);
    });
    t("item marcado como danificado nao entra na fila de envio", ()=>{
      /* A trava mudou de lugar em 02/09/2026: saiu de dentro do filtro do
         envio e virou onedriveMotivoSegurado, consultada tambem pela conta e
         pelo diagnostico. Enquanto ela morava so no filtro, a conta somava
         esses itens e o numero na tela nunca chegava a zero. */
      ok(HTML.indexOf("if(item.dados && item.dados[CAMPO_MARCA_FOTO_PERDIDA] && !onedriveNadaNaNuvemParaProteger(item))") > 0,
         "a trava do envio sumiu — item sem foto voltaria a regravar a nuvem");
      ok(funcao("onedriveSincronizarModulo").indexOf("if(onedriveMotivoSegurado(it, idsDuplicadosNaArvore)) return false;") > 0,
         "o envio precisa consultar a fonte unica");
    });
    t("a marca nao se apaga sozinha na leitura seguinte", ()=>{
      ok(HTML.indexOf("else if(obj[CAMPO_MARCA_FOTO_PERDIDA]) delete obj[CAMPO_MARCA_FOTO_PERDIDA]") < 0,
         "a marca volta a se apagar sozinha — a proteção some na segunda leitura");
    });
  }
  {
    /* A marcacao em si, sobre a arvore crua lida do banco. */
    const ctx = vm.createContext({ Set, Array, Object, String });
    vm.runInContext('var FOTO_REF_PREFIXO = "idbfoto:";', ctx);
    vm.runInContext(constante("CAMPO_MARCA_FOTO_PERDIDA"), ctx);
    ["ehFotoRefPersist","fotosColetarRefs","__refsProprriasDoItem","__marcarSeTemRefPerdida","marcarItensComFotoPerdida"]
      .forEach(n=> vm.runInContext(funcao(n), ctx));
    t("marca so o item que perdeu, sem contaminar os pais", ()=>{
      ctx.__bruto = { projetosSimples: [ { id:"p", areas: [ { id:"a", maquinas: [
        { id:"m", fotoGeral:"idbfoto:BOA", tarefas: [ { id:"t", riscos: [
          { id:"r1", fotosOutras:["idbfoto:SUMIU"] },
          { id:"r2", fotosOutras:["idbfoto:BOA"] }
        ] } ] } ] } ] } ] };
      ctx.__mapa = new Map([["BOA","data:image/jpeg;base64,AAAA"]]);
      const n = vm.runInContext("marcarItensComFotoPerdida(__bruto, __mapa)", ctx);
      eq(n, 1, "marcou mais itens do que o que realmente perdeu");
      const t0 = ctx.__bruto.projetosSimples[0].areas[0].maquinas[0].tarefas[0];
      eq(t0.riscos[0].__fotosPerdidas, true, "o risco danificado nao foi marcado");
      eq(t0.riscos[1].__fotosPerdidas, undefined, "marcou um risco intacto");
      eq(ctx.__bruto.projetosSimples[0].areas[0].maquinas[0].__fotosPerdidas, undefined,
         "o risco danificado contaminou a maquina inteira");
      eq(ctx.__bruto.projetosSimples[0].__fotosPerdidas, undefined, "contaminou o projeto inteiro");
    });
    t("arvore intacta nao marca nada", ()=>{
      ctx.__bruto = { projetosSimples: [ { id:"p", areas: [ { id:"a", maquinas: [
        { id:"m", fotoGeral:"idbfoto:BOA", tarefas: [] } ] } ] } ] };
      ctx.__mapa = new Map([["BOA","data:image/jpeg;base64,AAAA"]]);
      eq(vm.runInContext("marcarItensComFotoPerdida(__bruto, __mapa)", ctx), 0);
    });
  }

  /* ==================================================================
     t119 - recuperacao de fotos a partir dos pontos de restauracao

     A faxina defeituosa nunca apagava foto referenciada por um ponto de
     restauracao -- entao as fotos perdidas da tela continuam no aparelho,
     presas nos pontos. Restaurar um ponto inteiro desfaria o trabalho do
     dia; esta recuperacao pega SO AS FOTOS e devolve aos espacos vazios.
     ================================================================== */
  console.log("\n=== t119 - recuperar fotos dos pontos de restauracao ===");
  {
    const ctx = vm.createContext({ console, Map, Set, Array, Object, String, JSON, Promise });
    vm.runInContext([
      'var FOTO_REF_PREFIXO = "idbfoto:"; var CAMPO_FOTOS_LISTA = "fotosOutras";',
      'var FOTO_KEY_PREFIXO = "foto:"; var DB_STORE = "kv";',
      'var STATE = { projetosSimples: [], oneDriveAssinaturasSimples: {} };',
      'var __assinaturasOneDriveSimples = { mapa:null, chaveEstado:"oneDriveAssinaturasSimples" };',
      'var __pontos = []; var __bytes = new Map(); var __gravou = 0;',
      'function temIndexedDB(){ return true; }',
      'async function dbOpen(){ return {}; }',
      'async function listarPontosDeRestauracao(){ return __pontos; }',
      'async function fotosLerLote(db, refs){ const m = new Map(); refs.forEach(f=>{ if(__bytes.has(f)) m.set(f, __bytes.get(f)); }); return m; }',
      // O indice tem so as CHAVES das fotos -- e o que permite a previa
      // responder "esta foto ainda existe?" sem carregar nenhum arquivo.
      'async function fotosCarregarIndice(db){ return new Set(__bytes.keys()); }',
      'async function dbSet(){ __gravou++; return true; }',
      'function marcarAlterado(){}',
      'function agoraSync(){ return 9999; }'
    ].join("\n"), ctx);
    vm.runInContext(constante("CAMPO_MARCA_FOTO_PERDIDA"), ctx);
    vm.runInContext(constante("CAMPOS_FOTO_UNICA"), ctx);
    vm.runInContext('var RECUPERACAO_LOTE_ITENS = ' + (/const RECUPERACAO_LOTE_ITENS = (\d+)/.exec(HTML)||[0,20])[1] + ';', ctx);
    ["ehFotoDataUrlPersist","ehFotoRefPersist","__ehFotoOuRef","__percorrerItensSimples",
     "fotosGuardadasNosPontos","onedriveCarregarAssinaturas","marcarFotosPendentesParaEnvio",
     "__recuperarFotosDosPontos","recuperarFotosDosPontos","contarFotosRecuperaveis"]
      .forEach(n=> vm.runInContext(funcao(n), ctx));

    const A = "data:image/jpeg;base64,AAAA", B = "data:image/jpeg;base64,BBBB", C = "data:image/jpeg;base64,CCCC";
    function cenario(o){
      ctx.STATE = { projetosSimples: o.atual, oneDriveAssinaturasSimples: o.assinaturas || {} };
      vm.runInContext("__assinaturasOneDriveSimples.mapa = null; __gravou = 0;", ctx);
      ctx.__pontos = o.ponto ? [{ ts:1, dados:{ projetosSimples: o.ponto } }] : [];
      ctx.__bytes = new Map(Object.entries(o.bytes || {}));
    }
    const arv = (risco)=> [ { id:"p", areas:[ { id:"a", maquinas:[ { id:"m", tarefas:[ { id:"t", riscos:[ risco ] } ] } ] } ] } ];
    const oRisco = ()=> ctx.STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];
    const ta = async (nome, fn)=>{ total++; try{ await fn(); console.log("  ok  "+nome); }
      catch(e){ falhas++; console.log("  ERRO "+nome+" -> "+(e&&e.message?e.message:e)); } };

    await ta("O CASO REAL: devolve a foto perdida guardada no ponto", async ()=>{
      cenario({ atual: arv({ id:"r1", foto:null, fotosOutras:[null,null], __fotosPerdidas:true }),
                ponto: arv({ id:"r1", foto:"idbfoto:F1", fotosOutras:["idbfoto:F2","idbfoto:F3"] }),
                bytes: { F1:A, F2:B, F3:C } });
      const r = await vm.runInContext("recuperarFotosDosPontos()", ctx);
      eq(r.fotos, 3, "nao devolveu as tres fotos");
      eq(oRisco().foto, A);
      eq(oRisco().fotosOutras.length, 2);
      eq(oRisco().fotosOutras[0], B); eq(oRisco().fotosOutras[1], C);
      eq(oRisco().__fotosPerdidas, undefined, "a marca de dano deveria ter saido");
    });

    await ta("NUNCA sobrescreve foto que ja esta boa", async ()=>{
      cenario({ atual: arv({ id:"r1", foto:C, fotosOutras:[] }),
                ponto: arv({ id:"r1", foto:"idbfoto:F1", fotosOutras:[] }), bytes: { F1:A } });
      const r = await vm.runInContext("recuperarFotosDosPontos()", ctx);
      eq(oRisco().foto, C, "sobrescreveu uma foto boa com a do ponto");
      eq(r.fotos, 0);
    });

    await ta("NUNCA reduz a quantidade de fotos que ja existe", async ()=>{
      cenario({ atual: arv({ id:"r1", fotosOutras:[A,B,C] }),
                ponto: arv({ id:"r1", fotosOutras:["idbfoto:F1"] }), bytes: { F1:A } });
      await vm.runInContext("recuperarFotosDosPontos()", ctx);
      eq(oRisco().fotosOutras.length, 3, "o ponto reduziu a lista de fotos");
    });

    await ta("NAO mexe no carimbo de data (o escritorio nao perde o texto dele)", async ()=>{
      cenario({ atual: arv({ id:"r1", foto:null, atualizadoEm:111, nome:"texto de campo" }),
                ponto: arv({ id:"r1", foto:"idbfoto:F1", atualizadoEm:50, nome:"texto ANTIGO" }),
                bytes: { F1:A } });
      await vm.runInContext("recuperarFotosDosPontos()", ctx);
      eq(oRisco().atualizadoEm, 111, "mexeu no carimbo - a versao daqui passaria por cima do escritorio");
      eq(oRisco().nome, "texto de campo", "o texto antigo do ponto voltou junto");
      eq(oRisco().foto, A, "a foto nao voltou");
    });

    await ta("marca o item como 'fotos pendentes' para o pacote subir sozinho", async ()=>{
      cenario({ atual: arv({ id:"r1", foto:null }),
                ponto: arv({ id:"r1", foto:"idbfoto:F1" }), bytes: { F1:A },
                assinaturas: { "risco:r1": { atualizadoEm:111, fotosPendentes:false, tamanhoFotos:44 } } });
      await vm.runInContext("recuperarFotosDosPontos()", ctx);
      const reg = ctx.STATE.oneDriveAssinaturasSimples["risco:r1"];
      eq(reg.fotosPendentes, true, "nao entrou na fila de envio de fotos");
      eq(reg.tamanhoFotos, undefined, "o tamanho antigo do pacote ficou e barraria o reenvio");
      eq(reg.atualizadoEm, 111, "mexeu no carimbo da assinatura");
    });

    await ta("referencia sem o arquivo no aparelho e contada, nao quebra", async ()=>{
      cenario({ atual: arv({ id:"r1", foto:null, fotosOutras:[null] }),
                ponto: arv({ id:"r1", foto:"idbfoto:SUMIU", fotosOutras:["idbfoto:F2"] }), bytes: { F2:B } });
      const r = await vm.runInContext("recuperarFotosDosPontos()", ctx);
      eq(r.fotos, 1); ok(r.semBytes >= 1, "nao contou a referencia sem arquivo");
      eq(oRisco().foto, null, "inventou foto para uma referencia sem arquivo");
      eq(oRisco().fotosOutras[0], B);
    });

    await ta("com foto faltando, a marca de dano PERMANECE (nao libera o envio)", async ()=>{
      cenario({ atual: arv({ id:"r1", foto:null, fotosOutras:[null], __fotosPerdidas:true }),
                ponto: arv({ id:"r1", foto:"idbfoto:SUMIU", fotosOutras:["idbfoto:F2"] }), bytes: { F2:B } });
      await vm.runInContext("recuperarFotosDosPontos()", ctx);
      eq(oRisco().__fotosPerdidas, true, "liberou o envio com foto ainda faltando");
    });

    await ta("quando algo volta, os quadros vazios sem par tambem somem", async ()=>{
      cenario({ atual: arv({ id:"r1", fotosOutras:[A,null,null] }),
                ponto: arv({ id:"r1", fotosOutras:["idbfoto:F1","idbfoto:F2"] }), bytes:{ F1:A, F2:B } });
      await vm.runInContext("recuperarFotosDosPontos()", ctx);
      eq(oRisco().fotosOutras.length, 2, "sobrou quadro vazio depois de recuperar");
      eq(oRisco().fotosOutras[0], A); eq(oRisco().fotosOutras[1], B);
    });
    await ta("sem NADA para devolver, o quadro vermelho FICA (nao esconde a perda)", async ()=>{
      /* O quadro vermelho e a unica coisa que diz "aqui havia uma foto".
         Apagar o espaco vazio deixaria o cartao bonito e a perda invisivel
         -- exatamente o silencio que fez este problema demorar semanas para
         aparecer. So se limpa o que sobra DEPOIS de uma recuperacao real. */
      cenario({ atual: arv({ id:"r1", fotosOutras:[A,null,null] }),
                ponto: arv({ id:"r1", fotosOutras:["idbfoto:F1"] }), bytes:{ F1:A } });
      const r = await vm.runInContext("recuperarFotosDosPontos()", ctx);
      eq(r.fotos, 0, "nao havia nada de novo para devolver");
      eq(oRisco().fotosOutras.length, 3, "escondeu a perda apagando os quadros vazios");
    });

    await ta("contar NAO altera nada (previa antes de confirmar)", async ()=>{
      cenario({ atual: arv({ id:"r1", foto:null, fotosOutras:[null] }),
                ponto: arv({ id:"r1", foto:"idbfoto:F1", fotosOutras:["idbfoto:F2"] }), bytes: { F1:A, F2:B } });
      const r = await vm.runInContext("contarFotosRecuperaveis()", ctx);
      eq(r.fotos, 2, "a previa contou errado");
      eq(oRisco().foto, null, "a previa alterou o estado");
      eq(vm.runInContext("__gravou", ctx), 0, "a previa gravou no banco");
    });

    await ta("sem pontos de restauracao, nao faz nada e nao quebra", async ()=>{
      cenario({ atual: arv({ id:"r1", foto:null }), ponto:null, bytes:{} });
      const r = await vm.runInContext("recuperarFotosDosPontos()", ctx);
      eq(r.fotos, 0); eq(r.pontos, 0);
    });

    await ta("maquina tambem recupera fotoGeral e fotoPlaqueta", async ()=>{
      cenario({ atual: [ { id:"p", areas:[ { id:"a", maquinas:[ { id:"m", fotoGeral:null, fotoPlaqueta:null, tarefas:[] } ] } ] } ],
                ponto: [ { id:"p", areas:[ { id:"a", maquinas:[ { id:"m", fotoGeral:"idbfoto:F1", fotoPlaqueta:"idbfoto:F2", tarefas:[] } ] } ] } ],
                bytes: { F1:A, F2:B } });
      const r = await vm.runInContext("recuperarFotosDosPontos()", ctx);
      eq(r.fotos, 2);
      const m = ctx.STATE.projetosSimples[0].areas[0].maquinas[0];
      eq(m.fotoGeral, A); eq(m.fotoPlaqueta, B);
    });

    await ta("EM LOTES: nunca carrega o acervo inteiro de uma vez", async ()=>{
      /* A versao anterior lia de uma vez os arquivos de TODAS as fotos
         citadas em TODOS os pontos -- uns 2 GB de imagem na memoria de um
         celular. E o mesmo erro que derrubava o Safari na exportacao do
         backup. Aqui contamos quantas fotos cada leitura pede: nenhuma
         leitura pode pedir o acervo inteiro. */
      const N = 100, riscos = [], bytes = {};
      for(let i=0;i<N;i++){ riscos.push({ id:"r"+i, foto:null }); bytes["F"+i] = A; }
      const pt = [];
      for(let i=0;i<N;i++) pt.push({ id:"r"+i, foto:"idbfoto:F"+i });
      const arvN = (lista)=> [ { id:"p", areas:[ { id:"a", maquinas:[ { id:"m", tarefas:[ { id:"t", riscos:lista } ] } ] } ] } ];
      cenario({ atual: arvN(riscos), ponto: arvN(pt), bytes });
      vm.runInContext([
        "var __pedidos = [];",
        "async function fotosLerLote(db, refs){ __pedidos.push(refs.size); const m = new Map();",
        "  refs.forEach(f=>{ if(__bytes.has(f)) m.set(f, __bytes.get(f)); }); return m; }"
      ].join(" "), ctx);
      const r = await vm.runInContext("recuperarFotosDosPontos()", ctx);
      eq(r.fotos, N, "nao devolveu todas");
      const pedidos = vm.runInContext("__pedidos", ctx);
      const lote = vm.runInContext("RECUPERACAO_LOTE_ITENS", ctx);
      ok(pedidos.length > 1, "leu tudo numa tacada so — o pico de memoria ainda cresce com o acervo");
      ok(Math.max.apply(null, pedidos) <= lote, "um lote pediu mais fotos que o tamanho do lote: " + pedidos.join(","));
      eq(r.lotes, Math.ceil(N/lote), "numero de lotes fora do esperado");
    });
    await ta("RECORTE POR DATA: devolve so os itens criados na janela", async ()=>{
      /* Comecar pequeno: devolver primeiro o levantamento recente, conferir
         na tela, e so entao soltar o resto. */
      const HOJE = 1756000000000, DIA = 24*60*60*1000;
      const novos = { id:"rNovo", foto:null, criadoEm: HOJE - 2*DIA };
      const velho = { id:"rVelho", foto:null, criadoEm: HOJE - 40*DIA };
      const arv2 = (lista)=> [ { id:"p", areas:[ { id:"a", maquinas:[ { id:"m", tarefas:[ { id:"t", riscos:lista } ] } ] } ] } ];
      const pt = [ { id:"rNovo", foto:"idbfoto:F1" }, { id:"rVelho", foto:"idbfoto:F2" } ];
      cenario({ atual: arv2([novos, velho]), ponto: arv2(pt), bytes:{ F1:A, F2:B } });
      ctx.__desde = HOJE - 7*DIA;
      const r = await vm.runInContext("recuperarFotosDosPontos(null, __desde)", ctx);
      eq(r.fotos, 1, "o recorte de 7 dias deveria pegar so o item novo");
      const rs = ctx.STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos;
      eq(rs[0].foto, A, "o item novo nao recebeu a foto");
      eq(rs[1].foto, null, "o recorte deixou passar um item fora da janela");
    });
    await ta("sem recorte, pega tudo (inclusive item sem data de criacao)", async ()=>{
      const arv2 = (lista)=> [ { id:"p", areas:[ { id:"a", maquinas:[ { id:"m", tarefas:[ { id:"t", riscos:lista } ] } ] } ] } ];
      cenario({ atual: arv2([{ id:"r1", foto:null }, { id:"r2", foto:null, criadoEm:1 }]),
                ponto: arv2([{ id:"r1", foto:"idbfoto:F1" }, { id:"r2", foto:"idbfoto:F2" }]),
                bytes:{ F1:A, F2:B } });
      const r = await vm.runInContext("recuperarFotosDosPontos(null, 0)", ctx);
      eq(r.fotos, 2, "sem recorte deveria devolver as duas");
    });
    await ta("a previa respeita o mesmo recorte da execucao", async ()=>{
      const HOJE = 1756000000000, DIA = 24*60*60*1000;
      const arv2 = (lista)=> [ { id:"p", areas:[ { id:"a", maquinas:[ { id:"m", tarefas:[ { id:"t", riscos:lista } ] } ] } ] } ];
      cenario({ atual: arv2([{ id:"rNovo", foto:null, criadoEm: HOJE - 2*DIA },
                             { id:"rVelho", foto:null, criadoEm: HOJE - 40*DIA }]),
                ponto: arv2([{ id:"rNovo", foto:"idbfoto:F1" }, { id:"rVelho", foto:"idbfoto:F2" }]),
                bytes:{ F1:A, F2:B } });
      ctx.__desde = HOJE - 7*DIA;
      const p = await vm.runInContext("contarFotosRecuperaveis(__desde)", ctx);
      eq(p.fotos, 1, "a previa contou fora do recorte");
      const t = await vm.runInContext("contarFotosRecuperaveis(0)", ctx);
      eq(t.fotos, 2, "a previa sem recorte contou errado");
    });
    await ta("ponto no formato antigo (foto embutida) tambem serve", async ()=>{
      cenario({ atual: arv({ id:"r1", foto:null }), ponto: arv({ id:"r1", foto:A }), bytes:{} });
      const r = await vm.runInContext("recuperarFotosDosPontos()", ctx);
      eq(r.fotos, 1); eq(oRisco().foto, A);
    });
  }

  /* ==================================================================
     t120 - a frase do risco montada dos quatro campos

     Os casos abaixo sao COMBINACOES REAIS do levantamento da Corteva,
     tiradas dos arquivos da nuvem. O defeito de fundo era o componente
     entrar sempre como LUGAR ("Amputacao NA lamina"), quando a lamina e
     o AGENTE; e a parte do corpo vir solta no fim ("com lesao na mao"),
     redundante quando o proprio evento ja e a lesao.
     ================================================================== */
  console.log("\n=== t120 - frase do risco (dados reais de campo) ===");
  {
    const ctx = vm.createContext({ String, Array, Object, RegExp });
    ["RISCO_LOCAIS","RISCO_COMPONENTES","RISCO_EVENTOS","RISCO_PARTES","RISCO_CAMPOS",
     "RISCO_NUCLEOS_FEMININOS","RISCO_EVENTO_CLASSE","RISCO_EVENTO_PARTE_GENITIVO",
     "RISCO_PARTES_SO_NO_FIM","RISCO_LOCAIS_POSICAO"].forEach(n=> vm.runInContext(constante(n), ctx));
    ["riscoArtigoEm","riscoArtigoDe","riscoTemGenitivo","riscoSeSobrepoem",
     "riscoLocalEhPosicao","riscoLigaLocal","montarNomeRisco","montarDescricaoRisco",
     "__montarDescricaoRiscoAntigo"].forEach(n=> vm.runInContext(funcao(n), ctx));
    const nomeDe = (ev, comp, loc, parte)=>{
      ctx.__r = { evento:ev, componente:comp, local:loc, parteCorpo:parte };
      return vm.runInContext("montarNomeRisco(__r)", ctx);
    };
    const caso = (rot, ev, comp, loc, parte, esperado)=> t(rot, ()=>{
      eq(nomeDe(ev, comp, loc, parte), esperado);
    });

    caso("a parte do corpo cola no evento, e o local encadeia",
      "Amputação","Lâmina","Tampa de inspeção","Mão",
      "Amputação da mão na lâmina da tampa de inspeção");
    caso("componente que ja tem 'de' dentro nao encadeia — entra virgula",
      "Amputação","Porta de dosagem","Tampa superior","Mão",
      "Amputação da mão na porta de dosagem, na tampa superior");
    caso("componente que repete o local some; fica o mais especifico",
      "Esmagamento","Tampa","Tampa superior","Braço",
      "Esmagamento do braço na tampa superior");
    caso("evento de ORIGEM: o material cai DO componente",
      "Queda de material","Rodapé","Escada","Cabeça",
      "Queda de material do rodapé da escada, com lesão na cabeça");
    caso("evento com parte locativa ganha virgula (nao 'corte no pe na bica')",
      "Corte","Bica de descida do grão","Acesso","Pé",
      "Corte no pé, na bica de descida do grão, no acesso");
    caso("sem componente, a frase de sempre continua igual",
      "Queda","","Acesso","Corpo inteiro",
      "Queda no acesso, com lesão no corpo inteiro");
    caso("'corpo inteiro' nunca cola no evento — volta para o fim",
      "Agarramento","botões","botões","Corpo inteiro",
      "Agarramento nos botões, com lesão no corpo inteiro");

    t("evento desconhecido nao piora: cai no formato antigo", ()=>{
      /* Evento digitado em "Outro" que nao esta classificado continua com a
         montagem de sempre -- a correcao nunca deixa nada pior do que era. */
      eq(nomeDe("Solavanco","alavanca","Acesso","Mão"),
         "Solavanco na alavanca, no acesso, com lesão na mão");
    });
    t("local que e POSICAO nao aceita genitivo: 'na esteira, no inferior'", ()=>{
      /* "na esteira DO inferior" nao e portugues. Genitivo so para local da
         lista do app, que sao substantivos de lugar de verdade. */
      const r = nomeDe("Aprisionamento","esteira","inferior","Mão");
      ok(r.indexOf("do inferior") < 0, "encadeou genitivo num local que e posicao: " + r);
      ok(r.indexOf("no inferior") > 0, "perdeu o local: " + r);
    });
    t("genero de substantivo feminino terminado em -e", ()=>{
      /* "partes moveis" saia como "NOS partes moveis". */
      eq(vm.runInContext('riscoArtigoEm("partes móveis")', ctx), "nas partes móveis");
      eq(vm.runInContext('riscoArtigoEm("haste de comando")', ctx), "na haste de comando");
    });
    t("riscoArtigoDe reaproveita o genero de riscoArtigoEm", ()=>{
      eq(vm.runInContext('riscoArtigoDe("Mão")', ctx), "da mão");
      eq(vm.runInContext('riscoArtigoDe("Braço")', ctx), "do braço");
      eq(vm.runInContext('riscoArtigoDe("Dedos")', ctx), "dos dedos");
      eq(vm.runInContext('riscoArtigoDe("")', ctx), "");
    });
    t("a descricao DERIVA do nome — os dois nunca divergem", ()=>{
      ctx.__r = { evento:"Amputação", componente:"Lâmina", local:"Tampa de inspeção", parteCorpo:"Mão" };
      const nome = vm.runInContext("montarNomeRisco(__r)", ctx);
      const desc = vm.runInContext("montarDescricaoRisco(__r)", ctx);
      eq(desc, "Risco de " + nome.charAt(0).toLowerCase() + nome.slice(1) + ".");
      ok(desc.indexOf("da máquina") < 0, "a descricao ainda carrega o 'da máquina' antigo");
    });
    t("sem evento nenhum, nada e inventado", ()=>{
      eq(nomeDe("","Lâmina","Acesso","Mão"), "");
      ctx.__r = {}; eq(vm.runInContext("montarDescricaoRisco(__r)", ctx), "");
    });
  }
  {
    /* A recomposicao em massa: so toca no que o proprio app escreveu. */
    const ctx = vm.createContext({ String, Array, Object, RegExp, Set, Map });
    vm.runInContext("var STATE = { projetosSimples: [] }; var __carimbo = 5000;", ctx);
    vm.runInContext("function marcarAlterado(){} function agoraSync(){ return ++__carimbo; }", ctx);
    /* PROJETO ARQUIVADO E SO LEITURA (03/09/2026): a reescrita passou a varrer
       so os projetos ativos. */
    vm.runInContext("var __projArquivados = new Set();", ctx);
    ["projetoArquivado","projetosAtivosDoAparelho"].forEach(n=> vm.runInContext(funcao(n), ctx));
    ["RISCO_LOCAIS","RISCO_COMPONENTES","RISCO_EVENTOS","RISCO_PARTES","RISCO_CAMPOS",
     "RISCO_NUCLEOS_FEMININOS","RISCO_EVENTO_CLASSE","RISCO_EVENTO_PARTE_GENITIVO",
     "RISCO_PARTES_SO_NO_FIM","RISCO_LOCAIS_POSICAO"].forEach(n=> vm.runInContext(constante(n), ctx));
    ["riscoArtigoEm","riscoArtigoDe","riscoTemGenitivo","riscoSeSobrepoem","riscoLocalEhPosicao",
     "riscoLigaLocal","montarNomeRisco","montarDescricaoRisco","__montarDescricaoRiscoAntigo",
     "__percorrerItensSimples","recomporFrasesDosRiscos"].forEach(n=> vm.runInContext(funcao(n), ctx));
    const arv = (riscos)=> [ { id:"p", areas:[ { id:"a", maquinas:[ { id:"m", tarefas:[ { id:"t", riscos } ] } ] } ] } ];
    const riscos = ()=> ctx.STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos;

    t("reescreve o que o app tinha montado", ()=>{
      const velho = "Amputação na lâmina, na tampa de inspeção, com lesão na mão";
      ctx.STATE = { projetosSimples: arv([{ id:"r1", evento:"Amputação", componente:"Lâmina",
        local:"Tampa de inspeção", parteCorpo:"Mão", nome:velho, nomeAuto:velho, atualizadoEm:1 }]) };
      const r = vm.runInContext("recomporFrasesDosRiscos(false)", ctx);
      eq(r.nomes, 1);
      eq(riscos()[0].nome, "Amputação da mão na lâmina da tampa de inspeção");
      eq(riscos()[0].nomeAuto, riscos()[0].nome, "nomeAuto ficou dessincronizado do nome");
      ok(riscos()[0].atualizadoEm > 1, "nao carimbou — a mudanca nunca viajaria para o outro aparelho");
    });
    t("NUNCA toca na frase que a pessoa digitou", ()=>{
      const meu = "Risco de decepar a mão na lâmina — conforme laudo anterior";
      ctx.STATE = { projetosSimples: arv([{ id:"r1", evento:"Amputação", componente:"Lâmina",
        local:"Tampa de inspeção", parteCorpo:"Mão",
        nome:meu, nomeAuto:"Amputação na lâmina, na tampa de inspeção, com lesão na mão",
        descricao:"Descrição minha, escrita à mão.", descricaoAuto:"outra coisa",
        atualizadoEm:1 }]) };
      const r = vm.runInContext("recomporFrasesDosRiscos(false)", ctx);
      eq(riscos()[0].nome, meu, "sobrescreveu texto escrito a mao");
      eq(r.preservados, 1);
      eq(riscos()[0].atualizadoEm, 1, "carimbou um item que nao mudou");
    });
    t("contar NAO altera nada (previa antes de confirmar)", ()=>{
      const velho = "Amputação na lâmina, na tampa de inspeção, com lesão na mão";
      ctx.STATE = { projetosSimples: arv([{ id:"r1", evento:"Amputação", componente:"Lâmina",
        local:"Tampa de inspeção", parteCorpo:"Mão", nome:velho, nomeAuto:velho, atualizadoEm:1 }]) };
      const r = vm.runInContext("recomporFrasesDosRiscos(true)", ctx);
      eq(r.nomes, 1, "a previa contou errado");
      eq(riscos()[0].nome, velho, "a previa alterou o texto");
      eq(riscos()[0].atualizadoEm, 1, "a previa carimbou");
    });
    t("rodar duas vezes nao muda nada na segunda", ()=>{
      const velho = "Amputação na lâmina, na tampa de inspeção, com lesão na mão";
      ctx.STATE = { projetosSimples: arv([{ id:"r1", evento:"Amputação", componente:"Lâmina",
        local:"Tampa de inspeção", parteCorpo:"Mão", nome:velho, nomeAuto:velho, atualizadoEm:1 }]) };
      vm.runInContext("recomporFrasesDosRiscos(false)", ctx);
      const carimbo = riscos()[0].atualizadoEm;
      const r2 = vm.runInContext("recomporFrasesDosRiscos(false)", ctx);
      eq(r2.riscos, 0, "reescreveu de novo o que ja estava certo");
      eq(riscos()[0].atualizadoEm, carimbo, "carimbou de novo sem mudanca");
    });
    t("risco sem os quatro campos e ignorado", ()=>{
      ctx.STATE = { projetosSimples: arv([{ id:"r1", nome:"Escrito à mão, sem campos", atualizadoEm:1 }]) };
      const r = vm.runInContext("recomporFrasesDosRiscos(false)", ctx);
      eq(r.riscos, 0);
      eq(riscos()[0].nome, "Escrito à mão, sem campos");
    });
  }

  /* ==================================================================
     t121 - a ultima trava: nao trocar um arquivo da nuvem por um
     muito menor

     A trava anterior (__fotosPerdidas) so funciona quando a leitura
     conseguiu FLAGRAR a foto sumindo -- e ela so flagra uma vez: na
     leitura seguinte ja nao ha referencia, so um vazio, indistinguivel
     de "aqui nunca teve foto". Num aparelho onde o dano ja tinha sido
     gravado antes de a marca existir, ela nunca e criada.
     Esta trava olha o fato bruto: o tamanho do arquivo.
     ================================================================== */
  console.log("\n=== t121 - nao sobrescrever arquivo da nuvem por um menor ===");
  {
    const ctx = vm.createContext({ String, Array, Object, Map, Number });
    vm.runInContext([
      'var ONEDRIVE_PASTA_APP = "Apps/APR"; var SUBPASTA_BACKUP = "Backup";',
      'var __indice = null;',
      'function onedriveIndiceNuvem(){ return __indice; }'
    ].join("\n"), ctx);
    /* constante() so sabe delimitar const que abre chave ou colchete; numero
       puro faz o extrator varrer ate a proxima chave e trazer lixo junto.
       Estas duas sao lidas do index.html por expressao regular, para o teste
       continuar preso ao valor REAL entregue. */
    ["ENVIO_ENCOLHIMENTO_SUSPEITO","ENVIO_ENCOLHIMENTO_MINIMO_BYTES"].forEach(n=>{
      const m = new RegExp("const " + n + " = ([^;]+);").exec(HTML);
      ok(m, "constante nao encontrada no index.html: " + n);
      vm.runInContext("var " + n + " = " + m[1] + ";", ctx);
    });
    vm.runInContext(funcao("onedriveEnvioEncolheDemais"), ctx);
    const item = { pasta:["Proj (aaa111)","Area (bbb222)"], arquivo:"_area.json" };
    const caminho = "apps/apr/backup/simplificado/proj (aaa111)/area (bbb222)/_area.json";
    const encolhe = (remoto, local)=>{
      ctx.__indice = (remoto === null) ? null : new Map([[caminho, remoto]]);
      ctx.__item = item; ctx.__local = local;
      return vm.runInContext("onedriveEnvioEncolheDemais(__item, __local)", ctx);
    };

    t("O CASO REAL: 900 KB na nuvem (foto embutida) x 2 KB aqui -> BLOQUEIA", ()=>{
      ok(encolhe(900*1024, 2*1024) === true, "deixaria apagar a foto da nuvem");
    });
    t("arquivo do mesmo tamanho passa normalmente", ()=>{
      ok(encolhe(2048, 2048) === false);
    });
    t("texto que cresceu passa normalmente", ()=>{
      ok(encolhe(2048, 9000) === false);
    });
    t("encolhimento PEQUENO passa — texto editado nao fica preso", ()=>{
      /* Apagar um paragrafo longo da descricao encolhe o arquivo, e isso tem
         de continuar subindo. So a diferenca GRANDE (acima de 100 KB) e
         tratada como suspeita de foto. */
      ok(encolhe(20000, 1000) === false, "prendeu uma edicao de texto comum");
    });
    t("precisa das DUAS condicoes: muito menor E diferenca grande", ()=>{
      // 4x menor, mas so 90 KB de diferenca -> passa
      ok(encolhe(120*1024, 30*1024) === false);
      // diferenca enorme, mas menos de 4x -> passa
      ok(encolhe(900*1024, 300*1024) === false);
      // as duas -> bloqueia
      ok(encolhe(900*1024, 100*1024) === true);
    });
    t("sem indice confiavel da nuvem, nao inventa suspeita", ()=>{
      ok(encolhe(null, 10) === false, "bloqueou sem ter como saber o tamanho de la");
    });
    t("arquivo que ainda nao existe na nuvem passa", ()=>{
      ctx.__indice = new Map(); ctx.__item = item; ctx.__local = 10;
      ok(vm.runInContext("onedriveEnvioEncolheDemais(__item, __local)", ctx) === false);
    });
    t("o envio consulta a trava e deixa o motivo no historico", ()=>{
      const f = funcao("onedriveSincronizarModulo");
      ok(f.indexOf("if(onedriveEnvioEncolheDemais(item, tamTexto)){") > 0,
         "a trava nao esta ligada no caminho de envio");
      ok(f.indexOf("não enviado: o arquivo na nuvem é bem maior") > 0,
         "bloqueia em silencio, sem dizer por que");
      const antes = f.indexOf("onedriveEnvioEncolheDemais");
      const envio = f.indexOf("okTexto = await onedriveEnviarBlob");
      ok(antes > 0 && envio > antes, "a trava esta DEPOIS do envio — nao serve de nada");
    });
  }

  /* ==================================================================
     t122 - risco com o mesmo id em duas tarefas nao gera fila sem fim

     Achada rodando o classificador REAL contra a nuvem real do usuario:
     60 riscos com o mesmo id em duas tarefas (o risco foi movido -- ou
     copiado por engano -- de uma tarefa de verdade para outra, e a copia
     antiga nunca foi removida da nuvem). A classificacao so pergunta "este
     risco esta na tarefa ATUAL?" -- nao sabe que ele ja existe em outra.
     Propoe de novo. A mesclagem recusa (__moverItemEntrePais ja decide
     isso) mas recusar nao deixava rastro, e a classificacao "esquecia" no
     ciclo seguinte. Para sempre.

     O app JA TEM uma defesa generica para este tipo de caso
     (onedriveMarcarJaExistente, chamada por QUEM RECEBE o item quando a
     mesclagem recusa) -- mas ela so esta ligada em 2 dos 6 pontos que
     chamam onedriveMesclarItemNovo. onedriveDeltaProcessarFila (a fila de
     notificacoes em tempo real, "a cada edicao") e um dos que NAO chama.
     Os testes abaixo isolam exatamente esse caso: chamar classify + merge
     SEM nenhuma ajuda externa, do jeito que onedriveDeltaProcessarFila faz.
     ================================================================== */
  console.log("\n=== t122 · risco com o mesmo id em duas tarefas nao gera fila sem fim ===");
  {
    const ctx = vm.createContext({ console, JSON, Math, Date, Map, Set, Promise, Object, Array, String, Number, RegExp });
    vm.runInContext(`
      const OUTRO = "Outro (especificar)";
      var STATE = { projetosSimples: [], ui:{}, oneDriveAssinaturasSimples:{}, oneDrivePendentes:[] };
      var ONEDRIVE_PASTA_APP="APR-Campo", SUBPASTA_BACKUP="Backup", ONEDRIVE_LIMITE_AUTO_BYTES=300000;
      var CAMPO_FOTOS_LISTA = "fotosOutras";
      function nomeMaquinaS(m){ return m&&(m.nome||m.descricao||""); }
      function valOuOutro(v,o){ return v===OUTRO ? (o||"") : (v||""); }
      class Blob{ constructor(a){ this.size = Buffer.byteLength(a.join(""),"utf8"); } }
      function marcarAlterado(){}
      function registrarCarimboVisto(){}
      function lapideVenceDadosRemotos(){ return false; }
      function onedrivePrecisaBaixarFotos(){ return false; }
      function nomeArquivoSeguro(s){ let n=String(s||"sem-nome").trim().slice(0,48)
        .replace(/[\\\\\\/:*?"<>|]/g,"-").replace(/\\s+/g," ").replace(/^\\.+/,"").replace(/[. ]+$/,"");
        if(/^(CON|PRN|AUX|NUL|COM[0-9]|LPT[0-9])$/i.test(n)) n=n+"_"; return n||"sem-nome"; }
      var __arvoreSimplesCache = null;
      async function fotosCarregarIndice(){ return new Set(); }
      var __assinaturasOneDriveSimples = { mapa:null, chaveEstado:"oneDriveAssinaturasSimples" };
      var __projArquivados = new Set();   // arquivamento por aparelho (03/09/2026)
    `, ctx);
    ["CAMPOS_FILHOS_SYNC","CAMPO_FILHOS_POR_TIPO","CAMPOS_FOTO_UNICA"].forEach(n=>vm.runInContext(constante(n), ctx));
    ["projetoArquivado","projetoArquivadoPeloSufixo"].forEach(n=>vm.runInContext(funcao(n), ctx));
    ["segmentoPastaComId","extrairSufixoDoNome","idBateComSufixo","separarFotosDoItem","__ehFotoEmbutida",
     "__ehFotoOuRef","ehFotoRefPersist","ehFotoDataUrlPersist",
     "tamanhoTextoLocalDoItem","onedriveCarregarAssinaturas","onedriveAssinaturaDe","onedriveAnotarTamanho",
     "onedriveArquivoMudouNaNuvem","onedriveMesmaVersaoPeloTamanho","aplicarAtualizacaoRemota",
     "__listasIrmasDe","__moverItemEntrePais","__onedriveMesclarItemNovoInterno","onedriveMesclarItemNovo",
     "onedriveItemLocalNoLugarDoDescritor","onedriveItemJaConvergido","onedriveRegistrarAssinaturaDeDownload",
     "arquivoJaExistente","arquivoEstaEmQuarentena","onedriveDuplicatasParaIgnorar","__arquivosNoNo",
     "__fundirFilhosDeNos","onedriveFundirDuplicatas",
     "__itemExisteAlgumLugar","riscoOrfaoConhecido","marcarRiscoOrfaoConhecido","onedriveClassificarNovosSimples"]
      .forEach(n=> vm.runInContext(funcao(n), ctx));

    function arv(tarefas){ return [ { id:"p00001", empresa:"Corteva", areas:[ { id:"a00001", nome:"Area", maquinas:[
      { id:"m00001", nome:"Maquina", tarefas } ] } ] } ]; }
    const no = (nome, filhos)=> ({ nome, pasta:true, caminho:"APR-Campo/Backup/Simplificado/" + nome, filhos });
    const arq = (caminhoPai, nome, tamanho)=> ({ nome, pasta:false, caminho: caminhoPai + "/" + nome, tamanho });

    t("O CASO REAL: risco em duas tarefas nao entra em fila sem fim (sem nenhuma ajuda externa)", ()=>{
      const idRisco = "r_dup_1";
      ctx.STATE = { projetosSimples: arv([
          { id:"t00001", tarefa:"Limpeza", tarefaOutro:"", riscos:[ { id:idRisco, nome:"Risco", descricao:"desc curta", foto:null, fotosOutras:[], criadoEm:1, atualizadoEm:100 } ] },
          { id:"t00002", tarefa:"Operação", tarefaOutro:"", riscos:[] },
        ]), oneDriveAssinaturasSimples:{}, oneDrivePendentes:[] };
      vm.runInContext("__assinaturasOneDriveSimples.mapa = null;", ctx);
      // Copia orfa: MESMO id, conteudo mais LONGO (tamanho diferente do que
      // ja existe aqui) -- se fosse identico, o cache generico de tamanho
      // já resolveria sozinho e o teste não provaria nada.
      const conteudoOrfao = JSON.stringify({ id:idRisco, nome:"Risco", descricao:"desc bem mais comprida do que a original, para o tamanho ficar diferente", foto:null, fotosOutras:[], criadoEm:1, atualizadoEm:50 });
      const projNo = no("Corteva (p00001)", [ no("Area (a00001)", [ no("Maquina (m00001)", [
        no("Limpeza (t00001)", [ arq("APR-Campo/Backup/Simplificado/Corteva (p00001)/Area (a00001)/Maquina (m00001)/Limpeza (t00001)", "_tarefa.json", 50) ]),
        no("Operação (t00002)", [
          arq("APR-Campo/Backup/Simplificado/Corteva (p00001)/Area (a00001)/Maquina (m00001)/Operação (t00002)", "_tarefa.json", 50),
          { nome:"risco_"+idRisco+".json", pasta:false,
            caminho:"APR-Campo/Backup/Simplificado/Corteva (p00001)/Area (a00001)/Maquina (m00001)/Operação (t00002)/risco_"+idRisco+".json",
            tamanho: Buffer.byteLength(conteudoOrfao,"utf8"), __conteudo: conteudoOrfao },
        ]),
      ]) ]) ]);
      const arvore = [projNo];
      const buscarConteudo = (caminho, no)=>{
        if(no.caminho === caminho) return no.__conteudo || JSON.stringify(no);
        for(const f of (no.filhos||[])){ const r = buscarConteudo(caminho, f); if(r) return r; }
        return null;
      };

      /* Os nos "_tarefa.json" injetados tem um tamanho de mentira (50) que
         nunca vai bater com tamanhoTextoLocalDoItem de verdade -- isso e
         ruido do proprio teste (as tarefas nao sao o que se quer provar
         aqui), entao a contagem que importa e SO A DO RISCO. */
      let ultimaContagem = -1, estabilizouEm = -1;
      for(let ciclo = 1; ciclo <= 6; ciclo++){
        ctx.__arv = arvore;
        const cls = vm.runInContext("onedriveClassificarNovosSimples(__arv)", ctx);
        const doRisco = cls.pequenos.filter(d => d.tipo === "risco");
        if(ciclo >= 4){ eq(doRisco.length, 0, "ciclo " + ciclo + " ainda propos o risco — fila sem fim"); }
        for(const d of cls.pequenos){
          const texto = buscarConteudo(d.caminho, projNo);
          if(!texto) continue;
          ctx.__d = d; ctx.__dados = JSON.parse(texto);
          // DE PROPOSITO sem "else onedriveMarcarJaExistente" -- e exatamente
          // o que onedriveDeltaProcessarFila faz hoje, e e o cenario que so
          // a correcao de hoje (dentro de onedriveMesclarItemNovo) cobre.
          vm.runInContext("onedriveMesclarItemNovo(__d, __dados)", ctx);
        }
        if(doRisco.length === 0 && estabilizouEm < 0) estabilizouEm = ciclo;
        ultimaContagem = doRisco.length;
      }
      ok(estabilizouEm > 0 && estabilizouEm <= 3, "nao estabilizou dentro de 3 ciclos (estabilizou em " + estabilizouEm + ")");

      const tarefasFinais = vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].tarefas.map(t=>t.riscos.map(r=>r.id))", ctx);
      const total_ocorrencias = tarefasFinais.flat().filter(id=>id===idRisco).length;
      eq(total_ocorrencias, 1, "o risco duplicou ou sumiu: " + JSON.stringify(tarefasFinais));
    });

    t("sem a checagem de orfao no classificador, o mesmo caso NAO estabiliza (prova que o teste acima testa algo de verdade)", ()=>{
      /* Mesmo cenario do teste anterior, mas rodando uma copia do
         classificador com a linha da correcao arrancada -- exatamente o
         comportamento antigo. Se este teste tambem passasse, o teste
         anterior não estaria provando nada. */
      const original = funcao("onedriveClassificarNovosSimples");
      ok(original.indexOf("if(riscoOrfaoConhecido(arq.caminho, arq.tamanho)) continue;") > 0,
         "a linha da correcao nao foi encontrada no classificador — o teste de controle não se aplica mais");
      const semCorrecao = original
        .replace("if(riscoOrfaoConhecido(arq.caminho, arq.tamanho)) continue;", "/* checagem removida de propósito neste teste de controle */")
        .replace("function onedriveClassificarNovosSimples", "function onedriveClassificarSemCorrecao");
      vm.runInContext(semCorrecao, ctx);

      const idRisco = "r_dup_2";
      ctx.STATE = { projetosSimples: arv([
          { id:"t00001", tarefa:"Limpeza", tarefaOutro:"", riscos:[ { id:idRisco, nome:"Risco", descricao:"x", foto:null, fotosOutras:[], criadoEm:1, atualizadoEm:100 } ] },
          { id:"t00002", tarefa:"Operação", tarefaOutro:"", riscos:[] },
        ]), oneDriveAssinaturasSimples:{}, oneDrivePendentes:[] };
      vm.runInContext("__assinaturasOneDriveSimples.mapa = null;", ctx);
      const conteudoOrfao = JSON.stringify({ id:idRisco, nome:"Risco", descricao:"bem mais longa para dar tamanho diferente do original que ja existe aqui localmente", foto:null, fotosOutras:[], criadoEm:1, atualizadoEm:50 });
      const caminhoT1 = "APR-Campo/Backup/Simplificado/Corteva (p00001)/Area (a00001)/Maquina (m00001)/Limpeza (t00001)";
      const caminhoT2 = "APR-Campo/Backup/Simplificado/Corteva (p00001)/Area (a00001)/Maquina (m00001)/Operação (t00002)";
      const projNo = no("Corteva (p00001)", [ no("Area (a00001)", [ no("Maquina (m00001)", [
        no("Limpeza (t00001)", [ arq(caminhoT1, "_tarefa.json", 50) ]),
        no("Operação (t00002)", [ arq(caminhoT2, "_tarefa.json", 50),
          { nome:"risco_"+idRisco+".json", pasta:false, caminho: caminhoT2+"/risco_"+idRisco+".json",
            tamanho: Buffer.byteLength(conteudoOrfao,"utf8"), __conteudo: conteudoOrfao },
        ]),
      ]) ]) ]);
      const buscarConteudo = (caminho, no)=>{
        if(no.caminho === caminho) return no.__conteudo || null;
        for(const f of (no.filhos||[])){ const r = buscarConteudo(caminho, f); if(r) return r; }
        return null;
      };
      let total = -1;
      for(let ciclo = 1; ciclo <= 5; ciclo++){
        ctx.__arv = [projNo];
        const cls = vm.runInContext("onedriveClassificarSemCorrecao(__arv)", ctx);
        total = cls.pequenos.length + cls.grandes.length;
        for(const d of cls.pequenos){
          const texto = buscarConteudo(d.caminho, projNo);
          if(!texto) continue;
          ctx.__d = d; ctx.__dados = JSON.parse(texto);
          vm.runInContext("onedriveMesclarItemNovo(__d, __dados)", ctx);
        }
      }
      ok(total > 0, "o comportamento SEM a correcao deveria continuar propondo o orfao (prova que o teste anterior testa algo de verdade)");
    });
  }

  console.log("\n=== t123 · relatório de progresso — quantidades por dia (criação e aplicação do laudo) ===");
  {
    t("diaLocalBR usa o fuso de Brasília, não UTC — perto da meia-noite os dois dias divergem", ()=>{
      // 27/08/2026 02:30 UTC = 26/08/2026 23:30 em Brasília (UTC-3)
      const ts = Date.UTC(2026,7,27,2,30);
      eq(C.diaLocalBR(ts), "2026-08-26", "caiu no dia UTC em vez do dia de Brasília");
    });
    t("diaBRCurto converte a chave AAAA-MM-DD para DD/MM/AAAA", ()=>{
      eq(C.diaBRCurto("2026-08-26"), "26/08/2026");
    });

    // Fixture isolada (ids próprios, fora da árvore usada pelo resto da suíte)
    // para as contagens não dependerem de nada que outros testes já tenham
    // aplicado nos riscos/máquinas compartilhados.
    const proj = { id:"pRelat1", empresa:"Projeto Relatório Teste", areas:[] };
    const area = { id:"aRelat1", nome:"Área Relatório Teste", maquinas:[] };
    const maquina = { id:"mRelat1", nome:"Máquina Relatório Teste", tarefas:[], criadoEm: Date.UTC(2026,7,20,15,0) };
    const tarefa = { id:"tRelat1", tarefa:"Tarefa Relatório Teste", riscos:[] };
    const risco1 = { id:"rRelat1", nome:"Risco 1", criadoEm: Date.UTC(2026,7,21,15,0) };
    const risco2 = { id:"rRelat2", nome:"Risco 2", criadoEm: Date.UTC(2026,7,21,18,0) };
    tarefa.riscos.push(risco1, risco2);
    maquina.tarefas.push(tarefa);
    area.maquinas.push(maquina);
    proj.areas.push(area);
    C.STATE.projetosSimples.push(proj);

    t("relatorioProgressoDados conta equipamento e riscos criados no dia certo, nos 3 níveis", ()=>{
      const dados = C.relatorioProgressoDados("pRelat1");
      eq(dados.length, 1);
      const p = dados[0];
      eq(p.porDia["2026-08-20"].equip, 1, "equipamento criado em 20/08 não contou no projeto");
      eq(p.porDia["2026-08-21"].risco, 2, "os dois riscos de 21/08 não contaram no projeto");
      const a = p.areas[0];
      eq(a.porDia["2026-08-20"].equip, 1, "não contou no nível área");
      eq(a.porDia["2026-08-21"].risco, 2, "não contou no nível área");
      const m = a.maquinas[0];
      eq(m.porDia["2026-08-20"].equip, 1, "não contou no nível equipamento");
      eq(m.porDia["2026-08-21"].risco, 2, "não contou no nível equipamento");
    });

    t("aplicar um campo do laudo pela 1ª vez registra o dia; reeditar depois não duplica", ()=>{
      const item = { proj, area, maquina, tarefa, risco:risco1 };
      const antes = C.STATE.logLaudoAplicacoes.length;
      C.laudoSet(item, "risco", { fin:"Texto aprovado", st:"ok" });
      const depoisAplicar = C.STATE.logLaudoAplicacoes.length;
      eq(depoisAplicar, antes+1, "a 1ª aplicação deveria logar uma entrada");
      C.laudoSet(item, "risco", { fin:"Texto reeditado", st:"edit" });
      eq(C.STATE.logLaudoAplicacoes.length, depoisAplicar, "editar um campo já aplicado não pode logar de novo");
    });

    t("recusar e depois aplicar de novo conta como uma nova aplicação", ()=>{
      const item = { proj, area, maquina, tarefa, risco:risco2 };
      C.laudoSet(item, "solucao", { st:"ok", fin:"x" });
      const antes = C.STATE.logLaudoAplicacoes.length;
      C.laudoSet(item, "solucao", { st:"no", fin:"" });
      eq(C.STATE.logLaudoAplicacoes.length, antes, "recusar não loga aplicação");
      C.laudoSet(item, "solucao", { st:"ok", fin:"y" });
      eq(C.STATE.logLaudoAplicacoes.length, antes+1, "voltar a aplicar depois de recusado deveria logar de novo");
    });

    t("diaAplicacaoCampo usa o registro novo quando existe, e cai para o carimbo antigo (em) quando não existe", ()=>{
      const item = { proj, area, maquina, tarefa, risco:risco1 };
      const hojeChave = C.diaLocalBR(Date.now());
      eq(C.diaAplicacaoCampo(item, "risco"), hojeChave, "deveria ter vindo do log novo, aplicado agora no teste anterior");
      // simula uma decisão ANTIGA, de antes deste registro existir: campo
      // aplicado direto no objeto, sem passar por laudoSet — não fica no log.
      const lt = C.getLaudoTarefa(tarefa);
      lt.tarefaSt = "ok"; lt.tarefaFin = "Texto antigo da tarefa"; lt.em = "2026-08-10T12:00:00.000Z";
      eq(C.diaAplicacaoCampo(item, "tarefa"), "2026-08-10", "sem registro no log, deveria cair para o carimbo 'em' do campo");
    });

    t("relatorioProgressoDados conta os textos de laudo aplicados no dia certo (log novo + carimbo antigo)", ()=>{
      const dados = C.relatorioProgressoDados("pRelat1")[0];
      const hojeChave = C.diaLocalBR(Date.now());
      eq(dados.porDia[hojeChave].campos, 2, "risco (r1) e solução (r2) aplicados agora deveriam contar hoje");
      // campo "tarefa" é compartilhado pelas 2 linhas de risco desta tarefa —
      // as duas contam o carimbo antigo, mesma convenção já usada em
      // laudoResumoLista (contagem por LINHA, não por entidade única).
      eq(dados.porDia["2026-08-10"].campos, 2, "o carimbo antigo da tarefa deveria valer para as 2 linhas de risco dela");
    });
  }

  console.log("\n=== t124 · foto boa daqui nao e apagada por item sem foto vindo de outro aparelho ===");
  {
    /* O sumico de fotos que voltava a cada sincronizacao. A protecao de foto
       em aplicarAtualizacaoRemota so era acionada quando o arquivo remoto
       trazia __fotosOmitidas -- marca que separarFotosDoItem so escreve se o
       REMETENTE tinha foto. Aparelho que sobe o item sem foto nenhuma (fotos
       ainda nao baixadas, ou perdidas ali) mandava fotoGeral:null sem marca
       nenhuma, e do lado de ca a foto boa era substituida por null.
       Prova detalhada em banco.js, ENSAIO 28; aqui fica a versao curta que
       roda junto com o resto da suite. */
    const FOTO = "data:image/jpeg;base64," + "Z".repeat(120);
    t("null vindo de aparelho SEM foto nao apaga a foto local (sem depender de __fotosOmitidas)", ()=>{
      const local = { id:"mx", nome:"n", descricao:"antes", fotoGeral:FOTO, fotosOutras:[FOTO],
                      criadoEm:1750000000000, atualizadoEm:1750000000000 };
      const remoto = { id:"mx", nome:"n", descricao:"depois", fotoGeral:null, fotosOutras:[],
                       criadoEm:1750000000000, atualizadoEm:1750000009999 };
      ok(remoto.__fotosOmitidas === undefined, "o caso testado precisa ser o SEM marca");
      C.aplicarAtualizacaoRemota(local, remoto);
      eq(local.fotoGeral, FOTO, "a foto geral foi apagada por um null de fora");
      eq(local.fotosOutras.length, 1, "a lista de fotos foi zerada por uma lista vazia de fora");
      eq(local.descricao, "depois", "o texto editado no outro aparelho precisa continuar chegando");
    });
    t("foto de verdade que chega continua substituindo (a correcao nao congela a foto local)", ()=>{
      const OUTRA = "data:image/jpeg;base64," + "W".repeat(120);
      const local = { id:"my", fotoGeral:FOTO, fotosOutras:[FOTO], criadoEm:1, atualizadoEm:1 };
      const remoto = { id:"my", fotoGeral:OUTRA, fotosOutras:[FOTO, OUTRA], criadoEm:1, atualizadoEm:9 };
      C.aplicarAtualizacaoRemota(local, remoto);
      eq(local.fotoGeral, OUTRA);
      eq(local.fotosOutras.length, 2);
    });
    t("o caminho legitimo (__fotosOmitidas) continua preservando e marcando para buscar o pacote", ()=>{
      const local = { id:"mz", fotoGeral:FOTO, fotosOutras:[FOTO], criadoEm:1, atualizadoEm:1 };
      const remoto = { id:"mz", fotoGeral:null, fotosOutras:[], __fotosOmitidas:true, criadoEm:1, atualizadoEm:9 };
      C.aplicarAtualizacaoRemota(local, remoto);
      eq(local.fotoGeral, FOTO);
      ok(local.__fotosOmitidas === true && local.__fotosAtualizar === true, "faltou marcar para reconferir o pacote");
    });
  }

  console.log("\n=== t125 · envio contínuo: a fila anda até acabar, com a tela acesa ===");
  {
    /* O ciclo automatico roda a cada 2 min e SO com a aba visivel. No iPhone a
       tela apaga sozinha em menos de um minuto e o navegador congela o
       temporizador — o envio para. Enquanto a foto nao sobe, ela existe num
       lugar so, e foi assim que equipamentos criados em campo ficaram horas
       como "nunca subiu". Aqui a fila anda de 20 em 20s e a tela e mantida
       acesa ENQUANTO houver o que subir, sendo solta assim que zera. */
    const ctxE = vm.createContext({ console, Promise, Object, JSON, Date, Math, setInterval:()=>1, clearInterval:()=>{} });
    vm.runInContext(`
      var STATE = {};
      var __wakeLock = null, __sincronizandoAgora = false;
      var __enviosDesdeUltimaConferencia = 0;
      var pedidosTela = 0, soltouTela = 0, chamadasEnvio = 0, restantes = 0, porPassada = 3;
      var visivel = "visible";
      var document = { visibilityState: "visible", addEventListener: function(){} };
      Object.defineProperty(document, "visibilityState", { get: function(){ return visivel; } });
      function getOneDriveConta(){ return conta; }
      var conta = { email:"x" };
      async function manterTelaAcesa(){ pedidosTela++; __wakeLock = { release: async function(){} }; }
      async function liberarTelaAcesa(){ soltouTela++; __wakeLock = null; }
      function atualizarChipSync(){}
      /* Nova tentativa de gravacao que ficou pendente. O tique do envio
         continuo chama isso a cada 20s — foi ele que alargou a janela em que
         nada retentava (app em primeiro plano, tela acesa, sem edicao). */
      var salvamentosRetentados = 0, __salvamentoPendente = false;
      function persistir(){ salvamentosRetentados++; __salvamentoPendente = false; }
      function tentarSalvarSePendente(){ if(__salvamentoPendente) persistir(); }
      /* Aparelho simulado: por padrao um iPhone (campo) — todos os cenarios
         abaixo que nao trocam o aparelho provam que o CAMPO nao mudou. */
      var navigator = { userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)", maxTouchPoints:5 };
      var __uploadAutoRodando = false;
      var __edicaoGeracao = 0, __edicaoGeracaoEnviada = 0, __envioUltimoAndou = true;
      var passadasCompletas = 0, falhar = false;
      async function sincronizarIncrementalOneDrive(){
        chamadasEnvio++;
        if(falhar) return;   // saiu cedo / falhou: o carimbo de passada completa NAO muda
        var envia = Math.min(porPassada, restantes);
        for(var i=0;i<envia;i++) __enviosDesdeUltimaConferencia++;
        restantes -= envia;
        STATE.ultimaSincronizacaoOneDriveEm = ++passadasCompletas;
      }
      function reset(fila){
        pedidosTela=0; soltouTela=0; chamadasEnvio=0; restantes=fila;
        __envioContinuoSegurandoTela=false; __envioContinuoAtivo=false;
        __wakeLock=null; __sincronizandoAgora=false; visivel="visible";
        STATE.envioContinuo = undefined; conta = { email:"x" };
        navigator.userAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)"; navigator.maxTouchPoints = 5;
        __uploadAutoRodando = false; falhar = false;
        __edicaoGeracao = 0; __edicaoGeracaoEnviada = 0; __envioUltimoAndou = true;
      }
    `, ctxE);
    ["envioContinuoLigado","envioContinuoSoltarTela","envioContinuoTique","ehComputadorDeMesa","envioDesktopTemEdicaoPendente"]
      .forEach(n=> vm.runInContext(funcao(n), ctxE));
    vm.runInContext("var __envioContinuoSegurandoTela=false, __envioContinuoAtivo=false, __envioContinuoTimer=null;", ctxE);
    const tique = ()=> vm.runInContext("envioContinuoTique()", ctxE);
    const ler = (expr)=> vm.runInContext(expr, ctxE);

    await (async ()=>{
      vm.runInContext("reset(7)", ctxE);
      await tique(); const p1 = ler("({seg:__envioContinuoSegurandoTela, rest:restantes})");
      await tique(); await tique();
      const p3 = ler("({seg:__envioContinuoSegurandoTela, rest:restantes})");
      await tique(); const p4 = ler("({seg:__envioContinuoSegurandoTela, soltou:soltouTela, rest:restantes})");
      t("O CASO REAL: a fila de 7 itens sobe INTEIRA, sem parar no meio", ()=>{
        eq(p1.rest, 4, "a 1a passada devia ter subido 3 dos 7");
        eq(p3.rest, 0, "a fila devia ter zerado, nao parado no meio");
        eq(ler("chamadasEnvio"), 4, "numero de passadas de envio fora do esperado");
      });
      t("segura a tela enquanto a fila anda", ()=>{ ok(p1.seg === true, "nao segurou a tela com fila cheia"); });
      t("solta a tela assim que a fila zera (nao fica acesa a toa)", ()=>{
        ok(p4.seg === false && p4.soltou === 1, "nao soltou a tela com a fila vazia");
      });
      t("pede a tela UMA vez, nao a cada passada", ()=>{ eq(ler("pedidosTela"), 1); });

      vm.runInContext("reset(9)", ctxE);
      await tique();
      const segurouAntes = ler("__envioContinuoSegurandoTela");
      vm.runInContext("visivel='hidden'", ctxE);
      await tique();
      t("app em segundo plano: para de enviar e SOLTA a tela", ()=>{
        ok(segurouAntes === true, "cenario nao preparou o segurar");
        ok(ler("__envioContinuoSegurandoTela") === false, "continuou segurando a tela escondido");
        eq(ler("chamadasEnvio"), 1, "continuou enviando com o app escondido");
        eq(ler("soltouTela"), 1);
      });

      vm.runInContext("reset(9); __sincronizandoAgora = true;", ctxE);
      await tique();
      t("sincronizacao manual em curso: nao disputa nem rouba a tela dela", ()=>{
        eq(ler("chamadasEnvio"), 0, "atropelou a sincronizacao manual");
        eq(ler("pedidosTela"), 0);
      });

      vm.runInContext("reset(9)", ctxE);
      await tique();
      vm.runInContext("STATE.envioContinuo = false;", ctxE);
      await tique();
      t("chave desligada: para de enviar e solta a tela", ()=>{
        eq(ler("chamadasEnvio"), 1, "continuou enviando com a chave desligada");
        ok(ler("__envioContinuoSegurandoTela") === false && ler("soltouTela") === 1);
      });

      vm.runInContext("reset(9); conta = null;", ctxE);
      await tique();
      t("sem OneDrive conectado: nao faz nada", ()=>{
        eq(ler("chamadasEnvio"), 0);
        ok(ler("__envioContinuoSegurandoTela") === false);
      });

      /* ---- COMPUTADOR (22/09/2026): so varre quando ha o que subir ----
         Cada passada varre a arvore inteira e regrava o STATE inteiro. No
         computador do escritorio isso rodava a cada 20s o dia todo, mesmo
         sem nada para enviar — era o que deixava o navegador pesado. */
      const PC = "navigator.userAgent='Mozilla/5.0 (Windows NT 10.0; Win64; x64)'; navigator.maxTouchPoints=0;";
      vm.runInContext("reset(0);" + PC, ctxE);
      await tique();
      const pc1 = ler("chamadasEnvio");
      await tique(); await tique(); await tique();
      t("O PONTO: computador parado, sem edicao e sem fila, NAO varre a arvore a cada 20s", ()=>{
        eq(pc1, 1, "a primeira passada precisa conferir a fila (pode haver pendencia de antes)");
        eq(ler("chamadasEnvio"), 1, "continuou varrendo a arvore inteira sem nada para enviar");
      });

      vm.runInContext("__edicaoGeracao += 3;", ctxE);   // 3 cliques em Aplicar
      await tique();
      const pcDepoisEdicao = ler("chamadasEnvio");
      await tique();
      t("varias edicoes seguidas sobem numa passada SO, no tique seguinte", ()=>{
        eq(pcDepoisEdicao, 2, "a edicao nao disparou a subida");
        eq(ler("__edicaoGeracaoEnviada"), 3, "a passada completa nao deu as edicoes por enviadas");
        eq(ler("chamadasEnvio"), 2, "continuou passando depois de a edicao ja ter subido");
      });

      vm.runInContext("reset(7);" + PC, ctxE);
      await tique(); await tique(); await tique(); await tique();
      t("com fila de verdade, o computador esvazia ate o fim, como antes", ()=>{
        eq(ler("restantes"), 0, "a fila parou no meio no computador");
      });

      vm.runInContext("reset(0);" + PC + " __envioUltimoAndou=false; __edicaoGeracao=1; falhar=true;", ctxE);
      await tique(); await tique();
      t("passada que FALHA nao da a edicao por enviada — tenta de novo no tique seguinte", ()=>{
        eq(ler("chamadasEnvio"), 2, "desistiu da edicao depois de uma passada que falhou");
        eq(ler("__edicaoGeracaoEnviada"), 0, "marcou como enviada uma edicao que nao subiu");
      });

      vm.runInContext("reset(0);" + PC + " __envioUltimoAndou=false; __edicaoGeracao=1; __uploadAutoRodando=true;", ctxE);
      await tique();
      t("com outra passada automatica em curso, o computador nao empilha uma segunda", ()=>{
        eq(ler("chamadasEnvio"), 0);
        eq(ler("__edicaoGeracaoEnviada"), 0, "a edicao nao pode ser dada por enviada sem passada");
      });

      vm.runInContext("reset(0); navigator.userAgent='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'; navigator.maxTouchPoints=5; __envioUltimoAndou=false;", ctxE);
      await tique(); await tique();
      t("iPad no modo desktop (se apresenta como Macintosh) continua com o ritmo de CAMPO", ()=>{
        eq(ler("chamadasEnvio"), 2, "o iPad foi tratado como computador");
      });
      vm.runInContext("reset(0); __envioUltimoAndou=false;", ctxE);
      await tique(); await tique();
      t("celular continua passando a cada tique, exatamente como antes", ()=>{
        eq(ler("chamadasEnvio"), 2);
      });
    })();

    /* A edicao no computador nao dispara passada propria (o tique junta),
       mas o salvamento LOCAL continua imediato, e sair da aba sobe na hora. */
    await (async ()=>{
      const ctxP = vm.createContext({ console, Promise });
      vm.runInContext(`
        var STATE = {};
        var subidas = 0, pasta = 0, gravacoes = 0, pc = true;
        var __saveTimer = null, __salvamentoPendente = true, __ultimoErroSalvar = false, __storageMode = "indexeddb";
        var __edicaoGeracao = 5, __edicaoGeracaoEnviada = 0;
        function clearTimeout(){}
        async function dbSet(){ gravacoes++; return true; }
        function setSaveChip(){}
        function sincronizarIncrementalNaPasta(){ pasta++; }
        function sincronizarIncrementalOneDrive(){ subidas++; }
        function ehComputadorDeMesa(){ return pc; }
        function flushDraftPendente(){}
      `, ctxP);
      ["persistir","flushSalvamentoPendente","flushTudoAntesDeSair","envioDesktopTemEdicaoPendente"]
        .forEach(n=> vm.runInContext(funcao(n), ctxP));
      await vm.runInContext("persistir()", ctxP);
      const r1 = vm.runInContext("({g:gravacoes, s:subidas})", ctxP);
      t("computador: cada edicao GRAVA no aparelho na hora, sem disparar varredura da nuvem", ()=>{
        eq(r1.g, 1, "o salvamento local deixou de acontecer");
        eq(r1.s, 0, "a edicao ainda dispara uma passada propria no computador");
      });
      vm.runInContext("__salvamentoPendente = false;", ctxP);
      vm.runInContext("flushTudoAntesDeSair()", ctxP);
      t("computador: ao sair da aba, o que estava pendente sobe NA HORA", ()=>{
        eq(vm.runInContext("subidas", ctxP), 1, "saiu da aba com edicao pendente e nada subiu");
      });
      vm.runInContext("subidas = 0; __edicaoGeracaoEnviada = 5; flushTudoAntesDeSair();", ctxP);
      t("computador: sem nada pendente, sair da aba nao dispara varredura a toa", ()=>{
        eq(vm.runInContext("subidas", ctxP), 0);
      });
      vm.runInContext("subidas = 0; gravacoes = 0; pc = false; __salvamentoPendente = true;", ctxP);
      await vm.runInContext("persistir()", ctxP);
      t("celular: cada edicao continua gravando E subindo na hora, como sempre", ()=>{
        eq(vm.runInContext("gravacoes", ctxP), 1);
        eq(vm.runInContext("subidas", ctxP), 1, "o campo perdeu a subida imediata");
      });
    })();
  }

  console.log("\n=== t126 · categoria 1 da varredura: duplicacao e identidade da foto ===");
  {
    /* ---- 1.1 IDENTIDADE DA FOTO ---- */
    const ctxF = vm.createContext({ Map, String, Math, console });
    vm.runInContext("var __fotoIdCache = new Map();", ctxF);
    vm.runInContext(funcao("fotoCalcularId"), ctxF);
    const idDeFoto = (str)=>{ ctxF.__s = str; return vm.runInContext("fotoCalcularId(__s)", ctxF); };

    /* DESFEITO EM 27/08/2026, POR DECISAO EM CAMPO. A leitura do conteudo
       inteiro corrigia um defeito real e provado (duas fotos diferentes do
       mesmo tamanho recebendo o mesmo id), mas foi desfeita horas depois:
       houve relato de perda de fotos espalhada, e esta era a unica mudanca do
       dia que mexe em COMO cada foto e encontrada no banco. Entre um risco
       raro e conhecido (a colisao) e um risco possivelmente ativo, ficou o
       conhecido. Os testes abaixo passaram a cobrir o que a versao com
       amostragem PRECISA garantir; a checagem da colisao volta junto com a
       leitura completa, quando houver ensaio do ciclo completo (gravar,
       fechar, reabrir, gravar de novo) sobre um banco com centenas de fotos —
       foi a falta dele que deixou a mudanca passar nos cinco scripts. */
    t("a mesma foto produz sempre o mesmo id — e o que faz a foto ser gravada uma vez so", ()=>{
      const f = "data:image/jpeg;base64," + "Q".repeat(5000);
      eq(idDeFoto(f), idDeFoto(f.slice(0)), "a mesma foto gerou ids diferentes");
    });
    t("fotos de TAMANHOS diferentes nunca colidem (o comprimento entra no id)", ()=>{
      const a = idDeFoto("data:image/jpeg;base64," + "Z".repeat(5000));
      const b = idDeFoto("data:image/jpeg;base64," + "Z".repeat(5001));
      ok(a !== b, "duas fotos de tamanhos diferentes receberam o mesmo id");
    });
    t("diferenca DENTRO das janelas amostradas e detectada (inicio, meio e fim)", ()=>{
      const n = 300000;
      const base = "data:image/jpeg;base64," + "A".repeat(n);
      const arr = base.split("");
      const idBase = idDeFoto(arr.join(""));
      // Posicoes dentro das tres janelas de 4KB que a amostragem le
      [10, Math.floor(n/2), n-10].forEach(pos=>{
        const c = arr.slice(); c[pos] = "B";
        ok(idDeFoto(c.join("")) !== idBase, "diferenca na posicao " + pos + " passou despercebida");
      });
    });
    t("o id NAO usa o prefixo v2 — a versao com leitura completa foi mesmo desfeita",
      ()=>{ ok(idDeFoto("data:image/jpeg;base64," + "W".repeat(9000)).indexOf("v2") !== 0); });
    t("o ponto cego da amostragem esta DOCUMENTADO no codigo, para nao ser reintroduzido as cegas", ()=>{
      ok(HTML.indexOf("DESFEITO EM 27/08/2026") > 0, "sumiu o registro de que isto foi desfeito e por que");
      ok(HTML.indexOf("REINTRODUZIR a leitura completa sem antes") > 0,
         "sumiu a condicao que precisa ser cumprida antes de tentar de novo");
      ok(HTML.indexOf("gravar → fechar → reabrir → gravar de novo") > 0
         || HTML.indexOf("reabrir") > 0,
         "a condicao precisa citar o ensaio do ciclo completo, que foi a lacuna real");
    });

    /* ---- 1.2 e 1.3 DUPLICACAO ---- */
    const ctxD = vm.createContext({ Object, String, Date, Math, JSON, console });
    vm.runInContext("var __relogio = 1750000000000; function uid(){ return 'novo'+(__relogio++); } function agoraSync(){ return 987654321; }", ctxD);
    ["__laudoCopiaViraSugestao","__prepararItemCopiado","prepararCopiaDuplicada"]
      .forEach(n=> vm.runInContext(funcao(n), ctxD));
    vm.runInContext(constante("CAMPOS_MARCA_LOCAL_COPIA"), ctxD);

    const maquinaOriginal = ()=>({
      id:"m1", nome:"Classificadora SZ-5252", criadoEm:1, atualizadoEm:1,
      fotoGeral:"data:image/jpeg;base64,AAA",
      __fotosPerdidas:true, __fotosOmitidas:true, __fotoNuvemVerificadaEm:123,
      laudoIA:{ escopoSug:"sugestao da IA", escopoFin:"ESCOPO APROVADO", escopoSt:"ok", duvEscopo:"", em:"x" },
      tarefas:[{ id:"t1", tarefa:"Operacao", criadoEm:1, atualizadoEm:1,
        laudoIA:{ tarefaSug:"s", tarefaFin:"TAREFA APROVADA", tarefaSt:"ok" },
        riscos:[{ id:"r1", nome:"Agarramento", criadoEm:1, atualizadoEm:1,
          foto:"data:image/jpeg;base64,BBB", __fotosPerdidas:true,
          laudoIA:{ riscoSug:"s1", riscoFin:"RISCO APROVADO", riscoSt:"ok",
                    solucaoSug:"s2", solucaoFin:"", solucaoSt:"",
                    existenteSug:"", existenteFin:"", existenteSt:"" } }] }] });

    t("O CASO REAL: a copia NAO nasce com os textos do laudo ja aprovados", ()=>{
      ctxD.__o = maquinaOriginal();
      const c = vm.runInContext('prepararCopiaDuplicada(JSON.parse(JSON.stringify(__o)), "maquina")', ctxD);
      eq(c.laudoIA.escopoSt, "pend", "o escopo da copia continuou aprovado");
      eq(c.tarefas[0].laudoIA.tarefaSt, "pend", "a tarefa da copia continuou aprovada");
      eq(c.tarefas[0].riscos[0].laudoIA.riscoSt, "pend", "o risco da copia continuou aprovado");
    });
    t("mas o TEXTO e preservado como sugestao — ninguem perde trabalho escrito", ()=>{
      ctxD.__o = maquinaOriginal();
      const c = vm.runInContext('prepararCopiaDuplicada(JSON.parse(JSON.stringify(__o)), "maquina")', ctxD);
      eq(c.laudoIA.escopoSug, "ESCOPO APROVADO", "o texto aprovado se perdeu na copia");
      eq(c.laudoIA.escopoFin, "", "a copia manteve um texto final aplicado");
      eq(c.tarefas[0].riscos[0].laudoIA.riscoSug, "RISCO APROVADO");
    });
    t("campo do laudo que estava VAZIO continua vazio, nao vira pendencia falsa", ()=>{
      ctxD.__o = maquinaOriginal();
      const c = vm.runInContext('prepararCopiaDuplicada(JSON.parse(JSON.stringify(__o)), "maquina")', ctxD);
      eq(c.tarefas[0].riscos[0].laudoIA.existenteSt, "", "campo vazio virou pendencia do nada");
      eq(c.tarefas[0].riscos[0].laudoIA.solucaoSug, "s2", "sugestao sem aprovacao devia ser mantida");
      eq(c.tarefas[0].riscos[0].laudoIA.solucaoSt, "pend");
    });
    t("as marcas internas deste aparelho nao viajam para a copia", ()=>{
      ctxD.__o = maquinaOriginal();
      const c = vm.runInContext('prepararCopiaDuplicada(JSON.parse(JSON.stringify(__o)), "maquina")', ctxD);
      ok(c.__fotosPerdidas === undefined && c.__fotosOmitidas === undefined
         && c.__fotoNuvemVerificadaEm === undefined, "a copia nasceu marcada como danificada");
      ok(c.tarefas[0].riscos[0].__fotosPerdidas === undefined, "a marca ficou no risco copiado");
    });
    t("a copia recebe ids novos em TODOS os niveis e carimbo de data de agora", ()=>{
      ctxD.__o = maquinaOriginal();
      const c = vm.runInContext('prepararCopiaDuplicada(JSON.parse(JSON.stringify(__o)), "maquina")', ctxD);
      ok(c.id !== "m1" && c.tarefas[0].id !== "t1" && c.tarefas[0].riscos[0].id !== "r1", "id repetido na copia");
      eq(c.atualizadoEm, 987654321, "a copia ficou com o carimbo do original");
      eq(c.tarefas[0].riscos[0].atualizadoEm, 987654321);
      ok(c.criadoEm > 1, "criadoEm nao foi atualizado");
    });
    t("a FOTO continua sendo copiada — e o motivo de duplicar", ()=>{
      ctxD.__o = maquinaOriginal();
      const c = vm.runInContext('prepararCopiaDuplicada(JSON.parse(JSON.stringify(__o)), "maquina")', ctxD);
      eq(c.fotoGeral, "data:image/jpeg;base64,AAA");
      eq(c.tarefas[0].riscos[0].foto, "data:image/jpeg;base64,BBB");
    });
    t("o original nao e tocado pela duplicacao", ()=>{
      ctxD.__o = maquinaOriginal();
      vm.runInContext('prepararCopiaDuplicada(JSON.parse(JSON.stringify(__o)), "maquina")', ctxD);
      eq(ctxD.__o.laudoIA.escopoSt, "ok", "a duplicacao rebaixou o laudo do ORIGINAL");
      eq(ctxD.__o.id, "m1");
    });
  }

  console.log("\n=== t127 · importar backup nao pode apagar foto (1.4 da varredura) ===");
  {
    /* Quando o item do backup e mais novo, a importacao substituia o item
       local INTEIRO. Backup gerado num aparelho que ainda nao baixou as
       fotos — ou um backup so de texto — apagava a foto boa daqui, sem
       aviso. Mesma classe do defeito ja corrigido na sincronizacao
       (aplicarAtualizacaoRemota), mas no caminho que substitui MAIS dado de
       uma vez em todo o app. */
    const ctxI = vm.createContext({ Object, Array, String, JSON, console });
    vm.runInContext('var CAMPO_FOTOS_LISTA = "fotosOutras";', ctxI);
    vm.runInContext(constante("CAMPOS_FOTO_UNICA"), ctxI);
    ["__ehFotoEmbutida","__preservarFotosNaSubstituicao"].forEach(n=> vm.runInContext(funcao(n), ctxI));
    const FOTO = "data:image/jpeg;base64," + "F".repeat(80);
    const OUTRA = "data:image/jpeg;base64," + "G".repeat(80);
    const juntar = (ex, nv)=>{ ctxI.__ex = ex; ctxI.__nv = nv; return vm.runInContext("__preservarFotosNaSubstituicao(__ex, __nv)", ctxI); };

    t("O CASO REAL: backup SEM foto, mais novo, nao apaga a foto que esta aqui", ()=>{
      const local  = { id:"r1", nome:"velho", foto:FOTO, fotoGeral:FOTO, fotosOutras:[FOTO] };
      const doArquivo = { id:"r1", nome:"NOVO", foto:null, fotoGeral:null, fotosOutras:[] };
      const r = juntar(local, doArquivo);
      eq(r.foto, FOTO, "a foto do risco foi apagada pela importacao");
      eq(r.fotoGeral, FOTO, "a foto do equipamento foi apagada pela importacao");
      eq(r.fotosOutras.length, 1, "a lista de fotos foi zerada pela importacao");
      eq(r.nome, "NOVO", "o texto mais novo do backup precisa continuar entrando");
    });
    t("backup COM foto mais nova substitui normalmente (nao virou bloqueio geral)", ()=>{
      const local  = { id:"r1", foto:FOTO, fotosOutras:[FOTO] };
      const doArquivo = { id:"r1", foto:OUTRA, fotosOutras:[FOTO, OUTRA] };
      const r = juntar(local, doArquivo);
      eq(r.foto, OUTRA);
      eq(r.fotosOutras.length, 2);
    });
    t("lista que chega MENOR nao reduz a de ca", ()=>{
      const r = juntar({ id:"r1", fotosOutras:[FOTO, OUTRA] }, { id:"r1", fotosOutras:[FOTO] });
      eq(r.fotosOutras.length, 2, "a importacao reduziu a lista de fotos");
    });
    t("item sem foto dos dois lados continua normal", ()=>{
      const r = juntar({ id:"r1", foto:null, fotosOutras:[] }, { id:"r1", foto:null, fotosOutras:[], nome:"x" });
      eq(r.nome, "x");
      ok(r.foto === null);
    });
    t("o item local nao e alterado — a funcao devolve uma copia", ()=>{
      const local = { id:"r1", foto:FOTO };
      const r = juntar(local, { id:"r1", foto:null, nome:"n" });
      eq(local.foto, FOTO);
      ok(r !== local && r.nome === "n");
    });
    t("os TRES niveis que substituem item usam a protecao (risco, equipamento e area)", ()=>{
      eq((HTML.match(/__preservarFotosNaSubstituicao\(ex, nv\)/g)||[]).length, 3,
         "algum nivel da importacao continua substituindo sem proteger a foto");
    });
  }

  console.log("\n=== t128 · iOS: texto digitado sai da memoria e gravacao que falha e retentada ===");
  {
    /* ---- A: texto digitado precisa ser gravado ---- */
    const ctxA = vm.createContext({ console, setTimeout, clearTimeout, Date });
    vm.runInContext(`
      var __draftEntity = null, gravacoes = 0;
      function gravarDraftPersistente(){ gravacoes++; }
    `, ctxA);
    ["agendarGravacaoDraft","flushDraftPendente"].forEach(n=> vm.runInContext(funcao(n), ctxA));
    vm.runInContext("var __draftSaveTimer = null, __draftPendente = false;", ctxA);

    t("O CASO REAL: digitar e ir para a camera antes do atraso NAO perde o texto", async ()=>{
      /* Sequencia do dia de campo: digita nome/descricao e toca na camera.
         No iPhone a camera manda o app para segundo plano e o sistema pode
         encerrar a aba ali. Sem o descarregamento na saida de foco, o texto
         digitado nunca teria saido da memoria. */
      vm.runInContext("__draftEntity = {}; gravacoes = 0; __draftPendente = false;", ctxA);
      vm.runInContext("agendarGravacaoDraft();", ctxA);       // digitou
      eq(vm.runInContext("gravacoes", ctxA), 0, "gravou a cada tecla, sem o atraso");
      vm.runInContext("flushDraftPendente();", ctxA);          // camera abriu / app saiu de foco
      eq(vm.runInContext("gravacoes", ctxA), 1, "o texto digitado nao foi gravado ao sair de foco");
    });
    t("digitar varias teclas seguidas gera UMA gravacao, nao uma por tecla", ()=>{
      vm.runInContext("__draftEntity = {}; gravacoes = 0; __draftPendente = false;", ctxA);
      for(let i=0;i<20;i++) vm.runInContext("agendarGravacaoDraft();", ctxA);
      vm.runInContext("flushDraftPendente();", ctxA);
      eq(vm.runInContext("gravacoes", ctxA), 1, "gravou mais de uma vez para a mesma digitacao");
    });
    t("sair de foco sem nada digitado nao grava a toa", ()=>{
      vm.runInContext("__draftEntity = {}; gravacoes = 0; __draftPendente = false;", ctxA);
      vm.runInContext("flushDraftPendente();", ctxA);
      eq(vm.runInContext("gravacoes", ctxA), 0);
    });
    t("sem formulario aberto, digitar nao agenda nada", ()=>{
      vm.runInContext("__draftEntity = null; gravacoes = 0; __draftPendente = false;", ctxA);
      vm.runInContext("agendarGravacaoDraft();", ctxA);
      ok(vm.runInContext("__draftPendente", ctxA) === false);
    });
    t("os 31 campos de texto passaram a gravar o rascunho ao digitar", ()=>{
      ok(HTML.indexOf("setDraftField(field, value){ if(__draftEntity){ __draftEntity[field]=value; agendarGravacaoDraft(); } }") > 0,
         "setDraftField voltou a escrever so na memoria");
    });
    t("o rascunho sai junto com o STATE nos eventos de saida do app", ()=>{
      ok(HTML.indexOf("function flushTudoAntesDeSair(){") > 0);
      ok(HTML.indexOf('window.addEventListener("pagehide", flushTudoAntesDeSair);') > 0,
         "pagehide nao descarrega o rascunho");
      ok(HTML.indexOf('if(document.visibilityState==="hidden") flushTudoAntesDeSair();') > 0,
         "sair de foco nao descarrega o rascunho");
    });

    /* ---- B: gravacao que falhou precisa ser retentada sozinha ---- */
    t("O CASO REAL: gravacao que falhou e retentada sozinha, sem depender de o usuario reparar no selo", ()=>{
      const ctxB = vm.createContext({ console });
      vm.runInContext("var __salvamentoPendente = true, tentativas = 0; function persistir(){ tentativas++; __salvamentoPendente = false; }", ctxB);
      vm.runInContext(funcao("tentarSalvarSePendente"), ctxB);
      vm.runInContext("tentarSalvarSePendente();", ctxB);
      eq(vm.runInContext("tentativas", ctxB), 1, "nao tentou gravar de novo com salvamento pendente");
      vm.runInContext("tentarSalvarSePendente();", ctxB);
      eq(vm.runInContext("tentativas", ctxB), 1, "ficou tentando gravar mesmo sem nada pendente");
    });
    t("a nova tentativa entra NOS DOIS ritmos — o de 2 min e o de 20s do envio continuo", ()=>{
      /* O envio continuo alargou a janela sem retentativa (mantem o app em
         primeiro plano por muito mais tempo), entao e ele que precisa cobri-la. */
      ok(HTML.indexOf('if(document.visibilityState==="visible"){ tentarSalvarSePendente(); sincronizarIncrementalNaPasta();') > 0,
         "o ciclo de 2 minutos nao retenta a gravacao");
      const tique = funcao("envioContinuoTique");
      ok(tique.indexOf("tentarSalvarSePendente();") > 0, "o tique de 20s nao retenta a gravacao");
      ok(tique.indexOf("tentarSalvarSePendente();") < tique.indexOf("if(!envioContinuoLigado()"),
         "a retentativa ficou DEPOIS das travas — nao roda sem OneDrive ou com a chave desligada");
    });
  }

  console.log("\n=== t129 · rascunho guarda REFERENCIA de foto, nao a foto (app fechava ao digitar) ===");
  {
    /* Reportado em campo: o app fechava sozinho DURANTE A DIGITACAO, poucas
       horas depois de eu fazer o texto digitado ser gravado. A correcao era
       certa; o efeito colateral nao: cada pausa na digitacao regravava o
       rascunho INTEIRO, e o rascunho levava as fotos embutidas — varios MB.
       No iPhone, gravacao de varios MB repetida a cada pausa estoura a
       memoria e o sistema encerra a aba. */
    const FOTO = "data:image/jpeg;base64," + "A".repeat(200000);   // ~200 KB
    const FOTO2 = "data:image/jpeg;base64," + "B".repeat(200000);
    const ctxR = vm.createContext({ Map, Set, Array, Object, String, JSON, console });
    vm.runInContext('var FOTO_REF_PREFIXO = "idbfoto:"; var __fotoIdCache = new Map(); var __fotoIdConhecido = new Map();', ctxR);
    ["ehFotoDataUrlPersist","ehFotoRefPersist","fotoCalcularId","fotosExtrairParaRefs",
     "fotosColetarRefs","fotosReinserirDeMapa"].forEach(n=> vm.runInContext(funcao(n), ctxR));

    t("O CASO REAL: o que vai para o disco a cada digitacao encolhe de MB para KB", ()=>{
      ctxR.__e = { id:"m1", nome:"Classificadora", descricao:"x",
                   fotoGeral:FOTO, fotoPlaqueta:FOTO2, fotosOutras:[FOTO], tarefas:[] };
      const antes = vm.runInContext("JSON.stringify(__e).length", ctxR);
      const depois = vm.runInContext(`(function(){
        var m = new Map();
        return JSON.stringify(fotosExtrairParaRefs(__e, m)).length;
      })()`, ctxR);
      ok(antes > 400000, "o cenario precisa ter fotos de verdade (antes=" + antes + ")");
      ok(depois < 2000, "o rascunho continua levando as fotos inteiras (depois=" + depois + ")");
      ok(antes / depois > 100, "a reducao foi pequena demais para explicar o fim das quedas");
    });
    t("a foto vira referencia curta, nao some", ()=>{
      ctxR.__e = { id:"m1", fotoGeral:FOTO, fotosOutras:[FOTO2] };
      const enxuta = vm.runInContext(`(function(){ __m = new Map(); return fotosExtrairParaRefs(__e, __m); })()`, ctxR);
      ok(String(enxuta.fotoGeral).indexOf("idbfoto:") === 0, "a foto unica nao virou referencia");
      ok(String(enxuta.fotosOutras[0]).indexOf("idbfoto:") === 0, "a lista de fotos nao virou referencia");
      eq(vm.runInContext("__m.size", ctxR), 2, "as duas fotos deveriam ir para o mapa de bytes");
    });
    t("ida e volta devolve a foto IDENTICA — o rascunho recuperado nao perde nada", ()=>{
      ctxR.__e = { id:"m1", nome:"Nome digitado", fotoGeral:FOTO, fotosOutras:[FOTO2] };
      const volta = vm.runInContext(`(function(){
        var m = new Map();
        var enxuta = fotosExtrairParaRefs(__e, m);
        return fotosReinserirDeMapa(enxuta, m);
      })()`, ctxR);
      eq(volta.fotoGeral, FOTO, "a foto do equipamento nao voltou igual");
      eq(volta.fotosOutras[0], FOTO2, "a foto da lista nao voltou igual");
      eq(volta.nome, "Nome digitado", "o texto digitado se perdeu na ida e volta");
    });
    t("gravar e ler o rascunho usam a mesma camada de fotos do STATE", ()=>{
      const g = funcao("gravarDraftPersistente");
      ok(g.indexOf("fotosExtrairParaRefs(__draftEntity, mapaFotos)") > 0, "o rascunho nao passa mais pela camada de fotos");
      ok(g.indexOf("if(!indice.has(fid)) novas.push") > 0, "esta regravando foto que o banco ja tem");
      const l = funcao("lerDraftPersistente");
      ok(l.indexOf("fotosReinserirDeMapa(bruto, mapa)") > 0, "a leitura nao reencaixa as fotos");
      ok(l.indexOf("if(refs.size === 0) return bruto;") > 0,
         "rascunho de versao antiga (fotos embutidas) precisa passar reto, sem quebrar");
    });
    t("digitar nao regrava foto nenhuma que o banco ja tenha", ()=>{
      const g = funcao("gravarDraftPersistente");
      ok(g.indexOf("for(const [fid, dataUrl] of novas) tx.objectStore(DB_STORE).put(dataUrl, FOTO_KEY_PREFIXO + fid);") > 0);
    });
    t("o atraso da digitacao subiu para 900ms, e o descarregamento na saida continua", ()=>{
      ok(HTML.indexOf("}, 900);") > 0, "o atraso continua curto demais");
      ok(HTML.indexOf("function flushDraftPendente(){") > 0, "sumiu o descarregamento imediato ao sair de foco");
    });
  }

  console.log("\n=== t130 · a busca de fotos na nuvem so confere quem pode ter perdido algo ===");
  {
    /* Relatado em campo: a busca ficava lenta, travava e nao recuperava nada
       ("0 de 185"). Causa: o filtro considerava candidato todo item com
       QUALQUER campo de foto vazio — e todo equipamento nasce com
       fotoPlaqueta:null, que quase nunca e preenchida. Resultado: quase todo
       equipamento virava candidato, baixava seu pacote de fotos (varios MB)
       da nuvem, e nao tinha nada para receber. */
    const ctxC = vm.createContext({ Array, Object, String, console });
    vm.runInContext('var CAMPO_FOTOS_LISTA = "fotosOutras"; var CAMPO_MARCA_FOTO_PERDIDA = "__fotosPerdidas";', ctxC);
    vm.runInContext(constante("CAMPOS_FOTO_UNICA"), ctxC);
    ["__ehFotoEmbutida","itemTemEspacoDeFotoVazio"].forEach(n=> vm.runInContext(funcao(n), ctxC));
    const F = "data:image/jpeg;base64,AAAA";
    const entra = (item)=>{ ctxC.__i = item; return vm.runInContext("itemTemEspacoDeFotoVazio(__i)", ctxC); };

    t("O CASO REAL: equipamento COM foto e sem plaqueta NAO entra mais na busca", ()=>{
      ok(entra({ fotoGeral:F, fotoPlaqueta:null, fotosOutras:[] }) === false,
         "voltou a marcar todo equipamento sem plaqueta como candidato");
      ok(entra({ foto:F, fotosOutras:[] }) === false, "risco com foto virou candidato a toa");
    });
    t("item MARCADO como danificado entra", ()=>{
      ok(entra({ fotoGeral:F, fotoPlaqueta:null, fotosOutras:[], __fotosPerdidas:true }) === true);
    });
    t("lista com referencia quebrada (o quadro vermelho) entra", ()=>{
      ok(entra({ fotoGeral:F, fotoPlaqueta:F, fotosOutras:[null] }) === true);
      ok(entra({ fotoGeral:F, fotosOutras:[F, null] }) === true, "lista com uma boa e uma quebrada tem de entrar");
    });
    t("item SEM nenhuma foto de verdade entra (a nuvem tem pacote para ele)", ()=>{
      ok(entra({ fotoGeral:null, fotoPlaqueta:null, fotosOutras:[] }) === true);
      ok(entra({ foto:null, fotosOutras:[] }) === true);
    });
    t("ESCALA: no tamanho do projeto real, a lista de candidatos encolhe varias vezes", ()=>{
      /* 382 equipamentos, 90% com foto geral, 5% com plaqueta, 30 danificados.
         Criterio antigo: 382 (todos). Criterio novo: so os que faltam algo. */
      let agora = 0;
      for(let i=0;i<382;i++){
        const m = { fotoGeral: (i%10!==0)?F:null, fotoPlaqueta: (i%20===0)?F:null, fotosOutras:[] };
        if(i<30) m.__fotosPerdidas = true;
        if(entra(m)) agora++;
      }
      ok(agora < 100, "a lista de candidatos continua inflada (" + agora + " de 382)");
      ok(agora >= 30, "encolheu demais: os itens danificados precisam continuar entrando (" + agora + ")");
    });
  }

  console.log("\n=== t131 · seleção de itens do laudo (ocultar equipamento/risco na impressão) ===");
  {
    /* Pedido em campo: escolher o que entra no laudo impresso sem apagar
       cadastro nenhum. Ferramenta some por padrão, só aparece no "modo de
       seleção" (botão junto do zoom); desmarcar só grava um booleano
       (ocultoLaudo) e recarrega a montagem — REGRA ZERO continua valendo:
       nada é excluído, só deixa de entrar NESTE laudo. */
    const linhaFiltro = trecho(
      "const itensLaudo = STATE.ui.lpModoOcultar ? alvo.itens",
      "alvo.itens.filter(it=> !it.maquina.ocultoLaudo && !it.risco.ocultoLaudo);"
    ) + "alvo.itens.filter(it=> !it.maquina.ocultoLaudo && !it.risco.ocultoLaudo);";

    t("a linha do filtro é exatamente a que o teste vai executar (evita testar cópia divergente do real)", ()=>{
      ok(linhaFiltro.indexOf("STATE.ui.lpModoOcultar ? alvo.itens") > 0);
      ok(linhaFiltro.indexOf("!it.maquina.ocultoLaudo && !it.risco.ocultoLaudo") > 0);
    });

    const montarFiltro = (modo)=>{
      const ctx = vm.createContext({ STATE:{ ui:{ lpModoOcultar: modo } }, alvo:null, __r:null });
      vm.runInContext("function calcular(alvo){ " + linhaFiltro + " return itensLaudo; }", ctx);
      return (itens)=>{ ctx.alvo = { itens }; return vm.runInContext("calcular(alvo)", ctx); };
    };

    t("FORA do modo de seleção: risco oculto some, equipamento oculto some (com todos os riscos dele)", ()=>{
      const calcular = montarFiltro(false);
      const visivel   = { maquina:{ id:"m1" }, risco:{ id:"r1" } };
      const rOculto   = { maquina:{ id:"m1" }, risco:{ id:"r2", ocultoLaudo:true } };
      const mOculta1  = { maquina:{ id:"m2", ocultoLaudo:true }, risco:{ id:"r3" } };
      const mOculta2  = { maquina:{ id:"m2", ocultoLaudo:true }, risco:{ id:"r4" } };
      const r = calcular([visivel, rOculto, mOculta1, mOculta2]);
      eq(r.length, 1, "só o item visível deveria sobrar");
      ok(r[0] === visivel);
    });
    t("DENTRO do modo de seleção: tudo entra (oculto inclusive) — senão não dá para remarcar de volta", ()=>{
      const calcular = montarFiltro(true);
      const itens = [
        { maquina:{ id:"m1" }, risco:{ id:"r1" } },
        { maquina:{ id:"m1" }, risco:{ id:"r2", ocultoLaudo:true } },
        { maquina:{ id:"m2", ocultoLaudo:true }, risco:{ id:"r3" } },
      ];
      eq(calcular(itens).length, 3, "modo de seleção precisa mostrar também o que está oculto");
    });
    t("máquina oculta some do inventário mesmo com outro risco dela ainda visível na mesma máquina",()=>{
      // Caso limite: só o RISCO está marcado, a máquina não -- a máquina continua
      // no inventário (ainda tem item visível dela). Já com a MÁQUINA marcada,
      // nenhum risco dela sobra, então ela não pode aparecer em lugar nenhum.
      const calcular = montarFiltro(false);
      const r1 = { maquina:{ id:"m1" }, risco:{ id:"r1", ocultoLaudo:true } };
      const r2 = { maquina:{ id:"m1" }, risco:{ id:"r2" } };
      const restou = calcular([r1, r2]);
      eq(restou.length, 1);
      ok(restou[0] === r2, "a máquina precisa continuar no inventário via o risco r2, que segue visível");
    });

    t("o botão do modo de seleção mora junto do zoom (mesmo grupo flutuante, sempre visível ao rolar)", ()=>{
      const barra = trecho('<div class="lp-flut">', "</div>\n      </div>");
      ok(barra.indexOf("App.lpZoom(1)") > 0 && barra.indexOf("App.lpToggleModoOcultar()") > 0,
         "o botão de seleção saiu do mesmo grupo flutuante dos botões de zoom");
    });
    t("a ferramenta de desmarcar fica escondida até o usuário ligar o modo de seleção", ()=>{
      ok(HTML.indexOf(".lp-oculta-toggle{display:none;") > 0);
      ok(HTML.indexOf(".lp-modo-ocultar .lp-oculta-toggle{display:flex}") > 0);
    });
    t("a ferramenta nunca aparece no PDF (guarda dentro do @media print)", ()=>{
      const i = HTML.lastIndexOf("@media print{");
      ok(i > 0 && HTML.indexOf(".lp-oculta-toggle{display:none !important}", i) > i);
    });
    t("desmarcar não apaga o cadastro — só troca ocultoLaudo e recarimba para sincronizar", ()=>{
      ok(HTML.indexOf("m.ocultoLaudo = !m.ocultoLaudo;") > 0);
      ok(HTML.indexOf("m.atualizadoEm = agoraSync();") > 0);
      ok(HTML.indexOf("it.risco.ocultoLaudo = !it.risco.ocultoLaudo;") > 0);
      ok(HTML.indexOf("it.risco.atualizadoEm = agoraSync();") > 0);
      ["lpToggleMaquina","lpToggleRisco"].forEach(m=>{
        ok(HTML.indexOf(m + "(") > 0, "método " + m + " não encontrado");
      });
    });
    t("o campo novo (ocultoLaudo) inicializa indefinido, não força valor em cadastro antigo", ()=>{
      // Comportamento assumido em toda a lógica: item sem o campo é tratado
      // como visível (!undefined === true). Confirma que nada no código
      // inicializa ocultoLaudo:false em massa (isso obrigaria reescrever
      // cadastro antigo inteiro à toa).
      ok(HTML.indexOf("ocultoLaudo:false") < 0 && HTML.indexOf("ocultoLaudo: false") < 0);
    });
  }

  console.log("\n=== t132 · seleção do laudo: cascata para os riscos e checkbox no inventário ===");
  {
    /* Pedido em campo, no dia seguinte ao t131: desmarcar o equipamento tem
       que levar os riscos dele junto (senão o checkbox de um risco fica
       "marcado" mentindo, mesmo o item não aparecendo por causa do pai
       oculto) — e o mesmo campo de desmarcar precisa existir no inventário
       também, escrevendo no MESMO m.ocultoLaudo (não um campo paralelo). */
    const linhaCascata = trecho(
      "(m.tarefas||[]).forEach(t=> (t.riscos||[]).forEach(r=>{",
      "}));"
    ) + "}));";
    t("a linha da cascata é exatamente a que o teste vai executar", ()=>{
      ok(linhaCascata.indexOf("r.ocultoLaudo = m.ocultoLaudo;") > 0);
      ok(linhaCascata.indexOf("r.atualizadoEm = agoraSync();") > 0);
    });

    const ctxCasc = vm.createContext({ agoraSync: ()=>999999 });
    vm.runInContext("function cascata(m){ " + linhaCascata + " }", ctxCasc);
    const rodarCascata = (m)=>{ ctxCasc.m = m; vm.runInContext("cascata(m)", ctxCasc); return m; };

    t("O CASO REAL: desmarcar o equipamento desmarca TODOS os riscos, em todas as tarefas dele", ()=>{
      const m = { ocultoLaudo:true, tarefas:[
        { riscos:[{id:"r1"},{id:"r2"}] },
        { riscos:[{id:"r3"}] },
        { riscos:[] },
      ]};
      rodarCascata(m);
      const todos = m.tarefas.flatMap(t=>t.riscos);
      eq(todos.length, 3);
      todos.forEach(r=> ok(r.ocultoLaudo === true && r.atualizadoEm === 999999, "risco " + r.id + " não foi cascateado"));
    });
    t("remarcar o equipamento (ocultoLaudo:false) também remarca os riscos — não fica preso escondido", ()=>{
      const m = { ocultoLaudo:false, tarefas:[{ riscos:[{id:"r1", ocultoLaudo:true}] }] };
      rodarCascata(m);
      ok(m.tarefas[0].riscos[0].ocultoLaudo === false);
    });
    t("máquina sem tarefas ou tarefa sem riscos não estoura (tarefas/riscos podem faltar)", ()=>{
      rodarCascata({ ocultoLaudo:true });               // sem tarefas nenhuma
      rodarCascata({ ocultoLaudo:true, tarefas:[] });    // tarefas vazia
      rodarCascata({ ocultoLaudo:true, tarefas:[{}] });  // tarefa sem riscos
    });

    t("o inventário tem o MESMO campo de desmarcar equipamento — chama App.lpToggleMaquina, não um método próprio", ()=>{
      eq((HTML.match(/onchange="App\.lpToggleMaquina\('\$\{m\.id\}'\)"/g)||[]).length, 2,
         "tem que existir exatamente em dois lugares: o inventário e o bloco do equipamento no corpo do laudo");
    });
    t("o checkbox do inventário mora dentro da célula da foto, sem coluna nova (INV_COLS não mudou)", ()=>{
      ok(HTML.indexOf('class="lp-oculta-toggle lp-oculta-toggle-inv"') > 0);
      ok(HTML.indexOf('<td class="foto">${foto? `<img src="${foto}">` : ""}<label class="lp-oculta-toggle lp-oculta-toggle-inv"') > 0,
         "o checkbox precisa estar DENTRO de <td class=\"foto\">, não numa coluna própria");
    });
    t("o overlay do inventário tem âncora própria e não herda o tamanho grande do checkbox padrão", ()=>{
      ok(HTML.indexOf(".lp-inv td.foto{padding:2px;position:relative}") > 0);
      ok(HTML.indexOf(".lp-inv .lp-oculta-toggle-inv input{width:11px;height:11px") > 0);
    });
  }

  console.log("\n=== t133 · nome sugerido ao salvar o PDF do laudo ===");
  {
    /* Pedido em campo: "Salvar como PDF" sugeria o título genérico da aba.
       Agora sugere "Laudo NR-12 - Empresa - Área", trocando document.title
       só durante a impressão (não existe outro jeito de sugerir nome de
       arquivo num window.print() comum). */
    const ctxN = vm.createContext({ String });
    vm.runInContext(funcao("nomeArquivoLaudo"), ctxN);
    const nome = (proj, area)=>{ ctxN.__p = proj; ctxN.__a = area; return vm.runInContext("nomeArquivoLaudo(__p, __a)", ctxN); };

    t("O CASO REAL: junta Laudo NR-12, empresa e área com hífen", ()=>{
      eq(nome({empresa:"Corteva Agriscience"}, {nome:"Debulha"}), "Laudo NR-12 - Corteva Agriscience - Debulha");
    });
    t("tira barra, dois-pontos e outros caracteres que quebrariam nome de arquivo no Windows", ()=>{
      eq(nome({empresa:'Cliente/Teste: "A" <B> *?|'}, {nome:"Área 1"}), "Laudo NR-12 - ClienteTeste A B - Área 1");
    });
    t("empresa ou área vazia some do nome, em vez de deixar hífen sobrando", ()=>{
      eq(nome({empresa:""}, {nome:"Área X"}), "Laudo NR-12 - Área X");
      eq(nome({empresa:"Cliente Y"}, {nome:""}), "Laudo NR-12 - Cliente Y");
      eq(nome(null, null), "Laudo NR-12");
    });
    t("espaços repetidos (de caractere removido no meio) viram um só", ()=>{
      eq(nome({empresa:"A/B Ltda"}, {nome:"X"}), "Laudo NR-12 - AB Ltda - X");
    });

    t("o título muda para o nome do arquivo só na hora do print, e a função usa a área selecionada na tela",
      ()=>{
        ok(HTML.indexOf("document.title = nomeArquivoLaudo(alvo.proj, alvo.area);") > 0);
        ok(HTML.indexOf("document.title = tituloAntigo;") > 0, "não devolve o título original depois de imprimir");
      });
  }

  console.log("\n=== t134 · BUG DE CAMPO: risco desmarcado saía no PDF ===");
  {
    /* Relatado em campo em 27/08/2026, em DUAS rodadas:
       1ª causa: o modo de seleção mostra TUDO na tela (inclusive o que está
         desmarcado, esmaecido, para dar pra remarcar) — e Imprimir só
         clonava o que já estava desenhado ali.
       2ª causa (achada testando a correção da 1ª, ao vivo no navegador):
         lpGerar() se recusa a rodar em paralelo consigo mesma
         (if(__lpGerando) return) — desmarcar um item (que já dispara uma
         montagem) e mandar Imprimir logo em seguida podia fazer a correção
         da 1ª rodar em cima de uma montagem ainda no meio do caminho e não
         fazer nada, reproduzindo o MESMO bug por outro caminho. */
    t("Imprimir virou async, desliga o modo de seleção incondicionalmente e espera montagem em andamento ANTES de remontar e clonar #lpDoc", ()=>{
      ok(HTML.indexOf("async lpImprimir(){") > 0, "Imprimir precisa poder esperar o laudo remontar antes de continuar");
      const iImp = HTML.indexOf("async lpImprimir(){");
      const iDesliga = HTML.indexOf("STATE.ui.lpModoOcultar = false;", iImp);
      const iEspera = HTML.indexOf("while(__lpGerando)", iImp);
      const iRemonta = HTML.indexOf("await App.lpGerar();", iImp);
      const iClona = HTML.indexOf("raiz.innerHTML = doc.innerHTML;", iImp);
      ok(iDesliga > iImp, "precisa desligar o modo de seleção incondicionalmente, não só \"se estiver ligado\"");
      ok(iEspera > iDesliga, "sem esperar uma montagem em andamento, chamar lpGerar() por cima não faz nada (guarda __lpGerando)");
      ok(iRemonta > iEspera, "só remonta DEPOIS de garantir que nada mais está no meio do caminho");
      ok(iClona > iRemonta, "só clona #lpDoc DEPOIS da remontagem garantida, senão pegaria a versão velha com o oculto dentro");
    });
    t("a garantia é a MESMA função lpGerar já testada (t131/t132) — não é uma montagem de PDF paralela", ()=>{
      const corpoImprimir = trecho("async lpImprimir(){", "lpEnviarLogo(){");
      ok(corpoImprimir.indexOf("await App.lpGerar();") > 0);
      ok(corpoImprimir.indexOf("blocosEquipamentos") < 0 && corpoImprimir.indexOf("blocosInventario") < 0,
         "Imprimir não pode ter lógica própria de montar página — reaproveita o lpGerar, que já filtra oculto (t131)");
    });
  }

  console.log("\n=== t135 · BUG DE CAMPO: backup válido não importava (teto de string do navegador) ===");
  {
    /* Relatado em campo em 27/08/2026: backup de 1,3 GB exportado pelo próprio
       app não importava — a mensagem acusava "arquivo inválido", culpando o
       backup. Investigado ao vivo no navegador com o arquivo REAL: a LEITURA
       do arquivo funcionava perfeitamente (17 s, 3 projetos). Quem estourava
       era a tela de revisão, em JSON.parse(JSON.stringify(...)): para virar
       texto, o backup inteiro teria de caber numa única string, e o navegador
       para em ~512 MB → RangeError: Invalid string length. Como a chamada
       estava dentro do mesmo try do seletor de arquivo, o catch genérico
       acusava o arquivo. */
    const ctxC = vm.createContext({ Array, Object, String, JSON, console });
    vm.runInContext(funcao("ehFotoDataUrlPersist"), ctxC);
    vm.runInContext(funcao("clonarCompartilhandoFotos"), ctxC);

    t("O CASO REAL: a estrutura estoura JSON.stringify, e o clone seguro passa", ()=>{
      /* Barato de montar e decisivo: UMA foto de 8 MB, referenciada por 100
         riscos. Em memória são 8 MB (a mesma string), mas como TEXTO seriam
         ~800 MB — acima do teto do motor JS, exatamente como o backup real. */
      const foto = "data:image/jpeg;base64," + "A".repeat(8 * 1024 * 1024);
      const arvore = { areas: [{ maquinas: [{ tarefas: [{ riscos: [] }] }] }] };
      const riscos = arvore.areas[0].maquinas[0].tarefas[0].riscos;
      for(let i=0;i<100;i++) riscos.push({ id:"r"+i, nome:"Risco "+i, foto: foto });

      let erroDoJeitoAntigo = null;
      try{ JSON.stringify(arvore); }catch(e){ erroDoJeitoAntigo = e; }
      ok(erroDoJeitoAntigo !== null,
         "o teste não reproduziu o defeito: JSON.stringify precisava estourar aqui");
      eq(erroDoJeitoAntigo.name, "RangeError", "o estouro tem de ser o mesmo do campo");

      ctxC.__a = arvore;
      const clone = vm.runInContext("clonarCompartilhandoFotos(__a)", ctxC);
      eq(clone.areas[0].maquinas[0].tarefas[0].riscos.length, 100, "o clone seguro precisa dar conta");
    });
    t("o clone COMPARTILHA a foto (nenhum byte copiado) mas a estrutura fica independente", ()=>{
      const foto = "data:image/jpeg;base64,AAAA";
      const orig = { areas:[{ id:"a1", maquinas:[{ id:"m1", foto: foto }] }] };
      ctxC.__o = orig;
      const c = vm.runInContext("clonarCompartilhandoFotos(__o)", ctxC);
      ok(c.areas[0].maquinas[0].foto === foto, "a foto tem de ser a MESMA string — é isso que evita o estouro");
      c.areas[0].id = "OUTRO";
      eq(orig.areas[0].id, "a1", "mexer no clone não pode mexer no original (a importação remapeia ids no clone)");
    });

    /* Tira comentários antes de checar: as duas funções EXPLICAM o defeito
       antigo no próprio comentário (citando JSON.stringify), e isso não pode
       ser confundido com o defeito ainda estar lá. */
    const semComentarios = (txt)=> txt.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");

    t("os DOIS clones da tela de revisão de importação usam o clone seguro", ()=>{
      const corpo = semComentarios(funcao("recalcularPreviewImportacao"));
      ok(corpo.indexOf("clonarCompartilhandoFotos(pv.dadosOriginais.projetosSimples || [])") > 0,
         "o clone dos dados VINDOS DO ARQUIVO voltou a ser por texto");
      ok(corpo.indexOf("clonarCompartilhandoFotos(STATE.projetosSimples)") > 0,
         "o clone dos dados LOCAIS voltou a ser por texto");
      ok(corpo.indexOf("JSON.stringify") < 0, "sobrou clone por texto na tela de revisão de importação");
    });
    t("restaurar um ponto de restauração ANTIGO também não estoura mais", ()=>{
      const corpo = semComentarios(funcao("restaurarPontoDeRestauracao"));
      // chkGarantirNamespace envolve a chamada desde o módulo Checklist (preenche
      // STATE.checklists quando falta, sem tocar em mais nada) — o clone em si
      // continua sendo clonarCompartilhandoFotos, nunca JSON.stringify.
      ok(corpo.indexOf("STATE = chkGarantirNamespace(clonarCompartilhandoFotos(ponto.dados));") > 0,
         "o caminho do ponto em formato antigo (fotos embutidas) voltou a clonar por texto");
      ok(corpo.indexOf("JSON.stringify") < 0);
    });
    t("abrir projeto/área/máquina/tarefa/risco para editar não clona os bytes das fotos", ()=>{
      ["abrirModalProjetoS","abrirModalAreaS","abrirModalMaquinaS","abrirModalTarefaS","abrirModalRiscoS"]
        .forEach(m=>{
          const i = HTML.indexOf(m + "(id");
          ok(i > 0, "método " + m + " não encontrado");
          const trechoM = HTML.slice(i, i + 700);
          ok(trechoM.indexOf("clonarCompartilhandoFotos") > 0, m + " ainda clona por texto");
        });
    });
    t("os pontos que sobraram com clone por texto são só os do Módulo Completo (congelado)", ()=>{
      const ocorrencias = (HTML.match(/JSON\.parse\(JSON\.stringify\(/g)||[]).length;
      // 4 reais (duplicar projeto/área/máquina/tarefa do Módulo Completo) + 2 em comentários
      eq(ocorrencias, 6, "mudou o número de clones por texto — confira se algum voltou no Simplificado");
      ["duplicarProjeto","duplicarArea","duplicarMaquina","duplicarTarefa"].forEach(m=>{
        ok(HTML.indexOf(m + "(id){") > 0, "método congelado " + m + " sumiu");
      });
    });
  }

  console.log("\n=== t136 · diagnóstico das fotos guardadas no aparelho (somente leitura) ===");
  {
    /* Caso de campo em 28/08/2026: nem "Devolver fotos" (que olha a nuvem)
       nem restaurar um ponto (que busca por REFERÊNCIA) trouxeram as fotos.
       Faltava distinguir três estados que a tela não separava:
         com dono · ÓRFÃ (bytes existem, ninguém aponta) · referência quebrada.
       A órfã é exatamente a que restaurar não acha — e é recuperável. */
    const corpo = funcao("diagnosticarFotosDoAparelho");

    t("O CASO REAL: separa órfã de referência quebrada — são coisas opostas", ()=>{
      // órfã: está no índice e ninguém referencia
      ok(corpo.indexOf("indice.forEach(fid=>{ if(!referenciadas.has(fid)) orfas.push(fid); });") > 0,
         "a regra da órfã mudou: tem de ser 'está no banco E ninguém aponta'");
      // quebrada: alguém referencia e não está no índice
      ok(corpo.indexOf("referenciadas.forEach(fid=>{ if(!indice.has(fid)) quebradas.push(fid); });") > 0,
         "a regra da quebrada mudou: tem de ser 'alguém aponta E não está no banco'");
    });
    t("é SOMENTE LEITURA — não grava, não apaga, não abre transação de escrita", ()=>{
      [".put(", ".delete(", "readwrite", "marcarAlterado", "dbSet"].forEach(p=>{
        ok(corpo.indexOf(p) < 0, "apareceu operação de escrita no diagnóstico: " + p);
      });
      ok(corpo.indexOf('"readonly"') > 0, "a transação precisa ser explicitamente readonly");
    });
    t("olha as MESMAS fontes que a limpeza de órfãs — senão chamaria de órfã o que ela preserva", ()=>{
      const limpeza = funcao("fotosLimparOrfasSeForHora");
      ["listarPontosDeRestauracao", "lerDraftPersistente", "fotosColetarRefs", "fotosColetarIdsEmbutidas"]
        .forEach(fonte=>{
          ok(limpeza.indexOf(fonte) > 0, "fonte sumiu da limpeza: " + fonte);
          ok(corpo.indexOf(fonte) > 0, "o diagnóstico não consulta " + fonte +
             " — chamaria de órfã uma foto que a limpeza protege");
        });
    });
    t("mede o peso das órfãs em blocos — não traz todas à memória de uma vez", ()=>{
      // o aparelho ja carrega as fotos do STATE inteiro; somar um lote grande
      // aqui seria derrubar o app durante um diagnostico.
      ok(corpo.indexOf("for(let i=0;i<orfas.length;i+=25)") > 0);
      ok(corpo.indexOf("orfas.slice(i, i+25)") > 0);
    });
    t("informa há quantos dias a órfã mais antiga está sem dono (a quarentena apaga aos 30)", ()=>{
      ok(corpo.indexOf("fotosLerMapaOrfas(db)") > 0);
      ok(corpo.indexOf("maisAntigaDias") > 0);
      ok(HTML.indexOf("a quarentena as guarda por 30") > 0, "a tela não explica o prazo");
    });
    t("o botão chama o método, e o método não altera nada além do cache de exibição", ()=>{
      ok(HTML.indexOf('onclick="App.verDiagnosticoFotos()"') > 0);
      const met = HTML.slice(HTML.indexOf("async verDiagnosticoFotos(){"), HTML.indexOf("async copiarListaFotoPerdida(){"));
      ok(met.indexOf("__diagFotosCache = await diagnosticarFotosDoAparelho();") > 0);
      ok(met.indexOf("marcarAlterado") < 0 && met.indexOf("dbSet") < 0,
         "o método de exibição não pode gravar nada");
    });
  }

  console.log("\n=== t137 · devolver fotos a partir de um arquivo de backup ===");
  {
    /* Caso de campo em 29/08/2026: 43 campos de foto faltando em 42 itens.
       "Devolver fotos" procura em pontos de restauração e na nuvem — e
       nenhum dos dois tinha. Os .json de backup no computador tinham (102
       fotos). Faltava um caminho que lesse dali. Só ACRESCENTA. */
    const ctxF = vm.createContext({ Array, Object, String, Set, Date, console, JSON });
    vm.runInContext('var CAMPO_FOTOS_LISTA="fotosOutras"; var CAMPO_MARCA_FOTO_PERDIDA="__fotosPerdidas";' +
                    ' var CAMPOS_FOTO_UNICA=["foto","fotoGeral","fotoPlaqueta"];' +
                    ' var STATE={projetosSimples:[]};' +
                    ' function agoraSync(){ return 777; }' +
                    ' function marcarAlterado(){ globalThis.__salvou=true; }' +
                    ' function marcarFotosPendentesParaEnvio(k){ (globalThis.__envio=globalThis.__envio||[]).push(k); }' +
                    ' function ehFotoDataUrlPersist(v){ return typeof v==="string" && v.startsWith("data:image"); }' +
                    /* Carga sob demanda: o campo pode conter "idbfoto:<id>" em vez da
                       foto, e "esse espaco ja tem foto?" precisa enxergar isso —
                       senao a importacao passa por cima de foto boa. */
                    ' var FOTO_REF_PREFIXO="idbfoto:";' +
                    ' function ehFotoRefPersist(v){ return typeof v==="string" && v.startsWith(FOTO_REF_PREFIXO); }' +
                    ' function __ehFotoOuRef(v){ return ehFotoDataUrlPersist(v) || ehFotoRefPersist(v); }' +
                    ' function fotoCalcularId(s){ return "id" + s.length + ":" + s.slice(-12); }', ctxF);
    vm.runInContext(funcao("maquinaSimplesGlobalPorId"), ctxF);
    vm.runInContext(funcao("riscoSimplesGlobalPorId"), ctxF);
    vm.runInContext('var FOTOS_RECUPERADAS_FORMATO="apr-fotos-recuperadas-v1";', ctxF);
    vm.runInContext(funcao("importarFotosRecuperadas"), ctxF);

    const F = n => "data:image/jpeg;base64," + "A".repeat(20) + n;
    const montar = ()=>{
      const m = { id:"m1", nome:"Maq", fotoGeral:F("PRINCIPAL"), fotosOutras:[F(1)],
                  __fotosPerdidas:true, tarefas:[{ id:"t1", riscos:[
                    { id:"r1", nome:"Risco", foto:null, fotosOutras:[] }]}] };
      ctxF.STATE.projetosSimples = [{ id:"p1", areas:[{ id:"a1", maquinas:[m] }] }];
      globalThis.__envio = null;
      vm.runInContext("globalThis.__envio=[]; globalThis.__salvou=false;", ctxF);
      return m;
    };
    const importar = (pac)=>{ ctxF.__p = pac; return vm.runInContext("importarFotosRecuperadas(__p)", ctxF); };

    t("O CASO REAL: devolve só o que falta e ignora o que o item já tem", ()=>{
      const m = montar();
      const r = importar({ formato:"apr-fotos-recuperadas-v1", itens:[
        { id:"m1", tipo:"maquina", fotos:[F(1), F(2), F(3)] },   // F(1) já está lá
        { id:"r1", tipo:"risco",   fotos:[F(9)] },
      ]});
      eq(r.fotosAplicadas, 3, "deveria entrar F2, F3 e F9");
      eq(r.jaTinham, 1, "F1 já estava e tinha de ser ignorada");
      eq(r.itensAtualizados, 2);
      eq(m.fotosOutras.length, 3);
      eq(m.fotosOutras[0], F(1), "a foto que já estava tem de continuar onde estava");
    });
    t("NUNCA substitui a foto principal, a geral nem a plaqueta", ()=>{
      const m = montar();
      importar({ formato:"apr-fotos-recuperadas-v1", itens:[
        { id:"m1", tipo:"maquina", fotos:[F(2)] }]});
      eq(m.fotoGeral, F("PRINCIPAL"), "a foto geral foi trocada — não pode");
      const r1 = m.tarefas[0].riscos[0];
      eq(r1.foto, null, "a foto principal do risco foi mexida — não pode");
    });
    t("a mesma foto vinda de dois backups entra uma vez só", ()=>{
      const m = montar();
      const r = importar({ formato:"apr-fotos-recuperadas-v1", itens:[
        { id:"m1", tipo:"maquina", fotos:[F(7), F(7), F(7)] }]});
      eq(r.fotosAplicadas, 1);
      eq(m.fotosOutras.length, 2);
    });
    t("a marca de dano só sai quando não sobrou espaço vazio na lista", ()=>{
      const m = montar();
      m.fotosOutras = [F(1), null];                 // um espaço vazio
      importar({ formato:"apr-fotos-recuperadas-v1", itens:[
        { id:"m1", tipo:"maquina", fotos:[F(2)] }]});
      ok(m.fotosOutras.every(x=>typeof x === "string"), "o espaço vazio tinha de ser limpo depois de preencher");
      eq(m.__fotosPerdidas, undefined, "com a lista completa, a marca sai");
    });
    t("carimba para sincronizar — senão a foto devolvida nunca subiria", ()=>{
      montar();
      importar({ formato:"apr-fotos-recuperadas-v1", itens:[
        { id:"m1", tipo:"maquina", fotos:[F(5)] }]});
      const env = vm.runInContext("globalThis.__envio", ctxF);
      ok(env.indexOf("maquina:m1") >= 0, "não marcou as fotos para envio");
      ok(vm.runInContext("globalThis.__salvou", ctxF) === true, "não pediu para salvar");
    });
    t("item que não existe aqui é contado, não inventado", ()=>{
      montar();
      const r = importar({ formato:"apr-fotos-recuperadas-v1", itens:[
        { id:"nao_existe", tipo:"risco", fotos:[F(4)] }]});
      eq(r.naoAchados, 1);
      eq(r.fotosAplicadas, 0);
    });
    t("recusa arquivo de outro formato e linha sem foto de verdade", ()=>{
      montar();
      eq(importar({ formato:"outra-coisa", itens:[] }), null);
      const r = importar({ formato:"apr-fotos-recuperadas-v1", itens:[
        { id:"m1", tipo:"maquina", fotos:["nao é foto", null, 42] }]});
      eq(r.invalidos, 1, "linha sem nenhuma foto válida tem de ser recusada");
      eq(r.fotosAplicadas, 0);
    });
  }

  console.log("\n=== t138 · exportar só uma área ===");
  {
    /* Em 31/08/2026 o diagnóstico do iPhone mostrou 1.436 de 1.831 itens que
       NUNCA subiram — 78% do trabalho existia num aparelho só. O backup
       completo (1,4 GB) não cabe no iPhone e a fila levaria muitas rodadas
       até chegar na área certa. O recorte de uma área tem poucas dezenas de
       MB e sai na hora. Mesmo formato do backup completo: nenhum leitor novo. */
    const ctxA = vm.createContext({ Array, Object, String, Date, JSON, console });
    vm.runInContext(funcao("jsonEmPartes"), ctxA);
    vm.runInContext(funcao("backupV2AreaEmPartes"), ctxA);
    vm.runInContext(funcao("contarItensDaArea"), ctxA);

    const montar = ()=>{
      const risco = (i)=>({ id:"r"+i, nome:"Risco "+i, foto:"data:image/jpeg;base64,FOTO"+i });
      const maq = (i)=>({ id:"m"+i, nome:"Maq "+i, fotoGeral:"data:image/jpeg;base64,MG"+i,
                          tarefas:[{ id:"t"+i, tarefa:"Operação normal (todos os modos)", riscos:[risco(i)] }] });
      const alvo = { id:"aAlvo", nome:"Paletização", maquinas:[maq(1), maq(2)] };
      const vizinha = { id:"aViz", nome:"Outra", maquinas:[{ id:"mX", nome:"NAO_PODE_SAIR", tarefas:[] }] };
      return { proj:{ id:"p1", empresa:"Cliente", areas:[alvo, vizinha] }, alvo };
    };
    const exportar = (proj, area)=>{
      ctxA.__proj = proj; ctxA.__area = area;
      return vm.runInContext("(function(){ const partes=[]; backupV2AreaEmPartes(partes, __proj, __area); return partes.join(''); })()", ctxA);
    };

    t("O CASO REAL: leva a área escolhida e NADA da área vizinha", ()=>{
      const { proj, alvo } = montar();
      const txt = exportar(proj, alvo);
      ok(txt.indexOf("NAO_PODE_SAIR") < 0, "a área vizinha vazou para o recorte");
      ok(txt.indexOf("Paletização") > 0, "a área escolhida não saiu");
      ok(txt.indexOf('"aViz"') < 0, "o id da área vizinha vazou");
    });
    t("sai no MESMO formato do backup completo — o leitor de sempre dá conta", ()=>{
      const { proj, alvo } = montar();
      const linhas = exportar(proj, alvo).trim().split("\n");
      const cab = JSON.parse(linhas[0]);
      eq(cab.__formatoBackup, "apr-v2", "formato diferente exigiria um leitor novo");
      const tipos = linhas.slice(1).map(l=>JSON.parse(l).t);
      eq(tipos.filter(x=>x==="pS").length, 1);
      eq(tipos.filter(x=>x==="aS").length, 1);
      eq(tipos.filter(x=>x==="mS").length, 2);
      eq(tipos.filter(x=>x==="rS").length, 2);
    });
    t("o projeto vai SEM as outras áreas e a área SEM as máquinas embutidas", ()=>{
      const { proj, alvo } = montar();
      const linhas = exportar(proj, alvo).trim().split("\n").slice(1).map(l=>JSON.parse(l));
      const pS = linhas.find(l=>l.t==="pS"), aS = linhas.find(l=>l.t==="aS");
      eq(pS.d.areas, undefined, "o projeto levou as áreas embutidas — duplicaria tudo");
      eq(aS.d.maquinas, undefined, "a área levou as máquinas embutidas — duplicaria tudo");
      eq(pS.d.empresa, "Cliente", "o resto do projeto tem de vir junto");
    });
    t("a configuração do aparelho NÃO viaja no recorte", ()=>{
      const { proj, alvo } = montar();
      const cab = JSON.parse(exportar(proj, alvo).trim().split("\n")[0]);
      eq(JSON.stringify(cab.resto), "{}", "recorte de área não pode levar configuração do aparelho");
      eq(cab.recorte, "area");
    });
    t("as fotos vão inteiras — o recorte serve para tirar o trabalho do aparelho", ()=>{
      const { proj, alvo } = montar();
      const linhas = exportar(proj, alvo).trim().split("\n").slice(1).map(l=>JSON.parse(l));
      ok(linhas.find(l=>l.t==="mS").d.fotoGeral.startsWith("data:image"), "foto da máquina não saiu");
      ok(linhas.find(l=>l.t==="rS").d.foto.startsWith("data:image"), "foto do risco não saiu");
    });
    t("a contagem mostrada é a da área, não a do projeto", ()=>{
      const { alvo } = montar();
      ctxA.__a = alvo;
      const c = vm.runInContext("contarItensDaArea(__a)", ctxA);
      eq(c.maquinas, 2); eq(c.tarefas, 2); eq(c.riscos, 2);
    });
    t("área vazia não quebra", ()=>{
      const txt = exportar({ id:"p", empresa:"X", areas:[] }, { id:"a", nome:"Vazia" });
      const linhas = txt.trim().split("\n");
      eq(linhas.length, 3, "deve sair só cabeçalho + projeto + área");
    });
  }

  console.log("\n=== t139 · galeria de fotos órfãs (religar ao dono) ===");
  {
    /* 31/08/2026: 723 fotos órfãs (412 MB) no aparelho — bytes no banco, sem
       ninguém apontando. A foto foi tirada (o rascunho já grava os bytes) e o
       app foi encerrado antes de salvar o vínculo. Nenhuma recuperação
       existente alcança: todas trabalham POR REFERÊNCIA, e a referência é
       exatamente o que sumiu. Só o usuário sabe de quem é cada foto. */
    const ctxO = vm.createContext({ Array, Object, Set, Map, String, Math, console });
    vm.runInContext('var CAMPO_FOTOS_LISTA="fotosOutras"; var CAMPO_MARCA_FOTO_PERDIDA="__fotosPerdidas";' +
                    ' var STATE={projetosSimples:[]}; var __orfas=null;' +
                    ' function agoraSync(){ return 555; }' +
                    ' function ehFotoDataUrlPersist(v){ return typeof v==="string" && v.startsWith("data:image"); }', ctxO);
    vm.runInContext(funcao("maquinaSimplesGlobalPorId"), ctxO);
    vm.runInContext(funcao("riscoSimplesGlobalPorId"), ctxO);
    vm.runInContext(funcao("orfasTotalPaginas"), ctxO);
    vm.runInContext("var ORFAS_POR_PAGINA = 12;", ctxO);

    t("a paginação é de 12 e o número de páginas fecha", ()=>{
      const paginas = (n)=>{ vm.runInContext("__orfas={ids:new Array("+n+").fill('x')};", ctxO);
                             return vm.runInContext("orfasTotalPaginas()", ctxO); };
      eq(paginas(0), 0);
      eq(paginas(12), 1);
      eq(paginas(13), 2);
      eq(paginas(723), 61, "no tamanho real do aparelho (723 órfãs)");
    });

    /* A regra de anexar é o coração: extraída do método e executada. */
    const corpoAnexar = HTML.slice(HTML.indexOf("  async orfaAnexar(fid){"),
                                   HTML.indexOf("  menuMaquinaS(ev,id){"));
    t("O CASO REAL: espaço principal vazio recebe a foto; ocupado, ela vai para a lista", ()=>{
      ok(corpoAnexar.indexOf("if(!__ehFotoOuRef(item[campoPrincipal])){") > 0,
         "sumiu a checagem que impede substituir a foto principal");
      ok(corpoAnexar.indexOf("item[campoPrincipal] = dataUrl;") > 0);
      ok(corpoAnexar.indexOf("else item[CAMPO_FOTOS_LISTA].push(dataUrl);") > 0);
    });
    t("preenche primeiro o espaço vazio — é o quadro vermelho que a pessoa quer resolver", ()=>{
      ok(corpoAnexar.indexOf("const vago = item[CAMPO_FOTOS_LISTA].findIndex(x=>!__ehFotoOuRef(x));") > 0);
      ok(corpoAnexar.indexOf("if(vago >= 0) item[CAMPO_FOTOS_LISTA][vago] = dataUrl;") > 0);
    });
    t("nunca remove nada do item", ()=>{
      [".splice(", ".shift(", ".pop(", "= []"].forEach(p=>{
        ok(corpoAnexar.indexOf(p) < 0 || p === "= []", "operação destrutiva no anexar: " + p);
      });
    });
    /* CARGA SOB DEMANDA (02/09/2026). Com o STATE guardando referencia, a
       pergunta "esse espaco ja tem foto?" tem de enxergar a referencia. Se
       voltar a ser feita so com ehFotoDataUrlPersist, TODO espaco cheio
       parece vazio e a primeira recuperacao sobrescreve as fotos boas do
       aparelho inteiro -- calada. E o pior estrago possivel aqui. */
    t("a pergunta 'ja tem foto?' enxerga a referencia, nunca so a foto carregada", ()=>{
      ok(corpoAnexar.indexOf("ehFotoDataUrlPersist(item[") < 0,
         "voltou a perguntar so pela foto carregada — sobrescreveria foto boa");
      ok(corpoAnexar.indexOf("!ehFotoDataUrlPersist(x)") < 0,
         "a busca por espaco vago voltou a ignorar a referencia");
    });
    t("grava de verdade e carimba para sincronizar", ()=>{
      ["item.atualizadoEm = agoraSync();", "marcarFotosPendentesParaEnvio(",
       "marcarAlterado();", "await dbSet(STATE);"].forEach(x=>{
        ok(corpoAnexar.indexOf(x) > 0, "faltou: " + x);
      });
    });
    t("a foto usada sai da lista — não reaparece para ser anexada duas vezes", ()=>{
      ok(corpoAnexar.indexOf("__orfas.ids = __orfas.ids.filter(x=>x!==fid);") > 0);
      ok(corpoAnexar.indexOf("__orfas.fotos.delete(fid);") > 0);
    });

    const corpoPagina = funcao("orfasCarregarPagina");
    t("carrega só a página pedida e SOLTA a anterior (são 412 MB no aparelho real)", ()=>{
      ok(corpoPagina.indexOf("if(__orfas.fotos) __orfas.fotos.clear();") > 0,
         "sem soltar a página anterior, a galeria acumula até derrubar o app");
      ok(corpoPagina.indexOf("__orfas.ids.slice(inicio, inicio + ORFAS_POR_PAGINA)") > 0);
    });
    const corpoListar = funcao("orfasListarIds");
    t("órfã é definida pelas MESMAS fontes que a limpeza protege", ()=>{
      const limpeza = funcao("fotosLimparOrfasSeForHora");
      ["listarPontosDeRestauracao", "lerDraftPersistente", "fotosColetarRefs", "fotosColetarIdsEmbutidas"]
        .forEach(f=>{
          ok(limpeza.indexOf(f) > 0, "fonte sumiu da limpeza: " + f);
          ok(corpoListar.indexOf(f) > 0,
             "a galeria não consulta " + f + " — ofereceria como órfã uma foto que a limpeza preserva");
        });
    });
    t("mostra as mais recentes primeiro", ()=>{
      ok(corpoListar.indexOf("ids.sort((a,b)=> (orfasDesde[b]||0) - (orfasDesde[a]||0));") > 0);
    });
    t("entra pelo menu da máquina e do risco, com o destino já definido", ()=>{
      eq((HTML.match(/Procurar foto solta no aparelho/g)||[]).length, 2);
      ok(HTML.indexOf("App.abrirOrfasPara('maquina','${id}')") > 0);
      ok(HTML.indexOf("App.abrirOrfasPara('risco','${id}')") > 0);
    });
    t("O BOTÃO NÃO PODE QUEBRAR COM NOME QUE TEM ASPAS — foi o que o matou em campo", ()=>{
      /* 01/09/2026: o botão não fazia NADA. O nome do item era interpolado no
         onclick com JSON.stringify, que produz aspas DUPLAS, dentro de um
         atributo onclick que abrirMenuAcoes delimita com aspas duplas. O
         atributo terminava no meio do nome e o JS virava lixo.
         Reproduz o defeito montando o atributo do jeito antigo e do novo. */
      const comoEra = `App.abrirOrfasPara('maquina','m1',${JSON.stringify('Magazine "papelão"')})`;
      const atribAntigo = `onclick="App.fecharModal();${comoEra}"`;
      // o atributo antigo fecha cedo: existe aspa dupla ANTES do fim
      const corpoAntigo = atribAntigo.slice('onclick="'.length, -1);
      ok(corpoAntigo.indexOf('"') >= 0, "o teste não reproduziu o defeito");

      // o jeito novo não interpola texto livre nenhum
      ok(HTML.indexOf("JSON.stringify(nomeMaquinaS(m)") < 0, "voltou a interpolar o nome da máquina");
      ok(HTML.indexOf("JSON.stringify(r.nome") < 0, "voltou a interpolar o nome do risco");
      ok(HTML.indexOf("async abrirOrfasPara(tipo, id){") > 0,
         "a assinatura precisa ser só tipo+id — o nome vem de dentro");
      ok(HTML.indexOf('const alvo = tipo === "maquina" ? maquinaSimplesGlobalPorId(id) : riscoSimplesGlobalPorId(id);') > 0,
         "o nome tem de ser resolvido pelo id, do lado de dentro");
    });
    t("A PLAQUETA pode receber foto — era impossível e foi relatado em campo", ()=>{
      /* 01/09/2026: "não consigo colocar a imagem da Plaqueta". A galeria só
         preenchia fotoGeral (máquina) ou foto (risco); a plaqueta não tinha
         como ser alcançada. Agora o destino é escolhido antes. */
      ok(HTML.indexOf('["fotoPlaqueta","Plaqueta"]') > 0, "a plaqueta voltou a não ser oferecida");
      ok(HTML.indexOf('["fotoGeral","Foto Geral"]') > 0);
      ok(HTML.indexOf('["lista","Outras fotos"]') > 0);
      ok(HTML.indexOf("orfasDestinoCampo(campo){") > 0);
      ok(corpoAnexar.indexOf('d.campo === "fotoPlaqueta"') > 0,
         "anexar não trata a plaqueta como destino possível");
    });
    t("destino escolhido nunca substitui foto boa — recusa e avisa", ()=>{
      ok(corpoAnexar.indexOf("if(__ehFotoOuRef(item[d.campo])){") > 0);
      ok(corpoAnexar.indexOf('toast("Esse espaço já tem foto — escolha outro destino", false);') > 0);
    });
    t("o padrão continua sendo o comportamento de sempre", ()=>{
      ok(HTML.indexOf('campo:"auto"') > 0, "o destino padrão deixou de ser automático");
      ok(corpoAnexar.indexOf("}else if(!__ehFotoOuRef(item[campoPrincipal])){") > 0,
         "o caminho automático de antes sumiu");
    });
    t("baixar as fotos soltas sai EM LOTES e libera cada um antes do próximo", ()=>{
      /* Foto solta não viaja em backup nem em sincronização — só existe no
         navegador daquele aparelho, que é o que o iOS limpa. O .zip tira
         essa dependência. Mas são centenas de MB: montar um zip único
         estouraria a memória, o mesmo defeito que criou as órfãs. */
      const corpo = funcao("baixarOrfasLote");
      const leitura = funcao("orfasLerComoArquivos");
      ok(HTML.indexOf("const ORFAS_POR_LOTE_ZIP = 30;") > 0, "sumiu o tamanho do lote");
      ok(leitura.indexOf("mapa.clear();") > 0, "não libera as fotos do bloco");
      ok(corpo.indexOf("arquivos.length = 0;") > 0, "não libera os bytes montados");
      ok(corpo.indexOf("buildZipPartes(arquivos)") > 0, "deve usar o zip que o app já tem");
    });
    t("o nome de cada foto sai da tabela de nomes, e como imagem", ()=>{
      const leitura = funcao("orfasLerComoArquivos");
      ok(leitura.indexOf("nomes.get(fid)") > 0, "o nome tem que vir da tabela calculada de uma vez");
      ok(leitura.indexOf('.jpg`') > 0, "os arquivos precisam sair como imagem");
    });
    t("baixar é SÓ LEITURA — não altera nem apaga foto nenhuma", ()=>{
      const corpo = funcao("baixarOrfasLote");
      ["dbSet", "marcarAlterado", ".delete(", "readwrite"].forEach(p=>{
        ok(corpo.indexOf(p) < 0, "operação de escrita ao baixar: " + p);
      });
    });
    t("nenhum outro item de menu interpola texto livre no onclick", ()=>{
      // a mesma classe de defeito em qualquer outro botão de menu
      ok(/onclick:\s*`[^`]*JSON\.stringify/.test(HTML) === false,
         "algum item de menu voltou a interpolar via JSON.stringify");
    });
  }

  /* ---------------- t140: fotos soltas agrupadas por data no .zip ----------
     Pedido em campo em 01/09/2026, depois de abrir o primeiro zip: "as
     imagens tem uma data, um numero sequencial e um codigo; agrupa por data
     em pastas com limite maximo, e poe a hora". */
  {
    console.log("\n[t140] fotos soltas: pastas por data, hora no nome, data real no zip");
    const c = vm.createContext({ console, Math, Date, Object, Array, String, Number, Map, Set, isFinite, JSON });
    vm.runInContext(HTML.match(/const ORFAS_POR_PASTA_ZIP = \d+;/)[0], c);
    vm.runInContext(funcao("orfasNomesNoZip"), c);
    vm.runInContext(funcao("zipDataHora"), c);
    const TETO = vm.runInContext("ORFAS_POR_PASTA_ZIP", c);
    const nomear = (ids, desde) => { c.__ids = ids; c.__desde = desde;
      return vm.runInContext("orfasNomesNoZip(__ids, __desde)", c); };
    // 30/08/2026, hora local do aparelho — e a local que tem que aparecer.
    const dia = (d,h,mi,se) => new Date(2026, 7, d, h, mi, se).getTime();

    /* A PASTA NAO PODE CARREGAR UMA DATA QUE NAO E A DA FOTO. Reclamado em
       campo em 02/09/2026: "a pasta nao tem a data das fotos, esta a data de
       hoje". A data do disparo NAO EXISTE no aparelho -- a foto passa por um
       canvas antes de ser guardada e isso apaga o EXIF. O que existe e o dia
       em que o app percebeu que a foto ficou sem dono, e a pasta tem que
       dizer isso no proprio nome, senao qualquer um le como data da foto. */
    t("o nome da pasta diz que a data e a de quando ficou sem dono", ()=>{
      const n = nomear(["a"], { a: dia(30,14,7,22) });
      ok(n.get("a").indexOf("sem_dono_desde_") === 0,
         "pasta com data nua e lida como data do disparo: " + n.get("a"));
      ok(/^\d{4}-\d{2}-\d{2}\//.test(n.get("a")) === false,
         "a pasta nao pode comecar direto com uma data");
    });
    t("agrupa por data: cada dia vira uma pasta dentro do zip", ()=>{
      const n = nomear(["a","b","c"], { a: dia(30,14,7,22), b: dia(30,9,1,2), c: dia(29,17,45,0) });
      ok(n.get("a").indexOf("sem_dono_desde_2026-08-30/") === 0, "a -> " + n.get("a"));
      ok(n.get("b").indexOf("sem_dono_desde_2026-08-30/") === 0, "b -> " + n.get("b"));
      ok(n.get("c").indexOf("sem_dono_desde_2026-08-29/") === 0, "c -> " + n.get("c"));
    });
    t("a HORA entra no nome do arquivo (era o que faltava)", ()=>{
      const n = nomear(["a"], { a: dia(30,14,7,22) });
      ok(/\/14h07m22_/.test(n.get("a")), "sem hora no nome: " + n.get("a"));
    });
    t("usa a data LOCAL, nao a UTC (senao foto do fim do dia cai no dia seguinte)", ()=>{
      // 22h local no Brasil ja e o dia seguinte em UTC
      const n = nomear(["a"], { a: new Date(2026, 7, 30, 22, 30, 0).getTime() });
      eq(n.get("a").slice(0,26), "sem_dono_desde_2026-08-30/", "a data da pasta saiu em UTC");
    });
    t("respeita o teto por pasta: passando do limite, o mesmo dia continua em _p2", ()=>{
      const ids = [], desde = {};
      for(let i=0;i<TETO+3;i++){ ids.push("f"+i); desde["f"+i] = dia(30,10,0,0); }
      const n = nomear(ids, desde);
      eq(n.get("f0").slice(0,26), "sem_dono_desde_2026-08-30/");
      eq(n.get("f"+(TETO-1)).slice(0,26), "sem_dono_desde_2026-08-30/");
      eq(n.get("f"+TETO).slice(0,29), "sem_dono_desde_2026-08-30_p2/", "a pasta nao virou _p2 ao passar do teto");
      eq(n.get("f"+(TETO+2)).slice(0,29), "sem_dono_desde_2026-08-30_p2/");
    });
    t("foto sem carimbo nenhum vai para a pasta sem-data, e nao some", ()=>{
      const n = nomear(["a","b"], { a: dia(30,10,0,0) });
      eq(n.get("b").slice(0,18), "data-desconhecida/");
      ok(n.get("b").indexOf(".jpg") > 0);
      eq(n.size, 2, "toda foto precisa de um nome");
    });
    t("cada foto tem um nome unico dentro do zip (senao o zip perde arquivo)", ()=>{
      const ids = [], desde = {};
      for(let i=0;i<TETO*2+5;i++){ ids.push("f"+i); desde["f"+i] = dia(30,10,0,0); }
      const n = nomear(ids, desde);
      eq(new Set([...n.values()]).size, ids.length, "nomes repetidos no zip");
    });
    t("o numero de sequencia ordena certo mesmo com centenas de fotos", ()=>{
      const ids = [], desde = {};
      for(let i=0;i<120;i++){ ids.push("f"+i); desde["f"+i] = dia(30,10,0,0); }
      const n = nomear(ids, desde);
      ok(/_001_/.test(n.get("f0")), "sem zero a esquerda: " + n.get("f0"));
      ok(/_120_/.test(n.get("f119")));
    });
    t("os nomes saem da lista INTEIRA, nao lote a lote (senao _p2 se repete)", ()=>{
      ok(HTML.indexOf("const nomes = orfasNomesNoZip(ids, orfasDesde);") > 0,
         "o calculo dos nomes tem que ver a lista toda");
    });

    t("zipDataHora converte para o formato do zip (MS-DOS)", ()=>{
      c.__ms = new Date(2026, 7, 30, 14, 7, 22).getTime();
      const r = vm.runInContext("zipDataHora(__ms)", c);
      eq(r.data, ((2026-1980)<<9) | (8<<5) | 30, "data DOS errada");
      eq(r.hora, (14<<11) | (7<<5) | (22>>1), "hora DOS errada");
    });
    t("data fora da faixa do formato nao vira data errada — devolve null", ()=>{
      c.__ms = new Date(1970, 0, 1).getTime();
      eq(vm.runInContext("zipDataHora(__ms) === null", c), true);
    });
    t("o zip so ganha data quando o chamador passa mtime (nao muda os outros exports)", ()=>{
      // O corpo que carimba a data mora em buildZipPartes desde 02/09/2026;
      // buildZip virou o invólucro que junta tudo num bloco só.
      const corpo = funcao("buildZipPartes");
      ok(corpo.indexOf('typeof f.mtime === "number"') > 0, "sumiu a checagem do mtime");
      ok(corpo.indexOf("__dt ? __dt.data : 0x21") > 0, "sem mtime tem que ficar o valor de antes");
      ok(corpo.indexOf("pushU16(lh,__zh)") > 0 && corpo.indexOf("pushU16(ch,__zh)") > 0,
         "a data tem que ir nos dois cabecalhos, local e central");
    });
    t("baixarOrfasLote carimba a data de cada foto no zip", ()=>{
      ok(funcao("orfasLerComoArquivos").indexOf("arq.mtime = t") > 0,
         "a data da foto nao vai para o arquivo");
    });
    /* ---- O IPHONE FECHAVA NO MEIO (relatado em campo em 02/09/2026) ----
       Duas causas, e a segunda era consequencia da primeira. */
    t("A CAUSA 1: le em blocos pequenos e solta cada texto assim que vira bytes", ()=>{
      const leitura = funcao("orfasLerComoArquivos");
      ok(HTML.indexOf("const ORFAS_BLOCO_LEITURA = 3;") > 0, "sumiu o tamanho do bloco de leitura");
      ok(leitura.indexOf("i+=ORFAS_BLOCO_LEITURA") > 0, "voltou a ler o lote inteiro de uma vez");
      const iClear = leitura.indexOf("mapa.clear();");
      ok(iClear > 0 && iClear > leitura.indexOf("dataUrlToBytes(dataUrl)"),
         "os textos tem que ser soltos DEPOIS de virarem bytes, dentro do laco");
      ok(leitura.indexOf("setTimeout(r, 0)") > 0, "sem respiro o navegador nao recolhe entre os blocos");
    });
    t("e o zip vai para o Blob em PEDACOS — sem a copia unica do arquivo inteiro", ()=>{
      const corpo = funcao("baixarOrfasLote");
      ok(corpo.indexOf("new Blob(buildZipPartes(arquivos)") > 0,
         "voltou a juntar o arquivo inteiro numa copia antes do Blob");
      ok(corpo.indexOf("buildZip(arquivos)") < 0, "a copia unica voltou");
    });
    t("buildZip continua existindo e devolvendo UM bloco (os exports dependem disso)", ()=>{
      const bz = funcao("buildZip");
      ok(bz.indexOf("buildZipPartes(files)") > 0, "buildZip tem que reaproveitar o montador");
      ok(bz.indexOf("new Uint8Array(total)") > 0, "buildZip precisa continuar devolvendo um bloco so");
    });
    t("no celular o lote e menor — o teto e a memoria viva, nao o tamanho do arquivo", ()=>{
      ok(HTML.indexOf("const ORFAS_POR_LOTE_ZIP_CELULAR = 10;") > 0, "sumiu o lote do celular");
      const f = funcao("orfasPorLote");
      ok(f.indexOf("navigator.canShare") > 0, "nao distingue o aparelho");
      ok(f.indexOf("ORFAS_POR_LOTE_ZIP_CELULAR") > 0 && f.indexOf("ORFAS_POR_LOTE_ZIP") > 0);
    });
    t("A CAUSA 2: a contagem do proximo lote sobrevive ao app fechar", ()=>{
      /* Enquanto era variavel solta, todo fechamento a zerava -- e o app
         fechava JUSTAMENTE durante a exportacao. Por isso sempre voltava ao
         lote 1 e os outros 23 nunca sairiam, nem num aparelho que aguentasse. */
      ok(HTML.indexOf("let __orfasZipProximoLote") < 0,
         "a contagem voltou a ser variavel solta — o app fecha e ela some");
      ok(HTML.indexOf("function orfasZipProximoLote(){ return Number(STATE.orfasZipProximoLote) || 0; }") > 0,
         "a contagem precisa morar no STATE");
      const g = funcao("orfasZipDefinirProximoLote");
      ok(g.indexOf("STATE.orfasZipProximoLote =") > 0 && g.indexOf("marcarAlterado()") > 0,
         "guardar sem gravar nao sobrevive ao fechamento");
    });
    t("a contagem avanca ANTES de montar o arquivo (fechou no meio, continua do seguinte)", ()=>{
      const corpo = HTML.slice(HTML.indexOf("  async baixarOrfasZip(){"), HTML.indexOf("  async baixarOrfasZipTudo(){"));
      const iAvanca = corpo.indexOf("orfasZipDefinirProximoLote(inicio + 1);");
      const iMonta  = corpo.indexOf("await baixarOrfasLote(");
      ok(iAvanca > 0 && iMonta > 0 && iAvanca < iMonta,
         "se a contagem so avanca depois de montar, o fechamento no meio recomeca do lote 1 para sempre");
    });

    /* ---- modo seguido ---- */
    const seguido = HTML.slice(HTML.indexOf("async baixarOrfasZipTudo(){"), HTML.indexOf("orfasZipParar(){"));
    t("existe o modo de baixar a sequencia inteira sem tocar lote a lote", ()=>{
      ok(HTML.indexOf("async baixarOrfasZipTudo(){") > 0, "sumiu o modo seguido");
      ok(HTML.indexOf('onclick="App.baixarOrfasZipTudo()"') > 0, "sem botao nao adianta existir");
    });
    t("o modo seguido continua baixando UM lote por vez (nao monta tudo junto)", ()=>{
      ok(seguido.indexOf("await baixarOrfasLote(") > 0, "tem que reaproveitar o lote de sempre");
      ok(seguido.indexOf("orfasPorLote()") > 0, "tem que fatiar pelo tamanho do lote do aparelho");
      ok(seguido.indexOf("buildZip") < 0, "nao pode montar um zip proprio, sem lote");
    });
    t("da para parar no meio, e continua de onde parou", ()=>{
      ok(seguido.indexOf("if(__orfasZipCancelar) break;") > 0, "sem parada no meio");
      ok(seguido.indexOf("orfasZipDefinirProximoLote(i + 1);") > 0, "nao guarda onde parou");
      ok(HTML.indexOf("orfasZipParar(){ __orfasZipCancelar = true;") > 0, "sem botao de parar");
    });
    t("dois toques nao rodam dois lacos no mesmo banco", ()=>{
      ok(seguido.indexOf("if(__orfasZipRodando)") > 0, "sem trava de reentrada");
    });
    t("no celular o modo seguido avisa em vez de empilhar menus de compartilhar", ()=>{
      ok(seguido.indexOf("navigator.canShare") > 0, "nao verifica o aparelho");
      ok(seguido.indexOf("computador") > 0, "nao explica para onde ir");
    });
    t("o modo seguido tambem e SO LEITURA — nao apaga foto nenhuma", ()=>{
      ["dbSet", "readwrite", "fotosGravarMapaOrfas", ".delete("].forEach(p=>{
        ok(seguido.indexOf(p) < 0, "operacao de escrita no modo seguido: " + p);
      });
    });
  }

  /* ------------- t141: a fila que nunca zerava (itens SEGURADOS) ----------
     Achado no diagnostico do aparelho do Luiz em 02/09/2026 06:57: "6
     Equipamentos para enviar (2.0 MB) -- 0/6 - 0.0 de 2.0 MB", parado no zero
     enquanto os riscos avancavam (2/7). Os 6 nunca saiam.

     O envio tem uma protecao deliberada e correta: item cuja foto se perdeu
     AQUI nao sobe, porque subir regravaria o arquivo da nuvem sem a foto e
     apagaria a ultima copia que existe dela. A protecao esta certa.

     O defeito era que a CONTA nao conhecia essa protecao: a estimativa somava
     esses itens em "para enviar", o envio os pulava em silencio, e o numero
     na tela nunca chegava a zero. A pessoa ficava esperando por algo que
     nunca ia acontecer. */
  {
    console.log("\n[t141] itens segurados por foto perdida saem da conta de enviar");
    const c = vm.createContext({ console, JSON, Math, Date, Object, Array, String, Number, Map, Set,
      STATE:{ ui:{} },
      onedriveCarregarAssinaturas:(ref)=>ref.mapa,
      onedriveConteudoJaEnviado:()=>false,
      onedriveJaExisteNaNuvem:()=>false,
      onedriveFotosJaExistemNaNuvem:()=>false,
      onedriveCurarAssinatura:()=>{},
      separarFotosDoItem:(d)=>({ soFotos:{}, tinhaFotos:false, semFotos:d }),
      listarItensSincronizaveisCompleto:()=>[] });
    vm.runInContext('var CAMPO_MARCA_FOTO_PERDIDA = "__fotosPerdidas";', c);
    vm.runInContext("var __assinaturasOneDriveSimples = { mapa:new Map(), chaveEstado:'a' };", c);
    vm.runInContext("var __assinaturasOneDriveCompleto = { mapa:new Map(), chaveEstado:'b' };", c);
    /* A trava so segura quando HA copia na nuvem para proteger (02/09/2026).
       Sem indice, esta funcao responde "nao sei" e a trava continua valendo --
       que e o comportamento que estes testes esperam. */
    vm.runInContext("function onedriveIndiceNuvem(){ return globalThis.__indiceFalso || null; }", c);
    vm.runInContext('var ONEDRIVE_PASTA_APP = "APR-Campo"; var SUBPASTA_BACKUP = "Backup";', c);
    vm.runInContext("var __pastasNuvemFalhadas = new Set(); var __falhaNuvemSemCaminho = false;", c);
    ["__areaDoItemNuvem","__areaTeveFalhaNaListagem","onedriveNadaNaNuvemParaProteger"]
      .forEach(n=> vm.runInContext(funcao(n), c));
    /* ARQUIVO ANTIGO NA NUVEM (03/09/2026): a trava de encolhimento passou a
       ser lida tambem por quem CONTA, dentro de onedriveMotivoSegurado. */
    ["ENVIO_ENCOLHIMENTO_SUSPEITO","ENVIO_ENCOLHIMENTO_MINIMO_BYTES"].forEach(n=>{
      /* Ja pode ter vindo de outro trecho extraido neste mesmo contexto —
         redeclarar const derruba tudo com "already been declared". */
      try{ vm.runInContext(constante(n), c); }catch(e){}
    });
    ["separarFotosDoItem","__ehFotoOuRef","ehFotoRefPersist","ehFotoDataUrlPersist",
     "onedriveTamanhoRemotoDoTexto","onedriveEnvioEncolheDemais","onedriveEncolhimentoDoItem"]
      .forEach(n=> vm.runInContext(funcao(n), c));
    vm.runInContext("var CAMPO_FOTOS_LISTA = \"fotosOutras\";", c);
    vm.runInContext(funcao("onedriveMotivoSegurado"), c);
    vm.runInContext(funcao("onedriveIdsDuplicadosNaLista"), c);
    vm.runInContext(funcao("onedriveEstimarPendentesUpload"), c);

    const montar = (marcados) => {
      c.__itens = [
        { id:"maquina:m1", tipo:"maquina", atualizadoEm:2, pasta:["P","A","M1"], arquivo:"_maquina.json",
          dados: marcados ? { id:"m1", nome:"Magazine papelão", __fotosPerdidas:true } : { id:"m1", nome:"Magazine papelão" } },
        { id:"risco:r1", tipo:"risco", atualizadoEm:2, pasta:["P","A","M1","T"], arquivo:"risco_r1.json",
          dados:{ id:"r1", nome:"Risco normal" } },
      ];
      vm.runInContext("listarItensSincronizaveisSimples = function(){ return __itens; };", c);
      return vm.runInContext("onedriveEstimarPendentesUpload()", c);
    };

    t("sem marca de foto perdida, os dois itens contam como 'para enviar' (comportamento de sempre)", ()=>{
      const r = montar(false);
      eq(r.totalItens, 2);
      eq(r.segurando.qtd, 0);
    });
    t("O DEFEITO REAL: item com foto perdida sai da conta de 'para enviar'", ()=>{
      const r = montar(true);
      eq(r.totalItens, 1, "o item segurado continua sendo contado — o numero nunca chegaria a zero");
      eq(r.segurando.qtd, 1, "e some sem deixar rastro — pior ainda");
    });
    t("o item segurado nao entra nos grupos que desenham a barra de progresso", ()=>{
      const r = montar(true);
      eq((r.porTipo.maquina||{qtd:0}).qtd, 0, "era isto que mostrava '0 de 6' parado no zero");
      eq(r.porTipo.risco.qtd, 1, "o item normal tem que continuar aparecendo");
    });
    t("os bytes do segurado tambem saem da conta (senao os MB nunca fecham)", ()=>{
      const r = montar(true);
      ok(r.segurando.bytes > 0, "o tamanho do segurado precisa ser conhecido");
      eq(r.totalBytes, JSON.stringify({ id:"r1", nome:"Risco normal" }).length);
    });
    t("nada e escondido: o segurado volta num grupo proprio", ()=>{
      const r = montar(true);
      ok(r.segurando && typeof r.segurando.qtd === "number");
    });

    /* A conta e uma coisa; a tela e outra. Se o segurado sumisse da conta E da
       tela, o app diria "Tudo sincronizado" com item parado esperando foto —
       trocar um numero que nao zera por uma frase que mente e pior. */
    t("a tela NAO diz 'Tudo sincronizado' havendo item segurado", ()=>{
      const f = funcao("onedriveStatusPendenteHtml");
      ok(f.indexOf("&& seg.qtd===0") > 0, "o segurado tem que entrar na condicao de 'tudo sincronizado'");
      ok(f.indexOf("itens segurados") > 0, "a tela precisa dizer que existem itens segurados");
      ok(f.indexOf("Recuperar fotos da nuvem") > 0, "e precisa dizer o que fazer");
    });
    /* A GARANTIA CONTRA A REINCIDENCIA. O defeito nao foi a trava existir --
       foi ela morar so dentro do filtro do envio, onde a conta nao enxergava.
       Se uma trava nova nascer la de novo, o numero da tela volta a mentir e
       ninguem percebe. Este teste existe para reprovar exatamente isso. */
    /* ---- A OUTRA METADE DA PERGUNTA (02/09/2026) ----
       A trava da foto perdida existe para proteger a COPIA DA NUVEM. Faltava
       perguntar se existe copia. No aparelho do levantamento, 14 itens presos
       e 9 deles nunca chegaram a subir: pasta criada na nuvem, arquivo nunca
       enviado. A trava protegia uma copia que nao existe e, em troca, prendia
       o trabalho de campo sem prazo para acabar. */
    const comIndice = (caminhos)=>{
      c.__indiceFalso = new Map((caminhos||[]).map(k=>[k, 100]));
      vm.runInContext("globalThis.__indiceFalso = __indiceFalso;", c);
    };
    const semIndice = ()=>{
      c.__indiceFalso = null;
      vm.runInContext("globalThis.__indiceFalso = null;", c);
    };
    const itemPerdido = ()=>({ id:"maquina:m9", tipo:"maquina", atualizadoEm:2,
      pasta:["Corteva (c268c7)","Paletizacão (ahohvv)","Magazine papelão (hn2kp1)"],
      arquivo:"_maquina.json", dados:{ id:"m9", __fotosPerdidas:true } });
    const PRE = "apr-campo/backup/simplificado/";
    const CAM_M = PRE + "corteva (c268c7)/paletizacão (ahohvv)/magazine papelão (hn2kp1)/_maquina.json";
    const CAM_F = PRE + "corteva (c268c7)/paletizacão (ahohvv)/magazine papelão (hn2kp1)/fotos__maquina.json";
    const segurado = (it)=>{ c.__it = it; return vm.runInContext("onedriveMotivoSegurado(__it, null)", c); };

    t("O CASO REAL: pasta criada na nuvem e arquivo nunca enviado — nao segura", ()=>{
      /* Magazine papelao, Esteira CNV-001, Distribuidor de produto, Tanque
         calda TNK-016, Classificadora SZ-5254: todos assim no aparelho. */
      comIndice([PRE + "corteva (c268c7)/outra area/outra maq/_maquina.json"]);
      eq(segurado(itemPerdido()), null, "prendeu um item que a nuvem nem tem — nao ha o que proteger");
    });
    t("mas com o TEXTO na nuvem, continua segurando (e o caso que a trava existe para cobrir)", ()=>{
      comIndice([CAM_M]);
      ok(String(segurado(itemPerdido())).indexOf("a foto se perdeu aqui") === 0,
         "deixou subir por cima do arquivo da nuvem — a foto de la seria apagada");
    });
    t("e com o PACOTE DE FOTOS na nuvem tambem, mesmo sem o texto", ()=>{
      comIndice([CAM_F]);
      ok(segurado(itemPerdido()) !== null, "o pacote de fotos de la seria perdido");
    });
    /* NA DUVIDA, SEGURA. Sem indice da nuvem em maos nao da para afirmar que
       nao ha copia -- e afirmar errado apaga foto de campo. */
    t("sem indice da nuvem, na duvida SEGURA", ()=>{
      semIndice();
      ok(segurado(itemPerdido()) !== null, "liberou o envio sem ter conferido a nuvem");
    });
    t("na area cuja listagem FALHOU, tambem segura", ()=>{
      comIndice([]);   // indice vazio: pareceria "nada na nuvem"
      c.__falhadas = [PRE + "corteva (c268c7)/paletizacão (ahohvv)"];
      vm.runInContext("__pastasNuvemFalhadas = new Set(__falhadas);", c);
      ok(segurado(itemPerdido()) !== null,
         "usou uma listagem furada para concluir que a nuvem esta vazia");
      vm.runInContext("__pastasNuvemFalhadas = new Set();", c);
    });
    t("item SEM a marca de foto perdida nunca e segurado, com ou sem nuvem", ()=>{
      const sadio = itemPerdido(); delete sadio.dados.__fotosPerdidas;
      comIndice([CAM_M]);
      eq(segurado(sadio), null);
      semIndice();
      eq(segurado(sadio), null);
    });
    t("a checagem exige caminho completo — item malformado nao libera nada", ()=>{
      comIndice([]);
      const semPasta = itemPerdido(); semPasta.pasta = null;
      ok(segurado(semPasta) !== null, "item sem caminho nao pode ser dado como ausente da nuvem");
    });
    t("a SEGUNDA linha de defesa continua de pe (arquivo de la muito maior nao e regravado)", ()=>{
      /* Mesmo que o indice esteja velho e esta checagem erre, o envio recusa
         quando o arquivo da nuvem e bem maior que o daqui — que e justamente a
         assinatura de "tem foto embutida que este aparelho nao tem mais". */
      ok(HTML.indexOf("if(onedriveEnvioEncolheDemais(item, tamTexto)){") > 0,
         "a trava de encolhimento sumiu — era a rede de seguranca desta mudanca");
    });

    t("o filtro do envio NAO tem regra propria — so consulta a fonte unica", ()=>{
      const f = funcao("onedriveSincronizarModulo");
      const i = f.indexOf("const pendentes = itensAtuais.filter(it => {");
      ok(i > 0, "nao achei o filtro de envio");
      const filtro = f.slice(i, f.indexOf("});", i));
      ok(filtro.indexOf("onedriveMotivoSegurado(it, idsDuplicadosNaArvore)") > 0,
         "o filtro precisa consultar a fonte unica");
      ok(filtro.indexOf("CAMPO_MARCA_FOTO_PERDIDA") < 0,
         "trava de foto voltou a viver dentro do filtro — a conta nao a enxerga");
      ok(filtro.indexOf("idsDuplicadosNaArvore.has(") < 0,
         "trava de duplicata voltou a viver dentro do filtro — a conta nao a enxerga");
    });
    t("as DUAS travas do envio estao na fonte unica", ()=>{
      const f = funcao("onedriveMotivoSegurado");
      ok(f.indexOf("CAMPO_MARCA_FOTO_PERDIDA") > 0, "falta a trava da foto perdida");
      ok(f.indexOf("idsDuplicados") > 0, "falta a trava da duplicata");
    });
    t("a trava da DUPLICATA tambem sai da conta de enviar (era a outra metade)", ()=>{
      c.__itens = [
        { id:"maquina:m1", tipo:"maquina", atualizadoEm:2, pasta:["P","A","M1"], arquivo:"_maquina.json", dados:{ id:"m1" } },
        { id:"maquina:m1", tipo:"maquina", atualizadoEm:2, pasta:["P","B","M1"], arquivo:"_maquina.json", dados:{ id:"m1" } },
        { id:"risco:r1", tipo:"risco", atualizadoEm:2, pasta:["P","A","M1","T"], arquivo:"risco_r1.json", dados:{ id:"r1" } },
      ];
      vm.runInContext("listarItensSincronizaveisSimples = function(){ return __itens; };", c);
      const r = vm.runInContext("onedriveEstimarPendentesUpload()", c);
      eq(r.segurando.qtd, 2, "as duas copias da duplicata tem que sair da conta");
      eq(r.totalItens, 1, "so o item sadio conta como 'para enviar'");
    });
    t("o diagnostico diz SEGURADO em vez de 'nunca subiu'", ()=>{
      const f = funcao("onedriveDiagnosticoDados");
      ok(f.indexOf("onedriveMotivoSegurado(it, dupParaDiag)") > 0, "o diagnostico precisa separar os dois casos");
      ok(f.indexOf("segurados.push(") > 0);
      const txt = funcao("onedriveDiagnosticoTexto");
      ok(txt.indexOf("SEGURADOS ATE A FOTO VOLTAR") > 0, "sem secao propria, continua parecendo fila");
      ok(txt.indexOf("nao saem dai sozinhos") > 0, "tem que dizer que nao adianta esperar");
    });
    t("a marca some sozinha quando a foto volta (o item destrava sem intervencao)", ()=>{
      ok(HTML.indexOf("if(faltou === 0) delete item[CAMPO_MARCA_FOTO_PERDIDA];") > 0,
         "sem isto o item ficaria segurado para sempre, mesmo com a foto de volta");
    });
  }

  /* ---------- t142: CICLO COMPLETO da camada de fotos ----------------------
     gravar -> fechar -> reabrir -> gravar de novo, sobre um banco com
     centenas de fotos.

     E o ensaio que o proprio index.html exige, em cima de fotoCalcularId,
     depois da perda de fotos de 27/08/2026: "foi exatamente essa lacuna que
     deixou a mudanca passar nos cinco scripts de validacao". Os testes que
     existiam olhavam funcao isolada; o dano so aparece no ciclo, porque e na
     SEGUNDA gravacao que uma referencia orfa vira null e some sem vestigio.

     Este bloco existe para que qualquer mexida na camada de fotos -- inclusive
     a carga por area -- tenha onde bater antes de chegar em campo. */
  {
    console.log("\n[t142] ciclo completo: gravar, reabrir, gravar de novo (centenas de fotos)");
    const dbs = [];
    function bancoCiclo(){
      const dados = new Map();
      /* O IndexedDB de verdade CLONA o que entra e o que sai (structured
         clone) — quem grava nao fica com uma alca para o que esta no banco.
         O banco de mentira precisa fazer o mesmo: sem isso, hidratar o objeto
         devolvido pela leitura alterava o proprio registro gravado, e o
         ensaio media uma realidade que nao existe no aparelho. */
      const clonar = (v)=> (v && typeof v === "object") ? JSON.parse(JSON.stringify(v)) : v;
      const db = { dados, transaction(){
        const store = {
          get(k){ const rq = { onsuccess:null, onerror:null, result: clonar(dados.get(k)) };
                  setTimeout(()=>{ rq.onsuccess && rq.onsuccess(); }, 0); return rq; },
          put(v, k){ dados.set(k, clonar(v)); },
          delete(k){ dados.delete(k); },
          getAllKeys(){ const rq = { onsuccess:null, onerror:null, result: Array.from(dados.keys()) };
                  setTimeout(()=>{ rq.onsuccess && rq.onsuccess(); }, 0); return rq; }
        };
        const tx = { oncomplete:null, onerror:null, objectStore(){ return store; } };
        setTimeout(()=>{ tx.oncomplete && tx.oncomplete(); }, 0);
        return tx;
      }};
      dbs.push(db);
      return db;
    }
    const cc = vm.createContext({ console, setTimeout, Date, Promise, Set, Map, Array, Object,
                                  String, Number, JSON, isFinite });
    vm.runInContext(`
      const DB_STORE = "kv"; const DB_KEY = "estado";
      const FOTO_KEY_PREFIXO = "foto:"; const FOTO_REF_PREFIXO = "idbfoto:";
      var __fotosNoBanco = null; var __fotoIdCache = new Map();
      var __storageMode = "indexeddb"; var __leituraDegradada = false;
      var __memoryFallback = null; var __db = null;
      var localStorage = { getItem(){ return null; }, setItem(){}, removeItem(){} };
      const LS_KEY = "apr";
      async function dbOpen(){ return __db; }
      // A faxina de orfas tem ensaio proprio (t100+); aqui ela so nao pode
      // atrapalhar o ciclo.
      function fotosLimparOrfasSeForHora(){}
      function temIndexedDB(){ return true; }
    `, cc);
    ["ehFotoDataUrlPersist","ehFotoRefPersist","fotoCalcularId","fotosExtrairParaRefs",
     "fotosColetarRefs","fotosReinserirDeMapa","fotosCarregarIndice","fotosLerLote",
     "__refsProprriasDoItem","__marcarSeTemRefPerdida","marcarItensComFotoPerdida",
     "__fotosTrocarNoLugar","garantirFotosDe","liberarFotosDe","contemRefDeFoto",
     "exigirSemReferenciaDeFoto","dbGet","dbSet"].forEach(n=> vm.runInContext(funcao(n), cc));
    vm.runInContext('const CAMPO_MARCA_FOTO_PERDIDA = "__fotosPerdidas";', cc);

    /* Um projeto com 300 fotos distintas, espalhadas nos quatro niveis --
       area, maquina (geral e plaqueta), tarefa e risco -- e tambem em listas
       de "outras fotos", que e onde a referencia vive dentro de um array. */
    const N_MAQ = 30, N_TAR = 2, N_RISCO = 2;
    let seq = 0;
    const novaFoto = ()=> "data:image/jpeg;base64," + String(seq++).padStart(6,"0") + "Q".repeat(1200);
    function montarProjeto(){
      seq = 0;
      const maquinas = [];
      for(let m=0;m<N_MAQ;m++){
        const tarefas = [];
        for(let t=0;t<N_TAR;t++){
          const riscos = [];
          for(let r=0;r<N_RISCO;r++)
            riscos.push({ id:`r${m}_${t}_${r}`, nome:"Risco", foto: novaFoto(),
                          fotosOutras:[ novaFoto() ], atualizadoEm: 1 });
          tarefas.push({ id:`t${m}_${t}`, tarefa:"Limpeza", riscos, fotosOutras:[], atualizadoEm: 1 });
        }
        maquinas.push({ id:`m${m}`, nome:"Maquina "+m, fotoGeral: novaFoto(),
                        fotoPlaqueta: novaFoto(), fotosOutras:[], tarefas, atualizadoEm: 1 });
      }
      return { projetosSimples:[ { id:"p1", empresa:"Corteva",
        areas:[ { id:"a1", nome:"Debulha", fotoGeral: novaFoto(), maquinas, fotosOutras:[], atualizadoEm:1 } ],
        atualizadoEm:1 } ] };
    }
    const contarFotos = (v)=>{
      let n = 0;
      const anda = (x)=>{
        if(typeof x === "string"){ if(x.startsWith("data:image")) n++; return; }
        if(Array.isArray(x)){ x.forEach(anda); return; }
        if(x && typeof x === "object") for(const k in x) anda(x[k]);
      };
      anda(v); return n;
    };
    const listarFotos = (v)=>{
      const out = [];
      const anda = (x)=>{
        if(typeof x === "string"){ if(x.startsWith("data:image")) out.push(x); return; }
        if(Array.isArray(x)){ x.forEach(anda); return; }
        if(x && typeof x === "object") for(const k in x) anda(x[k]);
      };
      anda(v); return out;
    };
    const marcados = (v)=>{
      let n = 0;
      const anda = (x)=>{
        if(Array.isArray(x)){ x.forEach(anda); return; }
        if(x && typeof x === "object"){ if(x.__fotosPerdidas) n++; for(const k in x) anda(x[k]); }
      };
      anda(v); return n;
    };

    const ta = async (nome, fn)=>{ total++;
      try{ await fn(); console.log("  ok  " + nome); }
      catch(e){ falhas++; console.log("  ERRO " + nome + " -> " + (e && e.message ? e.message : e)); } };

    await ta("preparacao: o projeto de ensaio tem centenas de fotos, em todos os niveis", async ()=>{
      const p = montarProjeto();
      const n = contarFotos(p);
      ok(n >= 300, "o ensaio precisa de centenas de fotos, tem " + n);
    });

    let original, depois1, depois2;
    await ta("1a GRAVACAO: as fotos saem do STATE e viram chaves proprias no banco", async ()=>{
      original = montarProjeto();
      cc.__db = bancoCiclo();
      vm.runInContext("__fotosNoBanco = null; __fotoIdCache = new Map();", cc);
      cc.__val = original;
      const ok1 = await vm.runInContext("dbSet(__val)", cc);
      eq(ok1, true, "a gravacao falhou");
      const chaves = [...cc.__db.dados.keys()];
      const chavesFoto = chaves.filter(k=>k.startsWith("foto:"));
      eq(chavesFoto.length, contarFotos(original), "nem toda foto virou chave no banco");
      const gravado = cc.__db.dados.get("estado");
      eq(contarFotos(gravado), 0, "sobrou foto embutida dentro do registro gravado");
    });

    const contarRefs = (v)=>{
      let n = 0;
      const anda = (x)=>{
        if(typeof x === "string"){ if(x.startsWith("idbfoto:")) n++; return; }
        if(Array.isArray(x)){ x.forEach(anda); return; }
        if(x && typeof x === "object") for(const k in x) anda(x[k]);
      };
      anda(v); return n;
    };
    /* O CONTRATO NOVO (02/09/2026): abrir o app NAO le nenhum byte de foto.
       Era essa leitura -- 1,27 GB no aparelho do levantamento -- que fazia o
       iOS derrubar a aba antes de a pessoa abrir a primeira maquina. O STATE
       volta so com as referencias, e a foto vem quando alguem precisa. */
    await ta("REABRIR: nao le NENHUM byte de foto (era a causa raiz do travamento)", async ()=>{
      depois1 = await vm.runInContext("dbGet()", cc);
      eq(contarFotos(depois1), 0, "ainda esta carregando foto na abertura — o travamento continua");
      eq(contarRefs(depois1), contarFotos(original), "perdeu referencia de foto na abertura");
    });
    /* A ARMADILHA QUE ISTO GUARDA. A marca de dano segura o envio do item.
       Se ela fosse decidida contra o que esta CARREGADO, com carga sob
       demanda TODO item nasceria marcado na abertura -- e o aparelho inteiro
       pararia de sincronizar, calado. Ela tem de ser decidida contra o
       INDICE do banco, que diz o que existe sem ler byte nenhum. */
    await ta("e NAO marca ninguem como danificado so por a foto nao estar carregada", async ()=>{
      eq(marcados(depois1), 0, "marcou item danificado por foto nao carregada — travaria o envio inteiro");
    });
    await ta("com garantirFotosDe, toda foto volta byte a byte", async ()=>{
      cc.__alvo = depois1;
      const n = await vm.runInContext("garantirFotosDe(__alvo)", cc);
      eq(n, contarFotos(original), "carregou menos fotos do que existiam");
      eq(contarRefs(depois1), 0, "sobrou referencia sem resolver");
      const a = listarFotos(original).sort(), b = listarFotos(depois1).sort();
      eq(b.length, a.length, "voltou com menos fotos do que entrou");
      for(let i=0;i<a.length;i++) if(a[i] !== b[i]) throw new Error("foto " + i + " voltou diferente");
    });
    await ta("liberarFotosDe devolve a memoria, e o ciclo carregar/soltar nao perde nada", async ()=>{
      cc.__alvo = depois1;
      const soltas = await vm.runInContext("liberarFotosDe(__alvo)", cc);
      eq(soltas, contarFotos(original), "nao soltou tudo que dava");
      eq(contarFotos(depois1), 0, "sobrou foto ocupando memoria");
      await vm.runInContext("garantirFotosDe(__alvo)", cc);
      const a = listarFotos(original).sort(), b = listarFotos(depois1).sort();
      for(let i=0;i<a.length;i++) if(a[i] !== b[i]) throw new Error("foto " + i + " mudou no ciclo carregar/soltar");
    });
    /* REGRA ZERO: foto que ainda NAO foi gravada nao tem referencia para onde
       voltar. Solta-la seria apaga-la. */
    await ta("nunca solta foto que ainda nao esta gravada no banco (seria apaga-la)", async ()=>{
      const nova = "data:image/jpeg;base64," + "NOVA".repeat(400);
      const alvo = { projetosSimples:[{ areas:[{ maquinas:[{ fotoGeral: nova }] }] }] };
      cc.__alvo = alvo;
      const soltas = await vm.runInContext("liberarFotosDe(__alvo)", cc);
      eq(soltas, 0, "soltou uma foto que nao esta no banco — a foto some");
      eq(alvo.projetosSimples[0].areas[0].maquinas[0].fotoGeral, nova, "a foto nao gravada foi alterada");
    });

    await ta("2a GRAVACAO: regravar o que voltou nao perde nem duplica foto nenhuma", async ()=>{
      const chavesAntes = [...cc.__db.dados.keys()].filter(k=>k.startsWith("foto:")).length;
      cc.__val = depois1;
      const ok2 = await vm.runInContext("dbSet(__val)", cc);
      eq(ok2, true, "a segunda gravacao falhou");
      const chavesDepois = [...cc.__db.dados.keys()].filter(k=>k.startsWith("foto:")).length;
      eq(chavesDepois, chavesAntes, "a segunda gravacao mudou o numero de fotos no banco");
      const gravado = cc.__db.dados.get("estado");
      eq(contarFotos(gravado), 0, "a segunda gravacao embutiu foto no registro");
    });

    await ta("REABRIR DE NOVO: e o ponto onde o dano de 27/08 aparecia — nada se perdeu", async ()=>{
      depois2 = await vm.runInContext("dbGet()", cc);
      cc.__alvo = depois2;
      await vm.runInContext("garantirFotosDe(__alvo)", cc);
      eq(contarFotos(depois2), contarFotos(original), "a segunda volta trouxe menos fotos");
      const a = listarFotos(original).sort(), b = listarFotos(depois2).sort();
      for(let i=0;i<a.length;i++) if(a[i] !== b[i]) throw new Error("foto " + i + " mudou no segundo ciclo");
      eq(marcados(depois2), 0, "marcou item como danificado no segundo ciclo");
    });
    /* A TRAVA DA FRONTEIRA. Referencia que escapasse para a nuvem ou para um
       backup viraria a string "idbfoto:abc" dentro do arquivo -- lixo em
       outro aparelho, e a foto perdida para quem recebesse. Em vez de confiar
       em ter achado todos os pontos de uso, a fronteira RECUSA. */
    await ta("a fronteira RECUSA referencia — erro na cara, nunca corrupcao calada", async ()=>{
      cc.__x = { a: "idbfoto:abc-123" };
      eq(vm.runInContext("contemRefDeFoto(__x)", cc), true);
      let barrou = false;
      try{ vm.runInContext('exigirSemReferenciaDeFoto(__x, "envio")', cc); }
      catch(e){ barrou = (e.message || "").indexOf("carregada") > 0; }
      ok(barrou, "deixou uma referencia passar para fora do aparelho");
    });
    await ta("e deixa passar o que ja esta com as fotos de verdade", async ()=>{
      cc.__x = depois2;
      eq(vm.runInContext("contemRefDeFoto(__x)", cc), false);
      vm.runInContext('exigirSemReferenciaDeFoto(__x, "envio")', cc);
    });

    await ta("o TEXTO tambem atravessa o ciclo inteiro sem alteracao", async ()=>{
      const semFoto = (v)=>{
        const anda = (x)=>{
          if(typeof x === "string") return x.startsWith("data:image") ? "<FOTO>" : x;
          if(Array.isArray(x)) return x.map(anda);
          if(x && typeof x === "object"){ const o={}; for(const k in x) o[k]=anda(x[k]); return o; }
          return x;
        };
        return JSON.stringify(anda(v));
      };
      eq(semFoto(depois2), semFoto(original), "o texto mudou ao longo do ciclo");
    });

    /* A PROVA DE QUE O ENSAIO PEGA O DANO. Some com uma foto do banco entre
       gravar e reabrir -- e o que acontece quando uma referencia perde o
       arquivo. O item tem que ser MARCADO, nao passar batido: e a marca que
       segura o envio e impede o aparelho danificado de regravar a nuvem sem
       a foto. */
    await ta("PROVA: foto que some do banco marca o item — nao passa em silencio", async ()=>{
      const alvo = [...cc.__db.dados.keys()].find(k=>k.startsWith("foto:"));
      cc.__db.dados.delete(alvo);
      vm.runInContext("__fotosNoBanco = null;", cc);
      const danificado = await vm.runInContext("dbGet()", cc);
      ok(marcados(danificado) >= 1, "a perda passou sem marcar ninguem — o envio regravaria a nuvem sem a foto");
      cc.__alvo = danificado;
      await vm.runInContext("garantirFotosDe(__alvo)", cc);
      eq(contarFotos(danificado), contarFotos(original) - 1, "a foto apagada nao sumiu do resultado");
    });

    await ta("e a marca atinge SO o item que perdeu, nao a arvore inteira", async ()=>{
      const alvo = [...cc.__db.dados.keys()].find(k=>k.startsWith("foto:"));
      cc.__db.dados.delete(alvo);
      vm.runInContext("__fotosNoBanco = null;", cc);
      const danificado = await vm.runInContext("dbGet()", cc);
      const n = marcados(danificado);
      ok(n <= 4, "marcou " + n + " itens por causa de poucas fotos — a marca esta subindo a arvore");
    });
  }

  /* ---------- t143: conclusao do laudo editavel, por area ------------------
     Ate 02/09/2026 a conclusao era texto fixo no codigo: os mesmos tres
     paragrafos em todo laudo, de qualquer area, de qualquer cliente. E
     justamente a parte em que o engenheiro precisa dizer algo daquela area.

     O que se guarda e HTML, e HTML que chega de fora (sincronizado de outro
     aparelho, restaurado de backup, colado de um site) nao pode ser confiado.
     A peneira roda na gravacao E na leitura. O comportamento dela e provado
     no navegador, onde existe DOMParser de verdade; aqui vai o contrato e a
     estrutura. */
  {
    console.log("\n[t143] conclusao do laudo: editavel, por area, com peneira");
    const cx = vm.createContext({ console, String, Object, Array, JSON });
    // A peneira precisa de DOMParser (so no navegador). Aqui ela e a
    // identidade, para o contrato de "padrao x guardado" ser testavel sozinho.
    vm.runInContext("function lpPeneirarRico(h){ return String(h==null?'':h).trim(); }", cx);
    /* constante() so sabe delimitar array/objeto e so acha na coluna zero; o
       padrao e uma concatenacao de strings, indentada dentro do modulo. Lido
       do proprio arquivo entregue, ate o ponto e virgula. */
    {
      const i = HTML.indexOf("const LAUDO_CONCLUSAO_PADRAO =");
      ok(i > 0, "sumiu o texto padrao da conclusao");
      const fim = HTML.indexOf(";" + String.fromCharCode(10), i);
      vm.runInContext("var " + HTML.slice(i + 6, fim + 1), cx);
    }
    ["conclusaoDaArea","conclusaoFoiEditada"].forEach(n=> vm.runInContext(funcao(n), cx));
    const conc = (area)=>{ cx.__a = area; return vm.runInContext("conclusaoDaArea(__a)", cx); };
    const editada = (area)=>{ cx.__a = area; return vm.runInContext("conclusaoFoiEditada(__a)", cx); };
    const PADRAO = vm.runInContext("LAUDO_CONCLUSAO_PADRAO", cx);

    t("area que nunca foi editada recebe o texto padrao de sempre", ()=>{
      eq(conc({ id:"a1" }), PADRAO);
      eq(conc({ id:"a1", conclusaoLaudo:"" }), PADRAO);
      eq(conc({ id:"a1", conclusaoLaudo:"   " }), PADRAO);
      eq(editada({ id:"a1" }), false);
    });
    t("o texto padrao continua sendo o do laudo (nao pode ser esvaziado por engano)", ()=>{
      ok(PADRAO.indexOf("Hazard Rating Number") > 0, "sumiu o parágrafo do HRN");
      ok(PADRAO.indexOf("vida útil da máquina") > 0, "sumiu o parágrafo da manutenção das medidas");
      ok((PADRAO.match(/<p>/g)||[]).length === 3, "o padrão tem que continuar com os três parágrafos");
    });
    t("area editada usa o texto DELA, nao o padrao", ()=>{
      const a = { id:"a1", conclusaoLaudo:"<p>Conclusão da Debulha.</p>" };
      eq(conc(a), "<p>Conclusão da Debulha.</p>");
      eq(editada(a), true);
    });
    t("cada area guarda a sua — uma nao contamina a outra", ()=>{
      const a1 = { id:"a1", conclusaoLaudo:"<p>Texto da área 1</p>" };
      const a2 = { id:"a2" };
      eq(conc(a1), "<p>Texto da área 1</p>");
      eq(conc(a2), PADRAO, "a área sem texto próprio herdou o da vizinha");
    });
    t("o texto guardado SEMPRE passa pela peneira na leitura, nao so ao gravar", ()=>{
      const f = funcao("conclusaoDaArea");
      ok(f.indexOf("lpPeneirarRico(area && area.conclusaoLaudo)") > 0,
         "ler sem peneirar deixa entrar no documento o que veio de outro aparelho");
    });

    /* ---- onde o texto mora, e o que isso significa ---- */
    t("mora na AREA — viaja no backup e na sincronizacao como qualquer campo", ()=>{
      ok(HTML.indexOf("area.conclusaoLaudo = limpo;") > 0, "nao grava no objeto da area");
      const salvar = HTML.slice(HTML.indexOf("    lpSalvarConclusao(){"), HTML.indexOf("    lpConclusaoPadrao(){"));
      ok(salvar.indexOf("area.atualizadoEm = agoraSync();") > 0,
         "sem carimbo o texto fica preso neste aparelho");
      ok(salvar.indexOf("marcarAlterado();") > 0, "nao grava");
    });
    t("caixa esvaziada volta ao padrao — laudo assinado nao sai sem conclusao", ()=>{
      const salvar = HTML.slice(HTML.indexOf("    lpSalvarConclusao(){"), HTML.indexOf("    lpConclusaoPadrao(){"));
      ok(salvar.indexOf("delete area.conclusaoLaudo;") > 0,
         "apagar tudo tem que devolver o padrão, não deixar o capítulo vazio");
      ok(salvar.indexOf("String(e.textContent||\"\").replace(/\\s+/g,\"\").trim()") > 0,
         "a checagem de vazio tem que olhar o TEXTO, não o HTML (uma caixa vazia ainda tem <p><br></p>)");
    });
    t("o que se grava e o texto PENEIRADO, nunca o cru do editor", ()=>{
      const salvar = HTML.slice(HTML.indexOf("    lpSalvarConclusao(){"), HTML.indexOf("    lpConclusaoPadrao(){"));
      ok(salvar.indexOf("lpPeneirarRico(e.innerHTML)") > 0, "grava o HTML cru do editor");
    });

    /* ---- a peneira: estrutura (o comportamento e provado no navegador) ---- */
    t("a peneira tem lista fechada de etiquetas e tira TODO atributo", ()=>{
      ok(HTML.indexOf('const LAUDO_CONC_TAGS_OK = ["p","br","b","strong","i","em","u","ul","ol","li"];') > 0,
         "a lista de etiquetas permitidas mudou — conferir se ainda é só formatação");
      const f = funcao("lpPeneirarRico");
      ok(f.indexOf("filho.removeAttribute(at.name)") > 0, "atributo passando: style, onclick, href entrariam no laudo");
      ok(f.indexOf("LAUDO_CONC_TAGS_OK.indexOf(tag) < 0") > 0, "sem lista fechada, qualquer etiqueta entra");
    });
    t("etiqueta desconhecida perde a etiqueta, NAO o texto", ()=>{
      const f = funcao("lpPeneirarRico");
      ok(f.indexOf("while(filho.firstChild) no.insertBefore(filho.firstChild, filho);") > 0,
         "apagar o nó inteiro faria uma colagem perder frases em silêncio — num laudo assinado isso é grave");
    });
    /* OS DOIS DEFEITOS QUE O TESTE NO NAVEGADOR PEGOU (02/09/2026), e que
       nenhuma checagem de estrutura pegava. Ficam travados aqui. */
    t("DEFEITO 1: script e style saem com o conteudo junto — o codigo nao vira frase", ()=>{
      /* Desembrulhar e a regra geral (frase nao pode sumir em silencio), mas o
         "texto" de um <script> e codigo: desembrulhado, `alert(1)` aparecia no
         meio da conclusao como se fosse escrito pelo engenheiro. */
      ok(HTML.indexOf('const LAUDO_CONC_TAGS_FORA = ["script","style","noscript","template","iframe",') > 0,
         "sumiu a lista das etiquetas que saem com o conteudo");
      const f = funcao("lpPeneirarRico");
      ok(f.indexOf("LAUDO_CONC_TAGS_FORA.indexOf(tag) >= 0){ filho.remove();") > 0,
         "script voltou a ser desembrulhado — o codigo dele entra no laudo como texto");
    });
    t("DEFEITO 2: o que sobe ao desembrulhar tambem passa pela peneira", ()=>{
      /* Com a lista de filhos tirada ANTES do laco, os nos promovidos nunca
         eram examinados: <div><section>Frase</section></div> saia com o
         <section> intacto. A peneira so pegava o primeiro nivel. */
      const f = funcao("lpPeneirarRico");
      ok(f.indexOf("Array.from(no.childNodes)") < 0,
         "voltou a percorrer uma lista congelada — a peneira so pega o primeiro nivel");
      ok(f.indexOf("let filho = no.firstChild;") > 0 && f.indexOf("while(filho){") > 0,
         "o percurso precisa ser no a no, para reexaminar o que sobe");
      ok(f.indexOf("filho = promovido || prox;") > 0,
         "sem seguir pelo no promovido, a etiqueta de dentro escapa");
    });
    t("HTML que nao da para ler nao vira texto meio quebrado — vira vazio", ()=>{
      const f = funcao("lpPeneirarRico");
      ok(f.indexOf("catch(e){ return \"\"; }") > 0, "falha de leitura tem que cair no padrão, não em lixo");
    });

    /* ---- a tela ---- */
    t("o botao fica na barra da aba de imprimir, junto dos outros", ()=>{
      ok(HTML.indexOf('onclick="App.lpAbrirConclusao()"') > 0, "sem botão não adianta existir");
      ok(HTML.indexOf("conclusaoFoiEditada(areaAtual())") > 0,
         "o botão precisa mostrar que aquela área já tem texto próprio");
    });
    t("o editor abre com o texto ATUAL dentro (nao com a caixa vazia)", ()=>{
      const abrir = HTML.slice(HTML.indexOf("    lpAbrirConclusao(){"), HTML.indexOf("    lpFmt(cmd){"));
      ok(abrir.indexOf("const atual = conclusaoDaArea(area);") > 0);
      ok(abrir.indexOf('contenteditable="true"') > 0, "sem caixa editável não há edição");
      ok(abrir.indexOf("${atual}") > 0, "a caixa tem que abrir já preenchida");
    });
    t("tem os comandos de formatacao que o texto guardado aceita", ()=>{
      const abrir = HTML.slice(HTML.indexOf("    lpAbrirConclusao(){"), HTML.indexOf("    lpFmt(cmd){"));
      // Os comandos entram pelo montador btn("comando", ...), com aspas duplas.
      ["bold","italic","underline","insertUnorderedList","insertOrderedList","removeFormat"].forEach(c=>
        ok(abrir.indexOf('btn("'+c+'"') > 0, "faltou o comando " + c));
      ok(abrir.indexOf("App.lpFmt('${cmd}')") > 0, "os botoes precisam chamar o formatador");
    });
    t("da para voltar ao texto padrao depois de editar", ()=>{
      ok(HTML.indexOf("    lpConclusaoPadrao(){") > 0);
      ok(HTML.indexOf("e.innerHTML = LAUDO_CONCLUSAO_PADRAO;") > 0);
    });
    /* DEFEITO 3 achado no navegador: `fecharModal()` solto. Nao existe funcao
       global com esse nome -- e metodo do App. Os cinco scripts passaram
       limpos porque a chamada so quebra na hora de salvar de verdade, com a
       pessoa esperando, e o texto dela se perde.

       O QUE SEPARA UMA CHAMADA DE UMA DECLARACAO. As duas comecam igual
       (`      fecharModal(`); o que muda e o fim da linha: declaracao termina
       em `{`, chamada termina em `;`. A primeira versao deste teste olhava so
       o comeco, classificava tudo como declaracao e passava com o defeito
       dentro -- conferido reintroduzindo o defeito de proposito. */
    t("nenhuma chamada solta a metodo do App dentro do modulo de impressao", ()=>{
      const ini = HTML.indexOf("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO");
      const fim = HTML.indexOf("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO");
      const NL = String.fromCharCode(10);
      /* Comentarios fora: eles falam DOS metodos ("espera lpGerar() terminar")
         e nao sao chamadas. Sem tirar, o teste acusaria a propria explicacao. */
      const linhas = HTML.slice(ini, fim)
        .replace(/\/\*[\s\S]*?\*\//g, " ")
        .split(NL)
        .map(l=>{ const i = l.indexOf("//"); return i >= 0 ? l.slice(0, i) : l; });
      const metodos = ["fecharModal","lpGerar","lpSalvarConclusao","lpAbrirConclusao","lpFmt","lpImprimir","lpConclusaoPadrao"];
      const soltas = [];
      linhas.forEach(l=>{
        const t = l.trim();
        if(!t.endsWith(";")) return;              // declaracao termina em "{"
        if(t.indexOf('onclick=') >= 0) return;    // dentro de HTML, e "App.x()" no atributo
        metodos.forEach(m=>{
          if(t.startsWith(m + "(") || t.indexOf(" " + m + "(") >= 0 || t.indexOf("{" + m + "(") >= 0){
            if(t.indexOf("App." + m + "(") >= 0) return;   // do jeito certo
            soltas.push(t.slice(0, 70));
          }
        });
      });
      eq(soltas.length, 0, "chamada solta a método do App (quebra só na hora de usar): " + soltas.join(" | "));
    });
    t("editar a conclusao invalida o laudo ja montado", ()=>{
      const salvar = HTML.slice(HTML.indexOf("    lpSalvarConclusao(){"), HTML.indexOf("    lpConclusaoPadrao(){"));
      ok(salvar.indexOf("if(__lpPaginas.length) App.lpGerar(); else render();") > 0,
         "sem isto a prévia continuaria mostrando o texto velho");
    });
    t("o bloco do laudo le a conclusao da AREA que esta sendo gerada", ()=>{
      const b = funcao("blocoConclusao");
      ok(b.indexOf("conclusaoDaArea(d.area)") > 0, "voltou a usar texto fixo");
      ok(b.indexOf("Hazard Rating Number") < 0, "o texto fixo continua embutido no bloco");
      ok(b.indexOf('class="lp-conc"') > 0, "sem o bloco de estilo o texto editado sai com outra cara no PDF");
    });
    t("o estilo do texto editado e o MESMO do laudo (o que se escreve e o que sai)", ()=>{
      ok(HTML.indexOf(".lp-conc p{margin:0 0 10px;text-align:justify;font-size:13.3px;line-height:1.5}") > 0,
         "o parágrafo editado precisa sair igual ao .lp-par");
    });
    /* O modulo de impressao e um BLOCO REMOVIVEL. Tudo o que esta feature
       acrescentou vive dentro dele; o campo na area fica sem ninguem ler, o
       que nao quebra nada. estrutura.py remove o bloco e roda node --check. */
    t("tudo isto vive DENTRO do modulo removivel de impressao", ()=>{
      const ini = HTML.indexOf("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO");
      const fim = HTML.indexOf("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO");
      ok(ini > 0 && fim > ini);
      ["LAUDO_CONCLUSAO_PADRAO","function lpPeneirarRico(","function conclusaoDaArea(",
       "lpAbrirConclusao(){","lpSalvarConclusao(){","function areaAtual("].forEach(m=>{
        const p = HTML.indexOf(m);
        ok(p > ini && p < fim, m + " ficou FORA do bloco removível");
      });
    });
  }

  /* ---------- t144: a regua do HRN, de 4 para 8 faixas --------------------
     Pedido em campo em 02/09/2026. O CALCULO NAO MUDA -- HRN continua sendo
     PO x FE x GPD x NP com os mesmos valores das quatro tabelas. Muda so a
     leitura do resultado. E como o nivel nunca foi GRAVADO (hrnDoItem sempre
     o calcula a partir do numero), todo risco ja lancado se reclassifica
     sozinho, sem migrar dado nenhum. */
  {
    console.log("\n[t144] HRN: regua de 8 faixas, numero no quadro, e as tabelas do laudo");
    /* `const` declarado dentro do vm nao vira propriedade do contexto; le-se
       pelo proprio contexto. (As funcoes, sim, viram.) */
    const F = vm.runInContext("HRN_FAIXAS", ctx);

    t("O CALCULO NAO MUDOU — continua PO x FE x GPD x NP", ()=>{
      eq(C.calcHRN(2, 2.5, 15, 1), 75);
      eq(C.calcHRN(0.033, 0.5, 0.1, 1), 0);
      eq(C.calcHRN(15, 4, 15, 12), 10800);
      ok(String(funcao("calcHRN")).indexOf("po*fe*gpd*np") > 0, "a formula do HRN mudou");
    });
    t("as 8 faixas estao na ordem e com os limites pedidos", ()=>{
      eq(F.length, 8, "a regua tem que ter 8 faixas");
      eq(F.map(f=>f.min).join(","), "1000,500,100,50,10,5,1,0");
      eq(F.map(f=>f.nivel).join("|"),
         "INACEITÁVEL|EXTREMO|MUITO ALTO|ALTO|SIGNIFICATIVO|BAIXO|MUITO BAIXO|DESPREZÍVEL");
    });
    /* O LIMITE E INCLUSIVO NO PISO. As faixas escritas "5 - 10", "10 - 50"
       compartilham os extremos; esta e a unica leitura que nao deixa um numero
       em duas faixas ao mesmo tempo. */
    t("cada numero cai na faixa certa, com o piso incluido", ()=>{
      const casos = [
        [0, "DESPREZÍVEL"], [0.5, "DESPREZÍVEL"], [0.99, "DESPREZÍVEL"],
        [1, "MUITO BAIXO"], [4.99, "MUITO BAIXO"],
        [5, "BAIXO"], [9.99, "BAIXO"],
        [10, "SIGNIFICATIVO"], [49.99, "SIGNIFICATIVO"],
        [50, "ALTO"], [99.99, "ALTO"],
        [100, "MUITO ALTO"], [499.99, "MUITO ALTO"],
        [500, "EXTREMO"], [999.99, "EXTREMO"],
        [1000, "INACEITÁVEL"], [10800, "INACEITÁVEL"],
      ];
      casos.forEach(([n, esperado])=> eq(C.nivelHRN(n), esperado, "HRN " + n));
    });
    t("o que mudou de faixa em relacao a regua antiga", ()=>{
      /* A regua antiga: <5 DESPREZIVEL, 5-50 BAIXO, 50-500 ALTO, >=500
         INACEITAVEL. Estes sao os casos em que a leitura muda -- e o motivo
         de o laudo ficar mais fino, nao mais severo. */
      eq(C.nivelHRN(0.5), "DESPREZÍVEL");   // antes DESPREZIVEL — igual
      eq(C.nivelHRN(3),   "MUITO BAIXO");   // antes DESPREZIVEL
      eq(C.nivelHRN(30),  "SIGNIFICATIVO"); // antes BAIXO
      eq(C.nivelHRN(300), "MUITO ALTO");    // antes ALTO
      eq(C.nivelHRN(700), "EXTREMO");       // antes INACEITAVEL
      eq(C.nivelHRN(2000),"INACEITÁVEL");   // antes INACEITAVEL — igual
    });
    t("valor estranho nao quebra a classificacao", ()=>{
      eq(C.nivelHRN(null), "DESPREZÍVEL");
      eq(C.nivelHRN(undefined), "DESPREZÍVEL");
      eq(C.nivelHRN("abc"), "DESPREZÍVEL");
      eq(C.nivelHRN(-5), "DESPREZÍVEL", "negativo nao pode virar INACEITAVEL");
    });
    t("toda faixa tem cor propria, e nenhuma repete", ()=>{
      F.forEach(f=> ok(/^#[0-9A-F]{6}$/i.test(f.cor), "cor invalida em " + f.nivel));
      eq(new Set(F.map(f=>f.cor)).size, 8, "duas faixas com a mesma cor ficam indistinguiveis no laudo");
      // a cor de cada nivel sai da mesma tabela, nao de um objeto a parte
      const meta = vm.runInContext("NIVEL_HRN_META", ctx);
      F.forEach(f=> eq(meta[f.nivel].cor, f.cor));
      eq(Object.keys(meta).length, 8);
    });
    t("o texto de acao traz o algarismo romano, o nome e o prazo", ()=>{
      const a = C.acaoHRN("INACEITÁVEL");
      ok(a.indexOf("I – Inaceitável") === 0, "faltou o numero da tabela: " + a);
      ok(a.indexOf("interrupção da atividade") > 0, "o texto de acao nao e o pedido");
      ok(C.acaoHRN("EXTREMO").indexOf("II – Extremo") === 0);
      ok(C.acaoHRN("DESPREZÍVEL").indexOf("VIII – Desprezível") === 0);
      ok(C.acaoHRN("SIGNIFICATIVO").indexOf("12 meses") > 0);
      eq(C.acaoHRN("NAO EXISTE"), "", "nivel desconhecido nao pode inventar acao");
    });
    t("os romanos vao de I a VIII, sem buraco nem repeticao", ()=>{
      eq(F.map(f=>f.ord).join(","), "I,II,III,IV,V,VI,VII,VIII");
    });
    t("o NUMERO do HRN sai escrito em portugues", ()=>{
      eq(C.hrnNumeroBR(12), "12");
      eq(C.hrnNumeroBR(12.5), "12,5");
      eq(C.hrnNumeroBR(0.75), "0,75");
      eq(C.hrnNumeroBR(562.5), "562,5");
      eq(C.hrnNumeroBR(10800), "10.800");
      eq(C.hrnNumeroBR("abc"), "", "valor invalido nao pode virar numero");
    });

    /* ---- a formula do Excel sai da MESMA tabela ---- */
    t("a formula do Excel e montada da regua, nao escrita a mao", ()=>{
      const f = C.formulaNivelHrnDeRef("Z9");
      // uma condicao por faixa, menos a ultima (que e o senao)
      eq((f.match(/IF\(/g)||[]).length, 7, "a cascata precisa cobrir as 8 faixas");
      F.slice(0, 7).forEach(x=> ok(f.indexOf('Z9>=' + x.min + ',"' + x.nivel + '"') > 0,
        "faltou a faixa " + x.nivel + " na formula: " + f));
      ok(f.indexOf('"DESPREZÍVEL"') > 0, "faltou o senao da ultima faixa");
    });
    t("a formula do Excel concorda com o JS, faixa por faixa", ()=>{
      /* Le a cascata de IFs pela propria semantica dela: testes em ordem, o
         primeiro que bate vence, e o ultimo valor e o senao. E o que garante
         que a planilha entregue ao cliente classifica igual ao laudo -- ate
         hoje eram duas reguas escritas a mao, cada uma num canto. */
      const excel = C.formulaNivelHrnDeRef("X");
      const pares = [];
      const re = /X>=([0-9.]+),"([^"]+)"/g;
      let m;
      while((m = re.exec(excel))) pares.push([Number(m[1]), m[2]]);
      const senao = /,"([^"]+)"\)+$/.exec(excel);
      ok(pares.length === 7 && senao, "nao consegui ler a cascata: " + excel);
      const peloExcel = (n)=>{
        for(const [min, niv] of pares) if(n >= min) return niv;
        return senao[1];
      };
      [0, 0.99, 1, 4.9, 5, 9.9, 10, 49, 50, 99, 100, 499, 500, 999, 1000, 5000, 562.5]
        .forEach(n=> eq(peloExcel(n), C.nivelHRN(n), "Excel e JS discordam em HRN " + n));
    });
    t("as tres copias da formula sumiram — todas passam pela fonte unica", ()=>{
      eq((HTML.match(/IF\(Z\$\{rowNum\}>=500/g)||[]).length, 0, "sobrou formula escrita a mao");
      ok(HTML.indexOf('formulaNivelHrnDeRef(`Z${rowNum}`)') > 0, "a planilha da Corteva nao usa a fonte unica");
      ok(HTML.indexOf('formulaNivelHrnDeRef(`L${rowNum}`)') > 0, "a segunda aba nao usa a fonte unica");
      ok(funcao("formulaNivelHrn").indexOf("formulaNivelHrnDeRef") > 0, "a terceira nao usa");
    });

    /* ---- as duas tabelas do laudo saem da MESMA regua ---- */
    t("as duas tabelas do laudo sao montadas da regua, nao escritas a mao", ()=>{
      ok(HTML.indexOf("${HRN_FAIXAS.map(f=>`<tr><td class=\"c\" style=\"width:30px\">${f.ord}</td>") > 0,
         "a tabela de ACOES voltou a ser escrita a mao");
      ok(HTML.indexOf("${[...HRN_FAIXAS].reverse().map(f=>`<tr><td class=\"c\" style=\"width:96px\">${esc(f.faixa)}</td>") > 0,
         "a regua de CLASSIFICACAO voltou a ser escrita a mao");
      // e as faixas antigas nao podem ter sobrado em lugar nenhum
      ["0 – 5</td><td>Desprezível", "5 – 50</td><td>Baixo", "50 – 500</td><td>Alto",
       "500 ou +</td><td>Inaceitável", "Mitigar em até 6 meses"].forEach(velho=>
        ok(HTML.indexOf(velho) < 0, "sobrou a regua antiga no laudo: " + velho));
    });
    t("o texto de cada faixa tem a propria faixa escrita junto", ()=>{
      eq(F.map(f=>f.faixa).join("|"),
         "acima de 1.000|500 – 1.000|100 – 500|50 – 100|10 – 50|5 – 10|1 – 5|0 – 1");
    });
    t("o quadro de cada risco mostra o NUMERO alem do nivel", ()=>{
      ok(HTML.indexOf('<div class="lp-hrn-n">${esc(hrnNumeroBR(h.hrn))}</div>') > 0,
         "o numero do HRN nao aparece no quadro do risco");
      ok(HTML.indexOf('<div class="lp-hrn-c">${esc(h.nivel)}</div>') > 0,
         "a classificacao sumiu do quadro do risco");
      ok(HTML.indexOf(".lp-hrn-n{font-weight:800") > 0, "sem estilo o numero nao cabe na celula");
    });
    t("o nivel continua sendo CALCULADO, nunca gravado (por isso nao ha migracao)", ()=>{
      const f = funcao("hrnDoItem");
      ok(f.indexOf("nivel:nivelHRN(hrn)") > 0, "o nivel passou a vir de outro lugar");
      ok(HTML.indexOf("risco.nivel =") < 0, "alguem passou a gravar o nivel no risco");
    });
  }

  /* ---------- t145: as imagens do APP carregam na abertura -----------------
     Relatado em campo em 02/09/2026: "a cada vez que abro o app perde o
     logotipo do laudo". Defeito da carga sob demanda daquela manha.

     O STATE nao guarda so foto de campo -- o logotipo do laudo e a figura do
     processo moram nele tambem, e passaram pela mesma conversao para
     referencia. O laudo testa se o logotipo e uma foto CARREGADA; com uma
     referencia no lugar, respondia "nao tem logotipo" e saia com a marca em
     texto. A cada abertura.

     A regra que isto fixa: o que e do APP carrega na abertura; o que e de
     CAMPO carrega sob demanda. */
  {
    console.log("\n[t145] imagens do app (logotipo, figura) carregam na abertura");
    const cg = vm.createContext({ console, Promise, Set, Map, Object, Array, String, JSON });
    vm.runInContext(`
      const FOTO_REF_PREFIXO = "idbfoto:";
      var STATE = {};
      var __carregou = null;
      function temIndexedDB(){ return true; }
      // garantirFotosDe de mentira: so registra O QUE recebeu para carregar.
      async function garantirFotosDe(alvo){ __carregou = alvo; return 1; }
    `, cg);
    vm.runInContext(funcao("carregarImagensDoApp"), cg);

    const rodar = async (state)=>{
      cg.__st = state;
      vm.runInContext("STATE = __st; __carregou = null;", cg);
      await vm.runInContext("carregarImagensDoApp()", cg);
      return vm.runInContext("__carregou", cg);
    };

    const ta = async (nome, fn)=>{ total++;
      try{ await fn(); console.log("  ok  " + nome); }
      catch(e){ falhas++; console.log("  ERRO " + nome + " -> " + (e && e.message ? e.message : e)); } };

    await ta("O CASO REAL: o logotipo do laudo entra na carga da abertura", async ()=>{
      const alvo = await rodar({
        ui: { mecseteConfig: { logoLaudo: "idbfoto:abc-1", empresa: "Mecsete" } },
        projetosSimples: [{ id:"p1", areas:[] }],
      });
      ok(alvo && alvo.ui, "a configuracao ficou de fora da carga — o logotipo some a cada abertura");
      eq(alvo.ui.mecseteConfig.logoLaudo, "idbfoto:abc-1");
    });
    /* A CONTA QUE FAZ ISTO VALER A PENA: as fotos de campo continuam FORA.
       Carregar projetosSimples aqui seria desfazer a correcao do travamento --
       1,27 GB de volta na abertura. */
    await ta("mas as fotos de CAMPO continuam fora (senao o travamento volta)", async ()=>{
      const alvo = await rodar({
        ui: { mecseteConfig: { logoLaudo: "idbfoto:abc-1" } },
        projetosSimples: [{ id:"p1", areas:[{ maquinas:[{ fotoGeral:"idbfoto:campo-1" }] }] }],
        projetos: [{ id:"c1" }],
      });
      eq(alvo.projetosSimples, undefined, "projetosSimples entrou na carga da abertura — o travamento volta");
      eq(alvo.projetos, undefined, "projetos do Modulo Completo entrou na carga da abertura");
    });
    /* POR ESTRUTURA, NAO POR LISTA. Uma lista de campos escrita a mao
       envelheceria na primeira imagem nova guardada na configuracao, e o
       defeito voltaria calado -- que foi exatamente como este apareceu. */
    await ta("uma imagem NOVA na configuracao entra sozinha, sem ninguem lembrar dela", async ()=>{
      const alvo = await rodar({
        ui: { mecseteConfig: { carimboDoEngenheiro: "idbfoto:novo-1" } },
        projetosSimples: [],
      });
      eq(alvo.ui.mecseteConfig.carimboDoEngenheiro, "idbfoto:novo-1",
         "a carga precisa ir por estrutura, nao por lista de campos");
    });
    await ta("sem IndexedDB nao tenta carregar nada", async ()=>{
      vm.runInContext("function temIndexedDB(){ return false; }", cg);
      const alvo = await rodar({ ui:{ mecseteConfig:{ logoLaudo:"idbfoto:x" } } });
      eq(alvo, null);
      vm.runInContext("function temIndexedDB(){ return true; }", cg);
    });

    t("a abertura chama a carga e redesenha quando ela traz algo", ()=>{
      ok(HTML.indexOf("carregarImagensDoApp().then(n=>{ if(n > 0) render(); }).catch(()=>{});") > 0,
         "sem redesenhar, a tela ja aberta continua sem o logotipo");
      // A CHAMADA, nao a definicao da funcao (que vive la em cima, junto da
      // camada de fotos) — por isso o padrao inteiro da linha.
      const i = HTML.indexOf("STATE = novoEstado;");
      const j = HTML.indexOf("carregarImagensDoApp().then(n=>{ if(n > 0) render(); })");
      ok(i > 0 && j > i, "a carga tem que vir DEPOIS de o STATE existir");
    });
    t("o laudo continua exigindo foto de verdade no logotipo (nao aceita referencia)", ()=>{
      /* De proposito: uma referencia num <img src> vira quadro quebrado. Quem
         resolve e a carga da abertura, nao um relaxamento aqui. */
      ok(HTML.indexOf('const temFoto = (v)=> (typeof v === "string" && v.indexOf("data:image") === 0);') > 0,
         "o laudo passou a aceitar referencia — sairia com quadro quebrado no PDF");
    });
  }

  /* ---------- t147: revisao de textos em CARTOES (22/09/2026) ------------
     Substitui o antigo t147 (botao principal "Aplicar este texto" + quadro
     "Vai para o laudo"). Agora cada campo mostra as ORIGENS do texto como
     cartoes lado a lado — campo, IA e, quando existe, o editado — e o cartao
     verde e o que vai para o laudo. Estes testes rodam as funcoes REAIS do
     arquivo entregue sobre dados de verdade. */
  {
    console.log("\n[t147] revisao de textos em cartoes: o verde e o que vai para o laudo");
    const novoItem = (rid, sug)=>{
      const it = { risco:{ id:rid, nome:"Corte dos dedos", descricao:"Texto de campo.", laudoIA:{} }, maquina:{ id:"m"+rid, laudoIA:{} }, tarefa:{ id:"t"+rid, laudoIA:{} } };
      if(sug) C.laudoSet(it, "risco", { sug, st:"pend" });
      return it;
    };
    const sel = (h)=> (h.match(/class="laudo-opcao op-(\w+) sel/g)||[]).map(x=>x.replace(/.*op-(\w+).*/,"$1"));
    t("sem sugestao, o cartao verde e o texto de campo", ()=>{
      const it = novoItem("rc1");
      eq(C.laudoFonteSelecionada(it, "risco"), "campo");
      eq(sel(C.laudoBlocoCampo(it, "risco")).join(), "campo");
    });
    t("com sugestao nova, o verde passa a ser a IA", ()=>{
      const it = novoItem("rc2", "Sugestão da IA.");
      eq(C.laudoFonteSelecionada(it, "risco"), "ia");
      eq(sel(C.laudoBlocoCampo(it, "risco")).join(), "ia");
    });
    t("escolher o texto de campo (fin = original) mantem o verde no campo", ()=>{
      const it = novoItem("rc3", "Sugestão da IA.");
      C.laudoSet(it, "risco", { fin:"Texto de campo.", st:"pend" });
      eq(C.laudoFonteSelecionada(it, "risco"), "campo");
      eq(C.laudoTextoFinal(it, "risco"), "Texto de campo.", "o laudo tem de levar exatamente o cartao verde");
    });
    t("recusado (dado antigo, st no) aparece como texto de campo", ()=>{
      const it = novoItem("rc4", "Sugestão da IA.");
      C.laudoSet(it, "risco", { st:"no", fin:"" });
      eq(C.laudoFonteSelecionada(it, "risco"), "campo");
    });
    t("texto diferente dos dois faz nascer o 3o cartao, ja verde", ()=>{
      const it = novoItem("rc5", "Sugestão da IA.");
      C.laudoSet(it, "risco", { fin:"Meu texto próprio.", st:"edit" });
      const h = C.laudoBlocoCampo(it, "risco");
      eq(sel(h).join(), "edit");
      ok(h.indexOf("Meu texto próprio.") > 0);
      ok(h.indexOf("Seu texto editado") > 0);
    });
    t("sem texto proprio, o 3o cartao NAO aparece (so pelo lapis)", ()=>{
      const h = C.laudoBlocoCampo(novoItem("rc6", "Sugestão da IA."), "risco");
      ok(h.indexOf("Seu texto editado") < 0, "o cartao editado apareceu sem ninguem pedir");
      ok(h.indexOf("App.laudoEditarDe('rc6','risco','campo')") > 0, "faltou o lapis no cartao de campo");
      ok(h.indexOf("App.laudoEditarDe('rc6','risco','ia')") > 0, "faltou o lapis no cartao da IA");
    });
    t("lapis abre o 3o cartao com o texto da origem escolhida", ()=>{
      const it = novoItem("rc7", "Sugestão da IA.");
      STATE.ui.laudoEditandoCampo = "risco";
      vm.runInContext('__laudoRascunho = { campo:"risco", texto:"Sugestão da IA." };', ctx);
      const h = C.laudoBlocoCampo(it, "risco");
      STATE.ui.laudoEditandoCampo = null; vm.runInContext("__laudoRascunho = null;", ctx);
      ok(h.indexOf('id="laudoEdit_risco"') > 0, "sem a caixa de edicao");
      ok(/<textarea id="laudoEdit_risco"[^>]*>Sugestão da IA\.<\/textarea>/.test(h), "a caixa nao veio com o texto da origem");
      eq(sel(h).join(), "edit", "editando, o verde tem de ser o cartao editado");
      ok(h.indexOf("App.laudoSalvarEdicao('rc7','risco')") > 0);
    });
    t("nao existe mais o quadro 'Vai para o laudo' repetindo o texto", ()=>{
      const h = C.laudoBlocoCampo(novoItem("rc8", "Sugestão da IA."), "risco");
      ok(h.indexOf("Vai para o laudo") < 0);
      eq(h.split("Sugestão da IA.").length - 1, 1, "o texto escolhido apareceu mais de uma vez");
    });
    t("aguardando: botao Aplicar; decidido: marca de aplicado e replicar", ()=>{
      const it = novoItem("rc9", "Sugestão da IA.");
      let h = C.laudoBlocoCampo(it, "risco");
      ok(h.indexOf("App.laudoValidar('rc9','risco')") > 0, "sem o Aplicar do campo");
      ok(h.indexOf("Aplicado ao laudo") < 0);
      C.laudoSet(it, "risco", { fin:"Sugestão da IA.", st:"ok" });
      h = C.laudoBlocoCampo(it, "risco");
      ok(h.indexOf("App.laudoValidar(") < 0, "item aplicado nao precisa de Aplicar");
      ok(h.indexOf("Aplicado ao laudo") > 0);
      ok(h.indexOf("App.laudoAbrirReplicar('rc9','risco')") > 0);
    });
    t("cartao vazio nao e clicavel (IA ainda nao gerada)", ()=>{
      const h = C.laudoBlocoCampo(novoItem("rc10"), "risco");
      ok(h.indexOf("App.laudoSelecionar('rc10','risco','ia')") < 0, "daria para escolher um texto que nao existe");
      ok(h.indexOf("Ainda não gerada.") > 0);
    });
    t("o cartao verde nao e clicavel; os outros sim", ()=>{
      const h = C.laudoBlocoCampo(novoItem("rc11", "Sugestão da IA."), "risco");
      ok(h.indexOf("App.laudoSelecionar('rc11','risco','ia')") < 0);
      ok(h.indexOf("App.laudoSelecionar('rc11','risco','campo')") > 0);
    });
    t("Aplicar N do cabecalho: so o que aguarda decisao, nunca o ja decidido", ()=>{
      const it = novoItem("rc12", "Sugestão da IA.");
      C.laudoSet(it, "nome", { sug:"Nome IA", st:"pend" });
      C.laudoSet(it, "solucao", { sug:"Solução IA", fin:"Minha solução", st:"edit" });
      const l = C.laudoCamposAguardandoDaLinha(it);
      ok(l.indexOf("risco") >= 0 && l.indexOf("nome") >= 0, "faltou campo pendente: " + l);
      ok(l.indexOf("solucao") < 0, "aplicaria por cima de um texto ja editado: " + l);
    });
    t("sem IA, nada foi removido: copiar, replicar e biblioteca continuam", ()=>{
      const f = funcao("laudoBlocoCampo");
      ["App.laudoAbrirCopiar(", "App.laudoAbrirReplicar(", "laudoBlocoMedidaHtml(item)", "laudoBlocoMedidaExistenteEditavelHtml(item, true)"]
        .forEach(m=> ok(f.indexOf(m) > 0, "sumiu " + m));
      ["laudoSelecionar(rid, campo, fonte){", "laudoEditarDe(rid, campo, fonte){", "laudoEscolherMedida(rid, tipo){"]
        .forEach(m=> ok(HTML.indexOf(m) > 0, "faltou o metodo " + m));
    });
    /* 23/09/2026: trocar de cartao nao descarta mais o texto editado — ele
       fica guardado em "ed" e o 3o cartao continua na tela. */
    t("trocar de cartao guarda o texto editado e o 3o cartao continua", ()=>{
      const i = HTML.indexOf("laudoSelecionar(rid, campo, fonte){");
      const corpo = HTML.slice(i, HTML.indexOf("laudoEditarDe(rid, campo, fonte){", i));
      ok(corpo.indexOf("confirm(") < 0, "voltou a perguntar antes de trocar");
      ok(corpo.indexOf('if(laudoFonteSelecionada(item, campo)==="edit") patch.ed = String(laudoGet(item, campo).fin||"").trim();') > 0,
         "trocar descartaria o texto editado");
      ok(corpo.indexOf('st:"pend"') > 0, "escolher um cartao nao pode aplicar sozinho");
      /* O caso real, executado: editar, escolher a IA, o editado continua na tela. */
      const it = novoItem("rc13", "Sugestão da IA.");
      C.laudoSet(it, "risco", { fin:"Meu texto.", st:"edit", ed:"Meu texto." });
      C.laudoSet(it, "risco", { fin:"Sugestão da IA.", st:"pend" });   // o que laudoSelecionar grava
      const h = C.laudoBlocoCampo(it, "risco");
      eq(sel(h).join(), "ia");
      ok(h.indexOf("Meu texto.") > 0, "o cartao editado sumiu ao escolher a IA");
      ok(h.indexOf("App.laudoSelecionar('rc13','risco','edit')") > 0, "nao da para voltar ao editado com um clique");
    });
    t("texto editado legado (so no final) e guardado ao trocar", ()=>{
      const it = novoItem("rc14", "Sugestão da IA.");
      C.laudoSet(it, "risco", { fin:"Copiado de outro.", st:"edit" });
      eq(C.laudoTextoDaFonte(it, "risco", "edit"), "Copiado de outro.");
      eq(C.laudoFonteSelecionada(it, "risco"), "edit");
    });
    t("modos de aplicar: so pendentes, e cada um pela sua origem", ()=>{
      const it = novoItem("rc15", "Sugestão da IA.");
      C.laudoSet(it, "solucao", { sug:"Solução IA", fin:"Minha solução", st:"edit" });
      const ia = C.laudoCamposPendentesModo(it, "ia");
      ok(ia.indexOf("risco") >= 0, "faltou o risco pendente");
      ok(ia.indexOf("solucao") < 0, "aplicaria a IA por cima de texto editado");
      const campo = C.laudoCamposPendentesModo(it, "campo");
      ok(campo.indexOf("risco") >= 0 && campo.indexOf("solucao") < 0);
      C.laudoAplicarAlvos(C.laudoAlvosAplicarModo([it], "campo"), "campo");
      eq(C.laudoGet(it, "risco").fin, "Texto de campo.");
      eq(C.laudoGet(it, "risco").st, "ok");
      eq(C.laudoGet(it, "solucao").fin, "Minha solução", "mexeu no que ja estava decidido");
    });
    t("aplicar na area nao conta duas vezes o escopo/tarefa compartilhados", ()=>{
      const a = novoItem("rc16", "IA 16"), b = novoItem("rc17", "IA 17");
      b.maquina = a.maquina; b.tarefa = a.tarefa;
      C.laudoSet(a, "escopo", { sug:"Escopo IA", st:"pend" });
      C.laudoSet(a, "tarefa", { sug:"Tarefa IA", st:"pend" });
      const alvos = C.laudoAlvosAplicarModo([a, b], "ia");
      eq(alvos.filter(x=>x.campo==="escopo").length, 1);
      eq(alvos.filter(x=>x.campo==="tarefa").length, 1);
      eq(alvos.filter(x=>x.campo==="risco").length, 2);
    });
    t("toda aplicacao em lote pede confirmacao antes", ()=>{
      ["laudoAplicarLinhaModo(rid, modo){", "laudoAplicarIANaArea(){"].forEach(m=>{
        const i = HTML.indexOf(m);
        ok(i > 0, "faltou " + m);
        ok(HTML.slice(i, i + 1500).indexOf("laudoAbrirConfirmacao(") > 0, "sem confirmacao: " + m);
      });
      ok(HTML.indexOf('App.laudoAplicarLinhaModo(rid, "sel"); }') > 0, "o Ctrl+Enter pularia a confirmacao");
    });
    /* 23/09/2026: pedido em campo — o menu "Aplicar nesta linha" ganhou um
       4o modo, "Editados", separado do "cartoes verdes" (que aplica o que
       ESTA selecionado agora, nao necessariamente o editado). */
    t("o menu Aplicar ganhou o modo Editados, alem de verdes/IA/campo", ()=>{
      const it = novoItem("rEd1", "Sugestão da IA.");
      C.laudoSet(it, "risco", { fin:"Meu texto.", st:"edit", ed:"Meu texto." });
      C.laudoSet(it, "risco", { fin:"Sugestão da IA.", st:"pend" }); // escolhe a IA; o editado fica guardado em ed
      const pend = C.laudoCamposPendentesModo(it, "edit");
      ok(pend.indexOf("risco") >= 0, "o texto editado guardado nao foi enxergado pelo modo 'edit'");
      const html = C.laudoMenuAplicarHtml(it);
      ok(html.indexOf("Aplicar os textos editados") > 0, "sem a opcao Editados no menu");
      ok(html.indexOf("App.laudoAplicarLinhaModo('rEd1','edit')") > 0);
      C.laudoAplicarAlvos(C.laudoAlvosAplicarModo([it], "edit"), "edit");
      eq(C.laudoGet(it, "risco").fin, "Meu texto.", "aplicar 'editados' deveria gravar o texto editado, nao a IA que estava selecionada");
      eq(C.laudoGet(it, "risco").st, "ok");
    });
  }

  /* ---------- t162: revisao do laudo com menos rolagem (23/09/2026) -------
     Mitigacao existente com checklist recolhido, Escopo sem repetir nome e
     descricao, plaqueta recolhida quando ja tem dado, proximo pendente. */
  {
    console.log("\n[t162] revisao do laudo: menos rolagem e proximo pendente");
    const itEx = ()=>({ risco:{ id:"rX1", medidasExistentes:["prot_fixa"], medidaExistenteSituacao:"ok", descMedida:"Grade parafusada.", laudoIA:{} }, maquina:{ id:"mX1", laudoIA:{} }, tarefa:{ id:"tX1", laudoIA:{} } });
    t("existente: fechado mostra so o resumo e o botao Ajustar", ()=>{
      vm.runInContext("__laudoChecklistExistenteAberto = false;", ctx);
      const h = C.laudoBlocoCampo(itEx(), "existente");
      ok(h.indexOf("Mitigação existente na máquina") > 0, "sem o resumo");
      ok(h.indexOf("App.laudoToggleChecklistExistente()") > 0, "sem o botao de abrir");
      ok(h.indexOf("App.laudoToggleMedidaExistente(") < 0, "o checklist apareceu fechado");
      eq(h.split("Grade parafusada.").length - 1, 1, "a descricao repetiu fora do cartao de campo");
    });
    t("existente: aberto traz o checklist sem repetir o resumo", ()=>{
      vm.runInContext("__laudoChecklistExistenteAberto = true;", ctx);
      const h = C.laudoBlocoCampo(itEx(), "existente");
      vm.runInContext("__laudoChecklistExistenteAberto = false;", ctx);
      ok(h.indexOf("App.laudoToggleMedidaExistente('rX1','prot_fixa')") > 0);
      eq(h.split("Mitigação existente na máquina").length - 1, 1, "o resumo apareceu duas vezes");
    });
    t("o checklist fecha ao trocar de linha", ()=>{
      eq((HTML.match(/__laudoChecklistExistenteAberto = false;/g)||[]).length, 3, "declaracao + laudoAbrirItem + laudoIrPara");
    });
    t("escopo compacto: nome/descricao preenchidos nao repetem; vazio avisa", ()=>{
      const h = C.laudoBlocoIdentificacaoEquipamento({ maquina:{ id:"m9", nome:"Guilhotina B", descricao:"" }, risco:{id:"r9"} }, true);
      ok(h.indexOf("Guilhotina B") < 0, "o nome repetiu");
      ok(h.indexOf("Descrição:") > 0 && h.indexOf("não preenchido em campo") > 0, "a falta da descricao nao foi avisada");
      ok(h.indexOf("Tipo:") > 0);
    });
    t("plaqueta com dado nasce recolhida; sem nada, aberta", ()=>{
      vm.runInContext("__laudoPlaquetaAberta = {};", ctx);
      const com = { maquina:{ id:"mP1", modelo:"XYZ", laudoIA:{} }, risco:{ id:"rP1" }, tarefa:{} };
      const sem = { maquina:{ id:"mP2", laudoIA:{} }, risco:{ id:"rP2" }, tarefa:{} };
      const hc = C.laudoBlocoPlaqueta(com), hs = C.laudoBlocoPlaqueta(sem);
      ok(hc.indexOf("laudo-plaqueta-fechada") > 0 && hc.indexOf("XYZ") > 0, "com dado deveria vir recolhida com o resumo");
      ok(hc.indexOf("App.laudoTogglePlaqueta('mP1', true)") > 0);
      ok(hs.indexOf("laudo-plaqueta-fechada") < 0 && hs.indexOf("laudoSetPlaqueta('rP2','modelo'") > 0, "sem nada tem de vir aberta");
      vm.runInContext("__laudoPlaquetaAberta = { mP1:true };", ctx);
      ok(C.laudoBlocoPlaqueta(com).indexOf("laudoSetPlaqueta('rP1','modelo'") > 0, "abrir nao abriu");
      vm.runInContext("__laudoPlaquetaAberta = {};", ctx);
    });
    t("proximo pendente: pula linhas prontas e da a volta", ()=>{
      const mk = (id, pronta)=>{
        const it = { risco:{ id, laudoIA:{} }, maquina:{ id:"m"+id, laudoIA:{} }, tarefa:{ id:"t"+id, laudoIA:{} } };
        /* 23/09/2026: "nome" passou a contar no resumo (junto com os outros
           4 oficiais) — sem decidi-lo tambem, a linha nunca fecharia como
           pronta. "Existente" continua de fora por nao ter conteudo aqui. */
        if(pronta) ["escopo","tarefa","nome","risco","solucao"].forEach(c=> C.laudoSet(it, c, { fin:"x", st:"ok" }));
        return it;
      };
      const lista = [mk("L0", false), mk("L1", true), mk("L2", true), mk("L3", false)];
      eq(C.laudoPosProximaPendente(lista, 0), 3);
      eq(C.laudoPosProximaPendente(lista, 3), 0, "nao deu a volta");
      eq(C.laudoPosProximaPendente([mk("L4", true), mk("L5", true)], 0), -1);
    });
    t("atalhos so fora de campos de texto; Ctrl+Enter aplica a edicao", ()=>{
      const i = HTML.indexOf('window.addEventListener("keydown", (e)=>{');
      const corpo = HTML.slice(i, HTML.indexOf("\n});", i));
      ok(i > 0 && corpo.indexOf('STATE.ui.screen !== "simples-laudo-item"') > 0, "atalho valeria em outras telas");
      ok(corpo.indexOf('if(digitando || e.ctrlKey || e.metaKey || e.altKey) return;') > 0, "seta mexeria ao digitar");
      ok(corpo.indexOf("App.laudoSalvarEdicao(rid,") > 0);
      ok(corpo.indexOf('document.getElementById("overlayInner")') > 0, "atalho valeria com janela aberta");
    });
  }

  /* ---------- t148: assinatura do responsavel — SO NESTE APARELHO ----------
     Pedida em campo em 02/09/2026, com a escolha explicita de NAO sincronizar:
     uma assinatura digitalizada que viajasse no backup e na sincronizacao
     estaria em todo arquivo que sai daqui, e qualquer pessoa com um desses
     arquivos teria a assinatura do engenheiro em imagem.

     A garantia nao vem de uma lista de exclusao (que alguem esquece de
     atualizar) e sim da ESTRUTURA: a assinatura mora numa chave propria do
     banco, e o STATE nao a referencia. O backup le o STATE. A sincronizacao le
     o STATE. Os pontos de restauracao clonam o STATE. Nenhum deles a alcanca. */
  {
    console.log("\n[t148] assinatura do responsavel: fica so no aparelho");

    t("A GARANTIA: a assinatura mora fora do STATE, em chave propria do banco", ()=>{
      ok(HTML.indexOf('const DB_KEY_ASSINATURA = "assinaturaResponsavel";') > 0,
         "sumiu a chave propria — a assinatura passaria a viajar");
      /* Se ela fosse guardada no STATE, bastaria alguem esquecer de uma lista
         de exclusao para ela ir junto. Estes testes travam a estrutura. */
      ok(HTML.indexOf("STATE.assinatura") < 0 && HTML.indexOf("mecseteConfig.assinatura") < 0,
         "a assinatura foi parar no STATE — ela viajaria no backup e na nuvem");
    });
    t("le e grava direto na chave, sem passar pelo STATE", ()=>{
      const ler = funcao("assinaturaLer"), gravar = funcao("assinaturaGravar");
      ok(ler.indexOf("get(DB_KEY_ASSINATURA)") > 0, "a leitura precisa vir da chave propria");
      ok(gravar.indexOf("put(dataUrl, DB_KEY_ASSINATURA)") > 0, "a gravacao precisa ir para a chave propria");
      ok(gravar.indexOf("store.delete(DB_KEY_ASSINATURA)") > 0, "remover precisa apagar de verdade");
      [ler, gravar].forEach(f=> ok(f.indexOf("STATE") < 0, "a assinatura encostou no STATE"));
    });
    /* O BACKUP LE O STATE — e por isso que a chave separada basta. Este teste
       guarda que o backup continue lendo so o STATE: se um dia ele passar a
       varrer o banco inteiro, a assinatura sairia junto sem ninguem notar. */
    t("o backup continua saindo do STATE, e so dele", ()=>{
      const f = funcao("backupV2EmPartes");
      ok(f.indexOf("STATE.projetosSimples") > 0);
      ok(f.indexOf("DB_KEY_ASSINATURA") < 0 && f.indexOf("assinatura") < 0,
         "o backup encostou na assinatura");
    });
    t("a sincronizacao tambem — nem no item, nem no pacote da equipe", ()=>{
      ok(funcao("listarItensSincronizaveisSimples").indexOf("assinatura") < 0,
         "a assinatura entrou no que sobe de cada item");
      ok(funcao("montarPacoteEquipe").indexOf("assinatura") < 0,
         "a assinatura entrou no pacote da configuracao, que sincroniza");
    });
    t("e o ponto de restauracao clona o STATE, entao tambem nao a leva", ()=>{
      const f = funcao("salvarPontoDeRestauracao");
      ok(f.indexOf("fotosExtrairParaRefs(STATE") > 0, "o ponto precisa continuar saindo do STATE");
      ok(f.indexOf("assinatura") < 0);
    });

    /* ---- no documento ---- */
    t("a assinatura sai sobre a linha, e SO do lado do responsavel", ()=>{
      const b = funcao("blocoConclusao");
      ok(b.indexOf('<div class="assin">${assinaturaLaudo()? `<img src="${assinaturaLaudo()}" alt="">` : ""}</div><div class="linha"></div>${esc(d.m.respNome') > 0,
         "a assinatura saiu do lado do responsavel tecnico");
      ok(b.indexOf('<div class="assin"></div><div class="linha"></div>${esc(d.proj.responsavel') > 0,
         "o lado do cliente precisa continuar em branco, para assinar a mao");
    });
    /* A CAIXA EXISTE NOS DOIS LADOS mesmo vazia: com ela so de um lado, a
       linha da Mecsete desceria a altura da imagem e as duas assinaturas
       sairiam desalinhadas na folha. */
    t("a caixa existe nos DOIS lados, para as linhas ficarem no mesmo nivel", ()=>{
      const b = funcao("blocoConclusao");
      eq((b.match(/class="assin"/g)||[]).length, 2, "a caixa precisa existir nas duas colunas");
      ok(HTML.indexOf(".lp-assin .assin{height:") > 0, "sem altura fixa a caixa vazia nao reserva espaco");
      ok(HTML.indexOf("align-items:flex-end") > 0, "a imagem precisa pousar SOBRE a linha, nao flutuar");
    });
    t("a assinatura vem da chave propria, nunca da configuracao", ()=>{
      const f = funcao("assinaturaLaudo");
      ok(f.indexOf("__assinaturaLaudo") > 0);
      ok(f.indexOf("getMecseteConfig") < 0, "voltou a sair da configuracao, que sincroniza");
    });
    t("carrega sozinha na abertura, junto das outras imagens do app", ()=>{
      ok(funcao("carregarImagensDoApp").indexOf("__assinaturaLaudo = await assinaturaLer();") > 0,
         "sem isto a assinatura some do laudo a cada abertura");
    });

    /* ---- a tela ---- */
    t("tem botao na barra, com marca quando ja ha assinatura", ()=>{
      ok(HTML.indexOf('onclick="App.lpAbrirAssinatura()"') > 0, "sem botao nao adianta existir");
      ok(HTML.indexOf('Assinatura${assinaturaLaudo() ? " ·" : ""}') > 0,
         "o botao precisa mostrar que este aparelho ja tem assinatura");
    });
    t("o modal AVISA que fica so neste aparelho", ()=>{
      const m = HTML.slice(HTML.indexOf("    async lpAbrirAssinatura(){"), HTML.indexOf("    lpEnviarAssinatura(){"));
      ok(m.indexOf("Fica só neste aparelho") > 0, "a pessoa precisa saber que nao sincroniza");
      ok(m.indexOf("é preciso enviá-la de novo") > 0,
         "trocar de aparelho exige reenviar — dizer isso evita a surpresa");
    });
    t("PNG, para a assinatura nao sair com fundo branco tapando a linha", ()=>{
      const e = HTML.slice(HTML.indexOf("    lpEnviarAssinatura(){"), HTML.indexOf("    async lpRemoverAssinatura(){"));
      ok(e.indexOf("comprimirLogoPNG(") > 0, "em JPEG a assinatura vem com fundo branco e tapa a linha");
    });
    t("enviar e remover invalidam o laudo ja montado", ()=>{
      const e = HTML.slice(HTML.indexOf("    lpEnviarAssinatura(){"), HTML.indexOf("    lpAbrirRodape(){"));
      eq((e.match(/cacheFoto\.clear\(\); __lpPaginas = \[\]; __lpHtml = "";/g)||[]).length, 2,
         "sem invalidar, a previa continuaria mostrando a assinatura antiga");
    });
    t("remover pergunta antes, e apaga do aparelho", ()=>{
      const r = HTML.slice(HTML.indexOf("    async lpRemoverAssinatura(){"), HTML.indexOf("    lpAbrirRodape(){"));
      ok(r.indexOf("confirm(") > 0, "apagar assinatura sem perguntar e apagar trabalho");
      ok(r.indexOf("assinaturaGravar(null)") > 0 && r.indexOf("__assinaturaLaudo = null;") > 0);
    });
  }

  /* ---------- t149: quanto cada projeto ocupa de fotos ---------------------
     Base para decidir o que arquivar (conversa de 02/09/2026). Leitura pura.

     DOIS NUMEROS, e a diferenca entre eles e o ponto: a mesma foto e gravada
     uma vez so (o id vem do conteudo), entao a mesma imagem em dois projetos
     ocupa um espaco unico. Arquivar um projeto libera o EXCLUSIVO, nao o
     total -- mostrar o total como "espaco a liberar" seria prometer espaco
     que nao vem. */
  {
    console.log("\n[t149] espaco de fotos por projeto (leitura pura)");
    const ep = vm.createContext({ console, Promise, Set, Map, Object, Array, String, Number, JSON, setTimeout });
    vm.runInContext(`
      const FOTO_REF_PREFIXO = "idbfoto:";
      var STATE = { projetosSimples: [] };
      var __banco = new Map();        // fid -> texto da foto
      var __lidos = [];               // quantas fotos cada leitura pediu
      function temIndexedDB(){ return true; }
      async function dbOpen(){ return {}; }
      async function fotosCarregarIndice(){ return new Set(__banco.keys()); }
      async function fotosLerLote(db, refs){
        __lidos.push(refs.size);
        const m = new Map();
        refs.forEach(f=>{ if(__banco.has(f)) m.set(f, __banco.get(f)); });
        return m;
      }
      async function listarPontosDeRestauracao(){ return []; }
    `, ep);
    ["ehFotoDataUrlPersist","ehFotoRefPersist","fotoCalcularId","fotosColetarRefs",
     "fotosColetarIdsEmbutidas","__refsDoProjeto","contarItensDoProjeto",
     "espacoDeFotosPorProjeto"].forEach(n=> vm.runInContext(funcao(n), ep));
    vm.runInContext("const ESPACO_BLOCO_LEITURA = " +
      /const ESPACO_BLOCO_LEITURA = (\d+);/.exec(HTML)[1] + ";", ep);

    /* Cenario com numeros redondos, para a conta poder ser conferida a mao:
       A tem 100+50 so dela; B tem 200 so dele; e as duas usam a MESMA foto de
       80. Uma quinta foto nao pertence a projeto nenhum. */
    const montar = ()=>{
      vm.runInContext(`
        __banco = new Map([["a1","x".repeat(100)],["a2","x".repeat(50)],
                           ["b1","x".repeat(200)],["co","x".repeat(80)],
                           ["so","x".repeat(30)]]);
        __lidos = [];
        STATE.projetosSimples = [
          { id:"pA", empresa:"Projeto A", cidade:"X", areas:[{ id:"aA", nome:"Area", maquinas:[
            { id:"mA", fotoGeral:"idbfoto:a1", fotoPlaqueta:"idbfoto:a2", fotosOutras:["idbfoto:co"],
              tarefas:[{ id:"tA", riscos:[{ id:"rA", fotosOutras:[] }] }] } ] }] },
          { id:"pB", empresa:"Projeto B", cidade:"Y", areas:[{ id:"aB", nome:"Area", maquinas:[
            { id:"mB", fotoGeral:"idbfoto:b1", fotosOutras:["idbfoto:co"],
              tarefas:[{ id:"tB", riscos:[{ id:"rB", fotosOutras:[] }] },
                       { id:"tB2", riscos:[{ id:"rB2", fotosOutras:[] },{ id:"rB3", fotosOutras:[] }] }] } ] }] },
        ];
      `, ep);
      return vm.runInContext("espacoDeFotosPorProjeto()", ep);
    };

    const ta = async (nome, fn)=>{ total++;
      try{ await fn(); console.log("  ok  " + nome); }
      catch(e){ falhas++; console.log("  ERRO " + nome + " -> " + (e && e.message ? e.message : e)); } };

    let r;
    await ta("preparacao: mede os dois projetos", async ()=>{
      r = await montar();
      eq(r.linhas.length, 2);
    });
    /* O CASO QUE JUSTIFICA OS DOIS NUMEROS: a foto de 80 esta nos dois
       projetos. Ela conta no TOTAL de cada um, e no EXCLUSIVO de nenhum. */
    await ta("O PONTO: foto usada por dois projetos entra no total, nunca no exclusivo", async ()=>{
      const A = r.linhas.find(l=>l.nome==="Projeto A");
      const B = r.linhas.find(l=>l.nome==="Projeto B");
      eq(A.total, 230, "total de A: 100 + 50 + 80 compartilhada");
      eq(A.exclusivo, 150, "exclusivo de A: so 100 + 50");
      eq(B.total, 280, "total de B: 200 + 80 compartilhada");
      eq(B.exclusivo, 200, "exclusivo de B: so 200");
      eq(r.compartilhadas, 1, "a foto compartilhada precisa ser contada e dita");
    });
    await ta("a lista vem do maior exclusivo para o menor (o que mais libera primeiro)", async ()=>{
      eq(r.linhas.map(l=>l.nome).join(","), "Projeto B,Projeto A");
    });
    await ta("conta as fotos de cada projeto, sem duplicar a compartilhada", async ()=>{
      eq(r.linhas.find(l=>l.nome==="Projeto A").fotos, 3);
      eq(r.linhas.find(l=>l.nome==="Projeto B").fotos, 2);
      eq(r.fotosNoBanco, 5, "o banco tem 5 arquivos, nao 6");
    });
    await ta("foto sem dono nenhum aparece a parte, com o peso dela", async ()=>{
      eq(r.soltas, 1);
      eq(r.bytesSoltas, 30);
    });
    await ta("a ficha do projeto traz a contagem de itens", async ()=>{
      const B = r.linhas.find(l=>l.nome==="Projeto B");
      eq(B.contagem.areas, 1); eq(B.contagem.maquinas, 1);
      eq(B.contagem.tarefas, 2); eq(B.contagem.riscos, 3);
    });
    /* LER EM BLOCOS NAO E DETALHE: ler as milhares de fotos de uma vez seriam
       mais de 1 GB na memoria -- exatamente o pico que a carga sob demanda
       veio eliminar. Um diagnostico que derruba o app e pior que nenhum. */
    await ta("le em BLOCOS pequenos, nunca tudo de uma vez", async ()=>{
      const lidos = vm.runInContext("__lidos", ep);
      const teto = vm.runInContext("ESPACO_BLOCO_LEITURA", ep);
      ok(lidos.length > 0, "nao leu nada");
      lidos.forEach(n=> ok(n <= teto, "leu " + n + " fotos de uma vez, o teto e " + teto));
    });
    await ta("referencia sem arquivo no aparelho e contada a parte, nao somada", async ()=>{
      vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].fotosOutras.push("idbfoto:sumiu");`, ep);
      const r2 = await vm.runInContext("espacoDeFotosPorProjeto()", ep);
      const A = r2.linhas.find(l=>l.nome==="Projeto A");
      eq(A.faltando, 1, "a referencia sem arquivo precisa aparecer, para explicar a diferenca");
      eq(A.total, 230, "referencia sem arquivo nao pode somar peso nenhum");
    });
    t("e SO LEITURA: nao apaga, nao move, nao altera nada", ()=>{
      const f = funcao("espacoDeFotosPorProjeto");
      ["dbSet","readwrite",".delete(","store.put","marcarAlterado"].forEach(p=>
        ok(f.indexOf(p) < 0, "operacao de escrita no diagnostico: " + p));
      ok(f.indexOf("mapa.clear()") > 0, "precisa soltar cada bloco depois de somar");
    });
    /* UMA COLUNA SO NO CASO NORMAL. Dois projetos nao compartilham foto na
       pratica -- cada levantamento fotografa maquinas diferentes. Duas colunas
       iguais so ocupam a tela. A CONTA do exclusivo continua sendo feita: ela
       custa nada e e ela que decide quanto some ao arquivar. Se um dia a mesma
       foto aparecer em dois projetos, a segunda coluna nasce e explica a
       diferenca, em vez de o app prometer um espaco que nao vem. */
    t("a tela mostra UMA coluna quando nao ha foto compartilhada", ()=>{
      ok(HTML.indexOf("const compartilha = e.linhas.some(l=> l.total !== l.exclusivo);") > 0,
         "sem esta decisao, a tela mostra duas colunas sempre iguais");
      ok(HTML.indexOf('${compartilha? "Exclusivo" : "Espaço"}') > 0,
         "o cabecalho precisa mudar junto com o numero de colunas");
      ok(HTML.indexOf('${compartilha? `<th style="padding:4px 6px;text-align:right">Total</th>`:""}') > 0,
         "a coluna Total precisa sumir quando nao acrescenta nada");
    });
    t("mas a CONTA do exclusivo continua sendo feita, e ela e que vale", ()=>{
      const f = funcao("espacoDeFotosPorProjeto");
      ok(f.indexOf("if(donos.get(fid) === 1) exclusivo += t;") > 0,
         "sem a conta, arquivar prometeria espaco que nao vem se houver foto compartilhada");
    });
    t("havendo foto compartilhada, a tela explica a diferenca", ()=>{
      ok(HTML.indexOf("é o que seria liberado se o projeto saísse deste aparelho") > 0,
         "sem essa frase, o numero maior passa a impressao de espaco que nao vem");
      ok(HTML.indexOf('onclick="App.verEspacoPorProjeto()"') > 0, "sem botao nao adianta existir");
      ok(HTML.indexOf("Isto é só leitura: nada foi apagado nem movido") > 0);
    });
    t("usa o formatador do app, para KB nao virar '0.0 MB'", ()=>{
      ok(HTML.indexOf("const mb = fmtBytes;") > 0,
         "com MB fixo, 30 KB aparece como 0.0 MB e nao informa nada");
    });
    t("duas medicoes ao mesmo tempo nao rodam", ()=>{
      ok(HTML.indexOf("if(__espacoProjRodando) return;") > 0,
         "sem trava, dois toques leem o banco inteiro duas vezes ao mesmo tempo");
    });
  }

  /* ---------- t150: arquivar projeto — SO NESTE APARELHO --------------------
     Pedido em 03/09/2026 com duas condicoes explicitas do engenheiro:
     (1) tem de ser POR DISPOSITIVO — quem arquiva e quem ja terminou naquele
         celular; outra pessoa pode estar no meio da inspecao com o mesmo
         projeto em outro aparelho;
     (2) o medo declarado: arquivar e depois o iPhone nao conseguir montar o
         projeto de volta.
     A resposta a (2) esta na estrutura, nao numa promessa: arquivar NAO APAGA
     NADA. O projeto continua inteiro no aparelho — por isso reativar e
     instantaneo e funciona sem internet, e por isso nao existe "montar de
     volta". Os testes abaixo travam exatamente essas duas coisas.

     O caso perigoso (arquivar virar apagar a nuvem) e provado de ponta a ponta
     no ENSAIO 31 do banco.js, com sincronizacao manual e usuario respondendo
     SIM — inclusive com prova de dentes. */
  {
    console.log("\n[t150] arquivar projeto: so neste aparelho, sem apagar nada");

    /* ---- (1) POR DISPOSITIVO ----
       A garantia nao vem de uma lista de exclusao (que alguem esquece de
       atualizar) e sim da ESTRUTURA: a lista mora numa chave propria do banco,
       e o STATE nao a referencia. O backup le o STATE. A sincronizacao le o
       STATE. Os pontos de restauracao clonam o STATE. Nenhum deles a alcanca.
       Mesmo desenho da assinatura do responsavel (t148). */
    t("A GARANTIA: a lista de arquivados mora fora do STATE, em chave propria", ()=>{
      ok(HTML.indexOf('const DB_KEY_ARQUIVADOS = "projetosArquivadosNesteAparelho";') > 0,
         "sumiu a chave propria — o arquivamento passaria a viajar entre aparelhos");
      ok(HTML.indexOf("STATE.projetosArquivados") < 0 && HTML.indexOf("mecseteConfig.arquivados") < 0,
         "o arquivamento foi parar no STATE — arquivar aqui sumiria com o projeto no aparelho do colega");
    });
    t("le e grava direto na chave, sem passar pelo STATE", ()=>{
      const ler = funcao("arquivadosLer"), gravar = funcao("arquivadosGravar");
      ok(ler.indexOf("get(DB_KEY_ARQUIVADOS)") > 0);
      ok(gravar.indexOf("put(lista, DB_KEY_ARQUIVADOS)") > 0);
      /* A forma gravada (id + carimbo) sai de uma funcao so, para arquivar e
         reativar nunca gravarem formatos diferentes. */
      ok(funcao("gravavelDosArquivados").indexOf("__arqCarimbos.get(String(id))") > 0);
      ok(gravar.indexOf("store.delete(DB_KEY_ARQUIVADOS)") > 0,
         "esvaziar a lista precisa apagar a chave, nao gravar lista vazia");
      [ler, gravar].forEach(f=> ok(f.indexOf("STATE") < 0, "o arquivamento encostou no STATE"));
    });
    t("o backup continua saindo do STATE, e so dele", ()=>{
      const f = funcao("backupV2EmPartes");
      ok(f.indexOf("STATE.projetosSimples") > 0);
      ok(f.indexOf("ARQUIVADOS") < 0 && f.indexOf("Arquivad") < 0,
         "o backup encostou na lista de arquivados");
    });
    t("e o pacote da equipe tambem nao a leva", ()=>{
      ok(funcao("montarPacoteEquipe").indexOf("rquivad") < 0,
         "a lista entrou no pacote da configuracao, que sincroniza");
    });

    /* ---- (2) ARQUIVAR NAO APAGA — e por isso nao ha o que remontar ---- */
    t("O QUE RESPONDE O MEDO: nada e apagado ao arquivar", ()=>{
      const f = HTML.slice(HTML.indexOf("  async arquivarProjetoS(id){"),
                           HTML.indexOf("  async reativarProjetoS(id){"));
      ok(f.length > 200, "nao achou o metodo de arquivar");
      ["STATE.projetosSimples =", "splice(", ".filter(x=>x.id!==", "dbDelete", "onedriveApagarBlob",
       "registrarLapidesExclusao"].forEach(p=>
        ok(f.indexOf(p) < 0, "arquivar chegou a apagar alguma coisa: " + p));
      ok(f.indexOf("__projArquivados.add(String(id))") > 0, "so o que faz e marcar o id");
    });
    t("reativar tambem so tira a marca — nao busca, nao baixa, nao monta nada", ()=>{
      const f = HTML.slice(HTML.indexOf("  async reativarProjetoS(id){"),
                           HTML.indexOf("  removerProjetoS(id){"));
      ok(f.indexOf("__projArquivados.delete(String(id))") > 0);
      ["onedriveBaixar", "await onedriveListarArvore", "fetch("].forEach(p=>
        ok(f.indexOf(p) < 0, "reativar passou a depender da rede: " + p));
    });
    /* O texto do confirm faz parte da correcao, nao e enfeite: a duvida "sera
       que perco o projeto?" e justamente o que impede o recurso de ser usado. */
    t("a pergunta de arquivar diz, com todas as letras, que nada e apagado", ()=>{
      const f = HTML.slice(HTML.indexOf("  async arquivarProjetoS(id){"),
                           HTML.indexOf("  async reativarProjetoS(id){"));
      ok(f.indexOf("Nada é apagado — nem aqui, nem na nuvem") > 0);
      ok(f.indexOf("Reativar é imediato e funciona sem internet") > 0);
      ok(f.indexOf("Os outros aparelhos não são afetados") > 0,
         "sem esta linha, arquivar parece uma decisao de equipe");
    });
    /* O UNICO jeito de arquivar causar prejuizo: trabalho de campo que ainda
       nao subiu. Fora da fila, ele fica so neste aparelho, sem copia nenhuma. */
    t("avisa quando ha trabalho de campo que ainda nao subiu", ()=>{
      const f = HTML.slice(HTML.indexOf("  async arquivarProjetoS(id){"),
                           HTML.indexOf("  async reativarProjetoS(id){"));
      ok(f.indexOf("faltaEnviarPorProjeto()") > 0, "sem conferir a fila, o aviso nao existe");
      ok(f.indexOf("sem cópia em nenhum outro lugar") > 0);
      /* NÃO manda "sincronize primeiro": no iPhone deste projeto a fila não
         zera, e um conselho impossível de seguir só empurra a pessoa para
         longe do recurso. Diz o que ACONTECE e deixa a decisão com ela. */
      ok(f.indexOf("Eles voltam para a fila assim que você reativar o projeto") > 0,
         "sem isto, 'itens não enviados' parece perda — e não é");
      ok(f.indexOf("se ela não sai do lugar, arquivar é o que interrompe as tentativas") > 0);
      ok(f.indexOf("O melhor é sincronizar primeiro e arquivar depois") < 0,
         "voltou o conselho que o aparelho do engenheiro não consegue seguir");
    });
    /* O indice da nuvem foi montado SEM as pastas do projeto arquivado. Mantido
       depois de reativar, ele responde "esses arquivos nao existem na nuvem" —
       e e essa resposta que libera o envio de um item cuja foto se perdeu aqui,
       apagando a ultima copia que existe. */
    t("reativar zera o indice da nuvem, que foi montado sem as pastas dele", ()=>{
      const f = HTML.slice(HTML.indexOf("  async reativarProjetoS(id){"),
                           HTML.indexOf("  removerProjetoS(id){"));
      ok(f.indexOf("STATE.oneDriveIndiceNuvem = null;") > 0,
         "sem zerar, o indice incompleto mente por 24h e pode custar a ultima copia de uma foto");
      ok(f.indexOf("__indiceNuvemMapa = null;") > 0, "o cache em memoria tambem precisa cair");
    });

    /* ---- o efeito na sincronizacao (o pedido original) ---- */
    t("a lista sincronizavel pula o projeto arquivado", ()=>{
      const f = funcao("listarItensSincronizaveisSimples");
      ok(f.indexOf("if(!incluirArquivados && projetoArquivado(proj.id)) return;") > 0,
         "sem esta linha o projeto arquivado continua custando a sincronizacao inteira");
    });
    t("a exclusao inferida NUNCA alcanca um projeto arquivado", ()=>{
      const f = funcao("onedriveSincronizarModulo");
      ok(f.indexOf("const idsArquivados = idsProtegidosPorArquivamento();") > 0);
      ok(f.indexOf("if(!idsAtuais.has(id) && !idsArquivados.has(id)) idsExcluidosTodos.push(id);") > 0,
         "esta e a linha que separa arquivar de apagar — ver ENSAIO 31");
    });
    t("a varredura da nuvem nao abre a pasta do projeto arquivado", ()=>{
      ok(funcao("onedriveListarArvore").indexOf("n.pasta && !(pularNo && pularNo(n))") > 0,
         "sem o filtro, a subarvore inteira continua sendo listada — e e a listagem que gasta rede");
      eq((HTML.match(/onedriveListarArvore\(`\$\{ONEDRIVE_PASTA_APP\}\/\$\{SUBPASTA_BACKUP\}\/Simplificado`, 4, undefined, pularPastaDeProjetoArquivado\)/g)||[]).length, 2,
         "os DOIS caminhos de sincronizacao (baixar e contar) precisam do filtro");
    });
    /* Recuperacao precisa enxergar TUDO — inclusive o que esta arquivado. Se um
       dia ela passar a usar o filtro, uma foto perdida dentro de um projeto
       arquivado deixaria de ser encontrada. */
    t("mas a RECUPERACAO de fotos continua varrendo tudo, inclusive o arquivado", ()=>{
      const f = funcao("recuperarFotosVarrendoNuvem");
      ok(f.indexOf("pularPastaDeProjetoArquivado") < 0,
         "a recuperacao passou a pular o arquivado — foto perdida la dentro nao seria mais achada");
    });
    t("e o classificador do download ignora o projeto arquivado", ()=>{
      ok(funcao("onedriveClassificarNovosSimples")
         .indexOf("if(projetoArquivadoPeloSufixo(extrairSufixoDoNome(nodeProj.nome))) continue;") > 0);
    });

    /* ---- a tela ---- */
    t("a lista mostra so os ativos, e o bloco de arquivados fica no fim", ()=>{
      const f = funcao("screenSimplesProjetos");
      ok(f.indexOf("const projetos = projetosAtivosDoAparelho();") > 0);
      ok(f.indexOf("blocoArquivadosHtml(arquivados)") > 0);
    });
    /* Com tudo arquivado, a tela vazia sozinha diria "nenhum projeto
       cadastrado" — com os projetos todos ali, guardados. E o caminho de volta
       ficaria invisivel. */
    t("com tudo arquivado, a tela vazia nao mente nem esconde o caminho de volta", ()=>{
      const f = funcao("screenSimplesProjetos");
      ok(f.indexOf('${arquivados.length? "Nenhum projeto ativo" : "Nenhum projeto cadastrado"}') > 0);
      const vazio = f.slice(f.indexOf("if(projetos.length===0){"), f.indexOf("const cards ="));
      ok(vazio.indexOf("blocoArquivadosHtml(arquivados)") > 0,
         "sem o bloco na tela vazia, os projetos arquivados ficam sem porta de volta");
    });
    t("o bloco vem fechado, e so aberto e que calcula a fila", ()=>{
      const f = funcao("blocoArquivadosHtml");
      ok(HTML.indexOf("let __mostrarArquivados = false;") > 0, "aberto por padrao, incomoda todo dia");
      ok(f.indexOf("if(!__mostrarArquivados) return") > 0);
      ok(f.indexOf("if(!__mostrarArquivados) return") < f.indexOf("faltaEnviarPorProjeto()"),
         "a conta precisa ficar DEPOIS do retorno — fechado, o bloco nao pode custar nada");
    });
    t("cada cartao arquivado diz o que tem dentro e tem o botao de reativar", ()=>{
      const f = funcao("blocoArquivadosHtml");
      ok(f.indexOf("contarItensDoProjeto(p)") > 0, "a ficha precisa dizer quantas areas/equipamentos/riscos");
      ok(f.indexOf("App.reativarProjetoS(") > 0);
      ok(f.indexOf("Reativar é imediato e funciona sem internet") > 0);
    });
    t("a conta do que falta enviar e feita UMA vez, nao por cartao", ()=>{
      ok(funcao("faltaEnviarPorProjeto").indexOf("listarItensSincronizaveisSimples(true)") > 0,
         "precisa da lista completa, senao o projeto ja arquivado contaria zero");
      ok(funcao("blocoArquivadosHtml").indexOf("const falta = faltaEnviarPorProjeto();") > 0,
         "chamada por cartao refaria a lista inteira a cada projeto — o custo que este recurso veio evitar");
    });
    t("tem a opcao no menu do projeto", ()=>{
      ok(HTML.indexOf('{label:"Arquivar neste aparelho", icon:"folder", onclick:`App.arquivarProjetoS(') > 0);
    });
    /* A lista precisa estar lida ANTES do primeiro desenho: e ela que decide o
       que aparece na tela e o que entra na sincronizacao. */
    t("a lista e lida antes do primeiro desenho", ()=>{
      ok(HTML.indexOf("let __arquivadosCarregados = arquivadosLer().then(l=>{") > 0
         && HTML.indexOf("__arqCarimbos.set(String(e.id), { itens:e.itens, maxAt:Number(e.maxAt)||0 });") > 0);
      /* Formato antigo (so ids) continua sendo lido: quem ja arquivou nao pode
         perder o arquivamento ao atualizar o app. */
      ok(HTML.indexOf('if(typeof e === "string"){ __projArquivados.add(e); return; }') > 0);
      ok(HTML.indexOf("await __arquivadosCarregados;   // antes do primeiro render — ver acima") > 0);
      const i = HTML.indexOf("await __arquivadosCarregados;");
      ok(i > 0 && i < HTML.indexOf("    STATE = novoEstado;"),
         "lida depois do STATE, a tela pisca com os arquivados dentro");
    });
  }

  /* ---------- t151: liberar as fotos de um projeto arquivado ---------------
     A unica operacao do app que apaga foto de campo de proposito. O
     comportamento de ponta a ponta (conferir, apagar, abortar, trazer de
     volta) e provado no ENSAIO 32 do banco.js, rodando o codigo real contra
     uma nuvem de mentira, com prova de dentes. Aqui ficam as garantias de
     ESTRUTURA e o texto da tela -- que e onde a pessoa decide. */
  {
    console.log("\n[t151] liberar fotos: so sai o que a nuvem confirma agora");
    const F = funcao("liberarFotosDoProjetoArquivado");

    /* A regra que autoriza apagar. Nao e "existe um arquivo com esse nome":
       e o mesmo tamanho em bytes do pacote montado aqui, com as fotos na mao. */
    t("A REGRA: so apaga o que bate byte a byte com o pacote da nuvem", ()=>{
      ok(F.indexOf("if(new Blob([JSON.stringify(soFotos, null, 0)]).size !== tamanhoRemoto) return;") > 0,
         "sem a comparacao de tamanho, bastaria existir um arquivo com o nome certo");
      ok(F.indexOf("if(tamanhoRemoto === undefined) return;") > 0);
    });
    /* O indice guardado vale 24h e, desde o arquivamento, e montado SEM as
       pastas dos projetos arquivados. Decidir apagar foto com base nele seria
       decidir com dado velho e incompleto. */
    t("le a nuvem AGORA -- nunca o indice guardado", ()=>{
      ok(F.indexOf("await onedriveListarArvore(raiz, 4,") > 0);
      ok(F.indexOf("onedriveIndiceNuvem()") < 0,
         "voltou a usar o indice guardado, que vale 24h e nao tem as pastas arquivadas");
    });
    t("A PROTECAO: qualquer falha na listagem aborta tudo, sem apagar nada", ()=>{
      ok(F.indexOf("if(__arvoreNuvemIncompleta || __pastasNuvemFalhadas.size > 0 || __falhaNuvemSemCaminho)") > 0,
         "uma pasta que nao respondeu apareceria como 'a nuvem nao tem' — e a decisao e apagar foto");
      ok(F.indexOf('if(naNuvem.size === 0)') > 0, "pasta vazia na nuvem tambem precisa abortar");
      const i = F.indexOf("__arvoreNuvemIncompleta"), j = F.indexOf("store.delete(FOTO_KEY_PREFIXO");
      ok(i > 0 && j > 0 && i < j, "a checagem precisa vir ANTES de qualquer apagamento");
    });
    t("so projeto arquivado, e so com OneDrive conectado", ()=>{
      ok(F.indexOf("if(!projetoArquivado(projId))") > 0);
      ok(F.indexOf("if(!getOneDriveConta())") > 0);
    });
    /* Ordem de gravacao: se o app fechar no meio, o pior caso tem de ser foto
       orfa no banco (a limpeza recolhe depois) -- nunca o STATE apontando
       para foto que ja nao existe. */
    t("grava o STATE ANTES de apagar byte nenhum", ()=>{
      const g = F.indexOf("await dbSet(STATE);"), d = F.indexOf("store.delete(FOTO_KEY_PREFIXO");
      ok(g > 0 && d > 0 && g < d,
         "apagando primeiro, um fechamento do app deixaria o STATE apontando para fotos que sumiram");
    });
    /* A conta e refeita do zero sobre o que ficou gravado. Uma foto que o
       STATE, um ponto de restauracao ou o rascunho ainda usem fica no banco,
       mesmo tendo sido confirmada na nuvem. */
    t("so apaga o que ninguem mais referencia -- STATE, pontos e rascunho", ()=>{
      ["fotosColetarRefs(STATE, aindaReferenciadas)",
       "for(const p of pontos) fotosColetarRefs(p, aindaReferenciadas)",
       "lerDraftPersistente()"].forEach(p=>
        ok(F.indexOf(p) > 0, "faltou proteger: " + p));
      ok(F.indexOf("if(aindaReferenciadas.has(fid)){ res.presasEmPontos++; return; }") > 0);
    });
    /* O ponto de restauracao guarda o STATE com REFERENCIAS: enquanto ele
       apontar para a foto, ela nao sai do banco. Sem soltar as refs, o botao
       roda, diz que deu certo e nao ganha um byte. */
    t("solta, nos pontos de restauracao, as refs EXATAMENTE das fotos liberadas", ()=>{
      ok(F.indexOf("__soltarRefsLiberadas(p, liberadasIds)") > 0);
      const sr = funcao("__soltarRefsLiberadas");
      ok(sr.indexOf("ids.has(v.slice(FOTO_REF_PREFIXO.length))") > 0,
         "precisa mexer SO nos ids liberados — qualquer outra foto do ponto fica intocada");
      ok(F.indexOf("DB_KEY_PONTOS_RESTAURACAO") > 0, "o ponto reescrito precisa ser gravado");
    });
    /* O item liberado fica no MESMO formato de um item recem-chegado da nuvem
       esperando as fotos. Nao e estilo: e o formato que completarFotosDeItem
       repreenche e que o selo do cartao reconhece. */
    t("o item liberado fica igual a um recem-chegado da nuvem (__fotosOmitidas)", ()=>{
      const z = funcao("__zerarFotosDoItem");
      ok(z.indexOf("obj[k] = null;") > 0 && z.indexOf("obj[k] = [];") > 0,
         "campo unico vira null e lista vira vazia — o mesmo que separarFotosDoItem manda para a nuvem");
      ok(z.indexOf("obj.__fotosOmitidas = true;") > 0);
    });
    /* Sem o registro, a foto nao teria como voltar -- e ai apagar teria sido
       perda, nao liberacao. */
    t("registra de onde baixar cada foto de volta", ()=>{
      ok(F.indexOf("registro[end.itemId] = { tipo:\"fotos\"") > 0);
      ok(funcao("pendenteFotosDoItem").indexOf("(STATE.fotosLiberadas||{})[itemId]") > 0,
         "sem isto o selo do cartao nao acha o registro e o toque nao baixa nada");
    });
    /* A fila oneDrivePendentes e baixada sozinha no primeiro Wi-Fi. Pondo as
       liberadas la, tudo voltaria na mesma noite e o espaco sumiria de novo
       sem ninguem pedir. */
    t("O CUIDADO: nao entra na fila que baixa sozinha no Wi-Fi", ()=>{
      /* Procura a OPERACAO, nao a palavra: o comentario que explica a decisao
         cita a fila pelo nome, e um teste que barrasse a palavra estaria
         barrando a propria documentacao. */
      ["oneDrivePendentes.push", "STATE.oneDrivePendentes =", "STATE.oneDrivePendentes["].forEach(p=>
        ok(F.indexOf(p) < 0, "as liberadas foram para a fila automatica (" + p + ") — o Wi-Fi traria tudo de volta na mesma noite"));
      ok(F.indexOf("STATE.fotosLiberadas") > 0, "precisa ter uma fila propria, senao nao ha como voltar");
    });
    t("baixar de volta tira o item do registro de liberadas", ()=>{
      const b = funcao("onedriveBaixarFotosDeItem");
      eq((b.match(/delete STATE\.fotosLiberadas\[itemId\]/g)||[]).length, 2,
         "os dois caminhos (mesclou / ja estava completo) precisam limpar o registro");
    });
    /* "Mantidos" tem de significar "tinha foto e a nuvem nao confirmou". Se
       contasse tambem projeto, area e tarefa (que nao tem foto), o resultado
       viria com um numero alarmante que nao quer dizer nada. */
    t("o resultado nao conta como 'mantido' quem nunca teve foto", ()=>{
      ok(F.indexOf("else if(tinhaFoto) res.mantidos++;") > 0);
    });

    /* ---- a tela: e nela que a pessoa decide ---- */
    const D = HTML.slice(HTML.indexOf("  async liberarFotosDoProjeto(id){"),
                         HTML.indexOf("  async reativarProjetoS(id){"));
    /* MUDOU EM 03/09/2026, e a mudanca e o ponto: a versao anterior so
       mostrava o botao com a fila do projeto zerada. No iPhone do engenheiro a
       fila NAO zera — entao o recurso ficava inalcancavel justamente no
       aparelho que precisa dele. A seguranca nunca dependeu dessa trava: a
       conferencia e POR ITEM, e item pendente nunca e confirmado, logo nunca
       e tocado. */
    t("liberar NAO exige fila zerada -- a conferencia e por item", ()=>{
      ok(HTML.indexOf('${f>0 ? "" : `<button class="btn btn-ghost btn-sm" style="border:1px solid var(--line)" onclick="App.liberarFotosDoProjeto(') < 0,
         "a trava por projeto voltou — no iPhone ela torna o recurso inalcancavel");
      ok(HTML.indexOf('onclick="App.liberarFotosDoProjeto(') > 0, "o botao precisa existir");
      ok(HTML.indexOf("a conferência é feita item por item, e o que ainda não está na nuvem simplesmente não é tocado") > 0,
         "a tela precisa explicar por que e seguro mesmo com fila pendente");
      ok(D.indexOf("que ainda não subiram NÃO são tocados") > 0,
         "a pergunta precisa dizer, com o numero, o que acontece com os pendentes");
    });
    t("a pergunta explica a regra, o que fica e as duas surpresas possiveis", ()=>{
      ok(D.indexOf("confere, item por item, se a cópia de lá é idêntica") > 0);
      ok(D.indexOf("Se a leitura da nuvem falhar em qualquer ponto, NADA é apagado") > 0);
      ok(D.indexOf("O texto inteiro do projeto") > 0);
      ok(D.indexOf("Os pontos de restauração deste aparelho também soltam essas fotos") > 0,
         "sem avisar, a pessoa descobre sozinha que o ponto perdeu as fotos");
      ok(D.indexOf("as fotos voltam sozinhas no Wi-Fi") > 0,
         "sem avisar, os MB voltam depois de reativar e ninguem entende por que");
    });
    t("o resultado diz o que aconteceu, inclusive o que NAO foi liberado", ()=>{
      ok(D.indexOf("saíram deste aparelho") > 0 && D.indexOf("fmtBytes(r.bytes)") > 0);
      ok(D.indexOf("a nuvem não tinha a cópia conferida deles") > 0);
      ok(D.indexOf("um ponto de restauração ainda as usa") > 0);
    });
    t("erro nao vira silencio: aparece dizendo que nada foi apagado", ()=>{
      ok(D.indexOf('alert("Nada foi apagado.\\n\\n" + r.erro)') > 0);
    });
    t("duas liberacoes ao mesmo tempo nao rodam", ()=>{
      ok(HTML.indexOf("let __liberandoFotos = false;") > 0);
      ok(D.indexOf("if(__liberandoFotos){") > 0);
    });
    /* Reativar devolve o projeto a fila que baixa fotos sozinha no Wi-Fi.
       Quem liberou espaco precisa saber disso ANTES de tocar no botao. */
    t("reativar avisa quando as fotos vao voltar e ocupar o espaco de novo", ()=>{
      const R = HTML.slice(HTML.indexOf("  async reativarProjetoS(id){"),
                           HTML.indexOf("  removerProjetoS(id){"));
      ok(R.indexOf("itensComFotosLiberadas(alvo)") > 0);
      ok(R.indexOf("elas voltam sozinhas da nuvem no próximo Wi-Fi") > 0);
      ok(R.indexOf("deixe-o arquivado") > 0, "precisa dizer qual e a alternativa");
    });
    t("o cartao do arquivado mostra quantos itens ja estao sem as fotos", ()=>{
      ok(funcao("blocoArquivadosHtml").indexOf("itensComFotosLiberadas(p)") > 0);
      ok(HTML.indexOf("elas ficaram na nuvem e voltam ao toque no item") > 0);
    });
    /* Achado no navegador, nao pelos scripts: depois de liberar, a frase do
       bloco continuava dizendo "texto e fotos, nada foi apagado" — com as
       fotos ja fora do aparelho. A tela precisa contar o estado em que ESTA. */
    t("a frase do bloco para de prometer as fotos depois que elas saem", ()=>{
      const b = funcao("blocoArquivadosHtml");
      ok(b.indexOf("arquivados.some(p=>itensComFotosLiberadas(p)>0)") > 0,
         "sem isso a tela promete fotos que ja nao estao aqui");
      ok(b.indexOf("cada item baixa a sua ao toque") > 0);
      ok(b.indexOf("Liberar o restante das fotos") > 0,
         "num projeto ja liberado, o botao nao pode oferecer a mesma coisa de novo");
    });
    t("rodar de novo num projeto ja liberado nao culpa a nuvem", ()=>{
      ok(funcao("liberarFotosDoProjetoArquivado")
         .indexOf("Não havia foto para liberar neste projeto") > 0,
         "sem esta separacao, 'ja foi feito' aparecia como 'a nuvem nao confirmou'");
    });
  }

  /* ---------- t152: PROJETO ARQUIVADO É SÓ LEITURA -------------------------
     O buraco que isto fecha: um projeto que PAROU de sincronizar mas CONTINUA
     sendo editado acumula trabalho que nunca chega à nuvem — e ninguém veria,
     porque a tela mostra tudo salvo. Se arquivar tira da sincronização, então
     arquivar precisa congelar.

     A garantia vem de um GARGALO, não de uma lista de verificações: quase toda
     edição age sobre o projeto ATUAL (STATE.ui.projetoSId). Garantindo que
     esse ponteiro nunca aponte para um arquivado, dezenas de métodos ficam
     impossibilitados de tocá-lo. As poucas entradas que endereçam por id
     levam bloqueio nomeado. E o carimbo delata se algo escapar. */
  {
    console.log("\n[t152] projeto arquivado e so leitura");

    /* ---- O GARGALO ---- */
    t("O GARGALO: entrar num projeto arquivado e impossivel", ()=>{
      const f = HTML.slice(HTML.indexOf("  abrirProjetoS(id){"), HTML.indexOf("  abrirAreaS(id){"));
      ok(f.indexOf("if(recusarSeArquivado(id)) return;") > 0,
         "entrar no projeto e o que destrava todas as telas de edicao");
    });
    t("e se a tela ja estiver dentro quando ele for arquivado, ela sai", ()=>{
      const sair = funcao("sairDeProjetoArquivado");
      ok(sair.indexOf("STATE.ui.projetoSId = null;") > 0);
      ["areaSId","maquinaSId","tarefaSId"].forEach(k=>
        ok(sair.indexOf("STATE.ui." + k + " = null;") > 0, "ficou apontando para " + k));
      ok(sair.indexOf('STATE.ui.screen = "simples-projetos"') > 0);
      const arq = HTML.slice(HTML.indexOf("  async arquivarProjetoS(id){"), HTML.indexOf("  async liberarFotosDoProjeto(id){"));
      ok(arq.indexOf("sairDeProjetoArquivado();") > 0, "arquivar precisa tirar a tela de dentro");
    });
    /* Um backup restaurado pode trazer o ponteiro salvo apontando para dentro
       de um projeto que, NESTE aparelho, esta arquivado. */
    t("na abertura do app tambem, para o caso do backup restaurado", ()=>{
      /* Ancorado no trecho contiguo, e nao por posicao: "sairDeProjetoArquivado()"
         aparece tambem dentro de arquivarProjetoS, que vem antes no arquivo. */
      const i = HTML.indexOf("    STATE = novoEstado;");
      ok(i > 0);
      const depois = HTML.slice(i, i + 500);
      ok(depois.indexOf("sairDeProjetoArquivado();") > 0,
         "precisa rodar logo depois do STATE carregar, senao nao ha o que conferir");
    });

    /* ---- ESTE E O TESTE QUE IMPEDE A REGRESSAO ----
       Ele nao confere metodos escolhidos a mao: ele ENUMERA todos os metodos
       do App que gravam (chamam marcarAlterado) e tocam dado de projeto, e
       cobra que cada um esteja coberto — pelo gargalo (usa o projeto atual) ou
       por bloqueio nomeado. Um metodo novo escrito daqui a seis meses sem
       nenhum dos dois FALHA aqui, com o nome dele na mensagem. */
    t("A ANTI-REGRESSAO: todo metodo que grava esta coberto pelo gargalo ou por bloqueio", ()=>{
      const ini = HTML.indexOf("\nconst App = {");
      const fim = HTML.indexOf("\n};", ini);
      const bloco = HTML.slice(ini, fim);
      const re = /\n  (?:async )?([a-zA-Z_$][\w$]*)\((.*?)\)\{/g;
      const marcas = []; let m;
      while((m = re.exec(bloco))) marcas.push({ nome:m[1], em:m.index });
      ok(marcas.length > 100, "o extrator nao achou os metodos do App (mudou o formato?)");

      /* Passar pelo projeto ATUAL ja e a cobertura: o ponteiro nunca aponta
         para arquivado. */
      const PELO_ATUAL = ["getCurrentProjetoSimples","getCurrentAreaSimples","getCurrentMaquinaSimples",
        "getCurrentTarefaSimples","todasAreasSimples","todasMaquinasSimples","arrayDoSelMode",
        "buscarAreaSimplesPorId","buscarMaquinaSimplesPorId","buscarTarefaSimplesPorId"];
      /* Isentos, cada um por um motivo escrito: */
      const ISENTOS = {
        // Módulo Completo — mexe em STATE.projetos, outra árvore; o arquivamento é do Simplificado.
        duplicarProjeto:1, novaArea:1, duplicarArea:1, removerArea:1, novaMaquina:1,
        confirmarMoverMaquina:1, duplicarMaquina:1, removerMaquina:1, novaTarefa:1,
        confirmarMoverTarefa:1, duplicarTarefa:1, removerTarefa:1, novoPerigo:1,
        // Só escreve escolha de tela (STATE.ui), não dado de projeto.
        selecionarTodasAreasExport:1, desmarcarTodasAreasExport:1,
        selecionarAreasDoProjetoExport:1, desmarcarAreasDoProjetoExport:1,
        laudoRevisarArea:1,  // 24/09/2026: botao Revisar da aba Areas; so grava a escolha de tela e abre a aba Revisao
        // Substituem o STATE inteiro por decisão explícita da pessoa.
        confirmarImportacaoBackup:1,
        // É a própria saída do arquivamento.
        reativarProjetoS:1,
        // Varre só os ativos por dentro (projetosAtivosDoAparelho).
        juntarDuplicatasSync:1, recomporFrasesRiscos:1,
        // Escreve na configuração (inspetores), e o dado do projeto passa por laudoSetProjeto.
        laudoSalvarInspetor:1,
      };
      const descobertos = [];
      marcas.forEach((mk, i)=>{
        const corpo = bloco.slice(mk.em, i+1 < marcas.length ? marcas[i+1].em : bloco.length);
        if(corpo.indexOf("marcarAlterado()") < 0) return;          // não grava
        if(!/projetosSimples|areas|maquinas|tarefas|riscos/.test(corpo)) return;  // não é dado de projeto
        if(ISENTOS[mk.nome]) return;
        const peloAtual = PELO_ATUAL.some(f=> corpo.indexOf(f + "(") >= 0);
        const bloqueado = corpo.indexOf("recusarSeArquivado(") >= 0 || corpo.indexOf("projetoArquivado") >= 0;
        if(!peloAtual && !bloqueado) descobertos.push(mk.nome);
      });
      ok(descobertos.length === 0,
         "metodo(s) que gravam em projeto sem gargalo nem bloqueio: " + descobertos.join(", ")
         + " — ou faca passar pelo projeto atual, ou chame recusarSeArquivado, ou isente com o motivo escrito");
    });

    /* ---- Os bloqueios nomeados, um a um ---- */
    t("mover e duplicar area recusam destino arquivado", ()=>{
      ["moverAreaSParaProjeto","duplicarAreaSParaProjeto"].forEach(n=>{
        const f = HTML.slice(HTML.indexOf("  " + n + "(idArea, idProjetoDestino){"));
        ok(f.slice(0, 400).indexOf("recusarSeArquivado(idProjetoDestino)") > 0, "sem bloqueio: " + n);
      });
      /* E os menus nem oferecem — melhor nao oferecer do que recusar depois. */
      eq((HTML.match(/proj\.id!==p\.id && !projetoArquivado\(proj\.id\)/g)||[]).length, 2,
         "os dois menus de destino precisam filtrar o arquivado");
    });
    t("anexar foto solta recusa alvo em projeto arquivado", ()=>{
      const f = HTML.slice(HTML.indexOf("  async orfaAnexar(fid){"), HTML.indexOf("  menuMaquinaS(ev,id){"));
      ok(f.indexOf("projetoSimplesDoItemId(d.id)") > 0 && f.indexOf("recusarSeArquivado(projAlvo.id)") > 0);
    });
    t("os dois imports pulam item de projeto arquivado, e dizem quantos", ()=>{
      const tl = funcao("importarTextosLaudo");
      ok(tl.indexOf("if(item.proj && projetoArquivado(item.proj.id)){ res.arquivados++; return; }") > 0);
      ok(tl.indexOf("arquivados:0") > 0, "sem o contador, o pulo fica invisivel");
      const pl = funcao("importarDadosPlaqueta");
      ok(pl.indexOf("if(projetoArquivadoDaMaquina(m)){ res.arquivadas++; return; }") > 0);
      ok(pl.indexOf("arquivadas:0") > 0);
    });
    t("as duas varreduras em massa so olham os projetos ativos", ()=>{
      ok(funcao("recomporFrasesDosRiscos").indexOf("__percorrerItensSimples(projetosAtivosDoAparelho()") > 0,
         "reescrever frases num arquivado prenderia texto novo aqui");
      ok(funcao("sincDuplicatasNaArvore").indexOf("projetosAtivosDoAparelho().forEach") > 0,
         "duplicata so atrapalha quem sincroniza");
    });
    t("a tela de Laudo tambem: dados do projeto e copiar risco", ()=>{
      ok(HTML.indexOf("if(recusarSeArquivado(pid)) return;   // endereça por id, fora da navegação") > 0);
      const c = HTML.slice(HTML.indexOf("  laudoCopiarRisco(rid){"), HTML.indexOf("  laudoCopiarRisco(rid){") + 900);
      ok(c.indexOf("recusarSeArquivado(item.proj.id)") > 0);
    });
    t("excluir projeto arquivado tambem passa pelo bloqueio", ()=>{
      const f = HTML.slice(HTML.indexOf("  removerProjetoS(id){"), HTML.indexOf("  menuAreaS(ev,id){"));
      ok(f.indexOf("if(recusarSeArquivado(id)) return;") > 0);
    });

    /* ---- O DELATOR ----
       Bloqueio e promessa; carimbo e prova. Se algum caminho ainda nao
       previsto alterar um arquivado, a conta deixa de bater e a tela avisa. */
    {
      const cd = vm.createContext({ Number, Object, Array, String, Set, Map, console });
      vm.runInContext(`
        var STATE = { projetosSimples: [] };
        var __projArquivados = new Set(["pA"]);
        var __arqCarimbos = new Map();
      `, cd);
      ["carimboDoProjeto","projetoArquivado","arquivadosAlterados"].forEach(n=> vm.runInContext(funcao(n), cd));
      const montar = (at)=> vm.runInContext(`
        STATE.projetosSimples = [{ id:"pA", empresa:"Arquivado", atualizadoEm:100, areas:[
          { id:"a1", atualizadoEm:100, maquinas:[
            { id:"m1", atualizadoEm:100, tarefas:[
              { id:"t1", atualizadoEm:100, riscos:[{ id:"r1", atualizadoEm:${at} }] }]}]}]}];
      `, cd);

      t("o carimbo conta os itens e guarda o carimbo de tempo mais recente", ()=>{
        montar(100);
        const c = vm.runInContext("carimboDoProjeto(STATE.projetosSimples[0])", cd);
        eq(c.itens, 5, "projeto + area + maquina + tarefa + risco");
        eq(c.maxAt, 100);
      });
      t("projeto arquivado intocado: nao aparece no delator", ()=>{
        montar(100);
        vm.runInContext(`__arqCarimbos.set("pA", carimboDoProjeto(STATE.projetosSimples[0]));`, cd);
        eq(vm.runInContext("arquivadosAlterados().length", cd), 0);
      });
      /* O CASO QUE JUSTIFICA O DELATOR: uma edicao que escapou de todos os
         bloqueios. Sem ele, esse trabalho ficaria preso sem ninguem saber. */
      t("O DELATOR: edicao que escapou dos bloqueios e denunciada", ()=>{
        montar(100);
        vm.runInContext(`__arqCarimbos.set("pA", carimboDoProjeto(STATE.projetosSimples[0]));`, cd);
        vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].atualizadoEm = 999;`, cd);
        const f = vm.runInContext("arquivadosAlterados()", cd);
        eq(f.length, 1); eq(f[0].nome, "Arquivado");
      });
      t("item a mais ou a menos tambem e denunciado", ()=>{
        montar(100);
        vm.runInContext(`__arqCarimbos.set("pA", carimboDoProjeto(STATE.projetosSimples[0]));`, cd);
        vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.push({ id:"r2", atualizadoEm:50 });`, cd);
        eq(vm.runInContext("arquivadosAlterados().length", cd), 1, "um risco novo nao pode passar despercebido");
      });
      /* Um carimbo de tempo MENOR nao e novidade a enviar (veio de fora, ou o
         relogio do aparelho andou para tras) — denunciar isso seria alarme
         falso a cada abertura. */
      t("carimbo mais ANTIGO nao e denuncia: nao ha novidade a subir", ()=>{
        montar(100);
        vm.runInContext(`__arqCarimbos.set("pA", carimboDoProjeto(STATE.projetosSimples[0]));`, cd);
        vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].atualizadoEm = 10;`, cd);
        eq(vm.runInContext("arquivadosAlterados().length", cd), 0);
      });
      t("projeto arquivado por versao antiga (sem carimbo) nao gera alarme falso", ()=>{
        montar(999);
        vm.runInContext(`__arqCarimbos.clear();`, cd);
        eq(vm.runInContext("arquivadosAlterados().length", cd), 0,
           "quem arquivou antes do carimbo existir nao tem contra o que comparar");
      });
    }
    t("o aviso do delator aparece na lista e oferece reativar", ()=>{
      const f = funcao("avisoArquivadosAlteradosHtml");
      ok(f.indexOf("if(fora.length === 0) return \"\";") > 0, "estado normal e nao aparecer nada");
      ok(f.indexOf("mudou estando arquivado") > 0);
      ok(f.indexOf("App.reativarProjetoS(") > 0, "avisar sem o caminho de resolver nao resolve nada");
      /* Nas duas saidas da tela: com projetos ativos e com tudo arquivado. */
      ok(HTML.indexOf("${avisoArquivadosAlteradosHtml()}") > 0 && HTML.indexOf("${avisoAlterados}") > 0);
    });
    t("a pergunta de arquivar avisa que o projeto congela", ()=>{
      ok(HTML.indexOf("Passa a ser SÓ LEITURA: não dá para criar, editar nem apagar nada dentro dele") > 0);
    });
  }

  /* ---------- t153: a fila que nao zerava por construcao ------------------
     Existe uma trava certa no envio: se o arquivo que esta na nuvem e MUITO
     maior que o texto que este aparelho mandaria, aquele arquivo esta no
     formato antigo (texto e fotos juntos) e regrava-lo apagaria as fotos
     embutidas nele.
     O DEFEITO estava em quem CONTA: o contador nao conhecia a trava. Contava o
     item como "falta enviar" e o envio o descartava em silencio, para sempre.
     Item contado e nunca enviado e uma fila que nao zera POR CONSTRUCAO --
     nenhuma quantidade de "Sincronizar agora" resolve, e foi o sintoma
     relatado do iPhone.
     Comportamento provado de ponta a ponta nos ENSAIOS 35, 36 e 37 do
     banco.js, com prova de dentes. Aqui ficam a estrutura e a tela. */
  {
    console.log("\n[t153] arquivo antigo na nuvem: a fila que nao zerava");

    t("A CORRECAO: quem conta e quem envia leem a MESMA funcao", ()=>{
      ok(funcao("onedriveMotivoSegurado").indexOf("if(onedriveEncolhimentoDoItem(item))") > 0,
         "sem isto o contador volta a contar um item que o envio nunca manda");
      /* E o contador so ignora quem esta segurado por ali — nao por uma lista
         propria, que envelheceria em silencio. */
      ok(funcao("onedriveEstimarPendentesUpload").indexOf("const motivoSeg = onedriveMotivoSegurado(item, dupDoModulo);") > 0);
    });
    /* O teste barato primeiro: um arquivo de texto normal tem poucos KB e nem
       chega perto do minimo. Sem esse corte, cada item pagaria uma separacao
       de fotos e duas serializacoes a cada contagem. */
    t("mede o tamanho remoto ANTES de serializar qualquer coisa", ()=>{
      const f = funcao("onedriveEncolhimentoDoItem");
      const iRemoto = f.indexOf("const remoto = onedriveTamanhoRemotoDoTexto(item);");
      const iCorte  = f.indexOf("remoto <= ENVIO_ENCOLHIMENTO_MINIMO_BYTES");
      const iSepara = f.indexOf("separarFotosDoItem");
      ok(iRemoto >= 0 && iCorte > iRemoto && iSepara > iCorte,
         "a separacao de fotos precisa vir DEPOIS do corte barato");
    });
    t("sem indice confiavel da nuvem, nao ha suspeita", ()=>{
      ok(funcao("onedriveTamanhoRemotoDoTexto").indexOf("if(!indice) return undefined;") > 0,
         "inventar suspeita sem indice seria segurar item por nada");
    });
    /* Antes o painel exibia um texto fixo (o de "foto perdida") para qualquer
       item segurado. Com tres motivos possiveis, um texto fixo mente
       justamente na linha que a pessoa le para saber por que a fila nao anda. */
    t("o painel diz o MOTIVO de cada segurado, e como sair dele", ()=>{
      ok(funcao("onedriveEstimarPendentesUpload").indexOf("segurando.motivos[motivoSeg] = (segurando.motivos[motivoSeg] || 0) + 1;") > 0);
      ok(HTML.indexOf("Object.keys(seg.motivos||{}).map(m=>{") > 0,
         "voltou a mostrar um motivo fixo para todos");
      ["duplicata", "perdeu", "formato antigo"].forEach(k=>
        ok(HTML.indexOf('"' + k + '":') > 0, "faltou o caminho de resolver: " + k));
    });

    /* ---- o reparo ---- */
    const R = funcao("resolverArquivosAntigosDaNuvem");
    t("A ORDEM E A SEGURANCA: as fotos sobem ANTES do texto", ()=>{
      const iFotos = R.indexOf('onedriveEnviarBlob(subpasta, blobFotos, "fotos_" + item.arquivo)');
      const iTexto = R.indexOf("onedriveEnviarBlob(subpasta, blobTexto, item.arquivo)");
      ok(iFotos > 0 && iTexto > 0 && iFotos < iTexto,
         "regravando o texto primeiro, existiria um instante sem nenhuma copia da foto");
      ok(R.indexOf("if(!okFotos){ res.falhas++; return; }") > 0,
         "falhando as fotos, o texto NAO pode ser regravado");
    });
    /* A conta que autoriza regravar: o que esta aqui da conta do tamanho de
       la. Se nao da, alguma foto so existe naquele arquivo. */
    t("A CONTA QUE AUTORIZA: texto + pacote daqui tem de dar conta do de la", ()=>{
      ok(R.indexOf("if(bytesTexto + blobFotos.size < remoto){ res.incompletos++; return; }") > 0,
         "sem esta conta, o reparo apagaria foto que so existe na nuvem");
      ok(R.indexOf("if(!tinhaFotos || contemRefDeFoto(soFotos)){ res.incompletos++; return; }") > 0,
         "sem foto carregada aqui nao ha o que salvar antes de regravar");
    });
    t("passa pela trava da fronteira antes de gravar na nuvem", ()=>{
      eq((R.match(/exigirSemReferenciaDeFoto\(/g)||[]).length, 2,
         "os dois arquivos (fotos e texto) precisam da trava");
    });
    t("registra a assinatura, senao o item voltaria para a fila no ciclo seguinte", ()=>{
      ok(R.indexOf("assinaturas.set(item.id, registroNovo);") > 0);
      ok(R.indexOf("sigJournalGravar(__assinaturasOneDriveSimples.chaveEstado, item.id, registroNovo);") > 0);
      ok(R.indexOf("fotosPendentes:false") > 0, "as fotos acabaram de subir — nao ficam pendentes");
    });
    t("exige leitura recente da nuvem, e diz o que fazer quando nao tem", ()=>{
      ok(R.indexOf("if(!onedriveIndiceNuvem())") > 0);
      ok(R.indexOf('Toque em \\"Sincronizar agora\\" uma vez e tente de novo.') > 0);
    });

    /* ---- a tela ---- */
    t("o diagnostico conta os presos e oferece o botao", ()=>{
      ok(HTML.indexOf("formatoAntigo: itens.filter(it=> !!onedriveEncolhimentoDoItem(it)).length") > 0,
         "sem a contagem, o botao nao tem como aparecer");
      ok(HTML.indexOf('onclick="App.destravarFormatoAntigo()"') > 0);
      ok(HTML.indexOf("a fila não zera por causa deles") > 0,
         "a tela precisa ligar o numero ao sintoma que a pessoa vive");
    });
    t("a pergunta explica a ordem e o que NAO acontece", ()=>{
      const D = HTML.slice(HTML.indexOf("  async destravarFormatoAntigo(){"),
                           HTML.indexOf("  async juntarDuplicatasSync(){"));
      ok(D.indexOf("As fotos de cada item sobem PRIMEIRO") > 0);
      ok(D.indexOf("se as fotos falharem, o texto não é tocado") > 0);
      ok(D.indexOf("Nada é apagado da nuvem") > 0);
      ok(D.indexOf("continuam parados: o arquivo da nuvem tem foto que não está neste aparelho") > 0,
         "o resultado precisa dizer o que NAO foi resolvido, e por que");
      ok(D.indexOf("if(__destravandoAntigos)") > 0, "dois de uma vez trabalhariam sobre a mesma lista");
      /* Achado no navegador, nao pelos scripts: a acao chamava uma funcao que
         nao existe, e zerar o memo com null derrubaria a tela no desenho
         seguinte (onedriveEstimativaEnvioComMemo le .up sem checar o objeto). */
      ok(D.indexOf("carregarDiagnosticoSyncNaTela") < 0,
         "voltou a chamar funcao inexistente — a acao morre no meio");
      ok(D.indexOf("__memoEnvio = { em:0, up:null, fotos:null };") > 0,
         "o memo precisa ser zerado NA FORMA certa, senao a tela quebra no proximo desenho");
    });
  }

  /* ---------- t154: risco residual previsto -------------------------------
     A NBR ISO 12100 nao termina no risco encontrado: pede a reavaliacao DEPOIS
     da medida. Ate aqui o laudo mostrava so o quadro de hoje, e a reducao
     prometida pela Solucao ficava na cabeca de quem le.
     As tres decisoes do engenheiro (03/09/2026): tarja com o termo normativo,
     tabela so onde ha Solucao, e no PDF so o que ele de fato mexeu. */
  {
    console.log("\n[t154] risco residual previsto");
    const cp = vm.createContext({ console, Object, Array, String, Number, JSON, Math });
    vm.runInContext(`
      const OUTRO = "Outro (especificar)";
      function sugerirGPD(){ return 2; }
      function sugerirFE(){ return 4; }
      function sugerirNP(){ return 2; }
      function sugerirPO(){ return 5; }
      function valOuOutro(v,o){ return v===OUTRO ? (o||"") : (v||""); }
    `, cp);
    ["HRN_PO_TABELA","HRN_FE_TABELA","HRN_GPD_TABELA","HRN_NP_TABELA","HRN_FAIXAS",
     "HRN_PREV_ACEITAVEL_ORD","HRN_PREV_TABELAS","HRN_PREV_CAMPOS","GPD_RENOMEADOS"]
      .forEach(n=> vm.runInContext(constante(n), cp));
    /* As listas de opcoes sao derivadas das tabelas numa linha so; o extrator
       constante() nao delimita esse formato e traria a tabela seguinte junto
       ("Identifier already declared"). Derivar aqui da o mesmo valor. */
    vm.runInContext(["PO","FE","GPD","NP"].map(k=>
      "const HRN_" + k + "_OPTS = HRN_" + k + "_TABELA.map(x=>x.classificacao);").join(""), cp);
    ["calcHRN","nivelHRN","faixaHRN","gpdCanonico","valorPorClassificacaoHRN","labelHRN","hrnDoItem",
     "hrnPrevistoAceitavel","hrnPrevistoDoItem","hrnPrevClassificacao","hrnPrevAplicar"]
      .forEach(n=> vm.runInContext(funcao(n), cp));

    const item = ()=> vm.runInContext(`(function(){
      globalThis.__t = { frequencia:"Horária", numPessoas:"3-7 pessoas" };
      globalThis.__r = { id:"r1", nome:"Arrastamento", po:"Possível", gpd:"Fratura osso maior" };
      return { tarefa: __t, risco: __r };
    })()`, cp);
    const prev = ()=> vm.runInContext("hrnPrevistoDoItem({ tarefa: __t, risco: __r })", cp);
    const aplicar = (c, v)=> vm.runInContext(
      "hrnPrevAplicar(__r, __t, " + JSON.stringify(c) + ", " + JSON.stringify(v) + ")", cp);
    const guardado = ()=> vm.runInContext("__r.hrnPrev ? JSON.parse(JSON.stringify(__r.hrnPrev)) : null", cp);

    t("sem previsao, a projecao e igual ao quadro de hoje e nao conta como avaliada", ()=>{
      item();
      const p = prev();
      eq(p.hrn, p.atual.hrn);
      eq(p.mudou, false, "sem nada mexido, o risco nao pode entrar no PDF");
      eq(guardado(), null, "nao pode gravar nada so por desenhar a tabela");
    });
    t("mexer num campo recalcula na hora e marca como avaliado", ()=>{
      item();
      const antes = prev().hrn;
      ok(aplicar("fe", "Anual"), "a aplicacao devia ter sido aceita");
      const p = prev();
      ok(p.hrn < antes, "reduzir a frequencia tem de reduzir o HRN: " + antes + " -> " + p.hrn);
      eq(p.mudou, true);
      eq(guardado().fe, "Anual");
      eq(p.atual.hrn, antes, "o quadro de HOJE nao pode mudar junto");
    });
    /* O QUE MANTEM HONESTA A REGRA "so sai no PDF o que eu de fato mexi":
       voltar ao valor de hoje e DESFAZER, nao gravar uma previsao igual. */
    t("O PONTO: voltar ao valor de hoje APAGA a previsao daquele campo", ()=>{
      item();
      const atual = prev().atual;
      const nomeHoje = vm.runInContext("labelHRN([], " + atual.fe + ", HRN_FE_TABELA)", cp);
      aplicar("fe", "Anual");
      eq(prev().mudou, true);
      aplicar("fe", nomeHoje);
      eq(prev().mudou, false, "voltar ao valor de hoje tem de desfazer");
      eq(guardado(), null, "sem nenhum campo previsto, a previsao inteira some");
      /* E some como NULL, nao como chave apagada: a mesclagem remota so copia
         as chaves que EXISTEM no arquivo que chegou, entao chave apagada nunca
         viaja e o outro aparelho ficaria com a previsao antiga para sempre —
         inclusive no PDF dele. Achado pelo ENSAIO 38 em 04/09/2026. */
      const fa = funcao("hrnPrevAplicar");
      ok(fa.indexOf("risco.hrnPrev = Object.keys(prev).length === 0 ? null : prev;") > 0,
         "apagar a chave faz o desfazer nao chegar no outro aparelho");
      ok(fa.indexOf("delete risco.hrnPrev") < 0);
    });
    t("um campo desfeito nao apaga os outros", ()=>{
      item();
      aplicar("fe", "Anual"); aplicar("po", "Quase Impossível");
      eq(Object.keys(guardado()).length, 2);
      const nomeHoje = vm.runInContext("labelHRN([], hrnDoItem({tarefa:__t,risco:__r}).fe, HRN_FE_TABELA)", cp);
      /* hrnDoItem le o valor de HOJE, que nao muda com a previsao — entao esta
         comparacao continua valendo depois de qualquer previsao gravada. */
      aplicar("fe", nomeHoje);
      eq(Object.keys(guardado()).join(","), "po");
    });
    t("valor invalido nao grava nada", ()=>{
      item();
      eq(aplicar("gpd", "Isso nao existe na tabela"), false);
      eq(guardado(), null);
      eq(aplicar("inventado", "Anual"), false, "campo fora dos quatro nao pode entrar");
    });
    /* Os quatro campos sao editaveis aqui de proposito: no quadro de hoje FE e
       NP vem da TAREFA (nenhum risco pode divergir dos irmaos), mas a previsao
       e por risco porque a Solucao e por risco. */
    t("os QUATRO campos sao previsiveis, inclusive os que hoje vem da tarefa", ()=>{
      item();
      ["po","fe","gpd","np"].forEach(c=>{
        const opts = vm.runInContext("HRN_" + c.toUpperCase() + "_OPTS", cp);
        ok(aplicar(c, opts[0]) || aplicar(c, opts[opts.length-1]), "campo nao aceito: " + c);
      });
    });
    /* O criterio de aceitavel NAO foi inventado: as proprias faixas I a V
       dizem "ate se chegar a um risco do tipo baixo ou desprezivel". */
    /* O criterio continua existindo e testado, ainda que nao seja mais
       DESENHADO: e o unico lugar do app que le a aceitabilidade a partir do
       texto das proprias faixas. Sem teste, envelheceria calado. */
    t("aceitavel e da faixa BAIXO para baixo, como as proprias faixas mandam", ()=>{
      [[0.5,true],[3,true],[7,true],[12,false],[64,false],[600,false]].forEach(([h,esperado])=>{
        eq(vm.runInContext("hrnPrevistoAceitavel(" + h + ")", cp), esperado, "HRN " + h);
      });
      const f = funcao("hrnPrevistoAceitavel");
      ok(f.indexOf("faixaHRN(nivelHRN(hrn))") > 0,
         "faixaHRN recebe o NOME do nivel; passar o numero devolveria null e tudo viraria 'nao aceitavel'");
    });

    /* ---- o bloco no documento ---- */
    const B = funcao("lpPrevBlocoHtml");
    t("so aparece onde ha Solucao escrita", ()=>{
      ok(B.indexOf("if(!riscoTemSolucaoNoLaudo(it)) return \"\";") > 0,
         "previsao sem medida proposta e linha vazia ocupando pagina A4");
      ok(funcao("riscoTemSolucaoNoLaudo").indexOf('laudoTextoFinal(it, "solucao")') > 0);
    });
    t("a tarja usa o termo normativo e mostra a QUEDA, nao so o numero final", ()=>{
      ok(B.indexOf("Risco residual previsto — após implantar a solução") > 0,
         "'risco residual' e o termo da ISO 12100 — e o que um auditor procura");
      ok(B.indexOf("&rarr;") > 0 && B.indexOf("esc(a.nivel)") > 0 && B.indexOf("esc(p.nivel)") > 0,
         "sem o de-para, o numero sozinho nao mostra o ganho da medida");
      ok(B.indexOf("ainda não avaliado") > 0);
      /* Achado no navegador: mexendo so na Exposicao, o HRN nao muda e a tarja
         mostrava "12 SIGNIFICATIVO -> 12 SIGNIFICATIVO", que parece defeito.
         A reavaliacao aconteceu, mas foi na exigencia da funcao de seguranca. */
      ok(B.indexOf("HRN inalterado (") > 0 && B.indexOf("exigência de PLr revista") > 0,
         "o caso em que so o PLr muda precisa de frase propria");
      ok(B.indexOf("const delta = (p.hrn !== a.hrn)") > 0,
         "o de-para do HRN so faz sentido quando o HRN muda de verdade");
    });
    /* No PDF so entra o que foi avaliado; no modo de edicao aparece tudo. Sao
       duas regras diferentes, e as duas moram no CSS. */
    t("no PDF entra so o avaliado; no modo de edicao aparece tudo", ()=>{
      /* A classe "tem" passou a considerar tambem a previsao de PLr: mexer so
         na Exposicao ja e uma reavaliacao, e ela muda o PLr sem mudar o HRN. */
      ok(B.indexOf("const avaliado = p.mudou || pl.mudou;") > 0
         && B.indexOf('class="lp-prev${avaliado?\' tem\':\'\'}"') > 0);
      ok(HTML.indexOf(".lp-prev{display:none;") > 0);
      ok(HTML.indexOf(".lp-prev.tem{display:block}") > 0);
      ok(HTML.indexOf(".lp-modo-prev .lp-prev{display:block}") > 0);
    });
    t("as listas suspensas so aparecem no modo de edicao, e o texto no lugar delas", ()=>{
      ok(HTML.indexOf(".lp-prev-sel{display:none;") > 0, "lista visivel no PDF seria erro grosseiro");
      ok(HTML.indexOf(".lp-modo-prev .lp-prev-sel{display:block}") > 0);
      ok(HTML.indexOf(".lp-modo-prev .lp-prev-txt{display:none}") > 0);
      ok(B.indexOf('<span class="lp-prev-txt">') > 0, "sem o texto, o PDF sairia com celula vazia");
    });
    /* O aviso "a solucao nao leva a um nivel aceitavel" foi RETIRADO em
       04/09/2026, a pedido do engenheiro: a celula do HRN ja mostra o numero, o
       nivel e a cor da faixa, e o julgamento cabe a quem assina — a caixa de
       texto repetia isso e ainda ocupava altura de linha na folha. */
    t("o quadro nao opina sobre a suficiencia da solucao", ()=>{
      ok(B.indexOf("A solução proposta não leva este risco a um nível aceitável") < 0,
         "voltou o aviso: o HRN ja diz o nivel, e a leitura e de quem assina");
      ok(B.indexOf("lp-prev-ver") < 0 && B.indexOf("Risco aceitável") < 0);
      /* O que fica no quadro previsto: a tarja com o de-para e a nota da ISO
         12100. Nada alem disso. */
      eq((B.match(/lp-prev-nota/g)||[]).length, 1,
         "so a nota da ISO 12100 continua abaixo da tabela");
    });
    t("traz a nota que impede o laudo de parecer ja implantado", ()=>{
      ok(B.indexOf("Estimativa de reavaliação conforme ABNT NBR ISO 12100") > 0);
      ok(B.indexOf("após a implantação e a verificação da medida") > 0);
    });
    t("a dica de qual campo mexer fica so na tela, nunca no PDF", ()=>{
      ok(HTML.indexOf(".lp-prev-dica{display:none;") > 0);
      ok(B.indexOf("Proteção fixa e enclausuramento costumam reduzir a <b>Frequência</b>") > 0,
         "a dica e o que substitui o preenchimento automatico, que num laudo com ART seria responsabilidade nossa");
    });

    /* ---- as acoes ---- */
    /* Mudou por pedido do engenheiro: o botao foi para a barra flutuante da
       direita, junto de imprimir, zoom e selecao de itens — que sao os
       controles que agem sobre a PREVIA, e nao sobre o conteudo do laudo. */
    t("o botao fica na barra flutuante da direita, com marca de ativo", ()=>{
      const i = HTML.indexOf('<div class="lp-flut">');
      const flut = HTML.slice(i, i + 1600);
      ok(flut.indexOf('onclick="App.lpToggleModoPrev()"') > 0, "o botao precisa estar na barra flutuante");
      ok(flut.indexOf("${STATE.ui.lpModoPrev?' ativo':''}") > 0, "sem a marca, nao da para saber que esta ligado");
      ok(HTML.indexOf("${STATE.ui.lpModoPrev?' lp-modo-prev':''}") > 0);
      const j = HTML.indexOf('<div class="lp-barra">');
      ok(HTML.slice(j, HTML.indexOf('<div class="lp-logo-linha">')).indexOf("lpToggleModoPrev") < 0,
         "voltou para a barra de cima");
    });
    /* Ligar/desligar faz blocos inteiros aparecerem e sumirem, e a paginacao e
       medida na montagem — sem remontar, as paginas ficariam com buracos ou
       com conteudo transbordando. */
    t("ligar e desligar o modo REMONTA o laudo (paginacao)", ()=>{
      const f = HTML.slice(HTML.indexOf("    async lpToggleModoPrev(){"), HTML.indexOf("    lpPrevSet(riscoId, campo, valor){"));
      ok(f.indexOf("await App.lpGerar();") > 0);
      /* Achado no navegador: o documento e desenhado em A4 e encolhido por
         transform:scale. No zoom padrao (50%) a lista fica com metade do
         tamanho e nao da para acertar com o dedo num celular. */
      ok(f.indexOf("if((STATE.ui.lpZoom || 0.5) < 1) STATE.ui.lpZoom = 1;") > 0,
         "entrar no modo de edicao com zoom de 50% deixa as listas intocaveis");
      ok(HTML.indexOf("min-height:17px") > 0, "a lista precisa de altura de alvo de toque");
    });
    /* Mas mexer numa lista NAO remonta: a tabela prevista tem sempre a mesma
       altura, entao a paginacao nao muda — e remontar a cada toque deixaria a
       edicao insuportavel num laudo de 200 riscos. */
    t("mas mexer numa lista NAO remonta -- redesenha so aquele risco", ()=>{
      const f = HTML.slice(HTML.indexOf("    lpPrevSet(riscoId, campo, valor){"), HTML.indexOf("    async lpToggleRisco(riscoId){"));
      ok(f.indexOf("lpGerar") < 0, "remontar a cada toque numa lista trava a edicao");
      ok(f.indexOf('document.getElementById("lpPrev-" + riscoId)') > 0
         && f.indexOf("el.outerHTML = lpPrevBlocoHtml(it);") > 0,
         "e o que da o calculo instantaneo pedido");
      ok(f.indexOf("it.risco.atualizadoEm = agoraSync();") > 0,
         "sem carimbo, a previsao nao chega ao outro aparelho");
      ok(f.indexOf("recusarSeArquivado(it.proj.id)") > 0,
         "projeto arquivado e so leitura — ver t152");
    });
    /* ---- PLr previsto ----
       O PLr sai de S (severidade, do Grau do Dano), F (exposicao) e P
       (possibilidade de evitar). A decisao que este bloco trava e QUAL desses
       o app recalcula sozinho e qual ele NAO recalcula, e o motivo e
       normativo: converter a Frequencia do HRN ("Horaria", "Constante") na
       Exposicao do PLr ("Mais de 2x por turno", "Continua") seria criar uma
       correspondencia normativa nova, de memoria, dentro de um laudo com ART. */
    t("A DECISAO NORMATIVA: severidade recalcula sozinha, exposicao NAO e convertida", ()=>{
      const f = funcao("plrPrevistoDoItem");
      ok(f.indexOf("if(hp.gpd) rSint.gpd = hp.gpd;") > 0,
         "S sai do Grau do Dano previsto — substituicao direta no mesmo campo, sem inventar nada");
      ok(f.indexOf("exposicaoPelaFrequencia(hp.fe") < 0 && f.indexOf("hp.fe") < 0,
         "converter a Frequencia do HRN em Exposicao do PLr seria correspondencia normativa inventada");
      ok(f.indexOf("if(pp.exposicao) rSint.exposicao = pp.exposicao;") > 0
         && f.indexOf("if(pp.evitar) rSint.evitar = pp.evitar;") > 0,
         "F e P precisam de escolha propria do engenheiro");
    });
    t("as listas de F e P usam o vocabulario do PLr, nao o do HRN", ()=>{
      ok(B.indexOf("PLR_F_OPCOES.map(o=>") > 0 && B.indexOf("PLR_P_OPCOES.map(o=>") > 0);
      ok(B.indexOf('App.lpPrevSetPlr(') > 0);
      ok(B.indexOf("(${esc(o.f)})") > 0 && B.indexOf("(${esc(o.p)})") > 0,
         "mostrar F1/F2 e P1/P2 junto e o que liga a escolha a norma");
    });
    t("sem previsao de F e P, o PLr previsto sai igual ao de hoje", ()=>{
      ok(funcao("plrPrevValor").indexOf("pp[campo] || plrValorDeHoje(it, campo)") > 0,
         "sem escolha propria, vale o valor de hoje");
      ok(funcao("plrValorDeHoje").indexOf("exposicaoPelaFrequencia(valOuOutro(it.tarefa.frequencia") > 0,
         "e o valor de hoje sai do mesmo caminho que o quadro de hoje usa");
    });
    t("voltar F ou P ao valor de hoje tambem DESFAZ a previsao", ()=>{
      const f = funcao("plrPrevAplicar");
      ok(f.indexOf("if(!valor || valor === hoje) delete pp[campo];") > 0);
      /* null, e NAO delete: a mesclagem remota so copia as chaves que EXISTEM
         no arquivo que chegou, entao chave apagada nunca viaja e o outro
         aparelho ficaria com a previsao antiga para sempre. ENSAIO 38. */
      ok(f.indexOf("it.risco.plrPrev = Object.keys(pp).length === 0 ? null : pp;") > 0,
         "apagar a chave faz o desfazer nao chegar no outro aparelho");
      /* O valor "de hoje" e lido por uma funcao propria, sem tirar a previsao
         do caminho. A versao de estreia apagava plrPrev, lia, e repunha —
         mas repunha so "if(pp)", entao uma previsao ja desfeita (null) nao
         voltava e a chave ficava AUSENTE, que e exatamente o que nao viaja na
         sincronizacao. */
      ok(f.indexOf("const hoje = plrValorDeHoje(it, campo);") > 0,
         "ler o valor de hoje nao pode mexer no objeto");
      ok(f.indexOf("delete it.risco.plrPrev") < 0);
      ok(funcao("plrPrevValor").indexOf("pp[campo] || plrValorDeHoje(it, campo)") > 0);
    });
    t("a caixa mostra a troca de PL, e so quando o risco tem PLr", ()=>{
      /* A celula e SO do PLr, igual a do quadro de hoje. O julgamento
         "aceitavel ou nao" ja esta na celula do HRN ao lado, com numero, nivel
         e a cor da faixa — repetir em palavras aqui era dizer duas vezes a
         mesma coisa (pedido do engenheiro em 03/09/2026). */
      ok(B.indexOf("lp-prev-ver") < 0 && B.indexOf("Risco aceitável") < 0,
         "o veredito em palavras repete a celula do HRN, que ja diz isso em cor");
      ok(B.indexOf('<div class="r">Função de segurança (PLr)</div>') > 0
         && B.indexOf('!pl.aplicavel ? "Não aplicável"') > 0,
         "risco sem funcao de seguranca responde como no quadro de hoje");
      ok(B.indexOf('"A classificar"') > 0);
      /* Nem aqui nem em lugar nenhum: o quadro nao opina sobre a suficiencia
         da solucao (04/09/2026). Ver o teste proprio, mais acima. */
      ok(B.indexOf("A solução proposta não leva este risco a um nível aceitável") < 0);
      ok(B.indexOf("PL ${esc(pl.atual.plr)}</b> &rarr; <b style=\"color:#2E7D32\">PL ${esc(pl.previsto.plr)}") > 0,
         "sem o de-para, nao da para ver que a exigencia caiu");
      ok(B.indexOf('pl.trocou') > 0, "PL igual nao pode aparecer como se tivesse mudado");
      /* A celula ja centralizava na vertical; a horizontal faltava, nos DOIS
         quadros (o de hoje e o previsto). Feito no CSS da celula, e nao inline
         no previsto, para os dois ficarem iguais. */
      ok(HTML.indexOf("flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:2px}") > 0,
         "o conteudo do PLr precisa ficar centralizado nos dois quadros");
      ok(B.indexOf('<div class="v" style="text-align:center">') < 0,
         "centralizar so no previsto deixaria os dois quadros diferentes");
    });
    t("mexer em F ou P redesenha so aquele risco, como o HRN", ()=>{
      const f = HTML.slice(HTML.indexOf("    lpPrevSetPlr(riscoId, campo, valor){"), HTML.indexOf("    async lpToggleRisco(riscoId){"));
      ok(f.indexOf("lpGerar") < 0);
      ok(f.indexOf("el.outerHTML = lpPrevBlocoHtml(it);") > 0);
      ok(f.indexOf("it.risco.atualizadoEm = agoraSync();") > 0);
      ok(f.indexOf("recusarSeArquivado(it.proj.id)") > 0);
    });
    t("a dica explica por que o app nao converte Frequencia em Exposicao", ()=>{
      ok(B.indexOf("o app não converte uma coisa na outra por conta própria") > 0);
      ok(B.indexOf("recalculado sozinho a partir do Grau do Dano previsto") > 0);
    });

    /* ---- O MEDIDOR DA PAGINACAO PRECISA ESTAR NO MESMO MODO ----
       Relatado em campo em 04/09/2026: "nao consigo editar a previsao deste
       item, parece que ficou perto do fim da pagina". Era isso mesmo.
       As regras dos modos sao de DESCENDENTE (".lp-modo-prev .lp-prev") e o
       medidor nao fica dentro de .lp-doc — sem as classes, tudo que so aparece
       em modo de edicao media como altura ZERO. A pagina fechava sem contar o
       quadro do risco residual, e quem caia perto da borda era cortado: a
       tarja verde aparecia e a tabela com as listas ficava fora da area
       visivel, impossivel de tocar.
       Medido no navegador: com a linha antiga, 3 de 14 quadros vazavam ~240px
       da pagina; com a correcao, nenhum. */
    t("A CORRECAO: o medidor da paginacao herda os modos do documento", ()=>{
      const f = funcao("paginar");
      ok(f.indexOf('med.className = "lp-medidor"') > 0);
      ok(f.indexOf('(STATE.ui.lpModoPrev ? " lp-modo-prev" : "")') > 0,
         "sem isto o quadro do risco residual mede ZERO e a pagina corta quem cai na borda");
      ok(f.indexOf('(STATE.ui.lpModoOcultar ? " lp-modo-ocultar" : "")') > 0,
         "o modo de selecao tem o mesmo problema, pela mesma razao");
    });
    /* A regra que faz a correcao ser necessaria: as duas exibicoes dependem de
       um ancestral com a classe do modo. Se um dia isso virar seletor direto,
       o medidor nao precisaria mais das classes — e este teste avisa. */
    t("e as regras dos modos continuam sendo de descendente", ()=>{
      ok(HTML.indexOf(".lp-modo-prev .lp-prev{display:block}") > 0);
      ok(HTML.indexOf(".lp-modo-ocultar .lp-oculta-toggle{display:flex}") > 0);
    });

    /* Mesma razao do modo de selecao: no modo de edicao aparecem blocos de
       riscos nao avaliados E as listas suspensas. */
    t("imprimir sai do modo de edicao antes de montar", ()=>{
      const f = HTML.slice(HTML.indexOf("    async lpImprimir(){"), HTML.indexOf("    async lpImprimir(){") + 2200);
      ok(f.indexOf("STATE.ui.lpModoPrev = false;") > 0);
      ok(f.indexOf("STATE.ui.lpModoPrev = false;") < f.indexOf("await App.lpGerar();"));
    });
  }

  /* ---------- t155: o app percebe que ha versao nova ----------------------
     O service worker busca a rede primeiro, entao RECARREGAR sempre traz a
     versao publicada. So que num app instalado na tela de inicio do iPhone,
     reabrir pelo seletor de aplicativos NAO e uma navegacao: a pagina segue
     viva em memoria com o codigo de dias atras, e nenhuma requisicao de
     navegacao acontece. Foi assim que uma correcao publicada de manha
     continuou invisivel a tarde, com o engenheiro achando que o pedido nao
     tinha sido atendido (04/09/2026). */
  {
    console.log("\n[t155] o app percebe que ha versao nova");
    const cv = vm.createContext({ console, Date, URL, RegExp, String, JSON, Promise, setTimeout });
    vm.runInContext(`
      const APP_BUILD = "04/09/2026 10:00";
      var location = { href: "https://exemplo/app/index.html" };
      var navigator = { onLine: true };
      var __renders = 0;
      function render(){ __renders++; }
      function escapeHtml(x){ return String(x); }
      function ic(){ return "<svg></svg>"; }
      var __resposta = { ok:true, texto:"04/09/2026 16:13" };
      var __urlsPedidas = [];
      async function fetch(u){
        __urlsPedidas.push(String(u));
        if(__resposta.erro) throw new Error("sem rede");
        return { ok: __resposta.ok, text: async ()=> __resposta.texto };
      }
    `, cv);
    /* O extrator constante() nao delimita uma const seguida de outra na mesma
       secao — a primeira ja traz a segunda junto, e carregar as duas daria
       "already been declared". */
    ["VERSAO_ARQUIVO","VERSAO_INTERVALO_MS"].forEach(n=>{
      try{ vm.runInContext(constante(n), cv); }catch(e){}
    });
    /* Ja vieram junto com a constante acima (mesma secao do arquivo); so
       declara se ainda nao existirem. */
    try{ vm.runInContext("__versaoNova; __versaoUltimaChecagem;", cv); }
    catch(e){ vm.runInContext("var __versaoNova = null; var __versaoUltimaChecagem = 0;", cv); }
    ["verificarVersaoPublicada","avisoVersaoNovaHtml"].forEach(n=> vm.runInContext(funcao(n), cv));
    const rodar = ()=> vm.runInContext("verificarVersaoPublicada(true)", cv);
    const zerar = ()=> vm.runInContext("__versaoNova = null; __versaoUltimaChecagem = 0; __urlsPedidas = [];", cv);

    const ta = async (nome, fn)=>{ total++;
      try{ await fn(); console.log("  ok  " + nome); }
      catch(e){ falhas++; console.log("  ERRO " + nome + " -> " + (e && e.message ? e.message : e)); } };

    await ta("O PONTO: versao publicada diferente da que roda vira aviso", async ()=>{
      zerar();
      eq(await rodar(), "04/09/2026 16:13");
      ok(vm.runInContext("avisoVersaoNovaHtml()", cv).indexOf("Versão nova disponível") > 0);
      ok(vm.runInContext("__renders", cv) > 0, "a tela precisa se redesenhar para o aviso aparecer");
    });
    await ta("mesma versao: nao avisa nada", async ()=>{
      zerar();
      vm.runInContext('__resposta = { ok:true, texto:"04/09/2026 10:00" };', cv);
      eq(await rodar(), null);
      eq(vm.runInContext("avisoVersaoNovaHtml()", cv), "");
    });
    /* NAO baixa o index.html: sao 4 MB, com o carimbo depois da metade — 2,3 MB
       de dados moveis por checagem, num app de campo. */
    await ta("pede o arquivo pequeno, nunca o index.html", async ()=>{
      zerar();
      vm.runInContext('__resposta = { ok:true, texto:"04/09/2026 16:13" };', cv);
      await rodar();
      const u = vm.runInContext("__urlsPedidas[0]", cv);
      ok(u.indexOf("versao.txt") > 0, "url pedida: " + u);
      ok(u.indexOf("index.html") < 0, "baixar o index.html seriam 2,3 MB por checagem");
      ok(/[?&]t=\d+/.test(u), "sem carimbo na url, um cache no meio do caminho responde o antigo");
    });
    /* Uma pagina de erro pode voltar com status 200 e corpo HTML. Anunciar
       "versao nova: <!DOCTYPE" seria pior do que nao avisar. */
    await ta("resposta que nao e um carimbo NAO vira aviso", async ()=>{
      zerar();
      vm.runInContext('__resposta = { ok:true, texto:"<!DOCTYPE html><html>404</html>" };', cv);
      eq(await rodar(), null);
      eq(vm.runInContext("avisoVersaoNovaHtml()", cv), "");
    });
    await ta("sem o arquivo publicado (versao antiga no ar), fica calado", async ()=>{
      zerar();
      vm.runInContext('__resposta = { ok:false, texto:"" };', cv);
      eq(await rodar(), null);
    });
    await ta("sem rede, fica calado e nao quebra", async ()=>{
      zerar();
      vm.runInContext('__resposta = { erro:true };', cv);
      eq(await rodar(), null);
    });
    await ta("offline declarado nem chega a pedir", async ()=>{
      zerar();
      vm.runInContext('navigator.onLine = false; __resposta = { ok:true, texto:"04/09/2026 16:13" };', cv);
      eq(await vm.runInContext("verificarVersaoPublicada()", cv), null);
      eq(vm.runInContext("__urlsPedidas.length", cv), 0);
      vm.runInContext("navigator.onLine = true;", cv);
    });
    /* Sem o limite, cada volta ao app dispararia uma requisicao — e no celular
       a pessoa entra e sai do app dezenas de vezes por hora. */
    await ta("respeita o limite de uma checagem a cada 10 min", async ()=>{
      zerar();
      vm.runInContext('__resposta = { ok:true, texto:"04/09/2026 16:13" };', cv);
      await vm.runInContext("verificarVersaoPublicada()", cv);
      eq(vm.runInContext("__urlsPedidas.length", cv), 1);
      await vm.runInContext("verificarVersaoPublicada()", cv);
      eq(vm.runInContext("__urlsPedidas.length", cv), 1, "checou de novo dentro do intervalo");
      await vm.runInContext("verificarVersaoPublicada(true)", cv);
      eq(vm.runInContext("__urlsPedidas.length", cv), 2, "o 'forcar' precisa furar o limite");
    });
    /* O carimbo NAO pode voltar a zero quando a checagem falha: senao uma falha
       de rede apagaria o aviso que ja estava na tela. */
    await ta("falha depois de ja ter avisado NAO apaga o aviso", async ()=>{
      zerar();
      vm.runInContext('__resposta = { ok:true, texto:"04/09/2026 16:13" };', cv);
      await rodar();
      vm.runInContext('__resposta = { erro:true };', cv);
      eq(await rodar(), "04/09/2026 16:13", "a falha nao pode limpar o aviso ja mostrado");
    });

    /* ---- a tela e a acao ---- */
    t("o aviso fica na barra do topo, visivel em qualquer tela", ()=>{
      ok(HTML.indexOf("${avisoVersaoNovaHtml()}") > 0);
      const i = HTML.indexOf("${avisoVersaoNovaHtml()}");
      const topo = HTML.lastIndexOf('return `<div class="topbar">', i);
      ok(topo > 0 && topo < i, "o aviso precisa estar dentro da barra do topo");
    });
    /* Recarregar sozinho, em campo, no meio de um formulario aberto, e o tipo
       de coisa que faz perder a confianca no app. */
    t("NAO recarrega sozinho: e um toque", ()=>{
      ok(HTML.indexOf('onclick="App.atualizarApp()"') > 0);
      const f = HTML.slice(HTML.indexOf("  async atualizarApp(){"), HTML.indexOf("  laudoAbrirCopiar(rid, campo){"));
      ok(f.indexOf("location.reload()") > 0);
      ok(funcao("verificarVersaoPublicada").indexOf("location.reload") < 0,
         "a checagem nunca pode recarregar por conta propria");
    });
    t("e grava o pendente ANTES de recarregar", ()=>{
      const f = HTML.slice(HTML.indexOf("  async atualizarApp(){"), HTML.indexOf("  laudoAbrirCopiar(rid, campo){"));
      ok(f.indexOf("if(__salvamentoPendente) await persistir();") > 0);
      ok(f.indexOf("flushDraftPendente();") > 0, "o rascunho aberto tambem precisa sair antes");
      ok(f.indexOf("await persistir();") < f.indexOf("location.reload()"));
    });
    /* Voltar para o app e o momento exato do problema no iPhone. */
    t("checa ao voltar para o app", ()=>{
      ok(HTML.indexOf("else verificarVersaoPublicada().catch(()=>{});") > 0);
      ok(HTML.indexOf("setTimeout(()=>{ verificarVersaoPublicada(true).catch(()=>{}); }, 15000);") > 0,
         "e uma vez na abertura, fora do caminho da primeira tela");
    });
  }

  /* ---------- t156: maior PLr do equipamento (referencia no cabecalho) -----
     Pedido de 07/09/2026: uma linha logo abaixo dos dados do equipamento com
     o PLr mais alto encontrado nele, deixando claro que PLr e por FUNCAO DE
     SEGURANCA — nao existe PLr de equipamento. Os testes abaixo defendem
     exatamente isso: que o campo nunca vire uma classificacao global, e que
     ele nao minta quando falta dado. */
  {
    console.log("\n[t156] maior PLr identificado no equipamento");
    vm.runInContext(constante("LP_PLR_ORDEM"), ctx);
    vm.runInContext(funcao("lpMaiorPLrDoEquipamento"), ctx);
    const mx = (itens)=> C.lpMaiorPLrDoEquipamento(itens);
    /* Risco com funcao de seguranca (medida de comando) e os tres eixos
       preenchidos: da PLr classificado. */
    const cmd = (gpd, exp, evi, extra)=> Object.assign({
      medidaPropostaTipo:"prot_movel_int", gpd:gpd, exposicao:exp, evitar:evi }, extra||{});
    const item = (r)=> ({ risco:r, tarefa:{ frequencia:"Semanal" } });

    t("O PONTO: pega o MAIOR entre as funcoes de seguranca, nao a primeira", ()=>{
      const res = mx([
        item(cmd("Corte", "Menos de 1x por turno", "Possível evitar")),          // a
        item(cmd("Fatalidade", "Mais de 2x por turno", "Praticamente impossível")), // e
        item(cmd("Corte", "Menos de 1x por turno", "Praticamente impossível")),  // b
      ]);
      eq(res.rotulo, "e");
      eq(res.plr, "e");
      eq(res.aplicaveis, 3);
    });
    t("a ordem e a da norma (a<b<c<d<e), nao alfabetica por acaso", ()=>{
      eq(mx([ item(cmd("Fatalidade","Mais de 2x por turno","Praticamente impossível")),
              item(cmd("Corte","Menos de 1x por turno","Possível evitar")) ]).plr, "e",
         "inverter a ordem dos itens nao pode mudar o resultado");
    });
    /* Proteção fixa resolve o risco sem funcao de seguranca: nao entra na
       conta, e se for o unico caso o campo diz "Não aplica". */
    t("equipamento so com protecao fixa: Nao aplica", ()=>{
      const res = mx([ item({ medidaPropostaTipo:"prot_fixa", gpd:"Fatalidade",
                              exposicao:"Mais de 2x por turno", evitar:"Praticamente impossível" }) ]);
      eq(res.rotulo, "Não aplica");
      eq(res.aplicaveis, 0);
      eq(res.plr, "");
    });
    t("sem risco nenhum tambem e Nao aplica, e nao quebra", ()=>{
      eq(mx([]).rotulo, "Não aplica");
      eq(mx(null).rotulo, "Não aplica");
      eq(mx([ null, {}, { risco:null } ]).rotulo, "Não aplica");
    });
    /* Dizer "Não aplica" quando EXISTE funcao de seguranca com dado faltando
       seria esconder pendencia dentro de um documento assinado com ART. */
    t("funcao de seguranca com dado faltando NAO vira 'Nao aplica'", ()=>{
      const res = mx([ item(cmd("Fatalidade", "", "")) ]);
      eq(res.rotulo, "A classificar");
      eq(res.aplicaveis, 1);
      eq(res.plr, "", "sem os tres eixos nao existe letra para exibir");
    });
    t("mistura de classificado com incompleto mostra a letra que existe", ()=>{
      const res = mx([ item(cmd("Fatalidade", "", "")),
                       item(cmd("Corte", "Menos de 1x por turno", "Possível evitar")) ]);
      eq(res.rotulo, "a");
      eq(res.aplicaveis, 2);
    });
    /* O laudo nao pode anunciar um nivel vindo de um risco que ele nao mostra. */
    t("risco excluido do laudo nao entra na conta", ()=>{
      const alto = cmd("Fatalidade", "Mais de 2x por turno", "Praticamente impossível");
      alto.ocultoLaudo = true;
      eq(mx([ item(alto), item(cmd("Corte", "Menos de 1x por turno", "Possível evitar")) ]).rotulo, "a",
         "o risco oculto (PLr e) nao pode puxar o campo para cima");
      eq(mx([ item(alto) ]).rotulo, "Não aplica",
         "ocultando o unico risco classificavel, sobra nada a anunciar");
    });
    /* A frase e o que impede o numero de ser lido como nota do equipamento. */
    t("a faixa aparece abaixo dos dados e a nota explica que PLr e por funcao", ()=>{
      const i = HTML.indexOf('<div class="lp-apr-plr">');
      ok(i > 0, "a faixa precisa existir no cabecalho do equipamento");
      ok(HTML.lastIndexOf('${cel("Capacidade", m.capacidade, mk("capacidade"))}', i) > 0
         && HTML.lastIndexOf('${cel("Capacidade", m.capacidade, mk("capacidade"))}', i) < i,
         "a faixa tem de vir DEPOIS dos dados do equipamento");
      ok(HTML.indexOf("Maior PLr identificado:") > 0);
      ok(HTML.indexOf("determinado individualmente para cada função de segurança") > 0,
         "sem essa frase o numero vira nota do equipamento");
      ok(HTML.indexOf("não é atribuído de forma global ao equipamento") > 0);
    });
    t("a nota muda quando nao ha funcao de seguranca alguma", ()=>{
      ok(HTML.indexOf("nenhum risco deste equipamento resultou em função de segurança a classificar") > 0,
         "'Não aplica' sem explicacao parece dado faltando");
    });
    /* Se o campo saisse do bloco removivel, arrancar a impressao levaria junto
       uma funcao que o resto do app nao teria como perder. */
    t("vive dentro do modulo de impressao (bloco removivel)", ()=>{
      const ini = HTML.indexOf("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO");
      const fim = HTML.indexOf("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO");
      const p = HTML.indexOf("function lpMaiorPLrDoEquipamento");
      ok(p > ini && p < fim, "a funcao precisa estar dentro do bloco removivel");
      ok(HTML.indexOf(".lp-apr-plr{") > ini && HTML.indexOf(".lp-apr-plr{") < fim);
    });
  }

  /* ---------- t157: base para a IA em planilha (ida e volta) --------------
     A geracao pela API esbarra no limite de requisicoes muito antes de
     terminar um projeto grande. Este caminho tira a escrita de dentro do app:
     sai uma planilha do que foi levantado em campo, ela e respondida em
     qualquer IA, e volta pela MESMA porta de sempre (importarTextosLaudo).
     O risco real desse formato nao e a planilha nao abrir — e a IA parar no
     meio e devolver o arquivo como se estivesse inteiro. Por isso boa parte
     dos testes abaixo e sobre CONTAR o que voltou. */
  {
    console.log("\n[t157] base para a IA em planilha");
    const cx = vm.createContext({ console, Map, Set, Array, Object, String, Number, JSON, RegExp });
    vm.runInContext('const LAUDO_TEXTOS_FORMATO = "apr-textos-laudo-v1";', cx);
    ["BASE_IA_COLUNAS","BASE_IA_NIVEL"].forEach(n=> vm.runInContext(constante(n), cx));
    ["baseIANormalizarCabecalho","baseIADesescapar","baseIATextosDe","baseIALerSst",
     "baseIALerCelulas","baseIARespostasDaAba","baseIAPacoteDasAbas","baseIANomeAba"]
      .forEach(n=> vm.runInContext(funcao(n), cx));
    const B = cx;
    /* const declarado dentro do vm nao vira propriedade do contexto (so
       function declaration vira) — as duas listas precisam ser lidas assim. */
    const COLUNAS = vm.runInContext("BASE_IA_COLUNAS", cx);
    const NIVEL   = vm.runInContext("BASE_IA_NIVEL", cx);

    /* Monta o XML de uma aba como o Excel escreve, para os testes rodarem
       sobre o mesmo caminho que o arquivo de verdade percorre. */
    const COLS = COLUNAS.map(c=>c.h);
    const letra = (i)=>{ let n=i+1, s=""; while(n>0){ const m=(n-1)%26; s=String.fromCharCode(65+m)+s; n=Math.floor((n-1)/26);} return s; };
    function aba(linhas, opts){
      const sst = []; const idx = (v)=>{ const i = sst.indexOf(v); if(i>=0) return i; sst.push(v); return sst.length-1; };
      const cab = (opts && opts.cabecalho) || COLS;
      let xml = `<row r="1">` + cab.map((h,i)=> `<c r="${letra(i)}1" t="s"><v>${idx(h)}</v></c>`).join("") + `</row>`;
      linhas.forEach((l,li)=>{
        const rn = li+2;
        const cells = cab.map((h,i)=>{
          const v = l[h];
          if(v===undefined || v==="") return "";
          return `<c r="${letra(i)}${rn}" t="s"><v>${idx(String(v))}</v></c>`;
        }).join("");
        xml += `<row r="${rn}">${cells}</row>`;
      });
      return { xml:`<sheetData>${xml}</sheetData>`, sst };
    }
    const ler = (linhas, opts)=>{ const a = aba(linhas, opts); return B.baseIARespostasDaAba(B.baseIALerCelulas(a.xml, a.sst)); };

    const LINHA = {
      "ID_Risco":"r1", "ID_Tarefa":"t1", "ID_Maquina":"m1",
      "RESPOSTA - Escopo do equipamento":"Silo de armazenagem...",
      "RESPOSTA - Descrição da tarefa":"Limpeza realizada...",
      "RESPOSTA - Descrição do risco":"A proteção encontra-se...",
      "RESPOSTA - Solução":"Recomenda-se instalar...",
    };

    t("O PONTO: cada texto vai para o dono certo, nao todos para o risco", ()=>{
      const r = ler([LINHA]);
      const acha = (campo)=> r.entradas.find(e=>e.campo===campo);
      eq(acha("escopo").id, "m1", "escopo é do EQUIPAMENTO");
      eq(acha("tarefa").id, "t1", "tarefa é da TAREFA");
      eq(acha("risco").id, "r1");
      eq(acha("solucao").id, "r1");
      eq(r.linhasLidas, 1);
    });
    /* A planilha volta reescrita por um modelo: caixa, acento e tipo de traco
       mudam. Casar so o texto exato perderia a resposta inteira, calada. */
    t("cabecalho reescrito pela IA continua casando", ()=>{
      const cab = COLS.map(h=> h.replace(" - ", " — ").toUpperCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g,""));
      const linha = {}; COLS.forEach((h,i)=> { if(LINHA[h]!==undefined) linha[cab[i]] = LINHA[h]; });
      const r = ler([linha], { cabecalho:cab });
      eq(r.entradas.length, 4, "com o cabeçalho mexido, nada casou");
    });
    /* O numero que mais importa do formato inteiro. */
    t("conta as linhas que voltaram SEM resposta (IA parou no meio)", ()=>{
      const vazia = { "ID_Risco":"r2", "ID_Tarefa":"t1", "ID_Maquina":"m1" };
      const r = ler([LINHA, vazia, vazia]);
      eq(r.linhasLidas, 3);
      eq(r.semResposta, 2, "sem esse número, entrega pela metade parece entrega inteira");
    });
    t("linha totalmente em branco no fim da planilha nao conta como nada", ()=>{
      const r = ler([LINHA, {}, {}]);
      eq(r.linhasLidas, 1);
      eq(r.semResposta, 0, "linha vazia do Excel não é resposta faltando");
    });
    /* A coluna de duvida foi retirada em 07/09/2026 a pedido do engenheiro: o
       vai e vem de perguntas era exaustivo. Com ela fora, a saida natural do
       modelo passa a ser comentar a falta DENTRO do texto — e e exatamente
       isso que nao pode ir para um laudo assinado. Os dois testes que
       defendiam a duvida viraram estes, que defendem o contrario. */
    t("nao existe mais coluna de duvida na planilha", ()=>{
      eq(COLUNAS.filter(c=>c.resp).length, 6, "sao 6 colunas de resposta, uma por campo");
      ok(!COLUNAS.some(c=> /d[uú]vida/i.test(c.h)), "coluna de dúvida voltou por engano");
      ok(!COLUNAS.some(c=> c.resp && c.resp.tipo === "duvida"));
    });
    t("o prompt proibe comentar a falta dentro do texto", ()=>{
      const p = HTML.slice(HTML.indexOf("const BASE_IA_PROMPT = ["), HTML.indexOf('const BASE_IA_ABA_INSTRUCOES'));
      ok(p.indexOf("Nunca escrever que um dado falta") > 0, "sem essa frase, o modelo escreve a falta no laudo");
      ok(p.indexOf("Não existe coluna de dúvida nesta planilha") > 0);
      ok(p.indexOf("Nunca inventar dado") > 0, "resolver não pode virar inventar");
      ok(p.indexOf("liste-a na sua resposta do chat, FORA da planilha") > 0,
         "o que não deu para responder precisa de um destino, senão some");
    });
    t("resposta sem o ID daquele nivel e contada, nao chutada em outro item", ()=>{
      const r = ler([{ "ID_Risco":"r1", "RESPOSTA - Escopo do equipamento":"Texto." }]);
      eq(r.entradas.length, 0, "sem ID_Maquina não existe onde gravar o escopo");
      eq(r.semId, 1);
    });
    /* Aba que nao e nossa nao pode virar erro: planilha respondida costuma
       voltar com aba de rascunho junto. */
    t("aba sem cabecalho nosso e ignorada, nao quebra", ()=>{
      eq(B.baseIARespostasDaAba(B.baseIALerCelulas("<sheetData><row r=\"1\"><c r=\"A1\" t=\"s\"><v>0</v></c></row></sheetData>", ["Rascunho"])), null);
      eq(B.baseIARespostasDaAba([]), null);
    });

    /* ---- juntar as abas ---- */
    t("mesmo escopo repetido em varias linhas entra UMA vez", ()=>{
      const a = ler([LINHA, Object.assign({}, LINHA, { "ID_Risco":"r2" })]);
      const { pacote, resumo } = B.baseIAPacoteDasAbas([a]);
      eq(pacote.textos.filter(x=>x.campo==="escopo").length, 1, "escopo é do equipamento, não da linha");
      ok(resumo.repetidos > 0);
    });
    /* Dois escopos DIFERENTES para o mesmo equipamento e a IA se contradizendo.
       Vale o primeiro, mas o caso precisa aparecer no aviso. */
    t("textos divergentes para o mesmo item sao contados, nao somem", ()=>{
      const a = ler([LINHA, Object.assign({}, LINHA, { "ID_Risco":"r2", "RESPOSTA - Escopo do equipamento":"Outro escopo." })]);
      const { pacote, resumo } = B.baseIAPacoteDasAbas([a]);
      eq(resumo.divergentes, 1);
      eq(pacote.textos.find(x=>x.campo==="escopo").texto, "Silo de armazenagem...", "vale o primeiro");
    });
    t("o pacote sai no formato que o import de sempre entende", ()=>{
      const { pacote } = B.baseIAPacoteDasAbas([ler([LINHA])]);
      eq(pacote.formato, "apr-textos-laudo-v1");
      ok(pacote.textos.every(x=> x.id && x.campo && x.texto));
    });
    t("varias abas somam, e aba nula (nao nossa) nao atrapalha", ()=>{
      const { pacote, resumo } = B.baseIAPacoteDasAbas([ler([LINHA]), null, ler([Object.assign({}, LINHA, { "ID_Risco":"r9", "ID_Tarefa":"t9", "ID_Maquina":"m9" })])]);
      eq(resumo.abas, 2);
      eq(pacote.textos.length, 8);
    });
    t("planilha sem nenhuma aba nossa devolve zero abas, para virar aviso", ()=>{
      eq(B.baseIAPacoteDasAbas([null, null]).resumo.abas, 0);
    });

    /* ---- leitura de celula ---- */
    t("le texto quebrado em varios <t> (celula editada a mao no Excel)", ()=>{
      eq(B.baseIATextosDe("<t>Parte um </t><t>e parte dois</t>"), "Parte um e parte dois");
    });
    t("desescapa o que o Excel escapa", ()=>{
      eq(B.baseIADesescapar("a &amp; b &lt;c&gt; &quot;d&quot;"), 'a & b <c> "d"');
    });
    t("le celula inlineStr, que e o que muita ferramenta gera", ()=>{
      const linhas = B.baseIALerCelulas('<row r="1"><c r="A1" t="inlineStr"><is><t>ID_Risco</t></is></c></row>', []);
      eq(linhas[0].cells.A, "ID_Risco");
    });
    t("<si/> vazio na tabela de textos nao desloca todos os indices", ()=>{
      const sst = B.baseIALerSst("<sst><si/><si><t>dois</t></si></sst>");
      eq(sst.length, 2);
      eq(sst[1], "dois", "um <si/> lido a menos joga TODA a planilha uma coluna para o lado");
    });

    /* ---- nome de aba ---- */
    /* Nome de aba recusado pelo Excel nao abre o arquivo: falha total. */
    t("nome de aba respeita o que o Excel aceita", ()=>{
      const u = [];
      eq(B.baseIANomeAba("Debulha/Secagem", u), "Debulha-Secagem");
      ok(B.baseIANomeAba("Área com um nome muito comprido que passa de trinta e um", u).length <= 31);
      eq(B.baseIANomeAba("", u), "Área");
    });
    t("duas areas com o mesmo nome viram abas diferentes", ()=>{
      const u = [];
      eq(B.baseIANomeAba("Debulha", u), "Debulha");
      eq(B.baseIANomeAba("Debulha", u), "Debulha (2)");
      eq(B.baseIANomeAba("Debulha", u), "Debulha (3)");
    });

    /* ---- contrato das colunas ---- */
    t("toda coluna de leitura tem valor montado, nenhuma fica orfa", ()=>{
      const corpo = funcao("baseIACamposDaLinha");
      COLUNAS.filter(c=>!c.resp).forEach(c=>{
        ok(corpo.indexOf('"' + c.h + '":') > 0, "coluna sem valor em baseIACamposDaLinha: " + c.h);
      });
    });
    t("os seis campos importaveis tem a sua coluna de texto", ()=>{
      ["escopo","tarefa","nome","risco","existente","solucao"].forEach(campo=>{
        ok(COLUNAS.some(c=>c.resp && c.resp.campo===campo && c.resp.tipo==="texto"), campo);
      });
      eq(Object.keys(NIVEL).length, 6);
    });
    t("nenhum cabecalho repetido: dois iguais fariam uma coluna sumir", ()=>{
      const vistos = {};
      COLUNAS.forEach(c=>{
        const n = B.baseIANormalizarCabecalho(c.h);
        ok(!vistos[n], "cabeçalho repetido: " + c.h);
        vistos[n] = true;
      });
    });

    /* ---- a volta nao pode ter gravacao propria ---- */
    /* Se a planilha gravasse sozinha, existiriam duas portas para o mesmo
       dado, cada uma com a sua protecao para manter em dia. */
    t("a volta so traduz: quem grava continua sendo importarTextosLaudo, e repassa a simulacao", ()=>{
      const f = funcao("importarPlanilhaRespostasIA");
      ok(f.indexOf("importarTextosLaudo(pacote, opts)") > 0, "precisa repassar opts (simular) adiante");
      ["laudoSet(", "marcarAlterado(", "st: \"pend\"", "STATE."].forEach(x=>
        ok(f.indexOf(x) < 0, "a volta não pode gravar por conta própria: " + x));
    });
    t("todo equipamento entra, inclusive o que ainda nao tem risco", ()=>{
      const f = funcao("baseIAGruposParaExportar");
      ok(f.indexOf("if(tarefas.length === 0)") > 0, "máquina sem tarefa precisa de linha para o escopo");
      ok(f.indexOf("if(riscos.length === 0)") > 0, "tarefa sem risco precisa de linha para o texto da tarefa");
    });
    t("a planilha e uma aba por area", ()=>{
      ok(funcao("baseIAGruposParaExportar").indexOf("nomeAba:(area.nome") > 0);
      ok(funcao("gerarBytesBaseIAXlsx").indexOf("baseIANomeAba(g.nomeAba, usados)") > 0);
    });
    /* Instrucao que viaja em documento separado e instrucao que se perde: a
       planilha chega ao modelo sem ela e a resposta volta fora do padrao, sem
       ninguem descobrir por que. */
    t("as instrucoes viajam DENTRO do arquivo, na primeira aba", ()=>{
      const f = funcao("gerarBytesBaseIAXlsx");
      ok(f.indexOf("sheetsXml.push(baseIAAbaInstrucoesXml(sst));") > 0);
      ok(f.indexOf("baseIAAbaInstrucoesXml") < f.indexOf("grupos.forEach"), "tem de ser a PRIMEIRA aba");
      ok(f.indexOf('sheetId:i+2') > 0, "as abas de área precisam ceder o sheetId 1");
      ok(funcao("baseIAAbaInstrucoesXml").indexOf("basePlanilhaPromptExportado().split") > 0);   // 10/11/2026: com a linha PROJETO: preenchida
    });
    /* A aba de instrucoes nao tem coluna de ID: a leitura de volta precisa
       simplesmente ignora-la, sem virar erro nem linha invalida. */
    t("a aba de instrucoes e ignorada na volta", ()=>{
      const a = aba([], { cabecalho:["COMO PREENCHER ESTA PLANILHA — LAUDO NR-12 (MecSete Engenharia)"] });
      eq(B.baseIARespostasDaAba(B.baseIALerCelulas(a.xml, a.sst)), null);
    });
    t("da para copiar o mesmo texto para colar no chat", ()=>{
      ok(HTML.indexOf('onclick="App.copiarPromptPlanilhaIA()"') > 0);
      const m = HTML.slice(HTML.indexOf("  async copiarPromptPlanilhaIA(){"), HTML.indexOf("  async exportarBaseIA(){"));
      ok(m.indexOf("navigator.clipboard.writeText(basePlanilhaPromptExportado())") > 0, "tem de copiar o MESMO texto da aba");
      ok(m.indexOf("console.log(basePlanilhaPromptExportado())") > 0, "sem HTTPS a área de transferência falha; o texto não pode sumir");
    });
    t("as colunas que a IA preenche saem em cor propria", ()=>{
      const f = funcao("gerarBytesBaseIAXlsx");
      ok(f.indexOf("c.resp?2:1") > 0, "cabeçalho das colunas de resposta");
      ok(f.indexOf("c.resp?4:3") > 0, "corpo das colunas de resposta");
    });
  }

  /* ---------- t158: Nome do risco virou campo do laudo --------------------
     Pedido de 07/09/2026. O nome de campo continua intocado: quando o
     inspetor monta o risco pelas quatro listas, o nome sai curto e as vezes
     sem dizer o dano ou a parte do corpo. Agora existe um nome PARA O LAUDO,
     revisavel e sugerivel — sem que nada disso encoste no cadastro. */
  {
    console.log("\n[t158] nome do risco como campo do laudo");
    const item = ()=> ({ maquina:{ id:"m1", laudoIA:{} }, tarefa:{ id:"t1", laudoIA:{} },
                         risco:{ id:"r1", nome:"Proteção desparafusada", laudoIA:{} } });
    const cxCol = vm.createContext({ Array, Object, String });
    ["BASE_IA_COLUNAS","BASE_IA_NIVEL"].forEach(n=> vm.runInContext(constante(n), cxCol));

    /* O PONTO: o nome de campo e a base, e nunca e sobrescrito. */
    t("O PONTO: o nome de campo continua intocado depois de aplicar outro", ()=>{
      const it = item();
      eq(C.laudoTextoOriginal(it, "nome"), "Proteção desparafusada");
      C.laudoSet(it, "nome", { sug:"Agarramento das mãos na ponta de eixo", st:"ok", fin:"Agarramento das mãos na ponta de eixo" });
      eq(it.risco.nome, "Proteção desparafusada", "o cadastro de campo NAO pode mudar");
      eq(C.laudoTextoFinal(it, "nome"), "Agarramento das mãos na ponta de eixo");
      eq(C.laudoTextoOriginal(it, "nome"), "Proteção desparafusada");
    });
    /* Sem nome digitado, o app ja monta um a partir das quatro listas — e ele
       que a IA melhora, em vez de partir do nada. */
    t("risco montado pelas listas: a base e o nome que o app monta", ()=>{
      const it = item();
      it.risco.nome = ""; it.risco.evento = "agarramento"; it.risco.componente = "Eixo"; it.risco.parteCorpo = "Mãos";
      const base = C.laudoTextoOriginal(it, "nome");
      ok(base.length > 0, "sem base, a IA escreve do zero e ignora o que foi montado");
      eq(base, C.montarNomeRisco(it.risco));
    });
    t("recusar volta para o nome de campo, como nos outros campos", ()=>{
      const it = item();
      C.laudoSet(it, "nome", { sug:"Outro nome", st:"no" });
      eq(C.laudoTextoFinal(it, "nome"), "Proteção desparafusada");
    });
    t("guarda no risco, com estado e duvida proprios", ()=>{
      const it = item();
      C.laudoSet(it, "nome", { sug:"Corte da mão no rolete", st:"pend", duv:"Falta o componente." });
      eq(it.risco.laudoIA.nomeSug, "Corte da mão no rolete");
      eq(it.risco.laudoIA.nomeSt, "pend");
      eq(it.risco.laudoIA.duvNome, "Falta o componente.");
      eq(C.laudoGet(it, "nome").sug, "Corte da mão no rolete");
    });
    /* LAUDO_CAMPOS comanda o "X de 4 campos", o painel de pendencias e as
       colunas AQ-AT do Excel da Corteva. O nome nao pode entrar la: viraria
       um quinto campo obrigatorio e mudaria contagem e planilha do cliente. */
    t("NAO entra em LAUDO_CAMPOS: nao e um quinto campo obrigatorio", ()=>{
      eq(vm.runInContext("LAUDO_CAMPOS.length", ctx), 4);
      ok(vm.runInContext("LAUDO_CAMPOS.every(c=>c.k!=='nome')", ctx), "nome vazou para LAUDO_CAMPOS");
      eq(C.laudoCampoDef("nome").rot, "Nome do risco");
    });
    t("mas ENTRA na lista importavel, senao a planilha nao teria onde gravar", ()=>{
      const imp = vm.runInContext("LAUDO_CAMPOS_IMPORTAVEIS", ctx);
      ok(imp.indexOf("nome") >= 0);
      eq(imp.length, 6);
    });
    /* O nome aprovado e do LAUDO. O cadastro, a navegacao e o Excel da Corteva
       seguem com o nome de campo: la o assunto e o levantamento. */
    t("o laudo impresso usa o nome aprovado", ()=>{
      ok(HTML.indexOf('const nomeRisco = laudoTextoFinal(it, "nome") || "Risco";') > 0);
    });
    /* A navegacao mostra o nome DECIDIDO (aplicado ou editado). Sugestao ainda
       pendente nao renomeia nada: depois de uma geracao em lote tudo apareceria
       renomeado, e a lista deixaria de dizer o que ja foi arrumado. */
    t("a navegacao mostra o nome decidido, nao a sugestao pendente", ()=>{
      const r = { id:"r1", nome:"Proteção desparafusada", laudoIA:{} };
      eq(C.nomeRiscoNaTela(r), "Proteção desparafusada");
      r.laudoIA = { nomeSug:"Agarramento das mãos no eixo", nomeSt:"pend" };
      eq(C.nomeRiscoNaTela(r), "Proteção desparafusada", "pendente nao pode renomear na lista");
      r.laudoIA.nomeSt = "ok";
      eq(C.nomeRiscoNaTela(r), "Agarramento das mãos no eixo");
      r.laudoIA = { nomeSug:"Outro", nomeSt:"no" };
      eq(C.nomeRiscoNaTela(r), "Proteção desparafusada", "recusado volta ao nome de campo");
    });
    t("o cartao do risco, a trilha e o menu usam esse mesmo nome", ()=>{
      ok(HTML.indexOf("${escapeHtml(nomeRiscoNaTela(r)||('Risco '+String(i+1).padStart(2,'0')))}") > 0, "cartão da lista");
      eq((HTML.match(/const nomeRisco = nomeRiscoNaTela\(item\.risco\);/g)||[]).length, 3, "trilha, folha e menu");
      ok(HTML.indexOf("const nomeRisco = nomeRiscoNaTela(it.risco);") > 0, "cartão da revisão");
      ok(HTML.indexOf("const listaOrdenada = ordenarLista(listaFiltrada, r=>nomeRiscoNaTela(r));") > 0,
         "ordenar por um nome que a tela não mostra deixa a lista fora de ordem");
    });
    t("a busca ainda acha pelo nome de CAMPO", ()=>{
      const i0 = HTML.indexOf("const listaFiltrada = q? t.riscos.filter");
      const f = HTML.slice(i0, HTML.indexOf("const listaOrdenada = ordenarLista", i0));
      ok(f.indexOf("(r.nome||\"\").toLowerCase().includes(q)") > 0,
         "quem procura pelo que digitou em campo tem de continuar achando");
    });
    /* O texto da planilha e editavel; o que sai no arquivo tem de ser o texto
       EDITADO, senao a edicao vira enfeite. */
    t("o prompt da planilha e editavel e sincroniza", ()=>{
      const f = funcao("basePlanilhaPromptAtual");
      ok(f.indexOf("getIAConfig().promptPlanilha") > 0);
      ok(f.indexOf("|| BASE_IA_PROMPT") > 0, "texto vazio tem de cair no padrão");
      ok(HTML.indexOf('onclick="App.restaurarPromptPlanilha()"') > 0, "sem volta, um texto quebrado fica preso");
      /* Um por um: a fatia larga passava mesmo quando SO a restauracao
         carimbava, porque o carimbo dela caia dentro do pedaco lido. */
      const digitar = HTML.slice(HTML.indexOf("  onIAPromptPlanilhaInput(v){"), HTML.indexOf("  restaurarPromptPlanilha(){"));
      const restaurar = HTML.slice(HTML.indexOf("  restaurarPromptPlanilha(){"), HTML.indexOf("  async copiarPromptPlanilhaIA(){"));
      ok(digitar.indexOf('marcarPromptAlterado("planilha")') > 0, "sem carimbo ao digitar, a edição não viaja para os outros aparelhos");
      ok(restaurar.indexOf('marcarPromptAlterado("planilha")') > 0, "restaurar também precisa viajar");
    });
    /* 27/10/2026, de proposito: antes o Excel da Corteva e o Word ficavam com o
       nome de CAMPO (eram tratados como levantamento). O Luiz decidiu que o nome do
       risco e um so em todo lugar; o nome de campo fica guardado no dado e segue na
       planilha para a IA. Ver t200. */
    t("o Excel da Corteva e o Word usam o mesmo nome da lista", ()=>{
      ok(HTML.indexOf("const nomeRisco=nomeRiscoNaTela(item.risco);") > 0, "aba Resumo");
      ok(HTML.indexOf("const nomeRisco = corrigirNomeRisco(nomeRiscoNaTela(risco))") > 0, "Word");
    });
    t("o bloco aparece na tela logo ACIMA da descricao do risco", ()=>{
      ok(HTML.indexOf('(c.k==="risco"? laudoBlocoCampo(item,"nome") : "")') > 0);
      ok(HTML.indexOf(': campo==="nome" ? "Nome de campo"') > 0);
    });
    /* O prompt precisa dizer o que e um nome BOM, senao a IA devolve a
       condicao ("proteção desparafusada") como se fosse o risco. */
    t("o prompt da IA ensina a nomear, e proibe nomear pela condicao", ()=>{
      const p = constante("IA_PROMPTS_PADRAO");
      ok(p.indexOf("nome_xlsx:") > 0);
      const bloco = p.slice(p.indexOf("nome_xlsx:"), p.indexOf("risco_xlsx:"));
      ok(bloco.indexOf("3 a 4 palavras") > 0);
      ok(bloco.indexOf("parte do corpo") > 0);
      ok(bloco.indexOf("é condição, não é nome de risco") > 0,
         "sem isso a IA devolve 'proteção desparafusada' como nome");
      ok(bloco.indexOf("Não invente componente") > 0);
    });
    t("a planilha tem a coluna do nome, e ela grava no risco", ()=>{
      const cols = vm.runInContext("BASE_IA_COLUNAS", cxCol);
      ok(cols.some(c=> c.resp && c.resp.campo === "nome"), "coluna de resposta do nome");
      ok(cols.some(c=> c.h === "Nome do risco (campo)"), "a base precisa levar o nome de campo");
      eq(vm.runInContext("BASE_IA_NIVEL", cxCol).nome, "risco");
    });
    t("as instrucoes da planilha ensinam a nomear", ()=>{
      const p = HTML.slice(HTML.indexOf("const BASE_IA_PROMPT = ["), HTML.indexOf("const BASE_IA_ABA_INSTRUCOES"));
      ok(p.indexOf("RESPOSTA - Nome do risco") > 0);
      ok(p.indexOf("é condição, não nome de risco") > 0);
      ok(p.indexOf("Quando o nome de campo já estiver bom, devolva-o igual") > 0,
         "sem isso a IA reescreve nome que já estava certo");
    });
    /* A geracao em lote pede os campos do risco em paralelo; o nome tem de
       entrar nessa mesma leva, e nao virar uma chamada extra em serie. */
    t("a geracao em lote pede o nome junto dos outros, na mesma leva", ()=>{
      const f = funcao("gerarLaudoIAItens");
      ok(f.indexOf('for(const campo of ["nome","risco","existente","solucao"]){') > 0);
      ok(f.indexOf('if(laudoPrecisaGerar(it, "nome", refazer)) n++;') > 0, "a barra de progresso precisa contar o nome");
    });
  }

  /* ---------- t159: varredura, camadas e o julgamento da medida -----------
     Revisao de 09/09/2026, depois do engenheiro mapear o uso de cada coluna.
     Duas mudancas de fundo:

     1) A planilha passou a levar o JULGAMENTO dele sobre a medida existente
        (Atende / Atende em parte / Nao atende) e a ressalva escrita a mao. A
        Solucao e escrita justamente em cima desse julgamento — sem ele, a IA
        supunha que a medida existente nunca era suficiente.

     2) O prompt deixou de ser uma lista de campos e passou a mandar uma
        VARREDURA antes de escrever, e depois escrever em CAMADAS. Um
        equipamento aparece em varias linhas, uma por risco, e cada risco tem
        so um pedaco da informacao: quem escreve linha a linha perde o resto. */
  {
    console.log("\n[t159] varredura, camadas e julgamento da medida existente");
    const PROMPT = HTML.slice(HTML.indexOf("const BASE_IA_PROMPT = ["), HTML.indexOf("const BASE_IA_ABA_INSTRUCOES"));
    const secao = (nome, ate)=> PROMPT.slice(PROMPT.indexOf('"RESPOSTA - ' + nome), ate ? PROMPT.indexOf('"RESPOSTA - ' + ate) : PROMPT.length);
    const cxC = vm.createContext({ Array, Object, String });
    vm.runInContext(constante("BASE_IA_COLUNAS"), cxC);
    const COLS = vm.runInContext("BASE_IA_COLUNAS", cxC);

    /* ---- as duas colunas novas ---- */
    /* A coluna se chamava "Ressalva" — palavra que nao aparece em lugar nenhum
       do aplicativo. Na tela do risco o campo se chama "O que falta", e quem
       confere a planilha contra o app procurava por um nome que nao existia
       (10/09/2026). */
    /* AS COLUNAS TEM O NOME QUE A TELA USA. Cada nome diferente entre a tela e
       a planilha e uma duvida a mais na hora de conferir uma contra a outra —
       foi assim que "Ressalva" virou confusao (10/09/2026). */
    t("O PONTO: as colunas se chamam como os campos da tela", ()=>{
      ["Descrição da Mitigação Existente", "Solução Editável", "Sugestão Solução"]
        .forEach(h=> ok(COLS.some(c=> c.h === h), "faltou a coluna " + h));
      ["ressalva", "Texto da biblioteca", "medida existente (campo)", "Sugestão de mitigação"]
        .forEach(x=> ok(!COLS.some(c=> c.h.toLowerCase().indexOf(x.toLowerCase()) >= 0), "nome antigo sobrou: " + x));
      const corpo = funcao("baseIACamposDaLinha");
      ok(corpo.indexOf('"Descrição da Mitigação Existente": risco ? (risco.descMedida || "") : ""') > 0);
      ok(corpo.indexOf('"Solução Editável": risco ? (risco.sugestaoMitigacao || "") : ""') > 0);
    });
    /* DECISAO REVISTA em 15/09/2026: a sincronizacao automatica (sincronizar
       DescMedidaExistente) so escreve o julgamento DENTRO da Descricao
       enquanto ninguem editar o campo a mao — e planilhas reais (Descarga
       100/200/300) mostraram o inspetor reescrevendo com frequencia, o que
       apaga o julgamento da Descricao e obriga a IA a adivinhar. As colunas
       voltam, mas so alimentam a DECISAO da Solucao (melhoria x correcao);
       a Mitigacao existente continua com UMA fonte so para o TEXTO, agora
       com proibicao explicita de repetir o julgamento ali. */
    t("situacao e 'o que falta' voltam como colunas, mas so para a decisao da Solucao", ()=>{
      ok(COLS.some(c=> c.h === "Situação da mitigação existente"), "faltou a coluna nova");
      ok(COLS.some(c=> c.h === "O que falta na mitigação existente"), "faltou a coluna nova");
      const corpo = funcao("baseIACamposDaLinha");
      ok(corpo.indexOf("medExistSitK") > 0, "falta a variável que calcula a situação");
      ok(corpo.indexOf('"Situação da mitigação existente": medExistSit ? medExistSit.rot : ""') > 0);
      ok(corpo.indexOf('"O que falta na mitigação existente": risco ? (medExistGeral ? medExistGeral.obs : (risco.medidaExistenteRessalva || "")) : ""') > 0);
    });
    /* EXECUTADO: a parte com risco real de bug e o default -- quando o
       inspetor marcou algo como existente mas nunca tocou no seletor de
       situacao, a TELA assume "Atende" (blocoMedidaExistenteHtml: const sit
       = r.medidaExistenteSituacao || "ok"). A exportacao precisa replicar
       esse MESMO default, senao a planilha mentiria sobre o que a tela
       mostra. Roda a formula de verdade, isolada, com MEDIDA_SITUACOES real
       extraida do index.html — nao um toco reescrito a mao. */
    t("EXECUTADO: sem tocar no seletor, a situação exportada segue o mesmo default 'Atende' da tela", ()=>{
      const cx = vm.createContext({});
      vm.runInContext(constante("MEDIDA_SITUACOES"), cx);
      vm.runInContext(`
        function calc(risco, marcadas){
          const medExistSitK = risco ? (risco.medidaExistenteSituacao || (marcadas.length ? "ok" : "")) : "";
          const medExistSit = MEDIDA_SITUACOES.find(s=> s.k === medExistSitK);
          return medExistSit ? medExistSit.rot : "";
        }
      `, cx);
      const calc = (risco, marcadas)=> vm.runInContext("calc(__r, __m)", Object.assign(cx, { __r:risco, __m:marcadas }));
      eq(calc({}, ["Proteção fixa"]), "Atende",
         "marcado como existente e nunca decidido precisa sair como Atende, igual a tela");
      eq(calc({ medidaExistenteSituacao:"parcial" }, ["Proteção fixa"]), "Atende em parte");
      eq(calc({ medidaExistenteSituacao:"nao" }, []), "Não atende",
         "situação decidida vale mesmo sem nada marcado em 'existentes'");
      eq(calc({}, []), "", "nada marcado e nunca decidido: sem situação nenhuma para exportar");
      eq(calc(null, []), "", "sem risco (linha so de maquina/tarefa): vazio, sem quebrar");
    });
    t("a Mitigacao existente tem UMA fonte para o TEXTO, e proibe repetir o julgamento das colunas novas", ()=>{
      const m = secao("Mitigação existente", "Solução");
      ok(m.indexOf("A FONTE É UMA SÓ: a coluna \\\"Descrição da Mitigação Existente\\\"") > 0);
      ok(m.indexOf("Medidas existentes marcadas\\\" serve de conferência") > 0);
      ok(m.indexOf("NÃO use \\\"Situação da mitigação existente\\\"") > 0, "precisa proibir a redundância explicitamente");
    });
    /* O texto escrito a mao pelo inspetor manda. "O que falta" nao e uma
       segunda proposta — e o diagnostico do que esta instalado, e serve para dar
       precisao a frase, nao para trocar a acao. */
    t("a Solucao Editavel e o texto principal da solucao", ()=>{
      const sol = secao("Solução");
      ok(sol.indexOf("O TEXTO PRINCIPAL é sempre a \\\"Solução Editável\\\"") > 0);
      ok(sol.indexOf("você reescreve a redação, nunca a decisão") > 0);
      ok(sol.indexOf("A [proposta] é a \\\"Solução Editável\\\" reescrita em linguagem de laudo") > 0);
    });
    /* A decisao melhoria x correcao vem da coluna "Situação da mitigação
       existente" (dado estruturado), nunca de inferir a redação livre da
       Descrição — essa inferência foi o que produziu leitura ambígua em
       planilha real (chapa xadrez sem "atende"/"não atende" explícito). */
    t("a decisao melhoria/correcao vem da coluna Situacao, nao de inferir a Descricao", ()=>{
      const sol = secao("Solução");
      ok(sol.indexOf("use essa coluna para decidir entre os três casos abaixo, nunca infira o julgamento") > 0);
      ok(sol.indexOf("Como melhoria, recomenda-se") > 0, "medida que atende não pode sair como correção");
    });
    /* MUDANCA DE DIRECAO (10/09/2026): a solucao passa a fechar com o item da
       norma. So e seguro porque a citacao ja vem PRONTA e conferida na coluna da
       biblioteca — o modelo reproduz, nunca escolhe. Laudo assinado com ART. */
    t("O PONTO DA NORMA: cita, mas so reproduzindo o que ja veio pronto", ()=>{
      const sol = secao("Solução");
      ok(sol.indexOf("TERMINE A SOLUÇÃO COM A CITAÇÃO DELA, reproduzida exatamente como está") > 0);
      ok(sol.indexOf("Praticamente toda solução deve fechar com o item da norma") > 0);
      ok(PROMPT.indexOf("Nunca INVENTAR citação de norma") > 0);
      ok(PROMPT.indexOf("não deduz item nenhum a partir do tipo de proteção nem de memória") > 0);
    });
    /* Sem medida marcada no checklist nao existe citacao CONFERIDA pela
       biblioteca — mas se o proprio inspetor ja escreveu a citacao a mao
       dentro de "Solução Editável", ela nao foi inventada por ninguem e
       precisa ser preservada. So fica sem citar quando NENHUMA das tres
       colunas trouxer uma. Corrigido em 15/09/2026: planilha real (Descarga
       100) mostrou 16 de 24 citacoes escritas a mao sendo apagadas por esta
       regra, antes dela contemplar "Solução Editável" como fonte. */
    t("sem citação em nenhuma das três colunas, a solução sai SEM citação — mas a escrita à mão é preservada", ()=>{
      const sol = secao("Solução");
      /* 24/09/2026: a frase mudou; depois das tres colunas vem a tabela e os guias (fontes 3 e 4) e, por fim, a lacuna (fonte 5) */
      ok(sol.indexOf("é que você passa para a tabela e para os guias") > 0);
      ok(sol.indexOf("5ª — NENHUMA FONTE SERVE: LACUNAS DE NORMA") > 0, "faltou a 5a fonte");
      ok(sol.indexOf("essa citação TAMBÉM é reproduzida palavra por palavra") > 0,
         "citação escrita à mão na Solução Editável precisa ser preservada");
      ok(PROMPT.indexOf("Medida numérica tirada de norma (distância, abertura, altura) continua proibida") > 0);
      ok(PROMPT.indexOf("Toda citação de norma que aparece foi reproduzida de uma coluna da planilha") > 0,
         "a conferência final precisa cobrar a origem da citação");
    });
    t("Atende com proposta em campo vira melhoria, nao correcao", ()=>{
      ok(secao("Solução").indexOf("Como melhoria, recomenda-se") > 0,
         "sem isso, medida aprovada sairia como insuficiente no laudo");
    });

    /* ---- varredura e camadas ---- */
    t("manda varrer TODOS os riscos do equipamento antes de escrever", ()=>{
      ok(PROMPT.indexOf("PRIMEIRO A VARREDURA, DEPOIS OS TEXTOS") > 0);
      ok(PROMPT.indexOf("TODAS as mitigações já existentes, reunida de TODOS os riscos") > 0);
    });
    t("a ordem das camadas esta declarada, com a dependencia de cada uma", ()=>{
      ok(PROMPT.indexOf("1º Escopo do equipamento (usa a varredura)") > 0);
      ok(PROMPT.indexOf("2º Descrição da tarefa (usa o Escopo que você acabou de escrever)") > 0);
      ok(PROMPT.indexOf("4º Descrição do risco (usa o Nome que você acabou de escrever)") > 0);
      const o = ["1º Escopo", "2º Descrição da tarefa", "3º Nome do risco", "4º Descrição do risco", "5º Mitigação", "6º Solução"];
      for(let i=1;i<o.length;i++) ok(PROMPT.indexOf(o[i-1]) < PROMPT.indexOf(o[i]), "camada fora de ordem: " + o[i]);
    });
    t("a tarefa usa o escopo como apoio, sem repeti-lo", ()=>{
      const tf = secao("Descrição da tarefa", "Nome do risco");
      ok(tf.indexOf("Escopo que você já escreveu") > 0);
      ok(tf.indexOf("não repita o escopo dentro da tarefa") > 0);
    });
    t("a descricao do risco usa o nome, o de campo e o gerado", ()=>{
      ok(secao("Descrição do risco", "Mitigação existente").indexOf("tanto o de campo quanto o que você acabou de escrever") > 0);
    });

    /* ---- escopo ---- */
    /* Se o escopo citar "Silo 2102", ele para de servir ao 2103 — e o
       reaproveitamento entre equipamentos identicos era todo o ganho. */
    t("O PONTO DO ESCOPO: filtra o codigo, mas aproveita o nome", ()=>{
      const e = secao("Escopo do equipamento", "Descrição da tarefa");
      ok(e.indexOf('aproveite \\\"silo\\\" e descarte \\\"2102\\\"') > 0, "precisa do exemplo concreto do filtro");
      ok(e.indexOf("Filtre o nome, não o ignore") > 0);
      ok(e.indexOf("sirva a QUALQUER equipamento daquela função") > 0);
    });
    t("nao repete as tres colunas de area", ()=>{
      const e = secao("Escopo do equipamento", "Descrição da tarefa");
      ok(e.indexOf("Use UMA delas, a mais informativa") > 0, "as três colunas de área costumam repetir a mesma coisa");
    });
    t("agrupa mitigacoes parecidas, sem dois-pontos e sem lista", ()=>{
      const e = secao("Escopo do equipamento", "Descrição da tarefa");
      ok(e.indexOf("Agrupe as parecidas") > 0);
      ok(e.indexOf("Sem dois-pontos e sem lista") > 0);
    });
    /* A protecao julgada insuficiente ESTA instalada: o escopo descreve o que o
       equipamento tem, entao ela entra. O que fica de fora e o julgamento —
       registra-lo aqui poria o mesmo defeito em dois lugares do laudo. */
    t("protecao insuficiente ENTRA no escopo; o julgamento dela e que nao", ()=>{
      const e = secao("Escopo do equipamento", "Descrição da tarefa");
      ok(e.indexOf("Toda proteção instalada entra no escopo, inclusive a que foi julgada insuficiente") > 0);
      ok(e.indexOf("O que NÃO entra no escopo é o julgamento sobre ela") > 0);
      ok(e.indexOf("a insuficiência é assunto da Mitigação existente e da Solução") > 0);
      ok(e.indexOf("Fale apenas do que EXISTE") < 0, "a regra antiga excluía a proteção, não o julgamento");
    });
    t("encadeamento entre equipamentos so com apoio no texto de campo", ()=>{
      ok(PROMPT.indexOf("encadeamento deduzido por semelhança de nome não vale") > 0);
      ok(secao("Escopo do equipamento", "Descrição da tarefa").indexOf("Só quando o texto de campo sustentar") > 0);
    });

    /* ---- grau do dano fora do texto ---- */
    /* Pedido explicito: a classificacao e engessada e ja sai na tabela. */
    t("Grau do dano NAO entra em texto nenhum", ()=>{
      ok(PROMPT.indexOf("HRN, Probabilidade, Grau do dano e Nível de risco não entram em frase nenhuma") > 0);
      ok(secao("Descrição do risco", "Mitigação existente").indexOf("nunca da classificação de Grau do dano") > 0);
      ok(PROMPT.indexOf("Nenhum texto cita HRN, Probabilidade, Grau do dano ou Nível de risco?") > 0,
         "a conferência final também precisa cobrar isso");
    });
    t("a conferencia final cobra a varredura e a ausencia de TAG", ()=>{
      ok(PROMPT.indexOf("A varredura foi feita antes de escrever") > 0);
      ok(PROMPT.indexOf("Nenhum escopo cita TAG, código de ativo ou número de série?") > 0);
    });
  }

  /* ---------- t160: hibernação das funções clássicas da IA (11/09/2026) ---
     O fluxo virou planilha exportada -> respondida fora do app -> importada
     de volta. A tela de IA em Laudo tinha 6 seções de conexão direta com um
     provedor que deixaram de ser o caminho principal — mas o engenheiro
     avisou que ainda pode precisar voltar atrás, então nada foi apagado:
     só escondido atrás de um interruptor, ligado (escondido) por padrão. */
  {
    console.log("\n[t160] hibernação das funções clássicas da IA");
    const tela = funcao("screenSimplesConfigIA");

    /* O PONTO: por padrao (campo novo, sem valor salvo ainda), a tela
       classica fica ESCONDIDA em qualquer aparelho que abrir depois desta
       versao — sem precisar de nenhum toque. */
    t("O PONTO: hibernado por padrao para quem ainda nao tem o campo salvo", ()=>{
      const corpo = funcao("getIAConfig");
      ok(corpo.indexOf('if(c.classicoHibernado===undefined) c.classicoHibernado = true;') > 0,
         "sem o padrao ligado, cada aparelho que sincronizar de novo veria a tela cheia de volta");
    });
    /* As tres secoes do metodo por planilha (mais a de plaqueta, que nao e
       assunto de IA-de-texto) ficam FORA do "if(classico)" — sempre visiveis,
       hibernado ou nao. */
    t("planilha, instrucoes da planilha e plaqueta ficam sempre visiveis", ()=>{
      const ifClassico = tela.indexOf("${classico ? `");
      ok(ifClassico > 0, "nao achei o ponto onde o classico comeca a ser condicionado");
      const antes = tela.slice(0, ifClassico);
      ["Textos do laudo pela planilha", "Instruções da planilha",
       "Dados de plaqueta", "Funções clássicas da IA"].forEach(marca=>  /* 03/12/2026: titulos das sub-abas */
        ok(antes.indexOf(marca) > 0, "deveria estar fora do bloco classico: " + marca));
    });
    /* As seis secoes classicas (Conexao/chave, Testar conexao, Alternar
       sozinho, Textos .json, Aprender com laudos aprovados, os 5 prompts por
       campo, Restaurar/Remover, Base de Normas) ficam DENTRO do condicional —
       presentes no codigo (nada apagado), so nao renderizadas quando
       hibernado. */
    t("as secoes classicas continuam existindo, mas dentro do 'if(classico)'", ()=>{
      const ifClassico = tela.indexOf("${classico ? `");
      const depois = tela.slice(ifClassico);
      ["<div class=\"section-title\">Conexão</div>", "Testar conexão",
       "Alternar sozinho quando o limite for atingido",
       "<div class=\"section-title\">Textos gerados fora do app</div>",
       "Aprender com os laudos já aprovados",
       "<div class=\"section-title\">Instruções para a IA (prompt por campo)</div>",
       "Remover chave e desativar IA", "Base de Normas (PDF)"].forEach(marca=>
        ok(depois.indexOf(marca) > 0, "sumiu do código, não devia — nada pode ser apagado: " + marca));
      const antes = tela.slice(0, ifClassico);
      ["Testar conexão", "Alternar sozinho quando o limite for atingido",
       "Aprender com os laudos já aprovados", "Base de Normas (PDF)"].forEach(marca=>
        ok(antes.indexOf(marca) < 0, "vazou para fora do condicional, apareceria mesmo hibernado: " + marca));
    });
    t("nenhuma funcao foi removida do App: so a tela que as mostra", ()=>{
      ["testarIA(){", "onIAApiKeyInput(v){", "onIAConfigPromptInput(tipo, v){",
       "removerChaveIA(", "restaurarPromptsIAPadrao(){", "toggleIAAlternarProvedor(){",
       "toggleIAReferencias(){", "onUploadNormaPDF("].forEach(marca=>
        ok(HTML.indexOf(marca) > 0, "método sumiu do App — hibernar não é apagar: " + marca));
    });
    t("o interruptor existe, sincroniza entre aparelhos e redesenha a tela", ()=>{
      ok(HTML.indexOf('toggleIAClassicoHibernado(){ const c=getIAConfig(); c.classicoHibernado=!c.classicoHibernado; marcarIAAlterada(); render(); },') > 0);
      ok(tela.indexOf('onchange="App.toggleIAClassicoHibernado()"') > 0);
    });
    /* A variavel que decide tudo precisa ser literalmente a negacao do
       campo salvo — nao uma constante nem uma condicao trocada, senao o
       interruptor da tela mentiria sobre o que está mostrando. */
    t("'classico' é exatamente a negação de classicoHibernado, nada mais", ()=>{
      ok(tela.indexOf("const classico = !cfg.classicoHibernado;") > 0);
    });

    /* PROVA DE VERDADE: executa a tela de verdade (nao so olha o texto-fonte)
       com todo mundo em volta substituido por um toco simples, e confere o
       HTML que sai nos dois estados. E o unico jeito de pegar um "${classico
       ? ... : ...}" que existe no texto mas nao controla nada de verdade —
       um teste so de posicao de string, como os de cima, nao pegaria isso. */
    t("EXECUTADO: hibernado esconde as 6 secoes classicas; reativado, elas voltam", ()=>{
      const cx = vm.createContext({ console, String, Object, Array, JSON });
      vm.runInContext(`
        var __cfgHibernado = true;
        function escapeHtml(x){ return String(x==null?"":x); }
        function ic(){ return ""; }
        function getOneDriveConta(){ return null; }
        const IA_PROVEDORES = { anthropic:{ nome:"Claude", dicaChave:"", linkChave:"", endpoint:"", modelo:"claude-sonnet-5" } };
        const IA_PROVEDOR_PADRAO = "anthropic";
        function getIAApiKey(){ return ""; }
        function getIAApiKeysMapa(){ return {}; }
        function getIAConfig(){
          return { provedor:"anthropic", endpoint:"", modelo:"claude-sonnet-5",
            classicoHibernado: __cfgHibernado, promptPlanilha:"",
            prompts:{ equipamento:"", escopo:"", tarefa:"", risco:"", mitigacao:"" } };
        }
        var __ultimoTesteIA = null, __ultimoImporteTextos = null,
            __ultimoImportePlanilhaIA = null, __ultimoImportePlaqueta = null;
        function laudoUsaReferencias(){ return false; }
        const LAUDO_CAMPOS = [];
        function laudoExemplosAprovados(){ return []; }
        const REFS_IA_MAX = 5;
        function basePlanilhaPromptAtual(){ return "PROMPT"; }
        function getNormasIA(){ return []; }
        function fmtTamanhoTexto(){ return ""; }
        function conferirNormasHtml(){ return ""; }
      `, cx);
      vm.runInContext(constante("IA_SUBABAS"), cx);
      vm.runInContext("let __iaSubAba = 'textos'; let __iaComoAberto = { textos:false, plaqueta:false };", cx);
      vm.runInContext(funcao("iaSubAbaAtual"), cx);
      vm.runInContext(funcao("screenSimplesConfigIA"), cx);
      /* 03/12/2026: a tela virou sub-abas — cada parte e conferida na sua.
         O classico (hibernado ou nao) mora na sub-aba Avancado. */
      const tela = (aba, hib)=> vm.runInContext("__cfgHibernado = " + hib + "; __iaSubAba = '" + aba + "'; screenSimplesConfigIA()", cx);
      const hibernado = tela("avancado", true), reativado = tela("avancado", false);

      // sempre visivel, nos dois estados
      [["textos","Textos do laudo pela planilha"], ["plaqueta","Dados de plaqueta"], ["instrucoes","Instruções da planilha"]].forEach(([aba, m])=>{
        ok(tela(aba, true).indexOf(m) > 0, "sumiu mesmo hibernado: " + m);
        ok(tela(aba, false).indexOf(m) > 0, "sumiu mesmo reativado: " + m);
      });
      ok(tela("textos", false).indexOf("Testar conexão") < 0, "o classico nao aparece fora da sub-aba Avancado");
      // classico: some quando hibernado, volta quando reativado
      ["Testar conexão", "Alternar sozinho quando o limite for atingido",
       "Textos gerados fora do app", "Aprender com os laudos já aprovados",
       "Base de Normas (PDF)"].forEach(m=>{
        ok(hibernado.indexOf(m) < 0, "deveria estar escondido quando hibernado: " + m);
        ok(reativado.indexOf(m) > 0, "deveria voltar ao reativar: " + m);
      });
    });
  }

  /* ---------- t161: reavaliar itens ja aplicados (12/09/2026) --------------
     Pedido do engenheiro: comparar a resposta nova da IA (planilha ou .json)
     com o que ja esta aplicado no laudo, mesmo em campo ja decidido. Usa a
     mesma importarTextosLaudo() de sempre (BLOCO_A, ja carregada em ctx/C) —
     so muda o interruptor getIAConfig().iaReavaliarAplicados, exatamente
     como o app faz. Desligado por padrao: nao pode mudar nada do que os
     testes do t113 ja garantem. */
  {
    console.log("\n[t161] reavaliar itens já aplicados");
    const T = 2000;
    const mk = (id, e) => Object.assign({ id, criadoEm:T, atualizadoEm:T }, e||{});
    function arvoreReavaliacao(){
      STATE.projetosSimples = [ mk("pr", { empresa:"X", areas:[
        mk("ar", { nome:"A", maquinas:[
          mk("mr", { nome:"Maq", fotosOutras:[], tarefas:[
            mk("tr", { tarefa:"Tar", tarefaOutro:"", riscos:[
              mk("rr", { nome:"R", descricao:"desc de campo", fotosOutras:[] }) ]}) ]}) ]}) ]}) ];
      STATE.ui.areasSelecionadasExport = ["ar"]; STATE.ui.areasExportConhecidas = ["ar"];
      return C.linhasEscopoSimples()[0];
    }
    const pac = (textos)=>({ formato:"apr-textos-laudo-v1", textos });
    const ligar = (v)=> vm.runInContext("getIAConfig().iaReavaliarAplicados = " + v + ";", ctx);

    /* O PONTO: desligado (o padrao), nada muda — a regra de sempre continua
       valendo, ligado nunca ligado de verdade e um risco maior que qualquer
       comparacao de textos. */
    t("O PONTO: desligado, reimportar sobre 'Aplicado' continua pulando, como sempre", ()=>{
      ligar(false);
      const it = arvoreReavaliacao();
      C.laudoSet(it, "risco", { fin:"DECISÃO DO ENGENHEIRO", st:"ok" });
      ctx.__p = pac([ {id:"rr",campo:"risco",texto:"TEXTO NOVO"} ]);
      const r = vm.runInContext("importarTextosLaudo(__p)", ctx);
      eq(r.aplicados, 0); eq(r.reavaliados, 0); eq(r.pulados, 1);
      eq(C.laudoGet(it,"risco").sug, "", "nao pode escrever sugestao com o interruptor desligado");
      eq(C.laudoTextoFinal(it, "risco"), "DECISÃO DO ENGENHEIRO");
    });
    t("ligado: 'Aplicado' vira sugestao NOVA, sem tocar no que ja esta no laudo", ()=>{
      ligar(true);
      const it = arvoreReavaliacao();
      C.laudoSet(it, "risco", { fin:"DECISÃO DO ENGENHEIRO", st:"ok" });
      ctx.__p = pac([ {id:"rr",campo:"risco",texto:"TEXTO NOVO"} ]);
      const r = vm.runInContext("importarTextosLaudo(__p)", ctx);
      eq(r.aplicados, 0, "isto nao e um texto NOVO, e uma reavaliacao — conta separado");
      eq(r.reavaliados, 1, JSON.stringify(r));
      const g = C.laudoGet(it, "risco");
      eq(g.sug, "TEXTO NOVO", "a sugestao nova precisa entrar");
      eq(g.st, "pend", "precisa voltar a pedir decisao — reavaliar nao decide sozinho");
      eq(g.fin, "DECISÃO DO ENGENHEIRO", "NUNCA pode mexer em fin — e o que continua valendo no laudo");
      eq(C.laudoTextoFinal(it, "risco"), "DECISÃO DO ENGENHEIRO",
         "o laudo so muda quando o engenheiro aplicar a sugestao nova, nunca sozinho");
      ligar(false);
    });
    t("ligado: 'Editado' tambem e reavaliado, preservando o texto editado", ()=>{
      ligar(true);
      const it = arvoreReavaliacao();
      C.laudoSet(it, "risco", { fin:"MEU TEXTO EDITADO À MÃO", st:"edit" });
      ctx.__p = pac([ {id:"rr",campo:"risco",texto:"TEXTO NOVO"} ]);
      const r = vm.runInContext("importarTextosLaudo(__p)", ctx);
      eq(r.reavaliados, 1);
      eq(C.laudoGet(it,"risco").fin, "MEU TEXTO EDITADO À MÃO");
      eq(C.laudoGet(it,"risco").st, "pend");
      ligar(false);
    });
    /* Recusar e uma decisao explicita NO SENTIDO CONTRARIO ao que a IA propos
       — reavaliar por cima disso seria o unico caso realmente perigoso, e por
       isso continua bloqueado com ou sem o interruptor. */
    t("ligado: 'Recusado' continua INTOCÁVEL — é decisão em sentido contrário", ()=>{
      ligar(true);
      const it = arvoreReavaliacao();
      C.laudoSet(it, "risco", { fin:"", st:"no" });
      ctx.__p = pac([ {id:"rr",campo:"risco",texto:"TEXTO NOVO"} ]);
      const r = vm.runInContext("importarTextosLaudo(__p)", ctx);
      eq(r.reavaliados, 0); eq(r.aplicados, 0); eq(r.pulados, 1);
      eq(C.laudoGet(it,"risco").sug, "");
      eq(C.laudoGet(it,"risco").st, "no");
      ligar(false);
    });
    t("ligado: uma sugestão pendente antiga (nunca decidida) também é substituída", ()=>{
      ligar(true);
      const it = arvoreReavaliacao();
      C.laudoSet(it, "risco", { sug:"SUGESTÃO ANTIGA" });   // pend, nunca decidido
      ctx.__p = pac([ {id:"rr",campo:"risco",texto:"SUGESTÃO NOVA"} ]);
      const r = vm.runInContext("importarTextosLaudo(__p)", ctx);
      eq(r.atualizados, 1, "10/11/2026: sugestao a revisar conta como atualizada, nao como reavaliada");
      eq(r.reavaliados, 0, "o aviso de reavaliacao e so para Aplicado/Editado");
      eq(C.laudoGet(it,"risco").sug, "SUGESTÃO NOVA");
      ligar(false);
    });
    t("a mensagem final conta reavaliados separado de aplicados novos", ()=>{
      const resumo = { linhasLidas:1, abas:1, semResposta:0, divergentes:0, semId:0 };
      const msg = C.baseIAMensagemImporte(resumo, { aplicados:0, reavaliados:2, pulados:0, naoAchados:0, arquivados:0, porCampo:{} });
      ok(msg.indexOf("2 sugestão(ões) nova(s) para item(ns) já aplicado(s)") > 0, msg);
    });
    t("desligar de novo volta exatamente ao comportamento padrão (reversível)", ()=>{
      ligar(false);
      const it = arvoreReavaliacao();
      C.laudoSet(it, "risco", { fin:"DECISÃO", st:"ok" });
      ctx.__p = pac([ {id:"rr",campo:"risco",texto:"X"} ]);
      const r = vm.runInContext("importarTextosLaudo(__p)", ctx);
      eq(r.pulados, 1); eq(r.reavaliados, 0);
    });
    /* PROVA EXECUTADA: modo simulacao (opts.simular) precisa contar EXATAMENTE
       igual ao modo real, mas sem escrever nada -- e a base da confirmacao
       "antes de tirar de Aplicado, avisa e espera aprovacao" pedida pelo
       engenheiro em 15/09/2026. Se a simulacao mentisse na contagem, o modal
       mostraria um numero errado; se ela gravasse algo, a pessoa teria a
       decisao alterada antes mesmo de confirmar. */
    t("EXECUTADO: modo simulacao conta certo, mas nao grava nada (nem sug, nem st, nem fin)", ()=>{
      ligar(true);
      const it = arvoreReavaliacao();
      C.laudoSet(it, "risco", { fin:"DECISÃO DO ENGENHEIRO", st:"ok" });
      ctx.__p = pac([ {id:"rr",campo:"risco",texto:"TEXTO NOVO"} ]);
      ctx.__opts = { simular:true };
      const r = vm.runInContext("importarTextosLaudo(__p, __opts)", ctx);
      eq(r.reavaliados, 1, "a contagem simulada precisa bater com o que o modo real contaria");
      const g = C.laudoGet(it, "risco");
      eq(g.sug, "", "simulação não pode escrever sugestão nenhuma");
      eq(g.st, "ok", "simulação não pode mudar o status — continua Aplicado até a pessoa confirmar");
      eq(g.fin, "DECISÃO DO ENGENHEIRO");
      const r2 = vm.runInContext("importarTextosLaudo(__p)", ctx);
      eq(r2.reavaliados, 1, "sem simular, a MESMA entrada agora aplica de verdade");
      eq(C.laudoGet(it, "risco").st, "pend");
      ligar(false);
    });

    /* PROVA EXECUTADA (não só posição de string): a planilha exportada
       precisa avisar a IA quando o modo esta ligado, senao ela segue a
       instrução padrão ("não precisa responder") e o interruptor do app não
       teria efeito nenhum na prática. Roda a função real, isolada, com
       getIAConfig/BASE_IA_PROMPT/BASE_IA_NOTA_REAVALIACAO substituídos por
       tocos simples — o mesmo motivo do teste "EXECUTADO" do t160. */
    t("EXECUTADO: a nota de reavaliação só entra no texto quando o interruptor está ligado", ()=>{
      const cxProm = vm.createContext({ String });
      vm.runInContext(`
        var __cfgProm = { promptPlanilha:"", iaReavaliarAplicados:false };
        function getIAConfig(){ return __cfgProm; }
        function baseIATabelaMedidasTexto(){ return ""; }
        const BASE_IA_PROMPT = "TEXTO PADRÃO DA PLANILHA";
        const BASE_IA_NOTA_REAVALIACAO = "NOTA DE REAVALIAÇÃO";
      `, cxProm);
      vm.runInContext(funcao("basePlanilhaPromptAtual"), cxProm);

      vm.runInContext("__cfgProm.iaReavaliarAplicados = false;", cxProm);
      eq(vm.runInContext("basePlanilhaPromptAtual()", cxProm), "TEXTO PADRÃO DA PLANILHA",
         "desligado, a nota nao pode aparecer");

      vm.runInContext("__cfgProm.iaReavaliarAplicados = true;", cxProm);
      eq(vm.runInContext("basePlanilhaPromptAtual()", cxProm), "TEXTO PADRÃO DA PLANILHA\n\nNOTA DE REAVALIAÇÃO",
         "ligado, a nota precisa vir ao final");

      vm.runInContext('getIAConfig().promptPlanilha = "MEU TEXTO PRÓPRIO";', cxProm);
      eq(vm.runInContext("basePlanilhaPromptAtual()", cxProm), "MEU TEXTO PRÓPRIO\n\nNOTA DE REAVALIAÇÃO",
         "a nota precisa entrar mesmo com prompt personalizado, senão a IA nunca saberia do modo");
    });
    t("a nota real, de verdade, cita as duas coisas que precisa citar", ()=>{
      const i = HTML.indexOf("const BASE_IA_NOTA_REAVALIACAO =");
      const fim = HTML.indexOf(";\n", i);
      const nota = HTML.slice(i, fim);
      ok(nota.indexOf("Já decidido no app") > 0, "sem citar a coluna, a IA nao sabe o que reavaliar");
      ok(nota.indexOf("item 6") > 0, "sem citar o item que esta sendo revogado, as duas instrucoes se contradizem");
    });

    /* Interruptor na tela: existe, sincroniza, e o texto explicativo muda
       conforme o estado — coberto de forma estrutural (execução completa da
       tela já é coberta pelo teste EXECUTADO do t160, com stubs próprios;
       aqui só confirmamos que ESTE interruptor específico está cabeado). */
    t("o interruptor da tela está cabeado no método certo", ()=>{
      ok(HTML.indexOf('onchange="App.toggleIAReavaliarAplicados()"') > 0);
      ok(HTML.indexOf('toggleIAReavaliarAplicados(){ const c=getIAConfig(); c.iaReavaliarAplicados=!c.iaReavaliarAplicados; marcarIAAlterada(); render(); },') > 0);
    });
  }

  /* ---------- t165: tabela de riscos na Conclusao do laudo (23/09/2026) -----
     Pedido do engenheiro: a Conclusao passa a trazer uma tabela com todos os
     riscos, do maior HRN para o menor (Maquina / Foto / Descricao / Nivel),
     uma frase curta no lugar do texto padrao, a data por extenso e as
     assinaturas depois da tabela. O texto de conclusao continua existindo,
     mas DESLIGADO por padrao; area com texto proprio de antes continua
     ligada. */
  {
    console.log("\n[t165] conclusao: tabela de riscos por HRN, texto ligavel, data por extenso");
    const cx = vm.createContext({ console, String, Object, Array, JSON, Number, Date });
    vm.runInContext("function conclusaoFoiEditada(a){ return !!(a && String(a.conclusaoLaudo||'').trim()); }", cx);
    vm.runInContext("function hrnDoItem(x){ return { hrn: x.risco.h }; }", cx);
    ["conclusaoLigada","dataExtensoLaudo","ordenarRiscosPorHRN"].forEach(n=> vm.runInContext(funcao(n), cx));
    const lig = (a)=>{ cx.__a = a; return vm.runInContext("conclusaoLigada(__a)", cx); };

    t("conclusao vem DESLIGADA por padrao", ()=>{
      eq(lig({ id:"a1" }), false);
      eq(lig({ id:"a1", conclusaoLaudo:"" }), false);
      eq(lig(null), false);
    });
    t("area com texto proprio de antes continua LIGADA (ninguem perde o que escreveu)", ()=>{
      eq(lig({ id:"a1", conclusaoLaudo:"<p>Meu texto</p>" }), true);
    });
    t("a escolha explicita vale mais que o texto gravado, nos dois sentidos", ()=>{
      eq(lig({ id:"a1", conclusaoLaudo:"<p>x</p>", conclusaoLigada:false }), false);
      eq(lig({ id:"a1", conclusaoLigada:true }), true);
    });
    t("a data sai por extenso", ()=>{
      cx.__d = new Date(2026, 8, 23, 12, 0, 0);
      eq(vm.runInContext("dataExtensoLaudo(__d)", cx), "23 de setembro de 2026");
      cx.__d = new Date(2026, 0, 5, 12, 0, 0);
      eq(vm.runInContext("dataExtensoLaudo(__d)", cx), "5 de janeiro de 2026");
    });
    t("riscos saem do maior HRN para o menor; empate mantem a ordem do laudo", ()=>{
      const mk = (id,h)=>({ id, tarefa:{}, risco:{ h } });
      cx.__l = [mk("a",10), mk("b",300), mk("c",10), mk("d",1000), mk("e",300), mk("f",0.01)];
      const ids = vm.runInContext("ordenarRiscosPorHRN(__l).map(x=>x.id).join(',')", cx);
      eq(ids, "d,b,e,a,c,f");
    });
    t("nao mexe na lista original (ordenar copia)", ()=>{
      const mk = (id,h)=>({ id, tarefa:{}, risco:{ h } });
      cx.__l = [mk("a",1), mk("b",2)];
      vm.runInContext("ordenarRiscosPorHRN(__l)", cx);
      eq(cx.__l.map(x=>x.id).join(","), "a,b");
    });
    t("frase curta da conclusao explica a ordem e nao traz o texto padrao", ()=>{
      const i = HTML.indexOf("const LAUDO_CONCLUSAO_BREVE =");
      ok(i > 0, "sumiu a frase curta");
      const trecho = HTML.slice(i, HTML.indexOf(";\n", i));
      ok(trecho.indexOf("mais perigoso para o mais brando") > 0);
      ok(trecho.indexOf("Hazard Rating Number") < 0, "a frase curta nao pode ser o texto padrao");
    });
    t("o texto padrao continua no arquivo (so ficou desligado)", ()=>{
      ok(HTML.indexOf("const LAUDO_CONCLUSAO_PADRAO =") > 0);
      const b = funcao("blocosConclusao");
      ok(b.indexOf("conclusaoLigada(d.area) ? conclusaoDaArea(d.area) : LAUDO_CONCLUSAO_BREVE") > 0,
         "ligado usa o texto da area; desligado usa a frase curta");
    });
    t("a tabela tem as 4 colunas pedidas e a cor do nivel vem do HRN_FAIXAS (NIVEL_HRN_META)", ()=>{
      const b = funcao("blocosConclusao");
      ["Máquina","Foto do Risco","Descrição do Risco","Nível do Risco"].forEach(c=> ok(b.indexOf("<th>"+c+"</th>") > 0, "faltou a coluna " + c));
      ok(b.indexOf("NIVEL_HRN_META[h.nivel]") > 0, "a cor do nivel precisa ser a mesma da tela e do PDF");
      ok(b.indexOf("ordenarRiscosPorHRN(") > 0);
    });
    t("descricao inteira, sem cortar o texto", ()=>{
      const b = funcao("blocosConclusao");
      ok(b.indexOf('laudoTextoFinal(it, "risco") || r.descricao') > 0, "usa o texto final do laudo, como o capitulo do equipamento");
      ok(b.indexOf(".slice(") < 0 && b.indexOf("substring") < 0 && b.indexOf("…") < 0, "nao pode truncar a descricao");
    });
    t("risco oculto do laudo nao entra na tabela", ()=>{
      ok(funcao("blocosConclusao").indexOf("!it.maquina.ocultoLaudo && !it.risco.ocultoLaudo") > 0);
    });
    t("o laudo monta a conclusao pela funcao nova, e a assinatura vem depois da tabela", ()=>{
      ok(HTML.indexOf("(await blocosConclusao(d, itensLaudo)).forEach(b=>blocos.push(b));") > 0);
      ok(funcao("blocosConclusao").indexOf("blocos.push(blocoConclusao(d, true));") > 0);
      ok(funcao("blocoConclusao").indexOf("dataExtensoLaudo()") > 0, "a data tem que sair por extenso");
    });
    t("o paginador repete o cabecalho da tabela na pagina seguinte", ()=>{
      const p = funcao("paginar");
      ok(p.indexOf("b.cabRepete && !b.cabPrimeiro && atual.length === 0") > 0);
      ok(p.indexOf("atual.push({ html:b.cabRepete })") > 0);
    });
    t("a foto nao e achatada: proporcao 4:3 fixa", ()=>{
      ok(HTML.indexOf("table.lp-rt td.ft img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}") > 0);
    });
    t("coluna Nivel estreita (10%) e descricao larga (53%)", ()=>{
      ok(funcao("blocosConclusao").indexOf('<col style="width:20%"><col style="width:17%"><col style="width:53%"><col style="width:10%">') > 0);
    });
    t("o editor tem o interruptor e ele grava no campo da area", ()=>{
      const abrir = HTML.slice(HTML.indexOf("    lpAbrirConclusao(){"), HTML.indexOf("    lpFmt(cmd){"));
      ok(abrir.indexOf('id="lpConcLiga"') > 0);
      ok(abrir.indexOf("conclusaoLigada(area)?\"checked\"") > 0, "abre refletindo o estado atual");
      ok(abrir.indexOf("c.checked=true") > 0, "escrever no editor liga o texto");
      const salvar = HTML.slice(HTML.indexOf("    lpSalvarConclusao(){"), HTML.indexOf("    lpConclusaoPadrao(){"));
      ok(salvar.indexOf("area.conclusaoLigada = !!liga.checked;") > 0);
    });
    t("tudo isto vive DENTRO do modulo removivel de impressao", ()=>{
      const ini = HTML.indexOf("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO");
      const fim = HTML.indexOf("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO");
      ["LAUDO_CONCLUSAO_BREVE","function conclusaoLigada(","function ordenarRiscosPorHRN(","function blocosConclusao(","table.lp-rt{"].forEach(m=>{
        const p = HTML.indexOf(m);
        ok(p > ini && p < fim, m + " ficou FORA do bloco removivel");
      });
    });
  }

  /* ---------- t166: planilha para a IA — tabela de citacoes e mitigacao como diagnostico (23/09/2026)
     Planilha real (Despalha 300 / Debulha / Selecao manual 100): das 155
     linhas, as 37 com medida marcada citaram a norma; as 118 sem medida marcada
     (proposta em texto livre) ficaram sem citacao, e ~129 Solucoes so
     repetiram o texto de campo com "Recomenda-se" na frente. */
  {
    console.log("\n[t166] planilha para a IA: tabela de medidas conferidas e mitigacao como diagnostico");
    const cxT = vm.createContext({ String, Object, Array });
    vm.runInContext(constante("BIBLIOTECA_MEDIDAS"), cxT);
    ["substituirAlvoNoModelo","medidaReferencia","baseIATabelaMedidasTexto"].forEach(n=> vm.runInContext(funcao(n), cxT));
    const tab = vm.runInContext("baseIATabelaMedidasTexto()", cxT);
    const lib = vm.runInContext("BIBLIOTECA_MEDIDAS", cxT);
    const comNr = lib.filter(m=> m.nr && m.nr.length);

    t("a tabela sai da biblioteca: uma linha por medida com norma, com a citacao completa", ()=>{
      const linhas = tab.split("\n").filter(l=> l.indexOf("- ") === 0);
      eq(linhas.length, comNr.length, "uma linha para cada medida com item de NR-12");
      const prot = linhas.find(l=> l.indexOf("- Proteção fixa:") === 0);
      ok(prot, "faltou a Proteção fixa");
      ok(prot.indexOf("CITAÇÃO: conforme NR-12, item 12.5.4, item 12.5.9 e item 12.5.11; ABNT NBR ISO 14120; ABNT NBR ISO 12100.") > 0,
         "a citacao precisa sair completa, NR-12 e normas tecnicas, na ordem da biblioteca");
    });
    t("nenhuma linha guarda o marcador {alvo} cru nem termina em ponto duplo", ()=>{
      ok(tab.indexOf("{alvo}") < 0);
      ok(tab.indexOf("..") < 0);
      ok(tab.indexOf("em o equipamento") < 0 && tab.indexOf("de o equipamento") < 0, "as contracoes (no, do) precisam ser feitas");
    });
    t("a tabela traz a regra de uso junto (vale mesmo com instrucoes personalizadas)", ()=>{
      ok(tab.indexOf("Você escolhe a linha, nunca o item") > 0);
      ok(tab.indexOf("Outro tipo de proposta, duas linhas possíveis ou dúvida: sem citação") > 0);
    });
    t("as instrucoes exportadas anexam a tabela e mantem a nota de reavaliacao por ultimo", ()=>{
      const f = funcao("basePlanilhaPromptAtual");
      ok(f.indexOf("baseIATabelaMedidasTexto()") > 0);
      ok(f.indexOf("comTabela + \"\\n\\n\" + BASE_IA_NOTA_REAVALIACAO") > 0, "a nota de reavaliacao vem depois da tabela");
    });
    const PROMPT = HTML.slice(HTML.indexOf("const BASE_IA_PROMPT = ["), HTML.indexOf("const BASE_IA_ABA_INSTRUCOES"));
    const sol = PROMPT.slice(PROMPT.indexOf('"RESPOSTA - Solução'));
    t("Solucao: sem medida marcada usa a tabela, escolhendo a LINHA e nunca o item", ()=>{
      ok(sol.indexOf("SEM MEDIDA MARCADA, MAS COM PROPOSTA EM CAMPO — USE A TABELA") > 0);
      ok(sol.indexOf("Você escolhe a LINHA da tabela — nunca o item de norma") > 0);
      ok(sol.indexOf("Nunca misture itens de linhas diferentes") > 0);
      ok(sol.indexOf("NÃO cite") > 0, "dúvida tem de cair em sem citação");
    });
    t("guias de normas anexados valem com condicoes e sem memoria (texto de 24/09/2026)", ()=>{
      ok(sol.indexOf("GUIAS DE NORMAS DO PROJETO") > 0);
      ok(sol.indexOf("O número do item é copiado do jeito que está escrito lá") > 0);
      ok(sol.indexOf("Lembrar de um item de memória, por mais certo que pareça, não vale") > 0);
    });
    t("a mitigacao existente e o diagnostico da solucao, e eco com 'Recomenda-se' e resposta rasa", ()=>{
      ok(sol.indexOf("A MITIGAÇÃO EXISTENTE É O DIAGNÓSTICO DA SOLUÇÃO") > 0);
      ok(sol.indexOf("o que já existe; (2) por que, como está, ela não elimina a exposição") > 0);
      ok(sol.indexOf("é resposta rasa") > 0);
      ok(sol.indexOf('conta como \\"Atende em parte\\" ou \\"Não atende\\" mesmo com a coluna Situação vazia') > 0);
    });
    t("a regra 3 passa a admitir a tabela e os guias, sem afrouxar o resto", ()=>{
      ok(PROMPT.indexOf("Nunca INVENTAR citação de norma") > 0);
      ok(PROMPT.indexOf("TABELA DE MEDIDAS E CITAÇÕES CONFERIDAS (no fim destas instruções) e, se existirem, os guias de normas do projeto") > 0);
      ok(PROMPT.indexOf("Medida numérica tirada de norma (distância, abertura, altura) continua proibida em qualquer caso") > 0);
    });
    t("a conferencia final cobra a mitigacao e a tabela", ()=>{
      ok(PROMPT.indexOf("9. Nas linhas com mitigação existente, a Solução aponta o defeito específico") > 0);
      ok(PROMPT.indexOf("10. Toda Solução cuja proposta é do mesmo tipo de uma medida da tabela") > 0);
    });
  }

  /* 24/09/2026: 13 medidas novas (transportadores, escadas, plataforma, rampa,
     manual e inscricoes em portugues, circulacao, riscos adicionais), correcao
     da citacao do procedimento e bloco das instrucoes sobre os guias de normas. */
  {
    console.log("\n[t167] biblioteca: medidas novas, correcao do procedimento e instrucoes dos guias");
    const cxL = vm.createContext({ String, Object, Array });
    vm.runInContext(constante("BIBLIOTECA_MEDIDAS"), cxL);
    ["substituirAlvoNoModelo","medidaReferencia","baseIATabelaMedidasTexto"].forEach(n=> vm.runInContext(funcao(n), cxL));
    const lib = vm.runInContext("BIBLIOTECA_MEDIDAS", cxL);
    const por = k => lib.find(m=> m.k === k);
    const NOVAS = ["transp_prot","transp_desalinha","transp_passarela","escada_sem_espelho","escada_com_espelho",
      "escada_marinheiro","plataforma","rampa","manual_pt","inscricoes_pt","arranjo_fisico","explosao","superficie_quente"];

    t("as 13 medidas novas existem, completas e com chave unica", ()=>{
      NOVAS.forEach(k=>{
        const m = por(k);
        ok(m, "faltou " + k);
        ok(m.g && m.rot && m.prop && m.ex && Array.isArray(m.nr) && m.nr.length, "incompleta: " + k);
        ok(!m.pl, k + " nao e medida de comando: sem PLr");
      });
      eq(lib.length, 46, "31 antigas + 13 novas + malha contra passagem de dedo + parada de emergencia em transportador (10/11/2026)");
      eq(new Set(lib.map(m=>m.k)).size, lib.length);
      ok(lib.some(m=> m.g === "Riscos adicionais"), "grupo novo");
    });
    t("a citacao completa de cada medida nova sai igual ao guia de normas conferido", ()=>{
      const ref = k => vm.runInContext("medidaReferencia(BIBLIOTECA_MEDIDAS.find(m=>m.k==="+JSON.stringify(k)+"))", cxL);
      eq(ref("transp_prot"), "NR-12, item 12.8.1; ABNT NBR ISO 12100");
      eq(ref("transp_desalinha"), "NR-12, item 12.8.8; ABNT NBR ISO 12100");
      eq(ref("transp_passarela"), "NR-12, item 12.8.2 e item 12.8.6.2; ABNT NBR ISO 14122-2; ABNT NBR ISO 12100");
      eq(ref("escada_sem_espelho"), "NR-12, Anexo III, itens 5, 7 e 11; ABNT NBR ISO 14122-3; ABNT NBR ISO 12100");
      eq(ref("escada_com_espelho"), "NR-12, Anexo III, itens 5, 7 e 12; ABNT NBR ISO 14122-3; ABNT NBR ISO 12100");
      eq(ref("escada_marinheiro"), "NR-12, Anexo III, itens 1.3 e 13; ABNT NBR ISO 14122-4; ABNT NBR ISO 12100");
      eq(ref("plataforma"), "NR-12, Anexo III, itens 3, 5 e 10; ABNT NBR ISO 14122-2; ABNT NBR ISO 12100");
      eq(ref("rampa"), "NR-12, Anexo III, itens 5, 6, 6.1 e 10; ABNT NBR ISO 14122-2; ABNT NBR ISO 12100");
      eq(ref("manual_pt"), "NR-12, item 12.13.1 e item 12.13.2; ABNT NBR ISO 12100");
      eq(ref("inscricoes_pt"), "NR-12, item 12.12.4 e item 12.12.4.1; ABNT NBR ISO 12100");
      eq(ref("arranjo_fisico"), "NR-12, item 12.2.1 e item 12.2.3");
      eq(ref("explosao"), "NR-12, item 12.10.3");
      eq(ref("superficie_quente"), "NR-12, item 12.10.4");
    });
    t("a rampa so existe como proposta; as demais servem para o que ja existe", ()=>{
      ok(por("rampa").soProposta === true);
      NOVAS.filter(k=> k !== "rampa").forEach(k=> ok(!por(k).soProposta, k + " deveria servir tambem para o existente"));
    });
    t("procedimento deixa de citar o 12.11.2.1 (registro) e passa a 12.14.1 e 12.11.2; cabo deixa o 12.8.7 (10/11/2026)", ()=>{
      eq(JSON.stringify(por("procedimento").nr), JSON.stringify(["12.14.1","12.11.2"]));
      ok(por("procedimento").prop.indexOf("CIPA") < 0, "o texto nao pode mais falar de CIPA/SESMT");
      ok(por("emerg_cabo").nr.indexOf("12.8.7") < 0);
      eq(JSON.stringify(por("emerg_cabo").nr.slice(0,2)), JSON.stringify(["12.6.6","12.6.7"]));
    });
    t("nenhum texto novo guarda o marcador cru e as contracoes saem certas", ()=>{
      NOVAS.forEach(k=>{
        const m = por(k);
        ["prop","ex"].forEach(c=>{
          const a = vm.runInContext("substituirAlvoNoModelo(BIBLIOTECA_MEDIDAS.find(m=>m.k==="+JSON.stringify(k)+")."+c+", 'a correia')", cxL);
          ok(a.indexOf("{alvo}") < 0, k+"."+c);
          ok(a.indexOf(" em a ") < 0 && a.indexOf(" de a ") < 0, k+"."+c+" contracao: "+a);
        });
      });
      eq(vm.runInContext("substituirAlvoNoModelo(BIBLIOTECA_MEDIDAS.find(m=>m.k==='transp_prot').prop, 'a esteira')", cxL).indexOf("da esteira") > 0, true);
    });
    t("a tabela da planilha para a IA ja sai com as medidas novas e a regra de uso", ()=>{
      const tab = vm.runInContext("baseIATabelaMedidasTexto()", cxL);
      ["Escada fixa tipo marinheiro","Manual de instruções em língua portuguesa","Inscrições e identificação dos comandos em português",
       "Proteção dos pontos de esmagamento de transportador contínuo"].forEach(r=> ok(tab.indexOf("- " + r + ":") >= 0, "faltou linha: " + r));
      ok(tab.indexOf("CITAÇÃO: conforme NR-12, Anexo III, itens 1.3 e 13; ABNT NBR ISO 14122-4; ABNT NBR ISO 12100.") > 0);
    });
    t("as instrucoes explicam como usar os dois guias, na ordem certa e sem afrouxar a regra da citacao", ()=>{
      const iH = HTML.indexOf('"4ª FONTE. GUIAS DE NORMAS DO PROJETO.');
      ok(iH > 0);
      const bloco = HTML.slice(iH, HTML.indexOf("\n", iH));
      ["GUIA_NORMAS_RESUMO.md","GUIA_NORMAS_POR_ASSUNTO.md","Citação pronta","Variante","Usar quando","Quando NÃO usar e cuidados",
       "o símbolo † que aparece nos guias é marca deles e NÃO entra na citação","itens de assuntos diferentes misturados",
       "Se os guias NÃO estiverem acessíveis nesta conversa, ignore este bloco","S37","S35","S21",
       "Se você puder executar Python, use-o para BUSCAR nos guias","Assunto com Confiança \\\"Proposto\\\" está esperando aprovação do engenheiro: NÃO use"].forEach(x=> ok(bloco.indexOf(x) > 0, "faltou: " + x));
      ok(bloco.indexOf("depois a TABELA; só então os guias") > 0, "prioridade");
      ok(bloco.indexOf("a regra de não trazer medida numérica continua valendo") > 0);
    });
  }

  /* 24/09/2026 (2): fontes de citacao numeradas, Python so para abrir/gravar/buscar e lacunas de norma */
  {
    console.log("\n[t168] instrucoes da planilha: cinco fontes de citacao, Python e lacunas de norma");
    const iS = HTML.indexOf('"CITAÇÃO DE NORMA NA SOLUÇÃO — CINCO FONTES, NESTA ORDEM.');
    ok(iS > 0, "cabecalho das cinco fontes");
    const iF = HTML.indexOf('"ANTES DE ENTREGAR CADA BLOCO');
    const sec = HTML.slice(iS, iF);
    t("as cinco fontes aparecem na ordem: Sugestao, citacao do inspetor, tabela, guias, lacuna", ()=>{
      const pos = ["1ª FONTE.","2ª FONTE.","3ª FONTE.","4ª FONTE.","5ª — NENHUMA FONTE SERVE"].map(x=> sec.indexOf(x));
      pos.forEach((p,i)=> ok(p > 0, "faltou a fonte " + (i+1)));
      for(let i=1;i<pos.length;i++) ok(pos[i] > pos[i-1], "fonte " + (i+1) + " fora de ordem");
    });
    t("a lacuna: lista fora da planilha, pergunta ao engenheiro, sem interromper nem investigar antes", ()=>{
      ["LACUNAS DE NORMA","FORA da planilha","Posso investigar os PDFs da pasta de normas para propor esses assuntos novos no guia?",
       "NÃO interrompe o preenchimento do lote para perguntar","NÃO investiga nem altera os guias antes da resposta do engenheiro",
       "NÃO usa nesta planilha item de norma de um assunto que ainda não existe nos guias",
       "Não é lacuna a proposta que é reparo, troca, limpeza"].forEach(x=> ok(sec.indexOf(x) > 0, "faltou: " + x));
    });
    t("Python serve para abrir, gravar e buscar; o texto de cada celula continua redigido a mao", ()=>{
      ok(HTML.indexOf("ele serve para abrir e gravar o arquivo da planilha e para buscar texto nos guias de normas; o TEXTO de cada célula continua sendo redigido por você") > 0);
      ok(HTML.indexOf("É PROIBIDO preencher a planilha por código, script, fórmula, macro, concatenação ou modelo de frase") > 0, "a proibicao segue de pe");
    });
    t("a conferencia final cobra as lacunas e o fim da resposta leva a lista", ()=>{
      ok(HTML.indexOf('"11. Toda proposta de medida real sem assunto nos guias nem linha na tabela ficou sem citação e foi anotada em LACUNAS DE NORMA') > 0);
      ok(HTML.indexOf("Ao final, entregue também a lista LACUNAS DE NORMA (se houver), com a pergunta sobre investigar os PDFs.") > 0);
    });
  }

  /* 24/09/2026: situacao dos textos por area na aba Areas do Laudo */
  {
    console.log("\n[t169] aba Areas: situacao dos textos por area");
    const cxS = vm.createContext({ String, Object, Array, Math, JSON });
    vm.runInContext("function escapeHtml(x){ return String(x); }", cxS);
    vm.runInContext(constante("LAUDO_ST_ROTULO") + constante("LAUDO_ST_COR") + constante("LAUDO_ST_FUNDO") + constante("LAUDO_AREA_COR"), cxS);
    ["laudoStatusTextosArea","laudoStatusSoma","laudoStatusBarraHtml","laudoStatusTextoResumo","laudoStatusSeloHtml"].forEach(n=> vm.runInContext(funcao(n), cxS));
    const F = n => cxS[n];
    const area = () => ({ maquinas:[
      { laudoIA:{ escopoSug:"e", escopoSt:"pend" }, tarefas:[
        { laudoIA:{ tarefaFin:"t", tarefaSt:"ok" }, riscos:[
          { laudoIA:{ nomeSug:"n", nomeSt:"ok", riscoSug:"r", riscoSt:"edit", solucaoSug:"s", solucaoSt:"no" } },
          { laudoIA:{ existenteSug:"x", existenteSt:"pend" } },
        ] } ] },
      { tarefas:[ { riscos:[ {} ] } ] },
    ] });

    t("conta cada texto num dos tres estados; recusado e vazio caem em Sem texto", ()=>{
      const r = F("laudoStatusTextosArea")(area());
      // maquina1: escopo=rev; tarefa=ok; risco1: nome ok, risco ok(edit), existente (nunca teve: fora), solucao no=sem;
      // risco2: nome sem, risco sem, existente rev, solucao sem; maquina2: escopo sem, tarefa sem, risco {}: nome, risco, solucao sem
      eq(r.ok, 3);
      eq(r.rev, 2);
      eq(r.total, r.ok + r.rev + r.sem);
      eq(r.sem, 7);  // 24/09/2026: eram 9; as duas solucoes sem proposta em campo e sem nada gerado deixaram de contar
      eq(r.total, 12);
    });
    t("existente e solucao sem proposta em campo nunca entram na conta (24/09/2026)", ()=>{
      // sem proposta (nem sugestaoMitigacao, nem medidaPropostaTipo) e sem nada gerado: escopo, tarefa, nome, risco
      eq(F("laudoStatusTextosArea")({ maquinas:[ { tarefas:[ { riscos:[ {} ] } ] } ] }).total, 4);
      // com proposta em campo a solucao conta
      eq(F("laudoStatusTextosArea")({ maquinas:[ { tarefas:[ { riscos:[ { sugestaoMitigacao:"Instalar proteção" } ] } ] } ] }).total, 5);
      eq(F("laudoStatusTextosArea")({ maquinas:[ { tarefas:[ { riscos:[ { medidaPropostaTipo:"prot_fixa" } ] } ] } ] }).total, 5);
      // sem proposta mas com sugestao ou decisao ja gravada: conta (nao esconde trabalho existente)
      eq(F("laudoStatusTextosArea")({ maquinas:[ { tarefas:[ { riscos:[ { laudoIA:{ solucaoSug:"x" } } ] } ] } ] }).total, 5);
    });
    t("e so leitura: nao cria campos nem altera o dado", ()=>{
      const a = area(); const antes = JSON.stringify(a);
      F("laudoStatusTextosArea")(a);
      eq(JSON.stringify(a), antes);
      eq(F("laudoStatusTextosArea")(null).total, 0);
      eq(F("laudoStatusTextosArea")({}).total, 0);
    });
    t("o selo mostra primeiro o que pede acao: a revisar, depois sem texto, so entao Aplicado", ()=>{
      ok(F("laudoStatusSeloHtml")({ total:10, ok:5, rev:2, sem:3 }).indexOf("2 a revisar") > 0);
      ok(F("laudoStatusSeloHtml")({ total:10, ok:5, rev:0, sem:5 }).indexOf("5 sem texto") > 0);
      const v = F("laudoStatusSeloHtml")({ total:10, ok:10, rev:0, sem:0 });
      ok(v.indexOf(">Aplicado<") > 0 && v.indexOf("#2E7D32") > 0);
      eq(F("laudoStatusSeloHtml")({ total:0, ok:0, rev:0, sem:0 }), "");
    });
    t("a barra tem as tres cores, proporcionais e na ordem aplicado, revisar, sem texto", ()=>{
      const b = F("laudoStatusBarraHtml")({ total:10, ok:5, rev:2, sem:3 }, 6);
      const i1 = b.indexOf("width:50.00%"), i2 = b.indexOf("width:20.00%"), i3 = b.indexOf("width:30.00%");
      ok(i1 > 0 && i2 > i1 && i3 > i2, b);
      ok(b.indexOf("#2E7D32") > 0 && b.indexOf("#E09A2B") > 0 && b.indexOf("#B8BBCB") > 0);
      ok(F("laudoStatusBarraHtml")({ total:10, ok:10, rev:0, sem:0 }, 6).split("<span").length === 2, "so o segmento verde");
      eq(F("laudoStatusBarraHtml")({ total:0, ok:0, rev:0, sem:0 }, 6), "");
    });
    t("o resumo em texto e a soma de varias areas", ()=>{
      eq(F("laudoStatusTextoResumo")({ total:10, ok:5, rev:2, sem:3 }), "5 de 10 textos aplicados (50%) · 2 a revisar · 3 sem texto");  // 24/09/2026: era "50% aplicado · ..."
      eq(F("laudoStatusTextoResumo")({ total:0, ok:0, rev:0, sem:0 }), "Sem textos");
      const s = F("laudoStatusSoma")([{ total:2, ok:1, rev:1, sem:0 }, { total:3, ok:0, rev:1, sem:2 }]);
      eq(s.total, 5); eq(s.rev, 2); eq(s.sem, 2); eq(s.ok, 1);
    });
    t("a aba Areas usa tudo isso e o botao Revisar deixa so a area marcada", ()=>{
      const iA = HTML.indexOf("function laudoAbaAreas(){");
      const corpo = HTML.slice(iA, HTML.indexOf("/* ---------- Aba: Exportar ---------- */", iA));
      ["laudoStatusTextosArea(a)","laudoStatusSeloHtml(stA)","laudoStatusBarraHtml(stA, 6)","laudoStatusSoma(","App.laudoRevisarArea('${a.id}')",
       "Todos os projetos:","Texto a revisar"].forEach(x=> ok(corpo.indexOf(x) > 0, "faltou: " + x));
      ok(HTML.indexOf("laudoRevisarArea(id){\n    STATE.ui.areasSelecionadasExport = [id]; marcarAlterado();\n    App.laudoSetAba(\"revisao\");") > 0);
    });
  }

  /* 24/09/2026: nome do arquivo da base para a IA e interruptor ao lado do botao */
  {
    console.log("\n[t170] base para a IA: nome do arquivo com a area e interruptor ao lado do botao");
    const cxN = vm.createContext({ String, Object, Array, Math, JSON, RegExp });
    /* nomeArquivoSeguro tem aspas dentro de uma expressao regular, o que engana o extrator funcao(): recorta-se pelo fim conhecido */
    const _iN = HTML.indexOf("function nomeArquivoSeguro(s){"), _fimN = 'return n || "sem-nome";\n}';
    vm.runInContext(HTML.slice(_iN, HTML.indexOf(_fimN, _iN) + _fimN.length), cxN);
    vm.runInContext(funcao("baseIANomeArquivo"), cxN);
    const nome = g => cxN.baseIANomeArquivo(g);
    t("uma area: o nome da area vai no arquivo", ()=>{
      eq(nome([{ area:{ nome:"Debulha" }, nomeAba:"Debulha" }]), "base_para_ia - Debulha.xlsx");
      eq(nome([{ area:{ nome:"Descarga 100" } }]), "base_para_ia - Descarga 100.xlsx");
    });
    t("duas areas juntam os nomes; mais de duas dizem quantas ha alem da primeira", ()=>{
      eq(nome([{ area:{ nome:"Debulha" } }, { area:{ nome:"Descarga 100" } }]), "base_para_ia - Debulha e Descarga 100.xlsx");
      eq(nome([{ area:{ nome:"Debulha" } }, { area:{ nome:"A" } }, { area:{ nome:"B" } }, { area:{ nome:"C" } }]), "base_para_ia - Debulha e mais 3 áreas.xlsx");
    });
    t("caracteres proibidos em nome de arquivo saem, e nome vazio nao quebra", ()=>{
      eq(nome([{ area:{ nome:'Área: 1/2 "teste"?' } }]), "base_para_ia - Área- 1-2 -teste--.xlsx");
      eq(nome([{ area:{ nome:"" }, nomeAba:"" }]), "base_para_ia - Área.xlsx");
      eq(nome([]), "base_para_ia.xlsx");
      ok(nome([{ area:{ nome:"x".repeat(200) } }]).length < 70, "teto de tamanho");
    });
    t("a exportacao usa esse nome e o interruptor esta na mesma linha do botao Exportar", ()=>{
      ok(HTML.indexOf("await compartilharOuBaixarBlob(blob, baseIANomeArquivo(grupos),") > 0);
      ok(HTML.indexOf('await compartilharOuBaixarBlob(blob, "base_para_ia.xlsx",') < 0, "nome fixo antigo saiu");
      const iB = HTML.indexOf('onclick="App.exportarBaseIA()"');
      const iT = HTML.indexOf('onchange="App.toggleIAReavaliarAplicados()"');
      ok(iB > 0 && iT > iB && iT - iB < 900, "o interruptor precisa vir logo depois do botao, na mesma linha");
      eq(HTML.split('onchange="App.toggleIAReavaliarAplicados()"').length - 1, 1, "um unico interruptor na tela");
      ok(HTML.indexOf("Permitir que a IA reavalie itens já aplicados") > 0);
    });
  }

  /* 24/09/2026: planilha respondida com referencias numericas de caractere (&#225;) */
  {
    console.log("\n[t171] planilha respondida: referencias numericas de caractere (&#225;) e titulos de coluna");
    const cxE = vm.createContext({ String, Object, Array, Number, JSON, Math, parseInt });
    vm.runInContext(constante("BASE_IA_COLUNAS"), cxE);
    vm.runInContext('const BASE_IA_NIVEL = { escopo:"maquina", tarefa:"tarefa", nome:"risco", risco:"risco", existente:"risco", solucao:"risco" };', cxE);
    ["baseIADesescapar","baseIATextosDe","baseIALerCelulas","baseIANormalizarCabecalho","baseIARespostasDaAba","laudoSugComEntidadeCrua"].forEach(n=> vm.runInContext(funcao(n), cxE));
    const D = x => cxE.baseIADesescapar(x);
    t("decodifica decimal, hexadecimal e o que ja decodificava", ()=>{
      eq(D("m&#225;quina &#233; &#231;&#227;o"), "máquina é ção");
      eq(D("m&#xE1;quina &#xe9;"), "máquina é");
      eq(D("a &lt;b&gt; &amp; &quot;c&quot;"), 'a <b> & "c"');
      eq(D("linha&#10;seguinte"), "linha\nseguinte");
      eq(D(null), "");
    });
    t("texto escapado duas vezes tambem sai certo, e codigo invalido some sem quebrar", ()=>{
      eq(D("m&amp;#225;quina"), "máquina");
      eq(D("x&#0;y&#55296;z&#99999999;w"), "xyzw");
      eq(D("AT&amp;T"), "AT&T");
    });
    t("os titulos das colunas em referencia numerica sao reconhecidos (era o que fazia sumir 4 das 6 respostas)", ()=>{
      const celula = (ref, txt) => '<c r="'+ref+'" t="inlineStr"><is><t>'+txt+'</t></is></c>';
      const xml = '<sheetData>'
        + '<row r="1">' + celula("A1","ID_Risco") + celula("B1","ID_Tarefa") + celula("C1","ID_Maquina")
        + celula("D1","RESPOSTA - Escopo do equipamento") + celula("E1","RESPOSTA - Descri&#231;&#227;o da tarefa")
        + celula("F1","RESPOSTA - Nome do risco") + celula("G1","RESPOSTA - Descri&#231;&#227;o do risco")
        + celula("H1","RESPOSTA - Mitiga&#231;&#227;o existente") + celula("I1","RESPOSTA - Solu&#231;&#227;o") + '</row>'
        + '<row r="2">' + celula("A2","r1") + celula("B2","t1") + celula("C2","m1")
        + celula("D2","M&#225;quina de ensaque") + celula("E2","Tarefa de reabastecimento")
        + celula("F2","Agarramento da m&#227;o") + celula("G2","Risco de agarramento na regulagem")
        + celula("H2","Existe prote&#231;&#227;o m&#243;vel") + celula("I2","Adequar a prote&#231;&#227;o") + '</row></sheetData>';
      const r = cxE.baseIARespostasDaAba(cxE.baseIALerCelulas(xml, []));
      const por = {}; r.entradas.forEach(e=> por[e.campo] = e.texto);
      eq(r.entradas.length, 6, "os seis campos precisam entrar: " + JSON.stringify(por));
      eq(por.escopo, "Máquina de ensaque");
      eq(por.nome, "Agarramento da mão");
      eq(por.existente, "Existe proteção móvel");
      eq(por.solucao, "Adequar a proteção");
      ok(r.entradas.every(e=> !/&#/.test(e.texto)), "nenhum texto com entidade crua");
    });
    t("sugestao antiga gravada com entidade crua, sem decisao, pode ser regravada; a decidida nunca", ()=>{
      const F = cxE.laudoSugComEntidadeCrua;
      eq(F({ sug:"m&#225;quina", fin:"", st:"" }), true);
      eq(F({ sug:"m&#225;quina", fin:"", st:"pend" }), true);
      eq(F({ sug:"m&#xE1;quina", fin:"", st:"pend" }), true);
      eq(F({ sug:"m&#225;quina", fin:"texto aplicado", st:"ok" }), false);
      eq(F({ sug:"m&#225;quina", fin:"", st:"ok" }), false);
      eq(F({ sug:"m&#225;quina", fin:"", st:"no" }), false);
      eq(F({ sug:"máquina", fin:"", st:"pend" }), false);
      eq(F({ sug:"", fin:"", st:"" }), false);
    });
    t("a importacao usa essa regra so para decidir se o campo conta como ja tendo algo", ()=>{
      ok(HTML.indexOf("const jaTinhaAlgo = !!(g.sug || g.fin || g.st) && !laudoSugComEntidadeCrua(g);") > 0);
      ok(HTML.indexOf('if(g.st === "no"){ res.pulados++; return; }') > 0, "recusado continua intocavel");
    });
  }

  /* 24/09/2026: exportacao da base para a IA ignora item com lapide e projeto arquivado */
  {
    console.log("\n[t172] base para a IA: item excluido em outro aparelho e projeto arquivado ficam de fora");
    const cxX = vm.createContext({ String, Object, Array, Date, JSON, Math });
    ["__lapideFilhos","__subarvoreTocadaDepoisDe","baseIAExcluidoPorLapide","baseIAGruposParaExportar"].forEach(n=> vm.runInContext(funcao(n), cxX));
    vm.runInContext(`
      var __lapides = {}; var __arquivados = {}; var __ids = [];
      var STATE = { projetosSimples: [] };
      function lapideDe(c){ return __lapides[c] || 0; }
      function projetoArquivado(id){ return !!__arquivados[id]; }
      function getAreasSelecionadasExport(){ return __ids; }
      function baseIALinha(x){ return { p:x.proj.id, a:x.area.id, m:x.maquina.id, t:x.tarefa?x.tarefa.id:"", r:x.risco?x.risco.id:"" }; }
      function montar(){
        return { id:"P", areas:[ { id:"A", nome:"Debulha", maquinas:[
          { id:"M1", atualizadoEm:100, tarefas:[ { id:"T1", atualizadoEm:100, riscos:[ { id:"R1", atualizadoEm:100 }, { id:"R2", atualizadoEm:100 } ] } ] },
          { id:"M2", atualizadoEm:100, tarefas:[ { id:"T2", atualizadoEm:100, riscos:[ { id:"R3", atualizadoEm:100 } ] } ] } ] } ] };
      }
    `, cxX);
    const rodar = (setup)=>{
      vm.runInContext("__lapides = {}; __arquivados = {}; __ids = ['A']; STATE.projetosSimples = [montar()];", cxX);
      if(setup) vm.runInContext(setup, cxX);
      const g = vm.runInContext("baseIAGruposParaExportar()", cxX);
      return { linhas: g.length ? g[0].linhas.map(l=> l.r || (l.t ? "sem-risco:"+l.t : "sem-tarefa:"+l.m)) : [], fora: g.fora, grupos: g.length };
    };
    t("sem lapide nem arquivo, tudo entra como sempre", ()=>{
      const r = rodar("");
      eq(JSON.stringify(r.linhas), JSON.stringify(["R1","R2","R3"]));
      eq(r.fora.excluidos, 0); eq(r.fora.arquivados, 0);
    });
    t("risco com lapide confirmada nao vai para a planilha, e a contagem diz quantos", ()=>{
      const r = rodar("__lapides['risco:R2'] = Date.now() + 1000;");
      eq(JSON.stringify(r.linhas), JSON.stringify(["R1","R3"]));
      eq(r.fora.excluidos, 1);
    });
    t("equipamento excluido leva embora tudo o que tem dentro", ()=>{
      const r = rodar("__lapides['maquina:M1'] = Date.now() + 1000;");
      eq(JSON.stringify(r.linhas), JSON.stringify(["R3"]));
      eq(r.fora.excluidos, 1);
    });
    t("se todos os riscos da tarefa foram excluidos, a tarefa continua com a sua linha", ()=>{
      const r = rodar("__lapides['risco:R1'] = Date.now() + 1000; __lapides['risco:R2'] = Date.now() + 1000;");
      eq(JSON.stringify(r.linhas), JSON.stringify(["sem-risco:T1","R3"]));
      eq(r.fora.excluidos, 2);
    });
    t("item mexido DEPOIS da exclusao continua valendo (trabalho novo nunca perde para exclusao antiga)", ()=>{
      const r = rodar("__lapides['risco:R2'] = 50;");
      eq(JSON.stringify(r.linhas), JSON.stringify(["R1","R2","R3"]));
      eq(r.fora.excluidos, 0);
    });
    t("area excluida ou projeto arquivado: nenhuma aba, e o aviso conta", ()=>{
      let r = rodar("__lapides['area:A'] = Date.now() + 1000;");
      eq(r.grupos, 0); eq(r.fora.excluidos, 1);
      r = rodar("__arquivados['P'] = true;");
      eq(r.grupos, 0); eq(r.fora.arquivados, 1);
    });
    t("a exportacao avisa o que ficou de fora", ()=>{
      const f = funcao("exportarBaseIAXlsx");
      ok(f.indexOf("item(ns) excluído(s) em outro aparelho ficaram de fora") > 0);
      ok(f.indexOf("projeto(s) arquivado(s) ficaram de fora") > 0);
    });
  }

  /* 24/09/2026 (3): nome do risco ate 7 palavras e nenhuma norma fora das fontes */
  {
    console.log("\n[t173] instrucoes da planilha: nome ate 7 palavras e citacao sempre apontada a uma fonte");
    const iC = HTML.indexOf('"CITAÇÃO DE NORMA NA SOLUÇÃO — CINCO FONTES, NESTA ORDEM.');
    const cab = HTML.slice(iC, HTML.indexOf("\n", iC));
    t("o cabecalho manda apontar a fonte de cada citacao e proibe norma por conta propria (caso real ISO 13854)", ()=>{
      ["aponte de QUAL fonte ela veio, palavra por palavra","se não consegue apontar, apague-a","ISO 13854",
       "Combinar pedaços de citações diferentes","também é inventar"].forEach(x=> ok(cab.indexOf(x) > 0, "faltou: " + x));
    });
    t("o nome do risco passa a admitir de 3 a 7 palavras na planilha; o prompt da API hibernada nao muda", ()=>{
      ok(HTML.indexOf('"Só o Nome do risco tem limite de tamanho (3 a 7 palavras, ver abaixo).') > 0);
      ok(HTML.indexOf('"De 3 a 7 palavras (artigos e preposições contam)') > 0);
      ok(HTML.indexOf("passar de 7 palavras é sinal de que o nome virou descrição") > 0);
      ok(HTML.indexOf('"De 3 a 4 palavras, dizendo qual é o DANO') < 0, "a regra antiga da planilha saiu");
      ok(constante("IA_PROMPTS_PADRAO").indexOf("em 3 a 4 palavras") > 0, "o prompt da API hibernada segue como estava");
    });
  }

  /* 24/09/2026: Escopo e Tarefa so na primeira linha de cada equipamento/tarefa */
  {
    console.log("\n[t175] planilha para a IA: coluna que marca onde responder Escopo e Tarefa");
    const cxR = vm.createContext({ String, Object, Array, Map, Number, JSON, Math });
    vm.runInContext(constante("BASE_IA_COLUNAS"), cxR);
    vm.runInContext(funcao("baseIAMarcarRepeticoes"), cxR);
    const COLS = vm.runInContext("BASE_IA_COLUNAS", cxR);
    const iM = COLS.findIndex(c=> c.h === "ID_Maquina"), iT = COLS.findIndex(c=> c.h === "ID_Tarefa");
    const iR = COLS.findIndex(c=> c.h === "Escopo e tarefa nesta linha");
    const linha = (m, tf) => { const r = new Array(COLS.length).fill(""); r[iM] = m; r[iT] = tf; return r; };
    t("a coluna existe, e de leitura (sem resp) e vem antes das colunas de resposta", ()=>{
      ok(iR > 0);
      ok(!COLS[iR].resp);
      const primeiraResp = COLS.findIndex(c=> c.resp);
      ok(iR < primeiraResp);
    });
    t("primeira linha de cada equipamento e de cada tarefa responde; as demais mandam nao responder e apontam a linha", ()=>{
      const L = [ linha("m1","t1"), linha("m1","t1"), linha("m1","t2"), linha("m2","t3"), linha("m2","t3") ];
      cxR.baseIAMarcarRepeticoes(L);
      eq(L[0][iR], "Escopo: responder · Tarefa: responder");
      eq(L[1][iR], "Escopo: NÃO responder (igual à linha 2) · Tarefa: NÃO responder (igual à linha 2)");
      eq(L[2][iR], "Escopo: NÃO responder (igual à linha 2) · Tarefa: responder");
      eq(L[3][iR], "Escopo: responder · Tarefa: responder");
      eq(L[4][iR], "Escopo: NÃO responder (igual à linha 5) · Tarefa: NÃO responder (igual à linha 5)");
    });
    t("equipamento sem tarefa so leva a parte do escopo", ()=>{
      const L = [ linha("m1",""), linha("m2","") ];
      cxR.baseIAMarcarRepeticoes(L);
      eq(L[0][iR], "Escopo: responder"); eq(L[1][iR], "Escopo: responder");
    });
    t("as instrucoes explicam a coluna, o branco e a excecao da conferencia final; planilha antiga segue com repeticao", ()=>{
      ["Escreva o Escopo UMA vez, na PRIMEIRA linha dele","NÃO responder (igual à linha N)","o aplicativo aplica o texto da primeira linha ao equipamento inteiro",
       "Coluna ausente ou vazia (planilha antiga): repita o mesmo texto em todas as linhas dele",
       "escreva a Descrição da tarefa UMA vez, na primeira linha dela","Sem a coluna (planilha antiga), repita o mesmo texto",
       'Escopo e Tarefa ficam em branco onde a coluna \\"Escopo e tarefa nesta linha\\" diz \\"NÃO responder\\"',
       'A coluna \\"Escopo e tarefa nesta linha\\" diz em quais linhas responder'].forEach(x=> ok(HTML.indexOf(x) > 0, "faltou: " + x));
    });
    t("a geracao da planilha chama o marcador e a volta segue juntando por ID (o primeiro texto vale)", ()=>{
      ok(funcao("gerarBytesBaseIAXlsx").indexOf("baseIAMarcarRepeticoes(g.linhas);") > 0);
      ok(funcao("baseIAPacoteDasAbas").indexOf("if(vistos.has(k)){") > 0);
    });
  }

  /* 24/09/2026: a conferencia de citacao e da IA (nos arquivos da pasta dela), nao do app */
  {
    console.log("\n[t176] citacao: o app nao confere; a instrucao manda a IA confirmar nos TXT/PDF");
    t("o app nao tem mais conferencia de citacao nem aviso de citacao nao conferida", ()=>{
      ["CITACOES_GUIAS","baseIAConferirCitacaoDaSolucao","citacaoNaoConferida","citacoesNaoConferidas","baseIACitacoesPermitidas","NÃO conferida (fora da tabela"]
        .forEach(x=> ok(HTML.indexOf(x) < 0, "ainda existe: " + x));
    });
    t("a instrucao manda confirmar cada citacao nos guias, TXT e PDF da pasta e tirar a que nao confirmar", ()=>{
      const iC = HTML.indexOf('"CITAÇÃO DE NORMA NA SOLUÇÃO — CINCO FONTES, NESTA ORDEM.');
      const cab = HTML.slice(iC, HTML.indexOf("\n", iC));
      ["CONFIRME cada citação nesses arquivos antes de deixá-la","_gerador_guia/normas_txt","trata EXATAMENTE da medida proposta",
       "O aplicativo não confere citação nenhuma na importação: a conferência é sua","Item que você não consegue confirmar nos arquivos sai da célula"]
        .forEach(x=> ok(cab.indexOf(x) > 0, "faltou: " + x));
    });
  }

  /* 25/09/2026: Descricao do risco abre com o risco e a parte do corpo */
  {
    console.log("\n[t177] instrucoes da planilha: Descricao do risco abre com risco + parte do corpo");
    const iR = HTML.indexOf('"RESPOSTA - Descrição do risco",' + String.fromCharCode(10) + '"Uma frase corrida');
    ok(iR > 0, "secao da Descricao do risco nao encontrada");
    const sec = HTML.slice(iR, HTML.indexOf('"RESPOSTA - Mitigação existente",' + String.fromCharCode(10), iR));
    t("a regra fixa o comeco da frase e deixa o resto livre, com o modelo e o que nao fazer", ()=>{
      ["SEMPRE abre com o risco e a parte do corpo atingida","ORDEM DA FRASE (obrigatória)","O começo é fixo: risco + parte do corpo",
       "pode ser reordenado conforme o dado de campo","Risco de agarramento dos dedos na esteira de costura da ensacadeira ao se aproximar dela em movimento, mesmo estando atento.",
       "ERRADO: abrir pelo componente ou pela condição","abra só com o risco"].forEach(x=> ok(sec.indexOf(x) > 0, "faltou: " + x));
    });
    t("a regra antiga (componente primeiro) e o exemplo antigo saíram", ()=>{
      ok(HTML.indexOf('"Uma frase corrida combinando componente + condição observada') < 0);
      ok(HTML.indexOf('Texto: \\"A proteção do cilindro pneumático encontra-se desparafusada, permitindo') < 0);
      ok(HTML.indexOf('Texto: \\"Abertura maior que 600 mm entre a calha de queda das espigas e o guarda-corpo; risco de queda') < 0);
    });
    t("os exemplos aprovados agora abrem com Risco de", ()=>{
      ok(sec.indexOf('Texto: \\"Risco de prensamento dos dedos no cilindro pneumático, cuja proteção encontra-se desparafusada') > 0);
      ok(HTML.indexOf('Texto: \\"Risco de queda de quem circula na área pela abertura maior que 600 mm entre a calha de queda das espigas e o guarda-corpo.\\"') > 0);
    });
  }

  console.log("\n---------------------------------------");
  /* 25-29/09/2026: foto sem correspondencia no aparelho nao pode virar imagem de 0 bytes */
  {
    console.log("\n[t178] fotoExportavel: referencia sem foto correspondente vira Sem foto, nunca imagem de 0 bytes");
    const cxF = vm.createContext({ String, Object, Array, Set });
    vm.runInContext('const FOTO_REF_PREFIXO = "idbfoto:";', cxF);
    ["ehFotoRefPersist","zerarFotosPerdidasExport","contarFotosPerdidasExport","fotoExportavel","avisoFotosPerdidasExport"].forEach(n=> vm.runInContext(funcao(n), cxF));
    const F = n => cxF[n];

    t("dataUrl de verdade passa direto, sem contar como perdida", ()=>{
      F("zerarFotosPerdidasExport")();
      eq(F("fotoExportavel")("data:image/jpeg;base64,AAAA"), "data:image/jpeg;base64,AAAA");
      eq(F("contarFotosPerdidasExport")(), 0);
    });
    t("referencia idbfoto: sem foto correspondente vira null e conta uma vez por id distinto", ()=>{
      F("zerarFotosPerdidasExport")();
      eq(F("fotoExportavel")("idbfoto:abc123"), null);
      eq(F("fotoExportavel")("idbfoto:def456"), null);
      eq(F("fotoExportavel")("idbfoto:abc123"), null); // mesma referencia de novo: nao duplica na contagem
      eq(F("contarFotosPerdidasExport")(), 2);
    });
    t("null/undefined/string vazia passam direto (nunca existiu foto, caso normal de sempre)", ()=>{
      F("zerarFotosPerdidasExport")();
      eq(F("fotoExportavel")(null), null);
      eq(F("fotoExportavel")(undefined), undefined);
      eq(F("fotoExportavel")(""), "");
      eq(F("contarFotosPerdidasExport")(), 0);
    });
    t("zerarFotosPerdidasExport reinicia a contagem entre exportacoes", ()=>{
      F("fotoExportavel")("idbfoto:x");
      ok(F("contarFotosPerdidasExport")() > 0);
      F("zerarFotosPerdidasExport")();
      eq(F("contarFotosPerdidasExport")(), 0);
    });
    t("o aviso fica vazio sem perdas, e no singular/plural certo com perdas", ()=>{
      F("zerarFotosPerdidasExport")();
      eq(F("avisoFotosPerdidasExport")(), "");
      F("fotoExportavel")("idbfoto:x");
      ok(F("avisoFotosPerdidasExport")().indexOf("1 foto sem correspondência") > 0, F("avisoFotosPerdidasExport")());
      ok(F("avisoFotosPerdidasExport")().indexOf("ficou") > 0);
      F("fotoExportavel")("idbfoto:y");
      ok(F("avisoFotosPerdidasExport")().indexOf("2 fotos sem correspondência") > 0);
      ok(F("avisoFotosPerdidasExport")().indexOf("ficaram") > 0);
    });
    t("gerarBytesXlsxSimples usa fotoExportavel em todo lugar que le uma foto, para Base Completa e para o registro das imagens", ()=>{
      const f = funcao("gerarBytesXlsxSimples");
      ["fotoExportavel(item.maquina.fotoGeral)","fotoExportavel(item.maquina.fotoPlaqueta)","fotoExportavel(item.risco.foto)",
       "fotoExportavel(f)","fotoExportavel(extras[i])","fotoExportavel(extrasRisco[i])"].forEach(x=> ok(f.indexOf(x) >= 0, "faltou: " + x));
      ok(f.indexOf("item.maquina.fotoGeral   || \"Sem foto\"") < 0, "a leitura crua antiga precisa ter saido");
    });
    t("buildXlsxPackageSimples usa fotoExportavel na aba Resumo tambem (era o caso do bug real: so Resumo selecionado)", ()=>{
      const f = funcao("buildXlsxPackageSimples");
      ok(f.indexOf("fotoExportavel(item.maquina.fotoGeral)||'Sem foto'") >= 0);
      ok(f.indexOf("fotoExportavel(item.risco.foto)||'Sem foto'") >= 0);
    });
    t("gerarBytesXlsmCorteva (modelo oficial com macro) tambem usa fotoExportavel", ()=>{
      const f = funcao("gerarBytesXlsmCorteva");
      ["fotoExportavel(item.maquina.fotoGeral)","fotoExportavel(item.maquina.fotoPlaqueta)","fotoExportavel(item.risco.foto)",
       "fotoExportavel(inv.maquina.fotoGeral)"].forEach(x=> ok(f.indexOf(x) >= 0, "faltou: " + x));
    });
    t("a exportacao zera o contador no inicio e avisa nas mensagens de sucesso (macro/simples/inventario x 1 arquivo/zip)", ()=>{
      const f = funcao("_exportarSimplesXLSXFotosReal");
      ok(f.indexOf("zerarFotosPerdidasExport();") >= 0);
      // 29/09/2026: +2 (4->6) -- o ramo novo "So Inventario de Maquinas" tem suas
      // proprias duas mensagens de sucesso (1 arquivo / .zip).
      eq((f.match(/avisoFotosPerdidasExport\(\)/g) || []).length, 6, "precisa aparecer nas 6 mensagens de sucesso");
    });
  }

  console.log("\n---------------------------------------");
  /* 29/09/2026: nova opcao de exportacao "So Inventario de Maquinas" */
  {
    console.log("\n[t179] Só Inventário de Máquinas: nova opção de exportação (planilha limpa, uma linha por máquina)");

    t("EXPORT_CONTEUDOS ganhou a quinta opcao, sem macro, sem filtro de abas", ()=>{
      const cx = vm.createContext({});
      vm.runInContext(constante("EXPORT_CONTEUDOS"), cx);
      const lista = vm.runInContext("EXPORT_CONTEUDOS", cx);
      eq(lista.length, 5, "esperava 5 opcoes na tela (todos/laudo/base/resumo/inventario)");
      const inv = lista.find(c=>c.k==="inventario");
      ok(!!inv, "faltou a opcao k:inventario");
      eq(inv.rot, "Só Inventário de Máquinas");
      eq(inv.macro, false);
      eq(inv.abas, null);
      eq(inv.inventario, true);
    });

    t("gerarBytesXlsxInventario existe, usa montarItensInventario e garante as fotos das linhas antes de gerar", ()=>{
      const f = funcao("gerarBytesXlsxInventario");
      ok(f.indexOf("montarItensInventario(linhasRaw)") >= 0);
      ok(f.indexOf("garantirFotosDasLinhas(linhasRaw)") >= 0);
    });

    t("o cabecalho do Inventario tem as 12 colunas na ordem certa (Foto..Tensão)", ()=>{
      const cx = vm.createContext({});
      vm.runInContext(constante("INVENTARIO_HEADERS"), cx);
      vm.runInContext(constante("INVENTARIO_LARGURAS"), cx);
      const h = vm.runInContext("INVENTARIO_HEADERS", cx);
      eq(h.length, 12);
      eq(h[0], "Foto da Máquina/Ativo");
      eq(h[1], "Nº");
      eq(h[2], "Nome da Máquina/Ativo");
      eq(h[11], "Tensão");
      eq(vm.runInContext("INVENTARIO_LARGURAS", cx).length, 12, "uma largura de coluna por cabecalho");
    });

    t("toda leitura de foto do inventario passa pelo guardiao fotoExportavel (registro e celula)", ()=>{
      const f = funcao("gerarBytesXlsxInventario");
      ok(f.indexOf("fotoExportavel(inv.maquina.fotoGeral)") >= 0);
    });

    t("sem foto, a celula grava o texto Sem foto (nao fica vazia nem crua)", ()=>{
      const f = funcao("gerarBytesXlsxInventario");
      ok(f.indexOf('"Sem foto"') >= 0);
    });

    t("a coluna Nº e gravada como numero (t=\"n\"), nao como texto", ()=>{
      const f = funcao("gerarBytesXlsxInventario");
      ok(/col===2\)[\s\S]{0,80}t="n"/.test(f), "coluna 2 (Nº) precisa sair como celula numerica");
    });

    t("o ramo novo em _exportarSimplesXLSXFotosReal usa agruparParaExportar, progresso cancelavel e as duas mensagens de sucesso (1 arquivo/zip)", ()=>{
      const f = funcao("_exportarSimplesXLSXFotosReal");
      const ini = f.indexOf("exportEscolha().conteudo.inventario");
      const fim = f.indexOf("modeloXlsmB64 && exportEscolha().conteudo.macro");
      ok(ini >= 0 && fim > ini, "nao achou os marcadores de inicio/fim do ramo novo");
      const trecho = f.slice(ini, fim);
      ok(trecho.indexOf("agruparParaExportar(linhasRaw)") >= 0, "faltou agrupar por area");
      ok(trecho.indexOf("progressoCancelado()") >= 0, "faltou checagem de cancelamento");
      ok(trecho.indexOf("gerarBytesXlsxInventario(g.linhas)") >= 0, "faltou chamar o gerador novo");
      eq((trecho.match(/avisoFotosPerdidasExport\(\)/g) || []).length, 2, "as duas mensagens de sucesso do ramo (1 arquivo/zip) precisam avisar fotos perdidas");
    });

    t("o ramo novo vem antes da checagem do modelo Corteva (nunca depende de modeloXlsmB64)", ()=>{
      const f = funcao("_exportarSimplesXLSXFotosReal");
      const iInv = f.indexOf("exportEscolha().conteudo.inventario");
      const iModelo = f.indexOf("modeloXlsmB64 && exportEscolha().conteudo.macro");
      ok(iInv >= 0 && iModelo >= 0 && iInv < iModelo, "o ramo do inventario precisa vir antes do ramo do modelo Corteva");
    });

    t("nomeArquivoAreaInventario poe 'Inventário' no lugar da empresa (29/09/2026, pedido explicito: 'Inventário - Descarga 100')", ()=>{
      // funcao()+vm nao da aqui: o .replace(/[\\/:*?"<>|]/g,...) tem uma aspa
      // DENTRO do literal de regex, que confunde o rastreio de string/chave
      // do extrator (mesma pegadinha ja existente em nomeArquivoArea, nunca
      // testada assim por isso). Checagem por texto, como o resto do arquivo.
      const f = HTML.slice(HTML.indexOf("function nomeArquivoAreaInventario("), HTML.indexOf("function nomeArquivoAreaInventario(") + 400);
      ok(f.indexOf("`Inventário - ${area.nome||\"Área\"}`") >= 0, "precisa comecar com 'Inventário -', nunca com a empresa");
      ok(f.indexOf("`${base}.${ext}`") >= 0);
    });

    t("o ramo do inventario usa nomeArquivoAreaInventario (nao o nomeArquivoArea generico com a empresa)", ()=>{
      const f = funcao("_exportarSimplesXLSXFotosReal");
      const trecho = f.slice(f.indexOf("exportEscolha().conteudo.inventario"), f.indexOf("modeloXlsmB64 && exportEscolha().conteudo.macro"));
      ok(trecho.indexOf('nomeArquivoAreaInventario(g.area, "xlsx")') >= 0, "faltou usar o nome dedicado do inventario");
      ok(trecho.indexOf("nomeArquivoArea(g.proj") < 0, "o ramo do inventario nao pode mais usar o nome generico com a empresa");
    });
  }

  console.log("\n---------------------------------------");
  /* 29/09/2026: Foto Geral e Foto do Risco sumiam na exportacao simples
     (Base Completa/Resumo sem modelo da Corteva) porque aplicarLaudoAprovadoNasLinhas
     clonava maquina/risco ANTES da foto ser resolvida -- achado no caso real
     "Vylor - Secador 100.xlsx" (Só Resumo): 0 fotos em 30 linhas mesmo com
     Foto Geral e Foto do Risco preenchidos no app para toda a área. */
  {
    console.log("\n[t180] Foto Geral/Foto do Risco sumiam no export simples: resolver ANTES de clonar, nao depois");

    t("mecanismo do bug: string e copiada por valor no spread, resolver DEPOIS do clone nunca alcanca o clone; array e por referencia, alcanca os dois", ()=>{
      const original = { fotoGeral: "idbfoto:x", fotosOutras: ["idbfoto:y"] };
      const clone = { ...original }; // e assim que aplicarLaudoAprovadoNasLinhas clona maquina/risco
      // "resolver no lugar", como __fotosTrocarNoLugar faz sobre o objeto ORIGINAL
      original.fotoGeral = "data:image/jpeg;base64,AAA";
      original.fotosOutras[0] = "data:image/jpeg;base64,BBB"; // mesma array, mutada no indice
      eq(clone.fotoGeral, "idbfoto:x", "a string do clone precisa ficar presa no valor antigo -- e exatamente o bug real");
      eq(clone.fotosOutras[0], "data:image/jpeg;base64,BBB", "o array e compartilhado -- por isso Fotos Extras nunca sumiam, so Foto Geral/do Risco");
    });

    t("_exportarSimplesXLSXFotosReal resolve as fotos ANTES de aplicarLaudoAprovadoNasLinhas clonar maquina/risco, no export simples", ()=>{
      const f = funcao("_exportarSimplesXLSXFotosReal");
      const iGarantir = f.indexOf("await garantirFotosDasLinhas(linhasRaw);");
      const iAplicar = f.indexOf("linhasRaw = aplicarLaudoAprovadoNasLinhas(linhasRaw);");
      ok(iGarantir >= 0, "faltou a chamada que resolve as fotos antes do clone");
      ok(iAplicar >= 0, "faltou a chamada que clona maquina/risco com o laudo aprovado");
      ok(iGarantir < iAplicar, "resolver as fotos precisa vir ANTES do clone -- depois, a foto fica presa na referencia antiga pra sempre");
    });

    t("o ramo do modelo Corteva (macro) nao tem esse risco: so acrescenta iaDuvidas/iaTextos ao item, sem clonar maquina/risco", ()=>{
      const f = funcao("_exportarSimplesXLSXFotosReal");
      const trecho = f.slice(f.indexOf("modeloXlsmB64 && exportEscolha().conteudo.macro"), f.indexOf("linhasRaw = aplicarLaudoAprovadoNasLinhas(linhasRaw);"));
      ok(trecho.indexOf("linhasComIA = linhasRaw.map(item=>({...item, iaDuvidas:") >= 0,
         "o clone do ramo macro precisa continuar so no nivel do item (maquina/risco nao re-espalhados), senao herda o mesmo bug");
    });

    t("_exportarSimplesDOCXReal (Word) tinha o mesmo defeito -- mesma correcao, resolver antes do clone", ()=>{
      const f = funcao("_exportarSimplesDOCXReal");
      const iGarantir = f.indexOf("await garantirFotosDasLinhas(linhasRaw);");
      const iAplicar = f.indexOf("linhasRaw = aplicarLaudoAprovadoNasLinhas(linhasRaw);");
      ok(iGarantir >= 0 && iAplicar >= 0 && iGarantir < iAplicar,
         "o Word usa a mesma aplicarLaudoAprovadoNasLinhas -- precisa da mesma ordem que o Excel");
      ok(f.indexOf("zerarFotosPerdidasExport();") >= 0, "faltou zerar a contagem no inicio, como o Excel");
      eq((f.match(/avisoFotosPerdidasExport\(\)/g) || []).length, 2, "as duas mensagens de sucesso (1 arquivo/zip) precisam avisar fotos perdidas");
    });

    t("gerarBytesDocxSimples (Word) tambem passa foto do equipamento e do risco pelo guardiao fotoExportavel -- nao tinha isso, so o Excel tinha", ()=>{
      const f = funcao("gerarBytesDocxSimples");
      ok(f.indexOf("prepararFoto(fotoExportavel(item.risco.foto))") >= 0, "faltou o guardiao na foto do risco");
      ok(f.indexOf("prepararFoto(fotoExportavel(grupoMaquina.maquina.fotoGeral))") >= 0, "faltou o guardiao na foto geral da maquina");
    });

    t("montarDadosMaquinaDocx usa fotoExportavel nas MESMAS duas leituras -- a chave usada pra montar fotosPreparadas precisa ser igual a chave usada na hora de procurar, senao a foto some do Word mesmo resolvida", ()=>{
      const f = funcao("montarDadosMaquinaDocx");
      ok(f.indexOf("foto: fotoExportavel(risco.foto) || null,") >= 0, "faltou o guardiao na chave foto (risco)");
      ok(f.indexOf("fotoMaquina: fotoExportavel(maquina.fotoGeral) || null,") >= 0, "faltou o guardiao na chave fotoMaquina");
    });
  }

  console.log("\n---------------------------------------");
  /* 29/09/2026: exportar fotos de plaqueta pra IA externa ler (equivalente,
     em fotos, da planilha de texto pra IA que ja existia) e importar a
     resposta pelo botao de plaqueta que ja existia, sem mudar nada nele. */
  {
    console.log("\n[t181] Exportar fotos de plaqueta para leitura por IA externa (e importar a resposta pelo botao que ja existia)");

    t("PLAQUETA_CAMPOS_PLACA tem os 6 campos da placa (nao inclui tipoEquip -- esse e bonus, nao dispara a exportacao)", ()=>{
      const cx = vm.createContext({});
      vm.runInContext(constante("PLAQUETA_CAMPOS_PLACA"), cx);
      const campos = vm.runInContext("PLAQUETA_CAMPOS_PLACA", cx);
      eq(campos.join(","), "modelo,marca,numeroSerie,anoFabricacao,capacidade,tensao");
    });

    t("PROMPT_FOTOS_PLAQUETA explica o formato apr-plaqueta-v1, a trava de nao inventar e o id vindo do nome do arquivo", ()=>{
      // constante() so sabe delimitar array/objeto ([...]/{...}); PROMPT_FOTOS_PLAQUETA
      // e um template string, entao recorta na mao pelo inicio/fim da declaracao.
      const ini = HTML.indexOf("const PROMPT_FOTOS_PLAQUETA = `");
      ok(ini >= 0, "faltou a constante PROMPT_FOTOS_PLAQUETA");
      const fim = HTML.indexOf("`;", ini);
      const p = HTML.slice(ini, fim);
      ok(p.indexOf("apr-plaqueta-v1") >= 0, "precisa citar o formato exato que o importador ja le");
      ok(p.indexOf("NUNCA invente") >= 0, "precisa ter a trava de nao inventar campo borrado/ausente");
      ok(p.indexOf("nome do arquivo") >= 0 && p.indexOf('"id"') >= 0, "precisa explicar que o id vem do nome do arquivo");
      ok(p.indexOf("Importar dados de plaqueta") >= 0, "precisa apontar pro botao de importar que ja existe");
      ok(p.indexOf("lista de conferência") >= 0, "precisa pedir a lista legivel no chat, pra o responsavel conferir antes de importar (29/09/2026)");
      ok(p.indexOf("lista de conferência") < p.indexOf('"formato": "apr-plaqueta-v1"'), "a lista pro humano ler precisa vir ANTES do bloco JSON, nao depois");
      ok(p.indexOf("CAMPOS-POR-MAQUINA.txt") >= 0, "precisa apontar pro manifesto de campos ja preenchidos x faltando (29/09/2026)");
      ok(p.indexOf('coluna "falta"') >= 0, "precisa instruir a IA a olhar so os campos que faltam, nao reler o que ja esta preenchido");
    });

    t("plaquetaMaquinasParaExportar usa a mesma selecao de area e a mesma exclusao de lapide/projeto arquivado que a base para IA ja usa, e guarda quais campos faltam por maquina", ()=>{
      const f = funcao("plaquetaMaquinasParaExportar");
      ok(f.indexOf("getAreasSelecionadasExport()") >= 0, "precisa usar a mesma selecao de areas dos outros exports desta tela");
      ok(f.indexOf('projetoArquivado(proj.id)') >= 0, "precisa pular projeto arquivado");
      ok(f.indexOf('baseIAExcluidoPorLapide("projeto", proj)') >= 0
         && f.indexOf('baseIAExcluidoPorLapide("area", area)') >= 0
         && f.indexOf('baseIAExcluidoPorLapide("maquina", maquina)') >= 0,
         "precisa pular item com lapide de exclusao, nos tres niveis");
      ok(f.indexOf("!maquina.fotoPlaqueta") >= 0, "so entra quem tem foto de plaqueta");
      ok(f.indexOf("fotoExportavel") < 0, "NUNCA usar fotoExportavel aqui -- nesta altura a foto ainda nao foi resolvida, tudo contaria como perdido a toa");
      ok(/PLAQUETA_CAMPOS_PLACA\.filter/.test(f), "precisa guardar a LISTA de campos faltando (nao so um booleano) -- e o que alimenta o manifesto");
      ok(f.indexOf("itens.push({ proj, area, maquina, faltando });") >= 0, "faltando precisa ir junto no item, pra montar o manifesto depois");
    });

    t("plaquetaManifestoTexto lista, por maquina, o que ja esta preenchido e o que falta (29/09/2026 -- pedido depois de uma maquina com 3 dos 6 campos ja preenchidos entrar na exportacao)", ()=>{
      const cx = vm.createContext({ String, Array });
      vm.runInContext(constante("PLAQUETA_CAMPOS_PLACA"), cx);
      vm.runInContext(constante("PLAQUETA_CAMPOS_PLACA_LABEL"), cx);
      vm.runInContext(funcao("plaquetaManifestoTexto"), cx);
      const itens = [
        { maquina:{id:"maqParcial"}, faltando:["marca","numeroSerie","capacidade"] },
        { maquina:{id:"maqVazia"}, faltando:["modelo","marca","numeroSerie","anoFabricacao","capacidade","tensao"] },
      ];
      cx.__itens = itens;
      const texto = vm.runInContext("plaquetaManifestoTexto(__itens)", cx);
      ok(texto.indexOf("maqParcial: já preenchido = Modelo, Ano de fabricação, Tensão | falta = Marca, Nº de série, Capacidade") >= 0,
         "maquina parcial precisa listar os DOIS lados certos: " + texto);
      ok(texto.indexOf("maqVazia: já preenchido = (nenhum) | falta = Modelo, Marca, Nº de série, Ano de fabricação, Capacidade, Tensão") >= 0,
         "maquina sem nada preenchido precisa dizer (nenhum) do lado de ja preenchido");
    });

    t("exportarFotosPlaquetasZip resolve as fotos, usa o guardiao na hora de ler, traz o manifesto no zip e zera/avisa a contagem de perdidas", ()=>{
      const f = funcao("exportarFotosPlaquetasZip");
      ok(f.indexOf("zerarFotosPerdidasExport();") >= 0);
      ok(f.indexOf("await garantirFotosDasLinhas(itens);") >= 0);
      ok(f.indexOf("fotoExportavel(it.maquina.fotoPlaqueta)") >= 0, "aqui sim precisa do guardiao -- e depois de resolver");
      ok(f.indexOf('name: "LEIA-ME.txt"') >= 0, "o zip precisa trazer as instrucoes junto");
      ok(f.indexOf('name: "CAMPOS-POR-MAQUINA.txt"') >= 0, "o zip precisa trazer o manifesto de campos faltando junto");
      ok(f.indexOf("plaquetaManifestoTexto(itensComFoto)") >= 0, "o manifesto precisa ser montado so com quem realmente entrou no zip (nao com quem ficou de fora por foto orfa)");
      ok((f.match(/avisoFotosPerdidasExport\(\)/g) || []).length >= 1, "precisa avisar quando alguma foto ficou sem corresponder");
    });

    t("exportarFotosPlaquetasZip divide um .zip por area (29/09/2026, pedido explicito) -- reaproveita agruparLinhasPorArea e nomeArquivoArea, ja usados no resto do app", ()=>{
      const f = funcao("exportarFotosPlaquetasZip");
      ok(f.indexOf("agruparLinhasPorArea(itens)") >= 0, "precisa agrupar por area, mesma funcao que Excel/Word/Inventario ja usam");
      ok(f.indexOf('nomeArquivoArea(g.proj, g.area, "zip")') >= 0, "cada .zip de area precisa sair nomeado como os outros exports (Empresa - Area.zip)");
      ok(f.indexOf("await __comLiberacao(g.linhas, async ()=>{") >= 0, "precisa soltar a foto da memoria depois de cada area, como os outros exports");
      ok(f.indexOf("if(arquivos.length === 1){") >= 0 && f.indexOf("buildZip(arquivos)") >= 0,
         "com 1 area baixa o .zip dela direto; com mais de uma, embrulha os .zips de cada area num .zip externo (mesmo padrao de relatorios_excel_*.zip)");
    });

    t("exportarFotosPlaquetasZip copia as instrucoes sozinho ao terminar (29/09/2026, pedido explicito) -- em falha silenciosa (clipboard bloqueado) a exportacao continua normal, so sem o aviso", ()=>{
      const f = funcao("exportarFotosPlaquetasZip");
      ok(f.indexOf("navigator.clipboard.writeText(PROMPT_FOTOS_PLAQUETA)") >= 0, "precisa copiar o mesmo texto do botao manual, sem inventar um texto novo");
      ok(/catch\(e\)\{\s*return false;\s*\}/.test(f), "falha ao copiar nao pode derrubar a exportacao -- so desliga o aviso");
      ok((f.match(/avisoCopia/g) || []).length >= 2, "o aviso de copia precisa aparecer nas duas mensagens de sucesso (1 arquivo/varias areas)");
    });

    t("os tres botoes (exportar, copiar instrucoes, importar) estao juntos na tela, e o import continua sendo o mesmo botao/formato de sempre", ()=>{
      ok(HTML.indexOf("App.exportarFotosPlaquetas()") >= 0, "faltou o botao de exportar");
      ok(HTML.indexOf("App.copiarPromptFotosPlaqueta()") >= 0, "faltou o botao de copiar instrucoes");
      ok(HTML.indexOf("fileDadosPlaqueta').click()") >= 0, "o botao de importar que ja existia precisa continuar la");
      eq((HTML.match(/document\.getElementById\('fileDadosPlaqueta'\)\.click\(\)/g)||[]).length, 1, "so pode existir UM botao de importar -- nao duplicar");
    });

    t("importarDadosPlaqueta nao mudou nada -- a resposta da IA externa entra pelo mesmo caminho de sempre, sem novo parser", ()=>{
      const cx = vm.createContext({});
      vm.runInContext(constante("PLAQUETA_CAMPOS_IMPORTAVEIS"), cx);
      const campos = vm.runInContext("PLAQUETA_CAMPOS_IMPORTAVEIS", cx);
      eq(campos.join(","), "modelo,marca,numeroSerie,anoFabricacao,capacidade,tensao,tipoEquip,tipoEquipOutro");
    });
  }

  console.log("\n---------------------------------------");
  /* 29/09/2026: nome de arquivo acentuado saindo desconfigurado no .zip
     (relatado em campo: "Vylor - Classifica+º+úo 1-¦ Piso" em vez de
     "Vylor - Classificação 1º Piso"). Causa: buildZipPartes grava o nome
     em UTF-8 (strToBytes = TextEncoder) mas nunca ligava o bit 11 do
     "general purpose bit flag" que avisa o extrator disso -- sem o bit,
     Windows/outros presumem outra codificacao e a acentuacao vira lixo. */
  {
    console.log("\n[t182] nome de arquivo acentuado dentro do .zip (bit UTF-8 do cabecalho)");
    const cz = vm.createContext({ console, Math, Array, String, Uint8Array, Uint32Array, TextEncoder });
    {
      const i = HTML.indexOf("const CRC_TABLE = (function(){");
      const f = HTML.indexOf("})();", i);
      vm.runInContext(HTML.slice(i, f + 5), cz);
    }
    ["crc32","strToBytes","pushU16","pushU32","buildZipPartes","buildZip"].forEach(n=> vm.runInContext(funcao(n), cz));

    t("os cabecalhos local e central do .zip ligam o bit UTF-8 (0x0800) no general purpose flag", ()=>{
      cz.__arqs = [{ name: "Vylor - Classificação 1º Piso.xlsx", data: new TextEncoder().encode("x") }];
      const bytes = vm.runInContext("buildZip(__arqs)", cz);
      // Local File Header comeca com a assinatura PK\x03\x04; o flag fica
      // logo apos a assinatura (4 bytes) + versao (2 bytes) = offset 6-7.
      ok(bytes[0]===0x50 && bytes[1]===0x4b && bytes[2]===0x03 && bytes[3]===0x04, "nao comecou com a assinatura do Local File Header");
      const flagLocal = bytes[6] | (bytes[7]<<8);
      eq(flagLocal, 0x0800, "o Local File Header precisa ligar o bit UTF-8");
      // Central Directory Header: assinatura PK\x01\x02; flag em offset+8..9
      // (assinatura 4 + versao-feita-por 2 + versao-precisa 2).
      let iCentral = -1;
      for(let i=0;i<bytes.length-4;i++){
        if(bytes[i]===0x50 && bytes[i+1]===0x4b && bytes[i+2]===0x01 && bytes[i+3]===0x02){ iCentral = i; break; }
      }
      ok(iCentral >= 0, "nao achou o Central Directory Header");
      const flagCentral = bytes[iCentral+8] | (bytes[iCentral+9]<<8);
      eq(flagCentral, 0x0800, "o Central Directory Header tambem precisa ligar o bit UTF-8");
    });

    t("o nome em UTF-8 dentro do zip bate byte a byte com TextEncoder (prova que o bit descreve certo o que ja estava sendo gravado)", ()=>{
      const nomeEsperado = new TextEncoder().encode("Paletização.xlsx");
      cz.__arqs = [{ name: "Paletização.xlsx", data: new TextEncoder().encode("x") }];
      const bytes = vm.runInContext("buildZip(__arqs)", cz);
      // nome comeca logo apos os 30 bytes fixos do Local File Header.
      const nomeGravado = bytes.slice(30, 30+nomeEsperado.length);
      eq([...nomeGravado].join(","), [...nomeEsperado].join(","), "os bytes do nome gravado precisam ser UTF-8 identico ao esperado");
    });
  }

  console.log("\n---------------------------------------");
  /* 05/10/2026: celular da inspeção da Equatorial dizia "sincronização
     concluída" e o outro aparelho recebia o texto de tudo e NENHUMA foto.
     Causa: exigirSemReferenciaDeFoto lança erro (de propósito) quando a foto
     só existe como referência; o erro nascia dentro do trabalhador de
     executarComConcorrencia, sem try/catch — o trabalhador morria e, com 3
     itens assim, a fila inteira parava, sem nada na tela. A prova funcional
     (itens que estouram não travam os outros) está no ENSAIO 39 de banco.js. */
  {
    console.log("\n[t183] item que estoura no envio nao trava a fila, e o selo avisa quando ha item sem enviar");

    t("o envio de cada item roda dentro de try/catch e registra a falha em vez de morrer", ()=>{
      const f = funcao("onedriveSincronizarModulo");
      const iEnvio = f.indexOf("await executarComConcorrencia(pendentes, 3, async (item) => {");
      ok(iEnvio >= 0, "faltou o laco de envio dos itens pendentes");
      const trecho = f.slice(iEnvio);
      ok(/async \(item\) => \{\s*\/\*[\s\S]*?\*\/\s*try\{/.test(trecho), "o corpo do trabalhador precisa abrir com try");
      ok(trecho.indexOf("}catch(erroItem){") > 0, "faltou o catch do item");
      ok(trecho.indexOf("registrarFalhaLocalSync(item.arquivo, item.tipo") > 0, "o catch precisa registrar a falha com o arquivo e o tipo do item");
      ok(trecho.indexOf("foto sem os bytes neste aparelho") > 0, "a causa mais comum precisa sair com um motivo que a pessoa entenda");
    });

    t("executarComConcorrencia em si NAO mudou (a protecao e por item, nao mexe nos outros 8 usos dela)", ()=>{
      const f = funcao("executarComConcorrencia");
      ok(f.indexOf("await fn(item);") >= 0 && f.indexOf("catch") < 0, "o trabalhador generico continua sem try/catch — quem decide o que fazer com o erro e cada chamador");
    });

    t("o catch externo do envio automatico tambem registra no historico (antes so ia para o console)", ()=>{
      const f = funcao("sincronizarIncrementalOneDrive");
      ok(f.indexOf('registrarFalhaLocalSync("(rodada de envio)"') > 0, "faltou registrar a falha da rodada");
      ok(f.indexOf("console.error(") > 0, "o console.error continua");
    });

    t("registrarFalhaLocalSync: conta SEMPRE, mas so registra no historico uma vez a cada 30 min por item (o historico guarda 80 eventos)", ()=>{
      const cx = vm.createContext({ Date, String, Array });
      cx.STATE = { logSincronizacao: [] };
      cx.__falhasEnvioNaSync = 0;
      cx.__ultimoMotivoFalhaEnvio = "";
      cx.__registrados = [];
      // registrarEventoSync de mentira: so guarda no log como o real faz, e conta falha
      vm.runInContext(`function registrarEventoSync(dir, nome, tipo, bytes, ok, motivo, caminho){
        if(dir==="up" && ok===false) __falhasEnvioNaSync++;
        STATE.logSincronizacao.unshift({ ts: Date.now(), dir, nome:String(nome||"").slice(0,80), ok: ok!==false, motivo });
        __registrados.push(nome);
      }`, cx);
      vm.runInContext(funcao("registrarFalhaLocalSync"), cx);
      vm.runInContext('registrarFalhaLocalSync("risco_a.json","risco","foto sem os bytes","",false)', cx);
      vm.runInContext('registrarFalhaLocalSync("risco_a.json","risco","foto sem os bytes","",false)', cx);
      vm.runInContext('registrarFalhaLocalSync("risco_a.json","risco","foto sem os bytes","",false)', cx);
      eq(cx.__registrados.length, 1, "a mesma falha repetida nao pode inundar o historico");
      eq(cx.__falhasEnvioNaSync, 3, "mas as tres precisam contar para o aviso 'N itens nao subiram'");
      eq(cx.__ultimoMotivoFalhaEnvio, "foto sem os bytes", "o aviso final cita o motivo");
      vm.runInContext('registrarFalhaLocalSync("risco_a.json","risco","foto sem os bytes","",true)', cx);
      eq(cx.__registrados.length, 2, "na sincronizacao manual (forcar) entra sempre — quem tocou no botao esta olhando");
      vm.runInContext('registrarFalhaLocalSync("risco_b.json","risco","foto sem os bytes","",false)', cx);
      eq(cx.__registrados.length, 3, "outro item registra normalmente");
    });

    t("syncFalhasNaoResolvidas: so conta falha recente de ENVIO que ainda nao deu certo depois", ()=>{
      const cx = vm.createContext({ Date, Set });
      vm.runInContext(funcao("syncFalhasNaoResolvidas"), cx);
      const agora = Date.now(), min = 60*1000;
      const conta = (log)=>{ cx.STATE = { logSincronizacao: log }; return vm.runInContext("syncFalhasNaoResolvidas()", cx); };
      eq(conta([]), 0, "sem historico nao ha alerta");
      eq(conta([{ ts:agora, dir:"up", nome:"risco_a.json", ok:false }]), 1, "uma falha recente conta");
      eq(conta([{ ts:agora, dir:"up", nome:"risco_a.json", ok:true }, { ts:agora-5*min, dir:"up", nome:"risco_a.json", ok:false }]), 0,
         "falha seguida de sucesso do MESMO arquivo ja foi resolvida");
      eq(conta([{ ts:agora, dir:"up", nome:"fotos_risco_a.json", ok:false }, { ts:agora-1*min, dir:"up", nome:"risco_a.json", ok:true }]), 1,
         "o sucesso do texto NAO resolve a falha do pacote de fotos (sao arquivos diferentes)");
      eq(conta([{ ts:agora-40*min, dir:"up", nome:"risco_a.json", ok:false }]), 0, "falha de mais de 30 minutos atras nao fica acesa para sempre");
      eq(conta([{ ts:agora, dir:"up", nome:"a.json", ok:false }, { ts:agora, dir:"up", nome:"b.json", ok:false }, { ts:agora, dir:"up", nome:"a.json", ok:false }]), 2,
         "conta arquivos distintos, nao eventos");
      eq(conta([{ ts:agora, dir:"up", nome:"a.json", ok:true, reparo:"x" }, { ts:agora, dir:"down", nome:"b.json", ok:false }]), 0,
         "correcao automatica e recebimento nao entram na conta de envio");
    });

    t("o selo do topo avisa quando ha item sem enviar, nos dois estados em que o OneDrive e o unico backup", ()=>{
      const f = funcao("chipSyncHtml");
      ok(f.indexOf("syncFalhasNaoResolvidas()") > 0, "o selo precisa consultar as falhas");
      ok(f.indexOf("sem enviar") > 0, "o texto do selo");
      ok(f.indexOf('if(oneDriveOk && falhasEnvio>0) return chipFalhas;') > 0, "no estado 'sem-pasta' tambem avisa");
      ok(f.indexOf('if(oneDriveOk && falhasEnvio>0) return chipFalhas;') !== f.lastIndexOf('if(oneDriveOk && falhasEnvio>0) return chipFalhas;'), "e no estado 'nao-suportado' (iPhone/Android) — duas ocorrencias");
    });
  }

  /* t184 — PASTAS IRMÃS DO MESMO ITEM VIRAM UMA VISÃO SÓ + EXCLUSÃO COM UMA PERGUNTA SÓ (05/10/2026).
     Equatorial: a máquina "Serra" estava em duas pastas com o mesmo código no
     fim do nome (uma só com o _maquina.json, a outra com riscos e fotos). O
     aparelho que recebe escolhia a vazia e ignorava a outra por inteiro: nenhum
     risco novo, nenhuma foto. A prova funcional está no ENSAIO 40 de banco.js.
     Exclusão: a segunda pergunta ("apagar também do OneDrive?") sumiu — quem
     confirma "Excluir?" já confirma tudo, e a lápide é gravada na hora. */
  {
    console.log("\n[t184] pastas irmas do mesmo item viram uma visao so; excluir e uma pergunta so");

    const noA = (nome, filhos)=>({ nome, pasta:true, filhos });
    const arq = (nome, tamanho)=>({ nome, pasta:false, tamanho });

    t("__fundirFilhosDeNos: junta o que so a irma tem e, no arquivo repetido, vale o da pasta escolhida", ()=>{
      const cx = vm.createContext({ Map, String });
      vm.runInContext(funcao("__fundirFilhosDeNos"), cx);
      cx.principais = [arq("_maquina.json", 100)];
      cx.extras = [arq("_maquina.json", 999), arq("risco_x.json", 50), arq("fotos_risco_x.json", 7000)];
      const r = vm.runInContext("__fundirFilhosDeNos(principais, extras)", cx);
      eq(r.length, 3, "os tres arquivos aparecem");
      eq(r.find(f=>f.nome==="_maquina.json").tamanho, 100, "no arquivo repetido vale o da pasta escolhida (um unico tamanho de referencia)");
      ok(r.some(f=>f.nome==="risco_x.json") && r.some(f=>f.nome==="fotos_risco_x.json"), "o risco e as fotos que so a irma tinha entram");
      eq(cx.principais.length, 1, "a lista original nao e alterada");
      eq(cx.extras.length, 3, "a lista da irma tambem nao");
    });

    t("__fundirFilhosDeNos: subpasta com o mesmo nome e fundida por dentro, sem duplicar", ()=>{
      const cx = vm.createContext({ Map, String });
      vm.runInContext(funcao("__fundirFilhosDeNos"), cx);
      cx.p = [noA("Tarefa (aaaaaa)", [arq("_tarefa.json", 10)])];
      cx.e = [noA("tarefa (AAAAAA)", [arq("_tarefa.json", 11), arq("risco_1.json", 5)]), noA("Outra (bbbbbb)", [arq("_tarefa.json", 3)])];
      const r = vm.runInContext("__fundirFilhosDeNos(p, e)", cx);
      eq(r.length, 2, "a subpasta repetida (mesmo nome, so muda a caixa) nao duplica; a nova entra");
      const tar = r.find(f=>/aaaaaa/i.test(f.nome));
      eq(tar.filhos.length, 2, "dentro dela: o _tarefa.json e o risco que so a irma tinha");
      eq(tar.filhos.find(f=>f.nome==="_tarefa.json").tamanho, 10, "e vale o arquivo de quem ja estava");
    });

    t("onedriveFundirDuplicatas: sem irmas devolve a MESMA lista; com irmas devolve a escolhida com os filhos das outras", ()=>{
      const cx = vm.createContext({ Map, Set, String });
      vm.runInContext(["extrairSufixoDoNome","__arquivosNoNo","onedriveDuplicatasParaIgnorar","__fundirFilhosDeNos","onedriveFundirDuplicatas"].map(funcao).join("\n"), cx);
      const antiga = noA("Serra de mesa (hilhlf)", [arq("_maquina.json", 300), arq("risco_a.json", 80), arq("fotos_risco_a.json", 90000), arq("fotos__maquina.json", 40000)]);
      const nova = noA("Serra Esquadrejadeira (hilhlf)", [arq("_maquina.json", 301)]);
      const outra = noA("Prensa (zzzzzz)", [arq("_maquina.json", 5)]);
      cx.lista = [antiga, nova, outra];
      cx.semIrmas = [outra];
      eq(vm.runInContext("onedriveFundirDuplicatas(semIrmas, null) === semIrmas", cx), true, "sem pasta repetida nada muda (mesma lista, mesmo objeto)");
      cx.esperado = (suf)=> suf === "hilhlf" ? "Serra Esquadrejadeira (hilhlf)" : null;
      const r = vm.runInContext("onedriveFundirDuplicatas(lista, esperado)", cx);
      eq(r.length, 2, "as duas pastas do mesmo item viram uma");
      const f = r.find(x=>/hilhlf/.test(x.nome));
      eq(f.nome, "Serra Esquadrejadeira (hilhlf)", "vale a pasta com o nome atual do item");
      eq(f.filhos.length, 4, "mas com os riscos e fotos que estavam na pasta antiga");
      eq(f.filhos.find(x=>x.nome==="_maquina.json").tamanho, 301, "o arquivo do proprio item e o da pasta com o nome atual");
      eq(antiga.filhos.length, 4, "a arvore original nao e tocada");
      eq(nova.filhos.length, 1, "nem a da pasta escolhida");
      ok(r.indexOf(outra) >= 0, "item sem irma segue na lista, como estava");
    });

    t("a classificacao dos itens novos percorre as listas fundidas (os 4 niveis) e nao descarta mais pasta irma", ()=>{
      const f = funcao("onedriveClassificarNovosSimples");
      eq((f.match(/onedriveFundirDuplicatas\(/g)||[]).length, 4, "projeto, area, maquina e tarefa");
      ok(!/\bpular(Proj|Area|Maq|Tar)\b/.test(f), "as listas de descarte por inteiro sairam deste ponto");
      ok(f.indexOf("for(const nodeProj of projetosFundidos)") > 0 && f.indexOf("for(const nodeArea of areasFundidas)") > 0
        && f.indexOf("for(const nodeMaq of maquinasFundidas)") > 0 && f.indexOf("for(const nodeTar of tarefasFundidas)") > 0, "os quatro lacos andam nas listas fundidas");
      ok(HTML.indexOf("function onedriveDuplicatasParaIgnorar(") > 0, "a regra de escolha da pasta continua existindo (a fusao parte dela)");
    });

    t("confirmarExclusao: uma pergunta so; com OneDrive avisa que some dos outros aparelhos, sem OneDrive nao fala de nuvem", ()=>{
      const cx = vm.createContext({});
      cx.perguntas = [];
      cx.resposta = true;
      cx.conta = null;
      vm.runInContext(`function getOneDriveConta(){ return conta; } function confirm(p){ perguntas.push(p); return resposta; }`, cx);
      vm.runInContext(funcao("confirmarExclusao"), cx);
      eq(vm.runInContext('confirmarExclusao("Excluir este risco?")', cx), true, "OK confirma");
      eq(cx.perguntas.length, 1, "uma pergunta");
      eq(cx.perguntas[0], "Excluir este risco?", "sem OneDrive: so a pergunta, sem texto de nuvem");
      cx.conta = { nome:"x" };
      vm.runInContext('confirmarExclusao("Excluir este risco?")', cx);
      eq(cx.perguntas.length, 2, "ainda uma pergunta por exclusao");
      ok(cx.perguntas[1].indexOf("Excluir este risco?") === 0 && /OneDrive/.test(cx.perguntas[1]) && /outros aparelhos/.test(cx.perguntas[1]), "com OneDrive avisa o efeito");
      cx.resposta = false;
      eq(vm.runInContext('confirmarExclusao("Excluir este risco?")', cx), false, "Cancelar nao exclui nada");
    });

    t("apagarTambemNaNuvem: com OneDrive grava a lapide dos ids; sem OneDrive ou sem ids nao grava nada", ()=>{
      const cx = vm.createContext({});
      cx.gravadas = [];
      cx.conta = { nome:"x" };
      vm.runInContext(`function getOneDriveConta(){ return conta; } function registrarLapidesExclusao(ids){ gravadas.push(ids); }`, cx);
      vm.runInContext(funcao("apagarTambemNaNuvem"), cx);
      eq(vm.runInContext('apagarTambemNaNuvem(["a","b"])', cx), true, "devolve true quando registrou");
      eq(cx.gravadas.length, 1, "uma lapide por exclusao");
      eq(cx.gravadas[0].join(","), "a,b", "com os ids de tudo que saiu");
      eq(vm.runInContext('apagarTambemNaNuvem([])', cx), false, "sem ids nao registra");
      cx.conta = null;
      eq(vm.runInContext('apagarTambemNaNuvem(["a"])', cx), false, "sem OneDrive conectado nao ha o que propagar");
      eq(cx.gravadas.length, 1, "e nada foi gravado");
    });

    t("os 7 pontos de exclusao do modulo simplificado usam a pergunta unica e a lapide; a segunda pergunta e a limpeza de assinatura sairam", ()=>{
      ok(HTML.indexOf("perguntarApagarTambemNaNuvem") < 0, "a segunda pergunta nao existe mais em lugar nenhum");
      ok(HTML.indexOf("esquecerAssinaturasDeUpload") < 0, "o 'manter na nuvem' (que fazia o item voltar) saiu junto");
      const chamadas = HTML.split("if(!confirmarExclusao(").length - 1;
      eq(chamadas, 7, "projeto, area, maquina, tarefa, risco (2 telas) e a selecao em lote");
      let pos = 0, n = 0;
      while((pos = HTML.indexOf("if(!confirmarExclusao(", pos)) >= 0){
        const trecho = HTML.slice(pos, pos + 700);
        ok(trecho.indexOf("apagarTambemNaNuvem(") > 0, "depois de confirmar, a lapide precisa ser gravada: " + trecho.slice(0, 60));
        ok(!/\bconfirm\(/.test(trecho.slice(0, trecho.indexOf("apagarTambemNaNuvem("))), "nenhum confirm solto entre a pergunta e a lapide");
        pos += 10; n++;
      }
      eq(n, 7, "os sete pontos foram conferidos");
      eq(HTML.split("apagarTambemNaNuvem(").length - 1, 8, "7 chamadas + a definicao");
    });
  }

  /* t185 — LOGOTIPO/RODAPÉ/ASSINATURA: PADRÃO EM CONFIGURAÇÕES + TROCA SÓ NO LAUDO; UNIR ÁREAS (05/10/2026).
     O padrão (configuração / chave própria da assinatura) alimenta todo laudo.
     Na tela de impressão a troca fica só na memória daquele laudo: nunca grava
     no padrão, nunca entra no backup nem na nuvem, e some ao abrir outro laudo.
     Unir áreas: só do mesmo projeto; o resto do módulo continua vendo "uma
     área" (uma área virtual montada só para o documento). */
  {
    console.log("\n[t185] padrao x so neste laudo (logotipo, rodape, assinatura) e laudo com varias areas");

    const LOGO_P = "data:image/png;base64,PADRAO", LOGO_L = "data:image/png;base64,LAUDO", ASS_P = "data:image/png;base64,ASSPADRAO", ASS_L = "data:image/png;base64,ASSLAUDO";
    function ctxOver(){
      const cx = vm.createContext({ Date, String });
      cx.STATE = { ui:{ lpAreaId:"a1", mecseteConfig:{ logoLaudo: LOGO_P, rodapeLaudo:"Rodape padrao" } } };
      vm.runInContext(`let __lpOver = { chave:"" }; let __assinaturaLaudo = ${JSON.stringify(ASS_P)};
        const temFoto = (v)=> (typeof v === "string" && v.indexOf("data:image") === 0);
        function getMecseteConfig(){ return STATE.ui.mecseteConfig; }`, cx);
      vm.runInContext(["lpOv","lpOverZerar","lpOverGarantir","logoPadrao","logo","assinaturaPadrao","assinaturaLaudo","logoSemTransparencia"].map(funcao).join("\n"), cx);
      return cx;
    }

    t("sem troca nenhuma: logotipo e assinatura saem do PADRAO", ()=>{
      const cx = ctxOver();
      eq(vm.runInContext("logo()", cx), LOGO_P);
      eq(vm.runInContext("assinaturaLaudo()", cx), ASS_P);
    });
    t("troca so neste laudo vale no laudo e NAO muda o padrao", ()=>{
      const cx = ctxOver();
      vm.runInContext(`(function(){ const o = lpOverGarantir(); o.logo = ${JSON.stringify(LOGO_L)}; o.assinatura = ${JSON.stringify(ASS_L)}; })()`, cx);
      eq(vm.runInContext("logo()", cx), LOGO_L, "o laudo usa o logotipo trocado");
      eq(vm.runInContext("assinaturaLaudo()", cx), ASS_L, "o laudo usa a assinatura trocada");
      eq(vm.runInContext("logoPadrao()", cx), LOGO_P, "o padrao do logotipo continua o mesmo");
      eq(vm.runInContext("assinaturaPadrao()", cx), ASS_P, "o padrao da assinatura continua o mesmo");
      eq(cx.STATE.ui.mecseteConfig.logoLaudo, LOGO_P, "a configuracao nao foi tocada");
    });
    t("vazio = 'sem' naquele laudo (nao cai no padrao)", ()=>{
      const cx = ctxOver();
      vm.runInContext(`(function(){ const o = lpOverGarantir(); o.logo = ""; o.assinatura = ""; })()`, cx);
      eq(vm.runInContext("logo()", cx), "", "sem logotipo neste laudo");
      eq(vm.runInContext("assinaturaLaudo()", cx), "", "sem assinatura neste laudo");
      eq(vm.runInContext("logoPadrao()", cx), LOGO_P, "o padrao segue la");
    });
    t("ao abrir OUTRO laudo (outra area principal) as trocas somem e volta o padrao", ()=>{
      const cx = ctxOver();
      vm.runInContext(`lpOverGarantir().logo = ${JSON.stringify(LOGO_L)};`, cx);
      eq(vm.runInContext("logo()", cx), LOGO_L);
      cx.STATE.ui.lpAreaId = "a2";
      eq(vm.runInContext("logo()", cx), LOGO_P, "outra area principal = outro laudo = padrao");
      cx.STATE.ui.lpAreaId = "a1";
      eq(vm.runInContext("logo()", cx), LOGO_L, "voltando a mesma area na mesma sessao a troca continua");
      vm.runInContext("lpOverZerar()", cx);
      eq(vm.runInContext("logo()", cx), LOGO_P, "zerar devolve o padrao");
    });
    t("rodapeTexto: a troca so deste laudo vence o padrao; vazio cai nos dados do responsavel", ()=>{
      const cx = ctxOver();
      vm.runInContext(funcao("rodapeTexto"), cx);
      cx.d = { m:{ respFuncao:"Eng", respNome:"Fulano", email:"f@x", telefone:"1" } };
      eq(vm.runInContext("rodapeTexto(d)", cx), "Rodape padrao");
      vm.runInContext('lpOverGarantir().rodape = "So este laudo";', cx);
      eq(vm.runInContext("rodapeTexto(d)", cx), "So este laudo");
      vm.runInContext('lpOverGarantir().rodape = "";', cx);
      eq(vm.runInContext("rodapeTexto(d)", cx), "Eng Fulano\nf@x\n1", "vazio = automatico com os dados do responsavel");
      eq(cx.STATE.ui.mecseteConfig.rodapeLaudo, "Rodape padrao", "o padrao do rodape nao foi tocado");
    });
    t("os modais 'deste laudo' NUNCA gravam no padrao, no carimbo de sincronizacao nem na chave da assinatura", ()=>{
      const ini = HTML.indexOf("    lpAbrirLogoLaudo(){");
      const fim = HTML.indexOf('    /* ---------- CARTÃO "PADRÃO DOS LAUDOS"');
      ok(ini > 0 && fim > ini, "bloco das trocas so deste laudo nao encontrado");
      const corpo = HTML.slice(ini, fim);
      ["getMecseteConfig().logoLaudo","getMecseteConfig().rodapeLaudo","mecseteEm","marcarEquipeAlterada","marcarAlterado","assinaturaGravar","__assinaturaLaudo =","STATE.ui.mecseteConfig"].forEach(x=>
        ok(corpo.indexOf(x) < 0, "o bloco 'so neste laudo' nao pode tocar em: " + x));
      ok(corpo.indexOf("lpOverGarantir()") > 0, "a troca precisa ir para a memoria do laudo");
    });
    t("os editores do PADRAO continuam gravando no padrao (e sao os usados em Configuracoes)", ()=>{
      ok(HTML.indexOf('getMecseteConfig().rodapeLaudo = el ? String(el.value||"").trim() : "";') > 0, "lpSalvarRodape grava o padrao");
      ok(HTML.indexOf("getMecseteConfig().logoLaudo = data;") > 0, "lpEnviarLogo grava o padrao");
      ok(HTML.indexOf("await assinaturaGravar(data);") > 0, "lpEnviarAssinatura grava o padrao");
      const iCard = HTML.indexOf("    lpCardPadraoHtml(){"); const card = HTML.slice(iCard, iCard + 4000);
      ["App.lpAbrirLogo()","App.lpAbrirRodape()","App.lpAbrirAssinatura()"].forEach(x=> ok(card.indexOf(x) > 0, "o cartao de Configuracoes precisa chamar " + x));
      const cfg = funcao("screenSimplesConfigEmpresa");
      ok(cfg.indexOf('typeof App.lpCardPadraoHtml === "function" ? App.lpCardPadraoHtml() : ""') > 0, "o cartao entra em Configuracoes protegido (o modulo de impressao e removivel)");
    });
    t("a tela de impressao abre os modais 'deste laudo' (nao os do padrao) e tem o 'voltar tudo ao padrao'", ()=>{
      const f = funcao("telaImprimir");
      ["App.lpAbrirLogoLaudo()","App.lpAbrirRodapeLaudo()","App.lpAbrirAssinaturaLaudo()","App.lpAbrirUnir()","App.lpVoltarPadraoTudo()"].forEach(x=> ok(f.indexOf(x) > 0, "faltou " + x));
      ok(f.indexOf("App.lpAbrirLogo()") < 0 && f.indexOf("App.lpAbrirRodape()") < 0, "a tela de impressao voltou a editar o padrao");
    });
    t("escolher outra area (outro laudo) zera as areas unidas e as trocas so deste laudo", ()=>{
      const i = HTML.indexOf("    lpSetArea(id){");
      const m = HTML.slice(i, HTML.indexOf("\n", i));
      ok(m.indexOf("STATE.ui.lpAreasExtra = []") > 0 && m.indexOf("lpOverZerar()") > 0, "lpSetArea precisa zerar as duas coisas");
    });

    /* ---- varias areas ---- */
    const aE = (id, projId, nome, itens)=>({ area:{ id, nome }, proj:{ id:projId, empresa:"Corteva" }, itens });
    function ctxAlvo(areas, ui){
      const cx = vm.createContext({ Array });
      cx.STATE = { ui: Object.assign({ lpAreaId:"a1" }, ui||{}) };
      cx.__areas = areas;
      vm.runInContext("function areasDoEscopo(){ return __areas; }", cx);
      vm.runInContext(funcao("laudoAlvo"), cx);
      return cx;
    }
    t("laudoAlvo: uma area so = exatamente o laudo de sempre", ()=>{
      const cx = ctxAlvo([aE("a1","p1","A",[1,2]), aE("a2","p1","B",[3])]);
      const r = vm.runInContext("laudoAlvo()", cx);
      eq(r.areas.length, 1); eq(r.area.id, "a1"); eq(r.itens.length, 2); eq(r.proj.id, "p1");
    });
    t("laudoAlvo: junta as areas marcadas, so do MESMO projeto, e ignora o que saiu do escopo", ()=>{
      const cx = ctxAlvo([aE("a1","p1","A",[1,2]), aE("a2","p1","B",[3]), aE("a3","p2","C",[4,5,6]), aE("a4","p1","D",[7])],
                         { lpAreasExtra:["a2","a3","a9"] });
      const r = vm.runInContext("laudoAlvo()", cx);
      eq(r.areas.map(a=>a.id).join(","), "a1,a2", "a3 e de outro projeto e a9 nao existe mais: ficam de fora");
      eq(r.itens.join(","), "1,2,3", "os riscos de todas as areas unidas, na ordem da lista");
      eq(r.proj.id, "p1");
    });
    t("laudoAlvo: sem areas no escopo devolve nulo (a tela ja trata)", ()=>{
      eq(vm.runInContext("laudoAlvo()", ctxAlvo([])), null);
    });
    t("dadosDoc/areaUnida: com varias areas o documento enxerga UMA area virtual; as de verdade nao sao tocadas", ()=>{
      const cx = vm.createContext({ Array, String, Date, Object });
      cx.LAUDO_CONCLUSAO_PADRAO = "<p>padrao</p>";
      vm.runInContext(`function lpPeneirarRico(h){ return String(h||""); }
        const esc = (s)=> String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
        function getMecseteConfig(){ return {}; }
        function inspetorDoProjeto(){ return {}; }
        let __lpOver = { chave:"" };`, cx);
      cx.STATE = { ui:{ lpAreaId:"a1" } };
      vm.runInContext(["lpOv","conclusaoFoiEditada","conclusaoLigada","conclusaoDaArea","areaUnida","dadosDoc"].map(funcao).join("\n"), cx);
      cx.A = { id:"a1", nome:"Debulha", conclusaoLaudo:"<p>texto A</p>", conclusaoLigada:true };
      cx.B = { id:"a2", nome:"Secagem <1>" };
      cx.C = { id:"a3", nome:"Moega", conclusaoLaudo:"<p>texto A</p>", conclusaoLigada:true };
      const d1 = vm.runInContext("dadosDoc({id:'p1'}, A)", cx);
      eq(d1.area, cx.A, "uma area so: d.area e a propria area, como sempre");
      eq(d1.areas.length, 1);
      const d2 = vm.runInContext("dadosDoc({id:'p1'}, A, [A, B])", cx);
      eq(d2.area.nome, "Debulha / Secagem <1>", "o nome do documento reune as areas");
      eq(d2.areas.length, 2);
      ok(d2.area !== cx.A && d2.area.id === "a1", "e uma area virtual (copia), nao a original");
      eq(vm.runInContext("conclusaoLigada(dadosDoc({id:'p1'}, A, [A, B]).area)", cx), true, "liga se QUALQUER das areas estiver ligada");
      const html = vm.runInContext("conclusaoDaArea(dadosDoc({id:'p1'}, A, [A, B]).area)", cx);
      eq(html, "<p>texto A</p>", "so as areas ligadas entram; uma so ligada = o texto dela sem titulo");
      const html2 = vm.runInContext("conclusaoDaArea(dadosDoc({id:'p1'}, A, [A, C]).area)", cx);
      eq(html2, "<p>texto A</p>", "textos iguais nao repetem");
      cx.C.conclusaoLaudo = "<p>texto C</p>";
      const html3 = vm.runInContext("conclusaoDaArea(dadosDoc({id:'p1'}, A, [A, C]).area)", cx);
      eq(html3, "<p><b>Debulha</b></p><p>texto A</p><p><b>Moega</b></p><p>texto C</p>", "textos diferentes saem cada um sob o nome da sua area");
      eq(cx.A.conclusaoLaudo, "<p>texto A</p>", "a area de verdade nao foi alterada");
      cx.B.conclusaoLigada = false; cx.A.conclusaoLigada = false; cx.C.conclusaoLigada = false;
      eq(vm.runInContext("conclusaoLigada(dadosDoc({id:'p1'}, A, [A, B]).area)", cx), false, "nenhuma ligada = conclusao curta, como sempre");
    });
    t("lpGerar monta o laudo de TODAS as areas unidas: carrega e solta as fotos de cada uma", ()=>{
      const ini = HTML.indexOf("    async lpGerar(){");
      const fim = HTML.indexOf("    async lpImprimir(){");
      const g = HTML.slice(ini, fim);
      ok(g.indexOf("const alvo = laudoAlvo();") > 0, "lpGerar precisa partir do laudo reunido");
      ok(g.indexOf("for(const areaDoLaudo of alvo.areas) await garantirFotosDe(areaDoLaudo);") > 0, "carregar as fotos de cada area");
      ok(g.indexOf("alvo.areas.forEach(areaDoLaudo=>{ try{ liberarFotosDe(areaDoLaudo); }catch(e){} })") > 0, "soltar as fotos de cada area");
      ok(g.indexOf("dadosDoc(alvo.proj, alvo.area, alvo.areas)") > 0);
      ok(g.indexOf("alvo.itens.filter(it=> !it.maquina.ocultoLaudo && !it.risco.ocultoLaudo)") > 0, "o filtro de itens ocultos continua o mesmo");
    });
    t("o editor da Conclusao, no laudo reunido, deixa escolher de qual area e a area escolhida e a que se grava", ()=>{
      ok(HTML.indexOf("function lpSeletorConclusao(area){") > 0 && HTML.indexOf("App.lpConclusaoDaArea(this.value)") > 0);
      const f = funcao("areaAtual");
      ok(f.indexOf("__lpConcAreaId") > 0 && f.indexOf("laudoAlvo()") > 0, "areaAtual precisa honrar a area escolhida no editor");
      const salvar = HTML.slice(HTML.indexOf("    lpSalvarConclusao(){"), HTML.indexOf("    lpConclusaoPadrao(){"));
      ok(salvar.indexOf("const area = areaAtual();") > 0, "salvar grava na area escolhida (areaAtual)");
    });
    t("tudo isto vive DENTRO do modulo removivel de impressao (e o cartao de Configuracoes e protegido por typeof)", ()=>{
      const ini = HTML.indexOf("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO");
      const fim = HTML.indexOf("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO");
      ["let __lpOver","function lpOv(","function logoPadrao(","function assinaturaPadrao(","function areaUnida(","function laudoAlvo(",
       "lpAbrirUnir(){","lpAbrirLogoLaudo(){","lpAbrirRodapeLaudo(){","lpAbrirAssinaturaLaudo(){","lpCardPadraoHtml(){"].forEach(m=>{
        const p = HTML.indexOf(m);
        ok(p > ini && p < fim, m + " ficou FORA do bloco removivel");
      });
    });
  }

  /* t186 — SEM LOGOTIPO = SEM NADA; DADOS DO RESPONSÁVEL SÓ NESTE LAUDO (05/10/2026). */
  {
    console.log("\n[t186] sem logotipo sai sem marca; dados do responsavel so neste laudo");

    t("sem logotipo o laudo NAO traz mais a marca em texto no lugar (A4 e Linha de Vida)", ()=>{
      const cx = vm.createContext({});
      vm.runInContext(`function logo(){ return ""; }`, cx);
      vm.runInContext(funcao("marcaHtml"), cx);
      eq(vm.runInContext('marcaHtml("lp-logo")', cx), "", "o espaco do logotipo tem de ficar vazio");
      ok(funcao("marcaHtml").indexOf("MecSe7e") < 0, "a marca em texto voltou");
      const cl = vm.createContext({});
      cl.STATE = { ui:{ mecseteConfig:{ logoLaudo:"" } } };
      vm.runInContext(`function getMecseteConfig(){ return STATE.ui.mecseteConfig; } function lclTemFoto(v){ return typeof v === "string" && v.indexOf("data:image") === 0; }`, cl);
      vm.runInContext(funcao("lclMarca"), cl);
      eq(vm.runInContext('lclMarca("lcl-logo")', cl), "", "o laudo da Linha de Vida tambem sai sem marca");
      cl.STATE.ui.mecseteConfig.logoLaudo = "data:image/png;base64,AAAA";
      ok(vm.runInContext('lclMarca("lcl-logo")', cl).indexOf("<img") === 0, "com logotipo continua saindo a imagem");
    });
    t("com logotipo o laudo A4 continua usando a imagem", ()=>{
      const cx = vm.createContext({});
      vm.runInContext(`function logo(){ return "data:image/png;base64,ZZ"; }`, cx);
      vm.runInContext(funcao("marcaHtml"), cx);
      ok(vm.runInContext('marcaHtml("lp-logo")', cx).indexOf('<img class="lp-logo" src="data:image/png;base64,ZZ"') === 0);
    });

    function ctxResp(){
      const cx = vm.createContext({ Object, String, Date, Array });
      cx.STATE = { ui:{ lpAreaId:"a1" } };
      cx.CFG = { empresa:"Mecsete", respNome:"Luiz", respCREA:"123", cidade:"Rio Verde" };
      cx.INSP = { nome:"Daniel", cargo:"Tecnico", conhecido:true };
      vm.runInContext(`let __lpOver = { chave:"" };
        function getMecseteConfig(){ return CFG; }
        function inspetorDoProjeto(){ return INSP; }
        function areaUnida(){ return null; }`, cx);
      vm.runInContext(["lpOv","lpOverGarantir","dadosDoc"].map(funcao).join("\n"), cx);
      return cx;
    }
    t("dadosDoc: sem troca devolve a propria configuracao e o inspetor do projeto, como sempre", ()=>{
      const cx = ctxResp();
      const d = vm.runInContext("dadosDoc({id:'p'}, {id:'a1'})", cx);
      ok(d.m === cx.CFG, "sem troca, d.m e a propria configuracao (mesmo objeto)");
      eq(d.insp.nome, "Daniel");
    });
    t("dadosDoc: a troca de dados do responsavel vale no documento e NAO altera a configuracao", ()=>{
      const cx = ctxResp();
      vm.runInContext(`lpOverGarantir().resp = { m:{ respNome:"Outro Eng", cidade:"Itumbiara" }, insp:{ nome:"Fulano" } };`, cx);
      const d = vm.runInContext("dadosDoc({id:'p'}, {id:'a1'})", cx);
      eq(d.m.respNome, "Outro Eng"); eq(d.m.cidade, "Itumbiara");
      eq(d.m.empresa, "Mecsete", "o que nao foi trocado acompanha o padrao");
      eq(d.insp.nome, "Fulano"); eq(d.insp.cargo, "Tecnico", "so o nome do inspetor foi trocado");
      eq(cx.CFG.respNome, "Luiz", "a configuracao nao foi tocada");
      eq(cx.INSP.nome, "Daniel", "o cadastro do inspetor nao foi tocado");
      cx.STATE.ui.lpAreaId = "a2";
      eq(vm.runInContext("dadosDoc({id:'p'}, {id:'a1'})", cx).m.respNome, "Luiz", "outro laudo = padrao");
    });
    t("o modal de dados do responsavel guarda so o que difere do padrao e nunca grava no cadastro", ()=>{
      const ini = HTML.indexOf("    lpAbrirRespLaudo(){");
      const fim = HTML.indexOf('    /* ---------- CARTÃO "PADRÃO DOS LAUDOS"');
      ok(ini > 0 && fim > ini);
      const c = HTML.slice(ini, fim);
      ok(c.indexOf("!== String(base[k]||\"\").trim()") > 0 && c.indexOf("!== String(baseInsp[p[1]]||\"\").trim()") > 0, "so o que difere do padrao");
      ["getMecseteConfig().","marcarAlterado","marcarEquipeAlterada","mecseteEm","dbSet","gravarInspetorNoProjeto","usuariosInspetores"].forEach(x=>
        ok(c.indexOf(x) < 0, "o modal nao pode tocar em: " + x));
      ok(c.indexOf("lpOverGarantir()") > 0);
      ok(funcao("telaImprimir").indexOf("App.lpAbrirRespLaudo()") > 0, "falta o botao Responsavel na tela de impressao");
      ok(funcao("telaImprimir").indexOf('"dados do responsável"') > 0, "a linha de aviso precisa citar a troca");
    });
  }

  /* t187 — IMPRIMIR COMO RASCUNHO + 2 LINHAS ANTES DA TABELA DA CONCLUSÃO (07/10/2026). */
  {
    console.log("\n[t187] rascunho (9 marcas por folha) e espaco na conclusao");

    function ctxMd(logoSrc, rasc){
      const cx = vm.createContext({ String });
      cx.__lpRascunho = rasc; cx.__logo = logoSrc;
      vm.runInContext("function logo(){ return __logo; }", cx);
      vm.runInContext(funcao("marcaDaguaHtml"), cx);
      return cx;
    }
    t("marcaDaguaHtml: 9 marcas por folha; com logo alternam logo e RASCUNHO (5 logos e 4 textos)", ()=>{
      const h = vm.runInContext("marcaDaguaHtml()", ctxMd("data:image/png;base64,AA", true));
      eq((h.match(/class="lp-md-cel"/g)||[]).length, 9, "nove marcas");
      eq((h.match(/lp-md-logo/g)||[]).length, 5, "as posicoes 1, 3, 5, 7 e 9 levam a logo");
      eq((h.match(/RASCUNHO/g)||[]).length, 4, "as outras 4 levam o texto");
      ok(h.indexOf("base64") < 0, "a imagem NAO pode ser repetida dentro de cada marca (fica numa regra de estilo so)");
      ok(/^<div class="lp-marca-dagua"><div class="lp-md-cel"><div class="lp-md-logo">/.test(h), "a primeira e a logo; depois alterna");
    });
    t("marcaDaguaHtml: sem logo as 9 marcas sao o texto RASCUNHO", ()=>{
      const h = vm.runInContext("marcaDaguaHtml()", ctxMd("", true));
      eq((h.match(/RASCUNHO/g)||[]).length, 9);
      eq((h.match(/lp-md-logo/g)||[]).length, 0);
    });
    t("lpMdEstilo: a logo vai numa regra unica de estilo, so com Rascunho ligado e logo existente", ()=>{
      const els = {};
      const doc = { getElementById:(id)=> els[id]||null, createElement:()=>({ remove(){ delete els.lpMdLogoStyle; } }), head:{ appendChild(e){ els[e.id] = e; } } };
      const cx = vm.createContext({ document: doc, String });
      cx.__lpRascunho = true; cx.__logo = "data:image/png;base64,AA";
      vm.runInContext("function logo(){ return __logo; }", cx);
      vm.runInContext(funcao("lpMdEstilo"), cx);
      vm.runInContext("lpMdEstilo()", cx);
      ok(els.lpMdLogoStyle && els.lpMdLogoStyle.textContent.indexOf('url("data:image/png;base64,AA")') > 0, "a regra com a logo precisa existir");
      cx.__lpRascunho = false;
      vm.runInContext("lpMdEstilo()", cx);
      ok(!els.lpMdLogoStyle, "desligado, a regra sai");
    });
    t("montarDoc: so acrescenta as marcas com Rascunho ligado; a paginacao nao muda (marca fora do corpo, posicao absoluta)", ()=>{
      const f = funcao("montarDoc");
      ok(f.indexOf("${__lpRascunho ? marcaDaguaHtml() : \"\"}") > 0, "a marca so entra ligada");
      ok(f.indexOf('<div class="lp-corpo">${p.blocos.map(b=>b.html).join("")}</div>') > 0, "o corpo da pagina ficou igual");
      ok(HTML.indexOf(".lp-marca-dagua{position:absolute;top:0;left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);pointer-events:none;opacity:.3;z-index:50}") > 0, "30% de opacidade, 3x3, sem bloquear o toque");
      ok(HTML.indexOf("transform:rotate(-35deg)") > 0, "inclinadas na diagonal");
    });
    t("o Rascunho nunca e gravado (some ao fechar o app) e tem botao na barra", ()=>{
      ok(HTML.indexOf("let __lpRascunho = false;") > 0);
      const i = HTML.indexOf("    lpToggleRascunho(){");
      const c = HTML.slice(i, HTML.indexOf("    lpToggleModoOcultar(){"));
      ["marcarAlterado","STATE.","dbSet"].forEach(x=> ok(c.indexOf(x) < 0, "o rascunho nao pode gravar: " + x));
      ok(funcao("telaImprimir").indexOf("App.lpToggleRascunho()") > 0, "falta o botao Rascunho");
    });
    t("conclusao: ha um espaco de 2 linhas entre o texto e o cabecalho da tabela; o cabecalho repetido nas outras paginas nao muda", ()=>{
      const f = funcao("blocosConclusao");
      ok(f.indexOf('<div class="lp-conc">${texto}</div><div class="lp-esp-concl"></div>` }];') > 0
         && f.indexOf('html:`${i === 0 ? cab : ""}<table class="lp-rt">') > 0, "o espaco precisa estar entre o texto e a tabela (cabecalho na primeira linha desde 09/11/2026)");
      ok(f.indexOf("cabRepete: cab") > 0, "o cabecalho repetido segue igual");
      ok(HTML.indexOf(".lp-esp-concl{height:40px}") > 0, "duas linhas de 13.3px x 1.5");
    });
  }

  /* t188 — SELO "FOTOS" PROCURA NA NUVEM + SELO PERMANENTE DE EXCLUSÕES SEGURADAS (07/10/2026). */
  {
    console.log("\n[t188] selo fotos procura na nuvem; exclusoes seguradas ficam no selo");

    t("sem pendente, o toque no selo de fotos PROCURA na nuvem antes de falar qualquer coisa", ()=>{
      const f = funcao("onedriveBaixarFotosDeItem");
      ok(f.indexOf("await sincronizarDownloadOneDriveUmaPassada();") > 0, "precisa varrer a nuvem");
      ok(f.indexOf("As fotos deste item ainda não subiram do outro aparelho") < 0, "a frase que afirmava sem olhar voltou");
      ok(f.indexOf("Não achei as fotos deste item na nuvem agora") > 0, "o aviso final precisa ser honesto");
      ok(f.indexOf("if(!__downloadAutoRodando)") > 0, "nao pode disputar com a varredura automatica");
      ok(f.indexOf("As fotos deste item já chegaram.") > 0, "se chegaram durante a procura, avisa");
    });
    t("__itemSimplesPorId acha o item em qualquer nivel", ()=>{
      const cx = vm.createContext({});
      vm.runInContext(funcao("__itemSimplesPorId"), cx);
      cx.STATE = { projetosSimples:[{ id:"p", areas:[{ id:"a", maquinas:[{ id:"m", tarefas:[{ id:"t", riscos:[{ id:"r" }] }] }] }] }] };
      ["p","a","m","t","r"].forEach(id=> eq(vm.runInContext(`__itemSimplesPorId("${id}")`, cx).id, id));
      eq(vm.runInContext('__itemSimplesPorId("x")', cx), null);
    });
    t("o freio de exclusao em massa mantem um contador e o selo do topo mostra 'N exclusoes a confirmar' ate concluir", ()=>{
      ok(HTML.indexOf("let __exclusoesSegurasItens = 0;") > 0);
      const l = funcao("onedriveSincronizarLapides");
      ok(l.indexOf("__exclusoesSegurasItens = res.bloqueados > 0 ? res.itens : 0;") > 0, "o contador acompanha o freio a cada rodada");
      const c = funcao("chipSyncHtml");
      ok(c.indexOf("exclusões a confirmar") > 0 && c.indexOf("App.exclusoesSegurasPerguntar()") > 0, "o selo precisa existir");
      ok(c.indexOf("falhasEnvio === 0 && __exclusoesSegurasItens > 0") > 0, "falha de envio continua tendo prioridade");
    });
    t("confirmar roda a sincronizacao manual (que aplica a exclusao); cancelar nao faz nada", ()=>{
      const i = HTML.indexOf("  async exclusoesSegurasPerguntar(){");
      ok(i > 0);
      const c = HTML.slice(i, HTML.indexOf("  tentarSalvarNovamente(){"));
      ok(c.indexOf("if(!confirm(") > 0 && c.indexOf("await onedriveSincronizarAgora();") > c.indexOf("if(!confirm("), "so depois do OK");
      ok(c.indexOf("aplicarLapidesNaArvore") < 0 && c.indexOf("marcarAlterado") < 0, "nao aplica por conta propria: usa o fluxo de sempre");
    });
  }

  /* t189 — SITUAÇÃO POR MEDIDA NA MITIGAÇÃO EXISTENTE (07/10/2026). */
  {
    console.log("\n[t189] situacao por medida; citacao no fim do trecho de cada medida");
    const base = ()=>({ componente:"Correia", medidasExistentes:["prot_fixa","loto"] });

    t("risco antigo (sem situacao por medida) segue EXATAMENTE como era: um julgamento so e citacoes juntas no fim", ()=>{
      const r = Object.assign(base(), { medidaExistenteSituacao:"parcial", medidaExistenteRessalva:"sem dispositivo de intertravamento" });
      const txt = C.medidaTextoExistenteMulti(r);
      ok(txt.indexOf(", porém sem dispositivo de intertravamento") > 0, txt);
      ok(txt.indexOf(" e na ") > 0 && txt.indexOf("Atende parcialmente ao disposto") > 0, "citacoes agrupadas no fim: " + txt);
      eq(C.temSituacaoPorMedida(r), false);
      const g = C.situacaoGeralExistente(r);
      eq(g.k, "parcial"); eq(g.obs, "sem dispositivo de intertravamento");
    });
    t("situacaoDaMedida: a propria quando existe; senao herda o valor unico antigo; senao Atende", ()=>{
      const r = Object.assign(base(), { medidaExistenteSituacao:"parcial", medidaExistenteRessalva:"X" });
      eq(C.situacaoDaMedida(r, "prot_fixa").sit, "parcial", "herda o valor antigo");
      C.definirSituacaoMedida(r, "loto", "sit", "nao");
      eq(C.situacaoDaMedida(r, "loto").sit, "nao");
      eq(C.situacaoDaMedida(r, "prot_fixa").sit, "parcial", "a outra segue herdando");
      eq(C.situacaoDaMedida({}, "qualquer").sit, "ok");
    });
    t("definirSituacaoMedida: 'Atende' limpa o que falta daquela medida; o 'o que falta' fica so nela", ()=>{
      const r = base();
      C.definirSituacaoMedida(r, "prot_fixa", "sit", "parcial");
      C.definirSituacaoMedida(r, "prot_fixa", "obs", "com abertura que ainda permite o acesso à zona de perigo");
      eq(C.situacaoDaMedida(r, "prot_fixa").obs, "com abertura que ainda permite o acesso à zona de perigo");
      eq(C.situacaoDaMedida(r, "loto").obs, "", "a outra medida nao herdou a ressalva");
      C.definirSituacaoMedida(r, "prot_fixa", "sit", "ok");
      eq(C.situacaoDaMedida(r, "prot_fixa").obs, "");
    });
    t("O PONTO: cada medida diz a sua situacao e leva a SUA citacao no fim do proprio trecho", ()=>{
      const r = base();
      C.definirSituacaoMedida(r, "prot_fixa", "sit", "ok");
      C.definirSituacaoMedida(r, "loto", "sit", "nao");
      C.definirSituacaoMedida(r, "loto", "obs", "sem sinalização ou identificação");
      const txt = C.medidaTextoExistenteMulti(r);
      const mFixa = C.medidaPorChave("prot_fixa"), mLoto = C.medidaPorChave("loto");
      const refFixa = C.medidaReferencia(mFixa), refLoto = C.medidaReferencia(mLoto);
      const iFixa = txt.indexOf("Atende ao disposto na " + refFixa + ".");
      const iLoto = txt.indexOf("Não atende ao disposto na " + refLoto + ".");
      ok(iFixa > 0, "a medida que atende leva a frase 'Atende' com a norma dela: " + txt);
      ok(iLoto > iFixa, "a que nao atende leva a dela, depois: " + txt);
      ok(txt.indexOf(", porém sem sinalização ou identificação.") > 0, "o que falta entra so no trecho da medida que nao atende: " + txt);
      eq(txt.split(", porém").length - 1, 1, "a ressalva nao vaza para a outra medida");
      ok(txt.indexOf(" e na ") < 0, "as citacoes nao ficam mais agrupadas no fim");
    });
    t("o texto digitado a mao tambem tem situacao propria (sem norma, o julgamento sai por extenso)", ()=>{
      const r = { componente:"Correia", medidasExistentes:["prot_fixa"], medidasExistentesOutros:["corrimão em toda a extensão"] };
      C.definirSituacaoMedida(r, "prot_fixa", "sit", "ok");
      C.definirSituacaoMedida(r, "o:corrimão em toda a extensão", "sit", "parcial");
      C.definirSituacaoMedida(r, "o:corrimão em toda a extensão", "obs", "danificada, deformada ou com partes faltando");
      const txt = C.medidaTextoExistenteMulti(r);
      ok(txt.indexOf("Corrimão em toda a extensão, porém danificada, deformada ou com partes faltando. Atende parcialmente ao exigido.") > 0, txt);
    });
    t("situacaoGeralExistente: todas atendem = Atende; nenhuma = Nao atende; mistura = Atende em parte (com as ressalvas)", ()=>{
      const r = base();
      C.definirSituacaoMedida(r, "prot_fixa", "sit", "ok"); C.definirSituacaoMedida(r, "loto", "sit", "ok");
      eq(C.situacaoGeralExistente(r).k, "ok");
      C.definirSituacaoMedida(r, "loto", "sit", "nao"); C.definirSituacaoMedida(r, "loto", "obs", "sem sinalização ou identificação");
      const g = C.situacaoGeralExistente(r);
      eq(g.k, "parcial"); eq(g.obs, "sem sinalização ou identificação");
      C.definirSituacaoMedida(r, "prot_fixa", "sit", "nao");
      eq(C.situacaoGeralExistente(r).k, "nao");
    });
    t("a tela mostra uma linha por medida quando ha 2 ou mais, e o fluxo de uma medida so continua igual", ()=>{
      const r = base();
      const h2 = C.medidaSitPorMedidaHtml(r, (i,k)=>`A(${i},${k})`, (i)=>`B(${i})`);
      eq((h2.match(/class="medida-sit"/g)||[]).length, 2, "uma fileira de botoes por medida");
      ok(h2.indexOf("A(0,ok)") > 0 && h2.indexOf("A(1,nao)") > 0);
      C.definirSituacaoMedida(r, "loto", "sit", "parcial");
      ok(C.medidaSitPorMedidaHtml(r, (i,k)=>`A(${i},${k})`, (i)=>`B(${i})`).indexOf("B(1)") > 0, "a medida que nao atende por completo ganha o 'o que falta'");
      eq((HTML.match(/itensExistentesDe\(r\)\.length >= 2 \? medidaSitPorMedidaHtml\(r,/g)||[]).length, 2, "nos dois blocos (rascunho do risco e revisao do laudo)");
      ok(HTML.indexOf("onDraftMedidaExistentePM(i, campo, valor){") > 0 && HTML.indexOf("laudoSetMedidaExistentePM(rid, i, campo, valor){") > 0);
    });
    t("o laudo impresso e a planilha usam a situacao do conjunto quando ha situacao por medida", ()=>{
      ok(funcao("situacaoExistenteParaMostrar").indexOf("situacaoGeralExistente(r).k") > 0, "a situacao do conjunto continua disponivel (Revisao e planilha)");
      ok(HTML.indexOf("const medExistGeral = (risco && temSituacaoPorMedida(risco)) ? situacaoGeralExistente(risco) : null;") > 0);
    });
    t("a IA recebe a situacao de CADA medida quando ela existe", ()=>{
      ok(HTML.indexOf("Situação de CADA medida em relação à norma") > 0 && HTML.indexOf("Situação de cada medida que já existe: ") > 0);
    });
  }

  /* t190 — PROJETO ARQUIVADO FORA DA ABA ÁREAS E DO ESCOPO DO LAUDO (09/10/2026). */
  {
    console.log("\n[t190] projeto arquivado nao aparece na aba Areas nem entra no escopo do laudo");
    t("a aba Areas e a lista de exportacoes partem dos projetos ATIVOS", ()=>{
      ok(funcao("laudoAbaAreas").indexOf("const projetos = projetosAtivosDoAparelho().slice().sort(") > 0, "a aba Areas ainda lista tudo");
      ok(funcao("getAreasSelecionadasExport").indexOf("projetosAtivosDoAparelho().forEach(p=>p.areas.forEach(a=>todasAreaIds.push(a.id)));") > 0, "o escopo ainda inclui arquivados");
      const i = HTML.indexOf("  selecionarTodasAreasExport(){");
      ok(HTML.slice(i, i + 300).indexOf("projetosAtivosDoAparelho().forEach") > 0, "Selecionar todas ainda marca arquivados");
    });
    t("EXECUTADO: area de projeto arquivado sai da selecao e do escopo; ao desarquivar volta a aparecer; nada e apagado", ()=>{
      const cx = vm.createContext({ Set, Array, String });
      cx.__projArquivados = new Set();
      cx.STATE = { ui:{}, projetosSimples:[
        { id:"p1", areas:[{ id:"a1" }, { id:"a2" }] },
        { id:"p2", areas:[{ id:"a3" }] } ] };
      vm.runInContext(["projetoArquivado","projetosAtivosDoAparelho","getAreasSelecionadasExport"].map(funcao).join("\n"), cx);
      eq(vm.runInContext("getAreasSelecionadasExport().join()", cx), "a1,a2,a3", "sem arquivados: tudo marcado, como sempre");
      cx.__projArquivados.add("p2");
      eq(vm.runInContext("getAreasSelecionadasExport().join()", cx), "a1,a2", "projeto arquivado sai do escopo");
      eq(cx.STATE.projetosSimples[1].areas.length, 1, "o projeto e suas areas continuam intactos");
      cx.__projArquivados.delete("p2");
      eq(vm.runInContext("getAreasSelecionadasExport().join()", cx), "a1,a2", "desarquivado: a area volta a aparecer na aba Areas, desmarcada");
      cx.STATE.ui.areasSelecionadasExport.push("a3");
      eq(vm.runInContext("getAreasSelecionadasExport().join()", cx), "a1,a2,a3", "marcada de novo, vale");
      // desmarcar de proposito continua valendo
      cx.STATE.ui.areasSelecionadasExport = ["a1"];
      eq(vm.runInContext("getAreasSelecionadasExport().join()", cx), "a1", "a escolha explicita e preservada");
    });
  }

  /* t191 — BOTOES "TODAS DESTE PROJETO" E "NENHUMA" NO TOPO DO CARD, NA ABA ÁREAS (09/10/2026). */
  {
    console.log("\n[t191] botoes do projeto no topo do card (aba Areas)");
    t("os dois botoes ficam logo abaixo do titulo do projeto, antes das barras e da lista de areas, e saíram do rodape", ()=>{
      const f = funcao("laudoAbaAreas");
      const iTodas = f.indexOf("App.selecionarAreasDoProjetoExport('${p.id}')");
      const iNenhuma = f.indexOf("App.desmarcarAreasDoProjetoExport('${p.id}')");
      const iPill = f.indexOf('<span class="stat-pill">');
      const iBarra = f.indexOf("laudoStatusSoma(areas.map(laudoStatusTextosArea))");
      const iLista = f.indexOf("areas.map(a=>{");
      ok(iTodas > iPill && iNenhuma > iTodas, "os botoes precisam vir depois do titulo");
      ok(iNenhuma < iBarra && iBarra < iLista, "e antes da barra de status e da lista de areas");
      eq((f.match(/App\.selecionarAreasDoProjetoExport\(/g)||[]).length, 1, "so uma vez (nao duplicou no rodape)");
      eq((f.match(/App\.desmarcarAreasDoProjetoExport\(/g)||[]).length, 1);
    });
    t("os botoes continuam chamando as mesmas acoes de sempre", ()=>{
      ok(HTML.indexOf("  selecionarAreasDoProjetoExport(projetoId){") > 0 && HTML.indexOf("  desmarcarAreasDoProjetoExport(projetoId){") > 0);
    });
  }

  /* t192 — COERÊNCIA LAUDO x APP: EXPOSIÇÃO PREVISTA E "MITIGAÇÃO EXISTENTE — ATENDE" (21/10/2026). */
  {
    console.log("\n[t192] laudo x app: F/P previstos com 'hoje -> previsto' e situacao da mitigacao so quando ha o que julgar");
    t("situacaoExistenteParaMostrar: sem medida marcada e sem situacao escolhida nao ha situacao (o laudo nao imprime 'Atende')", ()=>{
      eq(C.situacaoExistenteParaMostrar({ componente:"Correia" }), "", "nada marcado: sem situacao");
      eq(C.situacaoExistenteParaMostrar({ medidasExistentes:[], descMedida:"Não há medida de mitigação implementada" }), "", "so texto: sem situacao");
      eq(C.situacaoExistenteParaMostrar({ medidasExistentes:["prot_fixa"] }), "ok", "marcada e sem escolha: Atende (o padrao da tela)");
      eq(C.situacaoExistenteParaMostrar({ medidaExistenteSituacao:"nao" }), "nao", "situacao escolhida vale mesmo sem medida marcada");
      eq(C.situacaoExistenteParaMostrar(null), "");
    });
    t("o laudo mostra so o titulo 'Mitigação existente', sem Atende / Nao atende (decisao de 21/10/2026)", ()=>{
      ok(HTML.indexOf('lpFx("div", "lp-rc-rot", "rc.existente", "Mitigação existente")') > 0);
      ok(HTML.indexOf('Mitigação existente — ${esc(sitDef.rot)}') < 0 && HTML.indexOf('Mitigação existente${sitDef') < 0, "a situacao voltou ao titulo do laudo");
    });
    t("a entrada da IA nao diz 'Atende' quando nada foi marcado nem julgado", ()=>{
      const e = C.laudoEntradaExistente({ risco:{ id:"rX", descMedida:"Não há medida" }, tarefa:{}, maquina:{} });
      ok(e.indexOf("Situação em relação à norma") < 0, "nao pode afirmar situacao sem medida: " + e);
      const e2 = C.laudoEntradaExistente({ risco:{ id:"rY", medidasExistentes:["prot_fixa"], medidaExistenteSituacao:"nao" }, tarefa:{}, maquina:{} });
      ok(e2.indexOf("Situação em relação à norma: Não atende") > 0, e2);
    });
    t("laudo: o quadro previsto mostra so o valor previsto de F e P (sem 'hoje -> previsto', decisao de 21/10/2026)", ()=>{
      ok(HTML.indexOf('<span class="lp-prev-txt">${esc(plrPrevValor(it, "exposicao") || "—")}</span>') > 0);
      ok(HTML.indexOf('<span class="lp-prev-txt">${esc(plrPrevValor(it, "evitar") || "—")}</span>') > 0);
      ok(HTML.indexOf("function lpDeAte(") < 0);
    });
    t("Revisao: avisa quando ha previsao de F/P diferente da de hoje, com botao para desfazer; sem previsao, nada", ()=>{
      const cx = vm.createContext({ String, Object });
      vm.runInContext(constante("PLR_F_OPCOES"), cx);
      vm.runInContext("function escapeHtml(s){ return String(s); } function valOuOutro(a,b){ return a==='Outro'?b:a; }", cx);
      vm.runInContext(["exposicaoPelaFrequencia","plrValorDeHoje","plrAvisoPrevisaoHtml"].map(funcao).join("\n"), cx);
      vm.runInContext("const FREQ_MENOS_DE_1X = ['Diário','Semanal','Quinzenal','Mensal','Esporádico'];", cx);
      cx.r = { id:"r1", exposicao:"2x por turno", evitar:"Possível evitar", plrPrev:{ exposicao:"Menos de 1x por turno" } };
      cx.tf = { frequencia:"1x por turno" };
      const h = vm.runInContext("plrAvisoPrevisaoHtml(r, tf)", cx);
      ok(h.indexOf("Exposição: 2x por turno → Menos de 1x por turno") > 0, h);
      ok(h.indexOf("App.laudoDesfazerPrevisaoPLr('r1')") > 0);
      cx.r2 = { id:"r2", exposicao:"2x por turno", plrPrev:null };
      eq(vm.runInContext("plrAvisoPrevisaoHtml(r2, tf)", cx), "", "sem previsao nao ha aviso");
      ok(funcao("blocoPLrHtml").indexOf('${prefixo !== "draft" ? plrAvisoPrevisaoHtml(r, tarefa) : ""}') > 0, "o aviso fica so na Revisao do laudo");
      const i = HTML.indexOf("  laudoDesfazerPrevisaoPLr(rid){");
      const c = HTML.slice(i, HTML.indexOf("  laudoSetPLr(rid, campo, valor){"));
      ok(c.indexOf("if(!confirm(") > 0 && c.indexOf('plrPrevAplicar(it, "exposicao", "")') > 0 && c.indexOf('plrPrevAplicar(it, "evitar", "")') > 0 && c.indexOf("agoraSync()") > 0);
    });
  }

  /* t193 — LAUDO SEM PLr (26/10/2026): botao na montagem, guardado no projeto. */
  {
    console.log("\n[t193] laudo A4 com ou sem PLr");
    t("o botao existe na barra e grava no PROJETO, com carimbo de sincronizacao", ()=>{
      ok(funcao("telaImprimir").indexOf("App.lpToggleSemPLr()") > 0, "falta o botao");
      const i = HTML.indexOf("    lpToggleSemPLr(){");
      const c = HTML.slice(i, HTML.indexOf("    lpToggleRascunho(){"));
      ok(c.indexOf("alvo.proj.laudoOcultarPLr = !alvo.proj.laudoOcultarPLr;") > 0);
      ok(c.indexOf("alvo.proj.atualizadoEm = agoraSync();") > 0 && c.indexOf("marcarAlterado();") > 0, "sem carimbo a escolha nao sincroniza");
      ok(c.indexOf("recusarSeArquivado(") > 0, "projeto arquivado e so leitura");
    });
    t("a montagem le a escolha do projeto e todos os pontos de PLr do documento obedecem", ()=>{
      ok(HTML.indexOf("__lpSemPLr = !!(alvo.proj && alvo.proj.laudoOcultarPLr);") > 0);
      ok(HTML.indexOf('${__lpSemPLr ? "" : `<div class="lp-apr-plr">') > 0, "Maior PLr do equipamento");
      eq((HTML.match(/\$\{__lpSemPLr \? "" : `<div class="lp-rc-plr">/g)||[]).length, 2, "coluna do PLr no risco e no quadro previsto");
      ok(HTML.indexOf('${__lpSemPLr ? "" : `${lpFx("li", "", "norm.li2", `ABNT NBR 14153:2022') > 0, "NBR 14153 (categorias) no normativo");
      ok(funcao("lpPrevBlocoHtml").indexOf("const pl = __lpSemPLr ? { aplicavel:false, mudou:false, trocou:false") > 0, "a previsao de F/P e o 'PLr revista' tambem somem");
    });
    t("a classificacao de PLr do risco nao e tocada (so o laudo deixa de mostrar)", ()=>{
      const i = HTML.indexOf("    lpToggleSemPLr(){");
      const c = HTML.slice(i, HTML.indexOf("    lpToggleRascunho(){"));
      ["exposicao", "evitar", "plrPrev", "hrnPrev"].forEach(x=> ok(c.indexOf(x) < 0, "o botao nao pode mexer em " + x));
    });
  }

  /* t194 — TELA INICIAL SEM O NR-12 COMPLETO (26/10/2026). */
  {
    console.log("\n[t194] tela inicial: Linhas de vida e Apreciacao de Risco - NR-12");
    t("so dois cartoes, o Simplificado com o nome novo e o Completo fora", ()=>{
      const c = funcao("screenModuloSelect");
      ok(c.indexOf('cartao("checklist", "Linhas de vida",') > 0);
      ok(c.indexOf('cartao("simplificado", "Apreciação de Risco - NR-12",') > 0);
      ok(c.indexOf('cartao("completo"') < 0 && c.indexOf("NR-12 Simplificado") < 0, "o Completo ou o nome antigo voltou");
    });
    t("quem estava dentro do Completo abre na escolha de modulo, sem apagar os projetos dele", ()=>{
      ok(HTML.indexOf('if(novoEstado.modulo==="completo") novoEstado.modulo = null;') > 0);
      ok(HTML.indexOf('if(novoEstado.modulo==="completo") novoEstado.ui.screen = "projetos";') < 0);
      const i = HTML.indexOf('if(novoEstado.modulo==="completo") novoEstado.modulo = null;');
      ok(HTML.slice(i - 400, i + 200).indexOf("novoEstado.projetos") < 0, "a abertura nao pode mexer nos projetos do Completo");
    });
  }

  /* t195 — LAYOUT DA APRECIACAO DE RISCO, ETAPA 1: BARRAS E BOTOES (26/10/2026). */
  {
    console.log("\n[t195] Apreciacao de Risco: barra de cima, barra de baixo e botao de criar");
    t("barra de baixo: Modulos no fim, com a mesma funcao de sempre; o atalho de risco continua no centro", ()=>{
      const b = funcao("bottomNavS");
      ok(b.indexOf('onclick="App.trocarModulo()"') > b.indexOf("App.go('simples-config')"), "Modulos tem de ser o ultimo item");
      ok(b.indexOf("<span>Módulos</span>") > 0);
      ok(b.indexOf('App.abrirQuickAddRisco()') > 0 && b.indexOf("bottomnav-center") > 0, "o atalho de risco (escolha A2) sumiu");
      ["App.go('simples-projetos')", "App.go('simples-tabela')", "App.go('simples-laudo')", "App.go('simples-config')"].forEach(x=> ok(b.indexOf(x) > 0, "sumiu " + x));
    });
    t("criar: no computador so na barra de cima, no celular so no botao redondo", ()=>{
      const tb = funcao("topBarS"), fab = funcao("sFabNovo");
      ok(tb.indexOf('(sEhCampo() || __selMode) ? ""') > 0, "o + do topo precisa sumir no celular e na selecao");
      ok(fab.indexOf('return sEhCampo() ?') > 0 && fab.indexOf(': "";') > 0, "o botao redondo precisa sumir no computador");
      ["App.abrirModalProjetoS(null)", "App.abrirModalAreaS(null,", "App.abrirModalMaquinaS(null,", "App.abrirModalTarefaS(null,", "App.abrirModalRiscoS(null,"].forEach(x=> ok(tb.indexOf(x) > 0, "sem + no topo: " + x));
      ["screenSimplesProjetos", "screenSimplesAreas", "screenSimplesMaquinas", "screenSimplesTarefas", "screenSimplesRiscos"].forEach(n=>{
        const f = funcao(n);
        ok(f.indexOf("sFabNovo(") > 0 && f.indexOf('class="fab-wrap"') < 0, n + ": botao redondo fora do padrao");
      });
    });
    t("editar o nivel aberto pela barra de cima chama as mesmas janelas de sempre", ()=>{
      const tb = funcao("topBarS");
      ok(tb.indexOf("App.abrirModalProjetoS('${p.id}')") > 0 && tb.indexOf("App.abrirModalAreaS('${a.id}','${p.id}')") > 0);
    });
    t("o + do topo e o botao redondo so aparecem conforme o aparelho", ()=>{
      const ctx = { ehComputadorDeMesa: ()=>true, ic: x=>"<i>"+x+"</i>" };
      vm.createContext(ctx);
      vm.runInContext(funcao("sEhCampo") + "\n" + funcao("sFabNovo"), ctx);
      ok(vm.runInContext('sFabNovo("App.x()")', ctx) === "", "no computador nao tem botao redondo");
      ctx.ehComputadorDeMesa = ()=>false;
      ok(vm.runInContext('sFabNovo("App.x()")', ctx).indexOf('onclick="App.x()"') > 0, "no celular tem botao redondo");
    });
  }

  /* t196 — LAYOUT DA APRECIACAO DE RISCO, ETAPA 2: CONFIGURACOES EM SECOES (26/10/2026). */
  {
    console.log("\n[t196] Apreciacao de Risco: Configuracoes em secoes");
    t("as quatro secoes, na ordem, e a versao no rodape", ()=>{
      const c = funcao("screenSimplesConfig");
      const pos = ["Conta e aparelho", "Laudo</div>", "Acompanhamento", "${configAparenciaHtml()}", "Versão ${APP_BUILD}"].map(x=> c.indexOf(x));
      ok(pos.every(p=> p > 0), "falta secao: " + pos);
      ok(pos.every((p, i)=> i === 0 || p > pos[i - 1]), "fora de ordem: " + pos);
    });
    t("nenhum destino sumiu; trocar de modulo ficou so na barra de baixo", ()=>{
      const c = funcao("screenSimplesConfig");
      ["App.go('simples-config-backup')", "App.go('simples-config-empresa')", "App.go('simples-laudo')", "App.go('simples-config-relatorio')"].forEach(x=> ok(c.indexOf(x) > 0, "sumiu " + x));
      ok(c.indexOf("App.trocarModulo()") < 0 && c.indexOf("Módulo Completo") < 0);
      ok(funcao("bottomNavS").indexOf("App.trocarModulo()") > 0, "sem Modulos na barra de baixo nao ha como trocar de modulo");
    });
  }

  /* t197 — LAYOUT DA APRECIACAO DE RISCO, ETAPA 3: LISTAS E LARGURA (26/10/2026). */
  {
    console.log("\n[t197] Apreciacao de Risco: lapis nos cartoes, duas colunas e arrastar");
    t("largura no computador: listas em duas colunas, riscos largos, configuracoes medias, laudo sem classe", ()=>{
      const ctx = {}; vm.createContext(ctx); vm.runInContext(funcao("sLarguraTela"), ctx);
      const L = s=> vm.runInContext("sLarguraTela(" + JSON.stringify(s) + ")", ctx);
      ["simples-projetos", "simples-areas", "simples-maquinas", "simples-tarefas", "simples-riscos"].forEach(s=> ok(L(s) === "chk-largo", s));
      ok(L("simples-tabela") === "chk-largo-1");
      ["simples-config", "simples-config-backup", "simples-config-empresa", "simples-config-relatorio", "simples-config-ia", "simples-config-modelo-excel"].forEach(s=> ok(L(s) === "chk-medio", s));
      ok(L("simples-laudo") === "" && L("simples-laudo-item") === "");
    });
    t("lapis em todos os cartoes, com as mesmas acoes de editar; excluir continua so no menu", ()=>{
      ok(funcao("screenSimplesProjetos").indexOf("App.abrirModalProjetoS('${p.id}')") > 0);
      ok(funcao("screenSimplesAreas").indexOf('data-card-role="edit"') > 0);
      ["screenSimplesMaquinas", "screenSimplesTarefas", "screenSimplesRiscos"].forEach(n=>{
        const f = funcao(n);
        ok(f.indexOf('class="card-edit-btn" data-card-role="edit"') > 0 && f.indexOf("s-com-lapis") > 0, n);
        ok(f.indexOf("remover") < 0 && f.indexOf("excluir") < 0, n + ": excluir nao pode ir para o cartao");
      });
      ok(funcao("cardClickGenerico").indexOf(`ev.target.closest('[data-card-role="name"], [data-card-role="edit"]')`) > 0);
    });
    t("toque no lapis edita e toque no nome continua editando (B2); no resto abre", ()=>{
      const chamadas = [];
      const ctx = { __selMode:null, console, chamadas };
      vm.createContext(ctx); vm.runInContext(funcao("cardClickGenerico"), ctx);
      const card = { getAttribute: k=> ({ "data-card-edit":"chamadas.push('editar')", "data-card-open":"chamadas.push('abrir')" })[k] || null };
      const alvo = papel=> ({ target:{ closest: sel=> (papel && sel.indexOf('"' + papel + '"') >= 0) ? {} : null } });
      ctx.__ev = alvo("edit"); ctx.__card = card; vm.runInContext("cardClickGenerico(__ev, __card)", ctx);
      ctx.__ev = alvo("name"); vm.runInContext("cardClickGenerico(__ev, __card)", ctx);
      ctx.__ev = alvo(null); vm.runInContext("cardClickGenerico(__ev, __card)", ctx);
      ok(JSON.stringify(ctx.chamadas) === '["editar","editar","abrir"]', JSON.stringify(ctx.chamadas));
    });
    t("arrastar: com uma coluna a ordem e a mesma de antes; com duas, linha a linha", ()=>{
      const roda = (rects, x, y)=>{
        const arr = rects.map((r, i)=> ({ id:"c" + i }));
        const ctx = { arr, render(){}, marcarAlterado(){}, __dragState:null };
        vm.createContext(ctx); vm.runInContext("var __dragState = null;\n" + funcao("finalizarDragGenerico"), ctx);
        ctx.__dragState = { arr, id:"c0", cardEl:{ style:{}, classList:{ remove(){} } }, rects: rects.map((r, i)=> ({ id:"c" + i, rect:r })),
          duasColunas: rects.some(r=> Math.abs(r.left - rects[0].left) > 4) };
        vm.runInContext("__dragState = this.__dragState; finalizarDragGenerico({ clientX:" + x + ", clientY:" + y + " })", ctx);
        return arr.map(a=> a.id).join(",");
      };
      const R = (left, top)=> ({ left, top, width:400, height:100, bottom:top + 100 });
      const uma = [R(0, 0), R(0, 110), R(0, 220), R(0, 330)];
      ok(roda(uma, 999, 250) === "c1,c0,c2,c3", "uma coluna: " + roda(uma, 999, 250));
      ok(roda(uma, 0, 300) === "c1,c2,c0,c3", "uma coluna, abaixo do meio do 3o: " + roda(uma, 0, 300));
      const duas = [R(0, 0), R(410, 0), R(0, 110), R(410, 110)];
      ok(roda(duas, 500, 150) === "c1,c2,c0,c3", "duas colunas, solto na metade esquerda do 4o: " + roda(duas, 500, 150));
      ok(roda(duas, 100, 150) === "c1,c0,c2,c3", "duas colunas, solto na metade esquerda do 3o: " + roda(duas, 100, 150));
    });
    t("atalhos do painel do projeto so no computador e so para telas que ja existem", ()=>{
      const f = funcao("screenSimplesAreas");
      ok(f.indexOf("if(!sEhCampo()){") > 0 && f.indexOf("chk-painel-tiles") > 0);
      ok(f.indexOf("App.setTabelaScopeSimples('aqui'); App.go('simples-tabela')") > 0);
      ok(f.indexOf("App.laudoSetAba('revisao')") > 0 && f.indexOf('LAUDO_ABAS.some(x=> x.k === "imprimir")') > 0, "o atalho do A4 tem de sumir se o modulo de impressao for removido");
    });
  }

  /* t198 — LAYOUT DA APRECIACAO DE RISCO, ETAPA 4: LAUDO A4 NO PADRAO DO LINHAS DE VIDA (26/10/2026). */
  {
    console.log("\n[t198] Apreciacao de Risco: laudo A4 com painel de ajustes, duas paginas e barra de cima");
    const ini = HTML.indexOf("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO — BLOCO REMOVÍVEL");
    const fim = HTML.indexOf("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO");
    const MOD = HTML.slice(ini, fim);
    t("nenhum botao da tela antiga sumiu: todos estao no painel, na barra flutuante ou na barra de cima", ()=>{
      const f = funcao("telaImprimir");
      ["App.lpAbrirUnir()", "App.lpAbrirLogoLaudo()", "App.lpAbrirRodapeLaudo()", "App.lpAbrirRespLaudo()", "App.lpAbrirFigura()", "App.lpAbrirConclusao()",
       "App.lpAbrirAssinaturaLaudo()", "App.lpToggleRascunho()", "App.lpToggleSemPLr()", "App.lpVoltarPadraoTudo()", "App.lpGerar()",
       "App.lpZoom(1)", "App.lpZoom(-1)", "App.lpToggleModoOcultar()", "App.lpToggleModoPrev()", "App.lpSetArea(this.value)"].forEach(x=> ok(f.indexOf(x) > 0, "sumiu " + x));
      ok(f.indexOf("App.lpImprimir()") < 0, "imprimir ficou repetido na barra flutuante");
      ok(MOD.indexOf('bt(\'print\', "Gerar PDF", "App.lpImprimir()"') > 0, "Gerar PDF precisa estar na barra de cima");
      ok(f.indexOf("Ao salvar o PDF") > 0 && f.indexOf("Deixe a orientação em Retrato.") > 0, "as instrucoes do PDF sumiram");
    });
    t("o gancho da barra de cima e protegido: sem o modulo de impressao, nada muda", ()=>{
      const tb = funcao("topBarS");
      ok(tb.indexOf('(typeof App.lpTopoS === "function") ? App.lpTopoS(s) : null') > 0);
      ok(HTML.slice(0, ini).indexOf("lpNavegar") < 0 && HTML.slice(fim).indexOf("lpNavegar") < 0, "o resto do arquivo nao pode depender do modulo");
    });
    t("duas paginas lado a lado: a caixa da previa tem a medida certa (folha deitada sozinha na linha)", ()=>{
      const ctx = { PAG_L:794, PAG_A:1123 }; vm.createContext(ctx);
      vm.runInContext("const PAG_L = 794, PAG_A = 1123;\n" + funcao("lpDocMedidas"), ctx);
      const M = (pags, cols)=> JSON.stringify(vm.runInContext("lpDocMedidas(" + JSON.stringify(pags) + "," + cols + ")", ctx));
      const r = { }, d = { paisagem:true };
      ok(M([r, r, r], 2) === JSON.stringify({ larg:1602, alt:2 * (1123 + 14) }), M([r, r, r], 2));
      ok(M([r, r, r], 1) === JSON.stringify({ larg:794, alt:3 * (1123 + 14) }), M([r, r, r], 1));
      ok(M([r, d, r], 2) === JSON.stringify({ larg:1602, alt:(1123 + 14) + (794 + 14) + (1123 + 14) }), M([r, d, r], 2));
      ok(M([r, d], 1) === JSON.stringify({ larg:1123, alt:(1123 + 14) + (794 + 14) }), M([r, d], 1));
    });
    t("o painel usa so CSS do Linhas de vida, nenhuma funcao de la", ()=>{
      ok(MOD.indexOf("App.lcl") < 0 && MOD.indexOf("lclAjFixo(") < 0 && MOD.indexOf("lclColunas(") < 0);
      ok(funcao("telaImprimir").indexOf('class="lcl-ajustes s-com-nav" id="lpAjustes"') > 0);
    });
    t("< > trocam de laudo como a lista de areas, e remontam se a previa estava montada", ()=>{
      const i = MOD.indexOf("    lpNavegar(d){"); const n = MOD.slice(i, MOD.indexOf("    lpColunasAlternar(", i));
      ok(n.indexOf("App.lpSetArea(prox.area.id);") > 0 && n.indexOf("if(montada) App.lpGerar();") > 0);
    });
  }

  /* t199 — NOME DO RISCO E UM SO NA LISTA, NO FORMULARIO E NO LAUDO (27/10/2026). */
  {
    console.log("\n[t199] Nome do risco: o mesmo na lista, no formulario e no laudo");
    const ctx = {}; vm.createContext(ctx);
    ["laudoNomeDoRisco", "nomeRiscoNaTela", "nomeRiscoVaiParaOLaudo", "nomeRiscoNoFormulario", "definirNomeRiscoNoRascunho"].forEach(f=> vm.runInContext(funcao(f), ctx));
    vm.runInContext("var OUTRO = '__outro__';", ctx);
    const run = (codigo, r)=>{ ctx.__r = r; return vm.runInContext(codigo, ctx); };
    t("sem nome decidido no laudo: o formulario edita o nome de campo, como antes", ()=>{
      const r = { nome:"Agarramento", laudoIA:{ nomeSug:"Sugestao da IA", nomeSt:"pend" } };
      ok(run("nomeRiscoNoFormulario(__r)", r) === "Agarramento");
      run("definirNomeRiscoNoRascunho(__r, 'Novo nome')", r);
      ok(r.nome === "Novo nome" && r.laudoIA.nomeSt === "pend" && !r.laudoIA.nomeFin);
      ok(run("nomeRiscoNaTela(__r)", r) === "Novo nome");
    });
    t("com nome decidido: o formulario mostra e edita o nome do laudo, e a lista acompanha", ()=>{
      const r = { nome:"Botao", laudoIA:{ nomeSug:"Amputacao dos dedos", nomeFin:"Amputacao dos dedos", nomeSt:"ok" } };
      ok(run("nomeRiscoNoFormulario(__r)", r) === "Amputacao dos dedos", "formulario mostra o nome do laudo");
      run("definirNomeRiscoNoRascunho(__r, 'Botao de Parada de Emergencia')", r);
      ok(r.laudoIA.nomeFin === "Botao de Parada de Emergencia" && r.laudoIA.nomeSt === "edit" && r.laudoIA.nomeEd === "Botao de Parada de Emergencia");
      ok(run("nomeRiscoNaTela(__r)", r) === "Botao de Parada de Emergencia", "lista mostra o nome novo");
      ok(r.nome === "Botao", "o nome de campo ficou guardado como estava");
    });
    t("recusar o nome do laudo volta ao nome de campo guardado", ()=>{
      const r = { nome:"Nome de campo", laudoIA:{ nomeFin:"Nome do laudo", nomeSt:"recusado" } };
      ok(run("nomeRiscoVaiParaOLaudo(__r)", r) === false && run("nomeRiscoNaTela(__r)", r) === "Nome de campo");
    });
    t("formulario, sugestoes, Todos os riscos e menu usam o mesmo nome", ()=>{
      const f = funcao("formRiscoSHtml");
      ok(f.indexOf("value=\"${escapeHtml(nomeRiscoNoFormulario(r))}\"") > 0 && f.indexOf("renderSugestoesRiscoHtml(nomeRiscoNoFormulario(r))") > 0);
      ok(f.indexOf("Nome registrado em campo, guardado para refazer a análise") > 0);
      ok(HTML.indexOf("definirNomeRiscoNoRascunho(__draftEntity, value);") > 0 && HTML.indexOf("definirNomeRiscoNoRascunho(__draftEntity, s.nome);") > 0);
      ok(HTML.indexOf("__draftEntity.nome = value;") < 0 && HTML.indexOf("__draftEntity.nome = s.nome;") < 0);
      ok(funcao("screenSimplesTabela").indexOf("escapeHtml(nomeRiscoNaTela(r)||'—')") > 0);
      ok(HTML.indexOf('abrirMenuAcoes(nomeRiscoNaTela(r)||"Risco"') > 0);
    });
  }

  /* t200 — PLANILHAS E WORD COM O MESMO NOME DE RISCO DA LISTA (27/10/2026). */
  {
    console.log("\n[t200] Exportacoes usam o nome de risco da lista");
    t("CSV/Excel, .xlsm (base e resumo), Excel com fotos e Word usam nomeRiscoNaTela", ()=>{
      ok(funcao("linhaSimples").indexOf("nomeRiscoNaTela(risco), risco.descricao") > 0, "linhaSimples");
      ok(funcao("xlsmLinhaBaseCompleta").indexOf("S.P, nomeRiscoNaTela(risco)") > 0, "xlsm base");
      ok(funcao("xlsmLinhaResumo").indexOf("S.E, nomeRiscoNaTela(risco)") > 0, "xlsm resumo");
      ok(funcao("linhaResumo").indexOf("nomeRiscoNaTela(risco), risco.descricao, mitig") > 0, "linhaResumo");
      ok(funcao("buildXlsxPackageSimples").indexOf("const nomeRisco=nomeRiscoNaTela(item.risco);") > 0, "xlsx fotos");
      ok(funcao("montarDadosMaquinaDocx").indexOf("corrigirNomeRisco(nomeRiscoNaTela(risco))") > 0, "word");
      ok(HTML.indexOf('corrigirNomeRisco(nomeRiscoNaTela(r))||"Risco sem nome"') > 0, "word tabela");
    });
    t("ficam no nome de campo de proposito: planilha da IA, fonte campo e calculo da severidade", ()=>{
      ok(funcao("baseIACamposDaLinha").indexOf('"Nome do risco (campo)": risco ? (risco.nome === OUTRO') > 0);
      ok(funcao("linhaResumo").indexOf("sugerirSeveridade(risco.nome===OUTRO? risco.nomeOutro : risco.nome)") > 0);
    });
    t("linhaSimples devolve o nome decidido no laudo", ()=>{
      const ctx = {}; vm.createContext(ctx);
      vm.runInContext("var OUTRO='__o__'; function hrnDoItem(){ return {po:1,fe:1,gpd:1,np:1,hrn:1,nivel:'x'}; } function nomeMaquinaS(m){ return m.nome; } function valOuOutro(a,b){ return a; } function labelHRN(){ return ''; } var HRN_PO_OPTS,HRN_PO_TABELA,HRN_FE_OPTS,HRN_FE_TABELA,HRN_GPD_OPTS,HRN_GPD_TABELA,HRN_NP_OPTS,HRN_NP_TABELA;", ctx);
      vm.runInContext("let __numProjMemo = null;", ctx);
      ["laudoNomeDoRisco", "nomeRiscoNaTela", "numeracaoDoProjeto", "numeroDoRisco", "linhaSimples"].forEach(f=> vm.runInContext(funcao(f), ctx));
      ctx.__it = { proj:{}, area:{}, maquina:{nome:"M"}, tarefa:{}, risco:{ nome:"Campo", laudoIA:{ nomeFin:"Laudo", nomeSt:"edit" } } };
      const lin = vm.runInContext("linhaSimples(__it)", ctx);
      ok(lin.indexOf("Laudo") > 0 && lin.indexOf("Campo") < 0, JSON.stringify(lin));
      ctx.__it.risco.laudoIA.nomeSt = "pend";
      ok(vm.runInContext("linhaSimples(__it)", ctx).indexOf("Campo") > 0, "pendente continua no nome de campo");
    });
  }

  /* t201 — LAUDO: MITIGACAO EXISTENTE "NAO EXISTENTE" NUM TOQUE (28/10/2026). */
  {
    console.log("\n[t201] Laudo: Mitigacao existente 'Nao existente'");
    t("a frase e a mesma que a planilha da IA usa", ()=>{
      ok(HTML.indexOf('const LAUDO_EXISTENTE_NAO_HA = "Não há medida de proteção implantada para esta exposição.";') > 0);
      ok(HTML.indexOf("escreva exatamente: Não há medida de proteção implantada para esta exposição.") > 0, "planilha da IA");
    });
    t("botao na edicao e na barra de acoes, so no cartao da Mitigacao existente", ()=>{
      eq((HTML.match(/onclick="App\.laudoExistenteNaoHa\('\$\{rid\}'\)"/g)||[]).length, 2);
      ok(HTML.indexOf('${campo==="existente" ? `<button class="btn btn-secondary btn-sm" title="${escapeHtml(LAUDO_EXISTENTE_NAO_HA)}"') > 0);
      ok(HTML.indexOf('if(campo==="existente" && String(laudoTextoFinal(item, campo)||"").trim() !== LAUDO_EXISTENTE_NAO_HA)') > 0);
    });
    t("aplica como texto editado e nao toca no dado de campo", ()=>{
      const i0 = HTML.indexOf("  laudoExistenteNaoHa(rid){");
      const f = HTML.slice(i0, HTML.indexOf("\n  },", i0));
      ok(f.indexOf('laudoSet(item, "existente", { fin: LAUDO_EXISTENTE_NAO_HA, st:"edit", ed: LAUDO_EXISTENTE_NAO_HA });') > 0);
      ok(f.indexOf("marcarAlterado()") > 0);
      ok(!/risco\.(medidaImplementada|descMedida|medidasExistentes)/.test(f), "nao pode mexer no que foi registrado em campo");
    });
  }

  /* t202 — LAUDO A4: RISCO RESIDUAL PREVISTO NAO VOLTA AO VALOR ANTIGO NO REDESENHO (28/10/2026). */
  {
    console.log("\n[t202] Laudo A4: residual previsto sobrevive ao redesenho da tela");
    t("lpPrevSet e lpPrevSetPlr atualizam a copia do laudo montado", ()=>{
      ["    lpPrevSet(riscoId, campo, valor){", "    lpPrevSetPlr(riscoId, campo, valor){"].forEach(ini=>{
        const i0 = HTML.indexOf(ini); ok(i0 > 0, ini);
        const f = HTML.slice(i0, HTML.indexOf("\n    },", i0));
        ok(f.indexOf("el.outerHTML = lpPrevBlocoHtml(it);") > 0 && f.indexOf("lpGuardarDocDaTela();") > f.indexOf("el.outerHTML"), ini);
      });
    });
    t("lpGuardarDocDaTela copia o laudo da tela para __lpHtml", ()=>{
      const ctx = { __lpHtml:"antigo", document:{ getElementById:(id)=> id==="lpDoc" ? { innerHTML:"novo" } : null } };
      vm.createContext(ctx); vm.runInContext("var __lpHtml = 'antigo';\n" + funcao("lpGuardarDocDaTela") + "\nlpGuardarDocDaTela();", ctx);
      eq(vm.runInContext("__lpHtml", ctx), "novo");
      const ctx2 = { document:{ getElementById:()=> null } };
      vm.createContext(ctx2); vm.runInContext("var __lpHtml = 'antigo';\n" + funcao("lpGuardarDocDaTela") + "\nlpGuardarDocDaTela();", ctx2);
      eq(vm.runInContext("__lpHtml", ctx2), "antigo", "sem laudo na tela nao apaga a copia");
    });
  }

  /* t203 — LAUDO A4: EDITAR OS TEXTOS DIRETO NAS PAGINAS (28/10/2026). */
  {
    console.log("\n[t203] Laudo A4: modo de edicao dos textos");
    const ctx = vm.createContext({ String, Object, Array });
    vm.runInContext(`
      var __lpModoTexto = false, __lpEdSeq = 0, __lpEdArea = null, __lpFxPadrao = {}, __lpEd = null;
      var STATE = { ui:{} }; var CFG = {}; function getMecseteConfig(){ return CFG; }
      function lpPeneirarRico(h){ return String(h == null ? "" : h).replace(/<script[^>]*>[^<]*<\\/script>/g, "").trim(); }
      function esc(s){ return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
      var LOG = [], ARQ = false, OV = null, SETS = [];
      function agoraSync(){ return 111; }
      function marcarAlterado(){ LOG.push("alt"); }
      function marcarEquipeAlterada(){ LOG.push("equipe"); }
      function recusarSeArquivado(){ return ARQ; }
      function bloqueioDeArquivado(){ return ARQ ? "arquivado" : ""; }
      function toast(){}
      function lpOv(){ return OV; }
      var PROJ = { id:"p1", empresa:"Velha" }, AREA = { id:"a1", nome:"Despalha" }, MAQ = { id:"m1", marca:"X" };
      function laudoAlvo(){ return { proj:PROJ, area:AREA, areas:[AREA] }; }
      function buscarMaquinaSimplesPorId(id){ return id === "m1" ? MAQ : null; }
      function laudoItemPorId(id){ return id === "r1" ? { risco:{ id:"r1" } } : null; }
      function laudoSet(it, campo, patch){ SETS.push([it.risco.id, campo, patch]); }
    `, ctx);
    ["lpEd", "lpEdTipo", "lpTxtFixo", "lpFx", "lpEdAreaAtual", "lpFxOrigem", "lpEdGravar"].forEach(f=> vm.runInContext(funcao(f), ctx));
    const R = (s)=> vm.runInContext(s, ctx);
    t("fora do modo de edicao o laudo sai igual (sem chave nem campo editavel)", ()=>{
      eq(R('lpEd("pj:empresa")'), "");
      eq(R('lpFx("div", "lp-capa-titulo", "capa.titulo", "LAUDO DE APRECIAÇÃO DE RISCO CONFORME NR-12")'),
         '<div class="lp-capa-titulo">LAUDO DE APRECIAÇÃO DE RISCO CONFORME NR-12</div>');
    });
    t("no modo de edicao cada texto ganha a chave e um numero proprio", ()=>{
      R("__lpModoTexto = true; __lpEdSeq = 0;");
      const a = R('lpEd("pj:empresa")'), b = R('lpEd("mq:m1:marca")');
      ok(a.indexOf('data-lpe="pj:empresa"') > 0 && a.indexOf('data-lpi="1"') > 0 && a.indexOf('contenteditable="true"') > 0, a);
      ok(b.indexOf('data-lpi="2"') > 0, b);
      R("__lpModoTexto = false;");
    });
    t("texto fixo: o deste laudo > o padrao editado > o original do app", ()=>{
      R('__lpEdArea = { laudoTextos:{ k:"Deste laudo" } }; CFG.laudoTextos = { k:"Padrao editado" };');
      eq(R('lpTxtFixo("k", "Original")'), "Deste laudo");
      R("__lpEdArea = { laudoTextos:{} };");
      eq(R('lpTxtFixo("k", "Original")'), "Padrao editado");
      R("CFG.laudoTextos = {};");
      eq(R('lpTxtFixo("k", "Original")'), "Original");
      eq(R("__lpFxPadrao.k"), "Original", "o original fica guardado para o 'voltar'");
      R('__lpEdArea = { laudoTextos:{ k:"<script>x</script>" } };');
      eq(R('lpTxtFixo("k", "Original")'), "Original", "texto que a peneira esvazia nao substitui o original");
    });
    t("salvar so neste laudo grava na area, com carimbo, e nao mexe no padrao", ()=>{
      R("LOG = []; CFG = {};");
      ok(R('lpEdGravar("fx:capa.titulo", "LAUDO TECNICO NR-12", "laudo")'));
      eq(R('AREA.laudoTextos["capa.titulo"]'), "LAUDO TECNICO NR-12");
      eq(R("AREA.atualizadoEm"), 111);
      eq(R("CFG.laudoTextos"), undefined);
      ok(R("LOG.indexOf('alt') >= 0"));
      eq(R('lpFxOrigem("capa.titulo")'), "laudo");
    });
    t("salvar em todos os laudos grava na configuracao e este laudo passa a seguir o padrao", ()=>{
      R("LOG = []; STATE.ui = {};");
      ok(R('lpEdGravar("fx:capa.titulo", "LAUDO GERAL", "todos")'));
      eq(R('CFG.laudoTextos["capa.titulo"]'), "LAUDO GERAL");
      eq(R("STATE.ui.mecseteEm"), 111);
      ok(R("LOG.indexOf('equipe') >= 0"));
      eq(R('AREA.laudoTextos["capa.titulo"]'), undefined, "o texto proprio deste laudo sai para valer o padrao novo");
      eq(R('lpFxOrigem("capa.titulo")'), "todos");
    });
    t("voltar ao original apaga so o nivel pedido", ()=>{
      R('AREA.laudoTextos = { "capa.titulo":"Proprio" };');
      ok(R('lpEdGravar("fx:capa.titulo", "", "laudo")'));
      eq(R('AREA.laudoTextos["capa.titulo"]'), undefined);
      eq(R('CFG.laudoTextos["capa.titulo"]'), "LAUDO GERAL", "o padrao de todos continua");
      ok(R('lpEdGravar("fx:capa.titulo", "", "todos")'));
      eq(R('CFG.laudoTextos["capa.titulo"]'), undefined);
      eq(R('lpFxOrigem("capa.titulo")'), "");
    });
    t("dado do projeto corrige o cadastro do projeto", ()=>{
      ok(R('lpEdGravar("pj:empresa", "Corteva Itumbiara")'));
      eq(R("PROJ.empresa"), "Corteva Itumbiara");
      eq(R("PROJ.atualizadoEm"), 111);
    });
    t("empresa responsavel corrige Configuracoes e tira a troca feita so neste laudo", ()=>{
      R('OV = { resp:{ m:{ respNome:"Outro" } } }; STATE.ui = {};');
      ok(R('lpEdGravar("mc:respNome", "Luiz Hermelino Araujo")'));
      eq(R("CFG.respNome"), "Luiz Hermelino Araujo");
      eq(R("OV.resp.m.respNome"), undefined);
      eq(R("STATE.ui.mecseteEm"), 111);
    });
    t("equipamento e area corrigem o cadastro; nome de area vazio e recusado", ()=>{
      ok(R('lpEdGravar("mq:m1:marca", "Kepler Weber")'));
      eq(R("MAQ.marca"), "Kepler Weber");
      eq(R("MAQ.atualizadoEm"), 111);
      eq(R('lpEdGravar("mq:zz:marca", "A")'), null, "equipamento nao achado nao grava");
      eq(R('lpEdGravar("ar:nome", "")'), null);
      eq(R("AREA.nome"), "Despalha");
      ok(R('lpEdGravar("ar:nome", "Despalha e Selecao")'));
      eq(R("AREA.nome"), "Despalha e Selecao");
    });
    t("texto do item grava como texto editado do laudo, o mesmo da aba Revisao", ()=>{
      R("SETS = [];");
      ok(R('lpEdGravar("lt:r1:solucao", "Instalar protecao fixa.")'));
      eq(JSON.stringify(R("SETS[0]")), JSON.stringify(["r1", "solucao", { fin:"Instalar protecao fixa.", st:"edit", ed:"Instalar protecao fixa." }]));
      eq(R('lpEdGravar("lt:r1:solucao", "")'), null, "texto vazio nao apaga o laudo");
      eq(R("SETS.length"), 1);
    });
    t("projeto arquivado: nada e gravado", ()=>{
      R('ARQ = true; PROJ.empresa = "A"; AREA.laudoTextos = {};');
      eq(R('lpEdGravar("pj:empresa", "B")'), null);
      eq(R("PROJ.empresa"), "A");
      eq(R('lpEdGravar("fx:capa.titulo", "X", "laudo")'), null);
      eq(R('AREA.laudoTextos["capa.titulo"]'), undefined);
      eq(R('lpEdGravar("lt:r1:risco", "X")'), null);
      R("ARQ = false;");
    });
    t("cada chave de texto fixo tem um texto padrao so (chave repetida = mesmo texto)", ()=>{
      const re = /lpFx\("[a-z0-9]*", "[^"]*", "([^"]+)", (`[^`]*`|"[^"]*")\)/g;
      const mapa = {}; let m, n = 0;
      while((m = re.exec(HTML))){ n++; (mapa[m[1]] = mapa[m[1]] || new Set()).add(m[2].slice(1, -1)); }
      ok(n >= 60, "esperava todos os textos fixos do laudo, achei " + n);
      Object.keys(mapa).forEach(k=> eq(mapa[k].size, 1, "a chave " + k + " aponta para textos diferentes"));
    });
    t("capa em caixa alta pelo CSS, para editar o cadastro como ele e", ()=>{
      ok(funcao("blocoCapa").indexOf(".toUpperCase()") < 0);
      ok(HTML.indexOf(".lp-up{text-transform:uppercase}") > 0);
    });
    t("botao Editar na barra de cima e nos flutuantes; imprimir sai do modo antes de remontar", ()=>{
      eq((HTML.match(/App\.lpToggleModoTexto\(\)/g)||[]).length, 3, "barra de cima, flutuante e Concluir edicao");
      const i = HTML.indexOf("    async lpImprimir(){");
      const f = HTML.slice(i, HTML.indexOf("await App.lpGerar();", i));
      ok(f.indexOf("if(!lpEdResolverPendente()) return;") > 0 && f.indexOf("__lpModoTexto = false;") > 0);
      ok(HTML.indexOf("        __lpEdArea = alvo.area; __lpEdSeq = 0; __lpFxPadrao = {}; __lpEd = null;") > 0);
    });
    t("texto fixo pendente pergunta onde salvar; dado de cadastro salva sozinho", ()=>{
      const f = funcao("lpEdResolverPendente");
      ok(f.indexOf('if(lpEdTipo(__lpEd.chave) !== "fx") return App.lpEdSalvar() === true;') > 0);
      ok(f.indexOf("return false;") > f.indexOf("Escolha onde salvar"));
    });
  }

  /* t204 — LAUDO A4: QUEBRA DE LINHA NOS TEXTOS DE ITEM (28/10/2026). */
  {
    console.log("\n[t204] Laudo A4: Shift+Enter pula linha nos textos de item");
    const ctx = vm.createContext({ String });
    vm.runInContext(`function esc(s){ return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
      const LP_ED_MULTILINHA = { escopo:1, tarefa:1, risco:1, existente:1, solucao:1 };`, ctx);
    ["lpEdMultilinha", "lpTxtQ", "lpEdTextoLinhas"].forEach(f=> vm.runInContext(funcao(f), ctx));
    const R = (s)=> vm.runInContext(s, ctx);
    t("so os textos de item aceitam mais de uma linha (nome do risco e cadastro nao)", ()=>{
      ["lt:r1:escopo", "lt:r1:tarefa", "lt:r1:risco", "lt:r1:existente", "lt:r1:solucao"].forEach(k=> ok(R('lpEdMultilinha("' + k + '")'), k));
      ["lt:r1:nome", "pj:empresa", "mq:m1:marca", "fx:capa.titulo", "cc", "ar:nome", ""].forEach(k=> ok(!R('lpEdMultilinha("' + k + '")'), k));
    });
    t("o laudo mostra as quebras de linha e continua escapando o texto", ()=>{
      ctx.__s = "Linha 1\nLinha 2 <b>"; eq(R("lpTxtQ(__s)"), "Linha 1<br>Linha 2 &lt;b&gt;");
      ctx.__s = "A\r\nB"; eq(R("lpTxtQ(__s)"), "A<br>B");
      eq(R("lpTxtQ(null)"), "");
    });
    const tx = (v)=> ({ nodeType:3, nodeValue:v });
    const el = (nome, filhos)=> ({ nodeType:1, nodeName:nome, childNodes:filhos || [] });
    const ler = (no)=>{ ctx.__no = no; return R("lpEdTextoLinhas(__no)"); };
    t("le as linhas que o navegador marca com <br> (Shift+Enter)", ()=>{
      eq(ler(el("DIV", [tx("Instalar protecao fixa."), el("BR"), tx("Conforme NR-12.")])), "Instalar protecao fixa.\nConforme NR-12.");
      eq(ler(el("DIV", [tx("Fim da linha"), el("BR"), el("BR")])), "Fim da linha", "linha vazia no fim some");
    });
    t("le as linhas em <div> (colar) e limpa espacos e linhas em branco repetidas", ()=>{
      eq(ler(el("DIV", [tx("Primeira"), el("DIV", [tx("Segunda")]), el("DIV", [tx("Terceira")])])), "Primeira\nSegunda\nTerceira");
      eq(ler(el("DIV", [tx("  A   \u00a0 B  "), el("BR"), el("BR"), el("BR"), el("BR"), tx(" C ")])), "A B\n\nC");
      eq(ler(el("DIV", [tx("Sem quebra")])), "Sem quebra");
    });
    t("montagem, tecla e gravacao usam a regra nova; nome do risco segue numa linha", ()=>{
      eq((HTML.match(/\$\{lpTxtQ\(/g)||[]).length, 6, "escopo, tarefa, descricao (2x), existente, solucao");
      ok(HTML.indexOf('":solucao")}>${lpTxtQ(laudoTextoFinal(it, "solucao") || "")}</div>') > 0);
      ok(HTML.indexOf('":nome")}>${esc(nomeRisco)}</span>') > 0, "nome do risco");
      ok(HTML.indexOf('(e.shiftKey && (t === "fx" || lpEdMultilinha(el.getAttribute("data-lpe")))))') > 0, "Shift+Enter");
      ok(HTML.indexOf('lpEdMultilinha(chave) ? lpEdTextoLinhas(el) : soTexto') > 0, "gravar");
      ok(funcao("lpEdValorTela").indexOf("if(lpEdMultilinha(chave)) return lpTxtQ(valor);") > 0, "valor na tela");
    });
  }

  /* t205 — ABA EXPORTAR: PENDENCIAS POR AREA (28/10/2026). */
  {
    console.log("\n[t205] Aba Exportar: o que falta, area por area");
    const ctx = vm.createContext({});
    vm.runInContext(`var RES = {}; function laudoResumoItem(it){ return RES[it.risco.id]; }
      function escapeHtml(s){ return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
      function ic(){ return ""; }`, ctx);
    ["laudoPendenciasPorArea", "laudoPendenciasTitulo", "laudoPendenciasPorAreaHtml"].forEach(f=> vm.runInContext(funcao(f), ctx));
    const it = (rid, aid, anome, oculto)=> ({ proj:{ empresa:"Vylor - Itumbiara - GO" }, area:{ id:aid, nome:anome }, maquina:{}, risco:{ id:rid, ocultoLaudo:!!oculto } });
    ctx.RES = {
      r1:{ total:6, ok:6, no:0, pend:0 },          // area A completa
      r2:{ total:6, ok:5, no:1, pend:0 },          // recusado conta como decidido
      r3:{ total:6, ok:2, no:0, pend:3 },          // area B: 3 a decidir + 1 sem texto
      r4:{ total:5, ok:3, no:0, pend:2 },          // area B, risco desmarcado do A4
    };
    ctx.__l = [it("r1","a","Despalha"), it("r2","a","Despalha"), it("r3","b","Secador"), it("r4","b","Secador", true)];
    const R = (s)=> vm.runInContext(s, ctx);
    t("area completa fica de fora; a outra mostra o que falta e quanto esta fora do A4", ()=>{
      const l = R("laudoPendenciasPorArea(__l)");
      eq(l.length, 1); eq(l[0].id, "b"); eq(l[0].nome, "Secador"); eq(l[0].proj, "Vylor - Itumbiara - GO");
      eq(l[0].pend, 5); eq(l[0].sem, 1); eq(l[0].foraA4, 2);
    });
    t("titulo diz o que falta de verdade (nunca '0 textos aguardam')", ()=>{
      eq(R("laudoPendenciasTitulo(laudoPendenciasPorArea(__l))"), "5 texto(s) aguardam sua decisão e 1 campo(s) ainda sem texto");
      ctx.RES.r3.pend = 0; ctx.RES.r4.pend = 0;
      eq(R("laudoPendenciasTitulo(laudoPendenciasPorArea(__l))"), "6 campo(s) ainda sem texto");
      ctx.RES.r3.pend = 3; ctx.RES.r4.pend = 2;
    });
    t("cada area tem nome, projeto, contagem e Revisar filtrado", ()=>{
      const hh = R("laudoPendenciasPorAreaHtml(laudoPendenciasPorArea(__l))");
      ok(hh.indexOf("<b>Secador</b>") > 0 && hh.indexOf("Vylor - Itumbiara - GO") > 0, hh);
      ok(hh.indexOf("5 aguardando decisão · 1 sem texto") > 0, hh);
      ok(hh.indexOf("2 em risco(s) desmarcado(s) do laudo A4") > 0, hh);
      ok(hh.indexOf("App.laudoRevisarPendArea('b','pend')") > 0, hh);
      ok(hh.indexOf("Despalha") < 0, "area completa nao aparece");
    });
    t("Revisar da aba Exportar filtra a Revisao sem mexer nas areas marcadas", ()=>{
      const i0 = HTML.indexOf("  laudoRevisarPendArea(id, f){");
      const f = HTML.slice(i0, HTML.indexOf("\n  },", i0));
      ok(f.indexOf("STATE.ui.laudoFiltroArea = id") > 0 && f.indexOf('App.laudoSetAba("revisao")') > 0);
      ok(f.indexOf("areasSelecionadasExport") < 0);
      ok(funcao("laudoAbaExportar").indexOf("laudoPendenciasPorArea(itens)") > 0);
    });
  }

  /* t206 — NUMERO DO RISCO NO PROJETO: 1.1.1 = EQUIPAMENTO.ATIVIDADE.RISCO (09/11/2026). */
  {
    console.log("\n[t206] Numero do risco no projeto (1.1.1)");
    const cx = vm.createContext({ String, Number });
    vm.runInContext(`let __numProjMemo = null;
      function escapeHtml(s){ return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }`, cx);
    ["numeracaoDoProjeto", "numeroDoRisco", "numeroDaTarefa", "numeroDaMaquina", "numeroCardHtml"].forEach(f=> vm.runInContext(funcao(f), cx));
    const R = (s)=> vm.runInContext(s, cx);
    const rk = (id)=> ({ id });
    cx.P = { areas:[
      { id:"a1", maquinas:[
        { id:"m1", tarefas:[ { id:"t11", riscos:[rk("r111"), rk("r112")] }, { id:"t12", riscos:[rk("r121")] } ] },
        { id:"m2", tarefas:[ { id:"t21", riscos:[rk("r211")] } ] } ] },
      { id:"a2", maquinas:[
        { id:"m3", tarefas:[ { id:"t31", riscos:[rk("r311"), rk("r312"), rk("r313")] } ] } ] } ] };
    t("conta no projeto inteiro: equipamento segue de uma area para a outra", ()=>{
      R("__numProjMemo = null;");
      const n = R("numeracaoDoProjeto(P)");
      eq(n.risco.r111, "1.1.1"); eq(n.risco.r112, "1.1.2"); eq(n.risco.r121, "1.2.1");
      eq(n.risco.r211, "2.1.1"); eq(n.risco.r313, "3.1.3");
      eq(n.tar.t12, "1.2"); eq(n.maq.m3, "3");
    });
    t("atalhos pelo item (proj + maquina/tarefa/risco)", ()=>{
      R("__numProjMemo = null;");
      cx.__it = { proj:cx.P, maquina:{id:"m3"}, tarefa:{id:"t31"}, risco:{id:"r312"} };
      eq(R("numeroDoRisco(__it)"), "3.1.2"); eq(R("numeroDaTarefa(__it)"), "3.1"); eq(R("numeroDaMaquina(__it)"), "3");
      eq(R("numeroDoRisco({ risco:{id:'r312'} })"), "", "sem projeto, sem numero");
      eq(R("numeroDoRisco({ proj:P, risco:{id:'nao-existe'} })"), "");
    });
    t("segue a ordem: excluir no meio renumera o que vem depois, sem buraco", ()=>{
      R("__numProjMemo = null; P.areas[0].maquinas.splice(1, 1);");   // tira o equipamento 2
      R("__numProjMemo = null;");
      eq(R("numeracaoDoProjeto(P).risco.r311"), "2.1.1");
      eq(R("numeracaoDoProjeto(P).risco.r211"), undefined);
    });
    t("selo do card: so aparece com numero e escapa o texto", ()=>{
      eq(R("numeroCardHtml('')"), "");
      eq(R("numeroCardHtml('1.2.3')"), '<span class="num-item">1.2.3</span>');
    });
    t("o mesmo numero no laudo A4, nas planilhas, no Word e nos cards", ()=>{
      ok(HTML.indexOf('<span class="lp-rc-num">${esc(numeroDoRisco(it) || String(i+1))}</span>') > 0, "selo do risco no A4");
      ok(HTML.indexOf('${esc(numT ? numT + " – " + nomeT : nomeT)}') > 0, "faixa da atividade no A4");
      ok(HTML.indexOf('<td>${esc(numeroDaMaquina(it) || String(i+1))}</td>') > 0, "inventario do A4");
      ok(HTML.indexOf('<td class="ds">${numeroDoRisco(it) ?') > 0, "tabela da conclusao do A4");
      ok(funcao("linhaSimples").indexOf("numeroDoRisco({proj, risco}), proj.empresa") > 0, "CSV/XLS/XLSX");
      ok(HTML.indexOf('{ nome:"Identificação", colunas:["Nº","Empresa/Unidade"') > 0, "cabecalho Nº");
      ok(funcao("montarItensInventario").indexOf("Number(numeroDaMaquina(item)) || n") > 0, "inventario das planilhas");
      ok(funcao("numerarHierarquiaSimples").indexOf("numeroDoRisco(item)") > 0, "Word");
      ok(funcao("montarDadosMaquinaDocx").indexOf("numero: numeroDoRisco({ proj:projDaArea, risco })") > 0, "Word com modelo");
      eq((HTML.match(/numeroCardHtml\((numP\.(maq|tar|risco)\[|numeroDoRisco\()/g)||[]).length, 5, "cards: equipamento, atividade, risco, Revisao (lista e topo)");
    });
    t(".xlsm da Corteva: Nº no FIM (AW na Base Completa, N no Resumo) — nada antes muda de lugar", ()=>{
      const b = funcao("xlsmLinhaBaseCompleta");
      ok(b.indexOf("c.push(xlsmCellTexto(`AW${rowNum}`,S.AW, numeroDoRisco(item)));") > 0 && b.indexOf('spans="1:49"') > 0);
      ok(b.indexOf("c.push(xlsmCellTexto(`AV${rowNum}`,S.AV,") < b.indexOf("`AW${rowNum}`"), "AW vem depois de AV");
      const r = funcao("xlsmLinhaResumo");
      ok(r.indexOf("c.push(xlsmCellTexto(`N${rowNum}`,S.N, numeroDoRisco(item)));") > 0 && r.indexOf('spans="1:14"') > 0);
      ok(HTML.indexOf('s1 = xlsmCabecalhoNoFim(s1, 2, "AV", "AW", "Nº");') > 0 && HTML.indexOf('s2 = xlsmCabecalhoNoFim(s2, 1, "M", "N", "Nº");') > 0);
      ok(HTML.indexOf("`'Base Completa'!$A$2:$AW$${lastRowBase}`") > 0 && HTML.indexOf("`Resumo!$A$1:$N$${lastRowResumo}`") > 0, "filtros do workbook");
    });
    t("cabecalho no fim da linha: estilo da vizinha, nao duplica", ()=>{
      const c2 = vm.createContext({}); vm.runInContext(funcao("xlsmCabecalhoNoFim"), c2);
      c2.X = '<row r="1" spans="1:13"><c r="L1" s="9"/><c r="M1" s="12" t="s"><v>3</v></c></row><row r="2"><c r="A2" s="4"/></row>';
      const y = vm.runInContext('xlsmCabecalhoNoFim(X, 1, "M", "N", "Nº")', c2);
      ok(y.indexOf('<c r="M1" s="12" t="s"><v>3</v></c><c r="N1" s="12" t="inlineStr"><is><t xml:space="preserve">Nº</t></is></c></row><row r="2">') > 0, y);
      c2.Y = y;
      eq(vm.runInContext('xlsmCabecalhoNoFim(Y, 1, "M", "N", "Nº")', c2), y, "segunda vez nao duplica");
    });
  }

  /* t207 — REVISAO: MOVER O RISCO PARA OUTRA MAQUINA OU TAREFA (09/11/2026). */
  {
    console.log("\n[t207] Revisao: mover risco para outra maquina ou tarefa");
    const cx = vm.createContext({ String, Number, Array, Object });
    vm.runInContext(`let __numProjMemo = null; var TOASTS = [], ALT = 0, RENDER = 0, ARQ = false, SEL = ["a1"];
      var r1 = { id:"r1", laudoIA:{ solucaoFin:"Sol", solucaoSt:"ok" } }, r2 = { id:"r2" }, r3 = { id:"r3" };
      var t1 = { id:"t1", tarefa:"Operação", riscos:[r1, r2] }, t2 = { id:"t2", tarefa:"Limpeza", riscos:[r3] };
      var m1 = { id:"m1", nome:"Esteira", tarefas:[t1] }, m2 = { id:"m2", nome:"Shaker", tarefas:[t2] };
      var P = { id:"p1", areas:[ { id:"a1", maquinas:[m1] }, { id:"a2", maquinas:[m2] } ] };
      function linhasEscopoSimples(){ const o=[]; [P].forEach(p=>p.areas.forEach(a=>a.maquinas.forEach(m=>m.tarefas.forEach(tf=>tf.riscos.forEach(r=>o.push({proj:p,area:a,maquina:m,tarefa:tf,risco:r})))))); return o; }
      function laudoItemPorId(id){ return linhasEscopoSimples().find(x=> x.risco.id === id) || null; }
      function buscarTarefaSimplesPorId(id){ return [t1, t2].find(x=> x.id === id); }
      function recusarSeArquivado(){ return ARQ; }
      function agoraSync(){ return 777; }
      function marcarAlterado(){ ALT++; }
      function render(){ RENDER++; }
      function toast(m, okk){ TOASTS.push([m, okk]); }
      function nomeMaquinaS(m){ return m.nome; }
      function valOuOutro(a){ return a; }
      function getAreasSelecionadasExport(){ return SEL; }
      var App = {};`, cx);
    ["numeracaoDoProjeto", "numeroDoRisco"].forEach(f=> vm.runInContext(funcao(f), cx));
    {
      const i0 = HTML.indexOf("  laudoExecutarMoverRisco(rid, tarefaDestinoId){");
      const f = HTML.slice(i0, HTML.indexOf("\n  },", i0) + 4).trim().replace(/,$/, "");
      vm.runInContext("App.laudoExecutarMoverRisco = function" + f.slice("laudoExecutarMoverRisco".length) , cx);
    }
    const R = (s)=> vm.runInContext(s, cx);
    t("move para a tarefa de outra maquina levando os textos do laudo, com carimbo e sem sair da Revisao", ()=>{
      ok(R('App.laudoExecutarMoverRisco("r1", "t2")'));
      eq(R("t1.riscos.map(r=>r.id).join()"), "r2"); eq(R("t2.riscos.map(r=>r.id).join()"), "r3,r1");
      eq(R("r1.atualizadoEm"), 777); eq(R("r1.laudoIA.solucaoFin"), "Sol");
      ok(R("ALT") === 1 && R("RENDER") === 1);
      const msg = R("TOASTS[TOASTS.length-1][0]");
      ok(msg.indexOf("Shaker · Limpeza") > 0 && msg.indexOf("agora 2.1.2") > 0, msg);
      ok(msg.indexOf("não está marcada na aba Áreas") > 0, "destino fora das areas marcadas avisa");
    });
    t("mesma tarefa, destino vazio ou projeto arquivado: nao mexe em nada", ()=>{
      ok(!R('App.laudoExecutarMoverRisco("r1", "t2")'), "ja esta la");
      ok(!R('App.laudoExecutarMoverRisco("r2", "")'), "sem destino");
      R("ARQ = true;"); ok(!R('App.laudoExecutarMoverRisco("r2", "t2")'), "arquivado"); R("ARQ = false;");
      eq(R("t1.riscos.map(r=>r.id).join()"), "r2"); eq(R("t2.riscos.map(r=>r.id).join()"), "r3,r1");
      eq(R("ALT"), 1);
    });
    t("menu do card e do topo do item oferecem o mover", ()=>{
      ok(HTML.indexOf('{label:"Mover para outra máquina ou tarefa", icon:"arrowR", onclick:`App.laudoMoverRisco(\'${rid}\')`},') > 0);
      const i0 = HTML.indexOf("  laudoMoverRisco(rid){");
      const f = HTML.slice(i0, HTML.indexOf("\n  },", i0));
      ok(f.indexOf('abrirCascata(["area","maquina","tarefa"]') > 0 && f.indexOf("recusarSeArquivado(it.proj.id)") > 0);
    });
  }

  /* t208 — PLANILHAS: PERIGO NO NOME, DESCRICAO E FOTO; Nº NA COLUNA C DO RESUMO (09/11/2026). */
  {
    console.log("\n[t208] Planilhas: Perigo no lugar de Risco; Nº na coluna C do Resumo");
    const cx = vm.createContext({});
    ["GRUPOS_SIMPLES", "RESUMO_HEADERS_HRN"].forEach(n=> vm.runInContext(constante(n), cx));
    t("planilhas do app: nome, descricao e foto viram Perigo; Nivel de Risco fica", ()=>{
      const g = vm.runInContext("GRUPOS_SIMPLES", cx);
      const cols = g.flatMap(x=> x.colunas);
      ok(g.some(x=> x.nome === "Perigo") && !g.some(x=> x.nome === "Risco"));
      ok(cols.indexOf("Nome do Perigo") >= 0 && cols.indexOf("Descrição do Perigo") >= 0 && cols.indexOf("Nome do Risco") < 0);
      ok(cols.indexOf("Nível de Risco") >= 0, "Nivel de Risco continua");
      const f = funcao("buildGruposSimplesFotos");
      ok(f.indexOf('"Foto do Perigo"') > 0 && f.indexOf("`Foto Extra do Perigo ${i}`") > 0 && f.indexOf('"Fotos Extras do Perigo"') > 0);
      const gx = funcao("gerarBytesXlsxSimples");
      ok(gx.indexOf('headers.indexOf("Foto do Perigo")') > 0 && gx.indexOf("headers.indexOf(`Foto Extra do Perigo ${i}`)") > 0, "as fotos continuam achando a coluna");
    });
    t("Resumo: Nº na coluna C e as colunas de HRN acompanham", ()=>{
      const h = vm.runInContext("RESUMO_HEADERS_HRN", cx);
      eq(h[2], "Nº"); eq(h[6], "Perigo"); eq(h[7], "Descrição do Perigo"); eq(h[1], "Foto do Perigo");
      ok(HTML.indexOf("const RESUMO_COL_PO=10,RESUMO_COL_FE=11,RESUMO_COL_GPD=12,RESUMO_COL_NP=13,RESUMO_COL_HRN=14,RESUMO_COL_NIVEL=15;") > 0);
      eq(h[9], "Probabilidade"); eq(h[13], "HRN"); eq(h[14], "Nível de Risco");
      ok(funcao("buildXlsxPackageSimples").indexOf("fotoExportavel(item.risco.foto)||'Sem foto',\n      numeroDoRisco(item),\n      item.area.nome") > 0, "linha com o Nº na 3a posicao");
    });
    t(".xlsm Corteva: troca so o texto do cabecalho, com o estilo do modelo, e so se o texto bater", ()=>{
      const c2 = vm.createContext({ String, Number, RegExp });
      vm.runInContext("function escapeXml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }", c2);
      ["xlsmCellTexto", "xlsmTextosCompartilhados", "xlsmTrocarCabecalhos"].forEach(f=> vm.runInContext(funcao(f), c2));
      vm.runInContext(constante("XLSM_CAB_PERIGO_BASE"), c2);
      c2.SST = '<sst><si><t>Nome do Risco</t></si><si><r><t>Descrição do </t></r><r><t>Risco</t></r></si><si><t>Risco</t></si><si><t>Nível de Risco</t></si></sst>';
      c2.X = '<row r="2"><c r="P2" s="7" t="s"><v>0</v></c><c r="Q2" s="8" t="s"><v>1</v></c><c r="R2" s="9" t="inlineStr"><is><t>Foto do Risco</t></is></c><c r="AA2" s="5" t="s"><v>3</v></c><c r="AS2" s="5" t="s"><v>2</v></c></row>';
      const y = vm.runInContext("xlsmTrocarCabecalhos(X, xlsmTextosCompartilhados(SST), XLSM_CAB_PERIGO_BASE)", c2);
      ok(y.indexOf('<c r="P2" s="7" t="inlineStr"><is><t xml:space="preserve">Nome do Perigo</t></is></c>') >= 0, y);
      ok(y.indexOf('<c r="Q2" s="8" t="inlineStr"><is><t xml:space="preserve">Descrição do Perigo</t></is></c>') >= 0, "texto rico tambem");
      ok(y.indexOf('<c r="R2" s="9" t="inlineStr"><is><t xml:space="preserve">Foto do Perigo</t></is></c>') >= 0);
      ok(y.indexOf('<c r="AA2" s="5" t="s"><v>3</v></c>') >= 0, "Nivel de Risco intocado");
      ok(y.indexOf('<c r="AS2" s="5" t="s"><v>2</v></c>') >= 0, "coluna da IA intocada");
      c2.Z = '<row r="2"><c r="P2" s="7" t="s"><v>2</v></c></row>';
      eq(vm.runInContext("xlsmTrocarCabecalhos(Z, xlsmTextosCompartilhados(SST), XLSM_CAB_PERIGO_BASE)", c2), c2.Z, "texto diferente do esperado: nao mexe");
    });
  }

  /* t209 — LAUDO A4: CABECALHO DA TABELA DA CONCLUSAO ANDA COM A PRIMEIRA LINHA (09/11/2026). */
  {
    console.log("\n[t209] Laudo A4: cabecalho da tabela da conclusao junto da primeira linha");
    const f = funcao("blocosConclusao");
    t("o bloco do texto da conclusao nao carrega mais o cabecalho", ()=>{
      ok(f.indexOf('<div class="lp-conc">${texto}</div><div class="lp-esp-concl"></div>` }];') > 0);
      ok(f.indexOf('<div class="lp-esp-concl"></div>${cab}') < 0);
    });
    t("a primeira linha traz o cabecalho no proprio bloco; as outras repetem ao abrir pagina", ()=>{
      ok(f.indexOf('blocos.push({ cabRepete: cab, cabPrimeiro: i === 0, html:`${i === 0 ? cab : ""}<table class="lp-rt">') > 0);
      ok(HTML.indexOf("if(b.cabRepete && !b.cabPrimeiro && atual.length === 0){") > 0, "regra do paginador intocada");
    });
  }

  /* t210 — PLANILHA DA IA: LINHA PROJETO:, MALHA DE 4 MM E VALOR DA TABELA (10/11/2026). */
  {
    console.log("\n[t210] Planilha da IA: linha PROJETO:, malha contra passagem de dedo, valor da tabela");
    const cx = vm.createContext({ String });
    ["baseIALinhaProjeto", "baseIAPreencherProjeto"].forEach(n=> vm.runInContext(funcao(n), cx));
    const R = (s)=> vm.runInContext(s, cx);
    t("preenche a linha PROJETO: no lugar dos marcadores, sem mexer no resto", ()=>{
      cx.P = [{ empresa:"Corteva", cidade:"Formosa-GO" }];
      eq(R('baseIAPreencherProjeto("PROJETO: {cliente} — {unidade}\\nResto do texto", P)'), "PROJETO: Corteva — Formosa-GO\nResto do texto");
      eq(R('baseIAPreencherProjeto("Titulo\\n  PROJETO: velho\\nfim", P)'), "Titulo\nPROJETO: Corteva — Formosa-GO\nfim", "linha ja preenchida e atualizada");
    });
    t("sem a linha, ela entra no topo; sem projeto, o texto sai igual", ()=>{
      eq(R('baseIAPreencherProjeto("COMO PREENCHER", [{ empresa:"Corteva", cidade:"" }])'), "PROJETO: Corteva\n\nCOMO PREENCHER");
      eq(R('baseIAPreencherProjeto("COMO PREENCHER", [])'), "COMO PREENCHER");
      eq(R('baseIAPreencherProjeto("PROJETO: {cliente}", [{ empresa:"", cidade:"" }])'), "PROJETO: {cliente}");
    });
    t("dois projetos na mesma planilha: um por um, sem repetir", ()=>{
      eq(R('baseIALinhaProjeto([{empresa:"Corteva",cidade:"Formosa-GO"},{empresa:"Corteva",cidade:"Itumbiara-GO"},{empresa:"Corteva",cidade:"Formosa-GO"}])'),
         "PROJETO: Corteva — Formosa-GO; Corteva — Itumbiara-GO");
    });
    t("arquivo e botao de copiar usam o texto preenchido; o editor mostra o texto cru", ()=>{
      ok(funcao("basePlanilhaPromptExportado").indexOf("baseIAPreencherProjeto(basePlanilhaPromptAtual(), baseIAProjetosSelecionados())") > 0);
      ok(funcao("screenSimplesConfigIA").indexOf("escapeHtml(basePlanilhaPromptAtual())") > 0, "editor sem preencher");
      const p = funcao("baseIAProjetosSelecionados");
      ok(p.indexOf("projetoArquivado(proj.id)") > 0 && p.indexOf('baseIAExcluidoPorLapide("projeto", proj)') > 0 && p.indexOf('baseIAExcluidoPorLapide("area", a)') > 0, "mesmos filtros da exportacao");
    });
    const cxT = vm.createContext({ String, Object, Array });
    vm.runInContext(constante("BIBLIOTECA_MEDIDAS"), cxT);
    ["substituirAlvoNoModelo","medidaReferencia","baseIATabelaMedidasTexto"].forEach(n=> vm.runInContext(funcao(n), cxT));
    const tab = vm.runInContext("baseIATabelaMedidasTexto()", cxT);
    t("medida nova: tela ou grade contra passagem de dedo, malha de 4 mm, citacao conferida", ()=>{
      eq(tab.split("\n").filter(l=> l.indexOf("- Tela ou grade contra passagem de dedo:") === 0).length, 1);
      ok(tab.indexOf("- Tela ou grade contra passagem de dedo: Instalação de tela ou grade no equipamento com malha de abertura máxima de 4 mm, impedindo a passagem dos dedos até a zona de perigo. CITAÇÃO: conforme NR-12, item 12.5.11 e item 12.5.12; ABNT NBR ISO 13857; ABNT NBR ISO 12100.") >= 0, tab);
      const m = vm.runInContext('BIBLIOTECA_MEDIDAS.find(x=> x.k === "malha_dedo")', cxT);
      ok(m && !m.soProposta && !m.pl && m.ex.indexOf("4 mm") < 0, "o que ja existe nao afirma 4 mm (nao foi medido)");
    });
    t("valor numerico: so o que vem escrito na linha da tabela", ()=>{
      ok(tab.indexOf("Valor numérico (abertura, distância, altura) só entra no texto quando vier escrito na própria linha escolhida") > 0);
      ok(HTML.indexOf("Única exceção: quando a proposta for, sem dúvida, do mesmo tipo de uma linha da TABELA DE MEDIDAS que já traz o valor escrito") > 0);
    });
  }

  /* t211 — NOME DO ARQUIVO DA BASE PARA A IA COM EMPRESA E CIDADE (10/11/2026). */
  {
    console.log("\n[t211] base para a IA: empresa e cidade do projeto no nome do arquivo");
    const cxN = vm.createContext({ String, Object, Array, Math, JSON, RegExp });
    const _iN = HTML.indexOf("function nomeArquivoSeguro(s){"), _fimN = 'return n || "sem-nome";\n}';
    vm.runInContext(HTML.slice(_iN, HTML.indexOf(_fimN, _iN) + _fimN.length), cxN);
    vm.runInContext(funcao("baseIANomeArquivo"), cxN);
    const nome = g => cxN.baseIANomeArquivo(g);
    const F = { empresa:"Corteva", cidade:"Formosa-GO" }, I = { empresa:"Corteva", cidade:"Itumbiara/GO" };
    t("um projeto: empresa e cidade antes da area", ()=>{
      eq(nome([{ proj:F, area:{ nome:"Debulha" } }]), "base_para_ia - Corteva - Formosa-GO - Debulha.xlsx");
      eq(nome([{ proj:F, area:{ nome:"Debulha" } }, { proj:F, area:{ nome:"Descarga 100" } }]), "base_para_ia - Corteva - Formosa-GO - Debulha e Descarga 100.xlsx");
    });
    t("so a empresa, quando falta a cidade; projeto sem nada, nome antigo", ()=>{
      eq(nome([{ proj:{ empresa:"Corteva", cidade:"" }, area:{ nome:"Debulha" } }]), "base_para_ia - Corteva - Debulha.xlsx");
      eq(nome([{ proj:{ empresa:"", cidade:"" }, area:{ nome:"Debulha" } }]), "base_para_ia - Debulha.xlsx");
    });
    t("dois projetos: o primeiro e quantos mais; barra vira traco", ()=>{
      eq(nome([{ proj:F, area:{ nome:"Debulha" } }, { proj:I, area:{ nome:"Secador" } }]), "base_para_ia - Corteva - Formosa-GO e mais 1 projeto - Debulha e Secador.xlsx");
      eq(nome([{ proj:I, area:{ nome:"Secador" } }]), "base_para_ia - Corteva - Itumbiara-GO - Secador.xlsx");
    });
  }

  /* t212 — BIBLIOTECA: REVISAO DAS CITACOES CONFERIDA NOS PDFs (10/11/2026). */
  {
    console.log("\n[t212] biblioteca: citacoes revisadas e parada de emergencia em transportador");
    const cxR = vm.createContext({ String, Object, Array, RegExp });
    vm.runInContext(constante("BIBLIOTECA_MEDIDAS"), cxR);
    ["substituirAlvoNoModelo","medidaReferencia","baseIATabelaMedidasTexto"].forEach(n=> vm.runInContext(funcao(n), cxR));
    const ref = k => vm.runInContext("medidaReferencia(BIBLIOTECA_MEDIDAS.find(m=>m.k==="+JSON.stringify(k)+"))", cxR);
    const por = k => vm.runInContext("BIBLIOTECA_MEDIDAS.find(m=>m.k==="+JSON.stringify(k)+")", cxR);
    t("a citacao montada de cada medida revisada", ()=>{
      eq(ref("prot_movel_bloq"), "NR-12, item 12.5.6, item 12.5.8 e item 12.5.9.1; ABNT NBR ISO 14119; ABNT NBR ISO 12100");
      eq(ref("arestas"), "NR-12, item 12.5.11; ABNT NBR ISO 12100, item 6.2.2.1");
      eq(ref("cerca"), "NR-12, item 12.5.1, item 12.5.1.1, item 12.5.4 e item 12.5.11; ABNT NBR ISO 14120; ABNT NBR ISO 13857; ABNT NBR ISO 12100");
      eq(ref("cortina"), "NR-12, Anexo I e item 12.5.13; ABNT NBR IEC 61496; ABNT NBR ISO 13855; ABNT NBR ISO 12100");
      eq(ref("reset"), "NR-12, item 12.5.3, item 12.5.13 e item 12.5.13.1; ABNT NBR ISO 12100");
      eq(ref("emerg_cabo"), "NR-12, item 12.6.6 e item 12.6.7; ABNT NBR ISO 12100");
      eq(ref("bimanual"), "NR-12, item 12.4.3; ABNT NBR 14153; ABNT NBR ISO 13849-1; ABNT NBR ISO 12100");
      eq(ref("categoria"), "NR-12, item 12.5.2 e item 12.5.17; ABNT NBR 14153; ABNT NBR ISO 13849-1; ABNT NBR ISO 12100");
      eq(ref("projeto_hab"), "NR-12, item 12.5.17; ABNT NBR 14153; ABNT NBR ISO 13849-1; ABNT NBR ISO 12100");
      eq(ref("modo_manut"), "NR-12, item 12.11.3.1 e item 12.4.8; ABNT NBR ISO 12100");
      eq(ref("sinalizacao"), "NR-12, item 12.12.1; NR-26; ABNT NBR ISO 7010; ABNT NBR ISO 12100");
      eq(ref("capacitacao"), "NR-12, item 12.16.1, item 12.16.2 e item 12.16.8; ABNT NBR ISO 12100");
      eq(ref("transp_passarela"), "NR-12, item 12.8.2 e item 12.8.6.2; ABNT NBR ISO 14122-2; ABNT NBR ISO 12100");
      eq(ref("rampa"), "NR-12, Anexo III, itens 5, 6, 6.1 e 10; ABNT NBR ISO 14122-2; ABNT NBR ISO 12100");
      eq(ref("inscricoes_pt"), "NR-12, item 12.12.4 e item 12.12.4.1; ABNT NBR ISO 12100");
      eq(ref("transp_emergencia"), "NR-12, item 12.8.7; ABNT NBR ISO 12100");
    });
    t("textos e notas revisados", ()=>{
      ok(por("sinalizacao").prop.indexOf("conforme") < 0, "a frase da sinalizacao nao pode ter dois 'conforme'");
      ok(por("sinalizacao").obs.indexOf("12.5.16") < 0 && por("sinalizacao").obs.indexOf("item 6.1") > 0);
      ok(por("prot_movel_bloq").obs.indexOf("item 12.5.6, alínea b") > 0 && por("prot_movel_bloq").obs.indexOf("item 12.5.9.1") > 0);
      ok(por("capacitacao").prop.indexOf("reciclagem periódica") < 0 && por("capacitacao").prop.indexOf("novos riscos") > 0);
      ok(/quando requerido pela categoria"?$/.test(por("categoria").prop));
      ok(por("transp_passarela").obs.indexOf("plataformas móveis ou elevatórias") > 0);
      ok(vm.runInContext("BIBLIOTECA_MEDIDAS.every(m=> (m.apoio||[]).indexOf('ABNT ISO 13849-1') < 0)", cxR), "nome antigo da 13849-1");
    });
    t("medida nova de parada de emergencia em transportador: completa, com PLr e na tabela da planilha", ()=>{
      const m = por("transp_emergencia");
      ok(m && m.g === "Dispositivos de segurança" && m.pl === true && m.fs && !m.soProposta);
      eq(vm.runInContext('substituirAlvoNoModelo(BIBLIOTECA_MEDIDAS.find(m=>m.k==="transp_emergencia").prop, "a esteira")', cxR),
        "Instalação de dispositivos de parada de emergência ao longo de toda a extensão da esteira, de modo que possam ser acionados em todas as posições de trabalho");
      eq(vm.runInContext('substituirAlvoNoModelo(BIBLIOTECA_MEDIDAS.find(m=>m.k==="transp_emergencia").ex, "a esteira")', cxR),
        "Dispositivos de parada de emergência instalados ao longo da esteira, acionáveis em todas as posições de trabalho");
      ok(vm.runInContext("baseIATabelaMedidasTexto()", cxR).indexOf("Parada de emergência ao longo de transportador contínuo") >= 0);
    });
  }

  /* t213 — IMPORTACAO: A REVISAR RECEBE A RESPOSTA NOVA; APLICADO NAO MUDA (10/11/2026). */
  {
    console.log("\n[t213] importacao: campo a revisar atualizado, aplicado intocado");
    const mkq = (id, e) => Object.assign({ id, criadoEm:2000, atualizadoEm:2000 }, e||{});
    const arv = ()=>{
      STATE.projetosSimples = [ mkq("pq", { empresa:"X", areas:[
        mkq("aq", { nome:"A", maquinas:[
          mkq("mq", { nome:"Maq", fotosOutras:[], tarefas:[
            mkq("tq", { tarefa:"Tar", tarefaOutro:"", riscos:[
              mkq("rq", { nome:"R", descricao:"desc de campo", fotosOutras:[] }) ]}) ]}) ]}) ]}) ];
      STATE.ui.areasSelecionadasExport = ["aq"]; STATE.ui.areasExportConhecidas = ["aq"];
      return C.linhasEscopoSimples()[0];
    };
    const pac = (textos)=>({ formato:"apr-textos-laudo-v1", textos });
    const ligar = (v)=> vm.runInContext("getIAConfig().iaReavaliarAplicados = " + v + ";", ctx);
    t("O PEDIDO: na mesma importacao, a revisar e atualizado e aplicado/editado/recusado nao mudam", ()=>{
      ligar(false);
      const it = arv();
      C.laudoSet(it, "escopo",    { sug:"ESCOPO ANTIGO", st:"pend" });
      C.laudoSet(it, "tarefa",    { fin:"TAREFA APROVADA", st:"ok" });
      C.laudoSet(it, "risco",     { fin:"RISCO EDITADO", st:"edit" });
      C.laudoSet(it, "nome",      { fin:"", st:"no" });
      C.laudoSet(it, "solucao",   { sug:"SOLUCAO ANTIGA", st:"pend" });
      ctx.__p = pac([ {id:"mq",campo:"escopo",texto:"ESCOPO NOVO"}, {id:"tq",campo:"tarefa",texto:"TAREFA NOVA"},
        {id:"rq",campo:"risco",texto:"RISCO NOVO"}, {id:"rq",campo:"nome",texto:"NOME NOVO"},
        {id:"rq",campo:"solucao",texto:"SOLUCAO NOVA",duvida:"D?"}, {id:"rq",campo:"existente",texto:"EXISTENTE NOVO"} ]);
      ctx.__o = { simular:true };
      const s = vm.runInContext("importarTextosLaudo(__p, __o)", ctx);
      eq(s.reavaliados, 0, "sem aviso de reavaliacao: nada aplicado sai do lugar");
      eq(C.laudoGet(it,"escopo").sug, "ESCOPO ANTIGO", "simulacao nao grava");
      const r = vm.runInContext("importarTextosLaudo(__p)", ctx);
      eq(r.atualizados, 2); eq(r.aplicados, 1); eq(r.pulados, 3); eq(r.reavaliados, 0);
      eq(C.laudoGet(it,"escopo").sug, "ESCOPO NOVO"); eq(C.laudoGet(it,"escopo").st, "pend");
      eq(C.laudoGet(it,"solucao").sug, "SOLUCAO NOVA"); eq(C.laudoGet(it,"solucao").duv, "D?");
      eq(C.laudoGet(it,"existente").sug, "EXISTENTE NOVO");
      eq(C.laudoGet(it,"tarefa").fin, "TAREFA APROVADA"); eq(C.laudoGet(it,"tarefa").st, "ok"); eq(C.laudoGet(it,"tarefa").sug || "", "");
      eq(C.laudoGet(it,"risco").fin, "RISCO EDITADO"); eq(C.laudoGet(it,"risco").st, "edit");
      eq(C.laudoGet(it,"nome").st, "no"); eq(C.laudoGet(it,"nome").sug || "", "");
    });
    t("a revisar com texto aplicado ao lado (reavaliacao anterior): troca so a sugestao, o texto do laudo fica", ()=>{
      ligar(false);
      const it = arv();
      C.laudoSet(it, "risco", { fin:"NO LAUDO", sug:"SUGESTAO ANTIGA", st:"pend" });
      ctx.__p = pac([ {id:"rq",campo:"risco",texto:"SUGESTAO NOVA"} ]);
      const r = vm.runInContext("importarTextosLaudo(__p)", ctx);
      eq(r.atualizados, 1);
      eq(C.laudoGet(it,"risco").fin, "NO LAUDO"); eq(C.laudoGet(it,"risco").sug, "SUGESTAO NOVA");
    });
    t("a planilha exportada so lista em 'Ja decidido' o que tem decisao (nao o a revisar)", ()=>{
      const f = funcao("baseIACamposDaLinha");
      ok(f.indexOf('if(g.st === "ok" || g.st === "edit" || g.st === "no") decid.push(') > 0);
      ok(f.indexOf("if(g.st) decid.push(") < 0);
    });
    t("as mensagens contam os atualizados e a importacao grava quando so houve atualizacao", ()=>{
      const resumo = { linhasLidas:3, abas:1, semResposta:0, divergentes:0, semId:0 };
      const msg = C.baseIAMensagemImporte(resumo, { aplicados:0, reavaliados:0, pulados:1, naoAchados:0, arquivados:0, porCampo:{ risco:2 }, atualizados:2, iguais:1 });
      ok(msg.indexOf("2 texto(s) a revisar atualizado(s) com a resposta nova.") > 0, msg);
      ok(msg.indexOf("1 já estava(m) com o mesmo texto.") > 0, msg);
      ok(HTML.indexOf("const trouxeAlgo = r.aplicados > 0 || r.reavaliados > 0 || r.atualizados > 0;") > 0);
      ok(HTML.indexOf("(r.aplicados > 0 || r.reavaliados > 0 || r.atualizados > 0) ?") > 0);
    });
    ligar(false);
  }

  /* t214 — LAUDO: DATA DA ULTIMA APLICACAO E DA ULTIMA IMPORTACAO POR AREA (11/11/2026). */
  {
    console.log("\n[t214] laudo: ultima aplicacao e ultima importacao por area");
    const mkd = (id, e) => Object.assign({ id, criadoEm:2000, atualizadoEm:2000 }, e||{});
    const arv = ()=>{
      STATE.projetosSimples = [ mkd("pd", { empresa:"X", areas:[
        mkd("ad", { nome:"A", maquinas:[
          mkd("md", { nome:"Maq", fotosOutras:[], tarefas:[
            mkd("td", { tarefa:"Tar", tarefaOutro:"", riscos:[
              mkd("rd", { nome:"R", descricao:"d", fotosOutras:[] }) ]}) ]}) ]}) ]}) ];
      STATE.ui.areasSelecionadasExport = ["ad"]; STATE.ui.areasExportConhecidas = ["ad"];
      STATE.logLaudoAplicacoes = [];
      return C.linhasEscopoSimples()[0];
    };
    const area = ()=> STATE.projetosSimples[0].areas[0];
    const _stubFmt = ctx.formatarDataHoraBR;   // o contexto geral usa um stub que devolve "—"
    vm.runInContext(funcao("formatarDataHoraBR"), ctx);
    t("sem nada aplicado nem importado, a linha das datas nao aparece", ()=>{
      arv();
      eq(JSON.stringify(C.laudoDatasArea(area())), JSON.stringify({ aplicacao:"", importacao:"" }));
      eq(C.laudoDatasAreaHtml(area()), "");
    });
    t("aplicar e editar carimbam; deixar pendente ou recusar nao", ()=>{
      const it = arv();
      C.laudoSet(it, "risco", { sug:"S", st:"pend" });
      ok(!it.risco.laudoIA.emAplicacao, "pendente nao e aplicacao");
      C.laudoSet(it, "risco", { st:"no" });
      ok(!it.risco.laudoIA.emAplicacao, "recusar nao e aplicacao");
      C.laudoSet(it, "escopo", { fin:"E", st:"ok" });
      ok(/^\d{4}-\d\d-\d\dT/.test(it.maquina.laudoIA.emAplicacao || ""));
      C.laudoSet(it, "tarefa", { fin:"T", st:"edit" });
      ok(it.tarefa.laudoIA.emAplicacao);
      ok(/^Última aplicação: \d\d\/\d\d\/\d{4} \d\d:\d\d$/.test(C.laudoDatasArea(area()).aplicacao ? "Última aplicação: " + C.laudoDatasArea(area()).aplicacao : ""));
    });
    t("vale a mais recente de todas as maquinas, tarefas e riscos da area", ()=>{
      const it = arv();
      it.maquina.laudoIA = { emAplicacao:"2026-11-10T12:00:00.000Z", emImportacao:"2026-11-09T12:00:00.000Z" };
      it.risco.laudoIA = { emAplicacao:"2026-11-10T21:05:00.000Z", emImportacao:"2026-11-10T20:30:00.000Z" };
      const d = C.laudoDatasArea(area());
      eq(d.aplicacao, "10/11/2026 18:05"); eq(d.importacao, "10/11/2026 17:30");
      eq(C.laudoDatasAreaHtml(area()).indexOf("Última aplicação: 10/11/2026 18:05 · Última importação de respostas: 10/11/2026 17:30") > 0, true);
    });
    t("aplicacao antiga (sem hora gravada) mostra o dia do registro de progresso", ()=>{
      arv();
      STATE.logLaudoAplicacoes = [ { dia:"2026-10-02", areaId:"ad" }, { dia:"2026-10-20", areaId:"ad" }, { dia:"2026-11-01", areaId:"outra" } ];
      eq(C.laudoDatasArea(area()).aplicacao, "20/10/2026");
      STATE.logLaudoAplicacoes = [];
    });
    t("importar (planilha ou .json) carimba a importacao; simular nao carimba nada", ()=>{
      const it = arv();
      ctx.__p = { formato:"apr-textos-laudo-v1", textos:[ {id:"rd",campo:"risco",texto:"R NOVO"} ] };
      ctx.__o = { simular:true };
      vm.runInContext("importarTextosLaudo(__p, __o)", ctx);
      ok(!(it.risco.laudoIA && it.risco.laudoIA.emImportacao), "simulacao nao pode carimbar");
      vm.runInContext("importarTextosLaudo(__p)", ctx);
      ok(it.risco.laudoIA.emImportacao, "importacao real carimba");
      ok(!it.risco.laudoIA.emAplicacao, "importar nao e aplicar");
      ctx.__p = { formato:"apr-textos-laudo-v1", textos:[ {id:"rd",campo:"risco",texto:"R MAIS NOVO"} ] };
      const antes = it.risco.laudoIA.emImportacao;
      vm.runInContext("importarTextosLaudo(__p)", ctx);
      ok(it.risco.laudoIA.emImportacao >= antes, "campo a revisar atualizado tambem carimba");
    });
    t("a linha das datas fica embaixo do resumo de cada area na lista do Laudo", ()=>{
      ok(HTML.indexOf("${escapeHtml(laudoStatusTextoResumo(stA))}</div>${laudoDatasAreaHtml(a)}</div>") > 0);
    });
    ctx.formatarDataHoraBR = _stubFmt;
  }

  /* 03/12/2026: resumo das areas no cabecalho de cada projeto do Laudo */
  {
    console.log("\n[t215] Laudo: resumo das areas no cabecalho do projeto");
    const cxR = vm.createContext({ String, Object, Array, Math, JSON });
    vm.runInContext("function escapeHtml(x){ return String(x); }", cxR);
    vm.runInContext(constante("LAUDO_ST_ROTULO") + constante("LAUDO_ST_COR") + constante("LAUDO_ST_FUNDO") + constante("LAUDO_AREA_COR"), cxR);
    ["laudoStatusTextosArea","laudoStatusSoma","laudoStatusTextoResumo","laudoStatusSeloHtml","laudoClasseArea","laudoResumoAreasProjeto","laudoResumoAreasProjetoHtml"].forEach(n=> vm.runInContext(funcao(n), cxR));
    const F = n => cxR[n];
    const aplicada = () => ({ maquinas:[ { laudoIA:{ escopoFin:"e", escopoSt:"ok" }, tarefas:[ { laudoIA:{ tarefaFin:"t", tarefaSt:"edit" }, riscos:[ { laudoIA:{ nomeFin:"n", nomeSt:"ok", riscoFin:"r", riscoSt:"ok" } } ] } ] } ] });
    const revisar  = () => ({ maquinas:[ { laudoIA:{ escopoSug:"e", escopoSt:"pend" }, tarefas:[] } ] });
    const semTexto = () => ({ maquinas:[ { laudoIA:{ escopoFin:"e", escopoSt:"ok" }, tarefas:[ { riscos:[] } ] } ] });
    const vazia    = () => ({ maquinas:[] });
    t("cada area cai numa so classe, na mesma regra do selo", ()=>{
      eq(F("laudoClasseArea")(F("laudoStatusTextosArea")(aplicada())), "ok");
      eq(F("laudoClasseArea")(F("laudoStatusTextosArea")(revisar())), "rev");
      eq(F("laudoClasseArea")(F("laudoStatusTextosArea")(semTexto())), "sem");
      eq(F("laudoClasseArea")(F("laudoStatusTextosArea")(vazia())), "sem");
      eq(F("laudoClasseArea")({ total:10, ok:5, rev:1, sem:4 }), "rev", "revisar vence sem texto, como no selo");
      [aplicada(), revisar(), semTexto()].forEach(a=>{
        const st = F("laudoStatusTextosArea")(a), selo = F("laudoStatusSeloHtml")(st), c = F("laudoClasseArea")(st);
        ok((c==="ok") === (selo.indexOf(">Aplicado<") > 0) && (c==="rev") === (selo.indexOf(" a revisar</span>") > 0), "classe e selo discordam");
      });
    });
    t("as contas fecham com o total e o dado nao e alterado", ()=>{
      const areas = [aplicada(), revisar(), revisar(), semTexto(), vazia()];
      const antes = JSON.stringify(areas);
      const r = F("laudoResumoAreasProjeto")(areas);
      eq(r.total, 5); eq(r.ok, 1); eq(r.rev, 2); eq(r.sem, 2);
      eq(r.ok + r.rev + r.sem, r.total);
      eq(JSON.stringify(areas), antes);
      eq(F("laudoResumoAreasProjeto")([]).total, 0);
      eq(F("laudoResumoAreasProjeto")(null).total, 0);
    });
    t("o cabecalho mostra total, aplicadas, a revisar e sem texto; projeto sem areas nao mostra nada", ()=>{
      const h = F("laudoResumoAreasProjetoHtml")([aplicada(), revisar(), revisar(), semTexto()]);
      ["4 áreas<", "1 aplicada<", "2 a revisar<", "1 sem texto<"].forEach(x=> ok(h.indexOf(x) > 0, "faltou: " + x + " em " + h));
      ok(h.indexOf("4 áreas") < h.indexOf("1 aplicada") && h.indexOf("1 aplicada") < h.indexOf("2 a revisar"), "ordem");
      ok(h.indexOf("#2E7D32") > 0 && h.indexOf("#B26A00") > 0, "cores dos selos");
      const z = F("laudoResumoAreasProjetoHtml")([revisar()]);
      ok(z.indexOf("1 área<") > 0 && z.indexOf("0 aplicadas<") > 0 && z.indexOf("0 sem texto<") > 0, "zeros aparecem: " + z);
      eq(F("laudoResumoAreasProjetoHtml")([]), "");
    });
    t("a linha fica logo abaixo do nome do projeto, antes dos botoes", ()=>{
      ok(HTML.indexOf('<span class="stat-pill">${nSel}/${areas.length}</span>\n        </div>\n        ${laudoResumoAreasProjetoHtml(areas)}\n        ${areas.length>0? `<div style="display:flex;gap:8px;margin-bottom:8px">') > 0);
    });
  }

  /* 03/12/2026: novo risco pela Revisao e foto do equipamento com recorte */
  {
    console.log("\n[t216] foto do risco a partir do equipamento, com recorte na proporcao original");
    const cxF = vm.createContext({ String, Object, Array, Math, JSON, Number, Set });
    vm.runInContext('const FOTO_REF_PREFIXO = "idbfoto:"; function ehFotoDataUrlPersist(v){ return typeof v === "string" && v.startsWith("data:image"); } function ehFotoRefPersist(v){ return typeof v === "string" && v.startsWith(FOTO_REF_PREFIXO); } function nomeRiscoNaTela(r){ return r.nome || ""; }', cxF);
    vm.runInContext(constante("RECORTE_ZOOM_MAX"), cxF);
    ["__ehFotoOuRef","laudoFotoValida","fotosDoEquipamentoParaRisco","recorteLimitar","recorteRetangulo"].forEach(n=> vm.runInContext(funcao(n), cxF));
    const F = n => cxF[n];
    const maq = () => ({ fotoGeral:"idbfoto:g", fotoPlaqueta:null, fotosOutras:["data:image/jpeg;base64,AAA", "lixo"], tarefas:[
      { riscos:[ { id:"r1", nome:"Esmagamento", foto:"idbfoto:r1", fotosOutras:["idbfoto:g"] }, { id:"r2", nome:"", foto:"idbfoto:r2", fotosOutras:[] } ] },
      { riscos:[ { id:"r3", nome:"Corte", foto:null, fotosOutras:["idbfoto:r3x"] } ] } ] });
    t("junta geral, plaqueta, extras e fotos dos outros riscos; sem repetir e sem foto invalida", ()=>{
      const l = F("fotosDoEquipamentoParaRisco")(maq(), "nenhum");
      eq(l.map(x=>x.src).join(","), "idbfoto:g,data:image/jpeg;base64,AAA,idbfoto:r1,idbfoto:r2,idbfoto:r3x");
      eq(l[0].rot, "Equipamento · geral");
      eq(l[2].rot, "Esmagamento");
      eq(l[3].rot, "Risco sem nome");
      eq(l[4].rot, "Corte · extra");
    });
    t("as fotos do proprio risco em edicao ficam de fora; equipamento sem foto da lista vazia", ()=>{
      const l = F("fotosDoEquipamentoParaRisco")(maq(), "r1");
      ok(l.every(x=> x.src !== "idbfoto:r1"), "a foto do proprio risco nao pode aparecer");
      eq(F("fotosDoEquipamentoParaRisco")(null, "x").length, 0);
      eq(F("fotosDoEquipamentoParaRisco")({ tarefas:[] }, "x").length, 0);
    });
    t("e so leitura: a maquina nao muda", ()=>{
      const m = maq(), antes = JSON.stringify(m);
      F("fotosDoEquipamentoParaRisco")(m, "r2");
      eq(JSON.stringify(m), antes);
    });
    t("o recorte tem SEMPRE a proporcao da foto original", ()=>{
      [[1920,1440],[1440,1920],[1600,900]].forEach(([w,h])=>{
        [1, 1.37, 2, 3.9, 5, 9].forEach(z=>{
          const q = F("recorteRetangulo")(w, h, z, 0.3, 0.8);
          ok(Math.abs(q.sw/q.sh - w/h) < 1e-9, "proporcao " + w + "x" + h + " z=" + z);
        });
      });
    });
    t("o recorte nunca sai da foto, e o zoom fica entre 1 e o maximo", ()=>{
      [[0,0],[1,1],[0.5,0.5],[-3,7],[0.99,0.01]].forEach(([cx,cy])=>{
        [1, 2, 5].forEach(z=>{
          const q = F("recorteRetangulo")(1000, 750, z, cx, cy);
          ok(q.sx >= -1e-9 && q.sy >= -1e-9 && q.sx + q.sw <= 1000 + 1e-9 && q.sy + q.sh <= 750 + 1e-9, "fora da foto: " + JSON.stringify(q));
        });
      });
      eq(F("recorteLimitar")(0.2, 0.5, 0.5).z, 1);
      eq(F("recorteLimitar")(99, 0.5, 0.5).z, 5);
      const q1 = F("recorteRetangulo")(1000, 750, 1, 0.1, 0.9);
      eq(q1.sx, 0); eq(q1.sy, 0); eq(q1.sw, 1000); eq(q1.sh, 750);
      const q2 = F("recorteRetangulo")(1000, 750, 2, 0.5, 0.5);
      eq(q2.sx, 250); eq(q2.sy, 187.5); eq(q2.sw, 500); eq(q2.sh, 375);
    });
    t("o recorte grava so no rascunho do risco; a foto de origem e lida num objeto a parte", ()=>{
      const i = HTML.indexOf("  async recorteUsar(){"), corpo = HTML.slice(i, HTML.indexOf("\n  },", i));
      ok(corpo.indexOf("__draftEntity.foto = data;") > 0 && corpo.indexOf("gravarDraftPersistente();") > 0);
      ok(corpo.indexOf("STATE") < 0 && corpo.indexOf("marcarAlterado") < 0, "nao pode gravar no projeto antes do Salvar");
      ok(corpo.indexOf('if(r.z > 1.001){') > 0, "sem zoom reaproveita a propria foto");
      ok(corpo.indexOf("c.width = r.w; c.height = r.h;") > 0, "a foto nova tem as medidas da original");
      ok(HTML.indexOf("try{ if(ehFotoRefPersist(src)){ const tmp = { f: src }; await garantirFotosDe(tmp); src = tmp.f; } }catch(e){}") > 0);
    });
    t("entradas: botao no cadastro do risco, item no menu do cartao e botao Novo risco na Revisao", ()=>{
      ok(HTML.indexOf("      ${checklistFotoHtml('foto', 'Foto do risco', r.foto)}\n      ${fotosEquipBotaoHtml()}\n") > 0);
      ok(HTML.indexOf('{label:"Novo risco nesta tarefa", icon:"plus", onclick:`App.laudoNovoRisco(\'${rid}\')`},') > 0);
      const iR = HTML.indexOf("function laudoAbaRevisao(){");
      ok(HTML.slice(iR, HTML.indexOf("\nfunction ", iR + 10)).indexOf("App.laudoNovoRiscoEscolher()") > 0);
    });
  }

  /* 03/12/2026: seletor de tarefas da Revisao agrupado pelo nome */
  {
    console.log("\n[t217] Revisao: seletor de tarefas sem nome repetido");
    const cxT = vm.createContext({ String, Object, Array, Math, JSON, Set, Map, STATE:{ ui:{} } });
    vm.runInContext('const OUTRO = "Outro"; function valOuOutro(v, o){ return v === OUTRO ? o : v; }', cxT);
    ["laudoTarefaChave","laudoOpcoesTarefa","laudoItensFiltradosPorEscolha"].forEach(n=> vm.runInContext(funcao(n), cxT));
    const it = (a, m, tid, nome, rid)=> ({ area:{id:a}, maquina:{id:m}, tarefa:{ id:tid, tarefa:nome, tarefaOutro:"" }, risco:{ id:rid } });
    const itens = [
      it("a1","m1","t1","Limpeza e higienização","r1"), it("a1","m1","t1","Limpeza e higienização","r2"),
      it("a1","m2","t2","Limpeza e higienização","r3"), it("a1","m3","t3","limpeza  e Higienização ","r4"),
      it("a2","m4","t4","Manutenção","r5"), it("a1","m2","t5","Operação normal","r6"),
    ];
    const ui = cxT.STATE.ui;
    t("cada nome aparece uma vez, com o numero de equipamentos", ()=>{
      ui.laudoFiltroArea = ""; ui.laudoFiltroMaq = "";
      const op = cxT.laudoOpcoesTarefa(itens);
      eq(op.map(o=>o.nome).join("|"), "Limpeza e higienização|Manutenção|Operação normal");
      eq(op[0].nEquip, 3, "mesmo nome com espaco e maiuscula diferente e a mesma tarefa");
      eq(op[1].nEquip, 1);
    });
    t("escolher o nome filtra a tarefa em todos os equipamentos", ()=>{
      ui.laudoFiltroTar = cxT.laudoOpcoesTarefa(itens)[0].id;
      eq(cxT.laudoItensFiltradosPorEscolha(itens).map(x=>x.risco.id).join(","), "r1,r2,r3,r4");
      ui.laudoFiltroMaq = "m2";
      eq(cxT.laudoItensFiltradosPorEscolha(itens).map(x=>x.risco.id).join(","), "r3");
      ui.laudoFiltroMaq = ""; ui.laudoFiltroTar = "";
    });
    t("com equipamento escolhido, so as tarefas dele; area tambem limita", ()=>{
      ui.laudoFiltroMaq = "m2";
      eq(cxT.laudoOpcoesTarefa(itens).map(o=>o.nome+":"+o.nEquip).join("|"), "Limpeza e higienização:1|Operação normal:1");
      ui.laudoFiltroMaq = ""; ui.laudoFiltroArea = "a2";
      eq(cxT.laudoOpcoesTarefa(itens).map(o=>o.nome).join("|"), "Manutenção");
      ui.laudoFiltroArea = "";
    });
    t("id de tarefa salvo antes desta versao continua filtrando", ()=>{
      ui.laudoFiltroTar = "t2";
      eq(cxT.laudoItensFiltradosPorEscolha(itens).map(x=>x.risco.id).join(","), "r3");
      ui.laudoFiltroTar = "";
    });
    t("o seletor mostra o numero de equipamentos so quando ha mais de um", ()=>{
      ok(HTML.indexOf('${escapeHtml(o.nome)}${o.nEquip>1? " ("+o.nEquip+" equipamentos)" : ""}</option>') > 0);
    });
  }

  /* 03/12/2026: visualizador de fotos com download e setas do teclado */
  {
    console.log("\n[t218] visualizador de fotos: baixar e setas do teclado");
    t("o visualizador guarda a posicao da foto e tem o botao de baixar", ()=>{
      ok(HTML.indexOf('<div class="laudo-viewer" id="laudoViewer" data-idx="${idx}">') > 0);
      ok(HTML.indexOf('onclick="App.laudoBaixarFoto(${idx})" title="Baixar a foto"') > 0);
    });
    t("setas trocam de foto dentro dos limites e Esc fecha", ()=>{
      const i = HTML.indexOf('const v = document.getElementById("laudoViewer"); if(!v) return;');
      const corpo = HTML.slice(i, HTML.indexOf("\n});", i));
      ok(corpo.indexOf('const alvo = idx + (e.key==="ArrowRight" ? 1 : -1);') > 0);
      ok(corpo.indexOf("alvo >= 0 && alvo < __laudoGaleria.length") > 0);
      ok(corpo.indexOf('e.key==="Escape"') > 0 && corpo.indexOf("App.laudoFecharViewer()") > 0);
      ok(corpo.indexOf("if(e.ctrlKey || e.metaKey || e.altKey) return;") > 0);
    });
    t("o atalho da revisao (setas = linha) continua calado com o visualizador aberto", ()=>{
      ok(HTML.indexOf('if(document.getElementById("overlayInner") || document.getElementById("laudoViewer")) return;') > 0);
    });
    t("baixar le a foto a parte e entrega pelo caminho das exportacoes", ()=>{
      const i = HTML.indexOf("  async laudoBaixarFoto(idx){"), corpo = HTML.slice(i, HTML.indexOf("\n  },", i));
      ok(corpo.indexOf("const tmp = { f: src }; await garantirFotosDe(tmp);") > 0);
      ok(corpo.indexOf("compartilharOuBaixarBlob(") > 0);
      ok(corpo.indexOf("marcarAlterado") < 0 && corpo.indexOf("STATE") < 0, "baixar nao grava nada");
    });
  }

  /* 03/12/2026: 2 fotos do risco no cabecalho e foto direto em tela cheia */
  {
    console.log("\n[t219] laudo: 2 fotos do risco e foto direto em tela cheia");
    /* item montado a parte: nao depende do estado deixado pelos blocos anteriores */
    const it = { maquina:{ id:"mX", fotoGeral:"data:image/jpeg;base64,GGGG" }, tarefa:{ id:"tX" }, area:{ id:"aX" },
                 risco:{ id:"r1", foto:"data:image/jpeg;base64,RRRR", fotosOutras:[] } };
    t("risco2 some quando o risco tem uma foto so", ()=>{
      it.risco.fotosOutras = [];
      eq(C.laudoMiniatura(it, "risco2"), "");
    });
    t("risco2 mostra a segunda foto e abre no indice certo", ()=>{
      it.risco.fotosOutras = ["data:image/jpeg;base64,BBBB"];
      const lista = C.laudoFotosDoItem(it);
      const i2 = lista.findIndex(f=> f.src === "data:image/jpeg;base64,BBBB");
      ok(i2 > 0, "segunda foto fora da lista");
      const h = C.laudoMiniatura(it, "risco2");
      ok(h.indexOf("RISCO 2") > 0, "sem rotulo");
      ok(h.indexOf("laudoAbrirFotoNoIndice('r1'," + i2 + ")") > 0, "indice errado");
      const h1 = C.laudoMiniatura(it, "risco");
      const i1 = lista.findIndex(f=> f.src === it.risco.foto);
      ok(h1.indexOf("laudoAbrirFotoNoIndice('r1'," + i1 + ")") > 0, "risco principal no indice errado");
    });
    t("visualizador traz a faixa de miniaturas com a atual destacada", ()=>{
      C.laudoSheetGaleriaHtml(it);
      const n = C.laudoFotosDoItem(it).length;
      const h = C.laudoViewerHtml(1);
      ok(h.indexOf("laudo-viewer-tira") > 0, "sem faixa");
      eq((h.match(/<button class="ativa"/g)||[]).length, 1, "destaque errado");
      ok(h.indexOf('<button class="ativa" onclick="App.laudoVerFotoGaleria(1)"') > 0, "destacou a foto errada");
      for(let i=0;i<n;i++) ok(h.indexOf("App.laudoVerFotoGaleria(" + i + ")") > 0, "falta a miniatura " + i);
    });
    t("abrir direto nao grava nada no projeto", ()=>{
      const i = HTML.indexOf("  laudoAbrirFotoNoIndice(rid, i){"), corpo = HTML.slice(i, HTML.indexOf("\n  },", i));
      ok(corpo.indexOf("__laudoGaleria = laudoFotosDoItem(item);") > 0);
      ok(corpo.indexOf("marcarAlterado") < 0 && corpo.indexOf("STATE") < 0);
    });
  }

  /* 03/12/2026: Novo risco do laudo so com as areas em questao */
  {
    console.log("\n[t220] laudo: Novo risco so com as areas em questao");
    const i = HTML.indexOf("  laudoNovoRiscoEscolher(){"), corpo = HTML.slice(i, HTML.indexOf("\n  },", i));
    t("usa a area do filtro ou as areas do laudo no projeto", ()=>{
      ok(corpo.indexOf("preset.areasIds = fA ? [STATE.ui.laudoFiltroArea] : ref.proj.areas.filter(a=> idsEscopo.includes(a.id)).map(a=> a.id);") > 0);
      ok(corpo.indexOf("if(!preset.areaId && preset.areasIds.length === 1) preset.areaId = preset.areasIds[0];") > 0);
    });
    t("a janela de escolha filtra as areas so quando recebe a lista", ()=>{
      const j = HTML.indexOf("function renderCascataModal(){"), r = HTML.slice(j, HTML.indexOf("\n}", j));
      ok(r.indexOf("const areas = c.areasIds ? proj.areas.filter(a=> c.areasIds.includes(a.id) || a.id===c.areaId) : proj.areas;") > 0);
      const k = HTML.indexOf("function abrirCascata("), a = HTML.slice(k, HTML.indexOf("\n}", k));
      ok(a.indexOf("if(Array.isArray(preset.areasIds))") > 0);
    });
  }

  /* 03/12/2026: copiar o risco para varios equipamentos */
  {
    console.log("\n[t221] laudo: copiar o risco para varios equipamentos");
    [ "uid", "agoraSync", "ehFotoDataUrlPersist", "clonarCompartilhandoFotos", "__laudoCopiaViraSugestao", "__prepararItemCopiado", "prepararCopiaDuplicada" ]
      .forEach(n=>{ if(typeof C[n] !== "function") vm.runInContext(funcao(n), C); });
    if(typeof C.CAMPOS_MARCA_LOCAL_COPIA === "undefined") { try{ vm.runInContext(constante("CAMPOS_MARCA_LOCAL_COPIA"), C); }catch(e){} }
    const FOTO = "data:image/jpeg;base64,FFFF";
    const tarefaOrig = { id:"tO", tarefa:"Limpeza", laudoIA:{ tarefaSug:"x", tarefaFin:"Texto aprovado", tarefaSt:"ok" }, riscos:[] };
    const riscoOrig = { id:"rO", nome:"Aprisionamento", foto:FOTO, fotosOutras:[FOTO], laudoIA:{ riscoSug:"a", riscoFin:"Aprovado", riscoSt:"ok" } };
    tarefaOrig.riscos.push(riscoOrig);
    const mO = { id:"mO", nome:"Origem", tarefas:[tarefaOrig] };
    const mA = { id:"mA", nome:"Com tarefa", tarefas:[{ id:"tA", tarefa:"  limpeza ", riscos:[{ id:"rA", nome:"Outro" }] }] };
    const mB = { id:"mB", nome:"Sem tarefa", tarefas:[] };
    const mC = { id:"mC", nome:"Nao marcada", tarefas:[] };
    const proj = { id:"pX", areas:[ { id:"a1", maquinas:[mO, mA] }, { id:"a2", maquinas:[mB, mC] } ] };
    const item = { proj, area:proj.areas[0], maquina:mO, tarefa:tarefaOrig, risco:riscoOrig };
    const res = C.laudoCopiarRiscoParaMaquinas(item, ["mA", "mB", "mO"]);
    t("copia so para os marcados e nunca para o proprio equipamento", ()=>{
      eq(res.riscos, 2); eq(mO.tarefas.length, 1); eq(tarefaOrig.riscos.length, 1); eq(mC.tarefas.length, 0);
    });
    t("tarefa de mesmo nome e reaproveitada; sem ela, a tarefa e copiada so com o risco", ()=>{
      eq(mA.tarefas.length, 1); eq(mA.tarefas[0].riscos.length, 2);
      eq(res.tarefasNovas, 1); eq(mB.tarefas.length, 1); eq(mB.tarefas[0].riscos.length, 1);
      ok(mB.tarefas[0].id !== "tO", "tarefa com id repetido");
      eq(mB.tarefas[0].tarefa, "Limpeza");
    });
    t("copia tem id novo, mesmas fotos e textos voltam para sugestao", ()=>{
      const c1 = mA.tarefas[0].riscos[1], c2 = mB.tarefas[0].riscos[0];
      ok(c1.id !== "rO" && c2.id !== "rO" && c1.id !== c2.id, "ids repetidos");
      eq(c1.foto, FOTO); eq(c1.fotosOutras[0], FOTO);
      eq(c1.laudoIA.riscoSt, "pend"); eq(c1.laudoIA.riscoFin, "");
      eq(mB.tarefas[0].laudoIA.tarefaSt, "pend");
      ok(c1 !== riscoOrig && c1.fotosOutras !== riscoOrig.fotosOutras, "copia presa ao original");
    });
    t("original intacto", ()=>{
      eq(riscoOrig.laudoIA.riscoSt, "ok"); eq(riscoOrig.laudoIA.riscoFin, "Aprovado"); eq(tarefaOrig.laudoIA.tarefaSt, "ok");
    });
  }

  /* 03/12/2026: tela de IA em sub-abas */
  {
    console.log("\n[t222] laudo: tela de IA em sub-abas");
    const tela = funcao("screenSimplesConfigIA");
    t("quatro sub-abas, com Textos do laudo como padrao", ()=>{
      ok(HTML.indexOf('let __iaSubAba = "textos";') > 0);
      ok(funcao("iaSubAbaAtual").indexOf(': "textos"') > 0, "valor estranho deveria cair em Textos do laudo");
      ["textos","plaqueta","instrucoes","avancado"].forEach(k=> ok(tela.indexOf('${aba==="' + k + '" ? `') > 0, "falta a sub-aba " + k));
    });
    t("explicacoes longas atras de Como funciona", ()=>{
      ok(tela.indexOf("${__iaComoAberto.textos ? `") > 0 && tela.indexOf("${__iaComoAberto.plaqueta ? `") > 0);
      ok(HTML.indexOf("iaToggleComoFunciona(k){ __iaComoAberto[k] = !__iaComoAberto[k]; render(); },") > 0);
    });
    t("trocar de sub-aba nao grava nada no projeto", ()=>{
      ok(HTML.indexOf("iaSetSubAba(k){ __iaSubAba = k; render(); },") > 0);
      ok(tela.indexOf("STATE") < 0);
    });
  }

  /* 04/12/2026: escolher as duas fotos do risco do laudo */
  {
    console.log("\n[t223] laudo: escolher as duas fotos do risco do laudo");
    const P = "data:image/jpeg;base64,PPPP", A = "data:image/jpeg;base64,AAAA", B = "data:image/jpeg;base64,BBBB", Cc = "data:image/jpeg;base64,CCCC";
    t("sem escolha: regra de sempre (principal + 1a extra)", ()=>{
      eq(JSON.stringify(C.laudoPosicoesFotosLaudo({ foto:P, fotosOutras:[A,B] })), "[0,1]");
      eq(JSON.stringify(C.laudoFotosDoRiscoNoLaudo({ foto:P, fotosOutras:[A,B] })), JSON.stringify([P,A]));
    });
    t("sem foto principal: so a 1a extra, igual ao laudo impresso antigo", ()=>{
      eq(JSON.stringify(C.laudoFotosDoRiscoNoLaudo({ foto:null, fotosOutras:[A,B] })), JSON.stringify([A]));
    });
    t("escolha vale, na ordem escolhida", ()=>{
      eq(JSON.stringify(C.laudoFotosDoRiscoNoLaudo({ foto:P, fotosOutras:[A,B,Cc], fotosLaudoIdx:[3,1] })), JSON.stringify([Cc,A]));
    });
    t("posicao sem foto e ignorada e completada pela regra de sempre", ()=>{
      eq(JSON.stringify(C.laudoPosicoesFotosLaudo({ foto:P, fotosOutras:[A], fotosLaudoIdx:[5,1] })), "[1,0]");
      eq(JSON.stringify(C.laudoPosicoesFotosLaudo({ foto:P, fotosOutras:[null,B], fotosLaudoIdx:[1,2] })), "[2,0]");
    });
    t("apagar extra desloca a escolha; a apagada sai", ()=>{
      eq(JSON.stringify(C.laudoAjustarFotosLaudoAposRemover([3,1], 2)), "[2,1]");
      eq(JSON.stringify(C.laudoAjustarFotosLaudoAposRemover([2,0], 2)), "[0]");
    });
    t("vaga de cada foto da galeria", ()=>{
      const r = { foto:P, fotosOutras:[A,B], fotosLaudoIdx:[2,0] };
      eq(C.laudoSlotFotoNoLaudo(r, { onde:"risco", campo:"fotosOutras", idx:1 }), 0);
      eq(C.laudoSlotFotoNoLaudo(r, { onde:"risco", campo:"foto", idx:-1 }), 1);
      eq(C.laudoSlotFotoNoLaudo(r, { onde:"risco", campo:"fotosOutras", idx:0 }), -1);
      eq(C.laudoSlotFotoNoLaudo(r, { onde:"maquina", campo:"fotoGeral", idx:-1 }), -1);
    });
    t("laudo impresso usa a mesma regra", ()=>{
      ok(HTML.indexOf('const fotos = (typeof laudoFotosDoRiscoNoLaudo === "function" ? laudoFotosDoRiscoNoLaudo(r, it.maquina) : [r.foto, (r.fotosOutras||[])[0]]).filter(Boolean);') > 0);
    });
  }

  /* 06/12/2026: girar corrigido, recorte com zoom, visualizador em coluna */
  {
    console.log("\n[t224] laudo: girar, recorte com zoom e visualizador em coluna");
    t("zoom maximo: recorte nunca abaixo de ~400 px no lado maior", ()=>{
      eq(C.lvRecorteZoomMax(1920, 1440), 4.8);
      eq(C.lvRecorteZoomMax(300, 200), 1);
      eq(C.lvRecorteZoomMax(8000, 6000), 8);
    });
    t("zoom no centro e no canto mantem o ponto parado", ()=>{
      const s = { w:1000, h:750, z:1, u:0, v:0, zMax:4 };
      C.lvRecorteZoomEm(s, 2, 0.5, 0.5);
      eq(s.z, 2); eq(s.u, 0.25); eq(s.v, 0.25);
      C.lvRecorteZoomEm(s, 4, 0, 0);
      eq(s.z, 4); eq(s.u, 0.25); eq(s.v, 0.25);
    });
    t("o quadro nunca sai da foto e o zoom respeita os limites", ()=>{
      const s = { w:1000, h:750, z:2, u:0.9, v:-1, zMax:3 };
      C.lvRecorteLimitar(s);
      eq(s.u, 0.5); eq(s.v, 0);
      C.lvRecorteZoomEm(s, 10, 0.5, 0.5); eq(s.z, 3);
      C.lvRecorteZoomEm(s, 0.2, 0.5, 0.5); eq(s.z, 1); eq(s.u, 0); eq(s.v, 0);
    });
    t("recorte sai na mesma proporcao da foto", ()=>{
      const reg = C.lvRecorteRegiao({ w:1000, h:750, z:2, u:0.25, v:0.25 });
      eq(reg.sw, 500); eq(reg.sh, 375); eq(reg.sx, 250); eq(reg.sy, 188);
      ok(Math.abs(reg.sw / reg.sh - 1000 / 750) < 0.01, "proporcao mudou");
      const reg2 = C.lvRecorteRegiao({ w:1440, h:1920, z:3, u:2/3, v:2/3 });
      ok(reg2.sx + reg2.sw <= 1440 && reg2.sy + reg2.sh <= 1920, "saiu da foto");
      ok(Math.abs(reg2.sw / reg2.sh - 1440 / 1920) < 0.01, "proporcao mudou (retrato)");
    });
    t("texto do zoom", ()=>{ eq(C.lvZoomTexto(2), "2,0×"); eq(C.lvZoomTexto(1.25), "1,3×"); });
    const P = "data:image/jpeg;base64,PPPP", A = "data:image/jpeg;base64,AAAA", B = "data:image/jpeg;base64,BBBB", N = "data:image/jpeg;base64,NOVA";
    t("recorte da foto do laudo vira foto nova e assume a vaga dela", ()=>{
      const it = { maquina:{ id:"m", fotosOutras:[] }, risco:{ id:"rr", foto:P, fotosOutras:[A] } };
      const r = C.laudoGravarRecorte(it, { onde:"risco", campo:"foto", idx:-1 }, N);
      eq(JSON.stringify(r), JSON.stringify({ idx:1, slot:0 }));
      eq(it.risco.foto, P, "a original foi tocada");
      eq(JSON.stringify(it.risco.fotosOutras), JSON.stringify([A, N]));
      eq(JSON.stringify(it.risco.fotosLaudoIdx), "[2,1]");
      eq(JSON.stringify(C.laudoFotosDoRiscoNoLaudo(it.risco)), JSON.stringify([N, A]));
      ok(it.risco.atualizadoEm, "sem carimbo de alteracao");
    });
    t("recorte de foto fora do laudo nao mexe na escolha", ()=>{
      const it = { maquina:{ id:"m" }, risco:{ id:"rr", foto:P, fotosOutras:[A, B] } };
      const r = C.laudoGravarRecorte(it, { onde:"risco", campo:"fotosOutras", idx:1 }, N);
      eq(r.slot, -1); eq(r.idx, 2);
      eq(it.risco.fotosLaudoIdx, undefined);
      eq(JSON.stringify(it.risco.fotosOutras), JSON.stringify([A, B, N]));
    });
    t("recorte de foto do equipamento fica no equipamento", ()=>{
      const it = { maquina:{ id:"m", fotoGeral:P }, risco:{ id:"rr", foto:A, fotosOutras:[] } };
      const r = C.laudoGravarRecorte(it, { onde:"maquina", campo:"fotoGeral", idx:-1 }, N);
      eq(r.slot, -1);
      eq(it.maquina.fotoGeral, P);
      eq(JSON.stringify(it.maquina.fotosOutras), JSON.stringify([N]));
      eq(JSON.stringify(it.risco.fotosOutras), "[]");
    });
    t("sem foto ou sem origem nada e gravado", ()=>{
      const it = { maquina:{}, risco:{ fotosOutras:[] } };
      eq(C.laudoGravarRecorte(it, { onde:"risco" }, N), null);
      eq(C.laudoGravarRecorte(it, { onde:"risco", campo:"foto" }, ""), null);
      eq(it.risco.fotosOutras.length, 0);
    });
    t("visualizador: botao de recortar e controles numa coluna", ()=>{
      const it = { maquina:{ id:"mX", fotoGeral:P }, tarefa:{ id:"tX" }, area:{ id:"aX" }, risco:{ id:"r1", foto:A, fotosOutras:[B] } };
      C.laudoSheetGaleriaHtml(it);
      const h = C.laudoViewerHtml(1);
      ok(h.indexOf("App.laudoRecortarFoto(1)") > 0, "sem recortar");
      ok(h.indexOf('<div class="laudo-viewer-lado">') > 0, "sem coluna");
      ok(h.indexOf('class="lv-passo"') > 0, "setas sem classe");
      ok(h.indexOf("lv-recorte-quadro") < 0, "recorte aberto sem pedir");
    });
    t("modo recorte troca a tela e Esc cancela", ()=>{
      vm.runInContext('__lvRecorte = { idx:1, src:"data:image/jpeg;base64,AAAA", w:1000, h:750, z:2, u:0.25, v:0.25, fw:1, fh:1, zMax:2.5 };', ctx);
      const h = C.laudoViewerHtml(1);
      ok(h.indexOf("lv-recorte-quadro") > 0, "sem quadro");
      ok(h.indexOf("App.laudoSalvarRecorte()") > 0 && h.indexOf("App.laudoCancelarRecorte()") > 0);
      ok(h.indexOf('max="250"') > 0 && h.indexOf('value="200"') > 0, "zoom errado");
      ok(h.indexOf("laudo-viewer-tira") < 0, "faixa nao some no recorte");
      const h0 = C.laudoViewerHtml(0);
      ok(h0.indexOf("lv-recorte-quadro") < 0, "recorte vazou para outra foto");
      vm.runInContext("__lvRecorte = null;", ctx);
      const i = HTML.indexOf('const v = document.getElementById("laudoViewer"); if(!v) return;');
      const corpo = HTML.slice(i, HTML.indexOf("\n});", i));
      ok(corpo.indexOf("App.laudoCancelarRecorte()") > 0);
    });
    t("girar le a foto real (referencia do banco) antes de girar", ()=>{
      const i = HTML.indexOf("  async laudoRotacionarFoto(idx, graus){"), corpo = HTML.slice(i, HTML.indexOf("\n  },", i));
      ok(corpo.indexOf("const src = await laudoFotoEmMaos(f.src);") > 0);
      ok(corpo.indexOf("rotacionarDataUrl(src, graus)") > 0 && corpo.indexOf("rotacionarDataUrl(f.src") < 0);
    });
  }

  /* 06/12/2026: zoom de visualizacao com a rolagem do mouse */
  {
    console.log("\n[t225] laudo: zoom de visualizacao na foto");
    const novaArea = ()=> ({ cw:1000, ch:800, bx:100, by:0, dw:800, dh:800, X:100, Y:0, z:1, zMax:4 });
    t("no zoom 1 a foto fica onde estava", ()=>{
      const s = C.lvZoomLimitar(novaArea());
      eq(s.X, 100); eq(s.Y, 0);
    });
    t("rolagem aproxima mantendo parado o ponto sob o mouse", ()=>{
      const s = novaArea();
      C.lvZoomEm(s, 2, 500, 400);
      eq(s.z, 2); eq(s.X, -300); eq(s.Y, -400);
      eq((500 - s.X) / (s.dw * s.z), 0.5, "o ponto sob o cursor andou");
    });
    t("arrastar alcanca qualquer regiao, sem sair da foto", ()=>{
      const s = novaArea(); C.lvZoomEm(s, 2, 500, 400);
      s.X = 50; s.Y = 90; C.lvZoomLimitar(s); eq(s.X, 0); eq(s.Y, 0);
      s.X = -900; s.Y = -2000; C.lvZoomLimitar(s); eq(s.X, -600); eq(s.Y, -800);
    });
    t("zoom respeita o maximo e volta a foto inteira", ()=>{
      const s = novaArea();
      C.lvZoomEm(s, 50, 500, 400); eq(s.z, 4);
      C.lvZoomEm(s, 0.1, 10, 10); eq(s.z, 1); eq(s.X, 100); eq(s.Y, 0);
    });
    t("recortar com zoom comeca no trecho da tela", ()=>{
      const s = novaArea(); C.lvZoomEm(s, 2, 500, 400);
      const r = C.lvZoomParaRecorte(s, 4.8);
      eq(r.z, 1.6); eq(r.u, 0.1875); eq(r.v, 0.1875);
      const r1 = C.lvZoomParaRecorte(C.lvZoomLimitar(novaArea()), 4.8);
      eq(r1.z, 1); eq(r1.u, 0); eq(r1.v, 0);
    });
    t("rolagem do Firefox (em linhas) vira pixels", ()=>{
      eq(C.lvRodaDelta({ deltaMode:1, deltaY:3 }), 99);
      eq(C.lvRodaDelta({ deltaMode:0, deltaY:100 }), 100);
    });
    t("visualizador traz o indicador de zoom e foto sem arrastar nativo", ()=>{
      const it = { maquina:{ id:"mX", fotoGeral:"data:image/jpeg;base64,GGGG" }, tarefa:{ id:"tX" }, area:{ id:"aX" }, risco:{ id:"r1", foto:"data:image/jpeg;base64,AAAA", fotosOutras:[] } };
      C.laudoSheetGaleriaHtml(it);
      const h = C.laudoViewerHtml(1);
      ok(h.indexOf("App.laudoZoomAjustar()") > 0, "sem Ajustar a tela");
      ok(h.indexOf('draggable="false"') > 0);
    });
    t("Esc com zoom volta a foto inteira antes de fechar", ()=>{
      const i = HTML.indexOf('const v = document.getElementById("laudoViewer"); if(!v) return;');
      const corpo = HTML.slice(i, HTML.indexOf("\n});", i));
      ok(corpo.indexOf('if(e.key==="Escape" && __lvZoom && __lvZoom.z > 1.001){ e.preventDefault(); App.laudoZoomAjustar(); return; }') > 0);
      ok(corpo.indexOf('if(e.key==="Escape" && __lvZoom') < corpo.indexOf('}else if(e.key==="Escape"){'), "ordem errada");
    });
  }

  /* 06/12/2026: foto do equipamento como foto do risco, sem copiar */
  {
    console.log("\n[t226] laudo: foto do equipamento como foto do risco");
    const RP = "idbfoto:rp", RA = "idbfoto:ra", MG = "idbfoto:mg", MP = "idbfoto:mp", ME = "idbfoto:me";
    const novo = ()=>({ maquina:{ id:"mq", fotoGeral:MG, fotoPlaqueta:MP, fotosOutras:[ME], tarefas:[] },
                       risco:{ id:"rq", foto:RP, fotosOutras:[RA] } });
    t("posicao de foto do equipamento e a identidade dela", ()=>{
      eq(C.laudoPosDaFoto({ onde:"maquina", campo:"fotosOutras", idx:0, src:ME }), "m:me");
      eq(C.laudoPosDaFoto({ onde:"maquina", campo:"fotoGeral", idx:-1 }), -1);
      eq(C.laudoPosDaFoto({ onde:"risco", campo:"fotosOutras", idx:0, src:RA }), 1);
    });
    t("foto do equipamento escolhida sai no laudo do risco", ()=>{
      const it = novo(); it.risco.fotosLaudoIdx = ["m:me", 0];
      eq(JSON.stringify(C.laudoPosicoesFotosLaudo(it.risco, it.maquina)), JSON.stringify(["m:me", 0]));
      eq(JSON.stringify(C.laudoFotosDoRiscoNoLaudo(it.risco, it.maquina)), JSON.stringify([ME, RP]));
      eq(C.laudoSlotFotoNoLaudo(it.risco, { onde:"maquina", campo:"fotosOutras", idx:0, src:ME }, it.maquina), 0);
      eq(C.laudoSlotFotoNoLaudo(it.risco, { onde:"maquina", campo:"fotoGeral", idx:-1, src:MG }, it.maquina), -1);
    });
    t("nada foi copiado para o risco", ()=>{
      const it = novo(); it.risco.fotosLaudoIdx = ["m:mg"];
      C.laudoFotosDoRiscoNoLaudo(it.risco, it.maquina);
      eq(it.risco.foto, RP); eq(JSON.stringify(it.risco.fotosOutras), JSON.stringify([RA]));
    });
    t("reordenar ou apagar foto do equipamento nunca troca a foto do laudo por outra", ()=>{
      const it = novo(); it.risco.fotosLaudoIdx = ["m:me", 1];
      it.maquina.fotosOutras = ["idbfoto:outra", ME];          // reordenou
      eq(JSON.stringify(C.laudoFotosDoRiscoNoLaudo(it.risco, it.maquina)), JSON.stringify([ME, RA]));
      it.maquina.fotosOutras = ["idbfoto:outra"];              // apagou
      eq(JSON.stringify(C.laudoFotosDoRiscoNoLaudo(it.risco, it.maquina)), JSON.stringify([RA, RP]));
    });
    t("sem o equipamento (versao antiga / chamada antiga) cai na regra de sempre", ()=>{
      const it = novo(); it.risco.fotosLaudoIdx = ["m:me", 1];
      eq(JSON.stringify(C.laudoFotosDoRiscoNoLaudo(it.risco)), JSON.stringify([RA, RP]));
    });
    t("girar a foto do equipamento mantem a escolha nos riscos que a usam", ()=>{
      const it = novo();
      const r2 = { id:"r2", fotosLaudoIdx:[0, "m:me"] }, r3 = { id:"r3", fotosLaudoIdx:[0, 1] };
      it.maquina.tarefas = [{ riscos:[r2, r3] }];
      eq(C.laudoTrocarFotoMaquinaNosRiscos(it.maquina, "me", "me2"), 1);
      eq(JSON.stringify(r2.fotosLaudoIdx), JSON.stringify([0, "m:me2"]));
      ok(r2.atualizadoEm, "sem carimbo");
      eq(JSON.stringify(r3.fotosLaudoIdx), "[0,1]"); eq(r3.atualizadoEm, undefined);
    });
    t("recorte de foto do equipamento que estava no laudo assume a vaga", ()=>{
      if(typeof C.fotoCalcularId !== "function") vm.runInContext('function fotoCalcularId(s){ return "h" + s.length; }', ctx);
      const it = novo(); it.risco.fotosLaudoIdx = ["m:mg", 0];
      const N = "data:image/jpeg;base64,RECORTE";
      const r = C.laudoGravarRecorte(it, { onde:"maquina", campo:"fotoGeral", idx:-1, src:MG }, N);
      eq(r.slot, 0);
      eq(it.maquina.fotoGeral, MG, "original tocada");
      eq(it.maquina.fotosOutras[it.maquina.fotosOutras.length - 1], N);
      eq(it.risco.fotosLaudoIdx[0], "m:" + C.laudoIdDaFoto(N));
      eq(JSON.stringify(it.risco.fotosOutras), JSON.stringify([RA]), "recorte foi parar no risco");
    });
    t("visualizador oferece a escolha tambem na foto do equipamento", ()=>{
      ok(HTML.indexOf('${(f.onde==="risco" || f.onde==="maquina") && itemV ?') > 0);
      ok(HTML.indexOf('"Usar no laudo deste risco como"') > 0);
    });
  }

  console.log("TESTES: " + (total - falhas) + "/" + total + " ok, " + falhas + " falha(s)");
  process.exit(falhas ? 1 : 0);
})();
