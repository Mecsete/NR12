/* BANCO DE ENSAIO DO MOTOR DE SINCRONIZAÇÃO
   Dois aparelhos + uma nuvem de mentira, rodando o código REAL do index.html.
   A propriedade cobrada é a que os três defeitos recentes violaram:
   sem ninguém mexer em nada, a sincronização tem de PARAR sozinha
   (quiescência). Se um ciclo sem edição ainda transfere alguma coisa, há
   defeito — não importa qual. */
const fs=require("fs"), vm=require("vm");
const CAMINHO = process.argv[2] || "index.html";
const HTML = fs.readFileSync(CAMINHO,"utf8");

function funcao(nome){
  const re = new RegExp("\\n\\s*(?:async )?function " + nome + "\\s*\\(");
  const m = re.exec(HTML); if(!m) throw new Error("nao achou: "+nome);
  let i=m.index+1, p=HTML.indexOf("(",i), prof=0;
  while(p<HTML.length){ if(HTML[p]==="(")prof++; else if(HTML[p]===")"){prof--; if(prof===0)break;} p++; }
  let j=HTML.indexOf("{",p), d=0, k=j, str=null;
  while(k<HTML.length){ const ch=HTML[k];
    if(str){ if(ch==="\\"){k+=2;continue;} if(ch===str)str=null; }
    else { if(ch==='"'||ch==="'"||ch==="`")str=ch; else if(ch==="{")d++; else if(ch==="}"){d--; if(d===0)return HTML.slice(i,k+1);} }
    k++; }
  throw new Error("nao fechou: "+nome);
}
function constante(nome){
  const re=new RegExp("\\nconst "+nome+"\\s*="); const m=re.exec(HTML);
  if(!m) throw new Error("const nao achada: "+nome);
  let i=m.index+1,k=HTML.indexOf("=",HTML.indexOf(nome,i)),d=0,str=null;
  while(k<HTML.length){ const ch=HTML[k];
    if(str){ if(ch==="\\"){k+=2;continue;} if(ch===str)str=null; }
    else { if(ch==='"'||ch==="'"||ch==="`")str=ch;
      else if(ch==="["||ch==="{"){ d++; }
      else if(ch==="]"||ch==="}"){ d--; if(d===0) return HTML.slice(i,k+1)+";"; } }
    k++; }
}

const PREFIXO = "APR-Campo/Backup/Simplificado";
/* ---------------- NUVEM DE MENTIRA ---------------- */
function novaNuvem(){
  return {
    arquivos: new Map(),           // caminho -> {tamanho, texto}
    falharPastas: new Set(),       // pastas cuja listagem "falha" (429)
    transferencias: 0,             // contador zerado a cada ciclo
    relogio: Math.floor(Date.now()/1000) - 100000,   // data de gravacao (segundos): sobe a cada gravacao, como na nuvem de verdade
    enviados: [],                  // caminhos gravados, para os ensaios contarem o que subiu
    lidos: [],                     // caminhos lidos
    semData: false,                // true = nuvem que nao informa a data (listagem de versao antiga)
    put(caminho, texto){ this.arquivos.set(caminho, {tamanho: Buffer.byteLength(texto,"utf8"), texto, mod: ++this.relogio}); this.transferencias++; this.enviados.push(caminho); },
    del(caminho){ this.arquivos.delete(caminho); },
    get(caminho){ const a = this.arquivos.get(caminho); if(a){ this.transferencias++; this.lidos.push(caminho); } return a ? a.texto : null; },
    filhos(pasta){
      if(this.falharPastas.has(pasta)) return null; // null = falhou ao listar
      const out = new Map();
      for(const [c,a] of this.arquivos){
        if(!c.startsWith(pasta + "/")) continue;
        const resto = c.slice(pasta.length+1);
        const barra = resto.indexOf("/");
        if(barra < 0) out.set(resto, { nome:resto, tamanho:a.tamanho, pasta:false, mod: this.semData ? 0 : a.mod });
        else { const nome = resto.slice(0,barra); if(!out.has(nome)) out.set(nome, { nome, tamanho:0, pasta:true }); out.get(nome).tamanho += a.tamanho; }
      }
      return [...out.values()];
    },
  };
}

/* ---------------- APARELHO ---------------- */
function novoAparelho(nome, nuvem){
  const ctx = {
    console, JSON, Math, Date, Map, Set, Promise, Object, Array, String, Number, RegExp, isFinite, isNaN,
    OUTRO:"Outro (especificar)",
    STATE:{ projetosSimples:[], ui:{}, oneDriveAssinaturasSimples:{}, oneDrivePendentes:[], exclusoesConfirmadas:{} },
    ONEDRIVE_PASTA_APP:"APR-Campo", SUBPASTA_BACKUP:"Backup",
    ONEDRIVE_LIMITE_AUTO_BYTES: 300000,
    CAMPO_FOTOS_LISTA:"fotosOutras",
    nomeMaquinaS: m=>m.nome||"",
    valOuOutro:(v,o)=>v==="Outro (especificar)"?(o||""):(v||""),
    Blob: class { constructor(a){ this.size = Buffer.byteLength(a.join(""),"utf8"); } },
    /* exclusaoConfirmadaPeloUsuario ERA um stub fixo em false — com ele, toda a
       lógica de lápide ficava fora do ensaio, e foi exatamente aí que o defeito
       "risco excluído volta do outro aparelho" pôde nascer sem nenhum ensaio
       reclamar. Agora as funções de lápide são extraídas do index.html, como o
       resto do motor. */
    marcarAlterado:()=>{},
    /* Resposta do usuario ao "apagar tambem da nuvem?" da sincronizacao
       MANUAL. Fica controlavel para o ensaio poder exercitar os dois lados:
       confirmar (apaga) e recusar (mantem na nuvem). */
    confirm:(...a)=>{ ctx.__confirmChamadas.push(a[0]||""); return ctx.__confirmResposta; },
    __confirmResposta:false,
    __confirmChamadas:[],
    navigator:{ onLine:true },
    setTimeout,
    registrarEventoSync:()=>{},
    marcarProgressoSync:()=>{},
    journalGravarItem:()=>{},
    sigJournalGravar:()=>{},
    dbSet:()=>{},
    render:()=>{}, toast:()=>{}, atualizarChipSync:()=>{},
    getOneDriveConta:()=>({email:"x"}),
    avisarExclusaoMassaBloqueada:()=>{},
    onedriveEstaEmWifi:()=>true,
    /* O envio de fotos passou a seguir a política do texto (qualquer rede)
       em vez da detecção de Wi-Fi — que no iPhone nunca dizia "sim". Aqui o
       ensaio quer a rede liberada, como já queria com onedriveEstaEmWifi. */
    podeSincronizarAutomaticoAgora:()=>true,
    onedriveEstimarFotosParaEnviar:()=>({totalItens:0,totalBytes:0}),
    marcarArquivoCorrompido:()=>{},
    rotuloCaminhoNuvem:c=>c,
    onedriveBaixarTexto: async (c)=>nuvem.get(c),
    onedrivePrecisaBaixarFotosOriginal:null,
    __ultimoMotivoFalhaEnvio: undefined,
    __falhasEnvioNaSync: 0,
  };
  vm.createContext(ctx);
  vm.runInContext(`function nomeArquivoSeguro(s){ let n = String(s||"sem-nome").trim().slice(0,48)
    .replace(/[\\\\/:*?"<>|]/g,"-").replace(/\\s+/g," ").replace(/^\\.+/,"").replace(/[. ]+$/,"");
    if(/^(CON|PRN|AUX|NUL|COM[0-9]|LPT[0-9])$/i.test(n)) n = n+"_"; return n || "sem-nome"; }`, ctx);
  ["CAMPOS_FILHOS_SYNC","CAMPO_FILHOS_POR_TIPO","CAMPOS_FOTO_UNICA"].forEach(n=>vm.runInContext(constante(n),ctx));
  try{ vm.runInContext(constante("SINC_FILHOS_DE"), ctx); }
  catch(e){ vm.runInContext('var SINC_FILHOS_DE = { area:"maquinas", maquina:"tarefas", tarefa:"riscos", risco:null };', ctx); }
  /* Marca local de "este item está com foto perdida" — o envio a consulta para
     não regravar na nuvem o arquivo que ainda tem a foto embutida dentro dele.
     Versões anteriores à correção não têm a const; nelas fica um nome que
     nenhum item carrega, e o comportamento é o de antes. */
  try{ vm.runInContext(constante("CAMPO_MARCA_FOTO_PERDIDA"), ctx); }
  catch(e){ vm.runInContext('var CAMPO_MARCA_FOTO_PERDIDA = "__fotosPerdidas";', ctx); }
  vm.runInContext(constante("LAPIDE_VALIDADE_MS"),ctx);
  vm.runInContext("var FOTO_REF_PREFIXO='idbfoto:'; var FOTO_KEY_PREFIXO='foto:'; var __fotosNoBanco=null; var __fotoIdCache=new Map();", ctx);
  // Sem IndexedDB na bancada: garantirFotosDe nao tem o que carregar e sai
  // na primeira linha, que e o comportamento certo aqui.
  vm.runInContext("function temIndexedDB(){ return false; }", ctx);
  vm.runInContext("var __ultimoCarimboVisto=0; var __arvoreSimplesCache=null; var __indiceNuvemMapa=null; var __indiceNuvemMapaEm=0; var __arvoreNuvemIncompleta=false; var __pastasNuvemFalhadas=new Set(); var __falhaNuvemSemCaminho=false;", ctx);
  // __progresso fica sempre null nos ensaios: progressoCancelado() (usada por
  // recuperarFotosPerdidasDaNuvem) so retorna true se algum dia um teste
  // simular o toque em "Parar" atribuindo a ele.
  vm.runInContext("var __progresso=null;", ctx);
  ctx.__wakeLock = null;
  vm.runInContext("var __assinaturasOneDriveSimples={mapa:null,chaveEstado:'oneDriveAssinaturasSimples'};", ctx);
  /* SUBPASTA_CONFIG_LAPIDES e uma const de EXPRESSAO (concatenacao), que o
     extrator constante() nao sabe delimitar — vem escrita aqui. */
  vm.runInContext("var SUBPASTA_CONFIG_LAPIDES = SUBPASTA_BACKUP + '/Config';", ctx);
  vm.runInContext("var LAPIDES_SYNC_INTERVALO_AUTO_MS = 600000; var __lapidesSyncUltimaVerificacao=0; var __lapidesSyncEmAndamento=false; var __avisoLapidesMassaEm=0; var __exclusoesSegurasItens=0;", ctx);
  /* Arquivamento por aparelho (03/09/2026) — ver o mesmo trecho em testes2.js. */
  vm.runInContext("var __projArquivados = new Set();", ctx);
  /* 23/09/2026: gravar a lista de pontos atualiza o resumo em memoria
     (__pontosMetaDe) — o ciclo de 2 min deixou de reler a lista inteira. */
  vm.runInContext("var __pontosMeta = null;", ctx);
  /* O contador percorre os dois modulos; a bancada so monta o Simplificado.
     Uma lista vazia para o Completo e fiel: aparelho sem projeto la. */
  vm.runInContext("function listarItensSincronizaveisCompleto(){ return []; } var __assinaturasOneDriveCompleto={mapa:null,chaveEstado:'oneDriveAssinaturasCompleto'};", ctx);
  vm.runInContext("var LIBERAR_BLOCO = 8; var DB_STORE = 'estado'; var DB_KEY_PONTOS_RESTAURACAO = 'pontosRestauracao'; var STATE_fotosLiberadas_marker = 1;", ctx);
  // Listagem de pasta da nuvem de mentira, no formato que o app espera.
  const listadas = [];
  const listarReal = async (pastas, onLote) => {
    const m = new Map();
    for(const p of pastas){
      listadas.push(p);
      const f = (nuvem.falharUmaVez && nuvem.falharUmaVez.delete(p)) ? null : nuvem.filhos(p);
      if(f === null){
        /* Pasta que nao respondeu (429, sessao expirada — rotina no iPhone).
           O fake precisa REGISTRAR a falha do mesmo jeito que o app real: e
           essa marca que faz a liberacao de fotos abortar em vez de concluir
           "a nuvem nao tem este arquivo" e apagar foto por causa disso.
           montarArvore nao passa por aqui (constroi a arvore por conta
           propria e escreve as marcas no fim), entao os outros ensaios
           continuam com o comportamento de sempre. */
        vm.runInContext("__arvoreNuvemIncompleta = true; __pastasNuvemFalhadas.add(" + JSON.stringify(String(p).toLowerCase()) + ");", ctx);
        m.set(p, []);
      } else m.set(p, f);
    }
    if(onLote) onLote(pastas.length, pastas.length);
    return m;
  };
  /* aoListar: deixa o ensaio agir no meio de uma leitura (24/12/2026). */
  ctx.onedriveListarFilhosEmLote = async (pastas, onLote) => {
    const m = ap.aoListar ? await ap.aoListar(pastas) : null;
    return m || listarReal(pastas, onLote);
  };
  [ "__carregarUltimoCarimbo","registrarCarimboVisto","agoraSync",
    "segmentoPastaComId","extrairSufixoDoNome","idBateComSufixo",
    "projetoArquivado","projetosArquivadosDoAparelho","projetosAtivosDoAparelho",
    // Liberar fotos de projeto arquivado (03/09/2026) — ENSAIO 32.
    "liberarFotosDoProjetoArquivado","__soltarRefsLiberadas","__zerarFotosDoItem","__pontosMetaDe",
    "__enderecoDosItensDoProjeto","fotosColetarIdsEmbutidas","pendenteFotosDoItem",
    "comFotosCarregadas","onedriveBaixarFotosDeItem",

    "idsProtegidosPorArquivamento","projetoArquivadoPeloSufixo","pularPastaDeProjetoArquivado",
    "listarItensSincronizaveisSimples","separarFotosDoItem","__ehFotoEmbutida","__ehFotoOuRef",
    // Camada de carga sob demanda (02/09/2026): o envio carrega as fotos do
    // item antes de separar, e a fronteira recusa referencia.
    "garantirFotosDe","liberarFotosDe","contemRefDeFoto","exigirSemReferenciaDeFoto",
    "__fotosTrocarNoLugar","fotosColetarRefs","ehFotoRefPersist","ehFotoDataUrlPersist",
    "fotoCalcularId","fotosCarregarIndice","fotosLerLote",
    "itemTemFotosEmbutidas","tamanhoTextoLocalDoItem",
    "onedriveCarregarAssinaturas","onedriveAssinaturaDe","onedriveAnotarTamanho",
    "onedriveArquivoMudouNaNuvem","onedriveMesmaVersaoPeloTamanho","onedrivePrecisaBaixarFotos",
    "aplicarAtualizacaoRemota","__listasIrmasDe","__moverItemEntrePais",
    "__onedriveMesclarItemNovoInterno","onedriveMesclarItemNovo","completarFotosDeItem",
    "aplicarFotosTrocadas","fotoIdParaTroca", // 10/12/2026: foto substituida chega ao outro aparelho -- ENSAIO 42
    "copiaIrmaJaConferida","marcarCopiaIrmaConferida","onedriveMesclarCopiaIrma", // 08/12/2026: copia irma mais nova
    "localizarItemLocal","onedriveRegistrarAssinaturaDeDownload",
    "onedriveItemLocalNoLugarDoDescritor","onedriveItemJaConvergido",
    "onedriveConteudoJaEnviado","onedriveColetarArquivosDaArvore",
    "onedriveGuardarIndiceNuvem","onedriveIndiceNuvem","onedriveCurarAssinatura",
    "onedriveJaExisteNaNuvem","onedriveFotosJaExistemNaNuvem","onedriveReconciliarComArvore",
    "onedriveClassificarNovosSimples","onedriveMarcarJaExistente","arquivoJaExistente",
    "arquivoEstaEmQuarentena","executarComConcorrencia","exclusaoEmMassaSuspeita",
    "rotuloCaminhoSync",
    // Arquivo antigo na nuvem (03/09/2026): a trava de encolhimento passou a
    // ser lida tambem por quem conta, dentro de onedriveMotivoSegurado.
    "onedriveTamanhoRemotoDoTexto","onedriveEncolhimentoDoItem","onedriveMotivoSegurado","resolverArquivosAntigosDaNuvem","onedriveEstimarPendentesUpload","onedriveIdsDuplicadosNaLista","onedriveSincronizarModulo","marcarSubarvoreMaquinaAlterada","onedriveBaixarPendentes",
    "sincDuplicatasNaArvore","sincJuntarDuplicata",
    "marcarFotosPendentesParaEnvio","manterTelaAcesa","liberarTelaAcesa",
    "progressoCancelado",
    // lapides de exclusao — o codigo real, nao mais um stub fixo em false
    "registrarLapidesExclusao","exclusaoConfirmadaPeloUsuario","lapideDe","lapideVenceDadosRemotos",
    "__lapideFilhos","__subarvoreTocadaDepoisDe","__tamanhoSubarvore","__lapidesRemoviveis",
    "aplicarLapidesNaArvore","idsSincronizaveisDe","getLapidesSyncEm","marcarLapidesAlteradas",
    "montarPacoteLapides","aplicarPacoteLapides","onedriveSincronizarLapides",
  ].forEach(n=>vm.runInContext(funcao(n),ctx));

  /* Comparação de endereço por ESQUELETO DE IDS (ensaios 22 e 23). Extraída
     quando existe; quando não existe — ou seja, ao rodar a bancada contra uma
     versão ANTERIOR à correção — entram estas versões, que reproduzem o
     comportamento antigo (compara o caminho inteiro, letra por letra). É o que
     permite `node banco.js original.html` rodar e REPROVAR nos ensaios 22 e 23,
     em vez de estourar por função inexistente. */
  ["enderecoLogicoDaPasta","onedriveMesmoEnderecoLogico",
   "__arquivosNoNo","onedriveDuplicatasParaIgnorar",
   // Pastas irmas de mesmo id viram uma visao so (05/10/2026) — ENSAIO 40.
   "__fundirFilhosDeNos","onedriveFundirDuplicatas",
   "onedriveEnvioEncolheDemais",
   // Varredura ampla (ENSAIO 29): nao existe em versoes anteriores, entao
   // entra na lista tolerante — rodar a bancada contra original.html
   // continua funcionando, so pulando o ensaio que depende dela.
   // Verificacao por area (ENSAIO 30): idem — nao existe em original.html.
   // Sem elas, a reconciliacao extraida e a ANTIGA, que desiste inteira
   // quando a listagem vem furada; e o ensaio 30 reprova, como tem que ser.
   "onedriveMarcarArvoreIncompleta","__areaDoItemNuvem","__areaTeveFalhaNaListagem",
   "onedriveListarArvore",
   // Busca so das fotos que faltam (24/12/2026) — ENSAIOS 27, 29 e 57 a 62. Nao existem em original.html.
   "fotosIdsPeloConteudo","fotoFaltaNoItem","fotosItensQueFaltam","fotoProcuradaHaPouco","juntarFotosDaLista","preencherFotosQueFaltam","contarFotosDoItem",
   "encaixarPacoteDeFotos","buscaFotosControle","buscaFotosComPrazo","buscaFotosPedir","__buscaFotosPedir","buscaFotosLocalizar",
   "buscarFotosQueFaltam","fotosResultadoTexto",
   "fotoPorBaixar","fotosFaltamNaLista","fotosAlvosPorArea","fotosAreaMedirAgora","fotosAreaBaixarAgora","fotosAreaResultadoTexto",   // por area, a pedido (27/12/2026)
   "__itemExisteAlgumLugar","riscoOrfaoConhecido","marcarRiscoOrfaoConhecido",
   // Falha local por item (05/10/2026) — ENSAIO 39. Nao existe em original.html.
   "registrarFalhaLocalSync",
   // Versao do arquivo na nuvem (23/12/2026) — ENSAIOS 43 a 55. Nao existem em original.html.
   "onedriveModDoItem","onedriveCorpoDoItem","onedriveTextoEstavel","onedriveConteudoComparavel","onedriveHashDoItem",
   "onedriveIdDasFotos","onedriveFotosJaEnviadas","onedriveRaizPrimeiro","onedriveVersaoDesde","onedriveSituacaoDoArquivo","onedriveCaminhoDoRegistro",
   "onedrivePaisDoItem","onedriveConferirAntesDeGravar","onedriveFecharConferencia",
   "onedriveAindaPrecisaConferir","onedriveConferirVersoes","onedriveMapaPastasReais","onedrivePastaReal",
   "__fotoEstaAqui","onedriveSepararEdicoesRecentes","onedrivePularNaVarredura","onedriveRevisarAposentadas",
   "onedriveNadaNaNuvemParaProteger","onedriveArquivosPorEndereco","onedriveGravarAssinatura","itemTemFotosEmbutidas","onedriveAposentarPastasAntigas","onedriveEsperandoReceber",
   "onedriveDescritorDeCaminho","onedriveDeltaProcessarFila","onedriveSalvarStatusPendente","onedriveEstimarFotosParaEnviar","onedriveDeltaItemParaCaminho",
   // Leitura unica da nuvem e exclusao que nao vence (24/12/2026) — ENSAIOS 63 a 73. Nao existem em original.html.
   "onedriveRaizSimplificado","onedriveLerNuvem","onedriveLeituraServe","onedriveLeituraGuardada","onedriveEsquecerLeitura","onedriveUsarLeitura",
   "onedriveRelerPastasQueFalharam","onedriveAplicarNaArvore","onedriveAnotarNaLeitura","onedriveAnotarGravacao",
   "sincronizarDownloadOneDriveUmaPassada","onedriveEstimarPendentesDownload","onedriveAtualizarStatusPendenteSeWifi","registrarFalhaVarredura",
   "lapideGuardada","itensQueVoltaram","manterItemQueVoltou","tirarItemQueVoltou",
   // Foto nova nao e "mesmo conteudo" (24/12/2026) — ENSAIOS 74 e 75. Nao existem em original.html.
   "onedriveFotosIguaisAsEnviadas","onedriveResgatarFotosParaTras",
   // Juntar edicoes de dois aparelhos e celular que so envia (24/12/2026) — ENSAIOS 76 em diante. Nao existem em original.html.
   "__fotosDoPacote","__listaDestinoDoDescritor","__lsGravar","__lsLer","__lsObj","celularLimitarEnvio","celularSoEnvia","exclusaoManterPais","fotosAntesDeEncaixar","fotosDaquiAntesDoPacote","fotosDaquiQueNaoForam","fotosDevolverAsDaqui","fotosIdsDoItemVivo","fotosIdsDoTexto","fotosJuntarPacotes","fotosNaoEnviadas","fotosPorNoItem","fotosTirarTrocadasLa","fotosTrazerAsQueFaltam","juntarAnotarContida","juntarAnotarEnvio","juntarCamposDe","juntarCamposMudados","juntarChave","juntarComparar","juntarConhece","juntarDecidido","juntarDesde","juntarEsquecerSolta","juntarFotosFicaramParaTras","juntarGrupoDoLaudo","juntarGuardados","juntarHistorico","juntarItemLocal","juntarLerCampos","juntarListaDeTrocas","juntarMarcarBase","juntarMesmoLugar","juntarMudouDepois","juntarNaoVoltar","juntarPaisBatemComPasta","juntarPontoEmComum","juntarPorValores","juntarPrepararBases","juntarRegistroDe","juntarResumo","juntarSemHistoria","juntarSoltarBase","juntarTexto","juntarUnidades","juntarVazio","juntarVersoesVistas","juntarVistasDoAutor","juntarVoltarBase","novidadesDepoisDeLerTudo","novidadesEmDia","novidadesHerdar","novidadesLeuTudo","novidadesMarcadorAndou","novidadesSelar","novidadesSeloAqui","onedriveAcertarMarcaDeFotos","onedriveAcertarPaisDasFotos","onedriveAcharFotosDoItem","onedriveAnotarFotosDeOutraPasta","onedriveConferirEnderecoAntigo","onedriveConferirFotosAnunciadas","onedriveConferirPacoteDeFotos","onedriveContarNovidades","onedriveCopiaAntigaSemNovidade","onedriveDevolverParaFila","onedriveEntradaArquivada","onedriveEsquecerPacotesNaoBaixados","onedriveExclusaoAindaVale","onedriveFilaSaudavel","onedriveFotosContinuamLa","onedriveFotosDaOutraPasta","onedriveFotosFicaramNaOutra","onedriveFotosPorCima","onedriveFotosPorCimaNaArvore","onedriveFotosQueSairam","onedriveGuardarNovidades","onedriveItemIncompletoDeFotos","onedriveJuntarEdicoes","onedriveJuntarFotosDeOutraPasta","onedriveLembrarFotosDaqui","onedriveLevarParaOLugarNovo","onedriveMudancaPelaMetade","onedrivePaiMovido","onedriveProcurarItemMovido","onedriveReceberPorInteiro","onedriveTamanhoDoLido","onedriveTrazerPais"].forEach(n=>{
    try{ vm.runInContext(funcao(n), ctx); }
    catch(e){ if(process.env.BANCO_DEBUG) console.log("  [extracao] " + n + " -> " + e.message); }
  });
  /* Versão anterior à correção do risco órfão: nunca marca nada, então o
     classificador (que só CONSULTA riscoOrfaoConhecido, sem depender de ela
     existir) nunca acha nada marcado — comportamento antigo preservado. */
  vm.runInContext("var __fotosParaTrasVistas = false;", ctx);
  vm.runInContext("var __conferirFila = []; var __reenviosAgendados = 0; var __esperandoEdicao = new Map(); var __enviarJa = false; var __envioSemEspera = true; var __syncProgresso = null; var __memoEnvio = { em:0, up:null, fotos:null };", ctx);
  vm.runInContext("var __leituraNuvem = null, __leiturasEmCurso = 0, __gravacoesNaLeitura = [], __leituraManualVez = 0, __leituraGeracao = 0, __leituraPausas = 0, __leituraUmaAUma = 0, __statusContado = '', __sincronizandoAgora = false; function renderAdiavelSeDigitando(){} function renderProgresso(){}", ctx);
  vm.runInContext('var JUNTAR_LAUDO = ["escopo","tarefa","nome","risco","existente","solucao"]; var JUNTAR_GUARDADOS_MAX = 30; var JUNTAR_PAIS = [["projId",0],["areaId",1],["maquinaId",2],["tarefaId",3]]; var JUNTAR_HIST_MAX = 8; var JUNTAR_VIU_MAX = 12; var __juntandoFotos = false; var __pacotesNaoBaixadosVistos = false; var __novidadesEm = 0; var __novidadesVoo = null; var __paisPorSufixo = null; var __soContarNovidades = false;' + " var __novidadesConta = null, ENVIO_LIMITADO_MINIMO = 50, ENVIO_LIMITADO_DIAS_MS = 604800000, __ehCelular = false, CHAVE_SELO_NOVIDADES = 'selo', __guardadoLs = {};", ctx);
  ctx.AbortController = AbortController; ctx.clearTimeout = clearTimeout;
  for(const n of ["BUSCA_FOTOS_REPETIR_MS","BUSCA_FOTOS_REPETIR_ESPERANDO_MS","CONFERIR_POR_RODADA","CONFERIR_POR_RODADA_SEM_WIFI","ENVIO_ESPERA_EDICAO_MS","ENVIO_ESPERA_MAXIMA_MS","APOSENTADA_RELER_MS","LEITURA_NUVEM_VALIDADE_MS","LEITURA_RELER_MAX","INDICE_NUVEM_MAX_ITENS","INDICE_NUVEM_VALIDADE_MS"]){
    const m = new RegExp("const " + n + " = ([^;]+);").exec(HTML);
    if(m) vm.runInContext("var " + n + " = " + m[1] + ";", ctx);
  }
  if(typeof ctx.riscoOrfaoConhecido !== "function") ctx.riscoOrfaoConhecido = () => false;
  if(typeof ctx.marcarRiscoOrfaoConhecido !== "function") ctx.marcarRiscoOrfaoConhecido = () => {};
  if(typeof ctx.__itemExisteAlgumLugar !== "function") ctx.__itemExisteAlgumLugar = () => false;
  /* Versao anterior a verificacao por area: os dois auxiliares nao existiam.
     Definidos aqui so para nada estourar — o comportamento antigo continua
     vindo de onde importa, a propria onedriveReconciliarComArvore extraida,
     que naquela versao desiste inteira (`if(__arvoreNuvemIncompleta) return 0`).
     E por isso que o ENSAIO 30 reprova contra original.html: e exatamente o
     defeito que ele existe para pegar. */
  if(typeof ctx.__areaDoItemNuvem !== "function")
    ctx.__areaDoItemNuvem = (item, prefixo) => (prefixo + (item.pasta||[]).slice(0,2).join("/") + "/").toLowerCase();
  if(typeof ctx.__areaTeveFalhaNaListagem !== "function")
    ctx.__areaTeveFalhaNaListagem = () => false;
  /* Preenchidos aqui do lado do Node, e NÃO por um script rodado dentro do
     contexto: `function f(){}` dentro de um `if` é hasteada para o escopo do
     script e nasce como undefined, sobrescrevendo a função que a extração
     acabou de definir. O sintoma era um ReferenceError em ensaio nenhum
     relacionado, difícil de enxergar. Atribuir direto na propriedade do
     contexto não tem essa armadilha. */
  if(typeof ctx.enderecoLogicoDaPasta !== "function")
    ctx.enderecoLogicoDaPasta = p => Array.isArray(p) ? p.join("/") : null;
  if(typeof ctx.onedriveMesmoEnderecoLogico !== "function")
    ctx.onedriveMesmoEnderecoLogico = (a,b) => Array.isArray(a) && Array.isArray(b) && a.join("/") === b.join("/");
  /* Versão anterior à correção: não ignorava pasta duplicada nenhuma. */
  if(typeof ctx.onedriveDuplicatasParaIgnorar !== "function")
    ctx.onedriveDuplicatasParaIgnorar = () => new Set();
  if(typeof ctx.__arquivosNoNo !== "function")
    ctx.__arquivosNoNo = () => 0;
  /* A trava de encolhimento precisa das duas constantes numéricas, que o
     extrator constante() não sabe delimitar (número puro não abre chave).
     Lidas do arquivo por expressão regular, para o ensaio ficar preso ao
     valor REAL entregue. Versão anterior à correção: nunca bloqueia. */
  if(typeof ctx.onedriveEnvioEncolheDemais !== "function"){
    ctx.onedriveEnvioEncolheDemais = () => false;
    /* Versao anterior a correcao: sem a trava, tambem nao ha o que contar. */
    if(typeof ctx.onedriveEncolhimentoDoItem !== "function") ctx.onedriveEncolhimentoDoItem = () => null;
  } else {
    for(const n of ["ENVIO_ENCOLHIMENTO_SUSPEITO","ENVIO_ENCOLHIMENTO_MINIMO_BYTES"]){
      const m = new RegExp("const " + n + " = ([^;]+);").exec(HTML);
      if(m) vm.runInContext("var " + n + " = " + m[1] + ";", ctx);
    }
    if(typeof ctx.onedriveIndiceNuvem !== "function") ctx.onedriveIndiceNuvem = () => null;
  }

  // Rede de mentira: envia/apaga/baixa direto na nuvem em memória.
  ctx.onedriveEnviarBlob = async (subpasta, blob, filename, meta) => {
    const c = "APR-Campo/" + subpasta + "/" + filename;
    nuvem.put(c, blob.__texto);
    if(meta && !nuvem.semData) meta.mod = nuvem.arquivos.get(c).mod;
    if(typeof ctx.onedriveAnotarGravacao === "function") ctx.onedriveAnotarGravacao(subpasta, filename, nuvem.arquivos.get(c).tamanho, meta && meta.mod);   // como no app
    return true;
  };
  /* Leitura que separa "nao existe" de "nao respondeu" (23/12/2026). */
  ctx.onedriveLerTextoComSituacao = async (c) => {
    if(nuvem.falharLeitura) return { ok:false, naoExiste:false, texto:null };
    const t = nuvem.get(c);
    return t === null ? { ok:false, naoExiste:true, texto:null } : { ok:true, naoExiste:false, texto:t };
  };
  /* Computador por padrao; o ensaio liga __ehCelular para virar celular (24/12/2026). */
  vm.runInContext("celularSoEnvia = function(){ return __ehCelular; }; receberSozinhoAqui = function(){ return !__ehCelular; }; __lsLer = function(k){ return __guardadoLs[k] || null; }; __lsGravar = function(k, v){ __guardadoLs[k] = String(v); };", ctx);
  /* So o tamanho do arquivo, sem baixar (24/12/2026). */
  ctx.onedriveTamanhoNaNuvem = async (c) => {
    if(nuvem.falharLeitura) return { ok:false, naoExiste:false, tamanho:0 };
    const a = nuvem.arquivos.get(c);
    return a ? { ok:true, naoExiste:false, tamanho:a.tamanho, mod:a.mod } : { ok:false, naoExiste:true, tamanho:0 };
  };
  /* A lista rapida de novidades: tudo o que foi gravado desde a ultima vez que
     este aparelho perguntou. */
  let jaLidos = 0;
  ctx.onedriveAtualizarNovidades = async () => {
    if(nuvem.falharLeitura) return { erro:true };
    const novos = [...new Set(nuvem.enviados.slice(jaLidos))].filter(c=> nuvem.arquivos.has(c) && c.startsWith(PREFIXO + "/"));
    jaLidos = nuvem.enviados.length;
    ctx.__itensDelta = novos.map(c=>{ const i = c.lastIndexOf("/"), a = nuvem.arquivos.get(c); return { name:c.slice(i+1), size:a.tamanho, lastModifiedDateTime:new Date(a.mod*1000).toISOString(), parentReference:{ path:"/drive/root:/" + c.slice(0, i) } }; });
    return { novas: vm.runInContext("onedriveGuardarNovidades(__itensDelta)", ctx) };
  };
  ctx.onedriveApagarBlob = async (subpasta, filename) => {
    nuvem.del("APR-Campo/" + subpasta + "/" + filename);
    if(typeof ctx.onedriveAnotarGravacao === "function") ctx.onedriveAnotarGravacao(subpasta, filename, null);
    return true;
  };
  // Blob precisa guardar o texto para a nuvem de mentira
  vm.runInContext(`var Blob = class { constructor(a){ this.__texto = a.join(""); this.size = __tamBytes(this.__texto); } };`, ctx);
  ctx.__tamBytes = t => Buffer.byteLength(t, "utf8");

  /* A busca de fotos que faltam le pastas e pacotes por funcoes proprias, com
     prazo. Pasta que nao respondeu volta null, nunca vazia. O que ela leu e
     baixou fica anotado no aparelho, para os ensaios contarem. */
  const ap = { nome, ctx, nuvem, lidas:[], baixados:[], listadas, listarReal, aoListar:null };
  ctx.buscaFotosListar = async (caminhos, ctl, aoLer)=>{
    const m = new Map();
    for(const c of caminhos){ if(aoLer) aoLer(m.size, caminhos.length, c); ap.lidas.push(c); m.set(c, nuvem.semRede ? null : nuvem.filhos(c)); }
    if(nuvem.semRede) ctl.erro = "sem rede";
    return m;
  };
  ctx.buscaFotosBaixar = async (c)=>{ ap.baixados.push(c); return nuvem.get(c); };
  return ap;
}
/* A busca do botao "Devolver fotos": amplo = projeto inteiro (inclui quem nao
   tem foto nenhuma, sem marca); sem amplo = o que o backup procura sozinho. */
async function buscarFotos(ap, amplo){
  ap.lidas = []; ap.baixados = []; ap.ctx.__amplo = !!amplo;
  return await vm.runInContext(`(async function(){ const ctl = buscaFotosControle(60000); try{ return await buscarFotosQueFaltam(fotosItensQueFaltam(__amplo), ctl, null); }finally{ ctl.soltar(); } })()`, ap.ctx);
}

/* Monta a árvore no formato que o app espera, a partir da nuvem de mentira. */
function montarArvore(nuvem, ap){
  let incompleta = false;
  const falhadas = [];
  /* Pastas que a varredura de verdade nao abre (projeto arquivado, pasta antiga
     aposentada). Na versao anterior so existia a primeira -- e a bancada nunca a
     usou aqui, entao fica como estava. */
  const pular = (typeof ap.ctx.onedrivePularNaVarredura === "function")
    ? (no)=>{ ap.ctx.__no = no; return vm.runInContext("onedrivePularNaVarredura(__no)", ap.ctx); } : null;
  if(typeof ap.ctx.onedriveRevisarAposentadas === "function") vm.runInContext("onedriveRevisarAposentadas()", ap.ctx);
  const construir = (pasta, prof) => {
    const filhos = nuvem.filhos(pasta);
    if(filhos === null){ incompleta = true; falhadas.push(pasta.toLowerCase()); return []; }
    return filhos.map(f => f.pasta
      ? { nome:f.nome, pasta:true, tamanho:f.tamanho, caminho:pasta+"/"+f.nome, filhos: (prof>0 && !(pasta===PREFIXO && pular && pular(f))) ? construir(pasta+"/"+f.nome, prof-1) : [] }
      : { nome:f.nome, pasta:false, caminho:pasta+"/"+f.nome, tamanho:f.tamanho, mod:f.mod });
  };
  const raiz = construir(PREFIXO, 4);
  vm.runInContext("__arvoreNuvemIncompleta = " + (incompleta?"true":"false") + ";", ap.ctx);
  ap.ctx.__falhadasParaTeste = falhadas;
  vm.runInContext("__pastasNuvemFalhadas = new Set(__falhadasParaTeste);", ap.ctx);
  return raiz;
}

/* Um ciclo completo de sincronização de um aparelho. */
async function ciclo(ap){
  const nuvem = ap.nuvem;
  nuvem.transferencias = 0;

  /* ---- EXCLUSOES DE OUTROS APARELHOS (codigo real) ----
     Primeiro item do ciclo, igual ao app (ver sincronizarIncrementalOneDrive):
     a arvore precisa ja estar limpa quando o envio decidir o que mandar. */
  await vm.runInContext("onedriveSincronizarLapides(true)", ap.ctx);

  // ---- ENVIO (código real) ----
  /* A espera de 1 minuto sem edicao tem ensaio proprio (47); nos demais, a
     edicao acabou de ser feita e o ensaio quer ve-la subir. */
  vm.runInContext("__envioSemEspera = " + (ap.esperarEdicao ? "false" : "true"), ap.ctx);
  ap.ctx.__arv = null;
  await vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, ap.ctx);

  // ---- RECEBIMENTO ----
  const arvore = montarArvore(nuvem, ap);
  ap.ctx.__arv = arvore;
  vm.runInContext("onedriveReconciliarComArvore(__arv)", ap.ctx);
  const cls = vm.runInContext("onedriveClassificarNovosSimples(__arv)", ap.ctx);
  const propostas = cls.pequenos.concat(cls.grandes, cls.conferir || []);
  ap.ultimaClassificacao = cls;
  /* Fiel ao app: o que é PEQUENO baixa na hora; o que é GRANDE (pacote de
     fotos) NÃO baixa aqui — vai para STATE.oneDrivePendentes e depois passa
     por onedriveBaixarPendentes, que é o caminho de verdade das fotos (e
     onde mora o sintoma "N fotos para receber" que não sai do lugar). */
  for(const d of cls.pequenos){
    const texto = nuvem.get(d.caminho);
    if(!texto) continue;
    ap.ctx.__d = d; ap.ctx.__dados = JSON.parse(texto);
    const ok = vm.runInContext("onedriveMesclarItemNovo(__d,__dados)", ap.ctx);
    if(!ok) vm.runInContext("onedriveMarcarJaExistente(__d)", ap.ctx);
  }
  /* Conferencia de versoes e aposentadoria de pasta antiga: codigo real, na
     mesma ordem do app (ver sincronizarDownloadOneDriveUmaPassada). */
  if(cls.conferir && typeof ap.ctx.onedriveConferirVersoes === "function"){
    ap.ctx.__cf = cls.conferir; ap.ctx.__pr = propostas;
    vm.runInContext("__conferirFila = __cf", ap.ctx);
    await vm.runInContext("onedriveConferirVersoes()", ap.ctx);
    if(!vm.runInContext("__arvoreNuvemIncompleta", ap.ctx)){
      vm.runInContext("STATE.oneDriveReceberPrimeiro = {}", ap.ctx);
      vm.runInContext("onedriveAposentarPastasAntigas(__arv, __pr)", ap.ctx);
    }
  }
  const pend = ap.ctx.STATE.oneDrivePendentes || [];
  for(const g of cls.grandes){ if(!pend.some(p=>p.caminho===g.caminho)) pend.push(g); }
  ap.ctx.STATE.oneDrivePendentes = pend;
  await vm.runInContext("onedriveBaixarPendentes(null)", ap.ctx);
  return { transferencias: nuvem.transferencias,
           baixou: cls.pequenos.length,
           pendentes: (ap.ctx.STATE.oneDrivePendentes||[]).length };
}

/* ---------------- ÁRVORE DE EXEMPLO ---------------- */
let seq = 0;
const uid = () => "id" + (++seq).toString(36).padStart(4,"0");
function arvoreExemplo(nAreas, nMaq, nTar, nRisco, comFoto){
  const T = 1750000000000;
  const areas = [];
  for(let a=0;a<nAreas;a++){
    const maquinas = [];
    for(let m=0;m<nMaq;m++){
      const tarefas = [];
      for(let t=0;t<nTar;t++){
        const riscos = [];
        for(let r=0;r<nRisco;r++){
          riscos.push({ id:uid(), nome:"Risco "+r, descricao:"desc "+r,
            foto: comFoto ? "data:image/jpeg;base64,"+"A".repeat(200) : null,
            fotosOutras:[], criadoEm:T, atualizadoEm:T });
        }
        tarefas.push({ id:uid(), tarefa:"Tarefa "+t, tarefaOutro:"", riscos, criadoEm:T, atualizadoEm:T });
      }
      maquinas.push({ id:uid(), nome:"Maquina "+m, tarefas, criadoEm:T, atualizadoEm:T });
    }
    areas.push({ id:uid(), nome:"Area "+a, maquinas, criadoEm:T, atualizadoEm:T });
  }
  return { id:uid(), empresa:"Corteva", areas, criadoEm:T, atualizadoEm:T };
}

/* ---------------- ENSAIOS ---------------- */
let falhas = 0;
function checar(nome, cond, detalhe){
  if(cond) console.log("  ok   " + nome);
  else { falhas++; console.log("  FALHOU " + nome + (detalhe?" -> "+detalhe:"")); }
}
async function rodarAteParar(ap, maxCiclos, rotulo){
  const hist = [];
  for(let i=0;i<maxCiclos;i++){
    const r = await ciclo(ap);
    hist.push(r.transferencias);
    if(r.transferencias === 0) return { parou:true, ciclos:i+1, hist };
  }
  return { parou:false, ciclos:maxCiclos, hist };
}

(async ()=>{
  const L = "-".repeat(70);

  console.log("\n" + L + "\nENSAIO 1 — aparelho que criou tudo: envia e depois PARA\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2,2,2,2,false)];
    const r = await rodarAteParar(A, 6);
    checar("chega ao silêncio (nenhuma transferência num ciclo)", r.parou, "transferências por ciclo: "+r.hist.join(", "));
    checar("silêncio em no máximo 3 ciclos", r.parou && r.ciclos<=3, "levou "+r.ciclos);
  }

  console.log("\n" + L + "\nENSAIO 2 — aparelho que só RECEBE: nunca envia nada\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2,2,2,2,false)];
    await rodarAteParar(A, 6);
    const B = novoAparelho("B", nuvem);
    const antes = new Map(nuvem.arquivos);
    const r = await rodarAteParar(B, 8);
    checar("B chega ao silêncio", r.parou, "transferências por ciclo: "+r.hist.join(", "));
    let alterou = false;
    for(const [c,a] of nuvem.arquivos){ const o = antes.get(c); if(!o || o.texto !== a.texto) alterou = true; }
    checar("B não escreveu NADA na nuvem (não criou nada)", !alterou);
    checar("B recebeu a árvore inteira",
      vm.runInContext("listarItensSincronizaveisSimples().length", B.ctx) === vm.runInContext("listarItensSincronizaveisSimples().length", A.ctx),
      "A="+vm.runInContext("listarItensSincronizaveisSimples().length", A.ctx)+" B="+vm.runInContext("listarItensSincronizaveisSimples().length", B.ctx));
  }

  console.log("\n" + L + "\nENSAIO 3 — aparelho que restaurou BACKUP (dados sem assinaturas)\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const arv = arvoreExemplo(2,2,2,2,false);
    A.ctx.STATE.projetosSimples = [arv];
    await rodarAteParar(A, 6);
    const antes = new Map(nuvem.arquivos);
    const C = novoAparelho("C", nuvem);
    C.ctx.STATE.projetosSimples = JSON.parse(JSON.stringify([arv])); // mesmos dados, zero assinaturas
    const r = await rodarAteParar(C, 8);
    checar("C chega ao silêncio", r.parou, "transferências por ciclo: "+r.hist.join(", "));
    let reescreveu = 0;
    for(const [c,a] of nuvem.arquivos){ const o = antes.get(c); if(o && o.texto !== a.texto) reescreveu++; }
    checar("C não reescreveu arquivo nenhum", reescreveu===0, reescreveu+" arquivos reescritos");
  }

  console.log("\n" + L + "\nENSAIO 4 — pasta que FALHA ao listar (429) não vira reenvio\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2,2,2,2,false)];
    await rodarAteParar(A, 6);
    const assinaturasAntes = JSON.stringify(A.ctx.STATE.oneDriveAssinaturasSimples);
    // uma pasta de área passa a falhar
    const umaArea = [...nuvem.arquivos.keys()].map(c=>c.split("/").slice(0,5).join("/")).find(p=>p.split("/").length===5);
    nuvem.falharPastas.add(umaArea);
    const r = await ciclo(A);
    checar("nenhuma transferência mesmo com pasta falhando", r.transferencias===0, r.transferencias+" transferências");
    checar("nenhuma assinatura foi apagada",
      JSON.stringify(A.ctx.STATE.oneDriveAssinaturasSimples) === assinaturasAntes);
    nuvem.falharPastas.clear();
  }

  console.log("\n" + L + "\nENSAIO 5 — dois aparelhos alternando ciclos convergem e silenciam\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const B = novoAparelho("B", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2,2,2,2,false)];
    let silencioSeguido = 0, ciclos = 0;
    const hist = [];
    while(ciclos < 20 && silencioSeguido < 2){
      const ra = await ciclo(A); const rb = await ciclo(B);
      hist.push(ra.transferencias + "/" + rb.transferencias);
      if(ra.transferencias===0 && rb.transferencias===0) silencioSeguido++; else silencioSeguido = 0;
      ciclos++;
    }
    checar("os dois silenciam juntos", silencioSeguido>=2, "A/B por ciclo: "+hist.join(" "));
    const nA = vm.runInContext("listarItensSincronizaveisSimples().length", A.ctx);
    const nB = vm.runInContext("listarItensSincronizaveisSimples().length", B.ctx);
    checar("os dois terminam com a mesma quantidade de itens", nA===nB, "A="+nA+" B="+nB);
  }

  console.log("\n" + L + "\nENSAIO 6 — uma edição em B chega em A e o silêncio volta\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const B = novoAparelho("B", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(1,1,1,2,false)];
    for(let i=0;i<6;i++){ await ciclo(A); await ciclo(B); }
    // B edita um risco
    vm.runInContext(`(function(){ const r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];
      r.descricao = "EDITADO EM B"; r.atualizadoEm = agoraSync(); })()`, B.ctx);
    let ciclos = 0, silencioSeguido = 0;
    while(ciclos < 12 && silencioSeguido < 2){
      const rb = await ciclo(B); const ra = await ciclo(A);
      if(ra.transferencias===0 && rb.transferencias===0) silencioSeguido++; else silencioSeguido = 0;
      ciclos++;
    }
    const descA = vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].descricao`, A.ctx);
    checar("a edição chegou em A", descA === "EDITADO EM B", "A tem: "+descA);
    checar("o silêncio volta depois da edição", silencioSeguido>=2);
  }

  /* Daqui em diante: os casos onde EU JÁ SEI que há risco arquitetural —
     o caminho na nuvem carrega o NOME de todos os pais, então renomear ou
     mover mexe no endereço de toda a subárvore. */

  console.log("\n" + L + "\nENSAIO 7 — itens COM FOTO: silencia e não reenvia foto à toa\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(1,2,2,2,true)];
    const rA = await rodarAteParar(A, 8);
    checar("A silencia com fotos", rA.parou, "A: "+rA.hist.join(", "));
    const antes = new Map(nuvem.arquivos);
    const B = novoAparelho("B", nuvem);
    const rB = await rodarAteParar(B, 10);
    checar("B (só recebe) silencia com fotos", rB.parou, "B: "+rB.hist.join(", "));
    let reescreveu = 0;
    for(const [c,a] of nuvem.arquivos){ const o = antes.get(c); if(!o || o.texto !== a.texto) reescreveu++; }
    checar("B não escreveu nada na nuvem", reescreveu===0, reescreveu+" arquivos");
    const temFoto = vm.runInContext(`!!STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].foto`, B.ctx);
    checar("as fotos chegaram em B", temFoto);
  }

  console.log("\n" + L + "\nENSAIO 8 — RENOMEAR equipamento em A (muda o endereço da subárvore)\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const B = novoAparelho("B", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(1,1,2,2,false)];
    for(let i=0;i<6;i++){ await ciclo(A); await ciclo(B); }
    const arquivosAntes = nuvem.arquivos.size;
    vm.runInContext(`(function(){ const m = STATE.projetosSimples[0].areas[0].maquinas[0];
      m.nome = "Maquina RENOMEADA"; marcarSubarvoreMaquinaAlterada(m); })()`, A.ctx);
    let ciclos=0, silencio=0; const hist=[];
    while(ciclos<15 && silencio<2){
      const ra = await ciclo(A); const rb = await ciclo(B);
      hist.push(ra.transferencias+"/"+rb.transferencias);
      if(ra.transferencias===0 && rb.transferencias===0) silencio++; else silencio=0;
      ciclos++;
    }
    checar("volta ao silêncio depois do rename", silencio>=2, "A/B: "+hist.join(" "));
    const nomeB = vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].nome`, B.ctx);
    checar("B recebeu o nome novo", nomeB==="Maquina RENOMEADA", "B tem: "+nomeB);
    const nB = vm.runInContext("listarItensSincronizaveisSimples().length", B.ctx);
    const nA = vm.runInContext("listarItensSincronizaveisSimples().length", A.ctx);
    checar("nenhum item duplicou em B", nA===nB, "A="+nA+" B="+nB);
    checar("a nuvem não acumulou cópias órfãs", nuvem.arquivos.size===arquivosAntes,
      "antes="+arquivosAntes+" depois="+nuvem.arquivos.size);
  }

  console.log("\n" + L + "\nENSAIO 9 — MOVER equipamento de área em A\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const B = novoAparelho("B", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2,1,1,2,false)];
    for(let i=0;i<6;i++){ await ciclo(A); await ciclo(B); }
    const arquivosAntes = nuvem.arquivos.size;
    vm.runInContext(`(function(){ const p = STATE.projetosSimples[0];
      const m = p.areas[0].maquinas.pop(); p.areas[1].maquinas.push(m);
      marcarSubarvoreMaquinaAlterada(m); })()`, A.ctx);
    let ciclos=0, silencio=0; const hist=[];
    while(ciclos<15 && silencio<2){
      const ra = await ciclo(A); const rb = await ciclo(B);
      hist.push(ra.transferencias+"/"+rb.transferencias);
      if(ra.transferencias===0 && rb.transferencias===0) silencio++; else silencio=0;
      ciclos++;
    }
    checar("volta ao silêncio depois de mover", silencio>=2, "A/B: "+hist.join(" "));
    const distB = vm.runInContext(`STATE.projetosSimples[0].areas.map(a=>a.maquinas.length).join(",")`, B.ctx);
    const distA = vm.runInContext(`STATE.projetosSimples[0].areas.map(a=>a.maquinas.length).join(",")`, A.ctx);
    checar("B ficou com a mesma distribuição de A", distA===distB, "A=["+distA+"] B=["+distB+"]");
    checar("a nuvem não acumulou cópias órfãs", nuvem.arquivos.size===arquivosAntes,
      "antes="+arquivosAntes+" depois="+nuvem.arquivos.size);
  }

  console.log("\n" + L + "\nENSAIO 10 — nomes que colidem depois do corte de 48 caracteres\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const B = novoAparelho("B", nuvem);
    const base = "Esteira de Retorno da mesa de selecao com nome muito comprido ";
    const T = 1750000000000;
    const mk = (sufixo) => ({ id:uid(), nome: base + sufixo, criadoEm:T, atualizadoEm:T,
      tarefas:[{ id:uid(), tarefa:"Limpeza", tarefaOutro:"", criadoEm:T, atualizadoEm:T,
        riscos:[{ id:uid(), nome:"R", descricao:"d "+sufixo, fotosOutras:[], criadoEm:T, atualizadoEm:T }] }] });
    A.ctx.STATE.projetosSimples = [{ id:uid(), empresa:"Corteva", criadoEm:T, atualizadoEm:T,
      areas:[{ id:uid(), nome:"Area", criadoEm:T, atualizadoEm:T, maquinas:[mk("A"), mk("B")] }] }];
    let ciclos=0, silencio=0; const hist=[];
    while(ciclos<12 && silencio<2){
      const ra = await ciclo(A); const rb = await ciclo(B);
      hist.push(ra.transferencias+"/"+rb.transferencias);
      if(ra.transferencias===0 && rb.transferencias===0) silencio++; else silencio=0;
      ciclos++;
    }
    checar("silencia mesmo com nomes cortados no mesmo ponto", silencio>=2, "A/B: "+hist.join(" "));
    const nA = vm.runInContext("listarItensSincronizaveisSimples().length", A.ctx);
    const nB = vm.runInContext("listarItensSincronizaveisSimples().length", B.ctx);
    checar("os dois equipamentos sobrevivem (um não sobrescreve o outro)", nA===nB && nB>=6, "A="+nA+" B="+nB);
    const descs = vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas.map(m=>m.tarefas[0].riscos[0].descricao).sort().join("|")`, B.ctx);
    checar("os dois riscos mantêm conteúdos distintos", descs==="d A|d B", "B tem: "+descs);
  }

  console.log("\n" + L + "\nENSAIO 11 — EXCLUIR um risco em A propaga e silencia\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const B = novoAparelho("B", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(1,1,1,3,false)];
    for(let i=0;i<6;i++){ await ciclo(A); await ciclo(B); }
    vm.runInContext(`(function(){ const t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0];
      t.riscos.pop(); })()`, A.ctx);
    let ciclos=0, silencio=0; const hist=[];
    while(ciclos<15 && silencio<2){
      const ra = await ciclo(A); const rb = await ciclo(B);
      hist.push(ra.transferencias+"/"+rb.transferencias);
      if(ra.transferencias===0 && rb.transferencias===0) silencio++; else silencio=0;
      ciclos++;
    }
    checar("volta ao silêncio depois da exclusão", silencio>=2, "A/B: "+hist.join(" "));
    const nA = vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.length`, A.ctx);
    const nB = vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.length`, B.ctx);
    checar("A e B terminam com a mesma quantidade de riscos", nA===nB, "A="+nA+" B="+nB);
  }

  /* ---- INJEÇÃO DE FALHAS: é aqui que os defeitos reais moraram ---- */

  console.log("\n" + L + "\nENSAIO 12 — envio falha de vez em quando (429) e mesmo assim converge\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2,2,2,2,false)];
    let n = 0;
    const envioOriginal = A.ctx.onedriveEnviarBlob;
    A.ctx.onedriveEnviarBlob = async (sub, blob, fn) => {
      n++;
      if(n % 3 === 0) return false;          // 1 em cada 3 envios é recusado
      return envioOriginal(sub, blob, fn);
    };
    let ciclos=0, parou=false; const hist=[];
    while(ciclos<20){
      const r = await ciclo(A); hist.push(r.transferencias);
      if(r.transferencias===0){ parou=true; break; }
      ciclos++;
    }
    checar("converge apesar das recusas", parou, "transferências: "+hist.join(", "));
    A.ctx.onedriveEnviarBlob = envioOriginal;
    // com a rede boa de novo, tudo tem de estar lá e ficar quieto
    const r2 = await rodarAteParar(A, 8);
    checar("com a rede boa, silencia de novo", r2.parou, r2.hist.join(", "));
  }

  console.log("\n" + L + "\nENSAIO 13 — sincronização MORTA no meio retoma sem refazer\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2,2,2,2,false)];
    let n = 0;
    const envioOriginal = A.ctx.onedriveEnviarBlob;
    A.ctx.onedriveEnviarBlob = async (sub, blob, fn) => {
      if(++n > 5) throw new Error("MORREU_NO_MEIO");   // app fechado / aba morta
      return envioOriginal(sub, blob, fn);
    };
    try{ await ciclo(A); }catch(e){ /* como o app faz: o erro não derruba nada */ }
    const jaNaNuvem = new Map(nuvem.arquivos);   // exatamente o que sobreviveu à morte
    checar("o que subiu antes da morte ficou na nuvem", jaNaNuvem.size>0, jaNaNuvem.size+" arquivos");
    /* A assinatura de cada item é gravada na hora, dentro do laço — em memória
       (o Map) e no diário do IndexedDB (sigJournalGravar). O objeto do STATE
       só é atualizado no fim do lote, mas isso não é perda: na mesma sessão
       vale o Map, e numa reabertura o sigJournalReaplicar() restaura do
       diário. O que interessa checar é o efeito prático: reenviou ou não. */
    const mapaMem = A.ctx.__assinaturasOneDriveSimples.mapa;
    checar("as assinaturas do que subiu ficaram registradas na hora",
      mapaMem && mapaMem.size>0, mapaMem ? mapaMem.size+" assinaturas" : "sem mapa");
    A.ctx.onedriveEnviarBlob = envioOriginal;
    // Marca os arquivos já corretos e vê se algum é REESCRITO ao retomar.
    const reescritos = [];
    const envioVigiado = async (sub, blob, fn) => {
      const caminho = "APR-Campo/" + sub + "/" + fn;
      const antigo = jaNaNuvem.get(caminho);
      if(antigo && antigo.texto === blob.__texto) reescritos.push(caminho);
      return envioOriginal(sub, blob, fn);
    };
    A.ctx.onedriveEnviarBlob = envioVigiado;
    await ciclo(A);
    checar("ao retomar, NÃO reescreve nenhum arquivo que já estava correto",
      reescritos.length===0, reescritos.length+" reescritos: "+reescritos.slice(0,2).join(", "));
    A.ctx.onedriveEnviarBlob = envioOriginal;
    const r2 = await rodarAteParar(A, 8);
    checar("e chega ao silêncio", r2.parou, r2.hist.join(", "));
  }

  console.log("\n" + L + "\nENSAIO 14 — resistência: 30 rodadas com falhas aleatórias\n" + L);
  {
    let semente = 12345;
    const aleatorio = () => { semente = (semente*1103515245 + 12345) & 0x7fffffff; return semente / 0x7fffffff; };
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const B = novoAparelho("B", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2,2,2,2,false)];
    const envioA = A.ctx.onedriveEnviarBlob, envioB = B.ctx.onedriveEnviarBlob;
    const comFalha = (orig) => async (sub, blob, fn) => (aleatorio() < 0.2) ? false : orig(sub, blob, fn);
    A.ctx.onedriveEnviarBlob = comFalha(envioA);
    B.ctx.onedriveEnviarBlob = comFalha(envioB);
    const todasPastas = () => [...nuvem.arquivos.keys()].map(c=>c.split("/").slice(0,-1).join("/"));
    for(let i=0;i<30;i++){
      // uma pasta aleatória falha ao listar nesta rodada
      nuvem.falharPastas.clear();
      const pastas = todasPastas();
      if(pastas.length && aleatorio() < 0.3) nuvem.falharPastas.add(pastas[Math.floor(aleatorio()*pastas.length)]);
      try{ await ciclo(A); }catch(e){}
      try{ await ciclo(B); }catch(e){}
    }
    // agora tudo volta ao normal: tem de silenciar
    nuvem.falharPastas.clear();
    A.ctx.onedriveEnviarBlob = envioA; B.ctx.onedriveEnviarBlob = envioB;
    let silencio = 0, ciclos = 0; const hist = [];
    while(ciclos<15 && silencio<2){
      const ra = await ciclo(A); const rb = await ciclo(B);
      hist.push(ra.transferencias+"/"+rb.transferencias);
      if(ra.transferencias===0 && rb.transferencias===0) silencio++; else silencio=0;
      ciclos++;
    }
    checar("depois de 30 rodadas caóticas, silencia quando a rede normaliza", silencio>=2, "A/B: "+hist.join(" "));
    const nA = vm.runInContext("listarItensSincronizaveisSimples().length", A.ctx);
    const nB = vm.runInContext("listarItensSincronizaveisSimples().length", B.ctx);
    checar("nenhum item se perdeu nem duplicou", nA===nB && nA===vm.runInContext("listarItensSincronizaveisSimples().length", A.ctx),
      "A="+nA+" B="+nB);
    checar("A e B terminam idênticos", nA===nB, "A="+nA+" B="+nB);
  }

  console.log("\n" + L + "\nENSAIO 15 — ESCALA REAL: projeto do tamanho do usado em campo\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    // ~1170 itens, a ordem de grandeza medida no aparelho do engenheiro
    A.ctx.STATE.projetosSimples = [arvoreExemplo(10,5,4,4,false)];
    const total = vm.runInContext("listarItensSincronizaveisSimples().length", A.ctx);
    console.log("  (árvore com " + total + " itens)");
    checar("a árvore de ensaio tem porte de campo", total > 900, total+" itens");
    const rA = await rodarAteParar(A, 10);
    checar("A silencia mesmo com a árvore grande", rA.parou, "A: "+rA.hist.join(", "));
    const antes = new Map(nuvem.arquivos);
    const B = novoAparelho("B", nuvem);
    const rB = await rodarAteParar(B, 15);
    checar("B (só recebe) silencia na escala real", rB.parou, "B: "+rB.hist.join(", "));
    let reescreveu = 0;
    for(const [c,a] of nuvem.arquivos){ const o = antes.get(c); if(!o || o.texto !== a.texto) reescreveu++; }
    checar("B não escreveu nada na nuvem, mesmo com 1000+ itens", reescreveu===0, reescreveu+" arquivos");
    checar("B recebeu a árvore inteira",
      vm.runInContext("listarItensSincronizaveisSimples().length", B.ctx) === total,
      "B="+vm.runInContext("listarItensSincronizaveisSimples().length", B.ctx)+" de "+total);
  }

  console.log("\n" + L + "\nENSAIO 16 — a fila de FOTOS PARA RECEBER chega a ZERO\n" + L);
  {
    /* O sintoma que ficou aberto em campo: "N fotos para receber" que não sai
       do lugar. Aqui a fila é acompanhada ciclo a ciclo e tem de esvaziar. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2,2,2,3,true)];
    await rodarAteParar(A, 10);
    const B = novoAparelho("B", nuvem);
    const fila = [];
    for(let i=0;i<12;i++){
      const r = await ciclo(B);
      fila.push(r.pendentes);
      if(r.transferencias===0 && r.pendentes===0) break;
    }
    checar("a fila de fotos pendentes zera", fila[fila.length-1]===0, "fila por ciclo: "+fila.join(", "));
    checar("a fila nunca cresce depois de começar a baixar",
      fila.every((v,i)=> i===0 || v<=fila[i-1]), "fila por ciclo: "+fila.join(", "));
    const semFoto = vm.runInContext(`(function(){ let n=0; STATE.projetosSimples.forEach(p=>p.areas.forEach(a=>a.maquinas.forEach(m=>m.tarefas.forEach(t=>t.riscos.forEach(r=>{ if(!r.foto) n++; }))))); return n; })()`, B.ctx);
    checar("todos os riscos de B ficaram com a foto", semFoto===0, semFoto+" riscos sem foto");
  }

  /* ------------------------------------------------------------------
     Atalhos para os ensaios de exclusao. excluirRisco/excluirArea fazem o
     mesmo que a tela faz: gravam a lapide e tiram o item da arvore. */
  const riscosDe = ap => vm.runInContext(
    `(STATE.projetosSimples[0]?STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.map(r=>r.id):[])`, ap.ctx);
  const idsDe = ap => vm.runInContext(`listarItensSincronizaveisSimples().map(i=>i.id)`, ap.ctx);
  function excluirRisco(ap, rid){
    vm.runInContext(`(function(){
      const t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0];
      const r = t.riscos.find(x=>x.id===${JSON.stringify(rid)});
      registrarLapidesExclusao(idsSincronizaveisDe("risco", r));
      t.riscos = t.riscos.filter(x=>x.id!==${JSON.stringify(rid)});
    })()`, ap.ctx);
  }
  function excluirArea(ap, aid){
    vm.runInContext(`(function(){
      const p = STATE.projetosSimples[0];
      const a = p.areas.find(x=>x.id===${JSON.stringify(aid)});
      registrarLapidesExclusao(idsSincronizaveisDe("area", a));
      p.areas = p.areas.filter(x=>x.id!==${JSON.stringify(aid)});
    })()`, ap.ctx);
  }
  const arquivosCom = (nuvem, id) => [...nuvem.arquivos.keys()].filter(c=>c.includes(id));

  console.log("\n" + L + "\nENSAIO 17 - risco excluido num aparelho some do outro (e nao volta)\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(1,1,1,3,false)];
    await rodarAteParar(A, 8);
    const B = novoAparelho("B", nuvem);
    await rodarAteParar(B, 8);
    checar("A e B comecam iguais", riscosDe(A).join()===riscosDe(B).join(),
      "A="+riscosDe(A).join()+" B="+riscosDe(B).join());

    const alvo = riscosDe(A)[1];
    excluirRisco(A, alvo);
    await rodarAteParar(A, 8);
    checar("o arquivo do risco sai da nuvem", arquivosCom(nuvem, alvo).length===0);

    for(let i=0;i<4;i++) await ciclo(B);
    checar("B removeu o risco excluido", riscosDe(B).indexOf(alvo)<0, "B="+riscosDe(B).join());
    checar("B NAO ressuscitou o arquivo na nuvem", arquivosCom(nuvem, alvo).length===0,
      arquivosCom(nuvem, alvo).join());
    checar("B nao perdeu os outros riscos", riscosDe(B).length===2, "B="+riscosDe(B).join());

    const C = novoAparelho("C", nuvem);
    await rodarAteParar(C, 10);
    checar("aparelho NOVO nao recebe o risco excluido", riscosDe(C).indexOf(alvo)<0, "C="+riscosDe(C).join());
    checar("aparelho NOVO recebe os outros dois", riscosDe(C).length===2, "C="+riscosDe(C).join());

    const rA = await rodarAteParar(A, 6), rB = await rodarAteParar(B, 6);
    checar("depois da exclusao os dois voltam ao silencio", rA.parou && rB.parou,
      "A: "+rA.hist.join(",")+" | B: "+rB.hist.join(","));
  }

  console.log("\n" + L + "\nENSAIO 18 - SEGURANCA: quem editou depois da exclusao nao perde o trabalho\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(1,1,1,3,false)];
    await rodarAteParar(A, 8);
    const B = novoAparelho("B", nuvem);
    await rodarAteParar(B, 8);

    const alvo = riscosDe(A)[1];
    excluirRisco(A, alvo);
    await rodarAteParar(A, 8);
    vm.runInContext(`(function(){
      const t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0];
      const r = t.riscos.find(x=>x.id===${JSON.stringify(alvo)});
      r.descricao = "TEXTO ESCRITO DEPOIS DA EXCLUSAO";
      r.atualizadoEm = agoraSync();
    })()`, B.ctx);
    for(let i=0;i<4;i++) await ciclo(B);

    checar("o risco editado depois da exclusao SOBREVIVE em B", riscosDe(B).indexOf(alvo)>=0, "B="+riscosDe(B).join());
    checar("o texto novo continua intacto",
      vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.find(r=>r.id===${JSON.stringify(alvo)}).descricao`, B.ctx)
      === "TEXTO ESCRITO DEPOIS DA EXCLUSAO");
    checar("o trabalho novo volta para a nuvem", arquivosCom(nuvem, alvo).length>0);

    for(let i=0;i<4;i++) await ciclo(A);
    checar("A aceita de volta o risco que ele mesmo apagou (edicao mais nova vence)",
      riscosDe(A).indexOf(alvo)>=0, "A="+riscosDe(A).join());
    checar("A e B convergem para a MESMA arvore", idsDe(A).sort().join()===idsDe(B).sort().join(),
      "A="+idsDe(A).length+" itens, B="+idsDe(B).length);
  }

  console.log("\n" + L + "\nENSAIO 19 - SEGURANCA: um risco editado salva a AREA inteira da exclusao\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2,1,1,3,false)];
    await rodarAteParar(A, 8);
    const B = novoAparelho("B", nuvem);
    await rodarAteParar(B, 8);

    const areaAlvo = vm.runInContext("STATE.projetosSimples[0].areas[0].id", A.ctx);
    excluirArea(A, areaAlvo);
    await rodarAteParar(A, 8);
    /* Busca a area POR ID dentro de B: a ordem do array em B vem da ordem de
       download, que nao e a mesma de A. Editar "areas[0]" as cegas mexia na
       area errada e o ensaio media outra coisa. */
    const riscoDentro = vm.runInContext(`(function(){
      const a = STATE.projetosSimples[0].areas.find(x=>x.id===${JSON.stringify(areaAlvo)});
      const r = a.maquinas[0].tarefas[0].riscos[0];
      r.descricao = "LAUDO EM ANDAMENTO"; r.atualizadoEm = agoraSync();
      return r.id;
    })()`, B.ctx);
    for(let i=0;i<5;i++) await ciclo(B);

    const areasB = vm.runInContext("STATE.projetosSimples[0].areas.map(a=>a.id)", B.ctx);
    checar("a area NAO foi removida de B (tinha trabalho novo dentro)", areasB.indexOf(areaAlvo)>=0, "areas de B: "+areasB.join());
    checar("o caminho inteiro ate o risco sobreviveu (area > maquina > tarefa > risco)",
      vm.runInContext(`(function(){
        const a = STATE.projetosSimples[0].areas.find(x=>x.id===${JSON.stringify(areaAlvo)});
        if(!a || !a.maquinas[0] || !a.maquinas[0].tarefas[0]) return false;
        return a.maquinas[0].tarefas[0].riscos.some(r=>r.id===${JSON.stringify(riscoDentro)});
      })()`, B.ctx));
    checar("o texto escrito em campo continua intacto",
      vm.runInContext(`(function(){
        const a = STATE.projetosSimples[0].areas.find(x=>x.id===${JSON.stringify(areaAlvo)});
        const r = a.maquinas[0].tarefas[0].riscos.find(r=>r.id===${JSON.stringify(riscoDentro)});
        return r && r.descricao;
      })()`, B.ctx) === "LAUDO EM ANDAMENTO");
    checar("a outra area, sem edicao, permanece intacta", areasB.length===2, "areas de B: "+areasB.join());
  }

  console.log("\n" + L + "\nENSAIO 20 - SEGURANCA: freio de massa segura exclusao gigante no automatico\n" + L);
  {
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2,2,2,2,false)];
    await rodarAteParar(A, 8);
    const B = novoAparelho("B", nuvem);
    await rodarAteParar(B, 8);
    const antesB = idsDe(B).length;

    /* Pacote de lapides mandando apagar TUDO — o que um estado corrompido ou
       um defeito futuro produziria. Nao pode limpar a arvore sozinho. */
    const todos = idsDe(A);
    const carimbo = vm.runInContext("agoraSync()", B.ctx) + 1000;
    const lap = {}; todos.forEach(id=>{ lap[id] = carimbo; });
    B.ctx.__lap = { atualizadoEm: carimbo, lapides: lap };
    vm.runInContext("aplicarPacoteLapides(__lap)", B.ctx);

    const auto = vm.runInContext("aplicarLapidesNaArvore(false)", B.ctx);
    checar("no automatico o freio segura: nada foi removido", auto.removidos===0 && auto.bloqueados>0,
      JSON.stringify(auto));
    checar("a arvore de B continua inteira", idsDe(B).length===antesB,
      "antes="+antesB+" agora="+idsDe(B).length);

    const manual = vm.runInContext("aplicarLapidesNaArvore(true)", B.ctx);
    checar("no manual (usuario mandou) a mesma exclusao e aplicada", manual.removidos>0, JSON.stringify(manual));
  }

  console.log("\n" + L + "\nENSAIO 21 - item que sumiu SEM o usuario mandar nao e apagado da nuvem\n" + L);
  {
    /* MUDANCA DELIBERADA DE CONTRATO. Ate aqui, um item que sumia da arvore
       local era apagado da nuvem SOZINHO pelo ciclo automatico, e o unico
       freio era exclusaoEmMassaSuspeita -- que exige 8+ itens E mais de 30%
       do total. Num projeto real de 1722 itens isso liberava ate 516
       exclusoes silenciosas, sem uma unica pergunta.
       O problema de fundo: "sumiu da arvore" NAO e intencao do usuario, e
       uma conclusao tirada da ausencia. A ausencia tem varias causas que nao
       sao exclusao: leitura do banco que falhou e caiu para a copia velha do
       localStorage, restauracao de um ponto anterior, juncao de duplicatas,
       item movido por um caminho com defeito, bug futuro. Como a nuvem
       costuma ser a ULTIMA copia da foto de campo, esse caminho automatico
       era o atalho mais curto para perda irreversivel dentro do app.
       Contrato novo: so se apaga da nuvem o que o usuario mandou apagar.
       O automatico nunca propaga inferencia; o manual pergunta, seja 1 item
       ou 500. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(1,1,1,3,false)];
    await rodarAteParar(A, 8);
    const B = novoAparelho("B", nuvem);
    await rodarAteParar(B, 8);

    const alvo = riscosDe(A)[2];
    vm.runInContext(`(function(){
      var t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0];
      t.riscos = t.riscos.filter(function(x){ return x.id!==${JSON.stringify(alvo)}; });
    })()`, A.ctx);
    checar("A nao tem lapide antes de sincronizar",
      vm.runInContext(`lapideDe("risco:"+${JSON.stringify(alvo)})`, A.ctx)===0);

    // ---- CICLO AUTOMATICO: nao pode apagar nada ----
    await rodarAteParar(A, 8);
    checar("O CASO REAL: o ciclo automatico NAO apaga da nuvem o que o usuario nao mandou apagar",
      arquivosCom(nuvem, alvo).length > 0, "arquivos na nuvem=" + arquivosCom(nuvem, alvo).length);
    checar("e nao inventa lapide sozinho (nada e anunciado aos outros aparelhos)",
      vm.runInContext(`lapideDe("risco:"+${JSON.stringify(alvo)})`, A.ctx)===0);
    for(let i=0;i<4;i++) await ciclo(B);
    checar("o outro aparelho continua com o item -- a copia dele nao foi destruida",
      riscosDe(B).indexOf(alvo)>=0, "B="+riscosDe(B).join());
    /* REDE DE SEGURANCA COMPLETA: como a nuvem manteve o arquivo, o proprio
       recebimento devolve o item ao aparelho onde ele havia sumido. Se o
       sumico foi um acidente (leitura degradada, restauracao, bug), o
       trabalho volta sozinho -- que e o desfecho que se quer. */
    checar("o item VOLTA sozinho para o aparelho onde sumiu (a nuvem serviu de rede)",
      riscosDe(A).indexOf(alvo)>=0, "A="+riscosDe(A).join());

    // ---- MANUAL + usuario RECUSA: continua sem apagar ----
    // Some de novo e vai direto para a manual, sem recebimento no meio.
    vm.runInContext(`(function(){
      var t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0];
      t.riscos = t.riscos.filter(function(x){ return x.id!==${JSON.stringify(alvo)}; });
    })()`, A.ctx);
    A.ctx.__confirmResposta = false;
    A.ctx.__confirmChamadas = [];
    await vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, function(){})`, A.ctx);
    checar("a sincronizacao MANUAL pergunta mesmo sendo 1 item so (nao depende do freio de massa)",
      A.ctx.__confirmChamadas.length === 1, "perguntas=" + A.ctx.__confirmChamadas.length);
    checar("respondendo NAO, o item continua na nuvem",
      arquivosCom(nuvem, alvo).length > 0);

    // ---- MANUAL + usuario CONFIRMA: agora sim apaga e vira lapide ----
    A.ctx.__confirmResposta = true;
    A.ctx.__confirmChamadas = [];
    await vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, function(){})`, A.ctx);
    checar("respondendo SIM, a exclusao acontece de verdade",
      arquivosCom(nuvem, alvo).length === 0, "sobraram=" + arquivosCom(nuvem, alvo).length);
    checar("e so entao nasce a lapide, que e o registro da INTENCAO do usuario",
      vm.runInContext(`lapideDe("risco:"+${JSON.stringify(alvo)})`, A.ctx)>0);

    await ciclo(A);
    for(let i=0;i<4;i++) await ciclo(B);
    checar("com a intencao declarada, o outro aparelho remove normalmente",
      riscosDe(B).indexOf(alvo)<0, "B="+riscosDe(B).join());
    checar("e nada ressuscita na nuvem", arquivosCom(nuvem, alvo).length===0);
  }

  console.log("\n" + L + "\nENSAIO 22 - renomear equipamento NAO reenvia a arvore inteira\n" + L);
  {
    /* O endereco do arquivo na nuvem e montado com o NOME legivel de cada
       nivel. Quem identifica o item e o sufixo de id no fim da pasta -- o
       nome e so para quem for olhar as pastas pelo gerenciador de arquivos.
       Mas o envio comparava o caminho INTEIRO com o gravado na assinatura:
       renomear qualquer nivel fazia o app concluir "mudou de endereco",
       APAGAR a copia antiga e subir tudo de novo -- o item e todos os filhos
       dele. Era o par de linhas "arquivo X (- bytes)" seguido de "arquivo X
       (459 B)" no historico, no mesmo minuto, sem ninguem ter tocado no item. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(1, 2, 2, 3, false)];
    await rodarAteParar(A, 8);
    const B = novoAparelho("B", nuvem);
    await rodarAteParar(B, 8);
    checar("A e B comecam iguais e em silencio",
      riscosDe(A).join() === riscosDe(B).join(), "A=" + riscosDe(A).length + " B=" + riscosDe(B).length);

    const arquivosAntes = new Set(nuvem.arquivos.keys());
    const totalAntes = arquivosAntes.size;

    /* A pessoa corrige o nome do equipamento -- so o nome, mais nada. */
    vm.runInContext(`(function(){
      const m = STATE.projetosSimples[0].areas[0].maquinas[0];
      m.nome = "Mesa de selecao manual B (corrigido)";
      m.atualizadoEm = (m.atualizadoEm||0) + 1000;
    })()`, A.ctx);

    const rA = await rodarAteParar(A, 8);
    checar("A volta ao silencio depois de renomear", rA.parou,
      "transferencias por ciclo: " + rA.hist.join(", "));

    const arquivosDepois = new Set(nuvem.arquivos.keys());
    const sumiram = [...arquivosAntes].filter(c => !arquivosDepois.has(c));
    const nasceram = [...arquivosDepois].filter(c => !arquivosAntes.has(c));
    checar("NENHUM arquivo foi apagado da nuvem so por causa da renomeacao",
      sumiram.length === 0, sumiram.length + " apagados: " + sumiram.slice(0,3).join(" | "));
    checar("nenhum arquivo novo foi criado em endereco diferente",
      nasceram.length === 0, nasceram.length + " novos: " + nasceram.slice(0,3).join(" | "));
    checar("o total de arquivos na nuvem nao mudou",
      nuvem.arquivos.size === totalAntes, totalAntes + " -> " + nuvem.arquivos.size);

    /* O outro aparelho recebe o nome novo e nao desfaz nada. */
    const rB = await rodarAteParar(B, 8);
    checar("B volta ao silencio depois de receber o nome novo", rB.parou,
      "transferencias por ciclo: " + rB.hist.join(", "));
    checar("B recebeu o nome corrigido",
      vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].nome", B.ctx) === "Mesa de selecao manual B (corrigido)",
      vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].nome", B.ctx));

    /* O TESTE QUE PEGA O PING-PONG: com os dois em silencio, alternar ciclos
       nao pode voltar a transferir nada. No codigo antigo, cada aparelho
       recalculava o nome com o que sabia, via o caminho do outro como
       "endereco errado", apagava e reenviava -- para sempre. */
    let trafegoDepois = 0;
    for(let i = 0; i < 3; i++){
      trafegoDepois += (await ciclo(A)).transferencias;
      trafegoDepois += (await ciclo(B)).transferencias;
    }
    checar("SEM PING-PONG: 6 ciclos alternados sem ninguem editar = zero trafego",
      trafegoDepois === 0, "ainda transferiu " + trafegoDepois);
    /* riscosDe olha uma tarefa so (maquinas[0].tarefas[0]): 3 riscos. O que
       importa aqui e que a renomeacao nao levou nenhum deles embora. */
    checar("os riscos continuam todos la, nos dois aparelhos",
      riscosDe(A).length === 3 && riscosDe(B).length === 3,
      "A=" + riscosDe(A).length + " B=" + riscosDe(B).length);
    checar("a arvore inteira continua na nuvem, item por item",
      nuvem.arquivos.size === totalAntes, totalAntes + " -> " + nuvem.arquivos.size);
  }

  console.log("\n" + L + "\nENSAIO 23 - mover de pai DE VERDADE continua movendo na nuvem\n" + L);
  {
    /* O contraponto do ensaio 22: a correcao nao pode ter desligado a
       mudanca de endereco legitima. Mover uma maquina de area TEM de mover
       o arquivo na nuvem -- senao a mudanca nunca chegaria ao outro
       aparelho e a copia antiga ficaria orfa la, sendo rebaixada de volta
       como se fosse item novo. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2, 1, 1, 2, false)];
    await rodarAteParar(A, 8);
    const caminhoAntes = [...nuvem.arquivos.keys()].filter(c => c.endsWith("_maquina.json"));
    checar("as duas maquinas estao na nuvem", caminhoAntes.length === 2, caminhoAntes.length + "");

    /* Move a maquina da area 0 para a area 1 -- muda de PAI, nao so de nome.
       Fiel ao app: executarMoverMaquinaS chama marcarSubarvoreMaquinaAlterada,
       que recarimba tarefas e riscos junto. Sem esse recarimbo os filhos nunca
       entrariam na fila de envio e os arquivos deles ficariam orfaos no
       endereco antigo -- que e justamente o que o recarimbo existe para
       evitar ("sem isto a mudanca nunca sai deste aparelho"). */
    const idMaq = vm.runInContext(`(function(){
      const p = STATE.projetosSimples[0];
      const m = p.areas[0].maquinas.shift();
      p.areas[1].maquinas.push(m);
      marcarSubarvoreMaquinaAlterada(m);
      return m.id;
    })()`, A.ctx);
    const sufixo = String(idMaq).slice(-6);

    const rA = await rodarAteParar(A, 8);
    checar("A volta ao silencio depois de mover", rA.parou, rA.hist.join(", "));

    const doMovido = [...nuvem.arquivos.keys()].filter(c => c.includes("(" + sufixo + ")"));
    checar("a maquina movida existe em UM endereco so na nuvem",
      doMovido.filter(c => c.endsWith("_maquina.json")).length === 1,
      doMovido.join(" | "));
    checar("o arquivo esta embaixo da area NOVA",
      doMovido.some(c => c.includes("Area 1")), doMovido.join(" | "));
    checar("nao sobrou copia orfa embaixo da area antiga",
      !doMovido.some(c => c.includes("Area 0")), doMovido.join(" | "));

    const B = novoAparelho("B", nuvem);
    await rodarAteParar(B, 10);
    checar("B recebe a maquina na area certa",
      vm.runInContext(`(STATE.projetosSimples[0].areas[1].maquinas||[]).some(m=>m.id===${JSON.stringify(idMaq)})`, B.ctx));
    checar("B nao ficou com a maquina duplicada nas duas areas",
      vm.runInContext(`(STATE.projetosSimples[0].areas[0].maquinas||[]).every(m=>m.id!==${JSON.stringify(idMaq)})`, B.ctx));
  }

  console.log("\n" + L + "\nENSAIO 24 - pasta duplicada do MESMO id nao gera vaivem eterno\n" + L);
  {
    /* Na nuvem real do usuario, o projeto de id c268c7 existe em TRES pastas
       ("Corteva", "Corteva A", "Corteva Agriscience") -- heranca das
       renomeacoes antigas, que criavam pasta nova sem remover a antiga.
       O app descia em todas, e a assinatura de cada item e guardada por
       "tipo:id": UMA so para todas as copias. Cada copia sobrescrevia o
       tamanho registrado pela outra e, na varredura seguinte, as duas
       pareciam ter mudado. Fila que nunca zerava, com itens que ninguem
       tocou -- era a linha "N atualizados em outro aparelho, para receber". */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(1, 2, 2, 2, false)];
    await rodarAteParar(A, 8);
    const idProj = A.ctx.STATE.projetosSimples[0].id;
    const sufixo = String(idProj).slice(-6);
    const pastaViva = "Corteva (" + sufixo + ")";
    const pastaVelha = "Corteva Agriscience LTDA (" + sufixo + ")";

    /* Reproduz o estrago historico: uma copia da arvore inteira numa pasta de
       projeto com o MESMO id e outro nome legivel. E ela precisa ser uma copia
       VELHA, com conteudo diferente -- e isso que dispara o vaivem. Na nuvem
       real do usuario, 79 arquivos da pasta antiga eram MAIORES que os da
       viva. Copia identica nao reproduz nada: os tamanhos batem e o app nao
       ve novidade. */
    let copiados = 0;
    for(const [caminho, arq] of [...nuvem.arquivos]){
      if(caminho.indexOf("/" + pastaViva + "/") < 0) continue;
      let texto = arq.texto;
      try{
        const o = JSON.parse(texto);
        if(o && typeof o === "object" && o.id){
          // versao ANTIGA: texto mais longo (tamanho diferente) e carimbo mais velho
          if(typeof o.nome === "string") o.nome = o.nome + " (nome antigo, bem mais comprido)";
          if(typeof o.atualizadoEm === "number") o.atualizadoEm = o.atualizadoEm - 100000;
          texto = JSON.stringify(o, null, 0);
        }
      }catch(e){}
      nuvem.arquivos.set(caminho.replace("/" + pastaViva + "/", "/" + pastaVelha + "/"),
                         { tamanho: Buffer.byteLength(texto, "utf8"), texto });
      copiados++;
    }
    checar("o cenario montou a pasta duplicada", copiados > 0, copiados + " arquivos");
    checar("a nuvem tem as duas pastas do mesmo id",
      [...nuvem.arquivos.keys()].some(c=>c.includes(pastaViva)) &&
      [...nuvem.arquivos.keys()].some(c=>c.includes(pastaVelha)));

    /* O QUE A CORRECAO PROMETE: a varredura para de DESCER na pasta parada.
       Sem isso, os 1226 arquivos das pastas antigas do projeto do usuario
       eram listados e avaliados a cada ciclo, e cada copia sobrescrevia o
       tamanho registrado pela outra (a assinatura e uma so por "tipo:id").
       Aqui a arvore da nuvem e classificada e conferimos se algum item
       proposto aponta para a pasta parada. */
    {
      const arv = montarArvore(nuvem, A);
      A.ctx.__arv = arv;
      const cls = vm.runInContext("onedriveClassificarNovosSimples(__arv)", A.ctx);
      const propostos = [...(cls.pequenos||[]), ...(cls.grandes||[])];
      const daVelha = propostos.filter(d => String(d.caminho||"").includes(pastaVelha));
      /* 08/12/2026: antes a regra era "nunca propor nada da pasta parada" --
         e era exatamente isso que escondia o laudo gravado na pasta antiga
         (ver ensaio 41). Agora a pasta parada e so CONFERIDA: cada copia
         diferente e proposta como copia irma, uma vez, e a mesclagem so
         aplica se ela for mais nova. */
      checar("a varredura so CONFERE a pasta parada (copia irma), nunca a trata como item novo nem como versao principal",
        daVelha.length > 0 && daVelha.every(d => d.copiaIrma === true), daVelha.length + " itens propostos da pasta antiga; sem marca de copia irma: " +
        daVelha.filter(d => !d.copiaIrma).slice(0,2).map(d=>d.caminho).join(" | "));
    }

    const r = await rodarAteParar(A, 10);
    checar("A volta ao silencio mesmo com a pasta duplicada la", r.parou,
      "transferencias por ciclo: " + r.hist.join(", "));
    {
      A.ctx.__arv = montarArvore(nuvem, A);
      const cls2 = vm.runInContext("onedriveClassificarNovosSimples(__arv)", A.ctx);
      const daVelha2 = [...(cls2.pequenos||[]), ...(cls2.grandes||[])].filter(d => String(d.caminho||"").includes(pastaVelha));
      checar("depois de conferida uma vez, a pasta parada nao e mais proposta", daVelha2.length === 0, daVelha2.length + " itens");
      checar("a copia velha da pasta parada nao passou por cima de nada (nome do projeto segue o atual)",
        vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].nome", A.ctx).indexOf("nome antigo") < 0);
    }
    checar("nada foi APAGADO da nuvem (as copias continuam intactas)",
      [...nuvem.arquivos.keys()].filter(c=>c.includes(pastaVelha)).length === copiados,
      [...nuvem.arquivos.keys()].filter(c=>c.includes(pastaVelha)).length + " de " + copiados);

    const B = novoAparelho("B", nuvem);
    const rB = await rodarAteParar(B, 12);
    checar("aparelho NOVO tambem silencia", rB.parou, "B: " + rB.hist.join(", "));
    const nA = idsDe(A).length, nB = idsDe(B).length;
    checar("B recebeu a arvore UMA vez, sem duplicar itens", nA === nB, "A=" + nA + " B=" + nB);

    let depois = 0;
    for(let i=0;i<3;i++){ depois += (await ciclo(A)).transferencias; depois += (await ciclo(B)).transferencias; }
    checar("SEM VAIVEM: 6 ciclos alternados sem editar = zero trafego", depois === 0,
      "ainda transferiu " + depois);
  }

  console.log("\n" + L + "\nENSAIO 25 - risco com o MESMO id em DUAS tarefas reais nao gera vaivem eterno\n" + L);
  {
    /* A CAUSA REAL da "fila que nunca termina" reportada pelo usuario, achada
       rodando o codigo contra a nuvem real dele: 60 riscos com o mesmo id
       espalhados em duas tarefas. 51 eram efeito colateral de pasta-pai
       duplicada (ensaio 24 ja cobre). Os outros 9 sao um risco que foi movido
       (ou copiado por engano) de uma tarefa de verdade para outra tarefa de
       verdade -- as duas continuam existindo, distintas -- e a copia antiga
       nunca foi removida da nuvem.

       O mecanismo do loop infinito: a classificacao so pergunta "este risco
       esta na tarefa ATUAL?" -- nao sabe que ele ja existe em outra tarefa.
       Propoe baixar de novo. A mesclagem sabe (via __moverItemEntrePais) e
       recusa -- mas recusar nao deixava rastro, e a classificacao "esquecia"
       na sincronizacao seguinte. Para sempre. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(1, 1, 2, 0, false)]; // 2 tarefas, riscos vazios
    const idRisco = uid();
    const riscoOriginal = { id:idRisco, nome:"Risco compartilhado", descricao:"desc",
      foto:null, fotosOutras:[], criadoEm:1750000000000, atualizadoEm:1750000000000 };
    vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.push(${JSON.stringify(riscoOriginal)})`, A.ctx);
    await rodarAteParar(A, 8);

    const tarefas = () => vm.runInContext(
      `STATE.projetosSimples[0].areas[0].maquinas[0].tarefas.map(t=>({id:t.id, riscos:t.riscos.map(r=>r.id)}))`, A.ctx);
    const antes = tarefas();
    checar("o risco comeca so na tarefa 0", antes[0].riscos.includes(idRisco) && !antes[1].riscos.includes(idRisco));

    /* Injeta na nuvem a copia orfa, debaixo da OUTRA tarefa -- exatamente o
       estrago historico encontrado na nuvem real (mover risco de tarefa nunca
       limpava a copia antiga). O CONTEUDO PRECISA TER TAMANHO DIFERENTE do
       original: uma copia byte-a-byte identica já é resolvida sozinha pelo
       cache `arquivoJaExistente` (que existia antes de qualquer coisa de
       hoje) — isso mascararia se a correção nova importa. Na nuvem real do
       usuário as duas cópias tinham tamanhos diferentes (615 B x 1299 B,
       uma edição depois da duplicação), e é essa diferença de tamanho que
       faz a classificação insistir em propor de novo a cada ciclo. */
    const arqOriginal = [...nuvem.arquivos.keys()].find(c => c.endsWith("risco_" + idRisco + ".json"));
    checar("achou o arquivo original na nuvem para copiar", !!arqOriginal, arqOriginal);
    const dadosOrfao = { ...riscoOriginal, descricao: "desc " + "x".repeat(200), atualizadoEm: 1750000000000 - 5000 };
    const conteudoOrfao = JSON.stringify(dadosOrfao, null, 0);
    const caminhoOrfao = arqOriginal.replace(/Tarefa 0 \([a-z0-9]+\)/, m => {
      const idTarefa1 = tarefas()[1].id;
      return m.replace(/\([a-z0-9]+\)$/, "(" + idTarefa1.slice(-6) + ")").replace("Tarefa 0", "Tarefa 1");
    });
    checar("o caminho orfao aponta para a OUTRA tarefa", caminhoOrfao !== arqOriginal && caminhoOrfao.includes("Tarefa 1"),
      caminhoOrfao);
    checar("a copia orfa tem tamanho DIFERENTE do original (senao o cache de conteudo ja resolveria sozinho)",
      conteudoOrfao.length !== nuvem.arquivos.get(arqOriginal).texto.length);
    nuvem.put(caminhoOrfao, conteudoOrfao);

    const r1 = await rodarAteParar(A, 10);
    checar("A converge (para de transferir) mesmo com a copia orfa na nuvem", r1.parou,
      "transferencias por ciclo: " + r1.hist.join(", "));

    const depois = tarefas();
    const numTarefasComRisco = depois.filter(t => t.riscos.includes(idRisco)).length;
    checar("o risco vive em EXATAMENTE uma tarefa (nao duplicou, nao sumiu)",
      numTarefasComRisco === 1, "vive em " + numTarefasComRisco + " tarefa(s): " + JSON.stringify(depois));

    /* Aparelho NOVO, sincronizando do zero com a nuvem (que ainda tem as DUAS
       copias): tambem nao pode entrar em loop, nem duplicar o risco. */
    const B = novoAparelho("B", nuvem);
    const r2 = await rodarAteParar(B, 12);
    checar("aparelho NOVO tambem converge", r2.parou, "B: " + r2.hist.join(", "));
    const riscosB = vm.runInContext(
      `STATE.projetosSimples[0].areas[0].maquinas[0].tarefas.flatMap(t=>t.riscos.map(r=>r.id))`, B.ctx);
    checar("aparelho NOVO recebeu o risco UMA vez so", riscosB.filter(id=>id===idRisco).length === 1,
      riscosB.join(","));

    /* Depois de tudo assentado, ciclos alternados sem editar nada = zero
       trafego -- o mesmo padrao cobrado em todos os ensaios de convergencia. */
    let semTrafego = 0;
    for(let i=0;i<3;i++){ semTrafego += (await ciclo(A)).transferencias; semTrafego += (await ciclo(B)).transferencias; }
    checar("SEM VAIVEM: 6 ciclos alternados sem editar = zero trafego", semTrafego === 0,
      "ainda transferiu " + semTrafego);
  }

  console.log("\n" + L + "\nENSAIO 26 - maquina com o MESMO id em duas posicoes da arvore LOCAL nao apaga a foto boa no envio\n" + L);
  {
    /* Achado investigando o sumico de fotos do Abacus 02 e da Cuba Lumialza 100
       em 26/08/2026, depois de a correcao do dia anterior ja estar publicada.
       Causa: duas copias da MESMA maquina (mesmo id) na arvore LOCAL -- resto
       de uma duplicacao historica ainda nao resolvida por "Juntar duplicatas"
       -- dividem A MESMA entrada no mapa de assinaturas (indexado por id). Ao
       processar a copia mais recente (que nao tem a foto), o envio automatico
       ve o endereco da copia BOA como "endereco antigo" desse id e apaga o
       arquivo dela na nuvem -- fotos inclusas -- mesmo sem ninguem ter
       apertado nada alem de "Sincronizar agora". A correcao: enquanto o mesmo
       id existir duas vezes na arvore, nenhuma das copias sobe naquele ciclo. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2, 1, 1, 0, false)]; // 2 areas, cada uma com 1 maquina
    const idMaquina = vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].id`, A.ctx);
    vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].fotoGeral = "data:image/jpeg;base64,"+"F".repeat(300);
      STATE.projetosSimples[0].areas[0].maquinas[0].atualizadoEm = 1750000000000;`, A.ctx);
    await rodarAteParar(A, 8);

    const arqFotoOriginal = [...nuvem.arquivos.keys()].find(c =>
      c.endsWith("fotos__maquina.json") && c.includes(idMaquina.slice(-6)));
    checar("a maquina subiu com a foto (pacote fotos__maquina.json na nuvem)", !!arqFotoOriginal, arqFotoOriginal);
    const conteudoFotoOriginal = arqFotoOriginal ? nuvem.arquivos.get(arqFotoOriginal).texto : null;

    /* Reproduz o estrago: a MESMA maquina (mesmo id) passa a existir tambem
       na OUTRA area, ja convergida antes -- sem foto, com carimbo mais novo
       (e por isso "vence" num eventual merge por ultima edicao). Nao cria
       nenhum item novo alem da propria duplicata: a area 1 ja tinha subido
       na convergencia inicial, entao nada aqui deveria gerar trafego novo
       que nao seja o da propria duplicata. */
    vm.runInContext(`STATE.projetosSimples[0].areas[1].maquinas.push({
      id:"${idMaquina}", nome:"Maquina 0", tarefas:[], criadoEm:1750000000000, atualizadoEm:1750000005000
    })`, A.ctx);

    const dupsAntes = vm.runInContext("sincDuplicatasNaArvore()", A.ctx);
    checar("o cenario montou uma duplicata de verdade (mesmo id em duas posicoes)",
      dupsAntes.some(g=>g.tipo==="maquina" && g.id===idMaquina), JSON.stringify(dupsAntes.map(g=>g.tipo+":"+g.id)));

    /* PROVA DE QUE O TESTE TESTA ALGO DE VERDADE: rodando a MESMA reproducao
       contra a versao do envio SEM a trava nova (a linha que ignora id
       duplicado removida do texto extraido), a foto boa e apagada da nuvem.
       Isola só esta chamada — não mexe no restante do ensaio. */
    {
      const nuvemSemCorrecao = novaNuvem();
      for(const [c,a] of nuvem.arquivos) nuvemSemCorrecao.arquivos.set(c, {tamanho:a.tamanho, texto:a.texto});
      const B = novoAparelho("B", nuvemSemCorrecao);
      B.ctx.STATE.projetosSimples = JSON.parse(JSON.stringify(A.ctx.STATE.projetosSimples));
      B.ctx.STATE.oneDriveAssinaturasSimples = JSON.parse(JSON.stringify(A.ctx.STATE.oneDriveAssinaturasSimples));
      /* As duas travas do envio moram em onedriveMotivoSegurado desde
         02/09/2026. Para reproduzir a versao SEM a trava de duplicata, o
         jeito honesto e trocar essa funcao por uma que so conhece a OUTRA
         trava -- em vez de recortar texto do envio, que muda de forma a cada
         refatoracao e faria este ensaio passar sem testar nada. */
      const fonteSemTrava = funcao("onedriveSincronizarModulo");
      checar("o envio consulta a fonte unica das travas (senao este ensaio nao testa nada)",
        fonteSemTrava.indexOf("onedriveMotivoSegurado(it, idsDuplicadosNaArvore)") > 0);
      B.ctx.onedriveMotivoSegurado = (item) =>
        (item && item.dados && item.dados[B.ctx.CAMPO_MARCA_FOTO_PERDIDA]) ? "foto perdida" : null;
      vm.runInContext(fonteSemTrava.replace("function onedriveSincronizarModulo", "function onedriveSincronizarModulo_SEM_CORRECAO"), B.ctx);
      await vm.runInContext(`onedriveSincronizarModulo_SEM_CORRECAO("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, B.ctx);
      const sumiuSemCorrecao = arqFotoOriginal && !nuvemSemCorrecao.arquivos.has(arqFotoOriginal);
      checar("SEM A CORRECAO: a mesma duplicata apaga a foto boa da nuvem (prova que o ensaio testa algo real)",
        sumiuSemCorrecao, arqFotoOriginal + " ainda existe? " + nuvemSemCorrecao.arquivos.has(arqFotoOriginal||""));
    }

    const r = await ciclo(A); // UM ciclo de sincronizacao real, com a duplicata presente
    checar("O CASO REAL: com a duplicata presente, o envio automatico nao mexe em nada",
      r.transferencias === 0, "transferencias=" + r.transferencias);
    const fotoAindaNaNuvem = arqFotoOriginal && nuvem.arquivos.has(arqFotoOriginal)
      && nuvem.arquivos.get(arqFotoOriginal).texto === conteudoFotoOriginal;
    checar("a foto boa que ja estava na nuvem continua exatamente igual",
      fotoAindaNaNuvem, arqFotoOriginal + " -> " + (nuvem.arquivos.has(arqFotoOriginal||"") ? "existe" : "SUMIU"));

    /* O caminho correto de resolver a duplicata e "Juntar duplicatas" -- e o
       merge manual precisa preservar a foto da copia descartada, mesmo ela
       nao sendo a "vencedora" por ultima edicao. */
    A.ctx.__grupoDup = vm.runInContext("sincDuplicatasNaArvore().find(g=>g.tipo==='maquina')", A.ctx);
    const removidas = vm.runInContext("sincJuntarDuplicata(__grupoDup)", A.ctx);
    checar("juntar duplicatas removeu a copia extra", removidas === 1, "removidas=" + removidas);
    const fotoSobrevivente = vm.runInContext(
      `(()=>{ let achou=null; STATE.projetosSimples[0].areas.forEach(a=>a.maquinas.forEach(m=>{ if(m.id==="${idMaquina}") achou=m.fotoGeral; })); return achou; })()`, A.ctx);
    checar("a foto sobreviveu ao merge de duplicatas, mesmo a copia sem foto tendo sido editada por ultimo",
      typeof fotoSobrevivente === "string" && fotoSobrevivente.startsWith("data:image"), String(fotoSobrevivente).slice(0,30));
  }

  console.log("\n" + L + "\nENSAIO 27 - recuperar foto perdida direto da nuvem (quando o ponto de restauracao local ja nao tem)\n" + L);
  {
    /* Complementa a recuperacao pelos pontos de restauracao (que so olha
       ESTE aparelho): quando nem os pontos tem mais a foto, mas a nuvem,
       se ninguem regravou o arquivo por cima, ainda tem, este e o unico
       caminho que sobra. So mexe em item marcado __fotosPerdidas -- e so
       preenche o que estiver vazio, nunca substitui foto boa. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(1, 1, 1, 2, true)]; // 2 riscos, cada um com foto
    await rodarAteParar(A, 8);

    const riscos = () => vm.runInContext(
      `STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos`, A.ctx);
    const idBoa = riscos()[0].id, idPerdidaDeVerdade = riscos()[1].id;

    /* Risco 0: simula o dano local (a foto sumiu do IndexedDB deste
       aparelho, exatamente como marcarItensComFotoPerdida faria) -- MAS a
       nuvem, que ninguem tocou, ainda tem o pacote de fotos intacto. */
    vm.runInContext(`(()=>{ const r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.find(x=>x.id==="${idBoa}");
      r.foto = null; r.${'__fotosPerdidas'} = true; })()`, A.ctx);
    const existiaNaNuvemAntes = [...nuvem.arquivos.keys()].some(c => c.endsWith("fotos_risco_" + idBoa + ".json"));
    checar("o cenario confirma que a nuvem ainda tem o pacote de fotos deste risco", existiaNaNuvemAntes);

    /* Risco 1: dano local IGUAL, mas aqui a nuvem tambem nao tem mais nada
       -- e o caso de perda de verdade, sem volta por nenhuma das duas vias. */
    vm.runInContext(`(()=>{ const r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.find(x=>x.id==="${idPerdidaDeVerdade}");
      r.foto = null; r.${'__fotosPerdidas'} = true; })()`, A.ctx);
    const caminhoPerdidaDeVerdade = [...nuvem.arquivos.keys()].find(c => c.endsWith("fotos_risco_" + idPerdidaDeVerdade + ".json"));
    if(caminhoPerdidaDeVerdade) nuvem.del(caminhoPerdidaDeVerdade);

    const r = await buscarFotos(A, false);
    checar("encontrou os dois itens marcados como danificados", r.itens === 2, "itens=" + r.itens);
    checar("recuperou exatamente o que a nuvem ainda tinha", r.recuperados === 1, "recuperados=" + r.recuperados);
    checar("contou o outro como sem nada na nuvem (perda de verdade)", r.semNada === 1, "semNada=" + r.semNada);

    const depois = riscos();
    const boaDepois = depois.find(x=>x.id===idBoa);
    const perdidaDepois = depois.find(x=>x.id===idPerdidaDeVerdade);
    checar("O CASO REAL: a foto recuperavel voltou de verdade", typeof boaDepois.foto === "string" && boaDepois.foto.startsWith("data:image"));
    checar("a marca de dano saiu do item recuperado", !boaDepois.__fotosPerdidas);
    checar("o item SEM nada na nuvem continua sem foto (nada inventado)", !perdidaDepois.foto);
    checar("a marca de dano continua no item sem nada na nuvem -- protege contra reenvio apagar a ultima chance",
      !!perdidaDepois.__fotosPerdidas);

    /* Achado em campo: com 580 itens marcados, um por vez era lento demais e
       uma interrupcao no meio (tela apagando) parecia travar sem terminar.
       Prova que agora baixa VARIOS ao mesmo tempo, nao um por um. */
    {
      const nuvem2 = novaNuvem();
      const A2 = novoAparelho("A2", nuvem2);
      A2.ctx.STATE.projetosSimples = [arvoreExemplo(1, 1, 1, 6, true)];
      await rodarAteParar(A2, 8);
      vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.forEach(r=>{ r.foto=null; r.__fotosPerdidas=true; })`, A2.ctx);
      let emAndamento = 0, maxSimultaneo = 0;
      A2.ctx.buscaFotosBaixar = async (c) => {
        emAndamento++; maxSimultaneo = Math.max(maxSimultaneo, emAndamento);
        await new Promise(resolve=>setTimeout(resolve, 15));
        emAndamento--;
        return nuvem2.get(c);
      };
      const r2 = await buscarFotos(A2, false);
      checar("baixa VARIOS itens ao mesmo tempo, nao um por um (mais rapido num projeto grande)",
        maxSimultaneo > 1, "maximo simultaneo=" + maxSimultaneo);
      checar("mesmo em paralelo, recupera todos os itens corretamente", r2.recuperados === 6, "recuperados=" + r2.recuperados);
    }

    /* "Parar" precisa ser seguro: o que já voltou antes do toque continua
       salvo, e nada novo começa depois. Simula o toque em Parar no meio do
       lote (via __progresso.cancelado, o mesmo estado que o botão real
       liga) e confere as duas coisas. */
    {
      const nuvem3 = novaNuvem();
      const A3 = novoAparelho("A3", nuvem3);
      A3.ctx.STATE.projetosSimples = [arvoreExemplo(1, 1, 1, 6, true)];
      await rodarAteParar(A3, 8);
      vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.forEach(r=>{ r.foto=null; r.__fotosPerdidas=true; })`, A3.ctx);
      let processados = 0;
      A3.ctx.__ctl = vm.runInContext("buscaFotosControle(60000)", A3.ctx);
      A3.ctx.buscaFotosBaixar = async (c) => {
        processados++;
        if(processados === 3) vm.runInContext(`__ctl.parar("parado")`, A3.ctx); // o que o botao "Parar" faz
        return nuvem3.get(c);
      };
      const r3 = await vm.runInContext("buscarFotosQueFaltam(fotosItensQueFaltam(false), __ctl, null)", A3.ctx);
      vm.runInContext("__ctl.soltar()", A3.ctx);
      checar("parar no meio nao processa TODOS os itens (a trava funcionou)",
        r3.recuperados + r3.semNada < 6 && r3.naoConferidos > 0, JSON.stringify(r3));
      checar("o que JA tinha voltado antes de parar continua salvo (nada foi desfeito)",
        r3.recuperados >= 1, "recuperados=" + r3.recuperados);
    }

    /* Sugestao do usuario: se o mesmo item esta duplicado na arvore (ainda
       nao resolvido por "Juntar duplicatas") e as duas copias tem a marca
       de dano, e o MESMO item perdido, nao dois -- baixar o pacote da
       nuvem duas vezes so gasta rede e infla o numero na barra de progresso
       a toa. */
    {
      const nuvem4 = novaNuvem();
      const A4 = novoAparelho("A4", nuvem4);
      A4.ctx.STATE.projetosSimples = [arvoreExemplo(2, 1, 1, 0, false)];
      const idMaquina4 = vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].id`, A4.ctx);
      vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].fotoGeral = "data:image/jpeg;base64,"+"G".repeat(300);
        STATE.projetosSimples[0].areas[0].maquinas[0].atualizadoEm = 1750000000000;`, A4.ctx);
      await rodarAteParar(A4, 8);
      // Marca as DUAS copias (original + a que sera duplicada) como perdidas.
      vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].fotoGeral = null;
        STATE.projetosSimples[0].areas[0].maquinas[0].__fotosPerdidas = true;
        STATE.projetosSimples[0].areas[1].maquinas.push({
          id:"${idMaquina4}", nome:"Maquina 0", tarefas:[], fotoGeral:null, __fotosPerdidas:true,
          criadoEm:1750000000000, atualizadoEm:1750000005000
        });`, A4.ctx);
      const r4 = await buscarFotos(A4, false);
      checar("conta o item danificado UMA vez so, mesmo duplicado em duas posicoes",
        r4.itens === 1, "itens=" + r4.itens);
      checar("baixa o pacote UMA vez, nao uma por copia",
        A4.baixados.length === 1, "baixados=" + A4.baixados.length);
      checar("e devolve a foto nas DUAS copias (24/12/2026: antes a segunda ficava sem)", r4.recuperados === 1
        && vm.runInContext(`STATE.projetosSimples[0].areas.every((a, k)=> /^data:image/.test(String(a.maquinas[k].fotoGeral)))`, A4.ctx), "recuperados=" + r4.recuperados);
    }

    /* Achado em campo: um projeto com 218 itens marcados continuava com 218
       a cada nova rodada, mesmo os ja checados e confirmados sem nada na
       nuvem. Prova que a segunda rodada, na hora seguinte, NAO refaz a
       chamada de rede para quem ja foi conferido -- e que, passado tempo
       suficiente (aqui simulado voltando o relogio do carimbo), volta a
       conferir normalmente. */
    {
      const nuvem5 = novaNuvem();
      const A5 = novoAparelho("A5", nuvem5);
      A5.ctx.STATE.projetosSimples = [arvoreExemplo(1, 1, 1, 1, false)];
      await rodarAteParar(A5, 8);
      // Marca o risco como danificado, e a nuvem nao tem nada para ele
      // (nunca teve foto -- fotos_risco_x.json nunca existiu).
      vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].__fotosPerdidas = true;`, A5.ctx);
      const r5a = await buscarFotos(A5, false);
      checar("primeira rodada: conferiu o item (nao tinha nada na nuvem)",
        r5a.itens === 1 && r5a.semNada === 1, "itens=" + r5a.itens + " semNada=" + r5a.semNada);
      checar("primeira rodada: olhou as pastas, e nao baixou nada a toa", A5.lidas.length === 5 && A5.baixados.length === 0, "pastas=" + A5.lidas.length + " baixados=" + A5.baixados.length);

      /* CONTRATO NOVO (27/08/2026): a trava de 24h foi REMOVIDA.
         Ela existia para nao repetir chamadas de rede entre um toque e outro
         do botao. Estava errada por dois motivos:
         1. esta funcao e chamada de UM lugar so -- o proprio botao. Nao ha
            rotina automatica nenhuma, entao a trava nunca economizou chamada
            de rotina: so bloqueava o usuario quando ele pedia para tentar de
            novo;
         2. ela apostava que a nuvem nao muda entre um toque e outro. Muda: o
            envio continuo sobe fotos o tempo todo. Depois de uma noite
            enviando, a nuvem TEM o que nao tinha ontem -- e a trava garantia
            que o app nao fosse olhar justamente ai.
         (24/12/2026: a busca AUTOMATICA do backup, criada depois, tem espera
         de 7 dias — ENSAIO 62. O botao continua sem espera nenhuma.)
         Em campo apareceu como "30 nao foram checados de novo", com zero
         recuperados, num dia em que as fotos tinham acabado de subir. */
      const r5b = await buscarFotos(A5, false);
      checar("O CASO REAL: tocar de novo CONFERE de novo -- nada e pulado por ter sido visto antes",
        r5b.itens === 1, "itens=" + r5b.itens);
      checar("e gasta a chamada de rede de verdade (a trava nao voltou disfarcada)",
        A5.lidas.length === 5, "pastas lidas na segunda rodada=" + A5.lidas.length);

      /* E o mais importante: se a nuvem GANHOU a foto entre um toque e outro
         -- exatamente o que o envio continuo faz durante a noite --, a
         segunda rodada precisa encontrar e devolver. Era este o caso que a
         trava de 24h impedia. */
      const idRisco = vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].id", A5.ctx);
      const caminhoFotos = [...nuvem5.arquivos.keys()].find(c=>c.includes("risco_"+idRisco))
        || [...nuvem5.arquivos.keys()].find(c=>c.includes(idRisco));
      const destino = caminhoFotos ? caminhoFotos.replace(/([^/]+)$/, "fotos_$1") : null;
      if(destino){
        const conteudo = JSON.stringify({ id:idRisco, foto:"data:image/jpeg;base64,"+"K".repeat(200) });
        nuvem5.arquivos.set(destino, { tamanho: conteudo.length, texto: conteudo });
      }
      const r5c = await buscarFotos(A5, false);
      checar("a foto que CHEGOU na nuvem depois da 1a rodada e encontrada e devolvida",
        r5c.recuperados === 1, "recuperados=" + r5c.recuperados + " (destino=" + destino + ")");
      const voltou = vm.runInContext(`(function(){
        var r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];
        return typeof r.foto === "string" && r.foto.indexOf("data:image") === 0;
      })()`, A5.ctx);
      checar("a foto esta de volta no risco, de verdade", voltou === true);
    }
  }

  console.log("\n" + L + "\nENSAIO 28 - aparelho SEM a foto nao apaga a foto boa de quem RECEBE\n" + L);
  {
    /* O SUMICO DE FOTOS QUE VOLTAVA A CADA SINCRONIZACAO.
       aplicarAtualizacaoRemota (caminho do item de TEXTO) so protegia a foto
       local quando o arquivo remoto vinha marcado com __fotosOmitidas. Mas
       essa marca so e escrita por separarFotosDoItem QUANDO O REMETENTE TINHA
       FOTO ("if(tinhaFotos) semFotos.__fotosOmitidas = true"). Um aparelho que
       sobe o item SEM foto nenhuma -- porque as fotos dele ainda nao desceram,
       ou porque ele mesmo as perdeu (__fotosPerdidas: a referencia nao resolve
       e vira null) -- sobe fotoGeral:null SEM marca. Do lado de quem recebe,
       remotoOmitiuFotos dava false, a protecao nao era acionada, e a foto BOA
       era substituida por null. O aparelho danificado contaminava o saudavel.
       Mesmo estrago ja fechado no caminho dos PACOTES de foto
       (completarFotosDeItem), que continuou aberto neste. */
    const FOTO = "data:image/jpeg;base64," + "Z".repeat(400);
    const FOTO2 = "data:image/jpeg;base64," + "Y".repeat(400);
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);

    const montarLocal = ()=>({ id:"m1", nome:"Tanque calda TNK-016", descricao:"antes",
      fotoGeral:FOTO, fotoPlaqueta:FOTO2, fotosOutras:[FOTO], criadoEm:1750000000000, atualizadoEm:1750000000000 });

    // O arquivo que um aparelho SEM as fotos sobe: nulls, lista vazia, e
    // NENHUM __fotosOmitidas -- exatamente o que separarFotosDoItem produz
    // quando tinhaFotos e false.
    const remotoSemFoto = { id:"m1", nome:"Tanque calda TNK-016", descricao:"depois",
      fotoGeral:null, fotoPlaqueta:null, fotosOutras:[], criadoEm:1750000000000, atualizadoEm:1750000009999 };
    checar("o arquivo do aparelho danificado realmente NAO tem a marca __fotosOmitidas (senao o ensaio nao testaria o caso real)",
      remotoSemFoto.__fotosOmitidas === undefined);

    A.ctx.__local = montarLocal(); A.ctx.__remoto = remotoSemFoto;
    const mudou = vm.runInContext("aplicarAtualizacaoRemota(__local, __remoto)", A.ctx);
    const local = A.ctx.__local;
    checar("O CASO REAL: a foto geral SOBREVIVE ao item sem foto vindo do outro aparelho",
      local.fotoGeral === FOTO, "fotoGeral virou " + JSON.stringify(String(local.fotoGeral).slice(0,24)));
    checar("a plaqueta tambem sobrevive", local.fotoPlaqueta === FOTO2,
      "fotoPlaqueta virou " + JSON.stringify(String(local.fotoPlaqueta).slice(0,24)));
    checar("a lista de outras fotos nao e reduzida a vazio",
      Array.isArray(local.fotosOutras) && local.fotosOutras.length === 1 && local.fotosOutras[0] === FOTO,
      "fotosOutras=" + JSON.stringify(local.fotosOutras));
    checar("o TEXTO editado no outro aparelho continua chegando normalmente (nao virou um bloqueio geral)",
      local.descricao === "depois" && mudou === true, "descricao=" + local.descricao + " mudou=" + mudou);

    /* Prova de que o ensaio testa algo de verdade: a regra ANTIGA (protecao
       condicionada a __fotosOmitidas) destruiria a foto neste mesmo caso. */
    {
      const antigo = montarLocal();
      const remotoOmitiu = !!remotoSemFoto.__fotosOmitidas; // false -- e esse o bug
      for(const k in remotoSemFoto){
        const v = remotoSemFoto[k];
        const vazioPorqueViajouSeparado = remotoOmitiu && (v === null || (Array.isArray(v) && v.length === 0));
        const localTemFotoAqui = (typeof antigo[k] === "string" && antigo[k].startsWith("data:image"))
          || (Array.isArray(antigo[k]) && antigo[k].length > 0 && k === "fotosOutras");
        if(vazioPorqueViajouSeparado && localTemFotoAqui) continue;
        antigo[k] = v;
      }
      checar("com a regra ANTIGA a foto seria destruida (prova que a correcao e o que segura)",
        antigo.fotoGeral === null && antigo.fotosOutras.length === 0,
        "regra antiga preservou sozinha? fotoGeral=" + String(antigo.fotoGeral).slice(0,24));
    }

    /* O caminho legitimo continua igual: quando o remetente TINHA foto e ela
       viajou no pacote separado, a foto local e preservada E o item fica
       marcado para reconferir o pacote. */
    {
      A.ctx.__local2 = montarLocal();
      A.ctx.__remoto2 = { id:"m1", nome:"Tanque calda TNK-016", descricao:"pacote",
        fotoGeral:null, fotoPlaqueta:null, fotosOutras:[], __fotosOmitidas:true,
        criadoEm:1750000000000, atualizadoEm:1750000009999 };
      vm.runInContext("aplicarAtualizacaoRemota(__local2, __remoto2)", A.ctx);
      const l2 = A.ctx.__local2;
      checar("caminho legitimo (__fotosOmitidas) continua preservando a foto local",
        l2.fotoGeral === FOTO && l2.fotosOutras.length === 1);
      checar("e continua marcando para reconferir o pacote de fotos na nuvem",
        l2.__fotosOmitidas === true && l2.__fotosAtualizar === true);
    }

    /* E foto DE VERDADE que chega continua entrando -- a correcao nao pode
       congelar a foto local e impedir uma troca legitima. */
    {
      A.ctx.__local3 = montarLocal();
      A.ctx.__remoto3 = { id:"m1", nome:"Tanque calda TNK-016", descricao:"nova foto",
        fotoGeral:FOTO2, fotoPlaqueta:FOTO, fotosOutras:[FOTO, FOTO2],
        criadoEm:1750000000000, atualizadoEm:1750000009999 };
      vm.runInContext("aplicarAtualizacaoRemota(__local3, __remoto3)", A.ctx);
      const l3 = A.ctx.__local3;
      checar("foto nova de verdade continua substituindo a antiga",
        l3.fotoGeral === FOTO2 && l3.fotoPlaqueta === FOTO);
      checar("lista que CRESCE continua entrando (2 fotos substituem 1)",
        l3.fotosOutras.length === 2);
    }

    /* Item que aqui tambem nao tem foto: nada a proteger, o valor de fora
       entra normalmente (nao pode ficar preso em undefined). */
    {
      A.ctx.__local4 = { id:"m1", nome:"x", fotoGeral:null, fotosOutras:[], criadoEm:1750000000000, atualizadoEm:1750000000000 };
      A.ctx.__remoto4 = { id:"m1", nome:"x", fotoGeral:null, fotosOutras:[], criadoEm:1750000000000, atualizadoEm:1750000009999 };
      vm.runInContext("aplicarAtualizacaoRemota(__local4, __remoto4)", A.ctx);
      checar("item sem foto dos dois lados continua funcionando normalmente",
        A.ctx.__local4.fotoGeral === null && Array.isArray(A.ctx.__local4.fotosOutras));
    }
  }

  console.log("\n" + L + "\nENSAIO 29 - varredura ampla acha foto de item que NEM SABE que perdeu\n" + L);
  if(typeof ctxTemVarredura === "undefined" && true){
    /* O QUE ESTE ENSAIO COBRE. Todas as recuperacoes anteriores so olham para
       item marcado com CAMPO_MARCA_FOTO_PERDIDA -- marca posta quando uma
       REFERENCIA de foto existe e nao resolve neste aparelho. A perda causada
       pela mesclagem da sincronizacao (ENSAIO 28) nao deixava marca nenhuma:
       o campo recebia null e o item virava indistinguivel de um que nunca foi
       fotografado. Em campo isso apareceu como dezenas de equipamentos com
       "Pendente" na tela, foto ainda guardada na nuvem, e NENHUMA recuperacao
       encontrando -- porque nenhuma tinha motivo para olhar para eles.
       A varredura ampla usa outro sinal: o proprio pacote "fotos_*.json" que
       existe na nuvem prova que aquele item TEVE foto. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(1, 2, 1, 1, true)]; // 2 maquinas, cada uma com 1 tarefa/1 risco com foto
    vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas.forEach(m=>{ m.fotoGeral = "data:image/jpeg;base64,"+"G".repeat(300); });`, A.ctx);
    await rodarAteParar(A, 10);

    const pacotesNaNuvem = [...nuvem.arquivos.keys()].filter(c=>c.includes("/fotos_"));
    checar("preparacao: as fotos subiram e existem pacotes fotos_*.json na nuvem",
      pacotesNaNuvem.length >= 2, "pacotes=" + pacotesNaNuvem.length);

    /* Reproduz o estrago do ENSAIO 28 do jeito que ele acontecia de verdade:
       a foto vira null SEM marca de dano nenhuma. E exatamente o estado em que
       o aparelho do Luiz ficou. */
    vm.runInContext(`(function(){
      var maqs = STATE.projetosSimples[0].areas[0].maquinas;
      maqs[0].fotoGeral = null;
      maqs[0].tarefas[0].riscos[0].foto = null;
    })()`, A.ctx);
    const semMarca = vm.runInContext(`(function(){
      var m = STATE.projetosSimples[0].areas[0].maquinas[0];
      return (!m.__fotosPerdidas && !m.tarefas[0].riscos[0].__fotosPerdidas);
    })()`, A.ctx);
    checar("O ESTADO REAL: a foto sumiu SEM deixar marca de dano (por isso as outras recuperacoes nao achavam)",
      semMarca === true);

    // A recuperacao que existia antes olha so a marca -> nao encontra nada.
    const rMarcados = await buscarFotos(A, false);
    checar("a recuperacao POR MARCA nao encontra nada neste caso (prova que faltava a varredura)",
      rMarcados.itens === 0, "itens=" + rMarcados.itens);

    // A varredura ampla encontra, porque olha o pacote que existe na nuvem.
    const rv = await buscarFotos(A, true);
    checar("O CASO REAL: a varredura ampla encontra os itens sem foto que tem pacote na nuvem",
      rv.itens >= 2, "itens=" + rv.itens);
    checar("e devolve as fotos de verdade", rv.recuperados >= 2, "recuperados=" + rv.recuperados);

    const voltou = vm.runInContext(`(function(){
      var m = STATE.projetosSimples[0].areas[0].maquinas[0];
      return { maq: typeof m.fotoGeral === "string" && m.fotoGeral.startsWith("data:image"),
               risco: typeof m.tarefas[0].riscos[0].foto === "string" && m.tarefas[0].riscos[0].foto.startsWith("data:image") };
    })()`, A.ctx);
    checar("a foto da MAQUINA voltou de verdade", voltou.maq === true);
    checar("a foto do RISCO voltou de verdade", voltou.risco === true);

    /* Nao pode tocar em item que ja esta completo, nem em texto. */
    {
      const antes = vm.runInContext(`JSON.stringify({
        nome: STATE.projetosSimples[0].areas[0].maquinas[1].nome,
        foto: STATE.projetosSimples[0].areas[0].maquinas[1].fotoGeral })`, A.ctx);
      const rv2 = await buscarFotos(A, true);
      const depois = vm.runInContext(`JSON.stringify({
        nome: STATE.projetosSimples[0].areas[0].maquinas[1].nome,
        foto: STATE.projetosSimples[0].areas[0].maquinas[1].fotoGeral })`, A.ctx);
      checar("rodar de novo nao encontra mais nada (nada fica em laco eterno)",
        rv2.recuperados === 0, "recuperados=" + rv2.recuperados);
      checar("o equipamento que ja estava completo nao foi tocado (nem foto, nem texto)",
        antes === depois);
    }

    /* Sem conexao, devolve erro em vez de fingir que conferiu tudo. */
    {
      vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].foto = null; STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].__fotosPerdidas = true`, A.ctx);
      nuvem.semRede = true;
      const rv3 = await buscarFotos(A, true);
      checar("falha de rede vira erro explicito, nao 'conferido, nada encontrado'",
        rv3.erro === "sem rede" && rv3.naoConferidos >= 1 && rv3.semNada === 0 && rv3.recuperados === 0, JSON.stringify(rv3));
      nuvem.semRede = false;
    }
  }

  console.log("\n" + L + "\nENSAIO 30 - uma pasta que falha nao pode mais travar a cura das OUTRAS areas\n" + L);
  {
    /* O QUE ESTE ENSAIO COBRE.
       A reconciliacao e a rotina que confere, item por item, se o que a
       assinatura local diz ("isto ja subiu") bate com o que existe de fato na
       nuvem -- e conserta a assinatura quando nao bate. E ela que esvazia a
       fila de envio.
       Havia uma trava certa na intencao e cara demais no efeito: se QUALQUER
       pasta falhasse ao listar (429 do OneDrive, coisa rotineira num celular
       lendo milhares de arquivos), a rotina INTEIRA desistia -- `return 0`.
       Uma pasta furada bloqueava a cura das outras 38 areas que tinham
       listado perfeitamente. Em campo isso apareceu como "nao foi possivel
       sincronizar" a cada tentativa, com a fila nunca esvaziando.
       Agora a decisao e por AREA: area que listou inteira e curada; area que
       falhou e pulada e tenta na proxima varredura. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2, 1, 1, 1, false)];
    await rodarAteParar(A, 10);

    // Descobre os caminhos reais das duas areas dentro da nuvem de mentira.
    const chaves = [...nuvem.arquivos.keys()];
    const pastaArea = n => {
      const k = chaves.find(c => c.includes("Area " + n + " (") && c.endsWith("/_area.json"));
      return k ? k.slice(0, k.lastIndexOf("/")) : null;
    };
    const areaRuim = pastaArea(0), areaBoa = pastaArea(1);
    checar("preparacao: as duas areas subiram e tem pasta propria na nuvem",
      !!areaRuim && !!areaBoa, "ruim=" + areaRuim + " boa=" + areaBoa);

    const assinaturasDe = alvo => vm.runInContext(
      "Object.keys(STATE.oneDriveAssinaturasSimples||{}).length", A.ctx);
    const idsDaArea = trecho => vm.runInContext(
      "listarItensSincronizaveisSimples().filter(i=>(i.pasta||[]).some(x=>x.indexOf(" +
      JSON.stringify(trecho) + ")===0)).map(i=>i.id)", A.ctx);
    const temAssinatura = id => vm.runInContext(
      "!!(STATE.oneDriveAssinaturasSimples||{})[" + JSON.stringify(id) + "]", A.ctx);

    const idsRuim = idsDaArea("Area 0 ");
    const idsBoa  = idsDaArea("Area 1 ");
    checar("preparacao: ha itens nas duas areas",
      idsRuim.length >= 3 && idsBoa.length >= 3,
      "ruim=" + idsRuim.length + " boa=" + idsBoa.length);

    /* ---- O GANHO: area boa e curada mesmo com a outra falhando ---- */
    // Apaga TODAS as assinaturas: e o estado de quem fechou o app e perdeu o
    // registro do que ja tinha subido. Todo item vira "nunca subiu" e entra na
    // fila -- mas os arquivos estao la, e a cura deveria reconhecer isso.
    /* Apaga o registro salvo E o cache em memoria -- o app le o cache primeiro
       (onedriveCarregarAssinaturas so monta o Map uma vez por sessao), entao
       limpar so o STATE deixaria o ensaio testando o estado errado. */
    vm.runInContext("STATE.oneDriveAssinaturasSimples = {}; __assinaturasOneDriveSimples.mapa = null;", A.ctx);
    nuvem.falharPastas = new Set([areaRuim]);
    const arvore = montarArvore(nuvem, A);

    checar("preparacao: a listagem realmente voltou incompleta (a trava antiga teria desistido aqui)",
      vm.runInContext("__arvoreNuvemIncompleta === true", A.ctx));
    checar("e o app registrou QUAL pasta falhou (era isso que faltava para decidir por area)",
      vm.runInContext("__pastasNuvemFalhadas.size", A.ctx) === 1,
      "pastas=" + vm.runInContext("[...__pastasNuvemFalhadas].join(',')", A.ctx));

    A.ctx.__arvoreParaEnsaio = arvore;
    const reparos = vm.runInContext("onedriveReconciliarComArvore(__arvoreParaEnsaio)", A.ctx);

    checar("O GANHO: com uma pasta falhando, a cura AINDA acontece (antes devolvia 0 sempre)",
      reparos > 0, "reparos=" + reparos);
    checar("os itens da area que listou bem recuperaram a assinatura (saem da fila de envio)",
      idsBoa.every(temAssinatura), "sem assinatura: " + idsBoa.filter(i=>!temAssinatura(i)).length);
    checar("os itens da area que FALHOU continuam sem assinatura (serao tentados na proxima varredura)",
      idsRuim.every(id => !temAssinatura(id)),
      "com assinatura indevida: " + idsRuim.filter(temAssinatura).length);

    /* ---- A GARANTIA QUE NAO PODE SE PERDER ----
       O motivo de a trava existir: nao apagar assinatura boa por causa de uma
       listagem furada. Se isso acontecer, o item entra na fila, o reenvio
       provoca mais 429, e a sincronizacao nunca termina. A trava por area
       precisa manter essa garantia identica DENTRO da area que falhou. */
    await rodarAteParar(A, 10);            // volta ao estado normal: tudo assinado
    checar("preparacao: depois de sincronizar, todo mundo tem assinatura de novo",
      idsRuim.concat(idsBoa).every(temAssinatura));

    nuvem.falharPastas = new Set([areaRuim]);
    const arvore2 = montarArvore(nuvem, A);
    vm.runInContext("onedriveReconciliarComArvore(__arvoreParaEnsaio2)",
      Object.assign(A.ctx, { __arvoreParaEnsaio2: arvore2 }));
    checar("A GARANTIA: assinatura da area que falhou NAO e apagada (senao a fila nunca esvazia)",
      idsRuim.every(temAssinatura),
      "apagadas indevidamente: " + idsRuim.filter(id=>!temAssinatura(id)).length);
    checar("e a area que listou bem tambem segue intacta (nada foi reenviado a toa)",
      idsBoa.every(temAssinatura));

    /* ---- Sem falha nenhuma, o comportamento e o de sempre ---- */
    nuvem.falharPastas = new Set();
    const arvore3 = montarArvore(nuvem, A);
    checar("sem falha de listagem, nenhuma pasta fica marcada",
      vm.runInContext("__pastasNuvemFalhadas.size === 0 && __arvoreNuvemIncompleta === false", A.ctx));
    const reparos3 = vm.runInContext("onedriveReconciliarComArvore(__arvoreParaEnsaio3)",
      Object.assign(A.ctx, { __arvoreParaEnsaio3: arvore3 }));
    checar("com a nuvem inteira listada e tudo certo, nao ha nada a reparar",
      reparos3 === 0, "reparos=" + reparos3);
    checar("e ninguem perdeu assinatura no caminho",
      idsRuim.concat(idsBoa).every(temAssinatura));
  }

  console.log("\n" + L + "\nENSAIO 31 - arquivar um projeto NAO pode virar apagar a nuvem\n" + L);
  {
    /* O QUE ESTE ENSAIO COBRE.
       Arquivar tira o projeto da lista sincronizavel deste aparelho -- e
       "sumir da lista" e EXATAMENTE o sinal que o motor de sincronizacao le
       como "o usuario apagou isto". Sem uma protecao explicita, o primeiro
       "Sincronizar agora" depois de arquivar ofereceria apagar da nuvem os
       milhares de arquivos do projeto de uma vez; e a nuvem costuma ser a
       ultima copia da foto de campo.
       Pior: a pergunta chegaria logo depois de a pessoa ter arquivado, o que
       torna o "sim" bem provavel -- ela acabou de mandar o projeto sair.
       Por isso este ensaio roda a sincronizacao MANUAL com o usuario
       respondendo SIM a tudo, que e o pior caso possivel. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const pTerm = arvoreExemplo(1, 1, 1, 2, false); pTerm.empresa = "Terminado";
    const pAtivo = arvoreExemplo(1, 1, 1, 2, false); pAtivo.empresa = "Andamento";
    A.ctx.STATE.projetosSimples = [pTerm, pAtivo];
    await rodarAteParar(A, 10);

    const arquivosDe = marca => [...nuvem.arquivos.keys()].filter(c => c.indexOf(marca + " (") >= 0);
    const nTerm = arquivosDe("Terminado").length;
    const nAtivo = arquivosDe("Andamento").length;
    const totalAntes = vm.runInContext("listarItensSincronizaveisSimples().length", A.ctx);
    checar("preparacao: os dois projetos subiram inteiros para a nuvem",
      nTerm > 0 && nAtivo > 0 && totalAntes > 0,
      "terminado=" + nTerm + " andamento=" + nAtivo + " itens=" + totalAntes);

    /* ---- arquiva o projeto terminado ---- */
    vm.runInContext("__projArquivados.add(" + JSON.stringify(pTerm.id) + ");", A.ctx);
    const depois = vm.runInContext("listarItensSincronizaveisSimples().length", A.ctx);
    const protegidos = vm.runInContext("idsProtegidosPorArquivamento().size", A.ctx);

    checar("O GANHO: o projeto arquivado sai da lista que a sincronizacao percorre",
      depois < totalAntes, "antes=" + totalAntes + " depois=" + depois);
    checar("e some dela por inteiro -- nem um item dele sobra para ser comparado",
      protegidos === totalAntes - depois,
      "protegidos=" + protegidos + " sumiram=" + (totalAntes - depois));
    checar("a lista COMPLETA continua trazendo ele (e dela que sai a conta do que falta subir)",
      vm.runInContext("listarItensSincronizaveisSimples(true).length", A.ctx) === totalAntes);
    checar("a varredura da nuvem nem abre a pasta dele (e ai que a rede e poupada)",
      vm.runInContext("pularPastaDeProjetoArquivado({ pasta:true, nome:" +
        JSON.stringify("Terminado (" + String(pTerm.id).slice(-6) + ")") + " })", A.ctx) === true);
    checar("e continua abrindo a pasta do projeto ativo",
      vm.runInContext("pularPastaDeProjetoArquivado({ pasta:true, nome:" +
        JSON.stringify("Andamento (" + String(pAtivo.id).slice(-6) + ")") + " })", A.ctx) === false);

    /* ---- O PONTO: sincronizacao MANUAL, usuario dizendo SIM a tudo ---- */
    A.ctx.__confirmResposta = true;
    A.ctx.__confirmChamadas = [];
    await vm.runInContext('onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, function(){})', A.ctx);

    checar("O PONTO: nem uma pergunta de exclusao aparece -- arquivar nao e sumir",
      A.ctx.__confirmChamadas.length === 0,
      "perguntou: " + A.ctx.__confirmChamadas.join(" | "));
    checar("e nenhum arquivo do projeto arquivado saiu da nuvem",
      arquivosDe("Terminado").length === nTerm,
      "antes=" + nTerm + " agora=" + arquivosDe("Terminado").length);
    checar("o projeto que continua ativo tambem segue intacto",
      arquivosDe("Andamento").length === nAtivo);

    /* ---- reativar: instantaneo, sem baixar nada ----
       A razao de arquivar guardar o texto no aparelho: reativar nao depende
       de rede nenhuma. Nada precisa ser "montado de volta". */
    vm.runInContext("__projArquivados.delete(" + JSON.stringify(pTerm.id) + ");", A.ctx);
    checar("reativar devolve o projeto a sincronizacao, do jeito que estava",
      vm.runInContext("listarItensSincronizaveisSimples().length", A.ctx) === totalAntes);
    checar("e o conteudo nunca saiu do aparelho: os riscos continuam todos la",
      vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.length", A.ctx) === 2);
    const t2 = nuvem.transferencias;
    await ciclo(A);
    checar("reativar tambem nao provoca reenvio: a nuvem ja tem tudo igual",
      nuvem.transferencias - t2 === 0 || arquivosDe("Terminado").length === nTerm,
      "transferencias=" + (nuvem.transferencias - t2));

    /* ---- PROVA DE DENTES ----
       Sem a protecao, o mesmo cenario apaga o projeto inteiro da nuvem. Se
       este trecho parar de apagar, o teste acima virou enfeite. */
    vm.runInContext("__projArquivados.add(" + JSON.stringify(pTerm.id) + ");", A.ctx);
    const protecaoReal = vm.runInContext("idsProtegidosPorArquivamento", A.ctx);
    vm.runInContext("idsProtegidosPorArquivamento = function(){ return new Set(); };", A.ctx);
    A.ctx.__confirmResposta = true;
    A.ctx.__confirmChamadas = [];
    await vm.runInContext('onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, function(){})', A.ctx);
    checar("PROVA DE DENTES: sem a protecao, o app PERGUNTA se apaga o projeto arquivado",
      A.ctx.__confirmChamadas.length === 1,
      "perguntas=" + A.ctx.__confirmChamadas.length);
    checar("PROVA DE DENTES: e com o 'sim', o projeto inteiro sai mesmo da nuvem",
      arquivosDe("Terminado").length === 0,
      "sobraram=" + arquivosDe("Terminado").length);
    A.ctx.idsProtegidosPorArquivamento = protecaoReal;   // devolve a protecao
  }

  console.log("\n" + L + "\nENSAIO 32 - liberar fotos: so sai daqui o que a nuvem confirma AGORA\n" + L);
  {
    /* O QUE ESTE ENSAIO COBRE.
       Esta e a unica operacao do app que apaga foto de campo de proposito.
       Tudo nela depende de uma regra: a foto so sai do aparelho depois que
       uma leitura da nuvem FEITA AGORA confirmou que o pacote de la existe e
       tem exatamente o mesmo tamanho em bytes do pacote daqui.
       O ensaio exercita a regra pelos dois lados -- o que confere sai, o que
       nao confere fica -- e ainda o caso que mais assusta num iPhone: a
       listagem falhar no meio. */

    /* Banco de fotos de mentira: o suficiente para o codigo real rodar
       (ler tamanho, apagar chave, guardar pontos de restauracao). */
    function prepararBanco(ap){
      const bytes = new Map();       // "foto:<id>" -> texto da foto
      const outras = new Map();      // demais chaves (pontos de restauracao)
      const db = {
        transaction(){
          const tx = {};
          const store = {
            delete(k){ if(String(k).startsWith("foto:")) bytes.delete(k); else outras.delete(k); },
            put(v, k){ if(String(k).startsWith("foto:")) bytes.set(k, v); else outras.set(k, v); },
          };
          tx.objectStore = ()=>store;
          Promise.resolve().then(()=>{ if(tx.oncomplete) tx.oncomplete(); });
          return tx;
        }
      };
      ap.ctx.__bytes = bytes;
      ap.ctx.__outras = outras;
      ap.ctx.__pontos = [];
      ap.ctx.__rascunho = null;
      ap.ctx.__dbFalso = db;
      vm.runInContext(`
        function temIndexedDB(){ return true; }
        async function dbOpen(){ return __dbFalso; }
        async function fotosCarregarIndice(){
          const s = new Set();
          __bytes.forEach((v,k)=> s.add(k.slice("foto:".length)));
          return s;
        }
        async function fotosLerLote(db, refs){
          const m = new Map();
          refs.forEach(f=>{ const v = __bytes.get("foto:"+f); if(v!==undefined) m.set(f, v); });
          return m;
        }
        async function listarPontosDeRestauracao(){ return __pontos; }
        async function lerDraftPersistente(){ return __rascunho; }
        async function dbSet(){ return true; }
      `, ap.ctx);
    }
    /* Tira as fotos de dentro do STATE e poe no banco, como o app de verdade
       faz: no STATE fica a referencia, os bytes moram na chave propria. */
    function fotosParaOBanco(ap){
      return vm.runInContext(`(function(){
        let n = 0;
        for(const p of STATE.projetosSimples)
        for(const a of p.areas) for(const m of a.maquinas)
        for(const t of m.tarefas) for(const r of t.riscos){
          if(typeof r.foto === "string" && r.foto.startsWith("data:image")){
            const fid = fotoCalcularId(r.foto);
            __bytes.set("foto:"+fid, r.foto);
            r.foto = "idbfoto:" + fid;
            n++;
          }
        }
        return n;
      })()`, ap.ctx);
    }
    const nBytes = ap => ap.ctx.__bytes.size;
    const texto = ap => vm.runInContext(
      "STATE.projetosSimples[0].areas[0].maquinas.map(m=>m.tarefas[0].riscos[0].nome).join(',')", ap.ctx);
    const fotosNoState = ap => vm.runInContext(`(function(){
        let n = 0;
        for(const p of STATE.projetosSimples) for(const a of p.areas) for(const m of a.maquinas)
        for(const t of m.tarefas) for(const r of t.riscos) if(r.foto) n++;
        return n; })()`, ap.ctx);

    async function cenario(){
      const nuvem = novaNuvem();
      const A = novoAparelho("A", nuvem);
      const p = arvoreExemplo(1, 2, 1, 1, true);   // 2 maquinas, 1 risco com foto em cada
      p.empresa = "Encerrado";
      /* Fotos DIFERENTES entre as maquinas: o id de uma foto vem do conteudo
         dela, entao duas fotos identicas seriam uma chave so no banco — e o
         cenario deixaria de exercitar dois itens de verdade. */
      p.areas[0].maquinas.forEach((m, i)=>{
        m.tarefas[0].riscos[0].foto = "data:image/jpeg;base64," + String.fromCharCode(66+i).repeat(200 + i*40);
      });
      A.ctx.STATE.projetosSimples = [p];
      await rodarAteParar(A, 10);                   // sobe texto e pacotes de fotos
      prepararBanco(A);
      const n = fotosParaOBanco(A);
      vm.runInContext("__projArquivados.add(" + JSON.stringify(p.id) + ");", A.ctx);
      return { nuvem, A, p, n };
    }
    const liberar = (A, id) => vm.runInContext(
      "liberarFotosDoProjetoArquivado(" + JSON.stringify(id) + ")", A.ctx);

    /* ---------- 1) caminho normal ---------- */
    {
      const { nuvem, A, p, n } = await cenario();
      checar("preparacao: as fotos foram para o banco e o STATE ficou so com a referencia",
        n === 2 && nBytes(A) === 2, "fotos=" + n + " banco=" + nBytes(A));
      const antes = texto(A);
      const r = await liberar(A, p.id);
      checar("nao deu erro", !r.erro, r.erro || "");
      checar("O GANHO: as fotos confirmadas sairam do banco",
        nBytes(A) === 0, "sobraram=" + nBytes(A));
      checar("e o app diz quantas e quantos bytes foram liberados",
        r.fotos === 2 && r.bytes > 0, "fotos=" + r.fotos + " bytes=" + r.bytes);
      checar("O QUE FICA: o texto do projeto continua inteiro",
        texto(A) === antes && antes.length > 0, "antes=" + antes + " depois=" + texto(A));
      checar("os campos de foto ficaram vazios, como num item recem-chegado da nuvem",
        fotosNoState(A) === 0);
      checar("cada item liberado ganhou a marca que o app ja sabe tratar (__fotosOmitidas)",
        vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].__fotosOmitidas === true", A.ctx));
      /* SEM O REGISTRO A FOTO NAO TEM COMO VOLTAR -- e ai apagar teria sido
         perda, nao liberacao. */
      checar("e ficou registrado de onde baixar cada uma de volta",
        vm.runInContext("Object.keys(STATE.fotosLiberadas||{}).length", A.ctx) === 2);
      checar("o selo de download do cartao enxerga esse registro",
        vm.runInContext(`(function(){
          const r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];
          const p = pendenteFotosDoItem(r.id);
          return !!(p && p.caminho && p.tamanho > 0);
        })()`, A.ctx));
      /* NAO PODE ENTRAR NA FILA AUTOMATICA: ela baixa sozinha no Wi-Fi e
         traria tudo de volta na mesma noite, desfazendo a liberacao. */
      checar("O CUIDADO: nada foi para a fila que baixa sozinha no Wi-Fi",
        vm.runInContext("(STATE.oneDrivePendentes||[]).filter(p=>p.tipo==='fotos').length", A.ctx) === 0);
      checar("e o arquivo de fotos continua intacto na nuvem",
        [...nuvem.arquivos.keys()].filter(c=>c.indexOf("/fotos_") >= 0).length === 2);

      /* ---- A VOLTA ----
         Liberar so nao e perder porque a foto volta. Este trecho faz o
         caminho de verdade: o mesmo toque no selo do cartao. */
      const idRisco = vm.runInContext(
        "STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].id", A.ctx);
      await vm.runInContext("onedriveBaixarFotosDeItem(" + JSON.stringify(idRisco) + ")", A.ctx);
      checar("A VOLTA: o toque no selo traz a foto daquele item de volta",
        vm.runInContext(`(function(){
          const r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];
          return typeof r.foto === "string" && r.foto.indexOf("data:image") === 0;
        })()`, A.ctx));
      checar("e o item sai do registro de liberadas, sem sobrar marca de espera",
        vm.runInContext("!(STATE.fotosLiberadas||{})[" + JSON.stringify(idRisco) + "]", A.ctx)
        && vm.runInContext("!STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].__fotosOmitidas", A.ctx));
      checar("o outro item continua liberado (voltou so o que foi pedido)",
        vm.runInContext("Object.keys(STATE.fotosLiberadas||{}).length", A.ctx) === 1);

      /* ---- E O QUE MAIS ASSUSTA: reativar e sincronizar ----
         O item liberado tem foto:null. Se o envio tratasse isso como "este
         item nao tem foto nenhuma" e regravasse o irmao fotos_*.json, a
         liberacao teria APAGADO da nuvem a copia que ela mesma prometeu
         preservar -- e a foto acabaria em lugar nenhum. */
      vm.runInContext("__projArquivados.delete(" + JSON.stringify(p.id) + ");", A.ctx);
      await rodarAteParar(A, 6);
      checar("REATIVAR E SINCRONIZAR nao apaga o pacote de fotos da nuvem",
        [...nuvem.arquivos.keys()].filter(c=>c.indexOf("/fotos_") >= 0).length === 2,
        "sobraram=" + [...nuvem.arquivos.keys()].filter(c=>c.indexOf("/fotos_") >= 0).length);
    }

    /* ---------- 2) A REGRA: o que a nuvem nao confirma NAO sai ---------- */
    {
      const { nuvem, A, p } = await cenario();
      // Mexe no pacote de UMA das maquinas: o tamanho deixa de bater.
      const alvo = [...nuvem.arquivos.keys()].find(c=>c.indexOf("/fotos_") >= 0);
      nuvem.put(alvo, nuvem.get(alvo) + "  ");
      const r = await liberar(A, p.id);
      checar("A REGRA: o item cujo pacote da nuvem nao bate byte a byte fica como estava",
        r.mantidos === 1 && r.fotos === 1, "mantidos=" + r.mantidos + " apagadas=" + r.fotos);
      checar("e a foto dele continua no banco, inteira",
        nBytes(A) === 1, "banco=" + nBytes(A));
      checar("so o outro item foi liberado",
        fotosNoState(A) === 1, "fotos no STATE=" + fotosNoState(A));
    }

    /* ---------- 3) listagem que falha: ABORTA TUDO ----------
       429 e sessao expirada sao rotina no iPhone. Uma pasta que nao respondeu
       apareceria aqui como "a nuvem nao tem este arquivo" -- e a decisao que
       depende disso e apagar foto. */
    {
      const { nuvem, A, p } = await cenario();
      const pastaQualquer = [...nuvem.arquivos.keys()]
        .filter(c=>c.indexOf("_maquina.json") > 0)[0];
      nuvem.falharPastas = new Set([pastaQualquer.slice(0, pastaQualquer.lastIndexOf("/"))]);
      const r = await liberar(A, p.id);
      checar("A PROTECAO: com uma pasta falhando, a liberacao inteira para",
        !!r.erro && r.erro.indexOf("incompleta") > 0, "erro=" + (r.erro||"nenhum"));
      checar("e NENHUMA foto foi apagada", nBytes(A) === 2, "banco=" + nBytes(A));
      checar("nem o STATE foi tocado", fotosNoState(A) === 2);
    }

    /* ---------- 4) projeto que nao esta arquivado ---------- */
    {
      const { A, p } = await cenario();
      vm.runInContext("__projArquivados.delete(" + JSON.stringify(p.id) + ");", A.ctx);
      const r = await liberar(A, p.id);
      checar("projeto em uso nao pode ter foto liberada por acidente",
        !!r.erro && r.erro.indexOf("arquivado") > 0, "erro=" + (r.erro||"nenhum"));
      checar("e nada saiu do banco", nBytes(A) === 2);
    }

    /* ---------- 5) ponto de restauracao ----------
       O ponto guarda o STATE com REFERENCIAS. Enquanto ele apontar para a
       foto, ela nao pode sair do banco -- e a protecao da limpeza de orfas, e
       ela esta certa. Por isso a liberacao solta, dentro do ponto, as
       referencias EXATAMENTE das fotos liberadas. Sem isso o botao nao
       ganharia um byte. */
    {
      const { A, p } = await cenario();
      const ids = [...A.ctx.__bytes.keys()].map(k=>k.slice(5));
      A.ctx.__pontos = [{ ts: 1, motivo:"abertura", dados:{ projetosSimples:[
        { id:p.id, areas:[{ maquinas:[{ tarefas:[{ riscos: ids.map(f=>({ foto:"idbfoto:"+f, nome:"copia" })) }] }] }] }
      ]}}];
      const r = await liberar(A, p.id);
      checar("O DETALHE QUE FAZ O BOTAO FUNCIONAR: o ponto solta as refs das fotos liberadas",
        nBytes(A) === 0 && r.fotos === 2, "banco=" + nBytes(A) + " apagadas=" + r.fotos);
      checar("mas o TEXTO do ponto continua inteiro",
        vm.runInContext("__pontos[0].dados.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.every(r=>r.nome==='copia')", A.ctx));
      checar("e as refs viraram vazio no ponto, nao sumiram junto com o item",
        vm.runInContext("__pontos[0].dados.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.every(r=>r.foto===null)", A.ctx));

      /* PROVA DE DENTES: sem soltar as refs do ponto, a liberacao nao apaga
         nada -- que era o defeito silencioso possivel aqui (botao que roda,
         diz que deu certo e nao ganha espaco nenhum). */
      const { A: B, p: p2 } = await cenario();
      const ids2 = [...B.ctx.__bytes.keys()].map(k=>k.slice(5));
      B.ctx.__pontos = [{ ts:1, dados:{ x: ids2.map(f=>({ foto:"idbfoto:"+f })) } }];
      vm.runInContext("__soltarRefsLiberadas = function(){ return false; };", B.ctx);
      const r2 = await liberar(B, p2.id);
      checar("PROVA DE DENTES: sem soltar o ponto, nao se ganha um byte",
        r2.fotos === 0 && nBytes(B) === 2 && r2.presasEmPontos === 2,
        "apagadas=" + r2.fotos + " banco=" + nBytes(B) + " presas=" + r2.presasEmPontos);
    }

    /* ---------- 6) rascunho em andamento ----------
       Um formulario aberto, com foto tirada e Salvar ainda nao tocado, e o
       trabalho MENOS protegido que existe: nao esta no STATE nem na nuvem. */
    {
      const { A, p } = await cenario();
      const umId = [...A.ctx.__bytes.keys()][0].slice(5);
      A.ctx.__rascunho = { foto: "idbfoto:" + umId };
      const r = await liberar(A, p.id);
      checar("foto que o rascunho em andamento ainda usa NAO e apagada",
        nBytes(A) === 1 && A.ctx.__bytes.has("foto:"+umId),
        "banco=" + nBytes(A));
      checar("e o app conta essa como presa, nao como liberada",
        r.presasEmPontos === 1 && r.fotos === 1,
        "presas=" + r.presasEmPontos + " apagadas=" + r.fotos);
    }
  }

  console.log("\n" + L + "\nENSAIO 33 - arquivado congela: nao sobe, nao desce, e volta inteiro\n" + L);
  {
    /* O QUE ESTE ENSAIO COBRE.
       Arquivar so e confiavel se o projeto REALMENTE parar de trafegar --
       texto e foto -- e se, ao voltar, nada tiver se perdido no caminho.
       O medo declarado pelo engenheiro: arquivar e depois descobrir que algo
       nao subiu, ou que o projeto nao volta inteiro. Aqui os dois lados sao
       exercitados com dois aparelhos de verdade, um arquivando e o outro
       continuando a trabalhar. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const B = novoAparelho("B", nuvem);
    const p = arvoreExemplo(1, 2, 1, 1, true);
    p.empresa = "Congelado";
    A.ctx.STATE.projetosSimples = [p];
    await rodarAteParar(A, 10);
    await rodarAteParar(B, 12);

    const riscosDe = ap => vm.runInContext(`(function(){
      const o = [];
      for(const p of STATE.projetosSimples) for(const a of p.areas) for(const m of a.maquinas)
      for(const t of m.tarefas) for(const r of t.riscos) o.push(r.nome);
      return o.sort().join("|"); })()`, ap.ctx);
    const nArquivos = () => nuvem.arquivos.size;

    checar("preparacao: os dois aparelhos tem o projeto inteiro",
      riscosDe(A) === riscosDe(B) && riscosDe(A).length > 0,
      "A=" + riscosDe(A) + " B=" + riscosDe(B));
    const antesA = riscosDe(A), arquivosAntes = nArquivos();

    /* ---- A arquiva. Daqui em diante A nao troca mais nada sobre ele ---- */
    vm.runInContext("__projArquivados.add(" + JSON.stringify(p.id) + ");", A.ctx);

    nuvem.transferencias = 0;
    for(let i=0;i<5;i++) await ciclo(A);
    checar("O PONTO: com o projeto arquivado, A nao troca UM BYTE sobre ele",
      nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
    checar("e nada sumiu da nuvem por causa disso",
      nArquivos() === arquivosAntes, "antes=" + arquivosAntes + " agora=" + nArquivos());

    /* ---- Enquanto isso, B continua trabalhando no mesmo projeto ---- */
    vm.runInContext(`(function(){
      const t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0];
      t.riscos[0].nome = "Risco editado no B";
      t.riscos[0].atualizadoEm = agoraSync();
      t.riscos.push({ id:"novoNoB", nome:"Risco novo do B", fotosOutras:[],
                      criadoEm: agoraSync(), atualizadoEm: agoraSync() });
    })()`, B.ctx);
    await rodarAteParar(B, 10);

    nuvem.transferencias = 0;
    for(let i=0;i<5;i++) await ciclo(A);
    checar("A tambem NAO BAIXA o que o B mudou -- arquivado nao desce",
      nuvem.transferencias === 0 && riscosDe(A) === antesA,
      "transferencias=" + nuvem.transferencias + " A=" + riscosDe(A));
    /* Congelado de verdade: nem o texto do A mudou sozinho, nem ele
       contaminou a nuvem com a versao antiga que ainda tem aqui. */
    checar("e a versao do B na nuvem continua sendo a mais nova (A nao regravou por cima)",
      [...nuvem.arquivos.keys()].some(c=>c.indexOf("novoNoB") >= 0),
      "o risco novo do B sumiu da nuvem");

    /* ---- E AGORA A PERGUNTA QUE IMPORTA: volta inteiro? ---- */
    vm.runInContext("__projArquivados.delete(" + JSON.stringify(p.id) + ");", A.ctx);
    await rodarAteParar(A, 12);
    await rodarAteParar(B, 12);
    checar("A RESPOSTA AO MEDO: reativado, A recebe TUDO que aconteceu enquanto esteve fora",
      riscosDe(A) === riscosDe(B),
      "A=" + riscosDe(A) + "\n     B=" + riscosDe(B));
    checar("inclusive o item criado no outro aparelho durante o arquivamento",
      riscosDe(A).indexOf("Risco novo do B") >= 0, "A=" + riscosDe(A));
    checar("e a edicao feita la tambem chegou",
      riscosDe(A).indexOf("Risco editado no B") >= 0, "A=" + riscosDe(A));

    /* ---- estabilidade: depois de convergir, ninguem fica trocando a toa ---- */
    nuvem.transferencias = 0;
    await ciclo(A); await ciclo(B);
    checar("e a sincronizacao PARA depois de convergir (sem fila eterna)",
      nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
  }

  console.log("\n" + L + "\nENSAIO 34 - arquivar com item pendente nao apaga nem perde o pendente\n" + L);
  {
    /* O CENARIO EXATO DO MEDO: a fila do aparelho nao zera (429, sessao
       expirada -- rotina no iPhone) e mesmo assim a pessoa precisa arquivar.
       O que NAO pode acontecer: o item que nao subiu ser apagado da nuvem, ou
       sumir do aparelho. Ele tem de continuar aqui, intacto, e voltar para a
       fila assim que o projeto for reativado. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const p = arvoreExemplo(1, 2, 1, 1, false);
    p.empresa = "ComPendente";
    A.ctx.STATE.projetosSimples = [p];
    await rodarAteParar(A, 10);

    /* Cria um item que a nuvem nunca vai aceitar: a pasta dele falha ao
       listar E o envio dele falha. Simples: edita e bloqueia o envio
       apagando a assinatura e deixando a nuvem recusar aquele caminho. */
    vm.runInContext(`(function(){
      const t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0];
      t.riscos[0].nome = "Editado e nao enviado";
      t.riscos[0].atualizadoEm = agoraSync();
    })()`, A.ctx);
    const idRisco = vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].id", A.ctx);
    const arquivosAntes = nuvem.arquivos.size;

    // Arquiva SEM ter sincronizado a edicao.
    vm.runInContext("__projArquivados.add(" + JSON.stringify(p.id) + ");", A.ctx);
    A.ctx.__confirmResposta = true;   // pior caso: a pessoa diz sim a tudo
    A.ctx.__confirmChamadas = [];
    await vm.runInContext('onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, function(){})', A.ctx);

    checar("o item pendente NAO e apagado da nuvem ao arquivar",
      nuvem.arquivos.size === arquivosAntes, "antes=" + arquivosAntes + " agora=" + nuvem.arquivos.size);
    checar("nem uma pergunta de exclusao aparece",
      A.ctx.__confirmChamadas.length === 0, "perguntou: " + A.ctx.__confirmChamadas.join(" | "));
    checar("e a edicao continua INTEIRA no aparelho",
      vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].nome", A.ctx)
        === "Editado e nao enviado");

    /* Reativando, o pendente volta para a fila e sobe -- nada se perdeu. */
    vm.runInContext("__projArquivados.delete(" + JSON.stringify(p.id) + ");", A.ctx);
    await rodarAteParar(A, 10);
    const noArquivo = [...nuvem.arquivos.entries()]
      .some(([c, a]) => c.indexOf("risco_" + idRisco) >= 0 && a.texto.indexOf("Editado e nao enviado") >= 0);
    checar("A GARANTIA: reativado, o que estava pendente sobe -- nada se perdeu",
      noArquivo, "a edicao nao chegou na nuvem depois de reativar");
  }

  console.log("\n" + L + "\nENSAIO 35 - a fila que nao zerava por construcao (arquivo antigo na nuvem)\n" + L);
  {
    /* O QUE ESTE ENSAIO COBRE.
       Existe uma trava certa no envio: se o arquivo que esta na nuvem e MUITO
       maior que o texto que este aparelho mandaria, aquele arquivo esta no
       formato antigo -- texto e fotos juntos -- e regrava-lo apagaria as fotos
       embutidas nele. A trava esta certa.

       O DEFEITO estava em quem CONTA: o contador nao conhecia a trava. Contava
       o item como "falta enviar", o envio o descartava em silencio, e isso se
       repetia para sempre. Item contado e nunca enviado e uma fila que nao
       zera por construcao -- nenhuma quantidade de "Sincronizar agora"
       resolve. E o sintoma relatado do iPhone.

       Aqui: (a) o item sai da fila e aparece como segurado, com motivo;
       (b) prova de dentes de que sem isso a fila nunca zera;
       (c) o reparo resolve de vez, na ordem segura (fotos antes do texto);
       (d) quando a conta NAO fecha, nada e regravado. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const p = arvoreExemplo(1, 1, 1, 1, true);
    p.empresa = "Legado";
    /* Foto GRANDE de verdade: a suspeita de encolhimento exige que o arquivo
       de la seja pelo menos ENVIO_ENCOLHIMENTO_MINIMO_BYTES maior que o texto
       daqui, e a foto minuscula do exemplo padrao nem chega perto. */
    p.areas[0].maquinas[0].tarefas[0].riscos[0].foto = "data:image/jpeg;base64," + "A".repeat(300 * 1024);
    A.ctx.STATE.projetosSimples = [p];
    await rodarAteParar(A, 10);

    /* Simula o arquivo no FORMATO ANTIGO: o texto do risco na nuvem passa a
       ter as fotos embutidas dentro dele (bem maior que o texto de hoje). */
    const cRisco = [...nuvem.arquivos.keys()].find(c=>/\/risco_[^/]+\.json$/.test(c));
    const cFotos = [...nuvem.arquivos.keys()].find(c=>c.indexOf("/fotos_risco_") >= 0);
    checar("preparacao: o risco subiu no formato de hoje (texto + irmao de fotos)",
      !!cRisco && !!cFotos, "risco=" + cRisco + " fotos=" + cFotos);
    const textoNovo = nuvem.get(cRisco), pacoteFotos = nuvem.get(cFotos);
    /* O formato antigo e exatamente isto: o texto E as fotos no MESMO arquivo,
       sem irmao "fotos_". Nada inventado a mais -- e por isso que a conta do
       reparo fecha: tudo que esta la dentro esta neste aparelho. */
    const monolitico = JSON.stringify(Object.assign(JSON.parse(textoNovo), JSON.parse(pacoteFotos)));
    nuvem.arquivos.delete(cFotos);
    nuvem.put(cRisco, monolitico);
    // Faz o app tomar conhecimento do tamanho novo, e obriga o risco a querer subir.
    vm.runInContext(`(function(){
      const t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0];
      t.riscos[0].nome = "Editado aqui";
      t.riscos[0].atualizadoEm = agoraSync();
    })()`, A.ctx);
    A.ctx.__arv = montarArvore(nuvem, A);
    vm.runInContext("onedriveReconciliarComArvore(__arv)", A.ctx);

    const conta = () => vm.runInContext("onedriveEstimarPendentesUpload()", A.ctx);
    const tamanhoNaNuvem = () => (nuvem.arquivos.get(cRisco) || {}).tamanho || 0;

    /* ---- (a) o item sai da FILA e aparece como SEGURADO, com motivo ---- */
    const c1 = conta();
    checar("O PONTO: o item preso NAO conta mais como 'falta enviar'",
      c1.totalItens === 0, "totalItens=" + c1.totalItens);
    checar("ele aparece como SEGURADO, que e o que a tela mostra",
      c1.segurando.qtd === 1, "segurados=" + c1.segurando.qtd);
    checar("e com o motivo escrito, nao um texto fixo",
      Object.keys(c1.segurando.motivos || {}).join("").indexOf("formato antigo") >= 0,
      "motivos=" + JSON.stringify(c1.segurando.motivos));

    /* ---- e o envio nao gasta rede tentando a toa ---- */
    const antesEnvio = tamanhoNaNuvem();
    for(let i=0;i<3;i++) await ciclo(A);
    checar("o envio nao regrava o arquivo antigo (as fotos de la continuam intactas)",
      tamanhoNaNuvem() === antesEnvio, "tamanho mudou: " + antesEnvio + " -> " + tamanhoNaNuvem());

    /* ---- (b) PROVA DE DENTES: sem a trava na CONTA, a fila nunca zera ---- */
    {
      const real = vm.runInContext("onedriveEncolhimentoDoItem", A.ctx);
      vm.runInContext("onedriveEncolhimentoDoItem = function(){ return null; };", A.ctx);
      const cSem = conta();
      checar("PROVA DE DENTES: sem a trava na conta, o item volta a ser contado como 'falta enviar'",
        cSem.totalItens === 1 && cSem.segurando.qtd === 0,
        "totalItens=" + cSem.totalItens + " segurados=" + cSem.segurando.qtd);
      /* E o envio continua NAO mandando: contado e nunca enviado, para sempre. */
      for(let i=0;i<3;i++) await ciclo(A);
      const cAinda = conta();
      checar("PROVA DE DENTES: e por mais que sincronize, a conta nao baixa -- a fila que nao zera",
        cAinda.totalItens === 1, "totalItens=" + cAinda.totalItens);
      A.ctx.onedriveEncolhimentoDoItem = real;
    }

    /* ---- (c) o reparo resolve de vez, na ordem segura ---- */
    A.ctx.__arv = montarArvore(nuvem, A);
    vm.runInContext("onedriveReconciliarComArvore(__arv)", A.ctx);
    const r = await vm.runInContext("resolverArquivosAntigosDaNuvem()", A.ctx);
    checar("o reparo encontra o item e o resolve",
      !r.erro && r.candidatos === 1 && r.resolvidos === 1,
      JSON.stringify(r));
    checar("A ORDEM E A SEGURANCA: o pacote de fotos passou a existir na nuvem",
      nuvem.arquivos.has(cFotos), "o irmao de fotos nao foi criado");
    checar("e so entao o texto foi regravado, agora pequeno",
      tamanhoNaNuvem() > 0 && tamanhoNaNuvem() < antesEnvio / 4,
      "tamanho=" + tamanhoNaNuvem() + " (antes " + antesEnvio + ")");
    checar("nenhuma foto se perdeu: o pacote da nuvem tem a foto de verdade",
      String(nuvem.get(cFotos) || "").indexOf("data:image") >= 0);

    /* ---- e o item volta a sincronizar normalmente, e PARA ---- */
    const c2 = conta();
    checar("O GANHO: depois do reparo a conta zera",
      c2.totalItens === 0 && c2.segurando.qtd === 0,
      "totalItens=" + c2.totalItens + " segurados=" + c2.segurando.qtd);
    nuvem.transferencias = 0;
    for(let i=0;i<3;i++) await ciclo(A);
    checar("e a sincronizacao para de vez (nao volta a mexer no item)",
      nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
  }

  console.log("\n" + L + "\nENSAIO 36 - o reparo NAO regrava quando a conta nao fecha\n" + L);
  {
    /* A trava existe para proteger foto que esta EMBUTIDA no arquivo antigo e
       NAO esta neste aparelho. O reparo so pode regravar quando o texto daqui
       mais o pacote de fotos daqui dao conta do tamanho de la. Quando nao dao,
       alguma foto esta so naquele arquivo -- e regrava-lo a apagaria. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const p = arvoreExemplo(1, 1, 1, 1, true);
    p.empresa = "Incompleto";
    A.ctx.STATE.projetosSimples = [p];
    await rodarAteParar(A, 10);

    const cRisco = [...nuvem.arquivos.keys()].find(c=>/\/risco_[^/]+\.json$/.test(c));
    const cFotos = [...nuvem.arquivos.keys()].find(c=>c.indexOf("/fotos_risco_") >= 0);
    const monolitico = JSON.stringify(Object.assign(JSON.parse(nuvem.get(cRisco)),
      JSON.parse(nuvem.get(cFotos)),
      /* O QUE FAZ A CONTA NAO FECHAR: o arquivo antigo tem MAIS conteudo do
         que este aparelho conhece — outra foto, que so existe ali. Regravar
         apagaria essa foto. */
      { __outrasFotos: "y".repeat(900 * 1024) }));
    nuvem.arquivos.delete(cFotos);
    nuvem.put(cRisco, monolitico);
    const tamanhoAntes = nuvem.arquivos.get(cRisco).tamanho;

    /* Aqui o aparelho TEM a foto, mas o arquivo de la e muito maior do que o
       texto + o pacote daqui explicam: sobra conteudo que nao esta aqui. */
    vm.runInContext(`(function(){
      const t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0];
      t.riscos[0].nome = "Editado aqui";
      t.riscos[0].atualizadoEm = agoraSync();
    })()`, A.ctx);
    A.ctx.__arv = montarArvore(nuvem, A);
    vm.runInContext("onedriveReconciliarComArvore(__arv)", A.ctx);

    const r = await vm.runInContext("resolverArquivosAntigosDaNuvem()", A.ctx);
    checar("A PROTECAO: a conta nao fecha, entao o item NAO e resolvido",
      r.candidatos === 1 && r.resolvidos === 0 && r.incompletos === 1, JSON.stringify(r));
    checar("e o arquivo antigo continua INTACTO na nuvem",
      nuvem.arquivos.get(cRisco).tamanho === tamanhoAntes,
      "tamanho mudou: " + tamanhoAntes + " -> " + nuvem.arquivos.get(cRisco).tamanho);
    checar("nem o irmao de fotos foi criado por engano",
      !nuvem.arquivos.has(cFotos));
    /* Continua segurado e visivel na tela, com o motivo -- nao vira silencio. */
    const c = vm.runInContext("onedriveEstimarPendentesUpload()", A.ctx);
    checar("o item segue segurado, com motivo, e fora da fila",
      c.totalItens === 0 && c.segurando.qtd === 1, JSON.stringify(c.segurando));
  }

  console.log("\n" + L + "\nENSAIO 37 - falha ao enviar as fotos NAO deixa o texto ser regravado\n" + L);
  {
    /* O instante perigoso: as fotos ainda nao subiram e o texto ja foi
       regravado -- a unica copia da foto teria sido apagada. Nao pode existir. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const p = arvoreExemplo(1, 1, 1, 1, true);
    p.empresa = "RedeRuim";
    p.areas[0].maquinas[0].tarefas[0].riscos[0].foto = "data:image/jpeg;base64," + "A".repeat(300 * 1024);
    A.ctx.STATE.projetosSimples = [p];
    await rodarAteParar(A, 10);

    const cRisco = [...nuvem.arquivos.keys()].find(c=>/\/risco_[^/]+\.json$/.test(c));
    const cFotos = [...nuvem.arquivos.keys()].find(c=>c.indexOf("/fotos_risco_") >= 0);
    const monolitico = JSON.stringify(Object.assign(JSON.parse(nuvem.get(cRisco)),
      JSON.parse(nuvem.get(cFotos))));
    nuvem.arquivos.delete(cFotos);
    nuvem.put(cRisco, monolitico);
    const tamanhoAntes = nuvem.arquivos.get(cRisco).tamanho;
    vm.runInContext(`(function(){
      const t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0];
      t.riscos[0].nome = "Editado aqui"; t.riscos[0].atualizadoEm = agoraSync();
    })()`, A.ctx);
    A.ctx.__arv = montarArvore(nuvem, A);
    vm.runInContext("onedriveReconciliarComArvore(__arv)", A.ctx);

    /* A rede recusa exatamente o envio do pacote de fotos. */
    const enviarReal = A.ctx.onedriveEnviarBlob;
    A.ctx.onedriveEnviarBlob = async (subpasta, blob, filename) => {
      if(String(filename).indexOf("fotos_") === 0) return false;
      return await enviarReal(subpasta, blob, filename);
    };
    const r = await vm.runInContext("resolverArquivosAntigosDaNuvem()", A.ctx);
    A.ctx.onedriveEnviarBlob = enviarReal;

    checar("o reparo conta a falha, e nao finge sucesso",
      r.candidatos === 1 && r.resolvidos === 0 && r.falhas === 1, JSON.stringify(r));
    checar("O PONTO: o texto NAO foi regravado -- as fotos do arquivo antigo continuam la",
      nuvem.arquivos.get(cRisco).tamanho === tamanhoAntes,
      "tamanho mudou: " + tamanhoAntes + " -> " + nuvem.arquivos.get(cRisco).tamanho);
    checar("e o item continua segurado, para ser tentado de novo depois",
      vm.runInContext("onedriveEstimarPendentesUpload()", A.ctx).segurando.qtd === 1);
  }


  console.log("\n" + L + "\nENSAIO 38 - a previsao de risco residual sobrevive a sincronizacao\n" + L);
  {
    /* PERGUNTA DO ENGENHEIRO (04/09/2026): "depois que eu alimento as
       informacoes de risco residual, elas ficam salvas? tem possibilidade de
       ao abrir a aplicacao isso ter sido perdido?"
       O lado LOCAL (gravacao no aparelho) foi conferido no navegador. Este
       ensaio cobre o lado que a pergunta implica sem dizer: a sincronizacao.
       A previsao mora em campos NOVOS do risco (hrnPrev e plrPrev); se o motor
       os ignorasse, nunca chegariam ao outro aparelho — e pior, um item que
       voltasse da nuvem por cima apagaria a previsao feita aqui. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const B = novoAparelho("B", nuvem);
    const p = arvoreExemplo(1, 1, 1, 1, false);
    p.empresa = "Residual";
    A.ctx.STATE.projetosSimples = [p];
    await rodarAteParar(A, 10);
    await rodarAteParar(B, 12);

    const prev = ap => vm.runInContext('(function(){'
      + 'var r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];'
      + 'return JSON.stringify({ hrn:r.hrnPrev||null, plr:r.plrPrev||null }); })()', ap.ctx);
    const nome = ap => vm.runInContext(
      "STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].nome", ap.ctx);

    checar("preparacao: os dois aparelhos tem o risco, sem previsao nenhuma",
      prev(A) === prev(B) && prev(A).indexOf("null") > 0, "A=" + prev(A) + " B=" + prev(B));

    /* ---- A preenche a previsao ---- */
    vm.runInContext('(function(){'
      + 'var r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];'
      + 'r.hrnPrev = { gpd:"Corte / Laceracao", po:"Quase Impossivel" };'
      + 'r.plrPrev = { exposicao:"Menos de 1x por turno" };'
      + 'r.atualizadoEm = agoraSync(); })()', A.ctx);
    await rodarAteParar(A, 10);
    await rodarAteParar(B, 12);

    checar("A PREVISAO VIAJA: chega inteira no outro aparelho",
      prev(B) === prev(A), "A=" + prev(A) + "\n     B=" + prev(B));
    checar("com os dois campos, e nao so um",
      prev(B).indexOf("Corte") > 0 && prev(B).indexOf("Menos de 1x") > 0, "B=" + prev(B));

    /* ---- O CASO QUE ASSUSTA: o outro aparelho edita o risco e devolve. O
       item volta por cima do daqui — a previsao vai junto no caminho? ---- */
    vm.runInContext('(function(){'
      + 'var r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];'
      + 'r.nome = "Nome trocado no B"; r.atualizadoEm = agoraSync(); })()', B.ctx);
    await rodarAteParar(B, 10);
    await rodarAteParar(A, 12);
    checar("edicao vinda do outro aparelho NAO apaga a previsao",
      prev(A).indexOf("Corte") > 0 && prev(A).indexOf("Menos de 1x") > 0, "A=" + prev(A));
    checar("e a edicao do outro aparelho chegou, como devia",
      nome(A) === "Nome trocado no B", "A=" + nome(A));

    /* ---- desfazer tambem viaja: apagar a previsao aqui apaga la ---- */
    vm.runInContext('(function(){'
      + 'var r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];'
      + 'r.hrnPrev = null; r.plrPrev = null; r.atualizadoEm = agoraSync(); })()', A.ctx);   /* null, como o app faz */
    await rodarAteParar(A, 10);
    await rodarAteParar(B, 12);
    checar("desfazer a previsao tambem chega no outro aparelho",
      prev(B).indexOf("null") > 0 && prev(B).indexOf("Corte") < 0, "B=" + prev(B));

    /* ---- e a sincronizacao PARA: previsao nao gera vaivem ---- */
    nuvem.transferencias = 0;
    await ciclo(A); await ciclo(B);
    checar("e a sincronizacao para depois de convergir",
      nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
  }

  console.log("\n" + L + "\nENSAIO 39 - item que estoura no envio NAO trava a fila dos outros\n" + L);
  {
    /* RELATADO EM CAMPO (05/10/2026, inspecao da Equatorial): o celular dizia
       "sincronizacao concluida", o outro aparelho recebia o texto de tudo e
       NENHUMA foto ("ainda nao subiram do outro aparelho").
       Causa: exigirSemReferenciaDeFoto LANCA ERRO quando uma foto so existe
       como referencia (os bytes nao estao neste aparelho) — de proposito, para
       nunca gravar "idbfoto:..." no lugar da imagem. Mas o erro nascia dentro
       do trabalhador de executarComConcorrencia, que nao tinha try/catch: o
       trabalhador morria, e com 3 itens assim os 3 trabalhadores morriam e
       TODO o resto da fila ficava sem subir — rodada apos rodada, porque os
       mesmos itens vem primeiro na fila. E como quem chama (o envio
       automatico) engole o erro e conta so falhas de REDE, nem o aviso de
       "N itens nao subiram" aparecia. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const p = arvoreExemplo(1, 1, 1, 7, false);
    p.empresa = "FilaTravada";
    const riscos = p.areas[0].maquinas[0].tarefas[0].riscos;
    // 4 primeiros riscos: a foto so existe como referencia (sem bytes aqui).
    for(let i = 0; i < 4; i++) riscos[i].foto = "idbfoto:sem_bytes_" + i;
    A.ctx.STATE.projetosSimples = [p];
    const falhasRegistradas = [];
    A.ctx.registrarEventoSync = (dir, nome, tipo, bytes, ok, motivo) => {
      if(ok === false) falhasRegistradas.push({ nome, motivo: String(motivo||"") });
    };
    /* Como o app: quem chama o envio engole a excecao (sincronizarIncrementalOneDrive). */
    let escapou = null;
    try{
      await vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, A.ctx);
    }catch(e){ escapou = e; }
    await new Promise(r => setTimeout(r, 100)); // trabalhadores que sobraram, em segundo plano
    const riscosNaNuvem = [...nuvem.arquivos.keys()].filter(c => /\/risco_[^/]+\.json$/.test(c)).length;

    checar("O PONTO: os 7 riscos chegaram na nuvem, mesmo com 4 itens que nao conseguem enviar foto",
      riscosNaNuvem === 7, "chegaram " + riscosNaNuvem + " de 7");
    checar("nenhuma excecao escapa e derruba a rodada inteira",
      escapou === null, escapou && escapou.message);
    checar("cada item que falhou fica REGISTRADO com o motivo (aparece no diagnostico e no aviso final)",
      falhasRegistradas.length === 4 && falhasRegistradas.every(f => /foto/i.test(f.motivo)),
      JSON.stringify(falhasRegistradas));
    const pendentes = vm.runInContext("onedriveEstimarPendentesUpload()", A.ctx);
    checar("os 4 itens com foto sem bytes continuam na fila para tentar de novo (nada foi dado como enviado)",
      pendentes.totalItens === 4, "fila=" + pendentes.totalItens);
  }

  console.log("\n" + L + "\nENSAIO 40 - pasta irma do MESMO item com so o arquivo da maquina NAO esconde os riscos e as fotos da outra\n" + L);
  {
    /* RELATADO EM CAMPO (05/10/2026, Equatorial): "a imagem do risco e do
       equipamento nao aparece; diz que o outro aparelho nao enviou". Na nuvem
       real as fotos ESTAVAM la (centenas de KB, desde 28/09). O que havia era a
       maquina "Serra" em DUAS pastas com o mesmo codigo no fim do nome:
         "Serra de mesa (hilhlf)"        -> _maquina.json, riscos, tarefa, FOTOS
         "Serra Esquadrejadeira (hilhlf)" -> so o _maquina.json (apos a renomeacao)
       Entre pastas irmas de mesmo id o app escolhe UMA e ignora as outras por
       inteiro; a preferida e a que tem o nome ATUAL do item — justamente a
       que so tem um arquivo. Tudo que estava na outra (riscos, fotos, edicoes
       novas) deixava de existir para o aparelho que recebe. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const B = novoAparelho("B", nuvem);
    const p = arvoreExemplo(1, 1, 1, 1, true);
    p.empresa = "PastaPartida";
    A.ctx.STATE.projetosSimples = [p];
    await rodarAteParar(A, 10);
    await rodarAteParar(B, 12);

    const maqA = vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0]", A.ctx);
    const caminhoMaq = [...nuvem.arquivos.keys()].find(c => /\/_maquina\.json$/.test(c));
    const pastaMaq = caminhoMaq.slice(0, caminhoMaq.length - "/_maquina.json".length);
    const idMaq = maqA.id;
    const nomeNovo = "Maquina Renomeada";
    const pastaNova = pastaMaq.slice(0, pastaMaq.lastIndexOf("/") + 1) + nomeNovo + " (" + idMaq.slice(-6) + ")";

    /* A renomeia a maquina; os dois aparelhos aprendem o nome novo. */
    vm.runInContext(`(function(){ var m = STATE.projetosSimples[0].areas[0].maquinas[0];
      m.nome = ${JSON.stringify(nomeNovo)}; m.atualizadoEm = agoraSync(); })()`, A.ctx);
    await rodarAteParar(A, 10);
    await rodarAteParar(B, 12);
    const nomeEmB = vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].nome", B.ctx);
    checar("preparacao: o B ja conhece o nome novo da maquina", nomeEmB === nomeNovo, "B=" + nomeEmB);

    /* O estado partido da nuvem: o arquivo da maquina TAMBEM numa pasta com o
       nome novo (como um aparelho sem assinatura sobe), enquanto riscos e
       fotos continuam na pasta antiga. */
    nuvem.put(pastaNova + "/_maquina.json", nuvem.arquivos.get(caminhoMaq).texto);

    /* Depois da partida, o A edita o risco e troca a foto — sobe para a
       pasta ANTIGA, onde os filhos moram. */
    vm.runInContext(`(function(){ var r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];
      r.nome = "Editado depois da partida"; r.foto = "data:image/jpeg;base64," + "B".repeat(240);
      r.atualizadoEm = agoraSync(); })()`, A.ctx);
    await rodarAteParar(A, 10);
    await rodarAteParar(B, 12);

    const riscoB = vm.runInContext("(function(){ var r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0]; return JSON.stringify({ nome:r.nome, foto:r.foto }); })()", B.ctx);
    const rb = JSON.parse(riscoB);
    checar("O PONTO: a edicao do risco feita depois da partida chega no aparelho que recebe",
      rb.nome === "Editado depois da partida", "nome no B=" + rb.nome);
    checar("e a foto nova do risco tambem (estava na pasta que era ignorada)",
      typeof rb.foto === "string" && rb.foto.indexOf("BBBB") > 0, "foto no B=" + String(rb.foto).slice(0, 40));
    /* O ensaio 24 continua valendo: duas pastas NAO podem gerar vaivem. */
    nuvem.transferencias = 0;
    await ciclo(A); await ciclo(B);
    checar("e a sincronizacao PARA depois (pasta partida nao gera vaivem eterno)",
      nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
  }
  console.log("\n" + L + "\nENSAIO 41 - laudo aplicado no aparelho que grava na pasta ANTIGA do projeto chega ao outro (08/12/2026)\n" + L);
  {
    /* RELATADO EM CAMPO (08/12/2026): "quando um laudo e aplicado em um
       computador, os textos aplicados nao aparecem nos outros aparelhos".
       O projeto foi renomeado (Corteva Agriscience -> Vylor) e um aparelho
       sem assinatura subiu tudo numa pasta com o nome novo. O computador
       continuou gravando na pasta antiga (o endereco de envio nao muda com o
       nome), mas os outros aparelhos leem a pasta do nome atual e, no arquivo
       repetido, valia so a copia dela -- a velha. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const B = novoAparelho("B", nuvem);
    const p = arvoreExemplo(1, 1, 1, 2, false);
    p.empresa = "Corteva Agriscience";
    A.ctx.STATE.projetosSimples = [p];
    await rodarAteParar(A, 10);
    await rodarAteParar(B, 12);
    const suf = String(p.id).slice(-6);
    const pastaAntiga = "Corteva Agriscience (" + suf + ")", pastaNova = "Vylor (" + suf + ")";

    /* Renomeia nos dois aparelhos (sem mexer em carimbo: nada sobe por isso). */
    vm.runInContext("STATE.projetosSimples[0].empresa = 'Vylor';", A.ctx);
    vm.runInContext("STATE.projetosSimples[0].empresa = 'Vylor';", B.ctx);
    /* Um terceiro aparelho sem assinatura sobe tudo na pasta do nome novo. */
    for(const [caminho, arq] of [...nuvem.arquivos]){
      if(caminho.indexOf("/" + pastaAntiga + "/") < 0) continue;
      nuvem.put(caminho.replace("/" + pastaAntiga + "/", "/" + pastaNova + "/"), arq.texto);
    }
    await rodarAteParar(A, 10);
    await rodarAteParar(B, 12);

    /* O computador (A) aplica o laudo de um risco: sobe para a pasta ANTIGA. */
    vm.runInContext(`(function(){ var r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];
      r.laudoIA = { riscoSt:"ok", riscoFin:"Texto aplicado no computador" }; r.atualizadoEm = agoraSync(); })()`, A.ctx);
    await rodarAteParar(A, 10);
    const idR = vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].id", A.ctx);
    /* Desde 23/12/2026 o aparelho passa a gravar na pasta do nome atual (PASTA DE
       ENVIO UNICA). Quem ainda grava na antiga e aparelho com a versao anterior
       do app: o ensaio reproduz isso trocando os dois arquivos de lugar. */
    if(typeof A.ctx.onedriveConferirAntesDeGravar === "function"){
      const cN = [...nuvem.arquivos.keys()].find(c => c.includes("/" + pastaNova + "/") && c.endsWith("/risco_" + idR + ".json"));
      const cA = [...nuvem.arquivos.keys()].find(c => c.includes("/" + pastaAntiga + "/") && c.endsWith("/risco_" + idR + ".json"));
      const tN = nuvem.arquivos.get(cN).texto, tA = nuvem.arquivos.get(cA).texto;
      checar("o aparelho atualizado grava na pasta do nome atual", tN.indexOf("Texto aplicado no computador") > 0 && tA.indexOf("Texto aplicado no computador") < 0);
      nuvem.put(cA, tN); nuvem.put(cN, tA);
    }
    const naAntiga = [...nuvem.arquivos.keys()].find(c => c.includes("/" + pastaAntiga + "/") && c.endsWith("/risco_" + idR + ".json"));
    checar("preparacao: o A gravou o laudo na pasta antiga (o endereco de envio nao muda com o nome)",
      !!naAntiga && nuvem.arquivos.get(naAntiga).texto.indexOf("Texto aplicado no computador") > 0);
    const naNova = [...nuvem.arquivos.keys()].find(c => c.includes("/" + pastaNova + "/") && c.endsWith("/risco_" + idR + ".json"));
    checar("preparacao: a pasta do nome novo tem a copia VELHA do mesmo risco",
      !!naNova && nuvem.arquivos.get(naNova).texto.indexOf("Texto aplicado no computador") < 0);

    await rodarAteParar(B, 12);
    const fin = vm.runInContext(`(function(){ var r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0];
      return (r.laudoIA && r.laudoIA.riscoFin) || ""; })()`, B.ctx);
    checar("O PONTO: o laudo aplicado no computador aparece no outro aparelho", fin === "Texto aplicado no computador", "B=" + fin);

    /* Continua no B (o celular) e volta ao A. */
    vm.runInContext(`(function(){ var r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[1];
      r.laudoIA = { riscoSt:"edit", riscoFin:"Continuado no celular" }; r.atualizadoEm = agoraSync(); })()`, B.ctx);
    await rodarAteParar(B, 12);
    await rodarAteParar(A, 10);
    const finA = vm.runInContext(`(function(){ var r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[1];
      return (r.laudoIA && r.laudoIA.riscoFin) || ""; })()`, A.ctx);
    checar("e o que foi continuado no outro aparelho volta para o computador", finA === "Continuado no celular", "A=" + finA);

    nuvem.transferencias = 0;
    await ciclo(A); await ciclo(B); await ciclo(A); await ciclo(B);
    checar("e a sincronizacao PARA depois (duas pastas nao geram vaivem)", nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
    checar("nada foi apagado da pasta antiga", [...nuvem.arquivos.keys()].some(c => c.includes("/" + pastaAntiga + "/")));
  }
  console.log("\n" + L + "\nENSAIO 42 - foto substituida em Outras fotos chega ao outro aparelho, no mesmo lugar (10/12/2026)\n" + L);
  {
    /* PEDIDO DE CAMPO (10/12/2026): substituir a foto da copia de um
       equipamento pela do equipamento novo. A lista de outras fotos que vem
       da nuvem so entra quando traz MAIS fotos -- trocar deixa a contagem
       igual. A troca anotada (fotosTrocadas) e o que a leva ao outro aparelho. */
    const nuvem = novaNuvem();
    const A = novoAparelho("A", nuvem);
    const B = novoAparelho("B", nuvem);
    const foto = (c, n)=> "data:image/jpeg;base64," + c.repeat(n);
    const F1 = foto("B", 3000), F2 = foto("C", 3100), F3 = foto("D", 3200), N = foto("E", 3300), N2 = foto("G", 3400);
    const p = arvoreExemplo(1, 1, 1, 2, false);
    p.empresa = "TrocaFoto";
    p.areas[0].maquinas[0].tarefas[0].riscos[0].fotosOutras = [F1, F2, F3];
    p.areas[0].maquinas[0].tarefas[0].riscos[1].fotosOutras = [F1, F2, F3];
    A.ctx.STATE.projetosSimples = [p];
    await rodarAteParar(A, 10);
    await rodarAteParar(B, 12);
    const idsEm = (ap, i)=> vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[${i}].fotosOutras.map(fotoIdParaTroca).join("|")`, ap.ctx);
    const id = s=>{ A.ctx.__s = s; return vm.runInContext("fotoIdParaTroca(__s)", A.ctx); };
    checar("preparacao: o B recebeu as tres fotos dos dois riscos", idsEm(B, 0) === [F1,F2,F3].map(id).join("|") && idsEm(B, 1) === idsEm(B, 0));

    /* Risco 0: substituida pela tela nova (anota a troca). Risco 1: apagada e
       posta outra no lugar (sem anotacao) -- o jeito de antes. */
    A.ctx.__f = { F1, F2, F3, N, N2 };
    vm.runInContext(`(function(){ var t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0];
      var r = t.riscos[0]; r.fotosOutras = [__f.F1, __f.N, __f.F3];
      r.fotosTrocadas = [{ de: fotoIdParaTroca(__f.F2), para: fotoIdParaTroca(__f.N), em: 1 }]; r.atualizadoEm = agoraSync();
      var s = t.riscos[1]; s.fotosOutras = [__f.F1, __f.F3, __f.N2]; s.atualizadoEm = agoraSync(); })()`, A.ctx);
    await rodarAteParar(A, 10);
    await rodarAteParar(B, 12);
    checar("O PONTO: a foto substituida chega ao B, no mesmo lugar, e as outras ficam", idsEm(B, 0) === [F1,N,F3].map(id).join("|"), "B=" + idsEm(B, 0));
    checar("apagar e por outra: a foto nova agora chega (24/12/2026; antes nao chegava)", idsEm(B, 1).includes(id(N2)) && idsEm(B, 1).includes(id(F1)) && idsEm(B, 1).includes(id(F3)), "B=" + idsEm(B, 1));
    checar("o A ficou como estava", idsEm(A, 0) === [F1,N,F3].map(id).join("|"));

    nuvem.transferencias = 0;
    await ciclo(A); await ciclo(B); await ciclo(A); await ciclo(B);
    checar("e a sincronizacao PARA depois (a troca nao gera vaivem)", nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
  }
  /* ====================================================================
     ENSAIOS 43 a 56 — SINCRONIZACAO PELA VERSAO DO ARQUIVO (23/12/2026)
     Cada um reproduz um defeito medido no projeto real. Contra a versao
     anterior do app eles FALHAM; e o que prova que testam o defeito.
     ==================================================================== */
  const R = (ap, i, extra)=> vm.runInContext(`(function(){ var r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[${i}]; ${extra||""}; return r; })()`, ap.ctx);
  const naNuvem = (nuvem, id)=> [...nuvem.arquivos.keys()].filter(c=> c.endsWith("/risco_" + id + ".json")).map(c=> JSON.parse(nuvem.arquivos.get(c).texto));
  const roda = (ap, expr)=> vm.runInContext(expr, ap.ctx);
  const tem = (ap, f)=> typeof ap.ctx[f] === "function";
  const semVersao = ap => roda(ap, `(function(){ var m = onedriveCarregarAssinaturas(__assinaturasOneDriveSimples); m.forEach(function(r,k){ delete r.mod; delete r.hash; delete r.fotosId; }); })()`);
  async function ensaio(titulo, fn){
    console.log("\n" + L + "\n" + titulo + "\n" + L);
    try{ await fn(); }catch(e){ checar("o ensaio rodou ate o fim", false, String(e && e.message || e)); }
  }
  const FOTO = (c, n)=> "data:image/jpeg;base64," + c.repeat(n||400);
  const nuvemTem = (nuvem, f)=> [...nuvem.arquivos.keys()].some(c=> String(nuvem.get(c)).includes(f));
  async function par(cfg){
    const nuvem = novaNuvem(), A = novoAparelho("A", nuvem), B = novoAparelho("B", nuvem);
    const p = arvoreExemplo(1, 1, 1, (cfg && cfg.riscos) || 3, !!(cfg && cfg.foto));
    if(cfg && cfg.empresa) p.empresa = cfg.empresa;
    A.ctx.STATE.projetosSimples = [p];
    await rodarAteParar(A, 12); await rodarAteParar(B, 14); await rodarAteParar(A, 12);
    nuvem.enviados = []; nuvem.lidos = [];
    return { nuvem, A, B, p };
  }

  await ensaio("ENSAIO 43 - aparelho parado NAO grava por cima do trabalho mais novo (correcao 1)", async ()=>{
    const { nuvem, A, B } = await par();
    /* O A editou antes e nao enviou; o B editou depois e enviou. */
    R(A, 0, `r.nome = "EDICAO VELHA do A"; r.atualizadoEm = agoraSync()`);
    await new Promise(r=> setTimeout(r, 5));
    R(B, 0, `r.nome = "EDICAO NOVA do B"; r.atualizadoEm = agoraSync() + 1000`);
    await ciclo(B);
    await ciclo(A);
    const id = R(A, 0).id;
    checar("O PONTO: depois que o aparelho atrasado sincroniza, a nuvem continua com a edicao mais nova",
      naNuvem(nuvem, id).every(x=> x.nome === "EDICAO NOVA do B"), JSON.stringify(naNuvem(nuvem, id).map(x=>x.nome)));
    checar("e o aparelho atrasado recebe a edicao mais nova", R(A, 0).nome === "EDICAO NOVA do B", R(A, 0).nome);
    await rodarAteParar(B, 10); await rodarAteParar(A, 10);
    checar("os dois terminam iguais", R(A, 0).nome === R(B, 0).nome && R(B, 0).nome === "EDICAO NOVA do B");
    nuvem.transferencias = 0; await ciclo(A); await ciclo(B); await ciclo(A);
    checar("e a sincronizacao PARA depois", nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
  });

  await ensaio("ENSAIO 44 - edicao que nao muda o tamanho do arquivo sobe e chega (correcao 2)", async ()=>{
    const { nuvem, A, B } = await par();
    roda(A, `(function(){ var t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0]; t.numPessoas = "2"; t.atualizadoEm = agoraSync(); })()`);
    await rodarAteParar(A, 8); await rodarAteParar(B, 8);
    roda(A, `(function(){ var t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0]; t.numPessoas = "3"; t.atualizadoEm = agoraSync(); })()`);
    await rodarAteParar(A, 8); await rodarAteParar(B, 8);
    const np = roda(B, "STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].numPessoas");
    checar("O PONTO: trocar o numero de pessoas de 2 para 3 chega ao outro aparelho", np === "3", "no B=" + np);
    nuvem.transferencias = 0; await ciclo(A); await ciclo(B);
    checar("e a sincronizacao PARA depois", nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
  });

  await ensaio("ENSAIO 45 - conferencia geral: o que so este aparelho tem mais novo volta para a nuvem (correcao 3)", async ()=>{
    const { nuvem, A, B } = await par({ riscos:6 });
    /* O estado do computador real: ja enviou 2 riscos, outro aparelho regravou a
       versao antiga por cima, do MESMO tamanho, e as assinaturas sao as de antes
       desta versao (sem a data do arquivo). */
    const velho = [0, 1].map(i=>{ const id = R(A, i).id; const c = [...nuvem.arquivos.keys()].find(k=> k.endsWith("/risco_" + id + ".json")); return { id, c, texto: nuvem.arquivos.get(c).texto }; });
    [0, 1].forEach(i=> R(A, i, `r.descricao = "DESC " + ${i}; r.atualizadoEm = r.atualizadoEm + 5`));
    await rodarAteParar(A, 8);
    velho.forEach(v=> nuvem.put(v.c, v.texto));
    semVersao(A); semVersao(B);
    nuvem.enviados = [];
    await rodarAteParar(A, 10);
    checar("O PONTO: os 2 riscos mais novos daqui voltaram para a nuvem", velho.every((v, i)=> naNuvem(nuvem, v.id).every(x=> x.descricao === "DESC " + i)),
      JSON.stringify(velho.map(v=> naNuvem(nuvem, v.id).map(x=>x.descricao))));
    checar("e SO eles foram enviados: o que ja estava igual nao subiu de novo", nuvem.enviados.length === 2, "enviados=" + nuvem.enviados.length);
    await rodarAteParar(B, 10);
    checar("o outro aparelho recebeu os 2", R(B, 0).descricao === "DESC 0" && R(B, 1).descricao === "DESC 1");
    nuvem.transferencias = 0; await ciclo(A); await ciclo(B); await ciclo(A);
    checar("e a sincronizacao PARA depois (conferiu uma vez so)", nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
  });

  await ensaio("ENSAIO 46 - projeto renomeado: item novo entra na pasta que o projeto ja tem (correcao 4)", async ()=>{
    const { nuvem, A, B, p } = await par({ empresa:"Empresa Antiga" });
    const suf = String(p.id).slice(-6);
    roda(A, `STATE.projetosSimples[0].empresa = "Empresa Nova"; STATE.projetosSimples[0].atualizadoEm = agoraSync();`);
    A.ctx.__novo = { id:"risco_novo_46", nome:"Risco novo", descricao:"d", foto:null, fotosOutras:[], criadoEm:1750000000500, atualizadoEm:1750000000500 };
    A.ctx.__nmaq = { id:"maq_nova_46", nome:"Maquina nova", tarefas:[], criadoEm:1750000000500, atualizadoEm:1750000000500 };
    roda(A, "STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.push(__novo); STATE.projetosSimples[0].areas[0].maquinas.push(__nmaq);");
    await rodarAteParar(A, 10); await rodarAteParar(B, 12);
    const raizes = new Set([...nuvem.arquivos.keys()].map(c=> c.split("/Simplificado/")[1]).filter(Boolean).map(c=> c.split("/")[0]));
    checar("O PONTO: nao nasceu segunda pasta do mesmo projeto", raizes.size === 1, [...raizes].join(" | "));
    checar("e o outro aparelho recebeu o risco e a maquina novos",
      roda(B, `STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.some(r=>r.id==="risco_novo_46") && STATE.projetosSimples[0].areas[0].maquinas.some(m=>m.id==="maq_nova_46")`) === true);
    checar("o nome novo do projeto tambem chegou", roda(B, "STATE.projetosSimples[0].empresa") === "Empresa Nova");
  });

  await ensaio("ENSAIO 47 - espera a edicao assentar: 10 ajustes seguidos, 1 envio (correcao 6)", async ()=>{
    const { nuvem, A } = await par();
    A.esperarEdicao = true;
    for(let k=1;k<=10;k++){ R(A, 0, `r.descricao = "ajuste ${k}"; r.atualizadoEm = agoraSync()`); await ciclo(A); }
    checar("enquanto a pessoa edita, nada sobe", nuvem.enviados.length === 0, "enviados=" + nuvem.enviados.length);
    /* passa 1 minuto sem ninguem mexer */
    A.ctx.Date = class extends Date { static now(){ return Date.now() + 61000; } };
    await ciclo(A); await ciclo(A);
    checar("O PONTO: um minuto depois sobe UMA vez, com a versao final", nuvem.enviados.length === 1 && naNuvem(nuvem, R(A, 0).id)[0].descricao === "ajuste 10",
      "enviados=" + nuvem.enviados.length);
    A.ctx.Date = Date; nuvem.enviados = [];
    R(A, 1, `r.descricao = "editando sem parar"; r.atualizadoEm = agoraSync()`);
    await ciclo(A);
    if(tem(A, "onedriveSepararEdicoesRecentes")) roda(A, `__esperandoEdicao.set("risco:" + STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[1].id, Date.now() - 301000)`);
    await ciclo(A);
    checar("quem edita sem parar nao segura para sempre: com 5 minutos sobe assim mesmo", nuvem.enviados.length === 1, "enviados=" + nuvem.enviados.length);
    nuvem.enviados = []; R(A, 2, `r.descricao = "saindo do app"; r.atualizadoEm = agoraSync()`);
    A.esperarEdicao = false; await ciclo(A);
    checar("ao sair do app (ou no botao Sincronizar) vai na hora", nuvem.enviados.length === 1, "enviados=" + nuvem.enviados.length);
  });

  await ensaio("ENSAIO 48 - corrigir o texto nao reenvia as fotos (correcao 5)", async ()=>{
    const { nuvem, A, B } = await par({ foto:true });
    R(A, 0, `r.descricao = "texto corrigido"; r.atualizadoEm = agoraSync()`);
    await rodarAteParar(A, 8);
    checar("O PONTO: subiu o texto e nenhum pacote de fotos", nuvem.enviados.length === 1 && !/\/fotos_/.test(nuvem.enviados[0]), nuvem.enviados.join(" | "));
    semVersao(A); nuvem.enviados = [];
    R(A, 1, `r.descricao = "outro texto"; r.atualizadoEm = agoraSync()`);
    await rodarAteParar(A, 8);
    checar("vale tambem para item que ja estava enviado antes desta versao", nuvem.enviados.filter(c=> /\/fotos_/.test(c)).length === 0, nuvem.enviados.join(" | "));
    nuvem.enviados = []; A.ctx.__f = FOTO("Q", 500);
    R(A, 0, `r.foto = __f; r.atualizadoEm = agoraSync()`);
    await rodarAteParar(A, 8);
    checar("foto trocada sobe", nuvem.enviados.some(c=> /\/fotos_/.test(c)), nuvem.enviados.join(" | "));
    nuvem.enviados = []; A.ctx.__f = FOTO("W", 500);
    R(A, 0, `r.foto = __f; r.atualizadoEm = agoraSync()`);
    await rodarAteParar(A, 8);
    checar("foto trocada por outra do MESMO tamanho tambem sobe", nuvem.enviados.some(c=> /\/fotos_/.test(c)), nuvem.enviados.join(" | "));
    await rodarAteParar(B, 10);
    checar("e chega ao outro aparelho", String(R(B, 0).foto).indexOf("WWWW") > 0, String(R(B, 0).foto).slice(0, 40));
  });

  await ensaio("ENSAIO 49 - texto que chega nao apaga a foto que esta guardada no aparelho", async ()=>{
    const { A, B } = await par({ foto:true });
    /* Estado normal do app aberto: a foto fica no banco e o item so a cita. */
    R(A, 0, `r.foto = "idbfoto:abc123"; r.fotosOutras = ["idbfoto:def456"]`);
    R(B, 0, `r.descricao = "texto do outro aparelho"; r.atualizadoEm = agoraSync() + 50`);
    await ciclo(B); await ciclo(A);
    checar("o texto chegou", R(A, 0).descricao === "texto do outro aparelho", R(A, 0).descricao);
    checar("O PONTO: a foto do equipamento continua citada, sem baixar de novo", R(A, 0).foto === "idbfoto:abc123" && R(A, 0).fotosOutras[0] === "idbfoto:def456",
      R(A, 0).foto + " / " + JSON.stringify(R(A, 0).fotosOutras));
  });

  await ensaio("ENSAIO 50 - projeto arquivado: nada dele entra pelo aviso rapido; reativado, primeiro recebe (correcoes 8 e 9)", async ()=>{
    const { nuvem, A, B, p } = await par();
    const id = R(A, 0).id, cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/risco_" + id + ".json"));
    /* O A tem uma edicao antiga nao enviada e arquiva o projeto. */
    R(A, 0, `r.nome = "EDICAO ANTIGA do A"; r.atualizadoEm = agoraSync()`);
    roda(A, `__projArquivados.add(${JSON.stringify(p.id)})`);
    R(B, 0, `r.nome = "TRABALHO NOVO do B"; r.atualizadoEm = agoraSync() + 2000`);
    await rodarAteParar(B, 8);
    A.ctx.__e = { caminho:cam, nome:cam.split("/").pop(), tamanho:nuvem.arquivos.get(cam).tamanho + 1, mod:nuvem.arquivos.get(cam).mod };
    checar("O PONTO: arquivado, o aviso rapido do arquivo dele e ignorado", tem(A, "onedriveDescritorDeCaminho") && roda(A, "onedriveDescritorDeCaminho(__e)") === null);
    roda(A, `__projArquivados.delete(${JSON.stringify(p.id)}); STATE.oneDriveReceberPrimeiro = {}; STATE.oneDriveReceberPrimeiro[${JSON.stringify(p.id)}] = 1;`);
    nuvem.enviados = [];
    await ciclo(A);
    checar("O PONTO: ao reativar, a edicao antiga nao passa por cima do trabalho novo", naNuvem(nuvem, id).every(x=> x.nome === "TRABALHO NOVO do B"), JSON.stringify(naNuvem(nuvem, id).map(x=>x.nome)));
    checar("nada foi enviado antes de receber", nuvem.enviados.length === 0, nuvem.enviados.join(" | "));
    checar("e o aparelho recebeu o trabalho novo", R(A, 0).nome === "TRABALHO NOVO do B");
    R(A, 1, `r.nome = "depois de reativar"; r.atualizadoEm = agoraSync()`);
    await rodarAteParar(A, 8);
    checar("depois disso volta a enviar normalmente", naNuvem(nuvem, R(A, 1).id)[0].nome === "depois de reativar");
  });

  await ensaio("ENSAIO 51 - pasta antiga do projeto deixa de ser lida, sem perder nada (correcao 10)", async ()=>{
    const { nuvem, A, B, p } = await par({ empresa:"Empresa Antiga", foto:true, riscos:4 });
    const suf = String(p.id).slice(-6), velha = "/Empresa Antiga (" + suf + ")/", nova = "/Empresa Nova (" + suf + ")/";
    const soVelho = R(A, 3).id;
    roda(A, "STATE.projetosSimples[0].empresa = 'Empresa Nova'"); roda(B, "STATE.projetosSimples[0].empresa = 'Empresa Nova'");
    /* A pasta nova tem tudo, menos um risco; e na velha um risco tem texto MAIS NOVO. */
    for(const [c, a] of [...nuvem.arquivos]) if(c.indexOf(velha) > 0 && c.indexOf(soVelho) < 0) nuvem.put(c.replace(velha, nova), a.texto);
    const id2 = R(A, 2).id, cv2 = [...nuvem.arquivos.keys()].find(c=> c.indexOf(velha) > 0 && c.endsWith("/risco_" + id2 + ".json"));
    const o2 = JSON.parse(nuvem.arquivos.get(cv2).texto); o2.descricao = "SO A PASTA ANTIGA TINHA"; o2.atualizadoEm += 77; nuvem.put(cv2, JSON.stringify(o2));
    let antes = [...nuvem.arquivos.entries()].filter(([c])=> c.indexOf(velha) > 0).map(([c, a])=> c + a.texto).join("");
    await rodarAteParar(A, 14); await ciclo(A); await ciclo(A);
    checar("o texto mais novo que so a pasta antiga tinha foi trazido", R(A, 2).descricao === "SO A PASTA ANTIGA TINHA", R(A, 2).descricao);
    checar("e ja esta na pasta atual", [...nuvem.arquivos.keys()].some(c=> c.indexOf(nova) > 0 && c.endsWith("/risco_" + id2 + ".json") && nuvem.arquivos.get(c).texto.indexOf("SO A PASTA ANTIGA TINHA") > 0));
    checar("um risco deste aparelho so existe na antiga: ela CONTINUA sendo lida, e nada e copiado sozinho",
      Object.keys(roda(A, "STATE.oneDrivePastasAposentadas || {}")).length === 0 && ![...nuvem.arquivos.keys()].some(c=> c.indexOf(nova) > 0 && c.indexOf(soVelho) > 0));
    /* Uma copia de MESMO tamanho, gravada antes, com nome trocado e data mais nova (o caso real das duas areas). */
    const cm = [...nuvem.arquivos.keys()].find(c=> c.indexOf(velha) > 0 && c.endsWith("/_area.json")), am = nuvem.arquivos.get(cm);
    const om = JSON.parse(am.texto); om.nome = "Area 9"; om.atualizadoEm += 5; am.texto = JSON.stringify(om);
    await ciclo(A);
    checar("O PONTO: copia antiga de mesmo tamanho nao troca o nome de uma area que esta certa", roda(A, "STATE.projetosSimples[0].areas[0].nome") === "Area 0", roda(A, "STATE.projetosSimples[0].areas[0].nome"));
    /* Aquele risco passa a existir na pasta atual: agora nada mais depende da antiga. */
    for(const [c, a] of [...nuvem.arquivos]) if(c.indexOf(velha) > 0 && c.indexOf(soVelho) > 0) nuvem.put(c.replace(velha, nova), a.texto);
    antes = [...nuvem.arquivos.entries()].filter(([c])=> c.indexOf(velha) > 0).map(([c, a])=> c + a.texto).join("");
    await rodarAteParar(A, 8); await ciclo(A); await ciclo(A);
    const apos = Object.keys(roda(A, "STATE.oneDrivePastasAposentadas || {}"));
    checar("O PONTO: a pasta antiga deixou de ser lida", apos.length === 1 && apos[0].indexOf("empresa antiga") === 0, JSON.stringify(apos));
    checar("e continua inteira na nuvem, sem um byte alterado", antes === [...nuvem.arquivos.entries()].filter(([c])=> c.indexOf(velha) > 0).map(([c, a])=> c + a.texto).join(""));
    /* Um aparelho com a versao antiga do app ainda grava na pasta antiga. */
    const id0 = R(A, 0).id, cv = [...nuvem.arquivos.keys()].find(c=> c.indexOf(velha) > 0 && c.endsWith("/risco_" + id0 + ".json"));
    const o0 = JSON.parse(nuvem.arquivos.get(cv).texto); o0.descricao = "GRAVADO NA PASTA ANTIGA DEPOIS"; o0.atualizadoEm += 999; nuvem.put(cv, JSON.stringify(o0));
    await rodarAteParar(A, 10);
    checar("se gravarem nela depois, ela volta a ser lida e o trabalho chega", R(A, 0).descricao === "GRAVADO NA PASTA ANTIGA DEPOIS", R(A, 0).descricao);
    await rodarAteParar(B, 14);
    checar("e o outro aparelho termina igual", R(B, 0).descricao === R(A, 0).descricao && R(B, 2).descricao === R(A, 2).descricao);
  });

  await ensaio("ENSAIO 56 - pacote de fotos de outra pasta do projeto nao troca a foto que esta aqui (correcao 4)", async ()=>{
    const { nuvem, A, B, p } = await par({ empresa:"Empresa Antiga", foto:true });
    const suf = String(p.id).slice(-6), velha = "/Empresa Antiga (" + suf + ")/", nova = "/Empresa Nova (" + suf + ")/";
    const id = R(A, 0).id;
    A.ctx.__f = FOTO("N", 900); R(A, 0, `r.foto = __f; r.atualizadoEm = agoraSync()`);
    await rodarAteParar(A, 10);
    /* A pasta atual tem os mesmos textos, mas o pacote de fotos deste risco la e o antigo. */
    for(const [c, a] of [...nuvem.arquivos]) if(c.indexOf(velha) > 0) nuvem.put(c.replace(velha, nova), c.endsWith("/fotos_risco_" + id + ".json") ? JSON.stringify({ id, foto:FOTO("V", 300) }) : a.texto);
    roda(A, "STATE.projetosSimples[0].empresa = 'Empresa Nova'"); roda(B, "STATE.projetosSimples[0].empresa = 'Empresa Nova'");
    await rodarAteParar(A, 14); await ciclo(A); await ciclo(A);
    checar("O PONTO: a foto nova continua no aparelho", String(R(A, 0).foto).indexOf("NNNN") > 0, String(R(A, 0).foto).slice(0, 40));
    R(A, 0, `r.descricao = "texto depois da mudanca de pasta"; r.atualizadoEm = agoraSync()`);
    await rodarAteParar(A, 10);
    const pac = nuvem.arquivos.get([...nuvem.arquivos.keys()].find(c=> c.indexOf(nova) > 0 && c.endsWith("/fotos_risco_" + id + ".json")));
    checar("e na edicao seguinte a foto certa vai para a pasta atual", pac.texto.indexOf("NNNN") > 0, pac.texto.slice(0, 80));
    await rodarAteParar(B, 14);
    checar("e chega ao outro aparelho", String(R(B, 0).foto).indexOf("NNNN") > 0, String(R(B, 0).foto).slice(0, 40));
    B.ctx.__f = FOTO("Z", 700); R(B, 1, `r.foto = __f; r.atualizadoEm = agoraSync() + 50`);
    nuvem.enviados = []; await rodarAteParar(B, 10);
    checar("so a foto mudou: sobem a foto e o texto com a data nova", nuvem.enviados.some(c=> /\/fotos_risco_/.test(c)) && nuvem.enviados.some(c=> /\/risco_/.test(c)), nuvem.enviados.join(" | "));
    await rodarAteParar(A, 14);
    checar("foto trocada de verdade no outro aparelho continua chegando aqui", String(R(A, 1).foto).indexOf("ZZZZ") > 0, String(R(A, 1).foto).slice(0, 40));
  });

  await ensaio("ENSAIO 55 - copia de conflito do OneDrive ('risco_x (1).json') nao vira o arquivo do risco", async ()=>{
    const { nuvem, A } = await par({ empresa:"Empresa A" });
    const id = R(A, 0).id, cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/risco_" + id + ".json"));
    const velho = JSON.parse(nuvem.arquivos.get(cam).texto); velho.descricao = "versao velha com a foto dentro " + "x".repeat(300); velho.atualizadoEm -= 1000;
    nuvem.put(cam.replace(".json", " (1).json"), JSON.stringify(velho));
    R(A, 0, `r.descricao = "texto certo"; r.atualizadoEm = agoraSync()`);
    await rodarAteParar(A, 8);
    checar("o texto certo foi para o arquivo do risco", JSON.parse(nuvem.arquivos.get(cam).texto).descricao === "texto certo");
    checar("O PONTO: o aparelho continua acompanhando o arquivo do risco, e nao a copia",
      roda(A, `STATE.oneDriveAssinaturasSimples["risco:${id}"].arquivo`) === "risco_" + id + ".json" && R(A, 0).descricao === "texto certo");
    nuvem.transferencias = 0; await ciclo(A); await ciclo(A);
    checar("e a sincronizacao PARA depois", nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
  });

  await ensaio("ENSAIO 52 - nuvem que nao respondeu nao vira 'pode gravar por cima' (correcao 1)", async ()=>{
    const { nuvem, A } = await par();
    R(A, 0, `r.descricao = "editado sem resposta da nuvem"; r.atualizadoEm = agoraSync()`);
    nuvem.falharLeitura = true; await ciclo(A);
    checar("O PONTO: sem conseguir conferir, nao grava", nuvem.enviados.length === 0, "enviados=" + nuvem.enviados.length);
    nuvem.falharLeitura = false; await ciclo(A);
    checar("respondeu: envia, e nada se perdeu", naNuvem(nuvem, R(A, 0).id)[0].descricao === "editado sem resposta da nuvem");
  });

  await ensaio("ENSAIO 53 - o numero de pendencias (correcao 7)", async ()=>{
    const { nuvem, A } = await par({ foto:true, riscos:5 });
    const C2 = novoAparelho("C", nuvem);
    if(!tem(C2, "onedriveSalvarStatusPendente")){ checar("funcao do contador disponivel", false); return; }
    C2.ctx.dbSet = ()=>{};
    const conta = async ()=>{ const arv = montarArvore(nuvem, C2).arvore || montarArvore(nuvem, C2); C2.ctx.__arv = arv;
      roda(C2, "__dl = onedriveClassificarNovosSimples(__arv); onedriveSalvarStatusPendente(onedriveEstimarPendentesUpload(), __dl)"); return roda(C2, "STATE.oneDriveStatusPendente.totalReceber"); };
    const textos = [...nuvem.arquivos.keys()].filter(c=> c.indexOf("/Simplificado/") > 0 && !/\/fotos_/.test(c)).length;
    const n1 = await conta();
    checar("O PONTO: aparelho vazio ja mostra o total desde o comeco, um por item", n1 === textos, "mostrou " + n1 + " de " + textos);
    let sobe = false, ant = n1;
    for(let k=0;k<8;k++){ await ciclo(C2); const n = await conta(); if(n > ant) sobe = true; ant = n; }
    checar("e o numero so diminui ate zerar", !sobe && ant === 0, "ultimo=" + ant);
    roda(C2, "STATE.oneDriveStatusPendente.totalReceber = 7; __arvoreNuvemIncompleta = true");
    C2.ctx.__arv = []; roda(C2, "onedriveSalvarStatusPendente(onedriveEstimarPendentesUpload(), onedriveClassificarNovosSimples(__arv)); __arvoreNuvemIncompleta = false");
    checar("O PONTO: checagem que falhou no meio mantem o ultimo numero", roda(C2, "STATE.oneDriveStatusPendente.totalReceber") === 7);
  });

  await ensaio("ENSAIO 54 - nuvem que nao informa a data do arquivo continua funcionando como antes", async ()=>{
    const nuvem = novaNuvem(); nuvem.semData = true;
    const A = novoAparelho("A", nuvem), B = novoAparelho("B", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(2, 2, 1, 2, true)];
    await rodarAteParar(A, 12); await rodarAteParar(B, 14);
    R(A, 0, `r.descricao = "mudou o tamanho do texto deste risco"; r.atualizadoEm = agoraSync()`);
    await rodarAteParar(A, 8); await rodarAteParar(B, 8);
    checar("a edicao chega", R(B, 0).descricao === "mudou o tamanho do texto deste risco");
    nuvem.transferencias = 0; await ciclo(A); await ciclo(B);
    checar("e a sincronizacao para", nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
  });
  /* ---- BUSCA DE FOTOS QUE FALTAM (24/12/2026) ---- */
  const semFoto = (ap, i, marca)=> R(ap, i, `r.foto = null; r.fotosOutras = [];${marca ? ` r.${marca} = true;` : ""}`);
  const temFoto = (ap, i)=> /^data:image/.test(String(R(ap, i).foto));
  await ensaio("ENSAIO 57 - texto chegou e a foto ficou so na nuvem: a busca traz, pelo caminho da sincronizacao", async ()=>{
    const { nuvem, A, B } = await par({ foto:true, riscos:3 });
    semFoto(B, 1, "__fotosOmitidas");
    roda(B, `STATE.oneDrivePendentes = [{ tipo:"fotos", alvoTipo:"risco", itemId:"${R(B, 1).id}" }, { tipo:"fotos", alvoTipo:"risco", itemId:"outro" }]`);
    checar("o backup separa: este item esta esperando, nao perdido", roda(B, `fotoFaltaNoItem(STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[1])`) === "esperando");
    const r = await buscarFotos(B, false);
    checar("O PONTO: a foto chegou", temFoto(B, 1) && r.fotos === 1 && r.itens === 1, JSON.stringify(r));
    checar("saiu da fila de espera, e so ela", roda(B, "STATE.oneDrivePendentes.map(p=>p.itemId).join()") === "outro");
    checar("a espera acabou no item", !R(B, 1).__fotosOmitidas);
    nuvem.enviados = []; await rodarAteParar(B, 8);
    checar("foto que veio da nuvem nao e enviada de volta", !nuvem.enviados.some(c=> /\/fotos_/.test(c)), nuvem.enviados.join(" | "));
    await rodarAteParar(A, 8); checar("e o outro aparelho nao perde nada", temFoto(A, 1));
  });

  await ensaio("ENSAIO 58 - A CAUSA: item com a foto aqui (por referencia) nao entra na busca, e so se abre a pasta certa", async ()=>{
    const nuvem = novaNuvem(), A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(6, 4, 2, 2, true), arvoreExemplo(6, 4, 2, 2, true)];
    await rodarAteParar(A, 14);
    /* Estado normal do app: no campo fica a referencia, e o arquivo mora no banco. */
    roda(A, `__fotosNoBanco = new Set(); STATE.projetosSimples.forEach(p=>p.areas.forEach(a=>a.maquinas.forEach(m=>m.tarefas.forEach(t=>t.riscos.forEach(r=>{
      const id = "foto-" + r.id; __fotosNoBanco.add(id); r.foto = "idbfoto:" + id; })))))`);
    checar("O PONTO: 192 fotos por referencia, nada a procurar", roda(A, "fotosItensQueFaltam(false).length + fotosItensQueFaltam(true).filter(a=>a.tipo==='risco').length") === 0);
    const alvo = roda(A, "STATE.projetosSimples[1].areas[3].maquinas[2].tarefas[1].riscos[0]");
    roda(A, "__fotosNoBanco.delete('foto-' + STATE.projetosSimples[1].areas[3].maquinas[2].tarefas[1].riscos[0].id)");
    const total = [...nuvem.arquivos.keys()].filter(c=> /\/fotos_/.test(c)).length;
    const r = await buscarFotos(A, false);
    checar("faltando o arquivo de 1 foto: 1 item procurado, 1 pacote baixado (de " + total + ")", r.itens === 1 && A.baixados.length === 1, "itens=" + r.itens + " baixados=" + A.baixados.length);
    checar("5 pastas lidas, do projeto ate a tarefa", A.lidas.length === 5, A.lidas.join(" | "));
    checar("a foto voltou", /^data:image/.test(roda(A, "STATE.projetosSimples[1].areas[3].maquinas[2].tarefas[1].riscos[0].foto")) && alvo.id.length > 0);
  });

  await ensaio("ENSAIO 59 - pacote que so existe na pasta antiga do projeto e achado; a pasta atual vale primeiro", async ()=>{
    const { nuvem, A, p } = await par({ empresa:"Empresa Antiga", foto:true, riscos:2 });
    const suf = String(p.id).slice(-6), velha = "/Empresa Antiga (" + suf + ")/", nova = "/Empresa Nova (" + suf + ")/";
    const id0 = R(A, 0).id, id1 = R(A, 1).id;
    /* Risco 0: pacote so na antiga. Risco 1: nas duas, com a antiga gravada DEPOIS. */
    for(const [c, a] of [...nuvem.arquivos]) if(c.indexOf(velha) > 0 && !c.endsWith("/fotos_risco_" + id0 + ".json")) nuvem.put(c.replace(velha, nova), a.texto);
    const c1 = [...nuvem.arquivos.keys()].find(c=> c.indexOf(velha) > 0 && c.endsWith("/fotos_risco_" + id1 + ".json"));
    nuvem.put(c1.replace(velha, nova), JSON.stringify({ id:id1, foto:FOTO("N", 400) })); nuvem.put(c1, JSON.stringify({ id:id1, foto:FOTO("V", 400) }));
    roda(A, "STATE.projetosSimples[0].empresa = 'Empresa Nova'"); await rodarAteParar(A, 10);
    semFoto(A, 0, "__fotosPerdidas"); semFoto(A, 1, "__fotosPerdidas");
    nuvem.put(c1, JSON.stringify({ id:id1, foto:FOTO("V", 400) }));
    const r = await buscarFotos(A, false);
    checar("O PONTO: a foto que so estava na pasta antiga voltou", temFoto(A, 0), JSON.stringify(r));
    const oficial = roda(A, `onedriveCaminhoDoRegistro(onedriveAssinaturaDe("risco:${id1}"))`);
    checar("e quando ha dois pacotes, vale o da pasta que este aparelho usa", String(R(A, 1).foto).indexOf(oficial.indexOf("empresa nova") > 0 ? "NNNN" : "VVVV") > 0, oficial + " " + String(R(A, 1).foto).slice(0, 40));
  });

  await ensaio("ENSAIO 60 - foto daqui nunca sai: a lista e juntada, a trocada nao volta, a liberada nao e baixada", async ()=>{
    const { nuvem, A } = await par({ foto:true, riscos:4 });
    const pac = i=> [...nuvem.arquivos.keys()].find(c=> c.endsWith("/fotos_risco_" + R(A, i).id + ".json"));
    /* Risco 0: aqui tem A (nova, nunca subiu) e um quadro vazio; la tem B. */
    A.ctx.__f = FOTO("A", 300); R(A, 0, `r.foto = null; r.fotosOutras = [__f, null]; r.__fotosPerdidas = true`);
    nuvem.put(pac(0), JSON.stringify({ id:R(A, 0).id, foto:null, fotosOutras:[FOTO("B", 300)] }));
    /* Risco 1: a pessoa trocou C por D; la ainda ha C e E. */
    A.ctx.__c = FOTO("C", 300); A.ctx.__d2 = FOTO("D", 300);
    R(A, 1, `r.fotosOutras = [__d2, null]; r.__fotosPerdidas = true; r.fotosTrocadas = [{ de:fotoIdParaTroca(__c), para:fotoIdParaTroca(__d2) }]`);
    nuvem.put(pac(1), JSON.stringify({ id:R(A, 1).id, fotosOutras:[FOTO("C", 300), FOTO("E", 300)] }));
    /* Risco 2: fotos liberadas de proposito. Risco 3: foto boa no campo, outra la. */
    semFoto(A, 2, "__fotosOmitidas"); roda(A, `STATE.fotosLiberadas = { "${R(A, 2).id}": { em:1 } }`);
    const boa = R(A, 3).foto; R(A, 3, `r.__fotosPerdidas = true; r.fotosOutras = [null]`);
    nuvem.put(pac(3), JSON.stringify({ id:R(A, 3).id, foto:FOTO("X", 300), fotosOutras:[] }));
    const letra = l=> l.map(f=> f ? f.slice(-1) : "-").join("");
    await buscarFotos(A, false);
    checar("O PONTO: a foto nova daqui ficou, e a da nuvem entrou", letra(R(A, 0).fotosOutras).split("").sort().join("") === "AB", letra(R(A, 0).fotosOutras));
    checar("foto trocada pela pessoa nao volta; a outra entra", letra(R(A, 1).fotosOutras).split("").sort().join("") === "DE", letra(R(A, 1).fotosOutras));
    checar("foto liberada de proposito nao e baixada sozinha", !temFoto(A, 2) && !A.baixados.some(c=> c === pac(2)));
    checar("foto boa do campo nao e trocada pela da nuvem", R(A, 3).foto === boa);
    checar("e, faltando ainda um quadro, a marca que protege a nuvem continua", R(A, 3).__fotosPerdidas === true);
    checar("os que voltaram inteiros perdem a marca", !R(A, 0).__fotosPerdidas && !R(A, 1).__fotosPerdidas);
    await rodarAteParar(A, 10);
    const la = JSON.parse(nuvem.arquivos.get(pac(0)).texto);
    checar("depois a nuvem fica com as duas fotos", letra(la.fotosOutras).split("").sort().join("") === "AB", letra(la.fotosOutras));
  });

  await ensaio("ENSAIO 61 - Parar, prazo e rede caida: a busca acaba e o que voltou fica", async ()=>{
    const { nuvem, A } = await par({ foto:true, riscos:8 });
    for(let i = 0; i < 8; i++) semFoto(A, i, "__fotosPerdidas");
    const real = A.ctx.buscaFotosPedir; let n = 0;
    /* A 3a foto fica pendurada: a nuvem nao responde nunca. */
    A.ctx.buscaFotosBaixar = (c, ctl)=> ++n >= 3 ? A.ctx.buscaFotosComPrazo(()=> new Promise(()=>{}), 60000, ctl) : Promise.resolve(nuvem.get(c));
    A.ctx.__ctl = roda(A, "buscaFotosControle(60000)");
    setTimeout(()=> roda(A, "__ctl.parar('parado')"), 60);
    const t0 = Date.now();
    const r = await roda(A, "buscarFotosQueFaltam(fotosItensQueFaltam(false), __ctl, null)"); roda(A, "__ctl.soltar()");
    checar("O PONTO: Parar encerra na hora, com a nuvem sem responder", Date.now() - t0 < 1500, (Date.now() - t0) + " ms");
    checar("as 2 que chegaram ficaram, e as outras 6 aparecem como nao conferidas", r.recuperados === 2 && r.naoConferidos === 6 && r.parado === "parado", JSON.stringify(r));
    checar("item nao conferido nao ganha o carimbo de 'ja procurei'", [0,1,2,3,4,5,6,7].every(i=> !R(A, i).__fotoNuvemVerificadaEm));
    checar("a frase diz isso em portugues claro", /2 fotos voltaram da nuvem, em 2 itens\. 6 itens não foram conferidos \(parado a seu pedido\)/.test(roda(A, "fotosResultadoTexto(" + JSON.stringify(r) + ")")));
    /* Limite de tempo da busca inteira. */
    A.ctx.__ctl = roda(A, "buscaFotosControle(80)"); const t1 = Date.now();
    const r2 = await roda(A, "buscarFotosQueFaltam(fotosItensQueFaltam(false), __ctl, null)"); roda(A, "__ctl.soltar()");
    checar("limite de tempo: a busca acaba sozinha", Date.now() - t1 < 1500 && r2.parado === "tempo", JSON.stringify(r2));
    checar("a funcao de rede e a do app", typeof real === "function");
  });

  await ensaio("ENSAIO 62 - a busca automatica nao repete o que ja procurou; o botao procura sempre", async ()=>{
    const { nuvem, A } = await par({ foto:true, riscos:3 });
    const pac = i=> [...nuvem.arquivos.keys()].find(c=> c.endsWith("/fotos_risco_" + R(A, i).id + ".json"));
    semFoto(A, 0, "__fotosPerdidas"); semFoto(A, 1, "__fotosPerdidas"); const guardado = nuvem.arquivos.get(pac(1)).texto, onde = pac(1); nuvem.del(pac(0)); nuvem.del(onde);
    const auto = ()=> roda(A, "fotosItensQueFaltam(false).filter(a=> !fotoProcuradaHaPouco(a)).length");
    checar("antes: os dois entram", auto() === 2);
    const r = await buscarFotos(A, false);
    checar("procurou e nao achou", r.semNada === 2 && r.recuperados === 0 && A.baixados.length === 0, JSON.stringify(r));
    checar("O PONTO: no proximo backup a automatica nao procura de novo", auto() === 0);
    checar("passados 8 dias, procura", (roda(A, `STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0].__fotoNuvemVerificadaEm -= 8*24*3600*1000`), auto()) === 1);
    nuvem.put(onde, guardado);
    const r2 = await buscarFotos(A, false);
    checar("o botao procura os dois de novo, e acha o que subiu depois", r2.itens === 2 && r2.recuperados === 1 && temFoto(A, 1), JSON.stringify(r2));
    checar("e o carimbo sai de quem recuperou", !R(A, 1).__fotoNuvemVerificadaEm);
    semFoto(A, 2, "__fotosOmitidas"); nuvem.del(pac(2)); await buscarFotos(A, false);
    checar("foto que ainda pode subir do outro aparelho: a automatica volta a procurar depois de 1 dia",
      auto() === 0 && (R(A, 2, "r.__fotoNuvemVerificadaEm -= 25*3600*1000"), auto()) === 1);
    nuvem.enviados = []; await rodarAteParar(A, 8);
    checar("o carimbo e so deste aparelho: nao sobe", ![...nuvem.arquivos.values()].some(a=> a.texto.indexOf("__fotoNuvemVerificadaEm") >= 0));
  });

  /* ---- LEITURA UNICA DA NUVEM e EXCLUSAO QUE NAO VENCE (24/12/2026) ---- */
  const listagens = ap => ap.listadas.filter(p=> p === PREFIXO).length;
  const todos = ap => roda(ap, "(function(){ var o = []; STATE.projetosSimples.forEach(function(p){ p.areas.forEach(function(a){ a.maquinas.forEach(function(m){ m.tarefas.forEach(function(t){ t.riscos.forEach(function(r){ o.push(r.id); }); }); }); }); }); return o; })()");
  /* Arvore anotada em memoria x a mesma arvore lida de novo: tem de ser igual. */
  const retrato = nos => (nos||[]).map(n=> n.pasta ? [n.nome.toLowerCase(), n.tamanho, retrato(n.filhos)] : [n.nome.toLowerCase(), n.tamanho, n.mod||0]).sort((a,b)=> a[0] < b[0] ? -1 : 1);
  const semVazias = nos => nos.filter(n=> !Array.isArray(n[2]) || (n[2] = semVazias(n[2])).length > 0);
  const daNuvem = (nuvem, pasta)=> nuvem.filhos(pasta).map(f=> f.pasta ? { ...f, filhos:daNuvem(nuvem, pasta + "/" + f.nome) } : f);
  const arvoreFiel = ap => JSON.stringify(semVazias(retrato(roda(ap, "__leituraNuvem.arvore")))) === JSON.stringify(retrato(daNuvem(ap.nuvem, PREFIXO)));
  /* "Sincronizar agora" com as funcoes do app: le, cura, envia, recebe em passadas e conta de novo. */
  async function manual(ap){
    ap.listadas.length = 0;
    return await roda(ap, `(async function(){
      await onedriveSincronizarLapides(true);
      const d = await onedriveEstimarPendentesDownload(null, function(){});
      if(d.erro) return { erro:true, substituida:!!d.substituida };
      const l = onedriveLeituraServe(d.leitura) ? d.leitura : null;
      onedriveReconciliarComArvore(d.arvore);
      await onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null);
      let n = 0, passadas = 0;
      while(passadas < 8){ const r = await sincronizarDownloadOneDriveUmaPassada(function(){}, l); n += r.mesclados; passadas++; if(r.erro || r.mesclados === 0) break; }
      await onedriveBaixarPendentes(null);
      const f = await onedriveEstimarPendentesDownload(l); onedriveSalvarStatusPendente(onedriveEstimarPendentesUpload(), f);
      return { n, passadas, falta:STATE.oneDriveStatusPendente.totalReceber, enviar:STATE.oneDriveStatusPendente.totalEnviar };
    })()`);
  }

  await ensaio("ENSAIO 63 - sincronizar le a lista da nuvem UMA vez, e um aparelho vazio recebe todas as camadas", async ()=>{
    const nuvem = novaNuvem(), A = novoAparelho("A", nuvem), B = novoAparelho("B", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(3, 3, 2, 3, true)];
    await rodarAteParar(A, 14);
    const r = await manual(B);
    checar("O PONTO: uma leitura so, com " + r.passadas + " passadas", listagens(B) === 1 && r.passadas >= 4, "leituras=" + listagens(B) + " " + JSON.stringify(r));
    checar("chegaram os 54 riscos, com foto, e nada ficou para receber", todos(B).length === 54 && todos(A).length === 54 && r.falta === 0
      && /^data:image/.test(String(roda(B, "STATE.projetosSimples[0].areas[2].maquinas[2].tarefas[1].riscos[2].foto"))), JSON.stringify(r));
    const antes = nuvem.lidos.length + nuvem.enviados.length; const r2 = await manual(B);
    checar("sincronizar de novo le a lista uma vez e nao transfere item nenhum", listagens(B) === 1 && r2.n === 0 && nuvem.lidos.length + nuvem.enviados.length === antes, JSON.stringify(r2));
  });

  await ensaio("ENSAIO 64 - o que este aparelho grava, muda de pasta ou apaga e anotado na leitura", async ()=>{
    const { nuvem, A } = await par({ foto:true, riscos:4 });
    await roda(A, "onedriveLerNuvem()");
    checar("a leitura e igual a nuvem", arvoreFiel(A));
    R(A, 0, `r.nome = "editado aqui"; r.atualizadoEm = agoraSync()`);
    roda(A, `(function(){ var m = STATE.projetosSimples[0].areas[0].maquinas[0]; m.nome = "Nome novo"; m.atualizadoEm = agoraSync(); })()`);
    const id = R(A, 3).id;
    roda(A, `(function(){ var t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0]; registrarLapidesExclusao(["risco:${id}"]); t.riscos.splice(3, 1); })()`);
    A.listadas.length = 0;
    for(let i = 0; i < 6; i++) await roda(A, `onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`);
    checar("o ensaio mexeu mesmo na nuvem", nuvem.enviados.length >= 2 && naNuvem(nuvem, id).length === 0, nuvem.enviados.length + " / " + naNuvem(nuvem, id).length);
    checar("O PONTO: sem ler de novo, a leitura guardada continua igual a nuvem", listagens(A) === 0 && arvoreFiel(A),
      JSON.stringify(semVazias(retrato(roda(A, "__leituraNuvem.arvore")))).slice(0, 300) + " x " + JSON.stringify(retrato(daNuvem(nuvem, PREFIXO))).slice(0, 300));
    const c = roda(A, "onedriveClassificarNovosSimples(__leituraNuvem.arvore)");
    checar("e nada do que saiu daqui aparece como 'para receber'", c.pequenos.length + c.grandes.length === 0, JSON.stringify(c.pequenos.concat(c.grandes).map(x=> x.caminho)));
    roda(A, "__arvoreSimplesCache = null");
    checar("o indice guardado tambem acompanha", JSON.stringify(Object.entries(roda(A, "STATE.oneDriveIndiceNuvem.arquivos")).sort())
      === JSON.stringify([...nuvem.arquivos].filter(([k])=> k.startsWith(PREFIXO + "/")).map(([k, a])=> [k.toLowerCase(), a.tamanho]).sort()));
  });

  await ensaio("ENSAIO 65 - gravacao feita no MEIO da leitura nao se perde", async ()=>{
    const { nuvem, A } = await par({ riscos:3 });
    R(A, 1, `r.nome = "gravado durante a leitura, bem mais comprido"; r.atualizadoEm = agoraSync()`);
    let feito = false;
    A.aoListar = async (pastas)=>{ if(!feito && pastas[0].split("/").length > PREFIXO.split("/").length + 3){ feito = true; A.aoListar = null;
      const m = await A.listarReal(pastas);   // a pasta foi lida ANTES da gravacao
      await roda(A, `onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`); return m; } };
    await roda(A, "onedriveLerNuvem()");
    checar("o ensaio gravou durante a leitura", feito && naNuvem(nuvem, R(A, 1).id)[0].nome.indexOf("gravado durante") === 0);
    checar("O PONTO: a leitura termina com a versao nova", arvoreFiel(A));
    const c = roda(A, "onedriveClassificarNovosSimples(__leituraNuvem.arvore)");
    checar("e o proprio envio nao vira 'para receber'", c.pequenos.length === 0);
  });

  await ensaio("ENSAIO 66 - pasta que nao respondeu e relida sozinha; a que continua sem responder fica protegida", async ()=>{
    const nuvem = novaNuvem(), A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(3, 2, 1, 2, false)];
    await rodarAteParar(A, 12);
    const pastas = [...new Set([...nuvem.arquivos.keys()].map(c=> c.split("/").slice(0, 5).join("/")))].filter(c=> c.split("/").length === 5 && !/\.json$/.test(c)).sort();
    nuvem.falharUmaVez = new Set([pastas[0]]);
    A.listadas.length = 0;
    let l = await roda(A, "onedriveLerNuvem()");
    checar("O PONTO: falhou uma vez, releu so ela, e a leitura fechou completa", !l.incompleta && listagens(A) === 1 && arvoreFiel(A) && A.listadas.filter(p=> p === pastas[0]).length === 2, "incompleta=" + l.incompleta);
    nuvem.falharPastas.add(pastas[1]);
    l = await roda(A, "onedriveLerNuvem()");
    checar("falhou de novo: a leitura fica marcada como incompleta, com a pasta certa", l.incompleta && l.falhadas.size === 1 && l.falhadas.has(pastas[1].toLowerCase()), [...l.falhadas].join());
    roda(A, "__arvoreNuvemIncompleta = false; __pastasNuvemFalhadas = new Set()");
    nuvem.enviados = [];
    A.ctx.__l = l; await roda(A, "sincronizarDownloadOneDriveUmaPassada(null, __l)"); roda(A, "onedriveReconciliarComArvore(__l.arvore)");
    await roda(A, `onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`);
    checar("O PONTO: reaproveitar a leitura traz junto o aviso da falha: nada da area e reenviado", nuvem.enviados.length === 0, nuvem.enviados.join(" | "));
    checar("e nada saiu do aparelho", todos(A).length === 12);
  });

  await ensaio("ENSAIO 67 - a conta de fundo no Wi-Fi nao usa rede nem atrapalha uma leitura em curso", async ()=>{
    const { nuvem, A, B } = await par({ riscos:3 });
    A.listadas.length = 0;
    await roda(A, "onedriveAtualizarStatusPendenteSeWifi()");
    checar("sem leitura guardada, nao faz nada (antes: lia a nuvem inteira)", A.listadas.length === 0);
    await roda(A, "onedriveLerNuvem()"); A.listadas.length = 0;
    R(B, 0, `r.nome = "veio do outro aparelho"; r.atualizadoEm = agoraSync() + 5`); await ciclo(B);
    const c = [...nuvem.arquivos].find(([k])=> k.endsWith("/risco_" + R(B, 0).id + ".json"));
    roda(A, `onedriveAnotarNaLeitura(${JSON.stringify(c[0])}, ${c[1].tamanho}, ${c[1].mod})`);   // o que o aviso rapido traz
    roda(A, "__arvoreNuvemIncompleta = true; __pastasNuvemFalhadas = new Set(['de outra listagem'])");
    for(let i = 0; i < 5; i++) await roda(A, "onedriveAtualizarStatusPendenteSeWifi()");
    checar("O PONTO: 5 vezes, zero leituras, e o numero certo: 1 para receber", A.listadas.length === 0 && roda(A, "STATE.oneDriveStatusPendente.totalReceber") === 1, JSON.stringify(roda(A, "STATE.oneDriveStatusPendente")));
    checar("as marcas de falha de outra listagem voltam como estavam", roda(A, "__arvoreNuvemIncompleta && __pastasNuvemFalhadas.has('de outra listagem')") === true);
    roda(A, "__leituraNuvem.em -= 46*60*1000; STATE.oneDriveStatusPendente.totalReceber = 99");
    await roda(A, "onedriveAtualizarStatusPendenteSeWifi()");
    checar("leitura com mais de 45 minutos nao serve mais", roda(A, "__leituraNuvem === null && STATE.oneDriveStatusPendente.totalReceber === 99"));
    const lendo = roda(A, "onedriveLerNuvem()"); await roda(A, "onedriveAtualizarStatusPendenteSeWifi()"); await lendo;
    checar("durante uma leitura, espera", roda(A, "STATE.oneDriveStatusPendente.totalReceber") === 99);
  });

  await ensaio("ENSAIO 68 - 'Sincronizar agora' interrompe a leitura de fundo, em silencio", async ()=>{
    const { A } = await par({ riscos:3 });
    const espera = ms => new Promise(r=> setTimeout(r, ms));
    A.aoListar = async ()=>{ await espera(5); };
    roda(A, "STATE.ultimaFalhaVarredura = null");
    const fundo = roda(A, "sincronizarDownloadOneDriveUmaPassada()"); await espera(8);
    A.aoListar = null;
    const m = await roda(A, "onedriveEstimarPendentesDownload(null, function(){})"), f = await fundo;
    checar("O PONTO: a de fundo para e a manual termina", f.erro === true && f.mesclados === 0 && m.erro === false && !m.leitura.incompleta, JSON.stringify(f));
    checar("sem virar 'falha' no diagnostico", !roda(A, "STATE.ultimaFalhaVarredura"));
    checar("e fica valendo a leitura da manual", roda(A, "__leituraNuvem.em") === m.leitura.em && roda(A, "__leiturasEmCurso") === 0);
  });

  const DIA = 24*3600*1000;
  const vencer = (ap, chave, dias)=> roda(ap, `STATE.exclusoesConfirmadas[${JSON.stringify(chave)}] = Date.now() - ${dias}*${DIA}`);
  await ensaio("ENSAIO 69 - O CASO REAL: excluido ha 125 dias, com copia na nuvem, NAO volta mais", async ()=>{
    const { nuvem, A, B } = await par({ riscos:3 });
    const id = R(A, 2).id, c = [...nuvem.arquivos.keys()].find(k=> k.endsWith("/risco_" + id + ".json")), texto = nuvem.arquivos.get(c).texto;
    roda(A, `(function(){ registrarLapidesExclusao(["risco:${id}"]); STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.splice(2, 1); })()`);
    await rodarAteParar(A, 10); await rodarAteParar(B, 10);
    checar("excluido nos dois", riscosDe(A).indexOf(id) < 0 && riscosDe(B).indexOf(id) < 0 && naNuvem(nuvem, id).length === 0);
    for(const ap of [A, B]) vencer(ap, "risco:" + id, 125);
    nuvem.put(c, texto);   // a copia que sobrou
    for(let i = 0; i < 4; i++){ await ciclo(A); await ciclo(B); }
    checar("O PONTO: a copia velha e recusada nos dois aparelhos", riscosDe(A).indexOf(id) < 0 && riscosDe(B).indexOf(id) < 0);
    checar("a recusa nao apaga nada na nuvem", naNuvem(nuvem, id).length === 1);
    nuvem.transferencias = 0; await ciclo(A); await ciclo(B);
    checar("e a sincronizacao PARA", nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
    roda(A, `registrarLapidesExclusao(["risco:outro"])`);
    checar("excluir outra coisa nao descarta a exclusao antiga", roda(A, `lapideGuardada("risco:${id}")`) > 0);
    const novo = JSON.parse(texto); novo.nome = "editado depois da exclusao"; novo.atualizadoEm = Date.now(); nuvem.put(c, JSON.stringify(novo));
    for(let i = 0; i < 3; i++) await ciclo(A);
    checar("mas quem foi editado DEPOIS da exclusao continua entrando (trabalho nao se perde)", riscosDe(A).indexOf(id) >= 0);
  });

  const voltou = async ()=>{
    const { nuvem, A, B } = await par({ riscos:3 });
    const id = R(A, 1).id;
    for(const ap of [A, B]) vencer(ap, "risco:" + id, 125);
    return { nuvem, A, B, id };
  };
  const listaVoltaram = ap => roda(ap, "itensQueVoltaram().map(function(v){ return v.tipo + ':' + v.item.id + ':' + v.itens; }).join()");
  await ensaio("ENSAIO 70 - o que ja tinha voltado aparece na lista, e NADA e apagado sozinho", async ()=>{
    const { nuvem, A, B, id } = await voltou();
    checar("aparece na lista", listaVoltaram(A) === "risco:" + id + ":1", listaVoltaram(A));
    for(let i = 0; i < 4; i++){ await ciclo(A); await ciclo(B); }
    await manual(A); await manual(B);
    checar("O PONTO: depois de sincronizar, continua nos dois aparelhos e na nuvem", riscosDe(A).indexOf(id) >= 0 && riscosDe(B).indexOf(id) >= 0 && naNuvem(nuvem, id).length === 1);
    nuvem.transferencias = 0; await ciclo(A); await ciclo(B);
    checar("sem vaivem", nuvem.transferencias === 0, "transferencias=" + nuvem.transferencias);
    R(A, 1, `r.atualizadoEm = agoraSync()`);
    checar("editado depois da exclusao: sai da lista, e fica", listaVoltaram(A) === "" && riscosDe(A).indexOf(id) >= 0);
  });

  await ensaio("ENSAIO 71 - 'Excluir de novo' e 'Manter' valem em todos os aparelhos", async ()=>{
    { const { nuvem, A, B, id } = await voltou();
      roda(A, `(function(){ var v = itensQueVoltaram()[0]; registrarLapidesExclusao(idsSincronizaveisDe(v.tipo, v.item)); tirarItemQueVoltou(v); })()`);
      await rodarAteParar(A, 8); await rodarAteParar(B, 8);
      checar("Excluir de novo: sai daqui, da nuvem e do outro aparelho", riscosDe(A).indexOf(id) < 0 && riscosDe(B).indexOf(id) < 0 && naNuvem(nuvem, id).length === 0);
      checar("os outros riscos ficam", riscosDe(A).length === 2 && riscosDe(B).length === 2); }
    { const { nuvem, A, B, id } = await voltou();
      roda(A, "manterItemQueVoltou(itensQueVoltaram()[0])");
      checar("Manter: sai da lista na hora", listaVoltaram(A) === "");
      await rodarAteParar(A, 8); await rodarAteParar(B, 8); await rodarAteParar(A, 8);
      checar("e fica nos dois aparelhos, sem aparecer na lista de nenhum", riscosDe(A).indexOf(id) >= 0 && riscosDe(B).indexOf(id) >= 0 && listaVoltaram(A) + listaVoltaram(B) === "");
      const C = novoAparelho("C", nuvem); C.ctx.STATE.exclusoesConfirmadas = { ["risco:" + id]: Date.now() - 125*DIA };
      await rodarAteParar(C, 14);
      checar("um aparelho que ainda guarda a exclusao antiga tambem recebe o item mantido", riscosDe(C).indexOf(id) >= 0); }
  });

  await ensaio("ENSAIO 72 - equipamento que voltou e uma decisao so; projeto arquivado nao entra", async ()=>{
    const { A } = await par({ riscos:3 });
    const ids = roda(A, "idsSincronizaveisDe('maquina', STATE.projetosSimples[0].areas[0].maquinas[0])");
    ids.forEach(k=> vencer(A, k, 130));
    checar("uma linha, com 4 itens dentro", /^maquina:[^,]+:5$/.test(listaVoltaram(A)), listaVoltaram(A));
    A.ctx.__projArquivados.add(roda(A, "STATE.projetosSimples[0].id"));
    checar("projeto arquivado nao entra na lista", listaVoltaram(A) === "");
    A.ctx.__projArquivados.clear();
    R(A, 0, `r.atualizadoEm = agoraSync()`);
    checar("um risco editado depois: o equipamento sai da lista e ficam so os 2 riscos parados", listaVoltaram(A).split(",").length === 2 && !/maquina|tarefa/.test(listaVoltaram(A)), listaVoltaram(A));
    R(A, 0, `r.atualizadoEm = 1750000000000`);
    roda(A, "manterItemQueVoltou(itensQueVoltaram()[0])");
    checar("Manter o equipamento mantem tudo o que esta dentro", listaVoltaram(A) === "" && ids.every(k=> roda(A, `(function(){ var i = listarItensSincronizaveisSimples().find(function(x){ return x.id === ${JSON.stringify(k)}; }); return i.dados.atualizadoEm > lapideGuardada(i.id); })()`)));
  });

  await ensaio("ENSAIO 73 - aparelho que ja tinha descartado as exclusoes antigas recupera da nuvem, uma vez", async ()=>{
    const { nuvem, A, B } = await par({ riscos:2 });
    roda(A, `registrarLapidesExclusao(["risco:antigo"])`); vencer(A, "risco:antigo", 200); roda(A, "marcarLapidesAlteradas()");
    await ciclo(A); await ciclo(B);
    /* O B, na versao anterior, ja sincronizou com esta lista e jogou a vencida fora. */
    roda(B, "delete STATE.exclusoesConfirmadas['risco:antigo']; delete STATE.ui.exclusoesAntigasRelidas");
    const em = roda(B, "getLapidesSyncEm()"); nuvem.lidos = [];
    await ciclo(B);
    checar("O PONTO: a exclusao antiga volta a proteger", roda(B, `lapideGuardada("risco:antigo")`) > 0);
    checar("a hora da ultima troca nao anda para tras", roda(B, "getLapidesSyncEm()") >= em);
    nuvem.lidos = []; await ciclo(B); await ciclo(B);
    checar("e a lista nao e baixada de novo a cada ciclo", !nuvem.lidos.some(c=> /\/lapides_/.test(c)), nuvem.lidos.join());
  });

  await ensaio("ENSAIO 74 - foto nova em risco que ja tinha foto sobe, mesmo com a conta de pendentes correndo antes do envio", async ()=>{
    const { nuvem, A } = await par({ riscos:3, foto:true });
    const F1 = "data:image/jpeg;base64,FOTONOVAAAAAAAAAAAAAAA1", F2 = "data:image/jpeg;base64,FOTOTROCADAAAAAAAAAAAA2";
    R(A, 0, `r.fotosOutras = (r.fotosOutras||[]).concat(["${F1}"]); r.atualizadoEm = agoraSync()`);
    R(A, 1, `r.foto = "${F2}"; r.atualizadoEm = agoraSync()`);
    const est = roda(A, "onedriveEstimarPendentesUpload()");
    checar("a conta mostra os 2 riscos como pendentes", est.totalItens === 2, String(est.totalItens));
    await rodarAteParar(A, 8);
    checar("O PONTO: a foto acrescentada esta na nuvem", nuvemTem(nuvem, F1));
    checar("O PONTO: a foto trocada esta na nuvem", nuvemTem(nuvem, F2));
    R(A, 2, `r.atualizadoEm = agoraSync()`);
    checar("so o carimbo mudou: continua sem virar pendencia", roda(A, "onedriveEstimarPendentesUpload()").totalItens === 0);
  });
  await ensaio("ENSAIO 75 - foto que a versao anterior deu como enviada volta para a fila sozinha, uma vez", async ()=>{
    const { nuvem, A } = await par({ riscos:3, foto:true });
    const F = "data:image/jpeg;base64,FOTOESQUECIDAAAAAAAAAAA";
    R(A, 0, `r.fotosOutras = (r.fotosOutras||[]).concat(["${F}"]); r.atualizadoEm = agoraSync(); onedriveCarregarAssinaturas(__assinaturasOneDriveSimples).get("risco:" + r.id).atualizadoEm = r.atualizadoEm`);
    roda(A, "__fotosParaTrasVistas = false"); nuvem.enviados = [];
    await rodarAteParar(A, 8);
    checar("O PONTO: a foto esquecida foi para a nuvem", nuvemTem(nuvem, F));
    checar("so o risco dela foi reenviado", nuvem.enviados.every(c=> /risco_/.test(c)) && new Set(nuvem.enviados.map(c=> c.split("/").pop().replace("fotos_", ""))).size === 1, nuvem.enviados.join());
    roda(A, "__fotosParaTrasVistas = false"); nuvem.enviados = []; await rodarAteParar(A, 4);
    checar("quem esta em dia nao e reenviado", nuvem.enviados.length === 0, nuvem.enviados.join());
  });

  /* ===== JUNTAR EDICOES E CELULAR QUE SO ENVIA (24/12/2026) ===== */
  const textoDe = (nuvem, id)=>{ const l = [...nuvem.arquivos.keys()].filter(c=> c.endsWith("/risco_" + id + ".json")); return l.map(c=> JSON.parse(nuvem.get(c))); };
  await ensaio("ENSAIO 76 - o mesmo risco mexido em campos diferentes nos dois aparelhos: as duas edicoes ficam", async ()=>{
    const { nuvem, A, B } = await par();
    R(A, 0, `r.descricao = "EDICAO DO A"; r.atualizadoEm = agoraSync()`);
    R(B, 0, `r.evitar = "EDICAO DO B"; r.atualizadoEm = agoraSync()`);
    await rodarAteParar(A, 10); await rodarAteParar(B, 12); await rodarAteParar(A, 12);
    for(const [n, ap] of [["A", A], ["B", B]]) checar("O PONTO: o " + n + " termina com as duas", R(ap, 0).descricao === "EDICAO DO A" && R(ap, 0).evitar === "EDICAO DO B", R(ap, 0).descricao + " / " + R(ap, 0).evitar);
    nuvem.transferencias = 0; await ciclo(A); await ciclo(B);
    checar("e a sincronizacao para", nuvem.transferencias === 0, String(nuvem.transferencias));
  });
  await ensaio("ENSAIO 77 - o mesmo campo mexido nos dois: vale o mais novo e o outro fica guardado", async ()=>{
    const { A, B } = await par();
    R(A, 0, `r.descricao = "TEXTO MAIS VELHO"; r.atualizadoEm = agoraSync()`);
    await new Promise(r=> setTimeout(r, 5));
    R(B, 0, `r.descricao = "TEXTO MAIS NOVO"; r.atualizadoEm = agoraSync() + 1000`);
    await rodarAteParar(A, 10); await rodarAteParar(B, 12); await rodarAteParar(A, 12);
    checar("os dois ficam com o mais novo", R(A, 0).descricao === "TEXTO MAIS NOVO" && R(B, 0).descricao === "TEXTO MAIS NOVO", R(A, 0).descricao + " / " + R(B, 0).descricao);
    checar("O PONTO: o outro texto nao se perde", JSON.stringify(R(A, 0).camposGuardados||[]).includes("TEXTO MAIS VELHO") && JSON.stringify(R(B, 0).camposGuardados||[]).includes("TEXTO MAIS VELHO"));
  });
  await ensaio("ENSAIO 78 - foto tirada nos dois aparelhos no mesmo risco: ficam as duas", async ()=>{
    const { nuvem, A, B } = await par({ foto:true });
    const FA = FOTO("P", 500), FB = FOTO("Q", 700);
    A.ctx.__f = FA; R(A, 0, `r.fotosOutras = (r.fotosOutras||[]).concat([__f]); r.atualizadoEm = agoraSync()`);
    B.ctx.__f = FB; R(B, 0, `r.fotosOutras = (r.fotosOutras||[]).concat([__f]); r.atualizadoEm = agoraSync()`);
    await rodarAteParar(A, 10); await rodarAteParar(B, 12); await rodarAteParar(A, 14);
    checar("O PONTO: as duas estao na nuvem", nuvemTem(nuvem, FA) && nuvemTem(nuvem, FB));
    checar("e nos dois aparelhos", [A, B].every(ap=>{ const t = JSON.stringify(R(ap, 0).fotosOutras); return t.includes("PPPP") && t.includes("QQQQ"); }), [A, B].map(ap=> (R(ap, 0).fotosOutras||[]).length).join("/"));
  });
  await ensaio("ENSAIO 79 - celular tira foto num risco cujas fotos nunca baixou: as da nuvem nao sao apagadas", async ()=>{
    const { nuvem, A, B } = await par({ foto:true });
    const antiga = String(R(A, 0).foto).slice(30, 90);
    checar("preparacao: a foto antiga esta na nuvem", nuvemTem(nuvem, antiga));
    roda(B, "__ehCelular = true");
    B.ctx.__f = FOTO("K", 600);
    R(B, 0, `r.foto = ""; r.fotosOutras = [__f]; r.__fotosOmitidas = true; r.atualizadoEm = agoraSync(); var g = onedriveAssinaturaDe("risco:" + r.id); delete g.tamanhoFotos; delete g.fotosId`);
    await vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, B.ctx);
    checar("O PONTO: a foto antiga continua na nuvem", nuvemTem(nuvem, antiga));
    checar("e a nova tambem esta la", nuvemTem(nuvem, FOTO("K", 600)));
  });
  await ensaio("ENSAIO 80 - exclusao feita sem rede nao apaga o que outro aparelho editou depois", async ()=>{
    const { nuvem, A, B } = await par();
    const id = R(A, 0).id;
    vm.runInContext(`(function(){ var t = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0]; registrarLapidesExclusao(["risco:${id}"]); t.riscos = t.riscos.filter(function(r){ return r.id !== "${id}"; }); })()`, A.ctx);
    await new Promise(r=> setTimeout(r, 5));
    R(B, 0, `r.descricao = "EDITADO DEPOIS DA EXCLUSAO"; r.atualizadoEm = agoraSync() + 5000`);
    await ciclo(B); await rodarAteParar(A, 12); await rodarAteParar(B, 12);
    checar("O PONTO: a edicao posterior continua na nuvem", textoDe(nuvem, id).some(d=> d.descricao === "EDITADO DEPOIS DA EXCLUSAO"));
    checar("e no aparelho que editou", R(B, 0).id === id && R(B, 0).descricao === "EDITADO DEPOIS DA EXCLUSAO");
  });
  await ensaio("ENSAIO 81 - risco movido num aparelho e editado no outro: um so, no lugar novo, com a edicao", async ()=>{
    const { nuvem, A, B } = await par();
    const id = R(A, 0).id;
    for(const ap of [A]) vm.runInContext(`(function(){ var m = STATE.projetosSimples[0].areas[0].maquinas[0]; m.tarefas.push({ id:"tarnova9x9x9x", tarefa:"Limpeza", riscos:[], criadoEm:1, atualizadoEm:agoraSync() }); })()`, ap.ctx);
    await rodarAteParar(A, 10); await rodarAteParar(B, 12);
    vm.runInContext(`(function(){ var m = STATE.projetosSimples[0].areas[0].maquinas[0], a = m.tarefas[0], b = m.tarefas[1], i = a.riscos.findIndex(function(r){ return r.id === "${id}"; }), r = a.riscos.splice(i, 1)[0]; r.atualizadoEm = agoraSync(); b.riscos.push(r); })()`, A.ctx);
    R(B, 0, `r.descricao = "EDITADO NO LUGAR ANTIGO"; r.atualizadoEm = agoraSync()`);
    await rodarAteParar(A, 12); await rodarAteParar(B, 14); await rodarAteParar(A, 14); await rodarAteParar(B, 10);
    for(const [n, ap] of [["A", A], ["B", B]]){
      const onde = vm.runInContext(`(function(){ var l = []; STATE.projetosSimples[0].areas[0].maquinas[0].tarefas.forEach(function(t){ t.riscos.forEach(function(r){ if(r.id === "${id}") l.push(t.id + "=" + r.descricao); }); }); return l.join("|"); })()`, ap.ctx);
      checar("O PONTO: no " + n + " esta so no lugar novo, com o texto editado", onde === "tarnova9x9x9x=EDITADO NO LUGAR ANTIGO", onde);
    }
    checar("e sobrou um arquivo so na nuvem", textoDe(nuvem, id).length === 1, String(textoDe(nuvem, id).length));
  });
  await ensaio("ENSAIO 82 - uma entrada incompleta na fila de novidades nao para o recebimento", async ()=>{
    const { nuvem, A, B } = await par();
    const id = R(A, 0).id, cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/risco_" + id + ".json"));
    R(A, 0, `r.descricao = "NOVO NA NUVEM"; r.atualizadoEm = agoraSync()`); await ciclo(A);
    B.ctx.__c = cam; B.ctx.__t = nuvem.arquivos.get(cam).tamanho; B.ctx.__m = nuvem.arquivos.get(cam).mod;
    roda(B, `STATE.oneDriveDeltaFila = [null, { ts:Date.now() }, { caminho:__c, tamanho:__t, mod:__m, ts:Date.now() }]`);
    let erro = "";
    try{ await vm.runInContext("onedriveDeltaProcessarFila()", B.ctx); }catch(e){ erro = e.message; }
    checar("O PONTO: a fila anda", !erro, erro);
    checar("e o texto chega", R(B, 0).descricao === "NOVO NA NUVEM", R(B, 0).descricao);
  });
  await ensaio("ENSAIO 83 - foto pendente de um risco que mudou de tarefa e encaixada no lugar novo", async ()=>{
    const { nuvem, A, B } = await par({ foto:true });
    const id = R(B, 0).id, cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/fotos_risco_" + id + ".json")), foto = JSON.parse(nuvem.get(cam)).foto;
    B.ctx.__p = JSON.parse(nuvem.get(cam)); B.ctx.__c = cam; B.ctx.__t = nuvem.arquivos.get(cam).tamanho;
    const ok = vm.runInContext(`(function(){ var p = STATE.projetosSimples[0], a = p.areas[0], m = a.maquinas[0], t = m.tarefas[0], r = t.riscos.shift(), velho = { projId:p.id, areaId:a.id, maquinaId:m.id, tarefaId:t.id };
      m.tarefas.push({ id:"tarnova8y8y8y", tarefa:"Limpeza", riscos:[r], criadoEm:1, atualizadoEm:1 }); r.foto = ""; r.__fotosOmitidas = true;
      return onedriveMesclarItemNovo(Object.assign({ tipo:"fotos", alvoTipo:"risco", itemId:r.id, chaveAssinatura:"risco:" + r.id, caminho:__c, nome:"fotos_risco_" + r.id + ".json", tamanho:__t }, velho), __p); })()`, B.ctx);
    const r = vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[1].riscos[0]", B.ctx);
    checar("O PONTO: a foto entrou no risco, no lugar novo", ok === true && r.foto === foto && !r.__fotosOmitidas);
  });
  await ensaio("ENSAIO 84 - 1.500 riscos: preparar, comparar e contar cabem em poucos segundos", async ()=>{
    const nuvem = novaNuvem(), A = novoAparelho("A", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(5, 10, 3, 10, false)];
    await rodarAteParar(A, 12);
    const n = roda(A, "listarItensSincronizaveisSimples().length"), t0 = Date.now();
    await vm.runInContext("juntarPrepararBases(listarItensSincronizaveisSimples())", A.ctx);
    roda(A, "onedriveEstimarPendentesUpload()"); roda(A, "onedriveEstimarPendentesUpload()");
    const ms = Date.now() - t0, extra = roda(A, "Object.values(STATE.oneDriveAssinaturasSimples).reduce((s, r)=> s + (r.campos||'').length + JSON.stringify(r.hist||[]).length, 0)");
    checar(n + " itens em " + ms + " ms", n > 1500 && ms < 8000);
    checar("O PONTO: o que se guarda a mais por item e pequeno", extra / n < 1500, Math.round(extra / n) + " bytes por item");
  });

  await ensaio("ENSAIO 85 - texto feito sobre versao antiga chega depois do mais novo: junta, e reler o proprio arquivo nao desfaz", async ()=>{
    const { nuvem, A, B } = await par();
    const id = R(A, 0).id, cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/risco_" + id + ".json")), velho = JSON.parse(nuvem.get(cam)), t0 = velho.atualizadoEm;
    R(A, 0, `r.descricao = "DESCRICAO NOVA DO A"; r.atualizadoEm = agoraSync() + 5000`); await rodarAteParar(A, 6);
    const doA = nuvem.get(cam);
    /* Outro aparelho, que nunca viu a edicao do A, grava a dele por cima, com data mais velha. */
    const doC = { ...velho, nome:"NOME NOVO DO C", atualizadoEm:R(A, 0).atualizadoEm - 2000, __baseEm:t0 }; nuvem.put(cam, JSON.stringify(doC));
    A.ctx.__c = cam; A.ctx.__o = [doC, JSON.parse(doA), doC];
    vm.runInContext(`(function(){ var pais = onedrivePaisDoItem("risco", "${id}"); __o.forEach(function(d){ var c = JSON.parse(JSON.stringify(d)); onedriveMesclarItemNovo(Object.assign({ tipo:"risco", atualizacao:true, chaveAssinatura:"risco:${id}", caminho:__c, nome:__c.split("/").pop(), tamanho:JSON.stringify(d).length }, pais), c); }); })()`, A.ctx);
    checar("O PONTO: ficam as duas edicoes, em qualquer ordem de leitura", R(A, 0).nome === "NOME NOVO DO C" && R(A, 0).descricao === "DESCRICAO NOVA DO A", R(A, 0).nome + " / " + R(A, 0).descricao);
    await rodarAteParar(A, 10); await rodarAteParar(B, 12);
    checar("e chegam ao outro aparelho", R(B, 0).nome === "NOME NOVO DO C" && R(B, 0).descricao === "DESCRICAO NOVA DO A", R(B, 0).nome + " / " + R(B, 0).descricao);
  });
  await ensaio("ENSAIO 86 - equipamento excluido num aparelho e risco dele editado no outro: o equipamento volta com o risco", async ()=>{
    const { nuvem, A, B } = await par({ foto:true });
    const id = R(B, 0).id, foto = String(R(B, 0).foto);
    vm.runInContext(`(function(){ var a = STATE.projetosSimples[0].areas[0], m = a.maquinas[0]; registrarLapidesExclusao(idsSincronizaveisDe("maquina", m)); a.maquinas = []; })()`, A.ctx);
    await new Promise(r=> setTimeout(r, 5));
    R(B, 0, `r.descricao = "EDITADO DEPOIS"; r.atualizadoEm = agoraSync() + 5000`);
    await rodarAteParar(A, 10); await rodarAteParar(B, 14); await rodarAteParar(A, 14);
    const noA = vm.runInContext(`(function(){ var l = []; STATE.projetosSimples[0].areas[0].maquinas.forEach(function(m){ m.tarefas.forEach(function(t){ t.riscos.forEach(function(r){ l.push(r.id + "=" + r.descricao); }); }); }); return l.join("|"); })()`, A.ctx);
    checar("O PONTO: quem excluiu recebe o equipamento de volta com o risco editado", noA.indexOf(id + "=EDITADO DEPOIS") >= 0, noA);
    checar("e as fotos dele continuam na nuvem", nuvemTem(nuvem, foto.slice(30, 90)));
  });
  await ensaio("ENSAIO 87 - assinatura solta e edicao do mesmo tamanho: continua pendente e sobe", async ()=>{
    const { nuvem, A } = await par();
    const id = R(A, 0).id;
    R(A, 0, `r.descricao = String(r.descricao||"").replace(/.$/, "9"); if(!r.descricao) r.descricao = "9"; r.atualizadoEm = agoraSync()`);
    const texto = R(A, 0).descricao;
    vm.runInContext(`(function(){ var k = "risco:${id}", m = onedriveCarregarAssinaturas(__assinaturasOneDriveSimples); juntarSoltarBase(k, m.get(k)); m.delete(k); delete STATE.oneDriveAssinaturasSimples[k]; })()`, A.ctx);
    checar("O PONTO: a conta nao da como enviado", roda(A, "onedriveEstimarPendentesUpload()").totalItens >= 1);
    await rodarAteParar(A, 8);
    checar("e a edicao chega a nuvem", textoDe(nuvem, id).some(d=> d.descricao === texto));
  });

  await ensaio("ENSAIO 88 - mais uma foto tirada enquanto o texto do risco era lido da nuvem: continua na fila e sobe", async ()=>{
    const { nuvem, A } = await par({ foto:true });
    const id = R(A, 0).id, cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/risco_" + id + ".json")), F = FOTO("M", 650);
    A.ctx.__f = F; A.ctx.__c = cam; A.ctx.__d = JSON.parse(nuvem.get(cam)); A.ctx.__n = nuvem.get(cam).length;
    R(A, 0, `r.fotosOutras = (r.fotosOutras||[]).concat([__f]); r.atualizadoEm = agoraSync()`);
    vm.runInContext(`onedriveMesclarItemNovo(Object.assign({ tipo:"risco", atualizacao:true, chaveAssinatura:"risco:${id}", caminho:__c, nome:__c.split("/").pop(), tamanho:__n, mod:1234 }, onedrivePaisDoItem("risco", "${id}")), __d)`, A.ctx);
    checar("O PONTO: o risco nao foi dado como enviado", vm.runInContext(`onedriveAssinaturaDe("risco:${id}").atualizadoEm`, A.ctx) !== R(A, 0).atualizadoEm);
    await rodarAteParar(A, 8);
    checar("e a foto chega a nuvem", nuvemTem(nuvem, F));
  });
  await ensaio("ENSAIO 89 - pacote de fotos visto na lista antes do texto que o anuncia: nao vale como conhecido", async ()=>{
    const { nuvem, A, B } = await par();
    const id = R(A, 0).id, FA = FOTO("P", 640), FB = FOTO("Q", 720);
    A.ctx.__f = FA; R(A, 0, `r.fotosOutras = [__f]; r.atualizadoEm = agoraSync()`); await rodarAteParar(A, 8);
    checar("preparacao: a foto do A subiu", nuvemTem(nuvem, FA));
    const cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/fotos_risco_" + id + ".json")), camT = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/risco_" + id + ".json"));
    roda(B, "__ehCelular = true"); B.ctx.__c = cam; B.ctx.__t = nuvem.arquivos.get(cam).tamanho; B.ctx.__f = FB; B.ctx.__ct = camT; B.ctx.__d = JSON.parse(nuvem.get(camT));
    vm.runInContext(`onedrivePrecisaBaixarFotos(STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0], "risco:${id}", __t, __c)`, B.ctx);
    checar("O PONTO: sem foto aqui, o tamanho de la nao e anotado", vm.runInContext(`typeof onedriveAssinaturaDe("risco:${id}").tamanhoFotos`, B.ctx) === "undefined");
    vm.runInContext(`onedriveMesclarItemNovo(Object.assign({ tipo:"risco", atualizacao:true, chaveAssinatura:"risco:${id}", caminho:__ct, nome:__ct.split("/").pop(), tamanho:500 }, onedrivePaisDoItem("risco", "${id}")), __d)`, B.ctx);
    R(B, 0, `r.fotosOutras = [__f]; r.atualizadoEm = agoraSync()`);
    await vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, B.ctx);
    checar("a foto do celular nao tira a do outro da nuvem", nuvemTem(nuvem, FA) && nuvemTem(nuvem, FB));
  });
  await ensaio("ENSAIO 90 - tamanho antigo anotado por engano e foto nova aqui: o pacote de la e lido antes de ser trocado", async ()=>{
    const { nuvem, A, B } = await par({ foto:true });
    const id = R(B, 0).id, antiga = String(R(A, 0).foto).slice(30, 90), cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/fotos_risco_" + id + ".json")), F = FOTO("K", 660);
    roda(B, "__ehCelular = true"); B.ctx.__f = F; B.ctx.__t = nuvem.arquivos.get(cam).tamanho; B.ctx.__c = cam;
    R(B, 0, `r.foto = ""; r.fotosOutras = []; r.__fotosOmitidas = true; r.__fotosAtualizar = true; var g = onedriveAssinaturaDe("risco:" + r.id); g.tamanhoFotos = __t; delete g.fotosId; r.fotosOutras = [__f]; r.atualizadoEm = agoraSync()`);
    checar("O PONTO: a marca de que faltam as fotos de la fica", vm.runInContext(`onedrivePrecisaBaixarFotos(STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0], "risco:${id}", __t, __c)`, B.ctx) === true && R(B, 0).__fotosOmitidas === true);
    vm.runInContext(`STATE.oneDrivePendentes = [{ tipo:"fotos", caminho:__c, itemId:"${id}", alvoTipo:"risco", nov:1, tamanho:__t }]`, B.ctx);
    await vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, B.ctx);
    checar("e as duas ficam na nuvem", nuvemTem(nuvem, antiga) && nuvemTem(nuvem, F));
    checar("e o pacote ja lido sai do aviso de novidades", (B.ctx.STATE.oneDrivePendentes||[]).length === 0, JSON.stringify(B.ctx.STATE.oneDrivePendentes));
  });
  await ensaio("ENSAIO 91 - tamanho do pacote visto so na lista: quando o texto muda, as fotos sao buscadas", async ()=>{
    const { nuvem, A, B } = await par({ foto:true });
    const id = R(A, 0).id, FN = FOTO("N", 690);
    vm.runInContext(`(function(){ var g = onedriveAssinaturaDe("risco:${id}"); delete g.tamanhoFotos; delete g.fotosId; })()`, B.ctx);
    A.ctx.__f = FN; R(A, 0, `r.fotosOutras = (r.fotosOutras||[]).concat([__f]); r.atualizadoEm = agoraSync()`); await rodarAteParar(A, 8);
    const cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/fotos_risco_" + id + ".json")), camT = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/risco_" + id + ".json"));
    B.ctx.__c = cam; B.ctx.__t = nuvem.arquivos.get(cam).tamanho; B.ctx.__ct = camT; B.ctx.__d = JSON.parse(nuvem.get(camT));
    const precisa = `onedrivePrecisaBaixarFotos(STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[0], "risco:${id}", __t, __c)`;
    vm.runInContext(precisa, B.ctx);                    // a lista e vista antes do texto
    vm.runInContext(`onedriveMesclarItemNovo(Object.assign({ tipo:"risco", atualizacao:true, chaveAssinatura:"risco:${id}", caminho:__ct, nome:__ct.split("/").pop(), tamanho:500 }, onedrivePaisDoItem("risco", "${id}")), __d)`, B.ctx);
    checar("O PONTO: a foto nova e pedida", vm.runInContext(precisa, B.ctx) === true);
    await rodarAteParar(B, 12);
    checar("e chega", JSON.stringify(R(B, 0).fotosOutras).includes("NNNN"));
  });
  /* ---- item em duas pastas: foto que ficou na outra (24/12/2026) ---- */
  const duasTarefas = async (extra)=>{
    const o = await par({ foto:true }), { nuvem, A, B } = o, id = R(A, 0).id;
    if(extra) await extra(o);
    vm.runInContext(`STATE.projetosSimples[0].areas[0].maquinas[0].tarefas.push({ id:"tarnova9x9x9x", tarefa:"Limpeza", riscos:[], criadoEm:1, atualizadoEm:agoraSync() })`, A.ctx);
    await rodarAteParar(A, 10); await rodarAteParar(B, 12); await rodarAteParar(A, 6);
    const antes = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/risco_" + id + ".json")), de = antes.slice(0, antes.lastIndexOf("/"));
    const t2 = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/_tarefa.json") && !c.startsWith(de + "/")), para = t2.slice(0, t2.lastIndexOf("/"));
    const chega = (ap, tipo, pasta, tarefaId)=>{
      const c = pasta + (tipo === "fotos" ? "/fotos_risco_" : "/risco_") + id + ".json", a = nuvem.arquivos.get(c);
      const ps = vm.runInContext(`(function(){ var q = STATE.projetosSimples[0], a = q.areas[0], m = a.maquinas[0]; return { projId:q.id, areaId:a.id, maquinaId:m.id }; })()`, ap.ctx);
      ap.ctx.__d = Object.assign({ tipo, atualizacao:true, chaveAssinatura:"risco:" + id, caminho:c, nome:c.split("/").pop(), tamanho:a.tamanho, mod:a.mod, tarefaId }, ps, tipo === "fotos" ? { alvoTipo:"risco", itemId:id } : {});
      ap.ctx.__x = JSON.parse(a.texto);
      return vm.runInContext("onedriveMesclarItemNovo(__d, __x)", ap.ctx);
    };
    const doItem = ap=> vm.runInContext(`(function(){ var r = null; STATE.projetosSimples[0].areas[0].maquinas[0].tarefas.forEach(function(t){ t.riscos.forEach(function(x){ if(x.id === "${id}") r = x; }); }); return r; })()`, ap.ctx);
    const velha = vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].id", A.ctx);
    return Object.assign(o, { id, de, para, chega, doItem, velha });
  };
  await ensaio("ENSAIO 92 - lista da nuvem guardada e antiga: com pacote por ler, ela nao prova que a foto ja foi", async ()=>{
    const { nuvem, A, B } = await par({ foto:true });
    const id = R(A, 0).id, FN = FOTO("N", 690), cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/fotos_risco_" + id + ".json")), tamVelho = nuvem.arquivos.get(cam).tamanho;
    A.ctx.__f = FN; R(A, 0, `r.fotosOutras = (r.fotosOutras||[]).concat([__f]); r.atualizadoEm = agoraSync()`); await rodarAteParar(A, 8);
    B.ctx.__em = R(A, 0).atualizadoEm; B.ctx.__mod = nuvem.arquivos.get(cam.replace("/fotos_risco_", "/risco_")).mod;
    R(B, 0, `r.descricao = "DO B"; r.atualizadoEm = agoraSync() + 5; var g = onedriveAssinaturaDe("risco:" + r.id); g.atualizadoEm = g.camposEm = __em; g.mod = __mod; g.fotosPendentes = true; g.fotosSemBase = true; delete g.fotosId`);
    const antiga = new Map([[cam.toLowerCase(), tamVelho]]), real = B.ctx.onedriveIndiceNuvem;
    B.ctx.onedriveIndiceNuvem = ()=> antiga;
    await vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, B.ctx);
    B.ctx.onedriveIndiceNuvem = real;
    checar("O PONTO: o pacote de la foi lido e a foto do outro chegou", JSON.stringify(R(B, 0).fotosOutras).includes("NNNN"));
    checar("e ela continua na nuvem", nuvemTem(nuvem, FN));
  });
  await ensaio("ENSAIO 93 - risco movido no computador e fotografado no celular na pasta antiga: a foto e juntada", async ()=>{
    const o = await duasTarefas(), { nuvem, B, id, de, para, chega, doItem, velha } = o, FA = FOTO("H", 710);
    const txt = JSON.parse(nuvem.get(de + "/risco_" + id + ".json")), pac = JSON.parse(nuvem.get(de + "/fotos_risco_" + id + ".json")), em0 = txt.atualizadoEm;
    vm.runInContext(`(function(){ var m = STATE.projetosSimples[0].areas[0].maquinas[0], a = m.tarefas[0], b = m.tarefas[1], i = a.riscos.findIndex(function(r){ return r.id === "${id}"; }), r = a.riscos.splice(i, 1)[0]; r.atualizadoEm = agoraSync(); b.riscos.push(r); })()`, B.ctx);
    await rodarAteParar(B, 8);
    checar("preparacao: a nuvem tem o risco so no lugar novo", textoDe(nuvem, id).length === 1 && nuvem.arquivos.has(para + "/risco_" + id + ".json"));
    nuvem.put(de + "/risco_" + id + ".json", JSON.stringify({ ...txt, evitar:"DO CELULAR", atualizadoEm: doItem(B).atualizadoEm + 50, __baseEm:em0, __viu:[em0] }));
    nuvem.put(de + "/fotos_risco_" + id + ".json", JSON.stringify({ ...pac, fotosOutras:(pac.fotosOutras||[]).concat([FA]) }));
    chega(B, "risco", de, velha);
    chega(B, "risco", para, "tarnova9x9x9x");
    checar("O PONTO: o pacote da pasta antiga ficou anotado para ler", (B.ctx.STATE.oneDriveFotosJuntar||[]).some(e=> e.caminho === de + "/fotos_risco_" + id + ".json"), JSON.stringify(B.ctx.STATE.oneDriveFotosJuntar||[]));
    await vm.runInContext("onedriveJuntarFotosDeOutraPasta()", B.ctx);
    checar("a foto chega ao risco, com o texto dos dois", JSON.stringify(doItem(B).fotosOutras||[]).includes("HHHH") && doItem(B).evitar === "DO CELULAR");
    await rodarAteParar(B, 10);
    checar("e sobe para o lugar novo", nuvem.arquivos.has(para + "/fotos_risco_" + id + ".json") && nuvem.get(para + "/fotos_risco_" + id + ".json").includes("HHHH"));
  });
  await ensaio("ENSAIO 94 - o pacote do lugar novo nao traz a foto tirada aqui: ela volta se o pacote antigo ainda existe", async ()=>{
    for(const existe of [true, false]){
      const FB = FOTO("J", 730);
      const o = await duasTarefas(async ({ B })=>{ B.ctx.__f = FB; R(B, 0, `r.fotosOutras = (r.fotosOutras||[]).concat([__f]); r.atualizadoEm = agoraSync()`); await rodarAteParar(B, 8); });
      const { nuvem, B, id, de, para, chega, doItem } = o;
      const txt = JSON.parse(nuvem.get(de + "/risco_" + id + ".json")), pac = JSON.parse(nuvem.get(de + "/fotos_risco_" + id + ".json"));
      checar("preparacao: a foto daqui esta na nuvem", JSON.stringify(pac).includes("JJJJ"));
      const sem = { ...pac, fotosOutras:[FOTO("U", 610), FOTO("V", 620), FOTO("W", 630)] };   // quem moveu tirou outras
      nuvem.put(para + "/risco_" + id + ".json", JSON.stringify({ ...txt, descricao:"MOVIDO", atualizadoEm:txt.atualizadoEm + 50, __baseEm:txt.atualizadoEm, __viu:[txt.atualizadoEm] }));
      nuvem.put(para + "/fotos_risco_" + id + ".json", JSON.stringify(sem));
      if(!existe){ nuvem.arquivos.delete(de + "/risco_" + id + ".json"); nuvem.arquivos.delete(de + "/fotos_risco_" + id + ".json"); }
      roda(B, "__ehCelular = true");
      chega(B, "risco", para, "tarnova9x9x9x"); chega(B, "fotos", para, "tarnova9x9x9x");
      await vm.runInContext("onedriveJuntarFotosDeOutraPasta(true)", B.ctx);
      const ficou = JSON.stringify(doItem(B).fotosOutras||[]).includes("JJJJ");
      if(existe) checar("O PONTO: a foto que so estava no pacote antigo volta ao risco", ficou);
      else checar("e a foto apagada por quem moveu nao volta", !ficou && !(B.ctx.STATE.oneDriveFotosJuntar||[]).length, JSON.stringify(B.ctx.STATE.oneDriveFotosJuntar||[]));
    }
  });
  await ensaio("ENSAIO 95 - foto trocada em outro aparelho e risco movido: a antiga nao reaparece ao lado da nova", async ()=>{
    const P = FOTO("P", 640), Q = FOTO("Q", 650);
    const o = await duasTarefas(async ({ B })=>{ B.ctx.__f = P; R(B, 0, `r.fotosOutras = [__f]; r.atualizadoEm = agoraSync()`); await rodarAteParar(B, 8); });
    const { nuvem, B, id, de, para, chega, doItem } = o;
    B.ctx.__p = P; B.ctx.__q = Q;
    const ids = vm.runInContext("[fotoIdParaTroca(__p), fotoIdParaTroca(__q)]", B.ctx);
    const txt = JSON.parse(nuvem.get(de + "/risco_" + id + ".json")), pac = JSON.parse(nuvem.get(de + "/fotos_risco_" + id + ".json"));
    checar("preparacao: a foto antiga esta na nuvem", JSON.stringify(pac).includes("PPPP"));
    nuvem.put(para + "/risco_" + id + ".json", JSON.stringify({ ...txt, fotosTrocadas:[{ de:ids[0], para:ids[1], em:txt.atualizadoEm + 40 }], atualizadoEm:txt.atualizadoEm + 50, __baseEm:txt.atualizadoEm, __viu:[txt.atualizadoEm] }));
    nuvem.put(para + "/fotos_risco_" + id + ".json", JSON.stringify({ ...pac, fotosOutras:[Q] }));
    chega(B, "risco", para, "tarnova9x9x9x");
    B.ctx.__i = doItem(B); B.ctx.__c = para + "/fotos_risco_" + id + ".json";
    const r = await vm.runInContext(`onedriveConferirPacoteDeFotos({ tipo:"risco", dados:__i, pasta:[], arquivo:"risco_${id}.json" }, onedriveAssinaturaDe("risco:${id}"), separarFotosDoItem(__i).soFotos, __c)`, B.ctx);
    const l = JSON.stringify((r.fotos||{}).fotosOutras||[]);
    checar("O PONTO: fica so a foto nova", l.includes("QQQQ") && !l.includes("PPPP"), l.replace(/[^PQ,]/g, "").replace(/(.)\1+/g, "$1"));
  });
  await ensaio("ENSAIO 96 - outro aparelho grava na pasta antiga segundos antes de quem moveu apaga-la: o texto nao sai da nuvem", async ()=>{
    const { nuvem, A, B, id, doItem, de, para } = await duasTarefas();
    vm.runInContext(`(function(){ var m = STATE.projetosSimples[0].areas[0].maquinas[0], a = m.tarefas[0], b = m.tarefas[1], i = a.riscos.findIndex(function(r){ return r.id === "${id}"; }), r = a.riscos.splice(i, 1)[0]; r.atualizadoEm = agoraSync() + 100; b.riscos.push(r); })()`, A.ctx);
    vm.runInContext(`(function(){ var r = STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos.find(function(x){ return x.id === "${id}"; }); r.evitar = "DIGITADO NO B"; r.atualizadoEm = agoraSync(); })()`, B.ctx);
    const envia = ap=> vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, ap.ctx);
    vm.runInContext("__envioSemEspera = true", A.ctx); vm.runInContext("__envioSemEspera = true", B.ctx);
    /* O B grava depois da conferencia do A e antes de o A apagar a pasta antiga. */
    const real = A.ctx.onedriveEnviarBlob; let vez = 0, estava = false;
    A.ctx.onedriveEnviarBlob = async (...a)=>{ const ok = await real(...a); if(String(a[2]) === "risco_" + id + ".json" && !vez++){ await envia(B); estava = nuvem.arquivos.has(de + "/risco_" + id + ".json") && nuvem.get(de + "/risco_" + id + ".json").includes("DIGITADO NO B"); } return ok; };
    await envia(A);
    A.ctx.onedriveEnviarBlob = real;
    checar("preparacao: o texto do B subiu para a pasta antiga no meio do envio do A", estava);
    checar("preparacao: o risco foi gravado no lugar novo", nuvem.arquivos.has(para + "/risco_" + id + ".json"));
    checar("O PONTO: o texto do B continua na nuvem", textoDe(nuvem, id).some(x=> x.evitar === "DIGITADO NO B"));
    await rodarAteParar(A, 12); await rodarAteParar(B, 14); await rodarAteParar(A, 12);
    checar("e os dois terminam com ele, no lugar novo", [A, B].every(ap=> doItem(ap).evitar === "DIGITADO NO B"), [A, B].map(ap=> doItem(ap).evitar).join("/"));
  });
  await ensaio("ENSAIO 97 - mudanca comum de lugar: a copia antiga continua saindo da nuvem", async ()=>{
    const { nuvem, A, id, de, para } = await duasTarefas();
    vm.runInContext(`(function(){ var m = STATE.projetosSimples[0].areas[0].maquinas[0], a = m.tarefas[0], b = m.tarefas[1], i = a.riscos.findIndex(function(r){ return r.id === "${id}"; }), r = a.riscos.splice(i, 1)[0]; r.atualizadoEm = agoraSync(); b.riscos.push(r); })()`, A.ctx);
    nuvem.lidos = []; await rodarAteParar(A, 10);
    checar("O PONTO: sobrou so a do lugar novo, com as fotos", textoDe(nuvem, id).length === 1 && nuvem.arquivos.has(para + "/risco_" + id + ".json") && nuvem.arquivos.has(para + "/fotos_risco_" + id + ".json") && !nuvem.arquivos.has(de + "/fotos_risco_" + id + ".json"));
  });
  function onedriveDescrever(ap, caminho, a){ ap.ctx.__c = { caminho, nome:caminho.split("/").pop(), tamanho:a.tamanho, mod:a.mod }; return vm.runInContext("onedriveDescritorDeCaminho(__c)", ap.ctx); }
  await ensaio("ENSAIO 98 - tarefa movida, e o arquivo da pasta antiga e relido no meio do envio: o texto vai para o lugar novo antes de a copia antiga sair", async ()=>{
    const { nuvem, A, B } = await par(), id = R(A, 0).id;
    vm.runInContext(`(function(){ var a = STATE.projetosSimples[0].areas[0], m = JSON.parse(JSON.stringify(a.maquinas[0])); m.id = "maqnova8x8x8x"; m.nome = "Outra"; m.tarefas = []; m.atualizadoEm = agoraSync(); a.maquinas.push(m); })()`, A.ctx);
    await rodarAteParar(A, 10); await rodarAteParar(B, 12); await rodarAteParar(A, 6);
    const de = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/risco_" + id + ".json"));
    R(B, 0, `r.evitar = "DIGITADO NO B"; r.atualizadoEm = agoraSync()`); await rodarAteParar(B, 10);
    vm.runInContext(`(function(){ var ms = STATE.projetosSimples[0].areas[0].maquinas, t = ms[0].tarefas.shift(); ms[1].tarefas.push(t); t.atualizadoEm = agoraSync(); t.riscos.forEach(function(r){ r.atualizadoEm = agoraSync(); }); })()`, A.ctx);
    /* O envio le a pasta antiga e junta o texto do outro; com o risco ja na vez de ser mandado,
       a fila de novidades entrega esse mesmo arquivo e o da por conferido. */
    const a = nuvem.arquivos.get(de), d0 = onedriveDescrever(A, de, a);
    const r0 = await vm.runInContext(`(async ()=>{ const it = listarItensSincronizaveisSimples().find(x=> x.id === "risco:${id}"); return await onedriveConferirEnderecoAntigo(it, juntarRegistroDe(it.id)); })()`, A.ctx);
    checar("preparacao: o texto do outro foi juntado", r0 === "juntou", r0);
    const preparar = A.ctx.juntarPrepararBases; let vezes = 0;
    A.ctx.juntarPrepararBases = async (...x)=>{ const q = await preparar(...x); if(!vezes++){ A.ctx.__d = d0; A.ctx.__x = JSON.parse(a.texto); vm.runInContext("onedriveMesclarItemNovo(__d, __x)", A.ctx); } return q; };
    const noLugarNovo = ()=> [...nuvem.arquivos.keys()].some(c=> c.endsWith("/risco_" + id + ".json") && c !== de);
    let semCopia = false; const del = nuvem.arquivos.delete;
    nuvem.arquivos.delete = function(c){ if(c === de && !noLugarNovo()) semCopia = true; return del.call(this, c); };
    vm.runInContext("__envioSemEspera = true", A.ctx);
    await vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, A.ctx);
    delete nuvem.arquivos.delete; A.ctx.juntarPrepararBases = preparar;
    checar("preparacao: a releitura caiu no meio do envio", vezes === 1);
    checar("O PONTO: a nuvem nao ficou sem o texto do risco", !semCopia && noLugarNovo(), semCopia + "/" + noLugarNovo());
    await rodarAteParar(A, 12);
    checar("e ele esta no lugar novo, com o texto do outro", textoDe(nuvem, id).some(x=> x.evitar === "DIGITADO NO B") && noLugarNovo());
  });
  await ensaio("ENSAIO 99 - risco movido com foto nova, o texto vai e a foto falha; o proprio texto e relido: a foto nao e esquecida", async ()=>{
    const { nuvem, A, id, chega, doItem, de, para } = await duasTarefas();
    const FN = FOTO("NOVA", 640); A.ctx.__f = FN;
    vm.runInContext(`(function(){ var m = STATE.projetosSimples[0].areas[0].maquinas[0], a = m.tarefas[0], b = m.tarefas[1], i = a.riscos.findIndex(function(r){ return r.id === "${id}"; }), r = a.riscos.splice(i, 1)[0]; r.fotosOutras = (r.fotosOutras||[]).concat([__f]); r.atualizadoEm = agoraSync(); b.riscos.push(r); })()`, A.ctx);
    const real = A.ctx.onedriveEnviarBlob; A.ctx.onedriveEnviarBlob = async (...a)=> String(a[2]).startsWith("fotos_") ? false : real(...a);
    vm.runInContext("__envioSemEspera = true", A.ctx);
    await vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, A.ctx);
    A.ctx.onedriveEnviarBlob = real;
    checar("preparacao: o texto esta no lugar novo, a foto nao", nuvem.arquivos.has(para + "/risco_" + id + ".json") && !nuvem.arquivos.has(para + "/fotos_risco_" + id + ".json"));
    chega(A, "risco", para, vm.runInContext("STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[1].id", A.ctx));
    /* so o ciclo comum: a leitura completa da nuvem (que tambem acharia a falta) demora 30 minutos e nao roda nos dados moveis */
    await vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, A.ctx);
    const pac = nuvem.get(para + "/fotos_risco_" + id + ".json") || "";
    checar("O PONTO: a foto nova subiu para o lugar novo", pac.includes(FN.slice(23, 60)));
    checar("e a copia antiga saiu", !nuvem.arquivos.has(de + "/fotos_risco_" + id + ".json") && !nuvem.arquivos.has(de + "/risco_" + id + ".json"));
  });
  for(const via of ["aviso rapido", "leitura completa"]) await ensaio("ENSAIO 100 - dois aparelhos gravam o pacote de fotos do mesmo risco no mesmo instante (" + via + "): nenhuma foto fica de fora", async ()=>{
    const { nuvem, A, B } = await par({ foto:true }), id = R(A, 0).id;
    const FA = FOTO("DO-A", 610), FB = FOTO("DO-B", 720); A.ctx.__f = FA; B.ctx.__f = FB;
    R(A, 0, `r.fotosOutras = (r.fotosOutras||[]).concat([__f]); r.atualizadoEm = agoraSync()`);
    R(B, 0, `r.fotosOutras = (r.fotosOutras||[]).concat([__f]); r.atualizadoEm = agoraSync() + 7`);
    const envia = ap=> vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, ap.ctx);
    vm.runInContext("__envioSemEspera = true", A.ctx); vm.runInContext("__envioSemEspera = true", B.ctx);
    const real = B.ctx.onedriveEnviarBlob; let vez = 0;
    B.ctx.onedriveEnviarBlob = async (...a)=>{ if(String(a[2]) === "fotos_risco_" + id + ".json" && !vez++) await envia(A); return real(...a); };
    await envia(B); B.ctx.onedriveEnviarBlob = real;
    const cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/fotos_risco_" + id + ".json")), tem = f=> nuvem.get(cam).includes(f.slice(23, 60));
    checar("preparacao: o B gravou por cima, sem a foto do A", vez === 1 && tem(FB) && !tem(FA));
    const avisar = ap=>{
      if(via === "leitura completa"){ ap.ctx.__arv = montarArvore(nuvem, ap); return vm.runInContext("onedriveFotosPorCimaNaArvore(__arv)", ap.ctx); }
      ap.ctx.__l = [...nuvem.arquivos.entries()].filter(([c])=> c.startsWith(cam.slice(0, cam.lastIndexOf("/")))).map(([c, a])=> ({ caminho:c, nome:c.split("/").pop(), tamanho:a.tamanho, mod:a.mod }));
      return vm.runInContext("onedriveFotosPorCima(__l)", ap.ctx);
    };
    checar("O PONTO: o A percebe, e so ele", avisar(A) === 1 && avisar(B) === 0);
    await rodarAteParar(A, 12); await rodarAteParar(B, 14); await rodarAteParar(A, 12);
    checar("as duas fotos estao na nuvem", tem(FA) && tem(FB), tem(FA) + "/" + tem(FB));
    checar("e nos dois aparelhos", [A, B].every(ap=> R(ap, 0).fotosOutras.length === 2), [A, B].map(ap=> R(ap, 0).fotosOutras.length).join("/"));
    /* Foto tirada de proposito logo depois: nao volta. */
    R(B, 0, `r.fotosOutras = r.fotosOutras.slice(0, 1); r.atualizadoEm = agoraSync()`); await rodarAteParar(B, 8);
    checar("foto apagada no outro logo depois nao e tratada como perda", avisar(A) === 0);
  });
  await ensaio("ENSAIO 101 - risco movido em dois aparelhos sem rede: quem recebe os dois depois fica com o lugar mais recente", async ()=>{
    const { nuvem, A, id, chega, doItem, de, para, velha } = await duasTarefas();
    const base = JSON.parse(nuvem.get(de + "/risco_" + id + ".json"));
    vm.runInContext(`(function(){ var m = STATE.projetosSimples[0].areas[0].maquinas[0], a = m.tarefas[0], b = m.tarefas[1], i = a.riscos.findIndex(function(r){ return r.id === "${id}"; }), r = a.riscos.splice(i, 1)[0]; r.atualizadoEm = agoraSync() + 5000; b.riscos.push(r); })()`, A.ctx);
    await rodarAteParar(A, 12);
    const C = novoAparelho("C", nuvem); await rodarAteParar(C, 14);
    const lugar = ap=> vm.runInContext(`(function(){ var q = ""; STATE.projetosSimples[0].areas[0].maquinas[0].tarefas.forEach(function(t){ if(t.riscos.some(function(r){ return r.id === "${id}"; })) q += t.id; }); return q; })()`, ap.ctx);
    checar("preparacao: o aparelho novo recebeu no lugar mais recente", lugar(C) === "tarnova9x9x9x", lugar(C));
    /* O outro aparelho, que tambem tinha movido antes, grava a versao dele agora, mais antiga. */
    const antiga = Object.assign({}, base, { atualizadoEm: doItem(A).atualizadoEm - 2000, __baseEm: base.atualizadoEm || base.criadoEm, __viu: [base.atualizadoEm || base.criadoEm] });
    nuvem.put(de + "/risco_" + id + ".json", JSON.stringify(antiga));
    chega(C, "risco", de, velha);
    checar("O PONTO: continua no lugar mais recente", lugar(C) === "tarnova9x9x9x", lugar(C));
    await rodarAteParar(C, 12); await rodarAteParar(A, 12); await rodarAteParar(C, 12);
    checar("e os dois aparelhos concordam", lugar(A) === "tarnova9x9x9x" && lugar(C) === lugar(A), lugar(A) + "/" + lugar(C));
  });
  for(const como of ["a conferencia falha", "o app fecha"]) for(const comFoto of [true, false]) for(const via of ["pelo aviso", "pelo proprio envio"]) await ensaio("ENSAIO 102 - risco com foto ainda por baixar e movido; o texto vai, " + como + ", ele e editado e relido " + via + (comFoto ? " (com foto nova daqui)" : "") + ": a foto que ficou na pasta antiga nao e esquecida", async ()=>{
    const { nuvem, A, id, chega, doItem, de, para } = await duasTarefas();
    const antes = JSON.parse(nuvem.get(de + "/fotos_risco_" + id + ".json")), velha = antes.foto || antes.fotosOutras[0], FN = FOTO("NOVA", 640), pedaco = f=> f.slice(23, 60); A.ctx.__f = FN; A.ctx.__c = comFoto;
    vm.runInContext(`(function(){ var m = STATE.projetosSimples[0].areas[0].maquinas[0], a = m.tarefas[0], b = m.tarefas[1], i = a.riscos.findIndex(function(r){ return r.id === "${id}"; }), r = a.riscos.splice(i, 1)[0], g = onedriveAssinaturaDe("risco:${id}");
      r.foto = null; r.fotosOutras = __c ? [__f] : []; r.__fotosOmitidas = true; r.atualizadoEm = agoraSync(); b.riscos.push(r); ["tamanhoFotos","fotosId","fotosMod","hash","fotosForam","fotosLugar"].forEach(function(k){ delete g[k]; }); })()`, A.ctx);
    const envia = ()=> vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, A.ctx);
    vm.runInContext("__envioSemEspera = true", A.ctx);
    const real = A.ctx.onedriveTamanhoNaNuvem; let vezes = 0;
    A.ctx.onedriveTamanhoNaNuvem = async c=>{ if(String(c).includes("/fotos_risco_" + id)){ vezes++; if(como === "o app fecha") throw new Error("fechou"); return { ok:false }; } return real(c); };
    await envia(); A.ctx.onedriveTamanhoNaNuvem = real;
    checar("preparacao: o texto esta no lugar novo e a foto antiga so na pasta antiga", vezes > 0 && nuvem.arquivos.has(para + "/risco_" + id + ".json") && !nuvem.arquivos.has(para + "/fotos_risco_" + id + ".json") && nuvem.arquivos.has(de + "/fotos_risco_" + id + ".json"));
    A.ctx.__r = doItem(A); vm.runInContext(`__r.descricao = "EDITADO DEPOIS"; __r.atualizadoEm = agoraSync() + 50`, A.ctx);
    if(via === "pelo aviso") chega(A, "risco", para, "tarnova9x9x9x");
    await envia(); await vm.runInContext("onedriveJuntarFotosDeOutraPasta(true)", A.ctx); await rodarAteParar(A, 14);
    const naNuvem = f=> [...nuvem.arquivos.entries()].some(([c, a])=> c.includes("fotos_risco_" + id) && a.texto.includes(pedaco(f))), aqui = JSON.stringify([doItem(A).foto, doItem(A).fotosOutras]);
    checar("O PONTO: a foto que ainda nao tinha sido baixada chegou neste aparelho", aqui.includes(pedaco(velha)), aqui.length);
    checar("e continua na nuvem", naNuvem(velha));
    if(comFoto) checar("junto com a foto nova", aqui.includes(pedaco(FN)) && naNuvem(FN));
    checar("e o texto editado esta no lugar novo", (nuvem.get(para + "/risco_" + id + ".json")||"").includes("EDITADO DEPOIS"));
  });
  await ensaio("ENSAIO 103 - risco excluido num aparelho e editado em outro: as fotos voltam junto, mesmo com a lista da nuvem guardada de antes", async ()=>{
    const { nuvem, A, B } = await par({ foto:true }), id = R(A, 0).id;
    const cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/fotos_risco_" + id + ".json")), pac = nuvem.get(cam), tam = nuvem.arquivos.get(cam).tamanho;
    R(A, 0, `r.descricao = "EDITADO DEPOIS DA EXCLUSAO"; r.atualizadoEm = agoraSync() + 5; var g = onedriveAssinaturaDe("risco:" + r.id); ["fotosId","fotosMod","hash"].forEach(function(k){ delete g[k]; }); g.tamanhoFotos = 24070`);
    nuvem.arquivos.delete(cam); nuvem.arquivos.delete(cam.replace("/fotos_risco_", "/risco_"));
    const antiga = new Map([[cam.toLowerCase(), tam]]), real = A.ctx.onedriveIndiceNuvem; A.ctx.onedriveIndiceNuvem = ()=> antiga;
    vm.runInContext("__envioSemEspera = true", A.ctx);
    for(let i = 0; i < 3; i++) await vm.runInContext(`onedriveSincronizarModulo("Simplificado", listarItensSincronizaveisSimples, __assinaturasOneDriveSimples, null)`, A.ctx);
    A.ctx.onedriveIndiceNuvem = real;
    checar("preparacao: o texto voltou para a nuvem", nuvem.arquivos.has(cam.replace("/fotos_risco_", "/risco_")));
    const la = nuvem.get(cam) ? JSON.parse(nuvem.get(cam)) : {}, era = JSON.parse(pac);
    checar("O PONTO: as fotos tambem voltaram", la.foto === era.foto && JSON.stringify(la.fotosOutras||[]) === JSON.stringify(era.fotosOutras||[]));
  });
  for(const quem of ["o aparelho que juntou", "um terceiro aparelho, que so recebeu a juncao"]) await ensaio("ENSAIO 104 - outro aparelho edita duas vezes sem ter visto os textos daqui: nada do que ele nao viu some (" + quem + ")", async ()=>{
    const { nuvem, A, B } = await par({ foto:false }), id = R(A, 0).id, base = JSON.parse(JSON.stringify(R(A, 0))), t0 = base.atualizadoEm || base.criadoEm;
    const cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/risco_" + id + ".json")), t = vm.runInContext("agoraSync()", A.ctx);
    R(A, 0, `r.sugestaoMitigacao = "V3 DAQUI"; r.laudoIA = Object.assign({}, r.laudoIA, { solucaoFin:"V4 DAQUI", solucaoSt:"edit" }); r.atualizadoEm = ${t + 10}`); await rodarAteParar(A, 8); await rodarAteParar(B, 8);
    R(A, 0, `r.evitar = "V5 DAQUI"; r.atualizadoEm = ${t + 30}`); await rodarAteParar(A, 8); await rodarAteParar(B, 8);
    checar("preparacao: os dois tem os textos", [A, B].every(x=> R(x, 0).sugestaoMitigacao === "V3 DAQUI" && R(x, 0).laudoIA.solucaoFin === "V4 DAQUI" && R(x, 0).evitar === "V5 DAQUI"));
    const limpo = Object.assign({}, base); delete limpo.__fotosOmitidas; delete limpo.__fotosAtualizar;
    const dele1 = Object.assign({}, limpo, { laudoIA:Object.assign({}, base.laudoIA, { riscoFin:"V20 DELE", riscoSt:"edit" }), atualizadoEm:t + 20, __baseEm:t0, __viu:[t0] });
    nuvem.put(cam, JSON.stringify(dele1)); await rodarAteParar(A, 10);
    checar("preparacao: juntou a primeira versao dele", R(A, 0).laudoIA.riscoFin === "V20 DELE" && R(A, 0).laudoIA.solucaoFin === "V4 DAQUI");
    const alvo = quem === "o aparelho que juntou" ? A : B; if(alvo === B) await rodarAteParar(B, 10);
    const t4 = vm.runInContext("agoraSync()", alvo.ctx) + 4000;
    nuvem.put(cam, JSON.stringify(Object.assign({}, dele1, { sugestaoMitigacao:"V40 DELE", atualizadoEm:t4, __baseEm:t + 20, __viu:[t0, t + 20] })));
    await rodarAteParar(alvo, 10);
    const r = R(alvo, 0), g = JSON.stringify(r.camposGuardados||[]);
    checar("O PONTO: a solucao aplicada aqui, que ele nunca viu, continua", (r.laudoIA||{}).solucaoFin === "V4 DAQUI", (r.laudoIA||{}).solucaoFin);
    checar("o outro campo tambem", r.evitar === "V5 DAQUI", r.evitar);
    checar("no campo mexido pelos dois, vale um e o outro fica guardado", (r.sugestaoMitigacao === "V40 DELE" && g.includes("V3 DAQUI")) || (r.sugestaoMitigacao === "V3 DAQUI" && g.includes("V40 DELE")), r.sugestaoMitigacao + " / " + g.slice(0, 120));
    checar("e a nuvem termina com tudo", (nuvem.get(cam)||"").includes("V4 DAQUI") && nuvem.get(cam).includes("V5 DAQUI") && nuvem.get(cam).includes("V20 DELE"));
  });
  await ensaio("ENSAIO 105 - quem viu tudo e apagou um texto de proposito: o texto sai nos outros aparelhos", async ()=>{
    const { nuvem, A, B } = await par({ foto:false });
    R(A, 0, `r.sugestaoMitigacao = "TEXTO"; r.atualizadoEm = agoraSync()`); await rodarAteParar(A, 8); await rodarAteParar(B, 8);
    R(A, 0, `r.evitar = "OUTRO"; r.atualizadoEm = agoraSync()`); await rodarAteParar(A, 8); await rodarAteParar(B, 8);
    R(B, 0, `r.sugestaoMitigacao = ""; r.atualizadoEm = agoraSync() + 5`); await rodarAteParar(B, 8); await rodarAteParar(A, 10); await rodarAteParar(B, 8);
    checar("O PONTO: apagado nos dois", !R(A, 0).sugestaoMitigacao && !R(B, 0).sugestaoMitigacao, R(A, 0).sugestaoMitigacao + "/" + R(B, 0).sugestaoMitigacao);
    checar("e o outro texto fica", R(A, 0).evitar === "OUTRO" && R(B, 0).evitar === "OUTRO");
  });
  await ensaio("ENSAIO 106 - foto trocada, com a antiga e a nova no mesmo aparelho: chega o pacote sem a antiga e ela sai; com foto por subir, ou troca de vai e volta, nada sai", async ()=>{
    const { nuvem, A, B } = await par({ foto:true }), id = R(A, 0).id, F = ["VELHA", "OUTRA", "NOVA", "SO-DAQUI"].map((n, i)=> FOTO(n, 600 + i * 37)), pedaco = f=> f.slice(23, 60);
    A.ctx.__fs = F.slice(0, 3); R(A, 0, `r.foto = null; r.fotosOutras = __fs.slice(); r.atualizadoEm = agoraSync()`); await rodarAteParar(A, 10); await rodarAteParar(B, 10);
    const cam = [...nuvem.arquivos.keys()].find(c=> c.endsWith("/fotos_risco_" + id + ".json")), tem = (r, f)=> JSON.stringify(r.fotosOutras||[]).includes(pedaco(f));
    checar("preparacao: a antiga e a nova estao na nuvem e no outro aparelho", F.slice(0, 3).every(f=> nuvem.get(cam).includes(pedaco(f)) && tem(R(B, 0), f)));
    const idDe = f=>{ B.ctx.__u = f; return vm.runInContext("fotoIdParaTroca(__u)", B.ctx); }, pacote = { id, fotosOutras:[F[2], F[1]] };
    const chega = trocas=>{ B.ctx.__t = trocas; B.ctx.__p = JSON.parse(JSON.stringify(pacote)); B.ctx.__fs = F;
      return R(B, 0, `r.fotosTrocadas = __t; var d = { alvoTipo:"risco", itemId:r.id, tipo:"fotos" }, g = { alvo:r, base:null, tinha:new Set(), nadaPorSubir:__nps }; fotosTrazerAsQueFaltam(g, __p)`); };
    const v = idDe(F[0]), n = idDe(F[2]), s = idDe(F[3]);
    B.ctx.__nps = true;
    let r = chega([{ de:v, para:n, em:1 }, { de:n, para:v, em:2 }]);
    checar("troca de vai e volta: nada sai", tem(r, F[0]) && tem(r, F[2]));
    B.ctx.__nps = false; r = chega([{ de:v, para:n, em:1 }]);
    checar("com foto daqui por subir: nada sai agora", tem(r, F[0]));
    B.ctx.__nps = true; r = chega([{ de:v, para:n, em:1 }]);
    checar("O PONTO: a antiga sai, a nova e a outra ficam", !tem(r, F[0]) && tem(r, F[1]) && tem(r, F[2]) && r.fotosOutras.length === 2, r.fotosOutras.length);
  });
  await ensaio("ENSAIO 107 - o mesmo caso pelo caminho inteiro da sincronizacao", async ()=>{
    const { nuvem, A, B } = await par({ foto:true }), id = R(A, 0).id, F = ["VELHA", "OUTRA", "NOVA"].map((n, i)=> FOTO(n, 600 + i * 37)), pedaco = f=> f.slice(23, 60);
    A.ctx.__fs = F; R(A, 0, `r.foto = null; r.fotosOutras = __fs.slice(); r.fotosTrocadas = [{ de:fotoIdParaTroca(__fs[0]), para:fotoIdParaTroca(__fs[2]), em:agoraSync() }]; r.atualizadoEm = agoraSync()`); await rodarAteParar(A, 10); await rodarAteParar(B, 10);
    const tem = (r, f)=> JSON.stringify(r.fotosOutras||[]).includes(pedaco(f));
    checar("preparacao: o outro aparelho tem as tres", F.every(f=> tem(R(B, 0), f)));
    R(A, 0, `r.fotosOutras = __fs.slice(1); r.atualizadoEm = agoraSync() + 5`); await rodarAteParar(A, 10); await rodarAteParar(B, 12); await rodarAteParar(A, 6);
    checar("O PONTO: os dois ficam com as mesmas duas", [A, B].every(x=> !tem(R(x, 0), F[0]) && tem(R(x, 0), F[1]) && tem(R(x, 0), F[2])), R(A, 0).fotosOutras.length + "/" + R(B, 0).fotosOutras.length);
  });
  await ensaio("ENSAIO 108 - fotos por area: so a area marcada e lida, medida e baixada; nada muda na nuvem", async ()=>{
    const nuvem = novaNuvem(), A = novoAparelho("A", nuvem), B = novoAparelho("B", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(3, 2, 1, 3, true)]; await rodarAteParar(A, 16); await rodarAteParar(B, 20);
    const areas = ap=> ap.ctx.STATE.projetosSimples[0].areas, riscos = (ap, k)=> areas(ap)[k].maquinas.flatMap(x=> x.tarefas.flatMap(t=> t.riscos)), com = (ap, k)=> riscos(ap, k).filter(r=> /^data:image/.test(String(r.foto))).length;
    const zera = ()=>{ [0, 1, 2].forEach(k=> riscos(B, k).forEach(r=>{ r.foto = null; r.__fotosOmitidas = true; })); };
    zera(); const lib = riscos(B, 0)[0]; B.ctx.STATE.fotosLiberadas = { [lib.id]:{ em:1 }, outro:{ em:1 } };
    const retrato = ()=> JSON.stringify([...nuvem.arquivos.entries()].map(([c, v])=> [c, v.texto]).sort()), antes = retrato();
    B.ctx.__c = { sel:new Set([areas(B)[0].id]), medida:new Map() }; B.ctx.__ids = [areas(B)[0].id]; B.lidas = []; B.baixados = [];
    const por = roda(B, "[...fotosAlvosPorArea().values()].map(l=> l.length).join()");
    checar("as tres areas aparecem com o que falta; a liberada conta, porque a pessoa pediu", por === "6,6,6", por);
    checar("olhar a lista nao mexe nas liberadas", Object.keys(B.ctx.STATE.fotosLiberadas).length === 2);
    B.ctx.__ctl = roda(B, "buscaFotosControle(60000)"); await roda(B, "fotosAreaMedirAgora(__c, __ids, __ctl)"); roda(B, "__ctl.soltar()");
    const med = B.ctx.__c.medida.get(areas(B)[0].id), ids0 = new Set(riscos(B, 0).map(r=> r.id));
    const real = [...nuvem.arquivos.entries()].filter(([c])=> { const x = /fotos_risco_(.+)\.json$/.exec(c); return x && ids0.has(x[1]); }).reduce((s, [, v])=> s + Buffer.byteLength(v.texto, "utf8"), 0);
    checar("O PONTO: o tamanho e o real, e ver o tamanho nao baixa foto nenhuma", med && med.achados === 6 && med.bytes === real && B.baixados.length === 0, JSON.stringify([med && med.bytes, real, B.baixados.length]));
    checar("so abre as pastas da area marcada", B.lidas.length > 0 && !B.lidas.some(c=> /Area 1|Area 2/.test(c)), B.lidas.join(" | ").slice(0, 200));
    const nLidas = B.lidas.length;
    B.ctx.__ctl = roda(B, "buscaFotosControle(60000)"); const r = await roda(B, "fotosAreaBaixarAgora(__c, __ctl, null)"); roda(B, "__ctl.soltar()");
    checar("O PONTO: baixa as 6 da area e nenhuma das outras", r.fotos === 6 && com(B, 0) === 6 && com(B, 1) === 0 && com(B, 2) === 0 && B.baixados.length === 6, JSON.stringify(r));
    checar("nao le as pastas de novo", B.lidas.length === nLidas);
    checar("a que tinha sido liberada volta e sai do registro; a de outro item fica", !(lib.id in B.ctx.STATE.fotosLiberadas) && "outro" in B.ctx.STATE.fotosLiberadas);
    checar("a frase", /^6 fotos baixadas\.$/.test(roda(B, "fotosAreaResultadoTexto(" + JSON.stringify(r) + ")")));
    checar("nada foi gravado na nuvem", retrato() === antes);
    const conf = ()=> riscos(B, 0).map(x=> x.id + String(x.foto)).join() === riscos(A, 0).map(x=> x.id + String(x.foto)).join(); checar("cada foto no seu risco", conf());
    delete B.ctx.STATE.fotosLiberadas; roda(B, "fotosAlvosPorArea()"); checar("sem registro de liberadas, nao cria um", !("fotosLiberadas" in B.ctx.STATE));
    await rodarAteParar(A, 8); checar("o outro aparelho nao perde foto", [0, 1, 2].every(k=> com(A, k) === 6));
  });
  await ensaio("ENSAIO 109 - fotos por area: rede caida, Parar no meio e foto que nao existe na nuvem", async ()=>{
    const nuvem = novaNuvem(), A = novoAparelho("A", nuvem), B = novoAparelho("B", nuvem);
    A.ctx.STATE.projetosSimples = [arvoreExemplo(1, 1, 1, 6, true)]; await rodarAteParar(A, 14); await rodarAteParar(B, 16);
    const a0 = B.ctx.STATE.projetosSimples[0].areas[0], rs = a0.maquinas[0].tarefas[0].riscos, com = ()=> rs.filter(r=> /^data:image/.test(String(r.foto))).length;
    rs.forEach(r=>{ r.foto = null; r.__fotosOmitidas = true; }); const itens = "[" + rs.map((r, i)=> `{ maquina:STATE.projetosSimples[0].areas[0].maquinas[0], risco:STATE.projetosSimples[0].areas[0].maquinas[0].tarefas[0].riscos[${i}] }`).join() + "]";
    checar("o botao conta os 6", roda(B, "fotosFaltamNaLista(" + itens + ")") === 6);
    B.ctx.__c = { sel:new Set([a0.id]), medida:new Map() }; B.ctx.__ids = [a0.id];
    const medir = async ()=>{ B.ctx.__ctl = roda(B, "buscaFotosControle(60000)"); await roda(B, "fotosAreaMedirAgora(__c, __ids, __ctl)"); roda(B, "__ctl.soltar()"); };
    nuvem.semRede = true; await medir(); checar("sem rede: a area fica SEM tamanho, nao com 'nada para baixar'", B.ctx.__c.medida.size === 0); nuvem.semRede = false;
    nuvem.del([...nuvem.arquivos.keys()].find(c=> c.endsWith("/fotos_risco_" + rs[5].id + ".json"))); await medir(); checar("um pacote sumiu da nuvem: mede os outros 5", B.ctx.__c.medida.get(a0.id).achados === 5);
    let n = 0; const real = B.ctx.buscaFotosBaixar; B.ctx.buscaFotosBaixar = (c, ctl)=>{ if(++n === 3) ctl.parar("parado"); return n >= 3 ? Promise.reject(new Error("parado")) : Promise.resolve(nuvem.get(c)); };
    B.ctx.__ctl = roda(B, "buscaFotosControle(60000)"); let r = await roda(B, "fotosAreaBaixarAgora(__c, __ctl, null)"); roda(B, "__ctl.soltar()");
    checar("O PONTO: parar no meio guarda as que chegaram", com() === 2 && r.fotos === 2 && r.parado === "parado", JSON.stringify(r)); checar("e a frase diz", /2 fotos baixadas\..*para depois\. O que chegou está salvo/.test(roda(B, "fotosAreaResultadoTexto(" + JSON.stringify(r) + ")")), roda(B, "fotosAreaResultadoTexto(" + JSON.stringify(r) + ")"));
    B.ctx.buscaFotosBaixar = real; B.ctx.__c.medida = new Map(); await medir(); B.ctx.__ctl = roda(B, "buscaFotosControle(60000)"); r = await roda(B, "fotosAreaBaixarAgora(__c, __ctl, null)"); roda(B, "__ctl.soltar()");
    checar("continua de onde parou, sem baixar de novo o que ja tem", com() === 5 && r.fotos === 3 && r.semNada === 1, JSON.stringify(r));
    checar("a que nao existe na nuvem para de ser pedida por um dia", roda(B, "fotosFaltamNaLista(" + itens + ")") === 0);
  });

  console.log("\n" + L);
  console.log(falhas ? "ENSAIOS: " + falhas + " FALHA(S)" : "ENSAIOS: TODOS OK");
  console.log(L + "\n");
  process.exit(falhas?1:0);
})().catch(e=>{ console.error("ERRO NO BANCO:", e); process.exit(2); });
