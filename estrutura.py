import os, re, sys

# Uso: python3 estrutura.py [original.html] [novo.html]
# Sem argumentos, compara original.html x index.html na pasta atual.
caminho_orig = sys.argv[1] if len(sys.argv) > 1 else "original.html"
caminho_novo = sys.argv[2] if len(sys.argv) > 2 else "index.html"
orig = open(caminho_orig, encoding="utf-8").read()
novo = open(caminho_novo, encoding="utf-8").read()

falhas = 0
def _desfaz244(s):
    for _o, _n, _c in [('  const r = { total:0, sem:0, rev:0, ok:0, foraRiscos:0, foraTextos:0 };\n  /* 11/12/2026: risco fora do laudo (desativado) não entra em aplicados, a\n     revisar, sem texto nem no total — só nas duas métricas "fora". */\n  let fora = false;\n  const conta = (l, pre, ignoraVazio)=>{\n    l = l || {};\n    const sug = l[pre+"Sug"], fin = l[pre+"Fin"], st = l[pre+"St"];\n    if(ignoraVazio && !(sug || fin || st)) return;\n    if(fora){ r.foraTextos++; return; }', '  const r = { total:0, sem:0, rev:0, ok:0, foraRiscos:0, foraTextos:0, semRiscoTextos:0 };\n  /* 11/12/2026: risco fora do laudo (desativado) não entra em aplicados, a\n     revisar, sem texto nem no total — só nas duas métricas "fora".\n     Escopo e tarefa sem nenhum risco no laudo também ficam fora da conta: o\n     laudo e a Revisão são por risco, então esses textos não aparecem em\n     lugar nenhum para revisar (caso real: Tanque calda TNK-016, sem risco,\n     contava 2 "sem texto" que não se achavam na Revisão). */\n  let fora = false, semRisco = false;\n  const conta = (l, pre, ignoraVazio)=>{\n    l = l || {};\n    const sug = l[pre+"Sug"], fin = l[pre+"Fin"], st = l[pre+"St"];\n    if(ignoraVazio && !(sug || fin || st)) return;\n    if(semRisco){ r.semRiscoTextos++; return; }\n    if(fora){ r.foraTextos++; return; }', 1), ('  ((a && a.maquinas) || []).forEach(m=>{\n    conta(m.laudoIA, "escopo");\n    (m.tarefas || []).forEach(t=>{\n      conta(t.laudoIA, "tarefa");\n      (t.riscos || []).forEach(rk=>{\n        fora = !!(rk && rk.foraDoLaudo === true);   // mesma regra de riscoForaDoLaudo', '  const ativos = (t)=> ((t && t.riscos) || []).filter(rk=> !(rk && rk.foraDoLaudo === true)).length;\n  const qtd = (t)=> ((t && t.riscos) || []).length;\n  ((a && a.maquinas) || []).forEach(m=>{\n    const tarefas = m.tarefas || [];\n    const nRiscos = tarefas.reduce((s,t)=> s + qtd(t), 0), nAtivos = tarefas.reduce((s,t)=> s + ativos(t), 0);\n    semRisco = !nRiscos; fora = !!nRiscos && !nAtivos;    // só desativados: o texto sai junto com eles\n    conta(m.laudoIA, "escopo");\n    tarefas.forEach(t=>{\n      semRisco = !qtd(t); fora = !!qtd(t) && !ativos(t);\n      conta(t.laudoIA, "tarefa");\n      semRisco = false; fora = false;\n      (t.riscos || []).forEach(rk=>{\n        fora = !!(rk && rk.foraDoLaudo === true);   // mesma regra de riscoForaDoLaudo', 1), ('    foraRiscos:t.foraRiscos+(x.foraRiscos||0), foraTextos:t.foraTextos+(x.foraTextos||0) }), { total:0, sem:0, rev:0, ok:0, foraRiscos:0, foraTextos:0 });', '    foraRiscos:t.foraRiscos+(x.foraRiscos||0), foraTextos:t.foraTextos+(x.foraTextos||0), semRiscoTextos:t.semRiscoTextos+(x.semRiscoTextos||0) }),\n    { total:0, sem:0, rev:0, ok:0, foraRiscos:0, foraTextos:0, semRiscoTextos:0 });', 1), ('    + " (" + st.foraTextos + (st.foraTextos===1 ? " texto" : " textos") + " fora da conta)" : "";', '    + " (" + st.foraTextos + (st.foraTextos===1 ? " texto" : " textos") + " fora da conta)" : "";\n  const semR = st.semRiscoTextos ? " · " + st.semRiscoTextos + (st.semRiscoTextos===1 ? " texto" : " textos")\n    + " de equipamento/tarefa sem risco (fora da conta)" : "";', 1), ('  if(!st.total) return "Sem textos" + fora;\n  return st.ok + " de " + st.total + " textos aplicados (" + Math.round(st.ok*100/st.total) + "%) · " + st.rev + " a revisar · " + st.sem + " sem texto" + fora;', '  if(!st.total) return "Sem textos" + fora + semR;\n  return st.ok + " de " + st.total + " textos aplicados (" + Math.round(st.ok*100/st.total) + "%) · " + st.rev + " a revisar · " + st.sem + " sem texto" + fora + semR;', 1)]:
        s = s.replace(_n, _o)
    return s

def _desfaz243(s):
    for _o, _n, _c in [('function laudoStatusTextosArea(a){\n  const r = { total:0, sem:0, rev:0, ok:0 };\n  const conta = (l, pre, ignoraVazio)=>{\n    l = l || {};\n    const sug = l[pre+"Sug"], fin = l[pre+"Fin"], st = l[pre+"St"];\n    if(ignoraVazio && !(sug || fin || st)) return;\n    r.total++;', 'function laudoStatusTextosArea(a){\n  const r = { total:0, sem:0, rev:0, ok:0, foraRiscos:0, foraTextos:0 };\n  /* 11/12/2026: risco fora do laudo (desativado) não entra em aplicados, a\n     revisar, sem texto nem no total — só nas duas métricas "fora". */\n  let fora = false;\n  const conta = (l, pre, ignoraVazio)=>{\n    l = l || {};\n    const sug = l[pre+"Sug"], fin = l[pre+"Fin"], st = l[pre+"St"];\n    if(ignoraVazio && !(sug || fin || st)) return;\n    if(fora){ r.foraTextos++; return; }\n    r.total++;', 1), ('      (t.riscos || []).forEach(rk=>{\n        ["nome","risco"].forEach(c=> conta(rk.laudoIA, c));', '      (t.riscos || []).forEach(rk=>{\n        fora = !!(rk && rk.foraDoLaudo === true);   // mesma regra de riscoForaDoLaudo\n        if(fora) r.foraRiscos++;\n        ["nome","risco"].forEach(c=> conta(rk.laudoIA, c));', 1), ('        conta(rk.laudoIA, "existente", true);\n      });\n    });\n  });\n  return r;\n}', '        conta(rk.laudoIA, "existente", true);\n        fora = false;\n      });\n    });\n  });\n  return r;\n}', 1), ('  return lista.reduce((t,x)=>({ total:t.total+x.total, sem:t.sem+x.sem, rev:t.rev+x.rev, ok:t.ok+x.ok }), { total:0, sem:0, rev:0, ok:0 });', '  return lista.reduce((t,x)=>({ total:t.total+x.total, sem:t.sem+x.sem, rev:t.rev+x.rev, ok:t.ok+x.ok,\n    foraRiscos:t.foraRiscos+(x.foraRiscos||0), foraTextos:t.foraTextos+(x.foraTextos||0) }), { total:0, sem:0, rev:0, ok:0, foraRiscos:0, foraTextos:0 });', 1), ('function laudoStatusTextoResumo(st){\n  if(!st.total) return "Sem textos";\n  return st.ok + " de " + st.total + " textos aplicados (" + Math.round(st.ok*100/st.total) + "%) · " + st.rev + " a revisar · " + st.sem + " sem texto";\n}', 'function laudoStatusTextoResumo(st){\n  const fora = st.foraRiscos ? " · " + st.foraRiscos + (st.foraRiscos===1 ? " risco desativado" : " riscos desativados")\n    + " (" + st.foraTextos + (st.foraTextos===1 ? " texto" : " textos") + " fora da conta)" : "";\n  if(!st.total) return "Sem textos" + fora;\n  return st.ok + " de " + st.total + " textos aplicados (" + Math.round(st.ok*100/st.total) + "%) · " + st.rev + " a revisar · " + st.sem + " sem texto" + fora;\n}', 1), ('function laudoLinhaPendente(item){\n  if(laudoCamposAguardandoDaLinha(item).length) return true;', 'function laudoLinhaPendente(item){\n  if(riscoForaDoLaudo(item.risco)) return false;   // desativado não é pendência (11/12/2026)\n  if(laudoCamposAguardandoDaLinha(item).length) return true;', 1), ('function laudoResumoLista(itens){\n  const t = { linhas:itens.length, campos:0, gerados:0, pend:0, ok:0, no:0, duv:0, linhasPend:0, linhasProntas:0, linhasComDuvida:0 };\n  itens.forEach(it=>{\n    const r = laudoResumoItem(it);', 'function laudoResumoLista(itens){\n  const t = { linhas:itens.length, campos:0, gerados:0, pend:0, ok:0, no:0, duv:0, linhasPend:0, linhasProntas:0, linhasComDuvida:0, fora:0, foraCampos:0 };\n  itens.forEach(it=>{\n    const r = laudoResumoItem(it);\n    /* Desativado (fora do laudo) fica só na métrica própria (11/12/2026). */\n    if(riscoForaDoLaudo(it.risco)){ t.linhas--; t.fora++; t.foraCampos += r.total; return; }', 1), ('    const r = laudoResumoItem(it);\n    if(filtro==="pend")  return r.pend > 0;\n    if(filtro==="duv")   return r.duv > 0;\n    if(filtro==="falta") return r.gerados < r.total;', '    const r = laudoResumoItem(it);\n    if(filtro!=="ok" && riscoForaDoLaudo(it.risco)) return false;   // desativado não é pendência (11/12/2026)\n    if(filtro==="pend")  return r.pend > 0;\n    if(filtro==="duv")   return r.duv > 0;\n    if(filtro==="falta") return r.gerados < r.total;', 1), ('    <div class="dash-pill${t.duv>0?\' warn\':\'\'}"><b>${t.duv}</b><span>Dúvidas</span></div>\n  </div>', '    <div class="dash-pill${t.duv>0?\' warn\':\'\'}"><b>${t.duv}</b><span>Dúvidas</span></div>\n    ${t.fora ? `<div class="dash-pill" title="${t.fora} ${t.fora===1?"risco desativado":"riscos desativados"} (fora do laudo), com ${t.foraCampos} ${t.foraCampos===1?"texto":"textos"}. Não entram em Linhas, A decidir nem Resolvidos."><b>${t.fora}</b><span>Desativados</span></div>` : ""}\n  </div>', 1), ('      <p>Use quando falta algo para emitir, como uma foto perdida. O número dele não passa para outro risco: no laudo fica um salto na numeração até ele voltar.</p>', '      <p>Use quando falta algo para emitir, como uma foto perdida. O número dele não passa para outro risco: no laudo fica um salto na numeração até ele voltar.</p>\n      <p>Enquanto estiver fora, ele também sai das contas de textos aplicados, a revisar e sem texto, do “A decidir” e do “Próximo pendente”. Aparece à parte como <b>Desativados</b>, com quantos riscos e quantos textos.</p>', 1)]:
        s = s.replace(_n, _o)
    return s

_desfaz243_so = _desfaz243
def _desfaz243(s):
    return _desfaz243_so(_desfaz244(s))

def _desfaz242(s):
    for _o, _n, _c in [('.rep-vazio{font-size:12.5px;color:var(--ink-dim);padding:6px 2px;}\n', '.rep-vazio{font-size:12.5px;color:var(--ink-dim);padding:6px 2px;}\n/* Tela larga (11/12/2026): o Aplicar em vários usa a largura toda — grupos e\n   linhas lado a lado, em vez de uma coluna estreita no meio. */\n@media (min-width:900px){\n  #laudoReplicaFolha.sheet{max-width:min(1240px, 94vw);}\n  .rep-grupos,.rep-itens{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 10px;align-items:start;}\n  .rep-grupo .rep-itens{display:block;}\n}\n@media (min-width:1300px){\n  .rep-grupos,.rep-itens{grid-template-columns:repeat(3,minmax(0,1fr));}\n}\n', 1), ('    : `<div data-grupo="${pre}${i}">${g.itens.map(linha).join("")}</div>`).join("");', '    : `<div class="rep-itens" data-grupo="${pre}${i}">${g.itens.map(linha).join("")}</div>`).join("");', 1), ('        <div data-grupo="${pre}${i}">${g.itens.map(linha).join("")}</div>\n      </details>`', '        <div class="rep-itens" data-grupo="${pre}${i}">${g.itens.map(linha).join("")}</div>\n      </details>`', 1), ('      <div data-grupo="${id}">${blocoGrupos(lista, id)}</div></div>`;', '      <div class="rep-grupos" data-grupo="${id}">${blocoGrupos(lista, id)}</div></div>`;', 1), ('    <div class="sheet sheet-col" style="max-height:88vh">\n      <div class="sheet-handle"></div>\n      <h3 style="display:flex;align-items:center;gap:6px">Aplicar em vários', '    <div class="sheet sheet-col" id="laudoReplicaFolha" style="max-height:88vh">\n      <div class="sheet-handle"></div>\n      <h3 style="display:flex;align-items:center;gap:6px">Aplicar em vários', 1)]:
        s = s.replace(_n, _o)
    return s

def _desfaz259(s):
    # 26/12/2026: fila da IA (desfaz o cartao na tela, o estilo e a limpeza da tabela repetida)
    for _n, _o in [("  ${iaFilaCardHtml(\"nr12\", getAreasSelecionadasExport().length)}\n", ""),
                   ("  ${iaFilaCardHtml(\"nr12\", getAreasSelecionadasExport().length, iaPlacaJuntoHtml())}\n", ""),   # 30/12/2026
                   ("  ${iaPlacaCartaoHtml()}\n", ""), ('<div class="ia-tit">Dados de plaqueta por arquivo</div>', '<div class="ia-tit">Dados de plaqueta</div>'),   # 28/12/2026
                   ('.ia-fila-item{display:flex;align-items:center;gap:10px;margin-top:8px;padding:9px 11px;border:1px solid var(--line-strong);border-radius:10px;font-size:13.5px;}\n.ia-fila-item.pronta{border-left:4px solid var(--ok, #2e7d32);}\n.ia-fila-item.erro,.ia-fila-item.parado{border-left:4px solid var(--danger, #c0392b);}\n.ia-fila-ul{margin:6px 0 0;padding-left:18px;font-size:12.5px;color:var(--ink-dim);}\n', ""),
                   ("iaPromptSemAutomatico(getIAConfig().promptPlanilha).trim()", 'String(getIAConfig().promptPlanilha || "").trim()')]:
        s = s.replace(_n, _o)
    return s

def _desfaz252(s):
    # 16/12/2026: aplicar a resposta da revisao do laudo (desfaz as trocas da entrega)
    for _o, _n, _c in reversed([('\n.ia-explica{', '\n.rev-topo{background:var(--bg);border-radius:10px;padding:8px 10px;margin:10px 0 8px;font-size:12.5px;}\n.rev-aviso{border-radius:10px;padding:8px 10px;margin:8px 0;font-size:12.5px;}\n.rev-aviso-erro{background:#FDECEA;color:#8a1c12;}\n.rev-aviso-ok{background:#E8F5E9;color:#1b5e20;}\n.rev-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;}\n.rev-chip{border:1.5px solid var(--line-strong);background:var(--surface);border-radius:99px;padding:3px 10px;font-size:12px;cursor:pointer;}\n.rev-chip.on{border-color:var(--accent, #1565c0);background:#E3F2FD;}\n.rev-lista{max-height:60vh;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:4px 8px;}\n.rev-grupo{font-weight:700;font-size:12px;color:var(--ink-dim);margin:10px 0 4px;}\n.rev-item{display:flex;gap:8px;align-items:flex-start;padding:6px 0;border-top:1px solid var(--line);font-size:12.5px;}\n.rev-item input{margin-top:3px;flex-shrink:0;}\n.rev-semcaixa{display:inline-block;width:13px;flex-shrink:0;}\n.rev-cab{line-height:1.35;}\n.rev-tipo{font-size:11px;color:var(--ink-dim);}\n.rev-st{font-size:11px;font-weight:700;border-radius:6px;padding:0 6px;margin-left:4px;background:#ECEFF1;}\n.rev-aplicar .rev-st{background:#E3F2FD;color:#0d47a1;}\n.rev-igual .rev-st{background:#E8F5E9;color:#1b5e20;}\n.rev-conflito .rev-st{background:#FFF3E0;color:#a84300;}\n.rev-erro .rev-st{background:#FDECEA;color:#8a1c12;}\n.rev-feito .rev-st{background:#2e7d32;color:#fff;}\n.rev-feito .rev-motivo{color:#1b5e20;}\n.rev-motivo{font-size:12px;color:#a84300;margin-top:2px;}\n.rev-erro .rev-motivo{color:#8a1c12;}\n.rev-motivo-aviso{color:var(--ink-dim);}\n.rev-hf{margin-top:3px;white-space:pre-wrap;word-break:break-word;}\n.rev-rot{display:inline-block;min-width:42px;font-size:11px;font-weight:700;color:var(--ink-dim);}\n.rev-txt{font-size:12px;margin-top:3px;white-space:pre-wrap;word-break:break-word;}\n.rev-det{margin-top:8px;font-size:12.5px;}\nins.rev-entra{background:#FFF59D;text-decoration:none;}\ndel.rev-sai{color:#c62828;text-decoration:line-through;}\n.ia-explica{', 1), ('\n/* ---------- a volta: HRN, nome da tarefa e pendencia ---------- */', '\n/* =========================================================================\n   RESPOSTA DA REVISÃO DO LAUDO (16/12/2026)\n   O relatório HTML de revisão (Roteiro V13/V14) gera, no botão "Copiar minha\n   resposta", um texto com o que o engenheiro aprovou. Antes, um agente no\n   navegador aplicava esse texto cartão a cartão. Agora o app lê o texto,\n   mostra uma prévia item a item e grava só o que for marcado.\n   Três etapas, separadas de propósito:\n     1. revRespostaLer      — só traduz o texto (nada do banco);\n     2. revRespostaPlanejar — resolve TODOS os números E.T.R para os objetos\n                              do projeto aberto e confere cada item (já\n                              estava assim / conflito / erro / aplicar);\n     3. revRespostaAplicar  — grava os marcados, pelas mesmas funções dos\n                              botões da Revisão, e confere relendo o banco.\n   Textos: laudoSet com o mesmo patch do botão correspondente ("Aplicar" de\n   uma opção = {fin, st:"ok"}; "Aplicar meu texto" = {fin, st:"edit", ed}).\n   A revisão de português da IA que o botão "Aplicar" dispara NÃO roda aqui:\n   o texto já foi aprovado palavra por palavra no relatório.\n   HRN e nome da tarefa: os mesmos efeitos do "Salvar" de "Visualizar /\n   editar o risco" e "Editar a tarefa" (marca de HRN decidido, carimbo de\n   sincronização, registro de uso do nome da tarefa).\n   ========================================================================= */\nconst REV_CAMPOS_NIVEL = { escopo:"E", tarefa:"T", nome:"R", risco:"R", existente:"R", solucao:"R" };\nconst REV_HRN_NIVEL = { gpd:"R", po:"R", fe:"T", np:"T" };\nconst REV_TIPOS_BANCO = ["planilha", "ia", "campo", "editado", "aplicado"];\nconst REV_TIPOS_PRONTO = ["corrigido", "melhorado", "livre", "portugues", "correcao", "troca", "biblioteca", "propagado"];\nconst REV_SECOES = [\n  { nome:"cab_aprov",  t:"GRUPOS APROVADOS", cab:true },\n  { nome:"cab_recus",  t:"GRUPOS RECUSADOS", cab:true },\n  { nome:"cab_excl",   t:"RISCOS EXCLUIDOS DE GRUPOS APROVADOS", cab:true },\n  { nome:"cab_incl",   t:"RISCOS INCLUIDOS DE GRUPOS RECUSADOS", cab:true },\n  { nome:"cab_aplic",  t:"RISCOS A APLICAR", cab:true },\n  { nome:"textos",     t:"TEXTOS" },\n  { nome:"mudancas",   t:"MUDANCAS EM TEXTOS JA APLICADOS" },\n  { nome:"hrn",        t:"CORRECOES DE HRN" },\n  { nome:"hrn",        t:"HRN" },\n  { nome:"nomes",      t:"NOMES DE TAREFA" },\n  { nome:"separacoes", t:"SEPARACOES DE RISCO" },\n  { nome:"biblioteca", t:"MONTADOS PELA BIBLIOTECA" },\n  { nome:"propagacoes",t:"PROPAGACOES" },\n  { nome:"botao",      t:"TEXTOS APROVADOS COM O BOTAO" },\n];\nfunction revNormTitulo(s){\n  return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase()\n    .replace(/\\([^)]*\\)/g, " ").replace(/\\s+/g, " ").trim();\n}\n/* Compara textos ignorando espaços e a pontuação do fim. */\nfunction revNormTexto(s){\n  return String(s || "").replace(/\\s+/g, " ").trim().replace(/[\\s.;:,!]+$/, "");\n}\n/* Valor de lista (HRN, nome da tarefa): sem diferença de caixa, espaços ou acento. */\nfunction revNormValor(s){\n  let v = String(s == null ? "" : s).replace(/\\s+/g, " ").trim();\n  if(/^\\(?em branco\\)?$/i.test(v)) v = "";\n  return v.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\\s*:\\s*$/, ":");\n}\nfunction revNivelDoId(id){\n  const n = String(id).split(".").length;\n  return n === 1 ? "E" : n === 2 ? "T" : n === 3 ? "R" : "";\n}\n/* "E403" / "403" / "T403.1" / "403.1" / "403.1.1" -> { id, nivel, ok } */\nfunction revIdent(bruto){\n  const m = /^([ET])?(\\d+(?:\\.\\d+){0,2})$/i.exec(String(bruto || "").trim());\n  if(!m) return null;\n  const nivel = revNivelDoId(m[2]);\n  const pre = (m[1] || "").toUpperCase();\n  return { id:m[2], nivel:nivel, ok: !pre || pre === nivel };\n}\nfunction revListaIds(s){\n  const t = String(s || "").trim();\n  if(!t || /^nenhum/i.test(t)) return [];\n  return (t.match(/\\d+(?:\\.\\d+)*/g) || []);\n}\n/* Posição do primeiro ":" fora de parênteses ("TEXTOS (id:campo = opção):"). */\nfunction revDoisPontosFora(s){\n  let nivel = 0;\n  for(let i = 0; i < s.length; i++){\n    const c = s[i];\n    if(c === "(") nivel++;\n    else if(c === ")") nivel = Math.max(0, nivel - 1);\n    else if(c === ":" && !nivel) return i;\n  }\n  return -1;\n}\n/* 1. Ler o texto. Não consulta o banco. */\nfunction revRespostaLer(texto){\n  const res = { recusada:false, motivoRecusa:"", titulo:"", formato:"", cab:{ aprovados:"", recusados:"", excluidos:[], incluidos:[], aplicar:null },\n                itens:[], registro:{ biblioteca:[], propagacoes:[], botao:[] }, naoReconhecidas:[] };\n  const linhas = String(texto || "").replace(/\\r\\n?/g, "\\n").split("\\n");\n  let secao = "", ultimo = null, primeira = true;\n  const reTexto = /^([ET]?\\d+(?:\\.\\d+){0,2})\\s*:\\s*([A-Za-zÀ-ú]+)\\s*=\\s*(.*)$/i;\n  const reHrn = /^([ET]?\\d+(?:\\.\\d+){0,2})\\s*:\\s*(gpd|po|fe|np)\\s*:(.*)$/i;\n  const reNome = /^([ET]?\\d+(?:\\.\\d+){0,2})\\s*:\\s*nomeTarefa\\s*:(.*)$/i;\n  const reSep = /^([ET]?\\d+(?:\\.\\d+){0,2})\\s*:\\s*(moverPara|novaTarefa)\\s*:(.*)$/i;\n  const naoRec = (n, l, motivo)=>{ res.naoReconhecidas.push({ n:n, linha:l, secao:secao, motivo:motivo || "" }); ultimo = null; };\n  linhas.forEach((cru, i)=>{\n    const n = i + 1;\n    const l = cru.replace(/\\s+$/, "");\n    const lt = l.trim();\n    if(!lt){ return; }\n    if(primeira){\n      primeira = false;\n      if(/^MODELO V14\\s*[—–-]\\s*TESTE/i.test(lt)){ res.recusada = true; res.motivoRecusa = "A resposta veio do MODELO de teste do relatório (\\"MODELO V14 — TESTE (NÃO APLICAR)\\"). Ela nunca é aplicada."; res.formato = "V14"; return; }\n      let m = /^RESPOSTA DO ENGENHEIRO\\s*[—–-]\\s*(.*)$/i.exec(lt);\n      if(m){ res.titulo = m[1].trim(); res.formato = "V13"; return; }\n      m = /^RELAT[ÓO]RIO:\\s*(.*?)(?:\\s*[—–-]\\s*Roteiro V1\\d)?\\s*$/i.exec(lt);\n      if(m){ res.titulo = m[1].trim(); res.formato = /Roteiro V14/i.test(lt) ? "V14" : "V13"; return; }\n    }\n    if(res.recusada) return;\n    /* Cabeçalho "CHAVE: valor" e títulos de seção. */\n    const ci = revDoisPontosFora(lt);\n    if(ci > 0){\n      const chave = revNormTitulo(lt.slice(0, ci));\n      const sec = REV_SECOES.find(s=> chave === s.t);\n      if(sec && sec.cab){\n        const v = lt.slice(ci + 1).trim();\n        if(sec.nome === "cab_aprov") res.cab.aprovados = v;\n        else if(sec.nome === "cab_recus") res.cab.recusados = v;\n        else if(sec.nome === "cab_excl") res.cab.excluidos = revListaIds(v);\n        else if(sec.nome === "cab_incl") res.cab.incluidos = revListaIds(v);\n        else if(sec.nome === "cab_aplic") res.cab.aplicar = revListaIds(v);\n        secao = ""; ultimo = null; return;\n      }\n      if(sec && !lt.slice(ci + 1).trim()){ secao = sec.nome; ultimo = null; return; }\n      /* "SEPARAÇÕES DE RISCO: nenhuma" — título e conteúdo vazio na mesma linha */\n      if(sec && /^nenhum(a)?(\\s|$)/i.test(lt.slice(ci + 1).trim())){ secao = sec.nome; ultimo = null; return; }\n      /* Título desconhecido: linha só de maiúsculas terminada em ":" */\n      if(!sec && !lt.slice(ci + 1).trim() && /^[^a-z]+$/.test(lt.normalize("NFD").replace(/[̀-ͯ]/g, ""))){\n        secao = "desconhecida"; naoRec(n, lt, "seção não reconhecida"); return;\n      }\n    }\n    if(/^nenhum(a)?( mudan[çc]a| troca)?$/i.test(lt)){ ultimo = null; return; }\n    if(secao === "textos" || secao === "mudancas"){\n      const m = reTexto.exec(lt);\n      const idn = m ? revIdent(m[1]) : null;\n      if(m && idn){\n        const resto = m[3];\n        const k = resto.indexOf(" : ");\n        let tipo = (k >= 0 ? resto.slice(0, k) : resto.replace(/\\s*:\\s*$/, "")).trim();\n        let txt = k >= 0 ? resto.slice(k + 3) : "";\n        let prop = null;\n        const mp = /^propagado de\\s+([ET]?\\d+(?:\\.\\d+){0,2})\\s*:\\s*([A-Za-z]+)\\s*(?:\\(([^)]*)\\))?$/i.exec(tipo);\n        if(mp){ prop = { id:mp[1].replace(/^[ET]/i, ""), campo:mp[2], tipo:(mp[3] || "").trim() }; tipo = "propagado"; }\n        const it = { n:n, secao:secao, tipoLinha:"texto", id:idn.id, nivel:idn.nivel, idOk:idn.ok, campo:m[2].toLowerCase(), tipo:tipo.toLowerCase(),\n                     propagadoDe:prop, texto:txt, bruto:lt };\n        res.itens.push(it); ultimo = it; return;\n      }\n      if(ultimo && !reHrn.test(lt)){ ultimo.texto = ultimo.texto ? ultimo.texto + "\\n" + lt : lt; return; }\n      naoRec(n, lt, "linha de texto sem identificador"); return;\n    }\n    if(secao === "hrn"){\n      const m = reHrn.exec(lt);\n      const idn = m ? revIdent(m[1]) : null;\n      const k = m ? m[3].indexOf("->") : -1;\n      if(m && idn && k >= 0){\n        let novo = m[3].slice(k + 2).trim(), prop = "";\n        const mp = /\\s*\\(propagado de\\s+([^)]*)\\)\\s*$/i.exec(novo);\n        if(mp){ prop = mp[1].trim(); novo = novo.slice(0, mp.index).trim(); }\n        res.itens.push({ n:n, secao:"hrn", tipoLinha:"hrn", id:idn.id, nivel:idn.nivel, idOk:idn.ok, campo:m[2].toLowerCase(),\n                         antigo:m[3].slice(0, k).trim(), novo:novo, propagadoDe:prop, bruto:lt });\n        ultimo = null; return;\n      }\n      naoRec(n, lt, "linha de HRN fora do formato"); return;\n    }\n    if(secao === "nomes"){\n      const m = reNome.exec(lt);\n      const idn = m ? revIdent(m[1]) : null;\n      const k = m ? m[2].indexOf("->") : -1;\n      if(m && idn && k >= 0){\n        res.itens.push({ n:n, secao:"nomes", tipoLinha:"nome", id:idn.id, nivel:idn.nivel, idOk:idn.ok, campo:"nomeTarefa",\n                         antigo:m[2].slice(0, k).trim(), novo:m[2].slice(k + 2).trim(), bruto:lt });\n        ultimo = null; return;\n      }\n      naoRec(n, lt, "linha de nome de tarefa fora do formato"); return;\n    }\n    if(secao === "separacoes"){\n      const m = reSep.exec(lt);\n      const idn = m ? revIdent(m[1]) : null;\n      if(m && idn){\n        const partes = m[3].split("|").map(s=> s.trim());\n        res.itens.push({ n:n, secao:"separacoes", tipoLinha:"separacao", id:idn.id, nivel:idn.nivel, idOk:idn.ok, campo:m[2],\n                         destino: /moverPara/i.test(m[2]) ? m[3].trim().replace(/^[ET]/i, "") : "", nova: /novaTarefa/i.test(m[2]) ? { nome:partes[0] || "", descricao:partes[1] || "", fe:partes[2] || "", np:partes[3] || "" } : null, bruto:lt });\n        ultimo = null; return;\n      }\n      naoRec(n, lt, "separação fora do formato"); return;\n    }\n    if(secao === "biblioteca" || secao === "propagacoes" || secao === "botao"){ res.registro[secao].push(lt); ultimo = null; return; }\n    naoRec(n, lt, secao === "desconhecida" ? "seção não reconhecida" : "fora de qualquer seção");\n  });\n  return res;\n}\n/* Índice do projeto pelo MESMO número que o cartão da Revisão mostra. */\nfunction revIndiceDoProjeto(proj){\n  const num = numeracaoDoProjeto(proj);\n  const idx = { E:{}, T:{}, R:{} };\n  (proj.areas || []).forEach(area=> (area.maquinas || []).forEach(maquina=>{\n    const e = num.maq[maquina.id];\n    if(e) idx.E[e] = { proj:proj, area:area, maquina:maquina, tarefa:null, risco:null };\n    (maquina.tarefas || []).forEach(tarefa=>{\n      const t = num.tar[tarefa.id];\n      if(t) idx.T[t] = { proj:proj, area:area, maquina:maquina, tarefa:tarefa, risco:null };\n      (tarefa.riscos || []).forEach(risco=>{\n        const r = num.risco[risco.id];\n        if(r) idx.R[r] = { proj:proj, area:area, maquina:maquina, tarefa:tarefa, risco:risco };\n      });\n    });\n  }));\n  return idx;\n}\nfunction revValorTarefa(v, outro){\n  if(v === OUTRO) return "Outro: " + String(outro || "").trim();\n  return String(v || "").trim();\n}\nfunction revValorHrnAtual(alvo, campo){\n  if(campo === "gpd") return String(alvo.risco.gpd || "").trim();\n  if(campo === "po") return String(alvo.risco.po || "").trim();\n  if(campo === "fe") return revValorTarefa(alvo.tarefa.frequencia, alvo.tarefa.frequenciaOutro);\n  return revValorTarefa(alvo.tarefa.numPessoas, alvo.tarefa.numPessoasOutro);\n}\nfunction revListaHrn(campo){\n  if(campo === "gpd") return HRN_GPD_TABELA.map(x=> x.classificacao);\n  if(campo === "po") return HRN_PO_TABELA.map(x=> x.classificacao);\n  if(campo === "fe") return FREQUENCIA_TAREFA.slice();\n  return NUM_PESSOAS.slice();\n}\nfunction revDaLista(v, lista){\n  const n = revNormValor(v);\n  return n ? (lista.find(x=> revNormValor(x) === n) || "") : "";\n}\nfunction revTextoAplicado(item, campo){\n  const g = laudoGet(item, campo);\n  return laudoCampoAplicado(g.st) ? String(g.fin || "").trim() : "";\n}\nconst REV_TIPO_ROTULO = { planilha:"texto da planilha", ia:"sugestão da IA", campo:"seu texto de campo", editado:"seu texto editado", aplicado:"aplicado (manter)",\n  corrigido:"corrigido", melhorado:"melhorado", livre:"escrito por você", portugues:"correção de português", correcao:"correção", troca:"troca",\n  biblioteca:"montado pela biblioteca", propagado:"levado de outro risco" };\n/* 2. Planejar: resolve os números e confere cada item, sem gravar nada. */\nfunction revRespostaPlanejar(lida, proj){\n  const plano = { titulo:lida.titulo, formato:lida.formato, projeto:proj ? (proj.empresa || "Projeto") : "", projetoId:proj ? proj.id : "",\n                  itens:[], avisos:[], naoReconhecidas:lida.naoReconhecidas, registro:lida.registro, cab:lida.cab, recusada:lida.recusada, motivoRecusa:lida.motivoRecusa };\n  if(lida.recusada || !proj) return plano;\n  const idx = revIndiceDoProjeto(proj);\n  const excl = new Set(lida.cab.excluidos || []);\n  const aplicar = lida.cab.aplicar ? new Set(lida.cab.aplicar) : null;\n  const tituloN = revNormTitulo(lida.titulo);\n  const vistos = new Map();   // id:campo -> item (escopo e tarefa valem para vários riscos: grava uma vez)\n  const naListaAplicar = (it)=>{\n    if(!aplicar) return true;\n    if(it.nivel === "R") return aplicar.has(it.id);\n    return Array.from(aplicar).some(r=> r.indexOf(it.id + ".") === 0);\n  };\n  lida.itens.forEach(li=>{\n    const it = Object.assign({ key:"l" + li.n, status:"aplicar", motivo:"", hoje:"", fica:"", aviso:"" }, li);\n    plano.itens.push(it);\n    const alvo = idx[li.nivel] ? idx[li.nivel][li.id] : null;\n    it.alvo = alvo;\n    if(alvo){\n      it.local = { area:String(alvo.area.nome || "").trim(), maquina:nomeMaquinaS(alvo.maquina) || "",\n                   tarefa: alvo.tarefa ? valOuOutro(alvo.tarefa.tarefa, alvo.tarefa.tarefaOutro) : "",\n                   risco: alvo.risco ? (alvo.risco.nome === OUTRO ? alvo.risco.nomeOutro : alvo.risco.nome) || "" : "" };\n      if(tituloN && it.local.area && tituloN.indexOf(revNormTitulo(it.local.area)) < 0) it.aviso = "a área " + it.local.area + " não aparece no título do relatório";\n    }\n    const erro = (m)=>{ it.status = "erro"; it.motivo = m; };\n    const conflito = (m)=>{ it.status = "conflito"; it.motivo = m; it.conferencia = true; };\n    if(li.tipoLinha === "separacao"){\n      it.status = "manual";\n      it.motivo = alvo ? "o app não tem função de mover risco nem de criar tarefa por aqui — fazer manualmente" : "número " + li.id + " não existe no projeto aberto";\n      return;\n    }\n    if(!li.idOk){ erro("identificador inconsistente (" + li.bruto.split(":")[0] + ")"); return; }\n    const nivelCampo = li.tipoLinha === "texto" ? REV_CAMPOS_NIVEL[li.campo] : li.tipoLinha === "hrn" ? REV_HRN_NIVEL[li.campo] : "T";\n    if(!nivelCampo){ erro("campo desconhecido: " + li.campo); return; }\n    if(nivelCampo !== li.nivel){ erro("o campo " + li.campo + " não combina com o número " + li.id); return; }\n    if(!alvo){ erro("número " + li.id + " não existe no projeto aberto"); return; }\n    if(projetoArquivado(proj.id)){ erro("projeto arquivado neste aparelho (só leitura)"); return; }\n    if(li.nivel === "R" && excl.has(li.id)){ it.status = "ignorado"; it.motivo = "excluído pelo engenheiro"; return; }\n    if(!naListaAplicar(it)){ conflito("fora da lista RISCOS A APLICAR do relatório"); it.conferencia = false; return; }\n    if(li.tipoLinha === "texto"){\n      const item = alvo.risco ? alvo : Object.assign({}, alvo, { risco:alvo.risco });\n      const g = laudoGet(item, li.campo);\n      it.hoje = String(laudoTextoFinal(item, li.campo) || "").trim();\n      it.hojeSt = g.st || "";\n      const aplicado = laudoCampoAplicado(g.st);\n      const tipo = li.tipo;\n      let novo = "", patch = null;\n      if(REV_TIPOS_BANCO.indexOf(tipo) >= 0){\n        let banco = "";\n        if(tipo === "planilha" || tipo === "ia") banco = String(g.sug || "").trim();\n        else if(tipo === "campo") banco = String(laudoTextoOriginal(item, li.campo) || "").trim();\n        else if(tipo === "editado") banco = String(((g.st === "pend" || !g.st) && g.fin) ? g.fin : (g.ed || "")).trim();\n        else if(tipo === "aplicado") banco = aplicado ? String(g.fin || "").trim() : "";\n        if(tipo === "aplicado"){\n          if(aplicado){ it.status = "igual"; it.motivo = "manter o texto aplicado — nada a gravar"; it.fica = it.hoje; return; }\n          conflito("o relatório diz \\"aplicado\\", mas no app o campo não está aplicado"); return;\n        }\n        if(!banco){ erro("não há " + REV_TIPO_ROTULO[tipo] + " no banco para este campo"); return; }\n        novo = banco;\n        patch = { fin:banco, st:"ok" };\n        it.fica = novo;\n        if(aplicado && revTextoAplicado(item, li.campo) === novo){ it.status = "igual"; it.motivo = "já estava assim"; return; }\n        if(li.texto && revNormTexto(li.texto) !== revNormTexto(banco)){ conflito("o texto do relatório é diferente do " + REV_TIPO_ROTULO[tipo] + " no app"); it.textoRelatorio = li.texto; it.patch = patch; it.item = item; return; }\n      } else if(REV_TIPOS_PRONTO.indexOf(tipo) >= 0){\n        const t = String(li.texto || "").replace(/\\s*\\[aprovado\\]\\s*$/i, "").trim();\n        if(!t){ erro("tipo \\"" + tipo + "\\" sem texto"); return; }\n        novo = t;\n        patch = { fin:t, st:"edit", ed:t };\n        it.fica = novo;\n        if(aplicado && revTextoAplicado(item, li.campo) === novo){ it.status = "igual"; it.motivo = "já estava assim"; return; }\n      } else { erro("tipo desconhecido: \\"" + tipo + "\\""); return; }\n      it.item = item; it.patch = patch;\n      const ch = li.id + ":" + li.campo;\n      if(vistos.has(ch)){\n        const ant = vistos.get(ch);\n        if(ant.fica === novo){ it.status = "ignorado"; it.motivo = "repetido na resposta (grava uma vez só, na linha " + ant.n + ")"; return; }\n        conflito("o mesmo campo aparece com outro texto na linha " + ant.n); it.conferencia = false; return;\n      }\n      vistos.set(ch, it);\n      if(li.secao === "textos" && aplicado){ conflito("o campo já está aplicado com outro texto (o relatório o tinha como pendente)"); return; }\n      return;\n    }\n    if(li.tipoLinha === "hrn"){\n      const lista = revListaHrn(li.campo);\n      const novo = revDaLista(li.novo, lista);\n      const atual = revValorHrnAtual(alvo, li.campo);\n      it.hoje = atual || "(em branco)";\n      it.fica = novo || li.novo;\n      if(!novo){ erro("valor \\"" + li.novo + "\\" fora da lista do app"); return; }\n      if(revNormValor(atual) === revNormValor(novo)){ it.status = "igual"; it.motivo = "já estava assim"; return; }\n      if(revNormValor(atual) !== revNormValor(li.antigo)){ conflito("no app está \\"" + (atual || "(em branco)") + "\\", o relatório esperava \\"" + (li.antigo || "(em branco)") + "\\""); }\n      it.valor = novo;\n      return;\n    }\n    if(li.tipoLinha === "nome"){\n      const atual = valOuOutro(alvo.tarefa.tarefa, alvo.tarefa.tarefaOutro) || "";\n      it.hoje = atual || "(em branco)";\n      it.fica = li.novo;\n      if(!String(li.novo || "").trim()){ erro("nome novo em branco"); return; }\n      if(revNormValor(atual) === revNormValor(li.novo)){ it.status = "igual"; it.motivo = "já estava assim"; return; }\n      if(revNormValor(atual) !== revNormValor(li.antigo)){ conflito("no app a tarefa se chama \\"" + (atual || "(em branco)") + "\\", o relatório esperava \\"" + li.antigo + "\\""); }\n      const daLista = revDaLista(li.novo, TAREFAS);\n      it.valor = daLista ? { tarefa:daLista, outro:"" } : { tarefa:OUTRO, outro:String(li.novo).trim() };\n      return;\n    }\n  });\n  const nConf = plano.itens.filter(x=> x.status === "conflito" && x.conferencia).length;\n  if(nConf > 3) plano.avisos.push("Há " + nConf + " conflitos de conferência: a numeração pode ter mudado desde o relatório (risco excluído ou movido). Confira antes de aplicar.");\n  return plano;\n}\nfunction revContagem(plano){\n  const c = { aplicar:0, igual:0, conflito:0, erro:0, ignorado:0, manual:0, feito:0 };\n  (plano.itens || []).forEach(x=>{ if(c[x.status] !== undefined) c[x.status]++; });\n  return c;\n}\nfunction revMarcaveis(plano){ return (plano.itens || []).filter(x=> x.status === "aplicar" || x.status === "conflito"); }\nfunction revMarcadosIniciais(plano){ return new Set((plano.itens || []).filter(x=> x.status === "aplicar").map(x=> x.key)); }\n/* Mesmos efeitos do "Salvar" do formulário (salvarDraftEntidade), sem o\n   modal: marca de HRN decidido, carimbo de sincronização, uso do nome. */\nfunction revSalvarEntidade(tipo, ent, mudar){\n  const antes = Object.assign({}, ent);\n  mudar(ent);\n  const igual = JSON.stringify(antes) === JSON.stringify(ent);\n  if(igual) return false;\n  if(tipo === "tarefaS" && ent.tarefa && ent.tarefa !== OUTRO && typeof registrarUsoTarefa === "function") registrarUsoTarefa(ent.tarefa);\n  marcarHrnDecididoNaEdicao(tipo, [antes], ent);\n  ent.atualizadoEm = agoraSync();\n  return true;\n}\n/* 3. Aplicar os marcados. Nada de rede, nada de IA. Grava e confere. */\nfunction revRespostaAplicar(plano, marcados){\n  const res = { aplicados:[], falhas:[], conferidos:0, naoConferidos:[] };\n  plano.contagemPrevia = revContagem(plano);\n  const alvos = (plano.itens || []).filter(x=> marcados.has(x.key) && (x.status === "aplicar" || x.status === "conflito"));\n  alvos.forEach(x=>{\n    try{\n      if(x.tipoLinha === "texto"){\n        laudoSet(x.item, x.campo, x.patch);\n      } else if(x.tipoLinha === "hrn"){\n        if(x.campo === "gpd" || x.campo === "po") revSalvarEntidade("riscoS", x.alvo.risco, r=>{ r[x.campo] = x.valor; });\n        else if(x.campo === "fe") revSalvarEntidade("tarefaS", x.alvo.tarefa, t=>{ t.frequencia = x.valor; t.frequenciaOutro = ""; });\n        else revSalvarEntidade("tarefaS", x.alvo.tarefa, t=>{ t.numPessoas = x.valor; t.numPessoasOutro = ""; });\n      } else if(x.tipoLinha === "nome"){\n        revSalvarEntidade("tarefaS", x.alvo.tarefa, t=>{ t.tarefa = x.valor.tarefa; t.tarefaOutro = x.valor.outro; });\n      }\n      res.aplicados.push(x);\n    }catch(e){ res.falhas.push({ item:x, erro:String((e && e.message) || e) }); }\n  });\n  if(res.aplicados.length) marcarAlterado();\n  /* Conferência relendo o que ficou gravado. */\n  res.aplicados.forEach(x=>{\n    let ok = false;\n    if(x.tipoLinha === "texto"){\n      const g = laudoGet(x.item, x.campo);\n      ok = g.st === x.patch.st && String(g.fin || "").trim() === x.patch.fin;\n    } else if(x.tipoLinha === "hrn"){\n      ok = revNormValor(revValorHrnAtual(x.alvo, x.campo)) === revNormValor(x.valor);\n    } else if(x.tipoLinha === "nome"){\n      ok = x.alvo.tarefa.tarefa === x.valor.tarefa && String(x.alvo.tarefa.tarefaOutro || "") === x.valor.outro;\n    }\n    if(ok){ res.conferidos++; x.eraConflito = x.status === "conflito"; x.status = "feito"; x.motivo = "gravado e conferido agora"; }\n    else res.naoConferidos.push(x);\n  });\n  return res;\n}\nfunction revProgressoTexto(proj){\n  if(!proj) return "";\n  return laudoStatusTextoResumo(laudoStatusSoma((proj.areas || []).map(laudoStatusTextosArea)));\n}\nfunction revRotuloItem(x){\n  if(x.tipoLinha === "texto") return x.id + ":" + x.campo + " = " + x.tipo + (x.propagadoDe ? " de " + x.propagadoDe.id + ":" + x.propagadoDe.campo : "");\n  if(x.tipoLinha === "hrn") return x.id + ":" + x.campo;\n  if(x.tipoLinha === "nome") return x.id + ":nomeTarefa";\n  return x.id + ":" + x.campo;\n}\nfunction revRelatorioTexto(s){\n  const p = s.plano, r = s.resultado, c = p.contagemPrevia || revContagem(p);\n  const L = [];\n  L.push("APLICAÇÃO DA RESPOSTA DA REVISÃO — " + (p.titulo || "(sem título)"));\n  L.push("Projeto: " + p.projeto);\n  L.push("Data e hora: " + new Date(s.aplicadoEm || Date.now()).toLocaleString("pt-BR"));\n  L.push("Ponto de restauração: " + (s.ponto ? "Antes da revisão: " + (p.titulo || "(sem título)") : "não foi possível criar"));\n  L.push("Contagem na prévia: a aplicar " + c.aplicar + " · já estava assim " + c.igual + " · conflitos " + c.conflito + " · erros " + c.erro + " · ignorados " + c.ignorado + " · fazer manualmente " + c.manual);\n  if(r) L.push("Aplicados: " + r.aplicados.length + " · conferidos no banco: " + r.conferidos + " · falharam: " + (r.falhas.length + r.naoConferidos.length));\n  if(s.progAntes) L.push("Progresso do laudo: antes " + s.progAntes + " | depois " + s.progDepois);\n  const sec = (tit, lista, fmt)=>{ if(!lista.length) return; L.push(""); L.push(tit + " (" + lista.length + "):"); lista.forEach(x=> L.push("  " + fmt(x))); };\n  const marcados = s.marcados || new Set();\n  sec("Conflitos não aplicados", p.itens.filter(x=> x.status === "conflito"), x=> revRotuloItem(x) + " — " + x.motivo);\n  sec("Conflitos aplicados por escolha sua", p.itens.filter(x=> x.eraConflito), x=> revRotuloItem(x));\n  sec("Erros", p.itens.filter(x=> x.status === "erro"), x=> "linha " + x.n + ": " + revRotuloItem(x) + " — " + x.motivo);\n  sec("Ignorados", p.itens.filter(x=> x.status === "ignorado"), x=> revRotuloItem(x) + " — " + x.motivo);\n  sec("Separações a fazer manualmente", p.itens.filter(x=> x.status === "manual"), x=> x.bruto);\n  sec("Linhas não reconhecidas", p.naoReconhecidas || [], x=> "linha " + x.n + ": " + x.linha);\n  if(r){\n    sec("Falharam ao gravar", r.falhas, x=> revRotuloItem(x.item) + " — " + x.erro);\n    sec("Gravados mas não conferidos", r.naoConferidos, x=> revRotuloItem(x));\n  }\n  return L.join("\\n");\n}\n/* Diferença por palavra, para a prévia: amarelo entra, vermelho riscado sai.\n   Quando quase nada coincide (troca do texto inteiro), mostra o texto de\n   hoje inteiro riscado e o novo inteiro, em vez de palavras intercaladas. */\nfunction revDiffHtml(antes, depois){\n  const a = String(antes || "").split(/\\s+/).filter(Boolean);\n  const b = String(depois || "").split(/\\s+/).filter(Boolean);\n  const inteiro = ()=> (a.length ? `<del class="rev-sai">${escapeHtml(a.join(" "))}</del> ` : "") + (b.length ? `<ins class="rev-entra">${escapeHtml(b.join(" "))}</ins>` : "");\n  if(!a.length || !b.length || a.length * b.length > 250000) return inteiro();\n  const n = a.length, m = b.length;\n  const L = Array.from({ length:n + 1 }, ()=> new Uint16Array(m + 1));\n  for(let i = n - 1; i >= 0; i--) for(let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);\n  if(L[0][0] < 0.4 * Math.max(n, m)) return inteiro();\n  const partes = [];\n  const poe = (tipo, w)=>{ const u = partes[partes.length - 1]; if(u && u.tipo === tipo) u.w.push(w); else partes.push({ tipo, w:[w] }); };\n  let i = 0, j = 0;\n  while(i < n && j < m){\n    if(a[i] === b[j]){ poe("=", a[i]); i++; j++; }\n    else if(L[i + 1][j] >= L[i][j + 1]){ poe("-", a[i]); i++; }\n    else { poe("+", b[j]); j++; }\n  }\n  while(i < n){ poe("-", a[i]); i++; }\n  while(j < m){ poe("+", b[j]); j++; }\n  return partes.map(p=>{\n    const t = escapeHtml(p.w.join(" "));\n    return p.tipo === "=" ? t : p.tipo === "-" ? `<del class="rev-sai">${t}</del>` : `<ins class="rev-entra">${t}</ins>`;\n  }).join(" ");\n}\n/* Detecção de outra aba do app aberta (BroadcastChannel): cada aba responde\n   a um "ping" com um "pong". O canal não recebe as próprias mensagens, então\n   a aba que pergunta não conta a si mesma. Só usada para AVISAR antes de\n   gravar a resposta da revisão — duas abas abertas já desfizeram aplicações. */\nlet __revCanalAbas = null, __revPongs = 0;\nfunction revCanalAbas(){\n  if(__revCanalAbas || typeof BroadcastChannel !== "function") return __revCanalAbas;\n  try{\n    __revCanalAbas = new BroadcastChannel("apr-campo-abas");\n    __revCanalAbas.onmessage = (ev)=>{\n      if(!ev) return;\n      if(ev.data === "ping"){ try{ __revCanalAbas.postMessage("pong"); }catch(e){} }\n      else if(ev.data === "pong") __revPongs++;\n    };\n  }catch(e){ __revCanalAbas = null; }\n  return __revCanalAbas;\n}\nfunction revOutrasAbasAbertas(esperaMs){\n  const c = revCanalAbas();\n  if(!c) return Promise.resolve(0);\n  __revPongs = 0;\n  try{ c.postMessage("ping"); }catch(e){ return Promise.resolve(0); }\n  return new Promise(resolve=> setTimeout(()=> resolve(__revPongs), esperaMs || 400));\n}\nif(typeof window !== "undefined") revCanalAbas();\n/* ---------- tela: bloco "Aplicar resposta da revisão" (aba IA › Textos) ---------- */\nlet __revResp = { texto:"", lida:null, plano:null, marcados:new Set(), filtro:"todos", projetoId:"", resultado:null, ponto:false, progAntes:"", progDepois:"", aplicadoEm:0, aplicando:false };\nconst REV_STATUS_ROT = { aplicar:"A aplicar", igual:"Já estava assim", conflito:"Conflito", erro:"Erro", ignorado:"Ignorado", manual:"Fazer manualmente", feito:"Aplicado agora" };\nconst REV_CAMPO_ROT = { escopo:"Escopo do equipamento", tarefa:"Descrição da tarefa", nome:"Nome do risco", risco:"Descrição do risco", existente:"Mitigação existente", solucao:"Solução",\n  gpd:"Grau do dano (GPD)", po:"Probabilidade (PO)", fe:"Frequência (FE)", np:"Nº de pessoas (NP)", nomeTarefa:"Nome da tarefa", moverPara:"Mover risco", novaTarefa:"Nova tarefa" };\nfunction revProjetosCandidatos(){\n  const esc = laudoProjetosDoEscopo().filter(p=> !projetoArquivado(p.id));\n  return esc.length ? esc : STATE.projetosSimples.filter(p=> !projetoArquivado(p.id));\n}\n/* Projeto sugerido: o que tem mais nomes de área citados no título. */\nfunction revProjetoSugerido(titulo, lista){\n  const t = revNormTitulo(titulo);\n  let melhor = lista[0] || null, pts = -1;\n  lista.forEach(p=>{\n    const n = (p.areas || []).filter(a=> a.nome && t.indexOf(revNormTitulo(a.nome)) >= 0).length;\n    if(n > pts){ pts = n; melhor = p; }\n  });\n  return melhor;\n}\nfunction revRespostaHtml(){\n  const s = __revResp;\n  const p = s.plano;\n  let corpo = "";\n  if(s.lida && s.lida.recusada){\n    corpo = `<div class="rev-aviso rev-aviso-erro"><b>Resposta recusada.</b> ${escapeHtml(s.lida.motivoRecusa)}</div>`;\n  } else if(p){\n    const c = revContagem(p);\n    const projs = revProjetosCandidatos();\n    const selProj = projs.length > 1 ? `<select onchange="App.revTrocarProjeto(this.value)" style="max-width:100%">${projs.map(x=> `<option value="${escapeHtml(x.id)}"${x.id===p.projetoId?\' selected\':\'\'}>${escapeHtml(x.empresa||\'Projeto\')}</option>`).join("")}</select>` : `<b>${escapeHtml(p.projeto)}</b>`;\n    const chip = (k, rot, n)=> `<button class="rev-chip${s.filtro===k?\' on\':\'\'}" onclick="App.revFiltrar(\'${k}\')">${rot} <b>${n}</b></button>`;\n    const marcaveis = revMarcaveis(p);\n    const nMarc = marcaveis.filter(x=> s.marcados.has(x.key)).length;\n    const visiveis = p.itens.filter(x=> s.filtro === "todos" || x.status === s.filtro);\n    /* agrupa por área › equipamento › tarefa › risco */\n    let ultimoGrupo = "", lista = "";\n    visiveis.slice().sort((a, b)=> revOrdem(a) - revOrdem(b) || a.n - b.n).forEach(x=>{\n      const g = x.local ? [x.local.area, x.local.maquina, x.local.tarefa, x.local.risco].filter(Boolean).join(" › ") : "Número não encontrado no projeto";\n      const gid = (x.alvo ? (x.alvo.risco ? x.alvo.risco.id : x.alvo.tarefa ? x.alvo.tarefa.id : x.alvo.maquina.id) : "sem") + g;\n      if(gid !== ultimoGrupo){ lista += `<div class="rev-grupo">${escapeHtml(g)}</div>`; ultimoGrupo = gid; }\n      const pode = x.status === "aplicar" || x.status === "conflito";\n      const caixa = pode ? `<input type="checkbox" ${s.marcados.has(x.key)?\'checked\':\'\'} onchange="App.revMarcar(\'${x.key}\', this.checked)">` : `<span class="rev-semcaixa"></span>`;\n      const tipo = x.tipoLinha === "texto" ? (REV_TIPO_ROTULO[x.tipo] || x.tipo) + (x.propagadoDe ? " de " + x.propagadoDe.id : "") : x.tipoLinha === "hrn" ? "HRN" + (x.propagadoDe ? " (levado de " + x.propagadoDe + ")" : "") : x.tipoLinha === "nome" ? "nome da tarefa" : "separação";\n      const muda = (x.status === "aplicar" || x.status === "conflito" || x.status === "feito") && x.tipoLinha !== "separacao";\n      const hojeFica = x.tipoLinha === "separacao" ? `<div class="rev-txt">${escapeHtml(x.bruto)}</div>`\n        : muda ? `<div class="rev-hf"><span class="rev-rot">Hoje</span> ${escapeHtml(x.hoje || "(vazio)")}</div><div class="rev-hf"><span class="rev-rot">Fica</span> ${x.tipoLinha === "texto" ? revDiffHtml(x.hoje, x.fica) : `<ins class="rev-entra">${escapeHtml(x.fica)}</ins>`}</div>`\n        : x.fica ? `<div class="rev-hf"><span class="rev-rot">${x.status === "igual" ? "Está" : "Fica"}</span> ${escapeHtml(x.fica)}</div>` : "";\n      const relat = x.textoRelatorio ? `<div class="rev-hf"><span class="rev-rot">No relatório</span> ${revDiffHtml(x.fica, x.textoRelatorio)}</div>` : "";\n      lista += `<div class="rev-item rev-${x.status}">${caixa}<div style="min-width:0;flex:1">\n        <div class="rev-cab"><b>${escapeHtml(x.id)}</b> · ${escapeHtml(REV_CAMPO_ROT[x.campo] || x.campo)} · <span class="rev-tipo">${escapeHtml(tipo)}</span> <span class="rev-st">${REV_STATUS_ROT[x.status]}</span></div>\n        ${x.motivo ? `<div class="rev-motivo">${escapeHtml(x.motivo)}</div>` : ""}${x.aviso ? `<div class="rev-motivo rev-motivo-aviso">Atenção: ${escapeHtml(x.aviso)}</div>` : ""}\n        ${hojeFica}${relat}</div></div>`;\n    });\n    const naoRec = (p.naoReconhecidas || []).length ? `<details class="rev-det"><summary>${p.naoReconhecidas.length} linha(s) não reconhecida(s) — não bloqueiam o resto</summary>${p.naoReconhecidas.map(x=> `<div class="rev-txt">linha ${x.n}: ${escapeHtml(x.linha)}${x.motivo ? " <i>(" + escapeHtml(x.motivo) + ")</i>" : ""}</div>`).join("")}</details>` : "";\n    const reg = p.registro || {};\n    const nReg = (reg.biblioteca || []).length + (reg.propagacoes || []).length + (reg.botao || []).length;\n    const registro = (nReg || p.cab.aprovados || p.cab.recusados) ? `<details class="rev-det"><summary>Registro do relatório (só leitura)</summary>\n      ${p.cab.aprovados ? `<div class="rev-txt"><b>Grupos aprovados:</b> ${escapeHtml(p.cab.aprovados)}</div>` : ""}\n      ${p.cab.recusados ? `<div class="rev-txt"><b>Grupos recusados:</b> ${escapeHtml(p.cab.recusados)}</div>` : ""}\n      ${(p.cab.excluidos || []).length ? `<div class="rev-txt"><b>Riscos excluídos:</b> ${escapeHtml(p.cab.excluidos.join(", "))}</div>` : ""}\n      ${p.cab.aplicar ? `<div class="rev-txt"><b>Riscos a aplicar:</b> ${escapeHtml(p.cab.aplicar.join(", "))}</div>` : ""}\n      ${[["biblioteca","Montados pela biblioteca (não mudam as medidas marcadas no risco)"],["propagacoes","Propagações"],["botao","Textos aprovados com o botão"]].map(([k, t])=> (reg[k] || []).length ? `<div class="rev-txt"><b>${t}:</b><br>${reg[k].map(escapeHtml).join("<br>")}</div>` : "").join("")}\n    </details>` : "";\n    const res = s.resultado ? `<div class="rev-aviso ${s.resultado.falhas.length || s.resultado.naoConferidos.length ? \'rev-aviso-erro\' : \'rev-aviso-ok\'}">\n        <b>${s.resultado.aplicados.length} item(ns) gravado(s), ${s.resultado.conferidos} conferido(s) relendo o banco${s.resultado.falhas.length + s.resultado.naoConferidos.length ? ", " + (s.resultado.falhas.length + s.resultado.naoConferidos.length) + " com falha" : ""}.</b>\n        ${s.ponto ? "Ponto de restauração salvo antes: <i>Antes da revisão: " + escapeHtml(p.titulo || "(sem título)") + "</i>." : "Não foi possível salvar o ponto de restauração."}\n        <div style="margin-top:4px">Antes: ${escapeHtml(s.progAntes)}<br>Depois: ${escapeHtml(s.progDepois)}</div>\n        <div class="ia-acoes" style="margin-top:8px"><button class="btn btn-secondary" onclick="App.revCopiarRelatorio()">${ic(\'copy\')} Copiar relatório da aplicação</button></div></div>` : "";\n    corpo = `\n      <div class="rev-topo">\n        <div><b>${escapeHtml(p.titulo || "(resposta sem título)")}</b>${p.formato ? ` <span class="rev-tipo">formato ${p.formato}</span>` : ""}</div>\n        <div style="margin-top:4px">Projeto aberto: ${selProj}</div>\n      </div>\n      ${(p.avisos || []).map(a=> `<div class="rev-aviso rev-aviso-erro">${escapeHtml(a)}</div>`).join("")}\n      ${res}\n      <div class="rev-chips">${chip("todos", "Todos", p.itens.length)}${chip("aplicar", "A aplicar", c.aplicar)}${chip("igual", "Já estava assim", c.igual)}${chip("conflito", "Conflitos", c.conflito)}${chip("erro", "Erros", c.erro)}${chip("ignorado", "Ignorados", c.ignorado)}${c.manual ? chip("manual", "Fazer manualmente", c.manual) : ""}${c.feito ? chip("feito", "Aplicados agora", c.feito) : ""}</div>\n      ${marcaveis.length ? `<div class="ia-acoes" style="margin:8px 0">\n        <button class="btn btn-secondary" onclick="App.revMarcarTodos(true)">Marcar todos</button>\n        <button class="btn btn-secondary" onclick="App.revMarcarTodos(false)">Desmarcar todos</button>\n        <button class="btn btn-primary" ${nMarc && !s.aplicando ? \'\' : \'disabled\'} onclick="App.revAplicarMarcados()">${ic(\'check\')} Aplicar marcados (${nMarc})</button>\n      </div>` : ""}\n      <div class="rev-lista">${lista || `<div class="field-hint">Nenhum item nesta situação.</div>`}</div>\n      ${naoRec}${registro}`;\n  }\n  return corpo;\n}\nfunction revOrdem(x){\n  if(!x.alvo) return 1e12;\n  const num = String(x.id).split(".").map(Number);\n  return ((num[0] || 0) * 1e6) + ((num[1] || 0) * 1e3) + (num[2] || 0);\n}\n/* ---------- a volta: HRN, nome da tarefa e pendencia ---------- */', 1), ('  iaToggleComoFunciona(k){', '  /* ---------- Aplicar resposta da revisão (16/12/2026) ---------- */\n  revOnTexto(v){ __revResp.texto = v; },\n  revAbrirTxt(){\n    const inp = document.createElement("input");\n    inp.type = "file"; inp.accept = ".txt,text/plain";\n    inp.onchange = async ()=>{\n      const f = inp.files && inp.files[0]; if(!f) return;\n      try{ __revResp.texto = await f.text(); App.revLer(); }\n      catch(e){ toast("Não foi possível ler o arquivo", false); }\n    };\n    inp.click();\n  },\n  revLer(projetoId){\n    const s = __revResp;\n    s.resultado = null; s.ponto = false; s.progAntes = ""; s.progDepois = "";\n    s.lida = revRespostaLer(s.texto);\n    if(s.lida.recusada){ s.plano = null; render(); toast("Resposta recusada: veio do modelo de teste", false); return; }\n    const cands = revProjetosCandidatos();\n    const proj = (projetoId && cands.find(p=> p.id === projetoId)) || revProjetoSugerido(s.lida.titulo, cands);\n    if(!proj){ s.plano = null; render(); toast("Nenhum projeto aberto neste aparelho", false); return; }\n    s.plano = revRespostaPlanejar(s.lida, proj);\n    s.marcados = revMarcadosIniciais(s.plano);\n    s.filtro = "todos";\n    render();\n    if(!s.plano.itens.length) toast("Nenhuma linha de texto, HRN ou tarefa encontrada na resposta", false);\n  },\n  revTrocarProjeto(id){ App.revLer(id); },\n  revFiltrar(k){ __revResp.filtro = k; render(); },\n  revMarcar(key, on){ if(on) __revResp.marcados.add(key); else __revResp.marcados.delete(key); render(); },\n  revMarcarTodos(on){\n    const p = __revResp.plano; if(!p) return;\n    revMarcaveis(p).filter(x=> __revResp.filtro === "todos" || x.status === __revResp.filtro).forEach(x=>{ if(on) __revResp.marcados.add(x.key); else __revResp.marcados.delete(x.key); });\n    render();\n  },\n  async revAplicarMarcados(){\n    const s = __revResp, p = s.plano;\n    if(!p || s.aplicando) return;\n    const marc = revMarcaveis(p).filter(x=> s.marcados.has(x.key));\n    if(!marc.length){ toast("Nenhum item marcado", false); return; }\n    const proj = STATE.projetosSimples.find(x=> x.id === p.projetoId);\n    if(!proj){ toast("O projeto da prévia não está mais aberto — leia a resposta de novo", false); return; }\n    const nConf = marc.filter(x=> x.status === "conflito").length;\n    const outras = await revOutrasAbasAbertas(400);\n    let msg = `Gravar ${marc.length} item(ns) no projeto "${p.projeto}"?`;\n    if(nConf) msg += `\\n\\n${nConf} deles são CONFLITOS que você marcou de propósito.`;\n    if(outras) msg += `\\n\\nATENÇÃO: o app está aberto em outra aba ou janela deste navegador. Duas abas abertas já desfizeram aplicações — feche as outras antes de continuar.`;\n    msg += `\\n\\nAntes de gravar, o app salva o ponto de restauração "Antes da revisão: ${p.titulo || "(sem título)"}".`;\n    if(!confirm(msg)) return;\n    s.aplicando = true; render();\n    try{\n      /* Os números são resolvidos de novo AGORA: se algo mudou desde a\n         leitura (outra edição, sincronização), a prévia é refeita em vez\n         de gravar no item errado. */\n      const replan = revRespostaPlanejar(s.lida, proj);\n      const mudou = replan.itens.some((x, i)=>{ const a = p.itens[i]; return !a || a.status !== x.status || (x.alvo && a.alvo && (x.alvo.risco || x.alvo.tarefa || x.alvo.maquina) !== (a.alvo.risco || a.alvo.tarefa || a.alvo.maquina)) || a.hoje !== x.hoje; });\n      if(mudou){\n        s.plano = replan; s.marcados = revMarcadosIniciais(replan);\n        toast("O projeto mudou desde a leitura — a prévia foi refeita, confira e aplique de novo", false);\n        return;\n      }\n      s.progAntes = revProgressoTexto(proj);\n      s.ponto = await salvarPontoDeRestauracao("Antes da revisão: " + (p.titulo || "(sem título)"));\n      s.resultado = revRespostaAplicar(p, s.marcados);\n      s.marcados = new Set();   // o que foi gravado vira "Aplicado agora", sem caixa: nao da para gravar duas vezes sem ler de novo\n      s.aplicadoEm = Date.now();\n      await dbSet(STATE);\n      s.progDepois = revProgressoTexto(proj);\n      const r = s.resultado;\n      toast(`${r.aplicados.length} item(ns) gravado(s), ${r.conferidos} conferido(s)` + (r.falhas.length + r.naoConferidos.length ? ` — ${r.falhas.length + r.naoConferidos.length} com falha` : ""), !(r.falhas.length + r.naoConferidos.length));\n    }catch(e){\n      toast("Falha ao gravar: " + ((e && e.message) || e), false);\n    }finally{ s.aplicando = false; render(); }\n  },\n  async revCopiarRelatorio(){\n    const s = __revResp; if(!s.plano) return;\n    const txt = revRelatorioTexto(s);\n    try{ await navigator.clipboard.writeText(txt); toast("Relatório copiado"); }\n    catch(e){ prompt("Copie o relatório:", txt); }\n  },\n  iaToggleComoFunciona(k){', 1), ('  </div>` : ""}\n  ${aba==="plaqueta" ? `', '  </div>\n  <div class="card card-pad">\n    <div class="ia-tit">Aplicar resposta da revisão</div>\n    <p class="ia-sub">Cole aqui o texto do botão <i>Copiar minha resposta</i> do relatório de revisão (Roteiro V13/V14). O app mostra uma prévia item a item e só grava o que você marcar.</p>\n    <div class="field" style="margin-bottom:8px"><textarea style="min-height:110px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px" placeholder="RESPOSTA DO ENGENHEIRO — ..." oninput="App.revOnTexto(this.value)">${escapeHtml(__revResp.texto)}</textarea></div>\n    <div class="ia-acoes">\n      <button class="btn btn-primary" onclick="App.revLer()">${ic(\'check\')} Ler resposta</button>\n      <button class="btn btn-secondary" onclick="App.revAbrirTxt()">${ic(\'upload\')} Abrir arquivo .txt</button>\n    </div>\n    ${revRespostaHtml()}\n    ${como(\'revisao\')}\n    ${__iaComoAberto.revisao ? `<div class="ia-explica">\n      <p><b>O que acontece ao tocar em "Ler resposta".</b> Nada é gravado. O app traduz cada linha, acha o item pelo mesmo número que o cartão da Revisão mostra (ex.: <i>403.1.1</i>, <i>T403.1</i>, <i>E403</i>) e confere com o que está no app agora. Cada item cai numa situação:</p>\n      <p><b>A aplicar</b> — vem marcado. <b>Já estava assim</b> — o app já tem esse valor; não grava de novo (aplicar a mesma resposta duas vezes não muda nada). <b>Conflito</b> — a conferência falhou: o texto do relatório não é o mesmo do app, o HRN ou o nome da tarefa no app não é o "antigo" que o relatório esperava, ou o campo já foi aplicado com outro texto. Vem desmarcado, com o motivo; só grava se você marcar. <b>Erro</b> — número que não existe no projeto, tipo desconhecido, valor de HRN fora da lista ou texto faltando; nunca grava. <b>Ignorado</b> — risco que você excluiu dos grupos aprovados, ou linha repetida. <b>Fazer manualmente</b> — separação de risco (mover risco ou criar tarefa): o app não faz isso por aqui.</p>\n      <p><b>Como grava.</b> Opção que já existe no app (<i>planilha</i>, <i>ia</i>, <i>campo</i>, <i>editado</i>) fica como o botão <i>Aplicar</i> daquela opção. Texto pronto (<i>corrigido</i>, <i>melhorado</i>, <i>livre</i>, <i>portugues</i>, <i>troca</i>, <i>biblioteca</i>, <i>propagado de…</i>) fica como <i>Aplicar meu texto</i> (Editado por você), exatamente como veio. HRN e nome da tarefa ficam como no <i>Salvar</i> de "Visualizar / editar o risco" e "Editar a tarefa"; o HRN é recalculado pelo app e passa a contar como decidido por você. A revisão de português da IA <b>não</b> roda aqui: o texto já foi aprovado palavra por palavra.</p>\n      <p><b>Antes de gravar</b> o app confere de novo todos os números, avisa se o app estiver aberto em outra aba e salva o ponto de restauração <i>Antes da revisão: &lt;título&gt;</i>. Depois relê o banco item a item, mostra o progresso do laudo antes e depois e oferece <i>Copiar relatório da aplicação</i>.</p>\n      <p>Ex.: a linha <i>410.1.1:solucao = corrigido : Eliminar a abertura…</i> grava esse texto na Solução do risco 410.1.1 como "Editado por você". A linha <i>T72.2:fe : Outro: De safra em safra -&gt; Diário</i> só grava se a Frequência da tarefa 72.2 ainda for "De safra em safra"; se já for Diário, aparece como "Já estava assim".</p>\n      <p>Não muda as medidas marcadas no risco (a seção <i>Montados pela biblioteca</i> é só registro). Resposta do modelo de teste ("MODELO V14 — TESTE") é recusada inteira.</p>\n    </div>` : ""}\n  </div>\n  ` : ""}\n  ${aba==="plaqueta" ? `', 1)]):
        s = s.replace(_n, _o)
    return s

def _desfaz251(s):
    # 15/12/2026: planilha da IA faz a revisao por area (desfaz todas as trocas da entrega)
    for _o, _n, _c in reversed([('  { h:"ID_Maquina", larg:20 },\n', '  { h:"ID_Maquina", larg:20 },\n  { h:"Nº no app (E.T.R)", larg:12 },\n', 1), ('  { h:"Frequência da tarefa", larg:18 },\n', '  { h:"Frequência da tarefa", larg:18 },\n  { h:"Nº de pessoas", larg:10 },\n', 1), ('  { h:"Nível de risco", larg:16 },\n', '  { h:"Nível de risco", larg:16 },\n  { h:"Estimado pelo app (GPD · PO)", larg:30 },\n', 1), ('  { h:"Sugestão Solução", larg:44 },\n', '  { h:"Sugestão Solução", larg:44 },\n  { h:"Fotos do risco", larg:30 },\n  { h:"Foto do equipamento", larg:22 },\n  { h:"Foto compartilhada com", larg:24 },\n', 1), ('  { h:"Já decidido no app", larg:30 },\n', '  { h:"Já decidido no app", larg:30 },\n  { h:"No app - Escopo", larg:44 },\n  { h:"No app - Tarefa", larg:44 },\n  { h:"No app - Nome", larg:44 },\n  { h:"No app - Descrição do risco", larg:44 },\n  { h:"No app - Mitigação", larg:44 },\n  { h:"No app - Solução", larg:44 },\n', 1), ('  { h:"RESPOSTA - Escopo do equipamento", larg:56, resp:{ campo:"escopo",    tipo:"texto"  } },\n  { h:"RESPOSTA - Descrição da tarefa",   larg:56, resp:{ campo:"tarefa",    tipo:"texto"  } },\n  { h:"RESPOSTA - Nome do risco",         larg:34, resp:{ campo:"nome",      tipo:"texto"  } },\n  { h:"RESPOSTA - Descrição do risco",    larg:56, resp:{ campo:"risco",     tipo:"texto"  } },\n', '  { h:"RESPOSTA - Escopo do equipamento", larg:56, resp:{ campo:"escopo",    tipo:"texto"  } },\n  { h:"RESPOSTA - Nome da tarefa",        larg:28, resp:{ campo:"nomeTarefa", tipo:"valor" } },\n  { h:"RESPOSTA - Descrição da tarefa",   larg:56, resp:{ campo:"tarefa",    tipo:"texto"  } },\n  { h:"RESPOSTA - Frequência (FE)",       larg:18, resp:{ campo:"fe",        tipo:"valor"  } },\n  { h:"RESPOSTA - Nº de pessoas (NP)",    larg:14, resp:{ campo:"np",        tipo:"valor"  } },\n  { h:"RESPOSTA - Nome do risco",         larg:34, resp:{ campo:"nome",      tipo:"texto"  } },\n  { h:"RESPOSTA - Grau do dano (GPD)",    larg:26, resp:{ campo:"gpd",       tipo:"valor"  } },\n  { h:"RESPOSTA - Probabilidade (PO)",    larg:22, resp:{ campo:"po",        tipo:"valor"  } },\n  { h:"RESPOSTA - Origem do HRN",         larg:40, resp:{ campo:"origemHrn", tipo:"nota"   } },\n  { h:"RESPOSTA - Descrição do risco",    larg:56, resp:{ campo:"risco",     tipo:"texto"  } },\n', 1), ('  { h:"RESPOSTA - Solução",               larg:56, resp:{ campo:"solucao",   tipo:"texto"  } },\n];', '  { h:"RESPOSTA - Solução",               larg:56, resp:{ campo:"solucao",   tipo:"texto"  } },\n  { h:"RESPOSTA - Pendência",             larg:40, resp:{ campo:"pendencia", tipo:"nota"   } },\n];', 1), ('"6. A coluna \\"Escopo e tarefa nesta linha\\" diz em quais linhas responder o Escopo e a Descrição da tarefa (só na primeira de cada equipamento e de cada tarefa). A coluna \\"Já decidido no app\\" diz quais campos daquela linha o engenheiro já aprovou. Campo citado ali NÃO precisa de resposta: deixe a célula correspondente em branco e siga para os demais. Escrever ali é trabalho perdido — o aplicativo descarta.",', '"6. A coluna \\"Escopo e tarefa nesta linha\\" diz em quais linhas responder o Escopo e a Descrição da tarefa (só na primeira de cada equipamento e de cada tarefa). A coluna \\"Já decidido no app\\" diz quais campos daquela linha o engenheiro já aprovou. Campo citado ali NÃO precisa de resposta: deixe a célula correspondente em branco e siga para os demais. Escrever ali é trabalho perdido — o aplicativo descarta.",\n"7. \\"RESPOSTA - Nome da tarefa\\", \\"RESPOSTA - Frequência (FE)\\" e \\"RESPOSTA - Nº de pessoas (NP)\\" só na primeira linha de cada tarefa (\\"Tarefa: responder\\"); nas demais o aplicativo ignora. \\"RESPOSTA - Grau do dano (GPD)\\" e \\"RESPOSTA - Probabilidade (PO)\\" em TODAS as linhas com risco, mesmo quando todos os textos da linha já estão decididos. Exceções: \\"hrn: decidido por você\\" em \\"Já decidido no app\\" deixa GPD e PO em branco; \\"hrn da tarefa (FE e NP): decidido por você\\" deixa FE e NP em branco. Use só os valores da aba LISTAS (lista suspensa nas células); valor fora da lista é recusado na importação.",', 1), ('"2º Descrição da tarefa (usa o Escopo que você acabou de escrever)",\n"3º Nome do risco",\n"4º Descrição do risco (usa o Nome que você acabou de escrever)",\n"5º Mitigação existente",\n"6º Solução",', '"2º Descrição da tarefa (usa o Escopo que você acabou de escrever), com o Nome da tarefa, a Frequência (FE) e o Nº de pessoas (NP)",\n"3º Nome do risco",\n"4º Grau do dano (GPD) e Probabilidade (PO), com a Origem do HRN (usa o Nome do risco, os campos do risco e as fotos)",\n"5º Descrição do risco (usa o Nome que você acabou de escrever e o GPD e a PO finais)",\n"6º Mitigação existente",\n"7º Solução",\n"8º Conferência final da linha (item 12 de ANTES DE ENTREGAR)",', 1), ('"A FONTE",\n"A única fonte é o que está nesta planilha, escrito por quem esteve na frente do equipamento. Se você tiver acesso a textos de laudo já gerados por IA neste projeto, ignore-os por completo: eles estão comprovadamente trocados entre equipamentos.",', '"AS FONTES",\n"A fonte é o que está nesta planilha, escrito por quem esteve na frente do equipamento, e as fotos que vêm junto. Sugestões antigas de IA não são exportadas e não devem ser procuradas; os textos do engenheiro nas colunas \\"No app - ...\\" são confiáveis.",\n"As colunas \\"No app - Escopo / Tarefa / Nome / Descrição do risco / Mitigação / Solução\\" são referência OBRIGATÓRIA. Cada uma traz o texto que está hoje no aplicativo, com a situação entre colchetes:",\n"— [Aplicado], [Editado por você] ou [Recusado — vale o seu texto]: o campo já está decidido. A célula de resposta dele fica em branco, mas os outros textos da linha precisam ficar coerentes com ele: mesmo local, componente, parte do corpo, lesão e condição.",\n"— [Seu texto editado (aguardando decisão)]: é texto do engenheiro e é a base daquele campo. Toda informação dele é mantida; você só corrige o português e a coerência com o resto da linha.",\n"COERÊNCIA COM O RISCO DE CAMPO. Todas as respostas da linha descrevem o MESMO risco dos campos \\"Risco: local\\", \\"Risco: componente\\", \\"Risco: evento\\", \\"Risco: parte do corpo\\" e \\"Descrição do risco (campo)\\": mesmo local, mesmo componente, mesmo evento, mesma parte do corpo. Nome, Descrição do risco, Grau do dano, Probabilidade, Mitigação e Solução não podem trocar nem contradizer esses campos. Campo incompleto: complete só com o que a linha e as fotos sustentam. Campos que se contradizem: siga CONFLITOS.",\n"",\n"FOTOS",\n"O pacote traz a pasta \\"fotos\\", com miniaturas nomeadas pelo ID da linha: <ID_Risco>_1.jpg, <ID_Risco>_2.jpg... (fotos do risco) e <ID_Maquina>_equip.jpg (foto do equipamento). As colunas \\"Fotos do risco\\" e \\"Foto do equipamento\\" dizem quais arquivos são de cada linha, ou \\"sem foto\\".",\n"Antes de escrever a linha, olhe TODAS as fotos do risco e a do equipamento. A foto só acrescenta o que mostra sem dúvida: local, componente, proteção visível. Foto compartilhada (coluna \\"Foto compartilhada com\\" preenchida), escura ou que não mostra o ponto do risco não confirma nada. Se a foto contradisser o dado de campo, vale o campo, e a linha recebe Pendência.",\n"",\n"TEXTOS PADRÃO DO ENGENHEIRO",\n"Quando a situação da linha for a mesma, use o texto padrão, palavra por palavra:",\n"— Tarefa sem atividade no local (Nome da tarefa: \\"Circulação de pessoas\\"). Descrição da tarefa: \\"Não são realizadas atividades operacionais ou intervenções manuais neste local durante a rotina de trabalho. Entretanto, devido à proximidade com equipamentos e componentes em funcionamento, existe possibilidade de exposição ao risco para pessoas que circulam nas imediações, principalmente em caso de acesso indevido às zonas de perigo ou aproximação de partes móveis.\\"",\n"— Limpeza da fornalha com exaustor ou ventilador de recirculação. Descrição da tarefa: \\"Durante a limpeza da fornalha, o operador realiza o desligamento do exaustor [ou do ventilador de recirculação] e efetua o bloqueio do equipamento, garantindo que não haja acionamento ou funcionamento inesperado durante a execução da atividade.\\" (use exaustor ou ventilador de recirculação, conforme o equipamento da linha)",\n"— Elevador sem operação no processo (Nome da tarefa: \\"Manutenção\\"). Descrição da tarefa: \\"O equipamento não possui operação durante o processo produtivo, sendo utilizado/acessado exclusivamente para atividades de manutenção, inspeção e eventuais intervenções necessárias.\\"",\n"— Calador. Solução: \\"Recomenda-se substituir o calador por uma barra telescópica e de alumínio.\\"",\n"— Fornalha com queimadura na parte superior. Descrição do risco: \\"Risco de queimadura na fornalha, na parte superior da máquina, com possível lesão na mão.\\" Solução: \\"Instalar um portão com cadeado, para que possam acessar apenas pessoas autorizadas.\\"",\n"— Incêndio por acúmulo de material sobre a proteção. Solução: \\"Aumentar a frequência de limpeza para evitar o acúmulo de material combustível e adequar a proteção, mantendo-a na posição vertical para facilitar a limpeza e reduzir o acúmulo de material.\\"",', 1), ('"COLUNA A COLUNA",\n', '"CONFLITOS — VOCÊ DECIDE, SEM PERGUNTAR",\n"Antes de qualquer Pendência, procure a resposta na área inteira: outras linhas, equipamentos semelhantes, colunas \\"No app - ...\\", fotos e procedimento operacional do cliente. Regras:",\n"1. Proposta escrita x medida marcada: vale a proposta escrita pelo inspetor (\\"Solução Editável\\"); a citação segue a medida realmente proposta, pelas fontes na ordem descrita na Solução.",\n"2. \\"Não precisa\\" x medida marcada: vale o \\"não precisa\\" quando a \\"Situação da mitigação existente\\" for \\"Atende\\"; senão vale a medida marcada.",\n"3. Checklist x campo: vale o texto de campo, complementado pelo checklist.",\n"4. Dano descrito no campo x Grau do dano gravado: corrija o Grau do dano na coluna de resposta dele.",\n"5. Citação do inspetor que não trata da medida proposta: troque pela fonte seguinte, sem perguntar.",\n"6. Alternativas do inspetor (\\"ou\\"): mantenha todas no texto, na ordem dele.",\n"Pendência só para: dado de campo contraditório sem desempate; foto que contradiz o campo; citação que não se confirma. A lista LACUNAS DE NORMA continua no fim do lote, no chat, com a pergunta final.",\n"",\n"COLUNA A COLUNA",\n', 1), ('"Sem limite de linhas fixo: use o espaço que o conteúdo pedir, sem repetir a mesma informação de outro jeito.",\n"",\n"RESPOSTA - Nome do risco",', '"Sem limite de linhas fixo: use o espaço que o conteúdo pedir, sem repetir a mesma informação de outro jeito.",\n"",\n"RESPOSTA - Nome da tarefa",\n"Só na primeira linha de cada tarefa (\\"Tarefa: responder\\"); nas demais, em branco — o aplicativo ignora. Valor da lista (aba LISTAS) ou \\"Outro: <nome>\\" quando nenhum nome da lista servir.",\n"Repita o nome atual (coluna \\"Tarefa\\") quando ele combinar com a descrição da tarefa. Quando a descrição (de campo ou do procedimento operacional) não combinar com o nome — por exemplo \\"Operação normal\\" com \\"sem operação, só manutenção\\" —, escolha o nome certo da lista.",\n"",\n"RESPOSTA - Frequência (FE) e Nº de pessoas (NP)",\n"Só na primeira linha de cada tarefa: mesma tarefa = mesma FE e mesmo NP em todos os riscos. FE pela frequência que a descrição da tarefa sustenta; NP de 1 a 10. NP em branco no app pode vir do procedimento operacional da Corteva (texto base + Formosa, mesmo setor e mesma linha). Sem nenhuma base, repita o valor atual (colunas \\"Frequência da tarefa\\" e \\"Nº de pessoas\\").",\n"",\n"RESPOSTA - Nome do risco",', 1), ('"",\n"RESPOSTA - Descrição do risco",\n', '"",\n"RESPOSTA - Grau do dano (GPD) e Probabilidade (PO)",\n"Em TODAS as linhas com risco. Valor da lista (aba LISTAS). Decida depois do Nome do risco e antes da Descrição do risco. O HRN é sempre calculado pelo aplicativo: você nunca escreve HRN.",\n"Grau do dano pela lesão que o campo e as fotos descrevem: Arranhão / Escoriação / Contusão = arranhão, escoriação, contusão, batida. Corte / Laceração = corte, laceração, dilaceração. Fratura osso menor = fratura de dedos, mão ou pé, esmagamento de dedos. Fratura osso maior = fratura de braço, perna ou antebraço, queda com fratura. Perda de membro, visão ou audição = amputação, perda de dedo ou mão. Perda de Vários membros = amputação de vários dedos ou membros. Fatalidade = choque elétrico, queda de altura, soterramento.",\n"Queimadura: use o Grau do dano já gravado se ele for coerente com a extensão descrita; sem base para decidir, mantenha o gravado e diga isso na Origem do HRN.",\n"Probabilidade pela facilidade de chegar à zona de perigo descrita — abertura, proteção solta, ponto no caminho de quem passa, acesso só de propósito, acesso só subindo em algo —, usando o significado de cada nível na aba LISTAS.",\n"Sem contexto para o Grau do dano ou a Probabilidade, use o valor da coluna \\"Estimado pelo app (GPD · PO)\\": Probabilidade = medida existente \\"Sim\\" → Altamente Improvável, \\"Não\\" → Possível; Grau do dano = o da tabela do aplicativo para o nome do risco, ou Fratura osso maior.",\n"Valor atual (colunas \\"Grau do dano\\" e \\"Probabilidade\\") coerente com a linha é mantido: repita o mesmo valor.",\n"",\n"RESPOSTA - Origem do HRN",\n"Uma frase curta dizendo de onde veio cada valor de GPD, PO, FE e NP da linha. Ex.: \\"GPD pela fratura de dedos descrita em campo; PO pela abertura no corredor de passagem; FE e NP mantidos.\\" Valor estimado: diga que é estimado.",\n"",\n"RESPOSTA - Descrição do risco",\n', 1), ('"O dano que abre a frase (agarramento, corte, prensamento, queda) vem do que o campo descreve, e nunca da classificação de Grau do dano, que sai na tabela do laudo e não em texto.",', '"O dano que abre a frase (agarramento, corte, prensamento, queda) vem do que o campo descreve, e nunca da classificação de Grau do dano, que sai na tabela do laudo e não em texto.",\n"A frase é escrita com o Grau do dano e a Probabilidade FINAIS — os que você respondeu nas colunas de resposta, quando diferentes dos gravados: a lesão combina com o Grau do dano final e a facilidade de acesso com a Probabilidade final, sem citar a classificação no texto.",', 1), ('"A coluna \\"Medida proposta marcada\\" diz que tipo de proteção o inspetor escolheu no checklist. Ela manda no TIPO da medida: com proteção móvel intertravada marcada, a solução não pode propor proteção fixa. O texto de campo é o conteúdo; a medida marcada é a natureza dela.",', '"A coluna \\"Medida proposta marcada\\" diz que tipo de proteção o inspetor escolheu no checklist. Quando ela e a \\"Solução Editável\\" apontarem medidas diferentes, vale a proposta escrita (CONFLITOS, regra 1), e a citação da \\"Sugestão Solução\\" deixa de servir: passe para a fonte seguinte.",', 1), ('essa citação TAMBÉM é reproduzida palavra por palavra — ela veio do campo, não foi inventada pela IA.', 'essa citação TAMBÉM é reproduzida palavra por palavra — ela veio do campo, não foi inventada pela IA. Se ela não tratar da medida proposta, troque pela fonte seguinte, sem perguntar (CONFLITOS, regra 5).', 1), ('"",\n"ANTES DE ENTREGAR CADA BLOCO, confira e relate:",', '"",\n"RESPOSTA - Pendência",\n"Só o que você não conseguiu decidir depois de procurar na área inteira (CONFLITOS): dado de campo contraditório sem desempate, foto que contradiz o campo, citação que não se confirma. Uma frase curta dizendo o que conferir. Sem pendência: em branco. A Pendência vira uma nota para o engenheiro e não trava a importação.",\n"",\n"ANTES DE ENTREGAR CADA BLOCO, confira e relate:",', 1), ('como explicado acima.)",', 'como explicado acima; Nome da tarefa, FE e NP só na primeira linha de cada tarefa; GPD e PO ficam em branco com \\"hrn: decidido por você\\"; Pendência fica em branco quando não há pendência.)",', 1), ('"11. Toda proposta de medida real sem assunto nos guias nem linha na tabela ficou sem citação e foi anotada em LACUNAS DE NORMA, fora da planilha?",', '"11. Toda proposta de medida real sem assunto nos guias nem linha na tabela ficou sem citação e foi anotada em LACUNAS DE NORMA, fora da planilha?",\n"12. CONFERÊNCIA FINAL POR LINHA: leia a linha inteira — os 6 textos, as colunas \\"No app - ...\\", o HRN final e as fotos — e confirme: mesma lesão no Nome, na Descrição e no Grau do dano; mesmo local, componente, evento e parte do corpo dos campos \\"Risco: ...\\"; facilidade de acesso coerente com a Probabilidade; tarefa coerente com o nome, a FE e o NP; Mitigação e Solução tratando o mesmo defeito; nenhum texto contrariando a foto ou um texto já decidido no app.",', 1), ('function basePlanilhaPromptExportado(){\n  return baseIAPreencherProjeto(basePlanilhaPromptAtual(), baseIAProjetosSelecionados());\n}', 'function basePlanilhaPromptExportado(){\n  return baseIAPreencherProjeto(basePlanilhaPromptAtual(), baseIAProjetosSelecionados()) + "\\n\\n" + baseIAListasRespostaTexto();\n}\n/* 15/12/2026: valores aceitos nas colunas de resposta do HRN e da tarefa,\n   montados das listas do app (nunca copiados a mao). Saem tambem com\n   instrucoes personalizadas. */\nfunction baseIAListasRespostaTexto(){\n  const L = baseIAListasValores();\n  return [\n    "VALORES ACEITOS NAS COLUNAS DE RESPOSTA (gerado pelo aplicativo; os mesmos da aba LISTAS)",\n    "RESPOSTA - Nome da tarefa: " + L.tarefa.join("; ") + "; ou \\"Outro: <nome>\\".",\n    "RESPOSTA - Frequência (FE): " + L.fe.join("; ") + ".",\n    "RESPOSTA - Nº de pessoas (NP): " + L.np[0] + " a " + L.np[L.np.length - 1] + ".",\n    "RESPOSTA - Grau do dano (GPD): " + L.gpd.map(x=> x.v + " (" + x.d + ")").join("; ") + ".",\n    "RESPOSTA - Probabilidade (PO): " + L.po.map(x=> x.v + " (" + x.d + ")").join("; ") + ".",\n    "Valor fora da lista é recusado na importação (só aquela célula).",\n  ].join("\\n");\n}', 1), ('    if(g.st === "ok" || g.st === "edit" || g.st === "no") decid.push(c + ": " + (LAUDO_ST_ROTULO[g.st] || g.st));\n  });\n  return {', '    if(g.st === "ok" || g.st === "edit" || g.st === "no") decid.push(c + ": " + (LAUDO_ST_ROTULO[g.st] || g.st));\n  });\n  /* 15/12/2026: HRN mudado a mao pelo engenheiro — a planilha nao altera. */\n  if(baseIAHrnDecidido(risco)) decid.push("hrn: decidido por você");\n  if(baseIAHrnDecidido(tarefa)) decid.push("hrn da tarefa (FE e NP): decidido por você");\n  const numApp = risco ? numeroDoRisco(it) : tarefa ? numeroDaTarefa(it) : numeroDaMaquina(it);\n  return {', 1), ('    "ID_Maquina": maquina ? maquina.id : "",\n', '    "ID_Maquina": maquina ? maquina.id : "",\n    "Nº no app (E.T.R)": numApp,\n', 1), ('    "Frequência da tarefa": tarefa ? valOuOutro(tarefa.frequencia, tarefa.frequenciaOutro) : "",\n', '    "Frequência da tarefa": tarefa ? valOuOutro(tarefa.frequencia, tarefa.frequenciaOutro) : "",\n    "Nº de pessoas": tarefa ? valOuOutro(tarefa.numPessoas, tarefa.numPessoasOutro) : "",\n', 1), ('    "Nível de risco": h ? h.nivel : "",\n', '    "Nível de risco": h ? h.nivel : "",\n    "Estimado pelo app (GPD · PO)": baseIAEstimadoTexto(risco),\n', 1), ('    "Sugestão Solução": (risco && prop) ? medidaTextoProposto(risco, risco.medidaPropostaTipo) : "",\n    "Já decidido no app": decid.join(" | "),\n', '    "Sugestão Solução": (risco && prop) ? medidaTextoProposto(risco, risco.medidaPropostaTipo) : "",\n    "Fotos do risco": "",            // preenchidas na exportacao (baseIAFotosDosGrupos)\n    "Foto do equipamento": "",\n    "Foto compartilhada com": "",\n    "Já decidido no app": decid.join(" | "),\n    "No app - Escopo": maquina ? baseIATextoNoApp(it, "escopo") : "",\n    "No app - Tarefa": tarefa ? baseIATextoNoApp(it, "tarefa") : "",\n    "No app - Nome": risco ? baseIATextoNoApp(it, "nome") : "",\n    "No app - Descrição do risco": risco ? baseIATextoNoApp(it, "risco") : "",\n    "No app - Mitigação": risco ? baseIATextoNoApp(it, "existente") : "",\n    "No app - Solução": risco ? baseIATextoNoApp(it, "solucao") : "",\n', 1), ('  sheetDefs.push({ name:baseIANomeAba(BASE_IA_ABA_INSTRUCOES, usados), sheetId:1, rId:"rId1" });\n', '  sheetDefs.push({ name:baseIANomeAba(BASE_IA_ABA_INSTRUCOES, usados), sheetId:1, rId:"rId1" });\n  const nomeListas = baseIANomeAba(BASE_IA_ABA_LISTAS, usados);   // 15/12/2026: reservado antes das areas; a aba vai no fim\n', 1), ('    baseIAMarcarRepeticoes(g.linhas);\n    let dados = "";', '    baseIAMarcarRepeticoes(g.linhas);\n    const primT = baseIAPrimeirasDaTarefa(g.linhas);\n    let dados = "";', 1), ('        sst.cell(ci+1, rn, row[ci] || "", c.resp?4:3)).join("") + `</row>`;', '        sst.cell(ci+1, rn, row[ci] || "", baseIAEstiloResp(c, row, primT[ri]) || (c.resp?4:3))).join("") + `</row>`;', 1), ('<pane xSplit="3" ySplit="1" topLeftCell="D2" activePane="bottomRight" state="frozen"/>', '<pane xSplit="4" ySplit="1" topLeftCell="E2" activePane="bottomRight" state="frozen"/>', 1), ('<sheetData><row r="1" ht="30" customHeight="1">${head}</row>${dados}</sheetData>', '<sheetData><row r="1" ht="30" customHeight="1">${head}</row>${dados}</sheetData>${baseIAValidacoesXml(g.linhas, nomeListas)}', 1), ('  const nAbas = sheetsXml.length;\n  const wbRels', '  sheetsXml.push(baseIAAbaListasXml(sst));\n  sheetDefs.push({ name:nomeListas, sheetId:grupos.length+2, rId:"rId"+(grupos.length+2) });\n  const nAbas = sheetsXml.length;\n  const wbRels', 1), ('  if(grupos.length === 0){ toast("Nenhuma área selecionada em Configurações → Exportações", false); return; }\n  const bytes = gerarBytesBaseIAXlsx(grupos);', '  if(grupos.length === 0){ toast("Nenhuma área selecionada em Configurações → Exportações", false); return; }\n  /* 15/12/2026: as colunas de foto sao preenchidas antes de montar a planilha;\n     com foto disponivel, sai um .zip com a planilha e a pasta fotos/. */\n  const fotos = await baseIAFotosDosGrupos(grupos);\n  const bytes = gerarBytesBaseIAXlsx(grupos);', 1), ('  await compartilharOuBaixarBlob(blob, baseIANomeArquivo(grupos),', '  if(fotos.files.length){\n    const nomeX = baseIANomeArquivo(grupos);\n    const zipBytes = buildZip([{ name:nomeX, data:bytes }].concat(fotos.files));\n    await compartilharOuBaixarBlob(new Blob([zipBytes], { type:"application/zip" }), nomeX.replace(/\\.xlsx$/i, ".zip"), "application/zip",\n      n + " linha(s) em " + grupos.length + " aba(s) · " + fotos.files.length + " miniatura(s) de foto" + extra + avisoFotosPerdidasExport());\n    return;\n  }\n  await compartilharOuBaixarBlob(blob, baseIANomeArquivo(grupos),', 1), ('  const bytes = new Uint8Array(await file.arrayBuffer());\n  const zip = new window.PizZip(bytes);\n  const arqSst = zip.file("xl/sharedStrings.xml");\n  const sst = arqSst ? baseIALerSst(arqSst.asText()) : [];\n  const abas = [];\n  zip.file(/^xl\\/worksheets\\/sheet\\d+\\.xml$/).forEach(f=>{\n    abas.push(baseIARespostasDaAba(baseIALerCelulas(f.asText(), sst)));\n  });', '  const bytes = new Uint8Array(await file.arrayBuffer());\n  let zip = new window.PizZip(bytes);\n  /* 15/12/2026: aceita tambem o pacote .zip (planilha + fotos) devolvido inteiro */\n  if(!zip.file("xl/workbook.xml")){\n    const dentro = zip.file(/\\.xlsx$/i)[0];\n    if(dentro) zip = new window.PizZip(dentro.asUint8Array());\n  }\n  const arqSst = zip.file("xl/sharedStrings.xml");\n  const sst = arqSst ? baseIALerSst(arqSst.asText()) : [];\n  const abas = [], abasHrn = [];\n  zip.file(/^xl\\/worksheets\\/sheet\\d+\\.xml$/).forEach(f=>{\n    const celulas = baseIALerCelulas(f.asText(), sst);\n    abas.push(baseIARespostasDaAba(celulas));\n    abasHrn.push(baseIAHrnDaAba(celulas));\n  });', 1), ('  const r = importarTextosLaudo(pacote, opts);\n  if(!r) return { erro:true, mensagem:"Não foi possível montar o pacote de textos a partir da planilha." };\n  return { erro:false, mensagem:baseIAMensagemImporte(resumo, r), aplicados:r.aplicados, reavaliados:r.reavaliados, atualizados:r.atualizados };', '  opts = Object.assign({}, opts || {}, { origem:"planilha" });   // 15/12/2026: os textos guardam que vieram da planilha\n  const r = importarTextosLaudo(pacote, opts);\n  if(!r) return { erro:true, mensagem:"Não foi possível montar o pacote de textos a partir da planilha." };\n  const hrn = importarHrnDaPlanilha(abasHrn, opts);\n  return { erro:false, mensagem:baseIAMensagemImporte(resumo, r) + baseIAMensagemHrn(hrn), aplicados:r.aplicados, reavaliados:r.reavaliados, atualizados:r.atualizados,\n           hrn:hrn, relatorioHtml:(opts.simular ? "" : baseIARelatorioHtml(r, hrn)) };', 1), ('  const simular = !!(opts && opts.simular);\n  const reavaliar = !!getIAConfig().iaReavaliarAplicados;', '  const simular = !!(opts && opts.simular);\n  const origem = String((opts && opts.origem) || "");   // 15/12/2026: "planilha" quando vem da base para a IA\n  const reavaliar = !!getIAConfig().iaReavaliarAplicados;', 1), ('laudoMarcarImportacao(item, campo); }', 'laudoMarcarImportacao(item, campo); if(origem) laudoMarcarOrigem(item, campo, origem, texto); }', 2), ('/* A volta. So traduz e entrega — quem grava e importarTextosLaudo. */', '/* =========================================================================\n   PLANILHA DA IA FAZ A REVISAO POR AREA (15/12/2026)\n   Pedido do engenheiro: importar a planilha respondida sem precisar revisar\n   depois. A planilha passa a levar (leitura) o numero do item, o Nº de\n   pessoas, o texto que JA esta no app com a situacao dele e as fotos em\n   miniatura; e a trazer de volta (resposta) o nome da tarefa, FE, NP, Grau\n   do dano, Probabilidade, a origem do HRN e a pendencia.\n   Os textos continuam entrando por importarTextosLaudo (a mesma porta de\n   sempre, agora com a origem "planilha" gravada). Os valores do HRN e o nome\n   da tarefa entram por importarHrnDaPlanilha, com as protecoes proprias:\n   projeto arquivado nao e tocado, HRN "decidido por voce" nao e tocado,\n   valor fora da lista e recusado celula a celula, e o HRN e sempre calculado\n   pelo app (hrnDoItem) — a planilha nunca traz numero de HRN.\n   ========================================================================= */\nconst BASE_IA_TAREFAS_EXTRAS = ["Desembuchar", "Desembuchar rolos", "Desembuchar Shaker", "Circulação de pessoas", "Manutenção", "Retirada de amostra", "Troca de Híbrido", "Retirada de cinzas aquecidas", "Descarte das cinzas"];\nconst BASE_IA_ABA_LISTAS = "LISTAS";\nconst BASE_IA_RESP_POR_TAREFA = ["nomeTarefa", "fe", "np"];\nconst BASE_IA_RESP_HRN_RISCO = ["gpd", "po"];\nfunction baseIAListaNomesTarefa(){\n  const out = [];\n  TAREFAS.concat(BASE_IA_TAREFAS_EXTRAS).forEach(n=>{ if(out.indexOf(n) < 0) out.push(n); });\n  return out;\n}\nfunction baseIAListasValores(){\n  return {\n    tarefa: baseIAListaNomesTarefa(),\n    fe: FREQUENCIA_TAREFA.slice(),\n    np: NUM_PESSOAS.slice(),\n    gpd: HRN_GPD_TABELA.map(x=> ({ v:x.classificacao, d:x.desc })),\n    po:  HRN_PO_TABELA.map(x=> ({ v:x.classificacao, d:x.desc })),\n  };\n}\n/* Marca gravada quando o engenheiro muda o HRN a mao (Laudo ou formulario). */\nfunction baseIAHrnDecidido(x){ return !!(x && x.hrnDecididoEm); }\n/* O que o app estima sem nenhum dado: a mesma conta de hrnDoItem quando o\n   risco nao tem GPD/PO gravado. */\nfunction baseIAEstimadoTexto(risco){\n  if(!risco) return "";\n  const g = sugerirGPD(risco.nome === OUTRO ? risco.nomeOutro : risco.nome);\n  const p = sugerirPO(risco.medidaImplementada);\n  const rot = (tab, v)=> (tab.find(x=> x.valor === v) || {}).classificacao || "";\n  return "GPD: " + rot(HRN_GPD_TABELA, g) + " · PO: " + rot(HRN_PO_TABELA, p);\n}\n/* Texto que o engenheiro ja tem no app para o campo, com a situacao entre\n   colchetes. Sugestao de IA ainda sem decisao NAO sai (pedido explicito: as\n   sugestoes antigas nao vao para a planilha). */\nfunction baseIATextoNoApp(it, campo){\n  const g = laudoGet(it, campo);\n  const fin = String(g.fin || "").trim();\n  if(g.st === "ok" || g.st === "edit"){\n    const t = String(laudoTextoFinal(it, campo) || "").trim();\n    return t ? "[" + LAUDO_ST_ROTULO[g.st] + "] " + t : "";\n  }\n  if(g.st === "no"){\n    const t = String(laudoTextoOriginal(it, campo) || "").trim();\n    return t ? "[" + LAUDO_ST_ROTULO.no + "] " + t : "";\n  }\n  if(fin && (g.st === "pend" || !g.st)) return "[Seu texto editado (aguardando decisão)] " + fin;\n  return "";\n}\n/* Primeira linha de cada tarefa na aba: so nela valem Nome da tarefa, FE e NP. */\nfunction baseIAPrimeirasDaTarefa(linhas){\n  const iT = BASE_IA_COLUNAS.findIndex(c=> c.h === "ID_Tarefa");\n  const vistos = new Set();\n  return (linhas || []).map(row=>{\n    const t = row[iT];\n    if(!t || vistos.has(t)) return false;\n    vistos.add(t);\n    return true;\n  });\n}\n/* Celula de resposta que nao vale naquela linha sai cinza (estilo de leitura). */\nfunction baseIAEstiloResp(c, row, primeira){\n  if(!c.resp) return 0;\n  const iR = BASE_IA_COLUNAS.findIndex(x=> x.h === "ID_Risco");\n  if(BASE_IA_RESP_POR_TAREFA.indexOf(c.resp.campo) >= 0 && !primeira) return 3;\n  if(BASE_IA_RESP_HRN_RISCO.indexOf(c.resp.campo) >= 0 && !row[iR]) return 3;\n  return 0;\n}\nfunction baseIAFaixasSqref(letra, rows){\n  const out = [];\n  let i = 0;\n  while(i < rows.length){\n    let j = i;\n    while(j + 1 < rows.length && rows[j + 1] === rows[j] + 1) j++;\n    out.push(i === j ? letra + rows[i] : letra + rows[i] + ":" + letra + rows[j]);\n    i = j + 1;\n  }\n  return out.join(" ");\n}\n/* Listas suspensas das colunas de resposta. A lista de tarefas tem virgula\n   nos nomes e passa de 255 caracteres, entao todas apontam para a aba LISTAS. */\nfunction baseIAValidacoesXml(linhas, nomeAbaListas){\n  const L = baseIAListasValores();\n  const aba = "\\x27" + String(nomeAbaListas).split("\\x27").join("\\x27\\x27") + "\\x27!";\n  const faixa = (col, n)=> aba + "$" + col + "$2:$" + col + "$" + (n + 1);\n  const iR = BASE_IA_COLUNAS.findIndex(c=> c.h === "ID_Risco");\n  const prim = baseIAPrimeirasDaTarefa(linhas);\n  const rowsT = [], rowsR = [];\n  (linhas || []).forEach((row, ri)=>{ if(prim[ri]) rowsT.push(ri + 2); if(row[iR]) rowsR.push(ri + 2); });\n  const dv = [];\n  const add = (campo, rows, formula, aviso)=>{\n    const ci = BASE_IA_COLUNAS.findIndex(c=> c.resp && c.resp.campo === campo);\n    if(ci < 0 || !rows.length) return;\n    const msg = aviso ? "Nome fora da lista. Para outro nome, escreva Outro: seguido do nome."\n                      : "Escolha um valor da lista (aba LISTAS). Valor fora da lista é recusado na importação.";\n    dv.push(`<dataValidation type="list" errorStyle="${aviso ? "warning" : "stop"}" allowBlank="1" showInputMessage="1" showErrorMessage="1" errorTitle="Valor fora da lista" error="${escapeXml(msg)}" sqref="${baseIAFaixasSqref(colLetter(ci + 1), rows)}"><formula1>${escapeXml(formula)}</formula1></dataValidation>`);\n  };\n  add("nomeTarefa", rowsT, faixa("A", L.tarefa.length), true);\n  add("fe", rowsT, faixa("B", L.fe.length));\n  add("np", rowsT, faixa("C", L.np.length));\n  add("gpd", rowsR, faixa("D", L.gpd.length));\n  add("po", rowsR, faixa("F", L.po.length));\n  return dv.length ? `<dataValidations count="${dv.length}">${dv.join("")}</dataValidations>` : "";\n}\nfunction baseIAAbaListasXml(sst){\n  const L = baseIAListasValores();\n  const n = Math.max(L.tarefa.length, L.fe.length, L.np.length, L.gpd.length, L.po.length);\n  const cab = ["Nome da tarefa", "Frequência (FE)", "Nº de pessoas (NP)", "Grau do dano (GPD)", "O que o grau do dano significa", "Probabilidade (PO)", "O que a probabilidade significa"];\n  let dados = `<row r="1">` + cab.map((h, i)=> sst.cell(i + 1, 1, h, 1)).join("") + `</row>`;\n  for(let i = 0; i < n; i++){\n    const rn = i + 2;\n    let cel = "";\n    if(L.tarefa[i]) cel += sst.cell(1, rn, L.tarefa[i], 0);\n    if(L.fe[i])     cel += sst.cell(2, rn, L.fe[i], 0);\n    if(L.np[i])     cel += `<c r="C${rn}"><v>${Number(L.np[i])}</v></c>`;   // numero de verdade: a lista suspensa devolve numero\n    if(L.gpd[i])    cel += sst.cell(4, rn, L.gpd[i].v, 0) + sst.cell(5, rn, L.gpd[i].d, 0);\n    if(L.po[i])     cel += sst.cell(6, rn, L.po[i].v, 0) + sst.cell(7, rn, L.po[i].d, 0);\n    dados += `<row r="${rn}">${cel}</row>`;\n  }\n  const larg = [44, 20, 18, 32, 56, 22, 50];\n  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">\n<dimension ref="A1:G${n + 1}"/>\n<sheetViews><sheetView workbookViewId="0"/></sheetViews>\n<sheetFormatPr defaultRowHeight="15"/><cols>${larg.map((w, i)=> `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols>\n<sheetData>${dados}</sheetData>\n</worksheet>`;\n}\n/* ---------- fotos em miniatura ---------- */\nfunction baseIAFotosDoRisco(r){\n  return [r && r.foto].concat(r && Array.isArray(r.fotosOutras) ? r.fotosOutras : []).filter(v=> typeof v === "string" && !!v);\n}\n/* A referencia curta da camada de fotos e a identidade da imagem: duas linhas\n   com a mesma referencia usam a mesma imagem. Foto antiga gravada inline: tamanho + fim. */\nfunction baseIAChaveFoto(v){\n  if(!v) return "";\n  return ehFotoRefPersist(v) ? v : "d:" + v.length + ":" + v.slice(-48);\n}\nfunction baseIAMiniatura(dataUrl){\n  return new Promise(resolve=>{\n    const img = new Image();\n    img.onload = ()=>{\n      try{\n        const w0 = img.naturalWidth || 1, h0 = img.naturalHeight || 1;\n        const w = Math.min(420, w0), h = Math.max(1, Math.round(h0 * w / w0));\n        const c = document.createElement("canvas");\n        c.width = w; c.height = h;\n        const g = c.getContext("2d");\n        g.fillStyle = "#fff"; g.fillRect(0, 0, w, h);\n        g.drawImage(img, 0, 0, w, h);\n        resolve(c.toDataURL("image/jpeg", 0.55));\n      }catch(e){ resolve(null); }\n    };\n    img.onerror = ()=> resolve(null);\n    img.src = dataUrl;\n  });\n}\n/* Preenche as colunas de foto das linhas e devolve as miniaturas (fotos/...).\n   Carrega e libera as fotos uma area por vez, como as outras exportacoes. */\nasync function baseIAFotosDosGrupos(grupos){\n  const col = (h)=> BASE_IA_COLUNAS.findIndex(c=> c.h === h);\n  const iR = col("ID_Risco"), iM = col("ID_Maquina"), iF = col("Fotos do risco"), iE = col("Foto do equipamento"), iC = col("Foto compartilhada com");\n  const riscosNaPlanilha = new Set(), maqsNaPlanilha = new Set();\n  grupos.forEach(g=> g.linhas.forEach(row=>{ if(row[iR]) riscosNaPlanilha.add(row[iR]); if(row[iM]) maqsNaPlanilha.add(row[iM]); }));\n  const riscos = new Map(), maquinas = new Map();\n  grupos.forEach(g=> ((g.area && g.area.maquinas) || []).forEach(m=>{\n    if(maqsNaPlanilha.has(m.id)) maquinas.set(m.id, m);\n    (m.tarefas || []).forEach(t=> (t.riscos || []).forEach(r=>{ if(riscosNaPlanilha.has(r.id)) riscos.set(r.id, r); }));\n  }));\n  /* Lido ANTES de carregar as fotos, enquanto o valor ainda e a referencia. */\n  const refsRisco = new Map(), refMaq = new Map(), uso = new Map();\n  riscos.forEach(r=>{\n    const ks = baseIAFotosDoRisco(r).map(baseIAChaveFoto);\n    refsRisco.set(r.id, ks);\n    ks.forEach(k=>{ if(!uso.has(k)) uso.set(k, []); if(uso.get(k).indexOf(r.id) < 0) uso.get(k).push(r.id); });\n  });\n  maquinas.forEach(m=>{ if(m.fotoGeral) refMaq.set(m.id, baseIAChaveFoto(m.fotoGeral)); });\n  const files = [], feitos = new Set(), cache = new Map();\n  zerarFotosPerdidasExport();\n  const mini = async (v, chave)=>{\n    if(cache.has(chave)) return cache.get(chave);\n    const f = fotoExportavel(v);\n    const b = f ? await baseIAMiniatura(f) : null;\n    const bytes = b ? dataUrlToBytes(b) : null;\n    cache.set(chave, bytes);\n    return bytes;\n  };\n  for(const g of grupos){\n    const area = g.area;\n    if(!area) continue;\n    const linhasArea = [{ area:area }];\n    await garantirFotosDasLinhas(linhasArea);\n    await __comLiberacao(linhasArea, async ()=>{\n      for(const m of (area.maquinas || [])){\n        if(refMaq.has(m.id) && m.fotoGeral){\n          const nome = m.id + "_equip.jpg";\n          if(!feitos.has(nome)){\n            feitos.add(nome);\n            const b = await mini(m.fotoGeral, refMaq.get(m.id));\n            if(b) files.push({ name:"fotos/" + nome, data:b });\n          }\n        }\n        for(const t of (m.tarefas || [])) for(const r of (t.riscos || [])){\n          if(!riscos.has(r.id)) continue;\n          const fs = baseIAFotosDoRisco(r), ks = refsRisco.get(r.id) || [];\n          for(let i = 0; i < fs.length; i++){\n            const nome = r.id + "_" + (i + 1) + ".jpg";\n            if(feitos.has(nome)) continue;\n            feitos.add(nome);\n            const b = await mini(fs[i], ks[i] || nome);\n            if(b) files.push({ name:"fotos/" + nome, data:b });\n          }\n        }\n      }\n    });\n  }\n  const gerados = new Set(files.map(f=> f.name.slice(6)));\n  const lista = (nomes)=> nomes.map(n=> gerados.has(n) ? n : n + " (não disponível neste aparelho)").join(" | ");\n  grupos.forEach(g=> g.linhas.forEach(row=>{\n    const r = riscos.get(row[iR]), m = maquinas.get(row[iM]);\n    if(r){\n      const ks = refsRisco.get(r.id) || [];\n      row[iF] = ks.length ? lista(ks.map((_, i)=> r.id + "_" + (i + 1) + ".jpg")) : "sem foto";\n      const outros = [];\n      ks.forEach(k=> (uso.get(k) || []).forEach(id=>{ if(id !== r.id && outros.indexOf(id) < 0) outros.push(id); }));\n      row[iC] = outros.join(" | ");\n    }\n    if(m) row[iE] = refMaq.has(m.id) ? lista([m.id + "_equip.jpg"]) : "sem foto";\n  }));\n  return { files:files };\n}\n/* ---------- a volta: origem dos textos ---------- */\nfunction baseIAHashTexto(s){\n  let h = 5381;\n  const t = String(s == null ? "" : s);\n  for(let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0;\n  return (h >>> 0).toString(36);\n}\n/* Grava de onde veio a sugestao, junto com a marca do proprio texto: se a\n   sugestao for trocada depois (gerada de novo, outra importacao), a marca\n   deixa de valer sozinha, sem ninguem precisar apaga-la. */\nfunction laudoMarcarOrigem(item, campo, origem, texto){\n  const l = (campo === "escopo") ? getLaudoMaquina(item.maquina)\n          : (campo === "tarefa") ? getLaudoTarefa(item.tarefa)\n          : getLaudoRisco(item.risco);\n  if(!l) return;\n  l[campo + "Origem"] = origem;\n  l[campo + "OrigemEm"] = new Date().toISOString();\n  l[campo + "OrigemH"] = baseIAHashTexto(String(texto || "").trim());\n}\nfunction laudoOrigemPlanilha(item, campo){\n  const dono = (campo === "escopo") ? item.maquina : (campo === "tarefa") ? item.tarefa : item.risco;\n  const l = dono && dono.laudoIA;\n  if(!l || l[campo + "Origem"] !== "planilha") return null;\n  if(baseIAHashTexto(String(l[campo + "Sug"] || "").trim()) !== l[campo + "OrigemH"]) return null;\n  return { em: l[campo + "OrigemEm"] || "" };\n}\nfunction laudoOrigemPlanilhaHtml(item, campo, rid){\n  const o = laudoOrigemPlanilha(item, campo);\n  if(!o) return "";\n  const d = o.em ? new Date(o.em) : null;\n  const dia = (d && !isNaN(d.getTime())) ? d.toLocaleDateString("pt-BR") : "";\n  return `<div style="margin-top:8px;font-size:11.5px;color:var(--ink-dim)"><b>Sugestão veio da planilha da IA</b>${dia ? " em " + escapeHtml(dia) : ""} ${laudoAjudaBtn("origemPlanilha_" + campo, rid, "O que é Veio da planilha", "vertical-align:middle")}</div>${laudoAjudaCaixa("origemPlanilha_" + campo, rid, "origemPlanilha")}`;\n}\n/* ---------- pendencia e HRN na tela ---------- */\nfunction laudoPendPlanilhaNota(r){\n  const l = r && r.laudoIA;\n  if(!l || !l.pendPlanilha) return "";\n  const t = String(l.pendPlanilha);\n  return `<div class="laudo-pend-nota"><b>Pendência da planilha:</b> ${escapeHtml(t.length > 180 ? t.slice(0, 177) + "…" : t)}</div>`;\n}\nfunction laudoPendPlanilhaBox(item){\n  const l = item.risco.laudoIA;\n  if(!l || !l.pendPlanilha) return "";\n  const rid = item.risco.id;\n  return `<div class="card card-pad" style="background:#FFF3D6;border-color:#E9C46A">\n      <div style="display:flex;align-items:center;gap:6px;font-weight:800;font-size:13.5px;color:#8A5B00">${ic(\'warn\')} Pendência da planilha${laudoAjudaBtn("pendPlanilha", rid, "O que é a Pendência da planilha", "margin-left:auto")}</div>\n      <div style="font-size:13px;color:#5C3D00;margin-top:3px">${escapeHtml(l.pendPlanilha)}</div>\n      ${laudoAjudaCaixa("pendPlanilha", rid)}\n      <button class="btn btn-secondary btn-sm" style="margin-top:8px" onclick="App.laudoResolverPendPlanilha(\'${rid}\')">${ic(\'check\')} Marcar como resolvida</button>\n    </div>`;\n}\nfunction laudoHrnNotasHtml(item){\n  const r = item.risco, l = r.laudoIA || {};\n  const partes = [];\n  if(baseIAHrnDecidido(r)) partes.push("<b>Probabilidade e Grau do dano decididos por você</b> — a planilha da IA não altera.");\n  if(baseIAHrnDecidido(item.tarefa)) partes.push("<b>Frequência e Nº de pessoas da tarefa decididos por você</b> — a planilha da IA não altera.");\n  if(l.hrnOrigemPlanilha) partes.push("<b>Origem do HRN (planilha da IA):</b> " + escapeHtml(l.hrnOrigemPlanilha));\n  if(!partes.length) return "";\n  return `<div class="field-hint" style="margin-top:8px">${partes.join("<br>")} ${laudoAjudaBtn("hrnDecidido", r.id, "Sobre o HRN e a planilha", "vertical-align:middle")}</div>${laudoAjudaCaixa("hrnDecidido", r.id)}`;\n}\n/* Edicao a mao de FE/NP (tarefa) ou GPD/PO (risco) num item que ja existia:\n   a partir dai a planilha da IA nao mexe mais nesses valores. Item novo e o\n   levantamento de campo, nao decisao sobre o HRN. GPD preenchido sozinho\n   pela sugestao do montador (campo vazio antes) tambem nao conta. */\nfunction marcarHrnDecididoNaEdicao(tipo, lista, ent){\n  if(!ent || !Array.isArray(lista)) return;\n  const antes = lista.find(x=> x && x.id === ent.id);\n  if(!antes) return;\n  let mudou = false;\n  if(tipo === "tarefaS"){\n    mudou = valOuOutro(antes.frequencia, antes.frequenciaOutro) !== valOuOutro(ent.frequencia, ent.frequenciaOutro)\n         || valOuOutro(antes.numPessoas, antes.numPessoasOutro) !== valOuOutro(ent.numPessoas, ent.numPessoasOutro);\n  } else if(tipo === "riscoS"){\n    const gA = gpdCanonico(antes.gpd), gN = gpdCanonico(ent.gpd);\n    const gpdAuto = !gA && !!gN && gN === sugerirGPDPorSelecao(ent);\n    mudou = String(antes.po || "").trim() !== String(ent.po || "").trim() || (gA !== gN && !gpdAuto);\n  }\n  if(mudou) ent.hrnDecididoEm = new Date().toISOString();\n}\n/* ---------- a volta: HRN, nome da tarefa e pendencia ---------- */\nfunction baseIAValorLista(v, lista){\n  const n = baseIANormalizarCabecalho(v);\n  return n ? (lista.find(x=> baseIANormalizarCabecalho(x) === n) || "") : "";\n}\nfunction baseIAValorNomeTarefa(v){\n  const s = String(v || "").trim();\n  const m = /^outro\\s*:\\s*(.+)$/i.exec(s);\n  const nome = m ? m[1].trim() : s;\n  if(!nome) return null;\n  const t = baseIAValorLista(nome, TAREFAS);\n  if(t) return { rot:t, tarefa:t, outro:"" };\n  const e = baseIAValorLista(nome, BASE_IA_TAREFAS_EXTRAS);\n  if(e) return { rot:e, tarefa:OUTRO, outro:e };\n  return m ? { rot:nome, tarefa:OUTRO, outro:nome } : null;\n}\nfunction baseIAValorNP(v){\n  const n = Number(String(v || "").replace(",", ".").trim());\n  return (Number.isInteger(n) && n >= 1 && n <= 10) ? String(n) : "";\n}\nfunction baseIAValorGPD(v){\n  const c = gpdCanonico(baseIAValorLista(v, HRN_GPD_TABELA.map(x=> x.classificacao).concat(Object.keys(GPD_RENOMEADOS))));\n  return c || "";\n}\n/* Le as colunas de resposta do HRN de uma aba. Null quando a aba nao e nossa. */\nfunction baseIAHrnDaAba(linhas){\n  let cab = null;\n  for(const l of (linhas || [])){\n    for(const letra in l.cells){\n      const n = baseIANormalizarCabecalho(l.cells[letra]);\n      if(n === "id_risco" || n === "id_maquina"){ cab = l; break; }\n    }\n    if(cab) break;\n  }\n  if(!cab) return null;\n  const mapa = {};\n  for(const letra in cab.cells){\n    const n = baseIANormalizarCabecalho(cab.cells[letra]);\n    if(n && mapa[n] === undefined) mapa[n] = letra;\n  }\n  const col = (h)=> mapa[baseIANormalizarCabecalho(h)] || null;\n  const porCampo = (campo)=>{ const c = BASE_IA_COLUNAS.find(x=> x.resp && x.resp.campo === campo); return c ? col(c.h) : null; };\n  const C = { risco:col("ID_Risco"), tarefa:col("ID_Tarefa"), maquina:col("ID_Maquina"), num:col("Nº no app (E.T.R)"),\n              nomeTarefa:porCampo("nomeTarefa"), fe:porCampo("fe"), np:porCampo("np"), gpd:porCampo("gpd"), po:porCampo("po"),\n              origem:porCampo("origemHrn"), pend:porCampo("pendencia") };\n  const respLetras = BASE_IA_COLUNAS.filter(c=> c.resp).map(c=> col(c.h)).filter(Boolean);\n  const out = { linhas:[] };\n  const primT = new Set();\n  (linhas || []).forEach(l=>{\n    if(l.n <= cab.n) return;\n    const get = (letra)=> letra ? String(l.cells[letra] || "").trim() : "";\n    const ids = { risco:get(C.risco), tarefa:get(C.tarefa), maquina:get(C.maquina) };\n    if(!ids.risco && !ids.tarefa && !ids.maquina) return;\n    const primeira = !!ids.tarefa && !primT.has(ids.tarefa);\n    if(ids.tarefa) primT.add(ids.tarefa);\n    out.linhas.push({ n:l.n, ids:ids, num:get(C.num), primeira:primeira,\n      nomeTarefa:get(C.nomeTarefa), fe:get(C.fe), np:get(C.np), gpd:get(C.gpd), po:get(C.po),\n      origem:get(C.origem), pend:get(C.pend), respondeu: respLetras.some(x=> !!get(x)) });\n  });\n  return out;\n}\n/* Grava nome da tarefa, FE, NP, GPD e PO, a origem do HRN e a pendencia.\n   Em simulacao nao faz nada (a pergunta de antes da importacao e so sobre\n   textos ja aplicados). */\nfunction importarHrnDaPlanilha(abas, opts){\n  const res = { riscos:[], tarefas:[], nomes:[], recusadas:[], ignoradas:0, decididos:0, pendencias:0, pendSemRisco:[], naoAchados:0, arquivados:0, gravou:false };\n  if(opts && opts.simular) return res;\n  const tarefasIdx = new Map(), riscosIdx = new Map();\n  (STATE.projetosSimples || []).forEach(proj=> (proj.areas || []).forEach(area=> (area.maquinas || []).forEach(maquina=> (maquina.tarefas || []).forEach(tarefa=>{\n    tarefasIdx.set(tarefa.id, { proj:proj, area:area, maquina:maquina, tarefa:tarefa });\n    (tarefa.riscos || []).forEach(risco=> riscosIdx.set(risco.id, { proj:proj, area:area, maquina:maquina, tarefa:tarefa, risco:risco }));\n  }))));\n  const antes = new Map();   // riscoId -> { hrn, motivos[] }\n  const guarda = (it, motivo)=>{\n    if(!antes.has(it.risco.id)) antes.set(it.risco.id, { it:it, hrn:hrnDoItem({ tarefa:it.tarefa, risco:it.risco }).hrn, motivos:[] });\n    if(motivo) antes.get(it.risco.id).motivos.push(motivo);\n  };\n  const recusa = (L, coluna, valor)=> res.recusadas.push({ linha:L.n, num:L.num, coluna:coluna, valor:valor });\n  const agora = new Date().toISOString();\n  (abas || []).forEach(a=>{\n    if(!a) return;\n    a.linhas.forEach(L=>{\n      /* tarefa: so a primeira linha dela */\n      const temTarefa = !!(L.nomeTarefa || L.fe || L.np);\n      const ti = L.ids.tarefa ? tarefasIdx.get(L.ids.tarefa) : null;\n      if(temTarefa && !L.primeira){ res.ignoradas++; }\n      else if(temTarefa && !ti){ res.naoAchados++; }\n      else if(temTarefa && projetoArquivado(ti.proj.id)){ res.arquivados++; }\n      else if(temTarefa){\n        const t = ti.tarefa, numT = numeroDaTarefa(ti);\n        let tocou = false;\n        if(L.nomeTarefa){\n          const nv = baseIAValorNomeTarefa(L.nomeTarefa);\n          if(!nv) recusa(L, "Nome da tarefa", L.nomeTarefa);\n          else{\n            const atual = valOuOutro(t.tarefa, t.tarefaOutro);\n            if(baseIANormalizarCabecalho(atual) !== baseIANormalizarCabecalho(nv.rot)){\n              res.nomes.push({ num:numT, de:atual, para:nv.rot });\n              t.tarefa = nv.tarefa; t.tarefaOutro = nv.outro; tocou = true;\n            }\n          }\n        }\n        if(L.fe || L.np){\n          if(baseIAHrnDecidido(t)) res.decididos++;\n          else{\n            const mud = [];\n            const riscosDaTarefa = (t.riscos || []).map(r=> riscosIdx.get(r.id)).filter(Boolean);\n            if(L.fe){\n              const fe = baseIAValorLista(L.fe, FREQUENCIA_TAREFA);\n              const atual = valOuOutro(t.frequencia, t.frequenciaOutro);\n              if(!fe) recusa(L, "Frequência (FE)", L.fe);\n              else if(fe !== atual){ riscosDaTarefa.forEach(it=> guarda(it, "FE")); mud.push("FE " + (atual || "vazio") + " → " + fe); t.frequencia = fe; t.frequenciaOutro = ""; }\n            }\n            if(L.np){\n              const np = baseIAValorNP(L.np);\n              const atual = valOuOutro(t.numPessoas, t.numPessoasOutro);\n              if(!np) recusa(L, "Nº de pessoas (NP)", L.np);\n              else if(np !== String(atual).trim()){ riscosDaTarefa.forEach(it=> guarda(it, "NP")); mud.push("NP " + (atual || "vazio") + " → " + np); t.numPessoas = np; t.numPessoasOutro = ""; }\n            }\n            if(mud.length){ res.tarefas.push({ num:numT, nome:valOuOutro(t.tarefa, t.tarefaOutro), mud:mud }); tocou = true; }\n          }\n        }\n        if(tocou){ t.atualizadoEm = agoraSync(); res.gravou = true; }\n      }\n      /* risco: GPD, PO, origem e pendencia */\n      if(!L.ids.risco){\n        if(L.pend) res.pendSemRisco.push({ linha:L.n, num:L.num, texto:L.pend });\n        return;\n      }\n      const ri = riscosIdx.get(L.ids.risco);\n      if(!ri){ if(L.gpd || L.po || L.pend) res.naoAchados++; return; }\n      if(projetoArquivado(ri.proj.id)){ if(L.gpd || L.po || L.pend) res.arquivados++; return; }\n      const r = ri.risco;\n      let tocouR = false;\n      if(L.gpd || L.po){\n        if(baseIAHrnDecidido(r)) res.decididos++;\n        else{\n          if(L.gpd){\n            const g = baseIAValorGPD(L.gpd);\n            if(!g) recusa(L, "Grau do dano (GPD)", L.gpd);\n            else if(g !== gpdCanonico(r.gpd)){ guarda(ri, "GPD " + (gpdCanonico(r.gpd) || "estimado") + " → " + g); r.gpd = g; tocouR = true; }\n          }\n          if(L.po){\n            const p = baseIAValorLista(L.po, HRN_PO_TABELA.map(x=> x.classificacao));\n            if(!p) recusa(L, "Probabilidade (PO)", L.po);\n            else if(p !== String(r.po || "").trim()){ guarda(ri, "PO " + (r.po || "estimado") + " → " + p); r.po = p; tocouR = true; }\n          }\n        }\n      }\n      if(L.respondeu){\n        const lr = getLaudoRisco(r);\n        if(L.pend !== String(lr.pendPlanilha || "")){ lr.pendPlanilha = L.pend; lr.pendPlanilhaEm = L.pend ? agora : ""; tocouR = true; }\n        if(L.origem && L.origem !== lr.hrnOrigemPlanilha){ lr.hrnOrigemPlanilha = L.origem; tocouR = true; }\n      }\n      if(L.pend) res.pendencias++;\n      if(tocouR){ r.atualizadoEm = agoraSync(); res.gravou = true; }\n    });\n  });\n  antes.forEach(a=>{\n    const depois = hrnDoItem({ tarefa:a.it.tarefa, risco:a.it.risco }).hrn;\n    res.riscos.push({ num:numeroDoRisco(a.it), nome:nomeRiscoNaTela(a.it.risco), de:a.hrn, para:depois, motivos:a.motivos });\n  });\n  if(res.gravou) marcarAlterado();\n  return res;\n}\nfunction baseIAMensagemHrn(h){\n  if(!h) return "";\n  const p = [];\n  if(h.riscos.length)       p.push(h.riscos.length + " risco(s) com HRN recalculado");\n  if(h.tarefas.length)      p.push(h.tarefas.length + " tarefa(s) com FE ou NP novos");\n  if(h.nomes.length)        p.push(h.nomes.length + " nome(s) de tarefa trocado(s)");\n  if(h.recusadas.length)    p.push(h.recusadas.length + " célula(s) recusada(s) por valor fora da lista");\n  if(h.ignoradas)           p.push(h.ignoradas + " linha(s) com nome, FE ou NP fora da primeira linha da tarefa (ignorados)");\n  if(h.decididos)           p.push(h.decididos + " valor(es) de HRN decididos por você mantidos");\n  if(h.pendencias)          p.push(h.pendencias + " pendência(s) anotada(s) nos cartões");\n  if(h.pendSemRisco.length) p.push(h.pendSemRisco.length + " pendência(s) em linha sem risco (no relatório)");\n  return p.length ? " HRN e tarefas: " + p.join("; ") + "." : "";\n}\nconst BASE_IA_ROT_CAMPO = { escopo:"Escopo", tarefa:"Descrição da tarefa", nome:"Nome do risco", risco:"Descrição do risco", existente:"Mitigação existente", solucao:"Solução" };\nfunction baseIARelatorioHtml(r, h){\n  const li = (t)=> `<li>${t}</li>`;\n  const sec = (tit, itens)=> itens.length ? `<div style="margin-top:8px"><b>${escapeHtml(tit)}</b><ul style="margin:4px 0 0 18px;padding:0">${itens.join("")}</ul></div>` : "";\n  const n = (x)=> x ? escapeHtml(x) + " " : "";\n  const textos = Object.keys((r && r.porCampo) || {}).map(c=> li(escapeHtml((BASE_IA_ROT_CAMPO[c] || c) + ": " + r.porCampo[c])));\n  const hrn = (h ? h.riscos : []).map(x=> li(n(x.num) + escapeHtml(x.nome || "") + " — HRN " + escapeHtml(hrnNumeroBR(x.de)) + " → " + escapeHtml(hrnNumeroBR(x.para)) + (x.motivos.length ? " (" + escapeHtml(x.motivos.join("; ")) + ")" : "")));\n  const tar = (h ? h.tarefas : []).map(x=> li(n(x.num) + escapeHtml(x.nome || "") + " — " + escapeHtml(x.mud.join("; "))));\n  const nomes = (h ? h.nomes : []).map(x=> li(n(x.num) + escapeHtml((x.de || "vazio") + " → " + x.para)));\n  const rec = (h ? h.recusadas : []).map(x=> li("Linha " + x.linha + (x.num ? " (" + escapeHtml(x.num) + ")" : "") + ", " + escapeHtml(x.coluna) + ": “" + escapeHtml(x.valor) + "”"));\n  const pend = (h ? h.pendSemRisco : []).map(x=> li("Linha " + x.linha + (x.num ? " (" + escapeHtml(x.num) + ")" : "") + ": " + escapeHtml(x.texto)));\n  const corpo = sec("Textos importados, por campo", textos) + sec("Mudanças de HRN (risco: antes → depois)", hrn)\n    + sec("Tarefas com Frequência ou Nº de pessoas novos", tar) + sec("Nomes de tarefa trocados", nomes)\n    + sec("Células recusadas (valor fora da lista)", rec) + sec("Pendências em linha sem risco", pend)\n    + ((h && h.ignoradas) ? `<div style="margin-top:8px">${h.ignoradas} linha(s) traziam nome da tarefa, FE ou NP fora da primeira linha da tarefa: ignorados, como manda a planilha.</div>` : "");\n  return corpo ? `<details class="ia-explica" style="margin-top:8px" open><summary style="cursor:pointer;font-weight:700">Relatório da importação</summary>${corpo}</details>` : "";\n}\n/* A volta. So traduz e entrega — quem grava e importarTextosLaudo. */', 1), ('async function importarPlanilhaIADeVerdade(file){\n  try{\n    const r = await importarPlanilhaRespostasIA(file);', 'async function importarPlanilhaIADeVerdade(file){\n  try{\n    /* 15/12/2026: a planilha agora tambem grava HRN e nome da tarefa — antes\n       dela, um ponto de restauracao (falha aqui nao impede a importacao). */\n    try{ await salvarPontoDeRestauracao("Antes de importar a planilha da IA"); }catch(e){}\n    const r = await importarPlanilhaRespostasIA(file);', 1), ('      const trouxeAlgo = r.aplicados > 0 || r.reavaliados > 0 || r.atualizados > 0;\n      toast(trouxeAlgo ? "Textos importados — revise na aba Revisão" : "Nada a importar: os campos já têm texto ou decisão");\n      if(trouxeAlgo) await dbSet(STATE);', '      const trouxeAlgo = r.aplicados > 0 || r.reavaliados > 0 || r.atualizados > 0;\n      const trouxeHrn = !!(r.hrn && r.hrn.gravou);\n      toast((trouxeAlgo || trouxeHrn) ? "Planilha importada — veja o relatório na aba IA" : "Nada a importar: os campos já têm texto ou decisão");\n      if(trouxeAlgo || trouxeHrn) await dbSet(STATE);', 1), ('<input type="file" id="filePlanilhaIA" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden>', '<input type="file" id="filePlanilhaIA" accept=".xlsx,.zip,application/zip,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden>', 1), ('      <button class="btn btn-primary" onclick="App.exportarBaseIA()">${ic(\'download\')} Exportar base para a IA (.xlsx)</button>', '      <button class="btn btn-primary" onclick="App.exportarBaseIA()">${ic(\'download\')} Exportar base para a IA (.zip com fotos)</button>', 1), ("${ic('upload')} Importar planilha respondida (.xlsx)</button>", "${ic('upload')} Importar planilha respondida (.xlsx ou .zip)</button>", 1), ("    ${statusImp(__ultimoImportePlanilhaIA)}\n    ${como('textos')}", '    ${statusImp(__ultimoImportePlanilhaIA)}${(__ultimoImportePlanilhaIA && __ultimoImportePlanilhaIA.relatorioHtml) || ""}\n    ${como(\'textos\')}', 1), ('      <p>Peça para a IA responder <b>por família de equipamento</b>', '      <p><b>HRN e tarefa pela planilha.</b> A planilha também traz respostas de Nome da tarefa, Frequência, Nº de pessoas, Grau do dano e Probabilidade, com lista de valores (aba LISTAS). Na volta, o app aplica esses valores direto — nome, Frequência e Nº de pessoas só da primeira linha de cada tarefa —, recalcula o HRN e mostra no relatório o que mudou. Valor fora da lista é recusado e listado. HRN que você mudou à mão (“decidido por você”) não é alterado. A Pendência da IA vira uma nota no cartão da Revisão. Antes de importar, o app salva um ponto de restauração.</p>\n      <p>A exportação sai num .zip: a planilha e a pasta <i>fotos</i>, com miniaturas nomeadas pelo ID da linha. A planilha também mostra o texto que já está no app de cada campo (colunas “No app”), com a situação dele.</p>\n      <p>Peça para a IA responder <b>por família de equipamento</b>', 1), ('            ${riscoForaDoLaudo(it.risco)? `<span class="laudo-fora-tag">Fora do laudo</span>` : ""}\n          </div>', '            ${riscoForaDoLaudo(it.risco)? `<span class="laudo-fora-tag">Fora do laudo</span>` : ""}\n          </div>\n          ${laudoPendPlanilhaNota(it.risco)}', 1), ('  ${lm.duvEquip? `<div class="card card-pad" style="background:#FFF3D6;border-color:#E9C46A">', '  ${laudoPendPlanilhaBox(item)}\n  ${lm.duvEquip? `<div class="card card-pad" style="background:#FFF3D6;border-color:#E9C46A">', 1), ('    ${campo==="solucao" ? laudoBlocoMedidaHtml(item) : ""}', '    ${laudoOrigemPlanilhaHtml(item, campo, rid)}\n    ${campo==="solucao" ? laudoBlocoMedidaHtml(item) : ""}', 1), ('    <div style="font-size:12px;color:var(--ink-dim);margin-top:8px">${escapeHtml(acaoHRN(h.nivel))}</div>', '    ${laudoHrnNotasHtml(item)}\n    <div style="font-size:12px;color:var(--ink-dim);margin-top:8px">${escapeHtml(acaoHRN(h.nivel))}</div>', 1), ('`,\n  };\n  return A[tipo] || "";\n}', '`,\n    origemPlanilha: `<div class="rep-ajuda-tit">Veio da planilha da IA</div>\n      <p>A sugestão deste campo entrou pela planilha “base para a IA” (aba IA → Importar planilha respondida), na data indicada. Ela continua aguardando sua decisão até você aplicar, editar ou recusar.</p>\n      <p>Se a sugestão for trocada depois (gerada de novo ou importada de outro jeito), esta marca some sozinha.</p>\n      ${ex("Ex.: “Sugestão veio da planilha da IA em 15/12/2026” — é o texto que a IA escreveu na planilha importada nesse dia.")}`,\n    pendPlanilha: `<div class="rep-ajuda-tit">Pendência da planilha</div>\n      <p>O que a IA não conseguiu decidir ao preencher a planilha: dado de campo contraditório, foto que contradiz o campo ou citação de norma que não se confirmou. A importação não para por causa dela.</p>\n      <p>Confira o ponto indicado, ajuste o texto ou o cadastro se precisar e toque em <b>Marcar como resolvida</b>. Importar de novo a mesma linha também troca ou limpa a pendência.</p>\n      ${ex("Ex.: “A foto mostra proteção fixa, mas o campo diz que não há proteção” — confira a foto e corrija a Mitigação existente.")}`,\n    hrnDecidido: `<div class="rep-ajuda-tit">HRN e planilha da IA</div>\n      <p><b>Decidido por você</b> — você mudou a Probabilidade ou o Grau do dano aqui, ou a Frequência ou o Nº de pessoas na tarefa. A partir daí a planilha da IA não altera esses valores, só os lê.</p>\n      <p><b>Origem do HRN</b> — a frase que a IA escreveu na planilha dizendo de onde veio cada valor.</p>\n      ${ex("Ex.: “GPD pela fratura de dedos descrita em campo; PO pela abertura no corredor” — confira se combina com a descrição do risco.")}`,\n  };\n  return A[tipo] || "";\n}', 1), ('    item.risco[chave] = valor || "";\n    item.risco.atualizadoEm = agoraSync();\n    marcarAlterado(); render();\n    toast(valor? "HRN atualizado" : "Voltou para a estimativa automática");\n  },', '    item.risco[chave] = valor || "";\n    /* 15/12/2026: decisao do engenheiro — a planilha da IA nao altera mais.\n       Voltar as duas para a estimativa tira a marca. */\n    item.risco.hrnDecididoEm = valor ? new Date().toISOString() : ((item.risco.po || item.risco.gpd) ? (item.risco.hrnDecididoEm || "") : "");\n    item.risco.atualizadoEm = agoraSync();\n    marcarAlterado(); render();\n    toast(valor? "HRN atualizado" : "Voltou para a estimativa automática");\n  },\n  laudoResolverPendPlanilha(rid){\n    const item = laudoItemPorId(rid); if(!item) return;\n    const l = getLaudoRisco(item.risco);\n    l.pendPlanilha = ""; l.pendPlanilhaEm = "";\n    item.risco.atualizadoEm = agoraSync();\n    marcarAlterado(); render();\n    toast("Pendência marcada como resolvida");\n  },', 1), ('    const semMudanca = listaAlvo && conteudoIgualAoSalvo(listaAlvo, ent);\n    if(!semMudanca) ent.atualizadoEm = agoraSync();', '    const semMudanca = listaAlvo && conteudoIgualAoSalvo(listaAlvo, ent);\n    if(!semMudanca) marcarHrnDecididoNaEdicao(tipo, listaAlvo, ent);   // 15/12/2026: FE/NP/GPD/PO mudados a mao\n    if(!semMudanca) ent.atualizadoEm = agoraSync();', 1), ('.laudo-outra-tag{display:inline-block;margin-top:8px;font-size:10.5px;font-weight:800;color:#fff;background:#C62828;border-radius:999px;padding:2px 9px;letter-spacing:.02em;}\n', '.laudo-outra-tag{display:inline-block;margin-top:8px;font-size:10.5px;font-weight:800;color:#fff;background:#C62828;border-radius:999px;padding:2px 9px;letter-spacing:.02em;}\n.laudo-pend-nota{margin-top:8px;font-size:12px;line-height:1.35;color:#5C3D00;background:#FFF3D6;border:1px solid #E9C46A;border-radius:8px;padding:6px 9px;text-align:left;}\n', 1)]):
        s = s.replace(_n, _o)
    return s

def _desfaz250(s):
    # 13/12/2026: CSS do quadro da busca por numero (Revisao)
    for _o, _n, _c in [('.laudo-card{margin-bottom:8px;position:relative;}\n', '.laudo-card{margin-bottom:8px;position:relative;}\n.laudo-busca-fora{background:#FDECEA;border:1px solid #EF9A9A;border-left:5px solid #C62828;border-radius:12px;padding:10px 12px 12px;margin:0 0 12px;}\n.laudo-busca-fora-tit{display:flex;align-items:center;gap:8px;font-weight:800;font-size:14px;color:#B71C1C;line-height:1.3;}\n.laudo-busca-fora-tit svg{width:18px;height:18px;flex-shrink:0;}\n.laudo-busca-fora .laudo-lista{margin-top:10px;}\n.laudo-card.laudo-card-outra{background:#FFF8F7;border:1.5px dashed #E57373;}\n.laudo-outra-tag{display:inline-block;margin-top:8px;font-size:10.5px;font-weight:800;color:#fff;background:#C62828;border-radius:999px;padding:2px 9px;letter-spacing:.02em;}\n', 1)]:
        s = s.replace(_n, _o)
    return s

def _desfaz241(s):
    for _o, _n, _c in [('.rep-vazio{font-size:12.5px;color:var(--ink-dim);padding:6px 2px;}\n', '.rep-vazio{font-size:12.5px;color:var(--ink-dim);padding:6px 2px;}\n.rep-item .rep-ths{display:flex;gap:4px;flex-shrink:0;}\n.rep-th{width:46px;height:46px;border-radius:6px;overflow:hidden;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;color:var(--ink-faint);position:relative;flex-shrink:0;}\n.rep-th img{width:100%;height:100%;object-fit:cover;display:block;}\n.rep-th svg{width:15px;height:15px;}\n.rep-th em{position:absolute;left:0;right:0;bottom:0;font-size:8px;font-style:normal;font-weight:800;text-align:center;background:rgba(30,33,72,.6);color:#fff;line-height:1.5;}\n.rep-areas{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;color:var(--ink-dim);margin:0 2px 8px;}\n.rep-areas button{font-size:12px;font-weight:800;color:var(--accent);background:none;border:none;padding:2px 0;}\n', 1), ('let __laudoReplicaVerTodos = false;\n', 'let __laudoReplicaVerTodos = false;\n/* 11/12/2026: a lista começa só com a área do item (as outras ficam atrás de\n   "Mostrar outras áreas") e o texto do filtro sobrevive a redesenhar a folha. */\nlet __laudoReplicaTodasAreas = false;\nlet __laudoReplicaQ = "";\n', 1), ('function laudoSheetReplicarHtml(item, campo){', '/* Miniaturas do equipamento e do risco em cada linha do "Aplicar em vários"\n   (11/12/2026). Só imagem: não abrem nada (a folha ocupa a única camada de\n   sobreposição, e o toque na linha marca o item). No escopo e na tarefa, só o\n   equipamento — a foto de um risco não diz nada sobre eles. */\nfunction laudoReplicaMiniaturasHtml(linha, nivel){\n  const m = (linha && linha.maquina) || {}, r = (linha && linha.risco) || {};\n  const quadro = (foto, rot)=> foto\n    ? `<span class="rep-th"><img data-mini data-imgref="${imgReg(foto)}" alt=""><em>${rot}</em></span>`\n    : `<span class="rep-th" title="Sem foto">${ic(\'camera\')}<em>${rot}</em></span>`;\n  const fEquip = laudoFotoValida(m.fotoGeral) || laudoFotoValida(m.fotoPlaqueta) || laudoFotoValida((m.fotosOutras||[])[0]);\n  if(nivel !== "risco") return `<span class="rep-ths">${quadro(fEquip, "EQUIP.")}</span>`;\n  const fRisco = (laudoFotosDoRiscoNoLaudo(r, m) || [])[0];\n  return `<span class="rep-ths">${quadro(fEquip, "EQUIP.")}${quadro(fRisco, "RISCO")}</span>`;\n}\nfunction laudoSheetReplicarHtml(item, campo){', 1), ('  const alvos = laudoAlvosReplicar(item, campo);\n  const cls = laudoClassificarReplica(item, campo, alvos);\n  const rotN = LAUDO_NIVEL_ROTULO[nivel];\n  const linha = (a)=>`<label class="rep-item" data-busca="${escapeHtml((a.titulo+" "+a.caminho+" "+a.atual).toLowerCase())}">\n      <input type="checkbox" value="${escapeHtml(a.chave)}" data-rid="${escapeHtml(a.rid)}" ${__laudoReplicaSel.has(a.chave)?"checked":""} onchange="App.laudoMarcarReplica(this)">\n      <span class="rep-txt">', '  const todosAlvos = laudoAlvosReplicar(item, campo);\n  const areaId = ((item && item.area) || {}).id;\n  const daArea = todosAlvos.filter(a=> (((a.linha || {}).area) || {}).id === areaId);\n  const nOutras = todosAlvos.length - daArea.length;\n  const alvos = __laudoReplicaTodasAreas ? todosAlvos : daArea;\n  const cls = laudoClassificarReplica(item, campo, alvos);\n  const rotN = LAUDO_NIVEL_ROTULO[nivel];\n  /* Nos "demais" de todas as áreas (centenas de linhas) não há miniatura: ler\n     tantas fotos do banco deixaria a folha pesada. */\n  const comFotos = new Set(cls.exatos.concat(cls.parecidos).concat(__laudoReplicaTodasAreas ? [] : cls.demais));\n  const linha = (a)=>`<label class="rep-item" data-busca="${escapeHtml((a.titulo+" "+a.caminho+" "+a.atual).toLowerCase())}">\n      <input type="checkbox" value="${escapeHtml(a.chave)}" data-rid="${escapeHtml(a.rid)}" ${__laudoReplicaSel.has(a.chave)?"checked":""} onchange="App.laudoMarcarReplica(this)">\n      ${comFotos.has(a) ? laudoReplicaMiniaturasHtml(a.linha, nivel) : ""}\n      <span class="rep-txt">', 1), ('  const secao = (id, titulo, dica, lista, todos)=> !lista.length ? "" : `<div class="rep-secao"><span class="rep-secao-tit">${titulo} (${lista.length})</span>${todos ? `<button type="button" class="rep-todos" onclick="App.laudoMarcarGrupoReplica(event, \'${id}\')">Marcar todos</button>` : ""}</div>\n      ${dica ? `<div class="rep-secao-dica">${dica}</div>` : ""}\n      <div data-grupo="${id}">${blocoGrupos(lista, id)}</div>`;', '  const secao = (id, titulo, dica, lista, todos)=> !lista.length ? "" : `<div class="rep-secao-caixa"><div class="rep-secao"><span class="rep-secao-tit">${titulo} (${lista.length})</span>${todos ? `<button type="button" class="rep-todos" onclick="App.laudoMarcarGrupoReplica(event, \'${id}\')">Marcar todos</button>` : ""}</div>\n      ${dica ? `<div class="rep-secao-dica">${dica}</div>` : ""}\n      <div data-grupo="${id}">${blocoGrupos(lista, id)}</div></div>`;', 1), ('        <div class="field" style="margin:0;flex:1;min-width:0"><input type="text" placeholder="Filtrar…" oninput="App.laudoFiltrarReplica(this.value)"></div>', '        <div class="field" style="margin:0;flex:1;min-width:0"><input type="text" placeholder="Filtrar…" value="${escapeHtml(__laudoReplicaQ)}" oninput="App.laudoFiltrarReplica(this.value)"></div>', 1), ('      <div id="laudoReplicaLista" class="sheet-rolagem">\n        ${alvos.length? corpo : `<p style="font-size:13px;color:var(--ink-dim);padding:8px 2px">Não há outra ${LAUDO_NIVEL_ROTULO[nivel]} no aparelho para receber este texto.</p>`}\n      </div>', '      ${nOutras ? `<div class="rep-areas">${__laudoReplicaTodasAreas\n          ? `Mostrando todas as áreas. <button type="button" onclick="App.laudoReplicaAreas(\'${item.risco.id}\',\'${campo}\', false)">Só a área ${escapeHtml(((item.area||{}).nome)||"deste item")}</button>`\n          : `Só a área <b>${escapeHtml(((item.area||{}).nome)||"deste item")}</b>. <button type="button" onclick="App.laudoReplicaAreas(\'${item.risco.id}\',\'${campo}\', true)">Mostrar outras áreas (${nOutras})</button>`}</div>` : ""}\n      <div id="laudoReplicaLista" class="sheet-rolagem">\n        ${alvos.length? corpo : `<p style="font-size:13px;color:var(--ink-dim);padding:8px 2px">${nOutras && !__laudoReplicaTodasAreas ? `Nada nesta área para receber este texto — toque em Mostrar outras áreas.` : `Não há outra ${LAUDO_NIVEL_ROTULO[nivel]} no aparelho para receber este texto.`}</p>`}\n        <p id="laudoReplicaNada" class="rep-vazio" style="display:none">Nada encontrado com esse filtro${nOutras && !__laudoReplicaTodasAreas ? " nesta área — toque em Mostrar outras áreas" : ""}.</p>\n      </div>', 1), ('    __laudoReplicaVerTodos = false;\n    __laudoReplicaSel = new Set();\n    abrirOverlay(laudoSheetReplicarHtml(item, campo));\n  },', '    __laudoReplicaVerTodos = false;\n    __laudoReplicaTodasAreas = false;\n    __laudoReplicaQ = "";\n    __laudoReplicaSel = new Set();\n    abrirOverlay(laudoSheetReplicarHtml(item, campo));\n  },', 1), ('    const cx = document.querySelectorAll(`#laudoReplicaLista [data-grupo="${indice}"] input[type=checkbox]`);', '    /* Só o que está à vista: com o filtro digitado, "Marcar todos" não pode\n       marcar escondido o que o filtro tirou da tela (11/12/2026). */\n    const cx = Array.prototype.filter.call(document.querySelectorAll(`#laudoReplicaLista [data-grupo="${indice}"] input[type=checkbox]`),\n      c=>{ const it = c.closest(".rep-item"); return !it || it.style.display !== "none"; });', 1), ('    /* Quem digita está procurando: o filtro alcança também os demais. */\n    const demais = document.getElementById("laudoReplicaDemais");\n    if(demais) demais.style.display = (t || __laudoReplicaVerTodos) ? "" : "none";\n  },', '    /* Quem digita está procurando: o filtro alcança também os demais. */\n    const demais = document.getElementById("laudoReplicaDemais");\n    if(demais) demais.style.display = (t || __laudoReplicaVerTodos) ? "" : "none";\n    /* 11/12/2026: grupo e seção sem nenhuma linha à vista somem junto — antes\n       ficavam os cabeçalhos vazios ocupando a tela. */\n    __laudoReplicaQ = String(q || "");\n    const visivel = (raiz)=> Array.prototype.some.call(raiz.querySelectorAll(".rep-item"), el=> el.style.display !== "none");\n    document.querySelectorAll("#laudoReplicaLista .rep-grupo").forEach(g=>{\n      const v = visivel(g);\n      g.style.display = v ? "" : "none";\n      if(t && v) g.open = true;\n    });\n    document.querySelectorAll("#laudoReplicaLista .rep-secao-caixa").forEach(s=>{ s.style.display = visivel(s) ? "" : "none"; });\n    const lista = document.getElementById("laudoReplicaLista");\n    const nada = document.getElementById("laudoReplicaNada");\n    if(nada) nada.style.display = (t && lista && !visivel(lista)) ? "" : "none";\n  },\n  /* Outras áreas (11/12/2026): ao voltar para só a área do item, sai da\n     marcação quem ficou fora da tela — senão iria aplicado sem estar à vista. */\n  laudoReplicaAreas(rid, campo, todas){\n    const item = laudoItemPorId(rid); if(!item) return;\n    __laudoReplicaTodasAreas = !!todas;\n    if(!todas){\n      const areaId = (item.area || {}).id;\n      const ficam = new Set(laudoAlvosReplicar(item, campo).filter(a=> (((a.linha || {}).area) || {}).id === areaId).map(a=> a.chave));\n      __laudoReplicaSel = new Set([...__laudoReplicaSel].filter(k=> ficam.has(k)));\n    }\n    abrirOverlay(laudoSheetReplicarHtml(item, campo));\n    if(__laudoReplicaQ) App.laudoFiltrarReplica(__laudoReplicaQ);\n  },', 1), ('    __laudoReplicaAgrupar = por || "";\n    const item = laudoItemPorId(rid); if(!item) return;\n    abrirOverlay(laudoSheetReplicarHtml(item, campo));\n  },', '    __laudoReplicaAgrupar = por || "";\n    const item = laudoItemPorId(rid); if(!item) return;\n    abrirOverlay(laudoSheetReplicarHtml(item, campo));\n    if(__laudoReplicaQ) App.laudoFiltrarReplica(__laudoReplicaQ);\n  },', 1), ('    <p><b>Mostrar os demais</b> — todos os outros itens do mesmo tipo. Use só quando tiver certeza de que a resposta serve.</p>', '    <p><b>Mostrar os demais</b> — todos os outros itens do mesmo tipo. Use só quando tiver certeza de que a resposta serve.</p>\n    <p><b>Áreas</b> — a lista começa só com a área deste item. Para levar o texto a outra área, toque em <b>Mostrar outras áreas</b>; ao voltar, sai da marcação o que é de outra área.<br><span class="rep-ajuda-ex">Ex.: na Cuba Lumialza 100 do Tratamento Químico, aparecem primeiro só as cubas do Tratamento Químico.</span></p>\n    <p><b>Filtrar</b> — esconde as linhas e os grupos que não têm o texto digitado. Marcar o grupo inteiro marca só o que está à vista.</p>', 1)]:
        s = s.replace(_n, _o)
    return s

def _desfaz240(s):
    for _o, _n, _c in [('/* Mesmo equipamento: mesmo nome sem a TAG;', '/* NOME QUASE IGUAL (11/12/2026): erro de digitação no nome do equipamento\n   ("Cuba Lumialza 100" e "Cuba Lumiaza 200") separava equipamentos iguais e o\n   destino ficava escondido em "Mostrar os demais". Tolera 1 letra de\n   diferença em nome curto e 2 em nome de 10 letras ou mais; nome com menos de\n   5 letras precisa ser idêntico ("silo" e "rolo" continuam diferentes). Quem\n   entra por aqui nunca vai para "Mesmo dado de campo": cai em "Parecidos —\n   confira", com o aviso do nome (ver laudoClassificarReplica). */\nfunction replicaNomeQuaseIgual(a, b){\n  a = String(a || ""); b = String(b || "");\n  if(a === b) return true;\n  const n = Math.min(a.length, b.length);\n  if(n < 5) return false;\n  const lim = n >= 10 ? 2 : 1;\n  if(Math.abs(a.length - b.length) > lim) return false;\n  let ant = [];\n  for(let j = 0; j <= b.length; j++) ant.push(j);\n  for(let i = 1; i <= a.length; i++){\n    const at = [i];\n    let menor = i;\n    for(let j = 1; j <= b.length; j++){\n      const v = Math.min(ant[j] + 1, at[j-1] + 1, ant[j-1] + (a[i-1] === b[j-1] ? 0 : 1));\n      at.push(v);\n      if(v < menor) menor = v;\n    }\n    if(menor > lim) return false;\n    ant = at;\n  }\n  return ant[b.length] <= lim;\n}\n/* Mesmo equipamento: mesmo nome sem a TAG;', 1), ('  if(!o.equip.nome || o.equip.nome !== d.equip.nome) return false;', '  if(!o.equip.nome || !replicaNomeQuaseIgual(o.equip.nome, d.equip.nome)) return false;', 1), ('    a.difere = parecido ? orig.base.concat(orig.det).filter((p, i)=> p[1] !== d.base.concat(d.det)[i][1]).map(p=> p[0]) : [];', '    a.difere = parecido ? orig.base.concat(orig.det).filter((p, i)=> p[1] !== d.base.concat(d.det)[i][1]).map(p=> p[0])\n      .concat(orig.equip.nome !== d.equip.nome ? ["nome do equipamento (quase igual — confira a grafia)"] : []) : [];', 1), ('    <p><b>Parecidos — confira</b> — mesmo equipamento e mesma tarefa ou risco, mas algum dado de campo é diferente, ou o texto cita algo que só vale na origem. Cada item diz o que é diferente.', '    <p><b>Parecidos — confira</b> — mesmo equipamento e mesma tarefa ou risco, mas algum dado de campo é diferente, ou o texto cita algo que só vale na origem. Cada item diz o que é diferente. Nome do equipamento com 1 ou 2 letras trocadas (erro de digitação, como “Cuba Lumialza” e “Cuba Lumiaza”) também cai aqui.', 1)]:
        s = s.replace(_n, _o)
    return s

def _desfaz239(s):
    for _o, _n, _c in [('.laudo-card{margin-bottom:8px;position:relative;}\n', '.laudo-card{margin-bottom:8px;position:relative;}\n.laudo-card.laudo-card-fora{overflow:hidden;}\n.laudo-card.laudo-card-fora .laudo-card-in{opacity:.45;}\n.laudo-card.laudo-card-fora::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(to top right,transparent calc(50% - 1.5px),rgba(198,40,40,.45) calc(50% - 1.5px),rgba(198,40,40,.45) calc(50% + 1.5px),transparent calc(50% + 1.5px));}\n.laudo-fora-tag{font-size:10.5px;font-weight:800;color:#B3261E;margin-left:2px;}\n', 1), ('\nfunction hrnDoItem({tarefa,risco}){', '\n/* RISCO FORA DO LAUDO (10/12/2026) — "Tirar do laudo" nos 3 pontos do cartão.\n   O risco continua no app com tudo o que tem (textos, fotos, HRN, número);\n   só não sai no Excel, no Word nem na impressão do laudo. Caso de uso: a foto\n   se perdeu e o engenheiro segura o risco até consegui-la. O campo viaja na\n   sincronização como qualquer outro dado do risco (carimbo atualizadoEm). */\nfunction riscoForaDoLaudo(r){ return !!(r && r.foraDoLaudo === true); }\nfunction hrnDoItem({tarefa,risco}){', 1), ('  let linhasRaw = linhasEscopoSimples().filter(item=>idsSelecionados.includes(item.area.id));\n', '  let linhasRaw = linhasEscopoSimples().filter(item=>idsSelecionados.includes(item.area.id) && !riscoForaDoLaudo(item.risco));\n', 2), ('  function areasDoEscopo(){\n    const itens = laudoItensDoEscopo();\n', '  function areasDoEscopo(){\n    const itens = laudoItensDoEscopo().filter(it=> !riscoForaDoLaudo(it.risco));   // fora do laudo não imprime (10/12/2026)\n', 1), ('    return `<div class="card laudo-card" style="border-left:4px solid ${pronto?\'#2E7D32\':(r.gerados===0?\'#C5C9D6\':\'#E9A23B\')}">', '    return `<div class="card laudo-card${riscoForaDoLaudo(it.risco) ? " laudo-card-fora" : ""}" style="border-left:4px solid ${pronto?\'#2E7D32\':(r.gerados===0?\'#C5C9D6\':\'#E9A23B\')}">', 1), ('            ${r.duv>0? `<span style="font-size:10.5px;font-weight:700;color:#B26A00;margin-left:2px">${r.duv} dúvida${r.duv>1?\'s\':\'\'}</span>` : ""}\n', '            ${r.duv>0? `<span style="font-size:10.5px;font-weight:700;color:#B26A00;margin-left:2px">${r.duv} dúvida${r.duv>1?\'s\':\'\'}</span>` : ""}\n            ${riscoForaDoLaudo(it.risco)? `<span class="laudo-fora-tag">Fora do laudo</span>` : ""}\n', 1), ('      {label:"Mover para outra máquina ou tarefa", icon:"arrowR", onclick:`App.laudoMoverRisco(\'${rid}\')`},\n      {label:"Excluir risco", icon:"trash", onclick:`App.removerRiscoS(\'${rid}\',\'${tarefaId}\')`, danger:true},', '      {label:"Mover para outra máquina ou tarefa", icon:"arrowR", onclick:`App.laudoMoverRisco(\'${rid}\')`},\n      riscoForaDoLaudo(item.risco)\n        ? {label:"Voltar para o laudo", icon:"check", onclick:`App.laudoForaDoLaudo(\'${rid}\', false)`}\n        : {label:"Tirar do laudo (desativar)", icon:"close", onclick:`App.laudoForaDoLaudo(\'${rid}\', true)`},\n      {label:"Excluir risco", icon:"trash", onclick:`App.removerRiscoS(\'${rid}\',\'${tarefaId}\')`, danger:true},', 1), ('  ${lm.duvEquip? `<div class="card card-pad" style="background:#FFF3D6;border-color:#E9C46A">', '  ${riscoForaDoLaudo(item.risco) ? `<div class="card card-pad" style="background:#FDE7E5;border-color:#E8A39D">\n      <div style="display:flex;align-items:center;gap:6px;font-weight:800;font-size:13.5px;color:#B3261E">${ic(\'close\')} Fora do laudo${laudoAjudaBtn("foraDoLaudo", item.risco.id, "O que é Fora do laudo", "margin-left:auto")}</div>\n      <div style="font-size:12.5px;color:#5C1F1A;margin-top:3px">Este risco não sai no Excel, no Word nem na impressão do laudo.</div>\n      ${laudoAjudaCaixa("foraDoLaudo", item.risco.id)}\n      <button class="btn btn-secondary btn-sm" style="margin-top:8px" onclick="App.laudoForaDoLaudo(\'${item.risco.id}\', false)">${ic(\'check\')} Voltar para o laudo</button>\n    </div>` : ""}\n  ${lm.duvEquip? `<div class="card card-pad" style="background:#FFF3D6;border-color:#E9C46A">', 1), ('  };\n  return A[tipo] || "";', '    foraDoLaudo: `<div class="rep-ajuda-tit">Fora do laudo</div>\n      <p>O risco continua no app com tudo o que tem: textos, fotos, HRN e número. Só não sai no Excel, no Word nem na impressão do laudo.</p>\n      <p>Use quando falta algo para emitir, como uma foto perdida. O número dele não passa para outro risco: no laudo fica um salto na numeração até ele voltar.</p>\n      <p>Para voltar, toque em Voltar para o laudo aqui ou nos 3 pontos do cartão. Depois da sincronização, vale nos outros aparelhos também.</p>\n      ${ex("Ex.: a foto do risco 333.1.1 se perdeu — tire do laudo, emita o resto e, quando conseguir a foto, volte com ele.")}`,\n  };\n  return A[tipo] || "";', 1), ('  /* Atalhos do laudo para o cadastro. Passam por laudoSincronizarAtuais', '  /* Tirar do laudo / voltar (10/12/2026). Só marca o risco: nada é apagado.\n     Tirar pede confirmação; voltar não (não esconde nada). */\n  laudoForaDoLaudo(rid, fora){\n    const item = laudoItemPorId(rid); if(!item) return;\n    if(recusarSeArquivado(item.proj.id)) return;\n    const r = item.risco;\n    if(fora){\n      if(riscoForaDoLaudo(r)) return;\n      const nome = [numeroDoRisco(item), nomeRiscoNaTela(r)].filter(Boolean).join(" ");\n      if(!confirm("Tirar este risco do laudo?\\n\\n" + (nome || "Risco sem nome")\n        + "\\n\\nEle continua no app com tudo o que tem (textos, fotos, HRN), mas não sai no Excel, no Word nem na impressão do laudo. O cartão fica apagado, com uma faixa vermelha."\n        + "\\n\\nPara voltar: 3 pontos do cartão → Voltar para o laudo.")) return;\n      r.foraDoLaudo = true;\n    }else{\n      if(!riscoForaDoLaudo(r)) return;\n      r.foraDoLaudo = false;\n    }\n    r.atualizadoEm = agoraSync();   // carimbo: sem ele a marca não sincroniza\n    marcarAlterado(); render();\n    toast(fora ? "Risco fora do laudo — continua no app" : "Risco de volta ao laudo");\n  },\n  /* Atalhos do laudo para o cadastro. Passam por laudoSincronizarAtuais', 1)]:
        s = s.replace(_n, _o)
    return s

# 27/12/2026: revisao no celular (tira o bloco de estilo e o texto de ajuda da entrega; o resto tem de ser o anterior)
_FIM271 = '.laudo-hrn-grid{display:'
_LINHA271 = "    if(alvo.risco.id !== STATE.ui.laudoRiscoId && App.laudoPlrBarrar(()=> App.laudoIrParaId(alvo.risco.id))) return;\n"   # 30/12/2026
def _desfaz262(s):
    for _ini, _fim in [(".laudo-aviso-tag{", _FIM271),   # 30/12/2026: etiqueta e caixa do aviso
                       ("    hrnIA: `<div", "    hrnDecidido: `<div"), ("      <p><b>PLr em aberto</b>", "      <p>É o nível <b>exigido</b>"),
                       (".placa-lista{", ".ia-explica{"),   # 28/12/2026: estilo da conferencia das plaquetas
                       ("/* ===== REVISÃO NO CELULAR (27/12/2026) =====", "/* ===== Computador: mais largura e duas colunas"),
                       ('    celular: `<div class="rep-ajuda-tit">Revisar pelo celular', '    plaqueta: `<div class="rep-ajuda-tit">')]:
        if s.count(_ini) == 1:
            _i = s.index(_ini)
            s = s[:_i] + s[s.index(_fim, _i):]
    return s
# 27/12/2026: linha de vida sem setor (secao 263)
def _sem263(s):
    # tira as quatro linhas acrescentadas; o resto do motor tem de ser o anterior, byte a byte
    for _n, _o in [("    if(chkSemLugarAinda(sy, chave, e.ts)) return;   // já lido e sem setor: aparece no cartão próprio, não como novidade\n", ""),
                   ('  if(r !== "ok"){ chkSemLugarAnotar(ctx, rem, payload); return false; }\n', '  if(r !== "ok") return false;\n'),
                   ("    if(chkSemLugarAinda(sy, chave, rem.ts)) return;   // já lido e sem setor: ver LINHA DE VIDA SEM SETOR\n", ""),
                   ("  chkSemLugarPodar(ctx);\n", "")]:
        s = s.replace(_n, _o)
    return s
# 27/12/2026: fotos por area (secao 265) -- a busca so ganhou o desvio de quem ja viu o lugar
def _sem265(s):
    return s.replace("    if(!ctl.localizados) await buscaFotosLocalizar(alvos, ctl, avisar);   // por área, o lugar já foi visto junto com o tamanho\n", "    await buscaFotosLocalizar(alvos, ctl, avisar);\n")
_desfaz259_so, _desfaz251_so = _desfaz259, _desfaz251
def _desfaz259(s):
    return _desfaz259_so(_desfaz262(s))
def _desfaz251(s):
    return _desfaz251_so(_desfaz262(s))

def _sem269(t):
    """28/12/2026: caminho "Na nuvem" da fila da IA. Desfaz exatamente o que entrou; qualquer outra mudanca continua reprovando."""
    for _n, _o in [
        (""".ia-onde{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin:0 0 10px;font-size:12.5px;color:var(--ink-dim);}
.ia-onde span{margin-right:2px;}
.ia-onde button:not(.info-btn){min-height:36px;padding:6px 12px;border:1px solid var(--line-strong);border-radius:9px;background:none;color:var(--ink-dim);font-weight:700;font-size:12.5px;}
.ia-onde button.active{background:var(--accent-soft);color:var(--accent-ink);border-color:transparent;}
@media(max-width:520px){.ia-onde span{flex:1 1 100%;}.ia-onde button:not(.info-btn){flex:1;min-height:42px;}}
#iaNuvemChave{width:100%;background:var(--surface);border:1.5px solid var(--line-strong);border-radius:var(--radius-sm);padding:11px 12px;font-size:16px;}
""", ""),
        ("const nuvem = iaNuvemCfg().ligada, leve = !nuvem && celularSoEnvia();", "const leve = celularSoEnvia();"),
        ("""  if(nuvem){
    const faltam = iaNuvemFotosQueFaltam(grupos);
    if(!iaNuvemConfirmar(fotos.files.reduce((t, f)=> t + f.data.length, 0) + 100000 * grupos.length, faltam)) return { n:0, bytes:0, cancelado:true };
  }
""", ""),
        ("""  const arq = ped.id + "." + ext, nuvem = iaNuvemCfg().ligada;
  const manda = async (b, nome)=>{
    if(nuvem) await iaNuvemGravar("Pedidos", b, nome);
    else if(!(await onedriveEnviarBlob(IA_FILA_PASTA + "/Pedidos", b, nome))) throw new Error(__ultimoMotivoFalhaEnvio || "o envio não terminou");
  };
  await manda(blob, arq);
""", """  const arq = ped.id + "." + ext;
  if(!(await onedriveEnviarBlob(IA_FILA_PASTA + "/Pedidos", blob, arq))) throw new Error(__ultimoMotivoFalhaEnvio || "o envio não terminou");
"""),
        ("""  if(nuvem) ped.via = "nuvem";
  await manda(new Blob([JSON.stringify(ped)], { type:"application/json" }), ped.id + ".json");
""", """  if(!(await onedriveEnviarBlob(IA_FILA_PASTA + "/Pedidos", new Blob([JSON.stringify(ped)], { type:"application/json" }), ped.id + ".json"))) throw new Error(__ultimoMotivoFalhaEnvio || "o envio não terminou");
"""),
    ]:
        t = t.replace(_n, _o)
    return t


def _sem267(s):
    # 28/12/2026 (varredura): desfaz as guardas do mover, a edicao feita durante a gravacao e a linha de estilo da faixa de erro
    for _n, _o in [("    const idx = origem && destino ? origem.riscos.findIndex(r=>r.id===riscoId) : -1;\n    if(idx < 0){ App.moverNaoAchou(); return; }\n", "    const idx = origem.riscos.findIndex(r=>r.id===riscoId);\n"),
                   (".chk-faixa.erro{background:#FFE9E3;color:#8A2B0E}\n", ""),
                   ("  const geracao = __edicaoGeracao;\n  try{\n    const ok = await dbSet(STATE);", "  try{\n    const ok = await dbSet(STATE);")]:
        s = s.replace(_n, _o)
    return re.sub(r'      /\* Edi..o feita DURANTE esta grava..o.*?\n      if\(__edicaoGeracao === geracao\)\{\n.*?\n      \}\n', '      __salvamentoPendente = false;\n      __ultimoErroSalvar = false;\n      setSaveChip("salvo");\n', s, flags=re.S)

def chk(nome, cond, detalhe=""):
    global falhas
    if not cond:
        falhas += 1
    print(("  ok   " if cond else "  ERRO ") + nome + ((" -> " + detalhe) if detalhe and not cond else ""))

# SINCRONIZACAO POR VERSAO DO ARQUIVO (23/12/2026): esta entrega mexe de proposito
# em funcoes do motor que entregas anteriores garantiam "sem uma virgula". Para
# elas, a comparacao com a referencia so e dispensada enquanto a referencia e a
# versao ANTERIOR a esta entrega; do proximo commit em diante volta a valer
# inteira, sozinha. O que mudou e conferido na secao propria, no fim do arquivo.
_ENTREGA_2312 = set() if "function onedriveConferirAntesDeGravar(" in orig else {"__fundirFilhosDeNos", "aplicarAtualizacaoRemota", "completarFotosDeItem", "copiaIrmaJaConferida", "envioContinuoTique", "flushTudoAntesDeSair", "itemTemFotosEmbutidas", "marcarCopiaIrmaConferida", "onedriveAnotarTamanho", "onedriveBaixarPendentes", "onedriveClassificarNovosSimples", "onedriveConteudoJaEnviado", "onedriveDeltaItemParaCaminho", "onedriveDescritorDeCaminho", "onedriveDiagnosticoTexto", "onedriveEnviarBlob", "onedriveEstimarFotosParaEnviar", "onedriveEstimarPendentesDownload", "onedriveEstimarPendentesUpload", "onedriveGuardarIndiceNuvem", "onedriveListarArvore", "onedriveListarFilhos", "onedriveListarFilhosEmLote", "onedriveMesclarCopiaIrma", "onedriveMesclarItemNovo", "onedriveMotivoSegurado", "onedrivePrecisaBaixarFotos", "onedriveRegistrarAssinaturaDeDownload", "onedriveSalvarStatusPendente", "onedriveSincronizarAgora", "onedriveSincronizarModulo", "sincJuntarDuplicata", "sincronizarDownloadOneDrive", "sincronizarDownloadOneDriveUmaPassada", "sincronizarIncrementalOneDrive", "syncPainelHtml"}
# BUSCA SO DAS FOTOS QUE FALTAM (24/12/2026, secao 255): mesma dispensa, so ate a
# referencia ja conter esta entrega.
if "function fotosItensQueFaltam(" not in orig:
    _ENTREGA_2312 = _ENTREGA_2312 | {"recuperarFotosDosPontos", "contarFotosRecuperaveis", "__recuperarFotosDosPontos", "__exportarBackupInterno",
        "buscarFotosQueFaltam", "encaixarPacoteDeFotos", "preencherFotosQueFaltam", "juntarFotosDaLista"}
# LEITURA UNICA DA NUVEM E EXCLUSAO QUE NAO VENCE (24/12/2026, secao 256): mesma
# dispensa, so ate a referencia ja conter esta entrega. A secao 256 confere que
# NENHUMA outra funcao mudou.
_ENTREGA_2412 = set() if "async function onedriveLerNuvem(" in orig else {"onedriveListarFilhosEmLote", "onedriveEnviarBlob", "onedriveApagarBlob", "sincronizarDownloadOneDrive",
    "sincronizarDownloadOneDriveUmaPassada", "onedriveEstimarPendentesDownload", "onedriveSalvarStatusPendente", "onedriveAtualizarStatusPendenteSeWifi", "onedriveSincronizarAgora",
    "onedriveBaixarFotosDeItem", "registrarLapidesExclusao", "lapideVenceDadosRemotos", "aplicarLapidesNaArvore", "aplicarPacoteLapides", "onedriveSincronizarLapides",
    "syncPainelHtml", "syncProgressoHtml", "chipSyncHtml", "screenSimplesConfigBackup", "onedriveDiagnosticoTexto"}
_ENTREGA_2312 = _ENTREGA_2312 | _ENTREGA_2412
# FOTO NOVA NAO E "MESMO CONTEUDO" (24/12/2026, secao 257): as 2 funcoes que a correcao
# altera, so ate a referencia ja conte-la. A secao 257 confere que nenhuma outra mudou.
if "function onedriveFotosIguaisAsEnviadas(" not in orig:
    _ENTREGA_2312 = _ENTREGA_2312 | {"onedriveSincronizarModulo", "onedriveEstimarPendentesUpload"}
# CELULAR SO ENVIA (24/12/2026, secao 258): as funcoes do motor que esta entrega altera
# de proposito, so ate a referencia ja conte-la. A secao 258 confere que NENHUMA outra
# funcao mudou.
_ENTREGA_CEL = set() if "function receberSozinhoAqui(" in orig else {"__onedriveMesclarItemNovoInterno", "chkSyncBaixar", "chkSyncConflito", "chkSyncEntidade", "chkSyncEnviar", "chkSyncRodar", "chkSyncTransporteOneDrive", "flushTudoAntesDeSair",
    "onedriveAtualizarStatusPendenteSeWifi", "onedriveBaixarFotosDeItem", "onedriveBaixarPendentes", "onedriveBaixarPendentesConfirmar", "onedriveBaixarTexto", "onedriveConferirAntesDeGravar", "onedriveConferirVersoes", "onedriveConteudoComparavel",
    "onedriveCurarAssinatura", "onedriveDeltaProcessarFila", "onedriveDeltaSalvarLink", "onedriveDescritorDeCaminho", "onedriveDiagnosticoTexto", "onedriveEnviarBlob", "onedriveEnvioAutomaticoDeveEsperar", "onedriveEsperandoReceber",
    "onedriveEstaEmWifi", "onedriveEstimarFotosParaEnviar", "onedriveEstimarPendentesUpload", "onedriveFecharConferencia", "onedriveJaExisteNaNuvem", "onedriveLerNuvem", "onedriveLerTextoComSituacao", "onedriveMesclarItemNovo",
    "onedrivePrecisaBaixarFotos", "onedriveReconciliarComArvore", "onedriveRegistrarAssinaturaDeDownload", "onedriveSincronizarAgora", "onedriveSincronizarChecklist", "onedriveSincronizarLapides", "onedriveSincronizarModulo", "onedriveStatusPendenteHtml",
    "podeSincronizarAutomaticoAgora", "render", "screenSimplesConfigBackup", "sincronizarDownloadOneDrive", "sincronizarDownloadOneDriveUmaPassada", "sincronizarIncrementalOneDrive", "syncPainelHtml"}
_ENTREGA_2312 = _ENTREGA_2312 | _ENTREGA_CEL
# PLr EM ABERTO, HRN PELA IA, LESOES E PLAQUETAS JUNTO (30/12/2026, secao 271): as funcoes
# que esta entrega altera de proposito, so ate a referencia ja conte-la. A secao 271 confere
# que NENHUMA outra funcao mudou.
_E271 = set() if "const HRN_GPD_LESOES" in orig else {"plrSeveridade", "plrSeveridadeFronteira", "plrMedidaDoRisco", "blocoPLrHtml", "laudoAjudaHtml", "laudoBlocoHRN", "marcarHrnDecididoNaEdicao",
    "basePlanilhaPromptExportado", "baseIAListasValores", "baseIACamposDaLinha", "baseIAValorGPD", "importarHrnDaPlanilha", "baseIAMensagemHrn", "iaPlacaLevantar", "iaFilaEnviarPlacas",
    "iaNuvemConfirmar", "iaFilaEnviarNR12", "iaFilaCardHtml", "iaFilaPreviaHtml", "formRiscoSHtml", "screenSimplesLaudoItem", "screenSimplesConfigIA", "abrirModalEntidade", "laudoAbaRevisao", "laudoHrnNotasHtml"}
# 30/12/2026: o pedido de Linhas de Vida passa a levar as fotos (zip com pedido.txt + fotos/) — só esta função muda
_E3012 = set() if "function lclRevisaoFotosLinha(" in orig else {"iaFilaEnviarLinhas"}
def _igual2312(nome):
    return nome in _ENTREGA_2312 or _corpoDe(novo, nome) == _corpoDe(orig, nome)
def _corpoDe(txt, nome):
    """Corpo aproximado de uma funcao: do cabecalho ate a proxima declaracao de
    topo. Suficiente para perguntar 'este trecho encosta em X?'."""
    i = txt.find("function " + nome + "(")
    if i < 0:
        return ""
    j = txt.find("\nfunction ", i + 1)
    k = txt.find("\nasync function ", i + 1)
    fim = min(x for x in (j, k, len(txt)) if x > 0)
    return txt[i:fim]


print("=== 3. ARQUITETURA DE FOTOS (CAMADA_FOTOS) ===")
# +1 em "idbfoto:" e "foto:" a partir de 27/08/2026, de proposito: o RASCUNHO
# passou a usar a mesma camada (ver secao 100). Antes ele gravava as fotos
# embutidas e, com o texto digitado passando a ser salvo, cada pausa da
# digitacao regravava varios MB -- o app fechava sozinho ao digitar no iPhone.
# Ampliar o uso da camada e o oposto de burlar a arquitetura: e aplica-la onde
# faltava. O que a checagem protege e a camada nao ser CONTORNADA (foto voltar
# a ser gravada embutida), entao o piso nunca pode cair.
# 02/09/2026 — CARGA SOB DEMANDA. A camada deixou de ser so persistencia e
# passou a ser o modo normal de a foto existir no app: o STATE guarda a
# referencia e a foto e lida quando alguem precisa. Por isso "idbfoto:" e
# "foto:" crescem de novo — carregar, soltar, a trava da fronteira, a
# resolucao na tela e na lupa. Crescer aqui e a arquitetura sendo APLICADA;
# o que esta checagem protege e ela ser CONTORNADA (foto voltando a ser
# gravada embutida), e por isso o piso nunca pode cair.
# Delta MEDIDO desta entrega (nao estimado): idbfoto: 4->11, foto: 9->17,
# CAMADA_FOTOS 0->1. Some ao ORIGINAL na proxima geracao de original.html --
# mesmo padrao dos extras da secao 4 logo abaixo, que ja passaram por isso.
# Zerado em 02/09/2026 (segunda vez no dia): original.html foi regerado a
# partir do commit da carga sob demanda, entao o delta daquela entrega JA esta
# no original -- somar de novo conta duas vezes. Este extra so volta a ser
# diferente de zero quando ESTA entrega mudar as contagens.
# 03/09/2026 — LIBERAR FOTOS DE PROJETO ARQUIVADO (secao 124). "foto:" ganha
# +1: o unico store.delete(FOTO_KEY_PREFIXO + fid) do app fora da limpeza de
# orfas. E a arquitetura sendo APLICADA (a foto sai da chave propria dela,
# como sempre esteve), nao contornada -- o piso continua onde estava.
# MODULO CHECKLIST (novo): "idbfoto:" +2 e "foto:" +3 (chegando a 4 aqui, que
# ja soma o +1 acima) -- comentarios do novo modulo explicando que ele segue a
# MESMA CAMADA_FOTOS (nunca base64 embutido em STATE) e o campo de codigo
# `fotos:[{foto:data,...}]` de chkTirarFoto. Arquitetura sendo REAPROVEITADA,
# nao contornada. Zera quando original.html vier de um commit que ja inclua o
# modulo Checklist.
# Zerado em 14/09/2026: original.html regerado a partir de HEAD, que ja inclui
# o modulo Checklist -- o delta acima ja esta no original, somar de novo
# contaria duas vezes.
# EDITOR DE MODELO (painel dividido) + campo `info` do item, 16/09/2026:
# "idbfoto:" +1 (comentario de novoChkItem explicando o formato de
# fotos:[{foto:...}] do campo novo, cita "idbfoto:<id>" por extenso) e
# "foto:" +3 (o mesmo comentario tem "foto:" duas vezes -- uma vez sozinho e
# outra vez embutido dentro do proprio "idbfoto:", que contem "foto:" como
# substring -- mais +1 de App.chkInfoFotoAdicionar, que grava a foto igual a
# App.chkTirarFoto ja faz: `it.info.fotos.push({foto:data})`, MESMA CAMADA_
# FOTOS (nunca base64 solto em STATE fora dela). Arquitetura reaproveitada,
# nao contornada.
# Zerado em 16/09/2026 (segunda vez no dia): original.html regerado a partir
# do commit do editor de modelo (81fe60d), que ja inclui o +3/+1 acima --
# somar de novo contaria duas vezes, mesma armadilha de sempre.
# REMOCAO das etiquetas de foto (Risco/Ajustar/Substituir/Revisar) e
# IMPORTAR/BAIXAR MODELO VIA XLSX, 16/09/2026: nenhuma das duas mexe em
# "foto:"/"idbfoto:" -- a importacao/exportacao de planilha nao grava foto
# nenhuma (o campo Informacao do item importado sempre nasce com
# `info:{...,fotos:[]}` vazio, sem nenhuma ocorrencia nova da palavra), e a
# remocao das etiquetas tirou codigo que nao continha essas palavras. Delta
# zero, fica exatamente zerado.
# CORRECAO DA FOTO SEM CORRESPONDENCIA (commit b35c598, 29/09/2026): +2 em
# "idbfoto:" e +2 em "foto:", os dois so em comentario (fotoExportavel() cita
# "idbfoto:<id>" por extenso duas vezes ao explicar o defeito que corrige; "foto:"
# embutido dentro do proprio "idbfoto:" acompanha). Nenhuma ocorrencia nova em
# codigo: a correcao filtra o que ja existia, nao grava foto de jeito novo.
# A referencia (original.html) JA vem daquele commit agora, entao contar de
# novo somaria duas vezes -- mesmo motivo de oneDriveDeltaFila/exclusoesConfirmadas
# acima. Zerado. "SO INVENTARIO DE MAQUINAS" (mesma entrega desta secao,
# 29/09/2026): delta zero tambem -- gerarBytesXlsxInventario nao usa nenhuma
# das duas palavras, nem em codigo nem em comentario.
# CORRECAO DA ORDEM (RESOLVER ANTES DE CLONAR, commit 85f5e0b, 29/09/2026,
# secao 170): +1 em "idbfoto:" e +1 em "foto:", os dois em comentario (mesmo
# efeito colateral da correcao anterior, ver acima). A referencia
# (original.html) JA vem daquele commit agora, entao contar de novo somaria
# duas vezes. Zerado.
# EXPORTAR FOTOS DE PLAQUETA (commit 117c3b4, 29/09/2026, secao 171): +1 em
# "idbfoto:" e +1 em "foto:" -- o comentario de plaquetaMaquinasParaExportar
# cita "idbfoto:" por extenso uma vez. A referencia (original.html) JA vem
# daquele commit agora, entao contar de novo somaria duas vezes. Zerado.
# FILA DE ENVIO QUE NAO TRAVA MAIS (05/10/2026, secao 180): +1 em "idbfoto:" e
# +1 em "foto:" -- o comentario novo no laco de envio de onedriveSincronizarModulo
# cita "idbfoto:..." por extenso uma vez, explicando a recusa de gravar
# referencia no lugar da foto. So comentario: nenhuma ocorrencia nova em
# codigo. A referencia (original.html) JA vem do commit 5127d07 agora, entao
# contar de novo somaria duas vezes. Zerado.
# INSERIR FOTOS NA JANELA DE FOTOS DO LAUDO (09/10/2026): +2 em "foto:" (somar
# enquanto a referencia for anterior a esse commit; zerar quando ela o incluir).
# Sao os dois objetos novos de lclInserirFotos ({ foto:data, tags:[], motivo }: um
# para o item/motivo, outro para as fotos gerais da secao), no mesmo formato dos
# que o preenchimento ja grava (chkTirarFoto e chkSecaoFoto). Nada mudou na
# gravacao, compressao ou sincronizacao de foto.
_extra_fotos = {"foto:": 0, "idbfoto:": 0}
# CELULAR SO ENVIA (24/12/2026): medido nesta entrega; vale so ate a referencia conte-la.
if _ENTREGA_CEL: _extra_fotos = {"foto:": 2, "idbfoto:": 0}
# PLAQUETAS PELA FILA (28/12/2026): +1, o nome do arquivo da foto dentro do pedido (nao e chave do banco); vale so ate a referencia conte-lo.
if "const IA_PLACA_INSTRUCOES" in novo and "const IA_PLACA_INSTRUCOES" not in orig: _extra_fotos["foto:"] = 1
for marca in ["idbfoto:", "foto:", "CAMADA_FOTOS"]:
    a, b = orig.count(marca) + _extra_fotos.get(marca, 0), novo.count(marca)
    chk("ocorrencias de '%s' inalteradas (%d)" % (marca, a), a == b, "orig+extra=%d novo=%d" % (a, b))

print("\n=== 4. MOTOR DE SINCRONIZACAO ===")
# oneDriveDeltaFila ganhou +3 ocorrencias de proposito:
#   +1 o diagnostico LE a fila para mostrar o que esta esperando (leitura pura);
#   +2 o botao "limpar a fila da nuvem" (le o tamanho e zera a fila).
# A fila e um atalho descartavel — a varredura completa de 30 em 30 min
# reconstroi o que for real, entao limpa-la nao perde dado. A checagem da
# secao 23 garante que limparFilaNuvem nao encosta em projetosSimples.
# O +3 de oneDriveDeltaFila era da entrega do diagnostico/limpar fila: a
# referencia (original.html) JA vem daquele commit, entao contar de novo
# somaria duas vezes. Zerado.
# exclusoesConfirmadas +6: a lapide deixou de ser um dado so local e virou um
# dado SINCRONIZADO (ver secao 69) — o pacote que viaja, a mesclagem por uniao
# e a aplicacao na arvore tocam o mapa em pontos novos, de proposito.
# "lapide" saiu desta lista: a palavra agora aparece em dezenas de comentarios
# do subsistema novo, e pinar a contagem exata quebraria a validacao a cada
# comentario escrito. O que importa dela e estrutural e esta na secao 69.
# O +6 de exclusoesConfirmadas era da entrega da lapide sincronizada: a
# referencia (original.html) JA vem daquele commit, entao contar de novo
# somaria duas vezes -- exatamente o que ja tinha acontecido com
# oneDriveDeltaFila logo acima. Zerado pelo mesmo motivo.
# oneDriveDeltaFila +5 (entrega do dreno da fila no scan completo): a fila do
# delta so era esvaziada por onedriveDeltaProcessarFila, chamado so no
# caminho rapido do ciclo automatico -- nem a varredura completa (automatica
# ou pelo botao "Sincronizar agora") nem o caminho de resync a tocavam. Um
# item anunciado ficava "esperando processar" no diagnostico para sempre
# mesmo com o mesmo dado ja tendo chegado por fora. +3 chamadas novas a
# onedriveDeltaProcessarFila (2 no ciclo automatico, 1 no botao manual) +2
# ocorrencias em comentarios explicando o motivo -- por isso e o codigo
# comentado que soma 5, nao so as chamadas. Some ao ORIGINAL na proxima
# geracao de original.html (mesmo padrao do oneDriveDeltaFila/exclusoesConfirmadas acima).
# oneDriveDeltaFila zerado em 02/09/2026: original.html foi regerado a partir
# do commit que JA contem o dreno da fila, entao somar de novo contaria duas
# vezes -- o mesmo que ja aconteceu com este contador e com
# exclusoesConfirmadas antes. E a armadilha que o CLAUDE.md avisa: numero de
# entrega antiga nao vale para a referencia nova.
# oneDriveDeltaFila +1 em 09/12/2026 (correcao unica dos textos antigos): a
# rotina so roda com a fila de recebimento VAZIA -- le o tamanho, nao mexe
# nela (ver secao 234). Zerado em 09/12/2026: original.html ja vem do commit
# da correcao unica.
_extra = {"oneDriveDeltaFila": 0, "exclusoesConfirmadas": 0}
# CELULAR SO ENVIA (24/12/2026): a fila passou a ser lida pelo aviso de novidades, pelo
# botao Baixar e pela conta de pendentes. Medido; vale so ate a referencia conte-la.
if _ENTREGA_CEL: _extra = {"oneDriveDeltaFila": 35, "exclusoesConfirmadas": 0}
for marca in ["oneDriveDeltaFila", "tombstone", "exclusoesConfirmadas", "__backupV2AplicarLinha"]:
    a, b = orig.count(marca) + _extra.get(marca, 0), novo.count(marca)
    chk("'%s' inalterado (%d)" % (marca, a), a == b, "orig+extra=%d novo=%d" % (a, b))

# O numero cresceu porque esta entrega mexeu de proposito nos carimbos:
# subarvore de maquina/tarefa ao mover, equipe, inspetor no projeto e o proprio
# relogio logico. O que NAO pode acontecer e um carimbo continuar saindo direto
# de Date.now() — e isso que a checagem seguinte garante.
chk("nenhum carimbo de 'atualizadoEm' usa Date.now() direto",
    len(re.findall(r'atualizadoEm\s*=\s*Date\.now\(\)', novo)) == 0,
    "ainda restam %d" % len(re.findall(r'atualizadoEm\s*=\s*Date\.now\(\)', novo)))
chk("os carimbos do laudo continuam existindo, agora via agoraSync",
    # 4 a partir de 22/09/2026: laudoEscolherMedida (biblioteca de medidas na
    # nova revisao em cartoes) grava medidaPropostaTipo igual a laudoSetMedida.
    novo.count("item.risco.atualizadoEm = agoraSync();") == (7 if "laudoResolverPendPlanilha(rid){" in novo else 6)  # 15/12/2026: + Pendencia da planilha resolvida  # 04/12/2026: + escolha das fotos do laudo (laudoDefinirFotoLaudo); 06/12/2026: + recorte de foto do equipamento que estava no laudo
    and novo.count("item.maquina.atualizadoEm = agoraSync();") == 2)

print("\n=== 5. NENHUM SPREAD EM ARRAY GRANDE INTRODUZIDO ===")
padrao = re.compile(r'Math\.(?:max|min)\s*\(\s*[^)]*\.\.\.[^)]*\)')
a, b = len(padrao.findall(orig)), len(padrao.findall(novo))
chk("nenhum spread novo em Math.max/min (pre-existentes: %d)" % a, a == b, "orig=%d novo=%d" % (a, b))

print("\n=== 6. NAVEGACAO E TELAS NOVAS ===")
for marca, n in [('body = screenSimplesLaudo();', 1),
                 ('body = screenSimplesLaudoItem();', 1),
                 ("onclick=\"App.go('simples-laudo')\"", 4),
                 ('function screenSimplesLaudo(', 1),
                 ('function screenSimplesLaudoItem(', 1),
                 # +2 de proposito: modulo Checklist (novo) reaproveita o mesmo botao
                 # "trocar modulo" nas suas duas telas-raiz (modelos e execucoes) --
                 # mesma funcao generica que Completo/Simplificado ja chamavam, nao
                 # duplicada. Zerado em 14/09/2026: original.html regerado a partir de
                 # HEAD, que ja inclui o modulo Checklist (mesmo padrao do _extra da
                 # secao 4).
                 # 08/10/2026: +2 de proposito -- o modulo Linhas de vida ganhou "Modulos" na barra de baixo e "Trocar de modulo"
                 # na sua tela de Configuracoes (a funcao e a mesma de sempre, nao duplicada).
                 # 19/10/2026: Linhas de vida tirou 3 atalhos repetidos de "Trocar de módulo" (fica na barra de baixo)
                 # 26/10/2026: +1 de proposito -- a Apreciacao de Risco (NR-12) ganhou "Modulos" na barra de baixo (mesma funcao, nao duplicada).
                 ('App.trocarModulo()', orig.count('App.trocarModulo()') - (0 if "STATE.ui.ultimoModulo = STATE.modulo" in orig else 3) + (0 if "App.trocarModulo()" in _corpoDe(orig, "bottomNavS") else 1) - (1 if "App.trocarModulo()" in _corpoDe(orig, "screenSimplesConfig") else 0)),
                 ('function laudoAbaRevisao(', 1),
                 ('function laudoAbaAreas(', 1),
                 ('function laudoAbaExportar(', 1),
                 ('function laudoBlocoHRN(', 1),
                 ('function laudoFotosDoItem(', 1),
                 ('function laudoCandidatosCopia(', 1),
                 ('function laudoMiniatura(', 1),
                 ('function laudoBlocoPlaqueta(', 1),
                 ('function laudoFotoValida(', 1),
                 ('laudo-th', 14 + (3 if "function fotosAreaHtml(" in novo else 0) + (1 if "function laudoBuscaForaHtml(" in novo else 0) + (2 if "function laudoTopoCelularHtml(" in novo else 0)),  # 27/12/2026: +2 de proposito -- tamanho das fotos no celular, em pe e deitado  # 13/12/2026: +1 de proposito -- cartao do quadro da busca por numero
                 ('function ajustarTopoLaudo(', 1),
                 ('class="laudo-topo"', 1),
                 ('function laudoListaAtual(', 1),
                 ('function laudoOpcoesEquipamento(', 1),
                 ('function laudoOpcoesTarefa(', 1),
                 ('function rotacionarDataUrl(', 1),
                 ('function laudoGravarFoto(', 1),
                 ('laudo-areas-grid', 5),
                 ('function laudoAbaProjeto(', 1),
                 ('function laudoProjetosDoEscopo(', 1),
                 ('function laudoOpcoesArea(', 1),
                 ('laudo-proj-grid', 4),
                 ('laudoSetFiltroArea', 2),
                 ('function montarDescricaoRisco(', 1),
                 ('function sugerirGPDPorSelecao(', 1),
                 ('function blocoMontadorRiscoHtml(', 1),
                 ('function riscoArtigoEm(', 1),
                 ('const BIBLIOTECA_MEDIDAS', 1),
                 ('function medidaTextoProposto(', 1),
                 ('function medidaTextoExistente(', 1),
                 ('function sugerirMedidaPorRisco(', 1),
                 ('blocoMedidaExistenteHtml(r)', 2),
                 ('blocoMedidaPropostaHtml(r)', 2),
                 ('laudoBlocoMedidaHtml(item)', 2),
                 ('const PLR_GRAFICO', 1),
                 ('function plrExigido(', 1),
                 ('function blocoPLrHtml(', 1),
                 ('blocoPLrHtml(r, "draft", tarefaCtx)', 1),
                 ('blocoPLrHtml(item.risco, "laudo", item.tarefa)', 1),
                 ('${blocoMontadorRiscoHtml(r)}', 1),
                 # 18 a partir da revisao do laudo do Checklist otimizada pra
                 # computador (14/09/2026): alem da classe no HTML (1) que
                 # reaproveita o "screen-laudo" do laudo do Simplificado, a
                 # capa, o grid dos 3 blocos (Iniciais/Solicitante/Responsavel)
                 # e o grid dos itens de cada linha agora tem regras CSS
                 # proprias escopadas em ".screen.screen-laudo ..." (7 novas
                 # ocorrencias do texto, eram 11, agora 18).
                 # 17 a partir do laudo narrativo (17/09/2026, Modelo 3 -- ver
                 # secao 138): a regra ".screen.screen-laudo .chk-laudo-itens-grid"
                 # (e sua filha ".chk-laudo-item") saiu porque a lista plana de
                 # itens que ela deixava em 2 colunas no computador nao existe
                 # mais -- virou a narrativa por secao. Entrou UMA regra nova,
                 # ".screen.screen-laudo .chk-laudo-fotos-col" (a coluna de
                 # fotos numeradas fica mais larga no computador). Saldo: -2+1,
                 # 18 vira 17.
                 # 18 a partir da revisao de textos em cartoes (22/09/2026):
                 # ".screen.screen-laudo .laudo-grid .laudo-bloco-texto" faz os
                 # campos de texto ocuparem a largura toda da grade.
                 ('screen-laudo', 18 + (4 if "function laudoTopoCelularHtml(" in novo else 0)),  # 27/12/2026: +4 de proposito -- area de toque do lapis e do "i" no celular
                 ('<span>Laudo</span>', 1),
                 # 26/10/2026: 0 de proposito -- as Configuracoes da Apreciacao de Risco nao repetem mais "Trocar de modulo" (fica em "Modulos", na barra de baixo).
                 ('<b>Trocar de módulo</b>', 0)]:
    c = novo.count(marca)
    chk("'%s' x%d" % (marca[:46], n), c == n, "achei %d" % c)

print("\n=== 6b. REFERENCIAS DE COLUNA SAIRAM DA INTERFACE ===")
import re as _re
for marca in ["Coluna ${def.col} da Base Completa", "Colunas V a AA da Base Completa",
              "Aba Inventário do Excel", "coluna ${colDuv}", "(coluna AL)", "colunas AQ a AT"]:
    chk("sem '%s' na tela" % marca[:34], novo.count(marca) == 0)

print("\n=== 7. COLUNAS AL-AT CONTINUAM MAPEADAS ===")
for col in ["AL", "AM", "AN", "AO", "AP", "AQ", "AR", "AS", "AT"]:
    marca = 'xlsmCellTexto(`%s${rowNum}`' % col
    chk("coluna %s escrita na Base Completa" % col, novo.count(marca) == 1, "achei %d" % novo.count(marca))

chk("botao 'Módulo' saiu da barra inferior", novo.count("<span>Módulo</span>") == 0)

print("\n=== 8. IDs PERMANENTES AU/AV PRESERVADOS ===")
chk("AU = ID_Risco", novo.count('xlsmCellTexto(`AU${rowNum}`') == 1)
chk("AV = ID_Maquina", novo.count('xlsmCellTexto(`AV${rowNum}`') == 1)

print("\n=== 9. SELO DE VERSAO ===")
# APP_BUILD passou a ser UM texto fixo (antes eram 2: o valor e o fallback da
# IIFE que lia document.lastModified). O numero na tela agora e exatamente este.
# O selo tem de MUDAR a cada entrega (senao o aparelho nao sabe que atualizou)
# e tem de estar no formato combinado.
_selo_o = re.search(r'const APP_BUILD = "([^"]*)"', orig)
_selo_n = re.search(r'const APP_BUILD = "([^"]*)"', novo)
chk("APP_BUILD atualizado",
    bool(_selo_n) and re.fullmatch(r'\d{2}/\d{2}/\d{4} \d{2}:\d{2}', _selo_n.group(1))
    and (not _selo_o or _selo_o.group(1) != _selo_n.group(1)),
    "achei %s" % (_selo_n.group(1) if _selo_n else "nada"))
chk("APP_BUILD e texto fixo, nao derivado da data do arquivo",
    novo.count('const APP_BUILD = "') == 1
    and len([l for l in novo.split(chr(10)) if "document.lastModified" in l and not l.strip().startswith("document.lastModified, ou seja")]) == 0)
chk("nenhum resquicio de build antigo",
    all(novo.count('"%s"' % b) == 0 for b in ["29/07/2026 08:44","30/07/2026 16:20","30/07/2026 18:05","30/07/2026 19:40","30/07/2026 21:10","31/07/2026 09:30","31/07/2026 11:20","31/07/2026 15:40","31/07/2026 19:15","31/07/2026 22:30","31/07/2026 23:55","03/08/2026 17:20","03/08/2026 20:35","05/08/2026 17:30","05/08/2026 19:05","05/08/2026 21:40","05/08/2026 22:30","06/08/2026 19:30","06/08/2026 20:45","07/08/2026 09:40","07/08/2026 10:30"]))

print("\n=== 10. CRESCIMENTO DO ARQUIVO ===")
# ATENCAO ao ler este numero: original.html e a versao publicada ANTES da
# Central do Laudo, e o delta e CUMULATIVO — Central do Laudo (~185 KB) mais
# as entregas de sincronizacao, equipe, IA compartilhada e aprendizado com
# laudos aprovados (~42 KB). O teto so existe para pegar acidente grosseiro
# (arquivo duplicado, bloco colado duas vezes), nao para medir uma entrega.
d = len(novo) - len(orig)
# Teto subido de 320 KB para 420 KB: entraram os blocos 2b e 3 (mitigacao
# existente, caixa em tela cheia, revisao de portugues, aplicar em varios) e o
# tipo do equipamento. O teto continua servindo so para pegar acidente
# grosseiro — uma foto embutida no arquivo somaria MEGAbytes, nao centenas de
# KB, e cairia aqui na hora.
# Teto de 420 para 700 KB: entrou a figura do processo embutida em base64
# (~228 KB). O teto continua pegando acidente grosseiro — foto embutida por
# engano somaria MEGAbytes, nao centenas de KB.
# Piso de 20.000 para 5.000 bytes: aquele numero foi escrito quando a entrega
# em questao acrescentava modulos inteiros. Uma correcao cirurgica no motor de
# sincronizacao cresce alguns milhares de bytes e nao pode ser reprovada por
# isso. O teto (que e o que pega acidente grosseiro, tipo foto embutida por
# engano) continua igual.
# Piso de 5.000 para 500 bytes: uma correcao de uma funcao so (como a da
# secao 73) cresce pouco mais de 3 KB, e ja foi reprovada por isso. O piso
# nunca foi a defesa real contra "nao mudou nada" -- essa defesa sao as
# checagens por funcionalidade de cada secao, que exigem o texto exato do
# que entrou. O piso so pega o arquivo trocado por engano por um identico.
# Piso de 500 para 200 bytes: a secao 149 (dois selos novos + uma setinha
# num botao + CSS) cresceu 374 bytes -- entrega legitima, so pequena. O piso
# continua sem ser a defesa real (essa e por secao, acima); so pega d<=0 ou
# perto disso, sinal de arquivo repetido.
# Piso de 200 para 50 bytes: a secao 150, no mesmo dia, so REORDENA os 6
# selos que a secao 149 tinha acabado de acrescentar (6 chamadas explicitas
# no lugar do .map + 2 chamadas coladas) -- cresceu 148 bytes de boilerplate
# repetido, sem nenhuma funcionalidade nova. O piso nunca foi a defesa real
# (essa e por secao, acima); agora so pega d<=0, sinal de arquivo repetido.
# 24/09/2026: a entrega que REMOVE a conferencia de citacao da importacao (~5,4 KB) deixa o
# arquivo menor que o anterior: o piso passa a valer em modulo (so pega delta ~0, arquivo repetido).
chk("crescimento coerente com o que a entrega mexeu (%d bytes)" % d, abs(d) < 700000 and novo != orig, "delta=%d" % d)
chk("nada foi removido do original por engano",
    all(novo.count(m) >= 1 for m in ["exportarMasterXLSXFotos", "gerarBytesXlsmCorteva", "montarItensInventario", "gerarBytesDocxSimples"]))

print("\n=== 11. O BLOCO DE IMPRESSAO E MESMO REMOVIVEL ===")
import subprocess, tempfile, os
INI = "\u2588\u2588  IN\u00cdCIO DO M\u00d3DULO DE IMPRESS\u00c3O DO LAUDO \u2014 BLOCO REMOV\u00cdVEL  \u2588\u2588"
FIM = "\u2588\u2588  FIM DO M\u00d3DULO DE IMPRESS\u00c3O DO LAUDO  \u2588\u2588"
i, f = novo.find(INI), novo.find(FIM)
chk("as duas marcas existem", i > 0 and f > i)
ok_remocao = False
if i > 0 and f > i:
    ini = novo.rfind("/*", 0, i)
    fim = novo.find("*/", f) + 2
    sem = novo[:ini] + novo[fim:]
    # Teto de 90 para 400 KB: a figura do processo (~228 KB em base64) vive
    # DENTRO do bloco de impressao, que e justamente onde ela tem de estar —
    # sai junto se o bloco for removido. O teto segue servindo para pegar
    # acidente grosseiro, como o bloco colado duas vezes.
    # 28/10/2026: teto de 400.000 para 500.000 -- a edicao direto no laudo
    # (secao 200) vive dentro do bloco, que e onde ela tem de estar.
    chk("o bloco tem tamanho coerente (%d bytes)" % (fim - ini), 20000 < (fim - ini) < 500000)
    import re as _re2
    blocos = _re2.findall(r'<script\b([^>]*)>([\s\S]*?)</script>', sem, _re2.I)
    erros = 0
    for attrs, corpo in blocos:
        if "src=" in attrs.lower() or "application/json" in attrs.lower():
            continue
        with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as t:
            t.write(corpo); tmp = t.name
        r = subprocess.run(["node", "--check", tmp], capture_output=True, text=True)
        if r.returncode != 0:
            erros += 1
            print("     ", r.stderr[:200])
        os.unlink(tmp)
    chk("apagando o bloco, os %d scripts continuam validos" % len(blocos), erros == 0)
    ok_remocao = (erros == 0)
    for nome in ["telaImprimir", "lpSetArea", "lpImprimir", "montarDoc", "blocoCapa"]:
        chk("'%s' nao e citado fora do bloco" % nome, sem.count(nome) == 0)
open("remocao_ok.txt", "w").write("OK" if ok_remocao else "FALHOU")

# ---------------------------------------------------------------------------
# Checagens desta entrega (03/08/2026): nova ordem das abas do Laudo e cadastro
# rapido de inspetor na aba Projeto. Numeros calibrados para ESTA mudanca.
# ---------------------------------------------------------------------------
print("\n=== 12. ORDEM DAS ABAS DA CENTRAL DO LAUDO ===")
import re as _re3
m_abas = _re3.search(r'const LAUDO_ABAS = \[(.*?)\];', novo, _re3.S)
chk("LAUDO_ABAS continua sendo declarada uma unica vez", novo.count("const LAUDO_ABAS = [") == 1)
if m_abas:
    ordem = _re3.findall(r'k:"([a-z]+)"', m_abas.group(1))
    chk("ordem = projeto, escopo, ia, revisao, exportar",
        ordem == ["projeto", "escopo", "ia", "revisao", "exportar"], "achei %s" % ordem)
chk("a aba Imprimir so existe dentro do bloco removivel",
    novo.count('LAUDO_ABAS.push({ k:"imprimir", rot:"Imprimir" });') == 1
    and novo.count('k:"imprimir"') == 1)
chk("a aba de abertura continua sendo Revisao",
    novo.count('STATE.ui.laudoAba = "revisao";\n  return STATE.ui.laudoAba;') == 1)
# Procura os rotulos DENTRO da declaracao de LAUDO_ABAS (mais o push da aba
# Imprimir): fora dela ha outras listas com rotulos iguais, como as opcoes de
# agrupamento do "aplicar em varios".
chk("nenhuma aba foi perdida no caminho",
    bool(m_abas) and all(
        ('rot:"%s"' % r) in (m_abas.group(1) + 'rot:"Imprimir"')
        for r in ["Projeto", "Áreas", "IA", "Revisão", "Exportar", "Imprimir"]))

print("\n=== 13. CADASTRO RAPIDO DE INSPETOR ===")
for marca, n in [('let __inspetorDraft = null;', 1),
                 ('function laudoModalInspetorHtml(', 1),
                 ('App.laudoAbrirInspetor(', 1),
                 ('laudoAbrirInspetor(pid){', 1),
                 ('laudoSetInspetorDraft(campo, v){', 1),
                 ('laudoFecharInspetor(){', 1),
                 ('laudoSalvarInspetor(){', 1)]:
    chk("'%s' x%d" % (marca, n), novo.count(marca) == n, "achei %d" % novo.count(marca))
chk("o rascunho do modal NAO e gravado no STATE", novo.count("STATE.ui.inspetorDraft") == 0)
chk("o modal reaproveita getUsuariosInspetores (mesma lista de Configuracoes)",
    novo.count("getUsuariosInspetores().push(novo);") == 1)
chk("salvar sem nome e bloqueado",
    novo.count('if(!nome){ toast("Informe o nome do inspetor", false); return; }') == 1)
chk("o projeto e carimbado ao receber o inspetor escolhido (para sincronizar)",
    novo.count("if(p){ p.inspetorId = alvoId; gravarInspetorNoProjeto(p); p.atualizadoEm = agoraSync(); }") == 1)
chk("a lista de inspetores continua vindo de um unico lugar",
    novo.count("function getUsuariosInspetores(") == 1)

# ---------------------------------------------------------------------------
print("\n=== 14. CARIMBO DE TEMPO A PROVA DE RELOGIO ERRADO ===")
for marca, n in [("function agoraSync(", 1), ("function registrarCarimboVisto(", 1),
                 ("function __carregarUltimoCarimbo(", 1), ("let __ultimoCarimboVisto = 0;", 1)]:
    chk("'%s' x%d" % (marca, n), novo.count(marca) == n, "achei %d" % novo.count(marca))
chk("o carimbo nunca anda para tras nem repete",
    novo.count("const ts = Math.max(Date.now(), __ultimoCarimboVisto + 1);") == 1)
chk("o relogio logico sobrevive a fechar o app (fica no STATE)",
    novo.count("STATE.ui.ultimoCarimboVisto = ts;") == 2)
chk("carimbo vindo da nuvem alimenta o relogio logico",
    novo.count("registrarCarimboVisto(dados.atualizadoEm)") == 1)
chk("a protecao que ja existia na config de IA nao foi mexida",
    novo.count("STATE.ui.iaSyncEm = Math.max(Date.now(), anterior + 1);") == 1)

print("\n=== 15. ITEM MOVIDO NAO DUPLICA MAIS ===")
for marca, n in [("function __listasIrmasDe(", 1), ("function __moverItemEntrePais(", 1),
                 ("function marcarSubarvoreMaquinaAlterada(", 1), ("function marcarSubarvoreTarefaAlterada(", 1)]:
    chk("'%s' x%d" % (marca, n), novo.count(marca) == n, "achei %d" % novo.count(marca))
chk("as QUATRO camadas usam o mesmo tratamento de item movido",
    all(novo.count('__moverItemEntrePais("%s"' % t) == 1 for t in ["area", "maquina", "tarefa", "risco"]))
chk("o laco antigo, so de area, foi mesmo substituido",
    novo.count("for(const outro of STATE.projetosSimples){") == 0)
chk("mover no app carimba a subarvore (senao a mudanca nunca sai daqui)",
    novo.count("marcarSubarvoreMaquinaAlterada(m); // sem isto a mudança nunca sai deste aparelho") == 1
    and novo.count("marcarSubarvoreTarefaAlterada(t); // sem isto a mudança nunca sai deste aparelho") == 1
    and novo.count("r.atualizadoEm = agoraSync(); // sem isto a mudança nunca sai deste aparelho") == 1)
chk("a limpeza da copia antiga na nuvem continua intacta",
    novo.count("MUDANÇA DE ENDEREÇO") == orig.count("MUDANÇA DE ENDEREÇO"))
chk("o anti-eco do download continua intacto",
    novo.count("function onedriveRegistrarAssinaturaDeDownload(") == 1
    and len(re.findall(r"onedriveRegistrarAssinaturaDeDownload\(descritor, dados(?:, baseDoAutor)?\);", novo)) == len(re.findall(r"onedriveRegistrarAssinaturaDeDownload\(descritor, dados(?:, baseDoAutor)?\);", orig)))  # 24/12/2026: leva junto a versao de que o autor partiu

print("\n=== 16. EQUIPE COMPARTILHADA ENTRE APARELHOS ===")
for marca, n in [("const INSPETORES_PADRAO", 1), ("function getInspetoresRemovidos(", 1),
                 ("function inspetorDoProjeto(", 1), ("function gravarInspetorNoProjeto(", 1),
                 ("function montarPacoteEquipe(", 1), ("function aplicarPacoteEquipe(", 1),
                 ("async function onedriveSincronizarEquipe(", 1), ("function marcarEquipeAlterada(", 1)]:
    chk("'%s' x%d" % (marca, n), novo.count(marca) == n, "achei %d" % novo.count(marca))
chk("os dois inspetores padrao estao la, com id FIXO",
    novo.count('id:"insp-daniel-costa-goncalves"') == 1
    and novo.count('id:"insp-luiz-hermelino-araujo"') == 1
    and novo.count('{ id:uid(), nome:"Daniel Costa Gonçalves"') == 0)
chk("a equipe entra no ciclo automatico E na sincronizacao manual",
    novo.count("await onedriveSincronizarEquipe(!!onProgresso)") == 1
    and novo.count("await onedriveSincronizarEquipe(true)") == 1)
chk("usa a mesma pasta Config ja usada pela IA (nao inventa outra)",
    novo.count('const SUBPASTA_CONFIG_EQUIPE = SUBPASTA_BACKUP + "/Config";') == 1)
chk("a config de IA continua sincronizando como antes",
    novo.count("async function onedriveSincronizarConfigIA(") == 1
    and novo.count("await onedriveSincronizarConfigIA(") == orig.count("await onedriveSincronizarConfigIA("))
chk("a capa do laudo usa a reserva gravada no projeto",
    novo.count("const insp = inspetorDoProjeto(proj);") == 1
    and novo.count("getUsuariosInspetores().find(u=> u.id === proj.inspetorId)") == 0)
chk("remocao de inspetor deixa lapide (senao ele volta do outro aparelho)",
    novo.count("getInspetoresRemovidos()[d.uid] = agoraSync();") == 1
    and novo.count("getInspetoresRemovidos()[id] = agoraSync();") == 1)

print("\n=== 17. CONFIG DE IA MESCLADA POR UNIAO ===")
for marca, n in [("function getNormasRemovidas(", 1), ("function getPromptsEm(", 1),
                 ("function marcarPromptAlterado(", 1), ("function marcarChaveIAAlterada(", 1)]:
    chk("'%s' x%d" % (marca, n), novo.count(marca) == n, "achei %d" % novo.count(marca))
# apiKeyEm passou a vir de getApiKeyEm() (migracao da chave que ja existia).
chk("o pacote de IA leva carimbo por parte",
    all(novo.count(m) == 1 for m in ["apiKeyEm: getApiKeyEm(),",
                                     "promptsEm: { ...getPromptsEm() }",
                                     "normasRemovidas: { ...getNormasRemovidas() }"]))
# 3 = equipe + IA + lapides: as tres mesclagens por uniao usam exatamente o
# mesmo contrato de retorno. A de lapides entrou nesta entrega (secao 69).
chk("aplicarPacoteIA devolve {mudou, faltaNoRemoto} (nao mais booleano)",
    novo.count("return { mudou, faltaNoRemoto };") == 3
    and novo.count("if(Array.isArray(pacote.normas)) STATE.ui.normasIA = pacote.normas.filter(n=>n && n.texto);") == 0)
chk("a substituicao em bloco das instrucoes foi removida",
    novo.count("c.prompts = { ...IA_PROMPTS_PADRAO, ...p.prompts };") == 0)
# marcarChaveIAAlterada() passou a exigir o provedor (carimbo por provedor,
# ver secao 22) -- os 2 pontos de edicao (colar a chave / remover a chave)
# agora chamam com o provedor explicito, nao mais sem parametro nenhum.
chk("cada ponto de edicao carimba a parte certa",
    novo.count("marcarPromptAlterado(tipo);") == 1
    and novo.count("marcarChaveIAAlterada(getIAConfig().provedor);") == 1
    and novo.count("marcarChaveIAAlterada(provedor);") == 1
    and novo.count("getNormasRemovidas()[id] = agoraSync();") == 1)
chk("norma nova nasce com carimbo proprio",
    novo.count("criadoEm:agora, atualizadoEm:agora") == 1)
chk("o download reenvia a uniao quando ha algo so aqui",
    novo.count("if(r.faltaNoRemoto) marcarIAAlterada();") == 1)
chk("a sincronizacao da equipe (entrega anterior) continua intacta",
    novo.count("async function onedriveSincronizarEquipe(") == 1
    and novo.count("if(r.faltaNoRemoto) marcarEquipeAlterada();") == 1)

print("\n=== 18. APRENDER COM OS LAUDOS APROVADOS ===")
for marca, n in [("function refsTokens(", 1), ("function refsConjunto(", 1), ("function refsSemelhanca(", 1),
                 ("function laudoExemplosAprovados(", 1), ("function laudoRefsParaItem(", 1),
                 ("function laudoBlocoReferencias(", 1), ("function laudoEntradaComReferencias(", 1),
                 ("function laudoUsaReferencias(", 1), ("const REFS_IA_MAX = 3;", 1)]:
    chk("'%s' x%d" % (marca, n), novo.count(marca) == n, "achei %d" % novo.count(marca))
chk("so campos aplicados/editados viram exemplo",
    novo.count('if(g.st !== "ok" && g.st !== "edit") return;') == 1)
chk("a trava de assunto existe (tarefa/maquina iguais nao bastam)",
    novo.count("if(simTexto === 0 && simRisco === 0) return;") == 1)
chk("o item nunca e exemplo de si mesmo",
    novo.count("if(ex.id === item.risco.id) return;") == 1)
chk("as 4 camadas de geracao usam as referencias",
    novo.count('laudoEntradaComReferencias(item, "escopo"') == 1
    and novo.count('laudoEntradaComReferencias(item, "tarefa"') == 1
    and novo.count("laudoEntradaComReferencias(item, campo, orig, exemplos[campo])") == 1
    and novo.count("const comRefs = laudoEntradaComReferencias(item, campo, entrada,") == 1)
chk("o indice e montado uma vez por leva (nao por item)",
    novo.count('risco:laudoExemplosAprovados("risco"),  existente:laudoExemplosAprovados("existente"), solucao:laudoExemplosAprovados("solucao")') == 1)
chk("a origem fica gravada nos 4 campos",
    all(novo.count("if(patch.refs!==undefined) l.%sRefs = patch.refs;" % k) == 1
        for k in ["escopo", "tarefa", "risco", "solucao"]))
chk("a tela mostra de onde veio a sugestao",
    novo.count("<b>Baseada em:</b>") == 1 and novo.count("o laudo é assinado por você") == 1)
chk("o interruptor nasce ligado e viaja entre aparelhos",
    novo.count("if(c.usarReferencias===undefined) c.usarReferencias = true;") == 1
    and novo.count("usarReferencias:c.usarReferencias") == 1
    and novo.count('if(typeof p.usarReferencias === "boolean"') == 1)
_i = novo.find("const REFS_IA_MAX = 3;")
_bloco_refs = novo[_i:novo.find("function laudoGet(item, campo){", _i)]
chk("o motor de semelhanca nao chama nada de fora",
    all(m not in _bloco_refs for m in ["fetch(", "XMLHttpRequest", "http://", "https://"]))
chk("a regra de qual texto vai para o laudo NAO foi tocada",
    novo.count("function laudoTextoFinal(item, campo){") == 1
    and novo.count('if(g.st==="no") return laudoTextoOriginal(item, campo);') == 1)

print("\n=== 19. A DECISAO DO LAUDO SINCRONIZA ===")
chk("laudoSet carimba a entidade dona do campo",
    novo.count("function laudoCarimbarParaSincronizar(") == 1
    and novo.count("laudoCarimbarParaSincronizar(item, campo);") == 1)
chk("o carimbo usa o relogio logico",
    novo.count("if(alvo) alvo.atualizadoEm = agoraSync();") == 1)
chk("o carimbo esta DENTRO do laudoSet (nao espalhado nos botoes)",
    "laudoCarimbarParaSincronizar" in novo[novo.find("function laudoSet(item, campo, patch){"):
                                          novo.find("function laudoSet(item, campo, patch){") + 220])
chk("os pontos de decisao continuam existindo",
    all(novo.count(m) == 1 for m in ["laudoAplicar(rid, campo){", "laudoRecusar(rid, campo){",
                                     "laudoSalvarEdicao(rid, campo){", "laudoAprovarLinha(rid){"]))
chk("a regra de qual texto vai para o laudo NAO foi tocada (de novo)",
    novo.count('if(g.st==="no") return laudoTextoOriginal(item, campo);') == 1)

print("\n=== 20. RECUPERAR NORMAS SEM DESFAZER OS LAUDOS ===")
for marca, n in [("async function normasEmPontosDeRestauracao(", 1),
                 ("function recuperarNormasDoPonto(", 1),
                 ("async abrirRecuperarNormas(){", 1),
                 ("recuperarNormasDeIndice(i){", 1),
                 ("App.abrirRecuperarNormas()", 1)]:
    chk("'%s' x%d" % (marca, n), novo.count(marca) == n, "achei %d" % novo.count(marca))
_i = novo.find("function recuperarNormasDoPonto(")
_corpo = novo[_i:novo.find("function getNormasIA(", _i)]
chk("a recuperacao NAO encosta nos projetos",
    "projetosSimples" not in _corpo,
    "recuperarNormasDoPonto nao pode tocar em projetosSimples")
chk("a norma recuperada nasce carimbada (vence lapide e sincroniza)",
    "atualizadoEm: agoraSync()" in _corpo)
chk("lapide antiga nao barra a recuperacao",
    "delete removidas[n.id];" in _corpo)
chk("recuperar marca a IA para sincronizar",
    "marcarIAAlterada();" in novo[novo.find("recuperarNormasDeIndice(i){"):
                                  novo.find("recuperarNormasDeIndice(i){") + 520])
chk("restaurar ponto INTEIRO continua existindo e separado",
    novo.count("async function restaurarPontoDeRestauracao(") == 1)

print("\n=== 21. CONFIRMACAO, CHAVE COMPARTILHADA E DIAGNOSTICO ===")
_i = novo.find("restaurarPromptsIAPadrao(){")
_corpo = novo[_i:_i+700]
chk("restaurar instrucoes padrao pede confirmacao ANTES de apagar",
    "if(!confirm(" in _corpo
    and _corpo.find("if(!confirm(") < _corpo.find("getIAConfig().prompts = {...IA_PROMPTS_PADRAO}"))
chk("a confirmacao avisa que afeta os outros aparelhos", "TODOS os aparelhos" in _corpo)
# getApiKeyEm() virou um espelho do carimbo POR PROVEDOR (getApiKeysEm) do
# provedor ativo agora -- existe so para o pacote de sincronizacao continuar
# levando os 2 campos antigos (apiKey/apiKeyEm) tambem, para um aparelho
# ainda na versao anterior a chave-por-provedor continuar recebendo algo.
chk("a chave que ja existia ganha carimbo e passa a viajar",
    novo.count("function getApiKeyEm(") == 1
    and novo.count("porProvedor[pid] = getIAApiKey() ? agoraSync() : 0;") == 1
    and novo.count("apiKeyEm: getApiKeyEm(),") == 1
    and novo.count("const chaveLocalEm = getApiKeyEm();") == 1)
for marca in ["function onedriveDiagnosticoDados(", "function onedriveDiagnosticoTexto(",
              "function onedriveDiagnosticoInlineHtml(", "toggleDiagnosticoSync(){",
              "async copiarDiagnosticoSync(){", "${onedriveDiagnosticoInlineHtml()}"]:
    chk("'%s' x1" % marca, novo.count(marca) == 1, "achei %d" % novo.count(marca))
chk("o diagnostico explica o motivo de cada pendencia",
    all(m in novo for m in ["nunca subiu", "editado aqui depois do último envio",
                            "o texto subiu; as fotos sobem na próxima sincronização",
                            "arquivo ilegível na nuvem — ignorado"]))
_j = novo.find("function onedriveDiagnosticoDados(")
_diag = novo[_j:novo.find("function onedriveDiagnosticoTexto(", _j)]
_diag2 = _diag
chk("o diagnostico aparece na propria tela, sem janela sobreposta",
    novo.count("function onedriveDiagnosticoInlineHtml(") == 1
    and novo.count("${onedriveDiagnosticoInlineHtml()}") == 1
    and novo.count("toggleDiagnosticoSync(){") == 1)
chk("a versao antiga em janela foi REMOVIDA (sem caminho duplicado)",
    novo.count("onedriveDiagnosticoHtml") == 0 and novo.count("abrirDiagnosticoSync") == 0)
_k = novo.find("function onedriveDiagnosticoInlineHtml(")
_inline = novo[_k:novo.find("function onedriveStatusPendenteHtml(", _k)]
chk("erro ao montar o diagnostico e MOSTRADO, nao engolido",
    "}catch(e){" in _inline and "Não foi possível montar o diagnóstico." in _inline)
chk("o diagnostico le o log e separa as falhas com o motivo",
    all(m in _diag2 for m in ["STATE.logSincronizacao", "e.ok === false", "falha ao ENVIAR", "e.motivo"]))
chk("o diagnostico da o veredito travado x fila grande",
    novo.count("Nenhum envio concluiu.") == 1
    and novo.count("Os envios estão funcionando.") == 1)
chk("cada horario tem rotulo proprio (tentativa em x alterado em)",
    novo.count('quandoRot: "tentativa em"') == 1
    and novo.count('escapeHtml(x.quandoRot||"alterado em")') == 1)
chk("cada pendente mostra os DOIS carimbos (item x ultimo envio)",
    '"carimbo do item: "' in _diag2 and '" · registrado no último envio: "' in _diag2)
chk("acusa troca de endereco na nuvem a cada ciclo",
    "ENDEREÇO MUDOU" in _diag2 and "mudancaEndereco++" in _diag2
    and novo.count("trocando de endereço na nuvem a cada ciclo") == 1)
chk("acusa registro de envio mais novo que o item",
    "REGISTRO MAIS NOVO QUE O ITEM" in _diag2 and "carimboRegrediu++" in _diag2
    and novo.count("registro de envio mais novo que o próprio item") == 1)
chk("os contadores saem no pacote de dados",
    novo.count("mudancaEndereco, carimboRegrediu,") == 1)
chk("o diagnostico nao ESCREVE no log que ele mesmo le",
    "registrarEventoSync(" not in _diag2)
chk("a versao inline tambem e so leitura",
    all(m not in _inline for m in ["marcarAlterado(", "dbSet(", "onedriveEnviarBlob", "onedriveApagarBlob"]))
chk("o diagnostico e SO LEITURA (nao altera nem envia nada)",
    all(m not in _diag for m in ["marcarAlterado(", "dbSet(", "= agoraSync()",
                                 "onedriveEnviarBlob", "onedriveApagarBlob"]))

print("\n=== 22. JUNTAR ITENS DUPLICADOS ===")
for marca in ["function sincDuplicatasNaArvore(", "function sincJuntarDuplicata(",
              "function sincJuntarTodasDuplicatas(", "async juntarDuplicatasSync(){",
              "App.juntarDuplicatasSync()", "const SINC_FILHOS_DE"]:
    chk("'%s' x1" % marca, novo.count(marca) == 1, "achei %d" % novo.count(marca))
_r = novo.find("async juntarDuplicatasSync(){")
_rep = novo[_r:_r+1100]
chk("o reparo pede confirmacao ANTES de juntar",
    "if(!confirm(" in _rep and _rep.find("if(!confirm(") < _rep.find("sincJuntarTodasDuplicatas()"))
chk("cria ponto de restauracao antes de mexer",
    'await salvarPontoDeRestauracao("antes de juntar duplicatas")' in _rep)
_j = novo.find("function sincJuntarDuplicata(")
_jun = novo[_j:novo.find("function sincJuntarTodasDuplicatas(", _j)]
chk("fica a copia alterada por ultimo", "sort((a,b)=>" in _jun and "atualizadoEm" in _jun)
chk("os filhos da copia removida sao trazidos junto (nao perde dado)",
    "fica.obj[campo].push(f)" in _jun)
chk("o sobrevivente e carimbado para assumir o endereco",
    "fica.obj.atualizadoEm = agoraSync();" in _jun)
chk("o diagnostico aponta a causa",
    novo.count("esta é a causa da sincronização não terminar") == 1)
chk("a correcao que impede NOVAS duplicatas continua no lugar",
    all(novo.count('__moverItemEntrePais("%s"' % t) == 1 for t in ["area", "maquina", "tarefa", "risco"]))

print("\n=== 23. REPARO x FALHA, FILA DA NUVEM E TESTE DE IA ===")
chk("autocura e registrada como reparo, nao como erro",
    'direcao==="up" && ok===false && !reparo' in novo
    and novo.count('rotuloCaminhoSync(reg.pasta), true)') == 2)
chk("o diagnostico separa reparo de falha",
    "e.ok === false && !ehReparo(e)" in novo
    and "log.filter(ehReparo)" in novo
    and novo.count("Correções automáticas (não são erros)") == 1)
_lf = novo.find("limparFilaNuvem(){")
chk("limpar fila da nuvem existe, confirma e nao toca em dado",
    novo.count("limparFilaNuvem(){") == 1
    and novo.count("App.limparFilaNuvem()") == 1
    and "if(!confirm(" in novo[_lf:_lf+900]
    and "projetosSimples" not in novo[_lf:_lf+900])
chk("NAO afirma que a OpenAI bloqueia o navegador (era falso)",
    "A OpenAI bloqueia chamadas feitas direto do navegador" not in novo
    and "a OpenAI costuma bloquear chamadas feitas direto pelo navegador" not in novo)
chk("o teste de IA nomeia o provedor e separa rede de chave errada",
    "Não foi possível falar com ${preset.nome}" in novo
    and "a chave nem chegou a ser verificada" in novo)

print("\n=== 24. DIAGNOSTICO COERENTE COM A LINHA DE CIMA ===")
_dd = novo[novo.find("function onedriveDiagnosticoDados("):novo.find("function onedriveDiagnosticoTexto(")]
chk("le tambem a foto da ultima verificacao da nuvem",
    "STATE.oneDriveStatusPendente" in _dd and "totalReceber" in _dd and "fotosReceber" in _dd)
chk("'nada pendente' exige as DUAS contas zeradas",
    novo.count("&& !d.nuvem.itens && !d.nuvem.fotos;") == 1)
chk("mostra o que a nuvem tem e ainda nao chegou",
    novo.count("Encontrado na nuvem, ainda não recebido") == 1)
chk("registro antigo de autocura nao conta mais como falha",
    "const ehReparo = " in novo and "/reenvio agenda/i.test(e.motivo" in novo
    and novo.count("!ehReparo(e)") == 3)
chk("o texto copiavel separa as duas contas de recebimento",
    novo.count("ENCONTRADO NA NUVEM, AINDA NAO RECEBIDO") == 1
    and novo.count("PARA RECEBER — FILA LOCAL") == 1)

print("\n=== 25. ENDERECO DA API SEMPRE DO PROVEDOR ===")
chk("existe um unico calculo do endereco-base",
    novo.count("function iaEndpointBase(") == 1
    and novo.count("const endpointBase = iaEndpointBase(cfg, preset);") == 3)
chk("o calculo antigo (que aceitava endereco errado) foi removido",
    "const endpointBase = (cfg.endpoint || preset.endpoint" not in novo)
_ie = novo.find("function iaEndpointBase(")
chk("so o modo Personalizado usa endereco proprio",
    'cfg.provedor === "personalizado"' in novo[_ie:_ie+420])
chk("a configuracao se conserta sozinha ao ser lida",
    'if(c.provedor !== "personalizado")' in novo
    and "if(c.endpoint !== preset.endpoint) c.endpoint = preset.endpoint;" in novo)

print("\n=== 26. NORMAS EM PDF CHEGAM DE FORMA UTIL ===")
chk("os trechos de TODAS as normas disputam o mesmo ranking",
    novo.count("function normasTrechosEscolhidos(") == 1
    and "let orcamento = NORMAS_IA_LIMITE_CARACTERES;" not in novo
    and "NORMAS_IA_LIMITE_CARACTERES / normas.length" not in novo)
chk("a norma e dividida em pedacos e o relevante e escolhido",
    novo.count("function normasPedacos(") == 1
    and "refsSemelhanca(alvo, refsConjunto(p))" in novo)
chk("a tela de conferencia usa o MESMO calculo da geracao",
    novo.count("function conferirNormasHtml(") == 1
    and novo.count("normasTrechosEscolhidos(exemplo, NORMAS_IA_LIMITE_CARACTERES)") == 1
    # 2 = o botao que abre + o "Fechar" de dentro do proprio bloco
    and novo.count("App.toggleConferirNormas()") == 2)
chk("a conferencia explica a norma que ficou de fora",
    novo.count("Sem trecho relacionado desta vez") == 1)
chk("o trecho e escolhido pelo texto que a IA vai reescrever",
    novo.count(': contextoNormasIA(textoUsuario));') == 1)
chk("a revisao de portugues nao recebe trecho de norma",
    novo.count('const IA_TIPOS_SEM_NORMAS = ["revisao_pt"];') == 1
    and novo.count('IA_TIPOS_SEM_NORMAS.indexOf(tipo) >= 0 ? "" :') == 1)
# 2 = a definicao da funcao + o UNICO ponto que monta o prompt (chamarIA).
# Um terceiro significaria alguem montando prompt por fora, sem as normas.
chk("existe um unico ponto montando o prompt com as normas",
    novo.count("contextoNormasIA(") == 2)
chk("norma desativada continua fora",
    "filter(n=>n.ativo!==false && n.texto)" in novo)

print("\n=== 27. MODAL DE CRIACAO DE RISCO (BLOCO 1) ===")
_rm = novo.find("function renderModalEntidade(){")
_rmc = novo[_rm:_rm+1400]
chk("a rolagem do modal e guardada ANTES de redesenhar",
    "const rolagem = anterior ? anterior.scrollTop : 0;" in _rmc
    and _rmc.find("const rolagem") < _rmc.find("abrirOverlay(html)"))
chk("e devolvida depois", "novo.scrollTop = rolagem;" in _rmc)
chk("selects fora de .field entram nas regras de largura",
    ".field select,.medida-box select,.mitig-box select{width:100%;max-width:100%" in novo
    and ".field select.sp-select-sm,.medida-box select.sp-select-sm,.mitig-box select.sp-select-sm" in novo)
chk("a regra antiga, que so pegava .field, nao ficou para tras",
    novo.count(".field select{width:100%;background:var(--surface)") == 0)
chk("o quadro se chama Solucao",
    novo.count("${ic('warn')} Solução</div>") == 1
    and novo.count("${ic('warn')} Mitigação proposta</div>") == 0)
chk("o nome do risco junta evento e componente",
    novo.count("function montarNomeRisco(") == 1
    and "const nomeSugerido = montarNomeRisco(r);" in novo)
chk("nome escrito a mao nunca e sobrescrito",
    'nomeAtual === String(r.nomeAuto||"").trim()' in novo)

print("\n=== 28. BARRA INFERIOR COM O TECLADO ABERTO ===")
chk("existe o vigia da janela visivel",
    novo.count("function vigiarTeclado(){") == 1
    and "window.visualViewport" in novo)
chk("o corte evita confundir com a barra de endereco",
    "(window.innerHeight - vv.height) > 140" in novo)
chk("a classe some quando o teclado fecha",
    'classList.toggle("teclado-aberto", agora)' in novo)
chk("a barra e os botoes flutuantes somem com o teclado",
    "html.teclado-aberto .bottomnav," in novo
    and "html.teclado-aberto .fab-wrap," in novo
    and "html.teclado-aberto .laudo-fab{display:none!important;}" in novo)
# Ate 27/08/2026 esta checagem exigia "if(!vv) return;" no inicio de
# vigiarTeclado. Isso saiu de proposito: com a saida antecipada, os OUTROS
# sinais (foco num campo, giro da tela, volta ao app) tambem eram descartados.
# Agora, sem visualViewport, "encolheu" e sempre false -> a barra fica sempre
# visivel, que e o MESMO desfecho seguro, mas sem desligar o resto.
_vt = novo[novo.find("function vigiarTeclado(){"):]
_vt = _vt[:_vt.find(chr(10) + "})();")]
chk("sem visualViewport (computador/navegador antigo) a barra fica SEMPRE visivel",
    "const encolheu = vv ? (window.innerHeight - vv.height) > 140 : false;" in _vt
    and "if(!vv) return;" not in _vt)
chk("a barra so some quando ha DE FATO um campo em edicao -- nao so pela altura da tela",
    "const agora = encolheu && campoEmEdicao();" in _vt
    and "function vigiarTeclado" in novo)
chk("existe rede de seguranca: evento perdido custa 1s, nunca a barra sumida de vez",
    "setInterval(avaliar, 1000);" in _vt)
chk("o foco entrando e saindo tambem reavalia (o sinal que realmente importa)",
    'document.addEventListener("focusin", avaliar);' in _vt
    and 'document.addEventListener("focusout", ()=>setTimeout(avaliar, 60));' in _vt)

print("\n=== 29. MONTAGEM DO RISCO (BLOCO 2a) ===")
chk("o nome do risco usa os quatro itens",
    novo.count("function montarNomeRisco(") == 1
    and all(m in novo[novo.find("function montarNomeRisco("):novo.find("function montarNomeRisco(")+900]
            for m in ["r.evento", "r.componente", "r.local", "r.parteCorpo"]))
chk("nome e descricao usam a MESMA regra de virgula",
    novo.count('nome += (comp ? ", " : " ") + seq.join(", ");') == 1
    and novo.count('const emenda = seq.length ? (comp ? ", " : " ") + seq.join(", ") : "";') == 1)
chk("a regra antiga da descricao (cabeca === 'Risco') saiu",
    'cabeca === "Risco" ? " " : ", "' not in novo)
_ff = novo.find("function formRiscoSHtml(){")
_ffc = novo[_ff:_ff+1600]
chk("o campo do nome fica DEPOIS do quadro de montagem",
    _ffc.find("${blocoMontadorRiscoHtml(r)}") < _ffc.find('id="risco-nome-input"')
    and _ffc.find("${blocoMontadorRiscoHtml(r)}") > 0)
chk("todo evento tem explicacao curta",
    len(re.findall(r'\{ v:"[^"]+",\s*\n?\s*gpd:"[^"]+",\s*\n?\s*desc:"', novo)) >= 19)
chk("o icone de informacao dos eventos existe e abre o painel",
    novo.count("App.toggleInfoEventos()") == 1
    and novo.count("toggleInfoEventos(){") == 1
    and "let __infoEventosAberto = false;" in novo)

print("\n=== 30. MITIGACAO EXISTENTE SEPARADA DA SOLUCAO (BLOCO 2b) ===")
chk("a marcacao do que existe virou lista, com os dois campos novos",
    novo.count("function medidasExistentesDe(") == 1
    and novo.count("function outrosExistentesDe(") == 1
    and "r.medidasExistentes = lista;" in novo
    and "r.medidasExistentesOutros = lista;" in novo)
chk("o formato antigo (uma medida so) continua sendo lido",
    'const antiga = String(r.medidaExistenteTipo||"").trim();' in novo
    and "return antiga ? [antiga] : [];" in novo)
chk("o seletor unico e o botao do fluxo antigo sairam de cena",
    "onDraftMedidaExistente('tipo'" not in novo
    and "App.aplicarTextoMedidaExistente()" not in novo
    and "aplicarTextoMedidaExistente(){" not in novo)
chk("as tres acoes de marcar gravam o rascunho e reescrevem o texto",
    novo.count("sincronizarDescMedidaExistente(r);\n    gravarDraftPersistente();") == 5)
chk("o texto so e reescrito enquanto for automatico",
    novo.count('atual === String(r.descMedidaAuto||"").trim()') == 1
    and novo.count("function sincronizarDescMedidaExistente(") == 1)
chk("o texto do conjunto junta frases e nao repete norma",
    novo.count("function medidaTextoExistenteMulti(") == 1
    and 'let corpo = partes.join("; ");' in novo
    and "if(ref && refs.indexOf(ref) < 0) refs.push(ref);" in novo
    and 'refs.join(" e na ")' in novo)
chk("medidas que so existem como proposta ficam fora do que ja existe",
    novo.count("function medidasParaExistente(") == 1
    and novo.count("soProposta:true") == 9)  # 24/09/2026: 8 -> 9 (rampa so existe como proposta)
chk("a IA da Solucao recebe a proposta e o que existe como contexto",
    novo.count("function laudoEntradaSolucao(") == 1
    and novo.count('chamarIAResiliente("mitigacao_xlsx", laudoEntradaSolucao(') == 2
    and "COMPLEMENTAR ou CORRIGIR" in novo)
chk("o gerador antigo continua gravando no campo que leu",
    'chamarIA("mitigacao", medidaExistente ? item.risco.descMedida' in novo)
_qe = novo.find("function laudoBlocoExistenteHtml(")
chk("a revisao tem um quadro so de leitura do que ja existe",
    _qe > 0
    and "onclick" not in novo[_qe:novo.find("function laudoBlocoMedidaExistenteEditavelHtml(")])
# As duas checagens que existiam aqui ("chamada dentro de laudoBlocoCampo" e
# "vem antes do texto de campo, DENTRO do mesmo cartao") travavam a
# arquitetura ANTIGA -- os dois quadros num cartao so. Isso mudou na secao
# 46: cada um ganhou cartao proprio, e a ordem passou a ser garantida no
# LOOP da tela, nao mais dentro de laudoBlocoCampo. As checagens novas dessa
# mudanca moram na secao 46 -- nao reaproveitar as antigas aqui.
chk("sem proposta escrita, a revisao avisa em vez de esconder",
    "const solucaoSemProposta = campo===\"solucao\"" in novo
    and "Sem proposta, o laudo repete" in novo)
# Esta checagem travava a regra ANTIGA (medidaImplementada decidindo qual
# campo usar) como se fosse a correta. Era o proprio bug corrigido na secao
# 44: com mitigacao marcada, a coluna AT trocava a proposta do inspetor pela
# descricao do que ja existe mesmo com uma proposta de verdade escrita. A
# checagem da regra atual (proposta sempre, descMedida so como ultimo
# recurso) mora na secao 44 — nao reaproveitar o texto antigo aqui.
chk("o texto do laudo (coluna AT) usa a regra atual, nao a antiga travada aqui por engano",
    'return (item.risco.medidaImplementada==="Sim") ? (item.risco.descMedida||"") : (item.risco.sugestaoMitigacao||"");' not in novo)

print("\n=== 31. CAIXA DE TEXTO EXPANSIVEL, REVISAO E APLICAR EM VARIOS (BLOCO 3) ===")
# O botao tem de nascer SO no JS. Se algum dia aparecer "ta-caixa"/"ta-botao"
# escrito dentro de um template de tela, quer dizer que alguem comecou a
# repetir isso a mao — e a proxima caixa nova vai sair sem botao.
chk("nenhuma tela precisou ser alterada para ganhar o botao",
    novo.count('document.querySelectorAll("textarea:not([data-ta])")') == 1
    and novo.count('caixa.className = "ta-caixa";') == 1
    and '<div class="ta-caixa"' not in novo
    and 'class="ta-botao"' not in novo)
_te = novo.find("function taExpandir(")
_tec = novo[_te:novo.find("function prepararTextareas(")]
chk("o espacador entra antes de a caixa virar fixa",
    _tec.find("caixa.getBoundingClientRect().height") < _tec.find('caixa.classList.add("expandida")')
    and _tec.find("caixa.getBoundingClientRect().height") > 0)
chk("o fundo escuro nunca fica preso na tela",
    "!document.body.contains(__taCaixaAberta)" in novo
    and 'if(e.key === "Escape" && __taCaixaAberta) taRecolher();' in novo)
chk("a caixa aberta fica na frente do modal",
    ".ta-caixa.expandida{position:fixed;left:10px;right:10px;top:10px;bottom:10px;z-index:4001" in novo
    and ".ta-fundo{position:fixed;inset:0;" in novo)
chk("a rede de seguranca da revisao esta inteira",
    all(novo.count("function %s(" % f) == 1 for f in
        ["revisaoPtPalavras", "revisaoPtNumeros", "revisaoPtLimpar", "revisaoPtSemelhanca", "revisaoPtAceitavel"])
    and novo.count("async function corrigirPortuguesIA(") == 1)
chk("numero trocado e texto reescrito nao passam",
    "if(revisaoPtNumeros(orig) !== revisaoPtNumeros(novo)) return false;" in novo
    and "if(Math.abs(a.length - b.length) > 1) return false;" in novo
    and 'revisaoPtSemelhanca(a.join(" "), b.join(" ")) >= 0.85' in novo)
chk("sem IA ou com falha, vale o texto do engenheiro",
    "if(!getIAApiKey()) return base;" in novo
    and "catch(e){ return base; }" in novo
    and "revisaoPtAceitavel(base, novo) ? novo : base" in novo)
chk("aplicar (individual, sugestao ou linha inteira) dispara a revisao",
    novo.count("async laudoAplicar(rid, campo){") == 1
    and novo.count("async laudoValidar(rid, campo){") == 1
    and novo.count("async laudoAprovarLinha(rid){") == 1
    and novo.count("App.laudoRevisarPortugues(rid, campo)") == 2)
chk("o titulo do risco e revisado uma vez so, junto do campo do risco",
    novo.count("async function laudoRevisarTextoEtitulo(") == 1
    and 'if(campo === "risco"){' in novo)
chk("a trava de nivel do aplicar-em-varios existe e cobre os quatro campos",
    'const LAUDO_NIVEL_CAMPO = { escopo:"maquina", tarefa:"tarefa", risco:"risco", solucao:"risco" };' in novo
    and novo.count("function laudoAlvosReplicar(") == 1
    and 'if(nivel==="maquina" && o.maquina.id === item.maquina.id) return;' in novo)
chk("so ha agrupamento por um nivel acima do destino",
    novo.count("const LAUDO_AGRUPAR_POR = {") == 1
    and novo.count('{k:"tarefa",rot:"Tarefa"}') == 1)
chk("a marcacao sobrevive a troca de agrupamento",
    '__laudoReplicaSel.has(a.chave)?"checked":""' in novo
    and "__laudoReplicaSel.add(el.value)" in novo)
chk("abrir a lista comeca sem nada marcado",
    "__laudoReplicaSel = new Set();\n    abrirOverlay(laudoSheetReplicarHtml(item, campo));" in novo)
chk("substituir texto existente e avisado antes",
    "Já tem texto — será substituído" in novo)
chk("o botao de aplicar em varios so aparece com texto decidido",
    'if((st==="ok"||st==="edit") && String(laudoTextoFinal(item, campo)||"").trim())' in novo)

print("\n=== 32. QUADRO DE ORIGEM E LOGOTIPO DO LAUDO ===")
chk("numa folha em coluna so a lista encolhe",
    ".sheet-col>*{flex-shrink:0;}" in novo
    and ".sheet-col>.sheet-rolagem{flex:1 1 auto;min-height:0;overflow:auto;}" in novo
    # Tres: aplicar em varios, copiar de outro e o modal de exportacao.
    and novo.count('class="sheet sheet-col"') == 3
    and novo.count('class="sheet-rolagem"') == 3)
chk("o quadro do texto de origem nao encolhe e tem teto",
    ".rep-origem{flex:0 0 auto;" in novo
    and "max-height:30vh" in novo
    and "@media (max-height:700px){ .rep-origem{max-height:22vh;} }" in novo)
chk("nao sobrou o estilo em linha que espremia o quadro",
    'id="laudoReplicaLista" style="overflow:auto;flex:1;min-height:0"' not in novo
    and 'style="max-height:96px;overflow:auto' not in novo)
# JPEG nao tem canal alfa: pixel transparente vira PRETO. Era a causa do
# logotipo com fundo preto e da capa estragada.
chk("o logotipo sai em PNG e a foto continua em JPEG",
    novo.count("function comprimirLogoPNG(") == 1
    and 'canvas.toDataURL("image/png")' in novo
    and 'canvas.toDataURL("image/jpeg", quality||0.7)' in novo
    and "comprimirLogoPNG(arq, 600)" in novo
    and "comprimirImagem(input.files[0], 600, 0.92)" not in novo)
_cl = novo.find("function comprimirLogoPNG(")
_clc = novo[_cl:novo.find("function comprimirImagem(", _cl)]
chk("nada e pintado atras do logotipo antes de salvar",
    "fillRect" not in _clc and "fillStyle" not in _clc and "image/jpeg" not in _clc)
chk("PNG pesado e reduzido, nao convertido",
    "const LOGO_LIMITE_BYTES = " in novo
    and "saida.length <= LOGO_LIMITE_BYTES" in novo)
chk("logotipo no formato antigo e reconhecido e avisado",
    "function logoSemTransparencia(src){" in novo
    and "Este logotipo está sem transparência" in novo)
chk("da para trocar e remover o logotipo depois de enviado",
    novo.count("lpRemoverLogo(){") == 1
    and novo.count("App.lpRemoverLogo()") == 1
    and '${logoPadrao()? "Trocar" : "Enviar"} logotipo (PNG)' in novo
    and "App.lpAbrirLogo()" in novo
    and "lp-logo-previa" in novo)
chk("remover deixa vazio (a uniao com a nuvem traria de volta uma chave ausente)",
    'getMecseteConfig().logoLaudo = "";' in novo
    and "delete getMecseteConfig().logoLaudo" not in novo)
chk("trocar e remover carimbam para sincronizar e forcam remontar",
    # Cinco carimbos de sincronizacao: logotipo (enviar/remover), figura do
    # processo (enviar/remover) e o texto do rodape. A ASSINATURA nao entra
    # nesta conta de proposito -- ela nao sincroniza (secao 121).
    # Seis invalidacoes do laudo montado: as quatro imagens acima mais as duas
    # da assinatura, que aparece no documento como as outras.
    # 28/10/2026: 5 -> 7, + os dois da edicao direto no laudo (secao 200).
    len(re.findall(r"STATE\.ui\.mecseteEm = agoraSync\(\);\s*\n\s*marcarEquipeAlterada\(\);", novo)) == 7
    and novo.count('cacheFoto.clear(); __lpPaginas = []; __lpHtml = "";') == 6)

print("\n=== 33. INVENTARIO DE MAQUINAS: COLUNAS FIXAS E TIPO DO EQUIPAMENTO ===")
# O inventario sai em varias tabelas (uma por maquina, para poder paginar).
# Tabela HTML calcula largura pelo proprio conteudo: sem table-layout:fixed +
# o MESMO colgroup em todas, cada linha inventa a sua e nada alinha.
# 02/09/2026: onze larguras escritas + a decima segunda CALCULADA (secao 119).
# Doze escritas a mao somavam exatamente a largura da pagina, sem sobrar o 1px
# da borda que fecha a tabela.
chk("colunas fixas e iguais em todas as tabelas do inventario",
    bool(re.search(r"const INV_COLS_BASE = \[\d+(?:, ?\d+){10}\];", novo))
    and "const INV_COLS = INV_COLS_BASE.concat(" in novo
    and novo.count("${invColgroup}") == 2
    and ".lp-inv{width:100%;table-layout:fixed;" in novo)
# A soma tem de bater com a pagina em que a tabela e IMPRESSA. Desde que o
# inventario passou a sair deitado, essa pagina e a A4 em paisagem (297mm).
_m_cols = re.search(r"const INV_COLS_BASE = \[([^\]]+)\]", novo)
chk("as larguras CABEM na pagina deitada, com folga para a borda de fechamento",
    bool(_m_cols)
    and sum(int(x.strip()) for x in _m_cols.group(1).split(",")) == 947
    and 947 + ((1123 - 53*2 - 2) - 947) <= (1123 - 53*2) - 2)
chk("nao sobrou largura em linha brigando com o colgroup",
    '<th style="width:96px">Imagem</th>' not in novo
    # Desde 27/08/2026 esta regra ganhou "position:relative" (ancora do
    # checkbox de ocultar equipamento, ver secao 101/102) -- o padding em si,
    # que e o que esta checagem prova, continua intacto.
    and ".lp-inv td.foto{padding:2px" in novo)
chk("a coluna Descricao passou a ser o TIPO nos dois lugares",
    "<td>${esc(tipoEquipamento(m))}</td>" in novo
    and "xlsmCellTexto(`D${rowNum}`,S.D, tipoEquipamento(maquina))" in novo
    and "xlsmCellTexto(`D${rowNum}`,S.D, maquina.descricao)" not in novo)
chk("o campo novo existe, tem lista e aceita Outro",
    novo.count("const TIPOS_EQUIPAMENTO = [") == 1
    and novo.count("function tipoEquipamento(") == 1
    and novo.count("function tipoSugeridoDaMaquina(") == 1
    and 'selectOptions(TIPOS_EQUIPAMENTO, m.tipoEquip, true, "Outro (especificar)")' in novo
    and "App.setDraftField('tipoEquipOutro', this.value)" in novo)
chk("a descricao longa continua existindo (vai para o corpo do laudo)",
    "App.setDraftField('descricao', this.value)" in novo
    and novo.count("m.descricao") >= 1)
# A capa pinta o logotipo inteiro de branco por filtro. Com PNG transparente
# isso da o resultado certo; o filtro NAO pode sumir.
chk("o logotipo da capa continua saindo todo branco",
    novo.count("filter:brightness(0) invert(1)") == 1
    and ".lp-capa-lat .lp-logo{filter:brightness(0) invert(1)" in novo)

print("\n=== 34. PAINEL DE PROGRESSO COM PARADA ===")
chk("o painel existe inteiro",
    all(novo.count("function %s(" % f) == 1 for f in
        ["progressoTempo", "progressoAbrir", "progressoDesenhar", "progressoAtualizar",
         "progressoFechar", "progressoCancelado"])
    and novo.count("progressoParar(){") == 1)
chk("fica acima de modal e de caixa de texto expandida",
    ".prog-fundo{position:fixed;inset:0;z-index:5000;" in novo)
chk("dois painies nao se empilham nem se fecham entre si",
    "if(__progresso){ __progresso.titulo = titulo; progressoDesenhar(); return false; }" in novo
    and "if(meu === false) return;" in novo)
chk("a estimativa so aparece com pelo menos dois itens medidos",
    "p.feito >= 2 && p.total > p.feito" in novo
    and "decorrido/p.feito*(p.total-p.feito)" in novo)
# 29/09/2026: +1 (4->5) com o ramo novo de "So Inventario de Maquinas" em
# _exportarSimplesXLSXFotosReal, que repete o mesmo padrao de checar a
# cada area do loop.
chk("parar sai antes da proxima chamada, nao no meio de uma",
    "__progresso.cancelado = true;" in novo
    and novo.count("if(progressoCancelado()) break;") == 6)  # 24/12/2026: +1, entre os lotes dos pontos de restauracao
# Excel, Word, a geracao de textos e (desde 26/08/2026) a recuperacao de
# fotos perdidas. Sem finally o painel ficaria preso na tela — exatamente o
# defeito do aviso que se renovava sozinho.
chk("o painel fecha em qualquer desfecho",
    len(re.findall(r"\}\s*finally\s*\{[^}]*progressoFechar", novo)) == 6 and novo.count("ctl.soltar(); progressoFechar(dono); }") == 1  # 11/12/2026: +1, o backup completo; 27/12/2026: +1, fotos por area
    and novo.count("}finally{ progressoFechar(meu); }") == 1
    and novo.count("progressoFechar(painelExport)") == 1
    and novo.count("progressoFechar(painelWord)") == 1
    and novo.count("finally{ progressoFechar(meuPainel); }") == 1
    and novo.count("finally{\n      ctl.soltar();\n      progressoFechar(souDono);\n    }") == 1)
# 29/09/2026: +1 (3->4), mesmo ramo novo do "So Inventario de Maquinas" acima.
chk("exportacao parada nao entrega arquivo pela metade",
    novo.count('if(progressoCancelado()){ toast("Exportação parada') == 4)
chk("os avisos repetidos por item sairam do caminho",
    "Escrevendo textos da IA… ${i}/${total}" not in novo
    and "Gerando Excel… área ${i+1}" not in novo
    and "Gerando Word… área ${i+1}" not in novo
    and len(re.findall(r"gerarLaudoIAItens\([a-zA-Z]+, null, \{ refazer:(?:true|false) \}\)", novo)) == 5)

print("\n=== 35. INVENTARIO EM PAGINA DEITADA ===")
chk("geometria propria da pagina deitada",
    "const UTIL_L_P = PAG_A - MARGEM * 2;" in novo
    and "const UTIL_A_P = PAG_L - MARGEM * 2 - ROD_A;" in novo
    and "const MAX_A_P  = Math.floor(UTIL_A_P * 0.98);" in novo)
# Medir em pe um bloco que sai deitado daria altura errada e a pagina
# estouraria; e nao existe meia pagina deitada, entao trocar de orientacao
# tem de fechar a pagina anterior.
chk("cada bloco e medido na largura em que vai ser impresso",
    'med.style.width = (deitada ? UTIL_L_P : UTIL_L) + "px";' in novo
    and "const teto = deitada ? MAX_A_P : MAX_A;" in novo)
chk("trocar de orientacao fecha a pagina",
    "if(deitada !== orient){ fechar(); orient = deitada; }" in novo
    and "paginas.push({ blocos:atual, paisagem:orient })" in novo)
chk("so o inventario pede pagina deitada",
    novo.count("paisagem:true") == 2
    and "quebrarAntes:true, paisagem:true" in novo)
chk("CSS e @page da pagina deitada",
    ".lp-pagina.lp-paisagem{width:${PAG_A}px;height:${PAG_L}px}" in novo
    and ".lp-paisagem .lp-corpo{height:${UTIL_A_P}px}" in novo
    and "@page paisagem{size:A4 landscape;margin:0}" in novo
    and ".lp-pagina.lp-paisagem{page:paisagem}" in novo
    and '${p.paisagem?" lp-paisagem":""}' in novo)
# 26/10/2026: atualizado de proposito -- com as paginas lado a lado a largura do documento vem de lpDocMedidas,
# que garante ao menos a largura da folha deitada quando ela existe.
chk("a previa comporta a pagina deitada",
    'id="lpDoc" style="transform:scale(${zoom});width:${med.larg}px"' in novo
    and "paginas.some(p=> p.paisagem) ? PAG_A : 0" in novo)
chk("a instrucao de impressao avisa para nao forcar paisagem",
    "Deixe a orientação em Retrato." in novo)
chk("a coluna Local nao repete mais o nome da area",
    '<td${lpEd("mq:" + m.id + ":local")}>${esc(m.local||it.area.local||"")}</td>' in novo
    and '${esc(m.local||it.area.nome||"")}' not in novo)

print("\n=== 36. RODAPE CENTRALIZADO E DEDUCAO DO TIPO ===")
# Com flex:1 so no meio, o logotipo se centralizava no espaco que sobrava
# entre o numero da pagina (5px) e os dados do engenheiro (158px) — 76px a
# esquerda do centro real. Bases iguais nos dois lados resolvem.
chk("logotipo do rodape no centro da pagina",
    ".lp-rodape .lp-num{flex:1 1 0;min-width:0;" in novo
    and ".lp-rodape .lp-eng{flex:1 1 0;min-width:0;" in novo
    and ".lp-rodape .lp-marca{flex:0 0 auto;text-align:center}" in novo
    and ".lp-rodape .lp-marca{text-align:center;flex:1}" not in novo)
chk("a deducao do tipo nao deixa conjuncao solta",
    "const par = /^(.*?)\\s+[A-Z]$/.exec(limpo);" in novo
    and "if(par && !/\\s(e|ou)$/i.test(par[1])) limpo = par[1].trim();" in novo)

print("\n=== 37. GRAFICO DE RISCO CONFERIDO E CARTAO DO RISCO ===")
# Sao DOIS graficos. Na NBR 14153 (Figura B.1) o ramo S1 nao se divide em F e
# P: vai direto para a Categoria 1. Na ISO 13849-1 (Anexo A) S1 se divide e
# gera PLr a/b/b/c. Conferido nas normas em 11/08/2026.
chk("o ramo S1 inteiro cai na Categoria 1",
    all(('"S1F%dP%d": { plr:"%s", cat:"1" }' % (f,p,x)) in novo
        for f,p,x in [(1,1,"a"),(1,2,"b"),(2,1,"b"),(2,2,"c")]))
chk("o ramo S2 segue a Figura B.1",
    '"S2F1P1": { plr:"c", cat:"2" }' in novo
    and '"S2F1P2": { plr:"d", cat:"3" }' in novo
    and '"S2F2P1": { plr:"d", cat:"3" }' in novo
    and '"S2F2P2": { plr:"e", cat:"4" }' in novo)
chk("a tabela registra a procedencia de cada coluna e o aviso saiu",
    novo.count("const PLR_GRAFICO = {") == 1
    and "ABNT NBR 14153:2022, Figura B.1" in novo
    and "ISO 13849-1:2023, Anexo A" in novo
    and "NÃO derive uma coluna da outra" in novo
    and "ATENÇÃO: TABELA A CONFERIR CONTRA AS NORMAS ANTES DE ASSINAR" not in novo)
chk("o risco virou cartao e o cabecalho de colunas saiu",
    # A partir de 27/08/2026 a div do risco ganhou uma classe condicional
    # (lp-oculto, ferramenta de selecao do laudo) -- por isso o literal exato
    # '<div class="lp-rc">' saiu do codigo-fonte (so aparece assim RENDERIZADO,
    # quando r.ocultoLaudo e falso). O que importa aqui continua provado: e
    # cartao (classe lp-rc, com ou sem sufixo), nao mais a tabela antiga.
    re.search(r'<div class="lp-rc\$?\{?', novo) is not None
    and '<th style="width:196px">HRN</th>' not in novo)
chk("o PLr fica a direita da tabela do HRN",
    novo.find('<div class="lp-rc-hrn">') < novo.find('<div class="lp-rc-plr">')
    and ".lp-rc-plr{flex:0 0 156px;border-left:1px solid #8A8CA3" in novo)
chk("as fotos saem sem legenda e sao no maximo duas",
    'const fotos = (typeof laudoFotosDoRiscoNoLaudo === "function" ? laudoFotosDoRiscoNoLaudo(r, it.maquina) : [r.foto, (r.fotosOutras||[])[0]]).filter(Boolean);' in novo  # 04/12/2026: escolha feita na revisao; 06/12/2026: + foto do equipamento
    and "fotos.slice(0,2)" in novo
    and "DETALHE DO RISCO" not in novo
    and ".lp-rc-leg{" not in novo
    and '${evsOk.length? `<div class="lp-rc-col ev">' in novo)

print("\n=== 38. TELA IMPRIMIR, ROLAGEM E AJUSTES DO CARTAO ===")
# render() troca o innerHTML inteiro e isso zera o scroll. Como a sincronizacao
# redesenha sozinha de tempos em tempos, a pagina pulava para o topo no meio da
# leitura. Sao 132 chamadas de render() — a correcao tem de ficar dentro dele.
chk("a rolagem e devolvida quando continua a mesma tela",
    "const mesmaTela = (chave === __telaDesenhada);" in novo
    and "if(mesmaTela && rolagem) window.scrollTo(0, rolagem);" in novo
    # 4 a partir do modulo Checklist: ganhou seu proprio caminho de saida de
    # render() (mesmo padrao do Completo/Simplificado), entao devolverRolagem()
    # e chamado ali tambem.
    and novo.count("devolverRolagem()") == 4
    and "function chaveDaTela(" in novo)
chk("os controles ficam dentro da visualizacao",
    '<div class="lp-visor-wrap">' in novo
    and ".lp-flut{position:absolute;right:14px;bottom:14px" in novo
    and novo.count('class="lp-flut-btn"') == 3
    and "zoomMais:" in novo and "zoomMenos:" in novo)
chk("a caixa do logotipo virou botao mais ficha do arquivo",
    "App.lpAbrirLogo()" in novo
    and novo.count("function logoFicha(") == 1
    and novo.count("function tamanhoLegivel(") == 1
    and "logoLaudoMeta = { nome: arq.name" in novo
    and '<div class="card card-pad" style="background:#FFF3D6;border-color:#E9C46A;margin-bottom:10px">' not in novo)
chk("o rodape e configuravel e cai no padrao quando vazio",
    "App.lpAbrirRodape()" in novo and "lpSalvarRodape(){" in novo
    and novo.count("function rodapeTexto(") == 1
    and "getMecseteConfig().rodapeLaudo" in novo)
chk("a numeracao diz o total de paginas",
    '<div class="lp-num">Página ${n} de ${total}</div>' in novo)
chk("o selo do HRN saiu do cabecalho e a evidencia subiu",
    'class="lp-rc-selo"' not in novo
    and '<span class="lp-rc-evrot">Evidência do risco</span>' in novo
    and '<div class="lp-rc-rot">Evidência do risco</div>' not in novo)
chk("o texto do cartao ficou maior",
    ".lp-rc-col{padding:7px 9px;font-size:10px;" in novo)
chk("a faixa da tarefa nao fecha a pagina sozinha",
    "grudaNoProximo:true" in novo
    and "if(b.grudaNoProximo && blocos[idx+1]" in novo
    and "if(altura + h + hProx > teto) fechar();" in novo)

print("\n=== 39. METODOLOGIA COMPLETA, ZOOM E ROLAGEM DA PREVIA ===")
# A previa (.lp-visor) rola por DENTRO. Trocar o innerHTML zera essa rolagem, e
# era isso que jogava o documento de volta para a primeira pagina — separado da
# rolagem da janela, que ja tinha sido corrigida.
chk("a rolagem da previa e devolvida, nao so a da janela",
    'const visorAntes = document.querySelector(".lp-visor");' in novo
    and "v.scrollTop = visorY; v.scrollLeft = visorX;" in novo)
chk("o zoom vai ate 200%",
    "const passos = [0.3,0.4,0.5,0.65,0.8,1,1.25,1.5,2];" in novo)
chk("o rotulo do PLr cabe numa linha e o HRN nao quebra",
    ".lp-rc-plr{flex:0 0 156px;" in novo
    and "color:#5B5F7A;white-space:nowrap}" in novo
    and "text-align:center;white-space:nowrap;" in novo)
chk("a metodologia tem a pagina dos itens da NR-12 e o paragrafo do residual",
    "item 12.1.9 da NR-12" in novo
    and "item 12.1.1 da NR-12" in novo
    and "Quando o risco residual permaneceu acima do nível considerado aceitável" in novo
    and 'class="lp-lista lp-lista-solta"' in novo)
# O repositorio e PUBLICO e a figura e adaptada de norma ABNT, que e paga:
# ela e enviada pelo engenheiro, nunca embutida no arquivo publicado.
chk("a figura do processo vem embutida e ainda pode ser trocada",
    novo.count("function figuraProcesso(){") == 1
    and novo.count('const FIGURA_PROCESSO_PADRAO = "data:image/jpeg;base64,') == 1
    and "? c.figuraProcesso : FIGURA_PROCESSO_PADRAO;" in novo
    and "App.lpAbrirFigura()" in novo
    and "lpEnviarFigura(){" in novo and "lpRemoverFigura(){" in novo
    # A legenda vive DENTRO da imagem; acrescentar uma em HTML duplicava a frase.
    and '<div class="lp-fig-leg">' not in novo
    and "A legenda tem de estar dentro da própria imagem" in novo)
chk("o fatiador corta por estrutura, nao por texto",
    "cx.innerHTML = String(b.html);" in novo
    and "Array.prototype.slice.call(cx.children)" in novo)
chk("a figura e reduzida com folga para o texto miudo",
    "comprimirLogoPNG(arq, 1400)" in novo)
chk("a classe da lista nao foi redefinida por cima da que ja existia",
    len(re.findall(r"^\.lp-lista\{", novo, re.M)) == 1)

print("\n=== 40. TEXTO SUGERIDO NAO APARECE DUAS VEZES ===")
# Escolher a medida ja preenche o campo editavel sozinho (onDraftMedidaProposta
# e sincronizarDescMedidaExistente). O quadro de leitura ao lado mostrava a
# mesma frase — so faz sentido quando DIFERE do campo, que e quando o texto foi
# editado a mao e da para voltar ao sugerido.
# 22/09/2026: na revisao do laudo o terceiro quadro (difereDoLaudo) saiu --
# escolher a medida abre o cartao "Seu texto editado" ja com a frase, entao
# nao ha mais quadro separado para repetir. Os dois do cadastro em campo ficam.
chk("os quadros do cadastro so aparecem quando ha diferenca",
    "${podeAplicar? `<div class=\"medida-rot\">Sugestão Solução</div>" in novo
    and "${podeAplicar? `<div class=\"medida-rot\">Texto sugerido pelo que foi marcado</div>" in novo
    and "difereDoLaudo" not in novo)
chk("nenhum quadro ficou preso ao antigo 'se existe texto'",
    '${sugestao? `<div class="medida-frase">' not in novo
    and '${texto? `<div class="medida-frase">' not in novo)
chk("na revisao, a medida escolhida vai para o cartao editado (sem quadro repetido)",
    '__laudoRascunho = { campo:"solucao", texto: medidaTextoProposto(item.risco, tipo) };' in novo
    and "medida-frase" not in _corpoDe(novo, "laudoBlocoMedidaHtml"))
chk("o quadro ganhou rotulo proprio",
    ".medida-rot{margin-top:10px;" in novo
    and ".medida-rot + .medida-frase{margin-top:4px;}" in novo)

print("\n=== 41. FREQUENCIA DA TAREFA ALIMENTA A EXPOSICAO DO PLr ===")
chk("as duas opcoes por turno entraram sem tirar as antigas",
    '"1x por turno","Mais de 2x por turno","1 Turno","2 Turnos"' in novo
    and all(('"%s"' % x) in novo for x in ["Diário", "Semanal", "Quinzenal", "Mensal", "Esporádico"]))
# NBR 14153 B.2.2: "se o acesso somente for necessario de tempo em tempo,
# pode-se selecionar F1". Semanal/mensal/esporadico sao isso por definicao.
# "1 Turno"/"2 Turnos" ficam de fora de proposito: dizem que a tarefa ocupa o
# turno, nao quantas vezes se entra na zona de perigo.
chk("a ponte cobre contagem por turno E periodicidade",
    novo.count("function exposicaoPelaFrequencia(") == 1
    and 'const FREQ_MENOS_DE_1X = ["Diário", "Semanal", "Quinzenal", "Mensal", "Esporádico"];' in novo
    and 'return FREQ_MENOS_DE_1X.indexOf(f) >= 0 ? "Menos de 1x por turno" : "";' in novo
    and '"1 Turno"' not in novo[novo.find("const FREQ_MENOS_DE_1X"):novo.find("const FREQ_MENOS_DE_1X")+200])
chk("o aviso lembra que F depende tambem da duracao",
    "o F também depende da duração" in novo)
chk("a tarefa e passada em todos os pontos que calculam PLr",
    "function plrExigido(r, tarefa){" in novo
    and "function plrFrequencia(r, tarefa){" in novo
    and 'blocoPLrHtml(r, "draft", tarefaCtx)' in novo
    and 'blocoPLrHtml(item.risco, "laudo", item.tarefa)' in novo
    and "plrExigido(r, it.tarefa)" in novo)
chk("a escolha no risco vence a heranca",
    'const escolhido = String(r && r.exposicao || "").trim();' in novo
    and "const valor = escolhido || exposicaoPelaFrequencia(" in novo)
# "herdado" so existe dentro de blocoPLrHtml. O aviso chegou a cair em
# plrResultadoHtml, onde daria ReferenceError em tempo de execucao — o
# check.py nao pega isso, entao a posicao fica travada aqui.
_bp = novo.find("function blocoPLrHtml(")
_fim = novo.find("\nfunction ", _bp + 10)
chk("o aviso da heranca vive dentro de blocoPLrHtml",
    novo.count("A exposição veio da <b>frequência da tarefa</b>") == 1
    and "A exposição veio da <b>frequência da tarefa</b>" in novo[_bp:_fim])
chk("o HRN conhece as frequencias novas",
    '"1x por turno":2.5, "Mais de 2x por turno":4' in novo)

print("\n=== 42. MODAL DE EXPORTACAO DO EXCEL ===")
chk("as quatro opcoes de conteudo e o modal existem",
    novo.count("const EXPORT_CONTEUDOS = [") == 1
    and all(('k:"%s"' % k) in novo for k in ["todos", "laudo", "base", "resumo"])
    and novo.count("function sheetExportarHtml(") == 1
    and "abrirOverlay(sheetExportarHtml())" in novo
    and novo.count("exportConfirmar(){") == 1)
chk("a confirmacao de campos faltando continua no caminho",
    "confirmarGeracaoComCamposFaltando(_exportarSimplesXLSXFotosReal)" in novo)
# localSheetId e o INDICE da aba na lista, nao o sheetId. Tirando uma aba da
# frente, o indice das seguintes muda — sem recalcular, o Excel aponta o filtro
# para a aba errada e pede reparo ao abrir.
chk("o indice do filtro e recalculado, nao copiado",
    "const idxAba = (nome)=> sheetDefs.findIndex(x=> x.name === nome);" in novo
    and 'localSheetId:idxAba("Base Completa")' in novo
    and 'localSheetId:idxAba("Resumo")' in novo)
chk("a aba oculta _MatrizHRN nunca sai",
    '{name:"_MatrizHRN",sheetId:3,rId:"rId5",hidden:true},' in novo
    and '{name:"xl/worksheets/sheet3.xml", data:strToBytes(sheet3Xml)},' in novo)
# Peca declarada no [Content_Types] ou apontada por rel sem o arquivo
# correspondente faz o Excel recusar o arquivo.
chk("as pecas da aba removida saem de todos os lugares",
    all(x in novo for x in [
      'querBase? `<Override PartName="/xl/worksheets/sheet1.xml"',
      'querResumo? `<Override PartName="/xl/worksheets/sheet2.xml"',
      'querBase? `<Override PartName="/xl/drawings/drawing1.xml"',
      'querResumo? `<Override PartName="/xl/drawings/drawing2.xml"',
      'querBase? `<Relationship Id="rId1"',
      'querResumo? `<Relationship Id="rId2"']))
chk("aba unica sai em .xlsx limpo, sem tocar no modelo do cliente",
    "if(modeloXlsmB64 && exportEscolha().conteudo.macro){" in novo)
chk("o .xlsm nao perde aba — o Resumo so deixa de ser preenchido",
    "if(!(opts && opts.pularResumo)){" in novo
    and "{ pularResumo: !!exportEscolha().conteudo.pularResumo }" in novo)
# 29/09/2026: +1 chamada (3->4) -- o ramo novo do "So Inventario de Maquinas"
# tambem agrupa por area (ou junta, conforme a mesma escolha "Como separar").
chk("juntar todas as areas ou uma por arquivo",
    novo.count("function agruparParaExportar(") == 1
    and "if(!exportEscolha().juntar) return agruparLinhasPorArea(linhasRaw);" in novo
    and novo.count("agruparParaExportar(") == 4)

print("\n=== 43. RASCUNHO DA EDICAO NAO SE PERDE COM RENDER DE FORA ===")
# A caixa "Editar" (Vai para o laudo) nao tinha oninput: nada guardava o que
# estava sendo digitado fora do proprio no do DOM. Um render() vindo de fora
# (sincronizacao com o OneDrive chegando em segundo plano, por exemplo)
# reconstroi a tela inteira a partir do ultimo texto SALVO, e o que estava
# sendo digitado, ainda nao salvo, sumia. __laudoRascunho guarda o rascunho
# em memoria (nunca no STATE) para sobreviver a esse redesenho.
chk("'let __laudoRascunho = null;' existe uma unica vez",
    novo.count("let __laudoRascunho = null;") == 1)
chk("a caixa de edicao le o rascunho e grava a cada tecla",
    'oninput="App.laudoRascunho(\'${campo}\', this.value)"' in novo
    and "(__laudoRascunho && __laudoRascunho.campo===campo) ? __laudoRascunho.texto : laudoTextoFinal(item, campo)" in novo)
chk("'laudoRascunho(campo, texto){' existe uma unica vez",
    novo.count("laudoRascunho(campo, texto){") == 1)
# Sem limpar o rascunho ao trocar de campo/item, o texto de UM campo vazaria
# para a caixa de edicao de outro campo com o mesmo nome, num item diferente.
_pontos_limpeza = [
  "laudoAbrirItem(id){ STATE.ui.laudoRiscoId = id; STATE.ui.laudoEditandoCampo = null; __laudoRascunho = null;",
  "STATE.ui.laudoRiscoId = alvo.risco.id; STATE.ui.laudoEditandoCampo = null; __laudoRascunho = null;",
  "laudoEditar(campo){ STATE.ui.laudoEditandoCampo = campo; __laudoRascunho = null; render(); },",
  "laudoCancelarEdicao(){ STATE.ui.laudoEditandoCampo = null; __laudoRascunho = null; render(); },",
  "STATE.ui.laudoEditandoCampo = null; __laudoRascunho = null;\n    marcarAlterado(); render(); toast(\"Texto salvo no app\");",
]
chk("o rascunho e limpo em todo ponto de saida da edicao (abrir item, ir para, editar, cancelar, salvar)",
    all(p in novo for p in _pontos_limpeza))

print("\n=== 44. SOLUCAO NUNCA E SUBSTITUIDA PELA MITIGACAO EXISTENTE ===")
# laudoTextoOriginal trocava a proposta do inspetor (sugestaoMitigacao) pela
# descricao do que ja existe (descMedida) sempre que ALGUMA mitigacao estava
# marcada (medidaImplementada==="Sim") — mesmo com uma proposta de verdade
# escrita. A regra certa: proposta sempre que existir; descMedida so como
# ultimo recurso, quando nao ha proposta nenhuma.
chk("laudoTextoOriginal usa a proposta sempre, descMedida so como ultimo recurso",
    "return item.risco.sugestaoMitigacao || item.risco.descMedida || \"\";" in novo
    and 'return (item.risco.medidaImplementada==="Sim")' not in novo)
# O escritor tem que seguir a mesma regra: a solucao aprovada vai sempre para
# sugestaoMitigacao. Se voltasse a gravar em descMedida, apagaria a descricao
# da mitigacao EXISTENTE por cima, com o texto da SOLUCAO.
chk("aplicarLaudoAprovadoNasLinhas grava a solucao so em sugestaoMitigacao",
    "sugestaoMitigacao: t.solucao || item.risco.sugestaoMitigacao };" in novo
    and "if(medidaExistente) risco.descMedida = t.solucao" not in novo)
# As duas rotas de Excel que recalculavam o mesmo fallback (uma delas,
# xlsmLinhaResumo, na pratica nunca era usada — iaTextos.solucao ja vem
# pronto — mas precisa estar certa se algum dia for o caminho tomado).
chk("o fallback do Resumo no .xlsm modelo Corteva segue a mesma regra",
    'const mitigOriginal = risco.sugestaoMitigacao || risco.descMedida || "";' in novo)
chk("o fallback do Resumo na aba unica .xlsx segue a mesma regra",
    'const mitig=item.risco.sugestaoMitigacao||item.risco.descMedida||"Não informado.";' in novo)
# O Word (montarDadosMaquinaDocx) ja lia sugestaoMitigacao direto, sem o
# ternario — e por isso, ANTES desta entrega, exportava o texto ERRADO
# sempre que medidaImplementada era "Sim" (o escritor grava em descMedida,
# nao em sugestaoMitigacao, e o Word so le sugestaoMitigacao). Trava aqui
# para o Word nunca ganhar de volta esse mesmo ternario.
chk("o Word continua lendo sugestaoMitigacao direto, sem ternario novo",
    'const mitigacao = corrigirTextoMecanico(risco.sugestaoMitigacao) || "Não informado.";' in novo
    and 'risco.medidaImplementada==="Sim"?risco.sugestaoMitigacao' not in novo)
# Zona congelada do Modulo Completo: linhaResumo/buildResumoSheetXml/
# buildXlsxPackage alimentam exportarMasterXLSXFotos (identificador
# congelado) e NAO fazem parte desta correcao — o modelo de risco antigo
# pode ter uma regra propria, intencional, que nao e desta entrega para
# mexer. Ver frozen.py.
chk("linhaResumo do Modulo Completo (frozen-adjacente) nao foi tocada",
    'const mitig = risco.medidaImplementada==="Sim" ? risco.descMedida : (risco.sugestaoMitigacao||"Sem medida de mitigação registrada");' in novo)

print("\n=== 45. ICONE DE INFORMACAO NOS 4 CAMPOS DO HRN NA REVISAO DO LAUDO ===")
# Mesmo padrao do cadastro em campo (toggleInfoHrnPO), so que aqui os quatro
# campos (PO/FE/GPD/NP) sao editaveis na tela de revisao, entao os quatro
# ganham o icone -- no cadastro em campo so PO tinha.
chk("laudoInfoBtnHrn e laudoInfoBoxHrn existem uma unica vez cada",
    novo.count("function laudoInfoBtnHrn(campo){") == 1
    and novo.count("function laudoInfoBoxHrn(campo, tabela){") == 1)
chk("os 4 campos do bloco HRN usam o botao e a caixa",
    all(('laudoInfoBtnHrn("%s")' % k) in novo and (('laudoInfoBoxHrn("%s", HRN_%s_TABELA)' % (k, k.upper())) in novo or (k == "gpd" and '__laudoInfoHrn.gpd ? gpdInfoHtml() : ""' in novo))   # 30/12/2026: com as lesoes
        for k in ["po","fe","gpd","np"]))
# As 3 tabelas que nao tinham desc (GPD vazio, FE e NP sem o campo) ganharam
# texto em toda linha -- sem isso o icone abriria uma caixa com espacos em
# branco, que e pior que nao ter icone.
chk("as tabelas de FE, GPD e NP ganharam desc em toda linha (antes so PO tinha)",
    novo.count('desc:""') == 0
    and re.search(r'const HRN_FE_TABELA=\[[^\]]*desc:', novo, re.S)
    and re.search(r'const HRN_NP_TABELA=\[[^\]]*desc:', novo, re.S))
chk("__laudoInfoHrn nasce fechado e some ao trocar de item",
    novo.count("let __laudoInfoHrn = { po:false, fe:false, gpd:false, np:false };") == 1
    and novo.count("__laudoInfoHrn = { po:false, fe:false, gpd:false, np:false };") == 3)
chk("laudoToggleInfoHrn existe e redesenha a tela",
    "laudoToggleInfoHrn(campo){ __laudoInfoHrn[campo] = !__laudoInfoHrn[campo]; render(); }," in novo)

print("\n=== 46. MITIGACAO EXISTENTE E SOLUCAO EM CARTOES SEPARADOS ===")
# O usuario mandou print mostrando os dois ainda dentro do MESMO cartao
# "Solucao / Mitigacao" e disse "estao juntos ainda" -- o quadro de
# mitigacao existente vivia DENTRO do cartao de Solucao. Agora cada um tem
# seu proprio cartao branco, na ordem certa. Nesta MESMA entrega, o cartao
# separado virou um campo de verdade (laudoBlocoCampo(item,"existente")) em
# vez de um wrapper a parte -- ver secao 47.
chk("laudoBlocoCampo nao chama mais laudoBlocoExistenteHtml por dentro do campo solucao",
    'campo==="solucao" ? laudoBlocoExistenteHtml(item) : ""' not in novo)
# O cartao do Nome do risco entrou em 07/09/2026, logo ANTES da Descricao do
# risco (e o titulo dela); o de existente continua imediatamente antes da
# Solucao. Ambos sao inseridos pelo mesmo loop.
chk("o loop da tela insere Nome antes da Descricao, e existente antes da Solucao",
    '(c.k==="risco"? laudoBlocoCampo(item,"nome") : "")' in novo
    and '(c.k==="solucao"? laudoBlocoCampo(item,"existente") : "")' in novo
    and novo.index('laudoBlocoCampo(item,"nome")') < novo.index('laudoBlocoCampo(item,"existente")'))
chk("o rotulo do campo Solucao nao carrega mais a Mitigacao no nome (afeta cartao + os 2 modais)",
    '{ k:"solucao", rot:"Solução",' in novo and 'rot:"Solução / Mitigação"' not in novo)
chk("o laudo impresso (A4) segue o mesmo rotulo novo",
    'lpFx("div", "lp-rc-rot", "rc.solucao", "Solução")' in novo and '<div class="lp-rc-rot">Solução / Mitigação</div>' not in novo)

print("\n=== 47. MITIGACAO EXISTENTE GANHA IA E CHECKLIST EDITAVEL ===")
# Pedido do usuario: "as opcoes de IA como na Solucao" + "as mesmas
# possibilidades de selecao... assim como a secao de mitigacoes existentes
# da criacao dos Riscos". "existente" virou campo de verdade (sug/fin/st/
# duv, igual aos outros 4), mas fora de LAUDO_CAMPOS de proposito: nao e
# obrigatorio (muita maquina nao tem nada) e nao ganha coluna propria no
# Excel -- o texto final vai para descMedida, que ja tinha a coluna T.
chk("getLaudoRisco inicializa o estado de existente",
    novo.count('"existenteSug","existenteFin","existenteSt","duvExistente"') == 1
    and novo.count("if(!Array.isArray(l.existenteRefs)) l.existenteRefs = [];") == 1)
chk("laudoGet e laudoSet tem branch propria para existente, sem cair no else de solucao",
    'if(campo==="existente"){ const l = getLaudoRisco(item.risco);  return { sug:l.existenteSug' in novo
    and "}else if(campo===\"existente\"){" in novo)
chk("laudoTextoOriginal(existente) e a descMedida, nao a proposta da solucao",
    'if(campo==="existente") return item.risco.descMedida || "";' in novo)
chk("laudoEntradaExistente existe e instrui a IA a nao propor nada novo",
    novo.count("function laudoEntradaExistente(item){") == 1
    and "não proponha nenhuma ação nova" in novo)
chk("laudoTemMitigacaoExistente evita gerar texto da IA para maquina sem nada marcado",
    novo.count("function laudoTemMitigacaoExistente(r){") == 1)
chk("existente usa o mesmo prompt persona da Solucao (mitigacao_xlsx)",
    'existente:"mitigacao_xlsx"' in novo)
chk("laudoCampoDef cobre existente sem entrar em LAUDO_CAMPOS (nao conta no X de 4 campos)",
    novo.count('function laudoCampoDef(campo){') == 1
    and 'if(campo==="existente") return { k:"existente", rot:"Mitigação existente", sigla:"M" };' in novo
    and novo.count("const def = LAUDO_CAMPOS.find(c=>c.k===campo);") == 0)
chk("os 3 lugares que liam LAUDO_CAMPOS.find direto agora usam laudoCampoDef",
    novo.count("const def = laudoCampoDef(campo);") == 3)
chk("aplicarLaudoAprovadoNasLinhas escreve o texto aprovado de existente em descMedida",
    "descMedida: t.existente || item.risco.descMedida," in novo)
chk("o laudo impresso (A4) le o texto aprovado de existente em vez de recalcular sempre do checklist",
    'const existente = laudoTextoFinal(it, "existente");' in novo
    and "const existente = medidaTextoExistenteMulti(r) || String(r.descMedida||\"\").trim();" not in novo)
chk("laudoBlocoCampo troca o texto cru pelo checklist editavel so no campo existente",
    # 23/09/2026: o checklist fica atras de "Ajustar o que existe" (secao 145).
    '(__laudoChecklistExistenteAberto ? laudoBlocoMedidaExistenteEditavelHtml(item, true) : "")' in novo)
chk("os 5 handlers do checklist (laudo-scoped) existem, paralelos aos do cadastro em campo",
    all(novo.count(h) == 1 for h in [
        "laudoToggleMedidaExistente(rid, chave){",
        "laudoAcrescentarOutroExistente(rid){",
        "laudoRemoverOutroExistente(rid, i){",
        "laudoSetMedidaExistenteCampo(rid, campo, valor){",
        "laudoAplicarTextoMedidaExistenteMulti(rid){",
    ]))
chk("o checklist do cadastro em campo (blocoMedidaExistenteHtml) nao foi tocado",
    'onclick="App.toggleMedidaExistente(\'${m.k}\')"' in novo
    and 'onclick="App.acrescentarOutroExistente()"' in novo)

print("\n=== 48. HRN E NIVEL DE DESEMPENHO EMPILHADOS NA MESMA CELULA DO GRID ===")
# .laudo-grid e um CSS grid comum (nao masonry): com 7 celulas soltas, HRN e
# "Nivel de desempenho requerido" caiam em colunas DIFERENTES (2 ou 3
# colunas conforme a largura) e nunca ficavam um embaixo do outro de
# verdade -- o usuario pediu para otimizar o espaco juntando os dois.
# 22/09/2026: os campos de texto passaram a ocupar a largura toda da grade
# (cartoes lado a lado, .laudo-bloco-texto), entao HRN e Nivel voltaram a ser
# duas celulas -- agora ficam LADO A LADO na mesma linha, que era o objetivo.
chk("HRN e o Nivel de desempenho ficam juntos, na mesma linha da grade",
    '.join("")}\n    ${laudoBlocoHRN(item)}\n    <div class="card card-pad laudo-bloco" id="laudoPlrCard">\n      <div style="font-weight:800;font-size:14.5px;margin-bottom:4px;display:flex;align-items:center;gap:6px">Nível de desempenho requerido${laudoAjudaBtn("plr", item.risco.id, "O que é o nível de desempenho requerido")}</div>' in novo
    and ".screen.screen-laudo .laudo-grid .laudo-bloco-texto{grid-column:1/-1;}" in novo)

print("\n=== 49. 'PEDIR UM AJUSTE A IA' MOSTRA QUE ESTA TRABALHANDO ===")
# Antes so um toast ("Pedindo a IA... aguarde") que passa rapido -- se a
# resposta demorasse mais que o toast, quem clicou ficava sem nenhum sinal
# de que ainda estava rodando. Vale para os 5 campos com este recurso
# (escopo/tarefa/risco/existente/solucao), porque o motor e o mesmo
# laudoBlocoCampo/laudoRefazer generico, nao uma copia por campo.
chk("__laudoRefazendo existe e comeca nulo",
    novo.count("let __laudoRefazendo = null;") == 1)
# 22/09/2026: "Pedir um ajuste a IA" saiu da tela de revisao a pedido do
# engenheiro. O metodo App.laudoRefazer continua (checagens abaixo), so nao
# e mais oferecido na tela.
chk("a revisao nao oferece mais 'Pedir um ajuste a IA'",
    "Pedir um ajuste à IA</div>" not in novo
    and "App.laudoRefazer(" not in _corpoDe(novo, "laudoBlocoCampo"))
chk("App.laudoRefazer marca o estado ANTES do await, nao depois (senao a tela fica muda ate a resposta)",
    novo.find("__laudoRefazendo = { rid, campo, inicio: Date.now() };") <
    novo.find("await refazerSugestaoLaudo(item, campo, instrucao);"))
chk("o contador de segundos busca o botao de novo a cada tick (sobrevive a um render() vindo de fora)",
    "const btn = document.getElementById(idBtn);\n      if(!btn || !__laudoRefazendo) return;" in novo)
chk("finally sempre limpa o intervalo e zera o estado, mesmo se a IA falhar",
    "} finally {\n      clearInterval(tique);\n      __laudoRefazendo = null;\n      render();\n    }" in novo)
chk("o toast fantasma que sumia rapido foi removido, nao duplicado",
    novo.count('toast("Pedindo à IA') == 0)
chk("CSS do spinner existe uma unica vez",
    novo.count(".btn-spinner{") == 1 and novo.count("@keyframes girar{") == 1)

print("\n=== 50. 'GERAR O QUE FALTA' RESPEITA O FILTRO DE AREA/EQUIPAMENTO/TAREFA ===")
# O botao mostrava "Gerar o que falta (6)" com um filtro de equipamento
# ativo, mas o clique ignorava os 3 seletores e cobria o laudo INTEIRO
# (todas as areas exportaveis) -- o numero no botao e o que ele fazia de
# verdade nao batiam. O usuario pediu para o clique respeitar o filtro,
# igual ao numero que ja aparece no botao.
_lgf = novo.find("async laudoGerarFaltantes(){")
_fimLgf = novo.find("\n  async laudoGerarTudoDeNovo(){", _lgf)
_trechoLgf = novo[_lgf:_fimLgf]
chk("laudoGerarFaltantes usa laudoItensFiltradosPorEscolha, nao o laudo inteiro",
    _lgf > 0 and "const base = laudoItensFiltradosPorEscolha(laudoItensDoEscopo());" in _trechoLgf
    and "const pend = laudoLinhasComPendencia(base);" in _trechoLgf
    and "laudoLinhasComPendencia(laudoItensDoEscopo())" not in _trechoLgf)
chk("laudoGerarTudoDeNovo (Refazer sugestoes) continua cobrindo tudo de proposito -- o confirm() ja avisa isso",
    "Reescrever as sugestões da IA de todas as linhas?" in novo
    and "const itens = laudoItensDoEscopo();" in novo)

print("\n=== 51. CHECKLIST DA MITIGACAO EXISTENTE EM GRUPOS RECOLHIVEIS ===")
# Com os 5 grupos (Protecao fisica, Dispositivos de seguranca, Eletrica e
# energia, Acesso e altura, Organizacional) sempre abertos, a tela ficava
# enorme so pra revisar 1 risco. Usuario pediu: fechado por padrao,
# mostrando so o que ja foi marcado em campo, com opcao de abrir.
chk("__laudoGrupoExistenteAberto existe e comeca vazio",
    novo.count("let __laudoGrupoExistenteAberto = {};") >= 1)
chk("fechado, so mostra os itens JA marcados do grupo (nao a lista toda)",
    "const marcadosDoGrupo = g.itens.filter(m=>marcadas.indexOf(m.k)>=0);" in novo
    and "const itensMostrados = aberto ? g.itens : marcadosDoGrupo;" in novo)
chk("grupo vazio (fechado, nada marcado) nao desenha a caixa de chips a toa",
    "${itensMostrados.length? `<div class=\"medida-chips\">" in novo)
chk("laudoToggleGrupoExistente existe e redesenha a tela",
    "laudoToggleGrupoExistente(nomeGrupo){ __laudoGrupoExistenteAberto[nomeGrupo] = !__laudoGrupoExistenteAberto[nomeGrupo]; render(); }," in novo)
chk("trocar de risco fecha os grupos de novo (senao o que abriu vaza pro proximo risco)",
    novo.count("__laudoGrupoExistenteAberto = {};") == 3)

print("\n=== 52. DIGITAR NA DESCRICAO DA MITIGACAO EXISTENTE NAO ROLA A PAGINA ===")
# Usuario reportou a pagina rolando sozinha ao digitar em campos do laudo.
# A textarea "Descricao da mitigacao existente (editavel)" (adicionada na
# MESMA sessao que o checklist editavel) chamava render() a cada tecla --
# isso destroi e recria o proprio textarea onde a pessoa esta digitando,
# derrubando foco e cursor. Campos de texto mais antigos (empresa/cidade
# do projeto, plaqueta) nunca tiveram isso porque nunca chamam render()
# por tecla, so em cliques/selecoes discretas.
_ism = novo.find("laudoSetMedidaExistenteCampo(rid, campo, valor){")
_fimIsm = novo.find("laudoAplicarTextoMedidaExistenteMulti(rid){", _ism)
_trechoIsm = novo[_ism:_fimIsm] if _ism > 0 else ""
chk("'desc' (digitacao livre) nao chama render() a cada tecla",
    _ism > 0 and 'if(campo !== "desc") render();' in _trechoIsm
    and "marcarAlterado(); render();" not in _trechoIsm)
chk("'situacao'/'ressalva' (clique/selecao) continuam sincronizando e redesenhando",
    'if(campo !== "desc") sincronizarDescMedidaExistente(r);' in _trechoIsm)

print("\n=== 53. TIPO DE EQUIPAMENTO E MANUAL ENTRAM NA REVISAO DO LAUDO ===")
# Preenchidos no cadastro da maquina, mas nao apareciam em NENHUM lugar da
# revisao do laudo -- so no inventario (Excel/impressao). Usuario pediu
# para todo campo preenchido em campo aparecer para avaliacao final.
chk("os dois campos entram no cartao da Plaqueta, com o select certo de cada um",
    'onchange="App.laudoSetPlaqueta(\'${rid}\',\'tipoEquip\', this.value)">${selectOptions(TIPOS_EQUIPAMENTO,' in novo
    and 'onchange="App.laudoSetPlaqueta(\'${rid}\',\'manual\', this.value)">${selectOptions(MANUAL_OPCOES,' in novo)
chk("o contador do cartao passou de 6 para 8 campos, contando os dois novos",
    "const totalCamposPlaqueta = LAUDO_PLAQUETA_CAMPOS.length + 2;" in novo
    and '${preenchidos}/${totalCamposPlaqueta} campos' in novo)
chk("sem selo de confirmacao nos dois -- decisao explicita do usuario, so mostrar",
    "tipoEquipOk?1:0" in novo and "manualOk?1:0" in novo)

print("\n=== 54. FE/NP SEMPRE DA TAREFA (SEM EXCECAO POR RISCO) + ALERTA VERMELHO ===")
# Historico desta secao, dentro da MESMA entrega: primeiro veio o pedido de
# destacar em vermelho Frequencia/No de pessoas sem preenchimento na
# tarefa (FE/NP ainda eram <select> por risco, com prioridade sobre a
# tarefa). Na sequencia o usuario testou e viu dois riscos da MESMA tarefa
# com No de pessoas diferente -- e decidiu que FE/NP devem ser SEMPRE da
# tarefa, sem excecao nenhuma (o que continua ajustavel por risco e o
# Nivel de desempenho requerido/PLr, outro cartao). As checagens abaixo
# sao do estado FINAL, nao da etapa intermediaria.
chk("hrnDoItem nao le mais risco.fe/risco.np -- fe/np vem so da tarefa",
    "const fe  = sugerirFE(valOuOutro(tarefa.frequencia, tarefa.frequenciaOutro));" in novo
    and "const np  = sugerirNP(valOuOutro(tarefa.numPessoas, tarefa.numPessoasOutro));" in novo
    and "risco.fe ? valorPorClassificacaoHRN(HRN_FE_TABELA, risco.fe)" not in novo
    and "risco.np ? valorPorClassificacaoHRN(HRN_NP_TABELA, risco.np)" not in novo)
chk("PO e GPD continuam <select> por risco, sem parametro de alerta (nunca ficam vermelhos)",
    novo.count('function laudoSelectHRN(rid, chave, tabela, valorAtual, rotuloAuto, origem){') == 1
    and novo.count('laudoSelectHRN(rid,"po",HRN_PO_TABELA,r.po||"",autoPO,"Estimado")') == 1
    and novo.count("""<option value="" ${!r.gpd?'selected':''}>Estimado: ${escapeHtml(autoGPD)}</option>${gpdOpcoesHtml(r)}</select>""") == 1)
chk("FE e NP viraram exibicao so-leitura (laudoValorTarefaHrn), nao <select>",
    novo.count("function laudoValorTarefaHrn(rotulo, alerta){") == 1
    and 'laudoSelectHRN(rid,"fe"' not in novo and 'laudoSelectHRN(rid,"np"' not in novo
    and novo.count('${laudoValorTarefaHrn(freqTarefa? "Da tarefa ("+freqTarefa+"): "+autoFE : "Sem frequência na tarefa", !freqTarefa)}') == 1
    and novo.count('${laudoValorTarefaHrn(npTarefa? "Da tarefa ("+npTarefa+"): "+autoNP : "Sem nº na tarefa", !npTarefa)}') == 1)
chk("vermelho (borda + fundo + texto) só quando a tarefa não tem o dado",
    'border:1.5px solid #B3261E;background:#FDE7E5;color:#8C1D18;border-radius:' in novo
    and "A tarefa não tem frequência informada." in novo
    and "A tarefa não tem nº de pessoas informado." in novo)
# 19/08: em vez de só um texto pedindo para editar a tarefa em outra tela, o
# alerta ganhou um botão que abre o MESMO modal de edição de tarefa usado no
# cadastro em campo (abrirModalTarefaS) — sem sair da página do laudo.
# 21/08: os botoes passaram a chamar App.laudoEditarTarefa, que sincroniza o
# projeto "atual" ANTES de abrir. Chamando abrirModalTarefaS direto, como era
# antes, o modal nao abria quando a pessoa entrava direto no Laudo (o estado em
# que STATE.ui.projetoSId ainda esta vazio) -- falha calada.
chk("o alerta de FE/NP sem preenchimento tem botão que abre a tarefa sem sair do laudo",
    novo.count("App.laudoEditarTarefa('${item.risco.id}')") == 2)

print("\n=== 55. REDESENHO DE FUNDO NAO DERRUBA MAIS O FOCO DE QUEM DIGITA ===")
# Usuario reportou de novo, depois do fix anterior (laudoSetMedidaExistenteCampo
# parar de chamar render() por tecla): "a pagina subir para o top ainda
# aparece mas com uma frequencia bem menor". Causa restante: a varredura
# periodica de fundo (a cada 2 minutos -- sincronizacao incremental,
# estimativa de pendente, estatistica de armazenamento) chama render()
# quase sempre, mesmo sem nada relevante ter mudado -- raro coincidir com
# alguem digitando, mas acontece. renderAdiavelSeDigitando() adia esses
# render() de fundo para quando o foco sair do campo de texto, em vez de
# reconstruir o proprio campo em que a pessoa esta no meio de uma tecla.
chk("renderAdiavelSeDigitando existe e so adia quando input/textarea tem foco",
    novo.count("function renderAdiavelSeDigitando(){") == 1
    and 'ae.tagName==="INPUT" || ae.tagName==="TEXTAREA"' in novo
    and "__renderAdiadoPendente = true;" in novo)
chk("o listener de focusout dispara o redesenho adiado quando o foco sai de vez",
    'document.addEventListener("focusout", ()=>{' in novo
    and "if(!__renderAdiadoPendente) return;" in novo)
chk("os 4 gatilhos de fundo identificados usam a versao adiavel, nao render() direto",
    "if((cfgIA && cfgIA.recebeu) || (equipe && equipe.recebeu)) renderAdiavelSeDigitando();" in novo
    and 'journalLimpar(); // STATE gravado com os itens dentro — o diário deles virou redundância\n    renderAdiavelSeDigitando();' in novo
    and "onedriveSalvarStatusPendente(upload, download); renderAdiavelSeDigitando();" in novo
    and "__statusArmazenamentoCache = { espaco, persistente };\n  renderAdiavelSeDigitando();" in novo)
chk("nenhuma acao DIRETA do usuario foi trocada por engano -- render() comum continua sendo a maioria",
    novo.count("render();") > 50)

print("\n=== 56. MENU '...' (VISUALIZAR/COPIAR/EXCLUIR) NO CARTAO E NO ITEM DO LAUDO ===")
# Usuario pediu os mesmos 3 atalhos que ja existiam na lista de riscos do
# cadastro em campo (menuRiscoS), tanto no cartao da lista do laudo quanto
# dentro da tela do proprio risco. abrirModalRiscoS e removerRiscoS sao
# REAPROVEITADOS -- mas os dois so acham a tarefa DENTRO do projeto
# "atual" (STATE.ui.projetoSId), que a aba Laudo nunca seta (so seta
# laudoRiscoId). Bug real encontrado testando no navegador antes de
# publicar: sem sincronizar o "atual" a partir do risco antes de abrir o
# menu, as 3 acoes abririam normalmente mas falhariam caladas.
_imlc = novo.find("menuLaudoCard(rid, tarefaId){")
_fimImlc = novo.find("laudoCopiarRisco(rid){", _imlc)
_trechoImlc = novo[_imlc:_fimImlc] if _imlc > 0 else ""
chk("menuLaudoCard resolve o item via laudoItemPorId (nao depende do 'atual')",
    _imlc > 0 and "const item = laudoItemPorId(rid);" in _trechoImlc)
# 21/08: as quatro atribuicoes sairam de dentro de menuLaudoCard e viraram
# laudoSincronizarAtuais, porque os atalhos NOVOS (editar equipamento, editar
# tarefa) precisavam exatamente da mesma coisa e falhavam calados sem ela.
# A checagem passou a cobrir o ponto unico onde isso agora mora.
chk("menuLaudoCard sincroniza projeto/area/maquina/tarefa 'atuais' antes de abrir o menu",
    "laudoSincronizarAtuais(item);" in _trechoImlc)
chk("laudoSincronizarAtuais faz as quatro sincronizacoes, num lugar so",
    novo.count("function laudoSincronizarAtuais(item){") == 1
    and "if(item.proj)    STATE.ui.projetoSId = item.proj.id;" in novo
    and "if(item.area)    STATE.ui.areaSId    = item.area.id;" in novo
    and "if(item.maquina) STATE.ui.maquinaSId = item.maquina.id;" in novo
    and "if(item.tarefa)  STATE.ui.tarefaSId  = item.tarefa.id;" in novo)
_fimLcr = novo.find("laudoAbrirItem(id){", _imlc)
_trechoLcr = novo[novo.find("laudoCopiarRisco(rid){", _imlc):_fimLcr]
chk("laudoCopiarRisco tambem usa laudoItemPorId -- nao volta a depender de buscarTarefaSimplesPorId",
    "const item = laudoItemPorId(rid);" in _trechoLcr
    and "item.tarefa.riscos.push(novo);" in _trechoLcr
    and "buscarTarefaSimplesPorId" not in _trechoLcr)
chk("copiar abre a copia na revisao do laudo, nao deixa a tela no risco antigo",
    "App.laudoAbrirItem(novo.id);" in _trechoLcr)
chk("botao '...' existe no cartao da lista e dentro da tela do item, os dois chamando menuLaudoCard",
    "onclick=\"event.stopPropagation();App.menuLaudoCard('${it.risco.id}','${it.tarefa.id}')\"" in novo
    and "onclick=\"App.menuLaudoCard('${item.risco.id}','${item.tarefa.id}')\"" in novo)
chk("as 3 opcoes (visualizar/copiar/excluir) estao no menu, excluir marcado como perigoso",
    "label:\"Visualizar / editar o risco\", icon:\"edit\", onclick:`App.abrirModalRiscoS('${rid}','${tarefaId}')`" in _trechoImlc
    and "label:\"Copiar risco\", icon:\"copy\", onclick:`App.laudoCopiarRisco('${rid}')`" in _trechoImlc
    and "label:\"Excluir risco\", icon:\"trash\", onclick:`App.removerRiscoS('${rid}','${tarefaId}')`, danger:true" in _trechoImlc)
chk("cartao ganhou espaco reservado para o botao, sem sobrepor o selo do HRN",
    ".laudo-card{margin-bottom:8px;position:relative;}" in novo
    and ".laudo-card-in{display:flex;gap:10px;align-items:flex-start;padding:10px 40px 10px 10px;" in novo)

print("\n=== 57. CABECALHO DO RISCO NO PC: FOTOS MAIORES + SIGLAS E-T-R-S ===")
# Usuario pediu, so para a versao PC (o mesmo ponto de corte de 900px que ja
# separa layout mobile/desktop no resto da tela do laudo): as miniaturas de
# equipamento/risco no dobro do tamanho (56x44 -> 112x88) e os 4 selos
# E-T-R-S (mesmo componente laudoSiglaChip ja usado na lista de cartoes,
# reaproveitado -- nao duplicado) mostrando quais campos ja tem texto
# aplicado. No celular nada muda: selos ficam escondidos e a miniatura
# continua do tamanho de sempre.
chk("miniaturas dobram de tamanho so a partir de 900px (o dobro do que ja era o tamanho de PC)",
    ".laudo-topo-thumbs .laudo-th{width:112px;height:88px;}" in novo
    and ".laudo-topo-thumbs .laudo-th{width:44px;height:36px;border-radius:7px;}" in novo)
chk("selos E-T-R-S comecam escondidos (mobile) e so aparecem a partir de 900px",
    ".laudo-topo-siglas{display:none;flex-shrink:0;gap:4px;}" in novo
    and ".laudo-topo-siglas{display:flex;}" in novo)
chk("cabecalho do risco desenha os selos reaproveitando laudoSiglaChip (mesma logica de cor da lista)",
    '<div class="laudo-topo-siglas">${laudoSiglaChip(item,"escopo","E")}' in novo)

print("\n=== 58. GERACAO EM LOTE DA IA PARA CEDO E AVISA O MOTIVO NA HORA ===")
# Usuario relatou: a IA tinha estourado o limite de uso, mas a geracao em
# lote ("Gerar o que falta") continuava tentando os 30 campos, um por um,
# cada um com ate 5 tentativas internas (chamarIAResiliente ja tinha isso),
# sem dar nenhum sinal de que estava tudo falhando -- so no final, depois
# de ~12 minutos, o toast dizia o motivo. Pedido do usuario: o app parar e
# mostrar o motivo, sem deixar a pessoa esperando a toa. Duas falhas
# SEGUIDAS (cada uma ja passou pelas 5 tentativas internas) e o gatilho --
# uma falha isolada (blip de rede) nao para nada, so a repeticao para.
chk("registrarResultadoCampo existe: limpa o aviso e zera a contagem no sucesso, acumula e avisa na falha",
    "let falhasSeguidas = 0, paradoPorFalhas = false;" in novo
    and "const LIMITE_FALHAS_SEGUIDAS = 2;" in novo
    and 'progressoAtualizar(undefined, undefined, undefined, "Sem resposta da IA — " + (__iaMotivoFalha || "motivo desconhecido"));' in novo
    and "if(falhasSeguidas >= LIMITE_FALHAS_SEGUIDAS) paradoPorFalhas = true;" in novo)
chk("os 3 pontos que chamam a IA (escopo, tarefa, risco/existente/solucao em paralelo) registram o resultado e podem parar o lote",
    novo.count("registrarResultadoCampo(!!jEscopo.texto);") == 1
    and novo.count("registrarResultadoCampo(!!j.texto);") == 2
    and novo.count("if(paradoPorFalhas) break;") == 3)
chk("painel de progresso ganhou uma linha de aviso visivel (nao só um toast escondido até o fim)",
    ".prog-aviso{font-size:11.5px;font-weight:700;color:#8A5B00;background:#FFF3D6;" in novo
    and '<div class="prog-aviso" id="progAviso" style="display:none"></div>' in novo
    and "function progressoAtualizar(feito, total, sub, aviso){" in novo)
chk("laudoGerarLinha (gerar 1 linha) tambem mostra o motivo da falha, igual laudoGerarFaltantes ja mostrava",
    'toast(__iaCelulasVazias>0 ? `Alguns campos não puderam ser gerados${__iaMotivoFalha? ` — ${__iaMotivoFalha}` : ""}` : "Textos gerados", __iaCelulasVazias===0);' in novo)

print("\n=== 59. RISCO + MITIGACAO EXISTENTE + SOLUCAO PEDIDOS EM PARALELO ===")
# Usuario reportou a IA demorando muito para escrever os textos. Os 3 campos
# de um mesmo risco eram pedidos um de cada vez -- ate 3 idas e voltas
# sequenciais por risco, esperando a resposta de um para so entao pedir o
# proximo. Nenhum dos 3 depende do texto que os outros vao gerar (cada um
# parte so do que o inspetor preencheu em campo), entao agora sao
# disparados juntos via Promise.all -- igual ja era feito para o escopo do
# equipamento (equipamento+escopo, mais acima na mesma funcao).
_irp = novo.find("const camposPendentes = [];")
_fimIrp = novo.find("if(i % 5 === 4) marcarAlterado();", _irp)
_trechoIrp = novo[_irp:_fimIrp] if _irp > 0 else ""
chk("cache de reuso continua resolvido na hora, sem virar chamada paralela",
    _irp > 0 and "gravados++; camposFeitos++;\n        continue;" in _trechoIrp
    and "camposPendentes.push({ campo, orig, ch, entradaCampo: laudoEntradaComReferencias(item, campo, orig, exemplos[campo]) });" in _trechoIrp)
chk("as chamadas pendentes disparam TODAS juntas (Promise.all), nao uma esperando a outra",
    "const respostas = await Promise.all(camposPendentes.map(p=> chamarIAResiliente(LAUDO_TIPO_PROMPT[p.campo], p.entradaCampo.texto)));" in _trechoIrp)
chk("cada resposta ainda passa por registrarResultadoCampo e pelo reuso, na mesma ordem em que foi pedida",
    "registrarResultadoCampo(!!j.texto);" in _trechoIrp
    and 'if(orig.trim()) reuso.set(ch, { texto:j.texto, duv:j.duvida||"", refs:entradaCampo.refs });' in _trechoIrp)
chk("so existe UMA pausa de 250ms por risco agora (depois do lote), nao mais uma por campo",
    novo.count("await esperar(250);") == 1)
chk("o aviso na tela junta os campos pedidos numa frase so, em vez de trocar um por vez",
    'camposPendentes.map(p=>CAMPO_ROTULO[p.campo]||p.campo).join(" + ")' in novo)

print("\n=== 60. APARELHO QUE NAO CRIOU NADA NAO REENVIA A ARVORE ===")
# Defeito relatado em campo e reproduzido com o codigo real: o motor tinha
# DUAS memorias respondendo a mesma pergunta. O recebimento perguntava "ja
# tenho este arquivo?" e o envio perguntava "ja enviei este arquivo?", em
# memorias diferentes. Aparelho com os dados mas sem o mapa de assinaturas
# (restaurou backup -- o mapa e excluido de proposito do backup --, limpou
# dados do navegador, reinstalou) fazia o recebimento responder "ja tenho,
# pulo" SEM gravar nada, e o envio responder "nunca mandei, mando tudo".
chk("sem assinatura, 'nao sei' -- nao mais 'nao mudou' (era a linha de origem do defeito)",
    "if(!reg) return !!seAindaNaoSabe;" in novo
    and "if(!reg) return false; // sem assinatura o item nem foi enviado/baixado por aqui" not in novo)
chk("sem assinatura, tamanho igual NAO basta -- confere o texto de verdade (protege edicao de campo)",
    "  if(!onedriveAssinaturaDe(chave)) return false;\n  if(tamanhoTextoLocalDoItem(tipo, itemLocal) !== tamanhoRemoto) return false;" in novo)
chk("os dois atalhos do cache de convergencia so valem com assinatura ja existente",
    "if(onedriveAssinaturaDe(chave) && arquivoJaExistente(arq.caminho, arq.tamanho)){" in novo
    and "&& !(onedriveAssinaturaDe(\"risco:\"+riscoExistente.id) && arquivoJaExistente(arq.caminho, arq.tamanho))" in novo)
chk("item convergido tambem assina -- e o que reconstroi o mapa sem enviar nada",
    "if(descritor.tipo !== \"fotos\" && (inseriu || onedriveItemJaConvergido(descritor, dados)))" in novo
    and novo.count("function onedriveItemJaConvergido(descritor, dados){") == 1
    and novo.count("function onedriveItemLocalNoLugarDoDescritor(descritor, id){") == 1)
chk("so assina quando os carimbos sao IGUAIS -- versao local mais nova continua subindo",
    "return (dados.atualizadoEm || dados.criadoEm || 0) === (local.atualizadoEm || local.criadoEm || 0);" in novo)
# Conflito de POSICAO: o mesmo item movido para pais diferentes em dois
# aparelhos deixa DUAS copias na nuvem, em enderecos diferentes. Uma busca
# solta pela arvore acharia o item (no endereco vencedor) mesmo estando
# lendo o arquivo da copia orfa -- e a assinatura sairia apontando para a
# pasta errada. Descendo pelos ids de pai do proprio descritor, a orfa
# simplesmente nao e reconhecida.
chk("a busca desce pelos ids do descritor -- copia orfa noutro endereco nao e reconhecida",
    "const local = onedriveItemLocalNoLugarDoDescritor(descritor, dados.id);" in novo
    and "const proj = projs.find(p=>p.id===descritor.projId);" in novo
    and "const area = (proj.areas||[]).find(a=>a.id===descritor.areaId);" in novo
    and "onedriveItemLocalPorTipoId" not in novo)
chk("cinto de seguranca: envio automatico espera a primeira varredura com o mapa vazio",
    novo.count("function onedriveEnvioAutomaticoDeveEsperar(){") == 1
    and "if(!onProgresso && onedriveEnvioAutomaticoDeveEsperar()) return;" in novo
    and "if(onedriveCarregarAssinaturas(__assinaturasOneDriveSimples).size > 0) return false;" in novo)
chk("a varredura de recebimento libera o envio ao terminar (nao trava para sempre)",
    novo.count("let __downloadJaVarreuNestaSessao = false;") == 1
    and novo.count("__downloadJaVarreuNestaSessao = true;") == 1)
chk("nada do filtro de pendentes do envio foi alterado -- a correcao e toda do lado do recebimento",
    "    if(!registro) return true;                              // nunca subiu" in novo
    and "    if(registro.atualizadoEm !== it.atualizadoEm) return true; // mudou desde a última subida" in novo)

print("\n=== 61. PAGINA DE BACKUP LIMPA: UM PAINEL SO, SECOES AGRUPADAS ===")
# A pagina tinha 9 secoes alternando assunto (Sincronizacao / Backup /
# Sincronizacao / Backup...), "Aparencia" no meio sem pertencer a nenhum dos
# dois, e QUATRO geradores de painel empilhados dentro de "Entre aparelhos"
# (syncProgressoHtml + syncGruposHtml + onedriveStatusPendenteHtml +
# onedriveDiagnosticoInlineHtml), cada um criado numa investigacao diferente
# e nenhum removido depois. Usuario pediu: ver o que esta sincronizando, o
# que falta em TEMPO e TAMANHO, e qual foi o erro.
chk("existe um painel unico que junta andamento + o que falta + erro",
    novo.count("function syncPainelHtml(){") == 1
    and "${syncPainelHtml()}" in novo)
chk("os tres paineis antigos nao sao mais empilhados soltos na tela",
    "${syncProgressoHtml()}\n  ${syncGruposHtml()}" not in novo
    and "${!__sincronizandoAgora ? onedriveStatusPendenteHtml() : ''}" not in novo)
chk("syncGruposHtml e onedriveStatusPendenteHtml continuam existindo, agora usados DENTRO do painel",
    "const detalhe = emAndamento ? syncGruposHtml() : (nadaPendente ? \"\" : onedriveStatusPendenteHtml());" in novo)
chk("estimativa de TEMPO existe e so aparece com velocidade realmente medida",
    novo.count("function syncTempoEstimado(bytes){") == 1
    and 'if(typeof bps !== "number" || bps <= 0) return "";' in novo
    and novo.count("function syncFecharMedicaoVelocidade(iniciadoEm){") == 1)
chk("a velocidade e medida no unico ponto por onde passa todo byte transferido",
    "if(ok !== false && bytes > 0) __syncBytesRodada += bytes;" in novo
    and "syncFecharMedicaoVelocidade(__syncIniciadoEm);" in novo)
chk("amostra pequena demais nao vira velocidade (estragaria toda estimativa seguinte)",
    "if(__syncBytesRodada >= 200*1024 && seg >= 2){" in novo)
chk("o ERRO mais recente aparece no painel, com motivo, sem precisar abrir o diagnostico",
    novo.count("function syncUltimaFalha(){") == 1
    and "if(ev && ev.ok === false && !ev.reparo) return ev;" in novo
    and "Falhou ao enviar" in novo and "Falhou ao receber" in novo)
chk("historico virou bloco recolhivel, com o mesmo padrao do diagnostico",
    novo.count("function syncHistoricoHtml(){") == 1
    and "toggleHistoricoSync(){ STATE.ui.histSyncAberto = !STATE.ui.histSyncAberto; render(); }," in novo
    and "if(!STATE.ui.histSyncAberto){" in novo)
chk("'Aparencia' saiu da pagina de backup e foi para Configuracoes",
    novo.count('<div class="section-title">Aparência</div>') == 1
    and novo.find('<div class="section-title">Aparência</div>') < novo.find("function screenSimplesConfigBackup"))
# A funcao seguinte no arquivo e screenSimplesConfigEmpresa (nao a de
# Exportacoes, que vem ANTES) -- o recorte precisa terminar nela.
_ini61 = novo.find("function screenSimplesConfigBackup")
_fim61 = novo.find("\nfunction screenSimplesConfigEmpresa", _ini61)
chk("as secoes nao alternam mais de assunto: Sincronizacao, depois Backup, depois Dados",
    _ini61 > 0 and _fim61 > _ini61 and
    re.findall(r'<div class="section-title">([^<]+?)\s*(?:</div>|<button)', novo[_ini61:_fim61])  # 11/12/2026: o titulo pode levar o botao "i" de ajuda
    == ["Sincronização", "Sincronização · Fotos e consumo de dados", "Sincronização · Conta",
        "Backup · Pasta local do aparelho", "Backup · Arquivo completo (.json)",
        # "Recuperar fotos perdidas" entrou logo ANTES dos pontos de restauração,
        # que é de onde ela puxa as fotos — os dois assuntos ficam vizinhos, e a
        # regra desta checagem (não alternar de assunto) continua respeitada.
        "Backup · Recuperar fotos perdidas",
        # "Reescrever as frases" entrou entre a recuperacao de fotos e os
        # pontos: as tres sao ferramentas de conserto do que ja existe e ficam
        # juntas. A regra desta checagem (nao alternar de assunto) segue
        # valendo -- tudo aqui e "Backup".
        "Backup · Reescrever as frases dos riscos",
        "Backup · Pontos de restauração (neste aparelho)", "Dados"])
chk("tamanho pequeno nao aparece mais como '0.0 MB'",
    "return `${g.qtd} ${onedriveRotuloTipo(t,g.qtd)} ${fecho} (${fmtBytes(g.bytes)})`;" in novo)
chk("nenhum recurso foi removido -- diagnostico, historico e os dois controles de foto continuam",
    novo.count("onedriveDiagnosticoInlineHtml()") >= 1
    and "App.onedriveToggleWifiConfirmado()" in novo
    and "App.onedriveToggleAutoWifi()" in novo
    and "App.onedriveBaixarPendentesConfirmar()" in novo
    and "App.onedriveVerificarBootstrapNovoDispositivo(true)" in novo)

print("\n=== 62. SINCRONIZACAO SOBREVIVE A ABA EM SEGUNDO PLANO ===")
# Usuario: "se eu sair da pagina para outro app ele perde a sincronizacao e
# aqueles itens voltam a precisar de sincronizar novamente". Duas causas
# independentes: (1) o vigia de 90 s sem avanco disparava porque o navegador
# segura os temporizadores da aba escondida -- as pausas de 200 ms entre
# itens viram quase um minuto cada e a sincronizacao, andando, era MORTA
# pelo proprio cronometro de seguranca; (2) a fila de fotos pendentes
# encolhia so na memoria e so ia ao disco no FIM do lote.
chk("vigia fica de sobreaviso com a aba escondida, em vez de desistir",
    'if(document.visibilityState === "hidden"){ marcarProgressoSync(); return; }' in novo)
chk("a checagem da aba vem ANTES da desistencia (senao nao protege nada)",
    novo.find('if(document.visibilityState === "hidden"){ marcarProgressoSync(); return; }')
    < novo.find('reject(new Error("ONEDRIVE_TEMPO_ESGOTADO"))'))
chk("com a aba visivel o vigia continua valendo -- travar de verdade ainda e detectado",
    "if(__syncUltimoProgressoEm && (Date.now() - __syncUltimoProgressoEm > msSemProgresso)){" in novo)
chk("fila de fotos gravada durante o lote, com limite de ritmo",
    "const gravarPendentesSePassouTempo = () => {" in novo
    and "if(Date.now() - ultimaGravacao < 4000) return;" in novo
    and "else dbSet(STATE); // mesmo sem mudança de conteúdo, a fila encolheu" in novo)
chk("barra sem total conhecido volta a ser a animada, nao 100% fixo",
    "sync-progresso-trilha${pct==null?' sync-progresso-indeterminado':''}" in novo
    and "width:${pct!=null?pct:100}%" not in novo)

print("\n=== 63. 'NAO CONSEGUI VER' DEIXA DE VIRAR 'ESTA VAZIO' NA NUVEM ===")
# Causa da "sincronizacao que nunca tem fim", diagnosticada em campo em
# 19/08 com 1167 itens: quando a listagem de uma pasta falhava (429, rede,
# sessao), onedriveListarFilhosEmLote gravava lista VAZIA -- indistinguivel
# de pasta realmente vazia. A reconciliacao nao achava os arquivos daquelas
# pastas, concluia "faltava na nuvem", APAGAVA a assinatura e agendava
# reenvio; o reenvio gerava mais requisicoes, mais 429, mais pastas
# falsamente vazias. O diagnostico do usuario mostrava 17 dessas correcoes
# no mesmo segundo e o mesmo arquivo enviado duas vezes em 18 s.
# 01/09/2026: a marca deixou de ser um sim/nao global e passou a guardar QUAIS
# pastas falharam (secao 111). O que ela protege continua o mesmo; o que mudou e
# a granularidade da decisao.
chk("existe uma marca de varredura incompleta, levantada por toda falha de listagem",
    novo.count("let __arvoreNuvemIncompleta = false;") == 1
    and novo.count("function onedriveMarcarArvoreIncompleta(motivo, caminho){") == 1
    and 'onedriveMarcarArvoreIncompleta("sem token")' in novo
    and 'catch(e){ onedriveMarcarArvoreIncompleta("pasta " + caminho, caminho); resultado.set(caminho, []); }' in novo)
chk("cada varredura comeca com a marca limpa (senao a autocura travaria para sempre)",
    "__arvoreNuvemIncompleta = false; // cada varredura começa limpa" in novo)
chk("reconciliacao nao apaga assinatura a partir de foto furada (agora por area)",
    "if(__areaTeveFalhaNaListagem(__areaDoItemNuvem(item, prefixo))) continue;" in novo
    and "function __areaTeveFalhaNaListagem(caminhoArea){" in novo)
chk("a protecao antiga (nuvem TOTALMENTE vazia) continua de pe -- a nova cobre o caso parcial",
    "if(existentes.size===0 && temProjetosLocais) return 0;" in novo)
chk("indice da nuvem nao e guardado a partir de varredura furada",
    "if(__arvoreNuvemIncompleta) return;" in novo
    and novo.find("if(__arvoreNuvemIncompleta) return;") > novo.find("function onedriveGuardarIndiceNuvem"))
chk("a autocura legitima continua existindo -- so passou a exigir foto completa",
    'registrarEventoSync("up", reg.arquivo, item.tipo, 0, true, "faltava na nuvem — reenvio agendado"' in novo
    and "mapa.delete(item.id);" in novo)

print("\n=== 64. A TRAVA DE 50 S MEDE TEMPO PARADO, NAO DURACAO TOTAL ===")
# Usuario: "as tentativas de sincronizacao falham mesmo com a pagina aberta".
# Existiam DOIS vigias. comVigilanciaDeProgresso ja media tempo sem avanco; o
# segundo, no visibilitychange, media o tempo TOTAL desde o inicio e abortava
# qualquer sincronizacao com mais de 50 s ao voltar para a aba. Com 1170 itens
# e dezenas de MB, passar de 50 s e o normal -- bastava alternar de aba um
# instante e voltar para matar uma sincronizacao saudavel. Piorou depois que o
# primeiro vigia parou de matar em segundo plano: a sincronizacao passou a
# durar mais e a cair nesta segunda trava com mais frequencia.
chk("a trava do visibilitychange mede tempo SEM AVANCO, nao duracao total",
    "const paradoHa = __syncUltimoProgressoEm" in novo
    and "if(__sincronizandoAgora && paradoHa > 50000){" in novo
    and "__sincronizandoAgora && __syncIniciadoEm && (Date.now() - __syncIniciadoEm > 50000)" not in novo)
chk("sem carimbo de progresso ainda ha alternativa -- nao fica girando para sempre",
    "(__syncIniciadoEm ? (Date.now() - __syncIniciadoEm) : 0)" in novo)
chk("a mensagem nao afirma mais 'segundo plano' para quem estava com a pagina aberta",
    "A sincronização parou de responder e foi encerrada." in novo
    and "interrompida porque o aparelho ficou em segundo plano" not in novo)

print("\n=== 65. GRAU DO DANO COM TEXTO NOVO, SEM MEXER NO QUE JA FOI GRAVADO ===")
# Pedido: "Arranhao" vira "Arranhao / Escoriacao / Contusao" e "Corte" vira
# "Corte / Laceracao", mantendo a pontuacao e valendo em TODO ponto onde ja
# houver um grau escolhido. O texto da classificacao nao e so rotulo: e a
# CHAVE gravada em risco.gpd e a chave de busca da pontuacao. Reescrever os
# riscos carimbaria os 1.100+ como alterados e devolveria a arvore inteira a
# fila de sincronizacao -- caro e arriscado para uma mudanca de redacao. Por
# isso o nome antigo e aceito e convertido NA LEITURA, sem gravar nada.
chk("a tabela usa os nomes novos com a pontuacao intacta",
    'classificacao:"Arranhão / Escoriação / Contusão"' in novo
    and 'classificacao:"Corte / Laceração"' in novo
    and 'valor:0.1' in novo and 'valor:0.5' in novo)
chk("existe a camada de compatibilidade com o nome antigo",
    novo.count("const GPD_RENOMEADOS = {") == 1
    and novo.count("function gpdCanonico(valor){") == 1
    and '"Arranhão": "Arranhão / Escoriação / Contusão",' in novo
    and '"Corte":    "Corte / Laceração",' in novo)
chk("a conversao so entra quando a busca direta falha (nao contamina PO/FE/NP)",
    "let item = tabela.find(x=>x.classificacao===classificacao);" in novo
    and "const c = gpdCanonico(classificacao);" in novo
    and "if(c !== classificacao) item = tabela.find(x=>x.classificacao===c);" in novo)
chk("os pontos que LEEM risco.gpd convertem antes de usar",
    novo.count("${gpdOpcoesHtml(r)}") == 2 and "gpdLesaoDe(r) || gpdCanonico(r && r.gpd)" in _corpoDe(novo, "gpdOpcoesHtml")   # 30/12/2026: os dois seletores saem daqui
    and "const gpd = gpdCanonico(r && r.gpd);" in novo
    and "PLR_GPD_FRONTEIRA.indexOf(gpdCanonico(r && r.gpd)) >= 0" in novo
    and "${gpdCanonico(r.gpd)===gpdSug?" in novo)
# 3 eventos apontam para "Corte / Laceração": Corte, Projeção de particulas e
# — depois do alinhamento decidido em 19/08 — a propria Laceração.
chk("montador de risco e tabela do PLr passaram a citar os nomes novos",
    novo.count('gpd:"Corte / Laceração"') == 3
    and novo.count('gpd:"Arranhão / Escoriação / Contusão"') == 1
    and 'const PLR_GPD_S1 = ["Arranhão / Escoriação / Contusão", "Corte / Laceração"];' in novo)
chk("nenhum dado do usuario e reescrito -- nao ha migracao carimbando risco.gpd",
    "r.gpd = gpdCanonico(" not in novo and "risco.gpd = gpdCanonico(" not in novo)
# Decisao do engenheiro responsavel (19/08): alinhar os eventos ao grau que
# passou a levar o nome deles. Antes "Laceracao" e "Contusao" sugeriam
# "Fratura osso menor" (2) -- grau cujo nome nao os cita, enquanto outro
# passou a citar. Isto MUDA a pontuacao sugerida (2 -> 0,5 e 2 -> 0,1) e vale
# so para risco NOVO: aplicarSugestoesRisco so preenche gpd vazio.
chk("eventos 'Laceracao' e 'Contusao' apontam para o grau que leva o nome deles",
    '{ v:"Laceração",              gpd:"Corte / Laceração",' in novo
    and '{ v:"Contusão",               gpd:"Arranhão / Escoriação / Contusão",' in novo
    and '{ v:"Laceração",              gpd:"Fratura osso menor",' not in novo
    and '{ v:"Contusão",               gpd:"Fratura osso menor",' not in novo)
chk("risco ja preenchido continua intocado -- a sugestao so entra em gpd vazio",
    'if(!String(r.gpd||"").trim()){' in novo)

print("\n=== 66. CHAVE DE IA POR PROVEDOR, COM ALTERNANCIA AUTOMATICA NO LIMITE DE USO ===")
# Pedido do usuario: configurar as chaves dos provedores gratuitos de uma vez
# e o app alternar sozinho quando um esgota o limite, em vez de precisar
# perceber, abrir Configuracoes e copiar a chave de novo do site. Antes havia
# UMA chave salva (apr_ia_apikey) para o provedor ativo -- trocar de provedor
# perdia a chave do anterior. Agora ha um mapa por provedor
# (apr_ia_apikeys) e um carimbo por provedor (o mesmo padrao ja usado em
# getPromptsEm/marcarPromptAlterado), para que sincronizar o Gemini de um
# aparelho e o Groq de outro nao apague nenhum dos dois.
chk("mapa de chaves por provedor existe, com migracao do formato antigo (uma chave so)",
    novo.count('const IA_LOCALSTORAGE_KEYS = "apr_ia_apikeys";') == 1
    and novo.count("function getIAApiKeysMapa(){") == 1
    and "const antiga = localStorage.getItem(IA_LOCALSTORAGE_KEY);" in novo
    and 'localStorage.setItem(IA_LOCALSTORAGE_KEYS, JSON.stringify(mapa));' in novo)
chk("getIAApiKey/setIAApiKey continuam sem argumento (30+ pontos de chamada nao mudam)",
    "function getIAApiKey(){ return getIAApiKeysMapa()[getIAConfig().provedor] || \"\"; }" in novo
    and novo.count("function setIAApiKey(v){") == 1)
chk("cada provedor tem seu proprio carimbo de sincronizacao, nao um so compartilhado",
    novo.count("function getApiKeysEm(){") == 1
    and novo.count("function marcarChaveIAAlterada(provedorId){") == 1
    and "marcarChaveIAAlterada(getIAConfig().provedor);" in novo  # onIAApiKeyInput
    and "marcarChaveIAAlterada(provedor);" in novo)  # App.removerChaveIA
chk("o pacote de sincronizacao leva o mapa novo E o campo antigo (compatibilidade)",
    "apiKeys: { ...getIAApiKeysMapa() }," in novo
    and "apiKeysEm: { ...getApiKeysEm() }," in novo
    and "apiKeyEm: getApiKeyEm()," in novo)
chk("a mesclagem percorre a UNIAO de apiKeys e apiKeysEm, nao so apiKeys",
    "const idsProvedores = new Set([...Object.keys(pacote.apiKeys), ...Object.keys(emRemotoPorProvedor)]);" in novo)
chk("pacote antigo (so uma chave, sem apiKeys) ainda e aceito -- aparelho nao atualizado nao para de sincronizar",
    'else if(typeof pacote.apiKey === "string"){' in novo)
chk("provedor disponivel para alternancia so entra com chave salva, gratuitos primeiro, pago so com o interruptor",
    novo.count("function iaProvedoresDisponiveis(incluirPagos){") == 1
    and 'id !== "personalizado"' in novo
    and "(incluirPagos || IA_PROVEDORES[id].gratuito)" in novo)
chk("trocar de provedor troca tambem endpoint e modelo juntos, e nao repete se ja e o ativo",
    novo.count("function trocarProvedorIAAtivo(novoId){") == 1
    and "if(!IA_PROVEDORES[novoId] || c.provedor === novoId) return;" in novo)
chk("a alternancia automatica so entra por limite de uso (429) e persiste a troca antes de repetir o pedido",
    "if(__iaUltimoStatus === 429 && getIAConfig().alternarProvedorAutomatico !== false){" in novo
    and "trocarProvedorIAAtivo(candidato);" in novo
    and novo.count("await iaTentarComRetentativas(tipo, textoUsuario);") == 2)
chk("provedor pago nunca entra na alternancia automatica sem o interruptor ligado (por padrao, desligado)",
    "if(c.alternarIncluirPagos===undefined) c.alternarIncluirPagos = false;" in novo
    and "iaProvedoresDisponiveis(!!getIAConfig().alternarIncluirPagos)" in novo)
chk("cada provedor com link de geracao de chave abre em aba nova (Personalizado nao tem link)",
    novo.count("linkChave:") == 5
    and 'linkChave: null,' in novo
    and 'target="_blank" rel="noopener noreferrer">${ic(\'share\')} Abrir site para gerar a chave</a>' in novo)

print("\n=== 67. EDITAR AREA/MAQUINA/TAREFA/RISCO SEM SAIR DA PAGINA DO LAUDO ===")
# Pedido do usuario, a partir da tela de Avaliacao HRN: quando Frequencia ou
# Nº de pessoas nao estao preenchidos na tarefa, o alerta so dizia "edite a
# tarefa para preencher" -- sem nenhum jeito de agir dali, era preciso sair
# do laudo, ir ate o cadastro em campo, achar a tarefa e voltar. O pedido foi
# mais amplo: poder alterar area, equipamento, tarefa E risco direto da
# pagina do laudo. A solucao REAPROVEITA os mesmos modais do cadastro em
# campo (abrirModalAreaS/MaquinaS/TarefaS/RiscoS, com o mesmo formulario e a
# mesma gravacao) -- nao existe formulario duplicado so para o laudo.
chk("o menu '...' do laudo ganhou atalhos para area, maquina e tarefa, alem do risco que ja existia",
    novo.count("App.laudoEditarTarefa('${rid}')") == 1
    and novo.count("App.laudoEditarEquipamento('${rid}')") == 1
    and novo.count("App.abrirModalAreaS('${item.area.id}','${item.proj.id}')") == 1)
chk("os atalhos passam por metodos que sincronizam o 'atual' antes de abrir",
    "  laudoEditarEquipamento(rid){" in novo and "  laudoEditarTarefa(rid){" in novo
    and novo.count("laudoSincronizarAtuais(it);") == 3)
_iniMenu = novo.find("menuLaudoCard(rid, tarefaId){")
_fimMenu = novo.find("laudoCopiarRisco(rid){", _iniMenu)
_trechoMenu = novo[_iniMenu:_fimMenu]
chk("os atalhos novos ficam entre 'editar risco' e 'copiar risco', sem reordenar o resto do menu",
    _trechoMenu.find("Visualizar / editar o risco") < _trechoMenu.find("Editar a tarefa")
    < _trechoMenu.find("Editar a máquina/ativo") < _trechoMenu.find("Editar a área")
    < _trechoMenu.find("Copiar risco") < _trechoMenu.find("Excluir risco"))
chk("nenhum modal foi duplicado -- os atalhos chamam as MESMAS funcoes do cadastro em campo",
    novo.count("abrirModalAreaS(id, projetoSId, onSaved){") == 1
    and novo.count("abrirModalMaquinaS(id, areaSId, onSaved){") == 1
    and novo.count("abrirModalTarefaS(id, maquinaSId, onSaved){") == 1
    and novo.count("function formAreaSHtml(){") == 1
    and novo.count("function formMaquinaSHtml(){") == 1
    and novo.count("function formTarefaSHtml(){") == 1)
chk("o alerta de FE/NP sem preenchimento virou acao direta, nao so texto",
    "A tarefa não tem frequência informada." in novo
    and "A tarefa não tem nº de pessoas informado." in novo
    and novo.count("Editar tarefa</button>") >= 2)

print("\n=== 68. TAREFA SEM NOTA DE CAMPO: 'SEU TEXTO' CAI PARA O NOME DELA ===")
# Usuario reportou: digitou o nome da tarefa em "Outra tarefa (especificar)"
# mas a Descricao da tarefa, na revisao do laudo, mostrava "(nada escrito em
# campo)" -- como se nada tivesse sido informado. laudoTextoOriginal so olhava
# tarefa.descricao (a nota opcional), nunca o nome/tarefaOutro. Mesmo padrao
# de fallback que "solucao" ja usava (cai para descMedida quando nao ha
# proposta) -- so deixa de esconder o que o inspetor de fato digitou.
chk("laudoTextoOriginal('tarefa') cai para o nome da tarefa quando a nota de campo esta vazia",
    'if(campo==="tarefa")  return item.tarefa.descricao || valOuOutro(item.tarefa.tarefa, item.tarefa.tarefaOutro) || "";' in novo)
chk("a nota de campo escrita pelo inspetor continua vencendo (fallback so entra quando ela esta vazia)",
    novo.find('if(campo==="tarefa")  return item.tarefa.descricao ||') > 0)
# 21/08: o escopo saiu desta checagem porque passou a levar o NOME da maquina
# de proposito (secao 70). Risco e Mitigacao existente continuam sem fallback
# nenhum — sao texto que o engenheiro escreveu, e nao ha outro campo de onde
# tirar substituto sem inventar conteudo.
chk("Risco e Mitigacao existente continuam sem fallback -- a mudanca nao vazou para eles",
    'if(campo==="risco")   return item.risco.descricao || "";' in novo
    and 'if(campo==="existente") return item.risco.descMedida || "";' in novo)

print("\n=== 69. LAPIDES QUE VIAJAM: EXCLUSAO FEITA NUM APARELHO VALE NOS OUTROS ===")
# Usuario: "riscos excluidos em outro dispositivo estao ficando duplicados no
# meu". Reproduzido em banco.js: a lapide ("apaguei isto de proposito") ficava
# SO no aparelho que apagou. Os outros continuavam com a copia e a autocura
# deles via o arquivo faltando na nuvem, concluia "meu envio falhou" e
# REENVIAVA — o item excluido voltava para a nuvem e dali para todo aparelho
# novo. Tres defeitos numa causa so.
chk("a lapide entrou no relogio logico (nao sai mais de Date.now() cru)",
    "  const agora = agoraSync();\n  ids.forEach(id=>{ if(id) STATE.exclusoesConfirmadas[id] = agora; });" in novo)
chk("existe o subsistema de sincronizacao das lapides, no mesmo molde de equipe/IA",
    novo.count("function montarPacoteLapides(){") == 1
    and novo.count("function aplicarPacoteLapides(pacote){") == 1
    and novo.count("async function onedriveSincronizarLapides(forcar){") == 1
    and "const SUBPASTA_CONFIG_LAPIDES = SUBPASTA_BACKUP + \"/Config\";" in novo)
chk("a mesclagem e por UNIAO, com carimbo por id e com exclusao de qualquer idade",
    "if(ts > (minhas[chave] || 0)){ minhas[chave] = ts; registrarCarimboVisto(ts); mudou = true; }" in novo
    and "LAPIDE_VALIDADE_MS" not in novo[novo.index("function aplicarPacoteLapides(pacote){"):novo.index("async function onedriveSincronizarLapides(forcar){")]  # 24/12/2026: a exclusao antiga entra, para continuar recusando copia velha
    and "const faltaNoRemoto = Object.keys(minhas).some(k=>!(k in remotas));" in novo)
# TRAVA 1 — exclusao so vence quem e mais antigo que ela.
chk("edicao feita DEPOIS da exclusao vence a exclusao",
    novo.count("function lapideVenceDadosRemotos(chave, dados){") == 1
    and "return ((dados && (dados.atualizadoEm || dados.criadoEm)) || 0) < ts;" in novo)
# TRAVA 2 — a ramificacao inteira e poupada por um unico item editado.
chk("um item editado salva a ramificacao inteira (area > maquina > tarefa > risco)",
    novo.count("function __subarvoreTocadaDepoisDe(tipo, item, ts){") == 1
    and "if((item.atualizadoEm || item.criadoEm || 0) >= ts) return true;" in novo
    and novo.count("function __lapideFilhos(tipo){") == 1)
# TRAVA 3 — o freio de exclusao em massa passa a valer tambem na CHEGADA.
chk("freio de exclusao em massa tambem na chegada, contando a subarvore",
    novo.count("function aplicarLapidesNaArvore(permitirEmMassa){") == 1
    and "if(!permitirEmMassa && exclusaoEmMassaSuspeita(itensQueSaem, Math.max(0, totalAgora - itensQueSaem))){" in novo
    and novo.count("function __tamanhoSubarvore(tipo, item){") == 1)
chk("a autocura deixou de ressuscitar o que foi apagado de proposito",
    "if(lapideVenceDadosRemotos(item.id, item.dados)){" in novo
    and novo.find("if(lapideVenceDadosRemotos(item.id, item.dados)){") < novo.find('"faltava na nuvem — reenvio agendado"'))
chk("item que sumiu do aparelho tambem gera lapide (segunda porta da exclusao)",
    "if(!confirmadaAntes) registrarLapidesExclusao([id]);" in novo
    and "const confirmadaAntes = exclusaoConfirmadaPeloUsuario(id);" in novo)
chk("a mesclagem recusa por carimbo, nao mais recusa seca",
    "if(descritor.tipo!==\"fotos\" && dados && dados.id && lapideVenceDadosRemotos(descritor.tipo+\":\"+dados.id, dados)) return false;" in novo
    and "exclusaoConfirmadaPeloUsuario(descritor.tipo+\":\"+dados.id)) return false;" not in novo)
chk("as lapides chegam ANTES do envio e ANTES da autocura (a ordem e o que corrige)",
    novo.find("await onedriveSincronizarLapides(!!onProgresso);") < novo.find('await onedriveSincronizarModulo("Simplificado"')
    and novo.find("await onedriveSincronizarLapides(true);") < novo.find("onedriveReconciliarComArvore(download.arvore)"))
chk("exclusao nova nao espera a janela de 10 min para viajar",
    "__lapidesSyncUltimaVerificacao = 0;" in novo)
chk("toda remocao por lapide deixa rastro no historico",
    'registrarEventoSync("del", chave, a.tipo, 0, true, "excluido em outro aparelho", "");' in novo)

print("\n=== 70. ESCOPO DO EQUIPAMENTO LEVA O NOME DA MAQUINA ===")
# Usuario, com print: "Seu texto de campo" do Escopo mostrava so "CNV-002" — a
# Descricao (opcional) da maquina, que em campo e usada para o codigo do ativo.
# O nome ("Mesa que alimenta a CV-3404") e o primeiro campo preenchido e e o que
# identifica o equipamento; sem ele o laudo saia com um codigo solto sempre que a
# IA ainda nao tivesse gerado o texto. A geracao da IA ja mandava Nome +
# Descricao — quem estava atras eram a tela e o texto final.
chk("o escopo monta nome + descricao, sem repetir quando sao iguais",
    "const nomeMaq = nomeMaquinaS(item.maquina);" in novo
    and 'if(nomeMaq && descMaq && descMaq !== nomeMaq) return nomeMaq + " — " + descMaq;' in novo
    and 'return descMaq || nomeMaq || "";' in novo)
chk("o texto do escopo continua com coluna propria e NAO sobrescreve a descricao de campo",
    'maquina: { ...item.maquina, escopo: t.escopo || item.maquina.escopo || "" },' in novo)
chk("a geracao da IA continua mandando Nome e Descricao juntos",
    novo.count("Nome: ${nomeMaquinaS(") == 4)

print("\n=== 71. IMPORTAR TEXTOS DO LAUDO GERADOS FORA DO APP ===")
# Usuario: "criamos todo um sistema de IA para alimentar os laudos atraves da
# API mas a API nao consegue tratar o volume". Medido no backup dele: 1209
# textos pendentes — muito acima do que os planos gratuitos entregam em limite
# de requisicao e cota diaria. Este caminho aceita os mesmos textos escritos
# fora do app. O que ele NUNCA pode fazer e passar por cima de decisao do
# engenheiro ou encostar em dado de campo — e disso que tratam as checagens.
chk("existe a funcao de importacao, com formato proprio e campos declarados",
    novo.count("function importarTextosLaudo(pacote, opts){") == 1
    and 'const LAUDO_TEXTOS_FORMATO = "apr-textos-laudo-v1";' in novo
    and 'const LAUDO_CAMPOS_IMPORTAVEIS = ["escopo", "tarefa", "nome", "risco", "existente", "solucao"];' in novo)
chk("o texto entra como SUGESTAO a decidir, nunca como decisao tomada",
    'laudoSet(item, campo, { sug: texto, st: "pend", duv: String((linha && linha.duvida) || "").trim() });' in novo)
chk("por padrao, campo que ja tem texto ou decisao NAO e tocado",
    "const jaTinhaAlgo = !!(g.sug || g.fin || g.st) && !laudoSugComEntidadeCrua(g);" in novo  # 24/09/2026: sugestao com entidade crua e sem decisao pode ser regravada
    and "if(jaTinhaAlgo && !reavaliar){ res.pulados++; return; }" in novo)
chk("recusado NUNCA e reavaliado, ligado ou nao o interruptor",
    'if(g.st === "no"){ res.pulados++; return; }' in novo)
chk("arquivo de outro formato e recusado inteiro, sem aplicar nada",
    "if(pacote.formato !== LAUDO_TEXTOS_FORMATO || !Array.isArray(pacote.textos)) return null;" in novo)
chk("a importacao passa por laudoSet — ou seja, carimba para sincronizar",
    novo.count("laudoSet(item, campo, { sug: texto") == 2  # 10/11/2026: + o caminho do campo a revisar, tambem por laudoSet
    and "function laudoCarimbarParaSincronizar(item, campo){" in novo)
chk("botao, seletor de arquivo e aviso de resultado estao na tela",
    '<input type="file" id="fileTextosLaudo" accept="application/json,.json" hidden>' in novo
    and "Importar textos do laudo (.json)" in novo
    and "por já ter sua decisão." in novo
    and "sem item correspondente neste aparelho." in novo)
# O corpo da funcao so escreve via laudoSet: nenhuma atribuicao direta a campo
# de dado (descricao, nome, foto). Se algum dia alguem acrescentar uma, esta
# checagem cai — que e exatamente o ponto.
_ini71 = novo.find("function importarTextosLaudo(pacote, opts){")
_corpo71 = novo[_ini71:novo.find("\n}", novo.find("if(!simular && (res.aplicados > 0 || res.reavaliados > 0))", _ini71))]
chk("a importacao nao escreve em nenhum campo de dado de campo",
    _ini71 > 0
    and ".descricao =" not in _corpo71 and ".nome =" not in _corpo71
    and ".foto" not in _corpo71 and "atualizadoEm =" not in _corpo71)
# NUNCA escreve em "fin" — reavaliar nao pode reaplicar sozinho, so oferecer a
# sugestao nova ao lado do que ja esta no laudo.
chk("reavaliar nunca escreve em 'fin': o que ja esta no laudo continua ate a pessoa decidir de novo",
    "fin:" not in _corpo71)

print("\n=== 72. IMPORTAR DADOS DE PLAQUETA LIDOS FORA DO APP ===")
# Modelo, marca, numero de serie, ano, capacidade e tensao nao sao dados de
# campo -- sao lidos da foto da plaqueta, normalmente no escritorio. O app ja
# tem lerPlaquetaIA (leitura por API de visao, direto no draft da maquina).
# Este caminho aceita os mesmos seis campos quando a leitura foi feita fora
# do app -- e precisa da MESMA garantia: nunca sobrescrever o que ja existe.
chk("existe a funcao de importacao, com formato e campos proprios",
    novo.count("function importarDadosPlaqueta(pacote){") == 1
    and 'const PLAQUETA_FORMATO = "apr-plaqueta-v1";' in novo
    and 'const PLAQUETA_CAMPOS_IMPORTAVEIS = ["modelo", "marca", "numeroSerie", "anoFabricacao", "capacidade", "tensao", "tipoEquip", "tipoEquipOutro"];' in novo)
chk("so preenche campo vazio -- nunca sobrescreve o que ja existe",
    "if(valor && !jaTemValor){ m[campo] = valor; res.camposAplicados++; mudouEsta = true; }" in novo)
chk("a maquina e localizada em QUALQUER projeto/area, nao so no 'atual'",
    novo.count("function maquinaSimplesGlobalPorId(id){") == 1
    and "for(const p of (STATE.projetosSimples||[])){" in novo)
chk("maquina alterada ganha carimbo de sincronizacao (agoraSync), nao Date.now() cru",
    "if(mudouEsta){ m.atualizadoEm = agoraSync(); res.maquinasAtualizadas++; }" in novo)
chk("arquivo de outro formato e recusado inteiro, sem aplicar nada",
    'if(pacote.formato !== PLAQUETA_FORMATO || !Array.isArray(pacote.maquinas)) return null;' in novo)
chk("botao, seletor de arquivo e aviso de resultado estao na tela",
    '<input type="file" id="fileDadosPlaqueta" accept="application/json,.json" hidden>' in novo
    and "Importar dados de plaqueta (.json)" in novo
    and "Só preenche o que estiver vazio" in novo)

print("\n=== 73. FOTO DE CAMPO NAO PODE SER APAGADA POR ENGANO ===")
# A limpeza de fotos orfas decidia o que apagar lendo o STATE EM MEMORIA. Ela
# roda em segundo plano (quem chama nao espera), e nesse intervalo o STATE
# pode ter sido trocado inteiro -- na abertura do app ele comeca VAZIO ate a
# leitura do banco terminar. Pego nesse instante, todo o banco de fotos
# parecia orfao e era apagado de vez. As fotos antigas escapavam por estarem
# em algum ponto de restauracao; as tiradas depois do ultimo ponto (as do dia
# de campo) nao tinham protecao nenhuma. Estas checagens travam as duas
# pontas: de onde vem a lista de referencias, e o que acontece na duvida.
chk("a lista de referencias sai do registro GRAVADO, nao so do STATE em memoria",
    "const gravado = await new Promise((resolve)=>{" in novo
    and "fotosColetarRefs(gravado, referenciadas);" in novo
    and "fotosColetarIdsEmbutidas(gravado, referenciadas);" in novo)
chk("sem conseguir ler o registro gravado, NAO apaga nada",
    novo.count("if(!gravado) return;") == 1)
chk("o STATE em memoria continua sendo somado (uniao), nunca substituindo",
    "fotosColetarIdsEmbutidas(STATE, referenciadas);" in novo
    and "fotosColetarRefs(STATE, referenciadas);" in novo)
chk("os pontos de restauracao continuam protegendo as fotos deles",
    "for(const p of pontos) fotosColetarRefs(p, referenciadas);" in novo)
chk("o rascunho nao salvo tambem protege as fotos dele",
    "const rascunho = await lerDraftPersistente();" in novo
    and "if(rascunho){ fotosColetarIdsEmbutidas(rascunho, referenciadas); fotosColetarRefs(rascunho, referenciadas); }" in novo)
chk("existe disjuntor contra apagar quase todo o banco de uma vez",
    "if(remover.length >= 30 && remover.length > indice.size * 0.6){" in novo)
chk("o disjuntor deixa rastro em vez de sumir em silencio",
    'console.error("Limpeza de fotos abortada por seguran' in novo)
# Segunda ponta: foto que nao abre deixa de ser um quadro cinza mudo.
chk("foto que nao abre se identifica na tela, em vez de quadro vazio",
    'el.setAttribute("data-foto-perdida", "1");' in novo
    and 'el.title = "Foto n\u00e3o encontrada neste aparelho \u2014 refotografe";' in novo)
chk("a foto que ABRE continua entrando pelo mesmo caminho de sempre",
    "if(f){ el.src = f; return; }" in novo)
# A limpeza continua sendo limpeza: nada disso pode ter desligado a funcao.
chk("a limpeza continua sendo disparada pela gravacao, como antes",
    novo.count("fotosLimparOrfasSeForHora();") == orig.count("fotosLimparOrfasSeForHora();"))
chk("a trava de 10 minutos continua no lugar",
    "if(Date.now() - __ultimaLimpezaFotosEm < 10*60*1000) return;" in novo)
# A remocao em si continua sendo um delete simples por fid; ganhou so a limpeza
# da quarentena junto (secao 96), na MESMA transacao -- sem isso, uma foto
# apagada continuaria listada como orfa para sempre.
chk("a remocao em si nao mudou -- so a lista de quem pode ser removido",
    "remover.forEach(fid => { store.delete(FOTO_KEY_PREFIXO + fid); delete orfasDesde[fid]; });" in novo
    and "store.put(orfasDesde, DB_KEY_FOTOS_ORFAS);" in novo)

print("\n=== 74. FOTO SOBE SOZINHA TAMBEM NO IPHONE ===")
# onedriveEstaEmWifi() pergunta ao navegador o tipo de rede. O Safari do
# iPhone NAO implementa essa API (limitacao da Apple), entao a resposta era
# sempre "nao sei" -- e o codigo tratava "nao sei" como "nao e Wi-Fi". Na
# pratica, no iPhone a foto so subia no toque manual: um dia inteiro de campo
# no Wi-Fi terminava com tudo parado no aparelho, sem aviso nenhum.
chk("o ENVIO de fotos segue a politica do texto, nao a deteccao de Wi-Fi",
    "const podeSubirFotos = podeSincronizarAutomaticoAgora() || !!onProgresso;" in novo
    and "const podeSubirFotos = onedriveEstaEmWifi() || !!onProgresso;" not in novo)
chk("a deteccao de Wi-Fi continua existindo (nao foi arrancada do app)",
    novo.count("function onedriveEstaEmWifi(){") == 1)
chk("RECEBER foto automaticamente continua exigindo Wi-Fi confirmado",
    re.search(r"if\(STATE\.baixarFotosAutoWifi && onedriveEstaEmWifi\(\)(?: && !celularSoEnvia\(\))?\)\{", novo) is not None)  # 24/12/2026: no celular, nem no Wi-Fi
chk("o aviso de consumo so aparece em volume grande",
    "const LIMIAR_PERGUNTAR_BYTES = 20*1024*1024;" in novo)
chk("o aviso parou de afirmar em que rede o aparelho esta",
    "Voc\u00ea n\u00e3o parece estar no Wi-Fi. Sincronizar agora" not in novo)
chk("a tela explica que o envio NAO depende da chave de Wi-Fi",
    "O envio do seu trabalho n\u00e3o depende desta chave." in novo)
chk("a tela atribui a limitacao ao Safari, nao ao app",
    "limita\u00e7\u00e3o do Safari, n\u00e3o deste app" in novo)

print("\n=== 75. APARELHO DANIFICADO NAO CONTAMINA O SAUDAVEL ===")
# As fotos que sumiram do aparelho continuam EMBUTIDAS nos arquivos de texto
# da nuvem. Duas portas por onde o aparelho danificado destruia essa ultima
# copia: (a) subindo o proprio item e regravando o arquivo sem a foto;
# (b) subindo um pacote "fotos_" com [null,null], que do outro lado
# substituia as fotos BOAS por nulls.
chk("a leitura MARCA os itens cuja foto nao foi encontrada",
    novo.count("function marcarItensComFotoPerdida(") == 1
    and 'const CAMPO_MARCA_FOTO_PERDIDA = "__fotosPerdidas";' in novo)
# 02/09/2026: com a carga sob demanda a referencia NAO vira mais null na
# abertura -- ela fica no STATE e a foto e lida quando alguem precisa. A marca
# continua sendo posta na abertura, agora contra o INDICE do banco (secao 114):
# e o que a mantem significando "a foto nao esta mais aqui" em vez de "a foto
# nao esta carregada", que marcaria o aparelho inteiro e travaria o envio.
chk("a marca de dano continua sendo posta na abertura, contra o indice do banco",
    "marcarItensComFotoPerdida(bruto, indice);" in novo
    and "const indice = await fotosCarregarIndice(db);" in novo)
chk("so os campos PROPRIOS marcam o item (risco nao marca a maquina inteira)",
    novo.count("function __refsProprriasDoItem(") == 1
    and "if(k === campoFilhos) continue;" in novo)
chk("a marca NAO se apaga sozinha na leitura seguinte",
    "else if(obj[CAMPO_MARCA_FOTO_PERDIDA]) delete obj[CAMPO_MARCA_FOTO_PERDIDA]" not in novo)
# 02/09/2026: a trava saiu de dentro do filtro do envio e virou
# onedriveMotivoSegurado, consultada tambem pela conta e pelo diagnostico
# (secao 113). O que ela impede continua exatamente o mesmo.
# 02/09/2026: a trava ganhou a outra metade da pergunta -- so segura quando ha
# copia na nuvem para proteger (secao 117). O que ela impede continua o mesmo.
chk("item marcado NAO entra na fila de envio",
    "if(item.dados && item.dados[CAMPO_MARCA_FOTO_PERDIDA] && !onedriveNadaNaNuvemParaProteger(item))" in novo
    and "if(onedriveMotivoSegurado(it, idsDuplicadosNaArvore)) return false;" in novo)
chk("a marca de dano nunca viaja para a nuvem",
    "delete semFotos.__fotosPerdidas;" in novo)
chk("pacote de fotos so entra quando traz MAIS fotos reais do que ja existe",
    "const chegaram = v.filter(__ehFotoEmbutida);" in novo
    and "if(chegaram.length > aqui.length){ local[k] = chegaram; mudou = true; }" in novo)
chk("o teste antigo, que olhava so o TAMANHO da lista, saiu",
    "Array.isArray(v) && v.length>0 && (substituir || !Array.isArray(local[k]) || local[k].length===0)" not in novo)
chk("existe contagem de itens com foto perdida para a tela",
    novo.count("function contarItensComFotoPerdida(") == 1)

print("\n=== 76. RECUPERAR FOTOS DOS PONTOS DE RESTAURACAO ===")
# A faxina defeituosa nunca apagava foto referenciada por um ponto de
# restauracao -- entao as fotos que sumiram da tela continuam no aparelho,
# presas dentro dos pontos. Restaurar um ponto INTEIRO traria as fotos e
# levaria junto todo o trabalho feito depois dele; esta recuperacao entra nos
# pontos e pega SO AS FOTOS.
# Ancora pelo NOME, nao pela assinatura: a lista de parametros ja mudou
# duas vezes (onProgresso, depois desde) e cada vez derrubava a secao
# inteira por um motivo que nada tinha a ver com o que se quer provar.
_ini76 = novo.find("async function __recuperarFotosDosPontos(")
# O recorte termina na funcao seguinte a recuperacao. Entre ela e
# onedriveEstaEmWifi entrou depois a recomposicao de frases, que MEXE em
# atualizadoEm de proposito -- sem estreitar o recorte, a checagem de "a
# recuperacao nao mexe no carimbo" passava a acusar a funcao errada.
_fim76 = novo.find("\nfunction recomporFrasesDosRiscos", _ini76)
if _fim76 < 0:
    _fim76 = novo.find("\nfunction onedriveEstaEmWifi", _ini76)
chk("existe a recuperacao, com previa que nao altera nada",
    _ini76 > 0 and _fim76 > _ini76
    and novo.count("async function recuperarFotosDosPontos(") == 1
    and novo.count("async function contarFotosRecuperaveis(") == 1)
chk("junta os pontos do mais novo para o mais antigo",
    novo.count("function fotosGuardadasNosPontos(") == 1
    and "if(!reg.unicas[campo] && __ehFotoOuRef(item[campo])) reg.unicas[campo] = item[campo];" in novo)
# __ehFotoOuRef, nao ehFotoDataUrlPersist: com a carga sob demanda o campo
# cheio quase sempre guarda uma referencia, e le-lo como vazio faria a
# recuperacao passar por cima de foto boa (ver secao 114).
chk("NUNCA sobrescreve foto que ja esta boa",
    "if(__ehFotoOuRef(item[campo])) continue;" in novo)
chk("NUNCA reduz a quantidade de fotos que ja existe",
    # 24/12/2026: a lista e juntada (juntarFotosDaLista), nao mais trocada pela maior
    "const junta = juntarFotosDaLista(item, doPonto, idsReais);" in novo
    and "daqui.forEach((v, id)=> por(id, v));" in _corpoDe(novo, "juntarFotosDaLista")
    and "return lista.length > daqui.size ? lista : null;" in _corpoDe(novo, "juntarFotosDaLista"))
# O carimbo e o que decide quem vence na sincronizacao. Mexer nele faria a
# versao deste aparelho passar por cima do texto que a outra pessoa esta
# editando no escritorio -- perda de trabalho alheio para devolver uma foto.
chk("a recuperacao NAO mexe no carimbo de data de nenhum item",
    _ini76 > 0 and "atualizadoEm" not in novo[_ini76:_fim76])
chk("poe o item na fila SO pelas fotos, sem tocar no carimbo",
    novo.count("function marcarFotosPendentesParaEnvio(") == 1
    and "reg.fotosPendentes = true;" in novo
    and "delete reg.tamanhoFotos;" in novo)
chk("a marca de dano so sai quando NADA ficou faltando",
    "if(faltou === 0) delete item[CAMPO_MARCA_FOTO_PERDIDA];" in novo)
chk("ponto no formato antigo (foto embutida) tambem serve",
    novo.count("function __ehFotoOuRef(") == 1
    and "return ehFotoDataUrlPersist(v) || ehFotoRefPersist(v);" in novo)
chk("botao e aviso de resultado estao na tela",
    "App.recuperarFotosPerdidas(" in novo
    and "Devolver fotos — " in novo
    and "let __ultimaRecuperacaoFotos = null;" in novo)
chk("a tela deixa claro que nada e desfeito",
    "não desfaz nada" in novo)
# A versao 14:30 lia de uma vez os arquivos de TODAS as fotos citadas em TODOS
# os pontos -- uns 2 GB de imagem na memoria de um celular. E o mesmo erro que
# derrubava o Safari na exportacao do backup: corrigido o sintoma la, repetido
# aqui. A previa passa a usar o INDICE (so as chaves, sem byte nenhum) e a
# devolucao trabalha em lotes.
chk("a previa nao carrega nenhuma foto -- usa so o indice de chaves",
    "const indice = await fotosCarregarIndice(db);" in novo[_ini76:_fim76]
    and "if(ehFotoRefPersist(v)) return indice.has(v.slice(FOTO_REF_PREFIXO.length));" in novo)
chk("a devolucao trabalha em lotes, com tamanho declarado",
    "const RECUPERACAO_LOTE_ITENS = 20;" in novo
    and "for(let ini = 0; ini < alvos.length; ini += RECUPERACAO_LOTE_ITENS){" in novo)
chk("cada lote le so os seus arquivos e grava antes do seguinte",
    "const mapa = await fotosLerLote(db, refs);" in novo[_ini76:_fim76]
    and "mapa.clear();" in novo
    and "await dbSet(STATE);" in novo[_ini76:_fim76])
chk("a tela mostra o andamento por lote",
    "progressoAtualizar(feitos, total, feitos + \" de \" + total + \" itens\");" in novo)
# Recorte por data: comecar pequeno (o levantamento recente), conferir na
# tela, e so entao soltar o resto. Numa operacao que mexe em centenas de
# itens, poder testar num pedaco pequeno antes vale mais do que a pressa.
chk("da para recortar por data de criacao, e a previa usa o mesmo recorte",
    "async function contarFotosRecuperaveis(desde, so){" in novo
    and "async function recuperarFotosDosPontos(onProgresso, desde, so){" in novo
    and "if(corte && (Number(item.criadoEm) || 0) < corte) return;" in novo)
chk("a tela oferece os dois recortes",
    "App.recuperarFotosPerdidas(7)" in novo
    and "App.recuperarFotosPerdidas(0)" in novo
    and "criados nos últimos ${Number(dias)} dias" in novo)
# O ponto de restauracao e a UNICA coisa que segura as fotos que sumiram do
# resto do aparelho (fotosLimparOrfasSeForHora nunca remove foto referenciada
# por um ponto). Com o teto normal de 8 e um ponto criado a cada abertura
# depois de 4 h, bastavam algumas aberturas para os pontos antigos -- as
# fontes das perdas mais antigas -- irem embora em silencio.
chk("nao descarta ponto antigo enquanto houver foto perdida conhecida",
    "const MAX_PONTOS_COM_FOTO_PERDIDA = 20;" in novo
    and "if(contarItensComFotoPerdida() > 0) return Math.max(base, MAX_PONTOS_COM_FOTO_PERDIDA);" in novo)
chk("o teto normal continua valendo quando nao ha dano",
    "const base = onedriveTudoConfirmadoNaNuvem() ? MIN_PONTOS_RESTAURACAO : MAX_PONTOS_RESTAURACAO;" in novo)

print("\n=== 77. UM ITEM TEM UM ENDERECO NA NUVEM ===")
# Na nuvem real do usuario o projeto de id c268c7 existe em TRES pastas
# ("Corteva", "Corteva A", "Corteva Agriscience") -- heranca das renomeacoes
# antigas, que criavam pasta nova sem remover a antiga (ver secao 73). 25 das
# 70 areas ficaram duplicadas: 1226 arquivos a mais para listar e avaliar a
# cada ciclo. Pior, a assinatura de cada item e guardada por "tipo:id" -- UMA
# so para todas as copias -- entao cada copia sobrescrevia o tamanho
# registrado pela outra.
chk("existe a escolha da pasta canonica entre irmas de mesmo id",
    novo.count("function onedriveDuplicatasParaIgnorar(") == 1
    and novo.count("function __arquivosNoNo(") == 1)
chk("desempata pelo nome que o app calcularia hoje; sem ele, pela mais completa",
    "let escolhida = esperado ? lista.find(n=>n.nome === esperado) : null;" in novo
    and "if(!escolhida) escolhida = lista.reduce((a,b)=> __arquivosNoNo(b) > __arquivosNoNo(a) ? b : a);" in novo)
chk("uma pasta sozinha (o caso normal) nunca e ignorada",
    "if(lista.length <= 1) return;" in novo)
# Desde 05/10/2026 (secao 181) os quatro niveis nao descartam mais a pasta irma
# por inteiro: aplicam a escolha e fundem os filhos das irmas (onedriveFundirDuplicatas).
chk("os quatro niveis aplicam a escolha das duplicatas (via fusao das irmas, secao 181)",
    _corpoDe(novo, "onedriveClassificarNovosSimples").count("onedriveFundirDuplicatas(") == 4
    and "pularProj" not in _corpoDe(novo, "onedriveClassificarNovosSimples"))
# 1 definicao + 4 usos + mencoes em comentarios (o numero exato de mencoes em
# texto explicativo nao e o que importa aqui -- por isso o piso, nao a
# igualdade). NADA e apagado da nuvem: as copias continuam la, intactas --
# so param de ser lidas. O ensaio 24 do banco.js cobra isso de verdade,
# conferindo que a classificacao nao propoe nenhum item vindo da pasta parada.
chk("a escolha continua existindo e e usada pela fusao dos quatro niveis, e nada e apagado",
    novo.count("onedriveDuplicatasParaIgnorar") >= 2
    and "NADA é apagado da nuvem" in novo)

print("\n=== 78. A FRASE DO RISCO MONTADA DOS QUATRO CAMPOS ===")
# O componente entrava sempre como LUGAR ("Amputacao NA lamina"), quando a
# lamina e o AGENTE que causa; e a parte do corpo vinha solta no fim ("com
# lesao na mao"), redundante quando o proprio evento ja e a lesao. Os casos
# concretos, com dados reais de campo, estao no t120 do testes2.js.
chk("o componente tem CLASSE conforme o evento (contato/origem/lugar)",
    novo.count("const RISCO_EVENTO_CLASSE = {") == 1
    and '"Amputação":"contato"' in novo and '"Queda de material":"origem"' in novo)
chk("evento nao classificado cai no formato antigo, sem piorar",
    'const classe = RISCO_EVENTO_CLASSE[ev] || "lugar";' in novo)
chk("a preposicao da parte do corpo muda com o evento",
    novo.count("const RISCO_EVENTO_PARTE_GENITIVO = [") == 1
    and novo.count("function riscoArtigoDe(") == 1
    and 'return em ? em.replace(/^n/i, "d") : "";' in novo)
chk("'corpo inteiro' nunca cola no evento",
    novo.count("const RISCO_PARTES_SO_NO_FIM = [") == 1)
chk("componente que repete o local e descartado",
    novo.count("function riscoSeSobrepoem(") == 1)
chk("local que e POSICAO nao aceita genitivo",
    novo.count("const RISCO_LOCAIS_POSICAO = [") == 1
    and novo.count("function riscoLocalEhPosicao(") == 1)
chk("genero de substantivo feminino terminado em -e",
    novo.count("const RISCO_NUCLEOS_FEMININOS = [") == 1
    and "RISCO_NUCLEOS_FEMININOS.indexOf(raiz) >= 0" in novo)
chk("a descricao DERIVA do nome -- uma fonte so, dois textos coerentes",
    novo.count("function __montarDescricaoRiscoAntigo(") == 1)
chk("existe a recomposicao em massa, com previa que nao altera nada",
    novo.count("function recomporFrasesDosRiscos(apenasContar){") == 1
    and "if(!apenasContar){ item.nome = nomeNovo; item.nomeAuto = nomeNovo; }" in novo)
chk("NUNCA reescreve frase digitada a mao",
    "const nomeEhAuto = !nomeAtual || nomeAtual === String(item.nomeAuto||" in novo)
chk("item reescrito ganha carimbo (a mudanca precisa viajar)",
    "if(mexeu){ res.riscos++; if(!apenasContar) item.atualizadoEm = agoraSync(); }" in novo)
chk("a tela avisa para sincronizar antes, por causa da segunda pessoa",
    "sincronize antes" in novo and "App.recomporFrasesRiscos()" in novo)

print("\n=== 79. NAO TROCAR ARQUIVO DA NUVEM POR UM MUITO MENOR ===")
# A trava da secao 75 (__fotosPerdidas) so funciona quando a leitura conseguiu
# FLAGRAR a foto sumindo -- e ela so flagra uma vez: na leitura seguinte ja nao
# ha referencia, so um vazio, indistinguivel de "aqui nunca teve foto". Num
# aparelho onde o dano ja tinha sido gravado ANTES de a marca existir, ela
# nunca e criada e nao protege nada. Esta olha o fato bruto: o tamanho.
_sync79 = novo[novo.find("async function onedriveSincronizarModulo"):]
_sync79 = _sync79[:_sync79.find("\nfunction ")]
_f79 = _sync79.find("if(onedriveEnvioEncolheDemais(item, tamTexto)){")
_e79 = _sync79.find("okTexto = await onedriveEnviarBlob")
chk("existe a trava, com as duas condicoes declaradas",
    novo.count("function onedriveEnvioEncolheDemais(") == 1
    and "const ENVIO_ENCOLHIMENTO_SUSPEITO = 4;" in novo
    and "const ENVIO_ENCOLHIMENTO_MINIMO_BYTES = 100*1024;" in novo)
chk("sem indice confiavel da nuvem, nao inventa suspeita",
    "if(!indice) return false; // sem índice confiável não se inventa suspeita" in novo)
chk("precisa ser muito menor E com diferenca grande",
    "if(bytesLocais * ENVIO_ENCOLHIMENTO_SUSPEITO >= remoto) return false;" in novo
    and "return (remoto - bytesLocais) > ENVIO_ENCOLHIMENTO_MINIMO_BYTES;" in novo)
chk("a trava e consultada ANTES de enviar, nao depois",
    _f79 > 0 and _e79 > _f79)
chk("bloqueio deixa o motivo no historico, nao some em silencio",
    "não enviado: o arquivo na nuvem é bem maior" in novo)

print("\n=== 80. RISCO COM O MESMO ID EM DUAS TAREFAS NAO GERA FILA SEM FIM ===")
# Achado rodando o classificador REAL contra a nuvem real do usuario: 60
# riscos com o mesmo id em duas tarefas (risco movido -- ou copiado por
# engano -- de uma tarefa de verdade para outra, copia antiga nunca
# removida). A classificacao so pergunta "esta na tarefa ATUAL?" -- nao sabe
# que ja existe em outra. A mesclagem sabe (via __moverItemEntrePais) e
# recusa, mas recusar nao deixava rastro: a classificacao "esquecia" no
# ciclo seguinte, para sempre.
chk("existem os tres helpers do risco orfao",
    novo.count("function __itemExisteAlgumLugar(") == 1
    and novo.count("function riscoOrfaoConhecido(") == 1
    and novo.count("function marcarRiscoOrfaoConhecido(") == 1)
chk("__itemExisteAlgumLugar reaproveita __listasIrmasDe (mesma nocao de 'irmaos')",
    "for(const lista of __listasIrmasDe(tipo)){" in novo
    and "if(lista.some(x=>x && x.id===id)) return true;" in novo)
chk("a mesclagem marca o orfao SEM depender do motivo exato da recusa",
    "if(!inseriu && descritor.tipo===\"risco\" && dados && dados.id && descritor.caminho" in novo
    and '__itemExisteAlgumLugar("risco", dados.id)){' in novo
    and "marcarRiscoOrfaoConhecido(descritor.caminho, descritor.tamanho);" in novo)
_ini80 = novo.find("function onedriveMesclarItemNovo(descritor, dados){")
_fim80 = novo.find("\n  const chaveFotos = descritor.chaveAssinatura", _ini80)
chk("a marcacao mora DENTRO de onedriveMesclarItemNovo -- vale para os 6 pontos que a chamam, incluindo o que nao tinha protecao nenhuma (onedriveDeltaProcessarFila)",
    novo.count("function onedriveMesclarItemNovo(descritor, dados){") == 1
    and _ini80 > 0 and _fim80 > _ini80
    and "marcarRiscoOrfaoConhecido(descritor.caminho, descritor.tamanho);" in novo[_ini80:_fim80])
chk("o classificador consulta o orfao conhecido antes de propor o risco de novo",
    "if(riscoOrfaoConhecido(arq.caminho, arq.tamanho)) continue;" in novo)
chk("chave keyed por CAMINHO + TAMANHO -- muda de tamanho, e conferido de novo (chance de 'movido de verdade, desta vez')",
    "return !!(mapa && mapa[caminho] === tamanho);" in novo)
chk("o cache de orfaos fica fora do backup exportado",
    '"oneDriveRiscosOrfaosConhecidos"' in novo and "__BACKUP_CAMPOS_EXCLUIR" in novo)

print("\n=== 81. CATEGORIA (NBR 14153) SAIU DE PERTO DO PLR ===")
# A correspondencia PLr -> Categoria preferencial vem da Figura B.1 da NBR
# 14153, que e IMAGEM dentro do PDF da norma e nao pode ser lida pelo
# extrator de texto -- e a unica parte do PLR_GRAFICO nao conferida celula a
# celula (aviso ja existente no proprio codigo). Ate essa conferencia
# acontecer, a Categoria nao pode ser citada para o cliente. O PLr em si
# (Anexo A da NBR ISO 13849-1, ja conferido) continua aparecendo.
chk("o formulario do risco (engenheiro) nao mostra mais a Categoria",
    "<b>Categoria ${escapeHtml(res.cat)}</b> pela NBR 14153" not in novo
    and "function plrResultadoHtml(res){" in novo)
chk("o laudo impresso (PDF/A4) nao mostra mais a Categoria",
    '<div class="v"><b>PL ${esc(plr.plr)}</b> · Categoria ${esc(plr.cat)}</div>' not in novo
    and '<div class="v"><b>PL ${esc(plr.plr)}</b></div>' in novo)
chk("o CALCULO da categoria continua existindo (so a exibicao saiu)",
    "if(g){ res.plr = g.plr; res.cat = g.cat; }" in novo)
chk("o Modulo Completo (congelado) nao foi tocado -- continua mostrando Categoria estrutural",
    'PLr exigido: <b>${m.plr}</b> · Categoria estrutural: <b>${m.cat}</b>' in novo)

print("\n=== 82. ID DUPLICADO NA ARVORE LOCAL NAO APAGA FOTO BOA DA NUVEM ===")
# Achado investigando o sumico de foto do Abacus 02 e da Cuba Lumialza 100 em
# 26/08/2026: item com o mesmo id em duas posicoes da arvore local divide UMA
# SO entrada no mapa de assinaturas, e o envio automatico apagava o endereco
# "antigo" (a copia boa, com foto) achando que era mudanca de endereco do
# mesmo id. Duas partes da correcao: o envio para de subir qualquer copia
# enquanto o id estiver duplicado; e o merge manual de duplicatas ("Juntar
# duplicatas") passa a preservar foto da copia descartada, nao so a dos
# filhos (tarefas/riscos).
chk("o envio automatico ignora id duplicado na arvore antes de decidir o que subir",
    "if(idsDuplicados && idsDuplicados.has(item.id))" in novo
    and "if(onedriveMotivoSegurado(it, idsDuplicadosNaArvore)) return false;" in novo)
chk("a deteccao de duplicata conta ocorrencias por id na propria listagem do ciclo",
    "__contagemPorId.set(it.id, (__contagemPorId.get(it.id)||0) + 1)" in novo)
chk("juntar duplicatas preserva foto EMBUTIDA da copia descartada",
    "if(__fotoEstaAqui(v) && !__fotoEstaAqui(fica.obj[k])) fica.obj[k] = v;" in novo)
chk("juntar duplicatas preserva a lista de fotos com MAIS fotos de verdade, nao só a mais nova",
    novo.count("if(chegaram.length > aqui.length) fica.obj[k] = chegaram;") == 1)

print("\n=== 83. RECUPERAR FOTO PERDIDA DIRETO DA NUVEM (MESMO BOTAO) ===")
# Pedido explicito: nao criar um terceiro botao -- o mesmo botao de sempre
# ("Devolver fotos") passa a tentar os pontos de restauracao deste aparelho
# e, em seguida, a nuvem, sem pedir um segundo toque.
# 24/12/2026: a busca foi refeita (secao 255). As garantias desta secao continuam,
# agora conferidas nas funcoes novas.
chk("a funcao de recuperacao direto da nuvem existe",
    "async function buscarFotosQueFaltam(alvos, ctl, aoAvancar){" in novo)
chk("so preenche campo vazio -- nunca sobrescreve foto que ja esteja aqui",
    "if(__fotoEstaAqui(obj[campo])) continue;" in _corpoDe(novo, "preencherFotosQueFaltam"))
chk("so libera o item (tira a marca de dano) quando achou algo de verdade na nuvem",
    "}else if(preencherFotosQueFaltam(obj, dados, idsReais)){" in _corpoDe(novo, "encaixarPacoteDeFotos")
    and 'if(fotoFaltaNoItem(obj) === "perdida") obj[CAMPO_MARCA_FOTO_PERDIDA] = true;' in _corpoDe(novo, "encaixarPacoteDeFotos"))
chk("o botao de sempre chama as DUAS fontes em sequencia, sem botao novo",
    novo.count('onclick="App.recuperarFotosPerdidas(7)"') == 1
    and novo.count('onclick="App.recuperarFotosPerdidas(0)"') == 1
    and novo.count("await buscarFotosQueFaltam(") == 2 and "await buscarFotosQueFaltam(" in _corpoDe(novo, "fotosAreaBaixarAgora"))  # 27/12/2026: +1, fotos por area
chk("item duplicado (mesma id em duas posicoes) so baixa o pacote da nuvem UMA vez",
    "let alvo = porChave.get(chave);" in _corpoDe(novo, "fotosItensQueFaltam")
    and "alvo.lugares.push({ obj, cadeia, ids, motivo });" in _corpoDe(novo, "fotosItensQueFaltam"))

print("\n=== 84. LISTA COPIAVEL DOS ITENS COM FOTO PERDIDA ===")
# Pedido em campo: depois de saber QUANTOS itens sao perda de verdade, o
# proximo passo e saber QUAIS -- para planejar a revisita. A lista le o
# STATE atual (nao depende de guardar o resultado de uma corrida especifica
# de recuperarFotosPerdidasDaNuvem) e junta duplicata do mesmo id numa linha
# so, pelo mesmo motivo que a busca na nuvem: e o mesmo item, nao dois.
chk("a funcao de listagem existe e le o STATE atual, nao um resultado guardado",
    "function listarItensFotoPerdidaTexto(){" in novo)
chk("junta duplicata do mesmo id numa linha so (mesmo item perdido, nao dois)",
    "if(idsJaListados.has(id)) return;" in novo)
chk("cobre os quatro niveis que podem carregar a marca de dano (area/maquina/tarefa/risco)",
    novo.count("CAMPO_MARCA_FOTO_PERDIDA]) addLinha(") == 3
    and "if(risco[CAMPO_MARCA_FOTO_PERDIDA]){" in novo)
chk("o botao copia para a area de transferencia, com o mesmo padrao do diagnostico",
    'onclick="App.copiarListaFotoPerdida()"' in novo
    and "async copiarListaFotoPerdida(){" in novo
    and novo.count("await navigator.clipboard.writeText(txt);") == (3 if "  async revCopiarRelatorio(){" in novo else 2))  # 16/12/2026: + Copiar relatorio da aplicacao

print("\n=== 85. TOCAR EM 'DEVOLVER FOTOS' SEMPRE RECONFERE (TRAVA DE 24H REMOVIDA) ===")
# Esta secao testava o OPOSTO ate 27/08/2026: havia uma trava que nao
# reconferia na nuvem um item ja checado nas ultimas 24h. Estava errada:
# 1. recuperarFotosPerdidasDaNuvem e chamada de UM lugar so -- o proprio
#    botao. Nao existe rotina automatica, entao a trava nunca economizou
#    chamada de rotina nenhuma: so bloqueava o usuario, exatamente quando ele
#    pedia para tentar de novo.
# 2. Ela apostava que a nuvem nao muda entre um toque e outro. Muda: o envio
#    continuo sobe fotos o tempo todo; depois de uma noite enviando, a nuvem
#    TEM o que nao tinha ontem -- e a trava garantia que o app nao olhasse.
# Em campo: "30 nao foram checados de novo", zero recuperados, num dia em que
# as fotos tinham acabado de subir. Prova de comportamento no ENSAIO 27.
chk("a trava de 24h saiu do codigo",
    "VERIFICACAO_NUVEM_VALIDADE_MS" not in novo
    and "foiVerificadoRecentemente" not in novo)
# 24/12/2026: o carimbo voltou, com outro uso. A trava antiga valia para o BOTAO
# (so bloqueava quem pedia de novo); a de agora vale so para a busca AUTOMATICA do
# backup, que nao existia. O botao continua sem trava nenhuma — ENSAIO 62.
chk("o carimbo de 'ja procurei' so segura a busca automatica; o botao procura sempre",
    novo.count("__fotoNuvemVerificadaEm = Date.now();") == 1
    and "return automatico ? l.filter(a=> !fotoProcuradaHaPouco(a)) : l;" in novo and novo.count("fotoProcuradaHaPouco(") == 2)
chk("e sai do item quando a foto volta, e nunca sobe para a nuvem",
    "if(ganho > 0) delete obj.__fotoNuvemVerificadaEm;" in _corpoDe(novo, "encaixarPacoteDeFotos")
    and "delete semFotos.__fotoNuvemVerificadaEm;" in novo)
chk("a contagem 'ja verificados' sumiu tambem da mensagem de resultado",
    "jaVerificadosRecentemente" not in novo)

print("\n=== 86. TOCAR FORA DO FORMULARIO NAO DESCARTA FOTO EM SILENCIO ===")
# Achado em campo em 26/08/2026: maquinas recem-criadas perderam foto sem
# nenhum bug de sincronizacao por tras -- so a falta de um salvamento
# automatico aqui. Tocar fora do cartao (ou no botao, que por isso deixou
# de se chamar "Cancelar") fechava o formulario na hora, mesmo com fotos
# tiradas segundos antes, e ainda limpava o rascunho de emergencia junto,
# achando que era decisao consciente. Um toque sem querer na borda da tela
# (comum em campo, rolando um formulario grande) apagava a foto sem
# nenhum rastro -- nem marca de dano, nem ponto de restauracao, nem nuvem,
# porque ela nunca chegou a ser salva em lugar nenhum.
# Uma primeira versao desta correcao perguntava antes de descartar; a
# pedido do usuario em campo (mais seguro e mais rapido que decidir sob
# pressao), a pergunta foi trocada por salvar direto, sem perguntar nada.
chk("existe a lista compartilhada entre salvar e cancelar (as duas nunca podem divergir sobre onde o item mora)",
    "function __listaAlvoDoDraft(tipo, parent){" in novo
    and novo.count("__listaAlvoDoDraft(") == 3)  # a propria definicao + as duas chamadas (salvar e cancelar)
chk("fechar sem salvar SALVA sozinho quando ha mudanca nao salva, em vez de perguntar",
    "if(!semMudanca){ App.salvarDraftEntidade(); return; }" in novo)
chk("nao existe mais nenhum confirm() pedindo para descartar foto ao fechar o formulario",
    "Sair sem salvar?" not in novo)
chk("o botao (que salva, nao cancela mais) chama-se Fechar, no lugar de Cancelar, nos 5 formularios",
    novo.count('onclick="App.cancelarDraftEntidade()">Fechar</button>') == 5
    and novo.count('onclick="App.cancelarDraftEntidade()">Cancelar</button>') == 0)
chk("a checagem usa a MESMA funcao que decide se o Salvar carimba o item como alterado",
    novo.count("conteudoIgualAoSalvo(listaAlvo,") == 2)  # salvar e cancelar
chk("abrir so para conferir (sem mudar nada) continua fechando direto, sem gravar nada novo",
    "if(__draftEntity){" in novo and "const semMudanca = listaAlvo && conteudoIgualAoSalvo(listaAlvo, __draftEntity);" in novo)

print("\n=== 87. ZOOM COM PINCA NO VISUALIZADOR DE FOTO ===")
chk("a funcao de zoom existe e e ligada toda vez que uma foto abre",
    "function ativarZoomLightbox(lb){" in novo and "ativarZoomLightbox(lb);" in novo)
chk("pinca de dois dedos amplia (nao so translada)",
    'if(ev.touches.length === 2){' in novo
    and "escala = Math.min(ESCALA_MAX, Math.max(ESCALA_MIN, pinçaEscalaInicial * (nova / pinçaDistanciaInicial)));" in novo)
chk("toque duplo alterna zoom rapido",
    "if(escala > ESCALA_MIN){ escala = 1; transX = 0; transY = 0; } else { escala = ESCALA_TOQUE_DUPLO; }" in novo)
chk("fechar com toque simples so acontece no tamanho normal -- nao fecha sem querer ampliado",
    "if(escala <= ESCALA_MIN){" in novo
    and "toqueFecharPendente = setTimeout(()=>{ if(document.body.contains(lb)) lb.remove(); }, 320);" in novo)
chk("o fechamento do primeiro toque e cancelado se um segundo toque vira par (toque duplo nao fecha no meio do gesto)",
    "clearTimeout(toqueFecharPendente); toqueFecharPendente = null;" in novo)
chk("fechar so conta o toque na propria caixa ou no X, nunca um toque na foto que borbulhou",
    'lb.onclick = (ev)=>{ if(ev.target===lb || (ev.target.closest && ev.target.closest(".lb-close"))) lb.remove(); };' in novo)
chk("a foto nunca foge da tela quando ampliada e arrastada (translacao com limite)",
    "const limitarTranslacao = () => {" in novo
    and novo.count("limitarTranslacao();") == 2)  # depois da pinca e depois do arrasto

print("\n=== 88. RELATORIO DE PROGRESSO (CRIACAO E APLICACAO DO LAUDO, POR DIA) ===")
chk("dia local usa Intl com fuso de Brasilia -- nao pode usar toISOString (vira dia errado perto da meia-noite)",
    "function diaLocalBR(timestamp){" in novo
    and 'new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo"' in novo)
chk("STATE ganhou o log de aplicacoes do laudo, com valor padrao seguro para backups antigos",
    "logLaudoAplicacoes: []," in novo)
chk("laudoSet registra a 1a vez que um campo passa a aplicado (ok/edit) -- reeditar nao duplica",
    "function laudoCampoAplicado(st){ return st===\"ok\" || st===\"edit\"; }" in novo
    and "function registrarAplicacaoLaudo(item, campo){" in novo
    and novo.count("registrarAplicacaoLaudo(item, campo);") == 3)  # escopo, tarefa, e o fallthrough risco/existente/solucao
chk("a decisao de logar compara o estado ANTES da mutacao, nao depois (senao nunca detectaria a 1a vez)",
    "const estavaAplicado = laudoCampoAplicado(laudoGet(item, campo).st);" in novo)
chk("decisao antiga (de antes deste registro existir) cai para o carimbo 'em' do proprio campo, sem quebrar",
    "function diaAplicacaoCampo(item, campo){" in novo
    and "return l.em ? diaLocalBR(l.em) : \"\";" in novo)
chk("o relatorio existe nos 3 niveis (projeto/area/equipamento) e aceita filtrar por projeto",
    "function relatorioProgressoDados(projetoId){" in novo
    and novo.count("relatorioProgressoSomar(maqBalde,") == 3   # equip, risco, campos
    and novo.count("relatorioProgressoSomar(areaBalde,") == 3
    and novo.count("relatorioProgressoSomar(projBalde,") == 3)
chk("a tela do relatorio existe, esta ligada no roteador e tem botao de entrada em Configuracoes",
    "function screenSimplesConfigRelatorio(){" in novo
    and 'else if(s==="simples-config-relatorio") body = screenSimplesConfigRelatorio();' in novo
    and "App.go('simples-config-relatorio')" in novo)

print("\n=== 89. FILA DO DELTA (ONEDRIVE) NAO FICA PRESA PARA SEMPRE ===")
# Antes: onedriveDeltaProcessarFila (unica funcao que esvazia
# STATE.oneDriveDeltaFila) so era chamada no caminho rapido do ciclo
# automatico de fundo. Nem a varredura completa automatica (sem link/a cada
# 30 min), nem o recomeco por resync (410), nem o botao manual "Sincronizar
# agora" chamavam essa funcao -- um item anunciado pelo delta e ja coberto
# por uma dessas varreduras completas ficava "esperando processar" no
# diagnostico para sempre, mesmo com o dado certo ja no aparelho.
_linha_dreno = "if((STATE.oneDriveDeltaFila||[]).length>0) mesclados += await onedriveDeltaProcessarFila();"
chk("a varredura completa automatica (sem link ainda / 30 min de seguranca) e o recomeco por resync -- os DOIS agora drenam a fila do delta",
    novo.count(_linha_dreno) == 2)
_pos_resync = novo.find("Marcador invalidado pela Microsoft")
chk("o dreno do resync fica DEPOIS do 'Marcador invalidado', ou seja, dentro do proprio ramo de resync -- nao so duplicado no ramo errado",
    _pos_resync >= 0 and novo.find(_linha_dreno, _pos_resync) >= 0)
chk("o botao manual 'Sincronizar agora' passa a drenar a fila do delta tambem, nao so o ciclo automatico",
    "if(!ultimaPassadaComErro && (STATE.oneDriveDeltaFila||[]).length>0){" in novo
    and "totalRecebidoTexto += await onedriveDeltaProcessarFila();" in novo)
chk("o dreno manual so roda quando a passada de recebimento nao deu erro -- nao mascara falha de rede como sucesso",
    "if(!ultimaPassadaComErro && (STATE.oneDriveDeltaFila||[]).length>0){" in novo)
chk("onedriveDeltaProcessarFila em si nao foi alterado -- so ganhou pontos novos de chamada (mudanca aditiva)",
    len(re.findall(r"async function onedriveDeltaProcessarFila\((?:textos)?\)\{", orig)) == 1
    and len(re.findall(r"async function onedriveDeltaProcessarFila\((?:textos)?\)\{", novo)) == 1
    and orig.count("if(d===null || d.jaExiste) continue;") == novo.count("if(d===null || d.jaExiste) continue;")
    # 24/12/2026: o que foi anunciado DURANTE o processamento nao e mais descartado
    and len(re.findall(r"STATE\.oneDriveDeltaFila = fila[^\n]*\n  return mesclados;\n\}", novo)) == 1)

print("\n=== 90. FOTO BOA NAO E APAGADA POR ITEM SEM FOTO VINDO DE OUTRO APARELHO ===")
# A protecao de foto em aplicarAtualizacaoRemota (caminho do item de TEXTO) so
# era acionada quando o arquivo remoto trazia __fotosOmitidas -- marca que
# separarFotosDoItem so escreve quando o REMETENTE tinha foto
# ("if(tinhaFotos) semFotos.__fotosOmitidas = true"). Um aparelho que sobe o
# item SEM foto nenhuma (fotos ainda nao baixadas ali, ou perdidas ali --
# __fotosPerdidas, em que a referencia nao resolve e vira null) manda
# fotoGeral:null SEM marca; do lado de quem recebe, remotoOmitiuFotos dava
# false, a protecao nao era acionada, e a foto BOA virava null. Mesmo estrago
# ja fechado no caminho dos PACOTES de foto (completarFotosDeItem, secao ja
# coberta pelo t118), que continuou aberto neste caminho.
chk("a protecao de foto NAO depende mais da marca do remetente (__fotosOmitidas)",
    "const ehCampoFotoUnica = (k)=> CAMPOS_FOTO_UNICA.indexOf(k) >= 0;" in novo
    and "if(__ehFotoEmbutida(v)) local[k] = v;" in novo)
chk("campo de foto unica so aceita foto DE VERDADE por cima de foto que ja existe aqui",
    "else if(!__fotoEstaAqui(local[k])) local[k] = v; // aqui também não há foto — nada a perder" in novo)
chk("a lista de fotos nunca e REDUZIDA pelo que chega (mesma contagem de fotos reais ja usada em completarFotosDeItem)",
    "if(chegaram.length >= aqui.length) local[k] = v;" in novo
    # +1 ocorrencia: a contagem de fotos reais passou a existir tambem em
    # aplicarAtualizacaoRemota, alem dos 2 pontos que ja a usavam
    # (completarFotosDeItem e a juncao de duplicatas).
    # 23/12/2026: -1 ocorrencia -- a juncao de duplicatas mescla dois itens DESTE
    # aparelho, onde a foto pode estar so citada; passou a usar __fotoEstaAqui.
    and novo.count("const chegaram = v.filter(__ehFotoEmbutida);") == 2
    and novo.count("const chegaram = v.filter(__fotoEstaAqui);") == 1)
chk("a linha antiga que apagava a foto sem checar nada saiu de aplicarAtualizacaoRemota",
    "const vazioPorqueViajouSeparado = remotoOmitiuFotos" not in novo)
chk("o caminho legitimo (__fotosOmitidas) continua marcando o item para reconferir o pacote de fotos",
    "if(remotoOmitiuFotos){ local.__fotosOmitidas = true; local.__fotosAtualizar = true; }" in novo)
chk("o TEXTO comum continua sendo atualizado normalmente -- a correcao nao virou um bloqueio geral",
    "    local[k] = v;\n  }" in novo)

print("\n=== 91. VARREDURA AMPLA: RECUPERA FOTO DE ITEM SEM MARCA DE DANO ===")
# A perda causada pela mesclagem (secao 90) nao deixava marca nenhuma -- o campo
# so recebia null. Todas as recuperacoes anteriores so olham item marcado com
# CAMPO_MARCA_FOTO_PERDIDA, entao esses itens ficavam invisiveis para elas.
# A varredura usa outro sinal: o pacote "fotos_*.json" que existe na nuvem
# prova que aquele item TEVE foto. Prova de comportamento no ENSAIO 29.
# 24/12/2026: refeita (secao 255). Garantias mantidas, conferidas nas funcoes novas.
chk("a procura ampla existe e nao depende da marca de dano",
    'if(motivo === "vazio" && (!amplo ||' in _corpoDe(novo, "fotosItensQueFaltam"))
chk("nao lista mais a arvore inteira da nuvem: so a sincronizacao faz isso",
    novo.count("await onedriveListarArvore(raiz, 4, onPasta, onedrivePularNaVarredura)") == 1  # 24/12/2026: um ponto de leitura so
    and novo.count("onedriveListarArvore(`${ONEDRIVE_PASTA_APP}/${SUBPASTA_BACKUP}/Simplificado`") == 0
    and "onedriveListarArvore(" not in _corpoDe(novo, "buscaFotosLocalizar"))
chk("so entra na busca quem tem indicio REAL de perda (nao mais 'falta a plaqueta'), e referencia conta como foto",
    "if(obj[CAMPO_MARCA_FOTO_PERDIDA]) return \"perdida\";" in _corpoDe(novo, "fotoFaltaNoItem")
    and "CAMPOS_FOTO_UNICA.some(c=> __fotoEstaAqui(obj[c]))) return \"\";" in _corpoDe(novo, "fotoFaltaNoItem")
    and "__ehFotoEmbutida" not in _corpoDe(novo, "fotoFaltaNoItem"))
chk("referencia quebrada na lista (quadro vermelho) continua entrando",
    "if(lista.some(v=> !__fotoEstaAqui(v))) return \"perdida\";" in _corpoDe(novo, "fotoFaltaNoItem"))
chk("a lista daqui e juntada a da nuvem, nunca trocada",
    "const lista = juntarFotosDaLista(obj," in _corpoDe(novo, "preencherFotosQueFaltam"))
chk("respeita o Parar do painel, no meio da espera",
    "__progresso.aoParar = ()=> ctl.parar(\"parado\");" in novo
    and 'if(typeof __progresso.aoParar === "function") __progresso.aoParar();' in novo)
chk("falha de rede vira 'nao conferido', nao 'conferi tudo e nao achei nada'",
    "if(!itens){ naoDeuParaVer(no); return; }" in _corpoDe(novo, "buscaFotosLocalizar")
    and "if(!alvo.conferido){ res.naoConferidos++; return; }" in _corpoDe(novo, "buscarFotosQueFaltam"))
chk("nenhum botao novo foi criado",
    novo.count('onclick="App.recuperarFotosPerdidas(') == orig.count('onclick="App.recuperarFotosPerdidas('))
chk("grava de tempos em tempos -- interrupcao no meio nao perde o que ja voltou",
    "ultimaGravacao >= 4000" in _corpoDe(novo, "buscarFotosQueFaltam"))

print("\n=== 92. PAINEL DE PROGRESSO NAO CONGELA EM ETAPA SILENCIOSA ===")
# progressoDesenhar so era chamado por progressoAtualizar/progressoAbrir: nao
# havia relogio proprio. Qualquer etapa que ficasse minutos sem nada para
# contar (ler a lista inteira de arquivos da nuvem e o caso extremo) deixava o
# painel inteiro parado -- barra em 0% E "decorrido 0s" -- indistinguivel de
# travamento, e o usuario desistia achando que quebrou.
chk("o painel tem relogio proprio, que anda sem depender de quem esta rodando chamar algo",
    "__progresso.tique = setInterval(progressoDesenhar, 1000);" in novo
    and 'tique:null }' in novo)
chk("o relogio e encerrado ao fechar o painel -- nao fica rodando para sempre",
    "if(__progresso && __progresso.tique){ clearInterval(__progresso.tique); __progresso.tique = null; }" in novo)
chk("etapa aninhada (que nao abriu o painel) continua sem fechar nem parar o relogio de quem abriu",
    "if(meu === false) return;" in novo
    and novo.index("if(meu === false) return;") < novo.index("if(__progresso && __progresso.tique){ clearInterval"))
chk("a listagem da nuvem sabe avisar andamento (parametro opcional, aditivo)",
    "async function onedriveListarFilhosEmLote(caminhos, onLote){" in novo
    and "async function onedriveListarArvore(caminhoPasta, profundidadeRestante, onPasta, pularNo){" in novo
    and "if(onLote) onLote(Math.min(inicio + ONEDRIVE_BATCH_TAMANHO, caminhos.length), caminhos.length);" in novo)
# 03/09/2026: os dois caminhos de sincronizacao passam agora o filtro de
# projetos arquivados (secao 123). A garantia aqui e outra e continua valendo:
# quem chama SEM parametro nenhum tem de continuar funcionando -- e a
# recuperacao de fotos, que precisa varrer tudo.
# 24/12/2026: a recuperacao deixou de usar esta listagem; o andamento dela tem
# aviso proprio, com o nome da pasta que esta sendo lida.
chk("a busca de fotos mostra na tela o que esta lendo e o que esta baixando",
    "Lendo pastas da nuvem — etapa ${fundo} de 5" in _corpoDe(novo, "buscaFotosLocalizar")
    and _corpoDe(novo, "buscarFotosQueFaltam").count("Baixando as fotos de: ${alvo.nome}") == 2)

print("\n=== 93. SO SE APAGA DA NUVEM O QUE O USUARIO MANDOU APAGAR ===")
# Antes: exclusao INFERIDA (id no mapa de assinaturas, item nao esta mais na
# arvore) apagava da nuvem sozinha, freada so por exclusaoEmMassaSuspeita --
# que exige 8+ itens E >30% do total. Num projeto real de 1722 itens isso
# liberava ate 516 exclusoes silenciosas. "Sumiu da arvore" nao e intencao do
# usuario: pode ser leitura degradada, restauracao, juncao de duplicatas ou
# bug. Como a nuvem costuma ser a ULTIMA copia da foto de campo, era o atalho
# mais curto para perda irreversivel. Prova de comportamento no ENSAIO 21.
chk("o ciclo automatico NUNCA apaga exclusao inferida (nem 1 item)",
    "let podeApagar = false;" in novo
    and "if(idsExcluidos.length > 0){" in novo
    and "let podeApagar = idsExcluidos.length > 0;" not in novo)
chk("a pergunta da sincronizacao manual nao depende mais do freio de massa",
    "const muitos = exclusaoEmMassaSuspeita(idsExcluidos.length, itensAtuais.length);" in novo
    and "podeApagar = confirm(" in novo)
chk("o freio de massa continua existindo, agora so para reforcar o texto da pergunta",
    "function exclusaoEmMassaSuspeita(nExcluidos, nAtuais){" in novo
    and "MUITA COISA de uma vez" in novo)
chk("exclusao CONFIRMADA pelo usuario continua passando direto, sem pergunta nova",
    "const idsParaApagar = idsConfirmados.concat(podeApagar ? idsExcluidos : []);" in novo)

print("\n=== 94. LEITURA DEGRADADA NAO GRAVA POR CIMA DO REGISTRO BOM ===")
# dbGet, ao falhar no IndexedDB, devolve a copia do localStorage -- mais velha
# e sem fotos (limite ~5 MB). O app abria com ela como se fosse a verdade e a
# PRIMEIRA gravacao seguinte a regravava por cima do registro bom, que seguia
# intacto no banco. Perda total e silenciosa, sem ninguem apagar nada.
chk("a leitura degradada fica marcada em vez de passar despercebida",
    "let __leituraDegradada = false;" in novo
    and "__leituraDegradada = true;" in novo)
chk("dbSet confere o banco antes de gravar por cima quando a leitura foi degradada",
    "if(__leituraDegradada){" in novo
    and 'throw new Error("LEITURA_DEGRADADA_NAO_GRAVAR");' in novo)
# 28/12/2026: antes a trava se desligava ao recusar a PRIMEIRA gravacao, e a segunda passava por cima do registro bom.
chk("a trava vale a sessao inteira; so um banco que responde e esta vazio libera (nao fica travado para sempre)",
    "__leituraDegradada = false; // o banco voltou" not in novo
    and "__leituraDegradada = false; // o banco respondeu e est" in novo
    and novo.index('if(bom) throw new Error("LEITURA_DEGRADADA_NAO_GRAVAR");') < novo.index("__leituraDegradada = false; // o banco respondeu e est"))
chk("a recusa NAO cai nos planos B nem devolve sucesso -- o chip precisa mostrar erro",
    'if(e && e.message === "LEITURA_DEGRADADA_NAO_GRAVAR"){' in novo
    and novo.index('if(e && e.message === "LEITURA_DEGRADADA_NAO_GRAVAR"){')
        < novo.index("localStorage.setItem(LS_KEY, JSON.stringify(val))"))

print("\n=== 95. REGRA ZERO E AUDITORIA ESTAO DOCUMENTADAS ===")
try:
    _claude = open("CLAUDE.md", encoding="utf-8").read()
    _audit  = open("AUDITORIA-PERDA-DADOS.md", encoding="utf-8").read()
except Exception as _e:
    _claude = _audit = ""
chk("CLAUDE.md tem a REGRA ZERO com as sete perguntas obrigatorias",
    "REGRA ZERO" in _claude and "sete perguntas" in _claude
    and "So excluir o que for apagado pelo usuario" in _claude.replace("ó","o").replace("á","a").replace("é","e").replace("ú","u"))
chk("CLAUDE.md manda escrever ensaio que prova o estrago, nao so o conserto",
    "REGRA ANTIGA" in _claude or "regra ANTIGA" in _claude)
chk("a auditoria existe e cobre os eixos principais",
    all(t in _audit for t in ["Sincroniza", "Armazenamento local", "Riscos aceitos", "divida"] )
    or all(t in _audit for t in ["Sincroniza", "Armazenamento local", "Riscos aceitos"]))

print("\n=== 96. QUARENTENA: FOTO SEM DONO NAO E APAGADA NA HORA ===")
# A faxina apagava na hora toda foto nao referenciada. Isso transformava
# QUALQUER defeito que soltasse uma foto do item em perda definitiva em ate 10
# minutos -- e era o que fazia um app OFFLINE depender da nuvem para nao perder
# foto. O disjuntor de 60% nunca protegeu o caso real: UMA foto solta.
# Aplicacao do mesmo principio da secao 93 ("so se apaga o que o usuario mandou
# apagar") na camada LOCAL, que tinha ficado de fora. Prova em t116.
chk("existe quarentena com prazo, e ela mora fora do STATE (nao viaja em backup nem para a nuvem)",
    'const DB_KEY_FOTOS_ORFAS = "fotosOrfasDesde";' in novo
    and "const FOTO_ORFA_CARENCIA_MS" in novo
    and "async function fotosLerMapaOrfas(db){" in novo
    and "async function fotosGravarMapaOrfas(db, mapa){" in novo)
chk("a chave da quarentena NAO e confundida com foto pelo indice (nao comeca com 'foto:')",
    not "fotosOrfasDesde".startswith("foto:"))
chk("foto sem dono pela 1a vez e MARCADA, nunca apagada na mesma passada",
    "if(orfasDesde[fid] === undefined){" in novo
    and "orfasDesde[fid] = agora; mudouMapa = true;" in novo)
chk("foto que volta a ter dono sai da quarentena (perdoada)",
    "if(orfasDesde[fid] !== undefined){ delete orfasDesde[fid]; mudouMapa = true; }" in novo)
chk("so apaga depois de vencido o prazo",
    "if(agora - orfasDesde[fid] > carencia) remover.push(fid);" in novo)
chk("aparelho sem espaco encurta o prazo, mas nao volta a apagar na hora",
    "const carencia = apertado ? FOTO_ORFA_CARENCIA_APERTADA_MS : FOTO_ORFA_CARENCIA_MS;" in novo
    and "espaco.livre < FOLGA_CRITICA_BYTES" in novo)
chk("o disjuntor de massa continua valendo por cima da quarentena",
    "if(remover.length >= 30 && remover.length > indice.size * 0.6){" in novo
    and novo.index("if(agora - orfasDesde[fid] > carencia)")
        < novo.index("if(remover.length >= 30 && remover.length > indice.size * 0.6){"))
chk("a linha antiga, que apagava sem carencia nenhuma, saiu",
    "indice.forEach(fid => { if(!referenciadas.has(fid)) remover.push(fid); });" not in novo)

print("\n=== 97. ENVIO CONTINUO: A FILA ANDA ATE ACABAR, COM A TELA ACESA ===")
# O ciclo automatico roda a cada 2 min e SO com a aba visivel. No iPhone a tela
# apaga sozinha em menos de um minuto e o navegador congela o temporizador -- o
# envio para. Enquanto a foto nao sobe ela existe num lugar so; foi assim que
# equipamentos criados em campo ficaram horas marcados como "nunca subiu" e,
# perdida a foto antes de subir, nao havia de onde recuperar. Prova em t125.
chk("o motor do envio continuo existe e roda mais rapido que o ciclo de 2 min",
    "const ENVIO_CONTINUO_INTERVALO_MS = 20000;" in novo
    and "async function envioContinuoTique(){" in novo
    and "function envioContinuoIniciar(){" in novo
    and "envioContinuoIniciar();" in novo)
chk("so segura a tela quando ALGO subiu de verdade na passada (nao fica acesa a toa)",
    "const andou = __enviosDesdeUltimaConferencia > 0;" in novo
    and "if(!__envioContinuoSegurandoTela && !__wakeLock){" in novo)
chk("o sinal de 'ainda tem fila' e barato -- conta envios no funil unico, nao varre a arvore",
    'if(direcao==="up" && ok!==false && !reparo) __enviosDesdeUltimaConferencia++;' in novo)
chk("solta a tela quando a fila zera",
    "await envioContinuoSoltarTela();" in novo
    and novo.count("await envioContinuoSoltarTela();") >= 2)
chk("nao roda escondido, sem conta, nem com a chave desligada",
    'if(!envioContinuoLigado() || !getOneDriveConta() || document.visibilityState !== "visible"){' in novo)
chk("nao disputa com a sincronizacao manual nem rouba a wake lock dela",
    "if(__sincronizandoAgora) return;" in novo
    and "if(__sincronizandoAgora) return;" in novo.split("async function envioContinuoSoltarTela(){",1)[1][:400])
chk("ao sair do app solta a tela; ao voltar confere na hora em vez de esperar 20s",
    'if(document.visibilityState === "visible") envioContinuoTique().catch(()=>{});' in novo
    and "else envioContinuoSoltarTela().catch(()=>{});" in novo)
chk("tem chave para desligar (custo de bateria e escolha do usuario), com padrao ligado",
    "function envioContinuoLigado(){ return STATE.envioContinuo !== false; }" in novo
    and "toggleEnvioContinuo(){" in novo
    and 'onchange="App.toggleEnvioContinuo()"' in novo)

print("\n=== 98. CATEGORIA 1 DA VARREDURA: DUPLICACAO, ID DA FOTO E IMPORTACAO ===")
# 1.2/1.3 — duplicar copiava o objeto inteiro: os textos do laudo JA APROVADOS
# iam junto para outra maquina e seguiam direto para o laudo assinado, sem
# passar pela revisao. Junto vinham as marcas locais de dano e o carimbo de
# data do original. Prova em t126.
chk("existe UMA funcao de preparar copia, e todos os pontos do Simplificado a usam",
    "function prepararCopiaDuplicada(novo, tipo){" in novo
    and novo.count("prepararCopiaDuplicada(") >= 11)   # definicao + 10 pontos de duplicacao
chk("nenhum ponto do Simplificado duplica mais na mao (so restam os do Modulo Completo, congelado)",
    novo.count("novo.id = uid(); novo.criadoEm = Date.now();") == 4)
chk("o laudo da copia volta para 'aguardando decisao', preservando o texto",
    "function __laudoCopiaViraSugestao(l){" in novo
    and 'l[base+"St"]  = texto ? "pend" : "";' in novo)
chk("as marcas locais deste aparelho nao viajam para a copia",
    'const CAMPOS_MARCA_LOCAL_COPIA = ["__fotosPerdidas", "__fotosOmitidas", "__fotosAtualizar", "__fotoNuvemVerificadaEm"' in novo)
chk("a copia recebe carimbo de agora, nao o do original",
    "obj.criadoEm = Date.now();" in novo and "obj.atualizadoEm = agoraSync();" in novo)
chk("o ponto de copia DENTRO da tela de laudo tambem passa pela mesma funcao",
    'prepararCopiaDuplicada(clonarCompartilhandoFotos(item.risco), "risco")' in novo)

# 27/08/2026 — relatado em campo: duplicar equipamento fechava o app quase
# sempre. JSON.parse(JSON.stringify(item)) copiava os BYTES de cada foto; um
# equipamento com 5 riscos fotografados passa de 17 MB e a operacao usa o
# triplo de pico. Medido no navegador: 3 duplicacoes = 120,2 MB no metodo
# antigo contra 0,0 MB no novo. E o travamento nao era so incomodo: aba morta
# perde tudo que ainda nao foi gravado, inclusive fotos recem-tiradas.
chk("duplicar NAO copia mais os bytes das fotos -- compartilha a mesma foto",
    "function clonarCompartilhandoFotos(valor){" in novo
    and "if(ehFotoDataUrlPersist(valor)) return valor;" in novo)
# (original.html e anterior a prepararCopiaDuplicada existir, entao a
# comparacao aqui e sobre o estado ATUAL, nao sobre o delta.)
chk("nenhum ponto de duplicacao do Simplificado usa mais JSON.parse(JSON.stringify)",
    "prepararCopiaDuplicada(JSON.parse(JSON.stringify(" not in novo
    and novo.count("clonarCompartilhandoFotos(") >= 8
    # os 4 que sobram sao do Modulo Completo (congelado), que nao e tocado
    and novo.count("JSON.parse(JSON.stringify(") <= orig.count("JSON.parse(JSON.stringify("))
chk("a estrutura copiada continua INDEPENDENTE (so as fotos sao compartilhadas)",
    "if(Array.isArray(valor)) return valor.map(clonarCompartilhandoFotos);" in novo
    and "for(const k in valor) o[k] = clonarCompartilhandoFotos(valor[k]);" in novo)

# 1.1 — o id da foto lia so 3 janelas de 4KB (0,59% de uma foto de 2MB). Duas
# fotos diferentes do mesmo tamanho colidiam, e a segunda nao era gravada:
# apontava para os bytes da primeira. Amostrar melhor NAO resolveu (testado);
# so a leitura completa resolve.
# DESFEITO EM 27/08/2026, POR DECISAO EM CAMPO. A leitura do conteudo inteiro
# corrigia um defeito real e provado (duas fotos diferentes do mesmo tamanho
# recebendo o mesmo id). Foi desfeita horas depois: houve relato de perda de
# fotos espalhada por projetos que o usuario nem abrira naquele dia, e esta era
# a UNICA mudanca do dia que mexe em COMO cada foto e encontrada no banco.
# Entre um risco raro e conhecido (a colisao) e um risco possivelmente ativo,
# ficou o conhecido. As checagens abaixo agora garantem o inverso: que a versao
# com amostragem esta mesmo de volta, e que o motivo ficou registrado.
chk("o calculo do id voltou a ser IDENTICO ao de antes da mudanca",
    "if(n > seg*3) amostrar((n>>1)-(seg>>1), (n>>1)+(seg>>1));" in novo
    and 'const fid = n.toString(36) + "-" + h1.toString(36) + h2.toString(36);' in novo
    and "for(let i=0;i<n;i++){ const ch = s.charCodeAt(i); h1 = ((h1*33) ^ ch) >>> 0; h2 = ((h2*31) + ch) >>> 0; }" not in novo)
chk("o andaime da mudanca desfeita saiu por completo (nada meio-desfeito)",
    "__fotoIdConhecido" not in novo
    and '"v2" + n.toString(36)' not in novo
    and "if(__fotoIdCache.size > 800) __fotoIdCache.clear();" in novo)
chk("o motivo de ter sido desfeito, e a condicao para tentar de novo, ficaram no codigo",
    "DESFEITO EM 27/08/2026" in novo
    and "REINTRODUZIR a leitura completa sem antes" in novo)

# 1.4 — a importacao substituia o item local inteiro pelo mais novo do arquivo.
# Backup sem fotos (de aparelho que nao as baixou, ou so de texto) apagava a
# foto boa daqui. Mesma classe da secao 90, no caminho que substitui mais dado
# de uma vez em todo o app. Prova em t127.
chk("a importacao preserva foto boa quando o arquivo vem sem ela",
    "function __preservarFotosNaSubstituicao(exLocal, nvRecebido){" in novo
    and "if(chegaram.length < aqui.length) saida[CAMPO_FOTOS_LISTA] = exLocal[CAMPO_FOTOS_LISTA];" in novo)
chk("os TRES niveis que substituem item na importacao usam a protecao",
    novo.count("__preservarFotosNaSubstituicao(ex, nv)") == 3)
chk("a substituicao crua, sem protecao, saiu dos tres niveis",
    "atualArr[i]=nv; st.upd++;" not in novo
    and "atualArr[i]={...nv, tarefas:ex.tarefas}; st.upd++;" not in novo
    and "atualArr[i]={...nv, maquinas:ex.maquinas}; st.upd++;" not in novo)

print("\n=== 99. IOS: TEXTO DIGITADO E RETENTATIVA DE GRAVACAO ===")
# A) setDraftField (31 campos de texto: nome do equipamento, descricao, empresa,
# ART...) so escrevia na MEMORIA. Escolher item de lista e tirar foto gravavam o
# rascunho; digitar nao gravava nada. No iPhone, tocar na camera manda o app
# para segundo plano e o iOS pode encerrar a aba ali -- e a sequencia mais comum
# do dia e digitar nome/descricao e tocar na camera. Prova em t128.
chk("digitar tambem grava o rascunho, com atraso para nao gravar a cada tecla",
    "setDraftField(field, value){ if(__draftEntity){ __draftEntity[field]=value; agendarGravacaoDraft(); } }" in novo
    and "function agendarGravacaoDraft(){" in novo
    )
chk("o atraso e descarregado ao sair de foco -- senao o buraco voltava dentro dele",
    "function flushDraftPendente(){" in novo
    and "function flushTudoAntesDeSair(){" in novo
    and 'window.addEventListener("pagehide", flushTudoAntesDeSair);' in novo)
chk("o STATE continua sendo descarregado nos mesmos eventos (nada foi trocado por isto)",
    "flushSalvamentoPendente();" in novo.split("function flushTudoAntesDeSair(){",1)[1][:700])   # 23/12/2026: 220 -> 700, a saida agora libera antes a espera de 1 minuto

# B) Falha de gravacao (comum no iOS sob pressao de memoria) so era retentada
# pela PROXIMA edicao ou pela saida de foco. Com o app aberto e parado, ninguem
# retentava -- e o envio continuo (27/08 00:18) ALARGOU essa janela ao manter o
# app em primeiro plano por muito mais tempo.
chk("existe retentativa automatica de gravacao pendente",
    "function tentarSalvarSePendente(){" in novo
    and "if(!__salvamentoPendente) return;" in novo)
chk("a retentativa entra nos DOIS ritmos: o de 2 min e o de 20s do envio continuo",
    'if(document.visibilityState==="visible"){ tentarSalvarSePendente(); sincronizarIncrementalNaPasta();' in novo
    and novo.count("tentarSalvarSePendente();") == 2)   # os dois pontos de chamada (a definicao nao usa esta forma)
chk("no tique de 20s a retentativa vem ANTES das travas -- funciona sem OneDrive e com a chave desligada",
    novo.index("  tentarSalvarSePendente();\n  if(!envioContinuoLigado()") > 0)

print("\n=== 100. RASCUNHO GUARDA REFERENCIA DE FOTO (APP FECHAVA AO DIGITAR) ===")
# Reportado em campo: o app fechava sozinho DURANTE A DIGITACAO, poucas horas
# depois de a secao 99 fazer o texto digitado ser gravado. A correcao era certa;
# o efeito colateral nao: cada pausa na digitacao regravava o rascunho INTEIRO,
# e o rascunho levava as fotos embutidas (varios MB). No iPhone, gravacao de
# varios MB repetida assim estoura a memoria e o sistema encerra a aba.
# Medido no navegador: 4,29 MB -> 0,22 KB por gravacao. Prova em t129.
chk("o rascunho passa pela mesma camada de fotos do STATE, em vez de levar os bytes",
    "const entityEnxuta = fotosExtrairParaRefs(__draftEntity, mapaFotos);" in novo
    and "entity: entityEnxuta" in novo
    )
chk("foto que o banco ja tem NAO e regravada a cada digitacao",
    "mapaFotos.forEach((dataUrl, fid)=>{ if(!indice.has(fid)) novas.push([fid, dataUrl]); });" in novo
    and "for(const [fid, dataUrl] of novas) tx.objectStore(DB_STORE).put(dataUrl, FOTO_KEY_PREFIXO + fid);" in novo)
chk("a leitura reencaixa as fotos, e rascunho de versao antiga passa reto",
    "fotosReinserirDeMapa(bruto, mapa)" in novo
    and "if(refs.size === 0) return bruto;" in novo)
chk("o atraso da digitacao subiu de 400ms para 900ms",
    "}, 900);" in novo)
chk("mas o descarregamento imediato ao sair de foco continua -- e ele que garante nada perdido",
    "function flushDraftPendente(){" in novo
    and "function flushTudoAntesDeSair(){" in novo)
chk("a limpeza de fotos orfas continua lendo o rascunho (agora com referencias)",
    "if(rascunho){ fotosColetarIdsEmbutidas(rascunho, referenciadas); fotosColetarRefs(rascunho, referenciadas); }" in novo)

print("\n=== 101. SELECAO DE ITENS DO LAUDO (OCULTAR EQUIPAMENTO/RISCO NA IMPRESSAO) ===")
# Pedido em campo: poder tirar um equipamento ou um risco do laudo impresso
# sem apagar o cadastro. A ferramenta fica ESCONDIDA por padrao (so aparece
# no "modo de selecao", ligado por um botao junto do zoom) e NUNCA apaga
# nada -- so tira da MONTAGEM deste laudo (REGRA ZERO: nada some do cadastro).
chk("existe o botao de ligar/desligar o modo de selecao, junto do zoom",
    novo.find("App.lpToggleModoOcultar()") > novo.find('onclick="App.lpZoom(1)"') > 0
    and 'onclick="App.lpZoom(1)"' in novo and 'onclick="App.lpToggleModoOcultar()"' in novo)
chk("fora do backup antigo, o campo novo (ocultoLaudo) nao existia -- e so daqui pra frente",
    "ocultoLaudo" in novo)
chk("fora do modo de selecao, item oculto NAO entra na montagem (nem corpo nem inventario)",
    "const itensLaudo = STATE.ui.lpModoOcultar ? alvo.itens" in novo
    and "alvo.itens.filter(it=> !it.maquina.ocultoLaudo && !it.risco.ocultoLaudo)" in novo)
chk("inventario e equipamentos usam a MESMA lista filtrada -- nao ha fonte paralela de maquina",
    "(await blocosInventario(itensLaudo, d))" in novo
    and "(await blocosEquipamentos(itensLaudo))" in novo
    and "blocosInventario(alvo.itens" not in novo and "blocosEquipamentos(alvo.itens)" not in novo)
chk("desmarcar so troca um booleano e carimba para sincronizar -- nunca faz splice/delete no cadastro",
    "m.ocultoLaudo = !m.ocultoLaudo;" in novo and "m.atualizadoEm = agoraSync();" in novo
    and "it.risco.ocultoLaudo = !it.risco.ocultoLaudo;" in novo and "it.risco.atualizadoEm = agoraSync();" in novo
    and re.search(r"lpToggle(Maquina|Risco)[\s\S]{0,220}?(splice|delete )", novo) is None)
chk("a ferramenta (checkbox) fica escondida por padrao, so aparece no modo de selecao",
    ".lp-oculta-toggle{display:none;" in novo and ".lp-modo-ocultar .lp-oculta-toggle{display:flex}" in novo)
chk("a ferramenta nunca vai para o PDF, mesmo que o modo fique ligado sem querer",
    re.search(r"@media print\{.*?\.lp-oculta-toggle\{display:none !important\}", novo, re.S) is not None)
chk("equipamento oculto some do inventario -- nao ha caminho que force ele a aparecer mesmo assim",
    'class="lp-inv-oculto"' in novo
    and "itens.forEach(it=>{ if(!vistos.has(it.maquina.id)){ vistos.add(it.maquina.id); maqs.push(it); } });" in novo)
chk("religar o modo de selecao remonta o laudo (senao item desmarcado antes nao voltaria a aparecer p/ remarcar)",
    "lpToggleModoOcultar(){" in novo
    and re.search(r"lpToggleModoOcultar\(\)\{[^}]*App\.lpGerar\(\)", novo, re.S) is not None)

print("\n=== 102. SELECAO DO LAUDO: CASCATA PARA OS RISCOS E CHECKBOX NO INVENTARIO ===")
# Pedido em campo, no dia seguinte ao 101: desmarcar o equipamento tem que
# desmarcar os riscos dele junto (senao o checkbox do risco fica mentindo,
# marcado, mesmo o risco nao aparecendo por causa do pai oculto) -- e o
# mesmo campo de desmarcar equipamento precisa existir tambem no inventario,
# escrevendo no MESMO m.ocultoLaudo (nao um campo paralelo por tela).
chk("desmarcar o equipamento cascateia ocultoLaudo para TODOS os riscos dele",
    re.search(
        r"lpToggleMaquina\(maquinaId\)\{[\s\S]{0,700}?"
        r"\(m\.tarefas\|\|\[\]\)\.forEach\(t=> \(t\.riscos\|\|\[\]\)\.forEach\(r=>\{\s*"
        r"r\.ocultoLaudo = m\.ocultoLaudo;",
        novo) is not None)
chk("a cascata tambem carimba o risco para sincronizar (senao a mudanca nao viaja)",
    re.search(r"r\.ocultoLaudo = m\.ocultoLaudo;\s*r\.atualizadoEm = agoraSync\(\);", novo) is not None)
chk("o inventario tem o MESMO campo de desmarcar equipamento, chamando lpToggleMaquina",
    novo.count("onchange=\"App.lpToggleMaquina('${m.id}')\"") == 2)
chk("o checkbox do inventario fica dentro da celula da foto -- nao mexeu na largura das colunas (INV_COLS)",
    'class="lp-oculta-toggle lp-oculta-toggle-inv"' in novo
    and '<td class="foto">${foto? `<img src="${foto}">` : ""}<label class="lp-oculta-toggle lp-oculta-toggle-inv"' in novo)
chk("o overlay do inventario tem ancora (position:relative) e nao herda o tamanho grande do checkbox padrao",
    ".lp-inv td.foto{padding:2px;position:relative}" in novo
    and ".lp-inv .lp-oculta-toggle-inv input{width:11px;height:11px" in novo)

print("\n=== 103. NOME SUGERIDO AO SALVAR O PDF DO LAUDO ===")
# Pedido em campo: o "Salvar como PDF" do navegador sugeria o titulo generico
# da aba. Agora sugere "Laudo NR-12 - Empresa - Area". Nao existe parametro
# de nome de arquivo num window.print() comum -- o unico gancho e o
# document.title no momento do print, por isso a troca e temporaria.
chk("existe a funcao que monta o nome, tirando caractere que quebraria arquivo no Windows",
    novo.count("function nomeArquivoLaudo(proj, area){") == 1
    # \x22 no lugar do caractere de aspas literal DENTRO do regex e de
    # proposito: o extrator de funcoes de testes2.js (usado por t133) rastreia
    # aspas ingenuamente e se perde com uma aspa solta dentro de [...]. Nao e
    # frescura -- sem isso t133 nao consegue nem carregar a funcao para testar.
    and "replace(/[\\\\/:*?<>|\\x22]/g, \"\")" in novo
    and '["Laudo NR-12", limpo(proj && proj.empresa), limpo(area && area.nome)].filter(Boolean).join(" - ")' in novo)
chk("o titulo da aba muda so durante o print e volta ao normal depois",
    "const tituloAntigo = document.title;" in novo
    and "document.title = nomeArquivoLaudo(alvo.proj, alvo.area);" in novo
    and 'const limpar = ()=>{ try{ raiz.remove(); }catch(e){} document.body.classList.remove("lp-imprimindo"); document.title = tituloAntigo; };' in novo)
_i_lpimp103 = novo.find("lpImprimir(){")
_i_alvo103 = novo.find("const alvo = areas.find(a=> a.area.id === STATE.ui.lpAreaId) || areas[0];", _i_lpimp103)
_i_nome103 = novo.find("nomeArquivoLaudo(alvo.proj, alvo.area)", _i_alvo103 if _i_alvo103 > 0 else 0)
chk("a troca de titulo usa a MESMA area que esta selecionada para montar o laudo (nao uma area qualquer)",
    _i_lpimp103 > 0 and _i_alvo103 > _i_lpimp103 and _i_nome103 > _i_alvo103)

print("\n=== 104. BUG DE CAMPO: RISCO DESMARCADO SAIA NO PDF ===")
# Relatado em campo em 27/08/2026, em DUAS rodadas:
# 1a causa: o modo de selecao mostra TUDO na tela (inclusive oculto,
#   esmaecido, para dar pra remarcar) -- e Imprimir so clonava o que ja
#   estava desenhado ali. Imprimir sem sair do modo de selecao antes levava
#   o item desmarcado junto para o PDF.
# 2a causa (achada testando a correcao da 1a, ao vivo no navegador): lpGerar()
#   se recusa a rodar em paralelo consigo mesma (if(__lpGerando) return) --
#   entao desmarcar um item (que ja dispara uma montagem) e mandar Imprimir
#   logo em seguida podia fazer a "garantia" da correcao rodar em cima de
#   uma montagem ainda no meio do caminho e nao fazer nada, reproduzindo o
#   MESMO bug por outro caminho.
chk("Imprimir virou async e SEMPRE garante a versao sem oculto antes de continuar",
    novo.count("async lpImprimir(){") == 1)
# 03/09/2026: entrou tambem o modo de edicao do risco residual, pela MESMA
# razao (nele aparecem blocos de riscos ainda nao avaliados e as listas
# suspensas). A garantia continua sendo: desliga incondicionalmente, e so
# entao espera e remonta -- sem "se estiver ligado".
chk("desliga os modos de edicao incondicionalmente (nao so 'se estiverem ligados')",
    "STATE.ui.lpModoOcultar = false;" in novo
    and "STATE.ui.lpModoPrev = false;\n      while(__lpGerando) await new Promise(r=>setTimeout(r, 30));\n      await App.lpGerar();" in novo)
_i_lpimp = novo.find("async lpImprimir(){")
_i_desliga = novo.find("STATE.ui.lpModoOcultar = false;", _i_lpimp)
_i_espera = novo.find("while(__lpGerando)", _i_lpimp)
_i_remonta = novo.find("await App.lpGerar();", _i_lpimp)
_i_clona = novo.find('raiz.innerHTML = doc.innerHTML;', _i_lpimp)
chk("a ordem e a certa: desliga o modo -> espera montagem em andamento -> remonta -> so entao clona o #lpDoc",
    _i_lpimp > 0 and _i_desliga > _i_lpimp and _i_espera > _i_desliga
    and _i_remonta > _i_espera and _i_clona > _i_remonta)

print("\n=== 105. BUG DE CAMPO: BACKUP VALIDO NAO IMPORTAVA (TETO DE STRING) ===")
# Relatado em campo em 27/08/2026: backup de 1,3 GB gerado pelo proprio app
# nao importava, e a mensagem acusava "arquivo invalido". Reproduzido ao vivo
# no navegador com o arquivo REAL: a LEITURA funcionava (17 s, 3 projetos, 0
# erro) -- quem estourava era a tela de revisao, em
# JSON.parse(JSON.stringify(...)): virar texto exige o backup inteiro numa
# unica string, e o motor JS para em ~512 MB (RangeError: Invalid string
# length). Depois da correcao, o MESMO arquivo importou: 16 s, 1707 itens.
_sem_com = lambda t: re.sub(r"/\*[\s\S]*?\*/", "", re.sub(r"^\s*//.*$", "", t, flags=re.M))
_corpo_prev = _sem_com(novo[novo.find("function recalcularPreviewImportacao(){"):][:3000])
chk("os DOIS clones da tela de revisao de importacao usam o clone que compartilha fotos",
    "clonarCompartilhandoFotos(pv.dadosOriginais.projetosSimples || [])" in _corpo_prev
    and "clonarCompartilhandoFotos(STATE.projetosSimples)" in _corpo_prev
    and "JSON.stringify" not in _corpo_prev)
_corpo_rest = _sem_com(novo[novo.find("async function restaurarPontoDeRestauracao(ts){"):][:2000])
chk("restaurar ponto de restauracao ANTIGO (fotos embutidas) nao clona mais por texto",
    # chkGarantirNamespace (modulo Checklist) envolve a chamada para preencher
    # STATE.checklists quando falta -- o clone continua sendo
    # clonarCompartilhandoFotos, nunca JSON.stringify.
    "STATE = chkGarantirNamespace(clonarCompartilhandoFotos(ponto.dados));" in _corpo_rest
    and "JSON.stringify" not in _corpo_rest)
chk("abrir projeto/area/maquina/tarefa/risco para editar nao clona os bytes das fotos",
    all(("clonarCompartilhandoFotos" in novo[novo.find(m + "(id"): novo.find(m + "(id") + 700])
        for m in ["abrirModalProjetoS", "abrirModalAreaS", "abrirModalMaquinaS",
                  "abrirModalTarefaS", "abrirModalRiscoS"]))
chk("o clone por texto so sobrou no Modulo Completo (congelado) -- e diminuiu, nunca aumentou",
    novo.count("JSON.parse(JSON.stringify(") == 6)
# A mensagem que mentia e parte do defeito: mandou a pessoa desconfiar de um
# backup bom. Ler e preparar a tela agora sao etapas separadas, com erros
# proprios, e o erro tecnico real vai junto em vez de sumir.
chk("ler o arquivo e preparar a tela viraram etapas separadas, cada uma com seu erro",
    "console.error(\"Falha ao LER o arquivo de backup\", e);" in novo
    and "console.error(\"Arquivo lido, mas falhou ao preparar a tela de revisão\", e);" in novo
    # o catch unico que confundia as duas etapas nao pode voltar
    and "Não foi possível abrir este arquivo. Ou ele não é um backup válido" not in novo)
chk("a mensagem do segundo caso AFIRMA que o backup esta bom (nao manda desconfiar dele)",
    "O arquivo foi lido corretamente — o backup está bom." in novo
    and "Não apague este backup: o problema não é ele." in novo)
chk("o erro tecnico real aparece para o usuario, em vez de sumir no catch",
    novo.count("Detalhe técnico: \" + ((e && e.message) || e)") == 2)

print("\n=== 106. DIAGNOSTICO DAS FOTOS DO APARELHO (SOMENTE LEITURA) ===")
# Caso de campo em 28/08/2026: nem "Devolver fotos" nem restaurar um ponto
# trouxeram as fotos. Faltava saber o mais basico: os bytes ainda estao no
# aparelho? Foto ORFA (bytes presentes, sem ninguem apontando) e justamente
# o que restaurar um ponto NAO acha, porque restaurar busca por referencia.
_corpo_diag = novo[novo.find("async function diagnosticarFotosDoAparelho(){"):]
_corpo_diag = _corpo_diag[:_corpo_diag.find("\n}\n")]
chk("a funcao existe e e chamada de UM lugar so (o botao da tela)",
    novo.count("async function diagnosticarFotosDoAparelho(){") == 1
    and novo.count("diagnosticarFotosDoAparelho()") == 2)
chk("E SOMENTE LEITURA: nenhuma escrita, exclusao ou transacao readwrite",
    ".put(" not in _corpo_diag and ".delete(" not in _corpo_diag
    and "readwrite" not in _corpo_diag and "marcarAlterado" not in _corpo_diag
    and "dbSet" not in _corpo_diag)
chk("conta as MESMAS fontes de referencia que a limpeza de orfas consulta",
    all(x in _corpo_diag for x in
        ["fotosColetarRefs(gravado, referenciadas)", "fotosColetarIdsEmbutidas(gravado, referenciadas)",
         "fotosColetarRefs(STATE, referenciadas)", "listarPontosDeRestauracao()",
         "lerDraftPersistente()"]))
chk("separa os tres estados: com dono, orfa e referencia quebrada",
    "if(!referenciadas.has(fid)) orfas.push(fid)" in _corpo_diag
    and "if(!indice.has(fid)) quebradas.push(fid)" in _corpo_diag
    and "comDono: indice.size - orfas.length" in _corpo_diag)
chk("mede o peso das orfas em BLOCOS -- nao traz todas a memoria de uma vez",
    "for(let i=0;i<orfas.length;i+=25)" in _corpo_diag
    and "orfas.slice(i, i+25)" in _corpo_diag)
chk("o botao e o painel existem na tela de backup",
    'onclick="App.verDiagnosticoFotos()"' in novo
    and "Fotos guardadas neste aparelho" in novo
    and novo.count("let __diagFotosCache = null;") == 1)

print("\n=== 107. DEVOLVER FOTOS A PARTIR DE UM ARQUIVO DE BACKUP ===")
# Em 29/08/2026, em campo: 43 campos de foto faltando em 42 itens, e nem os
# pontos de restauracao nem a nuvem tinham as fotos — mas os .json de backup
# guardados no computador tinham (102 fotos, 47 MB). Nenhum caminho do app
# sabia ler dali para esse fim. So ACRESCENTA em espaco vazio.
_imp = novo[novo.find("function importarFotosRecuperadas(pacote){"):]
_imp = _imp[:_imp.find('\nconst PLAQUETA_FORMATO')]
chk("existe o formato proprio e a funcao de importar",
    'const FOTOS_RECUPERADAS_FORMATO = "apr-fotos-recuperadas-v1";' in novo
    and novo.count("function importarFotosRecuperadas(pacote){") == 1
    and "pacote.formato !== FOTOS_RECUPERADAS_FORMATO" in _imp)
chk("SO ACRESCENTA: nao substitui foto boa, nao remove e nao reordena",
    "item[CAMPO_FOTOS_LISTA].push(f);" in _imp
    and ".splice(" not in _imp and ".shift(" not in _imp
    and ".sort(" not in _imp and ".reverse(" not in _imp
    # a UNICA atribuicao a lista inteira e a inicializacao quando ela nem existe
    and _imp.count("item[CAMPO_FOTOS_LISTA] =") == 1
    and "if(!Array.isArray(item[CAMPO_FOTOS_LISTA])) item[CAMPO_FOTOS_LISTA] = [];" in _imp)
chk("devolve a foto PARA DENTRO do espaco vazio (o quadro vermelho), e nunca apaga um espaco",
    "const vago = item[CAMPO_FOTOS_LISTA].findIndex(x=>!__ehFotoOuRef(x));" in _imp
    and "if(vago >= 0) item[CAMPO_FOTOS_LISTA][vago] = f;" in _imp
    # apagar o espaco apagaria a unica pista de que aquela foto falta
    and "filter(ehFotoDataUrlPersist);" not in _imp)
chk("nao encosta nas fotos UNICAS (foto principal, geral, plaqueta) -- so as usa para nao duplicar",
    "CAMPOS_FOTO_UNICA.forEach(c=>{ const i = __idDaFoto(item[c]); if(i) jaTem.add(i); });" in _imp
    and "item[c] =" not in _imp)
chk("nao repete foto: compara pela identidade de CONTEUDO, a mesma do banco",
    "const fid = fotoCalcularId(f);" in _imp
    and "if(jaTem.has(fid)){ res.jaTinham++; return; }" in _imp)
chk("segue a regra da marca de dano: so sai quando nao sobrou espaco vazio",
    "if(vazios === 0) delete item[CAMPO_MARCA_FOTO_PERDIDA];" in _imp)
chk("carimba para sincronizar, senao a foto devolvida nunca subiria",
    "item.atualizadoEm = agoraSync();" in _imp
    and "marcarFotosPendentesParaEnvio(" in _imp)
chk("nao encosta em texto, medida, HRN nem decisao de laudo",
    all(x not in _imp for x in ["laudoIA", "laudoSet", "descricao =", "descMedida", "sugestaoMitigacao", "nome ="]))
chk("existe o botao e o input de arquivo na tela de backup",
    'id="fileFotosRecuperadas"' in novo
    and "Devolver fotos a partir de um arquivo de backup" in novo
    and novo.count('document.getElementById("fileFotosRecuperadas").addEventListener') == 1)
chk("acha risco em qualquer lugar da arvore (o irmao de maquinaSimplesGlobalPorId, que faltava)",
    novo.count("function riscoSimplesGlobalPorId(id){") == 1)

print("\n=== 108. EXPORTAR SO UMA AREA ===")
# Em 31/08/2026 o diagnostico do iPhone mostrou 1.436 de 1.831 itens que
# NUNCA subiram. O backup completo (1,4 GB) nao cabe no aparelho, e esperar a
# fila chegar na area certa levaria muitas rodadas. Um recorte de uma area
# tem poucas dezenas de MB e sai sem esforco.
_ba = novo[novo.find("function backupV2AreaEmPartes(partes, proj, area){"):]
_ba = _ba[:_ba.find("\nfunction contarItensDaArea")]
chk("existe a funcao de recorte por area e ela e chamada de UM lugar so",
    novo.count("function backupV2AreaEmPartes(partes, proj, area){") == 1
    and novo.count("backupV2AreaEmPartes(ps, p, a);") == 1)
chk("usa o MESMO formato do backup completo -- nenhum leitor novo",
    '__formatoBackup:"apr-v2"' in _ba
    and all(('t:"%s"' % t) in _ba for t in ["pS", "aS", "mS", "tS", "rS"]))
chk("leva SO a area escolhida: o projeto vai sem as outras areas",
    'linha({t:"pS", d:sem(proj,"areas")});' in _ba
    and 'linha({t:"aS", pj:proj.id, d:sem(area,"maquinas")});' in _ba
    and "for(const m of (area.maquinas||[])){" in _ba)
chk("a configuracao do aparelho NAO viaja no recorte (resto vazio)",
    'recorte:"area", resto:{}' in _ba
    # o backup completo continua levando o resto, como sempre levou
    and "for(const k in STATE){ if(!__BACKUP_CAMPOS_EXCLUIR.has(k)) resto[k] = STATE[k]; }" in novo)
chk("o botao esta no menu da area, e nao substituiu nenhuma acao existente",
    '{label:"Exportar só esta área (.json)", icon:"download", onclick:`App.exportarAreaS(\'${id}\')`},' in novo
    and '{label:"Excluir área", icon:"trash", onclick:`App.removerAreaS(\'${id}\')`, danger:true},' in novo
    and '{label:"Duplicar área", icon:"copy", onclick:`App.duplicarAreaS(\'${id}\')`},' in novo)
chk("o nome do arquivo tira caractere que quebraria arquivo no Windows",
    'const nome = "area_" + String(a.nome||"area").replace(' in novo
    and "x22" in novo[novo.find('const nome = "area_"'):][:200])
# O `partes.push` aqui e a montagem do ARQUIVO de saida, nao alteracao de
# cadastro — por isso a checagem olha o que mexeria nos DADOS.
chk("e SO LEITURA: exportar nao altera nada do cadastro",
    all(x not in _ba for x in ["marcarAlterado", "dbSet", "atualizadoEm =",
                               "delete ", "STATE.", ".splice("])
    and _ba.count("push(") == _ba.count("partes.push("))

print("\n=== 109. GALERIA DE FOTOS ORFAS (RELIGAR AO DONO) ===")
# 31/08/2026: 723 fotos orfas (412 MB) neste aparelho. Bytes no banco, sem
# ninguem apontando — a foto foi tirada (o rascunho grava os bytes) e o app
# foi encerrado antes de salvar o vinculo. Nenhuma recuperacao existente
# alcanca: todas trabalham POR REFERENCIA, e a referencia e o que sumiu.
_ol = novo[novo.find("async function orfasListarIds(){"):]
_ol = _ol[:_ol.find("\nasync function orfasCarregarPagina")]
_oa = novo[novo.find("  async orfaAnexar(fid){"):]
_oa = _oa[:_oa.find("\n  menuMaquinaS(ev,id){")]
chk("existe a listagem de orfas e ela usa as MESMAS fontes da limpeza",
    novo.count("async function orfasListarIds(){") == 1
    and all(x in _ol for x in ["fotosColetarRefs(gravado, referenciadas)", "listarPontosDeRestauracao()",
                               "lerDraftPersistente()", "fotosColetarIdsEmbutidas(STATE, referenciadas)"]))
chk("mostra as mais RECENTES primeiro -- e onde esta o trabalho procurado",
    "ids.sort((a,b)=> (orfasDesde[b]||0) - (orfasDesde[a]||0));" in novo
    and "fotosLerMapaOrfas(db)" in _ol)
chk("carrega de 12 em 12 e SOLTA a pagina anterior (sao 412 MB no aparelho real)",
    "const ORFAS_POR_PAGINA = 12;" in novo
    and "if(__orfas.fotos) __orfas.fotos.clear();" in novo
    and "__orfas.fotos = await fotosLerLote(db, desta);" in novo
    # nunca pode ler o conjunto inteiro de uma vez
    and "fotosLerLote(db, new Set(__orfas.ids))" not in novo)
chk("anexar SO ACRESCENTA: nunca substitui foto boa",
    "if(!__ehFotoOuRef(item[campoPrincipal])){" in _oa
    and "item[campoPrincipal] = dataUrl;" in _oa
    and "else item[CAMPO_FOTOS_LISTA].push(dataUrl);" in _oa
    and ".splice(" not in _oa)
chk("preenche o espaco vazio (o quadro vermelho) antes de acrescentar no fim",
    "const vago = item[CAMPO_FOTOS_LISTA].findIndex(x=>!__ehFotoOuRef(x));" in _oa
    and "if(vago >= 0) item[CAMPO_FOTOS_LISTA][vago] = dataUrl;" in _oa)
chk("grava, carimba para sincronizar e tira a marca so quando nao sobra vazio",
    "if(vazios === 0) delete item[CAMPO_MARCA_FOTO_PERDIDA];" in _oa
    and "item.atualizadoEm = agoraSync();" in _oa
    and "marcarFotosPendentesParaEnvio(" in _oa
    and "await dbSet(STATE);" in _oa)
chk("a foto usada sai da lista de orfas, para nao reaparecer na grade",
    "__orfas.ids = __orfas.ids.filter(x=>x!==fid);" in _oa
    and "__orfas.fotos.delete(fid);" in _oa)
chk("o destino ja vem do item de origem -- entra pelo menu da maquina E do risco",
    "App.abrirOrfasPara('maquina','${id}')" in novo
    and "App.abrirOrfasPara('risco','${id}')" in novo
    and novo.count("Procurar foto solta no aparelho") == 2)
# BUG DE CAMPO (01/09/2026): o botao nao fazia NADA. O nome da maquina era
# interpolado no onclick com JSON.stringify, que produz aspas DUPLAS — dentro
# de um atributo onclick que abrirMenuAcoes ja delimita com aspas duplas. O
# atributo terminava no meio do nome e o JS virava lixo. Nome de item e texto
# livre digitado pelo usuario: nunca pode ser interpolado dentro de atributo.
chk("nenhum onclick de menu interpola texto livre (foi o que quebrou o botao)",
    re.search(r"onclick:\s*`[^`]*JSON\.stringify", novo) is None
    and re.search(r"onclick:\s*`[^`]*\$\{[^}]*\b(nomeMaquinaS|\.nome|\.empresa)\b[^}]*\}", novo) is None)
chk("o nome do destino e resolvido DENTRO da funcao, a partir do id",
    'const alvo = tipo === "maquina" ? maquinaSimplesGlobalPorId(id) : riscoSimplesGlobalPorId(id);' in novo
    and "async abrirOrfasPara(tipo, id){" in novo
    and "async abrirOrfasPara(tipo, id, nome){" not in novo)
chk("a tela avisa que nada e apagado",
    "Nada é apagado: o que você não usar continua guardado." in novo)
# BUG DE CAMPO (01/09/2026): "nao consigo colocar a imagem da Plaqueta".
# A galeria so preenchia fotoGeral (maquina) ou foto (risco) — a plaqueta
# nao tinha como ser alcancada por aqui.
chk("da para escolher o destino, inclusive a PLAQUETA",
    '["fotoPlaqueta","Plaqueta"]' in novo
    and '["fotoGeral","Foto Geral"]' in novo
    and '["lista","Outras fotos"]' in novo
    and "orfasDestinoCampo(campo){" in novo)
chk("destino escolhido NUNCA substitui foto boa -- recusa e avisa",
    'if(__ehFotoOuRef(item[d.campo])){' in novo
    and 'toast("Esse espaço já tem foto — escolha outro destino", false);' in novo)
chk("o comportamento de sempre continua sendo o padrao (auto)",
    'campo:"auto"' in novo
    and '["auto","Automático"]' in novo)

print("\n=== 110. BAIXAR AS FOTOS SOLTAS COMO .ZIP ===")
# Pedido em campo em 01/09/2026. Foto solta nao viaja em backup nem em
# sincronizacao (nao pertence a nada), entao so existe dentro do navegador
# daquele aparelho — e e esse armazenamento que o iOS limpa. Um .zip no
# computador tira a dependencia.
_bz = novo[novo.find("async function baixarOrfasLote("):]
_bz = _bz[:_bz.find("\nfunction screenModalImportacaoRevisao")]
chk("existe o download das orfas em zip, e ele sai EM LOTES",
    novo.count("async function baixarOrfasLote(") == 1
    and "const ORFAS_POR_LOTE_ZIP = 30;" in novo
    and "Math.ceil(ids.length / porLote)" in novo)
# 02/09/2026 — o iPhone fechava no meio da exportacao. Duas causas: o pico de
# memoria (lote inteiro lido de uma vez, convertido com os textos ainda vivos,
# e juntado numa copia unica antes do Blob) e a contagem do proximo lote numa
# variavel solta, que o fechamento zerava -- por isso voltava sempre ao lote 1.
chk("le em blocos pequenos e solta cada texto assim que ele vira bytes",
    "const ORFAS_BLOCO_LEITURA = 3;" in novo
    and novo.count("async function orfasLerComoArquivos(db, ids, orfasDesde, nomes){") == 1
    and "i+=ORFAS_BLOCO_LEITURA" in novo)
chk("o zip vai para o Blob em PEDACOS, sem a copia unica do arquivo inteiro",
    "new Blob(buildZipPartes(arquivos)" in novo
    and novo.count("function buildZipPartes(files){") == 1)
chk("buildZip continua existindo e devolvendo um bloco so (os exports dependem)",
    novo.count("function buildZip(files){") == 1
    and "const all = buildZipPartes(files);" in novo)
chk("no celular o lote e menor -- o teto e a memoria viva, nao o tamanho do arquivo",
    "const ORFAS_POR_LOTE_ZIP_CELULAR = 10;" in novo
    and novo.count("function orfasPorLote(){") == 1)
chk("a contagem do proximo lote sobrevive ao app fechar",
    "let __orfasZipProximoLote" not in novo
    and "function orfasZipProximoLote(){ return Number(STATE.orfasZipProximoLote) || 0; }" in novo
    and "STATE.orfasZipProximoLote = Number(n) || 0;" in novo)
_umToque = novo[novo.find("  async baixarOrfasZip(){"):novo.find("  async baixarOrfasZipTudo(){")]
chk("e avanca ANTES de montar o arquivo (fechou no meio, continua do seguinte)",
    _umToque.find("orfasZipDefinirProximoLote(inicio + 1);") > 0
    and _umToque.find("orfasZipDefinirProximoLote(inicio + 1);") < _umToque.find("await baixarOrfasLote("))
_leit = novo[novo.find("async function orfasLerComoArquivos("):]
_leit = _leit[:_leit.find("async function baixarOrfasLote(", 10)]
chk("cada bloco e liberado antes do proximo -- nunca monta tudo de uma vez",
    "mapa.clear();" in _leit
    and "arquivos.length = 0;" in _bz
    and "fotosLerLote(db, bloco)" in _leit)
chk("usa o zip que o app ja tem, sem biblioteca nova",
    "buildZipPartes(arquivos)" in _bz
    and "dataUrlToBytes(dataUrl)" in _leit)
chk("o nome de cada foto vem da tabela calculada de uma vez para a lista toda",
    "nomes.get(fid)" in _leit
    and "const nomes = orfasNomesNoZip(ids, orfasDesde);" in novo)
chk("o zip tem nome inconfundivel: data, hora e a posicao no total",
    "const carimbo = `${ag.getFullYear()}-${dois(ag.getMonth()+1)}-${dois(ag.getDate())}_${dois(ag.getHours())}h${dois(ag.getMinutes())}`;" in _bz
    and "String(numero).padStart(largura" in _bz
    and "_de_${totalLotes}.zip`" in _bz)
chk("o lote cabe no teto de compartilhamento do iPhone",
    "const ORFAS_POR_LOTE_ZIP = 30;" in novo
    and "const LIMITE_COMPARTILHAMENTO_BYTES = 25 * 1024 * 1024;" in novo)
chk("e SO LEITURA: baixar nao altera nem apaga foto nenhuma",
    all(x not in _bz for x in ["dbSet", "marcarAlterado", ".delete(", "readwrite", "delete "]))
chk("o botao existe e mostra em que lote esta",
    'onclick="App.baixarOrfasZip()"' in novo
    and "Baixar as fotos soltas (.zip)" in novo
    and "orfasZipReiniciar()" in novo)

print("\n=== 111. SINCRONIZACAO VERIFICADA POR AREA, NAO TUDO-OU-NADA ===")
# Ate 31/08/2026 qualquer pasta que falhasse ao listar (429 do OneDrive, coisa
# rotineira num celular lendo milhares de arquivos) levantava uma marca GLOBAL,
# e a reconciliacao inteira desistia: `if(__arvoreNuvemIncompleta) return 0`. A
# intencao era certa -- nunca apagar assinatura a partir de uma foto furada da
# nuvem -- mas o preco era alto demais: uma pasta furada bloqueava a cura das
# outras 38 areas que tinham listado bem. Na pratica a cura quase nunca rodava e
# a fila de envio nunca esvaziava. Agora a decisao e por AREA.
_rec = novo[novo.find("function onedriveReconciliarComArvore("):]
_rec = _rec[:_rec.find("\nfunction ", 10)]
chk("a trava global saiu da reconciliacao (estava no original, sumiu do novo)",
    "if(__arvoreNuvemIncompleta) return 0;" not in _rec)
chk("e no lugar dela entrou a decisao por area, item a item",
    "if(__areaTeveFalhaNaListagem(__areaDoItemNuvem(item, prefixo))) continue;" in _rec)
chk("a marca passou a guardar QUAIS pastas falharam",
    "let __pastasNuvemFalhadas = new Set();" in novo
    and "function onedriveMarcarArvoreIncompleta(motivo, caminho){" in novo
    and "if(caminho) __pastasNuvemFalhadas.add(String(caminho).toLowerCase());" in novo)
chk("quem falha ao listar informa o caminho da pasta",
    'onedriveMarcarArvoreIncompleta("pasta " + caminho, caminho)' in novo)
chk("cada varredura zera a lista (pasta que falhou uma vez nao fica de castigo)",
    "__pastasNuvemFalhadas = new Set();" in novo
    and novo.count("__pastasNuvemFalhadas = new Set();") >= 1)
chk("a area de um item e projeto/area -- nem o arquivo, nem o projeto inteiro",
    "(item.pasta||[]).slice(0,2).join(\"/\")" in novo)
chk("a garantia antiga continua: indice da nuvem nao e guardado de varredura furada",
    "if(__arvoreNuvemIncompleta) return;" in novo)
chk("a marca global continua existindo (quem depende dela nao ficou orfao)",
    "let __arvoreNuvemIncompleta = false;" in novo
    and "__arvoreNuvemIncompleta = true;" in novo)
# Furo achado em campo horas depois da 21:51: existe uma falha que NAO tem
# pasta -- "sem token", quando o token expira no meio da varredura. Com o
# conjunto de pastas vazio, cada area parecia lida inteira e a reconciliacao
# apagava assinatura de item salvo, agendando reenvio em massa. A protecao
# antiga (existentes.size===0) so pega quando NADA foi listado.
chk("falha SEM pasta conhecida derruba a confianca na varredura inteira",
    "let __falhaNuvemSemCaminho = false;" in novo
    and "else __falhaNuvemSemCaminho = true;" in novo
    and "if(__falhaNuvemSemCaminho) return true;" in novo)
chk("e essa marca tambem e zerada a cada varredura",
    "__falhaNuvemSemCaminho = false;" in novo[novo.find("async function onedriveListarArvore("):])
chk("so dois casos ficam sem caminho: o do token e o projeto reativado no meio da leitura (24/12/2026)",
    'onedriveMarcarArvoreIncompleta("sem token")' in novo
    and 'onedriveMarcarArvoreIncompleta("projeto reativado durante a leitura")' in novo
    and novo.count("onedriveMarcarArvoreIncompleta(") == 4)

print("\n=== 112. FOTOS SOLTAS AGRUPADAS POR DATA DENTRO DO ZIP ===")
# Pedido em campo em 01/09/2026, depois de abrir o primeiro zip: agrupar por
# data em pastas com teto, por a hora no nome, e um modo que baixe a sequencia
# inteira sem um toque por lote.
chk("existe a funcao que decide os nomes, e ela e pura (testavel)",
    novo.count("function orfasNomesNoZip(ids, orfasDesde){") == 1
    and "const ORFAS_POR_PASTA_ZIP = 60;" in novo)
_nz = novo[novo.find("function orfasNomesNoZip("):]
_nz = _nz[:_nz.find("\nasync function baixarOrfasLote(")]
chk("agrupa por dia, com teto por pasta e continuacao em _p2",
    "`${base}_p${parte}`" in _nz
    and "Math.floor(jaNoDia / ORFAS_POR_PASTA_ZIP) + 1" in _nz)
# A pasta nao pode carregar uma data que nao e a da foto (reclamado em campo
# em 02/09/2026). A data do disparo nao existe: o canvas apaga o EXIF.
chk("o nome da pasta diz que a data e a de quando ficou sem dono",
    "sem_dono_desde_${dia}" in _nz
    and "const base = temData ?" in _nz)
chk("a tela avisa que essa data nao e a do disparo",
    "sem_dono_desde_AAAA-MM-DD" in novo
    and "não</b> é o dia em que a foto foi tirada" in novo)
chk("a hora entra no nome do arquivo",
    'dois(d.getHours())}h${dois(d.getMinutes())}m${dois(d.getSeconds())}' in _nz)
chk("usa a data LOCAL, nao a UTC (foto do fim do dia cairia no dia seguinte)",
    "d.getFullYear()" in _nz and "toISOString" not in _nz)
chk("foto sem carimbo nao some -- e nao herda uma data que ela nao tem",
    '"data-desconhecida"' in _nz
    and "const base = temData ? `sem_dono_desde_${dia}` : dia;" in _nz)
chk("o zip carrega a data de cada foto (o Windows consegue ordenar a pasta)",
    novo.count("function zipDataHora(ms){") == 1
    and "arq.mtime = t" in novo
    and "pushU16(lh,__zh); pushU16(lh,__zd);" in novo
    and "pushU16(ch,__zh); pushU16(ch,__zd);" in novo)
chk("sem mtime o zip fica exatamente como era (nao mexe nos outros exports)",
    'const __dt = (typeof f.mtime === "number") ? zipDataHora(f.mtime) : null;' in novo
    and "const __zd = __dt ? __dt.data : 0x21;" in novo)
# 29/09/2026: relatado em campo -- nome de arquivo acentuado saia
# desconfigurado no Explorer ("Classifica+º+úo" em vez de "Classificação").
# strToBytes ja grava UTF-8 (TextEncoder), mas faltava ligar o bit 11
# (0x0800) do "general purpose bit flag" nos dois cabecalhos do zip -- sem
# ele, o extrator presume outra codificacao. Ver prova real em t182
# (testes2.js): bytes do Local/Central Header lidos e comparados.
chk("o Local File Header e o Central Directory Header ligam o bit UTF-8 (0x0800) no general purpose flag",
    "pushU16(lh,20); pushU16(lh,0x0800); pushU16(lh,0);" in novo
    and "pushU16(ch,20); pushU16(ch,20); pushU16(ch,0x0800); pushU16(ch,0);" in novo)
_seg = novo[novo.find("async baixarOrfasZipTudo(){"):]
_seg = _seg[:_seg.find("orfasZipParar(){")]
chk("existe o modo de baixar a sequencia inteira, com botao",
    _seg != "" and 'onclick="App.baixarOrfasZipTudo()"' in novo)
chk("o modo seguido continua indo UM lote por vez",
    "await baixarOrfasLote(" in _seg
    and "orfasPorLote()" in _seg
    and "buildZip" not in _seg)
chk("da para parar no meio e continuar de onde parou",
    "if(__orfasZipCancelar) break;" in _seg
    and "orfasZipDefinirProximoLote(i + 1);" in _seg
    and "orfasZipParar(){ __orfasZipCancelar = true;" in novo)
chk("dois toques nao rodam dois lacos no mesmo banco",
    "if(__orfasZipRodando)" in _seg
    and "let __orfasZipRodando = false;" in novo)
chk("no celular avisa em vez de empilhar menus de compartilhar",
    "navigator.canShare" in _seg and "computador" in _seg)
chk("o modo seguido tambem e SO LEITURA",
    all(x not in _seg for x in ["dbSet", "readwrite", "fotosGravarMapaOrfas", ".delete("]))
chk("a tela explica de onde vem a data (nao e a hora do disparo)",
    "sem_dono_desde_AAAA-MM-DD" in novo
    and "o dia em que a foto foi tirada" in novo)

print("\n=== 113. A FILA QUE NUNCA ZERAVA: ITENS SEGURADOS POR FOTO PERDIDA ===")
# Achado no diagnostico do aparelho em 02/09/2026 06:57: "6 Equipamentos para
# enviar -- 0/6 - 0.0 de 2.0 MB", parado no zero. O envio tem uma protecao
# correta (item cuja foto se perdeu aqui nao sobe, senao regravaria o arquivo
# da nuvem sem a foto e apagaria a ultima copia). A conta e a tela nao conheciam
# essa protecao: contavam esses itens como "para enviar", o envio os pulava em
# silencio, e o numero nunca chegava a zero.
chk("as DUAS travas do envio moram numa fonte unica",
    novo.count("function onedriveMotivoSegurado(item, idsDuplicados){") == 1
    and novo.count("function onedriveIdsDuplicadosNaLista(itens){") == 1)
# A GARANTIA CONTRA A REINCIDENCIA: o filtro do envio nao pode ter regra
# propria. Foi assim que o defeito nasceu -- a trava morava so la, a conta nao
# a enxergava, e o numero da tela nunca chegava a zero.
_filtro = novo[novo.find("const pendentes = itensAtuais.filter(it => {", novo.find("async function onedriveSincronizarModulo")):]
_filtro = _filtro[:_filtro.find("});")]
chk("o filtro do envio so consulta a fonte unica, sem regra propria",
    "onedriveMotivoSegurado(it, idsDuplicadosNaArvore)" in _filtro
    and "CAMPO_MARCA_FOTO_PERDIDA" not in _filtro
    and "idsDuplicadosNaArvore.has(" not in _filtro)
chk("a trava da foto perdida e a da duplicata continuam existindo",
    "CAMPO_MARCA_FOTO_PERDIDA" in novo[novo.find("function onedriveMotivoSegurado"):][:900]
    and "idsDuplicados" in novo[novo.find("function onedriveMotivoSegurado"):][:900])
_est = novo[novo.find("function onedriveEstimarPendentesUpload(){"):]
_est = _est[:_est.find("/* Mesma checagem leve")]
chk("a estimativa tira o segurado da conta de 'para enviar'",
    "const motivoSeg = onedriveMotivoSegurado(item, dupDoModulo);" in _est
    and "segurando.qtd++;" in _est
    and "const dupDoModulo = onedriveIdsDuplicadosNaLista(itensAtuais);" in _est)
chk("e devolve o grupo proprio, sem esconder nada",
    "porTipoAlterado, segurando, ids };" in _est
    and "const segurando = { qtd:0, bytes:0, motivos:{} };" in _est)
_tela = novo[novo.find("function onedriveStatusPendenteHtml(){"):]
_tela = _tela[:_tela.find("async function onedriveEstimarPendentesDownload")]
chk("a tela nao diz 'Tudo sincronizado' havendo item segurado",
    "&& seg.qtd===0" in _tela)
chk("a tela explica o motivo e o que fazer",
    "itens segurados" in _tela and "Recuperar fotos da nuvem" in _tela)
chk("o diagnostico separa SEGURADO de 'nunca subiu'",
    "onedriveMotivoSegurado(it, dupParaDiag)" in novo
    and "SEGURADOS ATE A FOTO VOLTAR" in novo
    and "nao saem dai sozinhos" in novo)
chk("a marca sai sozinha quando a foto volta (nao trava para sempre)",
    "if(faltou === 0) delete item[CAMPO_MARCA_FOTO_PERDIDA];" in novo)

print("\n=== 114. CARGA DE FOTOS SOB DEMANDA (a causa raiz do travamento) ===")
# O app abria lendo TODAS as fotos do banco para a memoria -- 1,27 GB no
# aparelho do levantamento da Corteva. O iOS derrubava a aba antes de a pessoa
# abrir a primeira maquina. Agora o STATE guarda a referencia e a foto e lida
# quando alguem precisa dela.
_dbget = novo[novo.find("async function dbGet(){"):]
_dbget = _dbget[:_dbget.find("async function dbSet(")]
chk("abrir o app NAO le mais nenhum byte de foto",
    "fotosLerLote" not in _dbget
    and "fotosReinserirDeMapa" not in _dbget
    and "const indice = await fotosCarregarIndice(db);" in _dbget)
# A ARMADILHA: a marca de dano segura o envio. Decidida contra o que esta
# CARREGADO, com carga sob demanda TODO item nasceria marcado na abertura e o
# aparelho pararia de sincronizar, calado. Tem de ser contra o INDICE.
chk("a marca de dano e decidida contra o INDICE do banco, nao contra o carregado",
    "marcarItensComFotoPerdida(bruto, indice);" in _dbget)
chk("existe a camada: carregar, soltar, e a trava da fronteira",
    novo.count("async function garantirFotosDe(alvo){") == 1
    and novo.count("async function liberarFotosDe(alvo){") == 1
    and novo.count("function contemRefDeFoto(valor){") == 1
    and novo.count("function exigirSemReferenciaDeFoto(valor, ondeEstou){") == 1)
# REGRA ZERO: foto ainda nao gravada nao tem referencia para onde voltar.
_lib = novo[novo.find("async function liberarFotosDe(alvo){"):]
_lib = _lib[:_lib.find("/* Existe alguma referência")]
chk("so solta da memoria o que ja esta gravado no banco",
    "indice.has(fid)" in _lib)
# O RENDER: um ponto so cobre as 15 telas.
_hid = novo[novo.find("function hidratarImagens(){"):]
_hid = _hid[:_hid.find("/* A ROLAGEM NAO PODE") if novo.find("/* A ROLAGEM NAO PODE") > 0 else _hid.find("let __telaDesenhada")]
chk("a tela busca no banco so as fotos que ela mostra",
    "ehFotoRefPersist(f)" in _hid
    and "__hidratarPendentesDoBanco(pendentes)" in _hid)
chk("referencia na tela NAO e tratada como foto perdida (senao tudo fica vermelho)",
    _hid.find("ehFotoRefPersist(f)") < _hid.find("__marcarQuadroPerdido(el)"))
chk("a leitura da tela solta os bytes depois de ligar cada quadro",
    "mapa.clear();" in novo[novo.find("async function __hidratarPendentesDoBanco"):][:1800])
# A FRONTEIRA: nada sai daqui com referencia.
chk("o envio carrega as fotos do item antes de separar",
    "await garantirFotosDe(item.dados);" in novo)
chk("e a fronteira RECUSA referencia no texto E no pacote de fotos",
    ('exigirSemReferenciaDeFoto(soFotos, "envio de "' in novo or 'exigirSemReferenciaDeFoto(pacote, "envio de "' in novo)  # 24/12/2026: o pacote ja conferido com a nuvem
    and 'exigirSemReferenciaDeFoto(tinhaFotos ? semFotos : item.dados, "texto de "' in novo)
chk("a separacao reconhece referencia como foto (senao ela iria junto com o texto)",
    "if(__ehFotoOuRef(v)){ tinhaFotos = true;" in novo)
# 11/12/2026: o backup completo deixou de interromper tudo por uma foto ausente
# (pedido do engenheiro): carrega as fotos linha a linha e lista o que ficou fora.
chk("backup e exportacao de area carregam as fotos e passam pela trava",
    "backupV2EmBlobs(" in _corpoDe(novo, "__exportarBackupInterno")
    and "await fotosLerLote(db, refs)" in _corpoDe(novo, "backupV2EmBlobs")
    and "fora.push({ onde: backupV2Rotulo(nomes, original), n: faltam })" in _corpoDe(novo, "backupV2EmBlobs")
    and 'exigirSemReferenciaDeFoto(ps, "exportação da área ' in novo)
# CARREGAR, USAR, SOLTAR -- sem o soltar o travamento voltaria pela porta dos
# fundos, e so depois de a pessoa exportar uma vez.
chk("carregar tem sempre um par que solta",
    novo.count("async function comFotosCarregadas(alvo, tarefa){") == 1
    and "finally{ try{ await liberarFotosDe(alvo); }catch(e){} }" in novo
    and novo.count("async function liberarFotosDasLinhas(linhas){") == 1
    and "finally{ await liberarFotosDasLinhas(linhas); }" in novo)
chk("o envio solta as fotos ao terminar cada item",
    "__soltarFotosDoItem();" in novo)
chk("o laudo solta as fotos da area ao terminar a montagem",
    "__lpGerando = false; __lpSoltarFotos(); }" in novo)
# REGRA ZERO: "esse espaco ja tem foto?" tem de enxergar a referencia, senao a
# primeira recuperacao sobrescreve as fotos boas do aparelho inteiro.
_anexar = novo[novo.find("  async orfaAnexar(fid){"):]
_anexar = _anexar[:_anexar.find("  menuMaquinaS(ev,id){")]
chk("a galeria de orfas nunca le um espaco cheio como vazio",
    "ehFotoDataUrlPersist(item[" not in _anexar
    and "!ehFotoDataUrlPersist(x)" not in _anexar
    and "__ehFotoOuRef" in _anexar)
chk("a revisao do laudo enxerga a foto guardada como referencia",
    "function laudoFotoValida(v){ return __ehFotoOuRef(v) ? v : null; }" in novo)
chk("a lupa resolve a referencia antes de abrir",
    "if(ehFotoRefPersist(src)){" in novo[novo.find("  async verFoto(src){"):][:900])
# O Modulo Completo e CONGELADO: nem para isto pode ser tocado.
chk("o master congelado recebe a carga por fora, sem uma linha alterada",
    "async exportarMasterXLSXFotos(){" in novo
    and "await garantirFotosDe(STATE.projetos);" in novo)

print("\n=== 115. CONCLUSAO DO LAUDO EDITAVEL, POR AREA ===")
# Ate 02/09/2026 a conclusao era texto fixo no codigo: os mesmos tres
# paragrafos em todo laudo, de qualquer area, de qualquer cliente -- justamente
# a parte em que o engenheiro precisa dizer algo daquela area.
chk("o texto padrao virou constante e continua sendo o do laudo",
    novo.count("const LAUDO_CONCLUSAO_PADRAO =") == 1
    and "Hazard Rating Number" in novo
    and "vida útil da máquina" in novo)
_bc = novo[novo.find("  function blocoConclusao(d, soFecho){"):]
_bc = _bc[:_bc.find("  /* ---------- paginador ---------- */")]
chk("o bloco do laudo le a conclusao da AREA, sem texto fixo dentro",
    "conclusaoDaArea(d.area)" in _bc
    and "Hazard Rating Number" not in _bc
    and 'class="lp-conc"' in _bc)
chk("o texto editado sai com a MESMA aparencia do padrao no PDF",
    ".lp-conc p{margin:0 0 10px;text-align:justify;font-size:13.3px;line-height:1.5}" in novo)
# O texto e HTML, e HTML vindo de fora (sincronizado, restaurado de backup,
# colado de um site) nao pode ser confiado. A peneira roda na gravacao E na
# leitura.
chk("existe a peneira, com lista fechada de etiquetas e sem atributo nenhum",
    novo.count("function lpPeneirarRico(html){") == 1
    and 'const LAUDO_CONC_TAGS_OK = ["p","br","b","strong","i","em","u","ul","ol","li"];' in novo
    and "filho.removeAttribute(at.name)" in novo)
chk("etiqueta desconhecida perde a etiqueta, NAO o texto",
    "while(filho.firstChild) no.insertBefore(filho.firstChild, filho);" in novo)
chk("a leitura tambem peneira -- nao so a gravacao",
    "lpPeneirarRico(area && area.conclusaoLaudo)" in novo)
chk("o que se grava e o texto peneirado, nunca o cru do editor",
    "lpPeneirarRico(e.innerHTML)" in novo)
# Guardar na AREA e o que faz cada area ter a sua e o texto viajar no backup e
# na sincronizacao como qualquer outro campo do levantamento.
_sv = novo[novo.find("    lpSalvarConclusao(){"):novo.find("    lpConclusaoPadrao(){")]
chk("o texto mora na area, com carimbo de sincronizacao",
    "area.conclusaoLaudo = limpo;" in _sv
    and "area.atualizadoEm = agoraSync();" in _sv
    and "marcarAlterado();" in _sv)
chk("caixa esvaziada devolve o padrao -- laudo assinado nao sai sem conclusao",
    "delete area.conclusaoLaudo;" in _sv)
chk("editar invalida o laudo ja montado",
    "if(__lpPaginas.length) App.lpGerar(); else render();" in _sv)
chk("tem botao na barra, editor com formatacao e volta ao padrao",
    'onclick="App.lpAbrirConclusao()"' in novo
    and 'contenteditable="true"' in novo
    and novo.count("    lpConclusaoPadrao(){") == 1
    and "e.innerHTML = LAUDO_CONCLUSAO_PADRAO;" in novo)
# O modulo de impressao e um BLOCO REMOVIVEL: tudo o que esta entrega
# acrescentou tem de viver dentro dele. O campo na area fica sem leitor, o que
# nao quebra nada. A secao 11 remove o bloco e roda node --check.
_ini = novo.find("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO")
_fim = novo.find("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO")
chk("tudo isto vive DENTRO do bloco removivel de impressao",
    _ini > 0 and _fim > _ini
    and all(_ini < novo.find(m) < _fim for m in
            ["const LAUDO_CONCLUSAO_PADRAO =", "function lpPeneirarRico(", "function conclusaoDaArea(",
             "lpAbrirConclusao(){", "lpSalvarConclusao(){", "function areaAtual("]))

print("\n=== 116. HRN: A REGUA DE LEITURA PASSA DE 4 PARA 8 FAIXAS ===")
# Pedido em campo em 02/09/2026. O CALCULO NAO MUDA -- HRN continua sendo
# PO x FE x GPD x NP com os mesmos valores das quatro tabelas. Muda so a faixa
# em que cada resultado cai. E como o nivel nunca foi GRAVADO (hrnDoItem sempre
# o calcula), todo risco ja lancado se reclassifica sozinho, sem migrar dado.
chk("o calculo do HRN continua o mesmo",
    "function calcHRN(po,fe,gpd,np){ return +(po*fe*gpd*np).toFixed(2); }" in novo)
# Contado dentro do PROPRIO bloco da tabela, e por regex: "min:1," e "min:0,"
# sao pedacos de "min:100," e "min:1000," -- contar no arquivo inteiro daria
# numero errado sem nada estar errado.
_fx = novo[novo.find("const HRN_FAIXAS = ["):]
_fx = _fx[:_fx.find("];") + 2]
_mins = re.findall(r"\{ min:(\d+),", _fx)
_nivs = re.findall(r'nivel:"([^"]+)"', _fx)
chk("existe UMA tabela com as 8 faixas, na ordem e com os limites pedidos",
    novo.count("const HRN_FAIXAS = [") == 1
    and _mins == ["1000","500","100","50","10","5","1","0"]
    and _nivs == ["INACEITÁVEL","EXTREMO","MUITO ALTO","ALTO","SIGNIFICATIVO","BAIXO","MUITO BAIXO","DESPREZÍVEL"])
chk("a cor de cada faixa nasce na mesma tabela do nivel",
    "const NIVEL_HRN_META = (function(){" in novo
    and "HRN_FAIXAS.forEach(f=>{ m[f.nivel] = { cor:f.cor, texto:f.texto, textoClaro:f.textoClaro }; });" in novo)
chk("o texto de acao tambem sai da tabela, com o algarismo romano",
    "function acaoHRN(nivel){" in novo
    and 'return f ? (f.ord + " – " + f.rot + " — " + f.acao) : "";' in novo)
chk("a regua ANTIGA de 4 faixas nao sobrou em lugar nenhum",
    all(v not in novo for v in
        ['if(hrn>=500) return "INACEITÁVEL";',
         "Mitigar em até 6 meses", "Mitigar em até 12 meses",
         "0 – 5</td><td>Desprezível", "500 ou +</td><td>Inaceitável"]))
# A MESMA cascata estava copiada a mao em tres formulas de Excel. Copia a mao e
# como a planilha entregue ao cliente passa a discordar do laudo sem ninguem ver.
chk("a formula do Excel e MONTADA da tabela, nao escrita a mao",
    novo.count("function formulaNivelHrnDeRef(ref){") == 1
    and "HRN_FAIXAS[HRN_FAIXAS.length-1].nivel" in novo)
chk("as tres copias da formula passaram a usar a fonte unica",
    "formulaNivelHrnDeRef(`Z${rowNum}`)" in novo
    and "formulaNivelHrnDeRef(`L${rowNum}`)" in novo
    and "return formulaNivelHrnDeRef(`${colLetter(colHrn)}${rn}`);" in novo
    and 'IF(Z${rowNum}>=500' not in novo
    and 'IF(L${rowNum}>=500' not in novo)
# As duas tabelas do laudo tambem: escritas a mao, seriam o lugar mais facil de
# esquecer -- e num laudo assinado a regua impressa tem de ser a que classificou.
chk("as duas tabelas do laudo sao montadas da mesma regua",
    "${HRN_FAIXAS.map(f=>`<tr><td class=\"c\" style=\"width:30px\">${f.ord}</td>" in novo
    and "${[...HRN_FAIXAS].reverse().map(f=>`<tr><td class=\"c\" style=\"width:96px\">${esc(f.faixa)}</td>" in novo)
# Pedido: o numero, alem do nivel, no quadro de cada risco.
chk("o quadro de cada risco mostra o NUMERO do HRN alem do nivel",
    '<div class="lp-hrn-n">${esc(hrnNumeroBR(h.hrn))}</div>' in novo
    and '<div class="lp-hrn-c">${esc(h.nivel)}</div>' in novo
    and ".lp-hrn-n{font-weight:800" in novo)
chk("o numero sai escrito em portugues, na tela e no laudo",
    novo.count("function hrnNumeroBR(hrn){") == 1
    and 'toLocaleString("pt-BR"' in novo
    and "escapeHtml(hrnNumeroBR(h.hrn))" in novo)
chk("o nivel continua CALCULADO, nunca gravado (por isso nao ha migracao)",
    "nivel:nivelHRN(hrn)" in novo
    and "risco.nivel =" not in novo)

print("\n=== 117. A TRAVA SO SEGURA QUANDO HA COPIA NA NUVEM PARA PROTEGER ===")
# Diagnostico do aparelho em 02/09/2026 16:31: a fila de envio zerou (a
# correcao das 07:42 funcionou), mas 14 itens ficaram presos pela trava da foto
# perdida. Cruzando com a listagem da nuvem, 9 deles NUNCA subiram: pasta
# criada, arquivo nunca enviado. A trava protegia uma copia que nao existe e,
# em troca, prendia o trabalho de campo sem prazo para acabar.
chk("existe a checagem de 'ha copia na nuvem para proteger?'",
    novo.count("function onedriveNadaNaNuvemParaProteger(item){") == 1)
chk("e a trava da foto perdida passou a consulta-la",
    "if(item.dados && item.dados[CAMPO_MARCA_FOTO_PERDIDA] && !onedriveNadaNaNuvemParaProteger(item))" in novo)
_np = novo[novo.find("function onedriveNadaNaNuvemParaProteger(item){"):]
_np = _np[:_np.find("function onedriveMotivoSegurado(")]
chk("NA DUVIDA, SEGURA: sem indice da nuvem nao libera",
    "if(!indice) return false;" in _np)
chk("area cuja listagem falhou tambem nao libera (secao 111)",
    "if(__areaTeveFalhaNaListagem(__areaDoItemNuvem(item, prefixo))) return false;" in _np)
chk("confere o TEXTO e o pacote de FOTOS -- qualquer um dos dois e copia a proteger",
    'return !indice.has(base + arq) && !indice.has(base + "fotos_" + arq);' in _np)
chk("item sem caminho completo nao pode ser dado como ausente da nuvem",
    "if(!item || !Array.isArray(item.pasta) || !item.arquivo) return false;" in _np)
# SEGUNDA LINHA DE DEFESA, ja existente: mesmo que o indice esteja velho e a
# checagem erre, o envio recusa quando o arquivo de la e bem maior que o daqui
# -- a assinatura de "tem foto embutida que este aparelho nao tem mais".
chk("a trava de encolhimento continua de pe (rede de seguranca desta mudanca)",
    "if(onedriveEnvioEncolheDemais(item, tamTexto)){" in novo)

print("\n=== 118. AS IMAGENS DO APP CARREGAM NA ABERTURA ===")
# Relatado em campo em 02/09/2026: "a cada vez que abro o app perde o logotipo
# do laudo". Defeito da carga sob demanda daquela manha (secao 114): o STATE
# nao guarda so foto de campo -- o logotipo e a figura do processo moram nele
# tambem, e viraram referencia como todas as outras. O laudo testa se o
# logotipo e foto CARREGADA, respondia "nao tem" e saia com a marca em texto.
chk("existe a carga das imagens do proprio app",
    novo.count("async function carregarImagensDoApp(){") == 1)
_ci = novo[novo.find("async function carregarImagensDoApp(){"):]
_ci = _ci[:_ci.find("/* Existe alguma referência")]
# POR ESTRUTURA, NAO POR LISTA: uma lista de campos escrita a mao envelheceria
# na primeira imagem nova guardada na configuracao, e o defeito voltaria calado
# -- que foi exatamente como este apareceu.
chk("vai por estrutura: tudo fora de projetosSimples/projetos entra",
    'if(k === "projetosSimples" || k === "projetos") continue;' in _ci
    and "garantirFotosDe(fora)" in _ci)
chk("e as fotos de CAMPO continuam fora (senao o travamento volta)",
    "projetosSimples" in _ci and "fora[k] = STATE[k];" in _ci)
chk("a abertura chama a carga DEPOIS de montar o STATE, e redesenha",
    "carregarImagensDoApp().then(n=>{ if(n > 0) render(); }).catch(()=>{});" in novo
    and novo.find("STATE = novoEstado;") < novo.find("carregarImagensDoApp().then("))
# De proposito: o laudo continua exigindo foto de verdade. Uma referencia num
# <img src> vira quadro quebrado no PDF -- quem resolve e a carga da abertura,
# nao um relaxamento aqui.
chk("o laudo continua exigindo foto de verdade no logotipo",
    'const temFoto = (v)=> (typeof v === "string" && v.indexOf("data:image") === 0);' in novo)

print("\n=== 119. O INVENTARIO FECHA DO LADO DIREITO ===")
# Relatado em campo em 02/09/2026: "no inventario de maquinas falta a ultima
# linha para fechar a coluna Tensao, a tabela esta aberta do lado direito".
# As doze colunas somavam 1017 -- exatamente a area util da pagina deitada.
# Com border-collapse a borda externa ocupa ~1px alem da largura declarada, e
# esse 1px caia fora do `overflow:hidden` da pagina.
chk("a ultima coluna e CALCULADA a partir da geometria da pagina, nao escrita",
    "const INV_LARGURA_UTIL = UTIL_L_P - 2;" in novo
    and "INV_LARGURA_UTIL - INV_COLS_BASE.reduce((a,b)=>a+b, 0))" in novo
    and "const INV_COLS = [" not in novo)
_base = re.search(r"const INV_COLS_BASE = \[([^\]]+)\];", novo)
_soma = sum(int(x) for x in _base.group(1).split(",")) if _base else -1
chk("as onze primeiras colunas continuam as mesmas (nenhuma foi espremida)",
    _soma == 947)
chk("e o total CABE na pagina deitada, com folga para a borda",
    _soma + ((1123 - 53*2 - 2) - _soma) == 1015
    and 1015 <= (1123 - 53*2) - 2)
chk("cabecalho e linhas continuam usando o MESMO colgroup",
    "const invColgroup = `<colgroup>${INV_COLS.map(" in novo
    and novo.count("${invColgroup}") == 2)
chk("table-layout:fixed continua de pe (sem ele a largura vira sugestao)",
    ".lp-inv{width:100%;table-layout:fixed;" in novo)

print("\n=== 120. OS BOTOES DO CAMPO DO LAUDO: UM PRIMARIO, NOME E FUNCAO FIXOS ===")
# Relatado em campo em 02/09/2026: "o botao de aplicar este texto esta confuso,
# quando edita o texto ele muda de funcao". Eram tres coisas somadas:
#  1. dois botoes com rotulo quase igual ("Aplicar sugestao" / "Aplicar este
#     texto") para acoes diferentes;
#  2. o segundo so NASCIA depois de editar -- sem edicao o quadro verde mostra
#     a propria sugestao, `fin === g.sug`, e a condicao que o mostrava era
#     falsa. Ao salvar uma edicao ele aparecia do lado: parecia que o botao
#     tinha trocado de papel;
#  3. o PRIMARIO continuava sendo "Aplicar sugestao" -- o botao em destaque
#     jogava fora o texto recem-escrito.
# SUBSTITUIDO em 22/09/2026 pela revisao em CARTOES (secao 144): nao ha mais
# barra de botoes com "Usar a sugestao da IA"/"Voltar ao texto de campo" --
# cada origem do texto virou um cartao clicavel, e o verde e o que vale.
_bc = _corpoDe(novo, "laudoBlocoCampo")
chk("UM primario so por campo, e ele aplica o cartao verde",
    _bc.count("btn-primary") == 2  # Aplicar (escolha) e Aplicar meu texto (edicao), exclusivos
    and "App.laudoValidar('${rid}','${campo}')" in _bc
    and "App.laudoSalvarEdicao('${rid}','${campo}')" in _bc)
chk("os rotulos antigos, que se confundiam, sairam",
    "Aplicar sugestão</button>" not in novo
    and "Usar meu texto</button>" not in novo)
chk("o botao de replicar continua distinto do de aplicar",
    "Aplicar em vários itens</button>" in novo)

print("\n=== 121. ASSINATURA DO RESPONSAVEL — SO NESTE APARELHO ===")
# Pedida em campo em 02/09/2026, com a escolha explicita de NAO sincronizar:
# uma assinatura digitalizada que viajasse no backup e na sincronizacao estaria
# em todo arquivo que sai daqui, e quem tivesse um desses arquivos teria a
# assinatura do engenheiro em imagem.
# A garantia nao vem de lista de exclusao (que alguem esquece de atualizar) e
# sim da ESTRUTURA: chave propria do banco, que o STATE nao referencia.
chk("mora em chave propria do banco, fora do STATE",
    'const DB_KEY_ASSINATURA = "assinaturaResponsavel";' in novo
    and "STATE.assinatura" not in novo
    and "mecseteConfig.assinatura" not in novo)
_al = novo[novo.find("async function assinaturaLer(){"):]
_al = _al[:_al.find("/* ===== PROJETOS ARQUIVADOS")]
chk("ler e gravar nao encostam no STATE",
    "get(DB_KEY_ASSINATURA)" in _al
    and "put(dataUrl, DB_KEY_ASSINATURA)" in _al
    and "store.delete(DB_KEY_ASSINATURA)" in _al
    and "STATE" not in _al)
# Os tres caminhos que tirariam a assinatura deste aparelho leem o STATE — e e
# por isso que a chave separada basta. Se um dia algum deles passar a varrer o
# banco inteiro, a assinatura sairia junto sem ninguem notar.
_bk = novo[novo.find("function backupV2ParaCadaLinha(emitir){"):]  # 11/12/2026: a definicao das linhas mudou de nome
_bk = _bk[:_bk.find("\nfunction backupV2AreaEmPartes(")]
chk("o backup continua saindo do STATE, e nao encosta na assinatura",
    "STATE.projetosSimples" in _bk and "assinatura" not in _bk)
chk("a sincronizacao tambem nao a leva (item nem pacote da equipe)",
    "assinatura" not in novo[novo.find("function listarItensSincronizaveisSimples("):][:4000]
    and "assinatura" not in novo[novo.find("function montarPacoteEquipe("):][:2500])
chk("o ponto de restauracao clona o STATE, entao tambem nao a leva",
    "fotosExtrairParaRefs(STATE" in novo)
# No documento: sobre a linha, so do lado do responsavel, com a caixa existindo
# nos dois lados para as linhas ficarem no mesmo nivel da folha.
_bc = novo[novo.find("  function blocoConclusao(d, soFecho){"):]
_bc = _bc[:_bc.find("/* ---------- paginador ---------- */")]
chk("sai sobre a linha e SO do lado do responsavel tecnico",
    '<div class="assin">${assinaturaLaudo()? `<img src="${assinaturaLaudo()}" alt="">` : ""}</div><div class="linha"></div>${esc(d.m.respNome' in _bc
    and '<div class="assin"></div><div class="linha"></div>${esc(d.proj.responsavel' in _bc)
chk("a caixa existe nos DOIS lados, para as linhas ficarem no mesmo nivel",
    _bc.count('class="assin"') == 2
    and ".lp-assin .assin{height:" in novo
    and "align-items:flex-end" in novo)
chk("a assinatura vem da chave propria, nunca da configuracao que sincroniza",
    novo.count("function assinaturaLaudo(){") == 1
    and "getMecseteConfig" not in novo[novo.find("function assinaturaLaudo(){"):][:320])
chk("carrega sozinha na abertura, junto das outras imagens do app",
    "__assinaturaLaudo = await assinaturaLer();" in novo)
chk("tem botao na barra, e o modal avisa que fica so neste aparelho",
    'onclick="App.lpAbrirAssinatura()"' in novo
    and "Fica só neste aparelho" in novo
    and "é preciso enviá-la de novo" in novo)
chk("PNG, para a assinatura nao sair com fundo branco tapando a linha",
    "comprimirLogoPNG(" in novo[novo.find("    lpEnviarAssinatura(){"):][:1200])
chk("remover pergunta antes e apaga do aparelho",
    "assinaturaGravar(null)" in novo and "__assinaturaLaudo = null;" in novo)

print("\n=== 122. QUANTO CADA PROJETO OCUPA DE FOTOS (leitura pura) ===")
# Base para decidir o que arquivar (conversa de 02/09/2026). Sem esse numero,
# escolher o que sai do aparelho e chute -- ninguem sabia se o Corteva eram
# 900 MB e os outros 300, ou o contrario.
chk("existe a medicao, e ela conta itens por projeto",
    novo.count("async function espacoDeFotosPorProjeto(onProgresso){") == 1
    and novo.count("function contarItensDoProjeto(p){") == 1
    and novo.count("function __refsDoProjeto(p){") == 1)
_ep = novo[novo.find("async function espacoDeFotosPorProjeto(onProgresso){"):]
_ep = _ep[:_ep.find("/* Contagem de itens de um projeto")]
# O PONTO DA FEATURE: a mesma foto e gravada uma vez so, entao arquivar um
# projeto libera o EXCLUSIVO, nao o total. Prometer o total seria prometer
# espaco que nao vem.
chk("separa TOTAL de EXCLUSIVO -- a foto compartilhada nao conta duas vezes",
    "if(donos.get(fid) === 1) exclusivo += t;" in _ep
    and "donos.set(fid, (donos.get(fid) || 0) + 1)" in _ep)
chk("e a tela explica a diferenca, em vez de deixar o numero maior enganar",
    "é o que seria liberado se o projeto saísse deste aparelho" in novo)
# LER EM BLOCOS NAO E DETALHE: ler tudo de uma vez seriam mais de 1 GB na
# memoria -- o mesmo pico que a carga sob demanda (secao 114) veio eliminar.
chk("le em blocos pequenos e solta cada um depois de somar",
    "const ESPACO_BLOCO_LEITURA = 25;" in novo
    and "i+=ESPACO_BLOCO_LEITURA" in _ep
    and _ep.count("mapa.clear();") == 2)
chk("e SO LEITURA: nao apaga, nao move, nao altera nada",
    all(x not in _ep for x in ["dbSet", "readwrite", ".delete(", "store.put", "marcarAlterado"]))
chk("mostra tambem o que nao e de projeto nenhum (as fotos soltas)",
    "bytesSoltas" in _ep and "recuperáveis pela galeria de fotos soltas" in novo)
chk("referencia sem arquivo aparece a parte, e nao soma peso",
    "if(!indice.has(fid)){ faltando++; return; }" in _ep)
chk("tem botao, trava de reentrada e usa o formatador do app",
    'onclick="App.verEspacoPorProjeto()"' in novo
    and "if(__espacoProjRodando) return;" in novo
    and "const mb = fmtBytes;" in novo)

print("=== 123. ARQUIVAR PROJETO -- SO NESTE APARELHO (03/09/2026) ===")
# Pedido com duas condicoes explicitas: por dispositivo, e sem o risco de o
# aparelho nao conseguir remontar o projeto depois. A segunda e respondida pela
# estrutura, nao por promessa: arquivar NAO APAGA NADA -- o projeto continua
# inteiro aqui, entao nao existe "montar de volta".
_arq = novo[novo.find("  async arquivarProjetoS(id){"):novo.find("  async reativarProjetoS(id){")]
_rea = novo[novo.find("  async reativarProjetoS(id){"):novo.find("  removerProjetoS(id){")]
chk("existe o par arquivar/reativar",
    len(_arq) > 400 and len(_rea) > 200)
# POR DISPOSITIVO: a garantia vem da chave propria, nao de uma lista de
# exclusao. O backup, a sincronizacao e os pontos de restauracao leem o STATE.
chk("a lista mora fora do STATE, em chave propria do banco",
    'const DB_KEY_ARQUIVADOS = "projetosArquivadosNesteAparelho";' in novo
    and "STATE.projetosArquivados" not in novo)
chk("e nem o backup nem o pacote da equipe a alcancam",
    "ARQUIVADOS" not in _corpoDe(novo, "backupV2EmPartes")
    and "rquivad" not in _corpoDe(novo, "montarPacoteEquipe"))
# O QUE RESPONDE O MEDO DECLARADO.
chk("arquivar nao apaga nada -- so marca o id",
    "__projArquivados.add(String(id))" in _arq
    and all(x not in _arq for x in ["STATE.projetosSimples =", "onedriveApagarBlob",
                                    "registrarLapidesExclusao", "dbDelete"]))
chk("reativar nao depende de rede: nao busca, nao baixa, nao monta nada",
    "__projArquivados.delete(String(id))" in _rea
    and all(x not in _rea for x in ["onedriveBaixar", "await onedriveListarArvore", "fetch("]))
# A TRAVA CENTRAL: sair da lista sincronizavel e exatamente o sinal que o motor
# le como exclusao. Sem isto, arquivar ofereceria apagar o projeto da nuvem.
# Provado de ponta a ponta, com prova de dentes, no ENSAIO 31 do banco.js.
chk("arquivar NUNCA vira apagar: a exclusao inferida pula os ids arquivados",
    "const idsArquivados = idsProtegidosPorArquivamento();" in novo
    and re.search(r"if\((?:!soEstes && )?!idsAtuais\.has\(id\) && !idsArquivados\.has\(id\)\) idsExcluidosTodos\.push\(id\);", novo) is not None)
# A ECONOMIA PEDIDA: sai do envio E da listagem da nuvem (que e a parte que
# gasta requisicao e provoca os 429).
chk("sai da lista de envio, com porta para a lista completa",
    "if(!incluirArquivados && projetoArquivado(proj.id)) return;" in novo
    and "function listarItensSincronizaveisSimples(incluirArquivados){" in novo)
chk("e sai da varredura da nuvem pelos DOIS caminhos de sincronizacao",
    novo.count("onedriveListarArvore(raiz, 4, onPasta, onedrivePularNaVarredura)") == 1 and novo.count("await onedriveLerNuvem(") == 2
    and "if(pularPastaDeProjetoArquivado(no)) return true;" in _corpoDe(novo, "onedrivePularNaVarredura")
    and "n.pasta && !(pularNo && pularNo(n))" in novo)
# Recuperacao precisa enxergar tudo: foto perdida dentro de um projeto
# arquivado ainda tem de ser encontravel.
chk("mas a recuperacao de fotos continua varrendo tudo",
    "rojetoArquivado" not in _corpoDe(novo, "fotosItensQueFaltam") + _corpoDe(novo, "buscaFotosLocalizar"))
# O indice da nuvem foi montado sem as pastas do projeto arquivado; mantido
# depois de reativar, ele responderia "nao existe na nuvem" e liberaria o envio
# de um item cuja foto se perdeu aqui -- apagando a ultima copia.
chk("reativar zera o indice da nuvem, montado sem as pastas dele",
    "STATE.oneDriveIndiceNuvem = null;" in _rea and "__indiceNuvemMapa = null;" in _rea)
chk("avisa antes de arquivar quando ha trabalho de campo que nao subiu",
    "faltaEnviarPorProjeto()" in _arq and "sem cópia em nenhum outro lugar" in _arq)
chk("a lista e lida antes do primeiro desenho",
    "await __arquivadosCarregados;" in novo
    and novo.find("await __arquivadosCarregados;") < novo.find("    STATE = novoEstado;"))
chk("com tudo arquivado, a tela vazia mostra a porta de volta",
    'Nenhum projeto ativo' in novo
    and novo.count("${blocoArquivadosHtml(arquivados)}") == 2)


print("=== 124. LIBERAR FOTOS DE PROJETO ARQUIVADO (03/09/2026) ===")
# A UNICA operacao do app que apaga foto de campo de proposito. Tudo aqui
# existe para uma regra: a foto so sai depois que uma leitura da nuvem FEITA
# AGORA confirmou o pacote daquele item byte a byte. O comportamento completo
# (conferir, apagar, abortar, trazer de volta, e o que acontece ao reativar e
# sincronizar) esta no ENSAIO 32 do banco.js, com prova de dentes.
_lb = novo[novo.find("async function liberarFotosDoProjetoArquivado(projId, onProgresso){"):]
_lb = _lb[:_lb.find("async function fotosLerMapaOrfas(")]
chk("a funcao existe e tem corpo", len(_lb) > 3000)
chk("A REGRA: so apaga o que bate byte a byte com o pacote da nuvem",
    "if(new Blob([JSON.stringify(soFotos, null, 0)]).size !== tamanhoRemoto) return;" in _lb
    and "if(tamanhoRemoto === undefined) return;" in _lb)
# O indice guardado vale 24h e, desde o arquivamento, e montado SEM as pastas
# dos projetos arquivados -- decidir apagar foto com ele seria decidir com dado
# velho e incompleto.
chk("le a nuvem agora, e nunca o indice guardado",
    "await onedriveListarArvore(raiz, 4," in _lb and "onedriveIndiceNuvem()" not in _lb)
chk("A PROTECAO: falha na listagem aborta ANTES de qualquer apagamento",
    "if(__arvoreNuvemIncompleta || __pastasNuvemFalhadas.size > 0 || __falhaNuvemSemCaminho)" in _lb
    and 0 < _lb.find("__arvoreNuvemIncompleta") < _lb.find("store.delete(FOTO_KEY_PREFIXO"))
chk("so projeto arquivado, e so com OneDrive conectado",
    "if(!projetoArquivado(projId))" in _lb and "if(!getOneDriveConta())" in _lb)
# Ordem de gravacao: fechando o app no meio, o pior caso tem de ser foto orfa
# no banco (a limpeza recolhe) -- nunca STATE apontando para foto que sumiu.
chk("grava o STATE antes de apagar byte nenhum",
    0 < _lb.find("await dbSet(STATE);") < _lb.find("store.delete(FOTO_KEY_PREFIXO"))
chk("so apaga o que nem o STATE, nem os pontos, nem o rascunho usam",
    "fotosColetarRefs(STATE, aindaReferenciadas)" in _lb
    and "for(const p of pontos) fotosColetarRefs(p, aindaReferenciadas)" in _lb
    and "lerDraftPersistente()" in _lb
    and "if(aindaReferenciadas.has(fid)){ res.presasEmPontos++; return; }" in _lb)
# Sem soltar as refs dos pontos, o botao roda, diz que deu certo e nao ganha um
# byte -- o ponto guarda o STATE com REFERENCIAS e segura toda foto.
chk("solta nos pontos as refs EXATAMENTE das fotos liberadas",
    "__soltarRefsLiberadas(p, liberadasIds)" in _lb
    and "ids.has(v.slice(FOTO_REF_PREFIXO.length))" in _corpoDe(novo, "__soltarRefsLiberadas")
    and "DB_KEY_PONTOS_RESTAURACAO" in _lb)
# O item liberado fica no mesmo formato de um recem-chegado da nuvem: e o
# formato que completarFotosDeItem repreenche e que o selo do cartao reconhece.
chk("o item liberado fica igual a um recem-chegado da nuvem",
    all(x in _corpoDe(novo, "__zerarFotosDoItem") for x in ["obj[k] = null;", "obj[k] = [];", "obj.__fotosOmitidas = true;"]))
# A fila oneDrivePendentes baixa sozinha no primeiro Wi-Fi: pondo as liberadas
# la, o espaco voltaria a ser ocupado na mesma noite, sem ninguem pedir.
chk("nao entra na fila que baixa sozinha no Wi-Fi",
    all(x not in _lb for x in ["oneDrivePendentes.push", "STATE.oneDrivePendentes =", "STATE.oneDrivePendentes["])
    and "STATE.fotosLiberadas" in _lb
    and "(STATE.fotosLiberadas||{})[itemId]" in _corpoDe(novo, "pendenteFotosDoItem"))
chk("baixar de volta limpa o registro nos dois caminhos",
    _corpoDe(novo, "onedriveBaixarFotosDeItem").count("delete STATE.fotosLiberadas[itemId]") == 2)
chk("o resultado nao chama de 'mantido' quem nunca teve foto",
    "else if(tinhaFoto) res.mantidos++;" in _lb)
# A tela e onde a pessoa decide: a pergunta precisa dizer a regra, o que fica,
# e as duas consequencias que ninguem adivinha sozinho.
_dlg = novo[novo.find("  async liberarFotosDoProjeto(id){"):novo.find("  async reativarProjetoS(id){")]
chk("a pergunta diz a regra, o que fica e as duas surpresas possiveis",
    "confere, item por item, se a cópia de lá é idêntica" in _dlg
    and "Se a leitura da nuvem falhar em qualquer ponto, NADA é apagado" in _dlg
    and "Os pontos de restauração deste aparelho também soltam essas fotos" in _dlg
    and "as fotos voltam sozinhas no Wi-Fi" in _dlg)
# SUBSTITUIDA em 03/09/2026: a versao das 10:04 so mostrava o botao com a fila
# do projeto zerada. No iPhone do engenheiro a fila NAO zera -- entao o recurso
# ficava inalcancavel justamente no aparelho que precisa dele. A seguranca
# nunca dependeu dessa trava: a conferencia e POR ITEM, e item pendente nunca e
# confirmado, logo nunca e tocado. A checagem viva esta na secao 125.
chk("o botao de liberar existe e a pergunta explica os pendentes",
    'App.liberarFotosDoProjeto(' in novo
    and "que ainda não subiram NÃO são tocados" in _dlg)
chk("reativar avisa que as fotos voltam e ocupam o espaco de novo",
    "elas voltam sozinhas da nuvem no próximo Wi-Fi" in novo and "deixe-o arquivado" in novo)
chk("duas liberacoes ao mesmo tempo nao rodam",
    "let __liberandoFotos = false;" in novo and "if(__liberandoFotos){" in _dlg)


print("=== 125. PROJETO ARQUIVADO E SO LEITURA (03/09/2026) ===")
# O buraco: um projeto que PAROU de sincronizar mas CONTINUA sendo editado
# acumula trabalho que nunca chega a nuvem, e ninguem veria. Se arquivar tira
# da sincronizacao, arquivar precisa congelar.
# A garantia vem de um GARGALO (STATE.ui.projetoSId nunca aponta para
# arquivado), de bloqueios nomeados nas poucas entradas que enderecam por id, e
# de um CARIMBO que delata se algo escapar. A anti-regressao (que ENUMERA todo
# metodo do App que grava) esta em t152; os ENSAIOS 33 e 34 provam o lado da
# sincronizacao com dois aparelhos de verdade.
chk("o gargalo existe e limpa o ponteiro inteiro",
    all(x in _corpoDe(novo, "sairDeProjetoArquivado")
        for x in ["STATE.ui.projetoSId = null;", "STATE.ui.areaSId = null;",
                  "STATE.ui.maquinaSId = null;", "STATE.ui.tarefaSId = null;"]))
chk("entrar num projeto arquivado e recusado",
    "if(recusarSeArquivado(id)) return;" in novo[novo.find("  abrirProjetoS(id){"):novo.find("  abrirAreaS(id){")])
chk("arquivar tira a tela de dentro do projeto",
    "sairDeProjetoArquivado();" in novo[novo.find("  async arquivarProjetoS(id){"):novo.find("  async liberarFotosDoProjeto(id){")])
# Backup restaurado pode trazer o ponteiro apontando para dentro de um projeto
# que, NESTE aparelho, esta arquivado.
chk("e a abertura do app tambem confere, depois de carregar o STATE",
    "sairDeProjetoArquivado();" in novo[novo.find("    STATE = novoEstado;"):novo.find("    STATE = novoEstado;") + 500])
chk("os bloqueios nomeados estao nas entradas que enderecam por id",
    "recusarSeArquivado(idProjetoDestino)" in novo
    and "recusarSeArquivado(projAlvo.id)" in novo
    and "if(recusarSeArquivado(pid)) return;" in novo
    and "recusarSeArquivado(item.proj.id)" in novo)
chk("os dois menus de destino nem oferecem o arquivado",
    novo.count("proj.id!==p.id && !projetoArquivado(proj.id)") == 2)
chk("os dois imports pulam e contam o que era de projeto arquivado",
    "if(item.proj && projetoArquivado(item.proj.id)){ res.arquivados++; return; }" in novo
    and "if(projetoArquivadoDaMaquina(m)){ res.arquivadas++; return; }" in novo)
chk("as varreduras em massa so olham os ativos",
    "__percorrerItensSimples(projetosAtivosDoAparelho()" in novo
    and "projetosAtivosDoAparelho().forEach(p=>{" in novo)
# Bloqueio e promessa; carimbo e prova.
chk("o carimbo mede itens e o atualizadoEm mais recente",
    "function carimboDoProjeto(p){" in novo and "if(t > maxAt) maxAt = t;" in novo)
chk("o delator compara, e so acusa quando ha novidade a subir",
    "if(agora.itens !== guardado.itens || agora.maxAt > guardado.maxAt)" in novo
    and "if(!guardado) return;" in _corpoDe(novo, "arquivadosAlterados"))
chk("o aviso aparece nas duas saidas da tela e oferece reativar",
    "${avisoArquivadosAlteradosHtml()}" in novo and "${avisoAlterados}" in novo
    and "App.reativarProjetoS(" in _corpoDe(novo, "avisoArquivadosAlteradosHtml"))
chk("o registro gravado guarda id + carimbo, por uma funcao so",
    "function gravavelDosArquivados(){" in novo
    and novo.count("arquivadosGravar(gravavelDosArquivados())") == 2)
chk("e o formato antigo (so ids) continua sendo lido",
    'if(typeof e === "string"){ __projArquivados.add(e); return; }' in novo)
chk("a pergunta de arquivar avisa que o projeto congela",
    "Passa a ser SÓ LEITURA" in novo)
# A trava por projeto tornava "liberar fotos" inalcancavel no iPhone, onde a
# fila nao zera. Removida de proposito: a conferencia sempre foi por item.
chk("liberar fotos deixou de exigir fila zerada",
    'onclick="App.liberarFotosDoProjeto(' in novo
    and '${f>0 ? "" : `<button' not in novo
    and "a conferência é feita item por item" in novo)


print("=== 126. A FILA QUE NAO ZERAVA POR CONSTRUCAO (03/09/2026) ===")
# Trava certa no envio: arquivo da nuvem MUITO maior que o texto daqui = formato
# antigo (texto e fotos juntos); regravar apagaria as fotos embutidas.
# O DEFEITO estava em quem CONTA: o contador nao conhecia a trava, contava o
# item como "falta enviar", e o envio o descartava em silencio. Contado e nunca
# enviado = fila que nao zera por construcao. ENSAIOS 35/36/37 provam o
# comportamento; t153 cobre estrutura e tela.
_enc = _corpoDe(novo, "onedriveEncolhimentoDoItem")
chk("quem conta e quem envia leem a MESMA funcao",
    "if(onedriveEncolhimentoDoItem(item))" in _corpoDe(novo, "onedriveMotivoSegurado")
    and "const motivoSeg = onedriveMotivoSegurado(item, dupDoModulo);" in novo)
# Teste barato primeiro: arquivo de texto normal tem poucos KB e nem chega perto
# do minimo -- sem esse corte, toda contagem pagaria uma separacao de fotos.
chk("mede o tamanho remoto antes de serializar qualquer coisa",
    0 <= _enc.find("const remoto = onedriveTamanhoRemotoDoTexto(item);")
      < _enc.find("remoto <= ENVIO_ENCOLHIMENTO_MINIMO_BYTES")
      < _enc.find("separarFotosDoItem"))
chk("sem indice confiavel da nuvem nao se inventa suspeita",
    "if(!indice) return undefined;" in _corpoDe(novo, "onedriveTamanhoRemotoDoTexto"))
# Com tres motivos possiveis, um texto fixo mentiria justamente na linha que a
# pessoa le para saber por que a fila nao anda.
chk("o painel mostra o motivo de cada segurado, e como sair dele",
    "segurando.motivos[motivoSeg] = (segurando.motivos[motivoSeg] || 0) + 1;" in novo
    and "Object.keys(seg.motivos||{}).map(m=>{" in novo
    and all(('"' + k + '":') in novo for k in ["duplicata", "perdeu", "formato antigo"]))
# O reparo: a ORDEM e a seguranca inteira.
_rep = _corpoDe(novo, "resolverArquivosAntigosDaNuvem")
chk("o reparo sobe as FOTOS antes do texto",
    0 < _rep.find('onedriveEnviarBlob(subpasta, blobFotos, "fotos_" + item.arquivo)')
      < _rep.find("onedriveEnviarBlob(subpasta, blobTexto, item.arquivo)"))
chk("e falhando as fotos, o texto NAO e regravado",
    "if(!okFotos){ res.falhas++; return; }" in _rep)
chk("so regrava quando o que esta aqui da conta do tamanho de la",
    "if(bytesTexto + blobFotos.size < remoto){ res.incompletos++; return; }" in _rep
    and "if(!tinhaFotos || contemRefDeFoto(soFotos)){ res.incompletos++; return; }" in _rep)
chk("os dois arquivos passam pela trava da fronteira",
    _rep.count("exigirSemReferenciaDeFoto(") == 2)
chk("grava a assinatura, senao o item voltaria para a fila no ciclo seguinte",
    "assinaturas.set(item.id, registroNovo);" in _rep
    and "sigJournalGravar(__assinaturasOneDriveSimples.chaveEstado, item.id, registroNovo);" in _rep)
chk("a tela conta os presos, liga ao sintoma e oferece o botao",
    "formatoAntigo: itens.filter(it=> !!onedriveEncolhimentoDoItem(it)).length" in novo
    and 'onclick="App.destravarFormatoAntigo()"' in novo
    and "a fila não zera por causa deles" in novo)
chk("e a pergunta explica a ordem, com trava de reentrada",
    "As fotos de cada item sobem PRIMEIRO" in novo
    and "se as fotos falharem, o texto não é tocado" in novo
    and "let __destravandoAntigos = false;" in novo)


print("=== 127. RISCO RESIDUAL PREVISTO (03/09/2026) ===")
# A NBR ISO 12100 nao termina no risco encontrado: pede a reavaliacao DEPOIS da
# medida. Tres decisoes do engenheiro: termo normativo na tarja, tabela so onde
# ha Solucao, e no PDF so o que ele de fato mexeu. Comportamento em t154.
_prev = _corpoDe(novo, "lpPrevBlocoHtml")
chk("o motor existe e nao encosta no quadro de hoje",
    "function hrnPrevistoDoItem(it){" in novo
    and "function hrnPrevAplicar(risco, tarefa, campo, valorClassificacao){" in novo
    and "const atual = hrnDoItem({ tarefa, risco });" in _corpoDe(novo, "hrnPrevAplicar"))
# O que mantem honesta a regra "so sai no PDF o que eu de fato mexi".
chk("voltar ao valor de hoje APAGA a previsao daquele campo",
    "if(v === atual[campo]) delete prev[campo];" in novo
    # null, e NAO delete: aplicarAtualizacaoRemota so copia as chaves que
    # EXISTEM no arquivo remoto, entao chave apagada nunca viaja e o outro
    # aparelho fica com a previsao antiga para sempre. Achado pelo ENSAIO 38.
    and "risco.hrnPrev = Object.keys(prev).length === 0 ? null : prev;" in novo
    and "delete risco.hrnPrev" not in novo)
# faixaHRN recebe o NOME do nivel; passar o numero devolveria null e todo risco
# viraria "nao aceitavel" em silencio.
chk("aceitavel sai das proprias faixas, e pelo nome do nivel",
    'const HRN_PREV_ACEITAVEL_ORD = ["VI", "VII", "VIII"];' in novo
    and "faixaHRN(nivelHRN(hrn))" in _corpoDe(novo, "hrnPrevistoAceitavel"))
chk("a tabela so nasce onde ha Solucao escrita",
    'if(!riscoTemSolucaoNoLaudo(it)) return "";' in _prev
    and 'laudoTextoFinal(it, "solucao")' in _corpoDe(novo, "riscoTemSolucaoNoLaudo"))
chk("a tarja usa o termo normativo e mostra a QUEDA",
    "Risco residual previsto — após implantar a solução" in _prev
    and "&rarr;" in _prev and "ainda não avaliado" in _prev)
# Duas regras de exibicao diferentes, as duas no CSS: no PDF so o avaliado; no
# modo de edicao, tudo.
chk("no PDF entra so o avaliado; no modo de edicao aparece tudo",
    ".lp-prev{display:none;" in novo and ".lp-prev.tem{display:block}" in novo
    and ".lp-modo-prev .lp-prev{display:block}" in novo)
chk("lista suspensa nunca aparece no PDF, e ha texto no lugar dela",
    ".lp-prev-sel{display:none;" in novo
    and ".lp-modo-prev .lp-prev-sel{display:block}" in novo
    and ".lp-modo-prev .lp-prev-txt{display:none}" in novo
    and '<span class="lp-prev-txt">' in _prev)
# 04/09/2026: o aviso "a solucao nao leva a nivel aceitavel" foi RETIRADO a
# pedido do engenheiro — a celula do HRN ja mostra numero, nivel e cor da
# faixa, e a leitura cabe a quem assina. O criterio (hrnPrevistoAceitavel)
# continua existindo e testado, so nao e mais desenhado.
chk("o quadro nao opina sobre a suficiencia da solucao",
    "A solução proposta não leva este risco a um nível aceitável" not in novo
    and "lp-prev-ver" not in novo
    and _prev.count("lp-prev-nota") == 1)
# Sem esta nota, um fiscal pode ler a tabela como se a medida ja existisse.
chk("traz a nota que impede o laudo de parecer ja implantado",
    "Estimativa de reavaliação conforme ABNT NBR ISO 12100" in _prev
    and "após a implantação e a verificação da medida" in _prev)
# Preenchimento automatico num laudo com ART seria responsabilidade nossa; a
# dica escrita deixa a decisao com o engenheiro.
chk("a dica de qual campo mexer fica so na tela",
    ".lp-prev-dica{display:none;" in novo
    and "Proteção fixa e enclausuramento costumam reduzir a <b>Frequência</b>" in _prev)
_tog = novo[novo.find("    async lpToggleModoPrev(){"):novo.find("    lpPrevSet(riscoId, campo, valor){")]
_set = novo[novo.find("    lpPrevSet(riscoId, campo, valor){"):novo.find("    async lpToggleRisco(riscoId){")]
chk("trocar de modo remonta (paginacao), mexer numa lista nao",
    "await App.lpGerar();" in _tog and "lpGerar" not in _set)
chk("mexer numa lista redesenha so aquele risco -- o calculo instantaneo",
    'document.getElementById("lpPrev-" + riscoId)' in _set
    and "el.outerHTML = lpPrevBlocoHtml(it);" in _set
    and "it.risco.atualizadoEm = agoraSync();" in _set)
chk("projeto arquivado continua so leitura tambem aqui",
    "recusarSeArquivado(it.proj.id)" in _set)
# O documento e desenhado em A4 e encolhido por transform:scale: a 50% a lista
# fica com metade do tamanho e nao da para acertar com o dedo.
# PLr previsto (03/09/2026, pedido do engenheiro). A decisao travada aqui e
# QUAL parametro o app recalcula sozinho: S sai do Grau do Dano previsto
# (substituicao direta no mesmo campo), mas F NAO e convertido da Frequencia do
# HRN -- os dois falam vocabularios diferentes ("Horaria" x "Mais de 2x por
# turno") e converter seria correspondencia normativa inventada de memoria,
# dentro de laudo com ART. F e P ganham lista propria, no vocabulario do PLr.
_plp = _corpoDe(novo, "plrPrevistoDoItem")
chk("severidade prevista recalcula sozinha; exposicao NAO e convertida",
    "if(hp.gpd) rSint.gpd = hp.gpd;" in _plp
    and "hp.fe" not in _plp
    and "if(pp.exposicao) rSint.exposicao = pp.exposicao;" in _plp)
chk("F e P tem lista propria, no vocabulario do PLr",
    "PLR_F_OPCOES.map(o=>" in _prev and "PLR_P_OPCOES.map(o=>" in _prev
    and "App.lpPrevSetPlr(" in _prev)
chk("voltar F ou P ao valor de hoje tambem desfaz a previsao",
    "if(!valor || valor === hoje) delete pp[campo];" in _corpoDe(novo, "plrPrevAplicar")
    and "it.risco.plrPrev = Object.keys(pp).length === 0 ? null : pp;" in _corpoDe(novo, "plrPrevAplicar")
    and "delete it.risco.plrPrev" not in novo)
chk("o conteudo da celula do PLr fica centralizado nos dois quadros",
    "flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:2px}" in novo
    and '<div class="v" style="text-align:center">' not in novo)
# 03/09/2026: a celula voltou a ser SO do PLr. O julgamento "aceitavel ou nao"
# ja esta na celula do HRN ao lado, com numero, nivel e cor da faixa; em
# palavras aqui era repeticao. O aviso do caso ruim continua na nota de baixo,
# que diz o que fazer.
chk("a caixa e so do PLr, sem repetir o que a celula do HRN ja diz",
    '<div class="r">Função de segurança (PLr)</div>' in _prev
    and "lp-prev-ver" not in novo
    and '!pl.aplicavel ? "Não aplicável"' in _prev
    and "pl.trocou" in _prev)
chk("mexer so na exposicao ja conta como avaliado",
    "const avaliado = p.mudou || pl.mudou;" in _prev)
# O botao foi para a barra flutuante da direita, junto dos controles que agem
# sobre a PREVIA (imprimir, zoom, selecao) e nao sobre o conteudo.
chk("o botao mora na barra flutuante, e nao na barra de cima",
    "App.lpToggleModoPrev()" in novo[novo.find('<div class="lp-flut">'):novo.find('<div class="lp-flut">')+1600]
    and "lpToggleModoPrev" not in novo[novo.find('<div class="lp-barra">'):novo.find('<div class="lp-logo-linha">')])
# Relatado em campo (04/09/2026): "nao consigo editar a previsao deste item,
# parece que ficou perto do fim da pagina". As regras dos modos sao de
# DESCENDENTE e o medidor nao fica dentro de .lp-doc — sem as classes, tudo que
# so aparece em modo de edicao media ZERO, a pagina fecha sem contar o quadro,
# e quem cai na borda e cortado. Medido: 3 de 14 quadros vazavam ~240px.
chk("o medidor da paginacao herda os modos do documento",
    'med.className = "lp-medidor"' in novo
    and '(STATE.ui.lpModoPrev ? " lp-modo-prev" : "")' in novo
    and '(STATE.ui.lpModoOcultar ? " lp-modo-ocultar" : "")' in novo)
chk("e as regras dos modos continuam sendo de descendente",
    ".lp-modo-prev .lp-prev{display:block}" in novo
    and ".lp-modo-ocultar .lp-oculta-toggle{display:flex}" in novo)
chk("a lista e um alvo de toque de verdade",
    "min-height:17px" in novo
    and "if((STATE.ui.lpZoom || 0.5) < 1) STATE.ui.lpZoom = 1;" in _tog)


print("=== 128. FILTROS NO 'COPIAR DE OUTRO' (04/09/2026) ===")
# A lista de origens pode ter centenas de linhas; achar "o mesmo risco na outra
# esteira" so pelo texto exige lembrar como aquele texto foi escrito. Os
# filtros descem pela hierarquia que a pessoa ja tem na cabeca.
chk("os candidatos carregam a hierarquia inteira",
    all(x in _corpoDe(novo, "laudoCandidatosCopia")
        for x in ["projetoNome", "areaNome", "maquinaNome", "tarefaNome", "riscoNome"]))
# So os niveis ACIMA da linha, mais o nome do risco (o caso comum de copia).
# Mesma regra que LAUDO_AGRUPAR_POR ja usa para decidir por onde agrupar.
chk("cada campo oferece so os filtros do nivel dele",
    "const LAUDO_COPIA_FILTROS = {" in novo
    and 'maquina: [ {k:"projeto", rot:"Projeto"}, {k:"area", rot:"Área"} ],' in novo
    and '{k:"tarefa", rot:"Tarefa"}, {k:"risco", rot:"Risco"} ],' in novo)
# A cascata: as opcoes de Equipamento saem dos candidatos ja filtrados por
# Projeto e Area -- senao o seletor ofereceria equipamento de area excluida.
chk("as opcoes descem em cascata pelos filtros acima",
    "const usar = (ate === undefined) ? ordem : ordem.slice(0, ate);" in _corpoDe(novo, "laudoCopiaFiltrados")
    and "laudoCopiaOpcoes(d.k, i)" in _corpoDe(novo, "laudoCopiaFiltrosHtml"))
chk("escolha que sumiu e esquecida, e lista de 1 opcao nao vira seletor",
    'if(__laudoCopia.f[d.k] && opts.indexOf(__laudoCopia.f[d.k]) < 0) __laudoCopia.f[d.k] = "";' in novo
    and 'if(opts.length < 2 && !__laudoCopia.f[d.k]) return "";' in novo)
# A folha se basta: depender de quem chama ter montado o estado antes fazia a
# folha sair VAZIA por qualquer caminho novo, sem erro nenhum na tela.
chk("a folha monta os filtros sozinha, sem depender de quem chama",
    "if(!__laudoCopia || __laudoCopia.item !== item || __laudoCopia.campo !== campo)" in novo
    and "function laudoCopiaPreparar(item, campo){" in novo)
# Digitar nao pode redesenhar a lista: o cursor de quem escreve se perderia.
_ft = novo[novo.find("  laudoFiltrarCopia(q){"):novo.find("  laudoAplicarCopia(rid, campo, origemId){")]
chk("o campo de texto filtra por cima, sem redesenhar",
    "el.hidden = !(!t ||" in _ft and "innerHTML" not in _ft)


print("=== 129. O APP PERCEBE QUE HA VERSAO NOVA (04/09/2026) ===")
# O service worker busca a rede primeiro, entao RECARREGAR sempre traz a versao
# publicada. So que num app instalado na tela de inicio do iPhone, reabrir pelo
# seletor de aplicativos NAO e uma navegacao: a pagina segue viva em memoria,
# com o codigo de dias atras. Foi assim que uma correcao publicada de manha
# continuou invisivel a tarde.
chk("a checagem existe e so aceita o formato do carimbo",
    'const VERSAO_ARQUIVO = "versao.txt";' in novo
    and "/^\\d{2}\\/\\d{2}\\/\\d{4} \\d{2}:\\d{2}$/.test(txt)" in novo)
# Baixar o index.html so para ler a versao seriam 2,3 MB de dados moveis por
# checagem (o carimbo mora depois da metade de um arquivo de 4 MB).
chk("NAO baixa o index.html para conferir a versao",
    "verificarVersaoPublicada" in novo
    and "index.html" not in _corpoDe(novo, "verificarVersaoPublicada"))
chk("fura cache no meio do caminho, e nao inventa nada sem o arquivo",
    'url.searchParams.set("t", String(Date.now()));' in novo
    and 'cache:"no-store"' in _corpoDe(novo, "verificarVersaoPublicada")
    and "if(!resp.ok) return __versaoNova;" in novo)
# Voltar para o app e o momento exato do problema.
chk("checa ao voltar para o app, com limite de uma a cada 10 min",
    "else verificarVersaoPublicada().catch(()=>{});" in novo
    and "const VERSAO_INTERVALO_MS = 10 * 60 * 1000;" in novo
    and "Date.now() - __versaoUltimaChecagem < VERSAO_INTERVALO_MS" in novo)
# Recarregar sozinho, em campo, no meio de um formulario, e o tipo de coisa que
# faz perder confianca no app.
# atualizarApp e METODO do App, nao "function nome(" — _corpoDe nao alcanca.
_att = novo[novo.find("  async atualizarApp(){"):novo.find("  laudoAbrirCopiar(rid, campo){")]
chk("avisa na barra do topo e NAO recarrega sozinho",
    "${avisoVersaoNovaHtml()}" in novo
    and 'onclick="App.atualizarApp()"' in novo
    and "location.reload()" in _att)
chk("e grava o que estiver pendente antes de recarregar",
    "if(__salvamentoPendente) await persistir();" in _att
    and "flushDraftPendente();" in _att
    and _att.find("await persistir();") < _att.find("location.reload()"))

# A TRAVA QUE IMPEDE O AVISO DE MENTIR: versao.txt e APP_BUILD tem de bater.
# Publicar um sem o outro faria o app anunciar versao que nao existe, ou ficar
# mudo diante de uma que existe.
_vt = os.path.join(os.path.dirname(os.path.abspath(caminho_novo)) or ".", "versao.txt")
_mb = re.search(r'const APP_BUILD = "([^"]+)";', novo)
try:
    _conteudo = open(_vt, encoding="utf-8").read().strip()
except Exception:
    _conteudo = "(versao.txt nao encontrado)"
chk("versao.txt existe e bate com o APP_BUILD",
    bool(_mb) and _conteudo == _mb.group(1),
    "versao.txt=%r APP_BUILD=%r" % (_conteudo, _mb.group(1) if _mb else None))


print("=== 130. MAIOR PLr DO EQUIPAMENTO (referencia no cabecalho) ===")
# PLr e requerido por FUNCAO DE SEGURANCA, um por risco. Um numero solto ao
# lado do nome do equipamento seria lido como nota do equipamento — por isso a
# frase ao lado nao e enfeite, e o que impede a leitura errada num documento
# assinado com ART.
chk("a faixa existe e vem DEPOIS dos dados do equipamento",
    '<div class="lp-apr-plr">' in novo
    and novo.index('${cel("Capacidade", m.capacidade, mk("capacidade"))}') < novo.index('<div class="lp-apr-plr">'))
chk("diz de quem e o PLr, e que nao e do equipamento",
    "Maior PLr identificado:" in novo
    and "determinado individualmente para cada função de segurança" in novo
    and "não é atribuído de forma global ao equipamento" in novo)
# "Não aplica" sozinho parece dado faltando; a versao sem funcao de seguranca
# precisa dizer por que nao aplica.
chk("sem funcao de seguranca, explica o motivo em vez de so dizer Nao aplica",
    "Não aplica" in novo
    and "nenhum risco deste equipamento resultou em função de segurança a classificar" in novo)
_c = _corpoDe(novo, "lpMaiorPLrDoEquipamento")
chk("nao conta risco que o laudo nao mostra, nem risco sem funcao de seguranca",
    "r.ocultoLaudo" in _c and "if(!res.aplicavel) return;" in _c)
chk("compara pela ordem da norma, nao pela primeira que aparecer",
    "LP_PLR_ORDEM.indexOf(res.plr) > LP_PLR_ORDEM.indexOf(maior)" in _c
    and 'const LP_PLR_ORDEM = ["a", "b", "c", "d", "e"];' in novo)
# Funcao de seguranca existente com dado faltando NAO pode virar "Nao aplica":
# seria esconder pendencia dentro do laudo.
chk("dado faltando vira 'A classificar', nunca 'Nao aplica'",
    'return { plr:"", rotulo:"A classificar", aplicaveis };' in _c)
# Se saisse do bloco removivel, arrancar a impressao levaria junto uma funcao
# que o resto do app nao teria como perder.
_ini = novo.index("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO")
_fim = novo.index("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO")
chk("vive inteiro dentro do modulo de impressao (bloco removivel)",
    _ini < novo.index("function lpMaiorPLrDoEquipamento") < _fim
    and _ini < novo.index(".lp-apr-plr{") < _fim)
# Checagem "e coisa nova" removida em 14/09/2026: original.html foi regerado a
# partir de um commit que ja inclui esta entrega (07/09/2026), entao provar
# que "nao existia antes" ficaria sempre falso dali pra frente -- nao e uma
# regressao, e o proprio proposito da checagem (provar UMA entrega especifica)
# ja cumprido. Mesmo padrao do "Zerado" ja usado nos deltas de foto/modulo.


print("=== 131. BASE PARA A IA EM PLANILHA (07/09/2026) ===")
# A geracao pela API esbarra no limite de requisicoes muito antes de terminar um
# projeto grande. Este caminho tira a escrita de dentro do app.
chk("a ida e a volta existem, com os dois botoes na aba IA",
    "function gerarBytesBaseIAXlsx" in novo
    and "function importarPlanilhaRespostasIA" in novo
    and 'onclick="App.exportarBaseIA()"' in novo
    and "document.getElementById('filePlanilhaIA').click()" in novo
    and '<input type="file" id="filePlanilhaIA"' in novo)
# A PROTECAO MORA NUM LUGAR SO. Se a volta gravasse por conta propria, existiriam
# duas portas para o mesmo dado, cada uma com a sua regra para manter em dia.
_v = _corpoDe(novo, "importarPlanilhaRespostasIA")
chk("a volta so traduz: quem grava continua sendo importarTextosLaudo, e repassa a simulacao",
    "importarTextosLaudo(pacote, opts)" in _v
    and "laudoSet(" not in _v and "marcarAlterado(" not in _v and "STATE." not in _v)
# Cada texto tem UM dono. Mandar escopo para o risco encheria o laudo de textos
# repetidos no lugar errado.
chk("cada campo vai para o dono certo (escopo=maquina, tarefa=tarefa)",
    'const BASE_IA_NIVEL = { escopo:"maquina", tarefa:"tarefa", nome:"risco", risco:"risco", existente:"risco", solucao:"risco" };' in novo)
chk("seis colunas de resposta, e nenhuma coluna de duvida",
    novo.count('tipo:"texto"') == 6 and 'tipo:"duvida"' not in novo,
    "texto=%d" % novo.count('tipo:"texto"'))
# Sem coluna de duvida, a saida natural do modelo passa a ser comentar a falta
# DENTRO do texto — e e exatamente isso que nao pode ir para um laudo assinado.
# AS COLUNAS TEM O NOME DOS CAMPOS DA TELA. Cada nome diferente entre a tela e
# a planilha e uma duvida a mais na hora de conferir uma contra a outra — foi
# assim que "Ressalva" virou confusao (10/09/2026).
_cols = novo[novo.index("const BASE_IA_COLUNAS = ["):]
_cols = _cols[:_cols.index("\n];")]
chk("as colunas se chamam como os campos da tela",
    '{ h:"Descrição da Mitigação Existente", larg:44 },' in _cols
    and '{ h:"Solução Editável", larg:44 },' in _cols
    and '{ h:"Sugestão Solução", larg:44 },' in _cols
    and "essalva" not in _cols
    and "Texto da biblioteca" not in _cols
    and "Sugestão de mitigação" not in _cols)
chk("a tela usa exatamente os mesmos nomes das colunas",
    "<label>Solução Editável</label>" in novo
    and novo.count("<label>Descrição da Mitigação Existente</label>") == 2
    # 1 a partir de 22/09/2026: o quadro da revisao do laudo saiu (a medida
    # escolhida vai para o cartao editado); o do cadastro em campo fica.
    and novo.count('<div class="medida-rot">Sugestão Solução</div>') == 1)
# DECISAO REVISTA em 15/09/2026 (a nota abaixo, de antes dessa data, descrevia
# a versao anterior — mantida para quem procurar o historico). Atende/Nao
# atende so entra sozinho em descMedida enquanto ninguem editar o campo a mao
# (ver sincronizarDescMedidaExistente: so reescreve se descMedida estiver
# vazio OU ainda igual ao ultimo texto automatico). No dia a dia o inspetor
# reescreve com frequencia, e ai o julgamento se perde da Descricao -- foi
# assim, numa planilha real (Descarga 100/200/300), que a IA teve que
# ADIVINHAR se "Chapa xadrez no piso." atendia ou nao, e a resposta mudava
# dependendo da leitura. As duas colunas voltam, mas so alimentam a DECISAO
# da Solucao (melhoria x correcao) -- a Mitigacao existente continua com UMA
# fonte so para o TEXTO, e ganhou uma proibicao explicita de repetir o
# julgamento ali, pra nao reabrir o problema original de redundancia.
_colunaAColunaLocal = novo.find('"COLUNA A COLUNA",')
_mitigNoPromptLocal = novo.find("RESPOSTA - Mitigação existente", _colunaAColunaLocal)
_solNoPromptLocal = novo.find("RESPOSTA - Solução", _colunaAColunaLocal)
chk("Situacao e Ressalva SAO colunas novas, mas so entram na decisao da Solucao",
    '{ h:"Situação da mitigação existente", larg:20 },' in novo
    and '{ h:"O que falta na mitigação existente", larg:34 },' in novo
    and _mitigNoPromptLocal > 0 and _solNoPromptLocal > _mitigNoPromptLocal
    and novo.find('"Situação da mitigação existente"', _solNoPromptLocal) > _solNoPromptLocal)
chk("a Mitigacao existente PROIBE explicitamente repetir o julgamento das colunas novas",
    'NÃO use \\"Situação da mitigação existente\\" nem \\"O que falta na mitigação existente\\" aqui' in novo
    and _mitigNoPromptLocal < novo.find('NÃO use \\"Situação da mitigação existente\\"') < _solNoPromptLocal)
chk("a Mitigacao existente continua com UMA fonte so para o texto (nao mudou)",
    "A FONTE É UMA SÓ: a coluna" in novo
    and "serve de conferência" in novo)
chk("a Solucao decide melhoria/correcao pela coluna, nao mais adivinhando da Descricao",
    "use essa coluna para decidir entre os três casos abaixo, nunca infira o julgamento" in novo
    and 'Situação \\"Não atende\\" ou \\"Atende em parte\\"' in novo
    and 'Situação \\"Atende\\", e ainda assim há proposta em campo' in novo
    and "para saber o que há na máquina e se aquilo atende" not in novo)
chk("a exportacao replica o default 'Atende' da propria tela quando a situacao nunca foi tocada",
    "const medExistSitK = risco ? (risco.medidaExistenteSituacao || (marcadas.length ? \"ok\" : \"\")) : \"\";" in novo)

# Um equipamento aparece em varias linhas, uma por risco, e cada risco tem so um
# pedaco da informacao. Escrever linha a linha joga o resto fora.
chk("o prompt manda varrer antes de escrever, e escrever em camadas",
    "PRIMEIRO A VARREDURA, DEPOIS OS TEXTOS" in novo
    and "TODAS as mitigações já existentes, reunida de TODOS os riscos" in novo
    and "1º Escopo do equipamento (usa a varredura)" in novo
    and "2º Descrição da tarefa (usa o Escopo que você acabou de escrever)" in novo
    and novo.index("1º Escopo do equipamento") < novo.index("7º Solução" if "8º Conferência final da linha" in novo else "6º Solução"))  # 15/12/2026: camadas de 1o a 8o
# Escopo que cite "Silo 2102" para de servir ao 2103 — e o reaproveitamento
# entre equipamentos identicos era todo o ganho do campo.
chk("o escopo filtra o codigo do nome, sem descartar o nome",
    "Filtre o nome, não o ignore" in novo
    and "sirva a QUALQUER equipamento daquela função" in novo
    and "Sem dois-pontos e sem lista" in novo)
# A protecao julgada insuficiente ESTA instalada — o escopo descreve o que o
# equipamento tem. O que fica de fora e o julgamento sobre ela.
chk("protecao insuficiente entra no escopo; o julgamento dela e que nao entra",
    "Toda proteção instalada entra no escopo, inclusive a que foi julgada insuficiente" in novo
    and "O que NÃO entra no escopo é o julgamento sobre ela" in novo
    and "Fale apenas do que EXISTE" not in novo)
# Ressalva vem de lista fechada e diz o que FALTA; sugestao e texto livre e diz
# o que FAZER. Nao sao duas versoes da mesma coisa, e nao precisam de desempate.
chk("a Solucao Editavel e o texto principal, e a abertura sai da Descricao",
    "O TEXTO PRINCIPAL é sempre a" in novo
    and "você reescreve a redação, nunca a decisão" in novo
    and "use essa coluna para decidir entre os três casos abaixo, nunca infira o julgamento" in novo
    and "prevalece a RESSALVA" not in novo)
# MUDANCA DE DIRECAO (10/09/2026): a solucao passa a fechar com o item da norma.
# So e segura porque a citacao vem PRONTA e conferida da BIBLIOTECA_MEDIDAS — o
# modelo reproduz, nunca escolhe. Laudo assinado com ART: item errado e
# responsabilidade tecnica, nao bug.
chk("a solucao cita a norma, mas so reproduzindo a citacao da biblioteca",
    "TERMINE A SOLUÇÃO COM A CITAÇÃO DELA, reproduzida exatamente como está" in novo
    and "Praticamente toda solução deve fechar com o item da norma" in novo
    and "Nunca INVENTAR citação de norma" in novo
    and "é que você passa para a tabela e para os guias" in novo  # 24/09/2026: era "é que a solução fica mesmo sem citar norma"
    and "Medida numérica tirada de norma (distância, abertura, altura) continua proibida" in novo)
# 15/09/2026 -- planilha real (Descarga 100) mostrou citacao escrita a mao
# em "Solucao Editavel" sendo apagada sempre que "Sugestao Solucao" vinha
# vazia (inspetor nao usou o checklist). A regra so citava DUAS fontes
# validas; a propria Solucao Editavel, quando ja tem citacao do inspetor,
# vira a terceira.
chk("citacao escrita a mao na propria Solucao Editavel tambem e preservada",
    'da própria \\"Solução Editável\\" quando o inspetor já escreveu a citação nela' in novo
    and "Sem nenhuma fonte, o texto não cita norma alguma" in novo)  # 23/09/2026: ganhou tabela de medidas e documento anexado como fontes
chk("a regra da Solucao (paragrafo especifico) tambem aceita citar da Solucao Editavel",
    'olhe a própria \\"Solução Editável\\": se ela já trouxer uma citação escrita à mão pelo inspetor' in novo
    and 'Só quando NENHUMA das três colunas' in novo)
chk("Grau do dano fica fora de texto, por pedido do engenheiro",
    "HRN, Probabilidade, Grau do dano e Nível de risco não entram em frase nenhuma" in novo
    and "nunca da classificação de Grau do dano" in novo)
chk("as instrucoes proibem comentar a falta dentro do texto",
    "const BASE_IA_PROMPT = [" in novo
    and "Nunca escrever que um dado falta" in novo
    and "Nao existe coluna".replace("Nao","Não") in novo
    and "Nunca inventar dado" in novo
    and "liste-a na sua resposta do chat, FORA da planilha" in novo)
# Instrucao em documento separado e instrucao que se perde.
chk("as instrucoes viajam dentro do arquivo, na primeira aba, e podem ser copiadas",
    "sheetsXml.push(baseIAAbaInstrucoesXml(sst));" in novo
    and "sheetId:i+2" in novo
    and 'onclick="App.copiarPromptPlanilhaIA()"' in novo
    and "navigator.clipboard.writeText(basePlanilhaPromptExportado())" in novo)   # 10/11/2026: com a linha PROJETO: preenchida
# O texto e editavel em Configuracoes -> IA e sincroniza com o resto da
# configuracao. Vazio cai no padrao: planilha com aba de instrucoes em branco e
# pior do que planilha com a instrucao de fabrica.
chk("o texto e editavel, sincroniza, e vazio volta ao padrao",
    "function basePlanilhaPromptAtual" in novo
    and "getIAConfig().promptPlanilha" in _corpoDe(novo, "basePlanilhaPromptAtual")
    and "|| BASE_IA_PROMPT" in _corpoDe(novo, "basePlanilhaPromptAtual")
    and 'onclick="App.restaurarPromptPlanilha()"' in novo
    and 'marcarPromptAlterado("planilha")' in novo)
# O risco real deste formato nao e a planilha nao abrir: e a IA parar no meio e
# devolver o arquivo como se estivesse inteiro.
chk("conta as linhas que voltaram sem resposta, e diz isso na tela",
    "res.semResposta++" in novo
    and "linha(s) voltaram SEM resposta nenhuma" in _corpoDe(novo, "baseIAMensagemImporte"))
chk("texto divergente para o mesmo item e contado, nao some",
    "resumo.divergentes++" in novo
    and "texto(s) diferentes para o mesmo item" in novo)
# A planilha volta reescrita por um modelo: casar so o texto exato do cabecalho
# perderia a resposta inteira, sem erro nenhum aparecer.
chk("casa o cabecalho ignorando acento, caixa e tipo de traco",
    "function baseIANormalizarCabecalho" in novo
    and "normalize(\"NFD\")" in _corpoDe(novo, "baseIANormalizarCabecalho")
    and "toLowerCase()" in _corpoDe(novo, "baseIANormalizarCabecalho"))
# Nome de aba recusado pelo Excel nao abre o arquivo — falha total, nao parcial.
chk("nome de aba dentro do que o Excel aceita, e sem repetir",
    "function baseIANomeAba" in novo
    and "slice(0, 31)" in _corpoDe(novo, "baseIANomeAba")
    and "usados.indexOf(s.toLowerCase()) >= 0" in novo)
# Equipamento sem risco cadastrado tambem precisa do escopo; deixa-lo de fora
# obrigaria a preencher a mao justamente no projeto grande.
chk("todo equipamento entra, mesmo sem tarefa ou risco",
    "if(tarefas.length === 0)" in _corpoDe(novo, "baseIAGruposParaExportar")
    and "if(riscos.length === 0)" in _corpoDe(novo, "baseIAGruposParaExportar"))
# "e coisa nova" removida em 14/09/2026 -- mesmo motivo da secao 130 acima:
# original.html regerado ja inclui esta entrega (07/09/2026).


print("=== 132. NOME DO RISCO COMO CAMPO DO LAUDO (07/09/2026) ===")
# O nome montado pelas quatro listas sai curto e as vezes nomeia a CONDICAO
# ("Protecao desparafusada") em vez do dano. Agora existe um nome PARA O LAUDO,
# revisavel e sugerivel — sem encostar no cadastro de campo.
chk("o nome tem lugar proprio no risco, com estado e duvida",
    '"nomeSug","nomeFin","nomeSt","duvNome"' in novo
    and 'if(!Array.isArray(l.nomeRefs)) l.nomeRefs = [];' in novo
    and 'if(campo==="nome")      return { k:"nome", rot:"Nome do risco", sigla:"N" };' in novo)
# REGRA ZERO: o cadastro de campo nao pode ser alterado por nada daqui. O nome
# de campo e a BASE do texto, nunca o destino dele.
chk("o nome de campo e so a base: laudoSet nunca escreve em risco.nome",
    "l.nomeSug = patch.sug" in novo
    and "item.risco.nome =" not in _corpoDe(novo, "laudoSet")
    and 'if(campo==="nome")    return (item.risco.nome===OUTRO ? item.risco.nomeOutro : item.risco.nome) || montarNomeRisco(item.risco) || "";' in novo)
# LAUDO_CAMPOS comanda o "X de 4 campos", o painel de pendencias e as colunas
# AQ-AT do Excel da Corteva: um quinto item ali mudaria contagem e planilha do
# cliente. E o mesmo motivo pelo qual "existente" ficou de fora.
_lc = novo[novo.index("const LAUDO_CAMPOS = ["):]
_lc = _lc[:_lc.index("];")]
chk("NAO entra em LAUDO_CAMPOS, mas ENTRA na lista importavel",
    'k:"nome"' not in _lc
    and _lc.count("k:\"") == 4
    and '"tarefa", "nome", "risco"' in novo)
# O nome aprovado e do LAUDO. 27/10/2026: o Excel da Corteva e o Word passaram a
# usar o mesmo nome da lista (decisao do Luiz: o nome do risco e um so em todo
# lugar). O nome de campo fica guardado no dado e segue na planilha para a IA.
chk("o laudo impresso usa o nome do laudo",
    'const nomeRisco = laudoTextoFinal(it, "nome") || "Risco";' in novo)
# A NAVEGACAO mostra o nome so depois de DECIDIDO. Uma sugestao pendente nao
# pode renomear o item: depois de uma geracao em lote tudo apareceria renomeado
# e a lista deixaria de responder "o que eu ja arrumei?".
chk("a navegacao mostra o nome decidido, e nunca a sugestao pendente",
    "function nomeRiscoNaTela" in novo
    and 'l.nomeSt === "ok" || l.nomeSt === "edit"' in _corpoDe(novo, "nomeRiscoNaTela")
    and "return laudoNomeDoRisco(r);" in _corpoDe(novo, "nomeRiscoNaTela"))
chk("cartao da lista, trilha, menu, cartao da revisao e ordem seguem esse nome",
    "${escapeHtml(nomeRiscoNaTela(r)||('Risco '+String(i+1).padStart(2,'0')))}" in novo
    and novo.count("const nomeRisco = nomeRiscoNaTela(item.risco);") == 3
    and "const nomeRisco = nomeRiscoNaTela(it.risco);" in novo
    and "ordenarLista(listaFiltrada, r=>nomeRiscoNaTela(r))" in novo)
chk("a busca continua achando pelo nome de campo",
    '(nomeRiscoNaTela(r)||"").toLowerCase().includes(q) || (r.nome||"").toLowerCase().includes(q)' in novo)
chk("o Excel da Corteva e o Word usam o mesmo nome da lista (de proposito desde 27/10/2026)",
    "const nomeRisco=nomeRiscoNaTela(item.risco);" in novo
    and "corrigirNomeRisco(nomeRiscoNaTela(risco))" in novo)
# Sem dizer o que e um nome BOM, a IA devolve a condicao como se fosse o risco.
chk("a IA e a planilha ensinam a nomear pelo dano, nao pela condicao",
    'nome_xlsx:' in novo
    and "é condição, não é nome de risco" in novo
    and '"RESPOSTA - Nome do risco",' in novo
    and "é condição, não nome de risco" in novo)
chk("a geracao em lote pede o nome na MESMA leva paralela dos outros",
    'for(const campo of ["nome","risco","existente","solucao"]){' in novo
    and 'if(laudoPrecisaGerar(it, "nome", refazer)) n++;' in novo)
# "e coisa nova" removida em 14/09/2026 -- mesmo motivo da secao 130 acima:
# original.html regerado ja inclui esta entrega (07/09/2026).

print("=== 133. BIBLIOTECA DE MEDIDAS: CONCORDANCIA E CITACOES CONFERIDAS (10/09/2026) ===")
# {alvo} chega com o proprio artigo embutido ("a correia", "o eixo"). Os
# modelos antepoem uma preposicao contraivel (em/de/a) ao marcador, e sem
# contracao 55 modelos saiam "instalada em a correia" em vez de "na correia" —
# apontado por revisao normativa externa e conferido pelo engenheiro.
chk("existe a funcao de contracao, e ela substitui nos 4 pontos que usam {alvo}",
    "function substituirAlvoNoModelo(modelo, alvoTexto){" in novo
    and novo.count("substituirAlvoNoModelo(m.") + novo.count("substituirAlvoNoModelo(m.fs, alvo)") >= 3
    and "partes.push(substituirAlvoNoModelo(m.ex, alvo));" in novo
    and "const corpo = substituirAlvoNoModelo(m.prop, medidaAlvo(r));" in novo
    and "let corpo = substituirAlvoNoModelo(m.ex, medidaAlvo(r));" in novo
    and "return substituirAlvoNoModelo(m.fs, alvo);" in novo)
chk("a contracao cobre em/de/a, e nao mexe nas preposicoes que nao contraem",
    _corpoDe(novo, "substituirAlvoNoModelo").count('CONTRACAO') >= 2
    and 'em:{ a:"na", o:"no", as:"nas", os:"nos" }' in novo
    and 'de:{ a:"da", o:"do", as:"das", os:"dos" }' in novo
    and 'a: { a:"à",  o:"ao", as:"às",  os:"aos" }' in novo)
chk("{alvo} sem preposicao contraivel na frente ainda e substituido (nao pode vazar cru)",
    'saida.split("{alvo}").join(alvoTexto)' in _corpoDe(novo, "substituirAlvoNoModelo"))

# Tres citacoes de item da NR-12 estavam erradas — conferidas palavra por
# palavra no PDF da norma (normas/) e cruzadas com revisao normativa externa.
_bib = novo[novo.index("const BIBLIOTECA_MEDIDAS = ["):novo.index("function medidaPorChave")]
chk("categoria: 12.5.5 (queda de energia) era o item errado — corrigido para 12.5.2",
    '"categoria"' in _bib and 'nr:["12.5.2","12.5.17"]' in _bib and '"12.5.5"' not in _bib.split('k:"categoria"')[1][:200])
chk("sinalizacao: 12.2.9 e regra de precedencia entre normas, nao a exigencia — corrigido para 12.12.1",
    'nr:["12.12.1"], apoio:["NR-26"' in _bib)
chk("capacitacao: 12.11.3 e sobre autorizacao para MANUTENCAO — corrigido para 12.16 (capacitacao)",
    'k:"capacitacao"' in _bib and 'nr:["12.16.1","12.16.2","12.16.8"]' in _bib)  # 10/11/2026: + 12.16.2
# 24/09/2026: o 12.11.2.1 (disponibilidade do registro de manutencao) saiu; entram 12.14.1 e 12.11.2
chk("procedimento: 12.11.3 (bloqueio de energia) trocado por 12.14.1 (procedimento de trabalho)",
    'k:"procedimento"' in _bib and 'nr:["12.14.1","12.11.2"]' in _bib)
chk("prot_fixa passa a citar tambem 12.5.4 (fixacao so removivel com ferramenta)",
    'k:"prot_fixa"' in _bib and 'nr:["12.5.4","12.5.9","12.5.11"]' in _bib)
chk("cerca deixa de citar 12.5.9 (especifico de transmissao de forca)",
    'k:"cerca"' in _bib and 'nr:["12.5.1","12.5.1.1","12.5.4","12.5.11"]' in _bib)  # 10/11/2026: + 12.5.1.1
chk("aterramento troca NBR 5410 (rege edificacoes, exclui maquina indl.) pela IEC 60204-1",
    'k:"aterramento"' in _bib and "5410" not in _bib.split('k:"aterramento"')[1][:200]
    and 'apoio:["ABNT NBR IEC 60204-1"' in _bib.split('k:"aterramento"')[1][:200])
chk("adequar_vao deixa de citar ISO 13854 (folga anti-esmagamento, tema distinto)",
    'k:"adequar_vao"' in _bib and "13854" not in _bib.split('k:"adequar_vao"')[1][:250])

# NR-10 saiu de painel/aterramento/loto A PEDIDO DO ENGENHEIRO: o foco
# normativo do projeto e a NR-12, e a energia eletrica ja e coberta pela
# IEC 60204-1. ISO 12100 (norma-mae, tipo A) entrou como apoio na maior
# parte da biblioteca, tambem a pedido.
chk("NR-10 nao aparece mais em nenhuma medida",
    '"NR-10"' not in _bib)
chk("ISO 12100 vira apoio na maioria das medidas (pelo menos 25 das 31)",
    _bib.count("ABNT NBR ISO 12100") >= 25)

# 24/09/2026: 31 -> 44 (13 medidas novas); nenhuma das 31 antigas foi removida
chk("a biblioteca tem 46 medidas: as 31 da revisao, as 13 novas de 24/09/2026, a malha e a parada de emergencia em transportador de 10/11/2026",
    _bib.count('{ k:"') == 46)

print("=== 135. FUNÇÕES CLÁSSICAS DA IA HIBERNADAS NA TELA (11/09/2026) ===")
# O fluxo virou planilha exportada -> respondida fora do app -> importada de
# volta. A tela de IA em Laudo tinha 6 secoes de conexao direta com um
# provedor que deixaram de ser o caminho principal — hibernadas (escondidas),
# nunca apagadas: ainda nao se sabe se o metodo por planilha vai substituir o
# antigo de vez, entao precisa ser reversivel de um toque.
chk("hibernado por padrao para quem ainda nao tem o campo salvo",
    "if(c.classicoHibernado===undefined) c.classicoHibernado = true;" in novo)
chk("existe o interruptor, e ele sincroniza entre aparelhos (marcarIAAlterada)",
    "toggleIAClassicoHibernado(){ const c=getIAConfig(); c.classicoHibernado=!c.classicoHibernado; marcarIAAlterada(); render(); }," in novo)
_tela = _corpoDe(novo, "screenSimplesConfigIA")
chk("'classico' e a negacao direta do campo salvo, sem constante nem gambiarra",
    "const classico = !cfg.classicoHibernado;" in _tela)
_ifClassico = _tela.index("${classico ? `")
_antes, _depois = _tela[:_ifClassico], _tela[_ifClassico:]
# As secoes do metodo por planilha (e a de plaqueta, que nao e assunto de
# IA-de-texto) ficam sempre visiveis, hibernado ou nao.
chk("planilha, instrucoes da planilha e plaqueta ficam FORA do condicional",
    all(m in _antes for m in
        ["Textos do laudo pela planilha", "Instruções da planilha",
         "Dados de plaqueta", "Funções clássicas da IA"]))  # 03/12/2026: titulos novos das sub-abas
# As seis secoes classicas continuam no CODIGO (nada apagado) mas so dentro
# do condicional — e nao vazam para fora dele.
_secoes_classicas = ['<div class="section-title">Conexão</div>', "Testar conexão",
    "Alternar sozinho quando o limite for atingido",
    '<div class="section-title">Textos gerados fora do app</div>',
    "Aprender com os laudos já aprovados",
    '<div class="section-title">Instruções para a IA (prompt por campo)</div>',
    "Remover chave e desativar IA", "Base de Normas (PDF)"]
chk("as 6 secoes classicas continuam no codigo, dentro do condicional",
    all(m in _depois for m in _secoes_classicas))
chk("as 6 secoes classicas NAO vazam para fora do condicional",
    not any(m in _antes for m in _secoes_classicas))
chk("nenhum metodo do App foi removido ao hibernar a tela",
    all(m in novo for m in ["testarIA(){", "onIAApiKeyInput(v){", "onIAConfigPromptInput(tipo, v){",
        "removerChaveIA(", "restaurarPromptsIAPadrao(){", "toggleIAReferencias(){", "onUploadNormaPDF("]))

print("=== 136. REAVALIAR ITENS JA APLICADOS NA PLANILHA/.JSON (12/09/2026) ===")
# Pedido do engenheiro: comparar a resposta nova da IA com o que ja esta
# aplicado no laudo, mesmo em campo ja decidido. Desligado por padrao — e
# uma mudanca de comportamento explicita, nao algo que passa a valer sozinho.
chk("desligado por padrao, e o interruptor sincroniza como o resto da config",
    "if(c.iaReavaliarAplicados===undefined) c.iaReavaliarAplicados = false;" in novo
    and "toggleIAReavaliarAplicados(){ const c=getIAConfig(); c.iaReavaliarAplicados=!c.iaReavaliarAplicados; marcarIAAlterada(); render(); }," in novo)
_imp = _corpoDe(novo, "importarTextosLaudo")
chk("o interruptor e lido dentro da propria importacao, vale para .json e planilha",
    'const reavaliar = !!getIAConfig().iaReavaliarAplicados;' in _imp)
chk("ligado, aceita sobrescrever sugestao/aplicado/editado — mas continua sem tocar em recusado",
    'if(g.st === "no"){ res.pulados++; return; }' in _imp
    and 'if(jaTinhaAlgo && !reavaliar){ res.pulados++; return; }' in _imp)
# Contador proprio: a mensagem de resultado precisa distinguir "texto novo"
# de "sugestao nova por cima de algo que ja existia" — sao situacoes bem
# diferentes para quem esta lendo o resultado do import.
chk("reavaliados conta separado de aplicados, nos dois formatos de resultado",
    "aplicados:0, reavaliados:0," in novo
    and "sugestão(ões) nova(s) para item(ns) já aplicado(s)" in novo)
# A exportacao (planilha) precisa avisar a IA de que, desta vez, ela DEVE
# responder celula ja marcada como decidida — senao ela segue a instrucao
# padrao ("nao precisa responder, o app descarta") e ligar o interruptor no
# app nao teria efeito nenhum na pratica.
chk("a planilha exportada avisa a IA quando o modo reavaliacao esta ligado",
    "MODO REAVALIAÇÃO ATIVADO NESTA EXPORTAÇÃO" in novo
    and "return getIAConfig().iaReavaliarAplicados ? (comTabela + \"\\n\\n\" + BASE_IA_NOTA_REAVALIACAO) : comTabela;" in novo)  # 23/09/2026: a tabela de medidas entra antes da nota
chk("o toggle existe na tela, e o texto muda conforme o estado",
    'onchange="App.toggleIAReavaliarAplicados()"' in novo
    and "Permitir que a IA reavalie itens já aplicados" in novo)

print("=== 137. RESPOSTAS DA PLANILHA MAIS RICAS: SO NOME DO RISCO TEM LIMITE (12/09/2026) ===")
# Pedido do engenheiro apos conferir a planilha Paletizacao: a IA externa
# estava devolvendo respostas mais pobres que o dado de campo em Descricao
# do risco e Solucao, cortando ate citacao de norma ja conferida. Nenhuma
# dessas duas causas era um limite tecnico do app (so "Ano de fabricacao"
# tem maxlength no codigo) — era o proprio texto do prompt.
chk("Escopo e Tarefa nao tem mais teto fixo de linhas",
    '"3 a 5 linhas.",' not in novo
    and '"2 a 4 linhas.",' not in novo
    and novo.count("Sem limite de linhas fixo: use o espaço que o conteúdo pedir") == 2)
_colunaAColuna = novo.find('"COLUNA A COLUNA",')
chk("fica explicito que so Nome do risco tem limite, logo no topo de COLUNA A COLUNA",
    _colunaAColuna > 0
    and novo.find("Só o Nome do risco tem limite de tamanho") > _colunaAColuna
    and novo.find("Só o Nome do risco tem limite de tamanho") < novo.find("RESPOSTA - Escopo do equipamento", _colunaAColuna))
_descRiscoNoPrompt = novo.find("RESPOSTA - Descrição do risco", _colunaAColuna)
_mitigNoPrompt = novo.find("RESPOSTA - Mitigação existente", _colunaAColuna)
chk("Descricao do risco precisa aproveitar os 4 campos estruturados, nao só citá-los como fonte",
    "esse detalhe entra na frase" in novo
    and "nunca mais pobre que a Descrição de campo sozinha" in novo
    and _descRiscoNoPrompt > 0 and _mitigNoPrompt > 0
    and novo.find("esse detalhe entra na frase") > _descRiscoNoPrompt
    and novo.find("esse detalhe entra na frase") < _mitigNoPrompt)
chk("Solucao nao pode mais cortar citacao ABNT/ISO e ficar so com a da NR-12",
    "a Solução termina com TODAS elas, na mesma ordem, palavra por palavra" in novo
    and "é o mesmo erro que inventar uma citação" in novo)
chk("a regra continua vindo DEPOIS do exemplo com citacao completa, pra nao contradizer",
    novo.find("ABNT NBR ISO 14120.\\\". Use essa frase") < novo.find("a Solução termina com TODAS elas"))
# "e coisa nova" removida em 14/09/2026 -- mesmo motivo da secao 130 acima:
# original.html regerado ja inclui esta entrega (12/09/2026 13:12).


print("\n=== 138. MODULO CHECKLIST: ISOLAMENTO DE PROJETOS/PROJETOSSIMPLES (12/09/2026) ===")
# Regra do projeto: o modulo Checklist (STATE.checklists) so pode ESCREVER no
# proprio namespace. Pode LER Completo/Simplificado (ex.: vincular execucao a
# uma maquina ja cadastrada), mas nunca escrever/apagar/alterar nada das duas
# arvores, nem direto nem por engano numa rotina generica.
# Isto NAO e uma checagem de string: estrutura_checklist_isolamento.js extrai
# as funcoes REAIS do Checklist deste mesmo arquivo (novo), monta um STATE de
# teste com Completo e Simplificado ja preenchidos (com foto), executa uma
# sequencia real de operacoes (criar modelo, editar secoes/itens, iniciar
# execucao vinculada a uma maquina do Completo, marcar conformidade,
# observacao, foto, tags, marcar/desmarcar secao N/A, navegar entre secoes,
# finalizar, reabrir, excluir execucao e modelo) e compara byte a byte o JSON
# de STATE.projetos e STATE.projetosSimples antes e depois. Confirmado que o
# ensaio pega mutacao de verdade: rodado manualmente com uma linha sabotada
# (STATE.projetos[0].empresa = "MUTOU!") e o processo saiu com erro, mostrando
# o antes/depois divergente -- sem isso nao haveria prova de que o ensaio
# testa algo (mesmo padrao dos ENSAIOs de banco.js).
import subprocess as _subprocess
_script_isolamento = os.path.join(os.path.dirname(os.path.abspath(caminho_novo)) or ".",
                                   "estrutura_checklist_isolamento.js")
if not os.path.isfile(_script_isolamento):
    # o script pode nao estar do lado do arquivo comparado (ex.: caminho_novo
    # aponta para uma copia solta) -- cai para a pasta deste proprio estrutura.py
    _script_isolamento = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                                       "estrutura_checklist_isolamento.js")
_r = _subprocess.run(["node", _script_isolamento, caminho_novo], capture_output=True, text=True)
chk("STATE.projetos e STATE.projetosSimples saem byte a byte identicos apos operar o Checklist",
    _r.returncode == 0,
    (_r.stdout.strip() + "\n" + _r.stderr.strip()).strip()[:600])

print("\n=== 139. 'CORPO INTEIRO' NAO E FORCADO EM QUEDA/ATROPELAMENTO (14/09/2026) ===")
# Pedido do engenheiro apos conferir a planilha Paletizacao: "Queda do corpo
# na plataforma" e "com lesao no corpo inteiro" soam redundantes -- numa
# queda a pessoa inteira e afetada por natureza, entao "parte do corpo" =
# "Corpo inteiro" nao precisa virar texto. A ressalva so vale para esse caso;
# lesao localizada (maos, dedos, cabeca) continua sendo citada normalmente.
_nomeNoPrompt = novo.find("RESPOSTA - Nome do risco", _colunaAColuna)
chk("a ressalva existe no Nome do risco, depois da regra de nao inventar parte do corpo",
    _nomeNoPrompt > 0
    and "não force isso no nome" in novo
    and novo.find("Não invente componente nem parte do corpo", _nomeNoPrompt) > 0
    and novo.find("não force isso no nome") > novo.find("Não invente componente nem parte do corpo", _nomeNoPrompt)
    and novo.find("não force isso no nome") < _descRiscoNoPrompt)
chk("a mesma ressalva existe na Descricao do risco, depois da regra dos 4 campos estruturados",
    "Mesma ressalva vale aqui" in novo
    and novo.find("Mesma ressalva vale aqui") > novo.find("esse detalhe entra na frase")
    and novo.find("Mesma ressalva vale aqui") < novo.find("Exemplo. Campo:", _descRiscoNoPrompt))
chk("a ressalva nomeia os eventos de corpo inteiro por natureza, sem proibir parte do corpo em geral",
    "queda, atropelamento, esmagamento por veículo" in novo
    and novo.count("queda, atropelamento, esmagamento por veículo") == 2
    and "Cite a parte do corpo quando ela for uma lesão localizada" in novo)
# Checagem "e coisa nova" removida em 17/09/2026: original.html foi regerado a
# partir de um commit que ja inclui esta entrega (14/09/2026), entao provar
# que "nao existia antes" ficaria sempre falso dali pra frente -- mesmo padrao
# das remocoes anteriores (secoes 130 etc.) acima.

print("\n=== 140. CODIGO DE TAG COLADO AO NOME TAMBEM E FILTRADO NO ESCOPO (14/09/2026) ===")
# Pedido do engenheiro apos conferir a planilha Descarga 300/200: uma IA
# externa manteve "(3-CV-1304)" dentro do Escopo de "Esteira entre Descarga e
# Despalha 3-CV-1304" -- a regra ja proibia TAG no escopo, mas so dava exemplo
# de TAG separada do nome por espaco ("Correia CNV-002"), nao colada ao final
# de um nome descritivo longo. O exemplo novo cobre esse formato.
_escopoNoPrompt = novo.find("RESPOSTA - Escopo do equipamento", _colunaAColuna)
chk("o exemplo novo cobre TAG colada ao nome, logo depois da regra geral de TAG",
    "3-CV-1304" in novo
    and novo.find("O filtro vale mesmo quando o código vem colado ao nome") > novo.find("descarte \\\"CNV-002\\\"")
    and _escopoNoPrompt < novo.find("O filtro vale mesmo quando o código vem colado ao nome") < novo.find("RESPOSTA - Descrição da tarefa", _colunaAColuna))
chk("o exemplo mostra o erro por extenso -- parenteses logo apos o nome -- nao so a regra abstrata",
    "repetir o código entre parênteses no começo do texto é o mesmo erro de citar a TAG" in novo)
# Checagem "e coisa nova" removida em 17/09/2026: original.html foi regerado a
# partir de um commit que ja inclui esta entrega (14/09/2026) -- mesmo motivo
# da secao 139 acima.

print("\n=== 141. DIMENSAO DE ABERTURA JA ESCRITA EM CAMPO E PRESERVADA + CONFIRMACAO ANTES DE REAVALIAR (15/09/2026) ===")
# Pedido do engenheiro apos conferir planilha real: a regra de "nao invente
# dimensao de abertura" estava cortando um numero que o inspetor MESMO
# escreveu ("abertura maxima de 4 mm", "menor que 20mm"). A proibicao valia
# so para dimensao FALTANTE, nunca deveria valer para dimensao que a linha
# ja traz.
chk("a dimensao de abertura so e proibida quando falta na linha, nunca quando o inspetor ja escreveu",
    'Se a \\"Solução Editável\\" JÁ TRAZ essa dimensão' in novo
    and "reproduza o valor exatamente como o inspetor escreveu" in novo
    and "A proibição de inventar vale só quando a linha NÃO traz dimensão nenhuma" in novo)

# Segundo pedido, mais importante: nunca tirar campo de Aplicado/Editado sem
# avisar e esperar aprovacao -- REGRA ZERO do projeto aplicada aqui. A
# simulacao roda ANTES de qualquer escrita real (mesmo pacote/arquivo, dois
# passes), e so pergunta quando ha de verdade algo a reavaliar.
chk("importarTextosLaudo tem modo simulacao que conta sem gravar",
    "const simular = !!(opts && opts.simular);" in novo
    and 'if(!simular){ laudoSet(item, campo, { sug: texto, st: "pend"' in novo  # 11/11/2026: + carimbo da importacao
    and "if(!simular && (res.aplicados > 0 || res.reavaliados > 0)) marcarAlterado();" in novo)
chk("existe o modal de confirmacao, e ele so aparece quando ha reavaliados de verdade",
    "function confirmarReavaliacaoAntesDeImportar(qtd, aoConfirmar, aoCancelar){" in novo
    and "voltar a ficar pendente" in novo
    and "confirmarReavaliacaoImporte(){" in novo
    and "cancelarReavaliacaoImporte(){" in novo)
chk("a planilha (.xlsx) simula antes, e so grava de verdade apos confirmar (ou direto, se nao ha reavaliados)",
    "importarPlanilhaRespostasIA(file, { simular:true })" in novo
    and "if(!preview.erro && preview.reavaliados > 0){" in novo
    and "confirmarReavaliacaoAntesDeImportar(preview.reavaliados," in novo
    and novo.count("importarPlanilhaIADeVerdade(file)") >= 2)
chk("o .json segue a mesma regra, com o mesmo pacote ja parseado (sem ler o arquivo duas vezes)",
    "importarTextosLaudo(pacote, { simular:true })" in novo
    and "if(preview && preview.reavaliados > 0){" in novo
    and novo.count("importarTextosLaudoDeVerdade(pacote)") >= 2)
chk("cancelar a reavaliacao avisa e nao grava nada (fica so no toast)",
    'toast("Importação cancelada"); render(); });' in novo
    and novo.count('toast("Importação cancelada"); render(); });') == 2)
# Checagem "e coisa nova" removida em 17/09/2026: original.html foi regerado a
# partir de um commit que ja inclui esta entrega (15/09/2026) -- mesmo motivo
# da secao 139 acima.

print("\n=== 142. NOME/DESCRICAO EVITAM \"MEMBROS\" GENERICO; TAREFA NAO CITA FREQUENCIA (17/09/2026) ===")
# Pedido do engenheiro conferindo o laudo: "membros" saia demais no lugar de
# dedo/mao/braco/pe especifico, e a frequencia da tarefa nao devia mais
# aparecer no texto (ja tem campo proprio no laudo).
_nomeNoPrompt2 = novo.find("RESPOSTA - Nome do risco", _colunaAColuna)
_descRiscoNoPrompt2 = novo.find("RESPOSTA - Descrição do risco", _colunaAColuna)
_mitigNoPrompt2 = novo.find("RESPOSTA - Mitigação existente", _colunaAColuna)
chk("Nome do risco evita 'membros' generico, preferindo Risco: parte do corpo ou a Descricao",
    'Evite a palavra genérica \\"membros\\"/\\"membro\\": é vaga demais para um laudo' in novo
    and _nomeNoPrompt2 < novo.find('Evite a palavra genérica \\"membros\\"') < _descRiscoNoPrompt2)
chk("Descricao do risco tem a mesma regra contra 'membros' generico",
    'Mesma regra do Nome do risco vale aqui: \\"membros\\"/\\"membro\\" é vago demais' in novo
    and _descRiscoNoPrompt2 < novo.find('Mesma regra do Nome do risco vale aqui') < _mitigNoPrompt2)
chk("a Tarefa NAO cita mais a frequencia no texto (so a quantidade de pessoas era proibida antes)",
    "Não cite a frequência da tarefa (\\\"Frequência da tarefa\\\") nem a quantidade de pessoas no texto" in novo
    and "Cite a frequência ao final quando a coluna" not in novo)
# "e coisa nova" removida em 22/09/2026: original.html regerado a partir de um
# commit que ja inclui esta entrega (17/09/2026) -- mesmo motivo da secao 139.

print("\n=== 143. COMPUTADOR SO VARRE A NUVEM QUANDO HA O QUE SUBIR (22/09/2026) ===")
# Reportado no escritorio: navegador pesado ate travar com o app aberto. A causa
# medida no codigo: cada passada de envio varre a arvore inteira do projeto e
# regrava o STATE inteiro no banco -- e isso rodava a cada 20s o dia todo, mesmo
# sem nada para enviar, e de novo a cada edicao. So o COMPUTADOR mudou; campo
# (celular/tablet, iPad incluido) fica exatamente como era. Prova em t125.
_tique = _corpoDe(novo, "envioContinuoTique")
chk("o detector de computador existe, e iPad em modo desktop NAO conta como computador",
    "function ehComputadorDeMesa(){" in novo
    and "if(/Android|iPhone|iPad|iPod/i.test(ua)) return false;" in novo
    and "if(/Macintosh/i.test(ua) && Number(nav.maxTouchPoints) > 1) return false;" in novo)
chk("no computador o tique de 20s so passa com edicao pendente ou fila andando",
    "if(noComputador && (__uploadAutoRodando || (!envioDesktopTemEdicaoPendente() && !__envioUltimoAndou))) return;" in _tique)
chk("a edicao so e dada por enviada quando a passada TERMINOU (carimbo mudou)",
    "if(STATE.ultimaSincronizacaoOneDriveEm !== passadaAntes && geracaoAntes > __edicaoGeracaoEnviada && __esperandoEdicao.size === 0) __edicaoGeracaoEnviada = geracaoAntes;" in _tique)
chk("cada edicao conta como pendencia",
    "__edicaoGeracao++;" in _corpoDe(novo, "marcarAlterado"))
chk("o salvamento LOCAL de cada edicao nao mudou; so a subida imediata saiu, e so no computador",
    "const ok = await dbSet(STATE);" in _corpoDe(novo, "persistir")
    and "if(!ehComputadorDeMesa()) sincronizarIncrementalOneDrive();" in _corpoDe(novo, "persistir"))
chk("ao sair da aba, o computador sobe na hora o que estiver pendente",
    "if(ehComputadorDeMesa() && envioDesktopTemEdicaoPendente()) sincronizarIncrementalOneDrive();" in _corpoDe(novo, "flushTudoAntesDeSair"))
chk("o ciclo de 2 minutos continua SEM condicao -- e a rede de seguranca",
    'if(document.visibilityState==="visible"){ tentarSalvarSePendente(); sincronizarIncrementalNaPasta(); sincronizarIncrementalOneDrive(); sincronizarDownloadOneDrive();' in novo)
# "e coisa nova" removida em 22/09/2026: original.html regerado a partir do
# commit que ja inclui esta entrega (fc2a183) -- mesmo motivo da secao 139.

print("\n=== 144. REVISAO DE TEXTOS EM CARTOES (22/09/2026) ===")
# Pedido do engenheiro: cartoes lado a lado (campo | IA | editado), o verde e
# o que vai para o laudo, sem o quadro "Vai para o laudo" repetido, sem o
# botao Gerar e sem "Pedir um ajuste a IA"; o editado so aparece pelo lapis,
# pela biblioteca de medidas ou quando ja e o texto em vigor. Prova em t147.
_bc = _corpoDe(novo, "laudoBlocoCampo")
chk("os cartoes existem e o verde vem de laudoFonteSelecionada",
    "function laudoFonteSelecionada(item, campo){" in novo
    and 'const fonte = editando ? "edit" : laudoFonteSelecionada(item, campo);' in _bc
    and '<div class="laudo-opcoes">' in _bc)
chk("o quadro 'Vai para o laudo' repetido saiu da revisao",
    "Vai para o laudo" not in _bc)
chk("o botao Gerar saiu do cabecalho da revisao",
    "App.laudoGerarLinha(" not in _corpoDe(novo, "screenSimplesLaudoItem"))
chk("clicar num cartao so escolhe (aguardando), quem decide e o Aplicar",
    'const patch = { fin:texto, st:"pend" };' in novo)
# 23/09/2026: a confirmacao saiu a pedido do engenheiro -- trocar de cartao
# nao descarta mais o texto editado (fica guardado em "ed", secao 146).
chk("trocar de cartao guarda o texto editado em vez de perguntar",
    "Trocar mesmo assim?" not in novo
    and 'if(laudoFonteSelecionada(item, campo)==="edit") patch.ed = String(laudoGet(item, campo).fin||"").trim();' in novo)
chk("Aplicar N do cabecalho nunca aplica por cima do que ja foi decidido",
    'if(g.st==="ok" || g.st==="edit" || g.st==="no") return false;' in _corpoDe(novo, "laudoCamposAguardandoDaLinha")
    and "const campos = laudoCamposAguardandoDaLinha(item);" in novo)
# "e coisa nova" removida em 23/09/2026: original.html regerado a partir do
# commit que ja inclui esta entrega (35550a6) -- mesmo motivo da secao 139.

print("\n=== 145. REVISAO DO LAUDO COM MENOS ROLAGEM (23/09/2026) ===")
# Mitigacao existente com checklist recolhido, Escopo sem repetir nome e
# descricao, plaqueta recolhida quando ja tem dado, "Proximo pendente" e
# atalhos de teclado. Prova em t162.
chk("checklist da mitigacao existente comeca fechado e fecha ao trocar de linha",
    "let __laudoChecklistExistenteAberto = false;" in novo
    and novo.count("__laudoChecklistExistenteAberto = false;") == 3)
chk("o resumo do que existe nao repete a descricao (ela ja esta no cartao de campo)",
    "${desc && !compacto? `<div" in novo
    and "laudoBlocoExistenteHtml(item, true)" in _corpoDe(novo, "laudoBlocoCampo"))
chk("escopo compacto so mostra nome/descricao quando faltam",
    "laudoBlocoIdentificacaoEquipamento(item, true)" in novo
    and '${compacto && String(m.nome||"").trim() ? "" : linha("Nome:", m.nome||"")}' in novo)
chk("plaqueta recolhida so quando ja tem foto ou dado; o estado vive so em memoria",
    "const temAlgo = !!foto || preenchidos > 0;" in novo
    and "let __laudoPlaquetaAberta = {};" in novo
    and "STATE.ui.laudoPlaquetaAberta" not in novo)
chk("proximo pendente usa a mesma regra das linhas prontas",
    "return r.ok + r.no < r.total;" in _corpoDe(novo, "laudoLinhaPendente")
    and "App.laudoProximoPendente()" in _corpoDe(novo, "screenSimplesLaudoItem"))
chk("atalhos nunca agem com janela aberta, fora da tela ou enquanto se digita",
    'if(!STATE || !STATE.ui || STATE.ui.screen !== "simples-laudo-item") return;' in novo
    and 'if(document.getElementById("overlayInner") || document.getElementById("laudoViewer")) return;' in novo
    and "if(digitando || e.ctrlKey || e.metaKey || e.altKey) return;" in novo)
# "e coisa nova" removida em 23/09/2026: original.html regerado a partir do
# commit que ja inclui esta entrega (ffab4d5) -- mesmo motivo da secao 139.

print("\n=== 146. EDITADO FICA NA TELA E APLICAR EM LOTE COM CONFIRMACAO (23/09/2026) ===")
# Pedido do engenheiro: depois de editar, os 3 cartoes ficam (escolher a IA
# nao apaga o editado); o Aplicar da linha ganha tres modos (cartoes verdes,
# IA, campo); a lista ganha "Aplicar sugestoes da IA nos pendentes" da area.
# Tudo com confirmacao e so em campo pendente. Prova em t147.
chk("o texto editado tem campo proprio nos 6 campos do laudo",
    all(("if(patch.ed!==undefined) l.%sEd = patch.ed;" % b) in novo for b in ["escopo","tarefa","nome","risco","existente","solucao"])
    and all(("ed:l.%sEd||\"\"" % b) in novo for b in ["escopo","tarefa","nome","risco","existente","solucao"]))
chk("salvar a edicao grava tambem o texto editado a parte",
    'laudoSet(item, campo, { fin: el.value.trim(), st:"edit", ed: el.value.trim() });' in novo)
chk("os modos de aplicar nunca tocam campo decidido",
    'if(st==="ok" || st==="edit" || st==="no") return false;' in _corpoDe(novo, "laudoCamposPendentesModo"))
chk("aplicar em lote sempre passa por confirmacao",
    novo.count("laudoAbrirConfirmacao(") == 3 + (1 if "laudoAplicarEProximo(rid){" in novo else 0)  # 27/12/2026: +1 de proposito -- "Aplicar e ir para o proximo" tambem confirma
    and 'App.laudoAplicarLinhaModo(rid, "sel"); }' in novo)
chk("aplicar na area deixa de fora projeto arquivado",
    ".filter(it=> !projetoArquivado((it.proj||{}).id));" in novo)
# "e coisa nova" removida em 23/09/2026: original.html regerado a partir do
# commit que ja inclui esta entrega (bff90e0) -- mesmo motivo da secao 139.

print("\n=== 147. LENTIDAO DO COMPUTADOR: PASTA LOCAL, PONTOS E MINIATURAS (23/09/2026) ===")
# Medido no Chrome com os dados reais: cada abertura do app regravava os 1.896
# arquivos da pasta de Backup (dentro do OneDrive), ~1 por segundo, e passadas
# se empilhavam (edicao, volta para a aba, ciclo de 2 min). 1.827 arquivos
# regravados so em 23/09. Tambem: o ciclo de 2 min relia a lista inteira de
# pontos de restauracao (~0,4 s de tela travada) e cada quadrinho de 64 px
# recebia a foto inteira (~316 MB de imagem numa lista de 30). Prova em t163.
_pasta = _corpoDe(novo, "sincronizarIncrementalNaPasta")
chk("pasta local: uma passada por vez, pedido no meio vira UMA repeticao",
    "if(__pastaSyncRodando){ __pastaSyncDeNovo = true; return; }" in _pasta
    and "}while(__pastaSyncDeNovo);" in _pasta
    and "__pastaSyncRodando = false;" in _pasta)
chk("pasta local: o que ja foi gravado fica guardado no banco, fora do STATE",
    'const DB_KEY_ASSINATURAS_PASTA = "assinaturasPastaLocal";' in novo
    and "STATE.assinaturasPasta" not in novo
    and "await assinaturasPastaCarregarSeNecessario();" in _corpoDe(novo, "__sincronizarPastaUmaPassada"))
chk("pasta local: sem nada guardado, confere a pasta SO LENDO, e so conta arquivo identico",
    "(await arq.text()) === JSON.stringify(it.dados, null, 0)" in _corpoDe(novo, "assinaturasPastaSemearDoDisco")
    and "createWritable" not in _corpoDe(novo, "assinaturasPastaSemearDoDisco")
    and "create:true" not in _corpoDe(novo, "assinaturasPastaSemearDoDisco"))
chk("pasta local: so herda o que foi gravado na MESMA pasta",
    "if(!g || g.pasta !== STATE.pastaConfigNome) return;" in _corpoDe(novo, "assinaturasPastaCarregarSeNecessario"))
chk("pasta local: projeto arquivado nao tem arquivos apagados",
    "!protegidos.has(id)" in _corpoDe(novo, "sincronizarModuloNaPasta"))
def _ate_promover(c):
    for _m in ["  /* 11/12/2026 — CASO REAL", "  if(typeof fileHandleTemp.move"]:
        if _m in c: return c[:c.index(_m)]
    return c
# 11/12/2026: so a troca de nome do temporario mudou (move recusado pelo OneDrive);
# o conteudo gravado e tudo o que vem antes continuam byte a byte.
chk("pasta local: o conteudo gravado de cada item nao mudou",
    "const conteudo = JSON.stringify(item.dados, null, 0);" in _corpoDe(novo, "gravarItemNaPasta")
    and _ate_promover(_corpoDe(novo, "gravarItemNaPasta")) == _ate_promover(_corpoDe(orig, "gravarItemNaPasta"))
    and "await writableFinal.write(conteudo);" in _corpoDe(novo, "gravarItemNaPasta"))
chk("pontos de restauracao: o ciclo de 2 min so le a lista quando precisa",
    "if(__pontosMeta && __pontosMeta.n <= limite) return;" in _corpoDe(novo, "podarPontosDeRestauracaoAgora")
    and "(Date.now() - __pontosMeta.maisRecente) < INTERVALO_MIN_ENTRE_PONTOS_MS) return false;" in _corpoDe(novo, "criarPontoDeRestauracaoSeNecessario"))
chk("pontos de restauracao: o que eles guardam nao mudou",
    "const novo = { ts: Date.now(), motivo, resumo: resumoContagemEstado(STATE), dados: dadosEnxutos };" in novo)
chk("miniaturas: so em quadros marcados, nunca no modulo de impressao",
    novo.count("<img data-mini ") == 16  # 29/12/2026: +1, tira de fotos da tela grande da plaqueta; 28/12/2026: +1, foto da plaqueta na conferencia da leitura; 24/12/2026: +1, lista do que voltou depois de excluido; 23/12/2026: +2, foto da linha e tira de fotos da validação da revisão (Linhas de vida); 11/12/2026: +1, miniaturas do Aplicar em varios; 03/12/2026 (2): +1, faixa de miniaturas do visualizador do laudo; 03/12/2026: +1, grade de fotos do equipamento no cadastro do risco
    and "data-mini" not in novo[novo.find("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO"):novo.find("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO")])
chk("miniaturas: vivem so na memoria da aba (nada no banco nem na nuvem)",
    "const __miniCache = new Map();" in novo
    and "FOTO_KEY_PREFIXO + " not in _corpoDe(novo, "__miniGerarAgora"))
chk("miniaturas: tocar abre a foto real",
    "if(el && el.dataset && el.dataset.fotoref){ App.verFoto(el.dataset.fotoref); return; }" in novo)
# "e coisa nova" removida em 23/09/2026: original.html regerado a partir do
# commit que ja inclui esta entrega (3e5e46c) -- mesmo motivo da secao 139.

print("\n=== 148. PAINEL DE PENDENCIAS SOMA OS 6 CAMPOS, E 'EDITADOS' NO MENU (23/09/2026) ===")
# Relatado em campo: o topo da Revisao dizia "8 a decidir" mas o botao
# "Aplicar sugestoes da IA nos pendentes" contava 14 -- laudoResumoItem so
# somava os 4 campos de LAUDO_CAMPOS (escopo/tarefa/risco/solucao); Nome do
# risco e Mitigacao Existente pendentes nao contavam no resumo, so no cartao
# da tela. Tambem: o menu "Aplicar nesta linha" ganhou o modo Editados
# (separado de "cartoes verdes", que aplica o que esta selecionado agora,
# nao necessariamente o texto editado). Prova em t164 e no fim do t147.
_ri = _corpoDe(novo, "laudoResumoItem")
chk("laudoResumoItem soma os 6 campos importaveis, nao mais so os 4 oficiais",
    "LAUDO_CAMPOS_IMPORTAVEIS.forEach(c=>{" in _ri
    and "LAUDO_CAMPOS.forEach(c=>{" not in _ri)
chk("'existente' so entra na conta quando ja tem algo — senao nunca fecharia Pronta",
    'if(c==="existente" && !(g.sug || g.fin || g.st)) return;' in _ri)
chk("LAUDO_CAMPOS continua com 4 (sigla, Excel, progresso de geracao) — nao virou 6",
    "LAUDO_CAMPOS.length" not in _ri)
chk("o menu Aplicar ganhou o 4o modo, Editados",
    '"Aplicar os textos editados"' in novo
    and '${op("sel")}${op("ia")}${op("campo")}${op("edit")}' in novo)

print("\n=== 149. SELOS N/M NOS CARTOES E MENU DO APLICAR MAIS VISIVEL (23/09/2026) ===")
# Relatado em campo, junto com a secao 148: os selos do cartao da lista e do
# topo do item so mostravam E/T/R/S (os 4 de LAUDO_CAMPOS) -- Nome do risco
# e Mitigacao Existente pendentes nao apareciam ali. E o botao "Aplicar N"
# do topo, que ja abre o menu com 4 modos, parecia um botao de acao unica
# (foi reportado como "esses botoes nao existem aqui"). Prova em t164.
_ordem_selos = ["escopo","tarefa","nome","risco","existente","solucao"]
_sigla_de = dict(zip(_ordem_selos, ["E","T","N","R","M","S"]))
chk("os 6 selos entram, sem alterar LAUDO_CAMPOS",
    all(('laudoSiglaChip(it,"%s","%s")' % (c, _sigla_de[c])) in novo for c in _ordem_selos)
    and all(('laudoSiglaChip(item,"%s","%s")' % (c, _sigla_de[c])) in novo for c in _ordem_selos)
    and "LAUDO_CAMPOS.length" not in _corpoDe(novo, "laudoResumoItem"))
chk("o botao Aplicar do topo mostra uma setinha, marcando que abre um menu",
    'Aplicar ${aguardando} <span class="laudo-btn-seta">${ic(\'chev\')}</span></button>' in novo)

print("\n=== 150. ORDEM DOS SELOS BATE COM A ORDEM DOS CARTOES (23/09/2026, mesmo dia) ===")
# Corrigido no mesmo dia da secao 149: os selos tinham saido na ordem
# E T R S N M (LAUDO_CAMPOS primeiro, N/M colados no fim), mas os CARTOES da
# tela de revisao ficam na ordem Escopo, Tarefa, Nome, Risco, Existente,
# Solucao -- pergunta direta do engenheiro. Prova em t164.
_linha_selos = novo[novo.find('<div class="laudo-topo-siglas">'):novo.find("</div>", novo.find('<div class="laudo-topo-siglas">'))]
_posicoes = [_linha_selos.find('laudoSiglaChip(item,"%s"' % c) for c in _ordem_selos]
chk("os 6 selos do topo do item seguem a mesma ordem dos cartoes (E T N R M S)",
    all(p >= 0 for p in _posicoes)
    and all(_posicoes[i] > _posicoes[i-1] for i in range(1, len(_posicoes))))

print("\n=== 151. IMPORTAR PLAQUETA GANHA TIPO DE EQUIPAMENTO (23/09/2026) ===")
# Pedido do engenheiro: ler a plaqueta por foto (fora do app, com IA de visao)
# e importar de volta so preenchia os 6 campos originais -- a plaqueta as
# vezes tambem identifica o TIPO do equipamento, e esse campo ficava de fora.
# Mesma regra de sempre: so preenche vazio, nunca sobrescreve. Prova em t115.
chk("tipoEquip e tipoEquipOutro entraram na lista importavel",
    'const PLAQUETA_CAMPOS_IMPORTAVEIS = ["modelo", "marca", "numeroSerie", "anoFabricacao", "capacidade", "tensao", "tipoEquip", "tipoEquipOutro"];' in novo)
chk("nao criou um caminho novo -- e o mesmo loop generico de sempre que ja tinha a trava",
    novo.count("if(valor && !jaTemValor){ m[campo] = valor; res.camposAplicados++; mudouEsta = true; }") == 1)
chk("o texto de ajuda da tela passou a citar o tipo de equipamento",
    "Modelo, marca, nº de série, ano de fabricação, capacidade, tensão e tipo de equipamento" in novo)

print("\n=== 152. EXCEL: lastRowResumo, CORES DO NIVEL DE RISCO E FOTO DO EQUIPAMENTO (23/09/2026) ===")
# Tres defeitos vistos pelo engenheiro na exportacao:
#  1. "Erro ao gerar o Excel: lastRowResumo is not defined" -- a constante era
#     declarada DENTRO do if(!pularResumo) e lida fora dele (workbook.xml).
#  2. Planilhas "Só Base" / "Só Resumo" sem as cores do nivel de risco: o Excel so
#     tinha 4 cores (nomes antigos) para uma regua de 8 faixas, e as formulas de
#     HRN/Nivel saiam SEM valor gravado -- visualizador sem recalculo mostrava vazio.
#  3. "Só Resumo" sem a foto do equipamento.
_i_if = novo.find("if(!(opts && opts.pularResumo)){")
_i_const = novo.find("const lastRowResumo = 1 + linhasComIA.length;")
chk("lastRowResumo e declarada ANTES do if (escopo de funcao, nao de bloco)",
    0 < _i_const < _i_if)
chk("a faixa do Resumo no workbook.xml so e reescrita quando o Resumo foi gerado",
    "if(!(opts && opts.pularResumo)) wb = wb.replace(" in novo)
chk("as cores de nivel do Excel saem do HRN_FAIXAS (uma por faixa), nao de 4 nomes fixos",
    "...HRN_FAIXAS.map(f=>({bg:f.cor.slice(1)" in novo
    and 'const nivelOpts=["DESPREZ' not in novo and 'const nivelOpts2=["DESPREZ' not in novo
    and "const HRN_DXF_NIVEL_START = HRN_DXF.length - HRN_NIVEIS_EXCEL.length;" in novo)
chk("HRN e Nivel saem com o valor calculado gravado ao lado da formula (Resumo e Base)",
    novo.count("<v>${cv.hrn}</v>") == 2 and novo.count("<v>${escapeXml(cv.nivel)}</v>") == 2)
chk("Resumo limpo ganha 'Foto do Equipamento' e as colunas HRN acompanham",
    '"Foto do Equipamento","Foto do Perigo","Nº","Área"' in novo
    and "RESUMO_COL_PO=10,RESUMO_COL_FE=11,RESUMO_COL_GPD=12,RESUMO_COL_NP=13,RESUMO_COL_HRN=14,RESUMO_COL_NIVEL=15" in novo
    and "new Set([1,2])" in novo
    # 25-29/09/2026 (secao 168): a leitura direta virou fotoExportavel(...), que
    # descarta uma referencia idbfoto: sem foto correspondente em vez de deixá-la
    # vazar para dentro do arquivo como imagem de 0 bytes.
    and "fotoExportavel(item.maquina.fotoGeral)||'Sem foto'," in novo)

print("\n=== 153. CONCLUSAO COM TABELA DE RISCOS POR HRN (23/09/2026) ===")
# Pedido do engenheiro: a Conclusao ganha uma tabela (Maquina / Foto do Risco /
# Descricao / Nivel) do maior HRN para o menor, com frase curta no lugar do
# texto padrao (que fica desligado, ligavel por area), data por extenso e as
# assinaturas depois da tabela. Provas em t165.
_ini_imp = novo.find("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO")
_fim_imp = novo.find("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO")
def _dentro(marca):
    p = novo.find(marca)
    return _ini_imp < p < _fim_imp
chk("tudo o que a tabela acrescentou vive dentro do modulo removivel de impressao",
    all(_dentro(m) for m in ["LAUDO_CONCLUSAO_BREVE", "function conclusaoLigada(", "function ordenarRiscosPorHRN(",
                             "async function blocosConclusao(", "table.lp-rt{", 'id="lpConcLiga"']))
chk("o laudo monta a conclusao por blocosConclusao, com o texto padrao ainda no arquivo (desligado)",
    "(await blocosConclusao(d, itensLaudo)).forEach(b=>blocos.push(b));" in novo
    and novo.count("const LAUDO_CONCLUSAO_PADRAO =") == 1
    and "conclusaoLigada(d.area) ? conclusaoDaArea(d.area) : LAUDO_CONCLUSAO_BREVE" in novo)
chk("o paginador repete o cabecalho da tabela quando ela atravessa a pagina",
    "b.cabRepete && !b.cabPrimeiro && atual.length === 0" in novo)
chk("a data da conclusao sai por extenso",
    "dataExtensoLaudo()" in novo and 'month:"long"' in novo)
chk("a foto da tabela mantem a proporcao e a coluna Nivel e estreita",
    "table.lp-rt td.ft img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}" in novo
    and '<col style="width:20%"><col style="width:17%"><col style="width:53%"><col style="width:10%">' in novo)

print("\n=== 154. PLANILHA PARA A IA: SEM PROPOSTA EM CAMPO (23/09/2026) ===")
# A IA respondia "Nao ha solucao registrada." quando a Solucao Editavel e a
# Sugestao Solucao vinham vazias, porque o texto das instrucoes nao cobria o caso.
chk("as instrucoes mandam deixar RESPOSTA - Solucao em branco quando nao ha proposta em campo",
    "SEM PROPOSTA EM CAMPO:" in novo and 'Nunca escreva \\"Não há solução registrada\\"' in novo)
chk("a conferencia final admite a Solucao em branco nesse caso",
    ("Exceção: " in novo or "Exceções: " in novo) and "fica em branco quando não há proposta em campo" in novo)  # 24/09/2026: agora tambem Escopo/Tarefa repetidos

print("\n=== 155. PLANILHA PARA A IA: TABELA DE CITACOES E MITIGACAO COMO DIAGNOSTICO (23/09/2026) ===")
# Planilha real: 118 de 155 linhas sem citacao (proposta em texto livre, sem medida
# marcada) e ~129 Solucoes que so repetiam o texto de campo. Provas em t166.
chk("a tabela de medidas e citacoes e gerada da biblioteca (nao copiada a mao) e anexada as instrucoes",
    "function baseIATabelaMedidasTexto()" in novo
    and "BIBLIOTECA_MEDIDAS.filter(m=> m.nr && m.nr.length)" in novo
    and "const tab = baseIATabelaMedidasTexto();" in _corpoDe(novo, "basePlanilhaPromptAtual"))
chk("as instrucoes admitem tabela e documento de normas, sempre reproduzindo (nunca de memoria)",
    "SEM MEDIDA MARCADA, MAS COM PROPOSTA EM CAMPO" in novo
    and "GUIAS DE NORMAS DO PROJETO" in novo  # 24/09/2026: era "DOCUMENTO DE NORMAS ANEXADO"
    and "Lembrar de um item de memória, por mais certo que pareça, não vale" in novo)
chk("a mitigacao existente entra como diagnostico da Solucao",
    "A MITIGAÇÃO EXISTENTE É O DIAGNÓSTICO DA SOLUÇÃO" in novo and "é resposta rasa" in novo)

print("\n=== 156. PLANILHA PARA A IA: CONTRA SCRIPT E COPIA DO CAMPO (24/09/2026) ===")
chk("as instrucoes abrem com o bloco obrigatorio contra script, modelo de frase e copia do campo",
    "COMO ESTA TAREFA É EXECUTADA — OBRIGATÓRIO" in novo
    and "É PROIBIDO preencher a planilha por código, script, fórmula, macro, concatenação ou modelo de frase" in novo
    and "Resposta igual ao campo, ou igual ao campo com uma palavra a mais, significa que você NÃO trabalhou" in novo)
chk("as instrucoes trazem o padrao minimo de qualidade com exemplos reais aprovados",
    "PADRÃO DE QUALIDADE — o mínimo esperado" in novo and "abertura maior que 600 mm entre a calha de queda das espigas" in novo)  # 25/09/2026: exemplo reordenado (abre com Risco de)


print("\n=== 157. BIBLIOTECA: 13 MEDIDAS NOVAS E GUIAS DE NORMAS NAS INSTRUCOES (24/09/2026) ===")
# Provas funcionais em t167. Aqui: a estrutura no arquivo entregue.
_bib2 = novo[novo.index("const BIBLIOTECA_MEDIDAS = ["):novo.index("function medidaPorChave")]
for _k in ["transp_prot","transp_desalinha","transp_passarela","escada_sem_espelho","escada_com_espelho",
           "escada_marinheiro","plataforma","rampa","manual_pt","inscricoes_pt","arranjo_fisico","explosao","superficie_quente"]:
    chk("medida nova presente uma vez: " + _k, _bib2.count('k:"%s"' % _k) == 1)
chk("PLr so nas medidas de comando: as 11 antigas e a parada de emergencia em transportador (10/11/2026)",
    _bib2.count("pl:true") == 12)
chk("grupo novo Riscos adicionais tem explosao e queimadura",
    _bib2.count('g:"Riscos adicionais"') == 2)
chk("as instrucoes explicam os dois guias (resumo e completo), a ordem e o que nao usar",
    novo.count('"4ª FONTE. GUIAS DE NORMAS DO PROJETO.') == 1
    and "GUIA_NORMAS_RESUMO.md" in novo and "GUIA_NORMAS_POR_ASSUNTO.md" in novo
    and "NÃO entra na citação" in novo)
chk("o texto antigo do documento de normas saiu por inteiro (nada de duas fontes divergentes)",
    "DOCUMENTO DE NORMAS ANEXADO" not in novo and "documento de normas anexado" not in novo)


print("\n=== 158. INSTRUCOES DA PLANILHA: CINCO FONTES, PYTHON E LACUNAS (24/09/2026) ===")
chk("o bloco de citacao da Solucao tem cabecalho e as cinco fontes numeradas, uma vez cada",
    novo.count('"CITAÇÃO DE NORMA NA SOLUÇÃO — CINCO FONTES, NESTA ORDEM.') == 1
    and all(novo.count(x) == 1 for x in ['"1ª FONTE.','"2ª FONTE.','"3ª FONTE.','"4ª FONTE.','"5ª — NENHUMA FONTE SERVE']))
chk("a quinta fonte manda listar as lacunas fora da planilha e perguntar, sem interromper o lote",
    "LACUNAS DE NORMA" in novo and "Posso investigar os PDFs da pasta de normas para propor esses assuntos novos no guia?" in novo
    and "NÃO interrompe o preenchimento do lote para perguntar" in novo)
chk("Python so abre, grava e busca (a proibicao de gerar texto por codigo segue)",
    "ele serve para abrir e gravar o arquivo da planilha e para buscar texto nos guias de normas" in novo
    and "É PROIBIDO preencher a planilha por código, script, fórmula, macro, concatenação ou modelo de frase" in novo)
chk("assunto com Confianca Proposto nao pode ser usado",
    'Assunto com Confiança \\"Proposto\\" está esperando aprovação do engenheiro: NÃO use' in novo)


print("\n=== 159. ABA AREAS: SITUACAO DOS TEXTOS POR AREA (24/09/2026) ===")
_st = _corpoDe(novo, "laudoStatusTextosArea")
chk("a contagem e so leitura: nao passa por getLaudoMaquina/Tarefa/Risco nem laudoGet (que criam campos vazios)",
    "getLaudo" not in _st and "laudoGet(" not in _st and ".laudoIA" in _st)
chk("a aba Areas mostra selo, barra, resumo, total por projeto e geral, e o botao Revisar",
    all(x in _corpoDe(novo, "laudoAbaAreas") for x in ["laudoStatusSeloHtml(stA)", "laudoStatusBarraHtml(stA, 6)", "laudoStatusSoma(", "App.laudoRevisarArea(", "Todos os projetos:"]))
chk("o metodo Revisar existe uma vez e so marca a area escolhida antes de abrir a Revisao",
    novo.count("laudoRevisarArea(id){") == 1 and "STATE.ui.areasSelecionadasExport = [id]; marcarAlterado();" in novo)
chk("as cores da barra saem de uma constante unica",
    novo.count("const LAUDO_AREA_COR =") == 1)


print("\n=== 160. BASE PARA A IA: NOME COM A AREA E INTERRUPTOR AO LADO DO BOTAO (24/09/2026) ===")
chk("o arquivo da base leva o nome da area (funcao propria, usada na exportacao, sem o nome fixo antigo)",
    novo.count("function baseIANomeArquivo(") == 1
    and "compartilharOuBaixarBlob(blob, baseIANomeArquivo(grupos)," in novo
    and 'compartilharOuBaixarBlob(blob, "base_para_ia.xlsx",' not in novo)
_i = novo.index('onclick="App.exportarBaseIA()"')
chk("o interruptor de reavaliacao vem na mesma linha do botao Exportar base, e existe um so",
    0 < novo.index('onchange="App.toggleIAReavaliarAplicados()"') - _i < 900
    and novo.count('onchange="App.toggleIAReavaliarAplicados()"') == 1)


print("\n=== 161. PLANILHA RESPONDIDA: REFERENCIAS NUMERICAS DE CARACTERE (24/09/2026) ===")
_d = _corpoDe(novo, "baseIADesescapar")
chk("o leitor decodifica &#NNN; e &#xHH; (decimal e hexadecimal), antes e depois do &amp;",
    "String.fromCodePoint(n)" in _d and "x([0-9a-fA-F]+)|(\\d+)" in _d and _d.count("num(") >= 2)
chk("o decodificador e autocontido (o arquivo e extraido por partes nos testes)",
    "baseIADesescaparNumericos" not in novo)
chk("existe a regra que permite regravar sugestao antiga corrompida, e ela nunca vale para aplicado ou recusado",
    novo.count("function laudoSugComEntidadeCrua(g){") == 1
    and 'return !g.fin && (!g.st || g.st === "pend")' in novo)


print("\n=== 162. BASE PARA A IA: SEM ITEM EXCLUIDO EM OUTRO APARELHO E SEM PROJETO ARQUIVADO (24/09/2026) ===")
_g = _corpoDe(novo, "baseIAGruposParaExportar")
chk("a exportacao pula o que tem lapide confirmada em todos os niveis, com a mesma regra da sincronizacao",
    novo.count("function baseIAExcluidoPorLapide(") == 1
    and "__subarvoreTocadaDepoisDe(tipo, item, ts)" in _corpoDe(novo, "baseIAExcluidoPorLapide")
    and all(('baseIAExcluidoPorLapide("%s"' % n) in _g for n in ["projeto", "area", "maquina", "tarefa", "risco"]))
chk("projeto arquivado nao entra na planilha (a volta o recusaria) e a contagem do que ficou de fora e devolvida",
    "projetoArquivado(proj.id)" in _g and "grupos.fora = fora;" in _g)


print("\n=== 163. INSTRUCOES: NOME ATE 7 PALAVRAS, CITACAO COM FONTE E RESUMO DA ABA AREAS (24/09/2026) ===")
chk("nome do risco: de 3 a 7 palavras na planilha",
    '(3 a 7 palavras, ver abaixo)' in novo and '"De 3 a 7 palavras (artigos e preposições contam)' in novo
    and '"De 3 a 4 palavras, dizendo qual é o DANO' not in novo)
chk("o cabecalho das cinco fontes manda apontar a fonte e cita o caso da ISO 13854",
    "aponte de QUAL fonte ela veio, palavra por palavra" in novo and "a ISO 13854 (distâncias mínimas contra esmagamento)" in novo)
chk("aba Areas: solucao sem proposta em campo nao conta e o resumo diz N de M textos",
    'conta(rk.laudoIA, "solucao", !rk.sugestaoMitigacao && !rk.medidaPropostaTipo);' in novo
    and '" de " + st.total + " textos aplicados ("' in novo)


print("\n=== 165. PLANILHA PARA A IA: ESCOPO E TAREFA SO NA PRIMEIRA LINHA (24/09/2026) ===")
chk("coluna de leitura 'Escopo e tarefa nesta linha' antes das respostas, marcador chamado ao gerar cada aba",
    novo.count('{ h:"Escopo e tarefa nesta linha", larg:34 },') == 1
    and novo.index('{ h:"Escopo e tarefa nesta linha"') < novo.index('{ h:"RESPOSTA - Escopo do equipamento"')
    and "baseIAMarcarRepeticoes(g.linhas);" in novo)
chk("as instrucoes mandam responder so na primeira linha e deixam a planilha antiga com a repeticao",
    "Escreva o Escopo UMA vez, na PRIMEIRA linha dele" in novo and "escreva a Descrição da tarefa UMA vez, na primeira linha dela" in novo
    and "Coluna ausente ou vazia (planilha antiga): repita o mesmo texto em todas as linhas dele" in novo)


print("\n=== 166. CITACAO: QUEM CONFERE E A IA, NAO O APP (24/09/2026) ===")
chk("o app nao tem conferencia de citacao na importacao (removida a pedido do engenheiro)",
    all(x not in novo for x in ["CITACOES_GUIAS", "baseIAConferirCitacaoDaSolucao", "citacaoNaoConferida", "citacoesNaoConferidas"]))
chk("as instrucoes mandam a IA confirmar cada citacao nos guias, TXT e PDF da pasta",
    "CONFIRME cada citação nesses arquivos antes de deixá-la" in novo
    and "O aplicativo não confere citação nenhuma na importação: a conferência é sua" in novo)


print("\n=== 167. DESCRICAO DO RISCO: ABRE COM RISCO + PARTE DO CORPO (25/09/2026) ===")
chk("a regra de ordem esta nas instrucoes e a antiga (componente primeiro) saiu",
    "ORDEM DA FRASE (obrigatória)" in novo and "SEMPRE abre com o risco e a parte do corpo atingida" in novo
    and "Uma frase corrida combinando componente + condição observada" not in novo)
chk("os dois exemplos aprovados abrem com Risco de",
    'Texto: \\"Risco de prensamento dos dedos no cilindro pneumático' in novo and 'Texto: \\"Risco de queda de quem circula na área pela abertura' in novo)


print("\n=== 168. FOTO SEM CORRESPONDENCIA NO APARELHO NAO VIRA IMAGEM DE 0 BYTES (25-29/09/2026) ===")
# Achado numa planilha real (Vylor - Descarga 100, Só Resumo): uma referencia
# idbfoto:<id> sem foto correspondente no IndexedDB seguia crua para dentro do
# .xlsx como se fosse a imagem — virava um jpeg de 0 bytes (dataUrlToBytes de
# uma string sem virgula nenhuma). Provas funcionais em t178.
chk("existe o guardiao fotoExportavel e a contagem para avisar quem exportou",
    novo.count("function fotoExportavel(v){") == 1
    and "function zerarFotosPerdidasExport(){" in novo and "function contarFotosPerdidasExport(){" in novo
    and "function avisoFotosPerdidasExport(){" in novo)
chk("os tres geradores de Excel do Modulo Simplificado passam toda leitura de foto pelo guardiao",
    _corpoDe(novo, "gerarBytesXlsxSimples").count("fotoExportavel(") >= 6
    and _corpoDe(novo, "buildXlsxPackageSimples").count("fotoExportavel(") >= 2
    and _corpoDe(novo, "gerarBytesXlsmCorteva").count("fotoExportavel(") >= 4)
# 29/09/2026: +2 (4->6) -- o ramo novo do "So Inventario de Maquinas" (secao
# 169) tem suas proprias duas mensagens de sucesso (1 arquivo / .zip).
chk("a exportacao zera a contagem no inicio e avisa nas mensagens de sucesso",
    "zerarFotosPerdidasExport();" in _corpoDe(novo, "_exportarSimplesXLSXFotosReal")
    and _corpoDe(novo, "_exportarSimplesXLSXFotosReal").count("avisoFotosPerdidasExport()") == 6)
chk("o Modulo Completo (congelado) nao foi tocado por esta correcao",
    "fotoExportavel(item.maquina.fotoGeral)" not in _corpoDe(novo, "exportarMasterXLSXFotos"))

print("\n=== 169. NOVA OPCAO DE EXPORTACAO: SO INVENTARIO DE MAQUINAS (29/09/2026) ===")
# Planilha limpa (.xlsx, sem macro), uma linha por MAQUINA, com foto e os
# dados da plaqueta. Nao depende do modelo .xlsm da Corteva e nao gera texto
# de laudo algum -- e por isso que o ramo dela, em
# _exportarSimplesXLSXFotosReal, vem ANTES da checagem do modelo .xlsm.
chk("a quinta opcao existe na tela, com o formato certo (sem macro)",
    '{ k:"inventario", rot:"Só Inventário de Máquinas", macro:false, abas:null, inventario:true,' in novo)
chk("o ramo novo vem antes do ramo do modelo Corteva, e nunca usa modeloXlsmB64",
    novo.index('if(exportEscolha().conteudo.inventario){') < novo.index('if(modeloXlsmB64 && exportEscolha().conteudo.macro){'))
# 29/09/2026: pedido explicito -- o arquivo do inventario sai com
# "Inventário" no lugar da empresa, pra distinguir de cara dos outros
# exports quando misturados na mesma pasta de downloads.
_fInv2 = novo[novo.index('if(exportEscolha().conteudo.inventario){'):novo.index('if(modeloXlsmB64 && exportEscolha().conteudo.macro){')]
chk("o arquivo do inventario usa nomeArquivoAreaInventario (\"Inventário - Area\"), nao o nome generico com a empresa",
    'nomeArquivoAreaInventario(g.area, "xlsx")' in _fInv2
    and 'nomeArquivoArea(g.proj' not in _fInv2)
chk("nomeArquivoAreaInventario poe Inventário no lugar da empresa",
    'function nomeArquivoAreaInventario(area, ext){' in novo
    and '`Inventário - ${area.nome||"Área"}`' in novo)
_ginv = _corpoDe(novo, "gerarBytesXlsxInventario")
chk("o gerador usa montarItensInventario (uma linha por maquina) e fotoExportavel em toda leitura de foto",
    "montarItensInventario(linhasRaw)" in _ginv
    and _ginv.count("fotoExportavel(") >= 2
    and "garantirFotosDasLinhas(linhasRaw)" in _ginv)
chk("a aba Inventario do modelo oficial da Corteva tambem passou a usar o guardiao (linha que a correcao anterior nao tinha pego)",
    "const dataUrl = fotoExportavel(inv.maquina.fotoGeral);" in _corpoDe(novo, "gerarBytesXlsmCorteva"))

print("\n=== 170. FOTO GERAL/DO RISCO SUMIA NO EXPORT SIMPLES: RESOLVER ANTES DE CLONAR (29/09/2026) ===")
# Achado num caso real ("Vylor - Secador 100.xlsx", Só Resumo): 0 fotos em 30
# linhas mesmo com Foto Geral e Foto do Risco preenchidos no app. Causa:
# aplicarLaudoAprovadoNasLinhas clona maquina/risco com {...} (spread) pra
# trocar o texto do laudo sem mexer no STATE — mas string e copiada POR VALOR
# nesse spread. Se a foto ainda for uma referencia "idbfoto:<id>" na hora do
# clone, a copia fica presa nela pra sempre: garantirFotosDasLinhas (chamado
# DEPOIS, dentro de gerarBytesXlsxSimples) resolve o objeto ORIGINAL dentro
# de area.maquinas[]/riscos[], que ja nao e mais o mesmo objeto do clone.
# fotosOutras (array) escapava disso por ser copiado por REFERENCIA no
# spread — e por isso so Foto Geral/do Risco sumiam, nunca as fotos extras.
_fSimples = _corpoDe(novo, "_exportarSimplesXLSXFotosReal")
chk("garantirFotosDasLinhas roda ANTES de aplicarLaudoAprovadoNasLinhas clonar maquina/risco",
    "await garantirFotosDasLinhas(linhasRaw);" in _fSimples
    and _fSimples.index("await garantirFotosDasLinhas(linhasRaw);") < _fSimples.index("linhasRaw = aplicarLaudoAprovadoNasLinhas(linhasRaw);"))
chk("o ramo do modelo Corteva (macro) continua so acrescentando iaDuvidas/iaTextos ao item, sem clonar maquina/risco (nao herda o bug)",
    "linhasComIA = linhasRaw.map(item=>({...item, iaDuvidas:" in _fSimples)

# O Word (_exportarSimplesDOCXReal) usa a MESMA aplicarLaudoAprovadoNasLinhas
# e tinha o MESMO defeito de ordem -- e ainda por cima nunca tinha ganhado o
# guardiao fotoExportavel da correcao de 25/09 (so o Excel tinha). Os dois
# vao juntos agora.
_fWord = _corpoDe(novo, "_exportarSimplesDOCXReal")
chk("Word: garantirFotosDasLinhas roda ANTES de aplicarLaudoAprovadoNasLinhas clonar maquina/risco (mesmo defeito do Excel)",
    "await garantirFotosDasLinhas(linhasRaw);" in _fWord
    and _fWord.index("await garantirFotosDasLinhas(linhasRaw);") < _fWord.index("linhasRaw = aplicarLaudoAprovadoNasLinhas(linhasRaw);"))
chk("Word: zera a contagem de fotos perdidas no inicio e avisa nas duas mensagens de sucesso",
    "zerarFotosPerdidasExport();" in _fWord
    and _fWord.count("avisoFotosPerdidasExport()") == 2)
_gdocx = _corpoDe(novo, "gerarBytesDocxSimples")
chk("Word: gerarBytesDocxSimples ganhou o guardiao fotoExportavel nas duas fotos que prepara (nao tinha nenhum antes)",
    "prepararFoto(fotoExportavel(item.risco.foto))" in _gdocx
    and "prepararFoto(fotoExportavel(grupoMaquina.maquina.fotoGeral))" in _gdocx)
_mddocx = _corpoDe(novo, "montarDadosMaquinaDocx")
chk("Word: montarDadosMaquinaDocx usa fotoExportavel nas mesmas duas leituras (chave de busca em fotosPreparadas precisa bater com a chave de registro)",
    "foto: fotoExportavel(risco.foto) || null," in _mddocx
    and "fotoMaquina: fotoExportavel(maquina.fotoGeral) || null," in _mddocx)

print("\n=== 171. EXPORTAR FOTOS DE PLAQUETA PARA LEITURA POR IA EXTERNA (29/09/2026) ===")
# Equivalente, em fotos, da planilha de texto pra IA que ja existia: exporta
# as fotos de plaqueta das areas marcadas, o usuario leva pra qualquer IA
# com visao, e a resposta (apr-plaqueta-v1) entra direto no botao de
# importar que JA EXISTIA -- sem nenhuma mudanca do lado da importacao.
_pmaq = _corpoDe(novo, "plaquetaMaquinasParaExportar")
chk("o filtro usa a mesma selecao de area e a mesma exclusao de lapide/projeto arquivado que a base para IA ja usa",
    "getAreasSelecionadasExport()" in _pmaq
    and 'baseIAExcluidoPorLapide("projeto", proj)' in _pmaq
    and 'baseIAExcluidoPorLapide("area", area)' in _pmaq
    and 'baseIAExcluidoPorLapide("maquina", maquina)' in _pmaq)
chk("o filtro NUNCA usa fotoExportavel (a foto ainda nao foi resolvida nesse ponto -- usar o guardiao aqui perderia tudo a toa)",
    "fotoExportavel" not in _pmaq)
chk("o filtro guarda a LISTA de campos faltando por maquina (nao so um booleano) -- e o que alimenta o manifesto pra IA nao reler o que ja esta certo",
    "PLAQUETA_CAMPOS_PLACA.filter(" in _pmaq
    and "faltando" in _pmaq
    and "itens.push({ proj, area, maquina, faltando });" in _pmaq)
chk("plaquetaManifestoTexto existe e usa PLAQUETA_CAMPOS_PLACA_LABEL pros nomes legiveis",
    "function plaquetaManifestoTexto(itens){" in novo
    and "PLAQUETA_CAMPOS_PLACA_LABEL[c]" in _corpoDe(novo, "plaquetaManifestoTexto"))
_efotoszip = _corpoDe(novo, "exportarFotosPlaquetasZip")
chk("a exportacao resolve as fotos, usa o guardiao SO depois de resolver, traz o manifesto de campos faltando no zip, e zera/avisa a contagem de perdidas",
    "await garantirFotosDasLinhas(itens);" in _efotoszip
    and "fotoExportavel(it.maquina.fotoPlaqueta)" in _efotoszip
    and "zerarFotosPerdidasExport();" in _efotoszip
    and "avisoFotosPerdidasExport()" in _efotoszip
    and 'name: "LEIA-ME.txt"' in _efotoszip
    and 'name: "CAMPOS-POR-MAQUINA.txt"' in _efotoszip
    and "plaquetaManifestoTexto(itensComFoto)" in _efotoszip)
chk("a exportacao divide um .zip por area (pedido explicito 29/09/2026) -- reaproveita agruparLinhasPorArea/nomeArquivoArea/__comLiberacao ja usados no resto do app",
    "agruparLinhasPorArea(itens)" in _efotoszip
    and 'nomeArquivoArea(g.proj, g.area, "zip")' in _efotoszip
    and "await __comLiberacao(g.linhas, async ()=>{" in _efotoszip
    and "if(arquivos.length === 1){" in _efotoszip
    and "buildZip(arquivos)" in _efotoszip)
chk("a exportacao copia as instrucoes sozinha ao terminar (pedido explicito 29/09/2026), sem derrubar a exportacao se o clipboard falhar",
    "navigator.clipboard.writeText(PROMPT_FOTOS_PLAQUETA)" in _efotoszip
    and _efotoszip.count("avisoCopia") >= 2)
# constante() so delimita array/objeto ([...]/{...}); PROMPT_FOTOS_PLAQUETA e
# um template string, entao recorta na mao pelo inicio/fim da declaracao
# (mesma tecnica ja usada em testes2.js pro mesmo motivo).
_iniPrompt = novo.index("const PROMPT_FOTOS_PLAQUETA = `")
_promptTxt = novo[_iniPrompt:novo.index("`;", _iniPrompt)]
chk("PROMPT_FOTOS_PLAQUETA manda a IA olhar so os campos que faltam (segundo o manifesto), nao reler o que ja esta preenchido",
    "CAMPOS-POR-MAQUINA.txt" in _promptTxt and 'coluna "falta"' in _promptTxt)
chk("os tres botoes estao juntos na tela e o botao de importar continua sendo o mesmo de sempre (nao duplicou)",
    "App.exportarFotosPlaquetas()" in novo
    and "App.copiarPromptFotosPlaqueta()" in novo
    and novo.count("document.getElementById('fileDadosPlaqueta').click()") == 1)
chk("importarDadosPlaqueta (a volta) nao foi tocado -- a resposta da IA externa usa o mesmo formato/parser de sempre",
    "PLAQUETA_CAMPOS_IMPORTAVEIS.forEach(campo=>{" in _corpoDe(novo, "importarDadosPlaqueta"))

print("=== 174. ROLAGEM DA PREVIA DO LAUDO DA LINHA NAO VOLTA AO TOPO (03/10/2026) ===")
_ri = novo.index("function render(){" + chr(10) + "  aplicarContraste();")  # "function render(" tambem existe dentro de uma biblioteca embutida
_render_corpo = novo[_ri:novo.index("function renderCompleto(", _ri)]
chk("render() guarda a rolagem interna da previa (.lcl-visor) ANTES de redesenhar e devolve DEPOIS (o redesenho de fundo zerava e jogava o laudo para a primeira pagina)",
    'document.querySelector(".lcl-visor")' in _render_corpo
    and "__lclVisorScroll = { top: lclVisorAntes.scrollTop, left: lclVisorAntes.scrollLeft }" in _render_corpo
    and "lv.scrollTop = __lclVisorScroll.top" in _render_corpo)
chk("a rolagem guardada sobrevive a remontagem do laudo (editar texto/foto some com a previa por um instante): so lclAbrir zera",
    novo.count("__lclVisorScroll = null") == 2  # declaracao + lclAbrir
    and "__lclParaLinha = null; __lclVisorScroll = null;" in novo)
chk("o zoom da previa leva a rolagem junto, na proporcao da escala (a mesma pagina continua a vista)",
    "const r = passos[i] / zoomAntes;" in novo and "v2.scrollTop = __lclVisorScroll.top" in novo)

print("=== 175. EDITOR DE MODELO EM LINHAS DE FLUXO + AJUSTES DO CHECKLIST EM CAMPO (03/10/2026) ===")
_tk = novo.index("chkToggleItemAberto(itemId){")
_tk_corpo = novo[_tk:novo.index("chkConfirmarAcao(){", _tk)]
chk("abrir uma pergunta no preenchimento NAO leva mais a pagina ao topo (sem window.scrollTo(0,0) no trocarPara); so ajusta se o card ficou escondido",
    "window.scrollTo(0,0)" not in _tk_corpo and "if(novoId) chkMostrarItemAberto();" in _tk_corpo)
_pp = novo.index("function screenChkPreencher(){")
_pp_corpo = novo[_pp:novo.index("function screenChkFinalizar(", _pp)]
chk("a tela de preenchimento em campo nao mostra mais a faixa da Foto ampla (continua no cadastro, na finalizacao e na capa do laudo)",
    "chkFotoAmplaHtml(" not in _pp_corpo and novo.count("chkFotoAmplaHtml(l.fotoAmpla") == 1)
_pi = novo.index("function chkPendenciasItem(")
_pi_corpo = novo[_pi:novo.index("/* Prioridade do item e tipo da linha", _pi)]
chk("Nao aplica nao cobra foto (so Nao atende gera pendencia) e a foto some da pendencia com Sem foto confirmado",
    'itemExec.conforme === "na"' not in _pi_corpo and "!itemExec.semFoto" in _pi_corpo)
chk("o editor de modelo e a lista + linhas de fluxo (Botao -> Laudo -> Acao): sem as classes do editor antigo e com busca, secoes recolhiveis e paineis Orientacao/Contexto",
    "function chkModeloArvoreHtml(" in novo and 'class="chk-fl-pilula' in novo and "App.chkModeloToggleSecao(" in novo and "App.chkModeloPainel('info')" in novo
    and "chk-bloco" not in novo and "chk-motivo-card" not in novo and "chk-modelo-split" not in novo)
chk("no computador o editor de modelo usa a largura inteira da janela (sem teto de 1180px) e a lista fica grudada ao rolar",
    ".screen.screen-chk-modelo{max-width:none;padding:0 0 24px;}" in novo and "position:sticky;top:var(--chk-topo)" in novo
    and ".screen.screen-chk-modelo{max-width:1180px;}" not in novo)

print("=== 176. ATALHO DO LAUDO NO CARTAO DA LINHA (03/10/2026) ===")
_tb = novo.index("function topBarChk(")
_tb_corpo = novo[_tb:novo.index("function crumbBarChk(", _tb)]
chk("o cartao da linha tem o botao Laudo (nao abre a linha por baixo) e ele abre o laudo sem finalizar",
    "App.chkAbrirLaudoLinha('${l.id}')" in novo and "event.stopPropagation();App.chkAbrirLaudoLinha(" in novo and "chkAbrirLaudoLinha(id){" in novo)
chk("o voltar do laudo da linha devolve para a lista quando o laudo foi aberto pelo atalho, e para a finalizacao no caminho de sempre",
    'backTarget = __lclOrigem || "checklist-finalizar"' in _tb_corpo and "__lclOrigem = origem || \"\";" in novo and 'App.lclAbrir("checklist-linhas")' in novo)

print("=== 177. ASSINATURA NO LAUDO DA LINHA NAO FICA COM FUNDO PRETO (03/10/2026) ===")
_rf = novo.index("function lclReduzirFoto(")
_rf_corpo = novo[_rf:novo.index("/* Medidor: um bloco por vez", _rf)]
chk("lclReduzirFoto tem a opcao manterPng (PNG com transparencia) e a foto em JPEG leva fundo branco por baixo (JPEG nao tem transparencia: virava preto)",
    "function lclReduzirFoto(src, maxL, manterPng)" in _rf_corpo and 'c.toDataURL("image/png")' in _rf_corpo and 'ctx.fillStyle = "#fff"' in _rf_corpo and "if(!manterPng)" in _rf_corpo)
chk("a assinatura do laudo da linha e preparada em PNG (manterPng) e as fotos continuam em JPEG leve",
    'lclReduzirFoto(__assinaturaLaudo, 500, true)' in novo and "await lclReduzirFoto(s, largura)" in novo)

print("=== 178. CAPA DO LAUDO (TABELA NA LARGURA TODA, DATA DD/MM/AAAA) E CAPITULO AVALIACAO POR COMPONENTE (03/10/2026) ===")
chk("a tabela da capa com foto ocupa a largura do texto (tabela absoluta com width:auto encolhia e ficava colada a esquerda)",
    ".lcl-capa-tab{width:100%;border-collapse:collapse;font-size:10.5px}" in novo
    and ".lcl-capa-txt.com-foto .lcl-capa-tab{margin-top:${Math.round(12*LCL_MM)}px}" in novo
    and "bottom:${Math.round(27*LCL_MM)}px;width:auto}" not in novo)
chk("a data da capa sai em DD/MM/AAAA (lclDataBR), nao por extenso",
    "function lclDataBR(iso){" in novo and "lclEsc(lclDataBR(proj.dataInspecao || hoje()))" in novo)
chk("o capitulo do corpo do laudo se chama Avaliacao por Componente (rotulo e botao); o id interno continua 'corpo'",
    '{ id:"corpo",       rot:"Avaliação por Componente", curto:"Avaliação por Componente" }' in novo)

print("=== 179. MEMORIAL DO CABO IGUAL AO DA PLANILHA E VIGA RIGIDA SEM RESISTENCIA (05/10/2026) ===")
_mc = novo.index("function chkMemorialCalc(")
_mc_corpo = novo[_mc:novo.index("function chkMemorialDiametroMin(", _mc)]
chk("o alongamento do cabo nao e mais a constante fixa 0,6129% (ele vem do esforco, do comprimento e de E e k, por iteracao)",
    "0.006129" not in novo and "dL = T * L1 * 1000 / EA;" in _mc_corpo and "for(let i = 1; i <= 2000; i++)" in _mc_corpo and "K.Ecabo * K.kA * d * d" in _mc_corpo)
chk("a carga do cabo segue a planilha: linha de vida 600 kgf + peso de cada usuario alem do primeiro; restricao, peso de cada usuario",
    'm.uso === "restricao" ? K.peso * n : 600 + (n - 1) * K.peso' in _mc_corpo)
chk("o diametro do cabo e obrigatorio (sem padrao escondido de 8 mm) e a ruptura vem da tabela de cabos (CHK_CABOS) pelo diametro",
    'if(tipo === "horizontal_flexivel" && !m.diametro) f.push("diâmetro do cabo");' in novo and "const CHK_CABOS = [" in novo and "function chkCaboRuptura(" in novo and "usuarios: chkMemorialNum(m.usuarios) || 1, uso, frupNota" in novo and "diametro: chkMemorialNum(m.diametro) || 8" not in novo)
_rig = _mc_corpo[_mc_corpo.index('if(tipo === "horizontal_rigida")'):_mc_corpo.index("if(!m.flechaCm || !m.diametro) return null;")]
chk("a viga rigida nao tem verificacao de resistencia (so a deflexao entra, por causa da zona livre de queda)",
    "sig" not in _rig and "M =" not in _rig and "W:" not in novo[novo.index("const CHK_MEMORIAL_VIGA"):novo.index("const CHK_MEMORIAL_VIGA") + 140] and "Tensão de flexão" not in novo and "Momento fletor" not in novo)
chk("a aba do memorial tem o tipo de linha (vida/restricao), a lista de diametros e o calculo passo a passo para conferir",
    "App.chkMemorialSetUso(" in novo and 'id="chkMem-diametro"' in novo and 'id="chkMemPasso"' in novo and "function chkMemorialPassoHtml(" in novo)

print("\n=== 180. FILA DE ENVIO NAO TRAVA MAIS POR UM ITEM QUE ESTOURA + SELO AVISA ITEM SEM ENVIAR (05/10/2026) ===")
# Relatado na inspecao da Equatorial: celular "concluido", outro aparelho com o
# texto de tudo e nenhuma foto. exigirSemReferenciaDeFoto LANCA erro de
# proposito (nunca gravar "idbfoto:..." no lugar da foto), mas o erro nascia no
# trabalhador de executarComConcorrencia, sem try/catch: com 3 itens assim os 3
# trabalhadores morriam e o resto da fila nunca subia. Prova funcional: ENSAIO 39
# de banco.js (reproduzido ANTES da correcao: so 3 dos 7 riscos chegavam).
_modsinc = _corpoDe(novo, "onedriveSincronizarModulo")
_ienvio = _modsinc.index("await executarComConcorrencia(pendentesDaVez, 3, async (item) => {")
_envio = _modsinc[_ienvio:]
chk("o envio de cada item pendente roda dentro de try/catch e registra a falha em vez de derrubar o trabalhador",
    "try{" in _envio[:2500] and "}catch(erroItem){" in _envio
    and "registrarFalhaLocalSync(item.arquivo, item.tipo" in _envio)
chk("a trava de nao gravar referencia no lugar da foto CONTINUA (so deixou de derrubar a fila dos outros)",
    ('exigirSemReferenciaDeFoto(soFotos, "envio de " + item.arquivo);' in _envio or 'exigirSemReferenciaDeFoto(pacote, "envio de " + item.arquivo);' in _envio)
    and 'exigirSemReferenciaDeFoto(tinhaFotos ? semFotos : item.dados, "texto de " + item.arquivo);' in _envio)
_exec = _corpoDe(novo, "executarComConcorrencia")
chk("executarComConcorrencia em si nao mudou: a protecao e por item, e os outros usos dela seguem iguais",
    "await fn(item);" in _exec and "catch" not in _exec)
chk("registrarFalhaLocalSync existe: sempre conta no aviso, mas so registra no historico (80 eventos) 1x a cada 30 min por item",
    novo.count("function registrarFalhaLocalSync(nome, tipo, motivo, caminho, forcar){") == 1
    and "(Date.now() - ev.ts) < 30*60*1000" in _corpoDe(novo, "registrarFalhaLocalSync")
    and "__falhasEnvioNaSync++" in _corpoDe(novo, "registrarFalhaLocalSync"))
chk("o catch do envio automatico tambem registra no historico (antes so ia para o console, invisivel em campo)",
    'registrarFalhaLocalSync("(rodada de envio)"' in _corpoDe(novo, "sincronizarIncrementalOneDrive"))
_chip = _corpoDe(novo, "chipSyncHtml")
chk("o selo do topo avisa 'N sem enviar' nos dois estados em que o OneDrive e o unico backup (celular)",
    "syncFalhasNaoResolvidas()" in _chip and "sem enviar" in _chip
    and _chip.count("if(oneDriveOk && falhasEnvio>0) return chipFalhas;") == 2)
chk("syncFalhasNaoResolvidas so le o historico (nao grava nada) e ignora reparo, recebimento e falha com mais de 30 min",
    "function syncFalhasNaoResolvidas(){" in novo
    and "STATE.logSincronizacao =" not in _corpoDe(novo, "syncFalhasNaoResolvidas")
    and "ev.reparo" in _corpoDe(novo, "syncFalhasNaoResolvidas")
    and 'ev.dir !== "up"' in _corpoDe(novo, "syncFalhasNaoResolvidas"))

print("\n=== 181. PASTAS IRMAS DO MESMO ITEM VIRAM UMA VISAO SO + EXCLUIR COM UMA PERGUNTA SO (05/10/2026) ===")
# Equatorial: a maquina "Serra" estava em duas pastas com o mesmo codigo no fim do
# nome — uma so com o _maquina.json (a de nome atual, a preferida), outra com os
# riscos e TODAS as fotos. O aparelho que recebe escolhia a vazia e descartava a
# outra por inteiro. Prova funcional: ENSAIO 40 de banco.js (reproduzido ANTES da
# correcao). Exclusao: a segunda pergunta ("apagar tambem do OneDrive?") — em que
# Cancelar "mantinha na nuvem" e o item voltava — foi trocada por uma pergunta so
# que ja grava a lapide.
def _so_funcao(txt, nome):
    # _corpoDe vai ate a proxima funcao e leva junto o comentario que a precede;
    # para comparar so o codigo, corta no fecho da funcao (chave na coluna 0).
    c = _corpoDe(txt, nome)
    i = c.find(chr(10) + "}")
    return c[:i + 2] if i >= 0 else c
_classif = _corpoDe(novo, "onedriveClassificarNovosSimples")
chk("onedriveFundirDuplicatas e __fundirFilhosDeNos existem, uma vez cada, e partem da regra de escolha que ja havia",
    novo.count("function onedriveFundirDuplicatas(nodes, nomeEsperadoDoId){") == 1
    and novo.count("function __fundirFilhosDeNos(principais, extras){") == 1
    and "onedriveDuplicatasParaIgnorar(nodes, nomeEsperadoDoId)" in _corpoDe(novo, "onedriveFundirDuplicatas"))
chk("a regra de escolha da pasta (onedriveDuplicatasParaIgnorar) nao mudou nem uma linha",
    _so_funcao(novo, "onedriveDuplicatasParaIgnorar") == _so_funcao(orig, "onedriveDuplicatasParaIgnorar")
    and _so_funcao(novo, "__arquivosNoNo") == _so_funcao(orig, "__arquivosNoNo"))
chk("a fusao so monta listas: nao grava, nao apaga e nao chama a nuvem",
    all(x not in (_corpoDe(novo, "onedriveFundirDuplicatas") + _corpoDe(novo, "__fundirFilhosDeNos"))
        for x in ["dbSet", "STATE.", "registrarLapides", "onedriveBaixar", "onedriveEnviar", "fetch(", "splice(", ".push(...", "delete "]))
chk("a classificacao dos itens novos usa as listas fundidas nos 4 niveis (projeto, area, maquina, tarefa)",
    _classif.count("onedriveFundirDuplicatas(") == 4
    and "pularProj" not in _classif and "pularArea" not in _classif and "pularMaq" not in _classif and "pularTar" not in _classif
    and all(("of " + n + ")") in _classif for n in ["projetosFundidos", "areasFundidas", "maquinasFundidas", "tarefasFundidas"]))
chk("onedriveDuplicatasParaIgnorar so e chamada agora de dentro da fusao (antes: 4 chamadas diretas na classificacao; mais nenhum uso fora delas)",
    novo.count("onedriveDuplicatasParaIgnorar(") == 2)
chk("a pergunta unica existe e a segunda pergunta, com o 'manter na nuvem' que fazia o item voltar, saiu",
    novo.count("function confirmarExclusao(pergunta){") == 1 and novo.count("function apagarTambemNaNuvem(ids){") == 1
    and "perguntarApagarTambemNaNuvem" not in novo and "esquecerAssinaturasDeUpload" not in novo
    and "Cancelar = manter na nuvem" not in novo)
chk("os 8 pontos de exclusao do modulo simplificado perguntam por confirmarExclusao e gravam a lapide na hora",  # 24/12/2026: +1, Excluir de novo
    novo.count("if(!confirmarExclusao(") - novo.count("if(!confirmarExclusao(`Excluir da nuvem ") == 8 and novo.count("if(!confirmarExclusao(`Excluir da nuvem ") == 1   # 27/12/2026: a de Linhas de Vida e contada a parte
    and novo.count("apagarTambemNaNuvem(") == 9)
chk("a lapide continua sendo registrada pela MESMA funcao de antes (registrarLapidesExclusao) e com as mesmas travas na chegada",
    "registrarLapidesExclusao(ids)" in _corpoDe(novo, "apagarTambemNaNuvem")
    and ("registrarLapidesExclusao" in _ENTREGA_2412 or _so_funcao(novo, "registrarLapidesExclusao") == _so_funcao(orig, "registrarLapidesExclusao"))
    and _so_funcao(novo, "exclusaoEmMassaSuspeita") == _so_funcao(orig, "exclusaoEmMassaSuspeita")
    and ("aplicarLapidesNaArvore" in _ENTREGA_2412 or _so_funcao(novo, "aplicarLapidesNaArvore") == _so_funcao(orig, "aplicarLapidesNaArvore")))
chk("o freio de exclusao em massa e a regra 'quem editou depois da exclusao nao perde o trabalho' nao foram tocados",
    _so_funcao(novo, "lapideVenceDadosRemotos").replace("lapideGuardada(", "lapideDe(") == _so_funcao(orig, "lapideVenceDadosRemotos").replace("lapideGuardada(", "lapideDe("))  # 24/12/2026: so mudou de onde vem a data
chk("o motor central de envio nao foi alterado por esta entrega (so um comentario do modulo citava o nome antigo da pergunta)",
    _corpoDe(novo, "executarComConcorrencia") == _corpoDe(orig, "executarComConcorrencia")
    and _igual2312("onedriveSincronizarModulo"))

print("=== 182. SINCRONIZACAO DO CHECKLIST ENTRE APARELHOS; CABOS TODOS IPS; LINHA DE VARIOS VAOS (05/10/2026) ===")
chk("o Checklist tem pasta propria na nuvem, junto das outras (Backup/Checklist) e as fotos vao a parte, uma por arquivo",
    'const SUBPASTA_CHECKLIST = SUBPASTA_BACKUP + "/Checklist";' in novo and 'const SUBPASTA_CHECKLIST_FOTOS = SUBPASTA_BACKUP + "/Checklist/Fotos";' in novo
    and '"f_" + fid + ".txt"' in novo)
_sinc = novo[novo.index("async function sincronizarIncrementalOneDrive("):novo.index("async function sincronizarIncrementalOneDrive(") + 6000]
chk("a rodada do Checklist entra no ciclo automatico (sem derrubar as outras) e na sincronizacao manual",
    "chkSyncRes = await onedriveSincronizarChecklist(!!onProgresso)" in _sinc and re.search(r"const chkManual = await onedriveSincronizarChecklist\(true[^\n]*\);", novo) is not None
    and "if((cfgIA && cfgIA.recebeu) || (equipe && equipe.recebeu)) renderAdiavelSeDigitando();" in _sinc)
chk("so a lapide (exclusao feita de proposito) remove algo do aparelho: chkSyncRemoverLocal tem um unico ponto de chamada, dentro do ramo da lapide, e a lista de nomes que falha nao vira nuvem vazia",
    novo.count("chkSyncRemoverLocal(ctx, loc)") == 2 and "if(tomb && !mudou && tomb > tsLoc){" in novo
    and "if(!Array.isArray(nomes)){ res.erro = true; return res; }" in novo and "if(!(await onedriveObterToken())) return { mudou:false, erro:true };" in novo)
chk("as quatro exclusoes do Checklist (modelo, projeto, setor, linha) registram a lapide que viaja para os outros aparelhos",
    novo.count("chkSyncRegistrarRemocao(") >= 5 and "chkSyncRegistrarRemocao([alvoP.id]" in novo and "chkSyncRegistrarRemocao([alvoS.id]" in novo)
chk("alteracao dos dois lados nunca perde nada (a outra versao vira copia) e o que a pessoa digita durante o download nao e sobrescrito",
    "function chkSyncCopiarLocal(" in novo and "function chkSyncRotuloCopia(" in novo and "if(!atual || chkSyncSig(chkSyncVista(atual)) !== sigAntes) return false;" in novo
    and "res.conflitos++;" in novo)
chk("o Checklist nao introduz clone por texto (JSON.parse(JSON.stringify)) nem mexe nos modulos Completo e Simplificado: copias usam clonarCompartilhandoFotos",
    "clonarCompartilhandoFotos(loc.obj)" in novo and "clonarCompartilhandoFotos(payload)" in novo)
chk("tabela de cabos do catalogo SIVA 6x19 AF, IPS (15 diametros, nenhum estimado)",
    "const CHK_CABOS = [" in novo and novo[novo.index("const CHK_CABOS = ["):novo.index("const CHK_CABOS = [") + 2200].count("false]") + novo[novo.index("const CHK_CABOS = ["):novo.index("const CHK_CABOS = [") + 2200].count("true]") == 15 and novo[novo.index("const CHK_CABOS = ["):novo.index("const CHK_CABOS = [") + 2200].count("true]") == 0
    and 'grau: "IPS"' in novo and "EIPS" not in novo[novo.index("function chkCaboRuptura("):novo.index("function chkCaboRuptura(") + 700])
chk("o memorial do cabo calcula linha de varios vaos como a planilha (comprimento da linha, cabo no vao carregado J = L1 - C + L)",
    "const Lt = m.comprimento, nv = Lt / L, L1 = Ls * nv, J = L1 - Lt + L;" in novo and '["comprimento", "Comprimento total da linha (se tiver mais de um vão)", "m", ""],' in novo)

print("\n=== 182. LAUDO A4: PADRAO EM CONFIGURACOES x TROCA SO NO LAUDO + UNIR AREAS DO MESMO PROJETO (05/10/2026) ===")
_ini_mod = novo.find("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO")
_fim_mod = novo.find("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO")
def _corpoMod(nome):
    # funcoes do modulo de impressao sao indentadas (2 espacos): o fecho e uma chave nessa indentacao
    i = novo.find("  function " + nome + "(", _ini_mod)
    j = novo.find("\n  }", i)
    return novo[i:j + 4] if i >= 0 and j > i else ""
def _dentro(marca):
    p = novo.find(marca)
    return _ini_mod < p < _fim_mod
chk("a troca so deste laudo mora na memoria do modulo (let __lpOver) e todo o codigo novo esta DENTRO do bloco removivel",
    all(_dentro(m) for m in ["let __lpOver", "function lpOv(", "function logoPadrao(", "function assinaturaPadrao(", "function areaUnida(",
                             "function laudoAlvo(", "lpAbrirUnir(){", "lpAbrirLogoLaudo(){", "lpAbrirRodapeLaudo(){", "lpAbrirAssinaturaLaudo(){", "lpCardPadraoHtml(){"]))
chk("logo(), assinaturaLaudo() e rodapeTexto() consultam a troca do laudo ANTES do padrao; o padrao tem leitor proprio",
    "lpOv()" in _corpoMod("logo") and "lpOv()" in _corpoMod("assinaturaLaudo") and "lpOv()" in _corpoMod("rodapeTexto")
    and "c.logoLaudo" in _corpoMod("logoPadrao") and "__assinaturaLaudo" in _corpoMod("assinaturaPadrao")
    and "getMecseteConfig" not in _corpoMod("assinaturaLaudo"))
_blocoLaudo = novo[novo.find("    lpAbrirLogoLaudo(){"):novo.find('    /* ---------- CARTÃO "PADRÃO DOS LAUDOS"')]
chk("os modais 'deste laudo' nao gravam no padrao, no carimbo de sincronizacao, no banco nem no backup",
    len(_blocoLaudo) > 1000
    and all(x not in _blocoLaudo for x in ["getMecseteConfig().logoLaudo", "getMecseteConfig().rodapeLaudo", "mecseteEm", "marcarEquipeAlterada",
                                           "marcarAlterado", "assinaturaGravar", "__assinaturaLaudo =", "dbSet"])
    and "lpOverGarantir()" in _blocoLaudo)
chk("os editores do PADRAO seguem iguais (gravam na configuracao / na chave da assinatura) e o leitor do padrao da assinatura nao toca na configuracao",
    'getMecseteConfig().rodapeLaudo = el ? String(el.value||"").trim() : "";' in novo
    and "getMecseteConfig().logoLaudo = data;" in novo and "await assinaturaGravar(data);" in novo
    and _corpoMod("assinaturaPadrao").count("getMecseteConfig") == 0)
chk("Configuracoes ganhou o cartao 'Padrao dos laudos', protegido por typeof (sem o modulo de impressao a tela segue normal)",
    'typeof App.lpCardPadraoHtml === "function" ? App.lpCardPadraoHtml() : ""' in _corpoDe(novo, "screenSimplesConfigEmpresa")
    and "Padrão dos laudos (NR-12)" in novo)
chk("a tela de impressao abre os modais 'deste laudo' e tem Unir areas e Voltar tudo ao padrao; nao edita mais o padrao daqui",
    all(x in _corpoMod("telaImprimir") for x in ["App.lpAbrirLogoLaudo()", "App.lpAbrirRodapeLaudo()", "App.lpAbrirAssinaturaLaudo()", "App.lpAbrirUnir()", "App.lpVoltarPadraoTudo()"])
    and "App.lpAbrirLogo()" not in _corpoMod("telaImprimir") and "App.lpAbrirRodape()" not in _corpoMod("telaImprimir"))
chk("escolher outra area zera as areas unidas e as trocas so deste laudo (outro laudo = padrao)",
    "STATE.ui.lpAreasExtra = []; lpOverZerar(); __lpConcAreaId = null;" in novo)
chk("laudoAlvo junta so areas do MESMO projeto; lpGerar carrega/solta as fotos de cada area e o filtro de ocultos e o de sempre",
    "a.proj.id === principal.proj.id && extras.indexOf(a.area.id) >= 0" in _corpoMod("laudoAlvo")
    and "for(const areaDoLaudo of alvo.areas) await garantirFotosDe(areaDoLaudo);" in novo
    and "alvo.itens.filter(it=> !it.maquina.ocultoLaudo && !it.risco.ocultoLaudo)" in novo
    and "dadosDoc(alvo.proj, alvo.area, alvo.areas)" in novo)
chk("com uma area so o documento e identico ao de sempre: areaUnida so entra com 2 ou mais areas",
    "if(areas && areas.length > 1) area = areaUnida(areas);" in _corpoMod("dadosDoc"))
chk("o titulo do PDF com areas unidas junta os nomes; o de uma area so e o mesmo de antes",
    "if(alvo) document.title = nomeArquivoLaudo(alvo.proj, alvo.area);" in novo and 'areas.map(a=> a.nome||"Área").join(" + ")' in novo)
chk("o modulo de impressao continua removivel sem tocar em mais nada: nenhuma funcao nova dele e chamada de fora do bloco",
    all(novo.find(x, _fim_mod) < 0 for x in ["laudoAlvo(", "lpOverGarantir(", "areaUnida(", "logoPadrao(", "assinaturaPadrao("]))

print("\n=== 183. SEM LOGOTIPO = SEM NADA + DADOS DO RESPONSAVEL SO NESTE LAUDO (05/10/2026) ===")
chk("sem logotipo o A4 e o laudo da Linha de Vida saem sem marca (a marca em texto M7 MecSe7e deixou de ser o 'logotipo de reserva')",
    "MecSe7e" not in _corpoMod("marcaHtml") and 'return "";' in _corpoMod("marcaHtml")
    and "MecSe7e" not in _corpoDe(novo, "lclMarca"))
chk("com logotipo, marcaHtml continua devolvendo a imagem",
    '<img class="${classe}" src="${l}" alt="">' in _corpoMod("marcaHtml"))
chk("dadosDoc: troca de dados do responsavel entra so na copia do documento (Object.assign), a configuracao e o inspetor do cadastro nao sao tocados",
    "Object.assign({}, getMecseteConfig(), ovR.resp.m)" in _corpoMod("dadosDoc")
    and "const insp = inspetorDoProjeto(proj);" in _corpoMod("dadosDoc") and "insp: inspEf" in _corpoMod("dadosDoc"))
_blocoResp = novo[novo.find("    lpAbrirRespLaudo(){"):novo.find('    /* ---------- CARTÃO "PADRÃO DOS LAUDOS"')]
chk("o modal 'Responsavel deste laudo' guarda so o que difere do padrao e nunca grava no cadastro, na configuracao ou na sincronizacao",
    len(_blocoResp) > 1000 and "lpOverGarantir()" in _blocoResp
    and all(x not in _blocoResp for x in ["getMecseteConfig().", "marcarAlterado", "marcarEquipeAlterada", "mecseteEm", "dbSet", "gravarInspetorNoProjeto", "usuariosInspetores"]))
chk("a tela de impressao tem o botao Responsavel e a linha de aviso cita a troca",
    "App.lpAbrirRespLaudo()" in _corpoMod("telaImprimir") and '"dados do responsável"' in _corpoMod("telaImprimir"))

print("\n=== 184. NORMATIVO SAI DA PAGINA 2, SECOES FLUEM, DADOS DO PROJETO EDITAVEIS (06/10/2026) ===")
chk("a pagina 2 do laudo nao tem mais o capitulo Normativo nem o item no sumario",
    'ancora:"cap-normativo"' not in novo and 'lk("cap-normativo"' not in novo)
chk("as secoes do corpo so abrem pagina nova na primeira (quebrarAntes: i === 0)", novo.count("quebrarAntes: i === 0") >= 2)
chk("o projeto do Checklist tem caminho para editar os dados: lapis no cartao e botao Dados nos setores",
    "chkEditarProjeto(id){" in novo and "App.chkEditarProjeto('${id}')" in novo and "chkAbrirDadosProjeto()\">${ic('edit')} Dados" in novo)

chk("a lista de modelos mostra quantos projetos usam cada modelo", "const usoModelo = {};" in novo and "em uso</span>" in novo)

print("\n=== 185. USABILIDADE DO CHECKLIST: NAVEGACAO, REVISAO, LAUDO E PARECER NAO CONCLUSIVO (07/10/2026) ===")
chk("escolha do modulo sem emoji nos titulos e com o resumo de cada modulo",
    'cartao("checklist", "Linhas de vida",' in novo and "📋" not in novo[novo.index("function screenModuloSelect"):novo.index("function screenModuloSelect") + 3500] and "escapeHtml(cont[k])" in novo)
chk("lista de projetos: Continuar de onde parou, busca, filtro de status e hora da sincronizacao",
    "chkContinuarHtml()" in novo and "chkSetProjFiltro" in novo and "chkSyncInfoHtml()" in novo and "chkUltimaLinhaEmAndamento" in novo)
chk("lista de setores tem busca e filtro; setor pode ser editado",
    "chkSetSetFiltro" in novo and "chkEditarSetor(id){" in novo)
chk("a lixeira solta saiu dos cartoes de modelo, projeto, setor e linha: entrou o menu com as acoes escritas",
    all(("chkAcoesCartao('%s'," % t) in novo for t in ("modelo", "projeto", "setor", "linha")) and "chkMenuCartao(tipo, id){" in novo
    and "App.chkExcluirModelo('${m.id}')\">${ic('trash')}" not in novo and "App.chkExcluirLinha('${l.id}')\">${ic('trash')}" not in novo)
chk("o botao voltar dos dados do projeto volta para onde se estava", "__chkProjFormOrigem || \"checklist-projetos\"" in novo and "chkAbrirDadosProjeto()" in novo)
chk("revisar e finalizar: nao conformidades com motivo/foto/Corrigir e volta para a revisao",
    "chkNaoConformesHtml(l)" in novo and "chkIrDaRevisao(" in novo and "Voltar à revisão" in novo and "__chkDaRevisao = false;" in novo)
chk("finalizar a linha abre o laudo da linha (um caminho so), sem o rotulo (novo)",
    'toast("Checklist finalizado");\n    App.lclAbrir("checklist-linhas");' in novo and "Laudo da linha em capítulos (novo)" not in novo)
chk("laudo da linha: Gerar PDF, Normas de referencia, quadro Antes de imprimir e confirmacao ao imprimir com aviso",
    "Gerar PDF</button>" in novo and ("Normas de referência</button>" in novo or 'botao("Normas de referência", "App.lclAbrirTextos()")' in novo) and "lclAvisosHtml(l)" in novo and "Antes de imprimir:" in novo)
chk("parecer NAO CONCLUSIVO quando sobra item sem resposta (critica continua INAPTA)",
    'inconclusivo: { rot:"NÃO CONCLUSIVO"' in novo and 'return "inconclusivo";' in novo and "lclSemResposta(linha)" in novo)

print("\n=== 186. RESPOSTA COM UM TOQUE + PROXIMA SECAO PENDENTE + LAUDOS EM LOTE (07/10/2026) ===")
chk("o cartao fechado do item tem os botoes de resposta (um toque) e o cartao aberto nao os repete",
    "chkRespostaRapida(itemId, status){" in novo and "App.chkRespostaRapida('${item.id}','${k}')" in novo and 'const respostaRapida = aberto ? ""' in novo and 'data-item="${item.id}"' in novo)
chk("depois de responder, a tela rola ate o proximo item sem resposta; Nao atende abre o item",
    "chkRolarParaProximoItem(itemId);" in novo and "function chkRolarParaProximoItem(" in novo and 'STATE.ui.chkItemAberto = ie.conforme === "naoAtende" ? itemId : null;' in novo)
chk("secao: N de M respondidos, marcar restantes como Atende (com confirmacao) e botao Proxima secao com pendencia",
    "chkMarcarRestantesAtende(secaoId){" in novo and "chkAbrirConfirmacao('Marcar os restantes como \"Atende\"?'" in novo and "chkRodapeSecaoHtml(l, idx, totalAbas)" in novo and "Próxima seção com pendência" in novo)
chk("laudos em lote: um PDF com varias linhas, cada laudo com os proprios destinos de link, e botoes nas listas de linhas e de setores",
    "async lclLote(escopo){" in novo and "async lclGerarDe(proj, setor, l){" in novo and "lclImprimirPartes(partes, titulo){" in novo
    and "App.lclLote('setor')" in novo and "App.lclLote('projeto')" in novo and 'const pre = k ? "imp" + k + "-" : "imp-"' in novo)

print("\n=== 187. LAUDOS EM LOTE COM ESCOLHA + TEXTOS-BASE DO LAUDO SINCRONIZAM (07/10/2026) ===")
chk("laudos em lote: lista com caixa por linha (marcar/desmarcar todos, contagem no botao) e geracao so das escolhidas",
    "lclLoteTodos(on){" in novo and "lclLoteContar(){" in novo and "lclLoteGerar(escopo){" in novo and "lclLoteExecutar(escopo, ids){" in novo and 'data-lote="${l.id}" data-setor="${s.id}" checked' in novo)
chk("os textos-base do laudo viajam como arquivo proprio (t_), com carimbo na edicao e na lista de entidades da rodada",
    'tipo:"t", id:"textos"' in novo and "[mpslt]" in novo and 'if(tipo === "t"){ ns.textos = obj; return "ok"; }' in novo and '["m", "t", "p", "s", "l"]' in novo and novo.count("STATE.checklists.textos.atualizadoEm = agoraSync();") == 2)
chk("antes de montar/imprimir/escolher laudos o app busca novidades da nuvem (com limite de tempo) e a previa se refaz",
    "async lclSincronizarAntes(){" in novo and "await App.lclSincronizarAntes();" in novo and novo.count("await App.lclSincronizarAntes();") >= 2 and "a prévia do laudo foi montada com dados que acabaram de mudar" in novo)

print("\n=== 188. CORRIGIR NA REVISAO DE LINHA FINALIZADA REABRE A LINHA (07/10/2026) ===")
chk("chkIrDaRevisao reabre a linha finalizada antes de ir ao preenchimento (que redirecionava ao laudo em branco)",
    'if(lin && lin.status === "finalizado"){' in novo and "Linha reaberta para correção; finalize de novo ao terminar" in novo)

print("\n=== 189. REVISAO: ITENS SEM RESPOSTA NO TOPO E CLICAVEL (07/10/2026) ===")
chk("o cartao Itens sem resposta vem antes do Resumo e leva ao primeiro item sem resposta",
    "const cartaoPend = " in novo and "${cartaoPend}\n  ${cartaoMemorial}\n" in novo and "chk-pend-card" in novo and "primeiroPend = [si, pend[0].id]" in novo)

print("\n=== 190. SAI O LAUDO ANTIGO DO PROJETO (07/10/2026) ===")
chk("nenhum atalho leva ao laudo antigo (checklist-laudo): setores abre o lote, finalizado vai para a revisao",
    "App.go('checklist-laudo')" not in novo and 'go("checklist-laudo")' not in novo and "onclick=\"App.lclLote('projeto')\"" in novo and 'if(STATE.ui.screen === "checklist-laudo") STATE.ui.screen' in novo)

print("\n=== 191. ANTES DE IMPRIMIR AVISA TODOS OS DADOS EM BRANCO DO LAUDO (07/10/2026) ===")
chk("o quadro Antes de imprimir lista os campos em branco do projeto e da empresa que o laudo mostra",
    "Dados do projeto em branco no laudo:" in novo and "Dados da empresa e do responsável técnico em branco no laudo:" in novo and '["solicitanteCpfCnpj", "CPF/CNPJ"]' in novo and '["numeroDocumento", "nº do documento"]' in novo)

print("\n=== 184. LAUDO A4: IMPRIMIR COMO RASCUNHO + ESPACO NA CONCLUSAO (07/10/2026) ===")
_i0 = novo.find("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO"); _i1 = novo.find("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO")
chk("tudo do Rascunho vive DENTRO do bloco removivel de impressao",
    all(_i0 < novo.find(m) < _i1 for m in ["let __lpRascunho", "function marcaDaguaHtml(", "function lpMdEstilo(", "lpToggleRascunho(){", ".lp-marca-dagua{", ".lp-esp-concl{"]))
chk("a marca d'agua tem 9 marcas, inclina, 30% de opacidade e nao ocupa espaco (posicao absoluta, fora do corpo da pagina)",
    "i < 9" in _corpoMod("marcaDaguaHtml") and "rotate(-35deg)" in novo and "opacity:.3;z-index:50" in novo
    and "position:absolute;top:0;left:0;right:0;bottom:0" in novo)
chk("com logo alternam logo e texto; sem logo todas sao texto; a imagem nao e repetida em cada marca",
    "(comLogo && i % 2 === 0)" in _corpoMod("marcaDaguaHtml") and "base64" not in _corpoMod("marcaDaguaHtml") and 'id = "lpMdLogoStyle"' in novo)
chk("montarDoc: corpo da pagina identico ao de antes; a marca so entra com o Rascunho ligado",
    '<div class="lp-corpo">${p.blocos.map(b=>b.html).join("")}</div>' in _corpoMod("montarDoc") and "${__lpRascunho ? marcaDaguaHtml() : \"\"}" in _corpoMod("montarDoc"))
chk("o Rascunho e so de sessao: lpToggleRascunho nao grava nada e a tela tem o botao",
    "marcarAlterado" not in novo[novo.find("    lpToggleRascunho(){"):novo.find("    lpToggleModoOcultar(){")]
    and "App.lpToggleRascunho()" in _corpoMod("telaImprimir"))
chk("a Conclusao ganhou o espaco de 2 linhas antes da tabela",
    '<div class="lp-conc">${texto}</div><div class="lp-esp-concl"></div>` }];' in novo)   # 09/11/2026: o cabecalho foi para a primeira linha

print("\n=== 185. SELO 'FOTOS' PROCURA NA NUVEM + SELO DE EXCLUSOES SEGURADAS (07/10/2026) ===")
_bf = _corpoDe(novo, "onedriveBaixarFotosDeItem")
chk("sem pendente o toque no selo de fotos varre a nuvem e so entao fala; a frase que afirmava sem olhar saiu",
    "await sincronizarDownloadOneDriveUmaPassada();" in _bf and "ainda não subiram do outro aparelho — elas ficam" not in novo
    and "Não achei as fotos deste item na nuvem agora" in _bf)
chk("o caminho com pendente (baixar o pacote) continua o mesmo",
    "onedriveBaixarTexto(pend.caminho)" in _bf and re.search(r"onedriveMesclarItemNovo\((?:pend|onedriveTamanhoDoLido\(pend, texto\)), dados\)", _bf) is not None)
chk("o freio de exclusao em massa em si nao mudou (so ganhou um contador para o selo)",
    ("aplicarLapidesNaArvore" in _ENTREGA_2412 or _corpoDe(novo, "aplicarLapidesNaArvore") == _corpoDe(orig, "aplicarLapidesNaArvore"))
    and _corpoDe(novo, "exclusaoEmMassaSuspeita") == _corpoDe(orig, "exclusaoEmMassaSuspeita")
    and "__exclusoesSegurasItens = res.bloqueados > 0 ? res.itens : 0;" in novo)
chk("o selo 'N exclusoes a confirmar' existe, perde para falha de envio e o toque pede confirmacao antes de aplicar",
    "exclusões a confirmar" in _corpoDe(novo, "chipSyncHtml") and "falhasEnvio === 0 && __exclusoesSegurasItens > 0" in _corpoDe(novo, "chipSyncHtml")
    and "if(!confirm(`Outro aparelho excluiu" in novo)

print("\n=== 186. SITUACAO POR MEDIDA NA MITIGACAO EXISTENTE (07/10/2026) ===")
chk("as funcoes novas existem uma vez cada e o par antigo (medidaExistenteSituacao / Ressalva) continua sendo o padrao de toda medida sem situacao propria",
    all(novo.count("function " + f + "(") == 1 for f in ["itensExistentesDe", "temSituacaoPorMedida", "situacaoDaMedida", "situacaoGeralExistente", "definirSituacaoMedida", "medidaTextoExistentePorMedida", "medidaSitPorMedidaHtml"])
    and "(r && r.medidaExistenteSituacao) || \"ok\"" in _corpoDe(novo, "situacaoDaMedida"))
chk("risco sem situacao por medida: o texto antigo (citacoes agrupadas no fim) esta no mesmo lugar, intacto",
    "if(temSituacaoPorMedida(r)) return medidaTextoExistentePorMedida(r);" in _corpoDe(novo, "medidaTextoExistenteMulti")
    and 'const citacao = refs.length ? (" " + sit.frase + " na " + refs.join(" e na ") + ".") : "";' in _corpoDe(novo, "medidaTextoExistenteMulti"))
chk("as citacoes de norma continuam vindo da MESMA biblioteca (medidaReferencia); nenhuma norma nova foi escrita nesta entrega",
    "medidaReferencia(it.m)" in _corpoDe(novo, "medidaTextoExistentePorMedida") and _corpoDe(novo, "medidaReferencia") == _corpoDe(orig, "medidaReferencia")
    and novo.count("const BIBLIOTECA_MEDIDAS") == 1 and _corpoDe(novo, "medidaPorChave") == _corpoDe(orig, "medidaPorChave"))
chk("os dois blocos de tela (rascunho do risco e revisao do laudo) mostram uma linha por medida quando ha 2 ou mais",
    novo.count("itensExistentesDe(r).length >= 2 ? medidaSitPorMedidaHtml(r,") == 2
    and "onDraftMedidaExistentePM(i, campo, valor){" in novo and "laudoSetMedidaExistentePM(rid, i, campo, valor){" in novo)
chk("laudo impresso, planilha e entradas da IA entendem a situacao por medida",
    "situacaoGeralExistente(r).k" in novo and "medExistGeral" in novo and "Situação de CADA medida em relação à norma" in novo
    and "function situacaoExistenteParaMostrar(" in novo)

print("\n=== 192. FOTOS NUMERADAS PELA SECAO E CAPA COM O QUADRO JUNTO DA FOTO (08/10/2026) ===")
chk("fotos do laudo numeradas pela secao (3.4.1) na legenda, na citacao do texto e na janela de fotos",
    "function chkCitarFotos(nums, pref, faixa){" in novo and "function lclNumeroSecao(linha, secaoId){" in novo and "chkNarrativaSecao(s, l, sub.num)" in novo and 'n: sub.num + "." + (k + 1)' in novo and "prefSec ? prefSec" in novo)
chk("capa com foto: o quadro de dados fica logo abaixo da foto (nao mais absoluto no rodape)",
    ".lcl-capa-txt.com-foto .lcl-capa-tab{margin-top:${Math.round(12*LCL_MM)}px}" in novo and "bottom:${Math.round(27*LCL_MM)}px;width:calc" not in novo)

print("\n=== 193. FINALIZAR COM CONFERENCIA + QUADRO DE NAO CONFORMIDADES SEM QUADRADO CINZA (07/10/2026) ===")
chk("Finalizar checklist abre a conferencia quando ha incoerencia (nao atende sem motivo, motivo sem texto/acao, sem resposta, memorial)",
    "function chkIncoerencias(l){" in novo and "const inc = chkIncoerencias(l);" in novo and "chkAbrirConferencia(inc){" in novo and "chkFinalizarConfirmado(){" in novo and "Está certo, finalizar" in novo)
chk("o quadro de nao conformidades nao usa mais o quadrado cinza 'sem foto': a coluna some ou fica o texto discreto",
    "lcl-ncr sem-im" in novo and "Sem registro fotográfico" in novo and "<span>sem foto</span>" not in novo)

print("\n=== 194. SEM FOTO CONFIRMADO, NOTA OPCIONAL COM MOTIVO E CAIXA DA NOTA LARGA (07/10/2026) ===")
chk("botao Sem foto (com confirmacao) antes de Galeria e Tirar foto; sem foto confirmado nao e pendencia",
    "chkSemFoto(itemId){" in novo and "!temFoto && !itemExec.semFoto" in novo and novo.index("Sem foto</button><button class=\"btn btn-secondary\" onclick=\"App.chkTirarFoto('${item.id}',true)") > 0 and "item.semFoto = false;" in novo and "Sem foto (confirmado)" in novo)
chk("a nota so e cobrada quando o modelo nao tem motivos, e a caixa da nota ocupa a largura do cartao",
    "if(!modeloTemMotivos && !(itemExec.observacao||\"\").trim()) faltas.push(\"nota\");" in novo and ".chk-item-detail textarea{width:100%;" in novo)

print("\n=== 195. NORMAS POR TIPO DE LINHA, CREA SO COM ART E ALTURA MINIMA DO TALABARTE (07/10/2026) ===")
chk("normas de referencia padrao agrupadas por tipo de linha (gerais, rigidas, flexiveis, verticais) com subtitulo ###",
    '"### Normas gerais (todos os tipos de linha de vida)"' in novo and '"### Linhas de vida horizontais rígidas (viga ou trilho)"' in novo and '"### Linhas de vida horizontais flexíveis (cabo de aço)"' in novo and '"### Linhas de vida verticais"' in novo and 'class="lcl-h4"' in novo)
chk("a frase do CREA so sai com ART e as condicoes de uso da viga citam a altura minima do talabarte e do trava-quedas",
    'proj.art ? `<p class="lcl-par" style="margin-top:14px">Relatório documentado perante o CREA na ART nº' in novo and "talabarte <b>${f(c.Hp1)} m</b>; trava-quedas <b>${f(c.Hp2)} m</b>" in novo)

print("\n=== 196. MEMORIAL: ZLQ ATENDE E CONCLUSAO DO DIMENSIONAMENTO (07/10/2026) ===")
chk("o memorial diz ZLQ ATENDE / ZLQ NAO ATENDE e conclusao do dimensionamento, sem parecer de aptidao",
    'ok ? "ZLQ ATENDE" : "ZLQ NÃO ATENDE"' in novo and "<b>Conclusão do dimensionamento.</b>" in novo and "não substitui o parecer da Conclusão" in novo)
# 13/10/2026 (revisão do cálculo, item A4): o veredito de cada EQUIPAMENTO passa a dizer "PODE USAR / NÃO PODE USAR" em
# linguagem simples; o parecer de aptidão da linha continua só na Conclusão ("não substitui o parecer da Conclusão").

print("\n=== 197. SECAO DO LAUDO: FAIXA DE FOTOS NO TOPO, CONFORMES E PENDENCIAS EM BLOCOS (07/10/2026) ===")
chk("secao do laudo: faixa de ate 6 fotos (max 3 por linha) dos itens que atendem, conformes num paragrafo, pendencias em bloco com fotos ao lado",
    'lcl-ftopo c${colsTopo}' in novo and "okImgs.slice(0, 6), sobraFotos = okImgs.slice(6)" in novo and "colsTopo = nTopo === 1 ? 1 : (nTopo === 4 ? 2 : Math.min(3, nTopo))" in novo and 'class="lcl-pend"' in novo and ".lcl-ftopo{" in novo)
chk("numeracao das fotos: itens que atendem primeiro (nOk), depois as pendencias; citacao em faixa so para os conformes",
    "return { fotos, porItem, porMotivo, objetos, nOk };" in novo and "function chkCitarFotos(nums, pref, faixa){" in novo and "chkCitarFotos(Array.from({ length: nOk }" in novo)
chk("nao atende sem texto de motivo nunca some do laudo: entra pelo numero do item, norma, fotos e nota (sem a pergunta)",
    "return { agg: " in novo and "nota do inspetor: ${escapeHtml(nota)}" in novo)

print("\n=== 198. SETOR SEM MENU DE TRES PONTOS (07/10/2026) ===")
chk("cartao do setor sem o menu; exclusao dentro da edicao do setor e volta para a lista",
    'return extra + (tipo === "setor" ? "" : chkBotaoMenu(tipo, id));' in novo and "Excluir este setor</button>" in novo and 'if(STATE.ui.screen === "checklist-setor-form") go("checklist-setores"); else render();' in novo)

print("\n=== 199. SINCRONIZACAO: MESCLA DE LINHA SEM DISCORDANCIA, DETECCAO POR CONTEUDO E JUNCAO DAS COPIAS (07/10/2026) ===")
chk("conflito de linha sem discordancia: junta as duas versoes numa so (uniao de respostas, notas, motivos e fotos), sem copia",
    "function chkSyncMesclarLinha(a, b){" in novo and "function chkSyncDivergencias(a, b){" in novo and 'if(loc.tipo === "l" && !chkSyncDivergencias(loc.obj, payload.obj).length){' in novo and "{ payload, mesclar: true }" in novo and "if(opc.mesclar && loc){" in novo)
chk("a mudanca e detectada pelo conteudo (sem carimbos): visto guarda sigc e o visto antigo e completado",
    "function chkSyncVisto(ts, vista){" in novo and "function chkSyncMudou(e, v){" in novo and "const mudou = !semente && chkSyncMudou(loc, v);" in novo and "sigc: chkSyncSig(vista, true) };" in novo)
chk("copias (versao de ...) que nao discordam do original sao juntadas uma vez por aparelho, com ponto de restauracao antes",
    "function chkConsolidarCopiasLinhas(estado, soContar){" in novo and "chkCopiasConsolidadas" in novo and 'salvarPontoDeRestauracao("Antes de juntar as cópias de linhas de vida")' in novo)
chk("reabrir uma linha finalizada ao corrigir pede confirmacao (so olhar nao muda a linha)",
    'chkAbrirConfirmacao("Reabrir a linha para corrigir?"' in novo)

print("\n=== 200. SINCRONIZACAO: PROJETO E SETOR SE SOMAM CAMPO A CAMPO (07/10/2026) ===")
chk("conflito de projeto/setor: campo preenchido vence o em branco; os dois preenchidos e diferentes, vale o do carimbo mais novo",
    'if(loc.tipo === "p" || loc.tipo === "s"){' in novo and "const remNovo = rem.ts > (loc.obj.atualizadoEm || 0);" in novo and "if(vazio(l) || (remNovo && JSON.stringify(l) !== JSON.stringify(r))) loc.obj[k] = r;" in novo)

print("\n=== 201. DADOS DO PROJETO: SALVA SOZINHO E AVISA (07/10/2026) ===")
chk("o formulario do projeto diz que salva na hora, mostra a hora do ultimo salvamento e avisa ao sair; botao so leva aos setores",
    "salvo na hora, sem precisar de botão" in novo and 'id="chkPfSalvo"' in novo and "Salvo neste aparelho às" in novo and 'toast("Dados do projeto salvos")' in novo and "Salvar e ver setores" not in novo)

print("\n=== 202. COPIAS: JUNCAO A CADA SINCRONIZACAO (07/10/2026) ===")
chk("a juncao das copias roda a cada sincronizacao (com contagem previa e ponto de restauracao antes de mexer)",
    "function chkConsolidarCopiasLinhas(estado, soContar){" in novo and "chkConsolidarCopiasLinhas(STATE, true).fundidas" in novo and "if(soContar){ res.fundidas++; return; }" in novo and "if(!STATE.ui.chkCopiasConsolidadas){" not in novo)

print("\n=== 203. COPIAS: BRANCO PROPOSITAL NAO E PREENCHIDO (07/10/2026) ===")
chk("a juncao de copias nao preenche sozinha um item em branco de um original quase completo",
    "const copiaTemMais = " in novo and "chkSyncRespondidos(orig) * 2 >= chkSyncRespondidos(c)" in novo)

print("\n=== 204. LAUDO PAGINA 2: COLUNA DIREITA E DATAS DD/MM/AAAA (07/10/2026) ===")
chk("pagina 2 do laudo: coluna da direita mais a direita e data/validade em DD/MM/AAAA",
    ".lcl-campos{display:grid;grid-template-columns:1.45fr 1fr;" in novo and '["Data da Inspeção", proj.dataInspecao ? lclDataBR(proj.dataInspecao) : ""]' in novo and '["Validade da Inspeção", proj.validadeInspecao ? lclDataBR(proj.validadeInspecao) : ""]' in novo)

print("\n=== 205. CARTAO DA LINHA: RESUMO E FOTOS DO LAUDO (07/10/2026) ===")
chk("o cartao da linha mostra atendem/nao atendem/N-A e as fotos do laudo em conformidade e nao conformidade, mantendo os pendentes",
    "function chkResumoCardLinha(l){" in novo and "${r.atende} atendem" in novo and "${r.naoAtende} não atendem" in novo and "de conformidade</span>" in novo and "de não conformidade</span>" in novo and "${c.pendente>0 ? `<span class=\"stat-pill alert pend\">" in novo and "para responder</span>" in novo)

print("\n=== 206. LAUDO: SEM A PERGUNTA DO CHECKLIST NO CORPO; SECAO SO COM NAO SE APLICA (07/10/2026) ===")
chk("nao atende sem texto de motivo vira uma frase pelo numero do item e norma, sem repetir a pergunta do checklist",
    "return { agg: " in novo and "Não atendem os requisitos dos itens" in novo and "atende o requisito do item" in novo and 'Não atende: ${escapeHtml(String(it.descricao' not in novo)
chk("secao com todos os itens 'nao se aplica' tem mensagem propria",
    "Todos os itens desta seção foram marcados como não se aplicam a esta linha de vida." in novo and "const todosNa = " in novo)

print("\n=== 187. PROJETO ARQUIVADO FORA DA ABA AREAS E DO ESCOPO DO LAUDO (09/10/2026) ===")
chk("a aba Areas lista so projetos ativos e o escopo do laudo (getAreasSelecionadasExport) ignora areas de projeto arquivado",
    "const projetos = projetosAtivosDoAparelho().slice().sort(" in _corpoDe(novo, "laudoAbaAreas")
    and "projetosAtivosDoAparelho().forEach(p=>p.areas.forEach(a=>todasAreaIds.push(a.id)));" in _corpoDe(novo, "getAreasSelecionadasExport"))
chk("arquivar continua sendo so um filtro de tela/escopo: projetoArquivado e projetosAtivosDoAparelho nao mudaram e nada e apagado",
    _corpoDe(novo, "projetoArquivado") == _corpoDe(orig, "projetoArquivado")
    and _corpoDe(novo, "projetosAtivosDoAparelho") == _corpoDe(orig, "projetosAtivosDoAparelho")
    and "splice(" not in _corpoDe(novo, "getAreasSelecionadasExport"))

print("\n=== 188. ABA AREAS: BOTOES DO PROJETO NO TOPO DO CARD (09/10/2026) ===")
_ar = _corpoDe(novo, "laudoAbaAreas")
chk("'Todas deste projeto' e 'Nenhuma' ficam no topo do card (depois do titulo, antes da barra e da lista) e uma vez so",
    _ar.count("App.selecionarAreasDoProjetoExport('${p.id}')") == 1 and _ar.count("App.desmarcarAreasDoProjetoExport('${p.id}')") == 1
    and _ar.index('<span class="stat-pill">') < _ar.index("App.selecionarAreasDoProjetoExport('${p.id}')") < _ar.index("laudoStatusSoma(areas.map(laudoStatusTextosArea))") < _ar.index("areas.map(a=>{"))

print("\n=== 189. COERENCIA LAUDO x APP: EXPOSICAO PREVISTA E SITUACAO DA MITIGACAO (21/10/2026) ===")
chk("o laudo mostra so o titulo 'Mitigação existente' (sem situacao); a regra de situacao continua para Revisao e IA",
    novo.count("function situacaoExistenteParaMostrar(") == 1
    and "itensExistentesDe(r).length === 0 && !r.medidaExistenteSituacao" in _corpoDe(novo, "situacaoExistenteParaMostrar")
    and 'lpFx("div", "lp-rc-rot", "rc.existente", "Mitigação existente")' in novo and "Mitigação existente — ${esc(sitDef.rot)}" not in novo)
chk("quadro da Revisao e entradas da IA seguem a mesma regra (sem 'Atende' sem o que julgar)",
    "${situacaoExistenteParaMostrar(r) ? `<span class=\"laudo-quadro-sit\"" in novo
    and "const sitKIA = situacaoExistenteParaMostrar(r);" in novo and "if(situacaoExistenteParaMostrar(r)){" in novo)
chk("o quadro previsto do laudo mostra so o valor previsto de F e P (decisao de 21/10/2026)",
    '<span class="lp-prev-txt">${esc(plrPrevValor(it, "exposicao") || "—")}</span>' in novo and "function lpDeAte(" not in novo)
chk("a Revisao avisa da previsao de F/P e permite desfazer, com confirmacao; o calculo do PLr previsto nao mudou",
    "${prefixo !== \"draft\" ? plrAvisoPrevisaoHtml(r, tarefa) : \"\"}" in novo and "laudoDesfazerPrevisaoPLr(rid){" in novo
    and _corpoDe(novo, "plrPrevistoDoItem") == _corpoDe(orig, "plrPrevistoDoItem")
    and _corpoDe(novo, "plrPrevAplicar") == _corpoDe(orig, "plrPrevAplicar")
    and _corpoDe(novo, "plrExigido") == _corpoDe(orig, "plrExigido"))

print("\n=== 190. LAUDO A4 COM OU SEM PLr (26/10/2026) ===")
_i0 = novo.find("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO"); _i1 = novo.find("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO")
chk("tudo do 'sem PLr' vive dentro do bloco removivel e a escolha fica no projeto",
    all(_i0 < novo.find(m) < _i1 for m in ["let __lpSemPLr", "lpToggleSemPLr(){", "__lpSemPLr = !!(alvo.proj && alvo.proj.laudoOcultarPLr);"]))
chk("os quatro pontos de PLr do laudo obedecem ao botao (equipamento, risco, previsto, normativo)",
    '${__lpSemPLr ? "" : `<div class="lp-apr-plr">' in novo and novo.count('${__lpSemPLr ? "" : `<div class="lp-rc-plr">') == 2
    and '${__lpSemPLr ? "" : `${lpFx("li", "", "norm.li2", `ABNT NBR 14153:2022' in novo)
chk("o calculo do PLr nao mudou",
    _corpoDe(novo, "plrExigido") == _corpoDe(orig, "plrExigido") and _corpoDe(novo, "plrPrevistoDoItem") == _corpoDe(orig, "plrPrevistoDoItem"))

print("\n=== 191. TELA INICIAL SEM O NR-12 COMPLETO (26/10/2026) ===")
_sm = _corpoDe(novo, "screenModuloSelect")
chk("so Linhas de vida e Apreciação de Risco - NR-12 na escolha de modulo",
    'cartao("simplificado", "Apreciação de Risco - NR-12",' in _sm and 'cartao("completo"' not in _sm and _sm.count("${cartao(") == 2)
chk("o modulo Completo continua no arquivo (oculto, nao removido)",
    "function screenProjetos(" in novo and 'if(m==="completo") go("projetos");' in novo)
chk("abrir o app parado no Completo volta para a escolha de modulo",
    'if(novoEstado.modulo==="completo") novoEstado.modulo = null;' in novo)

print("\n=== 192. LAYOUT DA APRECIACAO DE RISCO -- BARRAS E BOTOES (26/10/2026) ===")
_bn = _corpoDe(novo, "bottomNavS")
chk("barra de baixo: Modulos e o ultimo item", "App.trocarModulo()" in _bn and _bn.index("App.trocarModulo()") > _bn.index("App.go('simples-config')"))
chk("o atalho de risco continua no centro da barra de baixo (escolha A2)", "App.abrirQuickAddRisco()" in _bn and "bottomnav-center" in _bn)
chk("nenhuma tela da Apreciacao de Risco desenha o botao redondo direto (passa por sFabNovo)",
    all('class="fab-wrap"' not in _corpoDe(novo, n) and "sFabNovo(" in _corpoDe(novo, n) for n in ["screenSimplesProjetos", "screenSimplesAreas", "screenSimplesMaquinas", "screenSimplesTarefas", "screenSimplesRiscos"]))
chk("as janelas de criar e editar sao as mesmas de antes (nenhuma acao nova inventada)",
    all(novo.count(x) >= orig.count(x) for x in ["App.abrirModalProjetoS(", "App.abrirModalAreaS(", "App.abrirModalMaquinaS(", "App.abrirModalTarefaS(", "App.abrirModalRiscoS("]))
# 23/12/2026: a tela de validação da revisão (Linhas de vida) acrescenta a ela mesma em topBarChk (título e voltar)
# e em chkLarguraTela; fora essas linhas, as funções continuam byte a byte.
def _semValidar(txt):
    txt = (txt or "").replace('"checklist-config-calculo", "checklist-validar"', '"checklist-config-calculo"')
    return "\n".join(x for x in txt.split("\n") if "checklist-validar" not in x)
# 27/12/2026: a barra e as Configuracoes ganharam, cada uma, UMA linha de proposito (aviso e botao de versao nova). O resto segue byte a byte.
def _semVersao266(txt):
    return "\n".join(x for x in txt.split("\n") if x.strip() != "${avisoVersaoNovaHtml()}").replace("\n  ${versaoProcurarHtml()}", "")
chk("Linhas de vida intocado: topBarChk e bottomNavChk byte a byte, fora a linha do aviso de versao",
    _corpoDe(novo, "topBarChk").count("${avisoVersaoNovaHtml()}") == 1 and _semVersao266(_semValidar(_corpoDe(novo, "topBarChk"))) == _semVersao266(_semValidar(_corpoDe(orig, "topBarChk"))) and _corpoDe(novo, "bottomNavChk") == _corpoDe(orig, "bottomNavChk"))

print("\n=== 193. LAYOUT DA APRECIACAO DE RISCO -- CONFIGURACOES (26/10/2026) ===")
_cf = _corpoDe(novo, "screenSimplesConfig")
chk("Configuracoes em secoes com as linhas do padrao (.chk-cfg-item)",
    all(x in _cf for x in ["Conta e aparelho", "Acompanhamento", "${configAparenciaHtml()}", "Versão ${APP_BUILD}"]) and _cf.count("chk-cfg-item") == 4)
chk("os quatro destinos de antes continuam",
    all(x in _cf for x in ["App.go('simples-config-backup')", "App.go('simples-config-empresa')", "App.go('simples-laudo')", "App.go('simples-config-relatorio')"]))
chk("Linhas de vida intocado: screenChkConfig byte a byte, fora a linha do botao de versao",
    _corpoDe(novo, "screenChkConfig").count("${versaoProcurarHtml()}") == 1 and _semVersao266(_corpoDe(novo, "screenChkConfig")) == _semVersao266(_corpoDe(orig, "screenChkConfig")))

print("\n=== 194. LAYOUT DA APRECIACAO DE RISCO -- LISTAS E LARGURA (26/10/2026) ===")
chk("telas da Apreciacao de Risco usam as classes de largura do Linhas de vida (sem CSS novo de largura)",
    "${sLarguraTela(s)}" in _corpoDe(novo, "renderSimplificado") and novo.count(".screen.chk-largo{") == orig.count(".screen.chk-largo{"))
chk("lapis nos 5 tipos de cartao", novo.count('class="card-edit-btn" data-card-role="edit"') == 3 and novo.count("s-com-lapis ${selClass(") == 3)
chk("menus dos cartoes (com Excluir) intocados",
    all((n in _ENTREGA_2312 or _corpoDe(novo, n) == _corpoDe(orig, n)) for n in ["abrirMenuAcoes"]) and novo.count('label:"Excluir projeto"') == orig.count('label:"Excluir projeto"'))
chk("arrastar com uma coluna usa a mesma conta de antes",
    "const meio = ds.rects[i].rect.top + ds.rects[i].rect.height/2;\n    if(finalY < meio){ novoIndex = i; break; }" in _corpoDe(novo, "finalizarDragGenerico"))
chk("Linhas de vida intocado: chkAcoesCartao, chkLarguraTela e screenChkSetores byte a byte",
    # 30/12/2026: o lapis da linha abre o checklist de campo tambem na finalizada (chkAbrirCampo); fora isso, igual
    all(_semValidar(_corpoDe(novo, n)).replace("App.chkAbrirCampo('','${id}')", "App.chkAbrirLinha('${id}')") == _semValidar(_corpoDe(orig, n)).replace("App.chkAbrirCampo('','${id}')", "App.chkAbrirLinha('${id}')") for n in ["chkAcoesCartao", "chkLarguraTela", "screenChkSetores"]))

print("\n=== 195. LAYOUT DA APRECIACAO DE RISCO -- LAUDO A4 (26/10/2026) ===")
_mi = novo.find("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO — BLOCO REMOVÍVEL"); _mf = novo.find("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO")
_fora = novo[:_mi] + novo[_mf:]
chk("fora do bloco de impressao, so o gancho protegido da barra de cima (o bloco continua removivel)",
    _fora.count("App.lpTopoS") == 2 and 'typeof App.lpTopoS === "function"' in _fora and "lpNavegar" not in _fora and "lpAjustes" not in _fora)
def _fnMod(txt, nome):
    i = txt.find("  function " + nome + "(", txt.find("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO"))
    if i < 0: i = txt.find("  async function " + nome + "(", txt.find("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO"))
    j = txt.find("\n  }", i)
    return txt[i:j + 4] if i >= 0 and j > i else None
# 28/10/2026: esta checagem comparava com a entrega de 26/10 tambem blocoCapa,
# dadosDoc, lpGerar e lpImprimir. A edicao direto no laudo (secao 200) mexe
# nessas quatro de proposito; a montagem e a paginacao seguem as mesmas.
chk("a montagem e a paginacao do laudo seguem as mesmas (montarDoc e paginar byte a byte)",
    all(_fnMod(novo, n) is not None and _fnMod(novo, n) == _fnMod(orig, n) for n in ["montarDoc", "paginar"]))
chk("Linhas de vida intocado: screenChkLaudoLinha e o CSS do laudo em capitulos byte a byte",
    _corpoDe(novo, "screenChkLaudoLinha") == _corpoDe(orig, "screenChkLaudoLinha")
    and novo[novo.find("const LCL_CSS = `"):novo.find("`", novo.find("const LCL_CSS = `") + 20)] == orig[orig.find("const LCL_CSS = `"):orig.find("`", orig.find("const LCL_CSS = `") + 20)])
chk("imprimir em um lugar so (Gerar PDF na barra de cima; saiu da barra flutuante)",
    'title="Imprimir / Salvar PDF"' not in novo and '"Gerar PDF", "App.lpImprimir()"' in novo)

print("\n=== 196. NOME DO RISCO E UM SO NA LISTA, NO FORMULARIO E NO LAUDO (27/10/2026) ===")
chk("funcoes novas presentes uma vez cada",
    all(novo.count("function " + f + "(") == 1 for f in ["nomeRiscoVaiParaOLaudo", "nomeRiscoNoFormulario", "definirNomeRiscoNoRascunho"]))
chk("nomeRiscoNaTela segue a regra do nome decidido e laudoSet byte a byte",
    'l.nomeSt === "ok" || l.nomeSt === "edit"' in _corpoDe(novo, "nomeRiscoNaTela") and _corpoDe(novo, "laudoSet").replace(" laudoMarcarAplicacao(l, patch, agora);", "") == _corpoDe(orig, "laudoSet").replace(" laudoMarcarAplicacao(l, patch, agora);", ""))
chk("o formulario nao grava mais r.nome direto", "__draftEntity.nome = value;" not in novo and "__draftEntity.nome = s.nome;" not in novo)
chk("salvarDraftEntidade e cancelarDraftEntidade intocados",
    all(orig.count(x) == 1 and novo.count(x) == 1 for x in ["    if(tipo===\"riscoS\" && !ent.medidaImplementada){ ent.medidaImplementada = \"Não\"; }", "      if(!semMudanca){ App.salvarDraftEntidade(); return; }"]))

print("\n=== 197. EXPORTACOES COM O MESMO NOME DE RISCO DA LISTA (27/10/2026) ===")
_exp_nome = ["    nomeRiscoNaTela(risco), risco.descricao, risco.medidaImplementada,", "S.P, nomeRiscoNaTela(risco))", "S.E, nomeRiscoNaTela(risco))",
             "    nomeRiscoNaTela(risco), risco.descricao, mitig,", "const nomeRisco=nomeRiscoNaTela(item.risco);",
             'corrigirNomeRisco(nomeRiscoNaTela(r))||"Risco sem nome"', "corrigirNomeRisco(nomeRiscoNaTela(risco)) || \"Risco sem nome\""]
chk("exportacoes com o nome da lista (CSV/Excel, xlsm base e resumo, Excel com fotos, Word x2)",
    all(novo.count(x) == 1 for x in _exp_nome), str([novo.count(x) for x in _exp_nome]))
chk("planilha da IA continua com o nome de campo", '"Nome do risco (campo)": risco ? (risco.nome === OUTRO' in novo)

print("\n=== 198. LAUDO: MITIGACAO EXISTENTE 'NAO EXISTENTE' NUM TOQUE (28/10/2026) ===")
chk("frase padrao definida uma vez e botao em dois lugares",
    novo.count("const LAUDO_EXISTENTE_NAO_HA =") == 1 and novo.count("App.laudoExistenteNaoHa('${rid}')") == 2)
chk("laudoSet, laudoSalvarEdicao e laudoTextoFinal intocados",
    _corpoDe(novo, "laudoSet").replace(" laudoMarcarAplicacao(l, patch, agora);", "") == _corpoDe(orig, "laudoSet").replace(" laudoMarcarAplicacao(l, patch, agora);", "")
    and novo.count("laudoSet(item, campo, { fin: el.value.trim(), st:\"edit\", ed: el.value.trim() });") == 1
    and "if(g.st===\"no\") return laudoTextoOriginal(item, campo);" in _corpoDe(novo, "laudoTextoFinal"))

print("\n=== 199. LAUDO A4: RESIDUAL PREVISTO SOBREVIVE AO REDESENHO (28/10/2026) ===")
_ib = novo.index("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO — BLOCO REMOVÍVEL")
_fb = novo.index("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO")
# 28/10/2026: a contagem exata de chamadas valia so para aquela entrega; a
# edicao direto no laudo (secao 207) tambem guarda a copia ao salvar.
chk("lpGuardarDocDaTela vive dentro do bloco removivel e lpPrevSet/lpPrevSetPlr chamam",
    novo.count("function lpGuardarDocDaTela(") == 1 and _ib < novo.index("function lpGuardarDocDaTela(") < _fb
    and novo.count("if(el) el.outerHTML = lpPrevBlocoHtml(it);\n      lpGuardarDocDaTela();") == 2)
chk("hrnPrevAplicar e plrPrevAplicar (calculo/gravacao) intocados",
    _corpoDe(novo, "hrnPrevAplicar") == _corpoDe(orig, "hrnPrevAplicar") and _corpoDe(novo, "plrPrevAplicar") == _corpoDe(orig, "plrPrevAplicar"))

print("\n=== 207. LAUDO A4: EDITAR OS TEXTOS DIRETO NAS PAGINAS (28/10/2026) ===")
import re as _re200
_ib = novo.index("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO — BLOCO REMOVÍVEL")
_fb = novo.index("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO")
_ibo = orig.index("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO — BLOCO REMOVÍVEL")
_fbo = orig.index("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO")
_carimbo = lambda s: _re200.sub(r"\d\d/\d\d/\d{4} \d\d:\d\d", "#", s)
chk("nada fora do bloco removivel de impressao usa a edicao do laudo",
    all(x not in novo[:_ib] and x not in novo[_fb:] for x in ["lpEd(", "lpFx(", "lpTxtFixo(", "lpToggleModoTexto", "data-lpe"]))
chk("as funcoes da edicao vivem dentro do bloco",
    all(_ib < novo.find("  function " + n + "(") < _fb for n in
        ["lpEd", "lpTxtFixo", "lpFx", "lpEdGravar", "lpEdResolverPendente", "lpEdBarraHtml", "lpConcEditavel"]))
chk("laudoSet, lpPeneirarRico, conclusaoDaArea e lpPrevBlocoHtml intocados",
    all(_corpoDe(novo, n).replace(" laudoMarcarAplicacao(l, patch, agora);", "") == _corpoDe(orig, n).replace(" laudoMarcarAplicacao(l, patch, agora);", "") for n in ["laudoSet", "lpPrevBlocoHtml"])  # 11/11/2026: sem o carimbo da aplicacao
    and all(_fnMod(novo, n) is not None and _fnMod(novo, n) == _fnMod(orig, n) for n in ["lpPeneirarRico", "conclusaoDaArea"]))
_fx = _re200.findall(r'lpFx\("[a-z0-9]*", "[^"]*", "([^"]+)", (`[^`]*`|"[^"]*")\)', novo)
_fxm = {}
for _k, _v in _fx: _fxm.setdefault(_k, set()).add(_v[1:-1])
chk("cada chave de texto fixo aponta para um texto padrao so (%d usos, %d chaves)" % (len(_fx), len(_fxm)),
    len(_fx) >= 60 and all(len(v) == 1 for v in _fxm.values()))
chk("imprimir sai do modo de edicao antes de remontar; a montagem le a area na hora",
    "if(!lpEdResolverPendente()) return;\n      __lpModoTexto = false;\n      STATE.ui.lpModoOcultar = false;" in novo
    and "__lpEdArea = alvo.area; __lpEdSeq = 0; __lpFxPadrao = {}; __lpEd = null;" in novo)
chk("tabelas de HRN e PLr sem chave de edicao (saem das mesmas tabelas que classificam)",
    "lpEd(" not in _corpoDe(novo, "lpPrevBlocoHtml") and "HRN_FAIXAS.map(f=>`<tr><td class=\"c\" style=\"width:30px\">${f.ord}</td>" in novo)

print("\n=== 208. LAUDO A4: QUEBRA DE LINHA NOS TEXTOS DE ITEM (28/10/2026) ===")
_ib = novo.index("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO — BLOCO REMOVÍVEL")
_fb = novo.index("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO")
chk("lpEdMultilinha, lpTxtQ e lpEdTextoLinhas vivem dentro do bloco removivel",
    all(novo.count("  function " + n + "(") == 1 and _ib < novo.index("  function " + n + "(") < _fb for n in ["lpEdMultilinha", "lpTxtQ", "lpEdTextoLinhas"]))
chk("6 textos de item com quebra de linha na montagem; nome do risco segue numa linha",
    novo.count("${lpTxtQ(") == 6 and novo.count('":nome")}>${esc(nomeRisco)}</span>') == 1 and novo.count('":nome")}>${esc(nomeRisco)}</b>') == 1)
chk("laudoSet, lpEdGravar e lpPeneirarRico intocados",
    _corpoDe(novo, "laudoSet").replace(" laudoMarcarAplicacao(l, patch, agora);", "") == _corpoDe(orig, "laudoSet").replace(" laudoMarcarAplicacao(l, patch, agora);", "")
    and _fnMod(novo, "lpEdGravar") == _fnMod(orig, "lpEdGravar") and _fnMod(novo, "lpPeneirarRico") == _fnMod(orig, "lpPeneirarRico"))

print("\n=== 209. ABA EXPORTAR: PENDENCIAS POR AREA (28/10/2026) ===")
chk("regras de contagem intocadas (laudoResumoItem, laudoResumoLista, laudoItensDoEscopo, projetosComCamposFaltando)",
    all(_desfaz243(_corpoDe(novo, n)) == _desfaz243(_corpoDe(orig, n)) for n in ["laudoResumoItem", "laudoResumoLista", "laudoItensDoEscopo", "projetosComCamposFaltando", "camposFaltandoProjeto"]))
chk("aba Exportar usa a lista por area e o Revisar filtrado",
    novo.count("function laudoPendenciasPorArea(") == 1 and "laudoPendenciasPorAreaHtml(pa)" in _corpoDe(novo, "laudoAbaExportar")
    and novo.count("  laudoRevisarPendArea(id, f){") == 1)

print("\n=== 210. NUMERO DO RISCO NO PROJETO 1.1.1 (09/11/2026) ===")
chk("uma funcao de numeracao so, fora do bloco de impressao (o bloco continua removivel)",
    novo.count("function numeracaoDoProjeto(") == 1
    and novo.index("function numeracaoDoProjeto(") < novo.index("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO — BLOCO REMOVÍVEL"))
_b210 = _corpoDe(novo, "xlsmLinhaBaseCompleta"); _r210 = _corpoDe(novo, "xlsmLinhaResumo")
chk(".xlsm Corteva: Nº so no fim (AW depois de AV na Base Completa, N depois de M no Resumo)",
    _b210.index("`AV${rowNum}`") < _b210.index("`AW${rowNum}`") < _b210.index("return `<row")
    and _b210.count("${rowNum}`") == _b210.count("`AW${rowNum}`") + _b210.split("`AW${rowNum}`")[0].count("${rowNum}`")
    and _r210.index("`M${rowNum}`") < _r210.index("`N${rowNum}`") < _r210.index("return `<row"))
chk("calculo do HRN e do PLr intocados",
    all((n in _ENTREGA_2312 or _corpoDe(novo, n) == _corpoDe(orig, n)) for n in ["hrnDoItem", "plrExigido"]))

print("\n=== 211. REVISAO: MOVER RISCO PARA OUTRA MAQUINA OU TAREFA (09/11/2026) ===")
chk("o mover do cadastro (executarMoverRiscoS) e o desenho da cascata ficam intocados",
    _corpoDe(novo, "renderCascataModal").replace('  const areas = c.areasIds ? proj.areas.filter(a=> c.areasIds.includes(a.id) || a.id===c.areaId) : proj.areas;', '  const areas = proj.areas;') == _corpoDe(orig, "renderCascataModal").replace('  const areas = c.areasIds ? proj.areas.filter(a=> c.areasIds.includes(a.id) || a.id===c.areaId) : proj.areas;', '  const areas = proj.areas;')
    and novo.count("  executarMoverRiscoS(riscoId, tarefaOrigemId, tarefaDestinoId){") == 1
    and _sem267(novo.split("  executarMoverRiscoS(riscoId, tarefaOrigemId, tarefaDestinoId){")[1].split("\n  },")[0]) == _sem267(orig.split("  executarMoverRiscoS(riscoId, tarefaOrigemId, tarefaDestinoId){")[1].split("\n  },")[0]))
chk("o mover da Revisao carimba o risco e confere projeto arquivado",
    "r.atualizadoEm = agoraSync();" in novo.split("  laudoExecutarMoverRisco(rid, tarefaDestinoId){")[1].split("\n  },")[0]
    and "recusarSeArquivado(it.proj.id)" in novo.split("  laudoExecutarMoverRisco(rid, tarefaDestinoId){")[1].split("\n  },")[0])

print("\n=== 212. PLANILHAS: PERIGO NO LUGAR DE RISCO; Nº NA COLUNA C DO RESUMO (09/11/2026) ===")
chk("Modulo Completo intocado (buildGruposFotos e exportarMasterXLSXFotos seguem com 'Foto do Risco')",
    _corpoDe(novo, "buildGruposFotos") == _corpoDe(orig, "buildGruposFotos")
    and _corpoDe(novo, "exportarMasterXLSXFotos") == _corpoDe(orig, "exportarMasterXLSXFotos"))
chk(".xlsm Corteva: colunas e linhas de dados do modelo nao mudam (so o texto do cabecalho)",
    _corpoDe(novo, "xlsmLinhaBaseCompleta") == _corpoDe(orig, "xlsmLinhaBaseCompleta")
    and _corpoDe(novo, "xlsmLinhaResumo") == _corpoDe(orig, "xlsmLinhaResumo")
    and novo.count("xlsmTrocarCabecalhos(s1, __sstModelo, XLSM_CAB_PERIGO_BASE)") == 1
    and novo.count("xlsmTrocarCabecalhos(s2, __sstModelo, XLSM_CAB_PERIGO_RESUMO)") == 1)

print("\n=== 213. LAUDO A4: CABECALHO DA TABELA DA CONCLUSAO COM A PRIMEIRA LINHA (09/11/2026) ===")
chk("cabecalho saiu do bloco do texto e entrou na primeira linha; paginador intocado",
    novo.count('<div class="lp-esp-concl"></div>${cab}') == 0
    and novo.count('html:`${i === 0 ? cab : ""}<table class="lp-rt">') == 1
    and _fnMod(novo, "paginar") == _fnMod(orig, "paginar"))

print("\n=== 214. PLANILHA DA IA: LINHA PROJETO:, MALHA 4 MM, VALOR DA TABELA (10/11/2026) ===")
chk("uma medida nova (malha_dedo), as demais da biblioteca intocadas",
    novo.count('{ k:"malha_dedo",') == 1
    and novo.count('{ k:"') == orig.count('{ k:"') + 1 - orig.count('{ k:"malha_dedo",')
                               + novo.count('{ k:"transp_emergencia",') - orig.count('{ k:"transp_emergencia",'))  # 10/11/2026: + parada de emergencia em transportador
chk("a linha PROJETO: so e preenchida no que sai (aba e copiar), nunca no texto guardado",
    novo.count("basePlanilhaPromptExportado()") == 4
    and "getIAConfig().promptPlanilha" not in _corpoDe(novo, "baseIAPreencherProjeto")
    and _desfaz259(_corpoDe(novo, "basePlanilhaPromptAtual")) == _desfaz259(_corpoDe(orig, "basePlanilhaPromptAtual")))

print("\n=== 215. NOME DO ARQUIVO DA BASE PARA A IA COM EMPRESA E CIDADE (10/11/2026) ===")
chk("so o nome do arquivo mudou; colunas da planilha e leitura de volta intocadas",
    "p.empresa" in _corpoDe(novo, "baseIANomeArquivo") and "p.cidade" in _corpoDe(novo, "baseIANomeArquivo")
    and _corpoDe(novo, "baseIARespostasDaAba") == _corpoDe(orig, "baseIARespostasDaAba")
    and _desfaz251(novo[novo.index("const BASE_IA_COLUNAS = ["):novo.index("const BASE_IA_PROMPT = [")]) == _desfaz251(orig[orig.index("const BASE_IA_COLUNAS = ["):orig.index("const BASE_IA_PROMPT = [")]))  # 15/12/2026: colunas novas de proposito

print("\n=== 216. BIBLIOTECA: REVISAO DAS CITACOES CONFERIDA NOS PDFs (10/11/2026) ===")
_bibN = novo[novo.index("const BIBLIOTECA_MEDIDAS = ["):novo.index("function medidaPorChave")]
_bibO = orig[orig.index("const BIBLIOTECA_MEDIDAS = ["):orig.index("function medidaPorChave")]
chk("uma medida nova (transp_emergencia), nenhuma chave antiga removida",
    _bibN.count('k:"transp_emergencia"') == 1
    and all(_k in _bibN for _k in __import__("re").findall(r'\{ k:"[a-z_]+"', _bibO)))
chk("cabo sem 12.8.7; 12.8.7 so na medida do transportador; nome da 13849-1 padronizado",
    'nr:["12.6.6","12.6.7"], apoio' in _bibN and _bibN.count('"12.8.7"') == 1
    and '"ABNT ISO 13849-1"' not in _bibN and _bibN.count('"ABNT NBR ISO 13849-1"') == 3)
chk("so a biblioteca mudou: montagem da citacao e dos textos intocada",
    _corpoDe(novo, "medidaReferencia") == _corpoDe(orig, "medidaReferencia")
    and _corpoDe(novo, "medidaTextoProposto") == _corpoDe(orig, "medidaTextoProposto")
    and _corpoDe(novo, "medidaTextoExistenteMulti") == _corpoDe(orig, "medidaTextoExistenteMulti"))

print("\n=== 217. IMPORTACAO: A REVISAR RECEBE A RESPOSTA NOVA, APLICADO NAO MUDA (10/11/2026) ===")
_impN = _corpoDe(novo, "importarTextosLaudo")
chk("regra nova so antes da antiga; recusado e aplicado continuam protegidos; fin nunca e escrito",
    'if(g.st !== "ok" && g.st !== "edit" && (g.sug || g.fin || g.st)){' in _impN
    and _impN.index('if(g.st === "no"){ res.pulados++; return; }') < _impN.index('if(g.st !== "ok" && g.st !== "edit"')
    and "if(jaTinhaAlgo && !reavaliar){ res.pulados++; return; }" in _impN
    and "fin:" not in _impN.replace('"fin" (o que vai para o laudo)', ""))
chk("so a importacao, a lista 'Ja decidido' e as mensagens mudaram; leitura da planilha intocada",
    _corpoDe(novo, "baseIARespostasDaAba") == _corpoDe(orig, "baseIARespostasDaAba")
    and _corpoDe(novo, "baseIAPacoteDasAbas") == _corpoDe(orig, "baseIAPacoteDasAbas")
    and _corpoDe(novo, "laudoSet").replace(" laudoMarcarAplicacao(l, patch, agora);", "") == _corpoDe(orig, "laudoSet").replace(" laudoMarcarAplicacao(l, patch, agora);", ""))

print("\n=== 218. LAUDO: ULTIMA APLICACAO E ULTIMA IMPORTACAO POR AREA (11/11/2026) ===")
chk("laudoSet so ganhou o carimbo da aplicacao, nas tres saidas; o resto identico",
    _corpoDe(novo, "laudoSet").count(" laudoMarcarAplicacao(l, patch, agora);") == 3
    and _corpoDe(novo, "laudoSet").replace(" laudoMarcarAplicacao(l, patch, agora);", "") == _corpoDe(orig, "laudoSet").replace(" laudoMarcarAplicacao(l, patch, agora);", ""))
chk("importacao carimba nos dois caminhos que gravam sugestao; contagem e status da area intocados",
    _corpoDe(novo, "importarTextosLaudo").count("laudoMarcarImportacao(item, campo);") == 2
    and _desfaz243(_corpoDe(novo, "laudoStatusTextosArea")) == _desfaz243(_corpoDe(orig, "laudoStatusTextosArea"))
    and "STATE.ui" not in _corpoDe(novo, "laudoDatasArea") and "getLaudo" not in _corpoDe(novo, "laudoDatasArea"))

print("\n=== 219. LAUDO: RESUMO DAS AREAS NO CABECALHO DO PROJETO (03/12/2026) ===")
_abaN = novo[novo.index("function laudoAbaAreas(){"):novo.index("/* ---------- Aba: Exportar ---------- */")]
_abaO = orig[orig.index("function laudoAbaAreas(){"):orig.index("/* ---------- Aba: Exportar ---------- */")]
chk("a aba Areas so ganhou a linha do resumo, logo abaixo do cabecalho do projeto",
    _abaN.count("${laudoResumoAreasProjetoHtml(areas)}") == 1
    and _abaN.replace("        ${laudoResumoAreasProjetoHtml(areas)}\n", "") == _abaO.replace("        ${laudoResumoAreasProjetoHtml(areas)}\n", ""))
chk("o resumo e so leitura e usa a mesma conta da area; selo, barra e contagem intocados",
    all(_desfaz243(_corpoDe(novo, f)).split(chr(10)+"}"+chr(10))[0] == _desfaz243(_corpoDe(orig, f)).split(chr(10)+"}"+chr(10))[0] for f in ["laudoStatusTextosArea", "laudoStatusSeloHtml", "laudoStatusBarraHtml", "laudoStatusTextoResumo", "laudoStatusSoma"])
    and "laudoStatusTextosArea(a)" in _corpoDe(novo, "laudoResumoAreasProjeto")
    and all(x not in _corpoDe(novo, f) for f in ["laudoClasseArea", "laudoResumoAreasProjeto", "laudoResumoAreasProjetoHtml"] for x in ["STATE", "getLaudo", "marcarAlterado", "laudoSet"]))

print("\n=== 220. LAUDO: NOVO RISCO PELA REVISAO E FOTO DO EQUIPAMENTO COM RECORTE (03/12/2026) ===")
_ini8 = novo.index("FOTO DO RISCO A PARTIR DAS FOTOS DO EQUIPAMENTO (03/12/2026)")
_bloco8 = novo[_ini8:novo.index("function __draftIsExisting(){", _ini8)]
_met8 = novo[novo.index("  /* ---------- Foto do risco a partir das fotos do equipamento (03/12/2026) ---------- */"):novo.index("  /* ---------- Módulo Simplificado: adicionar risco rápido (de qualquer tela) ---------- */")]
chk("bloco novo so le o projeto: nenhuma gravacao em STATE, nenhum laudoSet, nenhuma foto de origem alterada",
    "STATE" not in _bloco8 and "laudoSet" not in _bloco8 and "marcarAlterado" not in _bloco8
    and "laudoGravarFoto" not in _bloco8 + _met8 and "liberarFotosDe" not in _bloco8 + _met8)
chk("o recorte grava so no rascunho do risco; o unico STATE tocado e o ponteiro de projeto da tela",
    _met8.count("__draftEntity.foto = data;") == 1
    and _met8.replace("STATE.ui.projetoSId = ref.proj.id;", "").replace("STATE.ui.laudoFiltro", "").count("STATE") == 0
    and "const tmp = { f: src }; await garantirFotosDe(tmp);" in _met8)
# 10/12/2026: outrasFotosHtml saiu da lista abaixo de proposito (ganhou o botao de troca e o
# icone de ajuda); o que mudou nela e conferido na secao 236.
chk("cadastro do risco so ganhou o botao; menu do cartao e Revisao so ganharam a entrada nova",
    ("formRiscoSHtml" in _E271 or _corpoDe(novo, "formRiscoSHtml").replace("      ${fotosEquipBotaoHtml()}\n", "") == _corpoDe(orig, "formRiscoSHtml").replace("      ${fotosEquipBotaoHtml()}\n", ""))
    and novo.count('{label:"Novo risco nesta tarefa", icon:"plus", onclick:`App.laudoNovoRisco(\'${rid}\')`},') == 1
    and novo.count("App.laudoNovoRiscoEscolher()") == 1 + (1 if "function laudoTopoCelularHtml(" in novo else 0)  # 27/12/2026: o mesmo botao na arrumacao do celular
    and all((_corpoDe(novo, f)+chr(10)).split(chr(10)+"}"+chr(10))[0] == (_corpoDe(orig, f)+chr(10)).split(chr(10)+"}"+chr(10))[0] for f in ["checklistFotoHtml", "renderModalEntidade", "abrirModalEntidade", "garantirFotosDe", "laudoFotosDoItem"] if f not in _E271))

print("\n=== 221. LAUDO: SELETOR DE TAREFAS AGRUPADO PELO NOME (03/12/2026) ===")
chk("filtro aceita a chave do nome e o id antigo; area e equipamento intocados",
    "if(ft) l = l.filter(it=> it.tarefa.id === ft || laudoTarefaChave(it.tarefa) === ft);" in _corpoDe(novo, "laudoItensFiltradosPorEscolha")
    and _corpoDe(novo, "laudoItensFiltradosPorEscolha").replace(" || laudoTarefaChave(it.tarefa) === ft", "") == _corpoDe(orig, "laudoItensFiltradosPorEscolha").replace(" || laudoTarefaChave(it.tarefa) === ft", "")
    and (_corpoDe(novo, "laudoOpcoesEquipamento")+chr(10)).split(chr(10)+"}"+chr(10))[0] == (_corpoDe(orig, "laudoOpcoesEquipamento")+chr(10)).split(chr(10)+"}"+chr(10))[0]
    and _corpoDe(novo, "laudoOpcoesArea") == _corpoDe(orig, "laudoOpcoesArea"))
chk("opcoes de tarefa so leem (nada gravado)",
    all(x not in _corpoDe(novo, "laudoOpcoesTarefa") + _corpoDe(novo, "laudoTarefaChave") for x in ["STATE.ui.laudoFiltroTar =", "marcarAlterado", "laudoSet", "atualizadoEm"]))

print("\n=== 222. LAUDO: VISUALIZADOR COM DOWNLOAD E SETAS DO TECLADO (03/12/2026) ===")
_baix = novo[novo.index("  async laudoBaixarFoto(idx){"):novo.index("  /* ---- Copiar descrição de outro item ---- */")]
chk("baixar so le a foto num objeto a parte; nada e gravado no projeto",
    "const tmp = { f: src }; await garantirFotosDe(tmp);" in _baix
    and all(x not in _baix for x in ["marcarAlterado", "laudoGravarFoto", "atualizadoEm", "liberarFotosDe", "STATE"]))
chk("teclado do visualizador e um listener novo; o atalho da revisao ficou igual",
    novo.count('const v = document.getElementById("laudoViewer"); if(!v) return;') == 1
    and novo.count('if(document.getElementById("overlayInner") || document.getElementById("laudoViewer")) return;') == 1
    and novo.count('onclick="App.laudoBaixarFoto(${idx})" title="Baixar a foto"') == 1 and novo.count('id="laudoViewer" data-idx="${idx}"') == 2)  # 06/12/2026: + tela do recorte (mesmo visualizador)

print("\n=== 223. LAUDO: 2 FOTOS DO RISCO E FOTO DIRETO EM TELA CHEIA (03/12/2026) ===")
_tira223 = '    ${n>1? `<div class="laudo-viewer-tira">${__laudoGaleria.map((g,i)=>`<button class="${i===idx?\'ativa\':\'\'}" onclick="App.laudoVerFotoGaleria(${i})" title="${escapeHtml(g.rot)}" aria-label="${escapeHtml(g.rot)}"><img data-mini data-imgref="${imgReg(g.src)}" alt=""><em>${g.onde==="maquina"?"EQUIP.":"RISCO"}</em></button>`).join("")}</div>`:""}\n'
chk("visualizador: so ganhou a faixa de miniaturas (resto igual ao original)",
    '<div class="laudo-viewer-tira">' in _corpoDe(novo, "laudoViewerHtml") and "App.laudoVerFotoGaleria(${i})" in _corpoDe(novo, "laudoViewerHtml"))  # 04/12/2026: a faixa ganhou a marca das fotos do laudo
_miniN = (_corpoDe(novo, "laudoMiniatura")+chr(10)).split(chr(10)+"}"+chr(10))[0]
chk("miniatura abre a foto tocada; risco2 some quando nao ha segunda foto",
    "App.laudoAbrirFotoNoIndice('${item.risco.id}',${i})" in _miniN
    and 'if(tipo==="risco2" && !foto) return "";' in _miniN
    and "laudoAbrirGaleria" not in _miniN)
_abr = novo[novo.index("  laudoAbrirFotoNoIndice(rid, i){"):novo.index("  laudoVerFotoGaleria(idx){")]
chk("abrir direto so le as fotos; nada e gravado no projeto",
    all(x not in _abr for x in ["marcarAlterado", "laudoGravarFoto", "atualizadoEm", "render()", "STATE"]))
chk("cabecalho do item mostra a segunda foto do risco; botao da galeria ficou",
    novo.count('${laudoMiniatura(item, "risco2")}') == 1 + (1 if "function laudoTopoCelularHtml(" in novo else 0)  # 27/12/2026: o cabecalho do celular tambem mostra
    and novo.count("App.laudoAbrirGaleria('${item.risco.id}')") == 2 and novo.count("App.laudoAbrirFotoNoIndice('${item.risco.id}',${i})") == 1)

print("\n=== 224. LAUDO: NOVO RISCO SO COM AS AREAS EM QUESTAO (03/12/2026) ===")
chk("cascata: filtro de areas e opcional; sem a lista, mostra todas como antes",
    'const areas = c.areasIds ? proj.areas.filter(a=> c.areasIds.includes(a.id) || a.id===c.areaId) : proj.areas;' in novo
    and novo.count("areasIds:") == 0 and novo.count("preset.areasIds") == 5)
chk("so o Novo risco do laudo passa a lista de areas",
    novo.count("abrirCascata(") == orig.count("abrirCascata("))

print("\n=== 225. LAUDO: COPIAR O RISCO PARA VARIOS EQUIPAMENTOS (03/12/2026) ===")
_cm = novo[novo.index("function laudoCopiarRiscoParaMaquinas("):novo.index("function laudoCopiaMultiHtml(")]
chk("copia passa por prepararCopiaDuplicada (ids novos, textos voltam a sugestao) e compartilha as fotos",
    _cm.count('prepararCopiaDuplicada(clonarCompartilhandoFotos(') == 2
    and "m.id === item.maquina.id) return;" in _cm
    and "laudoTarefaChave(x) === chave" in _cm)
_ex = novo[novo.index("  laudoCopiaMultiExecutar(){"):novo.index("  laudoAbrirItem(id){")]
chk("executar confere projeto arquivado e so marca alterado quando copiou",
    "recusarSeArquivado(item.proj.id)" in _ex and _ex.index("if(!res.riscos)") < _ex.index("marcarAlterado();"))
chk("menu do cartao ganhou a opcao; Copiar risco ficou igual",
    novo.count("App.laudoCopiaMultiAbrir('${rid}')") == 1
    and novo.split("  laudoCopiarRisco(rid){")[1].split(chr(10)+"  },")[0] == orig.split("  laudoCopiarRisco(rid){")[1].split(chr(10)+"  },")[0])
chk("outras areas so aparecem depois de abrir o botao",
    "${c.outras ? outras.map(blocoArea).join(\"\") : \"\"}" in novo)

print("\n=== 226. LAUDO: TELA DE IA EM SUB-ABAS (03/12/2026) ===")
_t226 = _corpoDe(novo, "screenSimplesConfigIA")
_t226o = _corpoDe(orig, "screenSimplesConfigIA")
chk("quatro sub-abas, estado so da tela (nao vai para o STATE)",
    'const IA_SUBABAS = [ {k:"textos", rot:"Textos do laudo"}, {k:"plaqueta", rot:"Plaqueta"}, {k:"instrucoes", rot:"Instruções"}, {k:"avancado", rot:"Avançado"} ];' in novo
    and "iaSetSubAba(k){ __iaSubAba = k; render(); }," in novo
    and "STATE" not in _t226)
chk("todos os botoes e interruptores da tela antiga continuam na tela nova",
    all(_t226o.count(x) == _t226.count(x) for x in [
        'onclick="App.exportarBaseIA()"', 'onchange="App.toggleIAReavaliarAplicados()"', 'onclick="App.copiarPromptPlanilhaIA()"',
        "document.getElementById('filePlanilhaIA').click()", 'oninput="App.onIAPromptPlanilhaInput(this.value)"', 'onclick="App.restaurarPromptPlanilha()"',
        'onclick="App.exportarFotosPlaquetas()"', 'onclick="App.copiarPromptFotosPlaqueta()"', "document.getElementById('fileDadosPlaqueta').click()",
        'onchange="App.toggleIAClassicoHibernado()"', "App.testarIA()", "App.removerChaveIA()", "App.restaurarPromptsIAPadrao()",
        "document.getElementById('fileTextosLaudo').click()", "App.toggleIAReferencias()", "App.toggleIAAlternarProvedor()",
        "App.toggleIAAlternarPagos()", "document.getElementById('fileNormaPDF').click()", "App.abrirRecuperarNormas()",
        "App.toggleConferirNormas()", "App.toggleNormaIA(", "App.removerNormaIA(", "conferirNormasHtml()",
        "__ultimoImporteTextos", "__ultimoTesteIA"])
    and "statusImp(__ultimoImportePlanilhaIA)" in _t226 and "statusImp(__ultimoImportePlaqueta)" in _t226)
chk("bloco classico ficou inteiro (igual ao original) dentro da sub-aba Avancado",
    _t226[_t226.index("${classico ? `"):_t226.index("${conferirNormasHtml()}")] == _t226o[_t226o.index("${classico ? `"):_t226o.index("${conferirNormasHtml()}")]
    and _t226.index('${aba==="avancado" ? `') < _t226.index("${classico ? `"))

print("\n=== 227. LAUDO: ESCOLHER AS DUAS FOTOS DO RISCO DO LAUDO (04/12/2026) ===")
_def = novo[novo.index("  laudoDefinirFotoLaudo(idx, slot){"):novo.index("  /* Baixar a foto aberta no visualizador")]
chk("escolher a foto so grava a posicao: nenhuma foto muda de campo",
    "item.risco.fotosLaudoIdx = novo.filter(" in _def and "item.risco.atualizadoEm = agoraSync();" in _def
    and all(x not in _def for x in ["fotosOutras", ".foto =", "laudoGravarFoto", "splice"]))
chk("laudo impresso, miniaturas e visualizador usam a mesma regra",
    novo.count("laudoFotosDoRiscoNoLaudo(r, it.maquina) : [r.foto, (r.fotosOutras||[])[0]]") == 1  # 06/12/2026: + equipamento
    and "const fotosRisco = laudoFotosDoRiscoNoLaudo(item.risco, item.maquina);" in novo
    and novo.count("laudoSlotFotoNoLaudo(") >= 3)
chk("o modulo de impressao continua removivel (so chama a regra se ela existir)",
    'typeof laudoFotosDoRiscoNoLaudo === "function"' in novo)
chk("apagar extra no cadastro ajusta a escolha",
    "__draftEntity.fotosLaudoIdx = laudoAjustarFotosLaudoAposRemover(__draftEntity.fotosLaudoIdx, idx+1);" in novo)

print("\n=== 228. LAUDO: GIRAR, RECORTE COM ZOOM E VISUALIZADOR EM COLUNA (06/12/2026) ===")
_grec = _corpoDe(novo, "laudoGravarRecorte")
chk("recorte entra como foto nova: a original nunca e sobrescrita",
    "alvo.fotosOutras.push(dataUrl);" in _grec and all(x not in _grec for x in ["alvo[f.campo] =", "splice", ".foto =", "laudoGravarFoto"]))
_srec = novo[novo.index("  async laudoSalvarRecorte(){"):novo.index("  async laudoSalvarRecorte(){") + 2500]
chk("salvar recorte usa laudoGravarRecorte e nao laudoGravarFoto",
    "laudoGravarRecorte(item, f, novo)" in _srec and "laudoGravarFoto" not in _srec.split("\n  },")[0])
_gir = novo[novo.index("  async laudoRotacionarFoto(idx, graus){"):novo.index("  laudoTrocarFotoPlaqueta(rid, daGaleria){")]
chk("girar le a foto real antes (referencia idbfoto: nao abre como imagem)",
    "const src = await laudoFotoEmMaos(f.src);" in _gir and "rotacionarDataUrl(src, graus)" in _gir and "rotacionarDataUrl(f.src" not in _gir)
chk("visualizador tem o botao de recortar e a coluna de controles",
    "App.laudoRecortarFoto(${idx})" in _corpoDe(novo, "laudoViewerHtml") and '<div class="laudo-viewer-lado">' in _corpoDe(novo, "laudoViewerHtml"))
chk("Esc no recorte cancela o recorte (nao fecha o visualizador)",
    'if(__lvRecorte){ if(e.key==="Escape"){ e.preventDefault(); App.laudoCancelarRecorte(); } return; }' in novo)
chk("fechar o visualizador zera o recorte",
    'laudoFecharViewer(){ __lvRecorte = null;' in novo)
chk("layout em coluna so em tela larga deitada",
    novo.count("@media (min-width:900px) and (orientation:landscape){") == 1)

print("\n=== 229. LAUDO: ZOOM DE VISUALIZACAO NA FOTO E X VERMELHO (06/12/2026) ===")
_zoom = novo[novo.index("let __lvZoom = null;"):novo.index("function laudoViewerHtml(idx){")]
chk("zoom de visualizacao nao grava nada",
    all(x not in _zoom for x in ["marcarAlterado", "atualizadoEm", "laudoGravarFoto", "STATE", "fotosOutras"]))
_ajz = novo[novo.index("  laudoZoomAjustar(){"):novo.index("  laudoRecorteZoom(dir){")]
chk("Ajustar a tela so volta o zoom (nada gravado)",
    all(x not in _ajz for x in ["marcarAlterado", "atualizadoEm", "STATE"]))
chk("trocar de foto e fechar zeram o zoom",
    "    __lvZoom = null;" + chr(10) in novo[novo.index("  laudoVerFotoGaleria(idx){"):novo.index("  laudoFecharViewer(){")]
    and "laudoFecharViewer(){ __lvRecorte = null; __lvZoom = null;" in novo)
chk("rolagem do mouse no zoom nao e passiva (impede a pagina de rolar)",
    _zoom.count("{ passive:false }") == 1)
chk("recorte herda o zoom da tela",
    "const ini = zv ? lvZoomParaRecorte(zv, zMax) : { z: 1, u: 0, v: 0 };" in novo)
chk("X do visualizador vermelho", ".laudo-viewer-top .lb-close{" in novo and "background:#E0362C" in novo)

print("\n=== 230. LAUDO: FOTO DO EQUIPAMENTO COMO FOTO DO RISCO, SEM COPIAR (06/12/2026) ===")
_def230 = novo[novo.index("  laudoDefinirFotoLaudo(idx, slot){"):novo.index("  /* Baixar a foto aberta no visualizador")]
chk("usar foto do equipamento so grava o apontamento (nenhuma foto copiada)",
    'f.onde !== "maquina"' in _def230 and all(x not in _def230 for x in ["fotosOutras", ".foto =", "push(", "laudoGravarFoto", "splice"]))
chk("apontamento pela identidade da foto, nao pela posicao",
    'if(f.onde === "maquina"){ const id = laudoIdDaFoto(f.src); return id ? "m:" + id : -1; }' in novo
    and "return lista.find(s=> laudoFotoValida(s) && laudoIdDaFoto(s) === id) || null;" in novo)
chk("laudo impresso, miniaturas, galeria e visualizador recebem o equipamento",
    "laudoFotosDoRiscoNoLaudo(r, it.maquina)" in novo and "laudoFotosDoRiscoNoLaudo(item.risco, item.maquina)" in novo
    and "laudoSlotFotoNoLaudo(item.risco, f, item.maquina)" in novo and "laudoSlotFotoNoLaudo(itemV.risco, g, itemV.maquina)" in novo)
chk("girar foto do equipamento mantem a escolha nos riscos",
    "if(f.onde === " + chr(34) + "maquina" + chr(34) + ") laudoTrocarFotoMaquinaNosRiscos(item.maquina, laudoIdDaFoto(f.src), laudoIdDaFoto(novo));" in novo)

print("\n=== 231. SINCRONIZACAO: COPIA IRMA MAIS NOVA (08/12/2026) ===")
_fus231 = _corpoDe(novo, "__fundirFilhosDeNos")
chk("a fusao continua valendo o arquivo da pasta escolhida e so ANOTA a copia da irma (texto, tamanho diferente, sem pacote de fotos)",
    "irmas: (atual.irmas||[]).concat([{ caminho:f.caminho, tamanho:f.tamanho||0, ...(f.mod ? { mod:f.mod } : {}) }])" in _fus231
    and "!/^fotos_/i.test(String(f.nome))" in _fus231 and "(f.tamanho||0) !== (atual.tamanho||0)" in _fus231
    and "if(atual.pasta && f.pasta) saida[posicao.get(k)] = { ...atual, filhos: __fundirFilhosDeNos(atual.filhos, f.filhos) };" in _fus231)
chk("a regra de escolha da pasta nao mudou",
    _so_funcao(novo, "onedriveDuplicatasParaIgnorar") == _so_funcao(orig, "onedriveDuplicatasParaIgnorar")
    and _so_funcao(novo, "onedriveFundirDuplicatas") == _so_funcao(orig, "onedriveFundirDuplicatas"))
_cl231 = _corpoDe(novo, "onedriveClassificarNovosSimples")
chk("a classificacao propoe a copia irma uma vez por tamanho, nos 5 niveis (projeto, area, maquina, tarefa, risco)",
    _cl231.count("registrarCopiasIrmas(") == 3   # 23/12/2026: +1, a copia de conflito "risco_x (1).json" do OneDrive
    and "copiaIrmaJaConferida(c.caminho, c.tamanho, c.mod)" in _cl231
    and "    registrarCopiasIrmas(arq, tipo, itemLocal, ids);" in _cl231
    and "if(riscoExistente) registrarCopiasIrmas(arq, " + chr(34) + "risco" + chr(34) + ", riscoExistente, idsRisco);" in _cl231
    and _cl231.count("registrarTextoSeMudou(") == 4)
_mi231 = _corpoDe(novo, "onedriveMesclarCopiaIrma")
chk("a mesclagem da copia irma usa a mesclagem de sempre e nao mexe em assinatura, tamanho de referencia nem endereco",
    "__onedriveMesclarItemNovoInterno(descritor, dados)" in _mi231
    and all(x not in _mi231 for x in ["onedriveRegistrarAssinaturaDeDownload", "onedriveAnotarTamanho", "aplicarAtualizacaoRemota", "pasta"]))
chk("o desvio para a copia irma e a primeira linha de onedriveMesclarItemNovo e o resto da funcao ficou igual",
    re.search(r"function onedriveMesclarItemNovo\(descritor, dados\)\{\n(?:  if\(descritor && descritor\.tipo === \"fotos\" && !onedriveAcertarPaisDasFotos\(descritor\)\) return false;[^\n]*\n)?  if\(descritor && descritor\.copiaIrma\) return onedriveMesclarCopiaIrma\(descritor, dados\);", novo) is not None  # 24/12/2026: antes, so a recusa de foto sem o item aqui
    and ("onedriveMesclarItemNovo" in _ENTREGA_2312 or _so_funcao(novo, "onedriveMesclarItemNovo").replace("  if(descritor && descritor.copiaIrma) return onedriveMesclarCopiaIrma(descritor, dados); // ver CÓPIA IRMÃ MAIS NOVA" + chr(10), "") == _so_funcao(orig, "onedriveMesclarItemNovo").replace("  if(descritor && descritor.copiaIrma) return onedriveMesclarCopiaIrma(descritor, dados); // ver CÓPIA IRMÃ MAIS NOVA" + chr(10), "")))
chk("aplicarAtualizacaoRemota, envio e escolha de endereco intocados",
    _igual2312("aplicarAtualizacaoRemota")
    and _igual2312("onedriveRegistrarAssinaturaDeDownload")
    and _so_funcao(novo, "onedriveMesmoEnderecoLogico") == _so_funcao(orig, "onedriveMesmoEnderecoLogico")
    and "if(registroAnterior && onedriveMesmoEnderecoLogico(registroAnterior.pasta, item.pasta))" + chr(10) + "      item.pasta = registroAnterior.pasta;" in novo)
chk("memoria das copias conferidas fica fora do backup exportado",
    '"oneDriveRiscosOrfaosConhecidos","oneDriveIrmasConferidas","oneDrivePastasAposentadas","oneDriveReceberPrimeiro","oneDriveVersaoDesde"]);' in novo)

print("\n=== 232. CONCORDANCIA DOS TEXTOS ANTIGOS DA BIBLIOTECA (08/12/2026) ===")
_bib232 = novo[novo.index("const BIBLIOTECA_MEDIDAS = ["):novo.index("function medidaPorChave")]
_fs232 = __import__("re").findall(r'fs:"([^"]*)"', _bib232)
_fsA = [x for x in _fs232 if "{alvo}" in x]
chk("as 12 frases da funcao de seguranca com alvo levam preposicao contraivel antes dele",
    len(_fsA) == 12 and all(__import__("re").search(r"\b(de|a|em) \{alvo\}", x) for x in _fsA))
chk("a biblioteca so mudou nas frases da funcao de seguranca (ex, prop, citacoes e chaves iguais)",
    __import__("re").sub(r'fs:"[^"]*"', "", _bib232) == __import__("re").sub(r'fs:"[^"]*"', "", orig[orig.index("const BIBLIOTECA_MEDIDAS = ["):orig.index("function medidaPorChave")]))
chk("a regra da contracao e a montagem dos textos nao mudaram",
    all((f in _ENTREGA_2312 or _so_funcao(novo, f) == _so_funcao(orig, f)) for f in ["substituirAlvoNoModelo", "medidaAlvo", "medidaTextoExistenteMulti", "medidaTextoProposto", "medidaTextoExistente", "plrFraseFuncao", "riscoArtigoEm"]))
_cc232 = _so_funcao(novo, "corrigirContracaoDoAlvo")
chk("a correcao usa a mesma contracao do modelo e so encosta no alvo do risco",
    'substituirAlvoNoModelo(prep.toLowerCase() + " {alvo}", alvoNoTexto)' in _cc232 and '"(^|[^0-9A-Za-zÀ-ÿ])(em|de|a)' in _cc232)
chk("projeto arquivado fica de fora da varredura",
    "if(!proj || projetoArquivado(proj.id)) return;" in _so_funcao(novo, "concordanciaTextosAntigos"))
chk("motor de sincronizacao intocado",
    all((f in _ENTREGA_2312 or _so_funcao(novo, f) == _so_funcao(orig, f)) for f in ["aplicarAtualizacaoRemota", "onedriveMesclarItemNovo", "onedriveClassificarNovosSimples", "onedriveEnvioEncolheDemais"]))

print("\n=== 233. APLICAR EM VARIOS: COMPATIVEIS PRIMEIRO (08/12/2026) ===")
def _metodo233(txt, cab):
    p = txt.split(cab)
    return p[1].split(chr(10) + "  },")[0] if len(p) == 2 else None
chk("quem aplica nao mudou nem uma linha (a classificacao so ordena a lista)",
    _metodo233(novo, "  laudoAplicarReplica(rid, campo){") is not None
    and _metodo233(novo, "  laudoAplicarReplica(rid, campo){") == _metodo233(orig, "  laudoAplicarReplica(rid, campo){")
    and _metodo233(novo, "  laudoMarcarReplica(el){") == _metodo233(orig, "  laudoMarcarReplica(el){"))
def _desfaz238(s):
    for _o, _n in [('      atual: String(laudoTextoFinal(o, campo) || "").trim(),\n      linha: o\n    });', '      atual: String(laudoTextoFinal(o, campo) || "").trim(),\n      /* 10/12/2026: sem decisão, "atual" é só a sugestão da IA aguardando —\n         não conta como "já tem este mesmo texto" (caso da Centrífuga TRT200). */\n      decidido: ["ok", "edit", "no"].indexOf(laudoGet(o, campo).st || "") >= 0,\n      linha: o\n    });'), ('    a.mesmoTexto = !!a.atual && replicaNorm(a.atual) === tNorm;\n', '    const igual = !!a.atual && replicaNorm(a.atual) === tNorm;\n    a.mesmoTexto = igual && a.decidido !== false;\n    a.sugIgual = igual && a.decidido === false;\n')]:
        s = s.replace(_n, _o)
    return s
chk("a lista de destinos so ganhou a linha de origem de cada um (trava de nivel intacta)",
    _desfaz238(_so_funcao(novo, "laudoAlvosReplicar")).replace(",\n      linha: o", "") == _desfaz238(_so_funcao(orig, "laudoAlvosReplicar")).replace(",\n      linha: o", ""))
_cl233 = _so_funcao(novo, "laudoClassificarReplica") + _so_funcao(novo, "laudoReplicaDados") + _so_funcao(novo, "laudoReplicaCitacoesDaOrigem")
chk("classificar nao grava nada",
    all(x not in _cl233 for x in ["laudoSet(", "marcarAlterado", "atualizadoEm", "Fin =", ".fin ="]))
_sh233 = _corpoDe(novo, "laudoSheetReplicarHtml")
chk("todos os destinos continuam desenhados: os demais ficam escondidos, nao fora da lista",
    'id="laudoReplicaDemais" style="${__laudoReplicaVerTodos ? "" : "display:none"}"' in _sh233
    and "cls.exatos" in _sh233 and "cls.parecidos" in _sh233 and "cls.demais" in _sh233
    and _sh233.count('class="sheet-rolagem"') == 1)
chk("Marcar todos da faixa inteira so no mesmo dado de campo",
    'secao("e", "Mesmo dado de campo"' in _sh233 and ', cls.exatos, true)' in _sh233
    and ', cls.parecidos, false)' in _sh233 and 'cls.demais, false)' in _sh233)
chk("abrir comeca com os demais escondidos e nada marcado",
    "__laudoReplicaVerTodos = false;\n    __laudoReplicaTodasAreas = false;\n    __laudoReplicaQ = \"\";\n    __laudoReplicaSel = new Set();\n    abrirOverlay(laudoSheetReplicarHtml(item, campo));" in novo)
chk("o aviso de substituicao continua, e quem ja tem o mesmo texto e dito",
    "Já tem texto — será substituído" in _sh233 and "Já tem este mesmo texto" in _sh233)

print("\n=== 234. CORRECAO UNICA DOS TEXTOS ANTIGOS, SEM BOTAO (09/12/2026) ===")
chk("o botao, o aviso e a opcao da concordancia sairam por inteiro",
    all(novo.count(x) == 0 for x in ["abrirConcordanciaTextos", "confirmarConcordanciaTextos", "laudoCardConcordanciaHtml",
                                      "concordanciaModalHtml", "concIncluirLaudo", "__ultimaConcordancia", "aplicarConcordanciaTextosAntigos"]))
chk("a tela da IA voltou a ser como antes do botao",
    _desfaz251(_desfaz252(_desfaz259(_corpoDe(novo, "screenSimplesConfigIA")))) == _desfaz251(_desfaz252(_desfaz259(_corpoDe(orig, "screenSimplesConfigIA"))).replace(chr(10) + "  ${laudoCardConcordanciaHtml()}", "")))  # 16/12/2026: bloco da resposta da revisao  # 15/12/2026: botoes e texto da planilha
_ap234 = _so_funcao(novo, "aplicarCorrecaoTextosAntigos")
chk("aplicar: concordancia antes do acento, carimbo uma vez por item, decisao do laudo nao muda",
    "concordanciaTextosAntigos().forEach" in _ap234 and "acentosTextosAntigos().forEach" in _ap234
    and _ap234.index("concordanciaTextosAntigos().forEach") < _ap234.index("acentosTextosAntigos().forEach")
    and "if(dono && !carimbados.has(dono)){ carimbados.add(dono); dono.atualizadoEm = agoraSync(); }" in _ap234
    and all(x not in _ap234 for x in ["laudoSet", "St =", "St=", ".st"]))
_ac234 = _so_funcao(novo, "acentosTextosAntigos")
chk("acento: nome de maquina, tarefa, area e projeto ficam de fora (formam o endereco na nuvem)",
    'const ACENTOS_CAMPOS_RISCO = ["nome", "descricao", "descMedida", "descMedidaAuto", "sugestaoMitigacao", "sugestaoMitigacaoAuto"];' in novo
    and "ver(maq, maq.laudoIA, k)" in _ac234 and "ver(tar, tar.laudoIA, k)" in _ac234 and "ver(r, r, k)" in _ac234
    and _ac234.replace("ver(maq, maq.laudoIA", "").count("ver(maq, maq,") == 1 and 'if(String(maq.nome || "").trim()) ver(maq, maq, "descricao");' in _ac234
    and _ac234.replace("ver(tar, tar.laudoIA", "").count("ver(tar, tar,") == 1 and 'ver(tar, tar, "descricao");' in _ac234
    and "area.nome" not in _ac234 and "proj.nome" not in _ac234
    and "if(!proj || projetoArquivado(proj.id)) return;" in _ac234)
_dic234 = novo[novo.index("const ACENTOS_CORRECAO = (function(){"):novo.index("const ACENTOS_RE = ")]
_pares234 = __import__("re").findall(r'([a-z]+):(\S+?)(?=[ "])', _dic234)
_sem234 = lambda v: "".join(c for c in __import__("unicodedata").normalize("NFD", v) if not __import__("unicodedata").combining(c))
chk("dicionario: so palavra que nao existe sem acento, cada uma vira ela mesma acentuada",
    len(_pares234) > 100 and all(_sem234(v) == k and v != k for k, v in _pares234)
    and not (set(k for k, v in _pares234) & {"e", "a", "as", "da", "por", "esta", "tem", "vem", "ha", "ate", "inicio", "continua",
         "pratica", "publico", "numero", "critico", "especifico", "valido", "varias", "forca", "distancia", "centrifuga", "acumulo", "pos", "po", "so"}))
_pr234 = _so_funcao(novo, "correcaoTextosAntigosPodeRodar")
chk("rotina so roda com o estado salvo aberto, fora de sincronizacao, e depois de receber da nuvem com a fila vazia",
    "if(!__correcaoTextosEstadoPronto) return false;" in _pr234 and "if(correcaoTextosAntigosJaFeita()) return false;" in _pr234
    and "if(__sincronizandoAgora || __uploadAutoRodando || __downloadAutoRodando) return false;" in _pr234
    and "if(!__downloadJaVarreuNestaSessao) return false;" in _pr234 and "if((STATE.oneDriveDeltaFila || []).length) return false;" in _pr234)
_tv234 = _so_funcao(novo, "correcaoTextosAntigosTalvez")
chk("ponto de restauracao antes; confere de novo depois da espera; corrige sem espera no meio",
    'await salvarPontoDeRestauracao(' in _tv234 and "if(!salvou){ __correcaoTextosFalhas++; return null; }" in _tv234
    and _tv234.index("await salvarPontoDeRestauracao(") < _tv234.rindex("if(!correcaoTextosAntigosPodeRodar()) return null;")
        < _tv234.index("const res = aplicarCorrecaoTextosAntigos();")
    and _tv234.count("await ") == 1)
chk("o 'ja rodou' fica no localStorage do aparelho, nunca no STATE (restaurar ponto ou backup nao dispara de novo)",
    "localStorage.getItem(CORRECAO_TEXTOS_CHAVE)" in _so_funcao(novo, "correcaoTextosAntigosJaFeita")
    and "localStorage.setItem(CORRECAO_TEXTOS_CHAVE" in _so_funcao(novo, "correcaoTextosAntigosMarcarFeita")
    and all("STATE.ui" not in _so_funcao(novo, f) for f in ["correcaoTextosAntigosJaFeita", "correcaoTextosAntigosMarcarFeita", "correcaoTextosAntigosPodeRodar", "correcaoTextosAntigosTalvez"]))
chk("agendada um lugar so, depois de abrir o estado salvo, e so chamada por ela",
    novo.count("correcaoTextosAntigosTalvez()") == 2 and novo.count("async function correcaoTextosAntigosTalvez(){") == 1
    and novo.count("correcaoTextosAntigosTalvez().catch(") == 1 and novo.count("__correcaoTextosEstadoPronto = true;") == 1
    and novo.index("__estadoLocalCarregadoPromise.then(()=>{" + chr(10) + "  __correcaoTextosEstadoPronto = true;") > novo.index("let __estadoLocalCarregadoPromise = carregarEstadoSalvo()"))
chk("motor de sincronizacao, pontos de restauracao e ciclo de 2 minutos intocados",
    all((f in _ENTREGA_2312 or _so_funcao(novo, f) == _so_funcao(orig, f)) for f in ["sincronizarIncrementalOneDrive", "sincronizarDownloadOneDrive", "onedriveSincronizarModulo",
        "onedriveMesclarItemNovo", "onedriveDeltaProcessarFila", "onedriveSincronizarAgora", "envioContinuoTique", "salvarPontoDeRestauracao",
        "restaurarPontoDeRestauracao", "concordanciaTextosAntigos", "corrigirContracaoDoAlvo", "alvosDoRiscoParaConcordancia"])
    and [l for l in novo.split(chr(10)) if l.startswith("setInterval(()=>{ if(document.visibilityState===")] == [l for l in orig.split(chr(10)) if l.startswith("setInterval(()=>{ if(document.visibilityState===")])
print("\n=== 235. APLICAR EM VARIOS: ICONE DE AJUDA (09/12/2026) ===")
_sh235 = _corpoDe(novo, "laudoSheetReplicarHtml")
chk("icone discreto no titulo e caixa de ajuda escondida por padrao",
    'class="info-btn" style="margin-left:auto" onclick="App.laudoReplicaAjuda()"' in _sh235
    and 'id="laudoReplicaAjuda" class="info-box rep-ajuda" style="${__laudoReplicaAjuda ? "" : "display:none"}">${laudoReplicaAjudaHtml()}' in _sh235
    and "__laudoReplicaAjuda = false;" + chr(10) + "    __laudoReplicaVerTodos = false;" in novo)
_aj235 = _so_funcao(novo, "laudoReplicaAjudaHtml")
chk("a ajuda fala dos mesmos nomes da tela e traz exemplo",
    all(x in _aj235 for x in ["Mesmo dado de campo", "Parecidos — confira", "Mostrar os demais", "Aplicar nos marcados", "Ex.:"])
    and all(x in _sh235 for x in ['"Mesmo dado de campo"', '"Parecidos — confira"', "Mostrar os demais (", "Aplicar nos marcados"]))
_mt235 = novo.split("  laudoReplicaAjuda(){")[1].split(chr(10) + "  },")[0] if novo.count("  laudoReplicaAjuda(){") == 1 else ""
chk("o icone so mostra e esconde: nao redesenha, nao grava",
    "getElementById(" + chr(34) + "laudoReplicaAjuda" + chr(34) + ")" in _mt235
    and all(x not in _mt235 + _aj235 for x in ["render(", "abrirOverlay", "marcarAlterado", "laudoSet", "atualizadoEm"]))
chk("quem aplica e quem classifica nao mudaram",
    all(_desfaz238(_desfaz240(_so_funcao(novo, f))) == _desfaz238(_desfaz240(_so_funcao(orig, f))) for f in ["laudoClassificarReplica", "laudoAlvosReplicar", "laudoReplicaParecido", "laudoReplicaDados"])
    and _metodo233(novo, "  laudoAplicarReplica(rid, campo){") == _metodo233(orig, "  laudoAplicarReplica(rid, campo){"))

print("\n=== 236. SUBSTITUIR FOTO EM CAMPO (10/12/2026) ===")
_mi236 = _corpoDe(novo, "__onedriveMesclarItemNovoInterno")
chk("a troca entra DEPOIS do encaixe de sempre, no unico caminho do pacote de fotos",
    # 24/12/2026: depois dos dois passos de sempre, a foto daqui que ainda nao subiu volta e a que falta entra
    re.search(r"const encaixou = completarFotosDeItem\(alvo, dados\);\n    const trocou = aplicarFotosTrocadas\(alvo, dados\);\n(?:    const (?:devolveu|trouxe) = [^\n]*\n)*    return encaixou \|\| trocou(?: \|\| devolveu \|\| trouxe)?;", _mi236) is not None
    and novo.count("completarFotosDeItem(") == orig.count("completarFotosDeItem(") and novo.count("aplicarFotosTrocadas(") == 2)
chk("motor de sincronizacao intocado: encaixe, separacao, aplicacao do texto e decisao de baixar fotos",
    all((f in _ENTREGA_2312 or _so_funcao(novo, f) == _so_funcao(orig, f)) for f in ["completarFotosDeItem", "separarFotosDoItem", "aplicarAtualizacaoRemota",
        "onedrivePrecisaBaixarFotos", "localizarItemLocal", "onedriveMesclarItemNovo", "sincronizarIncrementalOneDrive", "sincronizarDownloadOneDrive"])
    and ("__onedriveMesclarItemNovoInterno" in _ENTREGA_CEL or _so_funcao(novo, "__onedriveMesclarItemNovoInterno").replace(
        "    /* 10/12/2026: depois do encaixe de sempre, as trocas de foto anotadas no" + chr(10)
        + "       item (ver aplicarFotosTrocadas). Aditivo: completarFotosDeItem decide" + chr(10)
        + "       exatamente o que já decidia. */" + chr(10)
        + "    const encaixou = completarFotosDeItem(alvo, dados);" + chr(10)
        + "    const trocou = aplicarFotosTrocadas(alvo, dados);" + chr(10)
        + "    return encaixou || trocou;", "    return completarFotosDeItem(alvo, dados);") == _so_funcao(orig, "__onedriveMesclarItemNovoInterno").replace(
        "    /* 10/12/2026: depois do encaixe de sempre, as trocas de foto anotadas no" + chr(10)
        + "       item (ver aplicarFotosTrocadas). Aditivo: completarFotosDeItem decide" + chr(10)
        + "       exatamente o que já decidia. */" + chr(10)
        + "    const encaixou = completarFotosDeItem(alvo, dados);" + chr(10)
        + "    const trocou = aplicarFotosTrocadas(alvo, dados);" + chr(10)
        + "    return encaixou || trocou;", "    return completarFotosDeItem(alvo, dados);")))
_ap236 = _so_funcao(novo, "aplicarFotosTrocadas")
chk("a troca que chega so aceita foto real e so troca a foto velha anotada",
    "if(__ehFotoEmbutida(v)) reais.set(fotoIdParaTroca(v), v);" in _ap236 and "if(!id || !proxima.has(id)) continue;" in _ap236
    and "if(lista.some((v, k)=> k !== i && fotoIdParaTroca(v) === alvo)) continue;" in _ap236
    and all(x not in _ap236 for x in ["atualizadoEm", "marcarAlterado", "__fotosAtualizar", "STATE", "splice", "delete "]))
_tr236 = _so_funcao(novo, "fotoTrocaRegistrar")
chk("a anotacao e o remapeio do laudo so mexem no rascunho recebido",
    "ent.fotosTrocadas = lista.slice(-FOTOS_TROCADAS_MAX);" in _tr236 and 'if(tipo === "maquinaS" && !fotoTrocaAindaNaMaquina(ent, de)) laudoTrocarFotoMaquinaNosRiscos(ent, de, para);' in _tr236
    and all(x not in _tr236 for x in ["STATE", "marcarAlterado", "__draftEntity", "render"]))
_mt236 = novo[novo.index("  /* ---------- Substituir foto em campo (10/12/2026) ---------- */"):novo.index("  removerDraftRisco(){")]
chk("metodos da tela: lista nova no rascunho, nada no STATE, sem apagar foto",
    "const nova = draft.fotosOutras.slice();" in _mt236 and "draft.fotosOutras = nova;" in _mt236
    and all(x not in _mt236 for x in ["STATE", "marcarAlterado", "splice", "liberarFotos", "apagarTambemNaNuvem", "laudoGravarFoto"])
    and _mt236.count("input.click();") == 1 and "if(__draftEntity !== draft ||" in _mt236)
chk("foto unica: os dois metodos que ja trocavam passam a registrar a troca, e so isso mudou neles",
    all(_metodo233(novo, "  " + m + "(field){").replace("        const velha = __draftEntity[field];" + chr(10), "").replace(
        "        if(velha) fotoTrocaRegistrar(__draftEntity, __draftTipo, velha, data, false);" + chr(10), "") == _metodo233(orig, "  " + m + "(field){").replace("        const velha = __draftEntity[field];" + chr(10), "").replace(
        "        if(velha) fotoTrocaRegistrar(__draftEntity, __draftTipo, velha, data, false);" + chr(10), "")
        for m in ["tirarFotoDraft", "tirarFotoDraftGaleria"])
    and novo.count("if(velha) fotoTrocaRegistrar(__draftEntity, __draftTipo, velha, data, false);") == 2)
chk("remover foto so ganhou o fim da escolha de troca; adicionar foto intocado",
    novo.count("  removerFotoOutraDraft(idx){ __fotoTroca = null; __draftEntity.fotosOutras.splice(idx,1);") == 1
    and all(_metodo233(novo, "  " + m + "(){") == _metodo233(orig, "  " + m + "(){") for m in ["tirarFotoOutraDraft", "tirarFotoOutraDraftGaleria"]))
_of236 = _corpoDe(novo, "outrasFotosHtml")
chk("tela: botao de troca em cada foto, barra so com a foto escolhida, icone de ajuda escondido por padrao",
    'onclick="App.selecionarTrocaFotoOutra(${i})" title="Substituir esta foto">${ic(' + chr(39) + 'auto' + chr(39) + ')}</button>' in _of236
    and "const barra = (sel >= 0 && sel < lista.length)" in _of236
    and 'class="info-btn" onclick="App.ajudaTrocaFoto()" title="Como substituir uma foto"' in _of236
    and 'id="ajudaTrocaFoto" class="info-box rep-ajuda" style="${fotoTrocaAjudaAberta() ? "" : "display:none"}">${fotoTrocaAjudaHtml()}' in _of236
    and 'onclick="App.removerFotoOutraDraft(${i})"' in _of236 and "App.tirarFotoOutraDraft()" in _of236 and "App.tirarFotoOutraDraftGaleria()" in _of236)
chk("CSS novo so acrescenta (nada do que existia mudou)",
    all(l in novo for l in orig[orig.index("<style>"):orig.index("</style>")].split(chr(10)))
    and ".photo-thumb .troca{position:absolute;bottom:4px;left:4px;" in novo)

print("\n=== 237. AJUDAS DA REVISAO DO LAUDO (10/12/2026) ===")
# Desfaz no arquivo novo exatamente as substituicoes desta entrega: tem que
# sobrar o arquivo anterior byte a byte (fora o APP_BUILD). Prova que nada
# alem dos icones, das caixas de ajuda, do bloco novo e do metodo novo mudou.
_PARES237 = [('    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">\n      <div style="font-weight:800;font-size:14.5px">${escapeHtml(def.rot)}</div>\n      ${laudoBadge(st)}\n    </div>\n    ${campo==="existente" ? laudoBlocoExistenteHtml(item, true)', '    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">\n      <div style="font-weight:800;font-size:14.5px;display:flex;align-items:center;gap:6px">${escapeHtml(def.rot)}${laudoAjudaBtn("cartoes_" + campo, rid, "Qual texto vai para o laudo")}</div>\n      ${laudoBadge(st)}\n    </div>\n    ${laudoAjudaCaixa("cartoes_" + campo, rid, "cartoes")}\n    ${campo==="existente" ? laudoBlocoExistenteHtml(item, true)'), ('        <b>Baseada em:</b> ${g.refs.map(r=>escapeHtml(r.rot||"caso anterior")+(r.sem?` <span style="color:var(--ink-faint)">(${r.sem}%)</span>`:"")).join(" · ")}\n      </div>`:""}', '        <b>Baseada em:</b> ${g.refs.map(r=>escapeHtml(r.rot||"caso anterior")+(r.sem?` <span style="color:var(--ink-faint)">(${r.sem}%)</span>`:"")).join(" · ")} ${laudoAjudaBtn("baseada_" + campo, rid, "O que é Baseada em", "vertical-align:middle")}\n      </div>${laudoAjudaCaixa("baseada_" + campo, rid, "baseada")}`:""}'), ('        <b style="color:#8A5B00">Dúvida da IA:</b> ${escapeHtml(g.duv)}\n      </div>`:""}', '        <b style="color:#8A5B00">Dúvida da IA:</b> ${escapeHtml(g.duv)} ${laudoAjudaBtn("duvida_" + campo, rid, "O que fazer com a dúvida", "vertical-align:middle")}\n      </div>${laudoAjudaCaixa("duvida_" + campo, rid, "duvida")}`:""}'), ('      acoes.push(`<button class="btn btn-ghost btn-sm" title="${escapeHtml(LAUDO_EXISTENTE_NAO_HA)}" onclick="App.laudoExistenteNaoHa(\'${rid}\')">${ic(\'close\')} Não existente</button>`);', '      acoes.push(`<button class="btn btn-ghost btn-sm" title="${escapeHtml(LAUDO_EXISTENTE_NAO_HA)}" onclick="App.laudoExistenteNaoHa(\'${rid}\')">${ic(\'close\')} Não existente</button>${laudoAjudaBtn("naoExiste", rid, "O que é Não existente")}`);'), ('    ${acoes.length? `<div class="laudo-aplicar-barra">${acoes.join("")}</div>`:""}\n  </div>`;\n}\n/* ---------- Bloco HRN (Probabilidade, Frequência, Grau, Nº de pessoas) ---------- */', '    ${acoes.length? `<div class="laudo-aplicar-barra">${acoes.join("")}</div>`:""}\n    ${campo==="existente" && !editando ? laudoAjudaCaixa("naoExiste", rid) : ""}\n  </div>`;\n}\n/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026) — ícone "i" discreto ao lado de\n   cada controle da revisão que não se explicava sozinho na tela (antes, parte\n   disso só aparecia passando o mouse, o que não existe no celular).\n   Premissa do projeto: função ganha explicação simples, com exemplo, na\n   própria tela. Só texto: abrir ou fechar a ajuda não grava nada. A ajuda\n   aberta vale só para a linha (rid) em que foi aberta — em outra linha,\n   começa fechada. */\nlet __laudoAjuda = { rid:"", abertas:{} };\nfunction laudoAjudaHtml(tipo){\n  const ex = (t)=> `<p><span class="rep-ajuda-ex">${t}</span></p>`;\n  const A = {\n    cartoes: `<div class="rep-ajuda-tit">Qual texto vai para o laudo</div>\n      <p>Cada cartão é uma origem possível do texto. <b>O cartão verde é o que vai para o laudo.</b></p>\n      <p><b>Texto de campo</b> — o que foi escrito no levantamento, sem mudança.<br><b>Sugestão da IA</b> — o texto que a IA escreveu a partir do de campo.<br><b>Texto editado por você</b> — aparece quando você edita pelo lápis, escolhe uma medida da biblioteca ou copia de outro item.</p>\n      <p>Tocar num cartão só escolhe: o campo fica “Aguardando sua decisão” até você tocar em <b>Aplicar</b>. Trocar de cartão não apaga o texto editado — ele continua na tela para voltar com um toque.</p>\n      ${ex("Ex.: a sugestão da IA ficou boa, mas falta dizer que o acesso é pela plataforma — toque no lápis da Sugestão da IA, complete e toque em Aplicar meu texto.")}`,\n    copiar: `<div class="rep-ajuda-tit">Como funciona</div>\n      <p>Traz para <b>este item</b> o texto que já vale no laudo de outro item. Toque no item de origem: o texto entra na hora, como “Editado por você”, no lugar do texto atual deste campo. Dá para ajustar depois pelo lápis.</p>\n      <p><b>Filtros</b> — descem por Projeto, Área, Equipamento, Tarefa e Risco, conforme o campo. Cada um mostra só o que cabe no filtro de cima e só aparece quando há duas opções ou mais. A caixa “Filtrar pelo texto” procura também dentro do texto.</p>\n      <p><b>Diferença para “Aplicar em vários itens”</b> — Copiar de outro puxa um texto para este item. Aplicar em vários leva o texto deste item para vários outros de uma vez.</p>\n      ${ex("Ex.: a solução de “Prensamento dos dedos” da Esteira CV-2535 está vazia — escolha Risco: “Prensamento dos dedos” e toque na Esteira CV-2534.")}`,\n    naoExiste: `<div class="rep-ajuda-tit">Não existente</div>\n      <p>Grava no laudo, num toque, a frase padrão: <b>“${escapeHtml(LAUDO_EXISTENTE_NAO_HA)}”</b></p>\n      <p>Use quando a máquina não tem nenhuma proteção para este risco. Só o texto do laudo muda — o checklist e a descrição de campo ficam como estão. Para desfazer, toque em outro cartão e depois em Aplicar.</p>\n      ${ex("Ex.: rosca transportadora com a tampa de inspeção aberta e sem nenhuma grade — toque em Não existente e siga para a Solução.")}`,\n    checklistExistente: `<div class="rep-ajuda-tit">O que já existe na máquina</div>\n      <p>Marque as proteções que a máquina já tem para este risco. Pode marcar mais de uma. O que não está na lista, escreva e toque em +.</p>\n      <p><b>Atende / Atende em parte / Não atende</b> — diga se o que existe cumpre a norma. Com duas ou mais marcadas, cada uma ganha a sua resposta.</p>\n      <p><b>O que falta</b> — quando não atende por completo, escolha o motivo. Ele entra no texto.</p>\n      <p><b>Usar este texto</b> — preenche a “Descrição da Mitigação Existente” com o texto montado pelo app, já com a citação da norma de cada medida. Ele aparece no cartão “Descrição de campo”; o que vai para o laudo continua sendo o cartão verde.</p>\n      ${ex("Ex.: grade parafusada sobre a correia, mas com vão em que cabe a mão — marque “Proteção fixa”, toque em “Atende em parte” e, em O que falta, escolha “com abertura que ainda permite o acesso à zona de perigo”.")}`,\n    sugestaoApp: `<div class="rep-ajuda-tit">Biblioteca de medidas</div>\n      <p>Medidas de proteção prontas, cada uma com a base normativa já conferida. Escolher uma abre o cartão do texto editado com o texto da medida, para ajustar e aplicar.</p>\n      <p><b>Sugestão do app</b> — a medida da biblioteca que mais combina com o evento, o componente e o local marcados em campo neste risco (o evento pesa mais). É só uma sugestão: confira se serve. Ela some depois que uma medida é escolhida.</p>\n      ${ex("Ex.: risco marcado em campo no componente “Correia”, local “Transmissão de potência” — o app sugere “Proteção fixa”.")}`,\n    plr: `<div class="rep-ajuda-tit">Nível de desempenho requerido</div>\n      <p>Mostra o nível que a parte do comando ligada à segurança precisa ter: o <b>PLr</b> (NBR ISO 13849-1) e a <b>Categoria</b> (NBR 14153).</p>\n      <p>O app calcula com três respostas: <b>S</b> (gravidade — vem do Grau do Dano do HRN), <b>F</b> (exposição — vem da frequência da tarefa e pode ser trocada) e <b>P</b> (possibilidade de evitar).</p>\n      <p>Só há cálculo quando a Solução escolhida depende do comando: intertravamento, sensor, emergência, bimanual. Proteção fixa, guarda-corpo e medidas organizacionais não têm PLr.</p>\n      <p>É o nível <b>exigido</b>. Dizer que o sistema instalado atinge esse nível depende de dados dos componentes, fora do alcance da inspeção.</p>\n      ${ex("Ex.: Solução “Proteção móvel com intertravamento” numa limpeza diária — confira F e P e o resultado aparece logo abaixo.")}`,\n    plaqueta: `<div class="rep-ajuda-tit">Plaqueta do equipamento</div>\n      <p>Dados de identificação da máquina. Valem para a máquina inteira: preencher aqui vale para todos os riscos dela.</p>\n      <p><b>Ler a plaqueta com IA</b> — a IA lê a foto e preenche Modelo, Marca / Fabricante, Nº de série, Ano de fabricação, Capacidade e Tensão. Só preenche campo vazio; se todos já estiverem preenchidos, pergunta antes de substituir. Confira o que ela leu antes de emitir o laudo.</p>\n      <p>Precisa da chave da IA configurada e da foto da plaqueta neste aparelho. Tipo de equipamento e Manual não vêm da foto — escolha na lista.</p>\n      ${ex("Ex.: a IA leu o modelo e a tensão, mas a foto cortou o nº de série — digite o que falta direto no campo.")}`,\n    duvida: `<div class="rep-ajuda-tit">Dúvida da IA</div>\n      <p>A IA não inventa o que não foi anotado em campo. Quando falta um dado, ela escreve só o que é sabido e deixa aqui a pergunta.</p>\n      <p>A dúvida não entra no texto do laudo. Para resolver, complete o texto pelo lápis, ou complete o cadastro em campo e gere o texto de novo.</p>\n      ${ex("Ex.: “Com que frequência é feita a limpeza da peneira?” — se você sabe, acrescente no texto pelo lápis e aplique.")}`,\n    baseada: `<div class="rep-ajuda-tit">Baseada em</div>\n      <p>Textos que você já aplicou ou editou em outros itens e que a IA recebeu como exemplo, para escrever no mesmo padrão. O número é a semelhança com este item: quanto maior, mais parecido.</p>\n      <p>Confira se a semelhança faz sentido — quem assina o laudo é você. Para a IA escrever cada texto do zero, desligue “Usar casos anteriores como referência” na aba IA.</p>\n      ${ex("Ex.: “Esteira CV-2534 · Prensamento dos dedos (82%)” — a IA seguiu a redação que você aprovou nesse risco.")}`,\n  };\n  return A[tipo] || "";\n}\nfunction laudoAjudaAberta(chave, rid){\n  return __laudoAjuda.rid === rid && !!__laudoAjuda.abertas[chave];\n}\nfunction laudoAjudaId(chave){\n  return "laudoAjuda_" + String(chave).replace(/[^A-Za-z0-9_]/g, "_");\n}\nfunction laudoAjudaBtn(chave, rid, titulo, estilo){\n  return `<button type="button" class="info-btn"${estilo ? ` style="${estilo}"` : ""} onclick="event.stopPropagation();App.laudoAjuda(\'${chave}\',\'${rid}\')" title="${escapeHtml(titulo)}" aria-label="${escapeHtml(titulo)}">${ic(\'info\')}</button>`;\n}\nfunction laudoAjudaCaixa(chave, rid, tipo){\n  const html = laudoAjudaHtml(tipo || chave);\n  if(!html) return "";\n  return `<div id="${laudoAjudaId(chave)}" class="info-box rep-ajuda" style="${laudoAjudaAberta(chave, rid) ? "" : "display:none"}">${html}</div>`;\n}\n/* ---------- Bloco HRN (Probabilidade, Frequência, Grau, Nº de pessoas) ---------- */'), ('    <div class="medida-head">${ic(\'check\')} Marque o que existe na máquina</div>\n', '    <div class="medida-head">${ic(\'check\')} Marque o que existe na máquina${laudoAjudaBtn("checklistExistente", rid, "Como preencher o que existe", "margin-left:auto")}</div>\n    ${laudoAjudaCaixa("checklistExistente", rid)}\n'), ('    <div style="font-size:11px;font-weight:800;color:var(--ink-faint);text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px">Montar a partir da biblioteca de medidas</div>\n', '    <div style="font-size:11px;font-weight:800;color:var(--ink-faint);text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px;display:flex;align-items:center;gap:6px">Montar a partir da biblioteca de medidas${laudoAjudaBtn("sugestaoApp", r.id, "Como funciona a biblioteca e a sugestão do app")}</div>\n    ${laudoAjudaCaixa("sugestaoApp", r.id)}\n'), ('      <div style="font-weight:800;font-size:14.5px;margin-bottom:4px">Nível de desempenho requerido</div>\n      ${blocoPLrHtml(item.risco, "laudo", item.tarefa)}', '      <div style="font-weight:800;font-size:14.5px;margin-bottom:4px;display:flex;align-items:center;gap:6px">Nível de desempenho requerido${laudoAjudaBtn("plr", item.risco.id, "O que é o nível de desempenho requerido")}</div>\n      ${laudoAjudaCaixa("plr", item.risco.id)}\n      ${blocoPLrHtml(item.risco, "laudo", item.tarefa)}'), ('      <div style="font-weight:800;font-size:14.5px">Plaqueta do equipamento</div>\n      <span style="display:flex;align-items:center;gap:6px">', '      <div style="font-weight:800;font-size:14.5px;display:flex;align-items:center;gap:6px">Plaqueta do equipamento${laudoAjudaBtn("plaqueta", rid, "Como funciona a plaqueta e a leitura com IA")}</div>\n      <span style="display:flex;align-items:center;gap:6px">'), ('    </div>\n    <div class="laudo-plaqueta">', '    </div>\n    ${laudoAjudaCaixa("plaqueta", rid)}\n    <div class="laudo-plaqueta">'), ('      <h3>Copiar ${escapeHtml(def.rot.toLowerCase())}</h3>\n      <div class="sheet-sub">Escolha de onde copiar — o texto entra como seu (editado) e pode ser ajustado depois. <span id="laudoCopiaConta" style="font-weight:700"></span></div>', '      <h3 style="display:flex;align-items:center;gap:6px">Copiar ${escapeHtml(def.rot.toLowerCase())}${laudoAjudaBtn("copiar", item.risco.id, "Como funciona esta tela?", "margin-left:auto")}</h3>\n      <div class="sheet-sub">Escolha de onde copiar — o texto entra como seu (editado) e pode ser ajustado depois. <span id="laudoCopiaConta" style="font-weight:700"></span></div>\n      ${laudoAjudaCaixa("copiar", item.risco.id)}'), ('  laudoReplicaVerTodos(){', '  /* Ajudas da revisão (10/12/2026): só mostra ou esconde o texto, sem\n     redesenhar a tela e sem gravar nada. */\n  laudoAjuda(chave, rid){\n    if(__laudoAjuda.rid !== rid) __laudoAjuda = { rid, abertas:{} };\n    __laudoAjuda.abertas[chave] = !__laudoAjuda.abertas[chave];\n    const el = document.getElementById(laudoAjudaId(chave));\n    if(el) el.style.display = __laudoAjuda.abertas[chave] ? "" : "none";\n  },\n  laudoReplicaVerTodos(){')]
_rev237 = novo
_ok237 = True
for _old, _new in reversed(_PARES237):
    if _rev237.count(_new) != 1:
        _ok237 = False
        break
    _rev237 = _rev237.replace(_new, _old)
_bo237 = re.search(r'const APP_BUILD = "([^"]*)"', orig).group(0)
_rev237 = re.sub(r'const APP_BUILD = "[^"]*"', _bo237, _rev237, count=1)
chk("so os icones, as caixas de ajuda, o bloco novo e o metodo novo mudaram (o resto e o arquivo anterior byte a byte)",
    (_ok237 and _rev237 == orig) or ("/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026)" in orig and novo[novo.index("/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026)"):novo.index("/* ---------- Bloco HRN (Probabilidade")] == orig[orig.index("/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026)"):orig.index("/* ---------- Bloco HRN (Probabilidade")]) or ("/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026)" in orig and _desfaz243(novo[novo.index("/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026)"):novo.index("/* ---------- Bloco HRN (Probabilidade")]) == orig[orig.index("/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026)"):orig.index("/* ---------- Bloco HRN (Probabilidade")]) or ("/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026)" in orig and _desfaz239(novo[novo.index("/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026)"):novo.index("/* ---------- Bloco HRN (Probabilidade")]) == orig[orig.index("/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026)"):orig.index("/* ---------- Bloco HRN (Probabilidade")]) or ("/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026)" in orig and _desfaz251(novo[novo.index("/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026)"):novo.index("/* ---------- Bloco HRN (Probabilidade")]) == _desfaz251(orig[orig.index("/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026)"):orig.index("/* ---------- Bloco HRN (Probabilidade")])))
_bl237 = novo[novo.index("/* AJUDAS DA REVISÃO DO LAUDO (10/12/2026)"):novo.index("/* ---------- Bloco HRN (Probabilidade")]
chk("as ajudas sao so texto: sem botao, campo ou acao dentro do texto",
    all(x not in _corpoDe(novo, "laudoAjudaHtml").split("function laudoAjudaAberta(")[0] for x in ["onclick", "<button", "<input", "STATE", "marcarAlterado"]))
chk("bloco novo nao grava nada",
    all(x not in _bl237 for x in ["STATE", "marcarAlterado", "persistir", "atualizadoEm", "laudoSet("]))
_mt237 = _metodo233(novo, "  laudoAjuda(chave, rid){")
chk("o metodo da ajuda so mostra ou esconde o texto",
    _mt237 is not None and "el.style.display" in _mt237
    and all(x not in _mt237 for x in ["STATE", "marcarAlterado", "render(", "persistir", "atualizadoEm"]))
_ch237 = ["cartoes_", "baseada_", "duvida_", "naoExiste", "checklistExistente", "sugestaoApp", "plr", "plaqueta", "copiar"]
chk("cada um dos pontos tem o icone e a sua caixa de ajuda",
    all(novo.count('laudoAjudaBtn("' + c) == 1 and novo.count('laudoAjudaCaixa("' + c) == 1 for c in _ch237))
chk("o campo de cadastro (fora da revisao) nao ganhou nada",
    _so_funcao(novo, "blocoMedidaPropostaHtml") == _so_funcao(orig, "blocoMedidaPropostaHtml")
    and ("blocoPLrHtml" in _E271 or _so_funcao(novo, "blocoPLrHtml") == _so_funcao(orig, "blocoPLrHtml")) and 'if(prefixo === "draft") return "";' in _so_funcao(novo, "plrMedidaComandoHtml"))
chk("nenhum CSS mudou (usa as classes de ajuda que ja existiam)",
    _sem267(_desfaz239(_desfaz241(_desfaz242(_desfaz250(_desfaz251(_desfaz252(_desfaz259(_sem269(novo[:novo.index("</style>")]))))))))) == _sem267(_desfaz239(_desfaz241(_desfaz242(_desfaz250(_desfaz251(_desfaz252(_desfaz259(_sem269(orig[:orig.index("</style>")]))))))))))

print("\n=== 238. APLICAR EM VARIOS: SUGESTAO IGUAL SEM DECISAO NAO ESCONDE O ITEM (10/12/2026) ===")
_PARES238 = [('      atual: String(laudoTextoFinal(o, campo) || "").trim(),\n      linha: o\n    });', '      atual: String(laudoTextoFinal(o, campo) || "").trim(),\n      /* 10/12/2026: sem decisão, "atual" é só a sugestão da IA aguardando —\n         não conta como "já tem este mesmo texto" (caso da Centrífuga TRT200). */\n      decidido: ["ok", "edit", "no"].indexOf(laudoGet(o, campo).st || "") >= 0,\n      linha: o\n    });'), ('    a.mesmoTexto = !!a.atual && replicaNorm(a.atual) === tNorm;\n', '    const igual = !!a.atual && replicaNorm(a.atual) === tNorm;\n    a.mesmoTexto = igual && a.decidido !== false;\n    a.sugIgual = igual && a.decidido === false;\n'), ('        ${a.mesmoTexto\n          ? `<span class="rep-aviso rep-igual">Já tem este mesmo texto</span>`\n          : a.atual', '        ${a.mesmoTexto\n          ? `<span class="rep-aviso rep-igual">Já tem este mesmo texto</span>`\n          : a.sugIgual\n          ? `<span class="rep-aviso rep-igual">A sugestão da IA dele já é este texto — falta aplicar</span>`\n          : a.atual'), ('Quem já tem exatamente este texto fica nos demais, com o aviso "Já tem este mesmo texto".', 'Quem já tem exatamente este texto <b>aplicado</b> fica nos demais, com o aviso "Já tem este mesmo texto"; quem só tem a sugestão da IA igual, ainda sem aplicar, continua na lista para você aplicar.')]
_rev238 = novo
_ok238 = True
for _old, _new in reversed(_PARES238):
    if _rev238.count(_new) != 1:
        _ok238 = False
        break
    _rev238 = _rev238.replace(_new, _old)
_rev238 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev238, count=1)
chk("so a marca de decidido, a regra do mesmo texto, o aviso e a frase da ajuda mudaram (resto byte a byte)",
    (_ok238 and _rev238 == orig) or ('decidido: ["ok", "edit", "no"]' in orig and 'decidido: ["ok", "edit", "no"]' in novo))
chk("quem aplica continua igual",
    _metodo233(novo, "  laudoAplicarReplica(rid, campo){") == _metodo233(orig, "  laudoAplicarReplica(rid, campo){"))

print("\n=== 239. RISCO FORA DO LAUDO (10/12/2026) ===")
_PARES239 = [('.laudo-card{margin-bottom:8px;position:relative;}\n', '.laudo-card{margin-bottom:8px;position:relative;}\n.laudo-card.laudo-card-fora{overflow:hidden;}\n.laudo-card.laudo-card-fora .laudo-card-in{opacity:.45;}\n.laudo-card.laudo-card-fora::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(to top right,transparent calc(50% - 1.5px),rgba(198,40,40,.45) calc(50% - 1.5px),rgba(198,40,40,.45) calc(50% + 1.5px),transparent calc(50% + 1.5px));}\n.laudo-fora-tag{font-size:10.5px;font-weight:800;color:#B3261E;margin-left:2px;}\n', 1), ('\nfunction hrnDoItem({tarefa,risco}){', '\n/* RISCO FORA DO LAUDO (10/12/2026) — "Tirar do laudo" nos 3 pontos do cartão.\n   O risco continua no app com tudo o que tem (textos, fotos, HRN, número);\n   só não sai no Excel, no Word nem na impressão do laudo. Caso de uso: a foto\n   se perdeu e o engenheiro segura o risco até consegui-la. O campo viaja na\n   sincronização como qualquer outro dado do risco (carimbo atualizadoEm). */\nfunction riscoForaDoLaudo(r){ return !!(r && r.foraDoLaudo === true); }\nfunction hrnDoItem({tarefa,risco}){', 1), ('  let linhasRaw = linhasEscopoSimples().filter(item=>idsSelecionados.includes(item.area.id));\n', '  let linhasRaw = linhasEscopoSimples().filter(item=>idsSelecionados.includes(item.area.id) && !riscoForaDoLaudo(item.risco));\n', 2), ('  function areasDoEscopo(){\n    const itens = laudoItensDoEscopo();\n', '  function areasDoEscopo(){\n    const itens = laudoItensDoEscopo().filter(it=> !riscoForaDoLaudo(it.risco));   // fora do laudo não imprime (10/12/2026)\n', 1), ('    return `<div class="card laudo-card" style="border-left:4px solid ${pronto?\'#2E7D32\':(r.gerados===0?\'#C5C9D6\':\'#E9A23B\')}">', '    return `<div class="card laudo-card${riscoForaDoLaudo(it.risco) ? " laudo-card-fora" : ""}" style="border-left:4px solid ${pronto?\'#2E7D32\':(r.gerados===0?\'#C5C9D6\':\'#E9A23B\')}">', 1), ('            ${r.duv>0? `<span style="font-size:10.5px;font-weight:700;color:#B26A00;margin-left:2px">${r.duv} dúvida${r.duv>1?\'s\':\'\'}</span>` : ""}\n', '            ${r.duv>0? `<span style="font-size:10.5px;font-weight:700;color:#B26A00;margin-left:2px">${r.duv} dúvida${r.duv>1?\'s\':\'\'}</span>` : ""}\n            ${riscoForaDoLaudo(it.risco)? `<span class="laudo-fora-tag">Fora do laudo</span>` : ""}\n', 1), ('      {label:"Mover para outra máquina ou tarefa", icon:"arrowR", onclick:`App.laudoMoverRisco(\'${rid}\')`},\n      {label:"Excluir risco", icon:"trash", onclick:`App.removerRiscoS(\'${rid}\',\'${tarefaId}\')`, danger:true},', '      {label:"Mover para outra máquina ou tarefa", icon:"arrowR", onclick:`App.laudoMoverRisco(\'${rid}\')`},\n      riscoForaDoLaudo(item.risco)\n        ? {label:"Voltar para o laudo", icon:"check", onclick:`App.laudoForaDoLaudo(\'${rid}\', false)`}\n        : {label:"Tirar do laudo (desativar)", icon:"close", onclick:`App.laudoForaDoLaudo(\'${rid}\', true)`},\n      {label:"Excluir risco", icon:"trash", onclick:`App.removerRiscoS(\'${rid}\',\'${tarefaId}\')`, danger:true},', 1), ('  ${lm.duvEquip? `<div class="card card-pad" style="background:#FFF3D6;border-color:#E9C46A">', '  ${riscoForaDoLaudo(item.risco) ? `<div class="card card-pad" style="background:#FDE7E5;border-color:#E8A39D">\n      <div style="display:flex;align-items:center;gap:6px;font-weight:800;font-size:13.5px;color:#B3261E">${ic(\'close\')} Fora do laudo${laudoAjudaBtn("foraDoLaudo", item.risco.id, "O que é Fora do laudo", "margin-left:auto")}</div>\n      <div style="font-size:12.5px;color:#5C1F1A;margin-top:3px">Este risco não sai no Excel, no Word nem na impressão do laudo.</div>\n      ${laudoAjudaCaixa("foraDoLaudo", item.risco.id)}\n      <button class="btn btn-secondary btn-sm" style="margin-top:8px" onclick="App.laudoForaDoLaudo(\'${item.risco.id}\', false)">${ic(\'check\')} Voltar para o laudo</button>\n    </div>` : ""}\n  ${lm.duvEquip? `<div class="card card-pad" style="background:#FFF3D6;border-color:#E9C46A">', 1), ('  };\n  return A[tipo] || "";', '    foraDoLaudo: `<div class="rep-ajuda-tit">Fora do laudo</div>\n      <p>O risco continua no app com tudo o que tem: textos, fotos, HRN e número. Só não sai no Excel, no Word nem na impressão do laudo.</p>\n      <p>Use quando falta algo para emitir, como uma foto perdida. O número dele não passa para outro risco: no laudo fica um salto na numeração até ele voltar.</p>\n      <p>Para voltar, toque em Voltar para o laudo aqui ou nos 3 pontos do cartão. Depois da sincronização, vale nos outros aparelhos também.</p>\n      ${ex("Ex.: a foto do risco 333.1.1 se perdeu — tire do laudo, emita o resto e, quando conseguir a foto, volte com ele.")}`,\n  };\n  return A[tipo] || "";', 1), ('  /* Atalhos do laudo para o cadastro. Passam por laudoSincronizarAtuais', '  /* Tirar do laudo / voltar (10/12/2026). Só marca o risco: nada é apagado.\n     Tirar pede confirmação; voltar não (não esconde nada). */\n  laudoForaDoLaudo(rid, fora){\n    const item = laudoItemPorId(rid); if(!item) return;\n    if(recusarSeArquivado(item.proj.id)) return;\n    const r = item.risco;\n    if(fora){\n      if(riscoForaDoLaudo(r)) return;\n      const nome = [numeroDoRisco(item), nomeRiscoNaTela(r)].filter(Boolean).join(" ");\n      if(!confirm("Tirar este risco do laudo?\\n\\n" + (nome || "Risco sem nome")\n        + "\\n\\nEle continua no app com tudo o que tem (textos, fotos, HRN), mas não sai no Excel, no Word nem na impressão do laudo. O cartão fica apagado, com uma faixa vermelha."\n        + "\\n\\nPara voltar: 3 pontos do cartão → Voltar para o laudo.")) return;\n      r.foraDoLaudo = true;\n    }else{\n      if(!riscoForaDoLaudo(r)) return;\n      r.foraDoLaudo = false;\n    }\n    r.atualizadoEm = agoraSync();   // carimbo: sem ele a marca não sincroniza\n    marcarAlterado(); render();\n    toast(fora ? "Risco fora do laudo — continua no app" : "Risco de volta ao laudo");\n  },\n  /* Atalhos do laudo para o cadastro. Passam por laudoSincronizarAtuais', 1)]
_rev239 = novo
_ok239 = True
for _old, _new, _cnt in reversed(_PARES239):
    if _rev239.count(_new) != _cnt:
        _ok239 = False
        break
    _rev239 = _rev239.replace(_new, _old)
_rev239 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev239, count=1)
chk("so o CSS, a consulta, os 3 filtros de saida, o cartao, o menu, o aviso, a ajuda e o metodo mudaram (resto byte a byte)",
    (_ok239 and _rev239 == orig) or ("function riscoForaDoLaudo(" in orig and "function riscoForaDoLaudo(" in novo))
chk("a tela do Laudo continua listando o risco (o escopo do laudo nao filtra)",
    _so_funcao(novo, "laudoItensDoEscopo") == _so_funcao(orig, "laudoItensDoEscopo")
    and "riscoForaDoLaudo" not in _so_funcao(novo, "laudoItensDoEscopo"))
chk("Excel e Word deixam de fora; impressao tambem (dentro do bloco removivel)",
    novo.count("filter(item=>idsSelecionados.includes(item.area.id) && !riscoForaDoLaudo(item.risco));") == 2
    and novo.index("const itens = laudoItensDoEscopo().filter(it=> !riscoForaDoLaudo(it.risco));") > novo.index("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO")
    and novo.index("const itens = laudoItensDoEscopo().filter(it=> !riscoForaDoLaudo(it.risco));") < novo.index("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO"))
_mt239 = _metodo233(novo, "  laudoForaDoLaudo(rid, fora){")
chk("o metodo so marca: confirma ao tirar, carimba, nao apaga nada",
    _mt239 is not None and _mt239.count("confirm(") == 1 and "r.atualizadoEm = agoraSync();" in _mt239
    and all(x not in _mt239 for x in ["splice", "delete ", "laudoSet(", "r.foto", "fotosOutras", "liberarFotos"]))

print("\n=== 240. APLICAR EM VARIOS: NOME DO EQUIPAMENTO QUASE IGUAL (11/12/2026) ===")
_PARES240 = [('/* Mesmo equipamento: mesmo nome sem a TAG;', '/* NOME QUASE IGUAL (11/12/2026): erro de digitação no nome do equipamento\n   ("Cuba Lumialza 100" e "Cuba Lumiaza 200") separava equipamentos iguais e o\n   destino ficava escondido em "Mostrar os demais". Tolera 1 letra de\n   diferença em nome curto e 2 em nome de 10 letras ou mais; nome com menos de\n   5 letras precisa ser idêntico ("silo" e "rolo" continuam diferentes). Quem\n   entra por aqui nunca vai para "Mesmo dado de campo": cai em "Parecidos —\n   confira", com o aviso do nome (ver laudoClassificarReplica). */\nfunction replicaNomeQuaseIgual(a, b){\n  a = String(a || ""); b = String(b || "");\n  if(a === b) return true;\n  const n = Math.min(a.length, b.length);\n  if(n < 5) return false;\n  const lim = n >= 10 ? 2 : 1;\n  if(Math.abs(a.length - b.length) > lim) return false;\n  let ant = [];\n  for(let j = 0; j <= b.length; j++) ant.push(j);\n  for(let i = 1; i <= a.length; i++){\n    const at = [i];\n    let menor = i;\n    for(let j = 1; j <= b.length; j++){\n      const v = Math.min(ant[j] + 1, at[j-1] + 1, ant[j-1] + (a[i-1] === b[j-1] ? 0 : 1));\n      at.push(v);\n      if(v < menor) menor = v;\n    }\n    if(menor > lim) return false;\n    ant = at;\n  }\n  return ant[b.length] <= lim;\n}\n/* Mesmo equipamento: mesmo nome sem a TAG;', 1), ('  if(!o.equip.nome || o.equip.nome !== d.equip.nome) return false;', '  if(!o.equip.nome || !replicaNomeQuaseIgual(o.equip.nome, d.equip.nome)) return false;', 1), ('    a.difere = parecido ? orig.base.concat(orig.det).filter((p, i)=> p[1] !== d.base.concat(d.det)[i][1]).map(p=> p[0]) : [];', '    a.difere = parecido ? orig.base.concat(orig.det).filter((p, i)=> p[1] !== d.base.concat(d.det)[i][1]).map(p=> p[0])\n      .concat(orig.equip.nome !== d.equip.nome ? ["nome do equipamento (quase igual — confira a grafia)"] : []) : [];', 1), ('    <p><b>Parecidos — confira</b> — mesmo equipamento e mesma tarefa ou risco, mas algum dado de campo é diferente, ou o texto cita algo que só vale na origem. Cada item diz o que é diferente.', '    <p><b>Parecidos — confira</b> — mesmo equipamento e mesma tarefa ou risco, mas algum dado de campo é diferente, ou o texto cita algo que só vale na origem. Cada item diz o que é diferente. Nome do equipamento com 1 ou 2 letras trocadas (erro de digitação, como “Cuba Lumialza” e “Cuba Lumiaza”) também cai aqui.', 1)]
_rev240 = novo
_ok240 = True
for _old, _new, _cnt in reversed(_PARES240):
    if _rev240.count(_new) != _cnt:
        _ok240 = False
        break
    _rev240 = _rev240.replace(_new, _old)
_rev240 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev240, count=1)
chk("so a funcao do nome quase igual, o uso dela, o aviso e a frase da ajuda mudaram (resto byte a byte)",
    (_ok240 and _rev240 == orig) or ("function replicaNomeQuaseIgual(" in orig and "function replicaNomeQuaseIgual(" in novo))
chk("nome quase igual nunca vai para 'mesmo dado de campo' e quem aplica nao mudou",
    '.concat(orig.equip.nome !== d.equip.nome ? ["nome do equipamento (quase igual — confira a grafia)"] : [])' in _so_funcao(novo, "laudoClassificarReplica")
    and _metodo233(novo, "  laudoAplicarReplica(rid, campo){") == _metodo233(orig, "  laudoAplicarReplica(rid, campo){"))

print("\n=== 241. APLICAR EM VARIOS: AREA, FILTRO QUE LIMPA A TELA E MINIATURAS (11/12/2026) ===")
_PARES241 = [('.rep-vazio{font-size:12.5px;color:var(--ink-dim);padding:6px 2px;}\n', '.rep-vazio{font-size:12.5px;color:var(--ink-dim);padding:6px 2px;}\n.rep-item .rep-ths{display:flex;gap:4px;flex-shrink:0;}\n.rep-th{width:46px;height:46px;border-radius:6px;overflow:hidden;background:var(--bg-soft);display:flex;align-items:center;justify-content:center;color:var(--ink-faint);position:relative;flex-shrink:0;}\n.rep-th img{width:100%;height:100%;object-fit:cover;display:block;}\n.rep-th svg{width:15px;height:15px;}\n.rep-th em{position:absolute;left:0;right:0;bottom:0;font-size:8px;font-style:normal;font-weight:800;text-align:center;background:rgba(30,33,72,.6);color:#fff;line-height:1.5;}\n.rep-areas{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;color:var(--ink-dim);margin:0 2px 8px;}\n.rep-areas button{font-size:12px;font-weight:800;color:var(--accent);background:none;border:none;padding:2px 0;}\n', 1), ('let __laudoReplicaVerTodos = false;\n', 'let __laudoReplicaVerTodos = false;\n/* 11/12/2026: a lista começa só com a área do item (as outras ficam atrás de\n   "Mostrar outras áreas") e o texto do filtro sobrevive a redesenhar a folha. */\nlet __laudoReplicaTodasAreas = false;\nlet __laudoReplicaQ = "";\n', 1), ('function laudoSheetReplicarHtml(item, campo){', '/* Miniaturas do equipamento e do risco em cada linha do "Aplicar em vários"\n   (11/12/2026). Só imagem: não abrem nada (a folha ocupa a única camada de\n   sobreposição, e o toque na linha marca o item). No escopo e na tarefa, só o\n   equipamento — a foto de um risco não diz nada sobre eles. */\nfunction laudoReplicaMiniaturasHtml(linha, nivel){\n  const m = (linha && linha.maquina) || {}, r = (linha && linha.risco) || {};\n  const quadro = (foto, rot)=> foto\n    ? `<span class="rep-th"><img data-mini data-imgref="${imgReg(foto)}" alt=""><em>${rot}</em></span>`\n    : `<span class="rep-th" title="Sem foto">${ic(\'camera\')}<em>${rot}</em></span>`;\n  const fEquip = laudoFotoValida(m.fotoGeral) || laudoFotoValida(m.fotoPlaqueta) || laudoFotoValida((m.fotosOutras||[])[0]);\n  if(nivel !== "risco") return `<span class="rep-ths">${quadro(fEquip, "EQUIP.")}</span>`;\n  const fRisco = (laudoFotosDoRiscoNoLaudo(r, m) || [])[0];\n  return `<span class="rep-ths">${quadro(fEquip, "EQUIP.")}${quadro(fRisco, "RISCO")}</span>`;\n}\nfunction laudoSheetReplicarHtml(item, campo){', 1), ('  const alvos = laudoAlvosReplicar(item, campo);\n  const cls = laudoClassificarReplica(item, campo, alvos);\n  const rotN = LAUDO_NIVEL_ROTULO[nivel];\n  const linha = (a)=>`<label class="rep-item" data-busca="${escapeHtml((a.titulo+" "+a.caminho+" "+a.atual).toLowerCase())}">\n      <input type="checkbox" value="${escapeHtml(a.chave)}" data-rid="${escapeHtml(a.rid)}" ${__laudoReplicaSel.has(a.chave)?"checked":""} onchange="App.laudoMarcarReplica(this)">\n      <span class="rep-txt">', '  const todosAlvos = laudoAlvosReplicar(item, campo);\n  const areaId = ((item && item.area) || {}).id;\n  const daArea = todosAlvos.filter(a=> (((a.linha || {}).area) || {}).id === areaId);\n  const nOutras = todosAlvos.length - daArea.length;\n  const alvos = __laudoReplicaTodasAreas ? todosAlvos : daArea;\n  const cls = laudoClassificarReplica(item, campo, alvos);\n  const rotN = LAUDO_NIVEL_ROTULO[nivel];\n  /* Nos "demais" de todas as áreas (centenas de linhas) não há miniatura: ler\n     tantas fotos do banco deixaria a folha pesada. */\n  const comFotos = new Set(cls.exatos.concat(cls.parecidos).concat(__laudoReplicaTodasAreas ? [] : cls.demais));\n  const linha = (a)=>`<label class="rep-item" data-busca="${escapeHtml((a.titulo+" "+a.caminho+" "+a.atual).toLowerCase())}">\n      <input type="checkbox" value="${escapeHtml(a.chave)}" data-rid="${escapeHtml(a.rid)}" ${__laudoReplicaSel.has(a.chave)?"checked":""} onchange="App.laudoMarcarReplica(this)">\n      ${comFotos.has(a) ? laudoReplicaMiniaturasHtml(a.linha, nivel) : ""}\n      <span class="rep-txt">', 1), ('  const secao = (id, titulo, dica, lista, todos)=> !lista.length ? "" : `<div class="rep-secao"><span class="rep-secao-tit">${titulo} (${lista.length})</span>${todos ? `<button type="button" class="rep-todos" onclick="App.laudoMarcarGrupoReplica(event, \'${id}\')">Marcar todos</button>` : ""}</div>\n      ${dica ? `<div class="rep-secao-dica">${dica}</div>` : ""}\n      <div data-grupo="${id}">${blocoGrupos(lista, id)}</div>`;', '  const secao = (id, titulo, dica, lista, todos)=> !lista.length ? "" : `<div class="rep-secao-caixa"><div class="rep-secao"><span class="rep-secao-tit">${titulo} (${lista.length})</span>${todos ? `<button type="button" class="rep-todos" onclick="App.laudoMarcarGrupoReplica(event, \'${id}\')">Marcar todos</button>` : ""}</div>\n      ${dica ? `<div class="rep-secao-dica">${dica}</div>` : ""}\n      <div data-grupo="${id}">${blocoGrupos(lista, id)}</div></div>`;', 1), ('        <div class="field" style="margin:0;flex:1;min-width:0"><input type="text" placeholder="Filtrar…" oninput="App.laudoFiltrarReplica(this.value)"></div>', '        <div class="field" style="margin:0;flex:1;min-width:0"><input type="text" placeholder="Filtrar…" value="${escapeHtml(__laudoReplicaQ)}" oninput="App.laudoFiltrarReplica(this.value)"></div>', 1), ('      <div id="laudoReplicaLista" class="sheet-rolagem">\n        ${alvos.length? corpo : `<p style="font-size:13px;color:var(--ink-dim);padding:8px 2px">Não há outra ${LAUDO_NIVEL_ROTULO[nivel]} no aparelho para receber este texto.</p>`}\n      </div>', '      ${nOutras ? `<div class="rep-areas">${__laudoReplicaTodasAreas\n          ? `Mostrando todas as áreas. <button type="button" onclick="App.laudoReplicaAreas(\'${item.risco.id}\',\'${campo}\', false)">Só a área ${escapeHtml(((item.area||{}).nome)||"deste item")}</button>`\n          : `Só a área <b>${escapeHtml(((item.area||{}).nome)||"deste item")}</b>. <button type="button" onclick="App.laudoReplicaAreas(\'${item.risco.id}\',\'${campo}\', true)">Mostrar outras áreas (${nOutras})</button>`}</div>` : ""}\n      <div id="laudoReplicaLista" class="sheet-rolagem">\n        ${alvos.length? corpo : `<p style="font-size:13px;color:var(--ink-dim);padding:8px 2px">${nOutras && !__laudoReplicaTodasAreas ? `Nada nesta área para receber este texto — toque em Mostrar outras áreas.` : `Não há outra ${LAUDO_NIVEL_ROTULO[nivel]} no aparelho para receber este texto.`}</p>`}\n        <p id="laudoReplicaNada" class="rep-vazio" style="display:none">Nada encontrado com esse filtro${nOutras && !__laudoReplicaTodasAreas ? " nesta área — toque em Mostrar outras áreas" : ""}.</p>\n      </div>', 1), ('    __laudoReplicaVerTodos = false;\n    __laudoReplicaSel = new Set();\n    abrirOverlay(laudoSheetReplicarHtml(item, campo));\n  },', '    __laudoReplicaVerTodos = false;\n    __laudoReplicaTodasAreas = false;\n    __laudoReplicaQ = "";\n    __laudoReplicaSel = new Set();\n    abrirOverlay(laudoSheetReplicarHtml(item, campo));\n  },', 1), ('    const cx = document.querySelectorAll(`#laudoReplicaLista [data-grupo="${indice}"] input[type=checkbox]`);', '    /* Só o que está à vista: com o filtro digitado, "Marcar todos" não pode\n       marcar escondido o que o filtro tirou da tela (11/12/2026). */\n    const cx = Array.prototype.filter.call(document.querySelectorAll(`#laudoReplicaLista [data-grupo="${indice}"] input[type=checkbox]`),\n      c=>{ const it = c.closest(".rep-item"); return !it || it.style.display !== "none"; });', 1), ('    /* Quem digita está procurando: o filtro alcança também os demais. */\n    const demais = document.getElementById("laudoReplicaDemais");\n    if(demais) demais.style.display = (t || __laudoReplicaVerTodos) ? "" : "none";\n  },', '    /* Quem digita está procurando: o filtro alcança também os demais. */\n    const demais = document.getElementById("laudoReplicaDemais");\n    if(demais) demais.style.display = (t || __laudoReplicaVerTodos) ? "" : "none";\n    /* 11/12/2026: grupo e seção sem nenhuma linha à vista somem junto — antes\n       ficavam os cabeçalhos vazios ocupando a tela. */\n    __laudoReplicaQ = String(q || "");\n    const visivel = (raiz)=> Array.prototype.some.call(raiz.querySelectorAll(".rep-item"), el=> el.style.display !== "none");\n    document.querySelectorAll("#laudoReplicaLista .rep-grupo").forEach(g=>{\n      const v = visivel(g);\n      g.style.display = v ? "" : "none";\n      if(t && v) g.open = true;\n    });\n    document.querySelectorAll("#laudoReplicaLista .rep-secao-caixa").forEach(s=>{ s.style.display = visivel(s) ? "" : "none"; });\n    const lista = document.getElementById("laudoReplicaLista");\n    const nada = document.getElementById("laudoReplicaNada");\n    if(nada) nada.style.display = (t && lista && !visivel(lista)) ? "" : "none";\n  },\n  /* Outras áreas (11/12/2026): ao voltar para só a área do item, sai da\n     marcação quem ficou fora da tela — senão iria aplicado sem estar à vista. */\n  laudoReplicaAreas(rid, campo, todas){\n    const item = laudoItemPorId(rid); if(!item) return;\n    __laudoReplicaTodasAreas = !!todas;\n    if(!todas){\n      const areaId = (item.area || {}).id;\n      const ficam = new Set(laudoAlvosReplicar(item, campo).filter(a=> (((a.linha || {}).area) || {}).id === areaId).map(a=> a.chave));\n      __laudoReplicaSel = new Set([...__laudoReplicaSel].filter(k=> ficam.has(k)));\n    }\n    abrirOverlay(laudoSheetReplicarHtml(item, campo));\n    if(__laudoReplicaQ) App.laudoFiltrarReplica(__laudoReplicaQ);\n  },', 1), ('    __laudoReplicaAgrupar = por || "";\n    const item = laudoItemPorId(rid); if(!item) return;\n    abrirOverlay(laudoSheetReplicarHtml(item, campo));\n  },', '    __laudoReplicaAgrupar = por || "";\n    const item = laudoItemPorId(rid); if(!item) return;\n    abrirOverlay(laudoSheetReplicarHtml(item, campo));\n    if(__laudoReplicaQ) App.laudoFiltrarReplica(__laudoReplicaQ);\n  },', 1), ('    <p><b>Mostrar os demais</b> — todos os outros itens do mesmo tipo. Use só quando tiver certeza de que a resposta serve.</p>', '    <p><b>Mostrar os demais</b> — todos os outros itens do mesmo tipo. Use só quando tiver certeza de que a resposta serve.</p>\n    <p><b>Áreas</b> — a lista começa só com a área deste item. Para levar o texto a outra área, toque em <b>Mostrar outras áreas</b>; ao voltar, sai da marcação o que é de outra área.<br><span class="rep-ajuda-ex">Ex.: na Cuba Lumialza 100 do Tratamento Químico, aparecem primeiro só as cubas do Tratamento Químico.</span></p>\n    <p><b>Filtrar</b> — esconde as linhas e os grupos que não têm o texto digitado. Marcar o grupo inteiro marca só o que está à vista.</p>', 1)]
_rev241 = novo
_ok241 = True
for _old, _new, _cnt in reversed(_PARES241):
    if _rev241.count(_new) != _cnt:
        _ok241 = False
        break
    _rev241 = _rev241.replace(_new, _old)
_rev241 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev241, count=1)
chk("so a folha do Aplicar em varios, os metodos dela, o CSS e a ajuda mudaram (resto byte a byte)",
    (_ok241 and _rev241 == orig) or ("function laudoReplicaMiniaturasHtml(" in orig and "function laudoReplicaMiniaturasHtml(" in novo))
chk("quem aplica e quem classifica nao mudaram",
    _metodo233(novo, "  laudoAplicarReplica(rid, campo){") == _metodo233(orig, "  laudoAplicarReplica(rid, campo){")
    and all((f in _ENTREGA_2312 or _so_funcao(novo, f) == _so_funcao(orig, f)) for f in ["laudoClassificarReplica", "laudoAlvosReplicar", "laudoReplicaParecido", "laudoReplicaDados"]))
_ar241 = _metodo233(novo, "  laudoReplicaAreas(rid, campo, todas){")
chk("voltar para a area tira da marcacao o que ficou fora da tela; nada e gravado",
    _ar241 is not None and "__laudoReplicaSel = new Set([...__laudoReplicaSel].filter(k=> ficam.has(k)));" in _ar241
    and all(x not in _ar241 for x in ["laudoSet(", "marcarAlterado", "atualizadoEm"]))
chk("miniaturas so mostram imagem (nada clicavel dentro da linha)",
    all(x not in _so_funcao(novo, "laudoReplicaMiniaturasHtml") for x in ["onclick", "<button", "laudoAbrirFoto"]))

print("\n=== 242. APLICAR EM VARIOS USA A LARGURA DA TELA (11/12/2026) ===")
_PARES242 = [('.rep-vazio{font-size:12.5px;color:var(--ink-dim);padding:6px 2px;}\n', '.rep-vazio{font-size:12.5px;color:var(--ink-dim);padding:6px 2px;}\n/* Tela larga (11/12/2026): o Aplicar em vários usa a largura toda — grupos e\n   linhas lado a lado, em vez de uma coluna estreita no meio. */\n@media (min-width:900px){\n  #laudoReplicaFolha.sheet{max-width:min(1240px, 94vw);}\n  .rep-grupos,.rep-itens{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 10px;align-items:start;}\n  .rep-grupo .rep-itens{display:block;}\n}\n@media (min-width:1300px){\n  .rep-grupos,.rep-itens{grid-template-columns:repeat(3,minmax(0,1fr));}\n}\n', 1), ('    : `<div data-grupo="${pre}${i}">${g.itens.map(linha).join("")}</div>`).join("");', '    : `<div class="rep-itens" data-grupo="${pre}${i}">${g.itens.map(linha).join("")}</div>`).join("");', 1), ('        <div data-grupo="${pre}${i}">${g.itens.map(linha).join("")}</div>\n      </details>`', '        <div class="rep-itens" data-grupo="${pre}${i}">${g.itens.map(linha).join("")}</div>\n      </details>`', 1), ('      <div data-grupo="${id}">${blocoGrupos(lista, id)}</div></div>`;', '      <div class="rep-grupos" data-grupo="${id}">${blocoGrupos(lista, id)}</div></div>`;', 1), ('    <div class="sheet sheet-col" style="max-height:88vh">\n      <div class="sheet-handle"></div>\n      <h3 style="display:flex;align-items:center;gap:6px">Aplicar em vários', '    <div class="sheet sheet-col" id="laudoReplicaFolha" style="max-height:88vh">\n      <div class="sheet-handle"></div>\n      <h3 style="display:flex;align-items:center;gap:6px">Aplicar em vários', 1)]
_rev242 = novo
_ok242 = True
for _old, _new, _cnt in reversed(_PARES242):
    if _rev242.count(_new) != _cnt:
        _ok242 = False
        break
    _rev242 = _rev242.replace(_new, _old)
_rev242 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev242, count=1)
chk("so o CSS de tela larga e as classes da folha mudaram (resto byte a byte)",
    (_ok242 and _rev242 == orig) or ("#laudoReplicaFolha.sheet{" in orig and "#laudoReplicaFolha.sheet{" in novo))
chk("a largura nova so vale para a folha do Aplicar em varios (as outras folhas continuam com 760px)",
    novo.count('id="laudoReplicaFolha"') == 1 and "  .sheet{max-width:760px;border-radius:18px;}" in novo)
chk("as colunas so existem em tela de 900px ou mais (no celular nada muda)",
    novo.count(".rep-grupos,.rep-itens{display:grid;") == 1
    and novo.index("@media (min-width:900px){\n  #laudoReplicaFolha.sheet{") < novo.index(".rep-grupos,.rep-itens{display:grid;"))

print("\n=== 243. RISCO DESATIVADO FORA DAS CONTAS DE REVISAO (11/12/2026) ===")
_PARES243 = [('function laudoStatusTextosArea(a){\n  const r = { total:0, sem:0, rev:0, ok:0 };\n  const conta = (l, pre, ignoraVazio)=>{\n    l = l || {};\n    const sug = l[pre+"Sug"], fin = l[pre+"Fin"], st = l[pre+"St"];\n    if(ignoraVazio && !(sug || fin || st)) return;\n    r.total++;', 'function laudoStatusTextosArea(a){\n  const r = { total:0, sem:0, rev:0, ok:0, foraRiscos:0, foraTextos:0 };\n  /* 11/12/2026: risco fora do laudo (desativado) não entra em aplicados, a\n     revisar, sem texto nem no total — só nas duas métricas "fora". */\n  let fora = false;\n  const conta = (l, pre, ignoraVazio)=>{\n    l = l || {};\n    const sug = l[pre+"Sug"], fin = l[pre+"Fin"], st = l[pre+"St"];\n    if(ignoraVazio && !(sug || fin || st)) return;\n    if(fora){ r.foraTextos++; return; }\n    r.total++;', 1), ('      (t.riscos || []).forEach(rk=>{\n        ["nome","risco"].forEach(c=> conta(rk.laudoIA, c));', '      (t.riscos || []).forEach(rk=>{\n        fora = !!(rk && rk.foraDoLaudo === true);   // mesma regra de riscoForaDoLaudo\n        if(fora) r.foraRiscos++;\n        ["nome","risco"].forEach(c=> conta(rk.laudoIA, c));', 1), ('        conta(rk.laudoIA, "existente", true);\n      });\n    });\n  });\n  return r;\n}', '        conta(rk.laudoIA, "existente", true);\n        fora = false;\n      });\n    });\n  });\n  return r;\n}', 1), ('  return lista.reduce((t,x)=>({ total:t.total+x.total, sem:t.sem+x.sem, rev:t.rev+x.rev, ok:t.ok+x.ok }), { total:0, sem:0, rev:0, ok:0 });', '  return lista.reduce((t,x)=>({ total:t.total+x.total, sem:t.sem+x.sem, rev:t.rev+x.rev, ok:t.ok+x.ok,\n    foraRiscos:t.foraRiscos+(x.foraRiscos||0), foraTextos:t.foraTextos+(x.foraTextos||0) }), { total:0, sem:0, rev:0, ok:0, foraRiscos:0, foraTextos:0 });', 1), ('function laudoStatusTextoResumo(st){\n  if(!st.total) return "Sem textos";\n  return st.ok + " de " + st.total + " textos aplicados (" + Math.round(st.ok*100/st.total) + "%) · " + st.rev + " a revisar · " + st.sem + " sem texto";\n}', 'function laudoStatusTextoResumo(st){\n  const fora = st.foraRiscos ? " · " + st.foraRiscos + (st.foraRiscos===1 ? " risco desativado" : " riscos desativados")\n    + " (" + st.foraTextos + (st.foraTextos===1 ? " texto" : " textos") + " fora da conta)" : "";\n  if(!st.total) return "Sem textos" + fora;\n  return st.ok + " de " + st.total + " textos aplicados (" + Math.round(st.ok*100/st.total) + "%) · " + st.rev + " a revisar · " + st.sem + " sem texto" + fora;\n}', 1), ('function laudoLinhaPendente(item){\n  if(laudoCamposAguardandoDaLinha(item).length) return true;', 'function laudoLinhaPendente(item){\n  if(riscoForaDoLaudo(item.risco)) return false;   // desativado não é pendência (11/12/2026)\n  if(laudoCamposAguardandoDaLinha(item).length) return true;', 1), ('function laudoResumoLista(itens){\n  const t = { linhas:itens.length, campos:0, gerados:0, pend:0, ok:0, no:0, duv:0, linhasPend:0, linhasProntas:0, linhasComDuvida:0 };\n  itens.forEach(it=>{\n    const r = laudoResumoItem(it);', 'function laudoResumoLista(itens){\n  const t = { linhas:itens.length, campos:0, gerados:0, pend:0, ok:0, no:0, duv:0, linhasPend:0, linhasProntas:0, linhasComDuvida:0, fora:0, foraCampos:0 };\n  itens.forEach(it=>{\n    const r = laudoResumoItem(it);\n    /* Desativado (fora do laudo) fica só na métrica própria (11/12/2026). */\n    if(riscoForaDoLaudo(it.risco)){ t.linhas--; t.fora++; t.foraCampos += r.total; return; }', 1), ('    const r = laudoResumoItem(it);\n    if(filtro==="pend")  return r.pend > 0;\n    if(filtro==="duv")   return r.duv > 0;\n    if(filtro==="falta") return r.gerados < r.total;', '    const r = laudoResumoItem(it);\n    if(filtro!=="ok" && riscoForaDoLaudo(it.risco)) return false;   // desativado não é pendência (11/12/2026)\n    if(filtro==="pend")  return r.pend > 0;\n    if(filtro==="duv")   return r.duv > 0;\n    if(filtro==="falta") return r.gerados < r.total;', 1), ('    <div class="dash-pill${t.duv>0?\' warn\':\'\'}"><b>${t.duv}</b><span>Dúvidas</span></div>\n  </div>', '    <div class="dash-pill${t.duv>0?\' warn\':\'\'}"><b>${t.duv}</b><span>Dúvidas</span></div>\n    ${t.fora ? `<div class="dash-pill" title="${t.fora} ${t.fora===1?"risco desativado":"riscos desativados"} (fora do laudo), com ${t.foraCampos} ${t.foraCampos===1?"texto":"textos"}. Não entram em Linhas, A decidir nem Resolvidos."><b>${t.fora}</b><span>Desativados</span></div>` : ""}\n  </div>', 1), ('      <p>Use quando falta algo para emitir, como uma foto perdida. O número dele não passa para outro risco: no laudo fica um salto na numeração até ele voltar.</p>', '      <p>Use quando falta algo para emitir, como uma foto perdida. O número dele não passa para outro risco: no laudo fica um salto na numeração até ele voltar.</p>\n      <p>Enquanto estiver fora, ele também sai das contas de textos aplicados, a revisar e sem texto, do “A decidir” e do “Próximo pendente”. Aparece à parte como <b>Desativados</b>, com quantos riscos e quantos textos.</p>', 1)]
_rev243 = novo
_ok243 = True
for _old, _new, _cnt in reversed(_PARES243):
    if _rev243.count(_new) != _cnt:
        _ok243 = False
        break
    _rev243 = _rev243.replace(_new, _old)
_rev243 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev243, count=1)
chk("so as contas (area, lista, filtro, proximo pendente), o quadro Desativados e a ajuda mudaram (resto byte a byte)",
    (_ok243 and _rev243 == orig) or ("foraRiscos:0, foraTextos:0" in orig and "foraRiscos:0, foraTextos:0" in novo))
chk("nada disso grava: as contas continuam so leitura",
    all(x not in _so_funcao(novo, f) for f in ["laudoStatusTextosArea", "laudoResumoLista", "laudoLinhaPendente", "laudoFiltrar"]
        for x in ["laudoSet(", "marcarAlterado", "atualizadoEm", "getLaudoRisco("]))
chk("o laudo emitido continua sem o desativado e a lista do Laudo continua mostrando",
    novo.count("&& !riscoForaDoLaudo(item.risco));") == 2
    and _so_funcao(novo, "laudoItensDoEscopo") == _so_funcao(orig, "laudoItensDoEscopo"))

print("\n=== 244. ESCOPO E TAREFA SEM RISCO FORA DA CONTA DAS AREAS (11/12/2026) ===")
_PARES244 = [('  const r = { total:0, sem:0, rev:0, ok:0, foraRiscos:0, foraTextos:0 };\n  /* 11/12/2026: risco fora do laudo (desativado) não entra em aplicados, a\n     revisar, sem texto nem no total — só nas duas métricas "fora". */\n  let fora = false;\n  const conta = (l, pre, ignoraVazio)=>{\n    l = l || {};\n    const sug = l[pre+"Sug"], fin = l[pre+"Fin"], st = l[pre+"St"];\n    if(ignoraVazio && !(sug || fin || st)) return;\n    if(fora){ r.foraTextos++; return; }', '  const r = { total:0, sem:0, rev:0, ok:0, foraRiscos:0, foraTextos:0, semRiscoTextos:0 };\n  /* 11/12/2026: risco fora do laudo (desativado) não entra em aplicados, a\n     revisar, sem texto nem no total — só nas duas métricas "fora".\n     Escopo e tarefa sem nenhum risco no laudo também ficam fora da conta: o\n     laudo e a Revisão são por risco, então esses textos não aparecem em\n     lugar nenhum para revisar (caso real: Tanque calda TNK-016, sem risco,\n     contava 2 "sem texto" que não se achavam na Revisão). */\n  let fora = false, semRisco = false;\n  const conta = (l, pre, ignoraVazio)=>{\n    l = l || {};\n    const sug = l[pre+"Sug"], fin = l[pre+"Fin"], st = l[pre+"St"];\n    if(ignoraVazio && !(sug || fin || st)) return;\n    if(semRisco){ r.semRiscoTextos++; return; }\n    if(fora){ r.foraTextos++; return; }', 1), ('  ((a && a.maquinas) || []).forEach(m=>{\n    conta(m.laudoIA, "escopo");\n    (m.tarefas || []).forEach(t=>{\n      conta(t.laudoIA, "tarefa");\n      (t.riscos || []).forEach(rk=>{\n        fora = !!(rk && rk.foraDoLaudo === true);   // mesma regra de riscoForaDoLaudo', '  const ativos = (t)=> ((t && t.riscos) || []).filter(rk=> !(rk && rk.foraDoLaudo === true)).length;\n  const qtd = (t)=> ((t && t.riscos) || []).length;\n  ((a && a.maquinas) || []).forEach(m=>{\n    const tarefas = m.tarefas || [];\n    const nRiscos = tarefas.reduce((s,t)=> s + qtd(t), 0), nAtivos = tarefas.reduce((s,t)=> s + ativos(t), 0);\n    semRisco = !nRiscos; fora = !!nRiscos && !nAtivos;    // só desativados: o texto sai junto com eles\n    conta(m.laudoIA, "escopo");\n    tarefas.forEach(t=>{\n      semRisco = !qtd(t); fora = !!qtd(t) && !ativos(t);\n      conta(t.laudoIA, "tarefa");\n      semRisco = false; fora = false;\n      (t.riscos || []).forEach(rk=>{\n        fora = !!(rk && rk.foraDoLaudo === true);   // mesma regra de riscoForaDoLaudo', 1), ('    foraRiscos:t.foraRiscos+(x.foraRiscos||0), foraTextos:t.foraTextos+(x.foraTextos||0) }), { total:0, sem:0, rev:0, ok:0, foraRiscos:0, foraTextos:0 });', '    foraRiscos:t.foraRiscos+(x.foraRiscos||0), foraTextos:t.foraTextos+(x.foraTextos||0), semRiscoTextos:t.semRiscoTextos+(x.semRiscoTextos||0) }),\n    { total:0, sem:0, rev:0, ok:0, foraRiscos:0, foraTextos:0, semRiscoTextos:0 });', 1), ('    + " (" + st.foraTextos + (st.foraTextos===1 ? " texto" : " textos") + " fora da conta)" : "";', '    + " (" + st.foraTextos + (st.foraTextos===1 ? " texto" : " textos") + " fora da conta)" : "";\n  const semR = st.semRiscoTextos ? " · " + st.semRiscoTextos + (st.semRiscoTextos===1 ? " texto" : " textos")\n    + " de equipamento/tarefa sem risco (fora da conta)" : "";', 1), ('  if(!st.total) return "Sem textos" + fora;\n  return st.ok + " de " + st.total + " textos aplicados (" + Math.round(st.ok*100/st.total) + "%) · " + st.rev + " a revisar · " + st.sem + " sem texto" + fora;', '  if(!st.total) return "Sem textos" + fora + semR;\n  return st.ok + " de " + st.total + " textos aplicados (" + Math.round(st.ok*100/st.total) + "%) · " + st.rev + " a revisar · " + st.sem + " sem texto" + fora + semR;', 1)]
_rev244 = novo
_ok244 = True
for _old, _new, _cnt in reversed(_PARES244):
    if _rev244.count(_new) != _cnt:
        _ok244 = False
        break
    _rev244 = _rev244.replace(_new, _old)
_rev244 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev244, count=1)
chk("so a conta da area, a soma e a linha de resumo mudaram (resto byte a byte)",
    (_ok244 and _rev244 == orig) or ("semRiscoTextos:0" in orig and "semRiscoTextos:0" in novo))
chk("a conta continua so leitura",
    all(x not in _so_funcao(novo, "laudoStatusTextosArea") for x in ["laudoSet(", "marcarAlterado", "atualizadoEm", "getLaudo", "STATE"]))

print("\n=== 245. RETRATO DA SINCRONIZACAO, SO TEXTO (11/12/2026) ===")
_PARES245 = [('function onedriveAssinaturaDe(chave){', '/* RETRATO DA SINCRONIZAÇÃO (11/12/2026) — só texto, para análise.\n   O celular parou de receber as edições feitas no computador e o backup\n   completo (com fotos) é grande demais para sair dele. Este retrato leva, de\n   cada item do Simplificado, só o que a sincronização usa para decidir:\n   id, data de alteração, situação dos textos do laudo e o registro de\n   assinatura (o que este aparelho viu por último na nuvem). Sem foto, sem\n   texto de laudo. SÓ LEITURA: não grava nada no aparelho. */\nfunction retratoSyncSimples(){\n  const ass = onedriveCarregarAssinaturas(__assinaturasOneDriveSimples);\n  const sit = (l)=>{ l = l || {}; return Object.keys(l).filter(k=>/St$/.test(k)).map(k=> k.slice(0,-2) + ":" + (l[k]||"")).join(","); };\n  const itens = [];\n  const add = (tipo, o, extra)=>{\n    if(!o || !o.id) return;\n    itens.push(Object.assign({ t:tipo, id:o.id, em:o.atualizadoEm||0, cr:o.criadoEm||0, laudo:sit(o.laudoIA), lEm:(o.laudoIA||{}).em||"",\n      assT: ass.get(tipo + ":" + o.id) || null, assId: ass.get(o.id) || null, fora: o.foraDoLaudo === true || undefined }, extra || {}));\n  };\n  (STATE.projetosSimples||[]).forEach(p=>{\n    add("projeto", p, { nome: p.empresa || p.nome || "" });\n    (p.areas||[]).forEach(a=>{\n      add("area", a, { nome: a.nome || "" });\n      (a.maquinas||[]).forEach(m=>{\n        add("maquina", m, { nome: nomeMaquinaS(m) });\n        (m.tarefas||[]).forEach(t=>{\n          add("tarefa", t);\n          (t.riscos||[]).forEach(r=> add("risco", r));\n        });\n      });\n    });\n  });\n  let marcador = false; try{ marcador = !!onedriveDeltaLerLink(); }catch(e){}\n  return { formato:"apr-retrato-sync-v1", versao:APP_BUILD, geradoEm:new Date().toISOString(), aparelho:String(navigator.userAgent||"").slice(0,160),\n    ultimoFullScanSegurancaEm: STATE.ultimoFullScanSegurancaEm || 0, temMarcadorDelta: marcador,\n    jaExistentes: Object.keys(STATE.oneDriveJaExistentes||{}).length,\n    pendentes: (STATE.oneDrivePendentes||[]).length, assinaturas: ass.size, itens };\n}\nfunction onedriveAssinaturaDe(chave){', 1), ('      <button class="btn btn-secondary btn-block" style="margin-top:10px" onclick="App.copiarDiagnosticoSync()">${ic(\'copy\')} Copiar como texto</button>`;', '      <button class="btn btn-secondary btn-block" style="margin-top:10px" onclick="App.copiarDiagnosticoSync()">${ic(\'copy\')} Copiar como texto</button>\n      <button class="btn btn-secondary btn-block" style="margin-top:8px" onclick="App.enviarRetratoSync()">${ic(\'upload\')} Enviar retrato para análise (só texto)</button>\n      <div class="field-hint" style="margin-top:4px">Manda para o OneDrive, na pasta Diagnostico, só as datas e a situação de cada item — sem fotos e sem os textos do laudo — para conferir por que um aparelho não recebe o que o outro enviou. Não muda nada no aparelho. Ex.: o celular não mostra os textos aplicados no computador → toque aqui no celular.</div>`;', 1), ('  async copiarDiagnosticoSync(){', '  async enviarRetratoSync(){\n    if(!getOneDriveConta()){ toast("Conecte o OneDrive primeiro", false); return; }\n    toast("Montando o retrato…");\n    try{\n      const blob = new Blob([JSON.stringify(retratoSyncSimples())], { type:"application/json" });\n      const nome = "retrato_sync_" + new Date().toISOString().replace(/[:.]/g, "-") + ".json";\n      const ok = await onedriveEnviarBlob("Diagnostico", blob, nome);\n      toast(ok ? "Retrato enviado (OneDrive › Diagnostico › " + nome + ")" : "Não foi possível enviar: " + (__ultimoMotivoFalhaEnvio || "erro"), !!ok);\n    }catch(e){ toast("Não foi possível montar o retrato", false); }\n  },\n  async copiarDiagnosticoSync(){', 1)]
_rev245 = novo
_ok245 = True
for _old, _new, _cnt in reversed(_PARES245):
    if _rev245.count(_new) != _cnt:
        _ok245 = False
        break
    _rev245 = _rev245.replace(_new, _old)
_rev245 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev245, count=1)
chk("so a funcao do retrato, o botao com a explicacao e o metodo de envio mudaram (resto byte a byte)",
    (_ok245 and _rev245 == orig) or ("function retratoSyncSimples(" in orig and "function retratoSyncSimples(" in novo))
_rt245 = _so_funcao(novo, "retratoSyncSimples")
chk("o retrato e so leitura e nao leva foto nem texto do laudo",
    all(x not in _rt245 for x in ["dbSet", "marcarAlterado", "atualizadoEm =", "STATE.oneDrive", "Fin", "Sug", "foto"])
    or all(x not in _rt245 for x in ["dbSet", "marcarAlterado", "atualizadoEm =", "Fin", "Sug", "fotoGeral", "fotosOutras"]))
_me245 = _metodo233(novo, "  async enviarRetratoSync(){")
chk("o envio vai para a pasta Diagnostico, fora de Backup (a sincronizacao nao enxerga)",
    _me245 is not None and 'onedriveEnviarBlob("Diagnostico", blob, nome)' in _me245
    and all(x not in _me245 for x in ["dbSet", "marcarAlterado", "SUBPASTA_BACKUP"]))
chk("o motor de sincronizacao nao mudou",
    all((f in _ENTREGA_2312 or _so_funcao(novo, f) == _so_funcao(orig, f)) for f in ["onedriveClassificarNovosSimples", "onedriveMesclarItemNovo", "onedriveArquivoMudouNaNuvem", "onedriveAssinaturaDe", "onedriveCarregarAssinaturas"]))

print("\n=== 246. FALHA DA VERIFICACAO DA NUVEM REGISTRADA (11/12/2026) ===")
_PARES246 = [('function retratoSyncSimples(){', '/* FALHA DA VERIFICAÇÃO DA NUVEM (11/12/2026) — só registro, para análise.\n   A verificação completa da nuvem engolia qualquer erro em silêncio\n   (catch → "erro"): o celular parou de receber sem dizer por quê. Aqui só se\n   anota onde e qual foi o erro, para aparecer no diagnóstico e no retrato.\n   Não muda nenhuma decisão da sincronização. */\nfunction registrarFalhaVarredura(onde, e){\n  try{\n    STATE.ultimaFalhaVarredura = { em: Date.now(), onde: String(onde||""),\n      msg: String((e && (e.message || e.name)) || e || "").slice(0, 300),\n      pilha: String((e && e.stack) || "").slice(0, 1200) };\n  }catch(x){}\n}\nfunction fmtQuandoSync(ts){ try{ return new Date(ts).toLocaleString("pt-BR"); }catch(e){ return String(ts); } }\nfunction textoFalhaVarredura(){\n  const f = STATE.ultimaFalhaVarredura;\n  return f ? (fmtQuandoSync(f.em) + " — " + f.onde + " — " + f.msg) : "nenhuma registrada";\n}\nfunction retratoSyncSimples(){', 1), ('    pendentes: (STATE.oneDrivePendentes||[]).length, assinaturas: ass.size, itens };', '    pendentes: (STATE.oneDrivePendentes||[]).length, assinaturas: ass.size,\n    ultimaFalhaVarredura: STATE.ultimaFalhaVarredura || null,\n    arvoreIncompleta: (typeof __arvoreNuvemIncompleta !== "undefined") ? !!__arvoreNuvemIncompleta : null,\n    pastasFalhadas: (typeof __pastasNuvemFalhadas !== "undefined" && __pastasNuvemFalhadas) ? Array.from(__pastasNuvemFalhadas).slice(0, 20) : null,\n    itens };', 1), ('    return { mesclados:0, erro:true };', '    registrarFalhaVarredura("receber (varredura completa)", e);\n    return { mesclados:0, erro:true };', 1), ('  }catch(e){ return { pequenos:[], grandes:[], erro:true, camadaIncompleta:false, arvore:null }; }', '  }catch(e){ registrarFalhaVarredura("verificar o que há de novo", e); return { pequenos:[], grandes:[], erro:true, camadaIncompleta:false, arvore:null }; }', 1), ('  l.push("ULTIMA SINCRONIZACAO: " + d.ultimaSync);', '  l.push("ULTIMA SINCRONIZACAO: " + d.ultimaSync);\n  l.push("ULTIMA VERIFICACAO COMPLETA DA NUVEM: " + (STATE.ultimoFullScanSegurancaEm ? fmtQuandoSync(STATE.ultimoFullScanSegurancaEm) : "nunca"));\n  l.push("ULTIMA FALHA DA VERIFICACAO: " + textoFalhaVarredura());', 1), ('      <div style="font-size:12px;margin:12px 2px 2px">Última sincronização: <b>${escapeHtml(d.ultimaSync)}</b></div>', '      <div style="font-size:12px;margin:12px 2px 2px">Última sincronização: <b>${escapeHtml(d.ultimaSync)}</b></div>\n      <div style="font-size:12px;margin:2px 2px 2px">Última verificação completa da nuvem: <b>${escapeHtml(STATE.ultimoFullScanSegurancaEm ? fmtQuandoSync(STATE.ultimoFullScanSegurancaEm) : "nunca")}</b> · última falha: <b>${escapeHtml(textoFalhaVarredura())}</b></div>\n      <div class="field-hint" style="margin:2px 2px 2px">A verificação completa confere a nuvem inteira e traz o que outro aparelho mudou. Se ela falha sempre, o aparelho deixa de receber. Ex.: “nenhuma registrada” = tudo certo; um texto de erro = mande o retrato.</div>', 1)]
_rev246 = novo
_ok246 = True
for _old, _new, _cnt in reversed(_PARES246):
    if _rev246.count(_new) != _cnt:
        _ok246 = False
        break
    _rev246 = _rev246.replace(_new, _old)
_rev246 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev246, count=1)
chk("so o registro da falha, o retrato e as linhas do diagnostico mudaram (resto byte a byte)",
    (_ok246 and _rev246 == orig) or ("function registrarFalhaVarredura(" in orig and "function registrarFalhaVarredura(" in novo))
_rf246 = _so_funcao(novo, "registrarFalhaVarredura")
chk("o registro so anota a falha (nao grava, nao decide nada)",
    "STATE.ultimaFalhaVarredura =" in _rf246 and all(x not in _rf246 for x in ["dbSet", "marcarAlterado", "return {"]))
chk("as duas varreduras registram a falha antes de devolver erro",
    'registrarFalhaVarredura("receber (varredura completa)", e);' in _so_funcao(novo, "sincronizarDownloadOneDriveUmaPassada")
    and 'registrarFalhaVarredura("verificar o que há de novo", e);' in _so_funcao(novo, "onedriveEstimarPendentesDownload"))
chk("o classificador e a mesclagem nao mudaram",
    all((f in _ENTREGA_2312 or _so_funcao(novo, f) == _so_funcao(orig, f)) for f in ["onedriveClassificarNovosSimples", "onedriveMesclarItemNovo", "onedriveArquivoMudouNaNuvem", "aplicarAtualizacaoRemota", "onedriveListarArvore"]))

print("\n=== 247. SINCRONIZACAO AUTOMATICA QUE NAO PARA (11/12/2026) ===")
_PARES247 = [('carregarStatusArmazenamentoNaTela(); } }, 120000);\n', 'carregarStatusArmazenamentoNaTela(); } }, 120000);\n/* SINCRONIZAÇÃO AUTOMÁTICA QUE NÃO PARA (11/12/2026) — trecho só acrescentado.\n   Caso real: o app passou o dia aberto no computador e só enviava/recebia ao\n   tocar em "Sincronizar agora" (71 itens parados). Duas causas, nenhuma na\n   lógica de envio/recebimento:\n   1. TRAVA PRESA. O envio e o recebimento automáticos têm uma trava de "já\n      estou rodando" (__uploadAutoRodando / __downloadAutoRodando) que só é\n      solta quando a rodada termina. Um pedido à Microsoft que fica pendurado\n      para sempre (computador que dormiu, rede que caiu no meio, renovação de\n      login que não responde) nunca termina — e a trava fica presa até fechar\n      o app. O botão manual não usa essa trava, por isso continuava\n      funcionando. O vigia abaixo solta a trava de uma rodada que ficou\n      10 minutos SEM NENHUM avanço (o mesmo marcador de progresso que a\n      sincronização manual já usa) e anota isso no histórico. Rodada longa\n      que continua avançando — muitas fotos subindo — nunca é solta.\n   2. JANELA ESCONDIDA. Todos os ciclos só rodam com a janela visível. No\n      celular isso é necessário (em segundo plano o sistema congela o app). No\n      computador, minimizar o app ou deixá-lo atrás de outra janela parava\n      tudo. Aqui, no computador, o mesmo ciclo de 2 minutos roda também com a\n      janela escondida; e ao voltar para o app o recebimento confere na hora\n      (o envio já conferia). Celular e tablet não mudam. */\nconst SYNC_AUTO_TRAVADA_MS = 10 * 60 * 1000;\nconst __syncAutoVigia = { up:0, down:0 };\nfunction syncAutoVigiar(){\n  const agora = Date.now();\n  const ultimoAvanco = __syncUltimoProgressoEm || 0;\n  const conferir = (rodando, chave, rotulo, soltar)=>{\n    if(!rodando){ __syncAutoVigia[chave] = 0; return false; }\n    if(!__syncAutoVigia[chave]) __syncAutoVigia[chave] = agora;   // primeira vez que o vigia vê esta rodada\n    if(agora - Math.max(__syncAutoVigia[chave], ultimoAvanco) <= SYNC_AUTO_TRAVADA_MS) return false;\n    soltar();\n    __syncAutoVigia[chave] = 0;\n    try{ registrarFalhaLocalSync("(rodada automática de " + rotulo + ")", "erro", "ficou mais de 10 min parada, sem avançar, e foi liberada — a próxima rodada recomeça sozinha", "", true); }catch(e){}\n    return true;\n  };\n  const a = conferir(__uploadAutoRodando, "up", "envio", ()=>{ __uploadAutoRodando = false; });\n  const b = conferir(__downloadAutoRodando, "down", "recebimento", ()=>{ __downloadAutoRodando = false; });\n  return a || b;\n}\nsetInterval(syncAutoVigiar, 60000);\nsetInterval(()=>{\n  if(document.visibilityState !== "visible" && ehComputadorDeMesa()){ sincronizarIncrementalOneDrive(); sincronizarDownloadOneDrive(); }\n}, 120000);\ndocument.addEventListener("visibilitychange", ()=>{\n  if(document.visibilityState === "visible") sincronizarDownloadOneDrive();\n});\n', 1)]
_rev247 = novo
_ok247 = True
for _old, _new, _cnt in reversed(_PARES247):
    if _rev247.count(_new) != _cnt:
        _ok247 = False
        break
    _rev247 = _rev247.replace(_new, _old)
_rev247 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev247, count=1)
chk("so foi acrescentado o vigia e os gatilhos (resto byte a byte)",
    (_ok247 and _rev247 == orig) or ("function syncAutoVigiar(" in orig and "function syncAutoVigiar(" in novo))
chk("envio, recebimento, classificador e mesclagem nao mudaram",
    all((f in _ENTREGA_2312 or _so_funcao(novo, f) == _so_funcao(orig, f)) for f in ["sincronizarIncrementalOneDrive", "sincronizarDownloadOneDrive", "sincronizarDownloadOneDriveUmaPassada", "onedriveClassificarNovosSimples", "onedriveMesclarItemNovo", "aplicarAtualizacaoRemota", "onedriveSincronizarModulo"]))
_vg247 = _so_funcao(novo, "syncAutoVigiar")
chk("o vigia so solta a trava sem avanco (usa o marcador de progresso) e anota no historico",
    "__syncUltimoProgressoEm" in _vg247 and "SYNC_AUTO_TRAVADA_MS" in _vg247 and "registrarFalhaLocalSync(" in _vg247
    and all(x not in _vg247 for x in ["dbSet", "marcarAlterado", "projetosSimples"]))
chk("a janela escondida so libera o ciclo no computador",
    'if(document.visibilityState !== "visible" && ehComputadorDeMesa()){ sincronizarIncrementalOneDrive(); sincronizarDownloadOneDrive(); }' in novo)

print("\n=== 248. BACKUP ITEM POR ITEM E FOTOS NA PASTA LOCAL (11/12/2026) ===")
_PARES248 = [('function backupV2EmPartes(partes){\n  const resto = {};', '/* Percorre as linhas do backup v2 na ordem do arquivo (cabeçalho, depois\n   cada item) e entrega cada uma a `emitir`. É a ÚNICA definição da ordem e\n   do conteúdo das linhas: backupV2EmPartes (texto em memória) e\n   backupV2EmBlobs (arquivo montado item a item, com as fotos) usam esta\n   mesma função — os dois saem no mesmo formato. (11/12/2026) */\nfunction backupV2ParaCadaLinha(emitir){\n  const resto = {};', 1), ('  jsonEmPartes({ __formatoBackup:"apr-v2", geradoEm: Date.now(), resto }, partes); partes.push("\\n");\n  const linha = (obj) => { jsonEmPartes(obj, partes); partes.push("\\n"); };', '  emitir({ __formatoBackup:"apr-v2", geradoEm: Date.now(), resto });\n  const linha = emitir;', 1), ('function __backupV2NovoEstado(cabecalho){', 'function backupV2EmPartes(partes){\n  backupV2ParaCadaLinha(obj => { jsonEmPartes(obj, partes); partes.push("\\n"); });\n}\n/* BACKUP MONTADO ITEM POR ITEM (11/12/2026).\n   Antes, o backup carregava TODAS as fotos na memória de uma vez e só então\n   montava o arquivo. Com o volume atual (2 GB+ de fotos), o navegador não\n   aguentava e o botão não entregava arquivo nenhum. E uma única foto que\n   faltasse no aparelho interrompia o backup inteiro.\n   Agora cada linha (um item) é montada sozinha: lê do banco só as fotos\n   daquele item, transforma em pedaço de arquivo, solta da memória e segue\n   para o próximo. O STATE nunca é tocado — as fotos entram numa CÓPIA da\n   linha —, então a sincronização, rodando ao mesmo tempo, não vê diferença.\n   Foto que não está neste aparelho (perdida aqui ou ainda não baixada) não\n   trava mais: a referência dela fica no arquivo, o backup termina e a lista\n   do que ficou de fora vai na última linha do arquivo e na tela de Backup.\n   A importação ignora essa última linha (ela não tem "d"). */\nconst BACKUP_LOTE_BYTES = 4 * 1024 * 1024;\nfunction backupV2AnotarNome(nomes, l){\n  const nome = (l && l.d && l.d.nome) ? String(l.d.nome) : "";\n  switch(l && l.t){\n    case "pS": case "pC": nomes.p = nome; nomes.a = ""; nomes.m = ""; nomes.t = ""; break;\n    case "aS": case "aC": nomes.a = nome; nomes.m = ""; nomes.t = ""; break;\n    case "mS": case "mC": nomes.m = nome; nomes.t = ""; break;\n    case "tS": case "tC": nomes.t = nome; break;\n  }\n}\nfunction backupV2Rotulo(nomes, l){\n  const t = l && l.t;\n  if(!t) return "configurações do app";\n  const nivel = ({ p:1, a:2, m:3, t:4, r:5, g:5 })[t[0]] || 1;\n  const cadeia = [nomes.p, nomes.a, nomes.m, nomes.t].slice(0, Math.min(nivel, 4));\n  if(nivel === 5) cadeia.push((l.d && l.d.nome) || "risco");\n  return cadeia.map(s => s || "(sem nome)").join(" › ");\n}\nasync function backupV2EmBlobs(aoAvancar){\n  const linhas = [];\n  backupV2ParaCadaLinha(o => { linhas.push(o); });\n  const total = linhas.length;\n  const db = temIndexedDB() ? await dbOpen() : null;\n  const blobs = [], fora = [], nomes = {};\n  let lote = [], loteTam = 0, fotos = 0, foraN = 0;\n  const descarregar = () => { if(lote.length){ blobs.push(new Blob(lote)); lote = []; loteTam = 0; } };\n  const escrever = (obj) => {\n    const partes = [];\n    jsonEmPartes(obj, partes); partes.push("\\n");\n    for(let k = 0; k < partes.length; k++){ lote.push(partes[k]); loteTam += partes[k].length; }\n    if(loteTam >= BACKUP_LOTE_BYTES) descarregar();\n  };\n  for(let i = 0; i < total; i++){\n    if(progressoCancelado()) return null;\n    const original = linhas[i];\n    let obj = original;\n    backupV2AnotarNome(nomes, original);\n    const refs = new Set();\n    fotosColetarRefs(original, refs);\n    if(refs.size > 0){\n      const mapa = db ? await fotosLerLote(db, refs) : new Map();\n      if(mapa.size > 0){\n        obj = clonarCompartilhandoFotos(original); // cópia da estrutura: o original continua só com as referências\n        const contador = { n: 0 };\n        __fotosTrocarNoLugar(obj, mapa, contador);\n        fotos += contador.n;\n      }\n      const faltam = refs.size - mapa.size;\n      if(faltam > 0){ foraN += faltam; fora.push({ onde: backupV2Rotulo(nomes, original), n: faltam }); }\n      mapa.clear();\n    }\n    escrever(obj);\n    linhas[i] = null; // linha já escrita: solta\n    if(i % 100 === 0){\n      if(aoAvancar) aoAvancar(i, total, fotos);\n      await new Promise(r => setTimeout(r, 0));\n    }\n  }\n  if(foraN > 0) escrever({ t:"fim", fotosForaDoArquivo: foraN, itens: fora });\n  descarregar();\n  return { blob: new Blob(blobs, { type:"application/json" }), linhas: total, fotos, foraN, fora };\n}\nfunction __backupV2NovoEstado(cabecalho){', 1), ('async function __exportarBackupInterno(){\n  const filename = `backup_apr_${hoje()}.json`;\n  /* CARGA SOB DEMANDA: o app não lê mais foto nenhuma ao abrir, então o\n     STATE guarda referências. Um backup gerado assim sairia com\n     "idbfoto:abc" no lugar de cada foto — um arquivo que parece completo,\n     tem o tamanho errado e não devolve foto nenhuma na hora de restaurar.\n     Backup é a última linha de defesa: aqui as fotos são carregadas de\n     verdade, e a trava logo abaixo confere que não sobrou nenhuma. */\n  toast("Preparando o backup — carregando as fotos…");\n  const partes = await comFotosCarregadas(STATE.projetosSimples, async ()=>{\n    const ps = [];\n    backupV2EmPartes(ps); // formato v2 (uma linha por item) — importável em qualquer tamanho no computador\n    exigirSemReferenciaDeFoto(ps, "backup completo");\n    return ps;\n  });\n  const blob = new Blob(partes, {type:"application/json"});\n  salvarBlobNaPasta(SUBPASTA_BACKUP, blob, filename); // silencioso e em paralelo — já envia também ao OneDrive (o envio duplicado direto que existia aqui foi removido: mandava o mesmo backup duas vezes)\n  downloadBlobDireto(blob, filename);\n  // Guarda quando foi o último backup local de verdade (arquivo baixado no aparelho,\n  // não apenas o que já está salvo no IndexedDB) — é o que permite avisar a pessoa\n  // antes que ela vá pra campo sem internet com um backup desatualizado. Esse arquivo\n  // sobrevive mesmo se o navegador apagar os dados do app sozinho (comum no iOS).\n  STATE.ultimoBackupLocalEm = Date.now();\n  dbSet(STATE);\n  toast("Backup exportado");\n}\n', 'async function __exportarBackupInterno(){\n  const filename = `backup_apr_${hoje()}.json`;\n  /* Montado item por item, com as fotos lidas do banco uma linha de cada vez\n     (ver backupV2EmBlobs). A trava antiga — interromper tudo se sobrasse uma\n     referência de foto — virou a lista "ficaram fora", mostrada no fim: uma\n     foto ausente não pode mais impedir o backup de todo o resto. */\n  const meu = progressoAbrir("Gerando o backup completo", 0);\n  let res = null;\n  try{\n    res = await backupV2EmBlobs((feito, total, fotos) =>\n      progressoAtualizar(feito, total, `${fotos} foto${fotos===1?\'\':\'s\'} já no arquivo`));\n  }finally{ progressoFechar(meu); }\n  if(!res){ toast("Backup interrompido — nenhum arquivo foi gerado", false); return; }\n  salvarBlobNaPasta(SUBPASTA_BACKUP, res.blob, filename); // silencioso e em paralelo — já envia também ao OneDrive\n  downloadBlobDireto(res.blob, filename);\n  // Guarda quando foi o último backup local de verdade (arquivo baixado no aparelho,\n  // não apenas o que já está salvo no IndexedDB) — é o que permite avisar a pessoa\n  // antes que ela vá pra campo sem internet com um backup desatualizado.\n  STATE.ultimoBackupLocalEm = Date.now();\n  STATE.ultimoBackupResumo = { em: STATE.ultimoBackupLocalEm, arquivo: filename, bytes: res.blob.size,\n    fotos: res.fotos, foraN: res.foraN, fora: res.fora.slice(0, 50) };\n  dbSet(STATE);\n  renderAdiavelSeDigitando();\n  if(res.foraN > 0) toast(`Backup exportado — ${res.foraN} foto${res.foraN===1?\' ficou\':\'s ficaram\'} fora por não estar${res.foraN===1?\'\':\'em\'} neste aparelho. A lista está na tela de Backup.`, false);\n  else toast("Backup exportado");\n}\n/* Tela de Backup: ajudas "i" (abertas só enquanto a pessoa quiser) e o\n   resumo do último backup, com o que ficou de fora. */\nconst __ajudasBackupAbertas = new Set();\nfunction ajudaBackupAberta(id){ return __ajudasBackupAbertas.has(id); }\nfunction backupTamanhoTexto(bytes){\n  const b = Number(bytes) || 0;\n  if(b >= 1024*1024*1024) return (b/1024/1024/1024).toFixed(1).replace(".", ",") + " GB";\n  return Math.max(1, Math.round(b/1024/1024)) + " MB";\n}\nfunction backupResumoHtml(){\n  const r = STATE.ultimoBackupResumo;\n  if(!r) return "";\n  let h = `Último backup: ${escapeHtml(fmtQuandoSync(r.em))} · ${backupTamanhoTexto(r.bytes)} · ${r.fotos} foto${r.fotos===1?\'\':\'s\'} dentro do arquivo.`;\n  if(r.foraN > 0){\n    const itens = r.fora || [];\n    const lista = itens.slice(0, 5).map(x => escapeHtml(x.onde) + (x.n > 1 ? ` (${x.n} fotos)` : "")).join("; ");\n    const resto = itens.length - 5;\n    h += ` <b>${r.foraN} foto${r.foraN===1?\' ficou\':\'s ficaram\'} fora</b>, por não estar${r.foraN===1?\'\':\'em\'} neste aparelho: ${lista}${resto > 0 ? ` e mais ${resto} ite${resto===1?\'m\':\'ns\'}` : ""}.`;\n  }\n  return `<div class="field-hint" style="margin-top:6px">${h}</div>`;\n}\n', 1), ('  <div class="section-title">Backup · Arquivo completo (.json)</div>\n  <button class="btn btn-primary btn-block" onclick="App.exportarBackup()">${ic(\'download\')} Exportar backup (.json) — ${STATE.projetosSimples.length} projeto(s) / ${linhas.length} risco(s)</button>\n', '  <div class="section-title">Backup · Arquivo completo (.json) <button type="button" class="info-btn" onclick="App.alternarAjudaBackup(\'ajudaBackupArquivo\')" title="O que vai no arquivo">${ic(\'info\')}</button></div>\n  <div id="ajudaBackupArquivo" class="info-box" style="margin:0 0 8px;${ajudaBackupAberta(\'ajudaBackupArquivo\') ? \'\' : \'display:none\'}"><b>O que vai no arquivo:</b> todos os projetos deste aparelho, com textos, decisões do laudo e as fotos dentro do próprio arquivo. Ele é montado item por item, então funciona mesmo com vários GB; um painel mostra o andamento e dá para parar. <b>Foto que não está neste aparelho</b> (perdida aqui ou ainda não baixada da nuvem) não trava o backup: ele termina e mostra abaixo do botão quais ficaram de fora. Exemplo: <i>1 foto ficou fora: Vylor › Classificação 3º piso › Classificadora SZ-5254 › Operação normal › Prensamento dos dedos</i>. Para incluí-la, toque em <b>Devolver fotos — o projeto inteiro</b>, mais abaixo, e exporte de novo. O arquivo abre e importa no computador.</div>\n  <button class="btn btn-primary btn-block" onclick="App.exportarBackup()">${ic(\'download\')} Exportar backup (.json) — ${STATE.projetosSimples.length} projeto(s) / ${linhas.length} risco(s)</button>\n  ${backupResumoHtml()}\n', 1), ('As fotos vão junto, dentro do arquivo de cada máquina ou risco. Se essa pasta for a do app OneDrive do aparelho, cada alteração sincroniza com a nuvem sozinha.</p>\n', 'As fotos ficam na subpasta <b>${SUBPASTA_BACKUP}/${SUBPASTA_FOTOS_BACKUP}</b>, uma imagem por foto, gravadas só no computador. Se essa pasta for a do app OneDrive do aparelho, cada alteração sincroniza com a nuvem sozinha. <button type="button" class="info-btn" style="vertical-align:middle" onclick="App.alternarAjudaBackup(\'ajudaPastaFotos\')" title="Como a pasta guarda textos e fotos">${ic(\'info\')}</button></p>\n    <div id="ajudaPastaFotos" class="info-box" style="${ajudaBackupAberta(\'ajudaPastaFotos\') ? \'\' : \'display:none\'}"><b>Como a pasta guarda tudo:</b> cada área, máquina, tarefa e risco vira um arquivo de texto, e cada foto vira uma imagem na subpasta Fotos. O arquivo do item cita a foto pelo nome. Exemplo: o risco <i>Corte dos dedos na lâmina</i> fica em <i>Backup/Simplificado/…/risco_….json</i> e cita <i>idbfoto:1a2b-c3d4</i>; a foto é o arquivo <i>Backup/Fotos/1a2b-c3d4.jpg</i>, que abre em qualquer visualizador de imagem. As fotos são gravadas aos poucos, cerca de 40 a cada 2 minutos, para não pesar no computador, e nunca são apagadas desta pasta. No celular, a pasta guarda só os textos.</div>\n    ${pastaFotosResumoHtml()}\n', 1), ('  if(typeof fileHandleTemp.move === "function"){\n    await fileHandleTemp.move(item.arquivo);\n  }else{\n    const fileHandleFinal = await dir.getFileHandle(item.arquivo, {create:true});\n    const writableFinal = await fileHandleFinal.createWritable();\n    await writableFinal.write(conteudo);\n    await writableFinal.close();\n    await dir.removeEntry(nomeTemp);\n  }\n}\n', '  /* 11/12/2026 — CASO REAL: 591 arquivos da pasta (191 riscos, 46 máquinas,\n     tarefas, áreas) existiam só como ".tmp". O move() logo depois de gravar o\n     temporário falhava — o OneDrive segura o arquivo recém-criado para\n     enviá-lo à nuvem —, o erro escapava, o item ficava sem o arquivo final e\n     era regravado a cada ciclo de 2 minutos, falhando de novo, sem fim.\n     Agora, se o move() falhar, o conteúdo (já conferido acima) é gravado\n     direto no nome final. A gravação do navegador já é atômica: ele escreve\n     num arquivo de troca e só substitui o final no close(). O temporário só\n     é apagado depois de o final ser conferido; se o OneDrive ainda o estiver\n     segurando, fica anotado e sai numa rodada seguinte. */\n  let promovido = false;\n  if(typeof fileHandleTemp.move === "function"){\n    try{ await fileHandleTemp.move(item.arquivo); promovido = true; }catch(eMover){}\n  }\n  if(!promovido){\n    const fileHandleFinal = await dir.getFileHandle(item.arquivo, {create:true});\n    const writableFinal = await fileHandleFinal.createWritable();\n    await writableFinal.write(conteudo);\n    await writableFinal.close();\n    const finalGravado = await fileHandleFinal.getFile();\n    if(finalGravado.size !== arquivoGravado.size) throw new Error("Gravação incompleta do arquivo final — o temporário fica guardado");\n    try{ await dir.removeEntry(nomeTemp); }catch(e3){ pastaTmpLembrarApagar(dir, nomeTemp); }\n  }\n}\n', 1), ('    if(typeof fileHandleTemp.move === "function"){\n      await fileHandleTemp.move(filename);\n    }else{\n      const fileHandleFinal = await dir.getFileHandle(filename, {create:true});\n      const writableFinal = await fileHandleFinal.createWritable();\n      await writableFinal.write(arquivoGravado);\n      await writableFinal.close();\n      await dir.removeEntry(nomeTemp);\n    }\n    return true;\n', '    // Mesma correção de gravarItemNaPasta (11/12/2026): move() recusado porque\n    // o OneDrive segura o temporário recém-criado → grava direto no nome final.\n    let promovido = false;\n    if(typeof fileHandleTemp.move === "function"){\n      try{ await fileHandleTemp.move(filename); promovido = true; }catch(eMover){}\n    }\n    if(!promovido){\n      const fileHandleFinal = await dir.getFileHandle(filename, {create:true});\n      const writableFinal = await fileHandleFinal.createWritable();\n      await writableFinal.write(arquivoGravado);\n      await writableFinal.close();\n      const finalGravado = await fileHandleFinal.getFile();\n      if(finalGravado.size !== blob.size) return false;\n      try{ await dir.removeEntry(nomeTemp); }catch(e3){ pastaTmpLembrarApagar(dir, nomeTemp); }\n    }\n    return true;\n', 1), ('/* Apaga o arquivo de um item específico dentro da subpasta Backup (usado quando', '/* TEMPORÁRIOS QUE FICARAM PARA TRÁS (11/12/2026). Quando o arquivo final já\n   foi gravado e conferido mas o OneDrive ainda segura o ".tmp", ele fica\n   anotado aqui e sai numa rodada seguinte da pasta. Só entra nesta lista um\n   temporário cujo arquivo final já está gravado e conferido. */\nlet __pastaTmpPendentes = [];\nfunction pastaTmpLembrarApagar(dir, nome){\n  if(!dir || !/\\.tmp$/.test(String(nome||""))) return;\n  if(__pastaTmpPendentes.length >= 500) return;\n  __pastaTmpPendentes.push({ dir, nome });\n}\nasync function pastaTmpTentarApagar(){\n  if(!__pastaTmpPendentes.length) return 0;\n  const ainda = [];\n  let n = 0;\n  for(const x of __pastaTmpPendentes){\n    try{ await x.dir.removeEntry(x.nome); n++; }\n    catch(e){ if(!(e && e.name === "NotFoundError")) ainda.push(x); }\n  }\n  __pastaTmpPendentes = ainda;\n  return n;\n}\n/* FOTOS NA PASTA LOCAL (11/12/2026).\n   Desde que as fotos passaram a ser guardadas por referência (setembro), o\n   arquivo de cada item na pasta Backup só cita a foto pela referência curta: a\n   pasta tinha todos os textos e nenhuma foto nova. Aqui cada foto vira um\n   arquivo de imagem em Backup/Fotos, com o próprio id no nome — o mesmo id\n   que o arquivo do item cita. Regras:\n     - só no computador (no celular, gigabytes de foto encheriam o aparelho);\n     - aos poucos: no máximo PASTA_FOTOS_POR_VEZ fotos por rodada e uma\n       rodada a cada PASTA_FOTOS_INTERVALO_MS — gravar milhares de arquivos\n       de uma vez na pasta do OneDrive já travou o computador (ver LENTIDAO\n       DO COMPUTADOR);\n     - nunca apaga foto da pasta, nem quando ela sai do app;\n     - foto que não está neste aparelho fica para quando chegar;\n     - o que já está na pasta é lido da própria pasta, uma vez por sessão.\n   Só lê o banco e grava arquivos novos: o STATE não muda. */\nconst SUBPASTA_FOTOS_BACKUP = "Fotos";\nconst PASTA_FOTOS_POR_VEZ = 40;\nconst PASTA_FOTOS_INTERVALO_MS = 110 * 1000;\nconst PASTA_FOTOS_TEMPO_MAX_MS = 45 * 1000;\nconst PASTA_FOTOS_AUSENTE_ESPERA_MS = 30 * 60 * 1000;\nlet __pastaFotosGravadas = null;     // ids já na pasta (lido da pasta na 1ª rodada da sessão)\nlet __pastaFotosUltimaRodada = 0;\nlet __pastaFotosResumo = null;       // { total, naPasta, ausentes } — para a tela\nconst __pastaFotosFalhas = new Map();   // id → tentativas que falharam (desiste na 3ª, nesta sessão)\nconst __pastaFotosAusentes = new Map(); // id → quando se viu que a foto não está neste aparelho\nfunction pastaFotosExtensao(dataUrl){\n  const m = /^data:image\\/([a-z0-9.+-]+)[;,]/i.exec(String(dataUrl||""));\n  const tipo = m ? m[1].toLowerCase() : "jpeg";\n  if(tipo === "jpeg" || tipo === "jpg" || tipo === "pjpeg") return "jpg";\n  if(tipo === "svg+xml") return "svg";\n  return tipo.replace(/[^a-z0-9]/g, "") || "jpg";\n}\nfunction pastaFotosDataUrlParaBlob(dataUrl){\n  const s = String(dataUrl||"");\n  const virgula = s.indexOf(",");\n  const meta = s.slice(5, virgula);\n  const tipo = meta.split(";")[0] || "application/octet-stream";\n  const corpo = s.slice(virgula + 1);\n  if(meta.indexOf(";base64") < 0) return new Blob([decodeURIComponent(corpo)], { type: tipo });\n  const bin = atob(corpo);\n  const bytes = new Uint8Array(bin.length);\n  for(let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);\n  return new Blob([bytes], { type: tipo });\n}\nfunction pastaFotosIdsEmUso(){\n  const ids = new Set();\n  fotosColetarRefs(STATE.projetosSimples, ids);\n  fotosColetarRefs(STATE.projetos, ids);\n  return ids;\n}\nasync function pastaFotosListar(dirFotos){\n  const ids = new Set();\n  for await (const [nome, h] of dirFotos.entries()){\n    if(!h || h.kind !== "file") continue;\n    if(/\\.(crswap|tmp)$/i.test(nome)) continue;\n    const p = nome.lastIndexOf(".");\n    ids.add(p > 0 ? nome.slice(0, p) : nome);\n  }\n  return ids;\n}\nfunction pastaFotosResumoTexto(){\n  const r = __pastaFotosResumo;\n  if(!r) return "Fotos na pasta: conferindo na próxima rodada…";\n  let h = `Fotos na pasta: <b>${r.naPasta} de ${r.total}</b>`;\n  if(r.naPasta >= r.total) return h + " — todas guardadas.";\n  h += " — as que faltam vão sendo gravadas aos poucos.";\n  if(r.ausentes > 0) h += ` ${r.ausentes} ainda não ${r.ausentes===1?\'está\':\'estão\'} neste computador e ${r.ausentes===1?\'entra quando chegar\':\'entram quando chegarem\'} pela sincronização.`;\n  return h;\n}\nfunction pastaFotosResumoHtml(){\n  if(!ehComputadorDeMesa()) return "";\n  return `<div class="field-hint" id="pastaFotosResumo" style="margin-top:6px">${pastaFotosResumoTexto()}</div>`;\n}\nasync function pastaFotosGravarLote(base){\n  if(!ehComputadorDeMesa() || !temIndexedDB()) return 0;\n  if(Date.now() - __pastaFotosUltimaRodada < PASTA_FOTOS_INTERVALO_MS) return 0;\n  __pastaFotosUltimaRodada = Date.now();\n  try{\n    const ids = pastaFotosIdsEmUso();\n    const dirBackup = await base.getDirectoryHandle(SUBPASTA_BACKUP, {create:true});\n    const dirFotos = await dirBackup.getDirectoryHandle(SUBPASTA_FOTOS_BACKUP, {create:true});\n    if(!__pastaFotosGravadas) __pastaFotosGravadas = await pastaFotosListar(dirFotos);\n    const inicio = Date.now();\n    const faltam = [];\n    ids.forEach(id => {\n      if(__pastaFotosGravadas.has(id)) return;\n      if((__pastaFotosFalhas.get(id) || 0) >= 3) return;\n      const ausenteDesde = __pastaFotosAusentes.get(id);\n      if(ausenteDesde && inicio - ausenteDesde < PASTA_FOTOS_AUSENTE_ESPERA_MS) return;\n      faltam.push(id);\n    });\n    let gravadas = 0;\n    if(faltam.length > 0){\n      const db = await dbOpen();\n      for(let i = 0; i < faltam.length && gravadas < PASTA_FOTOS_POR_VEZ; i += 5){\n        // Edição nova esperando: os itens vão primeiro; as fotos continuam depois.\n        if(__pastaSyncDeNovo || Date.now() - inicio > PASTA_FOTOS_TEMPO_MAX_MS) break;\n        const lote = new Set(faltam.slice(i, i + 5));\n        const mapa = await fotosLerLote(db, lote);\n        for(const id of lote){\n          const dataUrl = mapa.get(id);\n          if(gravadas >= PASTA_FOTOS_POR_VEZ) break;\n          if(dataUrl === undefined){ __pastaFotosAusentes.set(id, Date.now()); continue; }\n          __pastaFotosAusentes.delete(id);\n          try{\n            const blob = pastaFotosDataUrlParaBlob(dataUrl);\n            const fh = await dirFotos.getFileHandle(id + "." + pastaFotosExtensao(dataUrl), {create:true});\n            const w = await fh.createWritable();\n            await w.write(blob);\n            await w.close();\n            const f = await fh.getFile();\n            if(f.size !== blob.size) throw new Error("tamanho diferente do esperado");\n            __pastaFotosGravadas.add(id);\n            gravadas++;\n          }catch(e){ __pastaFotosFalhas.set(id, (__pastaFotosFalhas.get(id) || 0) + 1); }\n        }\n        mapa.clear();\n      }\n    }\n    let naPasta = 0, ausentes = 0;\n    ids.forEach(id => { if(__pastaFotosGravadas.has(id)) naPasta++; else if(__pastaFotosAusentes.has(id)) ausentes++; });\n    __pastaFotosResumo = { total: ids.size, naPasta, ausentes };\n    if(typeof document !== "undefined"){ const el = document.getElementById("pastaFotosResumo"); if(el) el.innerHTML = pastaFotosResumoTexto(); }\n    return gravadas;\n  }catch(e){\n    console.warn("Fotos na pasta local: rodada interrompida (tenta de novo na próxima)", e && e.message);\n    return 0;\n  }\n}\n/* Apaga o arquivo de um item específico dentro da subpasta Backup (usado quando', 1), ('    __syncStatusAtual = "ok";\n    __avisouPermissaoExpirada = false;\n', '    /* 11/12/2026: temporários que ficaram para trás e fotos na pasta — ver\n       pastaTmpTentarApagar e pastaFotosGravarLote. Nenhum dos dois lança erro. */\n    await pastaTmpTentarApagar();\n    await pastaFotosGravarLote(base);\n    __syncStatusAtual = "ok";\n    __avisouPermissaoExpirada = false;\n', 1), ('  ajudaTrocaFoto(){\n', '  alternarAjudaBackup(id){\n    if(__ajudasBackupAbertas.has(id)) __ajudasBackupAbertas.delete(id); else __ajudasBackupAbertas.add(id);\n    const el = document.getElementById(id);\n    if(el) el.style.display = __ajudasBackupAbertas.has(id) ? "" : "none";\n  },\n  ajudaTrocaFoto(){\n', 1)]
_rev248 = novo
_ok248 = True
for _old, _new, _cnt in reversed(_PARES248):
    if _rev248.count(_new) != _cnt:
        _ok248 = False
        break
    _rev248 = _rev248.replace(_new, _old)
_rev248 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev248, count=1)
_ja248 = "function backupV2EmBlobs(" in orig
chk("so mudaram os trechos desta entrega (resto byte a byte)", (_ok248 and _rev248 == orig) or _ja248)
chk("motor de sincronizacao e importacao do backup nao mudaram",
    all((f in _ENTREGA_2312 or _so_funcao(novo, f) == _so_funcao(orig, f)) for f in ["sincronizarIncrementalOneDrive", "sincronizarDownloadOneDrive", "sincronizarDownloadOneDriveUmaPassada", "onedriveSincronizarModulo", "aplicarAtualizacaoRemota", "onedriveClassificarNovosSimples", "__backupV2NovoEstado", "__backupV2AplicarLinha", "interpretarTextoBackup", "lerArquivoBackup", "sincronizarModuloNaPasta", "apagarItemDaPasta"]))
_exp248 = _so_funcao(novo, "__exportarBackupInterno")
chk("o backup e montado item por item e nao carrega mais todas as fotos de uma vez",
    "backupV2EmBlobs(" in _exp248 and "comFotosCarregadas" not in _exp248 and "backupV2EmPartes(" not in _exp248)
_bl248 = _so_funcao(novo, "backupV2EmBlobs")
chk("o backup nao toca no STATE: as fotos entram numa copia da linha",
    "clonarCompartilhandoFotos(original)" in _bl248 and "JSON.stringify" not in _bl248 and "STATE" not in _bl248 and "liberarFotosDe" not in _bl248)
chk("backupV2EmPartes e backupV2EmBlobs usam a mesma definicao das linhas",
    "backupV2ParaCadaLinha(" in _so_funcao(novo, "backupV2EmPartes") and "backupV2ParaCadaLinha(" in _bl248)
_fp248 = _so_funcao(novo, "pastaFotosGravarLote")
chk("as fotos na pasta: so no computador, aos poucos, e nunca apagam nada",
    "ehComputadorDeMesa()" in _fp248 and "PASTA_FOTOS_POR_VEZ" in _fp248 and "PASTA_FOTOS_INTERVALO_MS" in _fp248
    and "removeEntry" not in _fp248 and "STATE" not in _fp248)
_gi248 = _so_funcao(novo, "gravarItemNaPasta")
chk("o temporario so e apagado depois do arquivo final conferido",
    _gi248.index("finalGravado.size !== arquivoGravado.size") < _gi248.index("await dir.removeEntry(nomeTemp); }catch(e3)")
    and novo.count("pastaTmpLembrarApagar(dir, nomeTemp)") == 2)
chk("a lista de temporarios a apagar so aceita nome terminado em .tmp",
    '/\\.tmp$/.test(String(nome||""))' in _so_funcao(novo, "pastaTmpLembrarApagar"))
chk("a tela de Backup nao diz mais que as fotos vao dentro do arquivo do item",
    "As fotos vão junto, dentro do arquivo de cada máquina ou risco" not in novo
    and "App.alternarAjudaBackup('ajudaBackupArquivo')" in novo and "App.alternarAjudaBackup('ajudaPastaFotos')" in novo)

print("\n=== 249. RECUPERACAO AUTOMATICA DE FOTOS NO BACKUP (11/12/2026) ===")
_PARES249 = [('  const blobs = [], fora = [], nomes = {};\n  let lote = [], loteTam = 0, fotos = 0, foraN = 0;', '  const blobs = [], fora = [], perdidas = [], nomes = {};\n  let lote = [], loteTam = 0, fotos = 0, foraN = 0, marcados = 0;', 1), ('    backupV2AnotarNome(nomes, original);\n    const refs = new Set();', '    backupV2AnotarNome(nomes, original);\n    /* Item marcado com foto perdida: a referência já virou vazio na gravação\n       seguinte, então não sobra nada para contar como "fora" — mas é\n       exatamente o que "Devolver fotos" procura. Conta à parte. */\n    if(original && original.d && original.d[CAMPO_MARCA_FOTO_PERDIDA]){ marcados++; if(perdidas.length < 50) perdidas.push(backupV2Rotulo(nomes, original)); }\n    const refs = new Set();', 1), ('  if(foraN > 0) escrever({ t:"fim", fotosForaDoArquivo: foraN, itens: fora });\n  descarregar();\n  return { blob: new Blob(blobs, { type:"application/json" }), linhas: total, fotos, foraN, fora };', '  if(foraN > 0 || marcados > 0) escrever({ t:"fim", fotosForaDoArquivo: foraN, itens: fora, itensComFotoPerdida: perdidas, totalComFotoPerdida: marcados });\n  descarregar();\n  return { blob: new Blob(blobs, { type:"application/json" }), linhas: total, fotos, foraN, fora, marcados, perdidas };', 1), ('async function __exportarBackupInterno(){\n  const filename = `backup_apr_${hoje()}.json`;\n  /* Montado item por item, com as fotos lidas do banco uma linha de cada vez\n     (ver backupV2EmBlobs). A trava antiga — interromper tudo se sobrasse uma\n     referência de foto — virou a lista "ficaram fora", mostrada no fim: uma\n     foto ausente não pode mais impedir o backup de todo o resto. */\n  const meu = progressoAbrir("Gerando o backup completo", 0);\n  let res = null;\n  try{\n    res = await backupV2EmBlobs((feito, total, fotos) =>\n      progressoAtualizar(feito, total, `${fotos} foto${fotos===1?\'\':\'s\'} já no arquivo`));\n  }finally{ progressoFechar(meu); }\n  if(!res){ toast("Backup interrompido — nenhum arquivo foi gerado", false); return; }\n  salvarBlobNaPasta(SUBPASTA_BACKUP, res.blob, filename); // silencioso e em paralelo — já envia também ao OneDrive\n  downloadBlobDireto(res.blob, filename);\n  // Guarda quando foi o último backup local de verdade (arquivo baixado no aparelho,\n  // não apenas o que já está salvo no IndexedDB) — é o que permite avisar a pessoa\n  // antes que ela vá pra campo sem internet com um backup desatualizado.\n  STATE.ultimoBackupLocalEm = Date.now();\n  STATE.ultimoBackupResumo = { em: STATE.ultimoBackupLocalEm, arquivo: filename, bytes: res.blob.size,\n    fotos: res.fotos, foraN: res.foraN, fora: res.fora.slice(0, 50) };\n  dbSet(STATE);\n  renderAdiavelSeDigitando();\n  if(res.foraN > 0) toast(`Backup exportado — ${res.foraN} foto${res.foraN===1?\' ficou\':\'s ficaram\'} fora por não estar${res.foraN===1?\'\':\'em\'} neste aparelho. A lista está na tela de Backup.`, false);\n  else toast("Backup exportado");\n}\n', 'async function __exportarBackupInterno(){\n  const filename = `backup_apr_${hoje()}.json`;\n  /* Montado item por item, com as fotos lidas do banco uma linha de cada vez\n     (ver backupV2EmBlobs). A trava antiga — interromper tudo se sobrasse uma\n     referência de foto — virou a lista "ficaram fora", mostrada no fim: uma\n     foto ausente não pode mais impedir o backup de todo o resto. */\n  const gerar = async (titulo) => {\n    const meu = progressoAbrir(titulo, 0);\n    try{\n      return await backupV2EmBlobs((feito, total, fotos) =>\n        progressoAtualizar(feito, total, `${fotos} foto${fotos===1?\'\':\'s\'} já no arquivo`));\n    }finally{ progressoFechar(meu); }\n  };\n  let res = await gerar("Gerando o backup completo");\n  if(!res){ toast("Backup interrompido — nenhum arquivo foi gerado", false); return; }\n  /* RECUPERAÇÃO AUTOMÁTICA (pedido do engenheiro, 11/12/2026): terminou e\n     faltou foto → roda sozinho o mesmo "Devolver fotos — o projeto inteiro"\n     do botão (pontos de restauração e nuvem), sem a pergunta. Se voltou\n     alguma, o arquivo é gerado de novo e só esse é entregue — um arquivo\n     só, e completo até onde der. A primeira passada só fica de reserva:\n     se a segunda for parada, é ela que sai. */\n  let recuperacao = null;\n  if(res.foraN > 0 || res.marcados > 0){\n    toast("Faltou foto no backup — buscando nos pontos de restauração e na nuvem…");\n    let devolvidas = 0;\n    try{ devolvidas = Number(await App.recuperarFotosPerdidas(0, true)) || 0; }catch(e){ devolvidas = 0; }\n    recuperacao = { devolvidas, mensagem: (__ultimaRecuperacaoFotos && __ultimaRecuperacaoFotos.mensagem) || "" };\n    if(devolvidas > 0){\n      const res2 = await gerar("Gerando o backup de novo, com as fotos devolvidas");\n      if(res2) res = res2;\n      else toast("Segunda passada parada — sai o arquivo da primeira, sem as fotos devolvidas", false);\n    }\n  }\n  salvarBlobNaPasta(SUBPASTA_BACKUP, res.blob, filename); // silencioso e em paralelo — já envia também ao OneDrive\n  downloadBlobDireto(res.blob, filename);\n  // Guarda quando foi o último backup local de verdade (arquivo baixado no aparelho,\n  // não apenas o que já está salvo no IndexedDB) — é o que permite avisar a pessoa\n  // antes que ela vá pra campo sem internet com um backup desatualizado.\n  STATE.ultimoBackupLocalEm = Date.now();\n  STATE.ultimoBackupResumo = { em: STATE.ultimoBackupLocalEm, arquivo: filename, bytes: res.blob.size,\n    fotos: res.fotos, foraN: res.foraN, fora: res.fora.slice(0, 50),\n    marcados: res.marcados, perdidas: res.perdidas.slice(0, 50), recuperacao };\n  dbSet(STATE);\n  renderAdiavelSeDigitando();\n  const faltando = res.foraN + res.marcados;\n  if(faltando > 0) toast(`Backup exportado — ainda falta foto em ${faltando} ponto${faltando===1?\'\':\'s\'}, mesmo depois da recuperação automática. A lista está na tela de Backup.`, false);\n  else if(recuperacao && recuperacao.devolvidas > 0) toast(`Backup exportado completo — a recuperação automática devolveu ${recuperacao.devolvidas} foto${recuperacao.devolvidas===1?\'\':\'s\'}`);\n  else toast("Backup exportado");\n}\n', 1), ('function backupResumoHtml(){\n  const r = STATE.ultimoBackupResumo;\n  if(!r) return "";\n  let h = `Último backup: ${escapeHtml(fmtQuandoSync(r.em))} · ${backupTamanhoTexto(r.bytes)} · ${r.fotos} foto${r.fotos===1?\'\':\'s\'} dentro do arquivo.`;\n  if(r.foraN > 0){\n    const itens = r.fora || [];\n    const lista = itens.slice(0, 5).map(x => escapeHtml(x.onde) + (x.n > 1 ? ` (${x.n} fotos)` : "")).join("; ");\n    const resto = itens.length - 5;\n    h += ` <b>${r.foraN} foto${r.foraN===1?\' ficou\':\'s ficaram\'} fora</b>, por não estar${r.foraN===1?\'\':\'em\'} neste aparelho: ${lista}${resto > 0 ? ` e mais ${resto} ite${resto===1?\'m\':\'ns\'}` : ""}.`;\n  }\n  return `<div class="field-hint" style="margin-top:6px">${h}</div>`;\n}\n', 'function backupResumoHtml(){\n  const r = STATE.ultimoBackupResumo;\n  if(!r) return "";\n  let h = `Último backup: ${escapeHtml(fmtQuandoSync(r.em))} · ${backupTamanhoTexto(r.bytes)} · ${r.fotos} foto${r.fotos===1?\'\':\'s\'} dentro do arquivo.`;\n  if(r.recuperacao) h += ` Recuperação automática: ${r.recuperacao.devolvidas} foto${r.recuperacao.devolvidas===1?\' devolvida\':\'s devolvidas\'}.`;\n  const lista = (itens, fmt) => {\n    const resto = itens.length - 5;\n    return itens.slice(0, 5).map(fmt).join("; ") + (resto > 0 ? ` e mais ${resto} ite${resto===1?\'m\':\'ns\'}` : "");\n  };\n  if(r.foraN > 0){\n    h += ` <b>${r.foraN} foto${r.foraN===1?\' ficou\':\'s ficaram\'} fora</b>, por não estar${r.foraN===1?\'\':\'em\'} neste aparelho: ${lista(r.fora || [], x => escapeHtml(x.onde) + (x.n > 1 ? ` (${x.n} fotos)` : ""))}.`;\n  }\n  if(r.marcados > 0){\n    h += ` <b>${r.marcados} ite${r.marcados===1?\'m continua\':\'ns continuam\'} com foto perdida</b> neste aparelho: ${lista(r.perdidas || [], x => escapeHtml(x))}. Se nem os pontos de restauração nem a nuvem têm a foto, só refotografando.`;\n  }\n  return `<div class="field-hint" style="margin-top:6px">${h}</div>`;\n}\n', 1), ('<b>Foto que não está neste aparelho</b> (perdida aqui ou ainda não baixada da nuvem) não trava o backup: ele termina e mostra abaixo do botão quais ficaram de fora. Exemplo: <i>1 foto ficou fora: Vylor › Classificação 3º piso › Classificadora SZ-5254 › Operação normal › Prensamento dos dedos</i>. Para incluí-la, toque em <b>Devolver fotos — o projeto inteiro</b>, mais abaixo, e exporte de novo. O arquivo abre e importa no computador.', '<b>Se faltar foto</b> (perdida aqui ou ainda não baixada da nuvem), o app roda sozinho o <b>Devolver fotos — o projeto inteiro</b>, sem perguntar: procura nos pontos de restauração e na nuvem. Se trouxer alguma de volta, gera o arquivo de novo já com ela e entrega só esse. O que não voltar fica listado abaixo do botão. Exemplo: <i>Recuperação automática: 3 fotos devolvidas. 1 item continua com foto perdida: Vylor › Classificação 3º piso › Classificadora SZ-5254 › Operação normal › Prensamento dos dedos</i> — esse só refotografando. O arquivo abre e importa no computador.', 1), ('  async recuperarFotosPerdidas(dias){', '  async recuperarFotosPerdidas(dias, automatico){', 1), ("        if(!confirm(`Encontrei ${prev.fotos} foto${prev.fotos===1?'':'s'} em ${prev.itens} ${prev.itens===1?'item':'itens'} ${rotulo}.", "        // automatico: chamado pelo backup quando faltou foto (11/12/2026) — o pedido já foi feito uma vez, para sempre.\n        if(!automatico && !confirm(`Encontrei ${prev.fotos} foto${prev.fotos===1?'':'s'} em ${prev.itens} ${prev.itens===1?'item':'itens'} ${rotulo}.", 1), ('      __ultimaRecuperacaoFotos = { erro:false, mensagem: msgLocal + msgNuvem + msgVarredura + msgParado };\n      toast(devolvidas + " foto(s) devolvida(s) no total");', '      __ultimaRecuperacaoFotos = { erro:false, mensagem: msgLocal + msgNuvem + msgVarredura + msgParado };\n      if(!automatico) toast(devolvidas + " foto(s) devolvida(s) no total");', 1), ('    } finally{\n      progressoFechar(souDono);\n    }\n    render();\n  },\n  async criarPontoDeRestauracaoManual(){', '    } finally{\n      progressoFechar(souDono);\n    }\n    render();\n    return devolvidas;\n  },\n  async criarPontoDeRestauracaoManual(){', 1)]
_rev249 = novo
_ok249 = True
for _old, _new, _cnt in reversed(_PARES249):
    if _rev249.count(_new) != _cnt:
        _ok249 = False
        break
    _rev249 = _rev249.replace(_new, _old)
_rev249 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev249, count=1)
chk("so mudaram os trechos desta entrega (resto byte a byte)", (_ok249 and _rev249 == orig) or ("recuperarFotosPerdidas(0, true)" in orig))
chk("motor de sincronizacao, importacao e as etapas da recuperacao nao mudaram",
    all((f in _ENTREGA_2312 or _sem265(_so_funcao(novo, f)) == _sem265(_so_funcao(orig, f))) for f in ["sincronizarIncrementalOneDrive", "sincronizarDownloadOneDrive", "onedriveSincronizarModulo", "aplicarAtualizacaoRemota", "__backupV2AplicarLinha", "interpretarTextoBackup", "lerArquivoBackup", "recuperarFotosDosPontos", "contarFotosRecuperaveis", "buscarFotosQueFaltam", "encaixarPacoteDeFotos", "preencherFotosQueFaltam", "juntarFotosDaLista"]))
_ex249 = _so_funcao(novo, "__exportarBackupInterno")
# 24/12/2026: o arquivo passou a sair ANTES da busca (secao 255).
chk("a recuperacao automatica so roda quando faltou foto",
    'if(faltas(res) === 0){ toast("Backup exportado"); return; }' in _ex249 and "App.recuperarFotosPerdidas(0, true)" in _ex249
    and _ex249.count("downloadBlobDireto(") == 1 and _ex249.count("salvarBlobNaPasta(") == 1
    and "if(devolvidas > 0){" in _ex249)
_rc249 = novo[novo.find("  async recuperarFotosPerdidas(dias, automatico){"):]
_rc249 = _rc249[:_rc249.find("  async criarPontoDeRestauracaoManual(){")]
chk("tocado a mao, o Devolver fotos continua perguntando; so o automatico pula a pergunta",
    "if(!automatico && !confirm(`Encontrei ${prev.fotos} foto" in _rc249 and _rc249.count("confirm(") == 1
    and "return devolvidas;" in _rc249)
chk("o backup conta tambem o item marcado com foto perdida (o campo ja virou vazio)",
    "original.d[CAMPO_MARCA_FOTO_PERDIDA]" in _so_funcao(novo, "backupV2EmBlobs"))

print("\n=== 250. BUSCA DA REVISAO PELO NUMERO DO ITEM (13/12/2026) ===")
_PARES250 = [('function laudoBuscar(itens, q){\n  const t = String(q||"").trim().toLowerCase();\n  if(!t) return itens;\n  return itens.filter(it=>{\n    const alvo = [it.area.nome, nomeMaquinaS(it.maquina), valOuOutro(it.tarefa.tarefa, it.tarefa.tarefaOutro),\n      (it.risco.nome===OUTRO? it.risco.nomeOutro : it.risco.nome), it.risco.descricao].join(" ").toLowerCase();\n    return alvo.indexOf(t) >= 0;\n  });\n}\n', '/* BUSCA PELO NÚMERO DO ITEM (13/12/2026, pedido do engenheiro). "124.1.1" acha\n   o risco 124.1.1; parte do número também vale, sempre inteira entre os\n   pontos: "124" acha os riscos do equipamento 124 e "124.1" os da atividade 1\n   dele — "12" não traz o 124. O ponto no fim (ainda digitando "124.") é\n   ignorado. A busca por texto continua igual: um número que aparece no nome\n   (a TAG) também acha. */\nfunction laudoBuscaNumero(q){\n  const t = String(q||"").trim().replace(/\\.+$/, "");\n  return /^\\d+(\\.\\d+)*$/.test(t) ? t : "";\n}\nfunction laudoNumeroCasa(n, num){ return !!(n && num) && (n === num || n.indexOf(num + ".") === 0); }\nfunction laudoBuscar(itens, q){\n  const t = String(q||"").trim().toLowerCase();\n  if(!t) return itens;\n  const num = laudoBuscaNumero(t);\n  return itens.filter(it=>{\n    if(num && laudoNumeroCasa(numeroDoRisco(it), num)) return true;\n    const alvo = [it.area.nome, nomeMaquinaS(it.maquina), valOuOutro(it.tarefa.tarefa, it.tarefa.tarefaOutro),\n      (it.risco.nome===OUTRO? it.risco.nomeOutro : it.risco.nome), it.risco.descricao].join(" ").toLowerCase();\n    return alvo.indexOf(t) >= 0;\n  });\n}\n/* O NÚMERO EXISTE, MAS ESTÁ FORA DO QUE A LISTA MOSTRA. Só para busca por\n   número (texto pode achar centenas de riscos em outras áreas). Procura em\n   todos os projetos do aparelho e diz o motivo de cada um: área não marcada\n   para o laudo na aba Áreas, filtro de área/equipamento/tarefa, ou outra aba\n   de situação (Prontas, A decidir…). Só lê — não muda filtro nem seleção. */\nconst LAUDO_BUSCA_FORA_MAX = 12;\nlet __laudoAjudaBuscaNum = false;\nfunction laudoBuscaForaDoFiltro(lista, q){\n  const num = laudoBuscaNumero(q);\n  if(!num) return [];\n  const naLista = new Set(lista.map(it=> it.risco.id));\n  const escopo = new Set(getAreasSelecionadasExport());\n  const fa = STATE.ui.laudoFiltroArea || "", fm = STATE.ui.laudoFiltroMaq || "", ft = STATE.ui.laudoFiltroTar || "";\n  const out = [];\n  linhasEscopoSimples().forEach(it=>{\n    if(naLista.has(it.risco.id)) return;\n    if(!laudoNumeroCasa(numeroDoRisco(it), num)) return;\n    let motivo = "situacao";\n    if(!escopo.has(it.area.id)) motivo = "laudo";\n    else if(fa && it.area.id !== fa) motivo = "area";\n    else if(fm && it.maquina.id !== fm) motivo = "equipamento";\n    else if(ft && it.tarefa.id !== ft && laudoTarefaChave(it.tarefa) !== ft) motivo = "tarefa";\n    out.push({ it, motivo });\n  });\n  return out;\n}\nfunction laudoBuscaForaHtml(fora, q){\n  const num = laudoBuscaNumero(q);\n  if(!num || !fora || !fora.length) return "";\n  const um = fora.length === 1;\n  const rotNum = um ? (numeroDoRisco(fora[0].it) || num) : num;\n  const soLaudo = fora.every(f=> f.motivo === "laudo");\n  const titulo = soLaudo\n    ? (um ? `O item ${rotNum} não faz parte das áreas selecionadas` : `${fora.length} itens com o número ${num} não fazem parte das áreas selecionadas`)\n    : (um ? `O item ${rotNum} não aparece nesta lista` : `${fora.length} itens com o número ${num} não aparecem nesta lista`);\n  const motivoTxt = (f)=>{\n    if(f.motivo === "laudo") return "Fora das áreas selecionadas para o laudo";\n    if(f.motivo === "area") return "Fora da área filtrada";\n    if(f.motivo === "equipamento") return "Fora do equipamento filtrado";\n    if(f.motivo === "tarefa") return "Fora da tarefa filtrada";\n    const abas = LAUDO_FILTROS.filter(x=> x.k !== "todos" && laudoFiltrar([f.it], x.k).length).map(x=> x.rot);\n    return abas.length ? "Está em " + abas.join(" e ") : "Fora da aba escolhida";\n  };\n  const cards = fora.slice(0, LAUDO_BUSCA_FORA_MAX).map(f=>{\n    const it = f.it;\n    const trilha = [it.proj.empresa || it.proj.nome || "Projeto", it.area.nome || "—", nomeMaquinaS(it.maquina) || "—", valOuOutro(it.tarefa.tarefa, it.tarefa.tarefaOutro) || "—"].join(" · ");\n    return `<div class="card laudo-card laudo-card-outra">\n      <button class="laudo-card-in" onclick="App.laudoAbrirItem(\'${it.risco.id}\')">\n        <div class="laudo-thumbs">\n          ${laudoMiniatura(it, "equipamento")}\n          ${laudoMiniatura(it, "risco")}\n        </div>\n        <div class="laudo-card-body">\n          <div class="laudo-card-trilha" title="${escapeHtml(trilha)}">${escapeHtml(trilha)}</div>\n          <div style="font-size:15px;font-weight:800;color:var(--ink);line-height:1.25;margin-top:3px">${numeroCardHtml(numeroDoRisco(it))}${escapeHtml(nomeRiscoNaTela(it.risco)||"Risco sem nome")}</div>\n          <span class="laudo-outra-tag">${escapeHtml(motivoTxt(f))}</span>\n        </div>\n      </button>\n    </div>`;\n  }).join("");\n  const resto = fora.length - LAUDO_BUSCA_FORA_MAX;\n  const motivos = new Set(fora.map(f=> f.motivo));\n  const acoes = [];\n  if(motivos.has("laudo")) acoes.push(`<button class="btn btn-secondary btn-sm" onclick="App.laudoSetAba(\'escopo\')">${ic(\'folder\')} Marcar a área na aba Áreas</button>`);\n  if(motivos.has("area") || motivos.has("equipamento") || motivos.has("tarefa")) acoes.push(`<button class="btn btn-secondary btn-sm" onclick="App.laudoLimparFiltros()">${ic(\'close\')} Limpar filtros de área, equipamento e tarefa</button>`);\n  if(motivos.has("situacao")) acoes.push(`<button class="btn btn-secondary btn-sm" onclick="App.laudoSetFiltro(\'todos\')">${ic(\'check\')} Mostrar todas as situações</button>`);\n  return `<div class="laudo-busca-fora">\n    <div class="laudo-busca-fora-tit">${ic(\'warn\')}<span style="flex:1">${escapeHtml(titulo)}</span><button type="button" class="info-btn" onclick="App.laudoAjudaBuscaNumero()" title="Como funciona a busca pelo número">${ic(\'info\')}</button></div>\n    ${__laudoAjudaBuscaNum ? `<div class="info-box"><b>Busca pelo número do item.</b> Digite o número como aparece no cartão, por exemplo <i>124.1.1</i>. Parte do número também vale, sempre inteira entre os pontos: <i>124</i> mostra os riscos do equipamento 124 e <i>124.1</i> os da atividade 1 dele; <i>12</i> não traz o 124.<br><br><b>Este quadro vermelho</b> mostra o número que existe, mas está fora do que a lista mostra, com o motivo em cada cartão: área não marcada para o laudo na aba Áreas, filtro de área, equipamento ou tarefa, ou outra aba de situação. Exemplo: com só o Secador 300 marcado, buscar <i>98.1.1</i> mostra o risco da Recepção com a etiqueta <i>Fora das áreas selecionadas para o laudo</i>. Tocar no cartão abre o item do mesmo jeito.<br><br>O número é contado dentro de cada projeto, então o mesmo número pode aparecer em projetos diferentes: o nome do projeto vem no começo de cada cartão.</div>` : ""}\n    <div class="laudo-lista">${cards}</div>\n    ${resto > 0 ? `<div class="field-hint" style="margin-top:6px">E mais ${resto} ite${resto===1?"m":"ns"} com este número. Digite o número completo para achar um item só.</div>` : ""}\n    ${acoes.length ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">${acoes.join("")}</div>` : ""}\n  </div>`;\n}\n', 1), ('  const lista = laudoBuscar(laudoFiltrar(base, filtro), __buscaAtual);\n  const limite = STATE.ui.laudoLimite || 60;', '  const lista = laudoBuscar(laudoFiltrar(base, filtro), __buscaAtual);\n  const foraBusca = laudoBuscaForaDoFiltro(lista, __buscaAtual);  // 13/12/2026: número achado fora do que a lista mostra\n  const limite = STATE.ui.laudoLimite || 60;', 1), ('placeholder="Buscar por máquina, tarefa ou risco…" value="${escapeHtml(__buscaAtual)}" oninput="App.onBuscaChange(this.value)">', 'placeholder="Buscar por nº do item, máquina, tarefa ou risco…" value="${escapeHtml(__buscaAtual)}" oninput="App.onBuscaChange(this.value)">', 1), ('  ${lista.length===0? `<div class="empty">${ic(\'check\')}<h3>Nada neste filtro</h3><p>Troque a área, o equipamento ou limpe a busca.</p></div>` : `<div class="laudo-lista">${cards}</div>`}', '  ${laudoBuscaForaHtml(foraBusca, __buscaAtual)}\n  ${lista.length===0? (foraBusca.length ? "" : `<div class="empty">${ic(\'check\')}<h3>Nada neste filtro</h3><p>${laudoBuscaNumero(__buscaAtual) ? `Nenhum risco com o número ${escapeHtml(laudoBuscaNumero(__buscaAtual))} em nenhum projeto deste aparelho.` : "Troque a área, o equipamento ou limpe a busca."}</p></div>`) : `<div class="laudo-lista">${cards}</div>`}', 1), ('  laudoSetFiltro(k){ STATE.ui.laudoFiltro = k; STATE.ui.laudoLimite = 60; render(); },', '  laudoSetFiltro(k){ STATE.ui.laudoFiltro = k; STATE.ui.laudoLimite = 60; render(); },\n  laudoAjudaBuscaNumero(){ __laudoAjudaBuscaNum = !__laudoAjudaBuscaNum; render(); },', 1), ('.laudo-card{margin-bottom:8px;position:relative;}\n', '.laudo-card{margin-bottom:8px;position:relative;}\n.laudo-busca-fora{background:#FDECEA;border:1px solid #EF9A9A;border-left:5px solid #C62828;border-radius:12px;padding:10px 12px 12px;margin:0 0 12px;}\n.laudo-busca-fora-tit{display:flex;align-items:center;gap:8px;font-weight:800;font-size:14px;color:#B71C1C;line-height:1.3;}\n.laudo-busca-fora-tit svg{width:18px;height:18px;flex-shrink:0;}\n.laudo-busca-fora .laudo-lista{margin-top:10px;}\n.laudo-card.laudo-card-outra{background:#FFF8F7;border:1.5px dashed #E57373;}\n.laudo-outra-tag{display:inline-block;margin-top:8px;font-size:10.5px;font-weight:800;color:#fff;background:#C62828;border-radius:999px;padding:2px 9px;letter-spacing:.02em;}\n', 1)]
_rev250 = novo
_ok250 = True
for _old, _new, _cnt in reversed(_PARES250):
    if _rev250.count(_new) != _cnt:
        _ok250 = False
        break
    _rev250 = _rev250.replace(_new, _old)
_rev250 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev250, count=1)
chk("so mudaram os trechos desta entrega (resto byte a byte)", (_ok250 and _rev250 == orig) or ("function laudoBuscaForaDoFiltro(" in orig))
chk("sincronizacao, backup, filtros e numeracao nao mudaram",
    all((f in _ENTREGA_2312 or _so_funcao(novo, f) == _so_funcao(orig, f)) for f in ["sincronizarIncrementalOneDrive", "sincronizarDownloadOneDrive", "__exportarBackupInterno", "laudoFiltrar", "laudoItensFiltradosPorEscolha", "laudoListaAtual", "numeracaoDoProjeto", "numeroDoRisco", "laudoItemPorId"]))
_bu250 = _so_funcao(novo, "laudoBuscar")
chk("a busca por texto continua igual, e o numero e um acrescimo",
    "if(num && laudoNumeroCasa(numeroDoRisco(it), num)) return true;" in _bu250
    and "(it.risco.nome===OUTRO? it.risco.nomeOutro : it.risco.nome), it.risco.descricao].join(\" \").toLowerCase();" in _bu250
    and "return alvo.indexOf(t) >= 0;" in _bu250)
_fo250 = _so_funcao(novo, "laudoBuscaForaDoFiltro")
chk("o quadro de fora so aparece em busca por numero, e so le (nao grava nada)",
    "if(!num) return [];" in _fo250 and "STATE.ui.laudoFiltro" in _fo250 and "= \"\"" not in _fo250.replace('|| ""', "")
    and "dbSet" not in _fo250 and "marcarAlterado" not in _fo250)
chk("o quadro tem o i de ajuda, e o campo de busca diz que aceita o numero",
    "App.laudoAjudaBuscaNumero()" in _so_funcao(novo, "laudoBuscaForaHtml") and "Buscar por nº do item, máquina, tarefa ou risco…" in novo
    and "laudoAjudaBuscaNumero(){ __laudoAjudaBuscaNum = !__laudoAjudaBuscaNum; render(); }," in novo)

print("\n=== 251. PLANILHA DA IA FAZ A REVISAO POR AREA (15/12/2026) ===")
_PARES251 = [('  { h:"ID_Maquina", larg:20 },\n', '  { h:"ID_Maquina", larg:20 },\n  { h:"Nº no app (E.T.R)", larg:12 },\n', 1), ('  { h:"Frequência da tarefa", larg:18 },\n', '  { h:"Frequência da tarefa", larg:18 },\n  { h:"Nº de pessoas", larg:10 },\n', 1), ('  { h:"Nível de risco", larg:16 },\n', '  { h:"Nível de risco", larg:16 },\n  { h:"Estimado pelo app (GPD · PO)", larg:30 },\n', 1), ('  { h:"Sugestão Solução", larg:44 },\n', '  { h:"Sugestão Solução", larg:44 },\n  { h:"Fotos do risco", larg:30 },\n  { h:"Foto do equipamento", larg:22 },\n  { h:"Foto compartilhada com", larg:24 },\n', 1), ('  { h:"Já decidido no app", larg:30 },\n', '  { h:"Já decidido no app", larg:30 },\n  { h:"No app - Escopo", larg:44 },\n  { h:"No app - Tarefa", larg:44 },\n  { h:"No app - Nome", larg:44 },\n  { h:"No app - Descrição do risco", larg:44 },\n  { h:"No app - Mitigação", larg:44 },\n  { h:"No app - Solução", larg:44 },\n', 1), ('  { h:"RESPOSTA - Escopo do equipamento", larg:56, resp:{ campo:"escopo",    tipo:"texto"  } },\n  { h:"RESPOSTA - Descrição da tarefa",   larg:56, resp:{ campo:"tarefa",    tipo:"texto"  } },\n  { h:"RESPOSTA - Nome do risco",         larg:34, resp:{ campo:"nome",      tipo:"texto"  } },\n  { h:"RESPOSTA - Descrição do risco",    larg:56, resp:{ campo:"risco",     tipo:"texto"  } },\n', '  { h:"RESPOSTA - Escopo do equipamento", larg:56, resp:{ campo:"escopo",    tipo:"texto"  } },\n  { h:"RESPOSTA - Nome da tarefa",        larg:28, resp:{ campo:"nomeTarefa", tipo:"valor" } },\n  { h:"RESPOSTA - Descrição da tarefa",   larg:56, resp:{ campo:"tarefa",    tipo:"texto"  } },\n  { h:"RESPOSTA - Frequência (FE)",       larg:18, resp:{ campo:"fe",        tipo:"valor"  } },\n  { h:"RESPOSTA - Nº de pessoas (NP)",    larg:14, resp:{ campo:"np",        tipo:"valor"  } },\n  { h:"RESPOSTA - Nome do risco",         larg:34, resp:{ campo:"nome",      tipo:"texto"  } },\n  { h:"RESPOSTA - Grau do dano (GPD)",    larg:26, resp:{ campo:"gpd",       tipo:"valor"  } },\n  { h:"RESPOSTA - Probabilidade (PO)",    larg:22, resp:{ campo:"po",        tipo:"valor"  } },\n  { h:"RESPOSTA - Origem do HRN",         larg:40, resp:{ campo:"origemHrn", tipo:"nota"   } },\n  { h:"RESPOSTA - Descrição do risco",    larg:56, resp:{ campo:"risco",     tipo:"texto"  } },\n', 1), ('  { h:"RESPOSTA - Solução",               larg:56, resp:{ campo:"solucao",   tipo:"texto"  } },\n];', '  { h:"RESPOSTA - Solução",               larg:56, resp:{ campo:"solucao",   tipo:"texto"  } },\n  { h:"RESPOSTA - Pendência",             larg:40, resp:{ campo:"pendencia", tipo:"nota"   } },\n];', 1), ('"6. A coluna \\"Escopo e tarefa nesta linha\\" diz em quais linhas responder o Escopo e a Descrição da tarefa (só na primeira de cada equipamento e de cada tarefa). A coluna \\"Já decidido no app\\" diz quais campos daquela linha o engenheiro já aprovou. Campo citado ali NÃO precisa de resposta: deixe a célula correspondente em branco e siga para os demais. Escrever ali é trabalho perdido — o aplicativo descarta.",', '"6. A coluna \\"Escopo e tarefa nesta linha\\" diz em quais linhas responder o Escopo e a Descrição da tarefa (só na primeira de cada equipamento e de cada tarefa). A coluna \\"Já decidido no app\\" diz quais campos daquela linha o engenheiro já aprovou. Campo citado ali NÃO precisa de resposta: deixe a célula correspondente em branco e siga para os demais. Escrever ali é trabalho perdido — o aplicativo descarta.",\n"7. \\"RESPOSTA - Nome da tarefa\\", \\"RESPOSTA - Frequência (FE)\\" e \\"RESPOSTA - Nº de pessoas (NP)\\" só na primeira linha de cada tarefa (\\"Tarefa: responder\\"); nas demais o aplicativo ignora. \\"RESPOSTA - Grau do dano (GPD)\\" e \\"RESPOSTA - Probabilidade (PO)\\" em TODAS as linhas com risco, mesmo quando todos os textos da linha já estão decididos. Exceções: \\"hrn: decidido por você\\" em \\"Já decidido no app\\" deixa GPD e PO em branco; \\"hrn da tarefa (FE e NP): decidido por você\\" deixa FE e NP em branco. Use só os valores da aba LISTAS (lista suspensa nas células); valor fora da lista é recusado na importação.",', 1), ('"2º Descrição da tarefa (usa o Escopo que você acabou de escrever)",\n"3º Nome do risco",\n"4º Descrição do risco (usa o Nome que você acabou de escrever)",\n"5º Mitigação existente",\n"6º Solução",', '"2º Descrição da tarefa (usa o Escopo que você acabou de escrever), com o Nome da tarefa, a Frequência (FE) e o Nº de pessoas (NP)",\n"3º Nome do risco",\n"4º Grau do dano (GPD) e Probabilidade (PO), com a Origem do HRN (usa o Nome do risco, os campos do risco e as fotos)",\n"5º Descrição do risco (usa o Nome que você acabou de escrever e o GPD e a PO finais)",\n"6º Mitigação existente",\n"7º Solução",\n"8º Conferência final da linha (item 12 de ANTES DE ENTREGAR)",', 1), ('"A FONTE",\n"A única fonte é o que está nesta planilha, escrito por quem esteve na frente do equipamento. Se você tiver acesso a textos de laudo já gerados por IA neste projeto, ignore-os por completo: eles estão comprovadamente trocados entre equipamentos.",', '"AS FONTES",\n"A fonte é o que está nesta planilha, escrito por quem esteve na frente do equipamento, e as fotos que vêm junto. Sugestões antigas de IA não são exportadas e não devem ser procuradas; os textos do engenheiro nas colunas \\"No app - ...\\" são confiáveis.",\n"As colunas \\"No app - Escopo / Tarefa / Nome / Descrição do risco / Mitigação / Solução\\" são referência OBRIGATÓRIA. Cada uma traz o texto que está hoje no aplicativo, com a situação entre colchetes:",\n"— [Aplicado], [Editado por você] ou [Recusado — vale o seu texto]: o campo já está decidido. A célula de resposta dele fica em branco, mas os outros textos da linha precisam ficar coerentes com ele: mesmo local, componente, parte do corpo, lesão e condição.",\n"— [Seu texto editado (aguardando decisão)]: é texto do engenheiro e é a base daquele campo. Toda informação dele é mantida; você só corrige o português e a coerência com o resto da linha.",\n"COERÊNCIA COM O RISCO DE CAMPO. Todas as respostas da linha descrevem o MESMO risco dos campos \\"Risco: local\\", \\"Risco: componente\\", \\"Risco: evento\\", \\"Risco: parte do corpo\\" e \\"Descrição do risco (campo)\\": mesmo local, mesmo componente, mesmo evento, mesma parte do corpo. Nome, Descrição do risco, Grau do dano, Probabilidade, Mitigação e Solução não podem trocar nem contradizer esses campos. Campo incompleto: complete só com o que a linha e as fotos sustentam. Campos que se contradizem: siga CONFLITOS.",\n"",\n"FOTOS",\n"O pacote traz a pasta \\"fotos\\", com miniaturas nomeadas pelo ID da linha: <ID_Risco>_1.jpg, <ID_Risco>_2.jpg... (fotos do risco) e <ID_Maquina>_equip.jpg (foto do equipamento). As colunas \\"Fotos do risco\\" e \\"Foto do equipamento\\" dizem quais arquivos são de cada linha, ou \\"sem foto\\".",\n"Antes de escrever a linha, olhe TODAS as fotos do risco e a do equipamento. A foto só acrescenta o que mostra sem dúvida: local, componente, proteção visível. Foto compartilhada (coluna \\"Foto compartilhada com\\" preenchida), escura ou que não mostra o ponto do risco não confirma nada. Se a foto contradisser o dado de campo, vale o campo, e a linha recebe Pendência.",\n"",\n"TEXTOS PADRÃO DO ENGENHEIRO",\n"Quando a situação da linha for a mesma, use o texto padrão, palavra por palavra:",\n"— Tarefa sem atividade no local (Nome da tarefa: \\"Circulação de pessoas\\"). Descrição da tarefa: \\"Não são realizadas atividades operacionais ou intervenções manuais neste local durante a rotina de trabalho. Entretanto, devido à proximidade com equipamentos e componentes em funcionamento, existe possibilidade de exposição ao risco para pessoas que circulam nas imediações, principalmente em caso de acesso indevido às zonas de perigo ou aproximação de partes móveis.\\"",\n"— Limpeza da fornalha com exaustor ou ventilador de recirculação. Descrição da tarefa: \\"Durante a limpeza da fornalha, o operador realiza o desligamento do exaustor [ou do ventilador de recirculação] e efetua o bloqueio do equipamento, garantindo que não haja acionamento ou funcionamento inesperado durante a execução da atividade.\\" (use exaustor ou ventilador de recirculação, conforme o equipamento da linha)",\n"— Elevador sem operação no processo (Nome da tarefa: \\"Manutenção\\"). Descrição da tarefa: \\"O equipamento não possui operação durante o processo produtivo, sendo utilizado/acessado exclusivamente para atividades de manutenção, inspeção e eventuais intervenções necessárias.\\"",\n"— Calador. Solução: \\"Recomenda-se substituir o calador por uma barra telescópica e de alumínio.\\"",\n"— Fornalha com queimadura na parte superior. Descrição do risco: \\"Risco de queimadura na fornalha, na parte superior da máquina, com possível lesão na mão.\\" Solução: \\"Instalar um portão com cadeado, para que possam acessar apenas pessoas autorizadas.\\"",\n"— Incêndio por acúmulo de material sobre a proteção. Solução: \\"Aumentar a frequência de limpeza para evitar o acúmulo de material combustível e adequar a proteção, mantendo-a na posição vertical para facilitar a limpeza e reduzir o acúmulo de material.\\"",', 1), ('"COLUNA A COLUNA",\n', '"CONFLITOS — VOCÊ DECIDE, SEM PERGUNTAR",\n"Antes de qualquer Pendência, procure a resposta na área inteira: outras linhas, equipamentos semelhantes, colunas \\"No app - ...\\", fotos e procedimento operacional do cliente. Regras:",\n"1. Proposta escrita x medida marcada: vale a proposta escrita pelo inspetor (\\"Solução Editável\\"); a citação segue a medida realmente proposta, pelas fontes na ordem descrita na Solução.",\n"2. \\"Não precisa\\" x medida marcada: vale o \\"não precisa\\" quando a \\"Situação da mitigação existente\\" for \\"Atende\\"; senão vale a medida marcada.",\n"3. Checklist x campo: vale o texto de campo, complementado pelo checklist.",\n"4. Dano descrito no campo x Grau do dano gravado: corrija o Grau do dano na coluna de resposta dele.",\n"5. Citação do inspetor que não trata da medida proposta: troque pela fonte seguinte, sem perguntar.",\n"6. Alternativas do inspetor (\\"ou\\"): mantenha todas no texto, na ordem dele.",\n"Pendência só para: dado de campo contraditório sem desempate; foto que contradiz o campo; citação que não se confirma. A lista LACUNAS DE NORMA continua no fim do lote, no chat, com a pergunta final.",\n"",\n"COLUNA A COLUNA",\n', 1), ('"Sem limite de linhas fixo: use o espaço que o conteúdo pedir, sem repetir a mesma informação de outro jeito.",\n"",\n"RESPOSTA - Nome do risco",', '"Sem limite de linhas fixo: use o espaço que o conteúdo pedir, sem repetir a mesma informação de outro jeito.",\n"",\n"RESPOSTA - Nome da tarefa",\n"Só na primeira linha de cada tarefa (\\"Tarefa: responder\\"); nas demais, em branco — o aplicativo ignora. Valor da lista (aba LISTAS) ou \\"Outro: <nome>\\" quando nenhum nome da lista servir.",\n"Repita o nome atual (coluna \\"Tarefa\\") quando ele combinar com a descrição da tarefa. Quando a descrição (de campo ou do procedimento operacional) não combinar com o nome — por exemplo \\"Operação normal\\" com \\"sem operação, só manutenção\\" —, escolha o nome certo da lista.",\n"",\n"RESPOSTA - Frequência (FE) e Nº de pessoas (NP)",\n"Só na primeira linha de cada tarefa: mesma tarefa = mesma FE e mesmo NP em todos os riscos. FE pela frequência que a descrição da tarefa sustenta; NP de 1 a 10. NP em branco no app pode vir do procedimento operacional da Corteva (texto base + Formosa, mesmo setor e mesma linha). Sem nenhuma base, repita o valor atual (colunas \\"Frequência da tarefa\\" e \\"Nº de pessoas\\").",\n"",\n"RESPOSTA - Nome do risco",', 1), ('"",\n"RESPOSTA - Descrição do risco",\n', '"",\n"RESPOSTA - Grau do dano (GPD) e Probabilidade (PO)",\n"Em TODAS as linhas com risco. Valor da lista (aba LISTAS). Decida depois do Nome do risco e antes da Descrição do risco. O HRN é sempre calculado pelo aplicativo: você nunca escreve HRN.",\n"Grau do dano pela lesão que o campo e as fotos descrevem: Arranhão / Escoriação / Contusão = arranhão, escoriação, contusão, batida. Corte / Laceração = corte, laceração, dilaceração. Fratura osso menor = fratura de dedos, mão ou pé, esmagamento de dedos. Fratura osso maior = fratura de braço, perna ou antebraço, queda com fratura. Perda de membro, visão ou audição = amputação, perda de dedo ou mão. Perda de Vários membros = amputação de vários dedos ou membros. Fatalidade = choque elétrico, queda de altura, soterramento.",\n"Queimadura: use o Grau do dano já gravado se ele for coerente com a extensão descrita; sem base para decidir, mantenha o gravado e diga isso na Origem do HRN.",\n"Probabilidade pela facilidade de chegar à zona de perigo descrita — abertura, proteção solta, ponto no caminho de quem passa, acesso só de propósito, acesso só subindo em algo —, usando o significado de cada nível na aba LISTAS.",\n"Sem contexto para o Grau do dano ou a Probabilidade, use o valor da coluna \\"Estimado pelo app (GPD · PO)\\": Probabilidade = medida existente \\"Sim\\" → Altamente Improvável, \\"Não\\" → Possível; Grau do dano = o da tabela do aplicativo para o nome do risco, ou Fratura osso maior.",\n"Valor atual (colunas \\"Grau do dano\\" e \\"Probabilidade\\") coerente com a linha é mantido: repita o mesmo valor.",\n"",\n"RESPOSTA - Origem do HRN",\n"Uma frase curta dizendo de onde veio cada valor de GPD, PO, FE e NP da linha. Ex.: \\"GPD pela fratura de dedos descrita em campo; PO pela abertura no corredor de passagem; FE e NP mantidos.\\" Valor estimado: diga que é estimado.",\n"",\n"RESPOSTA - Descrição do risco",\n', 1), ('"O dano que abre a frase (agarramento, corte, prensamento, queda) vem do que o campo descreve, e nunca da classificação de Grau do dano, que sai na tabela do laudo e não em texto.",', '"O dano que abre a frase (agarramento, corte, prensamento, queda) vem do que o campo descreve, e nunca da classificação de Grau do dano, que sai na tabela do laudo e não em texto.",\n"A frase é escrita com o Grau do dano e a Probabilidade FINAIS — os que você respondeu nas colunas de resposta, quando diferentes dos gravados: a lesão combina com o Grau do dano final e a facilidade de acesso com a Probabilidade final, sem citar a classificação no texto.",', 1), ('"A coluna \\"Medida proposta marcada\\" diz que tipo de proteção o inspetor escolheu no checklist. Ela manda no TIPO da medida: com proteção móvel intertravada marcada, a solução não pode propor proteção fixa. O texto de campo é o conteúdo; a medida marcada é a natureza dela.",', '"A coluna \\"Medida proposta marcada\\" diz que tipo de proteção o inspetor escolheu no checklist. Quando ela e a \\"Solução Editável\\" apontarem medidas diferentes, vale a proposta escrita (CONFLITOS, regra 1), e a citação da \\"Sugestão Solução\\" deixa de servir: passe para a fonte seguinte.",', 1), ('essa citação TAMBÉM é reproduzida palavra por palavra — ela veio do campo, não foi inventada pela IA.', 'essa citação TAMBÉM é reproduzida palavra por palavra — ela veio do campo, não foi inventada pela IA. Se ela não tratar da medida proposta, troque pela fonte seguinte, sem perguntar (CONFLITOS, regra 5).', 1), ('"",\n"ANTES DE ENTREGAR CADA BLOCO, confira e relate:",', '"",\n"RESPOSTA - Pendência",\n"Só o que você não conseguiu decidir depois de procurar na área inteira (CONFLITOS): dado de campo contraditório sem desempate, foto que contradiz o campo, citação que não se confirma. Uma frase curta dizendo o que conferir. Sem pendência: em branco. A Pendência vira uma nota para o engenheiro e não trava a importação.",\n"",\n"ANTES DE ENTREGAR CADA BLOCO, confira e relate:",', 1), ('como explicado acima.)",', 'como explicado acima; Nome da tarefa, FE e NP só na primeira linha de cada tarefa; GPD e PO ficam em branco com \\"hrn: decidido por você\\"; Pendência fica em branco quando não há pendência.)",', 1), ('"11. Toda proposta de medida real sem assunto nos guias nem linha na tabela ficou sem citação e foi anotada em LACUNAS DE NORMA, fora da planilha?",', '"11. Toda proposta de medida real sem assunto nos guias nem linha na tabela ficou sem citação e foi anotada em LACUNAS DE NORMA, fora da planilha?",\n"12. CONFERÊNCIA FINAL POR LINHA: leia a linha inteira — os 6 textos, as colunas \\"No app - ...\\", o HRN final e as fotos — e confirme: mesma lesão no Nome, na Descrição e no Grau do dano; mesmo local, componente, evento e parte do corpo dos campos \\"Risco: ...\\"; facilidade de acesso coerente com a Probabilidade; tarefa coerente com o nome, a FE e o NP; Mitigação e Solução tratando o mesmo defeito; nenhum texto contrariando a foto ou um texto já decidido no app.",', 1), ('function basePlanilhaPromptExportado(){\n  return baseIAPreencherProjeto(basePlanilhaPromptAtual(), baseIAProjetosSelecionados());\n}', 'function basePlanilhaPromptExportado(){\n  return baseIAPreencherProjeto(basePlanilhaPromptAtual(), baseIAProjetosSelecionados()) + "\\n\\n" + baseIAListasRespostaTexto();\n}\n/* 15/12/2026: valores aceitos nas colunas de resposta do HRN e da tarefa,\n   montados das listas do app (nunca copiados a mao). Saem tambem com\n   instrucoes personalizadas. */\nfunction baseIAListasRespostaTexto(){\n  const L = baseIAListasValores();\n  return [\n    "VALORES ACEITOS NAS COLUNAS DE RESPOSTA (gerado pelo aplicativo; os mesmos da aba LISTAS)",\n    "RESPOSTA - Nome da tarefa: " + L.tarefa.join("; ") + "; ou \\"Outro: <nome>\\".",\n    "RESPOSTA - Frequência (FE): " + L.fe.join("; ") + ".",\n    "RESPOSTA - Nº de pessoas (NP): " + L.np[0] + " a " + L.np[L.np.length - 1] + ".",\n    "RESPOSTA - Grau do dano (GPD): " + L.gpd.map(x=> x.v + " (" + x.d + ")").join("; ") + ".",\n    "RESPOSTA - Probabilidade (PO): " + L.po.map(x=> x.v + " (" + x.d + ")").join("; ") + ".",\n    "Valor fora da lista é recusado na importação (só aquela célula).",\n  ].join("\\n");\n}', 1), ('    if(g.st === "ok" || g.st === "edit" || g.st === "no") decid.push(c + ": " + (LAUDO_ST_ROTULO[g.st] || g.st));\n  });\n  return {', '    if(g.st === "ok" || g.st === "edit" || g.st === "no") decid.push(c + ": " + (LAUDO_ST_ROTULO[g.st] || g.st));\n  });\n  /* 15/12/2026: HRN mudado a mao pelo engenheiro — a planilha nao altera. */\n  if(baseIAHrnDecidido(risco)) decid.push("hrn: decidido por você");\n  if(baseIAHrnDecidido(tarefa)) decid.push("hrn da tarefa (FE e NP): decidido por você");\n  const numApp = risco ? numeroDoRisco(it) : tarefa ? numeroDaTarefa(it) : numeroDaMaquina(it);\n  return {', 1), ('    "ID_Maquina": maquina ? maquina.id : "",\n', '    "ID_Maquina": maquina ? maquina.id : "",\n    "Nº no app (E.T.R)": numApp,\n', 1), ('    "Frequência da tarefa": tarefa ? valOuOutro(tarefa.frequencia, tarefa.frequenciaOutro) : "",\n', '    "Frequência da tarefa": tarefa ? valOuOutro(tarefa.frequencia, tarefa.frequenciaOutro) : "",\n    "Nº de pessoas": tarefa ? valOuOutro(tarefa.numPessoas, tarefa.numPessoasOutro) : "",\n', 1), ('    "Nível de risco": h ? h.nivel : "",\n', '    "Nível de risco": h ? h.nivel : "",\n    "Estimado pelo app (GPD · PO)": baseIAEstimadoTexto(risco),\n', 1), ('    "Sugestão Solução": (risco && prop) ? medidaTextoProposto(risco, risco.medidaPropostaTipo) : "",\n    "Já decidido no app": decid.join(" | "),\n', '    "Sugestão Solução": (risco && prop) ? medidaTextoProposto(risco, risco.medidaPropostaTipo) : "",\n    "Fotos do risco": "",            // preenchidas na exportacao (baseIAFotosDosGrupos)\n    "Foto do equipamento": "",\n    "Foto compartilhada com": "",\n    "Já decidido no app": decid.join(" | "),\n    "No app - Escopo": maquina ? baseIATextoNoApp(it, "escopo") : "",\n    "No app - Tarefa": tarefa ? baseIATextoNoApp(it, "tarefa") : "",\n    "No app - Nome": risco ? baseIATextoNoApp(it, "nome") : "",\n    "No app - Descrição do risco": risco ? baseIATextoNoApp(it, "risco") : "",\n    "No app - Mitigação": risco ? baseIATextoNoApp(it, "existente") : "",\n    "No app - Solução": risco ? baseIATextoNoApp(it, "solucao") : "",\n', 1), ('  sheetDefs.push({ name:baseIANomeAba(BASE_IA_ABA_INSTRUCOES, usados), sheetId:1, rId:"rId1" });\n', '  sheetDefs.push({ name:baseIANomeAba(BASE_IA_ABA_INSTRUCOES, usados), sheetId:1, rId:"rId1" });\n  const nomeListas = baseIANomeAba(BASE_IA_ABA_LISTAS, usados);   // 15/12/2026: reservado antes das areas; a aba vai no fim\n', 1), ('    baseIAMarcarRepeticoes(g.linhas);\n    let dados = "";', '    baseIAMarcarRepeticoes(g.linhas);\n    const primT = baseIAPrimeirasDaTarefa(g.linhas);\n    let dados = "";', 1), ('        sst.cell(ci+1, rn, row[ci] || "", c.resp?4:3)).join("") + `</row>`;', '        sst.cell(ci+1, rn, row[ci] || "", baseIAEstiloResp(c, row, primT[ri]) || (c.resp?4:3))).join("") + `</row>`;', 1), ('<pane xSplit="3" ySplit="1" topLeftCell="D2" activePane="bottomRight" state="frozen"/>', '<pane xSplit="4" ySplit="1" topLeftCell="E2" activePane="bottomRight" state="frozen"/>', 1), ('<sheetData><row r="1" ht="30" customHeight="1">${head}</row>${dados}</sheetData>', '<sheetData><row r="1" ht="30" customHeight="1">${head}</row>${dados}</sheetData>${baseIAValidacoesXml(g.linhas, nomeListas)}', 1), ('  const nAbas = sheetsXml.length;\n  const wbRels', '  sheetsXml.push(baseIAAbaListasXml(sst));\n  sheetDefs.push({ name:nomeListas, sheetId:grupos.length+2, rId:"rId"+(grupos.length+2) });\n  const nAbas = sheetsXml.length;\n  const wbRels', 1), ('  if(grupos.length === 0){ toast("Nenhuma área selecionada em Configurações → Exportações", false); return; }\n  const bytes = gerarBytesBaseIAXlsx(grupos);', '  if(grupos.length === 0){ toast("Nenhuma área selecionada em Configurações → Exportações", false); return; }\n  /* 15/12/2026: as colunas de foto sao preenchidas antes de montar a planilha;\n     com foto disponivel, sai um .zip com a planilha e a pasta fotos/. */\n  const fotos = await baseIAFotosDosGrupos(grupos);\n  const bytes = gerarBytesBaseIAXlsx(grupos);', 1), ('  await compartilharOuBaixarBlob(blob, baseIANomeArquivo(grupos),', '  if(fotos.files.length){\n    const nomeX = baseIANomeArquivo(grupos);\n    const zipBytes = buildZip([{ name:nomeX, data:bytes }].concat(fotos.files));\n    await compartilharOuBaixarBlob(new Blob([zipBytes], { type:"application/zip" }), nomeX.replace(/\\.xlsx$/i, ".zip"), "application/zip",\n      n + " linha(s) em " + grupos.length + " aba(s) · " + fotos.files.length + " miniatura(s) de foto" + extra + avisoFotosPerdidasExport());\n    return;\n  }\n  await compartilharOuBaixarBlob(blob, baseIANomeArquivo(grupos),', 1), ('  const bytes = new Uint8Array(await file.arrayBuffer());\n  const zip = new window.PizZip(bytes);\n  const arqSst = zip.file("xl/sharedStrings.xml");\n  const sst = arqSst ? baseIALerSst(arqSst.asText()) : [];\n  const abas = [];\n  zip.file(/^xl\\/worksheets\\/sheet\\d+\\.xml$/).forEach(f=>{\n    abas.push(baseIARespostasDaAba(baseIALerCelulas(f.asText(), sst)));\n  });', '  const bytes = new Uint8Array(await file.arrayBuffer());\n  let zip = new window.PizZip(bytes);\n  /* 15/12/2026: aceita tambem o pacote .zip (planilha + fotos) devolvido inteiro */\n  if(!zip.file("xl/workbook.xml")){\n    const dentro = zip.file(/\\.xlsx$/i)[0];\n    if(dentro) zip = new window.PizZip(dentro.asUint8Array());\n  }\n  const arqSst = zip.file("xl/sharedStrings.xml");\n  const sst = arqSst ? baseIALerSst(arqSst.asText()) : [];\n  const abas = [], abasHrn = [];\n  zip.file(/^xl\\/worksheets\\/sheet\\d+\\.xml$/).forEach(f=>{\n    const celulas = baseIALerCelulas(f.asText(), sst);\n    abas.push(baseIARespostasDaAba(celulas));\n    abasHrn.push(baseIAHrnDaAba(celulas));\n  });', 1), ('  const r = importarTextosLaudo(pacote, opts);\n  if(!r) return { erro:true, mensagem:"Não foi possível montar o pacote de textos a partir da planilha." };\n  return { erro:false, mensagem:baseIAMensagemImporte(resumo, r), aplicados:r.aplicados, reavaliados:r.reavaliados, atualizados:r.atualizados };', '  opts = Object.assign({}, opts || {}, { origem:"planilha" });   // 15/12/2026: os textos guardam que vieram da planilha\n  const r = importarTextosLaudo(pacote, opts);\n  if(!r) return { erro:true, mensagem:"Não foi possível montar o pacote de textos a partir da planilha." };\n  const hrn = importarHrnDaPlanilha(abasHrn, opts);\n  return { erro:false, mensagem:baseIAMensagemImporte(resumo, r) + baseIAMensagemHrn(hrn), aplicados:r.aplicados, reavaliados:r.reavaliados, atualizados:r.atualizados,\n           hrn:hrn, relatorioHtml:(opts.simular ? "" : baseIARelatorioHtml(r, hrn)) };', 1), ('  const simular = !!(opts && opts.simular);\n  const reavaliar = !!getIAConfig().iaReavaliarAplicados;', '  const simular = !!(opts && opts.simular);\n  const origem = String((opts && opts.origem) || "");   // 15/12/2026: "planilha" quando vem da base para a IA\n  const reavaliar = !!getIAConfig().iaReavaliarAplicados;', 1), ('laudoMarcarImportacao(item, campo); }', 'laudoMarcarImportacao(item, campo); if(origem) laudoMarcarOrigem(item, campo, origem, texto); }', 2), ('/* A volta. So traduz e entrega — quem grava e importarTextosLaudo. */', '/* =========================================================================\n   PLANILHA DA IA FAZ A REVISAO POR AREA (15/12/2026)\n   Pedido do engenheiro: importar a planilha respondida sem precisar revisar\n   depois. A planilha passa a levar (leitura) o numero do item, o Nº de\n   pessoas, o texto que JA esta no app com a situacao dele e as fotos em\n   miniatura; e a trazer de volta (resposta) o nome da tarefa, FE, NP, Grau\n   do dano, Probabilidade, a origem do HRN e a pendencia.\n   Os textos continuam entrando por importarTextosLaudo (a mesma porta de\n   sempre, agora com a origem "planilha" gravada). Os valores do HRN e o nome\n   da tarefa entram por importarHrnDaPlanilha, com as protecoes proprias:\n   projeto arquivado nao e tocado, HRN "decidido por voce" nao e tocado,\n   valor fora da lista e recusado celula a celula, e o HRN e sempre calculado\n   pelo app (hrnDoItem) — a planilha nunca traz numero de HRN.\n   ========================================================================= */\nconst BASE_IA_TAREFAS_EXTRAS = ["Desembuchar", "Desembuchar rolos", "Desembuchar Shaker", "Circulação de pessoas", "Manutenção", "Retirada de amostra", "Troca de Híbrido", "Retirada de cinzas aquecidas", "Descarte das cinzas"];\nconst BASE_IA_ABA_LISTAS = "LISTAS";\nconst BASE_IA_RESP_POR_TAREFA = ["nomeTarefa", "fe", "np"];\nconst BASE_IA_RESP_HRN_RISCO = ["gpd", "po"];\nfunction baseIAListaNomesTarefa(){\n  const out = [];\n  TAREFAS.concat(BASE_IA_TAREFAS_EXTRAS).forEach(n=>{ if(out.indexOf(n) < 0) out.push(n); });\n  return out;\n}\nfunction baseIAListasValores(){\n  return {\n    tarefa: baseIAListaNomesTarefa(),\n    fe: FREQUENCIA_TAREFA.slice(),\n    np: NUM_PESSOAS.slice(),\n    gpd: HRN_GPD_TABELA.map(x=> ({ v:x.classificacao, d:x.desc })),\n    po:  HRN_PO_TABELA.map(x=> ({ v:x.classificacao, d:x.desc })),\n  };\n}\n/* Marca gravada quando o engenheiro muda o HRN a mao (Laudo ou formulario). */\nfunction baseIAHrnDecidido(x){ return !!(x && x.hrnDecididoEm); }\n/* O que o app estima sem nenhum dado: a mesma conta de hrnDoItem quando o\n   risco nao tem GPD/PO gravado. */\nfunction baseIAEstimadoTexto(risco){\n  if(!risco) return "";\n  const g = sugerirGPD(risco.nome === OUTRO ? risco.nomeOutro : risco.nome);\n  const p = sugerirPO(risco.medidaImplementada);\n  const rot = (tab, v)=> (tab.find(x=> x.valor === v) || {}).classificacao || "";\n  return "GPD: " + rot(HRN_GPD_TABELA, g) + " · PO: " + rot(HRN_PO_TABELA, p);\n}\n/* Texto que o engenheiro ja tem no app para o campo, com a situacao entre\n   colchetes. Sugestao de IA ainda sem decisao NAO sai (pedido explicito: as\n   sugestoes antigas nao vao para a planilha). */\nfunction baseIATextoNoApp(it, campo){\n  const g = laudoGet(it, campo);\n  const fin = String(g.fin || "").trim();\n  if(g.st === "ok" || g.st === "edit"){\n    const t = String(laudoTextoFinal(it, campo) || "").trim();\n    return t ? "[" + LAUDO_ST_ROTULO[g.st] + "] " + t : "";\n  }\n  if(g.st === "no"){\n    const t = String(laudoTextoOriginal(it, campo) || "").trim();\n    return t ? "[" + LAUDO_ST_ROTULO.no + "] " + t : "";\n  }\n  if(fin && (g.st === "pend" || !g.st)) return "[Seu texto editado (aguardando decisão)] " + fin;\n  return "";\n}\n/* Primeira linha de cada tarefa na aba: so nela valem Nome da tarefa, FE e NP. */\nfunction baseIAPrimeirasDaTarefa(linhas){\n  const iT = BASE_IA_COLUNAS.findIndex(c=> c.h === "ID_Tarefa");\n  const vistos = new Set();\n  return (linhas || []).map(row=>{\n    const t = row[iT];\n    if(!t || vistos.has(t)) return false;\n    vistos.add(t);\n    return true;\n  });\n}\n/* Celula de resposta que nao vale naquela linha sai cinza (estilo de leitura). */\nfunction baseIAEstiloResp(c, row, primeira){\n  if(!c.resp) return 0;\n  const iR = BASE_IA_COLUNAS.findIndex(x=> x.h === "ID_Risco");\n  if(BASE_IA_RESP_POR_TAREFA.indexOf(c.resp.campo) >= 0 && !primeira) return 3;\n  if(BASE_IA_RESP_HRN_RISCO.indexOf(c.resp.campo) >= 0 && !row[iR]) return 3;\n  return 0;\n}\nfunction baseIAFaixasSqref(letra, rows){\n  const out = [];\n  let i = 0;\n  while(i < rows.length){\n    let j = i;\n    while(j + 1 < rows.length && rows[j + 1] === rows[j] + 1) j++;\n    out.push(i === j ? letra + rows[i] : letra + rows[i] + ":" + letra + rows[j]);\n    i = j + 1;\n  }\n  return out.join(" ");\n}\n/* Listas suspensas das colunas de resposta. A lista de tarefas tem virgula\n   nos nomes e passa de 255 caracteres, entao todas apontam para a aba LISTAS. */\nfunction baseIAValidacoesXml(linhas, nomeAbaListas){\n  const L = baseIAListasValores();\n  const aba = "\\x27" + String(nomeAbaListas).split("\\x27").join("\\x27\\x27") + "\\x27!";\n  const faixa = (col, n)=> aba + "$" + col + "$2:$" + col + "$" + (n + 1);\n  const iR = BASE_IA_COLUNAS.findIndex(c=> c.h === "ID_Risco");\n  const prim = baseIAPrimeirasDaTarefa(linhas);\n  const rowsT = [], rowsR = [];\n  (linhas || []).forEach((row, ri)=>{ if(prim[ri]) rowsT.push(ri + 2); if(row[iR]) rowsR.push(ri + 2); });\n  const dv = [];\n  const add = (campo, rows, formula, aviso)=>{\n    const ci = BASE_IA_COLUNAS.findIndex(c=> c.resp && c.resp.campo === campo);\n    if(ci < 0 || !rows.length) return;\n    const msg = aviso ? "Nome fora da lista. Para outro nome, escreva Outro: seguido do nome."\n                      : "Escolha um valor da lista (aba LISTAS). Valor fora da lista é recusado na importação.";\n    dv.push(`<dataValidation type="list" errorStyle="${aviso ? "warning" : "stop"}" allowBlank="1" showInputMessage="1" showErrorMessage="1" errorTitle="Valor fora da lista" error="${escapeXml(msg)}" sqref="${baseIAFaixasSqref(colLetter(ci + 1), rows)}"><formula1>${escapeXml(formula)}</formula1></dataValidation>`);\n  };\n  add("nomeTarefa", rowsT, faixa("A", L.tarefa.length), true);\n  add("fe", rowsT, faixa("B", L.fe.length));\n  add("np", rowsT, faixa("C", L.np.length));\n  add("gpd", rowsR, faixa("D", L.gpd.length));\n  add("po", rowsR, faixa("F", L.po.length));\n  return dv.length ? `<dataValidations count="${dv.length}">${dv.join("")}</dataValidations>` : "";\n}\nfunction baseIAAbaListasXml(sst){\n  const L = baseIAListasValores();\n  const n = Math.max(L.tarefa.length, L.fe.length, L.np.length, L.gpd.length, L.po.length);\n  const cab = ["Nome da tarefa", "Frequência (FE)", "Nº de pessoas (NP)", "Grau do dano (GPD)", "O que o grau do dano significa", "Probabilidade (PO)", "O que a probabilidade significa"];\n  let dados = `<row r="1">` + cab.map((h, i)=> sst.cell(i + 1, 1, h, 1)).join("") + `</row>`;\n  for(let i = 0; i < n; i++){\n    const rn = i + 2;\n    let cel = "";\n    if(L.tarefa[i]) cel += sst.cell(1, rn, L.tarefa[i], 0);\n    if(L.fe[i])     cel += sst.cell(2, rn, L.fe[i], 0);\n    if(L.np[i])     cel += `<c r="C${rn}"><v>${Number(L.np[i])}</v></c>`;   // numero de verdade: a lista suspensa devolve numero\n    if(L.gpd[i])    cel += sst.cell(4, rn, L.gpd[i].v, 0) + sst.cell(5, rn, L.gpd[i].d, 0);\n    if(L.po[i])     cel += sst.cell(6, rn, L.po[i].v, 0) + sst.cell(7, rn, L.po[i].d, 0);\n    dados += `<row r="${rn}">${cel}</row>`;\n  }\n  const larg = [44, 20, 18, 32, 56, 22, 50];\n  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">\n<dimension ref="A1:G${n + 1}"/>\n<sheetViews><sheetView workbookViewId="0"/></sheetViews>\n<sheetFormatPr defaultRowHeight="15"/><cols>${larg.map((w, i)=> `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols>\n<sheetData>${dados}</sheetData>\n</worksheet>`;\n}\n/* ---------- fotos em miniatura ---------- */\nfunction baseIAFotosDoRisco(r){\n  return [r && r.foto].concat(r && Array.isArray(r.fotosOutras) ? r.fotosOutras : []).filter(v=> typeof v === "string" && !!v);\n}\n/* A referencia curta da camada de fotos e a identidade da imagem: duas linhas\n   com a mesma referencia usam a mesma imagem. Foto antiga gravada inline: tamanho + fim. */\nfunction baseIAChaveFoto(v){\n  if(!v) return "";\n  return ehFotoRefPersist(v) ? v : "d:" + v.length + ":" + v.slice(-48);\n}\nfunction baseIAMiniatura(dataUrl){\n  return new Promise(resolve=>{\n    const img = new Image();\n    img.onload = ()=>{\n      try{\n        const w0 = img.naturalWidth || 1, h0 = img.naturalHeight || 1;\n        const w = Math.min(420, w0), h = Math.max(1, Math.round(h0 * w / w0));\n        const c = document.createElement("canvas");\n        c.width = w; c.height = h;\n        const g = c.getContext("2d");\n        g.fillStyle = "#fff"; g.fillRect(0, 0, w, h);\n        g.drawImage(img, 0, 0, w, h);\n        resolve(c.toDataURL("image/jpeg", 0.55));\n      }catch(e){ resolve(null); }\n    };\n    img.onerror = ()=> resolve(null);\n    img.src = dataUrl;\n  });\n}\n/* Preenche as colunas de foto das linhas e devolve as miniaturas (fotos/...).\n   Carrega e libera as fotos uma area por vez, como as outras exportacoes. */\nasync function baseIAFotosDosGrupos(grupos){\n  const col = (h)=> BASE_IA_COLUNAS.findIndex(c=> c.h === h);\n  const iR = col("ID_Risco"), iM = col("ID_Maquina"), iF = col("Fotos do risco"), iE = col("Foto do equipamento"), iC = col("Foto compartilhada com");\n  const riscosNaPlanilha = new Set(), maqsNaPlanilha = new Set();\n  grupos.forEach(g=> g.linhas.forEach(row=>{ if(row[iR]) riscosNaPlanilha.add(row[iR]); if(row[iM]) maqsNaPlanilha.add(row[iM]); }));\n  const riscos = new Map(), maquinas = new Map();\n  grupos.forEach(g=> ((g.area && g.area.maquinas) || []).forEach(m=>{\n    if(maqsNaPlanilha.has(m.id)) maquinas.set(m.id, m);\n    (m.tarefas || []).forEach(t=> (t.riscos || []).forEach(r=>{ if(riscosNaPlanilha.has(r.id)) riscos.set(r.id, r); }));\n  }));\n  /* Lido ANTES de carregar as fotos, enquanto o valor ainda e a referencia. */\n  const refsRisco = new Map(), refMaq = new Map(), uso = new Map();\n  riscos.forEach(r=>{\n    const ks = baseIAFotosDoRisco(r).map(baseIAChaveFoto);\n    refsRisco.set(r.id, ks);\n    ks.forEach(k=>{ if(!uso.has(k)) uso.set(k, []); if(uso.get(k).indexOf(r.id) < 0) uso.get(k).push(r.id); });\n  });\n  maquinas.forEach(m=>{ if(m.fotoGeral) refMaq.set(m.id, baseIAChaveFoto(m.fotoGeral)); });\n  const files = [], feitos = new Set(), cache = new Map();\n  zerarFotosPerdidasExport();\n  const mini = async (v, chave)=>{\n    if(cache.has(chave)) return cache.get(chave);\n    const f = fotoExportavel(v);\n    const b = f ? await baseIAMiniatura(f) : null;\n    const bytes = b ? dataUrlToBytes(b) : null;\n    cache.set(chave, bytes);\n    return bytes;\n  };\n  for(const g of grupos){\n    const area = g.area;\n    if(!area) continue;\n    const linhasArea = [{ area:area }];\n    await garantirFotosDasLinhas(linhasArea);\n    await __comLiberacao(linhasArea, async ()=>{\n      for(const m of (area.maquinas || [])){\n        if(refMaq.has(m.id) && m.fotoGeral){\n          const nome = m.id + "_equip.jpg";\n          if(!feitos.has(nome)){\n            feitos.add(nome);\n            const b = await mini(m.fotoGeral, refMaq.get(m.id));\n            if(b) files.push({ name:"fotos/" + nome, data:b });\n          }\n        }\n        for(const t of (m.tarefas || [])) for(const r of (t.riscos || [])){\n          if(!riscos.has(r.id)) continue;\n          const fs = baseIAFotosDoRisco(r), ks = refsRisco.get(r.id) || [];\n          for(let i = 0; i < fs.length; i++){\n            const nome = r.id + "_" + (i + 1) + ".jpg";\n            if(feitos.has(nome)) continue;\n            feitos.add(nome);\n            const b = await mini(fs[i], ks[i] || nome);\n            if(b) files.push({ name:"fotos/" + nome, data:b });\n          }\n        }\n      }\n    });\n  }\n  const gerados = new Set(files.map(f=> f.name.slice(6)));\n  const lista = (nomes)=> nomes.map(n=> gerados.has(n) ? n : n + " (não disponível neste aparelho)").join(" | ");\n  grupos.forEach(g=> g.linhas.forEach(row=>{\n    const r = riscos.get(row[iR]), m = maquinas.get(row[iM]);\n    if(r){\n      const ks = refsRisco.get(r.id) || [];\n      row[iF] = ks.length ? lista(ks.map((_, i)=> r.id + "_" + (i + 1) + ".jpg")) : "sem foto";\n      const outros = [];\n      ks.forEach(k=> (uso.get(k) || []).forEach(id=>{ if(id !== r.id && outros.indexOf(id) < 0) outros.push(id); }));\n      row[iC] = outros.join(" | ");\n    }\n    if(m) row[iE] = refMaq.has(m.id) ? lista([m.id + "_equip.jpg"]) : "sem foto";\n  }));\n  return { files:files };\n}\n/* ---------- a volta: origem dos textos ---------- */\nfunction baseIAHashTexto(s){\n  let h = 5381;\n  const t = String(s == null ? "" : s);\n  for(let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0;\n  return (h >>> 0).toString(36);\n}\n/* Grava de onde veio a sugestao, junto com a marca do proprio texto: se a\n   sugestao for trocada depois (gerada de novo, outra importacao), a marca\n   deixa de valer sozinha, sem ninguem precisar apaga-la. */\nfunction laudoMarcarOrigem(item, campo, origem, texto){\n  const l = (campo === "escopo") ? getLaudoMaquina(item.maquina)\n          : (campo === "tarefa") ? getLaudoTarefa(item.tarefa)\n          : getLaudoRisco(item.risco);\n  if(!l) return;\n  l[campo + "Origem"] = origem;\n  l[campo + "OrigemEm"] = new Date().toISOString();\n  l[campo + "OrigemH"] = baseIAHashTexto(String(texto || "").trim());\n}\nfunction laudoOrigemPlanilha(item, campo){\n  const dono = (campo === "escopo") ? item.maquina : (campo === "tarefa") ? item.tarefa : item.risco;\n  const l = dono && dono.laudoIA;\n  if(!l || l[campo + "Origem"] !== "planilha") return null;\n  if(baseIAHashTexto(String(l[campo + "Sug"] || "").trim()) !== l[campo + "OrigemH"]) return null;\n  return { em: l[campo + "OrigemEm"] || "" };\n}\nfunction laudoOrigemPlanilhaHtml(item, campo, rid){\n  const o = laudoOrigemPlanilha(item, campo);\n  if(!o) return "";\n  const d = o.em ? new Date(o.em) : null;\n  const dia = (d && !isNaN(d.getTime())) ? d.toLocaleDateString("pt-BR") : "";\n  return `<div style="margin-top:8px;font-size:11.5px;color:var(--ink-dim)"><b>Sugestão veio da planilha da IA</b>${dia ? " em " + escapeHtml(dia) : ""} ${laudoAjudaBtn("origemPlanilha_" + campo, rid, "O que é Veio da planilha", "vertical-align:middle")}</div>${laudoAjudaCaixa("origemPlanilha_" + campo, rid, "origemPlanilha")}`;\n}\n/* ---------- pendencia e HRN na tela ---------- */\nfunction laudoPendPlanilhaNota(r){\n  const l = r && r.laudoIA;\n  if(!l || !l.pendPlanilha) return "";\n  const t = String(l.pendPlanilha);\n  return `<div class="laudo-pend-nota"><b>Pendência da planilha:</b> ${escapeHtml(t.length > 180 ? t.slice(0, 177) + "…" : t)}</div>`;\n}\nfunction laudoPendPlanilhaBox(item){\n  const l = item.risco.laudoIA;\n  if(!l || !l.pendPlanilha) return "";\n  const rid = item.risco.id;\n  return `<div class="card card-pad" style="background:#FFF3D6;border-color:#E9C46A">\n      <div style="display:flex;align-items:center;gap:6px;font-weight:800;font-size:13.5px;color:#8A5B00">${ic(\'warn\')} Pendência da planilha${laudoAjudaBtn("pendPlanilha", rid, "O que é a Pendência da planilha", "margin-left:auto")}</div>\n      <div style="font-size:13px;color:#5C3D00;margin-top:3px">${escapeHtml(l.pendPlanilha)}</div>\n      ${laudoAjudaCaixa("pendPlanilha", rid)}\n      <button class="btn btn-secondary btn-sm" style="margin-top:8px" onclick="App.laudoResolverPendPlanilha(\'${rid}\')">${ic(\'check\')} Marcar como resolvida</button>\n    </div>`;\n}\nfunction laudoHrnNotasHtml(item){\n  const r = item.risco, l = r.laudoIA || {};\n  const partes = [];\n  if(baseIAHrnDecidido(r)) partes.push("<b>Probabilidade e Grau do dano decididos por você</b> — a planilha da IA não altera.");\n  if(baseIAHrnDecidido(item.tarefa)) partes.push("<b>Frequência e Nº de pessoas da tarefa decididos por você</b> — a planilha da IA não altera.");\n  if(l.hrnOrigemPlanilha) partes.push("<b>Origem do HRN (planilha da IA):</b> " + escapeHtml(l.hrnOrigemPlanilha));\n  if(!partes.length) return "";\n  return `<div class="field-hint" style="margin-top:8px">${partes.join("<br>")} ${laudoAjudaBtn("hrnDecidido", r.id, "Sobre o HRN e a planilha", "vertical-align:middle")}</div>${laudoAjudaCaixa("hrnDecidido", r.id)}`;\n}\n/* Edicao a mao de FE/NP (tarefa) ou GPD/PO (risco) num item que ja existia:\n   a partir dai a planilha da IA nao mexe mais nesses valores. Item novo e o\n   levantamento de campo, nao decisao sobre o HRN. GPD preenchido sozinho\n   pela sugestao do montador (campo vazio antes) tambem nao conta. */\nfunction marcarHrnDecididoNaEdicao(tipo, lista, ent){\n  if(!ent || !Array.isArray(lista)) return;\n  const antes = lista.find(x=> x && x.id === ent.id);\n  if(!antes) return;\n  let mudou = false;\n  if(tipo === "tarefaS"){\n    mudou = valOuOutro(antes.frequencia, antes.frequenciaOutro) !== valOuOutro(ent.frequencia, ent.frequenciaOutro)\n         || valOuOutro(antes.numPessoas, antes.numPessoasOutro) !== valOuOutro(ent.numPessoas, ent.numPessoasOutro);\n  } else if(tipo === "riscoS"){\n    const gA = gpdCanonico(antes.gpd), gN = gpdCanonico(ent.gpd);\n    const gpdAuto = !gA && !!gN && gN === sugerirGPDPorSelecao(ent);\n    mudou = String(antes.po || "").trim() !== String(ent.po || "").trim() || (gA !== gN && !gpdAuto);\n  }\n  if(mudou) ent.hrnDecididoEm = new Date().toISOString();\n}\n/* ---------- a volta: HRN, nome da tarefa e pendencia ---------- */\nfunction baseIAValorLista(v, lista){\n  const n = baseIANormalizarCabecalho(v);\n  return n ? (lista.find(x=> baseIANormalizarCabecalho(x) === n) || "") : "";\n}\nfunction baseIAValorNomeTarefa(v){\n  const s = String(v || "").trim();\n  const m = /^outro\\s*:\\s*(.+)$/i.exec(s);\n  const nome = m ? m[1].trim() : s;\n  if(!nome) return null;\n  const t = baseIAValorLista(nome, TAREFAS);\n  if(t) return { rot:t, tarefa:t, outro:"" };\n  const e = baseIAValorLista(nome, BASE_IA_TAREFAS_EXTRAS);\n  if(e) return { rot:e, tarefa:OUTRO, outro:e };\n  return m ? { rot:nome, tarefa:OUTRO, outro:nome } : null;\n}\nfunction baseIAValorNP(v){\n  const n = Number(String(v || "").replace(",", ".").trim());\n  return (Number.isInteger(n) && n >= 1 && n <= 10) ? String(n) : "";\n}\nfunction baseIAValorGPD(v){\n  const c = gpdCanonico(baseIAValorLista(v, HRN_GPD_TABELA.map(x=> x.classificacao).concat(Object.keys(GPD_RENOMEADOS))));\n  return c || "";\n}\n/* Le as colunas de resposta do HRN de uma aba. Null quando a aba nao e nossa. */\nfunction baseIAHrnDaAba(linhas){\n  let cab = null;\n  for(const l of (linhas || [])){\n    for(const letra in l.cells){\n      const n = baseIANormalizarCabecalho(l.cells[letra]);\n      if(n === "id_risco" || n === "id_maquina"){ cab = l; break; }\n    }\n    if(cab) break;\n  }\n  if(!cab) return null;\n  const mapa = {};\n  for(const letra in cab.cells){\n    const n = baseIANormalizarCabecalho(cab.cells[letra]);\n    if(n && mapa[n] === undefined) mapa[n] = letra;\n  }\n  const col = (h)=> mapa[baseIANormalizarCabecalho(h)] || null;\n  const porCampo = (campo)=>{ const c = BASE_IA_COLUNAS.find(x=> x.resp && x.resp.campo === campo); return c ? col(c.h) : null; };\n  const C = { risco:col("ID_Risco"), tarefa:col("ID_Tarefa"), maquina:col("ID_Maquina"), num:col("Nº no app (E.T.R)"),\n              nomeTarefa:porCampo("nomeTarefa"), fe:porCampo("fe"), np:porCampo("np"), gpd:porCampo("gpd"), po:porCampo("po"),\n              origem:porCampo("origemHrn"), pend:porCampo("pendencia") };\n  const respLetras = BASE_IA_COLUNAS.filter(c=> c.resp).map(c=> col(c.h)).filter(Boolean);\n  const out = { linhas:[] };\n  const primT = new Set();\n  (linhas || []).forEach(l=>{\n    if(l.n <= cab.n) return;\n    const get = (letra)=> letra ? String(l.cells[letra] || "").trim() : "";\n    const ids = { risco:get(C.risco), tarefa:get(C.tarefa), maquina:get(C.maquina) };\n    if(!ids.risco && !ids.tarefa && !ids.maquina) return;\n    const primeira = !!ids.tarefa && !primT.has(ids.tarefa);\n    if(ids.tarefa) primT.add(ids.tarefa);\n    out.linhas.push({ n:l.n, ids:ids, num:get(C.num), primeira:primeira,\n      nomeTarefa:get(C.nomeTarefa), fe:get(C.fe), np:get(C.np), gpd:get(C.gpd), po:get(C.po),\n      origem:get(C.origem), pend:get(C.pend), respondeu: respLetras.some(x=> !!get(x)) });\n  });\n  return out;\n}\n/* Grava nome da tarefa, FE, NP, GPD e PO, a origem do HRN e a pendencia.\n   Em simulacao nao faz nada (a pergunta de antes da importacao e so sobre\n   textos ja aplicados). */\nfunction importarHrnDaPlanilha(abas, opts){\n  const res = { riscos:[], tarefas:[], nomes:[], recusadas:[], ignoradas:0, decididos:0, pendencias:0, pendSemRisco:[], naoAchados:0, arquivados:0, gravou:false };\n  if(opts && opts.simular) return res;\n  const tarefasIdx = new Map(), riscosIdx = new Map();\n  (STATE.projetosSimples || []).forEach(proj=> (proj.areas || []).forEach(area=> (area.maquinas || []).forEach(maquina=> (maquina.tarefas || []).forEach(tarefa=>{\n    tarefasIdx.set(tarefa.id, { proj:proj, area:area, maquina:maquina, tarefa:tarefa });\n    (tarefa.riscos || []).forEach(risco=> riscosIdx.set(risco.id, { proj:proj, area:area, maquina:maquina, tarefa:tarefa, risco:risco }));\n  }))));\n  const antes = new Map();   // riscoId -> { hrn, motivos[] }\n  const guarda = (it, motivo)=>{\n    if(!antes.has(it.risco.id)) antes.set(it.risco.id, { it:it, hrn:hrnDoItem({ tarefa:it.tarefa, risco:it.risco }).hrn, motivos:[] });\n    if(motivo) antes.get(it.risco.id).motivos.push(motivo);\n  };\n  const recusa = (L, coluna, valor)=> res.recusadas.push({ linha:L.n, num:L.num, coluna:coluna, valor:valor });\n  const agora = new Date().toISOString();\n  (abas || []).forEach(a=>{\n    if(!a) return;\n    a.linhas.forEach(L=>{\n      /* tarefa: so a primeira linha dela */\n      const temTarefa = !!(L.nomeTarefa || L.fe || L.np);\n      const ti = L.ids.tarefa ? tarefasIdx.get(L.ids.tarefa) : null;\n      if(temTarefa && !L.primeira){ res.ignoradas++; }\n      else if(temTarefa && !ti){ res.naoAchados++; }\n      else if(temTarefa && projetoArquivado(ti.proj.id)){ res.arquivados++; }\n      else if(temTarefa){\n        const t = ti.tarefa, numT = numeroDaTarefa(ti);\n        let tocou = false;\n        if(L.nomeTarefa){\n          const nv = baseIAValorNomeTarefa(L.nomeTarefa);\n          if(!nv) recusa(L, "Nome da tarefa", L.nomeTarefa);\n          else{\n            const atual = valOuOutro(t.tarefa, t.tarefaOutro);\n            if(baseIANormalizarCabecalho(atual) !== baseIANormalizarCabecalho(nv.rot)){\n              res.nomes.push({ num:numT, de:atual, para:nv.rot });\n              t.tarefa = nv.tarefa; t.tarefaOutro = nv.outro; tocou = true;\n            }\n          }\n        }\n        if(L.fe || L.np){\n          if(baseIAHrnDecidido(t)) res.decididos++;\n          else{\n            const mud = [];\n            const riscosDaTarefa = (t.riscos || []).map(r=> riscosIdx.get(r.id)).filter(Boolean);\n            if(L.fe){\n              const fe = baseIAValorLista(L.fe, FREQUENCIA_TAREFA);\n              const atual = valOuOutro(t.frequencia, t.frequenciaOutro);\n              if(!fe) recusa(L, "Frequência (FE)", L.fe);\n              else if(fe !== atual){ riscosDaTarefa.forEach(it=> guarda(it, "FE")); mud.push("FE " + (atual || "vazio") + " → " + fe); t.frequencia = fe; t.frequenciaOutro = ""; }\n            }\n            if(L.np){\n              const np = baseIAValorNP(L.np);\n              const atual = valOuOutro(t.numPessoas, t.numPessoasOutro);\n              if(!np) recusa(L, "Nº de pessoas (NP)", L.np);\n              else if(np !== String(atual).trim()){ riscosDaTarefa.forEach(it=> guarda(it, "NP")); mud.push("NP " + (atual || "vazio") + " → " + np); t.numPessoas = np; t.numPessoasOutro = ""; }\n            }\n            if(mud.length){ res.tarefas.push({ num:numT, nome:valOuOutro(t.tarefa, t.tarefaOutro), mud:mud }); tocou = true; }\n          }\n        }\n        if(tocou){ t.atualizadoEm = agoraSync(); res.gravou = true; }\n      }\n      /* risco: GPD, PO, origem e pendencia */\n      if(!L.ids.risco){\n        if(L.pend) res.pendSemRisco.push({ linha:L.n, num:L.num, texto:L.pend });\n        return;\n      }\n      const ri = riscosIdx.get(L.ids.risco);\n      if(!ri){ if(L.gpd || L.po || L.pend) res.naoAchados++; return; }\n      if(projetoArquivado(ri.proj.id)){ if(L.gpd || L.po || L.pend) res.arquivados++; return; }\n      const r = ri.risco;\n      let tocouR = false;\n      if(L.gpd || L.po){\n        if(baseIAHrnDecidido(r)) res.decididos++;\n        else{\n          if(L.gpd){\n            const g = baseIAValorGPD(L.gpd);\n            if(!g) recusa(L, "Grau do dano (GPD)", L.gpd);\n            else if(g !== gpdCanonico(r.gpd)){ guarda(ri, "GPD " + (gpdCanonico(r.gpd) || "estimado") + " → " + g); r.gpd = g; tocouR = true; }\n          }\n          if(L.po){\n            const p = baseIAValorLista(L.po, HRN_PO_TABELA.map(x=> x.classificacao));\n            if(!p) recusa(L, "Probabilidade (PO)", L.po);\n            else if(p !== String(r.po || "").trim()){ guarda(ri, "PO " + (r.po || "estimado") + " → " + p); r.po = p; tocouR = true; }\n          }\n        }\n      }\n      if(L.respondeu){\n        const lr = getLaudoRisco(r);\n        if(L.pend !== String(lr.pendPlanilha || "")){ lr.pendPlanilha = L.pend; lr.pendPlanilhaEm = L.pend ? agora : ""; tocouR = true; }\n        if(L.origem && L.origem !== lr.hrnOrigemPlanilha){ lr.hrnOrigemPlanilha = L.origem; tocouR = true; }\n      }\n      if(L.pend) res.pendencias++;\n      if(tocouR){ r.atualizadoEm = agoraSync(); res.gravou = true; }\n    });\n  });\n  antes.forEach(a=>{\n    const depois = hrnDoItem({ tarefa:a.it.tarefa, risco:a.it.risco }).hrn;\n    res.riscos.push({ num:numeroDoRisco(a.it), nome:nomeRiscoNaTela(a.it.risco), de:a.hrn, para:depois, motivos:a.motivos });\n  });\n  if(res.gravou) marcarAlterado();\n  return res;\n}\nfunction baseIAMensagemHrn(h){\n  if(!h) return "";\n  const p = [];\n  if(h.riscos.length)       p.push(h.riscos.length + " risco(s) com HRN recalculado");\n  if(h.tarefas.length)      p.push(h.tarefas.length + " tarefa(s) com FE ou NP novos");\n  if(h.nomes.length)        p.push(h.nomes.length + " nome(s) de tarefa trocado(s)");\n  if(h.recusadas.length)    p.push(h.recusadas.length + " célula(s) recusada(s) por valor fora da lista");\n  if(h.ignoradas)           p.push(h.ignoradas + " linha(s) com nome, FE ou NP fora da primeira linha da tarefa (ignorados)");\n  if(h.decididos)           p.push(h.decididos + " valor(es) de HRN decididos por você mantidos");\n  if(h.pendencias)          p.push(h.pendencias + " pendência(s) anotada(s) nos cartões");\n  if(h.pendSemRisco.length) p.push(h.pendSemRisco.length + " pendência(s) em linha sem risco (no relatório)");\n  return p.length ? " HRN e tarefas: " + p.join("; ") + "." : "";\n}\nconst BASE_IA_ROT_CAMPO = { escopo:"Escopo", tarefa:"Descrição da tarefa", nome:"Nome do risco", risco:"Descrição do risco", existente:"Mitigação existente", solucao:"Solução" };\nfunction baseIARelatorioHtml(r, h){\n  const li = (t)=> `<li>${t}</li>`;\n  const sec = (tit, itens)=> itens.length ? `<div style="margin-top:8px"><b>${escapeHtml(tit)}</b><ul style="margin:4px 0 0 18px;padding:0">${itens.join("")}</ul></div>` : "";\n  const n = (x)=> x ? escapeHtml(x) + " " : "";\n  const textos = Object.keys((r && r.porCampo) || {}).map(c=> li(escapeHtml((BASE_IA_ROT_CAMPO[c] || c) + ": " + r.porCampo[c])));\n  const hrn = (h ? h.riscos : []).map(x=> li(n(x.num) + escapeHtml(x.nome || "") + " — HRN " + escapeHtml(hrnNumeroBR(x.de)) + " → " + escapeHtml(hrnNumeroBR(x.para)) + (x.motivos.length ? " (" + escapeHtml(x.motivos.join("; ")) + ")" : "")));\n  const tar = (h ? h.tarefas : []).map(x=> li(n(x.num) + escapeHtml(x.nome || "") + " — " + escapeHtml(x.mud.join("; "))));\n  const nomes = (h ? h.nomes : []).map(x=> li(n(x.num) + escapeHtml((x.de || "vazio") + " → " + x.para)));\n  const rec = (h ? h.recusadas : []).map(x=> li("Linha " + x.linha + (x.num ? " (" + escapeHtml(x.num) + ")" : "") + ", " + escapeHtml(x.coluna) + ": “" + escapeHtml(x.valor) + "”"));\n  const pend = (h ? h.pendSemRisco : []).map(x=> li("Linha " + x.linha + (x.num ? " (" + escapeHtml(x.num) + ")" : "") + ": " + escapeHtml(x.texto)));\n  const corpo = sec("Textos importados, por campo", textos) + sec("Mudanças de HRN (risco: antes → depois)", hrn)\n    + sec("Tarefas com Frequência ou Nº de pessoas novos", tar) + sec("Nomes de tarefa trocados", nomes)\n    + sec("Células recusadas (valor fora da lista)", rec) + sec("Pendências em linha sem risco", pend)\n    + ((h && h.ignoradas) ? `<div style="margin-top:8px">${h.ignoradas} linha(s) traziam nome da tarefa, FE ou NP fora da primeira linha da tarefa: ignorados, como manda a planilha.</div>` : "");\n  return corpo ? `<details class="ia-explica" style="margin-top:8px" open><summary style="cursor:pointer;font-weight:700">Relatório da importação</summary>${corpo}</details>` : "";\n}\n/* A volta. So traduz e entrega — quem grava e importarTextosLaudo. */', 1), ('async function importarPlanilhaIADeVerdade(file){\n  try{\n    const r = await importarPlanilhaRespostasIA(file);', 'async function importarPlanilhaIADeVerdade(file){\n  try{\n    /* 15/12/2026: a planilha agora tambem grava HRN e nome da tarefa — antes\n       dela, um ponto de restauracao (falha aqui nao impede a importacao). */\n    try{ await salvarPontoDeRestauracao("Antes de importar a planilha da IA"); }catch(e){}\n    const r = await importarPlanilhaRespostasIA(file);', 1), ('      const trouxeAlgo = r.aplicados > 0 || r.reavaliados > 0 || r.atualizados > 0;\n      toast(trouxeAlgo ? "Textos importados — revise na aba Revisão" : "Nada a importar: os campos já têm texto ou decisão");\n      if(trouxeAlgo) await dbSet(STATE);', '      const trouxeAlgo = r.aplicados > 0 || r.reavaliados > 0 || r.atualizados > 0;\n      const trouxeHrn = !!(r.hrn && r.hrn.gravou);\n      toast((trouxeAlgo || trouxeHrn) ? "Planilha importada — veja o relatório na aba IA" : "Nada a importar: os campos já têm texto ou decisão");\n      if(trouxeAlgo || trouxeHrn) await dbSet(STATE);', 1), ('<input type="file" id="filePlanilhaIA" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden>', '<input type="file" id="filePlanilhaIA" accept=".xlsx,.zip,application/zip,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden>', 1), ('      <button class="btn btn-primary" onclick="App.exportarBaseIA()">${ic(\'download\')} Exportar base para a IA (.xlsx)</button>', '      <button class="btn btn-primary" onclick="App.exportarBaseIA()">${ic(\'download\')} Exportar base para a IA (.zip com fotos)</button>', 1), ("${ic('upload')} Importar planilha respondida (.xlsx)</button>", "${ic('upload')} Importar planilha respondida (.xlsx ou .zip)</button>", 1), ("    ${statusImp(__ultimoImportePlanilhaIA)}\n    ${como('textos')}", '    ${statusImp(__ultimoImportePlanilhaIA)}${(__ultimoImportePlanilhaIA && __ultimoImportePlanilhaIA.relatorioHtml) || ""}\n    ${como(\'textos\')}', 1), ('      <p>Peça para a IA responder <b>por família de equipamento</b>', '      <p><b>HRN e tarefa pela planilha.</b> A planilha também traz respostas de Nome da tarefa, Frequência, Nº de pessoas, Grau do dano e Probabilidade, com lista de valores (aba LISTAS). Na volta, o app aplica esses valores direto — nome, Frequência e Nº de pessoas só da primeira linha de cada tarefa —, recalcula o HRN e mostra no relatório o que mudou. Valor fora da lista é recusado e listado. HRN que você mudou à mão (“decidido por você”) não é alterado. A Pendência da IA vira uma nota no cartão da Revisão. Antes de importar, o app salva um ponto de restauração.</p>\n      <p>A exportação sai num .zip: a planilha e a pasta <i>fotos</i>, com miniaturas nomeadas pelo ID da linha. A planilha também mostra o texto que já está no app de cada campo (colunas “No app”), com a situação dele.</p>\n      <p>Peça para a IA responder <b>por família de equipamento</b>', 1), ('            ${riscoForaDoLaudo(it.risco)? `<span class="laudo-fora-tag">Fora do laudo</span>` : ""}\n          </div>', '            ${riscoForaDoLaudo(it.risco)? `<span class="laudo-fora-tag">Fora do laudo</span>` : ""}\n          </div>\n          ${laudoPendPlanilhaNota(it.risco)}', 1), ('  ${lm.duvEquip? `<div class="card card-pad" style="background:#FFF3D6;border-color:#E9C46A">', '  ${laudoPendPlanilhaBox(item)}\n  ${lm.duvEquip? `<div class="card card-pad" style="background:#FFF3D6;border-color:#E9C46A">', 1), ('    ${campo==="solucao" ? laudoBlocoMedidaHtml(item) : ""}', '    ${laudoOrigemPlanilhaHtml(item, campo, rid)}\n    ${campo==="solucao" ? laudoBlocoMedidaHtml(item) : ""}', 1), ('    <div style="font-size:12px;color:var(--ink-dim);margin-top:8px">${escapeHtml(acaoHRN(h.nivel))}</div>', '    ${laudoHrnNotasHtml(item)}\n    <div style="font-size:12px;color:var(--ink-dim);margin-top:8px">${escapeHtml(acaoHRN(h.nivel))}</div>', 1), ('`,\n  };\n  return A[tipo] || "";\n}', '`,\n    origemPlanilha: `<div class="rep-ajuda-tit">Veio da planilha da IA</div>\n      <p>A sugestão deste campo entrou pela planilha “base para a IA” (aba IA → Importar planilha respondida), na data indicada. Ela continua aguardando sua decisão até você aplicar, editar ou recusar.</p>\n      <p>Se a sugestão for trocada depois (gerada de novo ou importada de outro jeito), esta marca some sozinha.</p>\n      ${ex("Ex.: “Sugestão veio da planilha da IA em 15/12/2026” — é o texto que a IA escreveu na planilha importada nesse dia.")}`,\n    pendPlanilha: `<div class="rep-ajuda-tit">Pendência da planilha</div>\n      <p>O que a IA não conseguiu decidir ao preencher a planilha: dado de campo contraditório, foto que contradiz o campo ou citação de norma que não se confirmou. A importação não para por causa dela.</p>\n      <p>Confira o ponto indicado, ajuste o texto ou o cadastro se precisar e toque em <b>Marcar como resolvida</b>. Importar de novo a mesma linha também troca ou limpa a pendência.</p>\n      ${ex("Ex.: “A foto mostra proteção fixa, mas o campo diz que não há proteção” — confira a foto e corrija a Mitigação existente.")}`,\n    hrnDecidido: `<div class="rep-ajuda-tit">HRN e planilha da IA</div>\n      <p><b>Decidido por você</b> — você mudou a Probabilidade ou o Grau do dano aqui, ou a Frequência ou o Nº de pessoas na tarefa. A partir daí a planilha da IA não altera esses valores, só os lê.</p>\n      <p><b>Origem do HRN</b> — a frase que a IA escreveu na planilha dizendo de onde veio cada valor.</p>\n      ${ex("Ex.: “GPD pela fratura de dedos descrita em campo; PO pela abertura no corredor” — confira se combina com a descrição do risco.")}`,\n  };\n  return A[tipo] || "";\n}', 1), ('    item.risco[chave] = valor || "";\n    item.risco.atualizadoEm = agoraSync();\n    marcarAlterado(); render();\n    toast(valor? "HRN atualizado" : "Voltou para a estimativa automática");\n  },', '    item.risco[chave] = valor || "";\n    /* 15/12/2026: decisao do engenheiro — a planilha da IA nao altera mais.\n       Voltar as duas para a estimativa tira a marca. */\n    item.risco.hrnDecididoEm = valor ? new Date().toISOString() : ((item.risco.po || item.risco.gpd) ? (item.risco.hrnDecididoEm || "") : "");\n    item.risco.atualizadoEm = agoraSync();\n    marcarAlterado(); render();\n    toast(valor? "HRN atualizado" : "Voltou para a estimativa automática");\n  },\n  laudoResolverPendPlanilha(rid){\n    const item = laudoItemPorId(rid); if(!item) return;\n    const l = getLaudoRisco(item.risco);\n    l.pendPlanilha = ""; l.pendPlanilhaEm = "";\n    item.risco.atualizadoEm = agoraSync();\n    marcarAlterado(); render();\n    toast("Pendência marcada como resolvida");\n  },', 1), ('    const semMudanca = listaAlvo && conteudoIgualAoSalvo(listaAlvo, ent);\n    if(!semMudanca) ent.atualizadoEm = agoraSync();', '    const semMudanca = listaAlvo && conteudoIgualAoSalvo(listaAlvo, ent);\n    if(!semMudanca) marcarHrnDecididoNaEdicao(tipo, listaAlvo, ent);   // 15/12/2026: FE/NP/GPD/PO mudados a mao\n    if(!semMudanca) ent.atualizadoEm = agoraSync();', 1), ('.laudo-outra-tag{display:inline-block;margin-top:8px;font-size:10.5px;font-weight:800;color:#fff;background:#C62828;border-radius:999px;padding:2px 9px;letter-spacing:.02em;}\n', '.laudo-outra-tag{display:inline-block;margin-top:8px;font-size:10.5px;font-weight:800;color:#fff;background:#C62828;border-radius:999px;padding:2px 9px;letter-spacing:.02em;}\n.laudo-pend-nota{margin-top:8px;font-size:12px;line-height:1.35;color:#5C3D00;background:#FFF3D6;border:1px solid #E9C46A;border-radius:8px;padding:6px 9px;text-align:left;}\n', 1)]
_rev251 = novo
_ok251 = True
for _old, _new, _cnt in reversed(_PARES251):
    if _rev251.count(_new) != _cnt:
        _ok251 = False
        break
    _rev251 = _rev251.replace(_new, _old)
_rev251 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev251, count=1)
chk("so mudaram os trechos desta entrega (resto byte a byte)", (_ok251 and _rev251 == orig) or ("function importarHrnDaPlanilha(" in orig))
chk("biblioteca de medidas e tabela de citacoes intocadas",
    novo[novo.index("const BIBLIOTECA_MEDIDAS = ["):novo.index("function medidaPorChave")] == orig[orig.index("const BIBLIOTECA_MEDIDAS = ["):orig.index("function medidaPorChave")]
    and _so_funcao(novo, "baseIATabelaMedidasTexto") == _so_funcao(orig, "baseIATabelaMedidasTexto"))
chk("sincronizacao, backup, leitura de volta dos textos e gravacao do laudo nao mudaram",
    all((f in _ENTREGA_2312 or _so_funcao(novo, f) == _so_funcao(orig, f)) for f in ["sincronizarIncrementalOneDrive", "sincronizarDownloadOneDrive", "__exportarBackupInterno",
        "baseIARespostasDaAba", "baseIAPacoteDasAbas", "laudoSet", "hrnDoItem", "laudoTextoFinal", "numeracaoDoProjeto"]))
_hr251 = _so_funcao(novo, "importarHrnDaPlanilha")
chk("a volta do HRN nao toca texto do laudo, respeita simulacao, arquivado e decisao do engenheiro",
    "laudoSet(" not in _hr251 and "Fin" not in _hr251 and "if(opts && opts.simular) return res;" in _hr251
    and "projetoArquivado(ti.proj.id)" in _hr251 and "projetoArquivado(ri.proj.id)" in _hr251
    and "if(baseIAHrnDecidido(t)) res.decididos++;" in _hr251 and "if(baseIAHrnDecidido(r)){" in _hr251
    and all(x not in _hr251[_hr251.index("if(baseIAHrnDecidido(r)){"):_hr251.index("}else{", _hr251.index("if(baseIAHrnDecidido(r)){"))] for x in ["r.gpd =", "r.po =", "gpdGravar("])   # 30/12/2026: decidido so ganha sugestao
    and "if(temTarefa && !L.primeira){ res.ignoradas++; }" in _hr251 and "hrnDoItem(" in _hr251)
chk("importarTextosLaudo so ganhou a marca de origem",
    _so_funcao(novo, "importarTextosLaudo").count("if(origem) laudoMarcarOrigem(item, campo, origem, texto);") == 2
    and _so_funcao(novo, "importarTextosLaudo").replace(" if(origem) laudoMarcarOrigem(item, campo, origem, texto);", "").replace('\n  const origem = String((opts && opts.origem) || "");   // 15/12/2026: "planilha" quando vem da base para a IA', "") == _so_funcao(orig, "importarTextosLaudo").replace(" if(origem) laudoMarcarOrigem(item, campo, origem, texto);", "").replace('\n  const origem = String((opts && opts.origem) || "");   // 15/12/2026: "planilha" quando vem da base para a IA', ""))
_pr251 = novo[novo.index("const BASE_IA_PROMPT = ["):novo.index("const BASE_IA_ABA_INSTRUCOES")]
chk("instrucoes: No app, coerencia com o risco de campo, fotos, textos padrao, conflitos, HRN, pendencia e conferencia final",
    all(x in _pr251 for x in ["AS FONTES", "COERÊNCIA COM O RISCO DE CAMPO", '"FOTOS",', "TEXTOS PADRÃO DO ENGENHEIRO", "CONFLITOS — VOCÊ DECIDE, SEM PERGUNTAR",
        "RESPOSTA - Nome da tarefa", "RESPOSTA - Frequência (FE) e Nº de pessoas (NP)", "RESPOSTA - Grau do dano (GPD) e Probabilidade (PO)",
        "RESPOSTA - Origem do HRN", "RESPOSTA - Pendência", "12. CONFERÊNCIA FINAL POR LINHA", "8º Conferência final da linha"])
    and "ignore-os por completo" not in _pr251 and "Ela manda no TIPO da medida" not in _pr251
    and "baseIAListasRespostaTexto()" in _so_funcao(novo, "basePlanilhaPromptExportado"))
chk("exporta .zip com fotos, listas suspensas e aba LISTAS; importa .xlsx ou .zip",
    "await baseIAFotosDosGrupos(grupos);" in _so_funcao(novo, "exportarBaseIAXlsx")
    and "baseIAValidacoesXml(g.linhas, nomeListas)" in _so_funcao(novo, "gerarBytesBaseIAXlsx")
    and "sheetsXml.push(baseIAAbaListasXml(sst));" in _so_funcao(novo, "gerarBytesBaseIAXlsx")
    and "zip.file(/\\.xlsx$/i)[0]" in _so_funcao(novo, "importarPlanilhaRespostasIA")
    and 'accept=".xlsx,.zip,' in novo
    and 'salvarPontoDeRestauracao("Antes de importar a planilha da IA")' in _so_funcao(novo, "importarPlanilhaIADeVerdade"))
chk("marca de HRN decidido: Laudo e formulario; i de ajuda nas tres marcas novas",
    "item.risco.hrnDecididoEm = valor ?" in novo and "marcarHrnDecididoNaEdicao(tipo, listaAlvo, ent);" in novo
    and all(("laudoAjudaBtn(\"" + k) in novo for k in ["origemPlanilha_", "pendPlanilha", "hrnDecidido"])
    and all((k + ": `<div class=\"rep-ajuda-tit\">") in novo for k in ["origemPlanilha", "pendPlanilha", "hrnDecidido"]))

print("\n=== 252. APLICAR RESPOSTA DA REVISAO DO LAUDO (16/12/2026) ===")
_PARES252 = [('\n.ia-explica{', '\n.rev-topo{background:var(--bg);border-radius:10px;padding:8px 10px;margin:10px 0 8px;font-size:12.5px;}\n.rev-aviso{border-radius:10px;padding:8px 10px;margin:8px 0;font-size:12.5px;}\n.rev-aviso-erro{background:#FDECEA;color:#8a1c12;}\n.rev-aviso-ok{background:#E8F5E9;color:#1b5e20;}\n.rev-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;}\n.rev-chip{border:1.5px solid var(--line-strong);background:var(--surface);border-radius:99px;padding:3px 10px;font-size:12px;cursor:pointer;}\n.rev-chip.on{border-color:var(--accent, #1565c0);background:#E3F2FD;}\n.rev-lista{max-height:60vh;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:4px 8px;}\n.rev-grupo{font-weight:700;font-size:12px;color:var(--ink-dim);margin:10px 0 4px;}\n.rev-item{display:flex;gap:8px;align-items:flex-start;padding:6px 0;border-top:1px solid var(--line);font-size:12.5px;}\n.rev-item input{margin-top:3px;flex-shrink:0;}\n.rev-semcaixa{display:inline-block;width:13px;flex-shrink:0;}\n.rev-cab{line-height:1.35;}\n.rev-tipo{font-size:11px;color:var(--ink-dim);}\n.rev-st{font-size:11px;font-weight:700;border-radius:6px;padding:0 6px;margin-left:4px;background:#ECEFF1;}\n.rev-aplicar .rev-st{background:#E3F2FD;color:#0d47a1;}\n.rev-igual .rev-st{background:#E8F5E9;color:#1b5e20;}\n.rev-conflito .rev-st{background:#FFF3E0;color:#a84300;}\n.rev-erro .rev-st{background:#FDECEA;color:#8a1c12;}\n.rev-feito .rev-st{background:#2e7d32;color:#fff;}\n.rev-feito .rev-motivo{color:#1b5e20;}\n.rev-motivo{font-size:12px;color:#a84300;margin-top:2px;}\n.rev-erro .rev-motivo{color:#8a1c12;}\n.rev-motivo-aviso{color:var(--ink-dim);}\n.rev-hf{margin-top:3px;white-space:pre-wrap;word-break:break-word;}\n.rev-rot{display:inline-block;min-width:42px;font-size:11px;font-weight:700;color:var(--ink-dim);}\n.rev-txt{font-size:12px;margin-top:3px;white-space:pre-wrap;word-break:break-word;}\n.rev-det{margin-top:8px;font-size:12.5px;}\nins.rev-entra{background:#FFF59D;text-decoration:none;}\ndel.rev-sai{color:#c62828;text-decoration:line-through;}\n.ia-explica{', 1), ('\n/* ---------- a volta: HRN, nome da tarefa e pendencia ---------- */', '\n/* =========================================================================\n   RESPOSTA DA REVISÃO DO LAUDO (16/12/2026)\n   O relatório HTML de revisão (Roteiro V13/V14) gera, no botão "Copiar minha\n   resposta", um texto com o que o engenheiro aprovou. Antes, um agente no\n   navegador aplicava esse texto cartão a cartão. Agora o app lê o texto,\n   mostra uma prévia item a item e grava só o que for marcado.\n   Três etapas, separadas de propósito:\n     1. revRespostaLer      — só traduz o texto (nada do banco);\n     2. revRespostaPlanejar — resolve TODOS os números E.T.R para os objetos\n                              do projeto aberto e confere cada item (já\n                              estava assim / conflito / erro / aplicar);\n     3. revRespostaAplicar  — grava os marcados, pelas mesmas funções dos\n                              botões da Revisão, e confere relendo o banco.\n   Textos: laudoSet com o mesmo patch do botão correspondente ("Aplicar" de\n   uma opção = {fin, st:"ok"}; "Aplicar meu texto" = {fin, st:"edit", ed}).\n   A revisão de português da IA que o botão "Aplicar" dispara NÃO roda aqui:\n   o texto já foi aprovado palavra por palavra no relatório.\n   HRN e nome da tarefa: os mesmos efeitos do "Salvar" de "Visualizar /\n   editar o risco" e "Editar a tarefa" (marca de HRN decidido, carimbo de\n   sincronização, registro de uso do nome da tarefa).\n   ========================================================================= */\nconst REV_CAMPOS_NIVEL = { escopo:"E", tarefa:"T", nome:"R", risco:"R", existente:"R", solucao:"R" };\nconst REV_HRN_NIVEL = { gpd:"R", po:"R", fe:"T", np:"T" };\nconst REV_TIPOS_BANCO = ["planilha", "ia", "campo", "editado", "aplicado"];\nconst REV_TIPOS_PRONTO = ["corrigido", "melhorado", "livre", "portugues", "correcao", "troca", "biblioteca", "propagado"];\nconst REV_SECOES = [\n  { nome:"cab_aprov",  t:"GRUPOS APROVADOS", cab:true },\n  { nome:"cab_recus",  t:"GRUPOS RECUSADOS", cab:true },\n  { nome:"cab_excl",   t:"RISCOS EXCLUIDOS DE GRUPOS APROVADOS", cab:true },\n  { nome:"cab_incl",   t:"RISCOS INCLUIDOS DE GRUPOS RECUSADOS", cab:true },\n  { nome:"cab_aplic",  t:"RISCOS A APLICAR", cab:true },\n  { nome:"textos",     t:"TEXTOS" },\n  { nome:"mudancas",   t:"MUDANCAS EM TEXTOS JA APLICADOS" },\n  { nome:"hrn",        t:"CORRECOES DE HRN" },\n  { nome:"hrn",        t:"HRN" },\n  { nome:"nomes",      t:"NOMES DE TAREFA" },\n  { nome:"separacoes", t:"SEPARACOES DE RISCO" },\n  { nome:"biblioteca", t:"MONTADOS PELA BIBLIOTECA" },\n  { nome:"propagacoes",t:"PROPAGACOES" },\n  { nome:"botao",      t:"TEXTOS APROVADOS COM O BOTAO" },\n];\nfunction revNormTitulo(s){\n  return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase()\n    .replace(/\\([^)]*\\)/g, " ").replace(/\\s+/g, " ").trim();\n}\n/* Compara textos ignorando espaços e a pontuação do fim. */\nfunction revNormTexto(s){\n  return String(s || "").replace(/\\s+/g, " ").trim().replace(/[\\s.;:,!]+$/, "");\n}\n/* Valor de lista (HRN, nome da tarefa): sem diferença de caixa, espaços ou acento. */\nfunction revNormValor(s){\n  let v = String(s == null ? "" : s).replace(/\\s+/g, " ").trim();\n  if(/^\\(?em branco\\)?$/i.test(v)) v = "";\n  return v.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\\s*:\\s*$/, ":");\n}\nfunction revNivelDoId(id){\n  const n = String(id).split(".").length;\n  return n === 1 ? "E" : n === 2 ? "T" : n === 3 ? "R" : "";\n}\n/* "E403" / "403" / "T403.1" / "403.1" / "403.1.1" -> { id, nivel, ok } */\nfunction revIdent(bruto){\n  const m = /^([ET])?(\\d+(?:\\.\\d+){0,2})$/i.exec(String(bruto || "").trim());\n  if(!m) return null;\n  const nivel = revNivelDoId(m[2]);\n  const pre = (m[1] || "").toUpperCase();\n  return { id:m[2], nivel:nivel, ok: !pre || pre === nivel };\n}\nfunction revListaIds(s){\n  const t = String(s || "").trim();\n  if(!t || /^nenhum/i.test(t)) return [];\n  return (t.match(/\\d+(?:\\.\\d+)*/g) || []);\n}\n/* Posição do primeiro ":" fora de parênteses ("TEXTOS (id:campo = opção):"). */\nfunction revDoisPontosFora(s){\n  let nivel = 0;\n  for(let i = 0; i < s.length; i++){\n    const c = s[i];\n    if(c === "(") nivel++;\n    else if(c === ")") nivel = Math.max(0, nivel - 1);\n    else if(c === ":" && !nivel) return i;\n  }\n  return -1;\n}\n/* 1. Ler o texto. Não consulta o banco. */\nfunction revRespostaLer(texto){\n  const res = { recusada:false, motivoRecusa:"", titulo:"", formato:"", cab:{ aprovados:"", recusados:"", excluidos:[], incluidos:[], aplicar:null },\n                itens:[], registro:{ biblioteca:[], propagacoes:[], botao:[] }, naoReconhecidas:[] };\n  const linhas = String(texto || "").replace(/\\r\\n?/g, "\\n").split("\\n");\n  let secao = "", ultimo = null, primeira = true;\n  const reTexto = /^([ET]?\\d+(?:\\.\\d+){0,2})\\s*:\\s*([A-Za-zÀ-ú]+)\\s*=\\s*(.*)$/i;\n  const reHrn = /^([ET]?\\d+(?:\\.\\d+){0,2})\\s*:\\s*(gpd|po|fe|np)\\s*:(.*)$/i;\n  const reNome = /^([ET]?\\d+(?:\\.\\d+){0,2})\\s*:\\s*nomeTarefa\\s*:(.*)$/i;\n  const reSep = /^([ET]?\\d+(?:\\.\\d+){0,2})\\s*:\\s*(moverPara|novaTarefa)\\s*:(.*)$/i;\n  const naoRec = (n, l, motivo)=>{ res.naoReconhecidas.push({ n:n, linha:l, secao:secao, motivo:motivo || "" }); ultimo = null; };\n  linhas.forEach((cru, i)=>{\n    const n = i + 1;\n    const l = cru.replace(/\\s+$/, "");\n    const lt = l.trim();\n    if(!lt){ return; }\n    if(primeira){\n      primeira = false;\n      if(/^MODELO V14\\s*[—–-]\\s*TESTE/i.test(lt)){ res.recusada = true; res.motivoRecusa = "A resposta veio do MODELO de teste do relatório (\\"MODELO V14 — TESTE (NÃO APLICAR)\\"). Ela nunca é aplicada."; res.formato = "V14"; return; }\n      let m = /^RESPOSTA DO ENGENHEIRO\\s*[—–-]\\s*(.*)$/i.exec(lt);\n      if(m){ res.titulo = m[1].trim(); res.formato = "V13"; return; }\n      m = /^RELAT[ÓO]RIO:\\s*(.*?)(?:\\s*[—–-]\\s*Roteiro V1\\d)?\\s*$/i.exec(lt);\n      if(m){ res.titulo = m[1].trim(); res.formato = /Roteiro V14/i.test(lt) ? "V14" : "V13"; return; }\n    }\n    if(res.recusada) return;\n    /* Cabeçalho "CHAVE: valor" e títulos de seção. */\n    const ci = revDoisPontosFora(lt);\n    if(ci > 0){\n      const chave = revNormTitulo(lt.slice(0, ci));\n      const sec = REV_SECOES.find(s=> chave === s.t);\n      if(sec && sec.cab){\n        const v = lt.slice(ci + 1).trim();\n        if(sec.nome === "cab_aprov") res.cab.aprovados = v;\n        else if(sec.nome === "cab_recus") res.cab.recusados = v;\n        else if(sec.nome === "cab_excl") res.cab.excluidos = revListaIds(v);\n        else if(sec.nome === "cab_incl") res.cab.incluidos = revListaIds(v);\n        else if(sec.nome === "cab_aplic") res.cab.aplicar = revListaIds(v);\n        secao = ""; ultimo = null; return;\n      }\n      if(sec && !lt.slice(ci + 1).trim()){ secao = sec.nome; ultimo = null; return; }\n      /* "SEPARAÇÕES DE RISCO: nenhuma" — título e conteúdo vazio na mesma linha */\n      if(sec && /^nenhum(a)?(\\s|$)/i.test(lt.slice(ci + 1).trim())){ secao = sec.nome; ultimo = null; return; }\n      /* Título desconhecido: linha só de maiúsculas terminada em ":" */\n      if(!sec && !lt.slice(ci + 1).trim() && /^[^a-z]+$/.test(lt.normalize("NFD").replace(/[̀-ͯ]/g, ""))){\n        secao = "desconhecida"; naoRec(n, lt, "seção não reconhecida"); return;\n      }\n    }\n    if(/^nenhum(a)?( mudan[çc]a| troca)?$/i.test(lt)){ ultimo = null; return; }\n    if(secao === "textos" || secao === "mudancas"){\n      const m = reTexto.exec(lt);\n      const idn = m ? revIdent(m[1]) : null;\n      if(m && idn){\n        const resto = m[3];\n        const k = resto.indexOf(" : ");\n        let tipo = (k >= 0 ? resto.slice(0, k) : resto.replace(/\\s*:\\s*$/, "")).trim();\n        let txt = k >= 0 ? resto.slice(k + 3) : "";\n        let prop = null;\n        const mp = /^propagado de\\s+([ET]?\\d+(?:\\.\\d+){0,2})\\s*:\\s*([A-Za-z]+)\\s*(?:\\(([^)]*)\\))?$/i.exec(tipo);\n        if(mp){ prop = { id:mp[1].replace(/^[ET]/i, ""), campo:mp[2], tipo:(mp[3] || "").trim() }; tipo = "propagado"; }\n        const it = { n:n, secao:secao, tipoLinha:"texto", id:idn.id, nivel:idn.nivel, idOk:idn.ok, campo:m[2].toLowerCase(), tipo:tipo.toLowerCase(),\n                     propagadoDe:prop, texto:txt, bruto:lt };\n        res.itens.push(it); ultimo = it; return;\n      }\n      if(ultimo && !reHrn.test(lt)){ ultimo.texto = ultimo.texto ? ultimo.texto + "\\n" + lt : lt; return; }\n      naoRec(n, lt, "linha de texto sem identificador"); return;\n    }\n    if(secao === "hrn"){\n      const m = reHrn.exec(lt);\n      const idn = m ? revIdent(m[1]) : null;\n      const k = m ? m[3].indexOf("->") : -1;\n      if(m && idn && k >= 0){\n        let novo = m[3].slice(k + 2).trim(), prop = "";\n        const mp = /\\s*\\(propagado de\\s+([^)]*)\\)\\s*$/i.exec(novo);\n        if(mp){ prop = mp[1].trim(); novo = novo.slice(0, mp.index).trim(); }\n        res.itens.push({ n:n, secao:"hrn", tipoLinha:"hrn", id:idn.id, nivel:idn.nivel, idOk:idn.ok, campo:m[2].toLowerCase(),\n                         antigo:m[3].slice(0, k).trim(), novo:novo, propagadoDe:prop, bruto:lt });\n        ultimo = null; return;\n      }\n      naoRec(n, lt, "linha de HRN fora do formato"); return;\n    }\n    if(secao === "nomes"){\n      const m = reNome.exec(lt);\n      const idn = m ? revIdent(m[1]) : null;\n      const k = m ? m[2].indexOf("->") : -1;\n      if(m && idn && k >= 0){\n        res.itens.push({ n:n, secao:"nomes", tipoLinha:"nome", id:idn.id, nivel:idn.nivel, idOk:idn.ok, campo:"nomeTarefa",\n                         antigo:m[2].slice(0, k).trim(), novo:m[2].slice(k + 2).trim(), bruto:lt });\n        ultimo = null; return;\n      }\n      naoRec(n, lt, "linha de nome de tarefa fora do formato"); return;\n    }\n    if(secao === "separacoes"){\n      const m = reSep.exec(lt);\n      const idn = m ? revIdent(m[1]) : null;\n      if(m && idn){\n        const partes = m[3].split("|").map(s=> s.trim());\n        res.itens.push({ n:n, secao:"separacoes", tipoLinha:"separacao", id:idn.id, nivel:idn.nivel, idOk:idn.ok, campo:m[2],\n                         destino: /moverPara/i.test(m[2]) ? m[3].trim().replace(/^[ET]/i, "") : "", nova: /novaTarefa/i.test(m[2]) ? { nome:partes[0] || "", descricao:partes[1] || "", fe:partes[2] || "", np:partes[3] || "" } : null, bruto:lt });\n        ultimo = null; return;\n      }\n      naoRec(n, lt, "separação fora do formato"); return;\n    }\n    if(secao === "biblioteca" || secao === "propagacoes" || secao === "botao"){ res.registro[secao].push(lt); ultimo = null; return; }\n    naoRec(n, lt, secao === "desconhecida" ? "seção não reconhecida" : "fora de qualquer seção");\n  });\n  return res;\n}\n/* Índice do projeto pelo MESMO número que o cartão da Revisão mostra. */\nfunction revIndiceDoProjeto(proj){\n  const num = numeracaoDoProjeto(proj);\n  const idx = { E:{}, T:{}, R:{} };\n  (proj.areas || []).forEach(area=> (area.maquinas || []).forEach(maquina=>{\n    const e = num.maq[maquina.id];\n    if(e) idx.E[e] = { proj:proj, area:area, maquina:maquina, tarefa:null, risco:null };\n    (maquina.tarefas || []).forEach(tarefa=>{\n      const t = num.tar[tarefa.id];\n      if(t) idx.T[t] = { proj:proj, area:area, maquina:maquina, tarefa:tarefa, risco:null };\n      (tarefa.riscos || []).forEach(risco=>{\n        const r = num.risco[risco.id];\n        if(r) idx.R[r] = { proj:proj, area:area, maquina:maquina, tarefa:tarefa, risco:risco };\n      });\n    });\n  }));\n  return idx;\n}\nfunction revValorTarefa(v, outro){\n  if(v === OUTRO) return "Outro: " + String(outro || "").trim();\n  return String(v || "").trim();\n}\nfunction revValorHrnAtual(alvo, campo){\n  if(campo === "gpd") return String(alvo.risco.gpd || "").trim();\n  if(campo === "po") return String(alvo.risco.po || "").trim();\n  if(campo === "fe") return revValorTarefa(alvo.tarefa.frequencia, alvo.tarefa.frequenciaOutro);\n  return revValorTarefa(alvo.tarefa.numPessoas, alvo.tarefa.numPessoasOutro);\n}\nfunction revListaHrn(campo){\n  if(campo === "gpd") return HRN_GPD_TABELA.map(x=> x.classificacao);\n  if(campo === "po") return HRN_PO_TABELA.map(x=> x.classificacao);\n  if(campo === "fe") return FREQUENCIA_TAREFA.slice();\n  return NUM_PESSOAS.slice();\n}\nfunction revDaLista(v, lista){\n  const n = revNormValor(v);\n  return n ? (lista.find(x=> revNormValor(x) === n) || "") : "";\n}\nfunction revTextoAplicado(item, campo){\n  const g = laudoGet(item, campo);\n  return laudoCampoAplicado(g.st) ? String(g.fin || "").trim() : "";\n}\nconst REV_TIPO_ROTULO = { planilha:"texto da planilha", ia:"sugestão da IA", campo:"seu texto de campo", editado:"seu texto editado", aplicado:"aplicado (manter)",\n  corrigido:"corrigido", melhorado:"melhorado", livre:"escrito por você", portugues:"correção de português", correcao:"correção", troca:"troca",\n  biblioteca:"montado pela biblioteca", propagado:"levado de outro risco" };\n/* 2. Planejar: resolve os números e confere cada item, sem gravar nada. */\nfunction revRespostaPlanejar(lida, proj){\n  const plano = { titulo:lida.titulo, formato:lida.formato, projeto:proj ? (proj.empresa || "Projeto") : "", projetoId:proj ? proj.id : "",\n                  itens:[], avisos:[], naoReconhecidas:lida.naoReconhecidas, registro:lida.registro, cab:lida.cab, recusada:lida.recusada, motivoRecusa:lida.motivoRecusa };\n  if(lida.recusada || !proj) return plano;\n  const idx = revIndiceDoProjeto(proj);\n  const excl = new Set(lida.cab.excluidos || []);\n  const aplicar = lida.cab.aplicar ? new Set(lida.cab.aplicar) : null;\n  const tituloN = revNormTitulo(lida.titulo);\n  const vistos = new Map();   // id:campo -> item (escopo e tarefa valem para vários riscos: grava uma vez)\n  const naListaAplicar = (it)=>{\n    if(!aplicar) return true;\n    if(it.nivel === "R") return aplicar.has(it.id);\n    return Array.from(aplicar).some(r=> r.indexOf(it.id + ".") === 0);\n  };\n  lida.itens.forEach(li=>{\n    const it = Object.assign({ key:"l" + li.n, status:"aplicar", motivo:"", hoje:"", fica:"", aviso:"" }, li);\n    plano.itens.push(it);\n    const alvo = idx[li.nivel] ? idx[li.nivel][li.id] : null;\n    it.alvo = alvo;\n    if(alvo){\n      it.local = { area:String(alvo.area.nome || "").trim(), maquina:nomeMaquinaS(alvo.maquina) || "",\n                   tarefa: alvo.tarefa ? valOuOutro(alvo.tarefa.tarefa, alvo.tarefa.tarefaOutro) : "",\n                   risco: alvo.risco ? (alvo.risco.nome === OUTRO ? alvo.risco.nomeOutro : alvo.risco.nome) || "" : "" };\n      if(tituloN && it.local.area && tituloN.indexOf(revNormTitulo(it.local.area)) < 0) it.aviso = "a área " + it.local.area + " não aparece no título do relatório";\n    }\n    const erro = (m)=>{ it.status = "erro"; it.motivo = m; };\n    const conflito = (m)=>{ it.status = "conflito"; it.motivo = m; it.conferencia = true; };\n    if(li.tipoLinha === "separacao"){\n      it.status = "manual";\n      it.motivo = alvo ? "o app não tem função de mover risco nem de criar tarefa por aqui — fazer manualmente" : "número " + li.id + " não existe no projeto aberto";\n      return;\n    }\n    if(!li.idOk){ erro("identificador inconsistente (" + li.bruto.split(":")[0] + ")"); return; }\n    const nivelCampo = li.tipoLinha === "texto" ? REV_CAMPOS_NIVEL[li.campo] : li.tipoLinha === "hrn" ? REV_HRN_NIVEL[li.campo] : "T";\n    if(!nivelCampo){ erro("campo desconhecido: " + li.campo); return; }\n    if(nivelCampo !== li.nivel){ erro("o campo " + li.campo + " não combina com o número " + li.id); return; }\n    if(!alvo){ erro("número " + li.id + " não existe no projeto aberto"); return; }\n    if(projetoArquivado(proj.id)){ erro("projeto arquivado neste aparelho (só leitura)"); return; }\n    if(li.nivel === "R" && excl.has(li.id)){ it.status = "ignorado"; it.motivo = "excluído pelo engenheiro"; return; }\n    if(!naListaAplicar(it)){ conflito("fora da lista RISCOS A APLICAR do relatório"); it.conferencia = false; return; }\n    if(li.tipoLinha === "texto"){\n      const item = alvo.risco ? alvo : Object.assign({}, alvo, { risco:alvo.risco });\n      const g = laudoGet(item, li.campo);\n      it.hoje = String(laudoTextoFinal(item, li.campo) || "").trim();\n      it.hojeSt = g.st || "";\n      const aplicado = laudoCampoAplicado(g.st);\n      const tipo = li.tipo;\n      let novo = "", patch = null;\n      if(REV_TIPOS_BANCO.indexOf(tipo) >= 0){\n        let banco = "";\n        if(tipo === "planilha" || tipo === "ia") banco = String(g.sug || "").trim();\n        else if(tipo === "campo") banco = String(laudoTextoOriginal(item, li.campo) || "").trim();\n        else if(tipo === "editado") banco = String(((g.st === "pend" || !g.st) && g.fin) ? g.fin : (g.ed || "")).trim();\n        else if(tipo === "aplicado") banco = aplicado ? String(g.fin || "").trim() : "";\n        if(tipo === "aplicado"){\n          if(aplicado){ it.status = "igual"; it.motivo = "manter o texto aplicado — nada a gravar"; it.fica = it.hoje; return; }\n          conflito("o relatório diz \\"aplicado\\", mas no app o campo não está aplicado"); return;\n        }\n        if(!banco){ erro("não há " + REV_TIPO_ROTULO[tipo] + " no banco para este campo"); return; }\n        novo = banco;\n        patch = { fin:banco, st:"ok" };\n        it.fica = novo;\n        if(aplicado && revTextoAplicado(item, li.campo) === novo){ it.status = "igual"; it.motivo = "já estava assim"; return; }\n        if(li.texto && revNormTexto(li.texto) !== revNormTexto(banco)){ conflito("o texto do relatório é diferente do " + REV_TIPO_ROTULO[tipo] + " no app"); it.textoRelatorio = li.texto; it.patch = patch; it.item = item; return; }\n      } else if(REV_TIPOS_PRONTO.indexOf(tipo) >= 0){\n        const t = String(li.texto || "").replace(/\\s*\\[aprovado\\]\\s*$/i, "").trim();\n        if(!t){ erro("tipo \\"" + tipo + "\\" sem texto"); return; }\n        novo = t;\n        patch = { fin:t, st:"edit", ed:t };\n        it.fica = novo;\n        if(aplicado && revTextoAplicado(item, li.campo) === novo){ it.status = "igual"; it.motivo = "já estava assim"; return; }\n      } else { erro("tipo desconhecido: \\"" + tipo + "\\""); return; }\n      it.item = item; it.patch = patch;\n      const ch = li.id + ":" + li.campo;\n      if(vistos.has(ch)){\n        const ant = vistos.get(ch);\n        if(ant.fica === novo){ it.status = "ignorado"; it.motivo = "repetido na resposta (grava uma vez só, na linha " + ant.n + ")"; return; }\n        conflito("o mesmo campo aparece com outro texto na linha " + ant.n); it.conferencia = false; return;\n      }\n      vistos.set(ch, it);\n      if(li.secao === "textos" && aplicado){ conflito("o campo já está aplicado com outro texto (o relatório o tinha como pendente)"); return; }\n      return;\n    }\n    if(li.tipoLinha === "hrn"){\n      const lista = revListaHrn(li.campo);\n      const novo = revDaLista(li.novo, lista);\n      const atual = revValorHrnAtual(alvo, li.campo);\n      it.hoje = atual || "(em branco)";\n      it.fica = novo || li.novo;\n      if(!novo){ erro("valor \\"" + li.novo + "\\" fora da lista do app"); return; }\n      if(revNormValor(atual) === revNormValor(novo)){ it.status = "igual"; it.motivo = "já estava assim"; return; }\n      if(revNormValor(atual) !== revNormValor(li.antigo)){ conflito("no app está \\"" + (atual || "(em branco)") + "\\", o relatório esperava \\"" + (li.antigo || "(em branco)") + "\\""); }\n      it.valor = novo;\n      return;\n    }\n    if(li.tipoLinha === "nome"){\n      const atual = valOuOutro(alvo.tarefa.tarefa, alvo.tarefa.tarefaOutro) || "";\n      it.hoje = atual || "(em branco)";\n      it.fica = li.novo;\n      if(!String(li.novo || "").trim()){ erro("nome novo em branco"); return; }\n      if(revNormValor(atual) === revNormValor(li.novo)){ it.status = "igual"; it.motivo = "já estava assim"; return; }\n      if(revNormValor(atual) !== revNormValor(li.antigo)){ conflito("no app a tarefa se chama \\"" + (atual || "(em branco)") + "\\", o relatório esperava \\"" + li.antigo + "\\""); }\n      const daLista = revDaLista(li.novo, TAREFAS);\n      it.valor = daLista ? { tarefa:daLista, outro:"" } : { tarefa:OUTRO, outro:String(li.novo).trim() };\n      return;\n    }\n  });\n  const nConf = plano.itens.filter(x=> x.status === "conflito" && x.conferencia).length;\n  if(nConf > 3) plano.avisos.push("Há " + nConf + " conflitos de conferência: a numeração pode ter mudado desde o relatório (risco excluído ou movido). Confira antes de aplicar.");\n  return plano;\n}\nfunction revContagem(plano){\n  const c = { aplicar:0, igual:0, conflito:0, erro:0, ignorado:0, manual:0, feito:0 };\n  (plano.itens || []).forEach(x=>{ if(c[x.status] !== undefined) c[x.status]++; });\n  return c;\n}\nfunction revMarcaveis(plano){ return (plano.itens || []).filter(x=> x.status === "aplicar" || x.status === "conflito"); }\nfunction revMarcadosIniciais(plano){ return new Set((plano.itens || []).filter(x=> x.status === "aplicar").map(x=> x.key)); }\n/* Mesmos efeitos do "Salvar" do formulário (salvarDraftEntidade), sem o\n   modal: marca de HRN decidido, carimbo de sincronização, uso do nome. */\nfunction revSalvarEntidade(tipo, ent, mudar){\n  const antes = Object.assign({}, ent);\n  mudar(ent);\n  const igual = JSON.stringify(antes) === JSON.stringify(ent);\n  if(igual) return false;\n  if(tipo === "tarefaS" && ent.tarefa && ent.tarefa !== OUTRO && typeof registrarUsoTarefa === "function") registrarUsoTarefa(ent.tarefa);\n  marcarHrnDecididoNaEdicao(tipo, [antes], ent);\n  ent.atualizadoEm = agoraSync();\n  return true;\n}\n/* 3. Aplicar os marcados. Nada de rede, nada de IA. Grava e confere. */\nfunction revRespostaAplicar(plano, marcados){\n  const res = { aplicados:[], falhas:[], conferidos:0, naoConferidos:[] };\n  plano.contagemPrevia = revContagem(plano);\n  const alvos = (plano.itens || []).filter(x=> marcados.has(x.key) && (x.status === "aplicar" || x.status === "conflito"));\n  alvos.forEach(x=>{\n    try{\n      if(x.tipoLinha === "texto"){\n        laudoSet(x.item, x.campo, x.patch);\n      } else if(x.tipoLinha === "hrn"){\n        if(x.campo === "gpd" || x.campo === "po") revSalvarEntidade("riscoS", x.alvo.risco, r=>{ r[x.campo] = x.valor; });\n        else if(x.campo === "fe") revSalvarEntidade("tarefaS", x.alvo.tarefa, t=>{ t.frequencia = x.valor; t.frequenciaOutro = ""; });\n        else revSalvarEntidade("tarefaS", x.alvo.tarefa, t=>{ t.numPessoas = x.valor; t.numPessoasOutro = ""; });\n      } else if(x.tipoLinha === "nome"){\n        revSalvarEntidade("tarefaS", x.alvo.tarefa, t=>{ t.tarefa = x.valor.tarefa; t.tarefaOutro = x.valor.outro; });\n      }\n      res.aplicados.push(x);\n    }catch(e){ res.falhas.push({ item:x, erro:String((e && e.message) || e) }); }\n  });\n  if(res.aplicados.length) marcarAlterado();\n  /* Conferência relendo o que ficou gravado. */\n  res.aplicados.forEach(x=>{\n    let ok = false;\n    if(x.tipoLinha === "texto"){\n      const g = laudoGet(x.item, x.campo);\n      ok = g.st === x.patch.st && String(g.fin || "").trim() === x.patch.fin;\n    } else if(x.tipoLinha === "hrn"){\n      ok = revNormValor(revValorHrnAtual(x.alvo, x.campo)) === revNormValor(x.valor);\n    } else if(x.tipoLinha === "nome"){\n      ok = x.alvo.tarefa.tarefa === x.valor.tarefa && String(x.alvo.tarefa.tarefaOutro || "") === x.valor.outro;\n    }\n    if(ok){ res.conferidos++; x.eraConflito = x.status === "conflito"; x.status = "feito"; x.motivo = "gravado e conferido agora"; }\n    else res.naoConferidos.push(x);\n  });\n  return res;\n}\nfunction revProgressoTexto(proj){\n  if(!proj) return "";\n  return laudoStatusTextoResumo(laudoStatusSoma((proj.areas || []).map(laudoStatusTextosArea)));\n}\nfunction revRotuloItem(x){\n  if(x.tipoLinha === "texto") return x.id + ":" + x.campo + " = " + x.tipo + (x.propagadoDe ? " de " + x.propagadoDe.id + ":" + x.propagadoDe.campo : "");\n  if(x.tipoLinha === "hrn") return x.id + ":" + x.campo;\n  if(x.tipoLinha === "nome") return x.id + ":nomeTarefa";\n  return x.id + ":" + x.campo;\n}\nfunction revRelatorioTexto(s){\n  const p = s.plano, r = s.resultado, c = p.contagemPrevia || revContagem(p);\n  const L = [];\n  L.push("APLICAÇÃO DA RESPOSTA DA REVISÃO — " + (p.titulo || "(sem título)"));\n  L.push("Projeto: " + p.projeto);\n  L.push("Data e hora: " + new Date(s.aplicadoEm || Date.now()).toLocaleString("pt-BR"));\n  L.push("Ponto de restauração: " + (s.ponto ? "Antes da revisão: " + (p.titulo || "(sem título)") : "não foi possível criar"));\n  L.push("Contagem na prévia: a aplicar " + c.aplicar + " · já estava assim " + c.igual + " · conflitos " + c.conflito + " · erros " + c.erro + " · ignorados " + c.ignorado + " · fazer manualmente " + c.manual);\n  if(r) L.push("Aplicados: " + r.aplicados.length + " · conferidos no banco: " + r.conferidos + " · falharam: " + (r.falhas.length + r.naoConferidos.length));\n  if(s.progAntes) L.push("Progresso do laudo: antes " + s.progAntes + " | depois " + s.progDepois);\n  const sec = (tit, lista, fmt)=>{ if(!lista.length) return; L.push(""); L.push(tit + " (" + lista.length + "):"); lista.forEach(x=> L.push("  " + fmt(x))); };\n  const marcados = s.marcados || new Set();\n  sec("Conflitos não aplicados", p.itens.filter(x=> x.status === "conflito"), x=> revRotuloItem(x) + " — " + x.motivo);\n  sec("Conflitos aplicados por escolha sua", p.itens.filter(x=> x.eraConflito), x=> revRotuloItem(x));\n  sec("Erros", p.itens.filter(x=> x.status === "erro"), x=> "linha " + x.n + ": " + revRotuloItem(x) + " — " + x.motivo);\n  sec("Ignorados", p.itens.filter(x=> x.status === "ignorado"), x=> revRotuloItem(x) + " — " + x.motivo);\n  sec("Separações a fazer manualmente", p.itens.filter(x=> x.status === "manual"), x=> x.bruto);\n  sec("Linhas não reconhecidas", p.naoReconhecidas || [], x=> "linha " + x.n + ": " + x.linha);\n  if(r){\n    sec("Falharam ao gravar", r.falhas, x=> revRotuloItem(x.item) + " — " + x.erro);\n    sec("Gravados mas não conferidos", r.naoConferidos, x=> revRotuloItem(x));\n  }\n  return L.join("\\n");\n}\n/* Diferença por palavra, para a prévia: amarelo entra, vermelho riscado sai.\n   Quando quase nada coincide (troca do texto inteiro), mostra o texto de\n   hoje inteiro riscado e o novo inteiro, em vez de palavras intercaladas. */\nfunction revDiffHtml(antes, depois){\n  const a = String(antes || "").split(/\\s+/).filter(Boolean);\n  const b = String(depois || "").split(/\\s+/).filter(Boolean);\n  const inteiro = ()=> (a.length ? `<del class="rev-sai">${escapeHtml(a.join(" "))}</del> ` : "") + (b.length ? `<ins class="rev-entra">${escapeHtml(b.join(" "))}</ins>` : "");\n  if(!a.length || !b.length || a.length * b.length > 250000) return inteiro();\n  const n = a.length, m = b.length;\n  const L = Array.from({ length:n + 1 }, ()=> new Uint16Array(m + 1));\n  for(let i = n - 1; i >= 0; i--) for(let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);\n  if(L[0][0] < 0.4 * Math.max(n, m)) return inteiro();\n  const partes = [];\n  const poe = (tipo, w)=>{ const u = partes[partes.length - 1]; if(u && u.tipo === tipo) u.w.push(w); else partes.push({ tipo, w:[w] }); };\n  let i = 0, j = 0;\n  while(i < n && j < m){\n    if(a[i] === b[j]){ poe("=", a[i]); i++; j++; }\n    else if(L[i + 1][j] >= L[i][j + 1]){ poe("-", a[i]); i++; }\n    else { poe("+", b[j]); j++; }\n  }\n  while(i < n){ poe("-", a[i]); i++; }\n  while(j < m){ poe("+", b[j]); j++; }\n  return partes.map(p=>{\n    const t = escapeHtml(p.w.join(" "));\n    return p.tipo === "=" ? t : p.tipo === "-" ? `<del class="rev-sai">${t}</del>` : `<ins class="rev-entra">${t}</ins>`;\n  }).join(" ");\n}\n/* Detecção de outra aba do app aberta (BroadcastChannel): cada aba responde\n   a um "ping" com um "pong". O canal não recebe as próprias mensagens, então\n   a aba que pergunta não conta a si mesma. Só usada para AVISAR antes de\n   gravar a resposta da revisão — duas abas abertas já desfizeram aplicações. */\nlet __revCanalAbas = null, __revPongs = 0;\nfunction revCanalAbas(){\n  if(__revCanalAbas || typeof BroadcastChannel !== "function") return __revCanalAbas;\n  try{\n    __revCanalAbas = new BroadcastChannel("apr-campo-abas");\n    __revCanalAbas.onmessage = (ev)=>{\n      if(!ev) return;\n      if(ev.data === "ping"){ try{ __revCanalAbas.postMessage("pong"); }catch(e){} }\n      else if(ev.data === "pong") __revPongs++;\n    };\n  }catch(e){ __revCanalAbas = null; }\n  return __revCanalAbas;\n}\nfunction revOutrasAbasAbertas(esperaMs){\n  const c = revCanalAbas();\n  if(!c) return Promise.resolve(0);\n  __revPongs = 0;\n  try{ c.postMessage("ping"); }catch(e){ return Promise.resolve(0); }\n  return new Promise(resolve=> setTimeout(()=> resolve(__revPongs), esperaMs || 400));\n}\nif(typeof window !== "undefined") revCanalAbas();\n/* ---------- tela: bloco "Aplicar resposta da revisão" (aba IA › Textos) ---------- */\nlet __revResp = { texto:"", lida:null, plano:null, marcados:new Set(), filtro:"todos", projetoId:"", resultado:null, ponto:false, progAntes:"", progDepois:"", aplicadoEm:0, aplicando:false };\nconst REV_STATUS_ROT = { aplicar:"A aplicar", igual:"Já estava assim", conflito:"Conflito", erro:"Erro", ignorado:"Ignorado", manual:"Fazer manualmente", feito:"Aplicado agora" };\nconst REV_CAMPO_ROT = { escopo:"Escopo do equipamento", tarefa:"Descrição da tarefa", nome:"Nome do risco", risco:"Descrição do risco", existente:"Mitigação existente", solucao:"Solução",\n  gpd:"Grau do dano (GPD)", po:"Probabilidade (PO)", fe:"Frequência (FE)", np:"Nº de pessoas (NP)", nomeTarefa:"Nome da tarefa", moverPara:"Mover risco", novaTarefa:"Nova tarefa" };\nfunction revProjetosCandidatos(){\n  const esc = laudoProjetosDoEscopo().filter(p=> !projetoArquivado(p.id));\n  return esc.length ? esc : STATE.projetosSimples.filter(p=> !projetoArquivado(p.id));\n}\n/* Projeto sugerido: o que tem mais nomes de área citados no título. */\nfunction revProjetoSugerido(titulo, lista){\n  const t = revNormTitulo(titulo);\n  let melhor = lista[0] || null, pts = -1;\n  lista.forEach(p=>{\n    const n = (p.areas || []).filter(a=> a.nome && t.indexOf(revNormTitulo(a.nome)) >= 0).length;\n    if(n > pts){ pts = n; melhor = p; }\n  });\n  return melhor;\n}\nfunction revRespostaHtml(){\n  const s = __revResp;\n  const p = s.plano;\n  let corpo = "";\n  if(s.lida && s.lida.recusada){\n    corpo = `<div class="rev-aviso rev-aviso-erro"><b>Resposta recusada.</b> ${escapeHtml(s.lida.motivoRecusa)}</div>`;\n  } else if(p){\n    const c = revContagem(p);\n    const projs = revProjetosCandidatos();\n    const selProj = projs.length > 1 ? `<select onchange="App.revTrocarProjeto(this.value)" style="max-width:100%">${projs.map(x=> `<option value="${escapeHtml(x.id)}"${x.id===p.projetoId?\' selected\':\'\'}>${escapeHtml(x.empresa||\'Projeto\')}</option>`).join("")}</select>` : `<b>${escapeHtml(p.projeto)}</b>`;\n    const chip = (k, rot, n)=> `<button class="rev-chip${s.filtro===k?\' on\':\'\'}" onclick="App.revFiltrar(\'${k}\')">${rot} <b>${n}</b></button>`;\n    const marcaveis = revMarcaveis(p);\n    const nMarc = marcaveis.filter(x=> s.marcados.has(x.key)).length;\n    const visiveis = p.itens.filter(x=> s.filtro === "todos" || x.status === s.filtro);\n    /* agrupa por área › equipamento › tarefa › risco */\n    let ultimoGrupo = "", lista = "";\n    visiveis.slice().sort((a, b)=> revOrdem(a) - revOrdem(b) || a.n - b.n).forEach(x=>{\n      const g = x.local ? [x.local.area, x.local.maquina, x.local.tarefa, x.local.risco].filter(Boolean).join(" › ") : "Número não encontrado no projeto";\n      const gid = (x.alvo ? (x.alvo.risco ? x.alvo.risco.id : x.alvo.tarefa ? x.alvo.tarefa.id : x.alvo.maquina.id) : "sem") + g;\n      if(gid !== ultimoGrupo){ lista += `<div class="rev-grupo">${escapeHtml(g)}</div>`; ultimoGrupo = gid; }\n      const pode = x.status === "aplicar" || x.status === "conflito";\n      const caixa = pode ? `<input type="checkbox" ${s.marcados.has(x.key)?\'checked\':\'\'} onchange="App.revMarcar(\'${x.key}\', this.checked)">` : `<span class="rev-semcaixa"></span>`;\n      const tipo = x.tipoLinha === "texto" ? (REV_TIPO_ROTULO[x.tipo] || x.tipo) + (x.propagadoDe ? " de " + x.propagadoDe.id : "") : x.tipoLinha === "hrn" ? "HRN" + (x.propagadoDe ? " (levado de " + x.propagadoDe + ")" : "") : x.tipoLinha === "nome" ? "nome da tarefa" : "separação";\n      const muda = (x.status === "aplicar" || x.status === "conflito" || x.status === "feito") && x.tipoLinha !== "separacao";\n      const hojeFica = x.tipoLinha === "separacao" ? `<div class="rev-txt">${escapeHtml(x.bruto)}</div>`\n        : muda ? `<div class="rev-hf"><span class="rev-rot">Hoje</span> ${escapeHtml(x.hoje || "(vazio)")}</div><div class="rev-hf"><span class="rev-rot">Fica</span> ${x.tipoLinha === "texto" ? revDiffHtml(x.hoje, x.fica) : `<ins class="rev-entra">${escapeHtml(x.fica)}</ins>`}</div>`\n        : x.fica ? `<div class="rev-hf"><span class="rev-rot">${x.status === "igual" ? "Está" : "Fica"}</span> ${escapeHtml(x.fica)}</div>` : "";\n      const relat = x.textoRelatorio ? `<div class="rev-hf"><span class="rev-rot">No relatório</span> ${revDiffHtml(x.fica, x.textoRelatorio)}</div>` : "";\n      lista += `<div class="rev-item rev-${x.status}">${caixa}<div style="min-width:0;flex:1">\n        <div class="rev-cab"><b>${escapeHtml(x.id)}</b> · ${escapeHtml(REV_CAMPO_ROT[x.campo] || x.campo)} · <span class="rev-tipo">${escapeHtml(tipo)}</span> <span class="rev-st">${REV_STATUS_ROT[x.status]}</span></div>\n        ${x.motivo ? `<div class="rev-motivo">${escapeHtml(x.motivo)}</div>` : ""}${x.aviso ? `<div class="rev-motivo rev-motivo-aviso">Atenção: ${escapeHtml(x.aviso)}</div>` : ""}\n        ${hojeFica}${relat}</div></div>`;\n    });\n    const naoRec = (p.naoReconhecidas || []).length ? `<details class="rev-det"><summary>${p.naoReconhecidas.length} linha(s) não reconhecida(s) — não bloqueiam o resto</summary>${p.naoReconhecidas.map(x=> `<div class="rev-txt">linha ${x.n}: ${escapeHtml(x.linha)}${x.motivo ? " <i>(" + escapeHtml(x.motivo) + ")</i>" : ""}</div>`).join("")}</details>` : "";\n    const reg = p.registro || {};\n    const nReg = (reg.biblioteca || []).length + (reg.propagacoes || []).length + (reg.botao || []).length;\n    const registro = (nReg || p.cab.aprovados || p.cab.recusados) ? `<details class="rev-det"><summary>Registro do relatório (só leitura)</summary>\n      ${p.cab.aprovados ? `<div class="rev-txt"><b>Grupos aprovados:</b> ${escapeHtml(p.cab.aprovados)}</div>` : ""}\n      ${p.cab.recusados ? `<div class="rev-txt"><b>Grupos recusados:</b> ${escapeHtml(p.cab.recusados)}</div>` : ""}\n      ${(p.cab.excluidos || []).length ? `<div class="rev-txt"><b>Riscos excluídos:</b> ${escapeHtml(p.cab.excluidos.join(", "))}</div>` : ""}\n      ${p.cab.aplicar ? `<div class="rev-txt"><b>Riscos a aplicar:</b> ${escapeHtml(p.cab.aplicar.join(", "))}</div>` : ""}\n      ${[["biblioteca","Montados pela biblioteca (não mudam as medidas marcadas no risco)"],["propagacoes","Propagações"],["botao","Textos aprovados com o botão"]].map(([k, t])=> (reg[k] || []).length ? `<div class="rev-txt"><b>${t}:</b><br>${reg[k].map(escapeHtml).join("<br>")}</div>` : "").join("")}\n    </details>` : "";\n    const res = s.resultado ? `<div class="rev-aviso ${s.resultado.falhas.length || s.resultado.naoConferidos.length ? \'rev-aviso-erro\' : \'rev-aviso-ok\'}">\n        <b>${s.resultado.aplicados.length} item(ns) gravado(s), ${s.resultado.conferidos} conferido(s) relendo o banco${s.resultado.falhas.length + s.resultado.naoConferidos.length ? ", " + (s.resultado.falhas.length + s.resultado.naoConferidos.length) + " com falha" : ""}.</b>\n        ${s.ponto ? "Ponto de restauração salvo antes: <i>Antes da revisão: " + escapeHtml(p.titulo || "(sem título)") + "</i>." : "Não foi possível salvar o ponto de restauração."}\n        <div style="margin-top:4px">Antes: ${escapeHtml(s.progAntes)}<br>Depois: ${escapeHtml(s.progDepois)}</div>\n        <div class="ia-acoes" style="margin-top:8px"><button class="btn btn-secondary" onclick="App.revCopiarRelatorio()">${ic(\'copy\')} Copiar relatório da aplicação</button></div></div>` : "";\n    corpo = `\n      <div class="rev-topo">\n        <div><b>${escapeHtml(p.titulo || "(resposta sem título)")}</b>${p.formato ? ` <span class="rev-tipo">formato ${p.formato}</span>` : ""}</div>\n        <div style="margin-top:4px">Projeto aberto: ${selProj}</div>\n      </div>\n      ${(p.avisos || []).map(a=> `<div class="rev-aviso rev-aviso-erro">${escapeHtml(a)}</div>`).join("")}\n      ${res}\n      <div class="rev-chips">${chip("todos", "Todos", p.itens.length)}${chip("aplicar", "A aplicar", c.aplicar)}${chip("igual", "Já estava assim", c.igual)}${chip("conflito", "Conflitos", c.conflito)}${chip("erro", "Erros", c.erro)}${chip("ignorado", "Ignorados", c.ignorado)}${c.manual ? chip("manual", "Fazer manualmente", c.manual) : ""}${c.feito ? chip("feito", "Aplicados agora", c.feito) : ""}</div>\n      ${marcaveis.length ? `<div class="ia-acoes" style="margin:8px 0">\n        <button class="btn btn-secondary" onclick="App.revMarcarTodos(true)">Marcar todos</button>\n        <button class="btn btn-secondary" onclick="App.revMarcarTodos(false)">Desmarcar todos</button>\n        <button class="btn btn-primary" ${nMarc && !s.aplicando ? \'\' : \'disabled\'} onclick="App.revAplicarMarcados()">${ic(\'check\')} Aplicar marcados (${nMarc})</button>\n      </div>` : ""}\n      <div class="rev-lista">${lista || `<div class="field-hint">Nenhum item nesta situação.</div>`}</div>\n      ${naoRec}${registro}`;\n  }\n  return corpo;\n}\nfunction revOrdem(x){\n  if(!x.alvo) return 1e12;\n  const num = String(x.id).split(".").map(Number);\n  return ((num[0] || 0) * 1e6) + ((num[1] || 0) * 1e3) + (num[2] || 0);\n}\n/* ---------- a volta: HRN, nome da tarefa e pendencia ---------- */', 1), ('  iaToggleComoFunciona(k){', '  /* ---------- Aplicar resposta da revisão (16/12/2026) ---------- */\n  revOnTexto(v){ __revResp.texto = v; },\n  revAbrirTxt(){\n    const inp = document.createElement("input");\n    inp.type = "file"; inp.accept = ".txt,text/plain";\n    inp.onchange = async ()=>{\n      const f = inp.files && inp.files[0]; if(!f) return;\n      try{ __revResp.texto = await f.text(); App.revLer(); }\n      catch(e){ toast("Não foi possível ler o arquivo", false); }\n    };\n    inp.click();\n  },\n  revLer(projetoId){\n    const s = __revResp;\n    s.resultado = null; s.ponto = false; s.progAntes = ""; s.progDepois = "";\n    s.lida = revRespostaLer(s.texto);\n    if(s.lida.recusada){ s.plano = null; render(); toast("Resposta recusada: veio do modelo de teste", false); return; }\n    const cands = revProjetosCandidatos();\n    const proj = (projetoId && cands.find(p=> p.id === projetoId)) || revProjetoSugerido(s.lida.titulo, cands);\n    if(!proj){ s.plano = null; render(); toast("Nenhum projeto aberto neste aparelho", false); return; }\n    s.plano = revRespostaPlanejar(s.lida, proj);\n    s.marcados = revMarcadosIniciais(s.plano);\n    s.filtro = "todos";\n    render();\n    if(!s.plano.itens.length) toast("Nenhuma linha de texto, HRN ou tarefa encontrada na resposta", false);\n  },\n  revTrocarProjeto(id){ App.revLer(id); },\n  revFiltrar(k){ __revResp.filtro = k; render(); },\n  revMarcar(key, on){ if(on) __revResp.marcados.add(key); else __revResp.marcados.delete(key); render(); },\n  revMarcarTodos(on){\n    const p = __revResp.plano; if(!p) return;\n    revMarcaveis(p).filter(x=> __revResp.filtro === "todos" || x.status === __revResp.filtro).forEach(x=>{ if(on) __revResp.marcados.add(x.key); else __revResp.marcados.delete(x.key); });\n    render();\n  },\n  async revAplicarMarcados(){\n    const s = __revResp, p = s.plano;\n    if(!p || s.aplicando) return;\n    const marc = revMarcaveis(p).filter(x=> s.marcados.has(x.key));\n    if(!marc.length){ toast("Nenhum item marcado", false); return; }\n    const proj = STATE.projetosSimples.find(x=> x.id === p.projetoId);\n    if(!proj){ toast("O projeto da prévia não está mais aberto — leia a resposta de novo", false); return; }\n    const nConf = marc.filter(x=> x.status === "conflito").length;\n    const outras = await revOutrasAbasAbertas(400);\n    let msg = `Gravar ${marc.length} item(ns) no projeto "${p.projeto}"?`;\n    if(nConf) msg += `\\n\\n${nConf} deles são CONFLITOS que você marcou de propósito.`;\n    if(outras) msg += `\\n\\nATENÇÃO: o app está aberto em outra aba ou janela deste navegador. Duas abas abertas já desfizeram aplicações — feche as outras antes de continuar.`;\n    msg += `\\n\\nAntes de gravar, o app salva o ponto de restauração "Antes da revisão: ${p.titulo || "(sem título)"}".`;\n    if(!confirm(msg)) return;\n    s.aplicando = true; render();\n    try{\n      /* Os números são resolvidos de novo AGORA: se algo mudou desde a\n         leitura (outra edição, sincronização), a prévia é refeita em vez\n         de gravar no item errado. */\n      const replan = revRespostaPlanejar(s.lida, proj);\n      const mudou = replan.itens.some((x, i)=>{ const a = p.itens[i]; return !a || a.status !== x.status || (x.alvo && a.alvo && (x.alvo.risco || x.alvo.tarefa || x.alvo.maquina) !== (a.alvo.risco || a.alvo.tarefa || a.alvo.maquina)) || a.hoje !== x.hoje; });\n      if(mudou){\n        s.plano = replan; s.marcados = revMarcadosIniciais(replan);\n        toast("O projeto mudou desde a leitura — a prévia foi refeita, confira e aplique de novo", false);\n        return;\n      }\n      s.progAntes = revProgressoTexto(proj);\n      s.ponto = await salvarPontoDeRestauracao("Antes da revisão: " + (p.titulo || "(sem título)"));\n      s.resultado = revRespostaAplicar(p, s.marcados);\n      s.marcados = new Set();   // o que foi gravado vira "Aplicado agora", sem caixa: nao da para gravar duas vezes sem ler de novo\n      s.aplicadoEm = Date.now();\n      await dbSet(STATE);\n      s.progDepois = revProgressoTexto(proj);\n      const r = s.resultado;\n      toast(`${r.aplicados.length} item(ns) gravado(s), ${r.conferidos} conferido(s)` + (r.falhas.length + r.naoConferidos.length ? ` — ${r.falhas.length + r.naoConferidos.length} com falha` : ""), !(r.falhas.length + r.naoConferidos.length));\n    }catch(e){\n      toast("Falha ao gravar: " + ((e && e.message) || e), false);\n    }finally{ s.aplicando = false; render(); }\n  },\n  async revCopiarRelatorio(){\n    const s = __revResp; if(!s.plano) return;\n    const txt = revRelatorioTexto(s);\n    try{ await navigator.clipboard.writeText(txt); toast("Relatório copiado"); }\n    catch(e){ prompt("Copie o relatório:", txt); }\n  },\n  iaToggleComoFunciona(k){', 1), ('  </div>` : ""}\n  ${aba==="plaqueta" ? `', '  </div>\n  <div class="card card-pad">\n    <div class="ia-tit">Aplicar resposta da revisão</div>\n    <p class="ia-sub">Cole aqui o texto do botão <i>Copiar minha resposta</i> do relatório de revisão (Roteiro V13/V14). O app mostra uma prévia item a item e só grava o que você marcar.</p>\n    <div class="field" style="margin-bottom:8px"><textarea style="min-height:110px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px" placeholder="RESPOSTA DO ENGENHEIRO — ..." oninput="App.revOnTexto(this.value)">${escapeHtml(__revResp.texto)}</textarea></div>\n    <div class="ia-acoes">\n      <button class="btn btn-primary" onclick="App.revLer()">${ic(\'check\')} Ler resposta</button>\n      <button class="btn btn-secondary" onclick="App.revAbrirTxt()">${ic(\'upload\')} Abrir arquivo .txt</button>\n    </div>\n    ${revRespostaHtml()}\n    ${como(\'revisao\')}\n    ${__iaComoAberto.revisao ? `<div class="ia-explica">\n      <p><b>O que acontece ao tocar em "Ler resposta".</b> Nada é gravado. O app traduz cada linha, acha o item pelo mesmo número que o cartão da Revisão mostra (ex.: <i>403.1.1</i>, <i>T403.1</i>, <i>E403</i>) e confere com o que está no app agora. Cada item cai numa situação:</p>\n      <p><b>A aplicar</b> — vem marcado. <b>Já estava assim</b> — o app já tem esse valor; não grava de novo (aplicar a mesma resposta duas vezes não muda nada). <b>Conflito</b> — a conferência falhou: o texto do relatório não é o mesmo do app, o HRN ou o nome da tarefa no app não é o "antigo" que o relatório esperava, ou o campo já foi aplicado com outro texto. Vem desmarcado, com o motivo; só grava se você marcar. <b>Erro</b> — número que não existe no projeto, tipo desconhecido, valor de HRN fora da lista ou texto faltando; nunca grava. <b>Ignorado</b> — risco que você excluiu dos grupos aprovados, ou linha repetida. <b>Fazer manualmente</b> — separação de risco (mover risco ou criar tarefa): o app não faz isso por aqui.</p>\n      <p><b>Como grava.</b> Opção que já existe no app (<i>planilha</i>, <i>ia</i>, <i>campo</i>, <i>editado</i>) fica como o botão <i>Aplicar</i> daquela opção. Texto pronto (<i>corrigido</i>, <i>melhorado</i>, <i>livre</i>, <i>portugues</i>, <i>troca</i>, <i>biblioteca</i>, <i>propagado de…</i>) fica como <i>Aplicar meu texto</i> (Editado por você), exatamente como veio. HRN e nome da tarefa ficam como no <i>Salvar</i> de "Visualizar / editar o risco" e "Editar a tarefa"; o HRN é recalculado pelo app e passa a contar como decidido por você. A revisão de português da IA <b>não</b> roda aqui: o texto já foi aprovado palavra por palavra.</p>\n      <p><b>Antes de gravar</b> o app confere de novo todos os números, avisa se o app estiver aberto em outra aba e salva o ponto de restauração <i>Antes da revisão: &lt;título&gt;</i>. Depois relê o banco item a item, mostra o progresso do laudo antes e depois e oferece <i>Copiar relatório da aplicação</i>.</p>\n      <p>Ex.: a linha <i>410.1.1:solucao = corrigido : Eliminar a abertura…</i> grava esse texto na Solução do risco 410.1.1 como "Editado por você". A linha <i>T72.2:fe : Outro: De safra em safra -&gt; Diário</i> só grava se a Frequência da tarefa 72.2 ainda for "De safra em safra"; se já for Diário, aparece como "Já estava assim".</p>\n      <p>Não muda as medidas marcadas no risco (a seção <i>Montados pela biblioteca</i> é só registro). Resposta do modelo de teste ("MODELO V14 — TESTE") é recusada inteira.</p>\n    </div>` : ""}\n  </div>\n  ` : ""}\n  ${aba==="plaqueta" ? `', 1)]
_rev252 = novo
_ok252 = True
for _old, _new, _cnt in reversed(_PARES252):
    if _rev252.count(_new) != _cnt:
        _ok252 = False
        break
    _rev252 = _rev252.replace(_new, _old)
_rev252 = re.sub(r'const APP_BUILD = "[^"]*"', re.search(r'const APP_BUILD = "[^"]*"', orig).group(0), _rev252, count=1)
chk("so mudaram os trechos desta entrega (resto byte a byte)", (_ok252 and _rev252 == orig) or ("function revRespostaLer(" in orig))
chk("gravacao do laudo, edicao de risco/tarefa, HRN, numeracao, planilha e sincronizacao nao mudaram",
    all((f in _ENTREGA_2312 or f in _E271 or _so_funcao(novo, f) == _so_funcao(orig, f)) for f in ["laudoSet", "laudoGet", "laudoTextoFinal", "laudoTextoOriginal", "hrnDoItem", "numeracaoDoProjeto",
        "marcarHrnDecididoNaEdicao", "importarTextosLaudo", "importarHrnDaPlanilha", "salvarPontoDeRestauracao", "sincronizarIncrementalOneDrive", "sincronizarDownloadOneDrive"])
    and novo[novo.index("const BASE_IA_COLUNAS = ["):novo.index("const BASE_IA_PROMPT = [")] == orig[orig.index("const BASE_IA_COLUNAS = ["):orig.index("const BASE_IA_PROMPT = [")]
    and novo[novo.index("  salvarDraftEntidade(){"):novo.index("  /* ---------- Módulo Simplificado: menus de ação ---------- */")].replace("__infoHrnGPDAberto=false; ", "") == orig[orig.index("  salvarDraftEntidade(){"):orig.index("  /* ---------- Módulo Simplificado: menus de ação ---------- */")].replace("__infoHrnGPDAberto=false; ", ""))
_ap252 = _so_funcao(novo, "revRespostaAplicar")
_bt252 = novo[novo.index("  async revAplicarMarcados(){"):novo.index("  async revCopiarRelatorio(){")]
chk("aplicar grava so pelo laudoSet e pelos efeitos do Salvar, sem IA e sem revisao de portugues",
    "laudoSet(x.item, x.campo, x.patch);" in _ap252 and _ap252.count("revSalvarEntidade(") == 4
    and all(x not in _ap252 + _bt252 for x in ["laudoRevisarPortugues", "laudoRevisarTextoEtitulo", "getIAApiKey", "fetch("])
    and "marcarHrnDecididoNaEdicao(tipo, [antes], ent);" in _so_funcao(novo, "revSalvarEntidade")
    and "ent.atualizadoEm = agoraSync();" in _so_funcao(novo, "revSalvarEntidade"))
chk("antes de gravar: confirma, avisa outra aba, refaz a resolucao dos numeros e salva o ponto de restauracao; depois salva uma vez",
    _bt252.index("revOutrasAbasAbertas(") < _bt252.index("confirm(msg)") < _bt252.index("revRespostaPlanejar(s.lida, proj)")
    < _bt252.index('salvarPontoDeRestauracao("Antes da revisão: "') < _bt252.index("revRespostaAplicar(p, s.marcados)") < _bt252.index("await dbSet(STATE);")
    and _bt252.count("await dbSet(STATE);") == 1)
_pl252 = _so_funcao(novo, "revRespostaPlanejar")
chk("conferencia: ja estava assim, conflito, erro, ignorado, fora da lista e separacao manual",
    all(x in _pl252 for x in ['it.status = "igual"', 'conflito("', 'erro("', '"excluído pelo engenheiro"', "fora da lista RISCOS A APLICAR",
        'it.status = "manual"', "fora da lista do app", "a numeração pode ter mudado desde o relatório", "projetoArquivado(proj.id)"]))
chk("modelo de teste recusado e conflitos comecam desmarcados",
    "MODELO V14" in _so_funcao(novo, "revRespostaLer") and "res.recusada = true" in _so_funcao(novo, "revRespostaLer")
    and 'x.status === "aplicar"' in _so_funcao(novo, "revMarcadosIniciais") and "conflito" not in _so_funcao(novo, "revMarcadosIniciais"))
_ia252 = _corpoDe(novo, "screenSimplesConfigIA")
chk("bloco na aba IA logo abaixo da planilha, com Como funciona e exemplo",
    _ia252.index("Textos do laudo pela planilha") < _ia252.index("Aplicar resposta da revisão") < _ia252.index('${aba==="plaqueta"')
    and "como('revisao')" in _ia252 and "Ex.: a linha <i>410.1.1:solucao = corrigido" in _ia252 and "App.revLer()" in _ia252 and "App.revAbrirTxt()" in _ia252)
_im252 = novo.index("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO")
chk("codigo novo fora do modulo de impressao removivel", novo.index("function revRespostaLer(") < _im252 and novo.index("  async revAplicarMarcados(){") < _im252)

# ---------------------------------------------------------------------------
# 253 · Vários laudos separados (16/12/2026): fila de impressão, um PDF por área
# ---------------------------------------------------------------------------
print("\n253 · Vários laudos separados (um PDF por área)")
_ini253 = novo.find("INÍCIO DO MÓDULO DE IMPRESSÃO DO LAUDO"); _fim253 = novo.find("FIM DO MÓDULO DE IMPRESSÃO DO LAUDO")
_mod253 = novo[_ini253:_fim253]
_fora253 = novo[:_ini253] + novo[_fim253:]
chk("tudo da fila vive dentro do modulo de impressao (bloco removivel)",
    all(x in _mod253 for x in ["function lpImprimirDoc(", "let __lpFila = null;", "lpAbrirVarios(){", "async lpFilaSalvar(i){", "lpFilaFechar(){", "async lpFilaSequencia(){", "function lpVariosAjudaHtml(){"])
    and not any(x in _fora253 for x in ["lpAbrirVarios", "lpFilaSalvar", "lpImprimirDoc", "__lpFila"]))
def _trecho253(t, a, b):
    i = t.find(a); j = t.find(b, i + 1)
    return t[i:j] if i >= 0 and j > i else None
_pares253 = [("    async lpGerar(){", "    async lpImprimir(){"), ("    async lpImprimir(){", "    lpEnviarLogo(){"), ("    lpAbrirUnir(){", "    lpAplicarUnir(){"),
             ("  function laudoAlvo(){", "  function conclusaoEditadaNasUnidas(){"), ("  function nomeArquivoLaudo(", "  function tamanhoLegivel(")]
chk("lpGerar, lpImprimir, Unir areas, laudoAlvo e nomeArquivoLaudo nao mudaram",
    all(_trecho253(novo, x, y) is not None and _trecho253(novo, x, y) == _trecho253(orig, x, y) for x, y in _pares253) if "lpAbrirVarios(){" not in orig
    else all(_trecho253(novo, x, y) is not None for x, y in _pares253))
_fs253 = novo[novo.index("    async lpFilaSalvar(i){"):novo.index("    lpFilaProximo(){")]
chk("cada area sai sozinha: limpa as unidas, monta pelo lpGerar e confere que montou a area certa antes de imprimir",
    'STATE.ui.lpAreasExtra = [];' in _fs253 and "await App.lpGerar();" in _fs253
    and "STATE.ui.lpAreaId !== x.areaId" in _fs253 and _fs253.index("await App.lpGerar();") < _fs253.index("lpImprimirDoc(doc, x.arquivo, soltar);"))
chk("sai do modo de selecao, de edicao e do residual antes de montar (mesma protecao do lpImprimir)",
    "__lpModoTexto = false; STATE.ui.lpModoOcultar = false; STATE.ui.lpModoPrev = false;" in _fs253)
_ff253 = novo[novo.index("    lpFilaFechar(){"):novo.index("    /* ---------- TROCAS SÓ DESTE LAUDO ---------- */")]
chk("fechar a fila devolve a area aberta, as unidas e a conclusao escolhida; nao fecha com impressao em andamento",
    "STATE.ui.lpAreaId = f.volta.areaId; STATE.ui.lpAreasExtra = f.volta.extras; __lpConcAreaId = f.volta.conc;" in _ff253
    and "f.ocupado || __lpGerando" in _ff253)
chk("nao zera as trocas so deste laudo (lpOverZerar fora da fila)", "lpOverZerar" not in novo[novo.index("    lpAbrirVarios(){"):novo.index("    /* ---------- TROCAS SÓ DESTE LAUDO ---------- */")])
chk("nome do arquivo vem de nomeArquivoLaudo e a impressao devolve o titulo da aba",
    "arquivo: nomeArquivoLaudo(a.proj, a.area)" in novo and "document.title = tituloAntigo;" in novo[novo.index("  function lpImprimirDoc("):novo.index("  function lpVariosAjudaHtml(")])
chk("botao no painel de Ajustes, so com mais de uma area; ajuda 'i' com exemplo",
    "App.lpAbrirVarios()" in _corpoMod("telaImprimir") and "areas.length > 1 ?" in _corpoMod("telaImprimir")
    and "rep-ajuda-ex" in novo[novo.index("  function lpVariosAjudaHtml("):novo.index("  function lpVariosAjudaHtml(") + 3000]
    and novo.count("${lpVariosAjudaHtml()}") == 2)

# ---------------------------------------------------------------------------
# 254 · Sincronização pela VERSÃO do arquivo (23/12/2026): 10 correções
# ---------------------------------------------------------------------------
print("\n254 · Sincronização pela versão do arquivo")
_c254 = lambda n: _so_funcao(novo, n)
chk("1. antes de gravar o app le a nuvem: sem resposta nao grava; mais novo la, recebe em vez de enviar",
    novo.count("await onedriveConferirAntesDeGravar(") == 1
    and 'if(!r.ok) return { situacao:"falhou" };' in _c254("onedriveConferirAntesDeGravar")
    and "if(legivel && deLa > daqui){" in _c254("onedriveConferirAntesDeGravar")
    and _c254("onedriveSincronizarModulo").index("onedriveConferirAntesDeGravar(") < _c254("onedriveSincronizarModulo").index("await onedriveEnviarBlob(subpasta, blobTexto"))
chk("2. a comparacao e pela data do arquivo na nuvem; o tamanho so complementa",
    'if(!reg || !reg.mod) return "conferir";' in _c254("onedriveSituacaoDoArquivo") and 'if(reg.mod !== arq.mod) return "mudou";' in _c254("onedriveSituacaoDoArquivo"))
chk("3. conferencia geral: tudo de uma vez no botao; no automatico aos poucos, e so os suspeitos fora do Wi-Fi",
    "const CONFERIR_POR_RODADA = 250;" in novo and novo.count("await onedriveConferirVersoes(") == 2
    and "__conferirFila.filter(d=>d.suspeito).slice(0, CONFERIR_POR_RODADA_SEM_WIFI)" in _c254("onedriveConferirVersoes"))
chk("4. a pasta atual do projeto vale primeiro em area, maquina e tarefa",
    _c254("onedriveClassificarNovosSimples").count("onedriveRaizPrimeiro(") == 3)
chk("4. pacote de fotos de outra pasta nao troca foto daqui; os 3 pontos informam de onde e o pacote",
    "if(outraPasta) return false;" in _c254("onedrivePrecisaBaixarFotos")
    and all(x in novo for x in ["onedrivePrecisaBaixarFotos(itemLocal, chave, arq.tamanho, arq.caminho)", "onedrivePrecisaBaixarFotos(riscoLocal, chaveR, arq.tamanho, arq.caminho)", "onedrivePrecisaBaixarFotos(itemLocal, chave, base.tamanho, base.caminho)"]))
chk("5. foto so sobe quando muda (ids das fotos na assinatura)",
    "const idFotosAnterior = registroAnterior && registroAnterior.fotosId;" in _c254("onedriveSincronizarModulo"))
chk("6. espera 1 minuto sem edicao, no maximo 5; o botao Sincronizar e a saida do app nao esperam",
    "const ENVIO_ESPERA_EDICAO_MS = 60 * 1000;" in novo and "const ENVIO_ESPERA_MAXIMA_MS = 5 * 60 * 1000;" in novo
    and re.search(r"\(ehSimplificado && !onProgresso\) \? onedriveSepararEdicoesRecentes\((?:pendentes|celularLimitarEnvio\(pendentes, [^\n]*?\))\) : pendentes;", novo) is not None
    and "if(__envioSemEspera){ __esperandoEdicao.clear(); return pendentes; }" in novo)
chk("7. cada item conta uma vez, e checagem que falhou mantem o ultimo numero",
    "totalReceber: unicos.size + abaixo.textos," in _c254("onedriveSalvarStatusPendente") and "if(incompleta){" in _c254("onedriveSalvarStatusPendente"))
chk("8 e 9. projeto arquivado fora do recebimento rapido; reativado, recebe antes de enviar",
    "STATE.oneDriveReceberPrimeiro[String(id)] = Date.now();" in novo and "if(onedriveEsperandoReceber(item))" in novo)
chk("10. pasta antiga so deixa de ser LIDA: a rotina nao apaga nem grava nada na nuvem, e so age com tudo conferido na atual",
    all(x not in _c254("onedriveAposentarPastasAntigas") for x in ["onedriveApagarBlob", "onedriveEnviarBlob", "DELETE", "fetch("])
    and "__arvoreNuvemIncompleta || __conferirFila.length > 0" in _c254("onedriveAposentarPastasAntigas")
    and "if(!tudoNaAtual) continue;" in _c254("onedriveAposentarPastasAntigas"))
chk("copia antiga de mesmo tamanho (nomes de area trocados) e copia de conflito '(1)' nao entram no lugar do item",
    "c.tamanho === arq.tamanho && c.mod <= onedriveVersaoDesde()" in novo and novo.count(r'.replace(/ \(\d+\)$/, "")') == 2)
chk("a conferencia geral nao empurra para fora a memoria dos arquivos ja recusados (teto 4000 -> 12000)",
    "if(chaves.length > 12000){" in _c254("onedriveMarcarJaExistente") and "chaves.slice(0, chaves.length-12000)" in _c254("onedriveMarcarJaExistente"))
chk("nenhuma chamada nova que apague arquivo da nuvem",
    novo.count('method: "DELETE"') == 1 and novo.count("await onedriveApagarBlob(") == orig.count("await onedriveApagarBlob("))

# ---------------------------------------------------------------------------
# 255 · Backup entregue antes, e busca so das fotos que faltam (24/12/2026)
# ---------------------------------------------------------------------------
print("\n255 · Backup entregue antes, e busca so das fotos que faltam")
_c255 = lambda n: _so_funcao(novo, n)
chk("1. a lista do que falta e montada aqui, antes de tocar na rede, e confirmada no banco de fotos",
    _rc249.index("await fotosConferirIndice();") < _rc249.index("await buscarFotosQueFaltam(")
    and "loja.getKey(FOTO_KEY_PREFIXO + id)" in _c255("fotosConferirIndice")
    and "readwrite" not in _c255("fotosConferirIndice"))
chk("1. so abre a pasta que leva ao item, pelo codigo do nome",
    "if(idBateComSufixo(id, suf)) proximo.push(" in _c255("buscaFotosLocalizar"))
chk("2. o arquivo e entregue antes da busca; o segundo tem outro nome",
    _ex249.index("entregar(res, filename, null);") < _ex249.index("App.recuperarFotosPerdidas(0, true)")
    and 'filename.replace(".json", "_com_fotos_devolvidas.json")' in _ex249)
chk("3. Parar corta a espera na hora",
    'ctl.sinal.addEventListener("abort", cortar);' in _c255("buscaFotosComPrazo") and 'fim(erro, new Error("parado"))' in _c255("buscaFotosComPrazo"))
chk("4. todo pedido tem prazo, e a busca inteira tem limite: 3 min sozinha, 20 min pelo botao",
    "const BUSCA_FOTOS_LIMITE_AUTO_MS = 3 * 60 * 1000;" in novo and "const BUSCA_FOTOS_LIMITE_MANUAL_MS = 20 * 60 * 1000;" in novo
    and _c255("__buscaFotosPedir").count("buscaFotosComPrazo(") == 3 and _c255("__buscaFotosPedir").count("fetch(") == 1
    and "buscaFotosControle(automatico ? BUSCA_FOTOS_LIMITE_AUTO_MS : BUSCA_FOTOS_LIMITE_MANUAL_MS)" in _rc249)
chk("5. o que ja foi procurado e nao existe espera 7 dias na automatica (1 dia se ainda pode subir do outro aparelho)",
    "const BUSCA_FOTOS_REPETIR_MS = 7 * 24 * 60 * 60 * 1000;" in novo and "const BUSCA_FOTOS_REPETIR_ESPERANDO_MS = 24 * 60 * 60 * 1000;" in novo)
chk("6. o painel mostra a pasta lida e o item baixado",
    "(texto, feito, total)=> progressoAtualizar(feito, total, texto)" in _rc249)
chk("a busca so LE a nuvem: nao grava nem apaga nada la",
    all(x not in "".join(_c255(n) for n in ["__buscaFotosPedir", "buscaFotosPedir", "buscaFotosListar", "buscaFotosBaixar", "buscaFotosLocalizar", "buscarFotosQueFaltam", "encaixarPacoteDeFotos"])
        for x in ["PUT", "DELETE", "PATCH", "onedriveEnviarBlob", "onedriveApagarBlob"]))
chk("o motor de sincronizacao nao foi tocado",
    all(_so_funcao(novo, f) == _so_funcao(orig, f) for f in ["onedriveListarFilhosEmLote", "onedriveListarArvore", "onedriveBaixarTexto", "onedriveObterToken",
        "onedriveSincronizarModulo", "onedriveMesclarItemNovo", "__onedriveMesclarItemNovoInterno", "completarFotosDeItem", "onedriveBaixarPendentes",
        "onedriveClassificarNovosSimples", "onedrivePrecisaBaixarFotos", "marcarFotosPendentesParaEnvio", "separarFotosDoItem", "sincronizarIncrementalOneDrive", "sincronizarDownloadOneDrive"])
    or "function fotosItensQueFaltam(" in orig)
chk("foto que nunca chegou da nuvem tambem conta como falta no backup, e aparece no resumo",
    'if(falta === "esperando"){ esperando++;' in _c255("backupV2EmBlobs") and "com as fotos só na nuvem</b>" in _c255("backupResumoHtml")
    and "const faltas = (r) => r.foraN + r.marcados + r.esperando;" in _ex249)
chk("a ajuda 'i' do backup explica o arquivo que sai primeiro, o segundo e o prazo, com exemplo",
    "O arquivo é entregue assim que fica pronto." in novo and "com_fotos_devolvidas</i>" in novo and "Exemplo: <i>3 fotos voltaram da nuvem, em 2 itens." in novo)

print("\n[256] leitura unica da nuvem; exclusao que nao vence (24/12/2026)")
import re as _re256
def _funcoes256(txt):
    """nome -> corpo de cada funcao de primeiro nivel (ate a linha que comeca com })."""
    d = {}
    for m in _re256.finditer(r"^(?:async )?function (\w+)\(", txt, _re256.M):
        f = txt.find("\n}", m.start()); l = txt.find("\n", m.start())
        linha = txt[m.start():l]
        d[m.group(1)] = linha if linha.rstrip().endswith("}") and linha.count("{") == linha.count("}") else txt[m.start():f + 2]
    return d
if _ENTREGA_2412:
    _fo, _fn = _funcoes256(orig), _funcoes256(novo)
    _mudou = {n for n in _fo if _fn.get(n) != _fo[n]}
    chk("NENHUMA funcao alem das previstas mudou, e nenhuma sumiu", _mudou == _ENTREGA_2412, "a mais: %s | a menos: %s" % (sorted(_mudou - _ENTREGA_2412), sorted(_ENTREGA_2412 - _mudou)))
    chk("so entraram as funcoes desta entrega", set(_fn) - set(_fo) == {"onedriveRaizSimplificado", "onedriveLerNuvem", "onedriveLeituraServe", "onedriveLeituraGuardada", "onedriveEsquecerLeitura",
        "onedriveUsarLeitura", "onedriveRelerPastasQueFalharam", "onedriveAplicarNaArvore", "onedriveAnotarNaLeitura", "onedriveAnotarGravacao", "textoLeituraNuvem", "onedrivePrecisaLerAoAbrir",
        "lapideGuardada", "itensQueVoltaram", "nomeDoItemQueVoltou", "caminhoDoItemQueVoltou", "manterItemQueVoltou", "tirarItemQueVoltou", "voltaramHtml"}, str(sorted(set(_fn) - set(_fo))))
chk("quem APAGA continua com o prazo de 120 dias; quem RECUSA copia velha usa a exclusao de qualquer idade",
    "lapideDe(tipo+\":\"+item.id)" in _so_funcao(novo, "__lapidesRemoviveis") and "lapideGuardada" not in _so_funcao(novo, "__lapidesRemoviveis")
    and "lapideGuardada" not in _so_funcao(novo, "exclusaoConfirmadaPeloUsuario") and "const ts = lapideGuardada(chave);" in _so_funcao(novo, "lapideVenceDadosRemotos")
    and "Date.now() - ts" in _so_funcao(novo, "lapideDe"))
chk("as exclusoes antigas nao sao mais descartadas", "delete STATE.exclusoesConfirmadas[" not in _so_funcao(novo, "registrarLapidesExclusao"))
chk("a leitura so LE: nao grava, apaga nem transfere item", all(x not in _so_funcao(novo, f) for f in ["onedriveLerNuvem", "onedriveRelerPastasQueFalharam", "onedriveAplicarNaArvore", "onedriveAnotarGravacao"]
    for x in ["fetch(", "onedriveEnviarBlob", "onedriveApagarBlob", "projetosSimples", "marcarAlterado"]))
chk("leitura reaproveitada traz junto as falhas dela", all(x in _so_funcao(novo, "onedriveUsarLeitura") for x in ["__arvoreNuvemIncompleta = l.incompleta;", "new Set(l.falhadas)", "__falhaNuvemSemCaminho = l.semCaminho;"]))
chk("ciclo de 2 minutos e varredura de 30 minutos com os mesmos intervalos",
    [l for l in novo.split("\n") if "INTERVALO_FULLSCAN_SEGURANCA_MS =" in l] == [l for l in orig.split("\n") if "INTERVALO_FULLSCAN_SEGURANCA_MS =" in l])
chk("a lista do que voltou vem depois do painel e antes do botao", re.search(r"  \$\{syncPainelHtml\(\)\}\n(?:  \$\{\w+\(\)\}\n)*  \$\{voltaramHtml\(\)\}\n  <button class=\"btn btn-onedrive", novo) is not None)
chk("a ajuda 'i' explica a leitura e a lista, com exemplo", 'id="ajudaLendoNuvem"' in novo and 'id="ajudaVoltaram"' in novo
    and "Exemplo: um projeto com 3 mil pastas" in novo and "Exemplo: um risco repetido, excluído em agosto" in novo)

print("\n[257] foto nova nao e 'mesmo conteudo' (24/12/2026)")
if "function onedriveFotosIguaisAsEnviadas(" not in orig and "function receberSozinhoAqui(" not in novo:
    _f7o, _f7n = _funcoes256(orig), _funcoes256(novo)
    chk("so a conta de pendentes e o inicio do envio mudaram", {n for n in _f7o if _f7n.get(n) != _f7o[n]} == {"onedriveEstimarPendentesUpload", "onedriveSincronizarModulo"},
        str(sorted(n for n in _f7o if _f7n.get(n) != _f7o[n])))
    chk("so entraram as 2 funcoes da correcao", set(_f7n) - set(_f7o) == {"onedriveFotosIguaisAsEnviadas", "onedriveResgatarFotosParaTras"})
chk("a conta so acerta o carimbo quando texto E fotos ja subiram",
    novo.count("onedriveConteudoJaEnviado(item, registro) && onedriveFotosIguaisAsEnviadas(item, registro)") == 1)
chk("o resgate nao apaga, nao grava na nuvem e nao mexe no item", all(x not in _so_funcao(novo, "onedriveResgatarFotosParaTras")
    for x in ["onedriveEnviarBlob", "onedriveApagarBlob", "delete ", "it.dados =", "it.atualizadoEm ="]))

print("\n[258] celular so envia; recebe quando a pessoa pede (24/12/2026)")
if _ENTREGA_CEL:
    _f8o, _f8n = _funcoes256(orig), _funcoes256(novo)
    _m8 = {n for n in _f8o if _f8n.get(n) != _f8o[n]}
    chk("NENHUMA funcao alem das previstas mudou, e nenhuma sumiu", _m8 == _ENTREGA_CEL, "a mais: %s | a menos: %s" % (sorted(_m8 - _ENTREGA_CEL), sorted(_ENTREGA_CEL - _m8)))
    _novas258 = {"__fotosDoPacote", "__listaDestinoDoDescritor", "__lsGravar", "__lsLer", "__lsObj", "celularChaveHtml", "celularLimitarEnvio", "celularSoEnvia",
    "celularSyncHtml", "chkBaixarFotosPorId", "chkContarFotos", "chkNovidadeAnotar", "chkNovidadeAnotarNome", "chkNovidades", "chkNovidadesContar", "chkSepararEmEdicao",
    "chkSyncJuntarEsquecido", "chkSyncResgatarTexto", "chkSyncRodarSoEnvio", "chkTsDoNome", "chkVistoTs", "chkViuDe", "chkViuFalta", "chkViuSomar",
    "contarDados", "dadosHoje", "exclusaoManterPais", "fotosAntesDeEncaixar", "fotosDaquiAntesDoPacote", "fotosDaquiQueNaoForam", "fotosDevolverAsDaqui", "fotosIdsDoItemVivo",
    "fotosIdsDoTexto", "fotosJuntarPacotes", "fotosNaoEnviadas", "fotosPorNoItem", "fotosTirarTrocadasLa", "fotosTrazerAsQueFaltam", "guardadosHtml", "guardadosLista",
    "guardadosResolver", "guardadosRotulo", "guardadosValorAtual", "guardadosValorTexto", "juntarAnotarContida", "juntarAnotarEnvio", "juntarCamposDe", "juntarCamposMudados",
    "juntarChave", "juntarComparar", "juntarConhece", "juntarDecidido", "juntarDesde", "juntarEsquecerSolta", "juntarFotosFicaramParaTras", "juntarGrupoDoLaudo",
    "juntarGuardados", "juntarHistorico", "juntarItemLocal", "juntarLerCampos", "juntarListaDeTrocas", "juntarMarcarBase", "juntarMesmoLugar", "juntarMudouDepois",
    "juntarNaoVoltar", "juntarPaisBatemComPasta", "juntarPontoEmComum", "juntarPorValores", "juntarPrepararBases", "juntarRegistroDe", "juntarResumo", "juntarSemHistoria",
    "juntarSoltarBase", "juntarTexto", "juntarUnidades", "juntarVazio", "juntarVersoesVistas", "juntarVistasDoAutor", "juntarVoltarBase", "novidadesAvisar",
    "novidadesAvisoHtml", "novidadesDepoisDeLerTudo", "novidadesDeveMostrar", "novidadesEmDia", "novidadesHerdar", "novidadesLeuTudo", "novidadesMarcadorAndou", "novidadesPodeAvisar",
    "novidadesPrepararLeitura", "novidadesResumoTexto", "novidadesSelar", "novidadesSeloAqui", "onedriveAcertarMarcaDeFotos", "onedriveAcertarPaisDasFotos", "onedriveAcharFotosDoItem", "onedriveAnotarFotosDeOutraPasta",
    "onedriveAtualizarNovidades", "onedriveAtualizarNovidadesJa", "onedriveBaixarNovidades", "onedriveConferirEnderecoAntigo", "onedriveConferirFotosAnunciadas", "onedriveConferirNovidades", "onedriveConferirPacoteDeFotos", "onedriveContarNovidades",
    "onedriveCopiaAntigaSemNovidade", "onedriveDevolverParaFila", "onedriveEntradaArquivada", "onedriveEsquecerPacotesNaoBaixados", "onedriveExclusaoAindaVale", "onedriveFilaSaudavel", "onedriveFotosContinuamLa", "onedriveFotosDaOutraPasta",
    "onedriveFotosFicaramNaOutra", "onedriveFotosPorCima", "onedriveFotosPorCimaNaArvore", "onedriveFotosQueSairam", "onedriveGuardarNovidades", "onedriveItemIncompletoDeFotos", "onedriveJuntarEdicoes", "onedriveJuntarFotosDeOutraPasta",
    "onedriveLembrarFotosDaqui", "onedriveLerCorpo", "onedriveLevarParaOLugarNovo", "onedriveMudancaPelaMetade", "onedrivePaiMovido", "onedriveProcurarItemMovido", "onedriveReceberPorInteiro", "onedriveStatusParaTela",
    "onedriveTamanhoDoLido", "onedriveTamanhoNaNuvem", "onedriveTrazerPais", "receberSozinhoAqui"}
    chk("so entraram as funcoes desta entrega", set(_f8n) - set(_f8o) == _novas258, str(sorted((set(_f8n) - set(_f8o)) ^ _novas258)))
    chk("so estas funcoes novas podem apagar na nuvem (o fim de uma mudanca de lugar e o arquivo de item excluido)",
        {n for n in _novas258 if re.search(r"onedriveApagarBlob\(|T\.apagar\(", _f8n[n])} <= {"onedriveConferirEnderecoAntigo", "onedriveApagarCopiaAntiga"},
        str(sorted(n for n in _novas258 if re.search(r"onedriveApagarBlob\(|T\.apagar\(", _f8n[n]))))
    chk("nenhuma funcao nova zera projeto, area, maquina, tarefa ou risco",
        all(not re.search(r"\.(?:projetosSimples|areas|maquinas|tarefas|riscos)\s*=\s*\[\]", _f8n[n]) for n in _novas258))
def _c258(n): return _so_funcao(novo, n)
chk("o computador sempre recebe sozinho; o celular so com a chave ligada",
    "return ehComputadorDeMesa() || __lsLer(CHAVE_RECEBER_SOZINHO) === \"1\";" in _c258("receberSozinhoAqui") and "return !receberSozinhoAqui();" in _c258("celularSoEnvia"))
chk("a consulta de novidades so PERGUNTA: nao le item, foto nem pasta",
    all(x not in _c258(f) for f in ["onedriveConferirNovidades", "onedriveAtualizarNovidades", "onedriveAtualizarNovidadesJa", "onedriveContarNovidades"]
        for x in ["onedriveBaixarTexto(", "onedriveLerTextoComSituacao(", "onedriveListarArvore(", "onedriveLerNuvem(", "sincronizarDownload"]))
chk("sem a lista gravada em disco, o marcador da nuvem nao anda",
    _c258("onedriveAtualizarNovidadesJa").index("await dbSet(STATE)") < _c258("onedriveAtualizarNovidadesJa").index("onedriveDeltaSalvarLink(r.novoLink"))
chk("no celular o trabalho de campo sobe em qualquer rede e nao espera a varredura",
    novo.count("if(celularSoEnvia()) return true;") == 1 and novo.count("if(celularSoEnvia()) return false;") == 2)
chk("as exclusoes continuam chegando sozinhas no ciclo automatico, tambem no celular",
    "await onedriveSincronizarLapides(!!onProgresso);" in _c258("sincronizarIncrementalOneDrive"))
chk("todo texto e conferido na nuvem antes de ser gravado, e leva as versoes que o autor ja viu",
    "await onedriveConferirAntesDeGravar(" in _c258("onedriveSincronizarModulo") and "juntarMarcarBase(corpoTexto, regBase)" in _c258("onedriveSincronizarModulo")
    and "c.__viu = juntarVersoesVistas(reg);" in _c258("juntarMarcarBase"))
chk("as marcas do envio nao ficam no item", "delete dados.__baseEm; delete dados.__viu;" in _c258("__onedriveMesclarItemNovoInterno"))
chk("a marca de 'enviado' sai antes da espera da rede (o que se digita durante o envio sobe depois)",
    _c258("onedriveSincronizarModulo").index("const camposDaqui =") < _c258("onedriveSincronizarModulo").index("await onedriveConferirAntesDeGravar(")
    and "sigc: sigConteudo" in _c258("chkSyncEnviar") and _c258("chkSyncEnviar").index("sigConteudo = chkSyncSig(") < _c258("chkSyncEnviar").index("await "))
chk("foto que nao chegou a subir volta para a fila mesmo se o app fechar entre o texto e a foto",
    "fotosDaquiQueNaoForam(descritor.tipo, dados, anterior)) registro.fotosPendentes = true;" in _c258("onedriveRegistrarAssinaturaDeDownload"))
chk("foto tirada durante a leitura do pacote nao e trocada pelo retrato antigo",
    novo.count("fotosPorNoItem(item.tipo, item.dados,") == 0 and novo.count("fotosPorNoItem(item.tipo, { ...soFotos, id:item.dados.id }, juntas);") == 2)
chk("texto digitado numa linha durante a leitura nao e trocado pelo da nuvem", "chkSyncSig(chkSyncVista(" in _c258("chkSyncEntidade"))
chk("ajudas 'i' novas, cada uma com exemplo", all(('id="%s"' % i) in novo and "Exemplo" in novo[novo.index('id="%s"' % i):][:2200] for i in ["ajudaNovidades", "ajudaCelularSync", "ajudaGuardados"]))
chk("texto de linha que ficou preso na versao anterior: a conferencia so devolve para a fila, nao apaga nem grava",
    all(x not in _c258("chkSyncResgatarTexto") for x in ["T.", "delete ", "obj.", "atualizadoEm"]) and novo.count("  chkSyncResgatarTexto(sy, res);") == 2)
chk("foto por subir impede dar o item como 'mesmo conteudo' ao reler o texto da nuvem",
    "const mesmo = !fotoPorSubir && onedriveConteudoComparavel(dados)" in _c258("onedriveFecharConferencia") and "fotosNaoEnviadas(local, anterior) !== false" in _c258("onedriveFecharConferencia"))
chk("sem foto aqui, o pacote da nuvem nao vira 'conhecido'; com foto por subir, a marca de que faltam as de la fica",
    _c258("onedrivePrecisaBaixarFotos").index("if(!separarFotosDoItem(itemLocal).tinhaFotos || conhecido === tamanhoRemoto) return false;") < _c258("onedrivePrecisaBaixarFotos").index('onedriveAnotarTamanho(chave, "tamanhoFotos", tamanhoRemoto);')
    and "if((fotoPorSubir || reg.fotosSemBase) && !outraPasta) return true;" in _c258("onedrivePrecisaBaixarFotos"))
chk("copia de outra pasta escrita sem ver a versao daqui, com foto daqui: a data sobe para os outros procurarem a foto",
    "res.difere || fotosDaqui || semFotosLa || semVerFotos;" in _c258("onedriveJuntarEdicoes"))
chk("tamanho de pacote so visto na lista fica marcado como nao conferido, e a marca atravessa o envio do texto",
    _c258("onedrivePrecisaBaixarFotos").index('onedriveAnotarTamanho(chave, "tamanhoFotos", tamanhoRemoto);') < _c258("onedrivePrecisaBaixarFotos").index("visto.fotosSemBase = true;")
    and "registroAnterior.fotosSemBase && !fotosSubiram) registroNovo.fotosSemBase = true;" in _c258("onedriveSincronizarModulo"))
chk("lista guardada da nuvem so vale como prova de foto enviada quando o pacote de la ja foi lido",
    "(registroAnterior.fotosAConferir || registroAnterior.fotosSemBase || registroAnterior.fotosOutroEndereco)) && onedriveFotosJaExistemNaNuvem(item, soFotos)" in _c258("onedriveSincronizarModulo"))
chk("item que troca de pasta sem ter lido o pacote de fotos da anterior: o pacote fica anotado, depois da conferencia",
    "regDele.fotosSemBase" in _c258("onedriveMesclarItemNovo") and _c258("onedriveMesclarItemNovo").index("onedriveFecharConferencia(descritor, dados)") < _c258("onedriveMesclarItemNovo").index("onedriveFotosFicaramNaOutra(chaveAntes"))
chk("foto daqui que o pacote do lugar novo nao trouxe e procurada no pacote antigo",
    "onedriveFotosQueSairam(chaveFotos, descritor.alvoTipo, fotosAntes" in _c258("onedriveMesclarItemNovo") and "onedriveLembrarFotosDaqui(registro, anterior)" in _c258("onedriveFecharConferencia") and "onedriveLembrarFotosDaqui(registro, anterior)" in _c258("onedriveRegistrarAssinaturaDeDownload"))
chk("copia da pasta antiga so e apagada da nuvem depois de conferida, e so se for versao conhecida",
    _c258("onedriveSincronizarModulo").index("onedriveCopiaAntigaSemNovidade(item, registroAnterior") < _c258("onedriveSincronizarModulo").index("await onedriveApagarBlob(subpastaAntiga, arquivoAntigo);")
    and "if(!la.ok) return false;" in _c258("onedriveCopiaAntigaSemNovidade") and "juntarVersoesVistas(reg).includes(ts)" in _c258("onedriveCopiaAntigaSemNovidade"))
chk("item que mudou de lugar: o texto vai (ou e conferido) no lugar novo antes de a copia antiga sair, mesmo com a data em dia",
    "let textoPrecisaSubir = !registroAnterior || mudouDeEndereco || registroAnterior.atualizadoEm !== item.atualizadoEm;" in _c258("onedriveSincronizarModulo"))
chk("mudanca de lugar com as fotos ainda por ir nao e dada por terminada quando o proprio texto e relido",
    _c258("onedriveMesclarItemNovo").index("onedriveMudancaPelaMetade(descritor, dados, itemAntes, regDele)) return false;") < _c258("onedriveMesclarItemNovo").index("onedriveRegistrarAssinaturaDeDownload("))
chk("pacote de fotos gravado por cima no mesmo instante e percebido pelo aviso rapido (celular e PC) e pela leitura completa",
    "onedriveFotosPorCima(relevantes);" in _c258("onedriveGuardarNovidades") and "onedriveFotosPorCimaNaArvore(arvore);" in _c258("onedriveLerNuvem")
    and "reg.fotosMod" in _c258("onedriveFotosPorCima") and novo.count("onedriveFotosPorCima(relevantes);") == 2)
chk("risco movido em dois aparelhos: sem saber o lugar em comum, vale o mais recente",
    "if(movidoLa && ((!movidoAqui && !semLugarBase) || tsR > tsL)){" in _c258("onedriveJuntarEdicoes"))
chk("texto relido pelo proprio envio na pasta nova: o pacote de fotos da pasta anterior, ainda por ler, fica anotado",
    _c258("onedriveJuntarEdicoes").index("const regDaPasta = onedriveAssinaturaDe(chave)") < _c258("onedriveJuntarEdicoes").index("onedriveRegistrarAssinaturaDeDownload(descritor, remoto);") < _c258("onedriveJuntarEdicoes").index("onedriveFotosFicaramNaOutra(chave, descritor.tipo, porLer);"))
chk("a lista guardada da nuvem so vale como prova da foto se o pacote ainda estiver la",
    "&& await onedriveFotosContinuamLa(item, subpasta, soFotos)){" in _c258("onedriveSincronizarModulo") and "return !!la.ok && la.tamanho ===" in _c258("onedriveFotosContinuamLa"))
chk("versao em comum: se o autor nao viu alguma versao daqui, o ponto em comum e anterior a ela",
    "naoVista = h.reduce(" in _c258("juntarPontoEmComum") and "if(naoVista < comum) comum = v.reduce(" in _c258("juntarPontoEmComum"))
chk("foto trocada no outro aparelho: a antiga so sai daqui se la nao esta mais, se a nova esta e se nao ha foto daqui por subir",
    "|| la.has(id)) return true;" in _c258("fotosTirarTrocadasLa") and "if(!g.nadaPorSubir ||" in _c258("fotosTirarTrocadasLa") and "if(v2.has(x)) return true;" in _c258("fotosTirarTrocadasLa")
    and _c258("fotosTrazerAsQueFaltam").index("fotosTirarTrocadasLa(g, pacote)") < _c258("fotosTrazerAsQueFaltam").index("const faltam"))

print("\n=== 259. FILA DA IA: PEDIDO E RESPOSTA PELO ONEDRIVE (26/12/2026) ===")
_f259 = novo[novo.index("INÍCIO DA FILA DA IA"):novo.index("/* FIM DA FILA DA IA */")]
chk("a fila escreve so na pasta IA, irma de Backup, e nao apaga nada na nuvem",
    'const IA_FILA_PASTA = "IA";' in _f259 and _f259.count("onedriveEnviarBlob(") == _f259.count("onedriveEnviarBlob(IA_FILA_PASTA + ")
    and all(x not in _f259 for x in ["onedriveApagarBlob", "SUBPASTA_BACKUP", "DELETE"]))
chk("nada do que se sabe da fila entra no STATE nem no backup",
    "STATE.iaFila" not in novo and "STATE.ui.iaFila" not in novo and "localStorage.setItem(IA_FILA_LOCAL" in _f259)
chk("a resposta entra pelas portas de sempre, com ponto de restauracao antes, e so depois o pedido encerra",
    "importarPlanilhaIADeVerdade(x.file, true)" in _f259 and ("lclRevisaoGuardarPendente(l, r.itens, r.notas)" in _f259 or "lclRevisaoGuardarPendente(l, r.itens, r.notas, r.carac)" in _f259)
    and "laudoSet(" not in _f259 and "lclRevisaoAplicarItens" not in _f259
    and _f259.index("salvarPontoDeRestauracao(") < _f259.index("importarPlanilhaIADeVerdade(x.file, true)") < _f259.index('iaFilaMarcar(x.id, "importado")'))
chk("a importacao pela planilha a mao continua criando o proprio ponto",
    'if(!jaTemPonto) try{ await salvarPontoDeRestauracao("Antes de importar a planilha da IA"); }catch(e){}' in novo
    and novo.count("importarPlanilhaIADeVerdade(file)") >= 2)
chk("o aviso nao entra na frente de formulario nem de janela aberta",
    all(x in _so_funcao(novo, "iaFilaPodeAvisar") for x in ["overlayRoot", "laudoViewer", "TEXTAREA", "form|preencher", "__sincronizandoAgora"]))
chk("sozinho, so consulta com pedido em aberto (ou uma vez por abertura)",
    'if(iaFilaHoraDeConferir(Date.now(), voltou))' in _so_funcao(novo, "iaFilaConferirSozinha")
    and 'if(!ab.length) return (!__iaFila.leu || ehComputadorDeMesa()) && passou >= 10 * 60000;' in _so_funcao(novo, "iaFilaHoraDeConferir"))
chk("motor de sincronizacao intocado",
    all(_sem263(_corpoDe(novo, f)) == _sem263(_corpoDe(orig, f)) for f in ["onedriveSincronizarModulo", "onedriveEnviarBlob", "onedriveListarFilhos", "onedriveBaixarTexto", "chkSyncEnviar", "chkSyncRodar"]))   # 27/12/2026: chkSyncRodar ganhou uma linha (secao 263)
chk("a ajuda do celular nao promete envio garantido ao sair",
    "ou na hora em que sai do app" not in novo and "deixe o app aberto até o envio terminar" in novo)

print("\n=== 260. FALHA DE ENVIO JA RESOLVIDA SAI DA TELA (26/12/2026) ===")
_f260 = {f: _so_funcao(novo, f) for f in ["syncUltimaFalha", "syncFalhasNaoResolvidas", "syncChaveDoEvento"]}
chk("o quadro vermelho e o selo do topo reconhecem o item pela mesma chave",
    "syncChaveDoEvento(ev)" in _f260["syncUltimaFalha"] and "syncChaveDoEvento(ev)" in _f260["syncFalhasNaoResolvidas"])
chk("arquivo de nome repetido (_maquina.json) so conta como o mesmo item se o caminho for o mesmo",
    '/^(fotos_)?_/.test(nome) ? "|" + (ev.caminho || "")' in _f260["syncChaveDoEvento"])
chk("as tres so leem: nao gravam no historico, no STATE nem no aparelho",
    all(x not in c for c in _f260.values() for x in ["STATE.logSincronizacao =", ".unshift(", ".splice(", "dbSet(", "localStorage", "marcarAlterado"]))
chk("motor de sincronizacao intocado pela correcao do aviso",
    all(_corpoDe(novo, f) == _corpoDe(orig, f) for f in ["registrarEventoSync", "registrarFalhaLocalSync", "onedriveSincronizarModulo", "onedriveEnviarBlob", "onedriveSincronizarConfigIA", "onedriveSincronizarLapides", "sincronizarIncrementalOneDrive"]))

print("\n=== 261. AVISO DO CELULAR NAO ESCONDE A LEITURA COMPLETA (27/12/2026) ===")
_f261 = {f: _so_funcao(novo, f) for f in ["novidadesLeituraCompleta", "novidadesFaltaLerTudo", "novidadesAvisoHtml", "celularSyncHtml", "onedriveContarNovidades", "novidadesDepoisDeLerTudo"]}
chk("falta ler tudo vem antes do numero anunciado, no aviso e no cartao",
    '${falta ? "Falta receber a lista da nuvem"' in _f261["novidadesAvisoHtml"] and '${c.precisaLer ? "Falta receber a lista da nuvem"' in _f261["celularSyncHtml"])
chk("a anotacao da leitura completa so vira sim no fim de uma leitura que recebeu tudo",
    novo.count('__lsGravar(CHAVE_LEU_TUDO') == 2 and '__lsGravar(CHAVE_LEU_TUDO, "1")' in _f261["novidadesDepoisDeLerTudo"]
    and _f261["novidadesDepoisDeLerTudo"].index('if(!novidadesLeuTudo("s")) return;') < _f261["novidadesDepoisDeLerTudo"].index("CHAVE_LEU_TUDO"))
chk("a anotacao e so para o aviso: fica no aparelho, fora do STATE, e nenhuma decisao de envio ou recebimento a consulta",
    novo.count("novidadesFaltaLerTudo(") == 2 and novo.count("novidadesLeituraCompleta(") == 2
    and "novidadesFaltaLerTudo()" in _f261["onedriveContarNovidades"] and "STATE.oneDriveLeuTudo" not in novo
    and all(x not in _f261[f] for f in ["novidadesLeituraCompleta", "novidadesFaltaLerTudo"] for x in ["dbSet(", "marcarAlterado", "STATE.ultimoFullScanSegurancaEm ="]))
chk("motor de sincronizacao intocado pela correcao do aviso do celular",
    all(_so_funcao(novo, f) and _so_funcao(novo, f) == _so_funcao(orig, f) for f in ["onedriveSincronizarAgora", "sincronizarDownloadOneDrive", "sincronizarDownloadOneDriveUmaPassada", "sincronizarIncrementalOneDrive", "onedriveSincronizarModulo",
        "onedriveConferirNovidades", "onedriveDeltaProcessarFila", "onedriveMesclarItemNovo", "onedriveConferirVersoes", "novidadesEmDia", "novidadesHerdar", "novidadesLeuTudo", "novidadesSelar", "onedriveEstimarPendentesUpload", "celularLimitarEnvio"]))

print("\n=== 262. REVISAO DO LAUDO NO CELULAR (27/12/2026) ===")
_item_n, _item_o = _so_funcao(novo, "screenSimplesLaudoItem"), _so_funcao(orig, "screenSimplesLaudoItem")
_tela262 = lambda s: (s.replace(' id="laudoPlrCard"', "")   # 30/12/2026: endereco para o aviso do PLr rolar ate o cartao
      .replace("  if(pos >= 0) __laudoOrdem = { rid:item.risco.id, ids:lista.map(x=> x.risco.id) };\n  const temOutraPendente = !!laudoRidProximoPendente(item.risco.id);\n  const cel = laudoTelaCelular();\n", "  const temOutraPendente = laudoPosProximaPendente(lista, pos) >= 0;\n")
      .replace("${cel ? laudoTopoCelularHtml(item, { lista, pos, trilha, nomeRisco, hrn, metaHrn, nFotos:fotos.length }) : `", "")
      .replace("    </div>\n  </div>`}\n", "    </div>\n  </div>\n", 1)
      .replace("${fotos.length && !cel? ", "${fotos.length? "))
chk("computador: a tela do risco e montada pelo mesmo codigo de antes; o celular so entra no lugar do cabecalho e tira o botao redondo",
    len(_item_o) > 2000 and _tela262(_item_n) == _tela262(_item_o))
chk("as barras do celular so aparecem depois de laudoTelaCelular()",
    novo.count("laudoRodapeCelularHtml(") == 2 and novo.count("laudoTopoCelularHtml(") == 2
    and 'if(s==="simples-laudo-item" && laudoTelaCelular()){' in _corpoDe(novo, "bottomNavS") and 'const compacta = s==="simples-laudo-item" && laudoTelaCelular();' in _corpoDe(novo, "topBarS"))
_apl = novo[novo.index("\n  laudoAplicarEProximo(rid){"):]
_apl = _apl[:_apl.index("\n  },")]
chk("aplicar e ir para o proximo confirma antes e grava pela mesma funcao de sempre",
    _apl.index("laudoAbrirConfirmacao(") < _apl.index("App.laudoAprovarLinha(rid)") and _apl.count("App.laudoAprovarLinha(") == 1
    and all(x not in _apl for x in ["laudoSet(", "laudoValidar(", "st:"]))
chk("gravacao dos textos do laudo intocada",
    all(_so_funcao(novo, f) and _so_funcao(novo, f) == _so_funcao(orig, f) for f in ["laudoSet", "laudoGet", "laudoTextoFinal", "laudoCamposAguardandoDaLinha", "laudoCamposPendentesModo", "laudoLinhaPendente", "laudoBlocoCampo", "laudoFiltrar", "laudoListaAtual"])
    and all(novo.replace(_LINHA271, "")[novo.replace(_LINHA271, "").index("\n  " + a):][:900].split("\n  },")[0] == orig.replace(_LINHA271, "")[orig.replace(_LINHA271, "").index("\n  " + a):][:900].split("\n  },")[0] for a in ["async laudoAprovarLinha(", "laudoAplicarLinhaModo(", "laudoIrPara("]))
chk("sincronizacao intocada pela revisao no celular",
    all(_so_funcao(novo, f) and _so_funcao(novo, f) == _so_funcao(orig, f) for f in ["onedriveSincronizarAgora", "sincronizarDownloadOneDrive", "sincronizarDownloadOneDriveUmaPassada", "onedriveConferirVersoes", "onedriveMesclarItemNovo", "onedriveEnviarBlob", "journalGravarItem"]))

print("\n=== 263. LINHA DE VIDA SEM SETOR NA NUVEM (27/12/2026) ===")
chk("motor das Linhas de Vida so ganhou as quatro linhas da correcao",
    all(_so_funcao(novo, f) and _sem263(_so_funcao(novo, f)) == _sem263(_so_funcao(orig, f)) for f in ["chkNovidadesContar", "chkSyncBaixar", "chkSyncEntidade", "chkSyncRodar"])
    and all(_so_funcao(novo, f) and _so_funcao(novo, f) == _so_funcao(orig, f) for f in ["chkSyncEnviar", "chkSyncConflito", "chkSyncAplicar", "chkSyncApagarRemoto", "chkSyncRemoverLocal", "chkSyncRodarSoEnvio", "chkSyncSingleton", "chkSyncParseNomes",
        "chkSyncRegistrarRemocao", "chkSyncMesclarRemovidos", "onedriveSincronizarChecklist", "onedriveBaixarNovidades", "onedriveMesclarItemNovo", "onedriveSincronizarAgora", "sincronizarDownloadOneDriveUmaPassada"]))
_f263 = "".join(_so_funcao(novo, f) for f in ["chkTemLugar", "chkSemLugarAinda", "chkSemLugarAnotar", "chkSemLugarPodar", "chkSemLugarLista", "chkSemLugarRecuperar", "chkSemLugarHtml"])
chk("nenhuma rotina da correcao apaga arquivo ou registra exclusao sozinha",
    len(_f263) > 3000 and all(x not in _f263 for x in [".apagar(", "chkSyncApagarRemoto", "chkSyncRegistrarRemocao", "sy.removidos["+"n.id] ="]))
_ex263 = novo[novo.index("\n  chkSemLugarExcluir(chave){"):]
_ex263 = _ex263[:_ex263.index("\n  },")]
chk("excluir da nuvem pergunta antes de registrar a exclusao, e so da linha escolhida",
    _ex263.index("confirmarExclusao(") < _ex263.index("chkSyncRegistrarRemocao([n.id])"))

print("\n=== 264. FOTOS DOS PEDIDOS ENVIADOS PELO CELULAR (27/12/2026) ===")
chk("a pista da foto usa barra entre as pastas e o celular distingue 'ainda nao baixei' de 'sem foto'",
    'Array.isArray(a.pasta) ? a.pasta.join("/")' in _so_funcao(novo, "iaFilaPistasFotos") and _so_funcao(novo, "iaFilaFotosLeves").count("onedriveItemIncompletoDeFotos(") == 2)
chk("o envio do pedido, a volta da resposta e a regra das fotos do app nao mudaram",
    all(_so_funcao(novo, f) and (f in _E271 or f in _E3012 or _sem269(_so_funcao(novo, f)) == _sem269(_so_funcao(orig, f))) for f in ["iaFilaEnviarNR12", "iaFilaEnviarLinhas", "iaFilaGravarPedido", "iaFilaLerFoto", "onedriveItemIncompletoDeFotos", "baseIAFotosDosGrupos"]))

print("\n=== 265. FOTOS POR AREA, A PEDIDO (27/12/2026) ===")
_f265 = {f: _so_funcao(novo, f) for f in ["fotoPorBaixar", "fotosFaltamNaLista", "fotosAlvosPorArea", "fotosAreaMedirAgora", "fotosAreaBaixarAgora", "fotosAreaResultadoTexto", "fotosAreaBotaoHtml", "fotosAreaHtml", "fotosAreaRedesenhar"]}
_a265 = novo[novo.index("\n  fotosAreaAbrir(){"):novo.index("/* ---- Linha de vida que está só na nuvem, sem setor (27/12/2026) ---- */", novo.index("\n  fotosAreaAbrir(){"))]
chk("as funcoes existem e nenhuma envia, apaga ou exclui nada", all(_f265.values())
    and all(x not in "".join(_f265.values()) + _a265 for x in ["onedriveEnviarBlob", "onedriveApagarBlob", "apagarTambemNaNuvem", "atualizadoEm ="]))
chk("ver o tamanho nao baixa foto; baixar so acontece pelo botao que mostra os MB",
    "buscarFotosQueFaltam" not in _f265["fotosAreaMedirAgora"] and "buscaFotosBaixar" not in _f265["fotosAreaMedirAgora"]
    and novo.count("App.fotosAreaBaixar()") == 1 and "'Baixar ' + fmtBytes(bytes)" in _f265["fotosAreaHtml"] and novo.count("fotosAreaBaixarAgora(") == 2 and "fotosAreaBaixarAgora(" in _a265)
chk("ninguem abre a janela nem baixa por area sozinho", novo.count("App.fotosAreaAbrir()") == 1 and "App.fotosAreaAbrir()" in _f265["fotosAreaBotaoHtml"] and novo.count("fotosAreaBotaoHtml(") == 2)
chk("a busca de fotos so ganhou o desvio de quem ja viu o lugar",
    _sem265(_so_funcao(novo, "buscarFotosQueFaltam")) == _sem265(_so_funcao(orig, "buscarFotosQueFaltam"))
    and all(_so_funcao(novo, f) == _so_funcao(orig, f) for f in ["fotosItensQueFaltam", "fotoFaltaNoItem", "buscaFotosLocalizar", "encaixarPacoteDeFotos", "onedriveBaixarFotosDeItem", "onedriveMesclarItemNovo", "onedriveSincronizarAgora",
        "sincronizarDownloadOneDriveUmaPassada", "onedriveSincronizarModulo", "onedriveBaixarNovidades", "onedriveContarNovidades", "celularSoEnvia", "receberSozinhoAqui"]))
chk("computador: a lista da Revisao nao ganhou botao", "${fotosAreaBotaoHtml(lista)}\n  ${temEscolha?" in _corpoDe(novo, "laudoAbaRevisao"))
chk("a janela tem ajuda com exemplo", 'id="ajudaFotosArea"' in _f265["fotosAreaHtml"] and "<b>Exemplo:</b>" in _f265["fotosAreaHtml"])

print("\n=== 266. AVISO DE VERSAO NOVA QUE NAO APARECIA (27/12/2026) ===")
_v266 = _so_funcao(novo, "verificarVersaoPublicada")
chk("sem resposta da rede nao gasta a vez, e pedido pendurado e cortado",
    "__versaoUltimaChecagem = Date.now() - VERSAO_INTERVALO_MS + espera;" in _v266 and "corte.abort()" in _v266 and "finally{ if(limite) clearTimeout(limite); }" in _v266)
chk("nunca redesenha no meio da digitacao nem recarrega sozinho",
    "renderAdiavelSeDigitando();" in _v266 and " render();" not in _v266 and novo.count("App.atualizarApp()") == 2 and novo.count("location.reload()") - sum(_so_funcao(novo, f).count("location.reload()") for f in ["abaParar", "abaTelaParada"]) == 1)
chk("sincronizacao e gravacao intocadas",
    all(_so_funcao(novo, f) and _so_funcao(novo, f) == _so_funcao(orig, f) for f in ["sincronizarIncrementalOneDrive", "onedriveSincronizarModulo", "onedriveSincronizarAgora", "sincronizarDownloadOneDrive",
        "sincronizarDownloadOneDriveUmaPassada", "onedriveMesclarItemNovo", "celularSoEnvia", "receberSozinhoAqui", "envioContinuoTique", "syncFalhasNaoResolvidas", "flushTudoAntesDeSair", "tentarSalvarSePendente",
        "chkSyncRodar", "chkSyncEnviar", "chkSyncBaixar", "buscarFotosQueFaltam"])
    and _sem267(_so_funcao(novo, "persistir")) == _sem267(_so_funcao(orig, "persistir")))

print("\n=== 267. VARREDURA: GRAVACAO, DUAS ABAS, IMPORTACAO E AVISOS (28/12/2026) ===")
_nomes267 = [n for n in dict.fromkeys(re.findall(r"^(?:async )?function (\w+)\(", orig, flags=re.M)) if re.match(r"(onedrive|sincroni|chkSync|envio|sync|lapide|registrarLapide|aplicarLapide|exclus|apagar|celular|receber|juntar|fotosLimpar|fotosColetar|liberar)", n)]
_dif267 = [n for n in _nomes267 if _so_funcao(novo, n) != _so_funcao(orig, n)]
chk("o motor de sincronizacao nao mudou (%d funcoes comparadas; so o texto do diagnostico ganhou linhas)" % len(_nomes267), len(_nomes267) > 150 and _dif267 in ([], ["onedriveDiagnosticoTexto"]), str(_dif267))
_f267 = {f: _so_funcao(novo, f) for f in ["abaPerguntar", "abaAindaDona", "abaParar", "abaAssumir", "abaGarantirUnica", "abaTelaParada", "dbSoltarConexao", "dbPreparar", "dbLerRegistro", "dbLerEmergencia", "dbGuardarSubstituido",
    "garantirListasDoEstado", "chkImportarPrevia", "importacaoExcluidos", "descricaoPodeSerTrocada", "registrarErroInterno", "chkAvisoOneDriveHtml", "chkFaixaErroSalvar"]}
chk("as funcoes novas existem e nenhuma apaga registro do banco, arquivo da nuvem ou cria exclusao", all(_f267.values())
    and all(x not in "".join(_f267.values()) for x in ["objectStore(DB_STORE).delete", "deleteDatabase", ".clear()", "onedriveApagarBlob", "apagarTambemNaNuvem", "registrarLapidesExclusao", "chkSyncRegistrarRemocao"]))
_ds267 = _so_funcao(novo, "dbSet")
chk("gravar: antes de qualquer coisa confere se os dados ja foram lidos e se esta aba ainda e a dona",
    0 < _ds267.index("if(__lendoEstado) return false;") < _ds267.index("if(!abaAindaDona())") < _ds267.index("const db = await dbOpen();"))
chk("a previa da importacao trabalha em copia: nao toca no STATE", "STATE" not in _f267["chkImportarPrevia"] and "clonarCompartilhandoFotos" in _f267["chkImportarPrevia"])
chk("trazer de volta o que foi excluido so com a marca da pessoa, que nasce desligada",
    novo.count("pv.manterExcluidos") == 2 and novo.count("__importPreview.manterExcluidos = !!v") == 1 and "if(pv.manterExcluidos) pv.excluidos.forEach" in novo)
chk("lista de fotos que falhou nao e guardada como vazia nem marca foto perdida",
    "rq.onerror = ()=>resolve([]);" not in _so_funcao(novo, "fotosCarregarIndice") and "if(!indice.incompleto) marcarItensComFotoPerdida(bruto, indice);" in _so_funcao(novo, "dbGet"))
chk("o mover do Modulo Completo e o do Simplificado so ganharam a conferencia (o Completo ficou igual)",
    novo.count("App.moverNaoAchou(); return;") == 6 and all(novo.split(m)[1].split("\n  },")[0] == orig.split(m)[1].split("\n  },")[0] for m in ["  executarMoverMaquina(", "  executarMoverTarefa("] if orig.count(m) == 1))

print("\n=== 268. PLAQUETAS PELA FILA DO CLAUDE (28/12/2026) ===")
_p268 = novo[novo.index("/* ---- Plaquetas (28/12/2026)"):novo.index("/* ---- Resposta: baixar, conferir e importar ---- */")]
_i268 = _so_funcao(novo, "iaFilaImportarItens")
chk("levantar, enviar, comparar e mostrar nao gravam nada no aparelho",
    all(x not in _p268 for x in ["marcarAlterado(", "dbSet(", "persistir(", "importarDadosPlaqueta(", "atualizadoEm", "fotoPlaqueta ="]))
chk("quem grava e a porta que ja existia (so campo vazio), sem uma virgula de diferenca",
    all(_so_funcao(novo, f) and _so_funcao(novo, f) == _so_funcao(orig, f) for f in ["importarDadosPlaqueta", "plaquetaMaquinasParaExportar", "maquinaSimplesGlobalPorId"]) and "if(valor && !jaTemValor){ m[campo] = valor;" in _so_funcao(novo, "importarDadosPlaqueta"))
chk("ponto de restauracao, depois gravar, depois encerrar o pedido; gravacao recusada nao encerra",
    0 < _i268.index("salvarPontoDeRestauracao(") < _i268.index("importarDadosPlaqueta(pac)") < _i268.index("(await dbSet(STATE)) === false") < _i268.index('iaFilaMarcar(x.id, "importado")'))
chk("a foto da placa vai inteira: nada de reduzir antes de enviar",
    "data:dataUrlToBytes(f)" in _so_funcao(novo, "iaPlacaGravarLotes") and "canvas" not in _p268 and "reduzir" not in _so_funcao(novo, "iaPlacaGravarLotes").replace("sem reduzir", ""))
chk("as instrucoes explicam cada campo que o app importa",
    all("- " + c + ":" in _p268 for c in ["modelo", "marca", "numeroSerie", "anoFabricacao", "capacidade", "tensao", "tipoEquip"]))
chk("o caminho por arquivo continua na tela", all(x in _corpoDe(novo, "screenSimplesConfigIA") for x in ["Dados de plaqueta por arquivo", "iaPlacaCartaoHtml()"]))

print("\n=== 269. FILA DA IA PELA NUVEM, SEM O COMPUTADOR (28/12/2026) ===")
_b269 = novo[novo.index('/* ---- Caminho "Na nuvem" (28/12/2026)'):novo.index("async function iaFilaProntoParaNuvem(){")]
_f269 = novo[novo.index("INÍCIO DA FILA DA IA"):novo.index("/* FIM DA FILA DA IA */")]
chk("a chave de acesso fica so no localStorage deste aparelho: nada de STATE, nuvem, backup ou registro na tela",
    "STATE" not in _b269 and "console." not in _b269 and novo.count("IA_NUVEM_LOCAL") == 4 and novo.count("apr_ia_nuvem_v1") == 1 and "iaNuvem" not in _so_funcao(novo, "montarPacoteIA"))
chk("nenhuma chave escrita no codigo publicado", not re.search(r"github_pat_\w|gh[pousr]_\w{20}", novo))
chk("so fala com o repositorio da fila, nunca com o do app, e grava so no ramo da fila",
    novo.count("https://api.github.com/") == 1 and 'const IA_NUVEM_REPO = "Mecsete/nr12-claude";' in _b269 and "branch:IA_NUVEM_RAMO" in _so_funcao(novo, "iaNuvemGravar") and _b269.count('"PUT"') == 1 and '"DELETE"' not in _b269 and '"PATCH"' not in _b269)
_e269 = novo[novo.index("\n  async iaFilaEnviar(modulo){"):]; _e269 = _e269[:_e269.index("\n  },")]
chk("confere que o repositorio esta fechado ANTES de enviar, e chama o Claude so depois",
    0 < _e269.index("await iaNuvemConferir()") < _e269.index("await iaFilaEnviarNR12(andar)") < _e269.index("await iaNuvemChamar(novos)") and "private !== true" in _so_funcao(novo, "iaNuvemConferir"))
chk("a leitura e o envio nao gravam nada nos dados de campo",
    all(x not in _b269 for x in ["marcarAlterado(", "dbSet(", "persistir(", "objectStore(", "atualizadoEm", "onedriveApagar"]))
chk("cada lista so esquece o que e do proprio caminho", 'if((o.via || "") !== via) return;' in _so_funcao(novo, "iaFilaLerDe"))
chk("o motor de sincronizacao nao mudou uma virgula",
    all(_so_funcao(novo, f) and _so_funcao(novo, f) == _so_funcao(orig, f) for f in ["onedriveEnviarBlob", "onedriveListarFilhos", "onedriveBaixarTexto", "onedriveObterToken", "listarItensSincronizaveisSimples", "celularSoEnvia", "receberSozinhoAqui"]))
chk("importar continua pela mesma porta, com ponto de restauracao antes", _so_funcao(novo, "iaFilaImportarItens") == _so_funcao(orig, "iaFilaImportarItens"))
chk("a escolha tem explicacao e exemplo na tela", all(x in _so_funcao(novo, "iaFilaCardHtml") for x in ["Onde o Claude trabalha", "App.iaNuvemAbrir()", "<b>Exemplo:</b> em viagem", "Only select repositories"]))

_ex269 = open(os.path.join(os.path.dirname(os.path.abspath(caminho_novo)) or ".", "fixture_migracao_exemplo.json"), encoding="utf-8").read()
chk("o arquivo de exemplo dos ensaios so tem linha inventada e nenhuma foto de verdade",
    "INVENTADAS" in _ex269[:200] and "data:image" not in _ex269 and set(re.findall(r'"nome":"([^"]*)"', _ex269)) == {"Linha de exemplo %d" % i for i in range(1, 19)} and all(x.startswith("idbfoto:exemplo-") for x in re.findall(r'idbfoto:[^"]*', _ex269)))

print("\n=== 270. PLAQUETAS: DUVIDA EM VERMELHO, FOTO GRANDE E OUTRAS FOTOS (29/12/2026) ===")
_a270 = novo[novo.index("  iaPlacaDaPrevia("):novo.index("  async iaFilaImportar(){")]
chk("campo em duvida, vazio ou com ? nunca vira pacote: tudo passa pela mesma peneira",
    "if(!iaPlacaVale(n)) return;" in _so_funcao(novo, "iaPlacaPacote") and 'v.indexOf("?") < 0 && n.ok !== false' in _so_funcao(novo, "iaPlacaVale") and "ok:false });" in _so_funcao(novo, "iaPlacaMontar"))
chk("a gravacao no cadastro e a importacao pela fila nao mudaram uma virgula",
    all(_so_funcao(novo, f) and _so_funcao(novo, f) == _so_funcao(orig, f) for f in ["importarDadosPlaqueta", "iaFilaImportarItens", "iaPlacaMesmo", "iaPlacaTag"]))
chk("a tela grande e o rascunho nao tocam nos dados de campo",
    all(x not in _a270 for x in ["marcarAlterado(", "dbSet(", "persistir(", "importarDadosPlaqueta(", "atualizadoEm", "objectStore("]))
chk("o rascunho mora numa chave propria, so neste aparelho", novo.count('"apr_ia_placas_v1"') == 1 and novo.count("setItem(IA_PLACA_LOCAL") == 1)
chk("o texto da duvida e o valor lido entram escapados na tela",
    "escapeHtml(n.duv ||" in _so_funcao(novo, "iaPlacaTelaHtml") and "escapeHtml(n.v)" in _so_funcao(novo, "iaPlacaTelaHtml") and 'escapeHtml(f.duv || "Em' in _so_funcao(novo, "iaPlacaItemHtml"))
chk("importar com campo em vermelho pergunta antes", "iaPlacaEmVermelho(x.placas)" in novo[novo.index("  async iaFilaImportar(){"):][:1800] and "continuam em vermelho" in novo)
chk("as instrucoes de leitura pedem a parcial com ?", all(x in novo for x in ['Ponha em "parciais"', 'numeroSerie, lido "FPCM1013?"']))
chk("o visualizador de fotos do laudo continua como estava",
    all(_so_funcao(novo, f) == _so_funcao(orig, f) for f in ["lvZoomMontar", "lvZoomIniciar", "lvZoomDesenhar", "lvZoomLimitar", "lvZoomEm", "laudoViewerHtml", "ativarZoomLightbox"]))
chk("a escolha das outras fotos tem explicacao e exemplo", "__iaPlacaOutrasAjuda" in _so_funcao(novo, "iaPlacaCartaoHtml") and "<b>Exemplo:</b> a plaqueta foi fotografada em duas partes" in novo)

print("\n=== 272. REVISAO DAS LINHAS DE VIDA: EDICAO, FOTOS PARA O CLAUDE E CARACTERISTICAS (30/12/2026) ===")
_env3012 = _so_funcao(novo, "iaFilaEnviarLinhas")
chk("o pedido de Linhas de Vida grava pela mesma porta, um pedido por pacote, e so vira zip quando ha foto",
    _env3012.count("await iaFilaGravarPedido(") == 1 and "lclRevisaoFotosLinha(" in _env3012 and 'fotos.length ? "zip" : "txt"' in _env3012
    and "lclPacotesRevisao(" in _env3012 and "laudoSet(" not in _env3012 and "lclRevisaoAplicarItens" not in _env3012)
_fot3012 = _so_funcao(novo, "lclRevisaoFotosLinha")
chk("as fotos do pedido sao lidas e reduzidas, nunca gravadas de volta",
    "iaFilaLerFoto(" in _fot3012 and "baseIAMiniatura(" in _fot3012 and all(x not in _fot3012 for x in ["marcarAlterado", "atualizadoEm", ".foto =", "fotosSecao["]))
_car3012 = _so_funcao(novo, "lclRevisaoLerCarac")
chk("caracteristica proposta pelo Claude nao marca nada sozinha: so entra na pendencia",
    "linha.carac[" not in _car3012 and "marcarAlterado" not in _car3012 and "carac: kc" in _so_funcao(novo, "lclRevisaoGuardarPendente"))

print("\n=== 273. BOTOES DE FOTO DO CAMPO NAO COBREM O RODAPE; LINHA FINALIZADA ABRE O CHECKLIST (30/12/2026) ===")
chk("a faixa dos botoes de foto nao segura o toque, e os botoes escondidos nao recebem toque",
    novo.rindex(".chk-fab-stack.show{pointer-events:none}") > novo.index(".chk-fab-stack.show{opacity:1;pointer-events:auto") and ".chk-fab-stack:not(.show) .chk-fab-cam" in novo)
chk("o preenchimento nao desvia mais a linha finalizada para o resumo",
    'go("checklist-finalizar")' not in _so_funcao(novo, "screenChkPreencher") and "chkAbrirCampo(setorId, id)" in novo)

print("\n=== 271. PLr EM ABERTO, HRN PELA IA, LESOES E PLAQUETAS JUNTO (30/12/2026) ===")
_nomes271 = sorted(set(re.findall(r"^(?:async )?function (\w+)\(", novo, re.M)) & set(re.findall(r"^(?:async )?function (\w+)\(", orig, re.M)))
_mud271 = [f for f in _nomes271 if _so_funcao(novo, f) != _so_funcao(orig, f)]
chk("so as funcoes desta entrega mudaram (conferidas %d)" % len(_nomes271), "const HRN_GPD_LESOES" in orig or (len(_nomes271) > 1500 and set(_mud271) <= _E271))
if "const HRN_GPD_LESOES" not in orig and not set(_mud271) <= _E271: print("     fora da lista:", sorted(set(_mud271) - _E271))
_corte271 = lambda t, a, b: t[t.index(a):t.index(b, t.index(a))]
chk("as 7 classes do Grau do dano, os valores e a conta do HRN sao os de antes",
    all(_corte271(novo, a, b) == _corte271(orig, a, b) for a, b in [("const HRN_GPD_TABELA=[" if "const HRN_GPD_TABELA=[" in novo else "const HRN_GPD_TABELA", "];"), ("const GPD_RENOMEADOS", "};")]) and _so_funcao(novo, "hrnDoItem") == _so_funcao(orig, "hrnDoItem") and _so_funcao(novo, "valorPorClassificacaoHRN") == _so_funcao(orig, "valorPorClassificacaoHRN"))
chk("a lista de lesoes sai vazia ate o engenheiro decidir a fonte", novo.count("const HRN_GPD_LESOES = {};") == 1)
chk("a lesao nao entra no laudo, no Excel nem no endereco da nuvem", all("gpdLesao" not in (_so_funcao(novo, f) or "") for f in ["hrnDoItem", "listarItensSincronizaveisSimples", "numeracaoDoProjeto", "baseIAValorGPD"]))
chk("o texto de instrucoes do engenheiro nao e alterado: os criterios so entram na saida", "baseIACriteriosHrnTexto" not in _so_funcao(novo, "basePlanilhaPromptAtual") and novo.count("baseIACriteriosHrnTexto()") == 2
    and novo[novo.index("const BASE_IA_PROMPT = ["):novo.index("const BASE_IA_ABA_INSTRUCOES")] == orig[orig.index("const BASE_IA_PROMPT = ["):orig.index("const BASE_IA_ABA_INSTRUCOES")])
_a271 = novo[novo.index("\n  laudoPlrBarrar(seguir){"):novo.index("\n  laudoIrPara(pos){")]
chk("o aviso do PLr nao grava nada e nunca prende: sempre ha como seguir", all(x not in _a271 for x in ["marcarAlterado(", "atualizadoEm", "dbSet(", ".risco."]) or all(x not in _a271 for x in ["marcarAlterado(", "atualizadoEm", "dbSet("]) and "Seguir sem preencher" in _so_funcao(novo, "laudoPlrAvisoHtml"))
chk("o dispositivo so do PLr nao mexe na medida proposta nem no texto", all(x not in _so_funcao(novo, "plrMedidaComandoHtml") for x in ["medidaPropostaTipo =", "laudoSet(", "laudoSetMedida"]) and "plrMedidaTipo" not in _so_funcao(novo, "laudoTextoFinal"))
_h271 = novo[novo.index("\n  laudoHrnIA(rid, acao){"):novo.index("\n  laudoResolverPendPlanilha(rid){")]
chk("resposta ao aviso da IA sempre vira decisao do engenheiro", _h271.count("r.hrnDecididoEm = new Date().toISOString();") == 1 and _h271.count("marcarAlterado()") == 1)
chk("motivo e valores vindos da IA entram escapados na tela", all(x in _so_funcao(novo, "laudoHrnAvisoHtml") for x in ["escapeHtml(motivo)", "escapeHtml(t[c][0])", "escapeHtml(t[c][1])", "escapeHtml(s[c])"]))
_n271 = _so_funcao(novo, "iaFilaEnviarNR12")
chk("plaquetas junto: uma pergunta so, textos gravados antes das plaquetas, e falha nelas nao desfaz os textos",
    _n271.count("iaNuvemConfirmar(") == 1 and _n271.index("iaNuvemConfirmar(") < _n271.index("iaFilaGravarPedido(") < _n271.index("iaPlacaGravarLotes(") and "Os textos foram enviados, mas as plaquetas não" in _n271 and "iaNuvemConfirmar" not in _so_funcao(novo, "iaPlacaPreparar") + _so_funcao(novo, "iaPlacaGravarLotes"))
chk("cada campo novo tem explicacao com exemplo", all(x in novo for x in ["hrnIA: `<div", "Ex.: “Corte / Laceração → Fratura osso menor”", "<b>Exemplo:</b> respingo quente", "<b>Exemplo:</b> a área tem 12 riscos"]))

print("CHECAGENS ESTRUTURAIS:", "FALHOU (%d)" % falhas if falhas else "TODAS OK")
sys.exit(1 if falhas else 0)

