# Histórico de versões — APR Campo NR-12

Cada linha é uma versão publicada em <https://mecsete.github.io/NR12>.
O código da versão aparece dentro do app, no rodapé de Configurações
(“Versão DD/MM/AAAA HH:MM”, horário de Brasília) — é por ele que se confere
qual versão está rodando num aparelho.

Os aparelhos se atualizam sozinhos: ao abrir o app com internet, o service
worker (`sw.js`) baixa a versão nova. Se a tela continuar mostrando o código
antigo, feche e abra o app novamente.

> As versões anteriores a 31/07/2026 foram enviadas pela interface web do
> GitHub, sem descrição do que mudou — por isso aparecem aqui apenas com a
> data. As descrições passam a existir a partir de 31/07/2026.

> **Atenção às versões entre 31/07/2026 e 07/08/2026 10:30.** Até essa data, o
> número mostrado no app era calculado da hora em que o GitHub publicou o
> arquivo, e **não** batia com o número registrado aqui — a diferença era de
> alguns minutos e do fuso (o app mostrava o horário de Brasília da
> publicação). A partir de **07/08/2026 10:25**, o número na tela é
> exatamente o mesmo desta lista.

> **Atenção às versões de 19/08/2026 16:03 a 21/08/2026.** Três versões
> publicadas nesse intervalo foram carimbadas com **3 horas a mais** que o
> horário real (o relógio usado para gerar o número devolveu UTC em vez do
> horário de Brasília). O número que aparece no rodapé desses aparelhos é:
>
> | O aparelho mostra | Foi publicada de verdade em |
> |---|---|
> | 19/08/2026 19:02 | 19/08/2026 16:03 |
> | 20/08/2026 13:31 | 20/08/2026 10:32 |
> | 20/08/2026 22:32 | 20/08/2026 19:33 |
>
> Os títulos dessas três entradas abaixo foram mantidos como estão **de
> propósito**: é por eles que se identifica qual versão um aparelho está
> rodando, e mudá-los quebraria essa correspondência. A partir de
> **21/08/2026 09:40** o número voltou a ser o horário real de Brasília.

> **Atenção à versão de 17/08/2026 21:55.** Ela foi escrita com a data
> errada — publicada de manhã em 18/08/2026, mas com o carimbo ainda de
> 17/08. O registro abaixo já está com a data corrigida (18/08/2026
> 09:57). Se o rodapé de Configurações de algum aparelho ainda mostrar
> "17/08/2026 21:55", é a mesma versão — só o número que estava errado.

> **Atenção aos carimbos de 25/08/2026, entre 12:20 e 15:35.** Nesse
> intervalo os números registrados aqui e mostrados no app estavam
> **adiantados** — foram escritos de cabeça, sem ler o relógio, e o desvio foi
> crescendo até 74 minutos. As versões são as mesmas; só o carimbo estava
> errado. A correspondência com a hora real da publicação:
>
> | Carimbo mostrado no app | Publicada de fato às |
> |---|---|
> | 25/08/2026 12:20 | 12:11 |
> | 25/08/2026 13:45 | 12:56 |
> | 25/08/2026 14:30 | 13:47 |
> | 25/08/2026 15:05 | 14:08 |
> | 25/08/2026 15:35 | 14:21 |
>
> Os títulos abaixo foram mantidos como estão, e **não** corrigidos, de
> propósito: é por eles que se identifica a versão que um aparelho está
> mostrando. Trocá-los deixaria um aparelho com "15:05" na tela sem nenhum
> registro correspondente. Da versão **25/08/2026 14:26** em diante o carimbo
> volta a ser a hora real, lida do relógio na hora de publicar.

---

## 30/12/2026 15:45

**Linhas de vida: revisão com edição completa, fotos para o Claude e checklist de campo
aberto também nas linhas finalizadas.**

- Tela inicial com "Abrir checklists" e, em cada linha finalizada, o botão "Checklist":
  abre o que foi preenchido em campo sem precisar de revisão. A linha continua finalizada.
- No preenchimento, os botões do rodapé não ficam mais cobertos pela faixa dos botões
  de foto. O voltar do resumo de linha finalizada passou a funcionar.
- Na validação dá para editar respostas, motivos, notas, características, fotos e
  texto da seção, e pedir nova revisão só dela. As notas do Claude mostram em vermelho
  os trechos da seção aberta, e o nome da seção fica ao lado do nome da linha.
- Fotos na validação: navegar, girar, recortar na mesma proporção, duplicar, excluir e
  copiar de outra seção.
- O pedido ao Claude leva as fotos. Ele pode propor características da linha (material,
  fixação, terminais); só valem depois de aceitas.
- Oxidação superficial não reprova: o item atende, com recomendação de manutenção.
- Textos: saiu "RRT", saiu o torque marcado com testemunho, e a linha vertical sempre
  tem ancoragem inferior. Modelos e linhas já criadas são acertados sozinhos.

---

## 30/12/2026 14:53

**Aviso de PLr em aberto, HRN corrigido pela IA e plaquetas no mesmo envio dos riscos.**

- Na Revisão, sair de um risco com o PLr em aberto mostra um aviso, com "Preencher
  agora" e "Seguir sem preencher". Avisa uma vez por risco. A lista mostra a etiqueta
  "PLr em aberto". Vale quando a medida depende do comando da máquina e falta uma
  resposta, ou quando a Solução fala em intertravamento ou emergência e nenhum
  dispositivo foi marcado. O dispositivo pode ser escolhido só para o PLr, sem mudar
  a medida nem o texto da Solução.
- Quando o Grau do dano ou a Probabilidade está claramente errado, a IA já deixa o
  valor certo selecionado e escreve o motivo. O risco mostra o que mudou, com "Está
  certo" e "Voltar ao que estava". HRN que você já decidiu nunca é trocado: aparece
  só como sugestão.
- As instruções enviadas à IA ganharam, no fim, os critérios do HRN. O texto de
  instruções que você editou não muda.
- "Enviar para o Claude" nos textos do laudo leva junto as plaquetas que faltam. Dá
  para desmarcar. A conferência com a foto continua obrigatória antes de gravar.
- Risco antigo com o nome "Corte" ou "Arranhão" passou a ir para a IA com o nome
  atual do grau.

## 29/12/2026 00:32

**Plaquetas: dúvida em vermelho, foto grande com os campos ao lado e mais de uma
foto por equipamento.**

- O que o Claude leu só em parte aparece no campo, em vermelho, com "?" no lugar
  do caractere duvidoso. Campo em vermelho nunca é gravado: só depois que a
  pessoa completa ou confirma.
- Tocar na foto ou no campo vermelho abre a foto grande, com zoom, e todos os
  campos ao lado (no celular, embaixo), com o motivo de cada dúvida.
- O que se digita fica salvo na hora naquele aparelho e vai para o cadastro ao
  tocar em Importar, com ponto de restauração antes, como já era.
- O Claude também procura plaqueta na foto geral e nas outras fotos do
  equipamento. Vê primeiro as miniaturas e só abre em tamanho grande as que
  mostram plaqueta, quantas forem. Dá para desligar no cartão de envio.
- Equipamento sem foto de plaqueta, mas com outras fotos, passa a entrar na busca.
- Continua valendo: só preenche campo vazio e nunca troca o que está no cadastro.

## 28/12/2026 21:58

**"Enviar para o Claude" sem precisar do computador.** O cartão ganhou a escolha
"Onde o Claude trabalha": no computador (como era) ou na nuvem.

- Na nuvem, o pedido vai com as fotos para um repositório privado do GitHub e
  chama o Claude de lá. O computador pode ficar desligado. Vale para os textos
  da NR-12, as plaquetas e as Linhas de Vida.
- Cada aparelho precisa de uma chave de acesso, colada uma vez. Ela fica só no
  aparelho: não vai para o OneDrive nem para o backup.
- No celular, o app mostra o tamanho antes de enviar e avisa quando falta foto
  no aparelho. Sem a foto, o Claude responderia sem ver.
- Antes de cada envio o app confere se o repositório continua privado. Se não
  estiver, nada é enviado.
- Internet que cai no meio não perde nem repete pedido. O que já subiu é
  atendido, e há um botão para chamar o Claude de novo.
- A sincronização, a importação e o caminho pelo computador não mudaram.
- Os testes agora rodam inteiros em qualquer lugar: as Linhas de Vida do ensaio são
  inventadas (`fixture_migracao_exemplo.json`), sem dado de cliente.

## 28/12/2026 11:56

**O Claude lê as plaquetas, pelo mesmo caminho dos textos.** Em Laudo › IA ›
Plaqueta, o cartão novo "Ler as plaquetas com o Claude" envia as fotos das
plaquetas das áreas marcadas para a fila, sem baixar nem anexar arquivo. A
resposta volta para o app com modelo, marca, nº de série, ano de fabricação,
capacidade, tensão e tipo de equipamento.

- **Conferência antes de gravar.** Cada equipamento aparece com a foto da placa ao
  lado dos campos lidos (toque para ampliar). Dá para corrigir, apagar um campo ou
  desmarcar o equipamento. Só o que ficou marcado é gravado, e um ponto de
  restauração é criado antes.
- **Só campo vazio é preenchido.** Se a placa diz uma coisa e o cadastro outra, o app
  mostra as duas e não troca nada.
- **Equipamento copiado** com a foto da plaqueta do original vem desmarcado, com
  aviso, a não ser que a TAG da placa confirme que é dele. Foto trocada depois do
  envio e placa com TAG de outro equipamento também vêm desmarcadas.
- **Caractere duvidoso não vira dado.** O campo fica vazio e a dúvida aparece escrita.
- **Não gasta à toa.** Só entra equipamento com foto da plaqueta e algum campo vazio.
  Foto já lida não vai de novo, em nenhum aparelho, a não ser que ela seja trocada ou
  que se peça "Ler de novo as já lidas". Do celular vai só a foto que ainda não subiu.
- O caminho antigo, por arquivo, continua logo abaixo. O computador precisa estar
  ligado, com a conversa do Claude vigiando a fila, como nos textos.

## 28/12/2026 09:12

**Varredura do app inteiro, NR-12 e Linhas de Vida.**

Risco de perder dados:

1. **Dados que não abriram direito:** se o aparelho não consegue ler o que está guardado, o app tenta de novo e, se não der, para e avisa. Antes ele abria com uma cópia velha, ou vazio, e a segunda edição gravava por cima do registro bom.
2. **Gravação que falhava calada:** quando a conexão com o banco do aparelho cai (comum ao voltar do segundo plano), o app abre outra e grava. Se só couber na cópia de emergência, a próxima abertura usa essa cópia, e a anterior vira ponto de restauração.
3. **App aberto em duas abas:** só uma grava de cada vez. A outra mostra o botão **Usar aqui**. Antes, uma apagava o trabalho da outra. O mesmo vale para a página escondida que a Microsoft abre ao renovar o login.
4. **Foto marcada como perdida sem estar:** uma falha ao listar as fotos marcava todos os itens com foto e parava o envio deles para a nuvem.
5. **Importar backup:** as Linhas de Vida que estavam no arquivo agora entram também. Itens que já tinham sido excluídos são avisados, com a opção de trazer de volta.
6. **Mover vários itens de uma vez:** a mudança agora vai para a nuvem. Se o item ou o destino saiu do lugar, nada é movido.
7. **Descrição do risco:** o texto digitado não é mais trocado sozinho quando o nome coincide com um da lista.
8. Edição feita no instante da gravação não fica mais para trás se o app for fechado logo depois.

Avisos e telas:

9. As Linhas de Vida avisam quando não foi possível salvar, quando a sessão do OneDrive expirou e quando o aparelho não está conectado.
10. Ação que falha por dentro mostra um aviso, e o erro entra no Copiar diagnóstico. Avisos compridos ficam mais tempo na tela.
11. Registro antigo ou incompleto não derruba mais a tela inteira.
12. Memorial: o campo da força de ruptura mostrava "undefined" antes da escolha do cabo.
13. O lembrete de backup atrasado também considera as Linhas de Vida.
14. O **X** da foto ampliada não fechava a foto. Agora fecha.

O motor de sincronização não foi alterado.

## 27/12/2026 22:50

**Aviso de versão nova que não aparecia.**

1. Se a internet não respondia no instante em que a pessoa voltava para o app, o aviso desistia e só tentava de novo depois de 10 minutos e de sair e voltar. Agora tenta de novo em 30 segundos, e também confere com o app aberto e parado.
2. O aviso passou a existir nas Linhas de Vida.
3. Em Configurações, embaixo do número da versão, o botão **Procurar versão nova** confere na hora.
4. O app continua sem se atualizar sozinho: a troca é sempre com um toque. Sincronização e dados não foram alterados.

## 27/12/2026 19:35

**Revisão do laudo no celular: baixar as fotos só das áreas escolhidas.**

1. Na lista da Revisão, o botão **Baixar fotos por área** aparece quando faltam fotos no celular. Você marca as áreas, vê o tamanho em MB e só então baixa. Dá para parar no meio: o que chegou fica salvo.
2. A miniatura de foto que está só na nuvem mostra uma seta para baixo: toque para baixar só aquela.
3. O celular continua sem baixar nada sozinho. O envio e a sincronização não foram alterados.

## 27/12/2026 18:59

**O aviso "1 item novo na nuvem" não volta mais depois de baixar.**

1. Uma linha de vida ficou na nuvem sem setor: o setor foi excluído num aparelho e outro aparelho ainda enviou a linha. A cada ciclo o app baixava o arquivo e a foto de novo, não tinha onde colocar e não dizia nada. O celular anunciava o mesmo item para sempre.
2. Agora o app lê uma vez e guarda a anotação. Só lê de novo se o arquivo mudar ou se o setor voltar a existir; nesse caso a linha entra sozinha.
3. O item aparece em Configurações > Backup, no cartão "Linhas de Vida sem setor", com **Recuperar** e **Excluir da nuvem**. Nada é apagado sozinho.

**Pedido enviado pelo celular agora leva todas as fotos para a análise.** Quando o celular ainda não tinha baixado a foto, o pedido saía como "sem foto" e a resposta era escrita sem ela. Agora o pedido avisa que a foto está no OneDrive, e o computador a pega de lá.

O envio, as exclusões e a sincronização do APR NR-12 não foram alterados.

## 27/12/2026 10:02

**Revisão do laudo refeita para o celular.**

1. Cabeçalho mais baixo, com as fotos maiores, as letras E T N R M S, o contador e o HRN. A tela não corre mais para o lado.
2. Durante a revisão de um risco, a barra de baixo vira a barra de decisão: "Aplicar e ir para o próximo" (com confirmação), a seta para escolher o que aplicar, "Pular" e as setas de risco anterior e seguinte.
3. A seta de voltar abre a lista no mesmo ponto e com a mesma busca, também no computador.
4. "Próximo pendente" segue de onde a pessoa estava mesmo quando o risco sai do filtro "A decidir". Antes recomeçava do primeiro da lista.
5. Na lista, os filtros e as ações ficam no botão "Filtros e ações"; os riscos aparecem já na primeira tela.
6. A plaqueta nasce recolhida no celular.
7. Na foto em tela cheia, deslizar o dedo para o lado troca de foto.
8. Lápis e "i" com área de toque maior.

Com texto aberto para edição, a barra de baixo não sai do risco. A tela do computador continua a mesma. Sincronização e Módulo Completo não foram alterados.

## 27/12/2026 08:26

**O celular avisa quando falta a leitura completa da nuvem.**

1. O aviso do celular contava só o que mudou depois que o aparelho começou a perguntar. Quem já estava atrasado via apenas os itens de Linhas de Vida, sem saber que faltavam textos do APR NR-12. Agora "Falta receber a lista da nuvem" vem primeiro, no aviso e no cartão de Backup, e o que já foi anunciado aparece embaixo.
2. O número grande no topo de Backup diz quando ainda não é o total, e não aparece mais "Tudo sincronizado" com a leitura completa por fazer.
3. O aviso some depois de uma sincronização completa, uma vez por aparelho. Quem já fez a sincronização completa em 27/12 não precisa repetir.

Motor de sincronização e Módulo Completo não foram alterados.

## 26/12/2026 23:10

**O aviso vermelho de falha no envio some quando o item já subiu.**

1. Em Backup, o quadro "Falhou ao enviar" mostrava a última falha do histórico mesmo depois de resolvida, dizendo que o item continuava na fila. Agora só aparece a falha que ainda não deu certo.
2. O selo do topo ("N sem enviar") usa a mesma regra: não conta de novo o arquivo que subiu com outro nome, e não confunde dois equipamentos diferentes.

O histórico e o diagnóstico continuam mostrando tudo o que aconteceu. Motor de sincronização e Módulo Completo não foram alterados.

## 26/12/2026 16:10

**Enviar para o Claude e receber a resposta sem copiar arquivo. Vale para APR NR-12 e Linhas de Vida, no celular e no computador.**

1. Botão "Enviar para o Claude" no NR-12 (Laudo, IA, Textos do laudo) e nas Linhas de Vida (Revisão com o Claude). O pedido vai para a pasta `IA` do OneDrive do app, separada do backup. Quem analisa é o Claude do computador, pelo plano que já existe: sem chave de API e sem horário marcado. Com uma conversa do Claude aberta em que se escreveu "vigie a fila da IA", ele começa assim que o pedido chega.
2. No NR-12, cada área é um pedido, e área com mais de 40 riscos vai em partes, sem dividir equipamento. As fotos do risco e do equipamento são analisadas. Nas Linhas de Vida vai só o texto.
3. No celular vai só a planilha (cerca de 120 KB por área) e as fotos que ainda não subiram; as outras o computador pega da cópia do OneDrive.
4. Com pedido em aberto, o app procura a resposta de minuto em minuto na primeira hora, depois de 5 em 5, e também quando se volta para ele. Quando chega, aparece "Resposta pronta". A prévia mostra quantos textos entram, as pendências e os avisos. Nada é gravado antes de tocar em Importar, e os textos entram como sugestão, para o engenheiro decidir. Nas Linhas de Vida ficam para validar.
5. Várias respostas importadas juntas criam um ponto de restauração só, para não empurrar os antigos para fora.
6. Pedido pode ser cancelado, e o que já foi importado num aparelho some da fila dos outros. Nada é apagado da nuvem.

Correções:

7. As instruções da planilha (Laudo, IA, Instruções) agora sincronizam entre os aparelhos. A tela dizia que sincronizavam, mas só o carimbo viajava.
8. Editar essas instruções repetia a tabela de medidas a cada edição. O texto já guardado com repetição é limpo sozinho; linha alterada à mão é mantida.
9. A ajuda do celular dizia que o envio ao sair do app era garantido. O app tenta, mas o celular pode interromper: para garantir, deixe o app aberto até o envio terminar.

Motor de sincronização e Módulo Completo não foram alterados.

## 24/12/2026 20:49

**O celular envia sozinho e só baixa quando você pede. Vale para APR NR-12 e Linhas de Vida.**

No celular:

1. O que você faz em campo sobe sozinho, em qualquer rede: cerca de 1 minuto depois de salvar, na hora ao sair do app ou ao tocar em "Enviar agora". Nas Linhas de Vida, 45 segundos sem mexer na linha; foto nova e linha finalizada sobem na hora.
2. Nada é baixado sem você pedir. De tempos em tempos o app faz uma consulta leve e, só quando há novidade, mostra quantos itens são e o tamanho, com "Baixar tudo", "Só textos" e "Agora não". Projeto arquivado não entra na conta.
3. A foto de um item é baixada tocando no cartão, lendo só a pasta dele.
4. Exclusões feitas em outro aparelho continuam chegando sozinhas.
5. Em Configurações, Backup, há um cartão com as novidades, "Conferir agora", "Enviar agora", os dados gastos no dia e a chave para o aparelho voltar a receber tudo sozinho. O computador continua recebendo sozinho.

Nos dois lados, para nada se perder:

6. O mesmo item mexido em dois aparelhos é juntado campo a campo. Se o mesmo campo tiver dois textos, vale o mais novo e o outro fica guardado em Configurações, Backup.
7. Fotos dos dois aparelhos se juntam: antes de trocar o pacote de fotos da nuvem, o app lê o que está lá.
8. Cada arquivo diz em que versões se baseou, para o app reconhecer quando alguém gravou sem ter visto a alteração do outro. O que ele não viu nunca é tratado como apagado por ele.
9. Exclusão feita sem rede não apaga mais o que outro aparelho editou depois.
10. O que é digitado ou fotografado no instante em que o item sobe ou é lido não é mais dado como enviado. O que tinha ficado para trás por isso nas Linhas de Vida volta para a fila sozinho, uma vez por aparelho.
11. Risco movido de lugar num aparelho e editado ou fotografado no outro: a pasta antiga só é apagada da nuvem depois de conferida, e a foto que ficou nela é trazida para o lugar novo. Movido nos dois, vale o lugar mais recente.
12. Dois aparelhos fotografando o mesmo risco quase no mesmo instante: o segundo envio gravava por cima e a foto do primeiro ficava só no aparelho dele. Agora ele percebe e reenvia.
13. Nas Linhas de Vida, lista da nuvem que não respondeu não é mais tratada como pasta vazia.
14. Risco excluído num aparelho e editado em outro volta com as fotos, mesmo que a lista da nuvem guardada no aparelho seja de antes da exclusão.
15. Foto trocada por outra num aparelho: a antiga sai também dos outros, em vez de continuar ao lado da nova.

Atualize o computador e o celular antes de usar os dois juntos.

---

## 24/12/2026 13:22

**Correção: foto nova em risco que já tinha foto podia não ir para a nuvem.**

Desde a versão 23/12/2026 18:17 (publicada em 24/12/2026 09:02), a conta de itens pendentes comparava só o texto. Ao acrescentar ou trocar uma foto num risco que já tinha foto, o item podia ser dado como enviado antes de subir. A foto continuava no aparelho, mas não chegava à nuvem nem aos outros aparelhos.

1. A conta agora compara também as fotos.
2. Ao abrir, o app procura as fotos que ficaram para trás e as coloca de volta na fila. Elas aparecem no diagnóstico como "foto que não tinha subido — reenvio agendado".
3. Nada é apagado, e item que já está em dia não é reenviado.

---

## 24/12/2026 11:45

**Sincronização lê a lista da nuvem uma vez só, e item excluído não volta mais.**

Leitura da nuvem:

1. "Sincronizar agora" lê a lista de pastas uma vez e usa a mesma lista para receber e para a conta final. Antes lia no começo, a cada passada e no fim.
2. O número de pendências no Wi-Fi é refeito com a última lista guardada. Antes a nuvem inteira era relida a cada 2 minutos, às vezes várias leituras ao mesmo tempo.
3. O que o aparelho grava ou apaga é anotado na lista na hora. O que outro aparelho gravar durante a sincronização chega logo depois dela, pelo aviso rápido de mudanças.
4. Pasta que não respondeu é relida sozinha, uma vez. Se continuar sem responder, nada daquela área é reenviado nem dado como faltando.
5. O painel mostra "Lendo a lista da nuvem", com ajuda no "i". O diagnóstico mostra quanto tempo a leitura levou.

Exclusões:

6. A exclusão valia 120 dias; depois disso, uma cópia esquecida na nuvem fazia o item voltar. Agora a cópia antiga é recusada sempre. Item editado depois da exclusão continua valendo.
7. O que já tinha voltado aparece em Configurações, Backup, numa lista com "Ver", "Manter" e "Excluir de novo". Nada é apagado sozinho.

## 24/12/2026 09:02

**Backup: o arquivo sai primeiro, e a busca procura só as fotos que faltam.**

A busca antiga confundia foto guardada no aparelho com foto faltando: bastava um item com foto perdida para ela baixar da nuvem o pacote de fotos de quase todos os itens.

1. A lista do que falta é montada no aparelho, e na nuvem só são abertas as pastas desses itens (também em pasta antiga ou renomeada do projeto).
2. O backup é entregue assim que fica pronto. Se a busca trouxer alguma foto, sai um segundo arquivo, terminado em "com_fotos_devolvidas"; o primeiro não é substituído.
3. "Parar" encerra na hora, mesmo com a nuvem sem responder.
4. Cada pedido à nuvem tem prazo, e a busca inteira também: 3 minutos depois do backup, 20 minutos pelo botão.
5. Foto procurada e que não existe na nuvem não é procurada de novo a cada backup por 7 dias (1 dia se ainda pode subir de outro aparelho). O botão "Devolver fotos" procura sempre.
6. O painel mostra a pasta que está sendo lida e o item que está sendo baixado.

Também: item cujo texto chegou de outro aparelho sem as fotos entra na busca e aparece no resumo do backup (antes não havia aviso). A lista de fotos do item é juntada à da nuvem ou do ponto de restauração, nunca trocada. Depois do backup, os pontos de restauração só devolvem foto a item que perdeu foto: a que foi apagada de propósito não volta sozinha.

## 23/12/2026 18:17

**Sincronização com o OneDrive: compara a versão de cada item, e não o tamanho do arquivo.**

1. Antes de gravar, o app lê o que está na nuvem. Versão antiga não passa por cima da nova: ele recebe a mais nova.
2. A comparação é pela data do arquivo e do item. Antes era pelo tamanho, e uma edição que não mudava o tamanho não subia nem descia.
3. Conferência geral, uma vez por aparelho: cada texto da nuvem é lido e o que estiver para trás sobe. "Sincronizar agora" faz tudo de uma vez; no automático vai aos poucos, no Wi-Fi. O painel mostra "Conferindo versões", com ajuda no "i".
4. Uma só pasta de envio por projeto. Cópia em pasta antiga e cópia de conflito do OneDrive ("risco_x (1).json") não entram no lugar do item, e pacote de fotos de outra pasta não troca a foto do aparelho.
5. Foto só sobe quando a foto muda. Texto que chega não obriga a baixar de novo a foto que já está aqui.
6. Espera 1 minuto sem edição (no máximo 5) e envia só a versão final. Sair do app ou tocar em Sincronizar envia na hora.
7. O número de pendências conta cada item uma vez, e checagem que falhou mantém o último número.
8. Projeto arquivado também fica fora do recebimento rápido.
9. Projeto reativado recebe da nuvem antes de enviar.
10. Pasta antiga do projeto deixa de ser lida depois que tudo está conferido na atual. Continua guardada na nuvem e volta a ser lida se alguém gravar nela.

Nada é apagado da nuvem por estas mudanças.

## 23/12/2026 16:43

**Linhas de vida: validar a revisão do Claude seção por seção, no jeito da revisão do NR-12.**

O botão "Validar" (Revisão com o Claude) abre uma tela própria. Uma seção por vez: à esquerda,
o que foi feito em campo (fotos da seção com o mesmo número citado no texto, respostas,
motivos e nota do inspetor; na conclusão, parecer e não conformidades); à direita, os cartões
"Texto atual do laudo", "Sugestão da IA" e "Seu texto editado", com destaque do que a IA tirou
(riscado) e acrescentou (verde). Aplicar, Manter o atual e Desfazer a decisão gravam na hora.
No topo, uma bolinha por seção com a situação, filtros (A decidir, Com aviso, Decididos, Todos),
troca de linha, Próximo pendente e "Aplicar os N sem aviso" da linha. No computador:
setas mudam de seção, P vai ao próximo pendente e Ctrl+Enter aplica.

**Atualizar modelos pelas planilhas:** passa a retirar os motivos de torque (Torque não
verificado, Torque divergente do projeto, Torque sem marcação de testemunho e Aperto não
verificado com torquímetro calibrado) do modelo e das linhas onde não estão marcados; onde
estão marcados, a prévia lista a linha para desmarcar. Perguntas e motivos com texto novo
(fixações, grampos, zona livre de queda) continuam ligados às respostas já feitas, e a prévia
avisa as seções com texto revisado no laudo, que não mudam sozinhas.

## 16/12/2026 17:12

**Vários laudos separados, um PDF por área.**

- Imprimir › Ajustes › Área do laudo: botão "Vários laudos separados". Marque as áreas (como em "Unir áreas") e toque em Preparar.
- O app monta o laudo de cada área sozinha e abre a janela de impressão com o nome do arquivo já sugerido ("Laudo NR-12 - Empresa - Área"). "Salvar todos em sequência" abre uma janela atrás da outra, com 3 segundos entre elas e botão Parar; "Salvar de novo" refaz uma área.
- Ao fechar, volta o laudo que estava aberto. Sem .zip: o navegador salva um PDF por janela de impressão.

## 16/12/2026 08:59

**Aplicar a resposta da revisão do laudo direto no app.**

- Aba IA › Textos do laudo: bloco novo "Aplicar resposta da revisão", abaixo da planilha. Cole o texto do botão "Copiar minha resposta" do relatório (Roteiro V13 ou V14) ou abra o .txt e toque em "Ler resposta".
- Nada é gravado na leitura. A prévia mostra cada item com a situação (a aplicar, já estava assim, conflito, erro, ignorado, fazer manualmente), o "Hoje" e o "Fica" com o que entra e o que sai destacados, filtro por situação e caixa de marcar. Conflitos vêm desmarcados; erros não podem ser aplicados.
- Ao aplicar: confirma, avisa se o app estiver aberto em outra aba, resolve os números de novo, salva o ponto de restauração "Antes da revisão: <título>", grava pelas mesmas gravações dos botões da Revisão (sem a revisão de português da IA), confere relendo o banco e mostra o progresso do laudo antes e depois, com "Copiar relatório da aplicação".
- Separação de risco (mover risco ou criar tarefa) fica listada para fazer à mão. Resposta do modelo de teste é recusada.

## 15/12/2026 11:20

- Instruções da planilha da IA: com a chave "Permitir que a IA reavalie itens já aplicados" ligada, a IA responde também os campos já decididos no app, com o melhor texto possível (antes a regra nova de deixá-los em branco contradizia esse modo).

## 15/12/2026 10:57

- Miniaturas das fotos da planilha da IA passam de 420 px / qualidade 0,55 para 800 px / qualidade 0,7: a IA enxerga melhor proteção, abertura e fixação. Cada foto fica cerca de 3 vezes maior.

## 15/12/2026 10:42

**Planilha da IA faz o trabalho da revisão por área.**

- Exportação: sai um .zip com a planilha e a pasta "fotos" (miniaturas de 420 px nomeadas pelo ID da linha). Colunas novas de leitura: Nº no app, Nº de pessoas, Estimado pelo app, Fotos do risco, Foto do equipamento, Foto compartilhada com e as seis "No app - ..." (texto que já está no app, com a situação).
- Colunas novas de resposta, com lista suspensa (aba LISTAS): Nome da tarefa, Frequência (FE) e Nº de pessoas (NP) só na primeira linha de cada tarefa; Grau do dano e Probabilidade em todas as linhas com risco; Origem do HRN; Pendência.
- Importação: aplica nome da tarefa, FE, NP, Grau do dano e Probabilidade (o HRN é sempre calculado pelo app). Valor fora da lista é recusado só naquela célula. HRN marcado como decidido por você não muda. Os textos importados guardam a origem "planilha" e a data. A Pendência vira nota no cartão da Revisão. Relatório detalhado na aba IA. Antes de importar, o app salva um ponto de restauração. Aceita a planilha ou o .zip inteiro.
- Marca "decidido por você": gravada quando você muda Probabilidade ou Grau do dano no Laudo, ou FE, NP, Grau do dano ou Probabilidade de um item já existente no formulário.
- Instruções da planilha (COMO PREENCHER): colunas "No app" como referência obrigatória, coerência com os campos do risco, fotos, textos padrão do engenheiro, nome da tarefa, regras do HRN, conflitos decididos sem perguntar, camadas de 1º a 8º e conferência final por linha.

## 13/12/2026 16:28

**Busca da Revisão pelo número do item.**

- O campo de busca da Revisão aceita o número do item, como aparece no cartão: "124.1.1" acha esse risco; "124" acha os riscos do equipamento 124 e "124.1" os da atividade 1 dele ("12" não traz o 124). A busca por texto continua igual.
- Quando o número existe mas está fora do que a lista mostra, aparece um quadro vermelho acima da lista com o motivo de cada item: área não marcada para o laudo, filtro de área, equipamento ou tarefa, ou outra aba de situação. O cartão continua abrindo o item.
- Número que não existe em nenhum projeto: a tela diz isso, em vez de "Nada neste filtro".
- Ícone "i" no quadro com a explicação e exemplos.

## 11/12/2026 18:46

**Backup que busca sozinho as fotos que faltam.**

- Quando o backup termina e percebe que faltou foto (foto que não está no aparelho ou item marcado com foto perdida), o app roda sozinho o "Devolver fotos — o projeto inteiro", sem perguntar: pontos de restauração e nuvem.
- Se a recuperação trouxer alguma foto, o arquivo é gerado de novo já com ela, e só esse é entregue (um arquivo só). Se nada voltar, entrega o da primeira passada.
- A tela de Backup mostra quantas fotos a recuperação automática devolveu e o que continua faltando.
- O botão "Devolver fotos" continua igual quando tocado à mão (com a pergunta).

## 11/12/2026 18:27

**Backup completo que sai em qualquer tamanho e pasta local com as fotos.**

- Exportar backup: o arquivo é montado item por item, lendo do banco só as fotos de cada item e soltando-as em seguida. Antes, todas as fotos iam para a memória de uma vez e o navegador não aguentava o volume atual (2 GB+).
- Foto que não está no aparelho (perdida ou ainda não baixada) não interrompe mais o backup: ele termina, e a lista do que ficou de fora aparece na tela de Backup e na última linha do arquivo. O formato do arquivo é o mesmo; a importação não muda.
- Pasta local: quando o OneDrive segura o arquivo temporário e a troca de nome falha, o item é gravado direto no nome final. Antes, 591 arquivos ficaram só como ".tmp" e eram regravados a cada 2 minutos, sem nunca terminar.
- Pasta local: as fotos passam a ser gravadas em Backup/Fotos, uma imagem por foto, só no computador, cerca de 40 a cada 2 minutos. Nunca são apagadas dali.
- Tela de Backup: texto da pasta corrigido ("as fotos vão junto" deixou de ser verdade em setembro), com ajuda "i" e exemplo na pasta e no backup completo.

## 11/12/2026 17:56

**Sincronização automática que não para.**

- O app aberto o dia todo no computador só enviava e recebia ao tocar em "Sincronizar agora".
- Causa 1: um pedido à Microsoft pendurado (computador que dormiu, rede que caiu) deixava presa a trava da rodada automática até fechar o app. Agora uma rodada parada há 10 minutos, sem avançar, é liberada e anotada no histórico.
- Causa 2: com a janela minimizada ou atrás de outra, nada sincronizava. No computador, o ciclo de 2 minutos agora roda também com a janela escondida; ao voltar para o app, o recebimento confere na hora. Celular e tablet não mudam.
- Nenhuma regra de envio ou de recebimento mudou: só foi acrescentado o vigia e os gatilhos.

## 11/12/2026 16:12

**Diagnóstico da sincronização: registra por que a verificação da nuvem falha.**

- O celular parou de conferir a nuvem em 10/12 e o erro era engolido em silêncio. Agora o app anota onde e qual foi o erro.
- O diagnóstico mostra a última verificação completa e a última falha; o retrato leva os mesmos dados.
- Só registro: nenhuma decisão da sincronização mudou.

## 11/12/2026 12:09

**Diagnóstico da sincronização: botão “Enviar retrato para análise (só texto)”.**

- Manda para o OneDrive (pasta Diagnostico) um arquivo pequeno com, de cada item do Simplificado, o id, a data de alteração, a situação dos textos do laudo e o que o aparelho viu por último na nuvem. Sem fotos e sem os textos.
- Serve para descobrir por que o celular não recebe os textos aplicados no computador: o backup completo, com fotos, é grande demais para sair do celular.
- Só leitura: não muda nada no aparelho nem na sincronização.

## 11/12/2026 11:19

**Escopo e tarefa sem risco no laudo saem da conta das áreas.**

- Equipamento ou tarefa sem nenhum risco não aparece na Revisão (ela é por risco), mas o escopo e a tarefa dele contavam como “sem texto” ou “a revisar” no cartão da área — números que não se achavam em lugar nenhum. Caso real: Tanque calda TNK-016 (Tratamento Químico), 2 “sem texto”.
- Agora esses textos ficam fora da conta e aparecem à parte: “· N textos de equipamento/tarefa sem risco (fora da conta)”.
- Equipamento ou tarefa cujos riscos estão todos desativados: o escopo e a tarefa saem junto, na conta dos desativados.

## 11/12/2026 11:13

**Risco fora do laudo (desativado) sai das contas de revisão e vira métrica própria.**

- Nos cartões de projeto e área (aba Áreas), os textos do risco desativado não entram em aplicados, a revisar, sem texto nem no total. A linha ganha “· N riscos desativados (M textos fora da conta)”.
- Na Revisão, o risco desativado sai de Linhas, A decidir, Resolvidos e Dúvidas, dos filtros de pendência e do “Próximo pendente”. Aparece o quadro “Desativados” com a quantidade. No filtro “Todos” ele continua visível, com a faixa vermelha.
- Escopo e tarefa continuam contando: valem para os outros riscos da máquina.

## 11/12/2026 09:30

**Aplicar em vários usa a largura da tela no computador e no tablet deitado.**

- A folha cresce até quase a tela toda (tela de 900 px ou mais) e os grupos ficam lado a lado: 2 colunas, ou 3 em tela de 1300 px ou mais. Sem agrupamento, as linhas é que ficam lado a lado.
- No celular nada muda.

## 11/12/2026 09:21

**Aplicar em vários mais prático: começa pela área, filtro que limpa a tela e miniaturas.**

- A lista começa só com a área do item. As outras áreas ficam no botão “Mostrar outras áreas (N)”; ao voltar, sai da marcação o que é de outra área.
- O filtro esconde também os grupos e as seções que ficaram sem nenhuma linha (antes sobravam os cabeçalhos vazios). Sem resultado, aparece “Nada encontrado com esse filtro”. “Marcar todos” marca só o que está à vista. O texto do filtro continua ao trocar o agrupamento ou as áreas.
- Cada linha mostra a miniatura da foto do equipamento e, no risco, a do risco. Nos “Demais” de todas as áreas não há miniatura, para a tela não ficar pesada.

## 11/12/2026 09:13

**Aplicar em vários: nome do equipamento com erro de digitação não esconde mais o item.**

- Antes, “Cuba Lumialza 100” e “Cuba Lumiaza 200” (falta um “l”) contavam como equipamentos diferentes, e o risco igual da 200 ficava em “Mostrar os demais”.
- Agora o nome com 1 letra de diferença (2 em nome de 10 letras ou mais) aparece em “Parecidos — confira”, com o aviso “nome do equipamento (quase igual — confira a grafia)”. Nome com menos de 5 letras continua tendo que ser idêntico.

## 10/12/2026 20:05

**Tirar um risco do laudo sem apagar (desativar).**

- Nos 3 pontos do cartão do Laudo: “Tirar do laudo (desativar)”, com confirmação. O risco continua no app com textos, fotos, HRN e número, mas não sai no Excel, no Word nem na impressão do laudo.
- O cartão fica apagado, com uma faixa vermelha discreta na diagonal e a etiqueta “Fora do laudo”. Na tela do risco aparece o aviso, com o “i” de ajuda e o botão “Voltar para o laudo” (também nos 3 pontos).
- A numeração não muda: enquanto o risco estiver fora, o laudo pula o número dele. Sincroniza entre aparelhos como qualquer dado do risco.

## 10/12/2026 19:42

**Aplicar em vários: sugestão da IA igual, ainda sem aplicar, não esconde mais o item.**

- Antes, um item cuja sugestão da IA (aguardando decisão) era igual ao texto aplicado ia para “Mostrar os demais” como “Já tem este mesmo texto” — mesmo sendo do mesmo dado de campo. Caso real: escopo da Centrífuga TRT100 não sugeria a TRT200.
- Agora ele aparece em “Mesmo dado de campo” (ou “Parecidos”), com o aviso “A sugestão da IA dele já é este texto — falta aplicar”. “Já tem este mesmo texto” fica só para quem já tem o texto aplicado, editado ou recusado.

## 10/12/2026 19:11

**Ícone de ajuda nos pontos da Revisão do laudo que não se explicavam.**

- Novo “i” discreto, com texto simples e exemplo, em: escolha do texto do laudo (cartões Campo / Sugestão da IA / Seu texto), Copiar de outro, Não existente, checklist do que existe, biblioteca de medidas e Sugestão do app, Nível de desempenho requerido (PLr/Categoria), Plaqueta e Ler a plaqueta com IA, Dúvida da IA e Baseada em.
- A ajuda começa fechada, vale só para a linha em que foi aberta e não grava nada.
- Dúvida da IA e Baseada em: a explicação, que antes só aparecia passando o mouse (e não existia no celular), agora abre pelo ícone.

## 10/12/2026 12:16

**Substituir foto em campo.**

- Em "Outras fotos" (da máquina e do risco), cada foto tem um botão de troca
  no canto de baixo. Toca, escolhe Câmera ou Galeria, e a foto nova entra no
  mesmo lugar da antiga — a ordem e a escolha de fotos do laudo continuam.
  Pensado para depois de duplicar um equipamento: a cópia vem com as fotos do
  original, e as do original nunca mudam.
- A troca chega aos outros aparelhos: o item anota qual foto foi trocada por
  qual, e o aparelho que recebe só troca exatamente aquela foto, e só quando a
  nova chegou de verdade. Apagar e pôr outra continua não chegando (a lista
  que vem da nuvem nunca diminui nem é trocada com a mesma quantidade de fotos).
- Na Foto Geral e na Plaqueta, a troca pelos botões de câmera/galeria que já
  existiam passa a manter a foto escolhida para o laudo nos riscos da máquina.
- Ícone "i" ao lado de "Outras fotos" com a explicação e um exemplo.

## 09/12/2026 00:41

**Correção única dos textos antigos: inclui a descrição de campo da tarefa e
da máquina.**

- O acento que faltava ("maquina", "proxima", "frequencia"...) também é
  corrigido na descrição de campo da tarefa e da máquina, que vai para o
  laudo quando não há texto aplicado. O nome da máquina e da tarefa continua
  intocado (forma o endereço dos arquivos na nuvem); máquina sem nome também
  fica com a descrição como está, porque nela a descrição faz as vezes de nome.

## 09/12/2026 00:39

**Aplicar em vários: ícone de ajuda.**

- Um "i" discreto no canto do título abre a explicação da tela em linguagem
  simples, com exemplos: o que é "Mesmo dado de campo", "Parecidos — confira"
  e "Mostrar os demais", e o que acontece com quem já tem texto.
- Abre fechada; tocar de novo no "i" esconde. As marcações e a rolagem da
  lista não se perdem.

## 09/12/2026 00:29

**Textos antigos corrigidos de uma vez, sem botão: concordância e acentos.**

- Sai o quadro "Concordância dos textos antigos" (Laudo, aba IA) com o botão
  de corrigir. No lugar, a correção roda sozinha, uma única vez em cada
  aparelho, logo depois de ele receber as novidades da nuvem.
- Corrige "instalada em o eixo" para "instalada no eixo" (e "de a", "a o")
  nos textos de campo, nas sugestões e também nos textos já aplicados no
  laudo — que continuam aplicados.
- Corrige acento que faltava em palavras que não existem sem ele ("nao",
  "valvula", "protecao", "possivel", "Risco Ergonomico"...), nos textos do
  laudo e nos textos de campo do risco. Palavra que existe dos dois jeitos
  (esta/está, inicio/início) não é tocada. Nome de máquina, tarefa, área e
  projeto também não (mudaria o endereço dos arquivos na nuvem).
- Antes de mexer, salva um ponto de restauração. Projeto arquivado não é
  tocado. Um aviso diz quantas correções foram feitas.

## 08/12/2026 23:29

**Aplicar em vários: os compatíveis aparecem primeiro.**

- A lista abre só com os itens em que a mesma resposta serve:
  - **Mesmo dado de campo**: o levantamento de campo é igual ao do item de
    origem (equipamento sem a TAG, tipo, descrições, medidas marcadas). Tem
    "Marcar todos".
  - **Parecidos — confira**: mesmo equipamento (e mesma tarefa ou mesmo
    risco), mas com algum dado de campo diferente — a tela diz qual — ou com
    o texto citando algo que é só da origem (ex.: "Secador 100" indo para o
    Secador 300).
- O resto fica no botão "Mostrar os demais". O filtro de texto procura em
  todos.
- Item que já tem exatamente esse texto não é oferecido de novo.
- O aviso "Já tem texto — será substituído" deixou de grudar no texto ao lado.

## 08/12/2026 23:13

**Biblioteca de medidas: "instalada em o eixo" vira "instalada no eixo".**

- O modelo da biblioteca já fazia a contração desde 10/09/2026, mas os riscos
  montados antes disso guardaram o texto antigo ("instalada em o eixo",
  "existente de a esteira", "acesso a o sensor"), que seguia para a mitigação
  existente, a solução proposta e o laudo.
- Novo em Laudo, aba IA: "Concordância dos textos antigos". Mostra quantos
  textos têm o erro, com exemplos de antes e depois, e corrige com
  confirmação. Só muda a preposição antes do componente do risco; nenhuma
  outra palavra. Texto que já está no laudo só muda se você marcar a opção, e
  continua aplicado. Projeto arquivado não é tocado.
- Frase da função de segurança (PLr): faltava a preposição antes do
  componente em 11 medidas ("o movimento perigoso a correia deve parar"
  passa a "o movimento perigoso da correia deve parar"; "de acesso o eixo"
  passa a "de acesso ao eixo").

## 08/12/2026 22:25

**Sincronização: o laudo revisado num aparelho passa a aparecer nos outros
(ex.: começar no computador e continuar no celular).**

- Causa: o projeto foi renomeado (Corteva Agriscience para Vylor) e ficou com
  duas pastas na nuvem. Um aparelho continuava gravando na pasta antiga, e os
  outros só liam a pasta nova quando o mesmo item existia nas duas. Na nuvem
  havia 68 itens (máquinas, tarefas e riscos, quase todos com texto de laudo
  aplicado) com a versão mais nova só na pasta antiga.
- Agora, quando o mesmo item existe nas duas pastas com conteúdo diferente, o
  aparelho confere também a cópia da pasta antiga (uma vez) e fica com a mais
  nova pela data de edição. Nada é apagado e a versão mais nova nunca é
  trocada por uma mais velha.
- O aparelho que recebe a versão mais nova a regrava na pasta principal; a
  partir daí todos os aparelhos se acertam sozinhos.
- Primeira sincronização depois da atualização: confere uma vez as cópias
  repetidas (cerca de 1.500 arquivos pequenos de texto, poucos MB).

## 06/12/2026 18:09

**Laudo: usar uma foto do equipamento como foto do risco.**

- Ao abrir uma foto do equipamento no visualizador aparecem os botões "Usar
  no laudo deste risco como 1ª foto / 2ª foto", iguais aos das fotos do
  risco. A foto passa a sair no laudo impresso desse risco e nas miniaturas
  RISCO / RISCO 2, e fica marcada como LAUDO 1/2 na faixa.
- A foto NÃO é copiada: o risco só aponta para ela, que continua guardada uma
  vez, no equipamento. Nada duplica na galeria, no Word nem na nuvem.
- O apontamento é pela própria foto, não pela posição: apagar ou reordenar
  fotos do equipamento nunca troca a foto do laudo por outra. Se ela for
  apagada, o laudo volta à regra de sempre. Girar a foto mantém a escolha.
- O Excel da Corteva continua com a foto principal do risco na coluna da
  foto do risco.

## 06/12/2026 17:56

**Visualizador de fotos: zoom com a rolagem do mouse e X vermelho.**

- Com o mouse sobre a foto, a rolagem aproxima e afasta, no ponto onde está
  o cursor. Com zoom, arrastar a foto leva a qualquer região dela. No
  celular, dois dedos fazem o mesmo. Duplo clique alterna entre aproximar e a
  foto inteira; "Ajustar à tela" (ou Esc) volta à foto inteira.
- O zoom é só para olhar: nada é gravado. Trocar de foto volta ao tamanho
  normal.
- Apertar "Recortar com zoom" com a foto ampliada já abre o recorte no
  trecho que estava na tela.
- O botão de fechar (X) do visualizador fica vermelho, no canto superior
  direito.

## 06/12/2026 17:02

**Fotos do laudo: girar funcionando, recorte com zoom e foto maior na tela.**

- Girar a foto no visualizador voltou a funcionar. A foto fica guardada no
  banco do aparelho e o botão tentava girar só a referência a ela, o que
  falhava sempre.
- Novo botão "Recortar com zoom" no visualizador: aproxime (rolagem do mouse,
  botões + e −, ou dois dedos) e arraste para enquadrar. O quadro tem a mesma
  proporção da foto, então o recorte sai na mesma proporção da original.
- O recorte é salvo como foto NOVA do mesmo risco (ou do mesmo equipamento);
  a original continua no cadastro. Se a original era a 1ª ou a 2ª foto do
  laudo, o recorte assume essa vaga — dá para trocar pelos botões "Usar no
  laudo como".
- No computador (e em tablet deitado), o visualizador passa a usar a altura
  toda da tela para a foto; miniaturas, escolha da foto do laudo e botões
  ficam numa coluna à direita. No celular o layout continua o mesmo.

## 04/12/2026 15:42

**Laudo: escolher as duas fotos do risco que vão para o laudo.**

- As miniaturas RISCO e RISCO 2 (cabeçalho da linha e cartões da Revisão)
  passam a ser sempre exatamente as duas fotos do laudo impresso, na mesma
  ordem. Antes, num risco sem foto principal, a miniatura podia mostrar uma
  segunda foto que o laudo não usava.
- No visualizador, as fotos do laudo ficam marcadas: "LAUDO 1" e "LAUDO 2" na
  faixa de miniaturas (em laranja) e "No laudo: foto 1/2" no título. A folha
  da galeria também marca as duas.
- Em qualquer foto do risco aparecem os botões "Usar no laudo como 1ª foto /
  2ª foto". Escolher uma foto que já estava na outra vaga troca as duas.
- Nenhuma foto muda de lugar no cadastro: o app guarda só qual posição vai
  para o laudo. Sem escolha feita, vale a regra de sempre (foto principal +
  1ª extra). Apagar uma foto extra no cadastro ajusta a escolha sozinho.
- O Word continua com todas as fotos do risco e o Excel da Corteva continua
  com a foto principal na coluna da foto do risco.

## 03/12/2026 21:16

**Laudo → IA reorganizada em sub-abas (modelo 2).**

- A aba IA do Laudo ganhou quatro sub-abas: **Textos do laudo** (exportar a
  planilha, copiar as instruções, importar a resposta e o interruptor de
  reavaliar), **Plaqueta**, **Instruções** (o texto que vai para a IA) e
  **Avançado** (as funções clássicas de conexão direta, ainda hibernadas).
- Só um assunto aparece por vez. As explicações longas ficaram atrás de
  "Como funciona", que abre quando você quiser ler.
- Nenhuma função foi tirada: os mesmos botões e interruptores, só em lugares
  novos. A mesma tela também aparece em Configurações → IA.

## 03/12/2026 19:59

**Laudo: copiar um risco para vários equipamentos de uma vez.**

- No menu do cartão (⋮) da Revisão, a opção "Copiar para vários equipamentos"
  abre a lista dos equipamentos das áreas do laudo, separados por área, com
  uma caixa para marcar cada um (e uma no título da área para marcar todos).
- As outras áreas do projeto ficam escondidas atrás do botão "Mostrar outras
  áreas do projeto".
- O risco vai com fotos, HRN e medidas. Se o equipamento já tem uma tarefa com
  o mesmo nome, o risco entra nela; senão, a tarefa é copiada junto. A lista
  mostra qual dos dois casos vale para cada equipamento.
- As fotos não são duplicadas (a cópia usa a mesma foto) e os textos do laudo
  das cópias voltam para "aguardando sua decisão", como no Copiar risco.

## 03/12/2026 19:45

**Laudo: "Novo risco" mostra só as áreas em questão.**

- Ao criar um risco pela Revisão, a lista de áreas traz só as áreas do laudo
  (as marcadas na aba Áreas) daquele projeto. Com o filtro de área ligado,
  aparece só a área filtrada.
- Se sobrar uma área só, ela já vem escolhida.
- As outras telas que usam a mesma janela (mover, duplicar, adicionar risco)
  continuam mostrando todas as áreas, como antes.

## 03/12/2026 19:21

**Laudo: segunda foto do risco no cabeçalho e fotos abrindo direto em tela cheia.**

- Na tela "Revisar textos" de cada linha, o cabeçalho mostra também a segunda
  foto do risco (RISCO 2), quando ela existe.
- Tocar numa miniatura (no cabeçalho ou nos cartões da Revisão) abre aquela
  foto direto em tela cheia, sem passar pela folha da galeria.
- No visualizador, as miniaturas de todas as fotos da linha ficam embaixo;
  tocar numa delas troca a foto. A atual fica destacada.
- O botão da galeria (com o número de fotos) continua abrindo a folha da
  galeria, como antes.

## 03/12/2026 19:08

**Laudo: baixar a foto e trocar de foto pelo teclado no visualizador.**

- No visualizador de fotos da linha (o que tem os botões de girar), há um
  botão para baixar a foto aberta. No computador ela é baixada direto; no
  celular abre o Compartilhar. O nome do arquivo leva o número do risco, o
  equipamento e qual foto é.
- No computador, as setas ← e → trocam de foto e o Esc fecha o visualizador.
  Com o visualizador fechado, as setas continuam trocando de linha, como antes.

## 03/12/2026 19:03

**Laudo: o seletor de tarefas da Revisão não repete o mesmo nome.**

- Antes, a lista mostrava uma linha por tarefa cadastrada: "Limpeza e
  higienização" de 9 equipamentos aparecia 9 vezes. Agora cada nome aparece uma
  vez, com o número de equipamentos ao lado, e escolher o nome mostra os riscos
  dessa tarefa em todos os equipamentos.
- Com um equipamento escolhido, a lista continua só com as tarefas dele.

## 03/12/2026 18:57

**Laudo: criar risco pela Revisão, com foto do próprio equipamento recortada.**

- Na Revisão do Laudo há o botão "Novo risco" (escolhe área, equipamento e
  tarefa, já posicionado pelos filtros da tela) e, no menu de cada cartão,
  "Novo risco nesta tarefa".
- No cadastro do risco, o botão "Usar foto do equipamento" mostra todas as
  fotos já ligadas ao equipamento (geral, plaqueta, extras e as fotos dos
  outros riscos dele). Ao tocar numa foto, abre o recorte: arrastar posiciona
  e o zoom aproxima (também com dois dedos).
- O recorte mantém sempre a proporção da foto original, para a foto do risco
  sair no mesmo formato das outras no laudo. A foto original não muda; o
  recorte vira uma foto nova do risco e só é gravado ao tocar em Salvar.

## 03/12/2026 17:59

**Laudo: resumo das áreas no cabeçalho de cada projeto.**

- Na lista de áreas do Laudo, embaixo do nome de cada projeto, aparece o total
  de áreas e quantas estão aplicadas, a revisar e sem texto.
- A área entra na mesma classe do selo dela na lista: com algum texto a
  revisar conta como "a revisar"; sem nada a revisar mas com texto faltando,
  "sem texto"; com tudo aplicado, "aplicada". As contas sempre fecham com o total.

## 11/11/2026 10:19

**Laudo: data e hora da última aplicação e da última importação em cada área.**

- Na lista de áreas do Laudo, embaixo do resumo de cada área, aparece "Última
  aplicação" (texto aplicado ou editado por você) e "Última importação de
  respostas" (planilha da IA ou .json).
- As datas viajam junto com os textos na sincronização. Área aplicada antes
  desta versão mostra só o dia da última aplicação (o app não guardava a
  hora); a importação aparece a partir da próxima.

## 10/11/2026 18:28

**Importação de textos: campo a revisar recebe a resposta nova; aplicado não muda.**

- Ao importar a planilha da IA (ou o .json), o campo que está "a revisar"
  (sugestão ainda sem decisão) passa a receber a resposta nova no lugar da
  sugestão antiga, sem precisar ligar a reavaliação. Aplicado, editado e
  recusado continuam intocados; o texto que já vai para o laudo nunca muda.
- A planilha exportada deixa de listar os campos a revisar na coluna "Já
  decidido no app", para a IA responder neles.
- O aviso de reavaliação passa a contar só o que está aplicado ou editado, e a
  mensagem final mostra quantos textos a revisar foram atualizados.

## 10/11/2026 17:48

**Biblioteca de medidas: citações de norma revisadas e conferidas nos PDFs.**

- Conferência das 45 frases prontas contra a NR-12 atualizada e as normas da
  pasta (item e página). Mudaram: proteção móvel com bloqueio (nota com 12.5.6
  b e 12.5.9.1), arestas (ISO 12100, item 6.2.2.1), cerca (+12.5.1.1), cortina
  de luz (+Anexo I), rearme (+12.5.3), cabo de emergência (sai o 12.8.7),
  modo de manutenção (+12.4.8), sinalização (nota passa à ISO 12100, item 6.1),
  capacitação (+12.16.2, texto da reciclagem), passarela (nota do 12.8.2.1),
  rampa (+Anexo III, item 6.1), inscrições (+12.12.4.1), categoria (texto) e o
  nome ABNT NBR ISO 13849-1 padronizado.
- Medida nova "Parada de emergência ao longo de transportador contínuo"
  (NR-12, item 12.8.7), com função de segurança e PLr.
- Vale para escolhas novas em campo, para a Sugestão Solução e para a tabela da
  planilha da IA. Textos já gravados nos riscos não mudam sozinhos.

## 10/11/2026 11:57

**Base para a IA: empresa e cidade do projeto no nome do arquivo.**

- Ex.: "base_para_ia - Corteva - Formosa-GO - Debulha.xlsx". A IA (e quem
  recebe o arquivo) sabe de qual cliente e unidade é a planilha sem abrir, e
  quais documentos do cliente valem. Mais de um projeto: o primeiro e quantos
  mais. Colunas da planilha não mudaram.

## 10/11/2026 11:48

**Planilha da IA: linha PROJETO:, malha contra passagem de dedo e valor da tabela.**

- As instruções da planilha (aba COMO PREENCHER e botão de copiar) saem com a
  linha "PROJETO: cliente — unidade" preenchida pelo app (Empresa / Unidade e
  Cidade do projeto). Se o texto não tiver a linha, ela entra no topo. O editor
  em Configurações continua mostrando o texto com os marcadores.
- Medida nova "Tela ou grade contra passagem de dedo": malha com abertura
  máxima de 4 mm, conforme NR-12, item 12.5.11 e item 12.5.12; ABNT NBR ISO
  13857; ABNT NBR ISO 12100 (conferida na ISO 13857:2021, item 4.2.4.1,
  Tabela 4). Aparece no checklist de campo e na tabela de medidas da planilha.
- Valor numérico de norma no texto: permitido só quando vem escrito na linha
  da tabela de medidas escolhida, reproduzido exatamente.

## 09/11/2026 21:21

**Planilhas com "Perigo"; Nº na coluna C do Resumo; cabeçalho da tabela da conclusão.**

- Planilhas (CSV, XLS, Excel sem macro e cabeçalhos do .xlsm da Corteva): "Nome do
  Perigo", "Descrição do Perigo", "Foto do Perigo" e "Fotos Extras do Perigo" no
  lugar de "Risco". "Nível de Risco", HRN e mitigação continuam como estavam. No
  .xlsm só muda o texto do cabeçalho; as colunas e as macros ficam iguais.
- Excel sem macro, Resumo: o Nº passa para a coluna C (na Base Completa ele já
  estava em C). No .xlsm da Corteva continua no fim (AW / N), por causa das macros.
- Laudo A4: o cabeçalho da tabela da conclusão anda junto da primeira linha. Com
  conclusão longa, ele ficava sozinho (ou cortado) no pé da página anterior e a
  tabela começava sem cabeçalho.

## 09/11/2026 15:55

**Revisão: mover o risco para outra máquina ou tarefa.**

- No menu (⋮) de cada card da Revisão, e no topo do item, a opção "Mover para
  outra máquina ou tarefa" escolhe área, máquina e tarefa de destino, dentro do
  mesmo projeto. O risco leva junto textos do laudo, fotos, HRN e PLr; o escopo
  e o texto da tarefa passam a ser os do destino, e o número 1.1.1 é recontado.
- A tela continua na Revisão. Se a área de destino não estiver marcada na aba
  Áreas, o aviso diz isso (o risco some da lista até a área ser marcada).

## 09/11/2026 15:20

**Número único do risco no projeto: 1.1.1 = Equipamento.Atividade.Risco.**

- Contado dentro do projeto, na ordem do cadastro: o equipamento segue de uma
  área para a outra; a atividade conta dentro do equipamento; o risco, dentro da
  atividade. Incluir, excluir ou arrastar no meio renumera o que vem depois.
- Laudo A4: no selo de cada risco, na faixa da atividade (ex.: "5.1 – LIMPEZA"),
  no inventário (número do equipamento) e na tabela da conclusão.
- Planilhas: coluna "Nº" no CSV, XLS e Excel sem macro. No .xlsm da Corteva, a
  coluna Nº entra no FIM (AW na Base Completa, N no Resumo), para não deslocar
  as colunas que as macros usam. Inventário com o número do equipamento.
- Word: o mesmo número.
- Cards: equipamentos, atividades, riscos e Revisão mostram o número.

## 28/10/2026 17:00

**Aba Exportar: os avisos dizem onde está a pendência.**

- O aviso de textos agora lista cada área marcada para exportar que ainda tem
  algo a decidir, com o projeto e o que falta. O botão "Revisar" abre a Revisão
  já filtrada nessa área, sem mudar as áreas marcadas.
- O que estiver em riscos desmarcados do laudo A4 é apontado à parte: não sai
  na impressão, mas vai para o Excel.
- O aviso de dados administrativos mostra o projeto e quais campos faltam.

## 28/10/2026 16:34

**Laudo A4: Shift+Enter pula linha nos textos de cada item.**

- No modo Editar, Shift+Enter pula linha em escopo, tarefa, descrição do risco,
  mitigação existente e solução. Enter continua salvando. O nome do risco e os
  dados de cadastro seguem numa linha só.
- O laudo passa a respeitar as quebras de linha desses textos, inclusive as
  digitadas na aba Revisão.

## 28/10/2026 15:25

**Laudo A4: botão Editar — os textos se alteram direto nas páginas.**

- Na tela Imprimir, o botão "Editar" (barra de cima, ou o lápis nos botões
  flutuantes) deixa cada texto do laudo contornado e editável na própria página.
  "Concluir edição" remonta o laudo com os textos novos.
- Textos fixos (título da capa, Normativo, Metodologia, contracapa, faixas e
  rótulos): ao salvar você escolhe "Só neste laudo" ou "Em todos os laudos". Dá
  para voltar ao padrão ou ao texto original a qualquer momento.
- Dados de cadastro (empresa, CNPJ, responsável, nº do documento, ART, data da
  inspeção, dados do equipamento, empresa responsável): salvar corrige o próprio
  cadastro, então planilhas e Word ficam iguais ao laudo.
- Textos de cada item (escopo, tarefa, nome e descrição do risco, mitigação
  existente, solução) e a conclusão: grava o mesmo texto da aba Revisão / do
  botão Conclusão.
- Tabelas de HRN e PLr não se editam aqui: saem das mesmas tabelas que
  classificam os riscos.

## 28/10/2026 09:16

**Laudo: "Não existente" na Mitigação existente.**

- No cartão Mitigação existente da revisão do laudo, o botão "Não existente"
  aplica num toque a frase "Não há medida de proteção implantada para esta
  exposição." — a mesma que a planilha da IA usa nesse caso. Aparece na barra do
  cartão e também enquanto você edita o texto.
- Só o texto do laudo muda. O checklist do que existe e a descrição de campo
  ficam como estavam.

**Laudo A4: o Risco residual previsto não volta mais ao valor antigo.**

- O que você escolhia no quadro "Risco residual previsto" ficava gravado, mas a
  tela, ao se redesenhar sozinha (a página "piscava", por exemplo quando a
  sincronização terminava), voltava a mostrar o valor anterior. Agora a tela
  acompanha a escolha.

## 27/10/2026 13:51

**Nome do risco: o mesmo na lista, no formulário e no laudo.**

- Depois que o nome do risco foi aprovado ou editado na revisão do laudo, o
  formulário do risco passa a mostrar e editar esse mesmo nome. Mudou ali, muda
  na lista, em "Todos os riscos", no laudo A4 e nas exportações (CSV, Excel,
  Excel com fotos, planilha .xlsm da Corteva e Word).
- O nome registrado em campo fica guardado como estava, para refazer a análise
  do risco sem perder essa informação. O formulário mostra esse nome logo abaixo
  do campo quando ele é diferente. A planilha de textos para a IA continua
  levando o nome de campo, para a análise partir do que foi visto em campo.
- Antes, mudar o nome no formulário trocava só o nome de campo, que ficava
  escondido atrás do nome do laudo — a lista continuava com o nome antigo.

## 27/10/2026 08:07

**Apreciação de Risco - NR-12 com o mesmo layout do Linhas de vida.**

- Barra de cima: título no padrão do Linhas de vida e as ações da tela à direita
  ("Dados" do projeto, "Área" para editar a área aberta e, no computador, o "+"
  de criar). No celular o "+" continua no botão redondo.
- Barra de baixo: ganhou "Módulos" no fim. O atalho de risco (⚠) continua no centro.
- Configurações em seções (Conta e aparelho, Laudo, Acompanhamento, Aparência).
  "Trocar de módulo" saiu daqui porque agora é o "Módulos" da barra de baixo.
- Cartões com lápis de editar ao lado do menu ⋮. Tocar no nome continua editando,
  e Excluir continua só dentro do menu.
- No computador: listas em duas colunas (arrastar para ordenar segue a ordem
  linha a linha), tabela de riscos mais larga e atalhos no painel do projeto
  (Riscos do projeto, Revisão dos textos, Laudo em A4).
- Laudo em A4 igual ao do Linhas de vida: prévia na largura toda, duas páginas
  lado a lado (botão 1/2 junto do zoom) e "Ajustes do laudo" num painel à esquerda,
  com alfinete para deixar fixo. Na barra de cima: "Laudo 1 de N", ‹ › para trocar
  de área, "Revisar" e "Gerar PDF". O que sai no PDF não mudou.

Nenhuma função saiu, e dados, cálculo, laudo e sincronização não mudaram.

## 26/10/2026 17:43

**Tela inicial: só Linhas de vida e Apreciação de Risco - NR-12.**

O módulo "NR-12 Simplificado" passa a se chamar "Apreciação de Risco - NR-12" na
tela inicial, e o "NR-12 Completo" sai da tela (oculto). Os projetos do Completo
não são apagados: continuam no backup e na sincronização. Quem tinha parado dentro
do Completo abre na escolha de módulo.

## 26/10/2026 17:27

**Linhas de vida: telas aproveitam a largura do computador.**

No computador (janela a partir de 1100 px), as listas de projetos, setores, linhas e
modelos passam a ocupar duas colunas, e as demais telas do módulo (Configurações,
Revisão com IA, Backup, Empresa, revisão da linha, busca, nova linha) ficam mais largas.
Na tela do laudo, a prévia usa a largura toda e mostra duas páginas lado a lado quando
couberem; o botão "1/2" ao lado do zoom troca entre uma e duas páginas. O preenchimento
em campo e o celular não mudam.

## 26/10/2026 08:36

**Laudo A4: botão para mostrar ou ocultar tudo o que envolve PLr.**

Há empresas que não querem ver PLr no laudo. Na montagem do laudo (Laudo → Imprimir)
há um botão novo, "PLr no laudo" / "PLr oculto". Oculto, o laudo sai sem:
- a coluna "Função de segurança (PLr)" de cada risco;
- o "Maior PLr identificado" e a nota de cada equipamento;
- a parte de PLr do quadro "Risco residual previsto" (Exposição, Possibilidade de
  evitar e o PLr previsto); o quadro fica só com o HRN;
- a ABNT NBR 14153 (categorias de segurança) na lista do Normativo.

A escolha fica guardada no projeto (vale para todos os laudos daquela empresa e
sincroniza com os outros aparelhos). Nada é apagado: a classificação de PLr de cada
risco continua no app e volta ao laudo quando o botão é religado.

## 21/10/2026 14:54

**Laudo: o quadro previsto volta a mostrar só o valor previsto de Exposição e Possibilidade de evitar, e o título da mitigação existente fica sem Atende / Não atende.**

A pedido do engenheiro: sai o "hoje → previsto" da versão anterior (o aviso na
Revisão, com o botão "Desfazer a previsão", continua), e no laudo o título fica só
"Mitigação existente". Na Revisão e nas entradas da IA a situação continua aparecendo
quando há medida marcada ou situação escolhida.

## 21/10/2026 14:28

**Laudo e Revisão coerentes: a Exposição prevista aparece como "hoje → previsto" e a mitigação existente deixa de sair como "Atende" quando não há medida.**

- **Exposição (F) e Possibilidade de evitar (P) no laudo.** O quadro "Risco residual
  previsto" mostrava só o valor previsto para depois da solução, e quem lia o laudo o
  tomava pelo de hoje (a Revisão mostrava "2x por turno" e o laudo "Menos de 1x por
  turno"). Agora, quando a previsão é diferente, sai "2x por turno → Menos de 1x por
  turno". Quando é igual, sai só o valor.
- **Aviso na Revisão.** Quando o risco tem previsão de Exposição ou de Possibilidade
  de evitar diferente da de hoje, o bloco da função de segurança mostra a previsão
  que sai no laudo e um botão para desfazê-la (com confirmação).
- **"Mitigação existente — Atende".** Sem nenhuma medida marcada e sem situação
  escolhida, o laudo imprimia "Atende" em cima de um texto que dizia que não havia
  medida. Agora a situação só aparece quando há o que julgar (a mesma regra da
  planilha base para IA). Vale também para o quadro da Revisão e para o que é
  enviado à IA.
- Nenhum cálculo mudou: HRN, PLr e as previsões continuam iguais.

## 20/10/2026 07:04

**Linhas de vida: tela do laudo com painel de ajustes à esquerda; revisão com IA por arquivo e aplicação em lote.**

- Laudo da linha: a prévia ocupa a tela. Os ajustes (avisos antes de imprimir, parecer, capítulos, memorial, Metodologia, Normas, Anexos, Assinatura, Ir para, Atualizar prévia) ficam num painel à esquerda que abre ao passar o mouse na faixa "Ajustes" (no celular, com um toque); o alfinete deixa fixo. No topo: laudo anterior e próximo (na ordem do número do documento), Revisar e Gerar PDF.
- Revisão com IA: "Baixar arquivo para o Claude" gera um arquivo único com os laudos marcados (cada um com o parecer e o resultado do memorial como contexto). A resposta volta por "Importar resposta" ou arrastando o arquivo. "Aplicar os N sem aviso" aplica de uma vez o que passou nas conferências (com ponto de restauração); os textos com aviso ficam para conferir um por um. O caminho por pacotes continua, recolhido abaixo.

---

## 20/10/2026 06:28

**Linhas de vida: navegação mais simples (painel do projeto, uma ação em um lugar só, Configurações em grupos) e limpeza do código.**

- Escolha de módulo: cartões lado a lado no computador (o texto não encosta mais na borda), destaque no último módulo usado e botão "Continuar" para a linha onde você parou. Nomes: Linhas de vida, NR-12 Simplificado, NR-12 Completo.
- Projeto: resumo (finalizadas, em aberto, para validar) e atalhos pequenos com contagem (Conferir antes do laudo, Revisão com IA, Laudos em PDF). Cada setor mostra as linhas dele: tocar abre a linha direto; Laudo, Validar e o menu da linha ficam na própria linha.
- Uma ação em um lugar só: Configurações e Módulos ficam só na barra de baixo; o "+" fica no topo no computador e como botão redondo no celular; saíram o "Laudos" repetido do topo dos setores, o "Imprimir" do topo do laudo (fica "Gerar PDF") e o atalho repetido da revisão em "Conferir antes do laudo". Busca e filtros da lista de linhas só a partir de 4 linhas.
- Configurações em grupos (Conta e aparelho, Laudo, Cálculo). Novas páginas: "Textos do laudo" (Metodologia, Normas, Assinatura) e "Revisão com IA" (prompt e tamanho dos pacotes). "Atualizar modelos pelas planilhas" foi para a tela de Modelos. "Trocar de módulo" fica só na barra de baixo.
- Limpeza: saíram a migração automática dos checklists (uso único, já aplicada) e a tela antiga do laudo do projeto. O app ficou cerca de 357 KB menor.

---

## 14/10/2026 10:00

**Revisão com o Claude: resultado da resposta colada por linha.**

- Cada linha do pacote mostra quantos textos ficaram para validar ou "sem mudanças". Se o Claude devolveu o mesmo texto que já está no laudo, o pacote diz que não há nada para validar (antes aparecia como "Resposta colada" e parecia faltar algo).
- Com textos para validar: botão "Ir para validar" e rolagem automática até a lista "Aguardando validação" depois de guardar.

---

## 14/10/2026 09:34

**Laudos em PDF: "Salvar todos em sequência".**

- Na lista "Um arquivo por linha" (ou por setor), o botão "Salvar todos em sequência" abre a impressão de cada laudo, um depois do outro, com o nome do arquivo já sugerido. Entre um e outro há 3 segundos de pausa; "Parar" interrompe depois do arquivo atual e dá para retomar.
- O navegador não informa se a janela foi salva ou cancelada: confira a pasta de Downloads no fim; "Salvar de novo" refaz um item.

---

## 14/10/2026 09:16

**Revisão com o Claude: acompanhamento dos pacotes (copiado, resposta colada).**

- Cada pacote mostra um selo: "Falta copiar", "Copiado: falta colar a resposta", "Resposta parcial" ou "Resposta colada". As linhas do pacote ganham ✓ quando a resposta delas foi colada, e o pacote parcial diz quais faltam.
- Resumo no topo ("1 de 2 respostas coladas...") e destaque do próximo passo. Ao guardar uma resposta, o aviso diz qual pacote ela completou.
- O acompanhamento vale enquanto a revisão está aberta; ao montar os pacotes de novo, recomeça. As respostas guardadas continuam em "Aguardando validação".

---

## 14/10/2026 09:06

**Linhas de vida: numeração dos laudos em ordem alfabética, botão Renumerar e ordenar as listas.**

- Os números de documento novos seguem a ordem alfabética (setor, depois linha; números contam como números). A lista "Laudos em PDF" e a fila de arquivos usam a mesma ordem.
- Cadastro do projeto (computador): botão "Renumerar laudos em ordem alfabética", com confirmação e ponto de restauração. Os números continuam fixos e não mudam sozinhos; use o botão só antes de imprimir ou entregar.
- Listas de setores e de linhas: seletor "Ordenar por" (A a Z, Z a A, número do documento, mais recentes). Padrão A a Z; a escolha fica neste aparelho.

---

## 14/10/2026 08:26

**Linhas de vida: Laudos em PDF (um arquivo por linha ou por setor) e colar foto em Fotos da seção.**

- O botão "Laudos do projeto em um PDF" virou "Laudos em PDF". Na janela, em "Como salvar": um PDF com todos, um arquivo por setor ou um arquivo por linha. Nos dois últimos o app monta uma fila: a cada item abre a impressão com o nome do arquivo já sugerido (empresa, setor ou linha; o número do documento desempata nomes iguais) e você confirma o Salvar. "Salvar de novo" repete um item.
- Fotos da seção: além de arrastar, dá para colar imagem (Ctrl+V) na tela de preenchimento, sem clicar antes; com o cursor numa caixa de texto, o Ctrl+V cola texto normalmente.

---

## 14/10/2026 06:56

**Linhas de vida: cálculo da ZLQ revisado, Planilha de cálculo editável, reprocessar laudos antigos; criticidade por motivo na revisão; arrastar fotos mais robusto.**

- Cálculo do memorial (cabo flexível e rígida): regras revisadas (altura da ancoragem e altura livre abaixo dos pés no veredito, A1 na ZLQ do trava-quedas, fator de queda, vários vãos). Linhas antigas continuam com o cálculo de antes até serem reprocessadas.
- Configurações > Planilha de cálculo: variáveis, constantes e fórmulas visíveis e editáveis, com passo a passo, casos de referência, histórico, exportar e importar.
- Aba "Laudos existentes": lista as linhas horizontais com o ZLQ de antes e de depois e reprocessa todas (ou as marcadas) de uma vez, com ponto de restauração. Respostas, fotos e textos não mudam. O PDF já emitido não muda; gere o laudo de novo.
- Revisão (Resumo e Não conformes): cada motivo marcado aparece com o selo de criticidade igual ao do laudo.
- Arrastar fotos: aceita foto sem tipo (HEIC), avisa por que recusou, destaca o item ao arrastar e aceita soltar na faixa "Fotos da seção".

---

## 13/10/2026 21:43

**Linhas de vida: número de documento automático e fixo por laudo; arrastar fotos para o motivo; conferência sem falsa pendência.**

- Nº do documento: digite uma vez, no projeto, o número do **primeiro** laudo (ex.: MEC7.2026.0820.001-01). Cada laudo recebe o seguinte sozinho (002-01, 003-01...), na capa e na página "Informações Iniciais", no laudo individual e no "Laudos em um PDF".
- O número de cada laudo fica gravado nele e nunca muda nem se repete: reordenar, inserir, apagar ou preencher outra linha antes não troca número nenhum. Cópia de linha, duplicar projeto e mover para outro projeto ganham número novo. Aviso "Novo número" se dois aparelhos numerarem ao mesmo tempo.
- Preenchimento: dá para arrastar fotos do computador para a caixa de um motivo (ou para o item). Imagem solta fora de uma área de foto não abre mais o arquivo no navegador.
- Conferência: item "Não atende" com "Sem foto" confirmado não é pendência. O cartão mostra "tudo conferido" e o botão fica "Abrir"; só o que tem pendência de verdade pede "Corrigir".

---

## 13/10/2026 20:23

**Linhas de vida: atualizar os modelos pelas planilhas (com as linhas já feitas) e legenda das prioridades abaixo de cada quadro de ação.**

- Configurações > "Atualizar modelos pelas planilhas": escolha a planilha de cada modelo, veja a prévia do que muda (textos, criticidade, perguntas e motivos novos, linhas afetadas) e aplique. O app guarda um ponto de restauração antes.
- Atualiza o modelo e as linhas já feitas com ele (finalizadas e em andamento): textos, normas, informações, ações e criticidade. A criticidade de cada pergunta passa a ser a do pior motivo. Respostas, motivos marcados, notas, fotos e status não mudam; um motivo renomeado continua marcado e com as fotos ligadas.
- Perguntas novas entram só no modelo (as linhas existentes não recebem). Pergunta ou motivo que só existe no app fica como está. Rodar de novo com as mesmas planilhas não muda nem duplica nada.
- Laudo: a legenda das prioridades fica logo abaixo de cada quadro de "Ação recomendada".

---

## 13/10/2026 17:24

**Laudo: as fotos das seções agora saem no PDF; inserir fotos na janela de fotos; quadro de não conformidades e legenda mais enxutos.**

- Corrigido: as fotos gerais de cada seção (as da migração e as tiradas na seção) não apareciam no PDF, embora o texto as citasse. Agora entram, com a numeração correta. Gere o laudo de novo para ver.
- Janela "Fotos da seção" do laudo: dá para inserir fotos (botão "Inserir fotos" com o destino escolhido: fotos gerais, item ou motivo) e arrastar arquivos do computador para cada caixa.
- Quadro de não conformidades: a prioridade fica embaixo da imagem, dando mais largura ao item e à ação recomendada.
- Legenda das prioridades: uma linha pequena e cinza no fim do capítulo 3 e do quadro de não conformidades.
- Checklist do laudo: o "ver 3.1" fica embaixo do número do item.

---
## 09/10/2026 16:41

**Aba Áreas do Laudo: os botões "Todas deste projeto" e "Nenhuma" passam para o topo do card de cada projeto.**

Ficavam no fim do card, depois da lista de áreas — que em projeto grande exige
rolar muito. Agora ficam logo abaixo do nome do projeto. As ações são as mesmas.

## 09/10/2026 16:21

**Projetos arquivados deixam de aparecer na aba Áreas do Laudo e de entrar no escopo do laudo.**

- Na Central do Laudo, aba Áreas, só aparecem os projetos ativos neste
  aparelho; os totais ("Todos os projetos") e o "Selecionar todas" também só
  contam os ativos.
- Para não ficar uma área de projeto arquivado marcada escondida (entrando na
  Revisão e nos arquivos sem ninguém ver), o escopo do laudo também ignora as
  áreas de projetos arquivados. Nada é apagado: é só a seleção de áreas; ao
  desarquivar o projeto, as áreas voltam a aparecer na aba Áreas, desmarcadas,
  e basta tocar em "Todas deste projeto".

## 09/10/2026 12:32

**Linhas de vida: textos do laudo personalizados pelas características da linha, revisão dos textos com o Claude e edição à mão, com ou sem IA.**

- Primeira tela da linha: "Características da linha", só com o que muda o texto do laudo: material da estrutura (Concreto ou Aço), tipo de fixação da ancoragem, apoios intermediários, emendas da viga, absorvedor de energia e terminais prensados (conforme o tipo de linha). Tudo é opcional; sem marcação o texto sai genérico, como antes.
- Os textos do laudo deixam de falar do que a linha não tem (concreto, chumbadores, apoios, emendas, absorvedor, terminais). Projeto apresentado ou não é automático, pela resposta da pergunta 1.1: sem projeto, o laudo não diz "conforme o projeto".
- Os modelos e as linhas já existentes recebem os textos novos sozinhos, na próxima sincronização, com ponto de restauração antes. Respostas, motivos, fotos e seções "não se aplica" não mudam.
- Revisar com o Claude (sem API, copiando e colando): uma ou várias linhas e setores de uma vez; o prompt é editado em Configurações e vale em todos os aparelhos; a resposta traz de onde veio cada parágrafo; fica guardada como pendência para validar (antes e depois), com histórico e opção de voltar ao texto de antes. O PDF continua sendo montado só pelo app.
- Editar os textos do laudo com ou sem IA: "Editar texto" em cada página do laudo (à mão) e, na conferência da revisão, o texto do Claude pode ser editado antes de aplicar (os avisos são refeitos e o histórico registra "editado por você").
- Laudo: ícones de prioridade em cada ação recomendada, coluna da pergunta mais larga no checklist, não conformidades sem negrito, "Ação recomendada" nos componentes e memorial da viga rígida sem flecha.
- Fotos como no módulo Completo: a linha chega primeiro com o texto e as fotos baixam depois (no celular, só no Wi-Fi ou pelo botão "Baixar fotos"). Dono da linha por aparelho. Modo campo/escritório sempre automático.

---

## 09/10/2026 07:02

**Módulo "Linhas de vida": novo nome, navegação, modo campo/escritório, faixa offline, conferência antes do laudo, busca e duplicação.**

- O módulo Checklist passou a se chamar "Linhas de vida" e, ao entrar, abre direto nos Projetos.
- Barra de baixo: Projetos, Modelos, Configurações e Módulos; ícones de Configurações e de Trocar módulo no topo. Configurações do módulo: Backup (mesma tela dos outros módulos), Empresa e Responsáveis, Trocar de módulo e Alto contraste. O aviso de backup não configurado leva ao Backup deste módulo.
- Modo campo/escritório: automático por aparelho (celular = campo, computador = escritório), com chave manual por ícones em Configurações. No modo campo somem Modelos, botões de laudo, laudos em lote e a conferência.
- Faixa fixa "Sem internet / Enviando: N linhas aguardando envio".
- Painel "Conferir antes do laudo" por projeto (itens sem resposta, não atende sem motivo, memorial, foto ampla e dados em branco).
- Busca global (projetos, setores, linhas e itens) com filtros de pendência, não conformidade e não enviadas.
- Duplicar projeto e setor (só a estrutura, em branco, ou com respostas e fotos).

---

## 08/10/2026 16:37

**Barra de abas mantém a posição; envio mais rápido; selo "não enviada à nuvem"; abrir a linha confere a nuvem antes.**

- Tela de preenchimento: ao trocar de seção, a barra de abas não volta mais para a primeira; a aba ativa fica sempre visível.
- Sincronização do Checklist: a janela mínima entre rodadas caiu de 45 para 20 segundos, e uma edição feita dentro da janela agenda uma passada logo ao fim dela (antes esperava o ciclo de 2 minutos). Ao sair do app (tela apagada, outro app), tenta subir na hora o que ficou pendente.
- Cartão da linha e do setor mostram "não enviada à nuvem" quando há alteração que ainda não subiu (só com OneDrive conectado).
- Ao entrar numa linha, se faz mais de 20 segundos que a nuvem não é conferida, o app confere antes (espera no máximo 3 segundos) e avisa se a linha foi atualizada por outro aparelho.

---

## 08/10/2026 16:23

**Fim das cópias "(versão de dd/mm hh:mm)" na lista: a versão que perde a disputa fica guardada dentro da linha.**

- Quando duas versões da mesma linha de vida são alteradas ao mesmo tempo e discordam, a mais nova continua como a linha da lista e a outra fica guardada dentro dela (invisível na lista). Nada se perde.
- O cartão da linha mostra "N versão guardada"; no menu da linha, "Versões guardadas": usar uma versão (o conteúdo atual fica guardado no lugar), gerar cópia visível ou excluir.
- As cópias "(versão de ...)" que já existem e discordam do original são guardadas dentro do original (com ponto de restauração antes) e saem da lista e da nuvem.
- Modelos de checklist continuam gerando cópia visível em conflito (não mudou).

---

## 08/10/2026 16:15

**Gerar cópia da linha de vida.**

- No menu (três pontos) do cartão da linha: "Gerar cópia". Escolha o setor de destino (pode ser o mesmo, de outro setor ou de outro projeto).
- A cópia leva respostas, motivos, observações e fotos; a original não muda. Nome "X (cópia)", "X (cópia 2)"...

---

## 08/10/2026 16:10

**Mover linha de vida para outro setor.**

- No menu (três pontos) do cartão da linha: "Mover para outro setor". Lista os setores do projeto e de outros projetos; a linha vai com checklist, fotos e laudo.
- A mudança vai para a nuvem e os outros aparelhos movem a linha também, sem deixar cópia no setor antigo.

---

## 08/10/2026 16:06

**Botões de resposta na ordem Não aplicável, Não atende, Atende.**

- Só a posição dos botões mudou (cartão fechado e cartão aberto do item); as funções são as mesmas.

---

## 08/10/2026 15:43

**Cartão da linha separa "fotos da seção"; aba da seção mostra quantas fotos da seção tem.**

- O cartão da linha mostra "N fotos da seção" à parte de "fotos de conformidade" (as dos itens que atendem).
- Na tela de preenchimento, a aba de cada seção que tem fotos da seção mostra o ícone de câmera com o número.

---

## 08/10/2026 15:33

**Migração: "Não atende" sem motivo marcado volta a ficar sem resposta (pendência); pendências evidentes nos cartões.**

- Itens "Não atende" sem nenhum motivo marcado (e que têm motivos para escolher) ficam sem resposta, mantendo fotos e observação, para serem corrigidos em campo. Vale para as linhas já migradas (uma vez por linha) e para a regra da migração.
- Linha finalizada que ganhar pendência é reaberta (a data de finalização antiga fica guardada na linha).
- Cartões da linha, do setor e do projeto mostram "N pendências para responder" em destaque.

---

## 08/10/2026 15:17

**Fotos da seção também aparecem na tela de Finalizar.**

- Linha finalizada não abre a tela de preenchimento; por isso as fotos da seção (as que vieram de perguntas "Atende" na migração) não eram vistas. Agora a tela de Finalizar lista, por seção, as fotos da seção.

---

## 08/10/2026 14:58

**Checklists novos de linha de vida (Vertical, Horizontal flexível, Horizontal rígida): modelos inseridos e linhas migradas automaticamente, uma única vez; fotos da seção; prioridade por motivo.**

- Na primeira sincronização bem-sucedida da versão nova, o app cria os modelos "Novo - Vertical", "Novo - Horizontal Flexível" e "Novo - Horizontal Rígida" (ids fixos) e migra as linhas da Horizontal Rígida (em andamento e finalizadas) pelo De-Para, depois de criar um ponto de restauração. Não há botão: roda sozinho e avisa com uma mensagem.
- A linha antiga fica inteira guardada dentro da linha migrada. Motivo sem equivalente vira observação; nunca se deduz "Atende" por falta de resposta.
- Fotos de perguntas que atendem vão para "Fotos da seção"; as de Não atende ficam no item/motivo equivalente.
- Em campo, cada seção ganha o bloco "Fotos da seção" (galeria ou câmera), que abre a seção no laudo.
- Prioridade passa a ser por motivo, com o nível "Boa prática".
- A sincronização não junta versões da mesma linha com checklists diferentes (migrada x não migrada).
- A lista de linhas mostra o nome atual do modelo (renomear o modelo vale para todas as linhas).

---

## 07/10/2026 19:40

**Laudo: o corpo não repete mais a pergunta do checklist; seção só com "não se aplica" não diz que falta responder.**

- Item "Não atende" sem texto de motivo (nenhum motivo escolhido, ou motivo sem texto no modelo) entrava no corpo do laudo com a pergunta do checklist ("Não atende: A empresa possui o projeto...?"). Agora entra por uma frase só no fim das pendências da seção, com o número do item, a norma, as fotos e a nota do inspetor: "Não atendem os requisitos dos itens 1.1 (NR-35 Anexo II 3.3 e 4.1), 1.2 (...) e 1.4 (...), conforme o Checklist deste relatório."
- Seção em que todos os itens foram marcados "não se aplica" mostra "Todos os itens desta seção foram marcados como não se aplicam a esta linha de vida." (antes dizia "Nenhum item desta seção foi respondido ainda").
- O quadro de não conformidades da Conclusão continua listando a pergunta do item (é a tabela de referência).

---

## 07/10/2026 18:10

**Cartão da linha de vida com o resumo do checklist e das fotos do laudo.**

- Cada cartão da lista de linhas mostra: quantos itens atendem, não atendem e não se aplicam (N/A), e quantas fotos o laudo leva, separadas em fotos de conformidade (itens que atendem) e fotos de não conformidade (itens que não atendem). Seções marcadas "não aplica" ficam de fora, como no laudo. Continuam o status, o percentual preenchido e o selo de itens pendentes (agora também em linha finalizada que ainda tem item sem resposta).

---

## 07/10/2026 18:12

**Laudo, página 2: coluna da direita mais à direita e datas em DD/MM/AAAA.**

- Nos quadros "Informações Iniciais", "Dados do Solicitante" e "Dados do Responsável", a coluna da direita começa mais à direita (as colunas passam de 1 para 1,45 de largura na esquerda contra 1 na direita).
- "Data da Inspeção" e "Validade da Inspeção" saem como 05/10/2026 e 05/10/2027, como na capa (antes "05 de outubro de 2026").

---

## 07/10/2026 18:05

**Cópias de linha: item deixado em branco de propósito no original não é preenchido pela cópia.**

- A junção das cópias "(versão de ...)" só junta quando a cópia não discorda do original e, se a cópia tem resposta em item que o original deixou em branco, só quando o original é uma "casca" (menos da metade das respostas da cópia, como o original esquecido de uma cópia velha). Original quase completo com um item em branco (que pode ser proposital, por exemplo à espera de um motivo no modelo) fica como está, e a cópia aparece para a pessoa decidir.

---

## 07/10/2026 18:00

**Cópias "(versão de ...)": a junção agora roda a cada sincronização, então a cópia some sozinha quando a diferença é acertada.**

- Antes a junção das cópias rodava uma única vez por aparelho. Agora, a cada sincronização, o app confere se alguma cópia deixou de discordar do original (porque era igual, ou porque a pessoa acertou o item que diferia) e, se sim, junta e remove a cópia (com ponto de restauração antes). Copia que ainda discorda em algum item continua aparecendo, para a pessoa decidir.

---

## 07/10/2026 17:45

**Dados do projeto: deixa claro que salva sozinho e avisa ao sair.**

- A gravação já acontecia a cada tecla (o botão do fim só levava aos setores), mas nada na tela dizia isso, e quem digitava e saía ficava na dúvida. Agora o formulário mostra "Tudo o que você digita aqui é salvo na hora, sem precisar de botão", troca para "Salvo neste aparelho às HH:MM:SS" a cada alteração, mostra a hora da última sincronização com a nuvem e, ao sair da tela depois de digitar, aparece o aviso "Dados do projeto salvos". O botão "Salvar e ver setores" virou "Ver setores".

---

## 07/10/2026 17:20

**Sincronização: dados do projeto e do setor digitados em dois aparelhos agora se somam (antes um lado apagava o outro).**

- Achado na pasta da nuvem: o projeto "Vylor" estava lá só com a empresa e a data; os dados do solicitante (CPF/CNPJ, telefone, responsável etc.) que o colega digitou nunca apareceram. Quando projeto ou setor mudava nos dois aparelhos ao mesmo tempo, ganhava o carimbo mais novo e o outro lado perdia tudo o que tinha digitado, sem cópia (só modelo e linha de vida tinham cópia).
- Agora a junção é campo a campo: o campo preenchido vence o que está em branco; se os dois lados têm o campo preenchido e diferente, vale o do carimbo mais novo. Os setores e as linhas do projeto não são tocados.

---

## 07/10/2026 17:15

**Sincronização do Checklist: as cópias "(versão de ...)" deixam de aparecer quando as duas versões não discordam, e as que já existem são juntadas.**

- Causa encontrada (olhando a pasta da nuvem): quando duas versões da mesma linha mudavam ao mesmo tempo, ganhava a de carimbo mais novo e a outra virava cópia. Um único toque numa cópia desatualizada (conferir uma linha no celular, por exemplo) dava carimbo novo a ela e jogava o trabalho de 54 respostas do colega para uma "cópia" (o caso do Depósito de Inflamáveis). Cópias de cópias saíam da mesma regra.
- Agora, se as duas versões não discordam em nada (o mesmo item nunca respondido de formas diferentes), elas viram uma só, com a união das respostas, das notas, dos motivos e das fotos. Só quando há discordância de verdade a outra versão continua virando cópia.
- Mudança de carimbo sem mudança de conteúdo deixa de contar como alteração (antes a linha era reenviada à toa).
- Uma vez por aparelho, com ponto de restauração antes, as cópias que já existem e não discordam do original são juntadas a ele (a cópia sai e a exclusão viaja como lápide). Cópia que discorda do original (resposta diferente no mesmo item) fica para você conferir.
- Conferir uma linha finalizada não a reabre mais sozinha: "Corrigir" e "Ir" agora pedem confirmação antes de reabrir.

---

## 07/10/2026 16:15

**Cartão do setor sem o menu de três pontos; "Excluir este setor" passa para a tela de edição do setor.**

- O cartão do setor fica só com os ícones de editar e de laudos. Para excluir um setor: lápis, e no fim da tela "Excluir este setor" (a confirmação de sempre; ao excluir, volta para a lista de setores).

---

## 07/10/2026 16:05

**Laudo, "Avaliação por Componente": seção com faixa de fotos no topo, conformidades num parágrafo e pendências em texto com as fotos ao lado.**

- Cada seção passa a ter: título; faixa com as fotos dos itens que atendem (no máximo 6 e no máximo 3 por linha: 1, 2 ou 3 fotos numa linha; 4 em duas linhas de 2; 5 ou 6 em duas linhas de 3; as que passam de 6 descem para o fim da seção); o "Como deve estar"; um parágrafo com o texto do que está conforme, sem citar o item, terminando com "(Fotos 3.1.1 a 3.1.3)"; e, depois de uma linha fina, o texto fluido das pendências com as fotos delas empilhadas à direita.
- Cada pendência cita todas as suas fotos ("Fotos 3.1.4 e 3.1.5"), como o inspetor colocou no checklist de campo. A numeração é 3.1.1, 3.1.2... na ordem: primeiro as fotos do topo (itens que atendem), depois as das pendências. As fotos não têm descrição, só o número.
- Correção importante: um item "Não atende" sem motivo escolhido, ou com motivo que não tem texto no modelo, deixava de aparecer no texto da seção (a nota do inspetor também se perdia). Agora ele sempre entra: "Não atende: <descrição do item>", seguido da nota do inspetor, se houver.
- Texto editado à mão continua substituindo os dois parágrafos automáticos; as fotos continuam como acima.

---

## 07/10/2026 15:20

**Memorial: o resultado do dimensionamento não parece mais um parecer de aptidão.**

- Os cartões do Memorial trocam "PODE USAR" e "NÃO USAR" por "ZLQ ATENDE" e "ZLQ NÃO ATENDE".
- O bloco "Parecer." virou "Conclusão do dimensionamento." e a frase passou a dizer "Pelas dimensões da zona livre de queda, a linha comporta o uso com ...", terminando com: "Este resultado trata apenas do dimensionamento e não substitui o parecer da Conclusão."

---

## 07/10/2026 12:05

**Normas de referência por tipo de linha de vida; memorial e conclusão ajustados.**

- Normas de referência (Metodologia): um texto padrão único, igual em todos os laudos, com as normas agrupadas em Normas gerais, Linhas horizontais rígidas, Linhas horizontais flexíveis (cabo de aço) e Linhas verticais. Entram as normas que o checklist já cita (NBR 16325-1 e 16325-2, 16489, 15834, 15836, 15837, 14629, 14626, 14627, 14628, 6118, 6327, 8800 e outras) e a NR-35. Como o texto é o mesmo, serve para laudo que reúne linhas de tipos diferentes. Quem já tiver salvo o texto das normas em "Normas de referência" continua com o seu; para usar o novo, restaurar o padrão nesse editor. Cada grupo aparece com um subtítulo menor.
- Memorial, "Condições de uso" da linha rígida: a altura mínima da posição de trabalho passa a citar o talabarte e o trava-quedas (antes só o trava-quedas).
- Conclusão: a frase "Relatório documentado perante o CREA" só sai quando a ART está preenchida (antes saía mesmo sem número).

---

## 07/10/2026 11:50

**Botão "Sem foto" nos itens que não atendem, caixa da nota na largura do cartão e o aviso do item sem exigir nota quando há motivo.**

- Item "Não atende": os botões de foto agora são, nesta ordem, "Sem foto", "Galeria" e "Tirar foto". "Sem foto" pede confirmação ("Item sem foto?") e, depois dela, o item deixa de ser pendência de foto (serve para item que não existe ou não dá para fotografar). Tocar de novo em "Sem foto" desfaz; tirar uma foto também tira a marca. Na revisão, o item aparece como "Sem foto (confirmado)", em cinza, e não em vermelho.
- O alerta amarelo do item não cobra mais a nota quando já há motivo escolhido (a nota é opcional). A nota só é cobrada quando o modelo do item não tem motivos para escolher.
- A caixa "Nota adicional" ocupa a largura do cartão (antes era uma caixa estreita).

---

## 07/10/2026 11:25

**Finalizar abre uma conferência das incoerências; quadro de não conformidades sem o quadrado cinza "sem foto".**

- Ao tocar em "Finalizar checklist", se houver incoerência o app abre uma tela de conferência antes de fechar a linha: "Não atende" sem motivo escolhido (o caso que deixava a ação como "Regularizar o item." e o item fora do texto do laudo), "Não atende" sem motivo cadastrado no modelo e sem nota, motivo escolhido que não tem texto ou ação recomendada no modelo, itens sem resposta e memorial incompleto. Cada ponto tem o botão Corrigir (abre o item) e há os botões "Voltar e corrigir" e "Está certo, finalizar".
- Quadro de não conformidades da Conclusão: quando nenhuma não conformidade tem foto, a coluna Imagem some; quando só algumas têm, as sem foto mostram um texto discreto "Sem registro fotográfico", sem o quadrado cinza. A foto da capa não é usada no lugar (poderia parecer evidência do item).

---

## 07/10/2026 11:05

**Laudo: fotos numeradas pela seção (3.4.1, 3.4.2) e capa com as informações junto da foto.**

- As fotos do laudo passam a ter o número da seção seguido da sequência: a primeira foto da seção 3.4 é "Foto 3.4.1", a segunda "Foto 3.4.2". Vale na legenda da foto, na citação do texto ("Fotos 3.5.1 e 3.5.2") e na janela de fotos da seção. Antes, cada seção reiniciava em "Foto 1".
- Capa com foto: o quadro Documento, ART, Responsável Técnico e Solicitante agora fica logo abaixo da foto, a cerca de 3 linhas de distância, em vez de preso ao rodapé da página.

---

## 07/10/2026 10:50

**Mitigação existente: cada medida marcada passa a ter a sua própria situação (Atende / Atende em parte / Não atende) e o seu "o que falta", e a citação da norma sai no fim do trecho de cada medida.**

Antes, ao marcar várias mitigações existentes no mesmo risco, a situação e o
"o que falta" eram um valor só para o conjunto, e o texto saía como se todas
tivessem o mesmo julgamento — errado sobre metade delas quando uma proteção
atende e outra não.

- **Interface.** Com 2 ou mais medidas marcadas (da lista ou digitadas por
  você), cada uma ganha a sua fileira Atende / Atende em parte / Não atende e,
  se não atende por completo, o seu "o que falta". Com uma medida só, a tela é a
  de sempre. Vale nos dois lugares: no cadastro do risco e na revisão do laudo.
- **Texto.** Continua um texto só, corrido, mas cada trecho descreve a medida,
  traz o que falta (quando não atende) e termina com a citação da norma dela
  ("... Atende ao disposto na NR-12 ...."). As citações são as mesmas da
  biblioteca, só mudaram de lugar; nenhuma norma nova foi escrita. Medida
  digitada à mão, que não tem norma na biblioteca, leva o julgamento por extenso
  ("Atende parcialmente ao exigido.").
- **Riscos já preenchidos não mudam.** Sem situação própria, toda medida herda o
  julgamento único de antes, e o texto sai exatamente como saía (citações
  juntas no fim). O texto só muda de forma no risco em que você der situação
  própria a alguma medida.
- **Laudo, planilha e IA.** O laudo impresso e a planilha usam a situação do
  conjunto (atende só se todas atendem; não atende só se nenhuma atende; senão
  "atende em parte", com o que falta de cada uma). A IA recebe a situação de
  cada medida para escrever o texto certo.

## 07/10/2026 10:45

**O selo "fotos" passa a procurar na nuvem em vez de afirmar que o outro aparelho não enviou, e as exclusões de outro aparelho seguradas pelo freio ganham um selo que não some.**

- **Selo "fotos" do cartão.** Tocando nele sem haver pacote registrado, o app
  dizia "as fotos ainda não subiram do outro aparelho" sem olhar a nuvem — o que
  foi falso na Equatorial. Agora ele avisa que está procurando, faz uma
  varredura da nuvem e só então diz: "as fotos já chegaram", baixa o pacote
  encontrado (com a confirmação de dados móveis de sempre) ou "não achei as
  fotos na nuvem agora" com o que fazer.
- **Exclusões seguradas.** Quando outro aparelho exclui muita coisa de uma vez (8
  itens ou mais e mais de 30% do total) o app segura a exclusão por segurança, e o
  aviso sumia em 2 segundos. Agora o selo do topo mostra "N exclusões a confirmar"
  até concluir; tocando, pergunta e, se confirmado, roda a sincronização manual,
  que aplica. A regra do freio não mudou, e falha de envio continua tendo
  prioridade no selo.

## 07/10/2026 10:40

**Laudo A4: imprimir como Rascunho (9 marcas por folha) e espaço de 2 linhas entre o texto da Conclusão e a tabela de riscos.**

- **Rascunho.** Botão novo "Rascunho" na barra da tela de impressão. Ligado,
  cada folha do laudo (inclusive a capa e as páginas deitadas do inventário)
  recebe 9 marcas inclinadas, em grade 3 x 3, a 30% de opacidade, que não
  ocupam espaço nem mudam a paginação. Com logotipo, as marcas alternam a
  logo e o texto "RASCUNHO" (5 logos e 4 textos); sem logotipo, as 9 são
  "RASCUNHO". Usa a logo do próprio laudo, inclusive a trocada só nele. A
  prévia e o PDF são os mesmos elementos. A escolha vale só na sessão e nunca é
  gravada, para um rascunho não sair por engano num laudo final.
- **Conclusão.** Duas linhas em branco entre o texto da Conclusão e o
  cabeçalho da tabela de riscos; o cabeçalho repetido nas páginas seguintes
  segue igual.

## 07/10/2026 22:00

**Laudo: o quadro "Antes de imprimir" passa a avisar de todos os dados em branco que aparecem no laudo, não só da ART.**

- Dados do projeto: lista os que estão em branco entre nº do documento, ART, data e validade da inspeção, responsável do solicitante (campo "Solicitante" da capa), CPF/CNPJ, e-mail, cidade, cargo, telefone e endereço, com o botão Dados. Dados da empresa e do responsável técnico (CREA etc.) em branco também são avisados, com o caminho em Configurações.

---

## 07/10/2026 21:00

**Checklist: a linha de vida também ganha o ícone de abrir o checklist ao lado do menu "⋮".**

- Cartão da linha: lápis (abrir o checklist da linha), o botão "Laudo" de sempre e o menu "⋮" (laudo e exclusão). Com isso, todos os cartões do Checklist (modelo, projeto, setor e linha) têm ícones discretos ao lado do menu.

---

## 07/10/2026 20:00

**Checklist: ícones de editar e de laudos ao lado do menu "⋮" nos cartões.**

- Projeto: lápis (editar dados) e impressora (laudos do projeto em um PDF). Setor: lápis (editar) e impressora (laudos do setor em um PDF). Modelo: lápis (editar). Cada ícone tem nome ao segurar/passar o mouse. A exclusão continua só dentro do menu "⋮", longe do toque sem querer. A linha de vida segue com o botão "Laudo" no cartão e o menu.

---

## 07/10/2026 19:00

**Checklist: saiu o laudo antigo do projeto (a página simples, sem capítulos); o laudo é só o da linha em capítulos.**

- O laudo antigo do projeto (uma folha com capa e três quadros, sem capítulos) não abre mais. Os atalhos que levavam até ele foram trocados: o botão "Laudo" da tela de setores virou "Laudos" e abre a lista para escolher quais linhas entram no PDF; numa linha finalizada, a revisão não oferece mais o "Laudo do projeto" (o "Laudo da linha" continua); e tocar numa linha finalizada abre a revisão dela, não mais o laudo antigo. Quem reabrir o app nessa tela cai na lista de setores.

---

## 07/10/2026 18:00

**Revisão: o cartão "Itens sem resposta" vai para o topo e o toque nele abre o checklist no primeiro item sem resposta.**

- Na tela Revisar e finalizar, "Itens sem resposta" (e "Memorial ZLQ incompleto") agora aparecem antes do Resumo e das não conformidades. Tocar no cartão leva ao primeiro item sem resposta, já aberto; cada botão "Ir" leva ao primeiro item sem resposta da própria seção.

---

## 07/10/2026 17:00

**Revisão: "Corrigir" numa linha já finalizada abre o item no checklist (antes caía no laudo em branco).**

- Na tela Revisar e finalizar de uma linha finalizada, os botões Corrigir (e Ir) agora reabrem a linha para edição e levam direto ao item. O aviso "Linha reaberta para correção; finalize de novo ao terminar" aparece na tela, e "Voltar à revisão" leva de volta.

---

## 07/10/2026 15:00

**Laudos em lote com escolha de quais entram; textos-base do laudo passam a sincronizar entre os aparelhos.**

- Laudos do setor/projeto em um PDF: abre uma lista com uma caixa para cada linha de vida (todas marcadas), mostrando o modelo, o quanto está preenchido e quantos avisos o laudo tem. Dá para desmarcar as que não devem entrar, "Marcar todos" e "Desmarcar todos"; o botão mostra quantos laudos vão.
- Sincronização, erro encontrado e corrigido: os textos-base do laudo (Metodologia, com as figuras, e Normas de referência) ficavam só no aparelho onde foram editados, então o mesmo laudo saía diferente em outro aparelho. Agora viajam em um arquivo próprio na pasta Checklist; vale a edição mais nova e um aparelho novo, sem texto próprio, recebe o da nuvem.
- Conferido e sem erro: configuração do laudo da linha (capítulos, foto da capa, parecer escolhido), textos editados por seção, anexos com foto, conclusão, descrição e medidas do memorial já viajavam com a linha de vida.
- Antes de montar ou imprimir um laudo (e antes de abrir a lista dos laudos em lote), o app busca as novidades dos outros aparelhos (espera até 12 s; sem internet ou sem conta do OneDrive, segue com o que há no aparelho). Se chegar alguma mudança com o laudo aberto, a prévia se refaz sozinha.
- Continua só no aparelho, de propósito: o logotipo e a assinatura padrão (Configurações). Num aparelho sem assinatura cadastrada o laudo sai com a linha em branco.

---

## 07/10/2026 12:00

**Checklist: resposta com um toque nos itens e laudos de várias linhas em um PDF só.**

- Preenchimento: cada item fechado ganhou os botões Atende, Não atende e Não aplicável. Um toque grava e, em Atende ou Não aplicável, a tela já rola até o próximo item sem resposta. Não atende abre o item para o motivo e a foto. Tocar de novo na mesma resposta desfaz.
- Item "Não atende" aberto: botões Tirar foto e Galeria dentro do cartão (além dos do canto da tela).
- Cada seção mostra "N de M respondidos" e o atalho "marcar os restantes como Atende" (pede confirmação; só mexe nos itens sem resposta daquela seção).
- Fim da seção: botão "Próxima seção com pendência" (dá a volta e pula seções "não aplica"); quando não sobra pendência, "Revisar e finalizar" aparece em destaque em qualquer aba.
- Lista de linhas e lista de setores: botões "Laudos do setor em um PDF" e "Laudos do projeto em um PDF". Montam o laudo de cada linha que já tem checklist preenchido, um depois do outro, no mesmo PDF. Avisam antes quais laudos têm pendências e quantas linhas ficam de fora (sem nada preenchido).

---

## 07/10/2026 09:00

**Checklist: navegação, revisão e laudo mais rápidos de usar.**

- Escolha do módulo: sem os emojis dos títulos e com um resumo em cada cartão (projetos e, no Checklist, linhas em aberto).
- Lista de projetos: cartão "Continuar de onde parou" (abre a linha em andamento mais recente, já na primeira seção com item sem resposta), busca e filtro (Todos, Com linhas em aberto, Concluídos) e selo "N em aberto" em cada projeto. Com a nuvem ligada, mostra a hora da última sincronização.
- Lista de setores: o mesmo selo "em aberto", busca e filtro. Setor agora também pode ser editado.
- Modelos, projetos, setores e linhas: a lixeira solta saiu do cartão. No lugar entrou o menu "⋮", com as ações escritas (Editar, Laudo, Excluir). Cada exclusão confirma e avisa depois.
- Dados do projeto: o botão voltar volta para onde você estava (setores ou lista de projetos).
- Revisar e finalizar: novo bloco "Não conformidades" com o motivo, as fotos e o botão Corrigir. Depois de corrigir, o botão "Voltar à revisão" fica na tela de preenchimento. O resumo do checklist virou um bloco recolhível.
- Finalizar a linha agora abre o laudo da linha (antes abria o laudo do projeto inteiro). Os botões ficaram "Laudo da linha" e "Laudo do projeto (todas as linhas)".
- Laudo da linha: botão "Gerar PDF" na frente, "Atualizar prévia" ao lado, e o botão "Normativo" passou a se chamar "Normas de referência". Novo quadro "Antes de imprimir" avisa o que falta (itens sem resposta, memorial incompleto, sem foto ampla, sem data de inspeção, sem ART, parecer escolhido à mão diferente do automático), com atalho para resolver cada um, e pede confirmação ao imprimir com avisos.
- Parecer NÃO CONCLUSIVO: se sobrar item sem resposta nas seções que se aplicam, o parecer automático passa a ser NÃO CONCLUSIVO (não conformidade crítica continua INAPTA) e a conclusão automática lista as seções com itens sem resposta. Dá para escolher outro parecer à mão, como antes.

---

## 06/10/2026 11:00

**Checklist, lista de modelos: cada modelo mostra em quantos projetos está em uso.**

- Novo selo "N projetos em uso" no cartão de cada modelo (conta projetos distintos que têm ao menos uma linha de vida com aquele modelo; ao segurar o dedo/mouse sobre o selo aparece o número de linhas).

---

## 06/10/2026 10:00

**Cabos pela tabela IPS do catálogo SIVA (6x19, alma de fibra); laudo sem o Normativo repetido e com as seções aproveitando as páginas; dados do projeto editáveis.**

- Cabos de aço: a tabela agora é a do catálogo SIVA, classe 6x19 AF, coluna I.P.S., de 3/16" a 1 1/2" (15 diâmetros, nenhum valor estimado). Exemplo: 8 mm usa o cabo de 7,94 mm (5/16"), ruptura 3.755 kgf. Acima de 1 1/2" o catálogo só traz EIPS, por isso a tabela termina ali.
- Laudo: a página 2 não traz mais o capítulo "Normativo" (as normas ficam só na Metodologia, em "Normas de referência"); o Sumário também deixou de listá-lo.
- Laudo, "Avaliação por Componente": as seções curtas deixam de abrir uma página nova cada uma e passam a seguir uma atrás da outra, aproveitando a página.
- Checklist: agora dá para editar os dados do projeto (solicitante, CPF/CNPJ, documento, inspetor): lápis no cartão do projeto e botão "Dados" na tela de setores.

---

## 05/10/2026 12:00

**Checklist: no computador, as abas das seções passam a deslizar com a roda do mouse e com o arrastar.**

- Quando as abas não cabem na tela, o computador agora mostra uma barra fina embaixo delas, a roda do mouse rola as abas para o lado e dá para arrastar com o botão pressionado. No celular nada mudou (continua deslizando com o dedo, sem barra).

## 05/10/2026 11:29

**Sem logotipo, o laudo sai sem marca (antes saía "M7 MecSe7e" em texto) e os dados do responsável podem ser trocados só no laudo aberto.**

- **Sem logotipo = sem nada.** Quem removia o logotipo continuava vendo a marca
  "M7 MecSe7e ENGENHARIA" em texto na capa, na contracapa e no rodapé. Agora,
  sem logotipo (removido ou nunca enviado), o espaço fica vazio — no laudo A4
  e também no laudo de Linha de Vida.
- **Dados do Responsável só neste laudo.** Botão novo "Responsável" na tela de
  impressão: empresa, endereço, cidade, contato, e-mail, nome, função e CREA do
  responsável, e nome e cargo do inspetor. A troca vale só para este laudo
  (capa, informações iniciais, rodapé automático e linha da assinatura) e não
  muda Configurações nem o cadastro de inspetores: ao abrir outro laudo ou
  fechar o app, voltam os dados de sempre. Só o que for diferente do padrão é
  guardado; o resto continua acompanhando a configuração. Entra no aviso
  "Trocado só neste laudo" e no "Voltar tudo ao padrão".

## 05/10/2026 11:15

**Laudo A4: logotipo, rodapé e assinatura passam a ter um padrão em Configurações com troca só no laudo aberto, e dá para unir várias áreas do mesmo projeto num laudo só.**

Dois pedidos para a tela Laudo → Imprimir.

- **Padrão em Configurações.** Em Configurações → Empresa e Responsáveis há
  um cartão novo, "Padrão dos laudos (NR-12)", com o logotipo, o rodapé e a
  assinatura que saem em todo laudo (cada um com o botão Alterar). O logotipo
  e o rodapé sincronizam entre aparelhos como antes; a assinatura continua
  só no aparelho, fora do backup e da nuvem (decisão de 02/09/2026).
- **Troca só neste laudo.** Na tela de impressão os botões Logotipo, Rodapé e
  Assinatura agora trocam só no laudo aberto: a troca vale para tudo que usa
  aquela imagem (capa, contracapa e o rodapé de todas as páginas) e **não
  mexe no padrão**. Ao escolher outra área (outro laudo) ou fechar o app,
  volta o padrão. A troca fica só na memória: não grava na configuração, não
  entra no backup e não sobe para a nuvem. Há também "Sem logotipo/assinatura
  neste laudo", "Voltar ao padrão" em cada modal e "Voltar tudo ao padrão"
  numa linha que avisa o que foi trocado.
- **Unir áreas.** O botão novo "Unir áreas" (aparece quando o projeto tem
  mais de uma área no escopo) deixa marcar quais áreas entram junto com a
  escolhida na lista. Só áreas do **mesmo projeto** (capa, nº do documento e
  ART são do projeto). A capa mostra os nomes das áreas, o inventário, os
  equipamentos e a tabela de riscos reúnem todas, e o PDF sai com o nome
  "Laudo NR-12 - Empresa - Área 1 + Área 2". A conclusão continua sendo de
  cada área: o editor ganhou um seletor de área e o laudo reunido junta o
  texto de cada área que estiver ligada (sob o nome da área quando os textos
  são diferentes). Com uma área só, o laudo sai exatamente como antes.
- Os editores do padrão (que antes ficavam na própria tela de impressão)
  continuam existindo e agora são os usados por Configurações; o laudo de
  Linha de Vida usa a mesma assinatura padrão.

## 05/10/2026 11:10

**Checklist: modelos, projetos, linhas de vida e fotos agora sincronizam entre os aparelhos; cabos todos IPS; memorial de linha com vários vãos.**

Sincronização do Checklist (OneDrive):

- **Modelo de checklist** criado ou alterado num aparelho aparece nos outros, no mesmo modelo (não duplica). Vale também para o modelo pronto “Linhas de Vida (NR-35)”.
- **Projetos, setores e linhas de vida** criados em qualquer aparelho chegam nos outros, com todas as respostas, notas, fotos, memorial e textos do laudo. Cada linha de vida é um arquivo próprio: duas pessoas trabalhando em linhas diferentes do mesmo projeto não se atrapalham, e um setor novo de cada lado também se encontra sem briga.
- **Inspetores** cadastrados (e ativados/desativados) também viajam: o que for cadastrado em cada aparelho aparece nos dois.
- **Fotos** vão à parte, uma por arquivo: a mesma foto sobe uma vez só, e editar um texto não reenvia megabytes. Se a foto de uma linha ainda não chegou na nuvem, a linha espera por ela em vez de chegar com imagem quebrada.
- **Se os dois aparelhos mexeram na mesma coisa:** vale o mais recente e **a outra versão não se perde**: vira uma cópia chamada “… (versão de dd/mm hh:mm)” (modelos e linhas). Se a mesma alteração foi feita nos dois lados, não cria cópia.
- **O que você digita durante a sincronização nunca é sobrescrito**: se a linha mudou no meio do caminho, o app espera a próxima rodada e resolve como alteração dos dois lados.
- **Excluir** modelo, projeto, setor ou linha também vale nos outros aparelhos (a nuvem acompanha). Se outro aparelho tem uma alteração ainda não enviada dentro do que foi excluído, ele **mantém** o que tem e o item volta para a nuvem. A falta de um arquivo na nuvem nunca apaga nada no aparelho.
- **Quando sincroniza:** junto com a sincronização automática (a cada poucos minutos, com o OneDrive conectado) e no botão “Sincronizar agora”, que passa a mostrar quantos itens do Checklist chegaram. O histórico de sincronização lista cada arquivo do Checklist enviado ou recebido. A pasta na nuvem é `Backup/Checklist`.
- **Primeira vez:** o que já existe em cada aparelho sobe e se reúne. O modelo pronto que nunca foi editado não briga com um modelo editado em outro aparelho (adota o editado). Se o mesmo modelo pronto foi editado nos dois, ficam as duas versões.
- Não mexe nos módulos Completo e Simplificado (a sincronização deles continua como estava).

Memorial de cálculo do cabo:

- **Tabela de cabos: todos IPS.** A planilha só traz a IPS em parte dos diâmetros; onde ela traz só a EIPS (3/8”, 7/16”, 1/2”, 9/16”, 5/8”, 3/4”, 1 1/8”, 1 3/8”, 1 3/4” e 2”), a IPS foi **estimada** pela EIPS dividida por 1,11, arredondada para baixo em 0,05 tf (lado seguro). Esses valores estão marcados como estimados no laudo (“IPS estimada pela EIPS da tabela ÷ 1,11, confirmar no catálogo”) e devem ser conferidos no catálogo do fabricante; a ruptura de uma linha pode ser trocada em “Parâmetros do cálculo”. Ex.: o cabo de 1/2” passa de 10,8 tf para 9,7 tf.
- **Linha com vários vãos.** Novo campo “Comprimento total da linha (se tiver mais de um vão)”, como na planilha: o cabo é contínuo e livre nos apoios intermediários, então a folga de todos os vãos se concentra no vão carregado (comprimento do cabo na linha toda, cabo disponível no vão carregado J = L1 − C + L). Sem preencher, vale um vão. A tela, o passo a passo, as tabelas, as premissas e o laudo mostram o número de vãos; comprimento menor que o vão avisa e usa o vão.

## 05/10/2026 10:52

**Corrige as fotos que não apareciam no outro aparelho depois de renomear um equipamento ou área, e simplifica a exclusão (uma pergunta só, que já apaga também no OneDrive e nos outros aparelhos).**

Continuação do problema da Equatorial. Conferindo a pasta real do OneDrive,
as fotos **estavam lá** (centenas de KB, enviadas em 28/09). O que havia era
a máquina "Serra" em **duas pastas com o mesmo código no fim do nome**:
"Serra de mesa (hilhlf)", com os riscos e todas as fotos, e "Serra
Esquadrejadeira (hilhlf)", só com o arquivo da máquina — resultado de uma
renomeação. O aparelho que recebe escolhe UMA das duas pastas e ignorava a
outra por inteiro; escolhia justamente a que tem o nome atual, que era a
vazia. Por isso não aparecia risco novo nem foto, e a tela dizia "as fotos
ainda não subiram do outro aparelho". Reproduzido na bancada (ENSAIO 40)
antes de corrigir.

- **Pastas irmãs viram uma visão só.** Quando o mesmo item existe em mais de
  uma pasta, o app continua escolhendo a de nome atual como principal, mas
  agora também enxerga o que só as outras têm (riscos, tarefas e pacotes de
  fotos), em qualquer profundidade. Onde as duas têm o mesmo arquivo vale o
  da pasta principal, então a sincronização continua parando sozinha (sem
  vai e volta). Nada é gravado nem apagado por isso: é só a lista que o app
  percorre ao classificar o que baixar.
- **Excluir é uma pergunta só.** Antes vinha uma segunda pergunta ("apagar
  também do OneDrive?") em que Cancelar significava "manter na nuvem" — e o
  item voltava para o aparelho na sincronização seguinte. Na prática
  parecia que a exclusão não tinha funcionado, e era a causa de "excluí num
  aparelho e ele aparece nos outros". Agora, com o OneDrive conectado, a
  mensagem avisa "Vai sumir também do OneDrive e dos outros aparelhos" e,
  ao confirmar, a exclusão já é registrada para os outros aparelhos
  (mesma lápide de sempre, com as mesmas travas: o freio de exclusão em
  massa na chegada e a proteção de quem editou o item depois da exclusão).
  Sem OneDrive a pergunta continua a mesma de antes.
- Itens já excluídos que ficaram soltos na nuvem (cópias antigas) não são
  limpos sozinhos: ao excluí-los de novo no app, nesta versão, a exclusão
  passa a valer também para os outros aparelhos.

## 05/10/2026 09:35

**Corrige a fila de envio travando em silêncio (fotos que não chegavam no outro aparelho) e o selo que dizia "tudo certo" com itens sem enviar.**

Relatado na inspeção da Equatorial: o celular mostrava a sincronização
concluída, o outro aparelho recebia o texto de tudo e nenhuma foto ("ainda
não subiram do outro aparelho"). Reproduzido na bancada de ensaio do motor
de sincronização: quando uma foto só existe como referência (os bytes dela
não estão naquele aparelho), o envio de propósito se recusa a gravar — mas
essa recusa derrubava o trabalhador de envio inteiro. Com 3 itens assim, os 3
trabalhadores morriam e **todo o resto da fila ficava sem subir, rodada após
rodada**; como o erro era engolido e o aviso só contava falha de rede, nada
aparecia na tela.

- **A fila segue.** Cada item agora é protegido por si: o que falha é
  registrado com o motivo ("foto sem os bytes neste aparelho") e os outros
  sobem normalmente. O item que falhou não é regravado nem dado como enviado,
  e volta à fila na rodada seguinte — nenhum dado é apagado ou alterado.
- **Aviso honesto.** A falha entra no histórico (uma vez a cada 30 min por
  item, para não encher os 80 eventos guardados) e conta no aviso "N itens
  não conseguiram subir" da sincronização manual. Antes o erro só ia para o
  console, que ninguém vê em campo.
- **Selo do topo.** Nos aparelhos que só têm o OneDrive como backup (celular),
  o selo passa a mostrar **"N sem enviar"** em vermelho quando há itens que
  falharam nos últimos 30 minutos e ainda não deram certo; ao tocar, abre o
  Backup, onde está o "Diagnóstico da sincronização".

## 05/10/2026 06:00

**Memorial de cálculo: o cabo de aço agora é calculado como na sua planilha, e a linha rígida não tem mais verificação de resistência.**

Linha flexível (cabo de aço):

- **Esforço e alongamento de verdade.** Antes o alongamento era um valor fixo (0,6129% do comprimento do cabo), que só valia para o caso de cabo de 8 mm e 1 pessoa. Agora o alongamento do cabo (ΔL = T · L1 / (E · k · d²)) e o esforço no cabo (T = P · (L1 + ΔL) / (4 · f3)) são calculados juntos, repetindo até estabilizar. Na planilha você digitava o valor da célula “Força cabo – Iteração” até o resíduo zerar; no app isso é automático.
- **Dados novos na aba Memorial ZLQ:** **diâmetro do cabo** (lista de 1/8” a 2”, e a força de ruptura vem da tabela “Base cabos” da planilha), **tipo de linha** (linha de vida ou linha de restrição) e o **número de usuários**, que agora entra na carga: linha de vida = 600 kgf + o peso de cada usuário além do primeiro; restrição = o peso de cada usuário. O fator de segurança padrão é 2 (vida) ou 3 (restrição).
- **Diâmetro é obrigatório.** Antes o app assumia 8 mm sem avisar. Sem o diâmetro, a aba fica como “parcial” e o memorial do cabo não entra no laudo. Linhas já preenchidas precisam ter o diâmetro escolhido uma vez.
- **Conferir e alterar fácil.** Na própria aba há o bloco **“Cálculo passo a passo (para conferir)”**, na mesma ordem da planilha (f1, L1, ΔL, f3, T1, frenagem, utilização e fator de serviço, fator de queda, ZLQ, Hp), com a fórmula e os números colocados; ele se atualiza a cada número digitado. Em “Parâmetros do cálculo” entram também o módulo de elasticidade do cabo (E = 9500 kgf/mm²) e o fator de área (k = 0,416), com os valores da planilha como padrão.
- **Resultado na tela:** esforço no cabo, admissível, utilização, alongamento, flecha dinâmica, fator de queda e o **menor cabo da tabela que atende**. Avisos (não bloqueiam): flecha abaixo de 3% em linha de vida ou acima de 1% em linha de restrição, e cálculo que não estabiliza.
- **No laudo (capítulo 4):** terceiro cartão “Cabo de aço — ATENDE / NÃO ATENDE”, condições de uso com a verificação do cabo e o fator de queda calculado (antes era sempre 0,2), premissas com a origem da ruptura e a carga de cálculo, e a memória de cálculo com todas as linhas da planilha. O capítulo continua em 2 páginas.
- **Conferência com a planilha:** reproduzi o seu exemplo (vão 6,7 m, flecha 7%, 8 mm, 1 pessoa: esforço 1.549,96 kgf, flecha dinâmica 660,9 mm, ZLQ 5,56 m e 4,66 m) e o da aba oculta “Original” (2 usuários, 12,7 mm, vão 20,5 m: esforço 2.961,6 kgf, igual ao 2961,5 que você iterou à mão). Esses números viram teste automático.

Linha rígida:

- O memorial **não calcula mais momento, tensão nem utilização da viga**. Fica só a deflexão (ela entra na zona livre de queda), as ZLQ e as alturas mínimas.

Não mudei (depende de decisão sua): a fórmula de ZLQ2/Hp2 do trava-quedas continua como estava no app; a ruptura do cabo usa a tabela como está na planilha (IPS onde existe, senão EIPS); só um vão por linha.

## 03/10/2026 23:00

**Laudo da linha: capa mais equilibrada, data da capa em DD/MM/AAAA e o capítulo “Corpo do laudo” agora se chama “Avaliação por Componente”.**

- **Capa:** a tabela de dados (Documento, ART, Responsável Técnico, Solicitante) ficava encolhida e colada à esquerda; agora ocupa a mesma largura da foto, e os nomes não quebram mais em duas linhas.
- **Data da capa** no formato **03/10/2026** (o resto do laudo segue como estava).
- **Capítulo 3:** de “Corpo do laudo” para **“Avaliação por Componente”**, no Sumário, no título do capítulo e no botão que liga e desliga os capítulos. Nada muda nos laudos já configurados.

## 03/10/2026 22:45

**Laudo da linha: a assinatura não sai mais com fundo preto.**

- Ao montar o laudo da linha em capítulos, o app reduz as imagens para a página. A assinatura passava por esse mesmo caminho, que converte para JPEG, e o JPEG não tem transparência: o fundo transparente da sua assinatura (PNG) virava preto. Agora a assinatura é reduzida em **PNG**, mantendo a transparência, e a linha do nome aparece por trás dela.
- As fotos (do campo, da capa, anexos e figuras) continuam em JPEG leve, e agora com **fundo branco por baixo**: imagem com transparência que entrar como foto também não vira preto.
- Não precisa enviar a assinatura de novo: basta abrir o laudo (ele é montado de novo a cada abertura).

## 03/10/2026 20:30

**Checklist: botão “Laudo” direto no cartão de cada linha de vida.**

- Na lista de linhas de vida do setor, cada cartão ganhou o botão **Laudo**. Ele abre o laudo da linha em capítulos na hora, **sem precisar finalizar** a linha nem passar pelo preenchimento (antes era: abrir a linha → última aba → “Revisar e finalizar” → “Laudo da linha em capítulos”).
- O botão aparece em qualquer status (não iniciada, em andamento ou finalizada) e a seta de voltar do laudo devolve para a lista de linhas. O caminho antigo, pela tela de finalizar, continua igual (e volta para a finalização).

## 03/10/2026 19:25

**Checklist: nova tela de montar o modelo (linhas de fluxo), ajustes no preenchimento em campo, cadastro do projeto mais rápido e a prévia do laudo não volta mais ao topo.**

Tela do modelo do checklist (onde se escreve as perguntas):

- **Novo visual “Linhas de fluxo”.** À esquerda fica a lista de seções e perguntas (como antes); à direita, a pergunta aberta aparece em linhas: **Botão** (o que o inspetor toca em campo) → **Laudo** (o texto que entra no laudo) → **Ação** (vai para o quadro de ações). A primeira linha é o “Atende”; abaixo vem “Não atende”, com uma linha por motivo e o botão **+ Motivo**.
- **Aproveita a tela do computador:** a tela usa a largura inteira da janela (antes parava em 1180 px) e a lista da esquerda fica fixa enquanto você rola o editor. Em telas médias as colunas se empilham; no celular continua lista → detalhe, agora com o cabeçalho do modelo escondido quando uma pergunta está aberta, para sobrar espaço.
- **Lista com busca e seções recolhíveis:** campo **Buscar** (acha por trecho da pergunta, número ou nome da seção, sem diferenciar acento ou maiúscula). Só a seção da pergunta aberta fica expandida; as outras mostram só o nome e a quantidade de itens. O texto da pergunta que você digita aparece na lista na hora.
- **Orientação e Contexto recolhidos:** a orientação do inspetor (o ⓘ do campo, com fotos) e o contexto da seção (que entra no laudo) viram dois botões no pé da tela. Abrem sozinhos quando já têm conteúdo (com um ponto no botão).
- **Cabeçalho enxuto:** nome, descrição e tipo de linha de vida numa faixa só, e o menu **Planilha** reúne importar XLSX, baixar o modelo padrão e baixar esta planilha. Prioridade e norma ficam logo abaixo da pergunta.
- Nada mudou no que é gravado: os mesmos campos (pergunta, norma, prioridade, motivos curto/completo/ação, texto do “Atende”, orientação, contexto) e a mesma planilha.

Preenchimento em campo:

- **Não atende com motivo e foto:** não pede mais a nota. A nota só é cobrada quando falta o motivo marcado ou a foto.
- **Não aplica não precisa de foto:** não aparece mais o triângulo de aviso nem a pergunta “Item sem foto… Fechar sem foto”. Marcar a **seção inteira** como “não aplica” continua pedindo confirmação.
- **Abrir uma pergunta não leva mais a página ao topo** (valia para celular e computador): a tela fica onde estava e só rola o necessário se a pergunta aberta ficar escondida.
- **Sem a faixa da foto da linha de vida** no topo do preenchimento. A foto continua no cadastro da linha, na tela de finalizar e na capa do laudo.

Cadastro do projeto (tela “Projeto”):

- **Mais fluida no computador:** os campos ficam lado a lado, em quatro blocos (Solicitante, Documento, Inspeção, Texto do laudo) mais o Responsável técnico; no celular continua uma coluna só. O campo de **email** agora tem o mesmo visual dos outros.
- **CPF ou CNPJ no mesmo campo:** formata enquanto digita, com pontos, barra e hífen. Até 11 dígitos vira CPF (000.000.000-00); ao passar disso vira CNPJ (00.000.000/0000-00). Ao sair do campo, avisa (sem bloquear) se o CPF/CNPJ está incompleto ou com os dígitos verificadores errados.
- **Telefone com DDD:** (64) 99615-4510 ou (64) 9961-5451, conforme os dígitos.
- **Validade da inspeção** já vem **12 meses depois** da data da inspeção, e acompanha a data enquanto você não escolher outra validade. Projetos que já existiam com a validade em branco foram preenchidos uma vez (a validade que você já tinha escolhido não muda).
- **Inspetor numa lista:** o nome do inspetor agora é escolhido de um **cadastro de inspetores** (botão “Gerenciar inspetores”). Cada inspetor tem nome e cargo e pode ser **ativado ou desativado**: o desativado sai da lista para projetos novos, mas continua nos projetos que já o usam. Corrigir o nome ou o cargo no cadastro atualiza os projetos que usam aquele inspetor. Os nomes de inspetor já digitados em projetos antigos entraram no cadastro. Sem inspetor escolhido, o laudo usa o responsável técnico.
- **Texto do laudo:** a **Descrição do trabalho** entra na Metodologia de cada laudo de linha do projeto, antes do texto-base, e agora também pode ser editada no próprio laudo (botão Metodologia). O campo **Conclusão geral** saiu da tela: o laudo da linha não o usa (a conclusão é de cada linha). O que já estava escrito nele continua guardado e segue saindo no laudo do projeto (modelo antigo).
- No laudo, CPF/CNPJ e telefone saem formatados, mesmo nos projetos antigos que os guardaram só com números.

Rolagem do laudo:

**Laudo da linha em capítulos: a prévia não volta mais ao topo sozinha.**

- A prévia do laudo tem rolagem própria e o app redesenhava a tela sozinho de tempos em tempos (sincronização de fundo), o que jogava o laudo de volta para a primeira página enquanto você lia. Agora a posição de leitura é guardada e devolvida a cada redesenho.
- A posição também é mantida depois de **editar um texto, mover ou excluir uma foto** (o laudo é montado de novo) e ao **aumentar ou diminuir o zoom** (a mesma página continua à vista). Abrir o laudo outra vez começa do início.

## 03/10/2026 13:38

**Laudo da linha em capítulos: texto e fotos editáveis durante a leitura, e “ver 3.1” e Sumário clicáveis (na prévia e no PDF).**

Editar o texto do laudo (botão **“Editar texto”** no canto de cada página, só na tela — não sai no PDF):

- **Corpo do laudo:** em cada seção, o botão abre o texto dela. O texto automático aparece para você ajustar; o trecho destacado das não conformidades vem entre `**asteriscos**` e você pode destacar outros do mesmo jeito. Linha em branco separa parágrafos. As fotos continuam ao lado do texto.
- **Conclusão:** edita o parágrafo da conclusão (o mesmo campo “Conclusão da linha” da tela Finalizar). O parecer, o resultado e o quadro de não conformidades continuam automáticos.
- **Metodologia e Normativo:** o botão abre os editores que já existiam.
- O texto editado vale **só para aquela linha de vida**. O botão fica âmbar (“Texto editado · editar”) e o editor tem **“Voltar ao automático”** (pede confirmação). Salvar em branco, ou com o mesmo texto do automático, também volta ao automático.
- Atenção: depois de editado, o texto da seção **deixa de acompanhar** mudanças no checklist (motivos, fotos, notas). Os números de foto, como “(Foto 2)”, são parte do texto: ajuste à mão se mudar as fotos.

Fotos da seção (botão **“Fotos (n)”**, ao lado do “Editar texto”, nas seções que têm foto):

- Abre uma janela com as fotos da seção, com o **número que elas têm no laudo** (“Foto 1”, “Foto 2”…). Nos itens que não atendem há uma caixa por motivo: **arraste a foto** para outro motivo, ou escolha em **“Mover para”**. A foto de um motivo desmarcado fica em “Sem motivo”.
- Mudar a foto de motivo atualiza sozinho as citações “(Foto 2)” do texto automático da seção. Se o texto da seção foi editado por você, a janela avisa para conferir os números de foto nele.
- A **lixeira** exclui a foto do checklist e do laudo, com confirmação (não dá para desfazer). Ao concluir, o laudo é montado de novo.
- Cada linha de vida tem as suas fotos: mexer nas de uma não altera as outras.

Links:

- No **Checklist** do laudo, o “ver 3.1” dos itens que não atendem leva direto à página da seção. As linhas do **Sumário** também são links.
- Na prévia o clique rola até a página (sem mudar o endereço do app). No **PDF** os links ficam ativos: conferido gerando o PDF de um laudo de 19 páginas e abrindo os 19 links, todos caem na página certa.

Ainda pendente: a Metodologia em Word (baixar, editar e enviar de volta).

## 02/10/2026 21:30

**Checklist: laudo da linha de vida em capítulos — fotos por motivo, Memorial da zona livre de queda, Metodologia, Conclusão com parecer e quadro de ações, Anexos; e ajustes no editor do modelo.**

Em campo:

- **Fotos por motivo.** No item que **não atende**, cada motivo marcado ganha a sua caixa de fotos, com câmera e galeria. Dá para **arrastar** a foto de um motivo para outro (ou para “Sem motivo”) ou usar o menu **⋮** da foto. Motivo desmarcado não apaga a foto: ela passa para “Sem motivo”.
- **Aba “Memorial ZLQ”** no preenchimento, só nas linhas **horizontais** (o tipo vem do modelo do checklist). Medidas digitadas (altura da ancoragem, altura da posição de trabalho, vão, flecha em cm, diâmetro do cabo, número de usuários), desenho com os valores e **resultado na hora** (trava-quedas e talabarte: pode / não pode). Os parâmetros de cálculo (peso, ruptura do cabo etc.) têm valor padrão e podem ser trocados. O botão **“Esta linha não terá memorial”** tira o capítulo do laudo sem apagar as medidas; a tela de revisão avisa quando o memorial está incompleto.

No modelo do checklist:

- Cada **item** tem **prioridade** (Crítica, Alta ou Média; o modelo padrão já vem com uma sugestão por seção para você ajustar) e cada **motivo** tem **ação recomendada**. O modelo tem o **tipo de linha de vida**.
- **Contexto da seção** agora vai na planilha (.xlsx) de exportar e importar, na coluna “Contexto da Seção” (só na 1ª linha de cada seção), junto com Prioridade e Ação Recomendada. Planilhas antigas continuam entrando.
- Cores do editor: o bloco **Contexto da seção** ficou **lilás** e o **Texto padrão para “Atende”** ficou em **verde claro**.

No laudo da linha (tela Finalizar → “Laudo da linha em capítulos”):

- **Corpo do laudo:** cada motivo cita as **suas fotos** no texto — “(Foto 2)”, “(Fotos 2 e 3)” —, numeradas na ordem dos motivos.
- **Metodologia:** texto único para os três tipos de linha, com **variáveis** (nome da linha, tipo, empresa, data, seções do checklist, normas…), subtítulos, listas, tabelas e **figuras**. Editável no botão “Metodologia”, com “Texto padrão” para voltar ao original. O texto padrão é um rascunho para você revisar.
- **Memorial de Cálculo — Zona Livre de Queda:** cartões “PODE USAR / NÃO USAR” (talabarte e trava-quedas), ilustração com legenda numerada, condições de uso, premissas e parecer; mais uma página opcional de **memória de cálculo** com as fórmulas em notação matemática, já com os números substituídos, e as tabelas de entrada e resultado. Cabo flexível e viga rígida. O cálculo bate com o memorial de referência (flecha dinâmica 660,9 mm, força no cabo 1550 kgf, ZLQ 4,66 m e 5,56 m). Você escolhe o EPI da ilustração e se entra a página da memória de cálculo.
- **Conclusão:** **parecer** (INAPTA quando um item crítico não atende; APTA COM RESSALVAS quando só há itens de prioridade alta ou média; APTA quando tudo atende; dá para escolher outro no seletor “Parecer”), anel de itens atendidos, **barras das ações por prioridade** e **quadro de não conformidades** com a imagem do item, a prioridade e a ação recomendada. Depois: próxima inspeção, ART e, numa linha abaixo, cidade e data, e as assinaturas.
- **Anexos:** capítulo opcional, uma imagem por página (ART, certificados, fichas), com legenda. Só aparece quando há imagem.
- O Sumário passa a listar o Memorial e os Anexos com o número de página real.

Ainda **pendente** (não faz parte desta versão): “ver 3.1” clicável no PDF, editar o laudo durante a leitura (arrastar foto, editar texto) e importar/exportar a Metodologia em Word.

## 02/10/2026 16:34

**Checklist: novo laudo da linha de vida em capítulos, com páginas A4 numeradas — primeira etapa (base do laudo).**

Na tela **Finalizar** da linha, o botão **“Laudo da linha em capítulos (novo)”** abre um laudo só dessa linha de vida, montado em páginas A4 (o que aparece na prévia é o que sai no PDF):

- **Capa** igual à do laudo NR-12 (faixa azul com logotipo, risco laranja), agora com a **foto principal da linha** (a Foto ampla) numa moldura em “mira”. Um interruptor tira a foto da capa.
- **Página 2** igual à do NR-12: Informações Iniciais, Dados do Solicitante, Dados do Responsável e **Normativo** (texto da NR-35 e normas ABNT, editável no botão “Normativo” e igual em todos os laudos).
- **Sumário** com o **número de página real** de cada capítulo e de cada seção, e **“Página N de M”** em todas as páginas (menos na capa).
- **Capítulos** que podem ser ligados ou desligados em cada laudo: Metodologia (usa a “Descrição do trabalho” do projeto), Checklist, Corpo do laudo e Conclusão. A numeração se ajusta sozinha ao que está ligado.
- **Checklist em cartões**: anel com a porcentagem de itens que atendem (“não se aplica” fica fora), um cartão por seção com barra de resultado, a **norma de cada item** e “ver 3.1” nos itens que não atendem.
- **Corpo do laudo** com **cada seção em página nova**, o texto corrido e as fotos numeradas ao lado (seção com muitas fotos desce as fotos em fileiras).
- **Conclusão** com o anel de resultado, texto, **próxima inspeção** (12 meses depois da data da inspeção, ou a validade informada), **ART** e, **numa linha abaixo**, cidade e data, e as duas assinaturas (a do engenheiro usa a assinatura já salva no app).

O laudo do projeto antigo continua funcionando como antes. Esta é a base: os demais capítulos (foto por motivo, quadro de ações, memorial da zona livre de queda, anexos) entram nas próximas etapas.

## 02/10/2026 12:02

**Checklist: confirmações ao fechar o item reorganizadas (foto no "Não aplica", motivo/nota/foto no "Não atende"), seção "não aplica" sempre confirma, e aba da seção "não se aplica" com cor própria.**

- Marcar um item como **"Não aplica" não abre mais confirmação** — a marcação vale na hora. A confirmação passou para o momento de **fechar o item** (ou abrir outro deixando este para trás):
  - **"Não aplica" sem foto:** avisa "Item sem foto", com **Cancelar** (para anexar) ou **Fechar sem foto**.
  - **"Não atende":** avisa "Item incompleto" listando o que falta entre **motivo** (só quando o modelo tem motivos para escolher), **nota** e **foto**, com **Cancelar** ou **Fechar mesmo assim**.
  - **"Atende":** nunca cobra nada. Item completo fecha direto.
- O triângulo de aviso no cartão do item agora segue a mesma regra, e ao passar o dedo/mouse mostra o que falta ("Falta: nota, foto").
- **Marcar uma seção inteira como "não aplica" sempre pede confirmação**, mesmo sem nenhum item respondido (antes só pedia quando já havia respostas). Desfazer ("Aplicar seção") continua direto.
- Na tela de preenchimento, a aba de uma **seção marcada como "não se aplica"** agora fica em **cinza escuro com texto branco**, bem diferente das seções ainda não preenchidas (que seguem cinza claro).

## 02/10/2026 11:42

**Checklist: nova "Foto ampla" da linha de vida, para identificar o item e o local de relance.**

- Ao criar uma linha de vida (tela "Nova linha"), há um campo opcional **Foto ampla** com prévia grande, botões de câmera e galeria, e opção de remover.
- A mesma foto pode ser adicionada, trocada ou removida depois, numa faixa compacta no topo da tela de preenchimento e na tela de finalizar a linha — remover pede confirmação.
- Na **lista de linhas**, cada linha mostra a miniatura da foto (ou um quadro vazio, para dar para ver de relance quais ainda estão sem foto).
- No **laudo**, a foto aparece logo abaixo do nome da linha de vida, com a legenda "Vista geral — nome da linha".
- A foto é guardada como todas as outras fotos do app (no banco de fotos do aparelho, nunca dentro dos dados). Linhas criadas antes desta versão simplesmente aparecem sem foto, nada nelas foi alterado.

## 02/10/2026 11:11

**Checklist: tela de elaboração do item organizada em blocos coloridos, pela regra "onde esse texto aparece".**

Na edição de um item do modelo, cada assunto agora é um bloco com título e uma etiqueta no canto: **azul = aparece em campo** (Informação do item), **laranja = vai para o laudo** (Contexto da seção e Texto padrão para "Atende") e **cinza = vale para os dois** (Pergunta e norma, Motivos padrão para "Não atende" — onde cada motivo mantém o texto curto em azul e o completo em laranja). O botão "Motivo padrão" ficou em largura total, tracejado. Só o visual mudou: nenhum dado dos modelos foi alterado.

## 02/10/2026 10:56

**Checklist: motivos padrão de "Não atende" agora separados por cor na tela de elaboração do modelo.**

Cada motivo virou um cartão próprio, com cabeçalho azul-marinho numerado ("Motivo 1", "Motivo 2"...) e a lixeira no próprio cabeçalho. Dentro do cartão, o **Texto curto** (o que aparece em campo) fica num bloco azul e o **Texto completo** (o que vai para o laudo) num bloco laranja, cada um com seu rótulo — assim dá para ver de relance onde termina um motivo e começa o próximo, e qual campo é qual. Só o visual mudou: nada do que já estava gravado nos modelos foi alterado.

## 29/09/2026 18:55

**Corrige nome de arquivo acentuado saindo desconfigurado nos .zip exportados ("Classifica+º+úo" em vez de "Classificação").**

Reportado em campo: nomes com acentuação, dentro de qualquer `.zip` gerado
pelo app (Excel, Word, fotos de plaqueta — qualquer exportação com mais de
uma área), apareciam corrompidos no Explorer do Windows. Causa: os nomes
já eram gravados em UTF-8, mas o cabeçalho do `.zip` não avisava o
extrator disso, que então presumia outra codificação. Corrigido ligando o
bit de UTF-8 no cabeçalho — nenhuma outra mudança, arquivo `.xlsx`/`.docx`
sozinho (sem `.zip`) já sempre esteve correto.

## 29/09/2026 18:49

**O arquivo do "Só Inventário de Máquinas" agora sai com "Inventário" no nome, não a empresa.**

Pedido explícito. Antes saía "Vylor - Descarga 100.xlsx", igual aos outros
exports (Base Completa, Resumo) — difícil distinguir na pasta de downloads.
Agora sai "Inventário - Descarga 100.xlsx". Só esse export mudou de nome;
Excel/Word comuns continuam "Empresa - Área".

## 29/09/2026 18:25

**Exportar fotos de plaqueta: as instruções já saem copiadas, sem precisar do segundo botão.**

Pedido explícito. Ao exportar, o app já copia sozinho o texto que a IA
externa precisa (mesmo texto do botão "Copiar instruções") — é só abrir o
chat e colar. Se o navegador bloquear a cópia automática (alguns só
liberam em HTTPS), a exportação segue normal, só sem o aviso extra na
mensagem de sucesso; o botão manual continua lá para esse caso.

## 29/09/2026 17:07

**Exportar fotos de plaqueta de várias áreas de uma vez: o app divide o .zip por área.**

Pedido explícito depois da entrega anterior. Selecionando mais de uma área
em Configurações → Exportações, "Exportar fotos de plaqueta (.zip)" agora
gera um `.zip` por área (cada um com suas fotos, `LEIA-ME.txt` e
`CAMPOS-POR-MAQUINA.txt` próprios), embrulhados dentro de um `.zip` externo
— mesmo padrão já usado no Excel e no Word para várias áreas. Com uma área
só, baixa o `.zip` dela direto, sem embrulho.

## 29/09/2026 17:03

**Exportação de fotos de plaqueta: novo arquivo diz o que cada máquina já tem e o que falta, para a IA externa não reler o que já está certo.**

Achado no uso real: máquinas com 3 dos 6 campos já preenchidos continuavam
entrando na exportação — certo, porque ainda falta algo, mas obrigava a IA
externa a reler campos que já estavam corretos no app. Agora o `.zip` traz
também `CAMPOS-POR-MAQUINA.txt`, uma linha por máquina dizendo o que já
está preenchido e o que falta; o `LEIA-ME.txt` manda a IA olhar só a
coluna "falta". A resposta importada só grava mesmo em campo vazio (nunca
mudou), então nada se perde — a mudança é só a IA gastar atenção no que
realmente falta.

## 29/09/2026 15:44

**Instruções da exportação de fotos de plaqueta: a IA externa agora também escreve uma lista de conferência no chat.**

Antes de responder o bloco JSON, o `LEIA-ME.txt`/instruções copiáveis pedem
uma lista em texto normal, uma linha por máquina, só com os campos que
foram lidos — para o responsável conferir visualmente contra a foto antes
de importar. O formato de resposta (`apr-plaqueta-v1`) e o botão de
importar continuam exatamente os mesmos.

## 29/09/2026 13:18

**Exportar fotos de plaqueta para leitura por IA externa (e importar a resposta pelo botão que já existia).**

O leitor de plaqueta por chamada direta de API de visão foi desligado junto
com o resto do uso direto da API. Este é o equivalente, no mesmo molde da
"planilha para responder fora do app": em Laudo → IA, dois botões novos ao
lado do que já existia — "Exportar fotos de plaqueta (.zip)" (usa a mesma
seleção de área dos outros exports desta tela) e "Copiar instruções para
colar no chat". Cada foto sai nomeada pelo id da máquina, junto de um
LEIA-ME com as instruções para a IA externa responder em JSON no formato
`apr-plaqueta-v1`. A resposta entra direto no botão "Importar dados de
plaqueta (.json)" que já estava publicado — nada mudou do lado da
importação.

## 29/09/2026 11:15

**Corrige Foto Geral e Foto do Risco sumindo na exportação simples (Base Completa/Resumo sem o modelo da Corteva).**

Achado num caso real ("Vylor - Secador 100.xlsx", Só Resumo): nenhuma das 30
linhas trouxe foto, mesmo com Foto Geral e Foto do Risco preenchidos no app
para toda a área — apesar de o arquivo trazer as fotos extras e da plaqueta
normalmente. Causa: a etapa que troca o texto do relatório pelo laudo já
aprovado clona os dados da máquina/risco antes de a foto ser carregada do
armazenamento do aparelho; a cópia ficava presa na referência antiga da foto
para sempre, mesmo depois de ela ser carregada. Fotos extras escapavam do
problema por serem guardadas de um jeito que a cópia continuava enxergando a
atualização — só Foto Geral e Foto do Risco ficavam presas. Corrigido
carregando a foto antes dessa cópia acontecer.

## 29/09/2026 09:50

**Nova opção de exportação: "Só Inventário de Máquinas".**

Na tela Exportar Excel, uma quinta opção ao lado de Todos/Laudo/Só Base Completa/
Só Resumo: planilha limpa (.xlsx, sem macro), uma linha por MÁQUINA (não por
risco), com a foto e os dados da plaqueta — modelo, marca, nº de série, ano de
fabricação, capacidade e tensão. Não depende de enviar o modelo .xlsm da Corteva
e não passa pela geração de texto do laudo. De passagem, a aba Inventário do
modelo oficial da Corteva (exportação com macro) tinha o mesmo defeito da
entrega anterior (foto sem correspondência virando imagem de 0 bytes) numa
linha que a varredura anterior não tinha pego — corrigida agora também.

## 29/09/2026 09:42

**Corrigido: foto sem correspondência no aparelho virava imagem de zero bytes no Excel.**

Achado numa planilha real ("Vylor - Descarga 100", Só Resumo): quando uma foto
referenciada em STATE (idbfoto:<id>) não é encontrada no IndexedDB deste aparelho —
por exemplo, tirada e sincronizada de outro aparelho que ainda não sincronizou de
volta — a referência crua "idbfoto:<id>" seguia, sem aviso, para dentro do arquivo
exportado como se fosse a foto. Ela virava um .jpeg de 0 bytes: o Excel mostrava
"Não é possível exibir esta imagem" e, com o Salvamento Automático ligado, chegava a
reparar o arquivo inteiro ao salvar, apagando também as fotos que estavam boas — daí
o arquivo cair de ~3,3 MB para poucas dezenas de KB assim que reaberto.

Corrigido nos três geradores de Excel do Módulo Simplificado (planilha simples,
modelo oficial da Corteva com macro e a aba Resumo): uma referência sem
correspondência agora vira "Sem foto" na célula, como já acontecia quando a máquina
nunca teve foto nenhuma, em vez de virar um arquivo corrompido. (O Módulo Completo,
congelado, não foi tocado.)

## 25/09/2026 18:24

**Descrição do risco: a frase abre sempre com o risco e a parte do corpo.**

Antes as instruções mandavam abrir pelo componente ("A esteira de costura…, com risco de
agarramento dos dedos…"), e os dois exemplos aprovados seguiam essa ordem. Agora a frase
abre com "Risco de [dano] [parte do corpo] [componente]" e só depois traz a condição e a
exposição, que podem ser reordenadas. Corpo inteiro (queda, atropelamento): abre só com o
risco. Os exemplos foram trocados para a nova ordem, alinhando a descrição ao Nome do risco.

## 24/09/2026 17:40

**Removida a conferência de citação na importação; quem confere é a IA, nos arquivos da pasta dela.**

A conferência mecânica de citação de norma na volta da planilha (entrada "Volta da
planilha: citação de norma na Solução é conferida pelo app") saiu por decisão do
engenheiro: o app não marca mais "Dúvida da IA: citação não conferida" nem avisa na
importação. No lugar, as instruções da planilha mandam a IA confirmar cada citação nos
guias, nos TXT e nos PDFs da pasta dela antes de deixá-la na célula, e tirar da
célula o que não conseguir confirmar. A lista CITACOES_GUIAS deixou de existir no app.

## 24/09/2026 16:24

**Planilha para a IA: Escopo e Tarefa só na primeira linha de cada equipamento e de cada tarefa.**

Escopo é do equipamento e Tarefa é da tarefa, mas a planilha tem uma linha por risco:
a IA reescrevia o mesmo texto em todas elas. Nova coluna de leitura "Escopo e tarefa
nesta linha" ("Escopo: responder · Tarefa: NÃO responder (igual à linha 5)"). As
instruções mandam responder só onde a coluna diz "responder" e deixar em branco nas
demais; o app aplica o texto da primeira linha ao equipamento inteiro (a volta já
junta por ID). Planilha antiga, sem a coluna, segue valendo com a repetição.

## 24/09/2026 16:21

**Volta da planilha: citação de norma na Solução é conferida pelo app.**

A citação final da Solução ("conforme NR-12, ...") precisa ser igual a uma citação da
biblioteca de medidas, a uma citação pronta dos guias de normas ou a uma que já
estava nas colunas da própria linha (Sugestão Solução, Solução Editável, Descrição da
Mitigação Existente). Se não for, a sugestão entra normalmente, mas com "Dúvida da
IA: Citação de norma não conferida..." na Revisão, e o aviso da importação conta
quantas foram. É a defesa mecânica contra a IA compor citação de memória.

## 24/09/2026 16:18

**Instruções da planilha (nome do risco e citação) e resumo da aba Áreas mais claro.**

Nome do risco passa de "3 a 4 palavras" para "3 a 7": a planilha real da Despalha 300
voltou com 46 de 53 nomes acima de 4 palavras, todos bons ("Agarramento dos dedos na
ponta de eixo"). As instruções agora mandam apontar, para cada citação, de qual fonte
ela veio, e proíbem norma ou item por conta própria, citando o caso real da ISO 13854.
Na aba Áreas do Laudo, a Solução sem proposta em campo deixa de contar como "sem
texto" (ficava em branco de propósito e travava a área abaixo de 100%), e o resumo
passa a dizer "205 de 293 textos aplicados (70%)", para não parecer contagem de riscos.

## 24/09/2026 16:16

**Base para a IA: item já excluído em outro aparelho e projeto arquivado não vão mais para a planilha.**

Um item excluído em outro aparelho fica registrado numa lápide, mas só some deste
aparelho na próxima sincronização (ou quando o freio de exclusão em massa libera).
Nesse intervalo ele ainda entrava na planilha da IA. Agora a exportação ignora o
que tem lápide confirmada, com a mesma regra da sincronização (item mexido depois
da exclusão continua valendo). Projeto arquivado também fica de fora, porque a
volta recusaria as respostas dele. O aviso da exportação diz quantos itens e
projetos ficaram de fora.

## 24/09/2026 16:10

**Planilha respondida pela IA: acentos saíam como "&#225;" e só Escopo e Nome do risco entravam.**

A IA gravou a planilha com referências numéricas de caractere (&#225; para á),
que é XML válido. O leitor do app não as decodificava: o texto entrava cru e,
pior, os títulos das colunas ("Descri&#231;&#227;o da tarefa") não eram
reconhecidos, então Descrição da tarefa, Descrição do risco, Mitigação existente
e Solução eram descartadas em silêncio. Agora o leitor decodifica referências
decimais e hexadecimais (também as escapadas duas vezes). Sugestões que já
tinham entrado com o defeito, ainda sem decisão, são regravadas ao importar de
novo a mesma planilha, mesmo com a reavaliação desligada.

## 24/09/2026 13:58

**Base para a IA: arquivo com o nome da área e interruptor de reavaliação ao lado do botão.**

O arquivo exportado passa a se chamar "base_para_ia - <Área>.xlsx" (duas áreas:
"A e B"; mais de duas: "A e mais N áreas"), em vez de sempre "base_para_ia.xlsx".
O interruptor "Permitir que a IA reavalie itens já aplicados" saiu do cartão
separado e fica na mesma linha do botão Exportar base para a IA, com a explicação
logo abaixo. O comportamento do interruptor não mudou.

## 24/09/2026 13:54

**Aba Áreas do Laudo: situação dos textos de cada área.**

Cada área mostra uma barra de três cores (Aplicado, Texto a revisar, Sem texto),
um selo com o que pede ação primeiro ("12 a revisar", depois "N sem texto", só então
"Aplicado") e a linha "62% aplicado · 12 a revisar · 40 sem texto". O total aparece
por projeto e no topo da aba, com legenda. O botão Revisar deixa só aquela área
marcada e abre a aba Revisão. Contam-se escopo, tarefa e, por risco, nome,
descrição, mitigação existente (quando existe) e solução; texto recusado conta
como Sem texto. A leitura não cria nem altera nenhum dado.

## 24/09/2026 13:15

**Instruções da planilha: citação de norma em cinco fontes, Python e lacunas de norma.**

O bloco de citação da Solução foi reorganizado numa sequência única e numerada:
1ª a Sugestão Solução, 2ª a citação escrita pelo inspetor, 3ª a tabela de
medidas, 4ª os guias de normas do projeto e 5ª "nenhuma serve". Os guias podem
estar anexados ou numa pasta acessível, e a IA que executa Python usa o código só
para abrir e gravar a planilha e buscar nos guias, nunca para gerar os textos.
Assunto do guia com Confiança "Proposto" não pode ser usado. Quando a proposta
de campo é uma medida real sem assunto nos guias, a Solução sai sem citação e a
IA entrega, fora da planilha e no fim do lote, a lista LACUNAS DE NORMA com a
pergunta "Posso investigar os PDFs da pasta de normas para propor esses assuntos
novos no guia?", sem interromper o preenchimento.

## 24/09/2026 12:55

**Biblioteca de medidas: 13 medidas novas e correção de citação; instruções da planilha passam a explicar os guias de normas.**

Novas medidas, com itens da NR-12 conferidos no texto da norma: proteção dos
pontos de esmagamento de transportador contínuo (12.8.1), dispositivos de
desalinhamento e sobrecarga (12.8.8), passarela ao longo de transportador
elevado (12.8.2 e 12.8.6.2), escada de degraus com e sem espelho (Anexo III,
itens 11 e 12), escada fixa tipo marinheiro (Anexo III, itens 1.3 e 13),
plataforma de trabalho (Anexo III, item 10), rampa (Anexo III, item 6), manual
em língua portuguesa (12.13.1 e 12.13.2), inscrições e comandos em português
(12.12.4), demarcação de áreas de circulação (12.2.1 e 12.2.3) e, no novo grupo
Riscos adicionais, explosão e incêndio (12.10.3) e queimadura (12.10.4).
A chave de emergência tipo cabo passa a citar também o 12.8.7. O procedimento de
trabalho citava o 12.11.2.1, que trata da disponibilidade do registro de
manutenção; passa a citar 12.14.1 e 12.11.2. A tabela de citações da planilha
para a IA já sai com as medidas novas. As instruções da planilha ganharam o
bloco "Guias de normas anexados ao projeto": explica em que ordem consultar o
resumo e o guia completo, o que copiar e o que nunca usar.

## 24/09/2026 10:42

**Planilha para a IA: instruções contra respostas por script e cópia do campo.**

Numa comparação de Seleção manual 100, as respostas de IA externa saíram por
modelo de frase (Escopo = "Equipamento: descrição de campo"; Tarefa = campo +
", diário"; Risco = campo; Solução = "Recomenda-se" + campo; Nome cortado em 4
palavras), enquanto os textos antigos da IA por API eram reescritos e corrigidos.
As instruções agora abrem com um bloco obrigatório: cada célula é redigida uma a
uma, script/fórmula/concatenação são proibidos, resposta igual ao campo é
reprovada, blocos de até 12 linhas com releitura, e quatro exemplos reais
aprovados como padrão mínimo de qualidade.

## 23/09/2026 23:22

**Instruções da planilha para a IA: item 5 de "O que nunca fazer" passa a admitir a Solução em branco quando não há proposta em campo** (antes contradizia a regra nova).

## 23/09/2026 22:13

**Planilha para a IA: Solução mais funda e com citação de norma.**

- A planilha exportada agora leva, no fim das instruções, uma **tabela de
  medidas e citações conferidas**, montada da biblioteca de medidas do app.
  Quando o inspetor escreveu a proposta em texto livre e não marcou a medida,
  a IA pode fechar a Solução com a citação da linha da tabela que for do mesmo
  tipo da proposta (ela escolhe a linha, nunca o item). Dúvida: sem citação.
- Se a IA tiver um documento de normas anexado, ele também vale como fonte,
  com regras estritas: localizar o item no documento, copiar o número como está
  escrito, nada de memória.
- A Mitigação Existente passou a ser tratada como diagnóstico da Solução: a IA
  identifica o defeito da medida existente (vão, desparafusada, incompleta...)
  e a Solução responde a ele, em vez de só pôr "Recomenda-se" na frente do
  texto de campo. A conferência final ganhou dois itens sobre isso.

## 23/09/2026 19:06

**Planilha para a IA: instrução nova para o caso "sem proposta em campo".**

Quando o inspetor não escreveu a Solução (colunas "Solução Editável" e
"Sugestão Solução" vazias), as instruções da planilha não diziam o que fazer, e
a IA respondia um texto de enchimento ("Não há solução registrada."). Agora a
instrução manda deixar a célula "RESPOSTA - Solução" em branco nesse caso, sem
frase alguma sobre falta de informação. Quem já personalizou as instruções da
planilha precisa usar "Restaurar o texto padrão" para receber a regra.

## 23/09/2026 18:58

**Conclusão do laudo ganha a tabela de riscos, do mais perigoso para o mais brando.**

- Abaixo da Conclusão vem uma tabela com Máquina, Foto do Risco, Descrição do
  Risco (texto inteiro) e Nível do Risco (número do HRN e faixa, na cor da
  faixa), ordenada do maior para o menor HRN. Riscos com o mesmo HRN ficam na
  ordem em que aparecem no laudo. Quando a tabela passa de uma página, o
  cabeçalho se repete. As assinaturas vêm depois da tabela.
- O texto padrão da Conclusão continua no app, mas **desligado**: sai só uma
  frase curta explicando a tabela. Em Imprimir → Conclusão há o interruptor
  "Usar este texto na Conclusão" (por área); escrever no editor liga sozinho.
  Área que já tinha texto próprio continua ligada.
- A data do laudo sai por extenso ("23 de setembro de 2026").

## 23/09/2026 18:40

**Exportar Excel: corrigido o erro "lastRowResumo is not defined", e as planilhas parciais ganham as cores do nível de risco e a foto do equipamento.**

- O erro aparecia em toda exportação Excel pelo modelo da Corteva (Todos e
  Laudo). Corrigido.
- "Só Base Completa" e "Só Resumo": o Nível de Risco agora tem uma cor para
  cada uma das 8 faixas do HRN (as mesmas da tela e do PDF; antes só havia 4
  cores, com nomes antigos), e o HRN e o Nível saem com o valor já gravado,
  então aparecem também em visualizadores que não recalculam fórmulas.
- "Só Resumo" ganhou a coluna Foto do Equipamento, antes da Foto do Risco.

## 23/09/2026 12:15

**Importar dados de plaqueta lidos fora do app agora também preenche o Tipo de equipamento.**

O caminho "Importar dados de plaqueta (.json)" (Laudo → IA) já preenchia
Modelo, Marca, Nº de série, Ano de fabricação, Capacidade e Tensão a
partir de um arquivo com o que foi lido na foto da plaqueta fora do app.
A plaqueta às vezes também identifica o tipo do equipamento (ex.:
"EQUIPAMENTO: TRANSPORTADOR DE CORREIA") — esse dado ficava de fora.
Agora entra junto, com a mesma regra de sempre: **só preenche o que
estiver vazio**, nunca sobrescreve o que já foi cadastrado.

## 23/09/2026 11:19

**Ordem dos selos corrigida — agora bate com a ordem dos cartões.**

Os selos N e M, acrescentados na entrega anterior, saíam colados no fim
(E T R S N M) em vez de seguirem a ordem em que os cartões realmente
aparecem na tela de revisão (Escopo, Tarefa, **Nome**, Descrição do
risco, **Mitigação existente**, Solução). Agora os selos seguem essa
mesma ordem: **E T N R M S**, tanto no cartão da lista quanto no topo do
item.

## 23/09/2026 11:07

**Selos N e M nos cartões, e o botão "Aplicar" agora mostra que abre um menu.**

- Os cartões da Revisão (lista e topo do item) mostravam só 4 selos —
  E/T/R/S. Nome do risco e Mitigação Existente pendentes não apareciam
  ali, só dentro do item aberto. Agora os dois selos extras, **N** e
  **M**, aparecem ao lado dos outros quatro, com a mesma cor/estado de
  sempre (cinza = não gerado, amarelo = aguardando, verde = aplicado).
- O botão **"Aplicar N"** do topo do item já abria, desde a entrega de
  ontem, um menu com 4 opções (cartões verdes, sugestão da IA, texto de
  campo, editados) — mas parecia um botão de ação única, sem nenhum
  sinal visual de que era um menu. Agora tem uma setinha, deixando claro
  que há opções por trás do clique.

## 23/09/2026 10:51

**Painel de pendências corrigido — o "A decidir" agora bate com o botão de aplicar em lote. E chegou "Editados" no Aplicar da linha.**

Reportado em campo: no topo da Revisão aparecia "8 a decidir", mas o botão
"Aplicar sugestões da IA nos pendentes" contava 14. Os dois números
estavam certos, só que contando coisas diferentes: o painel (e as abas
"A decidir"/"Prontas"/"Sem texto" da lista) somava só 4 dos 6 campos do
laudo — Nome do risco e Mitigação Existente pendentes apareciam com
cartão amarelo na tela, mas não entravam na conta do topo.

Agora o painel soma os 6 campos. Mitigação Existente continua de fora da
conta **enquanto não tiver nada** — uma máquina sem nenhuma proteção
existente não pode ficar "pendente" para sempre só por isso; ela some da
conta assim que ganha uma sugestão, um texto ou uma decisão.

Também no menu **Aplicar** de cada linha (o botão do cabeçalho da
Revisão), que já tinha "cartões verdes / sugestão da IA / texto de
campo": chegou a 4ª opção, **Aplicar os textos editados** — aplica
especificamente o texto que você editou à mão em cada campo (o 3º
cartão), mesmo quando outro cartão está selecionado no momento. Como as
outras três, mostra quantos campos atinge, só age nos pendentes e pede
confirmação antes.

## 23/09/2026 10:21

**Lentidão do computador: achada e corrigida a causa — o app regravava o backup inteiro a cada abertura.**

Medido no Chrome, com os dados reais (1.896 itens): a cada abertura do app,
a sincronização com a pasta de Backup (que fica dentro do OneDrive)
regravava **todos os arquivos**, um por segundo — cerca de meia hora de
disco ocupado, com o OneDrive e o antivírus processando cada arquivo. E
nada impedia uma nova varredura de começar com a anterior ainda rodando:
cada edição, cada volta para a aba do app e o ciclo de 2 minutos
empilhavam mais uma. Só em 23/09 foram 1.827 arquivos regravados sem
nenhuma mudança. Era isso que travava o computador inteiro, e não só o
navegador.

O que mudou:
- **Uma varredura da pasta por vez.** Pedido que chega no meio de uma
  varredura espera ela terminar e roda uma vez só, gravando apenas o que
  mudou.
- **O app lembra o que já gravou na pasta**, também depois de fechar e
  abrir de novo. Só vai para a pasta o que mudou de verdade.
- **Na primeira abertura depois desta versão**, em vez de regravar tudo
  uma última vez, o app compara os arquivos que já estão na pasta (só
  lendo) e grava apenas os que estiverem diferentes ou faltando.
- **Miniaturas de verdade.** Cada quadrinho de foto (lista do laudo,
  cartões, galeria, plaqueta) recebia a foto inteira (1920×1440): uma lista
  de 15 linhas ocupava ~316 MB de memória só com imagens, e tudo era relido
  do banco a cada clique. Agora os quadrinhos usam uma cópia reduzida,
  feita uma vez e guardada só na memória da aba: ~11 MB, e a lista abre em
  ~30 ms depois da primeira vez. Tocar na foto continua abrindo a foto em
  tamanho real; laudo impresso e Checklist não mudam.
- **Ciclo de 2 minutos mais leve.** Ele relia a lista inteira de pontos de
  restauração (cada ponto é uma cópia de todos os dados) só para descobrir
  que não havia nada a fazer — ~0,4 s de tela travada a cada 2 minutos.
  Agora só lê quando precisa.

O que não mudou: o conteúdo dos arquivos do backup, o que é enviado ao
OneDrive, os pontos de restauração e as fotos no aparelho.

## 23/09/2026 09:54

**Revisar textos do laudo: o texto editado não some mais, e aplicar em lote com confirmação.**

- **Os três cartões ficam.** Depois de editar um texto, o cartão "Seu texto
  editado" continua na tela mesmo que você escolha a sugestão da IA ou o
  texto de campo — nada é apagado e não aparece mais aviso. Para voltar ao
  texto editado, é só clicar nele.
- **Aplicar da linha com três opções.** O botão "Aplicar" do topo abre:
  aplicar os cartões verdes, aplicar a sugestão da IA ou aplicar o texto
  de campo — cada um mostra quantos campos vai atingir.
- **Aplicar sugestões da IA na área.** Na lista da Revisão, novo botão
  "Aplicar sugestões da IA nos pendentes (N)", que vale para toda a área
  (e o equipamento/tarefa, se estiverem filtrados). Pensado para depois de
  conferir as respostas na planilha e importar. Projetos arquivados ficam
  de fora.
- **Sempre com confirmação e só nos pendentes.** Todas essas aplicações
  mostram antes quantos campos serão atingidos e pedem confirmação. Campo
  já aplicado, editado ou recusado nunca é alterado. O atalho Ctrl+Enter
  fora da edição também passa pela confirmação.

## 23/09/2026 07:20

**Revisar textos do laudo: menos rolagem e ir direto ao que falta.**

- **Mitigação existente:** o checklist das medidas fica recolhido. Em cima
  dos cartões aparece só o resumo (situação e medidas marcadas); o botão
  **Ajustar o que existe** abre o checklist completo. A descrição não
  aparece mais repetida — ela está no cartão "Descrição de campo".
- **Escopo:** o quadro "Equipamento" não repete mais o nome e a descrição
  que já estão no cartão de campo. Eles só aparecem quando **faltam**, como
  aviso; o Tipo aparece sempre.
- **Plaqueta:** quando já tem foto ou algum dado, aparece **recolhida**
  numa linha só (miniatura, resumo e contador). Um clique abre. Sem nada
  preenchido, continua aberta.
- **Próximo pendente:** novo botão no topo que pula direto para a próxima
  linha que ainda tem campo sem decisão (dá a volta na lista).
- **Atalhos no computador:** setas ← → trocam de linha, **P** vai ao
  próximo pendente, **Ctrl+Enter** aplica o texto em edição (ou o
  "Aplicar N" do topo). Os atalhos não agem enquanto se digita num campo
  nem com uma janela aberta por cima.

Nenhum dado muda: só a forma de mostrar.

## 22/09/2026 23:51

**Revisar textos do laudo: nova tela, com os textos lado a lado e o escolhido em verde.**

Em cada campo (Escopo, Tarefa, Nome, Descrição do risco, Mitigação
existente e Solução) os textos aparecem agora como cartões, um ao lado do
outro: **texto de campo**, **sugestão da IA** e — só quando existe — **seu
texto editado**. O cartão **verde** é o que vai para o laudo; o quadro
"Vai para o laudo" que repetia a mesma frase embaixo saiu.

- **Clicar num cartão** escolhe aquele texto (fica "Aguardando sua
  decisão"); o botão **Aplicar** do campo grava a decisão.
- O **lápis** discreto em cada cartão abre o terceiro cartão, já com aquele
  texto, para ajustar e **Aplicar meu texto**.
- Na **Solução**, escolher uma medida na biblioteca abre o cartão editado já
  com o texto da medida.
- Se o texto editado é o que está valendo e você clica em outro cartão, o
  app **pergunta antes** de descartá-lo.
- O **Aplicar N** do topo agora aplica só os campos que aguardam decisão,
  sempre o cartão verde de cada um — **nunca mais por cima** de um texto já
  aplicado ou editado à mão (antes aplicava a sugestão da IA em tudo).
- Saíram o botão **Gerar** e o **Pedir um ajuste à IA** (a IA agora chega
  pela planilha).
- O cabeçalho continua fixo no topo enquanto os campos rolam por trás; a
  Plaqueta, o HRN e o Nível de desempenho continuam na mesma tela.

Nada muda nos dados já gravados: o que estava aplicado continua aplicado,
e um texto que já valia e é diferente dos dois aparece sozinho como
"Seu texto editado".

## 22/09/2026 20:47

**No computador, o app para de trabalhar à toa em segundo plano — era o que deixava o navegador pesado.**

Com o app aberto no computador, a cada 20 segundos (e de novo a cada
edição) ele conferia o projeto inteiro contra a nuvem e regravava todos os
dados no aparelho — mesmo quando não havia nada novo para enviar. Num
projeto grande, isso rodando o dia inteiro deixava o navegador lento até
travar.

Agora, **só no computador**, essa conferência acontece apenas quando há
de fato algo para subir: uma edição ainda não enviada, ou uma fila que
ainda está esvaziando. Vários cliques seguidos em "Aplicar" sobem juntos,
numa passada só, em até 20 segundos.

O que **não** mudou, e garante que nada se perde:
- cada edição continua sendo **gravada no aparelho na hora**, como sempre;
- ao **sair da aba ou fechar o app**, o que estiver pendente sobe na hora;
- a conferência completa de **2 em 2 minutos** continua rodando sempre,
  como rede de segurança — qualquer caso raro sobe em até 2 minutos;
- **celular e tablet (iPad incluído) não mudam nada**: em campo, a fila
  continua andando a cada 20 segundos, com a tela acesa, até esvaziar.

## 17/09/2026 17:37

**Instruções da planilha ajustadas: nome do membro específico em vez de "membros", e a Tarefa deixa de citar a frequência.**

Duas correções pedidas pelo engenheiro conferindo o laudo:

- **"Membros" genérico deixa de ser aceito quando dá pra ser específico.**
  Nome e Descrição do risco agora preferem o valor exato de "Risco: parte
  do corpo" (dedos, mãos, braços, pés, pernas...) ou o que a descrição de
  campo já nomear — "membros" só continua valendo quando a linha realmente
  não traz nenhuma parte específica em lugar nenhum.
- **A Descrição da tarefa deixa de citar a frequência da tarefa no texto.**
  Ela já aparece em campo próprio do laudo; repetir criava duas versões da
  mesma informação.

## 17/09/2026 11:16

**Checklist: laudo agora sai com narrativa de verdade — sumário, descrição do trabalho, texto corrido por seção com fotos numeradas, tabela-resumo e conclusão em dois níveis.**

O laudo gerado a partir de um projeto de Checklist (Linhas de Vida) foi reestruturado por completo:

- **Sumário** — página própria, com links para cada linha de vida e suas seções.
- **Descrição do Trabalho** — página nova, com a metodologia e as normas aplicadas (reaproveita o campo "Objetivo" do projeto, agora chamado assim no formulário).
- **Cada linha de vida** ganhou um campo de **descrição** (função, quantas pessoas, local) editável na tela de finalizar a linha.
- **Cada seção do modelo** ganhou um campo de **contexto** ("como deve estar"), editável na tela de elaboração do modelo — aparece no laudo antes do texto da seção.
- Em vez de listar item por item, cada seção agora mostra um **texto corrido**, montado automaticamente a partir dos textos padrão de atende/não atende de cada item, com os trechos de não-conformidade destacados em azul-marinho e citando a foto correspondente (ex: "não há ancoragem adequada (Foto 2)").
- As **fotos de cada seção** aparecem numeradas ao lado do texto, na ordem dos itens.
- Depois das seções de cada linha, uma tabela **Checklist — Resumo** com 4 colunas (nº do item, norma, pergunta, OK/Não OK) — itens marcados "não se aplica" não entram na tabela, e cada linha da tabela é colorida verde ou vermelha pelo resultado.
- **Conclusão da linha** (renomeada de "Observação") fecha cada bloco de linha, e uma **Conclusão Geral** do projeto fecha o laudo inteiro, antes das assinaturas.
- Capa, dados do solicitante/responsável técnico e assinaturas continuam exatamente como já eram.

## 16/09/2026 17:13

**Checklist: novo botão para baixar a planilha de um modelo já existente, com o conteúdo dele — não só o exemplo em branco.**

Na tela de um modelo com pelo menos uma seção, apareceu o botão **"Baixar esta planilha"** ao lado de "Baixar modelo padrão". Ele gera o mesmo tipo de planilha (.xlsx), mas já preenchida com as seções, itens, motivos e informações **daquele modelo específico** — útil para reaproveitar um modelo pronto como ponto de partida de um modelo novo: baixa a planilha do modelo existente, ajusta o que for preciso no Excel, e importa num modelo novo (ou no mesmo) pelo botão "Importar via XLSX".

## 16/09/2026 16:46

**Checklist: importar/baixar modelo via planilha Excel, de verdade — e as etiquetas de foto (Risco/Ajustar/Substituir/Revisar) saíram da tela.**

- **"Baixar modelo padrão"** agora baixa uma planilha .xlsx de verdade, com uma aba de instruções e uma aba "Modelo" já com um exemplo preenchido, mostrando como cadastrar seção, item, motivos de "não atende" (inclusive mais de um por item) e a informação de apoio ao inspetor.
- **"Importar via XLSX"** agora lê essa planilha preenchida e acrescenta as seções/itens dela ao modelo aberto — nunca apaga nem substitui o que já existia. No fim, mostra quantas seções, itens e motivos entraram.
- Removidas as etiquetas **Risco/Ajustar/Substituir/Revisar** que apareciam embaixo de cada foto tirada em campo — não tinham nenhuma função ainda (não iam pro laudo, não filtravam nada), e geravam dúvida sobre o que faziam.

## 16/09/2026 15:02

**Checklist: tela de elaboração de modelo redesenhada para computador, e o ícone de informação (ⓘ) do item ganhou conteúdo de verdade.**

A tela onde se monta um modelo de checklist (Modelos → abrir um modelo) foi
refeita, depois de 5 propostas de protótipo — escolhido o "painel dividido":

- Uma **árvore de seções e itens** fica fixa à esquerda (numeração automática,
  tipo "1.2"), e o item que você toca abre um editor grande à direita — em
  telas maiores as duas colunas ficam lado a lado, aproveitando o espaço do
  computador; no celular continua uma coisa de cada vez (lista, depois o
  item), com um botão para voltar.
- **Novo campo por item: Informação.** Um texto e fotos de apoio para quem
  está inspecionando em campo — é o conteúdo que aparece atrás do ícone ⓘ na
  tela de preenchimento, que até agora só mostrava um aviso de "em breve".
  Quem preenche um checklist já vê essa orientação de verdade; editar o
  modelo depois não muda o que uma linha de vida já criada está mostrando
  (mesma regra que já valia para a pergunta e os motivos).
- Botões de **"Importar via XLSX" / "Baixar modelo padrão"** já aparecem na
  tela, prontos para receber essa função numa entrega futura.

Quem já tinha modelos cadastrados não perde nada: todo item ganha o campo de
Informação vazio automaticamente, sem mexer no resto.

## 16/09/2026 11:19

**Checklist: tela de preenchimento em campo redesenhada, e a lista de linhas de vida ganhou busca e filtro.**

As telas de preenchimento do Checklist foram refeitas do zero, depois de
várias rodadas de protótipo:

- A navegação entre seções virou **abas** no topo — cada uma colorida pelo
  andamento (cinza = vazia, âmbar = com item pendente, verde = completa,
  cinza escuro = marcada "não aplica") — em vez de só "Anterior/Próxima".
- Cada item aparece fechado, mostrando só a pergunta com o número
  ("Item 2.2 - ...") e, discretamente, quantas fotos tem e um aviso amarelo
  quando está marcado "Não atende" sem motivo nem nota escrita. Os botões de
  Atende/Não atende/Não aplica só aparecem depois de abrir o item — menos
  risco de tocar em algo sem querer, e cabe mais checklist na tela.
- **Motivo de "Não atende" agora aceita mais de um** por item.
- Tirar foto e escolher da galeria viraram botões flutuantes no canto da
  tela, que só aparecem com um item aberto — a foto vai direto pra ele.
- Novas confirmações: marcar um item ou uma seção inteira como "Não aplica"
  agora pede confirmação (avisando se já havia resposta ou foto ali), e
  fechar um item "Não atende" sem motivo nem nota também confirma antes.
- Um ícone de informação (ⓘ) foi colocado em cada item, pronto para receber
  orientações e fotos de referência no futuro.

A lista de linhas de vida de um setor ganhou um campo de busca por nome e
chips para filtrar por status (Não iniciadas / Em andamento / Finalizadas),
além de cada card agora mostrar uma cor na lateral de acordo com o status.

Quem já tinha checklist preenchido num aparelho não perde nada: o motivo
único que já estava escolhido em algum item vira automaticamente o primeiro
de uma lista, na próxima vez que o app abrir.

## 15/09/2026 16:39

**Antes de tirar um campo de "Aplicado", o app agora avisa e espera você aprovar. E dimensão de abertura escrita em campo deixa de ser apagada.**

Duas correções pedidas pelo engenheiro, conferindo a planilha de "Descarga 100" (bloco respondido pela IA).

**1. Confirmação antes de reavaliar itens já aplicados.** Com o interruptor
"Permitir que a IA reavalie itens já aplicados" ligado (Laudo → IA),
importar uma planilha ou um `.json` que responde de novo um campo já
decidido fazia esse campo voltar a aparecer como pendente — sem avisar.
Nada no laudo mudava sozinho (a regra de sempre continua: o texto que já
está aplicado nunca é sobrescrito direto), mas o status saía de "Aplicado"
sem a pessoa saber. Agora, antes disso acontecer, o app mostra quantos
campos vão voltar a ficar pendentes e espera você confirmar — só depois da
sua aprovação é que a importação é gravada de verdade. Cancelar não muda
nada.

**2. Dimensão de abertura escrita pelo inspetor deixa de ser apagada.** A
regra que proíbe a IA de inventar uma medida de abertura (ex.: "4 mm",
"20 mm") quando ela falta estava sendo aplicada até quando a medida **já
estava escrita** no campo — apagando um número que o próprio inspetor
tinha registrado. Agora a IA só fica proibida de inventar quando a linha
realmente não traz a medida; quando traz, reproduz exatamente como foi
escrita.

## 15/09/2026 11:18

**Duas correções na planilha de IA: a decisão "melhoria ou correção" deixa de ser adivinhada, e citação escrita à mão deixa de ser apagada.**

Revisão profunda pedida pelo engenheiro, comparando o prompt inteiro com o
formulário de cadastro do Módulo Simplificado, campo a campo.

**1. A planilha ganhou duas colunas novas: "Situação da mitigação existente"
(Atende / Atende em parte / Não atende) e "O que falta na mitigação
existente".** Esse julgamento já existe no app — é o que o inspetor marca ao
avaliar uma proteção existente — mas até aqui só chegava até a IA quando
embutido dentro do texto livre da "Descrição da Mitigação Existente", e o
app só escreve isso ali enquanto ninguém edita o campo à mão. Como
inspetores reescrevem esse campo com frequência, a IA vinha tendo que
adivinhar se uma proteção "atendia" ou não a partir de descrições vagas tipo
"Chapa xadrez no piso." — e às vezes acertava, às vezes não. Agora a decisão
entre "Como melhoria, recomenda-se..." e "Como a medida existente não
elimina a exposição, recomenda-se..." lê direto da coluna nova, sem
inferência. A Mitigação existente continua tendo uma fonte só para o
texto (evita repetir o mesmo julgamento duas vezes na mesma frase).

**2. Citação de norma escrita à mão pelo próprio inspetor deixa de ser
apagada.** Quando o inspetor não usa o checklist de medidas do app mas já
escreve a citação com a própria mão dentro de "Solução Editável" (ex.:
"...conforme NR-12 item 12.5.9"), essa citação agora é preservada — antes,
a regra só reconhecia citação vinda da biblioteca do app, e apagava
qualquer uma escrita livremente. Numa planilha real conferida nesta revisão,
16 de 24 soluções perderam a citação por esse motivo.

## 14/09/2026 19:56

**Instruções da planilha ajustadas: código de TAG não pode mais aparecer no Escopo, mesmo colado ao nome.**

Conferindo uma planilha respondida por IA, um equipamento chamado "Esteira
entre Descarga e Despalha 3-CV-1304" teve o código `3-CV-1304` mantido
dentro do Escopo, entre parênteses — algo que a regra já proibia, mas só
dava exemplo de código separado do nome por espaço (como "Correia
CNV-002"), não colado ao final de um nome descritivo longo. Isso quebra o
propósito do Escopo: ele precisa servir a qualquer equipamento daquela
função, e um código específico ali reduz o reaproveitamento do texto.

As instruções ganharam um exemplo cobrindo esse formato específico — nome
descritivo seguido de código de TAG, sem separador — deixando claro que o
código descarta mesmo assim.

## 14/09/2026 19:18

**Instruções da planilha ajustadas: "queda" não força mais "corpo inteiro" no texto.**

Conferindo uma planilha respondida por IA, apareceram frases como "Queda do
corpo na plataforma" e "com lesão no corpo inteiro" — redundantes, porque
uma queda por natureza já afeta a pessoa inteira; não precisa dizer isso.
Essa fala apareceu porque uma instrução recente (12/09/2026) pedia para
aproveitar sempre os quatro campos estruturados do risco, inclusive "parte
do corpo", no Nome e na Descrição do risco.

As instruções da planilha ganharam uma ressalva: quando "Risco: parte do
corpo" vier "Corpo inteiro" — típico de queda, atropelamento, esmagamento
por veículo —, esse dado não precisa mais aparecer no texto. A regra de
aproveitar os campos estruturados continua valendo normalmente para lesão
localizada (mãos, dedos, cabeça, perna), onde a informação é real e vale a
pena citar.

## 14/09/2026 13:24

**Corrige aparelhos que abriram o Checklist antes do texto padrão existir: o modelo "Linhas de Vida (NR-35)" já salvo neles agora é completado sozinho.**

O modelo pronto "Linhas de Vida (NR-35)" nasce automaticamente na primeira
vez que alguém abre o Checklist num aparelho — e isso já acontecia desde
cedo no dia de hoje, algumas horas antes de os textos padrão (o parágrafo de
"Atende" e o de cada motivo de "Não atende") terem sido cadastrados nele.
Quem abriu o Checklist nessa janela ficou com uma cópia do modelo sem esses
textos, e como o modelo só é semeado uma vez por aparelho, ela nunca seria
completada sozinha.

Agora, na próxima vez que o app abrir, essa cópia antiga é completada
automaticamente com os textos padrão — sem apagar nada que a pessoa já
tenha editado nela (título de seção, rótulo de motivo etc.), e sem mexer se
alguém já tiver alterado a estrutura do modelo (adicionado ou removido
seção/item). Quem já abriu o Checklist depois que os textos padrão foram
publicados não é afetado — o modelo já estava completo.

## 14/09/2026 11:40

**Laudo do Checklist aproveita a tela do computador, e os textos do modelo "Linhas de Vida (NR-35)" ficaram mais completos.**

O fluxo pensado para o Checklist é marcar e fotografar em campo, pelo
celular, e revisar/finalizar o laudo depois, no escritório, no computador.
A tela do laudo agora usa essa tela maior: a capa fica centralizada num
tamanho de página, os três blocos de dados do início (Informações Iniciais,
Dados do Solicitante, Dados do Responsável) ficam lado a lado em vez de
empilhados, e os itens de cada linha de vida passam a ocupar duas colunas —
a mesma ideia já usada há tempos no laudo do Módulo Simplificado. No celular
nada muda: a tela continua exatamente como antes, em uma coluna só.

Além disso, os textos padrão do modelo pronto "Linhas de Vida (NR-35)"
(entregues na versão anterior) foram revisados: os parágrafos de "Atende"
mais curtos — que só repetiam a pergunta — ganharam uma frase a mais
explicando o efeito prático da conformidade (por exemplo, o de oxidação do
cabo de aço passou a dizer também que isso preserva a integridade dos fios).

## 14/09/2026 10:29

**Checklist: texto padrão de laudo por item (atende / não atende), e o Laudo ganhou capa e visual novos, no padrão do APR Campo.**

Cada item do modelo do Checklist agora tem um lugar para cadastrar o texto
que vai para o laudo — um parágrafo padrão para quando o item **atende**, e
um parágrafo próprio para **cada motivo** de "não atende". Esses textos só
existem no cadastro do modelo: quem preenche o checklist em campo continua
vendo só os botões de Atende/Não atende/Não aplica e a lista curta de
motivos, exatamente como antes — o parágrafo comprido nunca aparece na tela
de preenchimento nem no resumo. Ele só entra, automaticamente, na hora de
montar o laudo, escolhido pelo motivo que foi marcado em campo (ou pelo
texto de "atende", quando não há problema).

O modelo pronto "Linhas de Vida (NR-35)" já vem com esses textos preenchidos
nos 45 itens — reaproveitando, nos itens de cabo de aço, grampos/terminação,
olhal, sapatilha, ancoragem estrutural e esticador, a mesma redação já usada
em laudos reais já entregues, e com texto novo, no mesmo padrão, para
documentação, viga e trólei.

O Laudo gerado ao final também ganhou capa e visual novos, seguindo o mesmo
padrão do modelo "APR Campo": capa com o nome do cliente em destaque, tabela
com documento/ART/responsável técnico, e o corpo organizado em blocos com
cabeçalho colorido — Informações Iniciais, Dados do Solicitante e Dados do
Responsável — antes do relatório de cada linha de vida inspecionada.

## 14/09/2026 00:50

**Modelo "Linhas de Vida (NR-35)" já vem pronto no Checklist: 9 seções, 45 itens, com sugestões de motivo prontas para cada um.**

O Checklist já nasce com um modelo completo cadastrado — "Linhas de Vida
(NR-35)" — baseado no checklist de campo já usado (documentação, ancoragem
estrutural, esticador, olhal, sapatilha, cabo de aço, grampos, viga e
trólei). Não precisa apertar nenhum botão nem importar nada: ele aparece
sozinho na tela de Modelos assim que você abrir o módulo, como se tivesse
sido montado à mão. Depois disso é um modelo igual a qualquer outro — pode
editar, renomear ou apagar à vontade.

Cada um dos 45 itens já vem com **motivos padrão sugeridos** para quando a
resposta for "Não atende" — por exemplo, no cabo de aço: "Fios rompidos
isolados", "Coroa de fios rompidos (gaiola de passarinho)", "Redução de
diâmetro por desgaste ou abrasão". É só marcar "Não atende" em campo e
escolher o motivo mais próximo, sem precisar digitar.

Duas correções em relação ao checklist original: o item da viga sobre
deformação estava com a pergunta invertida (corrigido, para "Atende" sempre
significar conforme) e os 7 sub-itens de identificação da ancoragem viraram
um item só, com cada marcação que pode estar faltando (CNPJ, modelo, nº de
série etc.) como opção de motivo — mais parecido com o que se confere de
fato numa plaqueta em campo.

## 13/09/2026 11:00

**Laudo do Checklist reformulado: agora é o relatório do projeto inteiro, no formato usado nos laudos de linha de vida.**

O Laudo deixou de ser por linha de vida isolada e passou a reunir **todas as
linhas de todos os setores de um projeto** num só relatório, no formato já
usado nos laudos de Linha de Vida: capa com dados do solicitante e do
responsável técnico, seção "LINHA DE VIDA — [nome]" para cada item
inspecionado, observação de cada componente, conclusão geral e assinatura.
Acessa-se pelo botão **Laudo** na tela de Setores do projeto.

O projeto ganhou os campos que alimentam esse laudo — todos editáveis:

- **Dados do solicitante**: CPF/CNPJ, endereço, cidade, telefone, cargo do
  responsável (empresa e nome já existiam).
- **Dados do documento**: nº do documento, ART, data e validade da inspeção,
  nome e cargo do inspetor.
- **Objetivo** e **Conclusão geral**, em texto livre.

Os dados do **responsável técnico** (empresa, CREA, endereço, contato) não
precisam ser digitados a cada projeto — vêm automaticamente de
**Configurações → Empresa e Responsáveis**, a mesma tela já usada pelos
outros módulos.

Cada linha de vida também ganhou uma tela de revisão quando já finalizada,
com botões para **reabrir e corrigir** ou **ver o laudo do projeto**.

## 12/09/2026 20:05

**Checklist reorganizado em Projeto > Setor > Linha de vida; resumo colorido; edição de checklist finalizado; tirado o vínculo a máquina; correção na foto.**

- **Hierarquia nova**: cada inspeção agora fica em **Projeto** (o serviço para
  uma empresa) → **Setor** (setor dentro da empresa) → **Linha de vida**
  (cada item a ser inspecionado — é nela que o checklist é preenchido). O
  antigo cadastro "vincular a uma máquina do Completo/Simplificado" foi
  removido — são assuntos diferentes.
- **Resumo colorido**: na tela de finalização, cada item aparece numa lista
  com a descrição, o motivo/observação e a cor do status (verde/vermelho/
  cinza) — dá pra ver de relance o que ficou pendente antes de fechar.
- **Editar um checklist já finalizado**: a tela de Laudo ganhou um botão
  "Editar" que reabre a linha de vida para corrigir respostas.
- **Foto**: corrigida a ordem — agora a foto é sempre salva primeiro, e só
  depois o app tenta reabrir a câmera para a próxima (antes a tentativa de
  reabrir vinha primeiro, o que podia atrapalhar o salvamento em alguns
  aparelhos).

Quem já tinha modelos/execuções criados na versão anterior não perde nada:
as execuções antigas (formato em lista simples) viram automaticamente linhas
de vida dentro de um projeto "Dados migrados", na primeira abertura.

## 12/09/2026 19:25

**Checklist: foto salva sozinha e câmera tenta reabrir na hora para a próxima.**

Ao tirar uma foto num item do Checklist, ela é salva automaticamente (sem
precisar confirmar nada) e o app tenta abrir a câmera de novo na sequência,
para fotografar vários pontos seguidos sem tocar no botão a cada foto. No
iPhone o Safari pode bloquear essa reabertura automática por segurança (exige
um toque a cada acesso à câmera) — quando isso acontece, nada trava: é só
tocar no botão de novo para a próxima foto, como já era antes.

## 12/09/2026 18:07

**Corrige tela em branco/erro ao abrir o Checklist em aparelho que já tinha o app instalado.**

Quem já usava o app antes do Checklist existir tinha o dado salvo no formato
antigo, sem esse novo espaço reservado — e a tela de Modelos quebrava com
"Algo não carregou corretamente" ao abrir o módulo pela primeira vez. Corrigido:
o app agora completa esse espaço sozinho, na hora de abrir, sem mexer em nada
do que já estava salvo no Completo ou no Simplificado.

## 12/09/2026 16:13

**Novo módulo Checklist: terceiro cartão na tela inicial, com modelo próprio, motivos padrão e geração de laudo.**

A tela inicial ganhou uma terceira opção, ao lado de "Módulo Completo" e
"Módulo Simplificado": **Checklist**. É um módulo separado, pensado como base
para o futuro módulo de Inspeção de Linhas de Vida, e não usa nem altera
nenhum dado já cadastrado no Completo ou no Simplificado.

Como funciona:

- **Modelos** — cadastre um roteiro reutilizável de checklist, organizado em
  blocos (seções) e itens. Cada item pode citar a norma de referência e ter
  uma lista de **motivos padrão** para quando ele não for atendido em campo
  (ex.: "Ancoragem corroída", "Ausência de proteção") — configurados uma vez,
  na hora de montar o modelo.
- **Bloco liga/desliga** — cada bloco tem um botão "esta seção não aplica":
  ao desligar um bloco inteiro, todos os itens dele viram "não aplica" de uma
  vez só, sem precisar marcar item por item quando aquele bloco simplesmente
  não existe naquela inspeção.
- **Execuções** — inicie uma execução a partir de um modelo, opcionalmente
  vinculada a uma máquina já cadastrada no Completo ou no Simplificado (só
  para referência; nada é alterado nessas máquinas).
- **Preenchimento em campo** — cada item tem três respostas possíveis:
  **Atende**, **Não atende** ou **Não aplica**. Ao marcar "Não atende", surge
  a lista de motivos padrão daquele item; escolher um já preenche a
  observação com o texto pronto (que pode ser editado dali). Cada item tem
  um botão de câmera (ação principal — fotografa direto, sem confirmação,
  quantas vezes for preciso) e um botão de galeria menor, ao lado, como
  opção secundária para quando a foto já existe no aparelho. Cada foto pode
  levar etiquetas rápidas (Risco, Ajustar, Substituir, Revisar).
- **Finalização e laudo** — ao concluir, um resumo mostra o que ficou sem
  resposta antes de fechar a execução; o laudo final é uma tela formatada
  para imprimir ou salvar como PDF pelo próprio navegador.

## 12/09/2026 13:12

**Instruções da planilha ajustadas: respostas mais completas, e sem cortar citação de norma.**

Conferindo planilhas já respondidas por IA fora do app, apareceu um padrão:
em Descrição do risco e em Solução, a resposta costumava sair mais pobre do
que o próprio texto de campo — às vezes até cortando parte da citação de
norma que já vinha pronta e conferida (por exemplo, mantendo só o item da
NR-12 e descartando as normas ABNT/ISO que vinham junto).

As instruções da planilha ("COMO PREENCHER") foram ajustadas para corrigir
os dois pontos:

- Fica explícito que **só o campo Nome do risco tem limite de tamanho**
  (3 a 4 palavras). Nenhum outro campo — Escopo, Tarefa, Descrição do
  risco, Mitigação existente, Solução — tem limite de linhas ou de
  caracteres; o único motivo para não repetir algo é ser redundante dentro
  da mesma frase.
- Quando a citação de norma que já vem pronta trouxer mais de uma norma
  (NR-12 e uma ou mais ABNT/ISO), a Solução agora precisa reproduzir
  **todas elas**, na ordem em que vêm — cortar para citar só uma é tratado
  como o mesmo erro que inventar citação.
- Descrição do risco passa a aproveitar de verdade os quatro campos
  estruturados do risco (local, componente, evento, parte do corpo)
  quando eles trazem um detalhe que a descrição livre não nomeia por
  extenso, em vez de só usá-los para conferência.

## 12/09/2026 11:53

**Agora dá para pedir uma resposta nova mesmo em item já aplicado no laudo.**

Até aqui, reimportar uma planilha respondida (ou um `.json` de textos) nunca
tocava em nenhum campo que já tivesse sugestão, texto aplicado, editado ou
recusado — era a garantia de sempre contra sobrescrever decisão do
engenheiro. Só que às vezes o objetivo é justamente esse: pedir para a IA
tentar de novo um campo que já foi decidido, para comparar com o que está
lá antes de trocar.

Agora existe um interruptor em Laudo → IA, "Permitir que a IA reavalie
itens já aplicados" — **desligado por padrão**. Ligado, reimportar volta a
aceitar resposta nova por cima de Aplicado/Editado, mas ela entra como
**sugestão nova aguardando decisão**, ao lado do texto que já está no
laudo — nada no laudo muda sozinho, o texto atual continua valendo até
você comparar e aplicar a sugestão nova na tela de Revisão, do jeito que
sempre funcionou. Item **Recusado** nunca é reavaliado, ligado ou não o
interruptor — recusar é uma decisão do engenheiro em sentido contrário, e
essa continua intocável.

## 11/09/2026 11:01

**A tela de IA em Laudo ficou limpa: só o método por planilha.**

Com o preenchimento por planilha funcionando, a tela de Inteligência
Artificial (Laudo → IA) estava cheia de configurações da conexão direta com
um provedor de IA — chave, prompts por campo, base de normas — que deixaram
de ser o caminho usado no dia a dia. Agora a tela mostra só o que o método
por planilha precisa: exportar, copiar instruções, importar de volta, e os
dados de plaqueta.

As funções antigas não foram apagadas — ficaram **hibernadas** atrás de um
interruptor ("Funções clássicas da IA"), porque ainda não se sabe se o
método por planilha vai substituir o antigo de vez. Reative com um toque se
precisar voltar a gerar texto direto no app; nada que já estava configurado
(chave, prompts, normas) se perde enquanto isso.

## 11/09/2026 10:25

**Correção na biblioteca de medidas: concordância e citação de norma.**

Um defeito de português que afetava praticamente todo texto de mitigação e
solução gerado pelo app: o alvo da frase já vinha com artigo próprio ("a
correia", "o eixo"), e o modelo colocava a preposição antes dele sem
contrair — o texto saía "instalada **em a** correia" em vez de "instalada
**na** correia". Agora a preposição contrai corretamente com o artigo em
todos os 31 modelos da biblioteca.

Além disso, uma conferência das citações de norma contra o texto oficial da
NR-12 encontrou quatro itens errados, agora corrigidos:

- **Categoria do sistema de segurança** citava o item sobre queda de energia;
  o item correto é o que fala em categoria por apreciação de risco.
- **Sinalização de segurança** citava uma regra de precedência entre normas;
  o item que exige a sinalização em si é outro.
- **Capacitação dos trabalhadores** citava o item sobre autorização para
  manutenção; a exigência de capacitação está em outro trecho da norma.
- **Procedimento de trabalho** citava o item de bloqueio de energia (LOTO),
  que é assunto de outra medida; o item correto é o de procedimentos de
  trabalho e segurança.

Também: a proteção fixa passou a citar o item que exige remoção só com
ferramenta (faltava); a cerca de proteção deixou de citar um item específico
de transmissão de força que não se aplica a ela; o aterramento trocou a
citação de uma norma que rege instalações elétricas de edificações (e exclui
máquinas) pela norma correta de equipamento elétrico de máquinas.

A NR-10 saiu da lista de normas de apoio (o foco normativo do projeto é a
NR-12) e a ABNT NBR ISO 12100 — a norma-mãe de segurança de máquinas —
passou a constar como apoio na maior parte da biblioteca.

## 04/09/2026 18:09

**Novo: o app avisa quando existe versão nova publicada.** Uma faixa amarela
aparece na barra do topo, em qualquer tela: *"Versão nova disponível — DD/MM
HH:MM. Toque para atualizar."*

Por que faltava: o service worker busca a rede primeiro, então **recarregar** a
página sempre trouxe a versão publicada. Só que num app instalado na tela de
início do iPhone, reabrir pelo seletor de aplicativos **não é uma navegação** —
a página continua viva em memória, com o código de dias atrás, e nenhuma
requisição de navegação acontece. Foi assim que correções publicadas de manhã
continuaram invisíveis à tarde.

Como funciona:

- Um arquivo `versao.txt` de uma linha é publicado ao lado do app, com o mesmo
  carimbo do rodapé. Conferir custa alguns bytes — baixar o `index.html` só
  para ler a versão custaria **2,3 MB** por checagem, porque o carimbo mora
  depois da metade de um arquivo de 4 MB.
- A checagem roda **ao voltar para o app** (o momento exato do problema) e uma
  vez 15 segundos depois de abrir, no máximo uma a cada 10 minutos.
- **O app nunca recarrega sozinho.** Recarregar sem avisar, em campo, no meio
  de um formulário aberto, é o tipo de coisa que faz perder a confiança no
  app. É um toque — e o que estiver pendente é gravado antes.
- Sem rede, com resposta estranha, ou sem o arquivo publicado, o app fica
  calado em vez de inventar um aviso.

`estrutura.py` reprova se o `versao.txt` e o `APP_BUILD` discordarem — um aviso
de versão que não existe seria pior que nenhum aviso.

## 04/09/2026 16:13

**Correção encontrada ao responder uma pergunta:** *desfazer* uma previsão de
risco residual não chegava ao outro aparelho.

A previsão em si sempre viajou. O que não viajava era a remoção: ao voltar
todos os campos ao valor de hoje, o app **apagava a chave** do risco — e a
mesclagem da sincronização só copia as chaves que **existem** no arquivo que
chega. Chave apagada não aparece, e o outro aparelho ficava com a previsão
antiga para sempre, inclusive no PDF dele.

Agora a previsão desfeita é gravada como `null` em vez de apagada, e a remoção
viaja. Nada foi mexido no motor de sincronização — fazer a mesclagem apagar
chaves ausentes faria uma versão antiga do app, que não conhece um campo novo,
apagá-lo dos outros aparelhos.

Junto veio uma segunda correção do mesmo caso: a leitura do "valor de hoje" da
Exposição apagava a previsão temporariamente para ler e depois repunha — mas
repunha só quando havia algo, então uma previsão já desfeita não voltava e a
chave sumia. Agora o valor de hoje é lido por uma função própria, sem tocar no
objeto.

**Sobre a pergunta original — os dados ficam salvos.** A gravação segue o mesmo
caminho de qualquer edição do app: junta as alterações por 300 ms e grava; e
grava na hora quando o app perde o foco (troca de aplicativo, tela apagada, aba
fechada). Conferido no navegador, inclusive o pior caso — mexer e sair na
mesma hora.

## 04/09/2026 16:00

**Correção: não dava para editar a previsão de risco residual de itens que
caíam perto do fim da página.** A tarja verde aparecia e a tabela com as listas
ficava fora da área visível da folha, impossível de tocar.

Causa: o medidor que calcula a paginação não carregava as classes de modo do
documento. As regras de exibição dos modos são de descendente
(`.lp-modo-prev .lp-prev`) e o medidor não fica dentro do documento — então
tudo que só aparece **em modo de edição** era medido com altura **zero**. A
página fechava sem contar o quadro do risco residual, e quem caía na borda era
cortado.

Medido no navegador com 14 riscos: antes da correção, **3 quadros vazavam cerca
de 240 px** da página; depois, nenhum. O mesmo valia para o modo de seleção de
itens, corrigido junto.

## 04/09/2026 15:53

**Novo: filtros no "Copiar de outro".** Além do campo de texto, a folha agora
tem listas de **Projeto, Área, Equipamento, Tarefa e Risco**.

Numa área com centenas de linhas, achar "o mesmo risco na outra esteira" só
pelo texto exigia lembrar como aquele texto tinha sido escrito. Agora se desce
pela hierarquia que você já tem na cabeça.

Detalhes:

- **Cada campo mostra só os filtros que fazem sentido para o nível dele.** Uma
  lista de escopos é uma lista de equipamentos — filtrar por equipamento ali
  daria um item por filtro. É a mesma regra que o app já usa para decidir por
  onde agrupar. O **nome do risco** é a exceção proposital: é justamente o caso
  comum ("o mesmo risco que já escrevi em outra máquina").
- **As listas descem em cascata.** Escolhendo a área, o seletor de equipamento
  passa a mostrar só os daquela área.
- **Lista com uma opção só não vira seletor** — num projeto de um cliente só, o
  filtro de Projeto simplesmente não aparece.
- **O campo de texto continua filtrando por cima**, sem redesenhar a lista, para
  o cursor não se perder enquanto você digita.
- O contador ao lado do subtítulo mostra `2 de 4`, e um botão **Limpar filtros**
  aparece assim que houver algum ativo.

## 04/09/2026 10:59

**Ajuste:** saiu também a caixa de alerta *"A solução proposta não leva este
risco a um nível aceitável"*. A célula do HRN já mostra o número, o nível e a
cor da faixa — a leitura é de quem assina, e a caixa ainda ocupava altura de
linha na folha.

O quadro do risco residual fica agora com: a tarja verde (com o de-para do
HRN), a tabela prevista, a célula do PLr e a nota da ABNT NBR ISO 12100. Nada
além disso.

O critério de aceitabilidade continua existindo no código e coberto por teste —
apenas não é mais desenhado.

## 04/09/2026 07:09

**Ajuste:** saiu a frase "Risco aceitável / Ainda acima do aceitável" de dentro
da célula **Função de segurança (PLr)** do quadro previsto. A célula do HRN ao
lado já diz isso — com o número, o nível e a cor da faixa — e repetir em
palavras era dizer duas vezes a mesma coisa.

A célula volta a ser só do PLr, igual à do quadro de hoje: mesma etiqueta e as
mesmas respostas (`PL x`, `PL x → PL y`, `A classificar`, `Não aplicável`).

O aviso do caso ruim continua: quando a solução não leva o risco a um nível
aceitável, a linha abaixo da tabela diz isso **e diz o que fazer** — que é onde
esse alerta é útil.

## 03/09/2026 19:25

**Ajuste:** o conteúdo da célula **Função de segurança (PLr)** passou a ficar
centralizado — no quadro do risco atual e no do risco residual. A célula já
centralizava na vertical; faltava a horizontal. Feito no estilo da própria
célula, e não só no quadro previsto, para os dois ficarem iguais.

## 03/09/2026 19:21

**Risco residual: o botão mudou de lugar e o PLr passou a ser recalculado.**

O botão saiu da barra de cima e foi para a **barra flutuante da direita**,
junto de imprimir, zoom e "escolher o que entra no laudo" — os controles que
agem sobre a prévia, e não sobre o conteúdo. Fica destacado enquanto o modo
está ligado.

**PLr previsto.** Quando o risco tem função de segurança, a caixa da direita do
quadro previsto mostra a exigência recalculada: **PL e → PL b**.

O que é recalculado sozinho e o que não é — e o motivo é normativo:

- **Severidade (S)** sai do **Grau do Dano previsto**. É substituição direta no
  mesmo campo que o cálculo de hoje já lê, com a mesma tabela: nada é
  inventado, então recalcula sozinho.
- **Exposição (F)** e **Possibilidade de evitar (P)** ganharam **listas
  próprias** logo abaixo do quadro, no vocabulário da NBR 14153 (com F1/F2 e
  P1/P2 à vista). O app **não** converte a Frequência do HRN em Exposição do
  PLr: os dois falam vocabulários diferentes ("Horária/Constante" contra "Mais
  de 2x por turno/Contínua"), e criar essa correspondência de memória dentro de
  um laudo assinado com ART seria assumir uma decisão normativa que cabe ao
  engenheiro. Sem previsão nessas duas, o PLr previsto sai igual ao de hoje.

Mesma regra do HRN: voltar um campo ao valor de hoje **desfaz** a previsão
dele. E mexer só na Exposição já conta como avaliado — ela muda o PLr sem mudar
o HRN; nesse caso a tarja diz *"HRN inalterado · exigência de PLr revista"* em
vez de mostrar um "12 → 12" que pareceria defeito.

## 03/09/2026 19:02

**Novo: risco residual previsto no laudo.** Botão *"Risco residual"* na barra
do Laudo em A4, junto dos de Logotipo, Conclusão e Assinatura.

Ligado, cada risco que tenha **Solução escrita** ganha uma segunda tabela de
HRN logo abaixo da atual, com tarja verde e o título
**"Risco residual previsto — após implantar a solução"**. Os quatro campos (PO,
FE, GPD, NP) viram listas suspensas, e o HRN é recalculado no toque.

É o que a ABNT NBR ISO 12100 pede: a reavaliação **depois** da medida de
proteção. Até aqui o laudo mostrava só o quadro de hoje, e a redução prometida
pela Solução ficava na cabeça de quem lê.

Como funciona:

- **A tarja mostra a queda, não só o número final** — `12 SIGNIFICATIVO → 4
  MUITO BAIXO`. É isso que mostra o ganho da medida a quem aprova o
  investimento.
- **No PDF entra só o que você de fato avaliou.** Campo deixado no valor de
  hoje não conta; e voltar um campo ao valor de hoje **desfaz** a previsão dele.
  Risco não avaliado simplesmente não ganha a segunda tabela.
- **Só onde há Solução.** Previsão de uma medida que não foi proposta seria
  linha vazia ocupando página A4.
- **Avisa quando a solução não basta:** se o residual ficar acima de "baixo ou
  desprezível" (o que as próprias faixas I a V exigem), aparece o alerta de que
  a medida proposta não leva o risco a um nível aceitável.
- **Nada é preenchido automaticamente.** Em vez disso, uma dica na tela diz
  quais campos cada tipo de medida costuma reduzir (proteção fixa →
  Frequência; intertravamento e parada de emergência → Probabilidade; redução
  de energia → Grau do Dano). Num laudo com ART, o palpite automático seria
  responsabilidade de quem assina.
- **Uma nota fecha o quadro:** *"Estimativa de reavaliação conforme ABNT NBR
  ISO 12100. A reavaliação definitiva deve ser feita após a implantação e a
  verificação da medida."* — para o laudo nunca ser lido como se a medida já
  existisse.

Detalhes de uso: entrar no modo de edição sobe o zoom para 100% (a 50% as
listas ficam pequenas demais para o dedo), e imprimir sai do modo sozinho, para
o PDF nunca levar as listas suspensas nem os riscos ainda não avaliados.

## 03/09/2026 18:35

**A fila que não zerava por construção.** Uma das causas de a sincronização
nunca chegar a zero era estrutural, e esta versão a corrige.

Existe uma trava certa no envio: se o arquivo que está na nuvem é **muito
maior** que o texto que o aparelho mandaria, aquele arquivo está no formato
antigo — texto e fotos gravados **juntos**, no mesmo arquivo. Regravá-lo com o
texto de hoje apagaria as fotos embutidas nele. A trava impede isso, e está
certa.

O defeito estava em **quem conta**: o contador da fila não conhecia essa trava.
Contava o item como *"falta enviar"*, o envio o descartava em silêncio, e isso
se repetia para sempre. **Item contado e nunca enviado é uma fila que não zera
por construção** — nenhuma quantidade de "Sincronizar agora" resolve.

Duas correções:

1. **A trava passou a ser lida por quem conta.** Quem conta e quem envia agora
   leem a mesma função. O item sai da fila de envio e aparece na linha de
   *itens segurados*, **com o motivo escrito** e o caminho de resolver. O
   número volta a poder chegar a zero. (O painel também deixou de exibir um
   motivo fixo para todos: com três motivos possíveis — duplicata, foto
   perdida, arquivo antigo — o texto fixo mentia justamente na linha que
   explica por que a fila não anda.)
2. **Botão "Destravar itens de formato antigo"**, no Diagnóstico da
   sincronização. Ele resolve de vez: **sobe o pacote de fotos primeiro** e só
   então regrava o texto. Se o envio das fotos falhar, o texto não é tocado —
   nunca existe um instante em que a única cópia da foto já foi apagada e a
   nova ainda não chegou. E só regrava quando a conta prova que este aparelho
   tem o conteúdo inteiro daquele arquivo (texto daqui + pacote daqui dão conta
   do tamanho de lá). O que não passa na conta continua parado, e o resultado
   diz quantos foram e por quê.

Os **ENSAIOS 35, 36 e 37** provam o ciclo inteiro contra uma nuvem de mentira,
com prova de dentes: sem a trava na conta, o item volta a ser contado e a fila
não zera por mais que se sincronize; com a conta fechando, o reparo resolve e a
sincronização para; com a conta **não** fechando, nada é regravado; e com a
rede recusando o envio das fotos, o texto continua intocado.

## 03/09/2026 16:36

**Projeto arquivado passa a ser SÓ LEITURA.** Enquanto estiver arquivado, não
dá para criar, editar, mover, duplicar nem apagar nada dentro dele.

O buraco que isso fecha: um projeto que **parou de sincronizar** mas
**continua sendo editado** acumula trabalho que nunca chega à nuvem — e
ninguém veria, porque a tela mostra tudo salvo e a única cópia fica naquele
aparelho. Se arquivar tira da sincronização, arquivar precisa congelar.

A garantia é estrutural, em três camadas:

1. **Um gargalo.** Quase toda edição age sobre o projeto *atual*
   (`STATE.ui.projetoSId`). Garantindo que esse ponteiro nunca aponte para um
   arquivado, dezenas de telas ficam impossibilitadas de tocá-lo. Arquivar com
   o projeto aberto tira a tela de dentro dele; a abertura do app confere de
   novo (um backup restaurado pode trazer o ponteiro apontando para lá).
2. **Bloqueios nomeados** nas poucas entradas que endereçam por id: mover e
   duplicar área *para* outro projeto, anexar foto solta, importar textos de
   laudo, importar dados de plaqueta, dados do projeto e copiar risco na tela
   de Laudo, excluir projeto. As varreduras em massa (reescrever frases dos
   riscos, juntar duplicatas) passaram a olhar só os projetos ativos.
3. **Um delator.** Ao arquivar, o app guarda quantos itens o projeto tinha e
   qual o carimbo de tempo mais recente. Se algum caminho ainda não previsto
   alterar o projeto, a conta deixa de bater e a lista de projetos mostra o
   aviso com o botão *Reativar e sincronizar*. Bloqueio é promessa; carimbo é
   prova.

Um teste novo **enumera** todos os métodos do app que gravam e reprova se
algum deles não estiver coberto pelo gargalo, por um bloqueio, ou isento com o
motivo escrito — para que um método escrito daqui a seis meses não abra o
buraco de novo em silêncio.

**Liberar as fotos deixou de exigir a fila zerada.** A versão anterior só
mostrava o botão quando não havia nada esperando para subir — e num aparelho
onde a fila não zera isso tornava o recurso inalcançável justamente onde ele é
necessário. A segurança nunca dependeu disso: a conferência é **por item**, e
item pendente nunca é confirmado, logo nunca é tocado. A pergunta agora diz,
com o número, quantos itens não serão tocados.

Os **ENSAIOS 33 e 34** provam o lado da sincronização com dois aparelhos: um
projeto arquivado não troca um byte (nem sobe, nem desce), o outro aparelho
continua trabalhando nele normalmente, e ao reativar tudo o que aconteceu no
período chega — inclusive itens criados lá. E arquivar com item pendente não
apaga nada da nuvem nem perde a edição: ela volta para a fila ao reativar.

## 03/09/2026 10:04

**Novo: liberar as fotos de um projeto arquivado, para ganhar espaço.** No
bloco *Arquivados*, no cartão do projeto: *"Liberar as fotos (ganhar espaço)"*.

Esta é a única operação do app que apaga foto de campo de propósito, e tudo
nela existe para uma regra: **a foto só sai do aparelho depois que uma leitura
da nuvem feita naquele momento confirmou que o pacote daquele item está lá e
tem exatamente o mesmo tamanho em bytes do que existe aqui.** Não é "existe um
arquivo com esse nome" — é o conteúdo conferido.

O que a operação garante:

- **Falhou a leitura da nuvem em qualquer ponto, nada é apagado.** Uma pasta
  que não respondeu (429, sessão expirada — rotina no iPhone) apareceria como
  "a nuvem não tem este arquivo". Na dúvida, a operação inteira para.
- **O item que a nuvem não confirmar fica exatamente como está.**
- **O texto do projeto continua inteiro** — áreas, equipamentos, tarefas,
  riscos, medidas e textos de laudo.
- **A foto volta com um toque.** Cada item fica com o mesmo selo de download de
  um item recém-chegado de outro aparelho, mostrando o tamanho exato.
- **Não entra na fila que baixa sozinha no Wi-Fi** — senão o espaço voltaria a
  ser ocupado na mesma noite, sem ninguém pedir.
- **Uma foto que o rascunho em andamento ainda use não é apagada.**

Dois avisos que o app dá porque ninguém adivinharia sozinho:

- Os **pontos de restauração** deste aparelho também soltam essas fotos (o
  texto deles continua completo). Sem isso, nenhum byte seria liberado — o
  ponto guarda referências e segura toda foto que aponta.
- **Reativando o projeto, as fotos voltam** sozinhas no Wi-Fi. Para manter o
  espaço livre, o projeto fica arquivado — o texto está todo aqui.

O botão só aparece quando não há nada do projeto esperando para subir: o que
não está na nuvem não pode sair do aparelho.

O ENSAIO 32 do `banco.js` roda o ciclo completo contra uma nuvem de mentira —
liberar, o que não confere ficar, abortar com pasta falhando, a foto voltar ao
toque, e reativar + sincronizar **sem** apagar o pacote da nuvem — com prova de
dentes em cada trava.

## 03/09/2026 08:45

**Novo: arquivar um projeto neste aparelho.** No menu (⋮) de cada projeto,
*"Arquivar neste aparelho"*. O projeto sai da lista e **sai da sincronização** —
deixa de ser comparado item a item a cada ciclo, e a pasta dele na nuvem deixa
de ser aberta. É essa listagem que gasta requisição e provoca os erros de
"sessão expirada" no iPhone.

**Arquivar não apaga nada.** Nem uma palavra, nem uma foto, nem um arquivo da
nuvem. O projeto continua inteiro no aparelho, com todas as áreas,
equipamentos, tarefas, riscos e fotos — por isso *Reativar* é imediato e
funciona sem internet: não existe "montar de volta", porque nada foi
desmontado.

**É por aparelho.** Quem arquiva é quem já terminou o trabalho naquele celular;
os outros aparelhos não são afetados. A lista de arquivados fica numa chave
própria do banco, fora do backup, da sincronização e dos pontos de restauração
(mesmo desenho da assinatura do responsável).

Duas proteções que vêm junto:

- **Arquivar nunca vira apagar.** Sair da lista de sincronização é exatamente o
  sinal que o app lê como "o usuário apagou isto". Sem tratamento, o primeiro
  *Sincronizar agora* depois de arquivar ofereceria apagar da nuvem os milhares
  de arquivos do projeto de uma vez. O ENSAIO 31 prova o caso pelo pior
  caminho: sincronização manual, usuário respondendo *sim* a tudo — e nada sai
  da nuvem.
- **Aviso quando há trabalho de campo parado.** Se ainda houver item que não
  subiu, a pergunta de arquivar mostra o número e recomenda sincronizar antes.

O botão *"Quanto cada projeto ocupa de fotos"* (versão anterior) continua sendo
o lugar de decidir **o que** vale arquivar.

## 02/09/2026 19:31

**Novo: quanto cada projeto ocupa de fotos neste aparelho.** Em Configurações →
Backup, o botão *"Quanto cada projeto ocupa de fotos"*.

É o primeiro passo da ideia de arquivar projetos encerrados: sem saber onde
está o peso, escolher o que sai do aparelho é chute. **Só leitura — não apaga,
não move e não altera nada.**

A lista mostra, por projeto, **quantas fotos e quanto espaço** ocupam, ordenada
do maior para o menor — o que mais libera primeiro. Cada linha traz também a
contagem de áreas, equipamentos e riscos, e avisa quando há referência de foto
sem o arquivo no aparelho.

No rodapé: o total a liberar somando tudo, quantas fotos estão guardadas, e o
peso das **fotos soltas** — que também ocupam espaço, mas se recuperam pela
galeria de fotos soltas, não por arquivamento.

**Uma ressalva que o app faz sozinho.** A mesma foto é guardada uma única vez
(o app a identifica pelo conteúdo). Se a mesma imagem aparecesse em dois
projetos, tirar um deles não liberaria o espaço dela. Na prática isso não
acontece — cada levantamento fotografa máquinas diferentes —, então a tela
mostra **uma coluna só**. Mas a conta é feita de qualquer forma: se um dia
houver uma foto repetida entre projetos, a tela abre uma segunda coluna e
explica a diferença, em vez de prometer um espaço que não viria.

**A medição lê em blocos pequenos** e solta cada um depois de somar. Ler as
milhares de fotos de uma vez seriam mais de 1 GB na memória — exatamente o pico
que a carga sob demanda veio eliminar. Um diagnóstico que derruba o app seria
pior que nenhum: conferido que medir não deixa nenhuma foto carregada.

## 02/09/2026 18:24

**Novo: sua assinatura no laudo.** Na aba Imprimir, ao lado de Logotipo, Rodapé,
Figura e Conclusão, entrou o botão **Assinatura**.

Você envia a imagem uma vez e ela sai na última página, **pousada sobre a linha
do seu nome**. O lado do cliente continua em branco, para assinar à mão. As duas
linhas ficam no mesmo nível da folha — o espaço da assinatura existe nos dois
lados, mesmo vazio, justamente para isso.

**Ela fica só neste aparelho.** Foi a sua escolha, e o app a cumpre pela
estrutura, não por uma lista de exceções: a assinatura é guardada numa gaveta
própria do aparelho, que o resto do app não enxerga. O backup lê o estado do
app; a sincronização lê o estado do app; os pontos de restauração copiam o
estado do app. Nenhum dos três alcança essa gaveta.

Na prática: **a assinatura não vai no backup, não sobe para a nuvem, não aparece
em outro aparelho seu e não entra em ponto de restauração.** Trocando de celular
ou reinstalando o app, é preciso enviá-la de novo — o modal avisa isso na hora
de enviar.

**Envie em PNG com fundo transparente.** Uma assinatura em JPEG vem com fundo
branco e tapa a linha. A prévia mostra o quadriculado onde a imagem é
transparente, como já faz com o logotipo.

Tem "Remover" quando quiser voltar à linha em branco.

## 02/09/2026 18:09

**Os botões de aplicar texto, na revisão do laudo, estavam confusos.** Corrigido.

**O que acontecia.** Havia dois botões com nome quase igual — *Aplicar sugestão*
e *Aplicar este texto* — para ações diferentes. E o segundo **só nascia depois
que você editava**: sem edição, o quadro verde mostra a própria sugestão, então
o app entendia que não havia nada distinto a aplicar e escondia o botão. Ao
salvar uma edição, ele aparecia do lado do outro — dando exatamente a impressão
de que o botão tinha trocado de função.

Pior: depois de editar, o botão **em destaque** continuava sendo *Aplicar
sugestão*. Ou seja, o botão mais visível jogava fora o texto que você acabara de
escrever. E *Aplicar este texto* ainda mudava de cor conforme houvesse ou não
sugestão — o mesmo botão com dois pesos diferentes.

**Como ficou.** Um botão em destaque só, com nome e função fixos:

- **Aplicar este texto** aplica sempre o que está no quadro verde — seja a
  sugestão da IA, o seu texto de campo ou o que você editou. Nunca muda de nome
  nem de função.
- As alternativas viraram botões secundários, nomeados pela **origem** do texto:
  *Usar a sugestão da IA*, *Voltar ao texto de campo*, *Editar*, *Copiar de
  outro*. Cada um diz de onde o texto vem.
- Cada alternativa só aparece quando de fato mudaria o quadro verde. Se o quadro
  já mostra a sugestão, não há botão para "usar a sugestão".

O antigo *Usar meu texto* virou **Voltar ao texto de campo** — o nome anterior
era ambíguo justamente depois de você editar à mão, porque "meu texto" soava
como o que você tinha acabado de escrever, mas o botão descartava essa edição.

## 02/09/2026 17:59

**Correção: o inventário de máquinas saía aberto do lado direito**, sem a linha
que fecha a coluna Tensão.

As doze colunas somavam **1017px** — exatamente a área útil da página deitada
(297mm menos as duas margens de 14mm). Não sobrava nada para a borda: com as
bordas coladas, a linha externa ocupa cerca de 1px além da largura declarada, e
esse 1px caía fora do recorte da página. A tabela ficava sem a lateral direita.

Agora **a última coluna é calculada**, não escrita: as onze primeiras somam 947
e a décima segunda fecha a conta com a largura da página, descontando os 2px
das bordas. Total 1015, com folga.

Feito assim de propósito: uma lista de doze números que **precisa** somar a
largura da página quebra em silêncio — basta alguém ajustar uma coluna, ou a
margem da página mudar. Foi exatamente como este defeito nasceu. A medida usada
é a mesma que o paginador já usa para montar as páginas deitadas, então as duas
não têm como divergir.

## 02/09/2026 17:35

**Correção: o laudo perdia o logotipo a cada abertura do app.**

Defeito que **eu introduzi hoje de manhã**, na versão das 08:56 (a que parou de
carregar as fotos ao abrir).

**O que aconteceu.** Aquela mudança fez as fotos ficarem guardadas e serem
buscadas só por quem precisa delas — e resolveu o travamento. Só que o app não
guarda apenas foto de campo: o **logotipo do laudo** e a **figura do processo**
moram no mesmo lugar, e passaram pela mesma conversão. Na hora de montar o
laudo, o app pergunta se o logotipo é uma imagem carregada; com a referência no
lugar, a resposta virava "não tem logotipo" e o documento saía com a marca em
texto. A cada abertura, até alguém reenviar o arquivo.

**Nada foi perdido em momento nenhum** — o logotipo continuou guardado no
aparelho o tempo todo; o laudo é que não o encontrava.

**A regra que isto fixa:** o que é do **app** carrega na abertura; o que é de
**campo** carrega sob demanda. São duas ou três imagens pequenas, presentes em
toda página de todo laudo — carregá-las não custa nada perto das milhares de
fotos de campo, que eram o problema real. As fotos de campo continuam exatamente
como estavam desde as 08:56.

A carga vai **por estrutura, não por lista de campos**: tudo o que não é dado de
projeto entra. Uma lista escrita à mão envelheceria na primeira imagem nova que
fosse guardada na configuração, e o defeito voltaria calado — que foi
exatamente como este apareceu.

## 02/09/2026 16:38

**Os equipamentos presos que a nuvem nem tem agora sobem.**

O diagnóstico do aparelho mostrou a fila de envio zerada — a correção das 07:42
funcionou — mas **14 itens segurados** pela trava da foto perdida.

**A trava existe para proteger a cópia da nuvem:** se a foto se perdeu aqui e o
arquivo de lá ainda a tem embutida, subir o texto daqui regravaria aquele
arquivo sem a foto e apagaria a última cópia que existe. Isso está certo e não
mudou.

**O que faltava era a outra metade da pergunta: existe cópia lá?**

Cruzando os 14 itens com a listagem da nuvem, **9 deles nunca chegaram a
subir** — a pasta estava criada e o arquivo, nunca enviado. Esteira CNV-001,
Distribuidor de produto, Tanque calda TNK-016, Classificadora SZ-5254 e
Magazine papelão estão todos assim. A trava protegia uma cópia que **não
existe** e, em troca, mantinha o trabalho de campo preso ao aparelho sem prazo
para acabar. Era por isso que o Magazine papelão aparecia com foto na tela e
continuava segurado.

Agora a trava só segura quando há o que proteger. Os outros 5 — que têm arquivo
de verdade na nuvem, como o Ventilador 2107 — continuam segurados, e para esses
o caminho continua sendo "Recuperar fotos da nuvem".

**Na dúvida, segura.** Sem o índice da nuvem em mãos, ou numa área cuja
listagem falhou, o app responde "não sei" e mantém a trava. Só libera quando a
área foi lida inteira e nem o texto nem o pacote de fotos estão lá.

**E a segunda linha de defesa continua de pé:** mesmo que o índice esteja velho
e essa checagem erre, o envio recusa gravar por cima de um arquivo da nuvem que
seja bem maior que o daqui — que é justamente a assinatura de "tem foto
embutida que este aparelho não tem mais".

## 02/09/2026 16:06

**A régua do HRN passou de 4 para 8 faixas, e o número agora aparece no quadro
de cada risco.**

**O cálculo não mudou.** HRN continua sendo PO × FE × GPD × NP, com os mesmos
valores das quatro tabelas da metodologia. O que mudou é só a leitura do
resultado. E como o nível nunca foi guardado — o app sempre o calcula a partir
do número —, **todo risco já lançado se reclassifica sozinho**, sem refazer
conta nem migrar nada.

A régua nova:

| Faixa HRN | Classificação |
|---|---|
| 0 – 1 | Desprezível |
| 1 – 5 | Muito baixo |
| 5 – 10 | Baixo |
| 10 – 50 | Significativo |
| 50 – 100 | Alto |
| 100 – 500 | Muito alto |
| 500 – 1.000 | Extremo |
| acima de 1.000 | Inaceitável |

O piso de cada faixa é inclusivo: um HRN de exatamente 5 é Baixo, 50 é Alto,
1.000 é Inaceitável. As faixas compartilham os extremos na escrita, e essa é a
única leitura que não deixa um número em duas faixas ao mesmo tempo.

**O número no quadro do risco.** Onde antes aparecia só a palavra, agora vem o
número em destaque com a classificação embaixo, no fundo colorido da faixa —
"Significativo" cobre de 10 a 50, e 11 e 49 pedem urgências diferentes.

**O que muda no laudo.** As duas tabelas da introdução — "Ações em Função do
Risco" (agora I a VIII, com os prazos que você definiu) e "HRN — Classificação
do risco" — passaram a ser **montadas a partir da mesma régua** que classifica
os riscos. Não são mais escritas à mão, então não há como a tabela impressa
discordar do que foi calculado.

**O que muda no Excel.** A fórmula que classifica cada linha também sai da
mesma régua. Ela estava **copiada à mão em três lugares** do app; agora é uma
só. Um teste compara, faixa por faixa, o que a planilha diz com o que o laudo
diz — eram duas réguas independentes até aqui.

**Atenção ao mandar para a Corteva:** a planilha passa a escrever quatro
palavras novas — *Muito baixo, Significativo, Muito alto, Extremo*. Se o modelo
`.xlsm` do cliente tiver formatação condicional presa aos quatro nomes antigos,
essas linhas sairão sem a cor dele. Vale conferir uma vez com o cliente.

## 02/09/2026 12:03

**A conclusão do laudo agora é sua.** Na aba Imprimir, ao lado de Logotipo,
Rodapé e Figura, entrou o botão **Conclusão**.

Até aqui a conclusão era texto fixo no código: os mesmos três parágrafos em
todo laudo, de qualquer área, de qualquer cliente — justamente a parte do
documento em que o engenheiro precisa dizer algo daquela área.

**Como funciona.** O botão abre uma caixa **já preenchida com o texto padrão**
— quem só quer ajustar uma frase não precisa reescrever o resto, e quem nunca
abrir continua com o laudo de sempre. A caixa tem formatação: negrito, itálico,
sublinhado, lista com marcadores, lista numerada e um botão para tirar a
formatação. Um botão "Voltar ao texto padrão" desfaz tudo quando precisar.

**Cada área guarda a sua.** O texto fica no cadastro da área, então a Debulha
tem a conclusão da Debulha e os Silos a dos Silos. Como qualquer outro dado do
levantamento, ele **viaja no backup e na sincronização** — escreveu no
computador, aparece no celular. O botão mostra um ponto (**Conclusão ·**)
quando aquela área já tem texto próprio.

**Duas garantias que valem saber:**

- **Apagar tudo devolve o padrão**, não deixa o laudo sem conclusão. Um
  documento assinado não sai sem esse capítulo por um apagão distraído.
- **Colagem de fora é limpa.** Texto colado do Word ou de um site chega cheio
  de marcação invisível. O app guarda só a formatação que ele mesmo oferece e
  descarta o resto — sem perder nenhuma frase. O que não é texto (código de
  página, imagem, link) é removido inteiro.

**Sobre a verificação.** Além dos 1.031 testes, esta entrega foi aberta num
navegador de verdade — e foi lá que apareceram **três defeitos que os scripts
não pegavam**: o filtro de colagem deixava o conteúdo de um `<script>` virar
texto do laudo; ele só limpava o primeiro nível (uma etiqueta dentro de outra
escapava); e o botão Salvar quebrava por chamar uma função pelo nome errado —
o texto se perderia na hora de salvar. Os três estão corrigidos e cada um
ganhou um teste que reprova se voltar.

## 02/09/2026 10:35

**O app fechava ao exportar as fotos soltas, e voltava sempre ao lote 1.** Eram
dois defeitos, e o segundo era consequência do primeiro.

**1. Pico de memória.** O lote lia as 30 fotos de uma vez (~17 MB de texto),
convertia todas para bytes com os textos ainda vivos (+12,5 MB), juntava o zip
numa cópia única (+12,5 MB) e só então criava o arquivo (+12,5 MB). São ~55 MB
alocados de um sopro, num aparelho que o iOS já estava apertando — a aba morria
no meio. Agora:

- as fotos são lidas em **blocos de 3**, e cada texto é solto assim que vira
  bytes;
- o zip vai para o arquivo **em pedaços**, sem a cópia única — era a última
  alocação grande antes de o app fechar;
- **no celular o lote é de 10 fotos**, não 30. O teto não é o tamanho do
  arquivo, é a memória viva durante a montagem.

**2. Sempre o lote 1.** A contagem do próximo lote era uma variável solta na
memória. Quando o app fechava, ela voltava a zero — e como o app fechava
**justamente durante a exportação**, toda tentativa recomeçava do lote 1 e os
lotes 2 em diante nunca sairiam, nem num aparelho que aguentasse. Agora a
contagem é gravada, e **avança antes de montar o arquivo**: se o app fechar no
meio, o próximo toque continua do lote seguinte. Repetir um lote custa um
arquivo a mais; recomeçar sempre custava os outros 23.

Com o lote de 10 no celular, as 707 fotos saem em 71 arquivos menores — mais
toques, mas cada um cabe na memória e a contagem não se perde.

## 02/09/2026 08:56

**O app não carrega mais as fotos ao abrir.** É a correção da causa raiz do
travamento e do fechamento por memória no iPhone.

**O que estava acontecendo.** Toda vez que o app abria, ele lia **todas** as
fotos do aparelho para a memória — 1,27 GB no seu telefone. Isso acontecia
antes de você tocar em qualquer coisa, e é por isso que o iOS derrubava o app
sem aviso, às vezes antes mesmo de a primeira máquina aparecer. Nenhuma das
correções de sincronização mexia nisso.

**O que muda.** As fotos ficam guardadas e são buscadas quando alguém precisa
delas de verdade:

- **a tela** busca só as fotos que ela mostra — uma tela tem dezenas, o
  aparelho tem milhares;
- **a exportação e o laudo** carregam só a área que estão gerando, e devolvem
  a memória quando terminam;
- **o envio** carrega as fotos de um item por vez, e solta ao terminar aquele
  item;
- **o backup** carrega tudo, escreve o arquivo completo e libera em seguida.

Na prática: o app abre praticamente sem gastar memória, e o pico deixa de
existir.

**As três proteções que seguram isso** (nenhuma delas é opcional):

1. **Nada sai do aparelho sem a foto de verdade.** Se por qualquer caminho uma
   foto não tiver sido carregada, o envio, o backup e a exportação **param com
   um aviso** em vez de gravar um atalho no lugar da imagem. Erro na cara é
   melhor que arquivo corrompido em silêncio.
2. **"Esse espaço já tem foto?" continua sabendo a resposta.** Toda recuperação
   (galeria de fotos soltas, devolver de backup, devolver de ponto de
   restauração) só preenche espaço vazio. Essa pergunta foi ajustada para
   enxergar a foto guardada — sem isso, a primeira recuperação teria passado
   por cima das fotos boas do aparelho inteiro.
3. **A marca de dano continua significando o que sempre significou.** Ela é
   decidida contra o índice do banco, não contra o que está na memória — senão
   todo item nasceria marcado como danificado na abertura e o aparelho pararia
   de sincronizar, calado.

**Como isto foi verificado.** O próprio código pedia, desde a perda de fotos de
27/08, um ensaio de **ciclo completo** — gravar, fechar, reabrir, gravar de
novo — sobre um banco com centenas de fotos, porque foi a falta dele que deixou
aquela perda passar nos scripts de validação. Esse ensaio foi escrito **antes**
desta mudança e passou no código antigo (provando que a bancada era válida)
antes de passar no novo. Além dele: 1.003 testes, os ensaios de sincronização,
e o app aberto num navegador de verdade — gravando, fechando, reabrindo,
mostrando a foto na tela, gerando backup e simulando o envio.

**Nada muda para você no uso.** As fotos aparecem como sempre; a diferença é
que agora elas chegam quando a tela precisa delas, em vez de todas de uma vez
na abertura.

## 02/09/2026 07:42

**A fila de envio que nunca zerava — a causa completa.**

O envio tem **duas** travas deliberadas, e as duas estão certas:

- **duplicado** — o mesmo item existe em dois lugares da árvore. Subir uma
  cópia faz a outra ser apagada na nuvem, mesmo quando é a que tem a foto boa.
  Foi assim que as fotos do Abacus 02 sumiram em 26/08.
- **foto perdida** — a foto sumiu daqui, mas o arquivo da nuvem ainda tem a
  foto dentro dele: é a última cópia que existe. Subir o texto daqui regravaria
  aquele arquivo sem a foto.

**O defeito nunca foi a trava. Foi ela morar só dentro do envio.** A conta de
"para enviar" não conhecia nenhuma das duas: somava os itens, o envio os pulava
calado, e o número na tela nunca chegava a zero. No aparelho isso apareceu como
**"6 Equipamentos para enviar — 0/6 · 0.0 de 2.0 MB"**, parado no zero enquanto
os riscos avançavam. E o diagnóstico dizia "nunca subiu", que é verdade e
engana: soa como "está na fila", quando é "está parado de propósito".

**O que muda:**

- As duas travas passam a morar numa função só, que o envio, a conta e o
  diagnóstico consultam. Trava nova tem que nascer ali.
- Itens segurados saem da conta de "para enviar" e da barra de progresso — é o
  que deixa o número chegar a zero.
- Ganham linha na tela e seção própria no diagnóstico, com o motivo de cada um.
- A tela **não** diz "Tudo sincronizado" havendo item segurado.
- Um teste reprova qualquer trava que volte a nascer dentro do envio — foi
  assim que este defeito ficou escondido.

**Também corrigido:** o diagnóstico dizia "faltam as fotos (esperando Wi-Fi)".
Rótulo velho — as fotos sobem em qualquer conexão desde a correção do Wi-Fi que
o iPhone nunca confirmava. Mandava procurar um Wi-Fi que não era o problema.

**Para destravar os seus:** traga a foto de volta (Recuperar fotos da nuvem, ou
a galeria de fotos soltas). A marca sai sozinha e o item sobe no ciclo seguinte.

---

**A data da pasta no zip de fotos soltas.** As pastas se chamavam
`2026-09-02`, e qualquer um lê isso como o dia em que a foto foi tirada — que é
justamente o que essa data **não** é. A hora do disparo não existe mais no
aparelho: a foto passa por um redimensionamento antes de ser guardada, e isso
apaga o dado que a câmera grava. Não há como recuperá-la.

As pastas passam a se chamar **`sem_dono_desde_2026-09-02`**, que diz o que a
data é. Foto sem carimbo nenhum vai para `data-desconhecida`. E os lotes saem
do mais recente para o mais antigo — por isso o lote 1 traz sempre datas de
agora; o lote 24 traz as mais antigas.

## 02/09/2026 07:05

**A fila de envio que nunca zerava.** Achado no diagnóstico do aparelho: "6
Equipamentos para enviar — 0/6 · 0.0 de 2.0 MB", parado no zero enquanto os
riscos avançavam. Os 6 nunca saíam.

**O que estava acontecendo.** O envio tem uma proteção deliberada: quando a
foto de um item se perdeu **neste** aparelho e a cópia da nuvem é a última que
existe, o texto daqui **não sobe** — subir regravaria o arquivo lá sem a foto e
apagaria essa última cópia. A proteção está certa e continua igual.

O erro era ninguém contar essa história. A conta de "para enviar" não conhecia
a proteção: somava esses itens normalmente. O envio conhecia e os pulava em
silêncio. Resultado: o número na tela incluía itens que nunca iam subir. A
sincronização rodava, mandava tudo que podia, terminava — e o contador voltava
com o mesmo número. E o diagnóstico dizia "nunca subiu", que é verdade e
engana: soa como "está na fila, já vai", quando na verdade é "está parado de
propósito e não sai daí até a foto voltar".

**O que muda.**

- Esses itens saem da conta de "para enviar" e da barra de progresso — é o que
  permite o número finalmente chegar a zero.
- Ganham **linha própria na tela**, dizendo o motivo e o que fazer: "N itens
  segurados: a foto se perdeu aqui e a cópia da nuvem é a última que existe".
- Ganham **seção própria no diagnóstico**, com a lista item por item.
- A tela **não** diz "Tudo sincronizado" enquanto houver item segurado —
  trocar um número que não zera por uma frase que mente seria pior.

**O que fazer com eles.** Traga a foto de volta (Recuperar fotos da nuvem, ou a
galeria de fotos soltas). A marca sai sozinha assim que a foto voltar, e o item
sobe no ciclo seguinte, sem você fazer mais nada.

## 01/09/2026 23:00

**Correção de um furo aberto na versão 21:51.** Se você instalou a 21:51,
atualize.

**O que aconteceu.** A 21:51 passou a conferir a nuvem por área: a marca de
"esta pasta não pôde ser lida" guarda quais pastas falharam, e só os itens
delas ficam de fora. Isso está certo para a falha de uma pasta, que é o caso
comum.

Só que existe uma falha que **não tem pasta**: quando a credencial do OneDrive
expira no meio da varredura. Aí a leitura devolve "vazio" para todas as pastas
daquele nível de uma vez, e não há um caminho para culpar. Com a lista de
pastas culpadas vazia, cada área parecia ter sido lida inteira — quando na
verdade não foi lido nada dali para baixo. O app então concluía "isto não está
na nuvem" para itens que estão perfeitamente salvos, apagava o registro de
"já enviei isto" e agendava reenvio.

**O sintoma:** o aparelho aparecia enviando itens que ele tinha **recebido** de
outro aparelho e que ninguém tinha tocado ali.

Havia uma proteção antiga para isso, mas ela só cobre o caso em que a
credencial falha logo na primeira chamada e **nada** é lido. Falhando no meio,
o que já foi lido segura a conta acima de zero e o furo passava.

**Correção:** falha sem pasta conhecida derruba a confiança na varredura
inteira — volta ao tudo-ou-nada naquela rodada. A conferência por área
continua valendo quando se sabe exatamente qual pasta falhou, que é o caso do
429 do OneDrive e o motivo da mudança de 21:51.

## 01/09/2026 21:51

**Sincronização passa a ser conferida por área.** É a correção da mensagem
"não foi possível sincronizar" que aparecia a cada tentativa.

**O que estava acontecendo.** Antes de enviar qualquer coisa, o app confere o
que já existe na nuvem, pasta por pasta. Num aparelho com milhares de
arquivos, o OneDrive recusa parte dos pedidos quando eles chegam rápido
demais — é normal e passageiro. O problema é o que o app fazia em seguida:
bastava **uma** pasta falhar para ele desistir da conferência **inteira**, e
não apenas daquela pasta. A regra existia por um bom motivo (nunca concluir
"isto não está na nuvem" a partir de uma leitura furada, porque isso agenda
reenvio do que já estava salvo), mas o preço era alto demais: com 39 áreas,
uma pasta furada bloqueava as outras 38 que tinham sido lidas perfeitamente.
Na prática a conferência quase nunca terminava e a fila de envio nunca
esvaziava.

**O que muda.** A decisão agora é **por área**. Área lida inteira é conferida
normalmente; área que teve falha fica de fora e é tentada na varredura
seguinte. A garantia continua idêntica onde importa: nenhuma assinatura é
apagada com base numa leitura incompleta daquela área. O que era uma tarefa
que precisava dar certo de uma vez virou 39 tarefas pequenas, que vão sendo
concluídas.

**Nada muda no que você digitou ou fotografou.** A conferência só olha o que
já está na nuvem e ajusta o controle interno de "isto já subiu". Não altera
texto, foto, nem apaga item nenhum.

---

**Fotos soltas: agora agrupadas por data dentro do `.zip`.**

Depois de abrir o primeiro arquivo, ficou claro que centenas de fotos numa
lista única não ajudam a procurar nada. Mudou:

- **Uma pasta por dia** dentro do zip (`2026-08-30/`), com teto de 60 fotos
  por pasta — passando disso o mesmo dia continua em `2026-08-30_p2`.
- **Hora no nome** do arquivo: `14h07m22_015_kf3a9b2c1x.jpg`.
- **Data de verdade em cada arquivo**, então o Windows ordena a pasta por
  data em vez de mostrar tudo como 01/01/1980.
- **Botão "Baixar todos os lotes seguidos"** (no computador): percorre os
  lotes que faltam sozinho, sem um toque por lote, e dá para parar no meio —
  o próximo toque continua de onde parou. No celular cada lote abre o menu de
  compartilhar, que espera um toque, então lá o caminho continua sendo um
  lote por vez.

**Sobre a data.** Ela é a de quando o app percebeu que a foto tinha ficado sem
dono, **não** a hora em que a foto foi tirada. A foto passa por um
redimensionamento antes de ser guardada, e isso apaga a informação de data
que a câmera grava. O carimbo fica perto do trabalho daquele dia e serve para
agrupar e ordenar, que é para o que ele está aqui.

## 01/09/2026 16:45

**Novo: baixar as fotos soltas como .zip.**

Em Configurações → Backup: **"Baixar as fotos soltas (.zip)"**.

**Por que isso importa.** Foto solta não viaja em backup nem em
sincronização — ela não pertence a nenhum item, e nenhum dos dois caminhos
sabe o que fazer com ela. Ou seja: hoje ela existe **só dentro do navegador
daquele aparelho**, que é justamente o armazenamento que o iOS pode limpar.
Um `.zip` guardado no computador tira essa dependência de uma vez.

Assim você não precisa decidir agora de quem é cada foto: guarda todas, e
vasculha depois com calma, no computador.

- Sai **em lotes de 30**, um por toque — o botão mostra em que lote está.
  São centenas de MB; montar um arquivo único estouraria a memória, que é o
  mesmo defeito que deixou as fotos soltas em primeiro lugar. Com as 707
  fotos deste aparelho dá 24 lotes, de uns 17 MB cada.
- O nome não deixa dúvida: `fotos_soltas_2026-09-01_17h06_lote_03_de_24.zip`
  — data, hora e posição no total, com zero à esquerda para ordenar certo.
- Cada arquivo também é **enviado ao OneDrive automaticamente**, na subpasta
  de downloads, então ele aparece no computador sem você fazer nada.
- Cada imagem sai com **a data em que ficou solta** no nome, o que dá uma
  pista de quando foi tirada.
- **Não altera nem apaga nada** — as fotos continuam no aparelho depois de
  baixadas.

---

## 01/09/2026 11:56

**Agora dá para devolver foto para a Plaqueta.**

Relatado em campo: *"não consigo colocar a imagem da Plaqueta"*. A galeria de
fotos soltas só sabia preencher a Foto Geral (do equipamento) ou a foto
principal (do risco) — a plaqueta não tinha como ser alcançada por ali.

Na galeria apareceu uma linha de escolha: **Automático · Foto Geral ·
Plaqueta · Outras fotos**. Escolha onde a foto vai antes de tocar nela.

- **Automático** é o padrão e mantém o comportamento de sempre: preenche o
  espaço principal se estiver vazio, senão vai para as outras fotos.
- Escolhendo um espaço específico, ele **só aceita se estiver vazio** — se já
  houver foto ali, o app avisa e não troca. Nem quando você escolheu aquele
  espaço de propósito.

No risco as opções são Automático · Foto principal · Outras fotos.

---

## 01/09/2026 11:22

**Corrigido: o botão "Procurar foto solta no aparelho" não fazia nada.**

Relatado em campo minutos depois de publicado. O nome do equipamento era
inserido dentro do comando do botão entre aspas duplas — e o próprio comando
já é delimitado por aspas duplas. O texto terminava no meio do nome e o botão
virava letra morta.

Corrigido tirando o nome do comando: agora ele é buscado pelo identificador,
já dentro da função. Nome de equipamento e de risco é texto livre digitado
por você, e texto livre nunca deve ser colado dentro de um comando.

Verificado com um equipamento chamado `Magazine "papelão" da área` — o caso
que quebrava. Passou a abrir normalmente, nos dois menus.

Ficou travado por teste automático, inclusive contra a mesma classe de erro
em qualquer outro botão de menu do app.

---

## 01/09/2026 11:02

**Novo: procurar foto solta no aparelho — a recuperação que faltava.**

No menu de um equipamento ou de um risco (os três pontinhos) →
**"Procurar foto solta no aparelho"**.

**O que é uma foto solta.** Quando você tira uma foto, o aparelho guarda a
imagem na hora; o vínculo com o risco só é gravado quando o formulário é
salvo. Se o app for encerrado nesse meio (o travamento por memória), a
imagem **fica guardada, mas desligada de tudo**. Ela não se perdeu — ficou
sem dono.

**Por que nenhuma recuperação anterior achava essas fotos.** Tanto "Devolver
fotos" quanto restaurar um ponto trabalham *pela referência* — vão até onde
o risco aponta e buscam a imagem. Numa foto solta é justamente a referência
que sumiu, então não há por onde chegar nela. A informação de a quem ela
pertencia se perdeu junto, e só quem tirou a foto pode dizer.

**Como funciona.** Abrindo pelo menu do equipamento ou risco, o destino já
está definido — você só escolhe a foto:

- As imagens aparecem em **páginas de 12**, com as **mais recentes primeiro**
  (é onde está o trabalho que você está procurando).
- Toque em "É esta" e ela volta para aquele item.
- Se o espaço principal estiver vazio, ela vai para lá; se já houver foto,
  ela entra no espaço vazio da lista — o quadro vermelho — ou no fim.
- **Nunca substitui foto boa** e **nunca apaga nada**: o que você não usar
  continua guardado.

Só uma página é carregada por vez, e a anterior é liberada antes da próxima.
Neste aparelho são centenas de MB de fotos soltas — carregar tudo de uma vez
seria repetir o estouro de memória que criou o problema.

---

## 31/08/2026 20:12

**Novo: exportar só uma área.**

No menu da área (os três pontinhos) → **"Exportar só esta área (.json)"**.

Existe por um motivo concreto: o backup completo é tudo ou nada. Num projeto
grande ele passa de 1,4 GB, e o celular não consegue montar um arquivo desse
tamanho — justamente o aparelho onde o trabalho de campo está. Uma área
sozinha tem poucas dezenas de MB e sai sem esforço.

Serve para tirar de um aparelho um trabalho que ainda não subiu para a nuvem,
sem depender da fila de sincronização chegar naquela área.

Detalhes que importam:

- **Não é um formato novo.** Sai no mesmo `.json` que "Importar backup" já
  lê, com as mesmas regras de mesclagem por identificador e a mesma proteção
  de fotos. Importar um recorte **acrescenta** ao que já existe: máquina que
  só existe no aparelho de destino continua lá, e nada é duplicado.
- **Leva só a área escolhida.** As outras áreas do projeto não entram.
- **As fotos vão inteiras** — é para isso que serve.
- **A configuração do aparelho não viaja** no recorte (chaves de IA, conta,
  preferências ficam onde estão).
- **Exportar não altera nada.** É leitura pura.

---

## 29/08/2026 21:21

**Novo: devolver fotos a partir de um arquivo de backup (.json).**

Até agora o "Devolver fotos" procurava em dois lugares — os pontos de
restauração do aparelho e a nuvem. Em campo apareceu um caso em que nenhum
dos dois tinha as fotos, mas os arquivos `.json` de backup guardados no
computador tinham. Faltava um caminho que soubesse ler dali.

Em Configurações → Backup: **"Devolver fotos a partir de um arquivo de
backup (.json)"**.

O que ele faz, e só isso:

- **Devolve a foto para dentro do espaço vazio** — o quadro vermelho
  hachurado existe porque ali havia uma foto, e é lá que ela volta. Quando
  não há espaço vago, entra no fim da lista.
- **Nunca substitui** foto que o item já tenha, e **nunca apaga** um espaço
  vazio: se sobrar vazio, é porque aquela foto ainda falta, e apagar o
  espaço apagaria a única pista disso.
- **Nunca encosta** na foto principal, na foto geral, na plaqueta, nem em
  texto, medida, HRN ou decisão de laudo.
- **Não repete foto**: compara pelo conteúdo, então a mesma foto vinda de
  dois backups diferentes entra uma vez só.
- Marca as fotos devolvidas para subirem na próxima sincronização.

A marca de dano do item só é removida quando não sobra nenhum espaço vazio —
enquanto sobrar, o item segue protegido contra regravar por cima do arquivo
da nuvem que ainda pode ter a foto que falta.

Também nesta versão: o painel de conferência passou a separar **"itens
mostrando quadro vermelho"** de **"referências apontando para arquivo
ausente"**. Eram tratados como a mesma coisa e não são — em campo o segundo
número deu zero com a tela cheia de quadros vermelhos, porque na abertura o
app troca a referência que não resolve por vazio e deixa só a marca.

---

## 29/08/2026 20:37

**Novo: conferir as fotos guardadas neste aparelho.**

Em Configurações → Backup, um botão novo — **"Conferir as fotos guardadas
neste aparelho"** — responde uma pergunta que até agora não tinha resposta:
os arquivos das fotos ainda estão no aparelho?

Ele separa três situações que a tela não distinguia:

- **Com dono** — a foto está guardada e em uso, tudo certo.
- **Órfã** — os arquivos estão no aparelho, mas nenhum risco ou equipamento
  aponta para eles. **É recuperável**, e é justamente o caso que restaurar um
  ponto *não* encontra: restaurar procura pela referência, e a referência é o
  que se perdeu. A quarentena guarda foto órfã por 30 dias.
- **Referência quebrada** — alguém aponta para arquivos que não existem mais.
  É o quadro vermelho hachurado. Aí a foto só volta da nuvem ou de um backup.

Mostra também quantos pontos de restauração o aparelho guarda e há quantos
dias a órfã mais antiga está sem dono.

**Não altera nada.** Só conta e mede — nenhuma gravação, nenhuma exclusão,
nenhuma transação de escrita no banco. Isso é verificado automaticamente a
cada entrega, para nunca deixar de ser verdade.

---

## 28/08/2026 00:01

**RESOLVIDO: o backup que não importava. O arquivo sempre esteve bom — o app
é que não conseguia abri-lo.**

Investigação feita com o arquivo real de 1,3 GB, dentro do navegador, e não
por suposição. O resultado é o contrário do que a mensagem de erro dizia:

- **Ler o arquivo funcionava perfeitamente** — 17 segundos, 3 projetos, zero
  erro. O backup estava íntegro o tempo todo.
- O que estourava era a **tela de revisão da importação**. Para preparar a
  tela, o app copiava os dados transformando tudo em texto — e um texto com
  1,3 GB de fotos dentro não cabe: o navegador trava em cerca de 512 MB.
- A mensagem então acusava "arquivo inválido", **culpando um backup que
  estava perfeito**.

O que mudou:

- A cópia passou a ser feita sem transformar as fotos em texto (a mesma
  técnica que resolveu o fechamento do app ao duplicar equipamento). Testado
  com o **mesmo arquivo de 1,3 GB**: agora importa em 16 segundos, com os
  1.707 itens prontos para revisão.
- O mesmo problema foi corrigido em outros 6 lugares que tinham a mesma
  falha e ainda não tinham dado as caras: **restaurar um ponto de
  restauração antigo**, e **abrir projeto, área, máquina, tarefa ou risco
  para editar** — que num projeto grande podiam falhar do mesmo jeito.
- **As mensagens de erro deixaram de mentir.** Ler o arquivo e preparar a
  tela agora são etapas separadas. Se a segunda falhar, o app diz com todas
  as letras que *o backup está bom* e que *não é para apagá-lo* — além de
  mostrar o erro técnico real em vez de escondê-lo.

**Sobre o ponto de restauração:** auditado nesta mesma investigação e está
confiável. Foi testado o ciclo completo — salvar, apagar tudo, restaurar — e
a estrutura voltou idêntica, com as fotos byte a byte. Confirmado também, no
código, que a limpeza automática de fotos nunca apaga uma foto que algum
ponto de restauração ainda usa.

---

## 27/08/2026 23:10

**Corrigido: risco desmarcado no laudo estava saindo no PDF mesmo assim.**

O botão Imprimir só clonava o que já estava desenhado na tela — e o modo de
seleção mostra tudo, inclusive o que está desmarcado (esmaecido, para dar
para remarcar). Imprimir sem sair do modo de seleção antes levava o item
desmarcado junto para o PDF.

Corrigido: **Imprimir agora sempre garante a versão limpa** (sem nada do
que foi desmarcado) antes de continuar, independente do que a tela estava
mostrando — inclusive no caso de imprimir logo depois de desmarcar algo,
sem esperar a tela terminar de atualizar.

---

## 27/08/2026 22:46

**Novo: o "Salvar como PDF" do laudo já sugere um nome de arquivo, em vez do
título genérico da aba.**

Ao tocar em Imprimir na aba Laudo → Imprimir, o nome sugerido para o PDF
passa a ser **"Laudo NR-12 - Empresa - Área"** (com os dados do projeto
selecionado). Caracteres que quebrariam o nome de um arquivo no Windows
(barra, dois-pontos, aspas etc.) são removidos automaticamente. Se empresa
ou área estiverem vazias no cadastro, esse pedaço simplesmente não aparece.

---

## 27/08/2026 22:40

**Ajuste no modo de seleção do laudo: desmarcar um equipamento agora leva os
riscos dele junto, e o mesmo campo de desmarcar apareceu no inventário.**

Duas melhorias no recurso lançado hoje mais cedo:

- Desmarcar um equipamento agora desmarca **todos os riscos dele** também —
  antes o equipamento sumia do laudo, mas os checkboxes dos riscos dele
  continuavam mostrando "incluído", o que confundia.
- A caixinha de incluir/excluir equipamento apareceu também no **inventário
  de máquinas** (sobre a foto de cada linha) — como lá os equipamentos ficam
  mais próximos uns dos outros, fica mais fácil desmarcar vários. É o mesmo
  campo de sempre: desmarcar no inventário desmarca o mesmo equipamento no
  corpo do laudo, e vice-versa.

---

## 27/08/2026 22:14

**Novo: dá para escolher o que entra no laudo impresso, sem apagar nada do
cadastro.**

Na aba Laudo → Imprimir, junto dos botões de zoom, tem um botão novo (ícone
de lista com check) que liga o **modo de seleção**. Com ele ligado, aparece
uma caixinha "Incluir" em cada equipamento e em cada risco da prévia — pode
desmarcar o que não deve entrar neste laudo. Equipamento desmarcado some do
corpo do laudo **e** do inventário de máquinas; risco desmarcado some só
daquele risco.

Nada é apagado: é só uma escolha de impressão. O item continua no cadastro
normalmente, e pode ser remarcado a qualquer momento — inclusive depois de
fechar e reabrir o app, porque a escolha é salva e sincroniza como qualquer
outro dado do laudo.

A ferramenta fica escondida por padrão (só aparece depois de tocar no botão)
e nunca vai para o PDF, mesmo que o modo fique ligado sem querer na hora de
imprimir.

---

## 27/08/2026 19:06

**A busca de fotos na nuvem estava conferindo praticamente todos os
equipamentos — por isso era lenta, travava e não recuperava nada.**

O filtro que decide quais itens vale a pena conferir na nuvem considerava
candidato **todo item com qualquer campo de foto vazio**. Só que todo
equipamento nasce com o campo de **plaqueta** vazio, e a grande maioria nunca
recebe foto de plaqueta — em campo se fotografa a máquina, não a placa.

Resultado: quase todo equipamento entrava na lista, o app baixava o pacote de
fotos dele da nuvem (vários MB cada), descobria que também não havia plaqueta
lá, e não preenchia nada. Os três sintomas que você relatou vinham todos
desse mesmo erro: **lento** (centenas de MB baixados à toa), **travava** (esse
volume estourava a memória) e **não recuperava** (aqueles itens não tinham
nada a receber). Era a explicação do "0 de 185".

Agora só é conferido quem tem indício real de ter perdido algo:

- o item está **marcado como danificado** (a foto existia e não abre mais);
- a lista de fotos tem um **espaço que não resolve** — o quadro vermelho;
- o item **não tem nenhuma foto de verdade**, e a nuvem tem um pacote para
  ele (então há algo a trazer).

Ficou de fora, de propósito, o caso que inflava tudo: equipamento que tem a
foto principal e apenas nunca teve plaqueta. Ele não perdeu nada.

Medido no tamanho do seu projeto: dos 382 equipamentos, o critério antigo
conferia **382**; o novo confere **48**. A busca fica cerca de oito vezes mais
curta, e o que sobra são justamente os itens que podem render alguma foto de
volta.

---

## 27/08/2026 17:43

**ENCONTRADA a causa das fotos que sumiam: duplicar equipamento derrubava o
app, e app derrubado perde o que ainda não foi gravado.**

Confirmado em campo: as fotos que sumiam eram de equipamentos duplicados.

O mecanismo, do começo ao fim:

1. Duplicar um equipamento copiava **os bytes de todas as fotos** dele. Um
   equipamento com 5 riscos fotografados tem cerca de 17 MB, e a operação
   usava o triplo disso de pico — o item original, um texto intermediário e
   o item novo, os três na memória ao mesmo tempo.
2. Num iPhone que já mantém mais de mil fotos abertas, isso basta para o
   sistema encerrar a aba.
3. **Aba encerrada perde tudo que ainda não tinha sido gravado** — inclusive
   as fotos tiradas desde o último salvamento.

Medido: três duplicações usavam **120,2 MB**. Agora usam **0,0 MB**.

A correção não copia mais foto nenhuma. Em vez de duplicar os bytes, a cópia
passa a **apontar para a mesma foto** — em JavaScript, imagem guardada como
texto não pode ser alterada, então compartilhar é seguro: mexer na cópia não
afeta o original (testado). No banco também não duplica: a foto compartilhada
continua sendo gravada uma vez só.

Isso explica por que as perdas se concentravam em Mesas de gravidade e
Classificação — as áreas com equipamentos idênticos, que são justamente os
que se duplica — e por que continuavam depois de cada correção anterior:
nenhuma delas tocava nesse caminho.

**Também nesta versão: a barra inferior não some mais.**

Os botões Projetos / Riscos / Laudo / Configurações são escondidos de
propósito enquanto o teclado está aberto, para não cobrirem o campo. Só que
a detecção usava **apenas a altura da tela**, que no iPhone muda por rolagem
e barras do sistema — e, se o aviso de "teclado fechou" fosse perdido, a
barra ficava escondida para sempre.

Agora a barra só some quando existe **de fato** um campo em edição, e a
situação é reavaliada a cada segundo: um aviso perdido custa um segundo, e
nunca mais a barra sumida de vez.

---

## 27/08/2026 11:00

**Desfeita a mudança na identidade das fotos, por decisão em campo.**

Às 06:50 desta manhã eu troquei a forma como cada foto é identificada dentro
do aparelho. A mudança corrigia um defeito real e comprovado: com o cálculo
antigo, duas fotos diferentes do mesmo tamanho podiam receber o mesmo nome, e
aí a segunda não era guardada.

Poucas horas depois veio o relato de campo: fotos sumindo em projetos
inteiros que o engenheiro nem tinha aberto naquele dia. Havia duas
explicações possíveis — esta mudança, ou dano anterior sendo descoberto aos
poucos — e nenhuma forma de decidir entre elas com o app em uso, com dado
real de cliente em risco.

Esta era a **única** mudança do dia que mexe em como cada foto é encontrada
no banco. Então é ela que volta atrás, inteira, exatamente como estava.

O que continua valendo, das outras correções de hoje:

- o texto que você digita continua sendo gravado;
- gravação que falha continua sendo tentada de novo sozinha;
- duplicar equipamento continua não levando o laudo já aprovado;
- importar backup continua não apagando foto;
- o formulário em andamento continua leve (não fecha mais o app ao digitar);
- "Devolver fotos" continua conferindo tudo a cada toque.

O que se aceita de volta: a chance — rara, e nunca observada em campo — de
duas fotos receberem o mesmo nome. Entre um risco raro e conhecido e um risco
possivelmente ativo, fica o conhecido.

O motivo e as condições para tentar de novo ficaram registrados dentro do
próprio código, para ninguém reintroduzir a mudança sem antes descobrir a
causa real e escrever um teste do ciclo completo — abrir, gravar, fechar,
reabrir — sobre um banco com centenas de fotos. Foi essa lacuna que deixou a
mudança passar pelos cinco scripts de validação.

---

## 27/08/2026 10:28

**Correção urgente: o app estava fechando sozinho durante a digitação.**

A causa foi uma correção minha, publicada poucas horas antes, na mesma
manhã.

Às 06:50 eu fiz o texto digitado passar a ser gravado — o que estava certo e
era necessário, porque antes ele vivia só na memória e se perdia quando a
câmera abria. O problema foi **como** ficou gravado: o app guarda o
formulário em andamento num único pacote, e esse pacote levava **as fotos
inteiras dentro dele**.

Antes isso acontecia poucas vezes por formulário (ao escolher item de lista,
ao tirar foto). Depois da correção, passou a acontecer a cada pausa da
digitação — gravando vários MB de novo, e de novo. No iPhone, isso estoura a
memória e o sistema encerra a aba: é literalmente "o app fecha sozinho
enquanto eu digito".

Agora o formulário em andamento guarda apenas uma **referência curta** para
cada foto, exatamente como o app já fazia com o resto dos dados — os bytes
da foto vão para o lugar próprio deles, gravados uma única vez. Medido:
**4,29 MB caíram para 0,22 KB** por gravação. Digitar voltou a não custar
praticamente nada.

Nada se perde nisso: ao recuperar um formulário não salvo, as fotos são
reencaixadas inteiras (testado ida e volta), e a proteção contra apagar foto
de rascunho continua valendo. O intervalo entre gravações também subiu de
0,4 s para 0,9 s — o que garante que nada se perde não é a frequência, e sim
a gravação imediata no instante em que o app sai de foco, inclusive quando a
câmera abre.

---

## 27/08/2026 07:17

**"Devolver fotos" voltou a conferir tudo. Havia uma trava minha que
impedia justamente o que você estava pedindo.**

Ontem eu acrescentei uma "otimização": item que já tinha sido conferido na
nuvem nas últimas 24 horas, sem resultado, não era conferido de novo. A
ideia era não repetir centenas de chamadas de rede a cada toque no botão.

Estava errada, por dois motivos:

1. **Essa busca só é feita pelo botão.** Não existe nenhuma rotina
   automática chamando ela. Ou seja, a trava nunca economizou nada de
   rotina — ela só bloqueava você, exatamente quando você tocava no botão
   para tentar de novo.

2. **Ela apostava que a nuvem não muda entre um toque e outro.** Muda. O
   envio contínuo sobe fotos o tempo todo. Depois de uma noite enviando, a
   nuvem tem o que não tinha ontem — e a trava garantia que o app não fosse
   olhar justamente aí.

Foi isso que apareceu na tela como *"30 não foram checados de novo — já
tinham sido conferidos na nuvem nas últimas 24h"*, com zero recuperados,
num dia em que as fotos tinham acabado de subir.

A trava foi removida. Agora cada toque em "Devolver fotos" confere tudo de
novo, do zero. Custa alguns segundos a mais de rede — e é uma ação que você
pediu e está esperando na tela.

O app também apaga sozinho os carimbos que essa trava já deixou gravados no
aparelho, então o primeiro toque depois desta atualização já vem limpo.

---

## 27/08/2026 06:50

**Cinco correções vindas de uma varredura completa do app — não de perda em
campo. Duas delas são do dia a dia no iPhone.**

**1. O texto que você digita agora é gravado na hora.**

Os 31 campos de texto do formulário — nome do equipamento, descrição,
empresa, ART, nº do documento — só existiam **na memória** até você tocar em
Salvar. Escolher item de lista e tirar foto gravavam o rascunho; digitar
não gravava nada.

No iPhone isso é grave por um motivo específico: **tocar na câmera manda o
app para segundo plano**, e o sistema pode encerrar a aba nesse momento
(acontece sob pressão de memória, normal num aparelho com mais de mil
fotos). E a sequência mais comum do dia de campo é exatamente essa: chegar
no equipamento, digitar nome e descrição, tocar na câmera.

Agora digitar também grava. E o rascunho é gravado no instante em que o app
perde o foco — o mesmo instante em que a câmera abre.

**2. Gravação que falha é tentada de novo sozinha.**

Quando uma gravação falha, o selo fica vermelho ("Não foi possível salvar —
toque aqui"). Antes, quem tentava de novo era só a próxima edição ou a saída
do app. Com o app aberto e parado, ninguém tentava — e em campo, fotografando
máquina, ninguém repara num selo pequeno no alto da tela. Agora o app tenta
de novo sozinho, a cada 20 segundos.

**3. Duplicar equipamento não leva mais o laudo já aprovado.**

Ao duplicar, o app copiava o item inteiro — inclusive os textos do laudo
**marcados como aprovados por você**. A cópia nascia com Escopo, Risco e
Solução aprovados, escritos para outra máquina, e iam direto para o Excel e
o Word sem passar pela revisão. Num laudo assinado com ART, é o tipo de erro
que não dá para explicar depois.

Agora a cópia nasce com todos os textos em "aguardando sua decisão" — **o
texto é preservado**, você não perde o que foi escrito, mas precisa aprovar
olhando para a máquina certa. As fotos continuam sendo copiadas
normalmente, que é o motivo de duplicar.

**4. Duas fotos diferentes não recebem mais a mesma identidade.**

Cada foto recebe um nome calculado do conteúdo. Esse cálculo lia apenas três
pedaços de 4 KB — 0,59% de uma foto de 2 MB. Duas fotos diferentes do mesmo
tamanho podiam receber o mesmo nome, e aí a segunda simplesmente não era
gravada: o equipamento passava a mostrar a foto do outro, e a foto certa
deixava de existir. Sem aviso.

Agora o cálculo lê a foto inteira. Custa 10 milésimos de segundo por foto
nova, e **as fotos já guardadas mantêm o nome que têm** — nada é regravado.

**5. Importar backup não apaga foto.**

Quando o item do arquivo era mais novo, a importação substituía o item local
inteiro. Um backup gerado num aparelho que ainda não tinha baixado as fotos
apagaria a foto boa daqui, sem aviso. Mesma regra da sincronização agora
vale na importação: foto boa nunca é trocada por vazio.

---

## 27/08/2026 00:18

**O app agora continua enviando enquanto estiver aberto, mantendo a tela
acesa até a fila acabar.**

Antes, o envio automático rodava a cada 2 minutos e **só com a tela ligada e
o app na frente**. No iPhone a tela apaga sozinha em menos de um minuto, e o
navegador congela o temporizador — ou seja, guardar o celular no bolso
parava a subida. Com 200 itens e fotos de vários MB, era isso que fazia a
fila não andar.

E o que importa nisso não é a demora: **enquanto a foto não sobe, ela existe
num lugar só — o seu celular.** Toda fila parada é trabalho de campo sem
segunda cópia. Foi assim que equipamentos criados em campo ficaram horas
marcados como "nunca subiu"; quando a foto se perdia antes de subir, não
havia de onde recuperar.

Agora, enquanto houver algo para enviar, o app sobe a cada 20 segundos e
mantém a tela acesa até a fila zerar — aí libera a tela sozinho. Não existe
como enviar com a tela apagada em navegador no iPhone: isso é limitação do
sistema, não do app. O que dá para fazer é impedir a tela de apagar
enquanto ainda há o que subir.

Detalhes: a tela é pedida **uma vez**, não a cada envio; sai do caminho da
sincronização manual; para na hora se você trocar de app; e há uma chave
para desligar em Configurações → Backup (custo de bateria é escolha sua).
**Em dia de campo, deixe o aparelho na tomada.**

**Também nesta versão:** o aviso de "backup local desatualizado" parou de
mentir. Ele afirmava que o `.json` era "a proteção real contra o navegador
apagar os dados", mesmo em aparelhos onde o sistema já garante que isso não
vai acontecer — como o seu, que abre pelo ícone da tela de início. Agora o
aviso confere a situação real do aparelho: quando está protegido, vira uma
informação discreta explicando o motivo verdadeiro de exportar (é a única
cópia que sobrevive se o aparelho for perdido, quebrado ou restaurado);
quando não está, o alerta continua forte e passa a ensinar como resolver —
adicionar o app à tela de início.

---

## 27/08/2026 00:09

**Foto que se solta de um equipamento não é mais apagada na hora — fica
guardada 30 dias. É a correção que faz o app parar de depender da nuvem
para não perder foto.**

O app guarda as fotos separadas do resto, e tinha uma rotina de limpeza que
rodava a cada 10 minutos e apagava do aparelho toda foto que naquele
instante não estivesse ligada a nenhum equipamento ou risco. A ideia
parecia certa: item excluído, foto vai junto.

O problema é o que acontecia quando uma foto se soltava **sem ninguém ter
excluído nada** — por um defeito. E isso aconteceu várias vezes esta
semana: a sincronização sobrescrevendo com vazio, o rascunho descartado ao
tocar fora do formulário, a junção de duplicatas. Em todos esses casos a
sequência era a mesma:

1. o defeito solta a foto do item;
2. em até 10 minutos a limpeza vê a foto "sem dono" e apaga os bytes;
3. se ela ainda não tinha subido para o OneDrive, acabou — nem os pontos de
   restauração alcançavam.

Ou seja: a limpeza transformava **qualquer** defeito em perda definitiva, e
era ela que fazia um aplicativo feito para trabalhar sem internet depender
da nuvem para não perder foto.

Agora foto sem dono entra em **quarentena**: fica guardada com a data em que
se soltou, e só sai do aparelho depois de 30 dias (1 dia se o celular
estiver realmente sem espaço). Se ela voltar a ser usada nesse período — por
uma correção, uma restauração ou o "Devolver fotos" —, sai da quarentena
sozinha e nada se perde.

Efeito prático: aquele **quadro vermelho listrado** (a foto que existe mas
não abre) deixa de acontecer dentro do prazo, porque os bytes continuam no
aparelho e o app volta a encontrá-los sozinho, sem internet nenhuma.

A trava que impede uma limpeza gigante de uma vez continua valendo por
cima disso.

---

## 26/08/2026 23:00

**Duas travas contra perda de dados, encontradas numa auditoria completa —
não por um sumiço em campo.**

**1. Só se apaga da nuvem o que você mandou apagar.**

A sincronização tinha dois caminhos até apagar um arquivo da nuvem: o que
você confirma na hora de excluir (correto), e um segundo que apagava por
conclusão própria — "o mapa diz que este item existe, mas ele não está mais
na árvore, então foi apagado".

Só que "não está mais na árvore" não é a mesma coisa que "você apagou".
Pode ser uma leitura do banco que falhou e abriu o app com uma cópia velha,
uma restauração de ponto anterior, uma junção de duplicatas, ou um defeito
ainda não descoberto. O único freio era um limite de "exclusão em massa"
que exige 8 itens **e** mais de 30% do total — num projeto de 1722 itens,
isso significa que **até 516 arquivos podiam ser apagados da nuvem sem uma
única pergunta**. E como a nuvem costuma ser a última cópia da foto de
campo, esse era o caminho mais curto para perda que não volta.

Agora: a sincronização automática **nunca** apaga por conclusão própria —
avisa e não toca em nada. A sincronização manual pergunta, seja 1 item ou
500. E, como a nuvem manteve o arquivo, o item some e **volta sozinho** na
sincronização seguinte, se o sumiço foi acidente.

**2. Abrir com uma cópia antiga não destrói mais a cópia boa.**

Quando a leitura do banco do aparelho falha por um instante (comum no
iPhone sob pressão de memória), o app carregava uma cópia de emergência
antiga — que não guarda fotos. E a primeira gravação seguinte regravava
essa cópia antiga **por cima do registro bom**, que continuava inteiro no
banco. Perda total e silenciosa, sem ninguém ter apagado nada.

Agora o app marca que a leitura foi degradada e, antes de gravar, confere o
banco de novo. Se o banco responde, a gravação é recusada e o aviso
vermelho de "não foi possível salvar" aparece — basta fechar e reabrir o
app, que a cópia boa é lida normalmente.

Nada disso muda o que você vê na tela ou como o app é usado.

---

## 26/08/2026 22:35

**Correção: a tela de progresso parecia travada na etapa nova de
"Devolver fotos".**

A etapa nova (varredura ampla da nuvem, publicada às 22:04) começa lendo a
lista de arquivos da nuvem inteira. Num projeto com centenas de
equipamentos isso leva minutos — e, durante todo esse tempo, não existe
nenhum item para contar ainda.

O problema é que a tela de progresso **não tinha relógio próprio**: ela só
se redesenhava quando a operação avisava que tinha terminado mais um item.
Sem nenhum item para avisar, a tela ficava completamente parada — barra em
0% e "decorrido 0s" congelados. Do lado de fora não há como distinguir isso
de um travamento de verdade.

Duas correções:

1. A tela de progresso agora tem relógio próprio, que anda de segundo em
   segundo enquanto a operação está viva. Vale para **todas** as operações
   longas do app, não só esta.
2. A leitura da lista da nuvem agora informa o andamento enquanto acontece
   — a tela mostra "lendo a lista da nuvem — nível 2, 120 de 340 pastas",
   em vez de ficar muda.

Nenhuma mudança no que a recuperação faz: continua só preenchendo espaço
vazio, sem tocar em foto boa, texto, medidas, HRN ou laudo.

---

## 26/08/2026 22:04

**"Devolver fotos" agora acha também as fotos dos equipamentos que nem
sabiam que tinham perdido.**

A correção das 21:39 fechou a torneira (parou de perder), mas não trouxe
de volta o que já tinha ido embora — e faltava uma peça para isso.

Todas as recuperações que existiam só olhavam para itens **marcados como
danificados**. Essa marca é posta quando o app encontra uma referência de
foto que não abre. Só que a perda causada pela sincronização não deixava
marca nenhuma: o campo simplesmente recebia vazio, e o equipamento ficava
idêntico a um que nunca tinha sido fotografado — com o quadro cinza de
"Pendente" na tela. Nenhuma recuperação tinha motivo para olhar para ele,
mesmo com a foto ainda guardada na nuvem. Era por isso que rodar "Devolver
fotos" trazia centenas de fotos de volta e mesmo assim sobravam dezenas de
equipamentos vazios.

Agora, o mesmo botão de sempre ganhou uma terceira etapa: em vez de
depender da marca, ele lê a lista de arquivos da nuvem **uma vez só** e
procura os pacotes de foto que existem lá. Um pacote na nuvem é a prova de
que aquele equipamento teve foto. Achando um pacote cujo item aqui está
com espaço vazio, a foto é baixada e encaixada.

Continua valendo a regra de sempre: **só preenche espaço vazio**. Foto que
já está boa nunca é substituída, e texto, medidas, HRN e decisões do laudo
não são tocados. Dá para parar no meio — o que já voltou fica salvo.

---

## 26/08/2026 21:39

**Correção crítica: um aparelho SEM a foto apagava a foto boa de quem
recebia. Era esta a causa do sumiço de fotos ligado à sincronização.**

Quando um item (equipamento ou risco) chega de outro aparelho, o app
substitui os campos do item local pelos que vieram. Havia uma proteção
para não deixar um campo de foto vazio apagar a foto que já existe aqui —
mas ela só era acionada quando o arquivo recebido vinha com a marca "as
fotos viajaram em pacote separado".

O problema: essa marca só é escrita **quando o aparelho que enviou tinha a
foto**. Um aparelho que sobe o item sem foto nenhuma — porque as fotos
dele ainda não tinham baixado, ou porque ele mesmo já as tinha perdido —
manda o campo vazio sem marca nenhuma. Do lado de quem recebe, a proteção
não era acionada, e a foto boa era trocada por vazio. Na prática: o
aparelho sem foto contaminava o aparelho que ainda tinha, que é
justamente a cópia de onde a foto poderia voltar. Por isso o sumiço
aparecia sempre logo depois de sincronizar.

Esse mesmo estrago já tinha sido fechado no caminho dos pacotes de foto,
mas continuou aberto no caminho do item de texto — que é o que roda em
toda sincronização.

A regra agora não depende de marca nenhuma de quem enviou: campo de foto
só aceita conteúdo que seja **foto de verdade**, e a lista de fotos só
aceita um conjunto que **não reduza** o que já existe aqui. Texto,
medidas, HRN e decisões do laudo continuam sincronizando normalmente, sem
mudança.

Consequência assumida: apagar uma foto de propósito em um aparelho deixa
de se propagar para os outros. É deliberado — refazer uma exclusão custa
um toque; recuperar foto de campo perdida custa uma viagem de volta à
planta, quando ainda é possível.

---

## 26/08/2026 21:07

**Correção: a "fila da nuvem" no diagnóstico de sincronização podia ficar
presa para sempre, mesmo com o dado já certo no aparelho.**

O app tem duas formas de descobrir o que mudou na nuvem: uma rápida (a
Microsoft avisa só o que mudou) e uma varredura completa, que roda sozinha
a cada 30 minutos como reforço e também é o que o botão "Sincronizar
agora" sempre usou. Só que a lista de avisos da forma rápida
(`STATE.oneDriveDeltaFila`, é ela que aparece como "FILA DA NUVEM" no
diagnóstico) só era esvaziada por uma função específica — e essa função
nunca era chamada depois da varredura completa, nem automática nem pelo
botão manual.

Na prática: um item avisado pela forma rápida, mas que acabava chegando de
qualquer jeito pela varredura completa (o dado certo, no lugar certo),
continuava aparecendo como "ainda não processado" no diagnóstico para
sempre — não porque algo estivesse faltando, mas porque nada nunca voltava
para limpar aquele aviso da lista. Foi assim que a "fila da nuvem" foi
ficando cada vez maior mesmo com a sincronização funcionando.

A correção é só isso: depois de qualquer varredura completa (automática ou
pelo botão), o app agora também limpa essa lista, conferindo item por item
se o conteúdo já chegou (a maioria já chegou, e sai da lista na hora) ou
se ainda falta mesmo (esses continuam aparecendo, agora de verdade). Nada
na lógica de sincronizar foi alterado — só passou a limpar depois.

---

## 26/08/2026 17:11

**Relatório de progresso — quantidades por dia.**

Nova tela em Configurações → "Relatório de progresso": mostra, por dia,
quantos equipamentos e riscos foram criados em campo e quantos textos do
laudo (Escopo, Tarefa, Risco, Solução) foram aplicados. Dá para conferir no
nível do projeto inteiro, de cada área, e de cada equipamento — basta tocar
para abrir o detalhe.

A criação usa a data em que cada equipamento/risco foi cadastrado, que o
app já guardava desde sempre — histórico completo e exato. A aplicação do
laudo passou a ser registrada a partir desta versão, no momento em que
cada texto é aprovado ou editado; decisões tomadas antes desta versão
existir aparecem no relatório pela última data em que aquele campo foi
mexido (é o único dado que existia para elas antes de hoje).

---

## 26/08/2026 14:16

**Zoom com pinça ao visualizar fotos.**

Ao abrir qualquer foto em tela cheia (risco, máquina, plaqueta, etc.),
agora dá para ampliar com dois dedos, e arrastar para navegar pela foto
ampliada — útil para ler texto pequeno de plaqueta ou examinar detalhe de
um risco. Toque duplo alterna rapidamente entre o tamanho normal e um
zoom médio.

O toque simples continua fechando a tela, exatamente como sempre foi —
mas só quando a foto está no tamanho normal. Ampliada, um toque simples
não faz nada, de propósito, para não fechar sem querer no meio de um
exame mais de perto.

---

## 26/08/2026 13:41

**Sair do formulário sem tocar em "Salvar" agora salva sozinho, em vez de
perguntar — a pedido de quem estava em campo usando a correção anterior.**

A correção publicada há pouco passou a perguntar "Sair sem salvar?" antes
de descartar um formulário com foto ou alteração ainda não salva. Funciona,
mas exige uma decisão bem na hora, sob pressão, em campo. A pedido de quem
estava testando ao vivo: em vez de perguntar, o app agora **salva
sozinho** sempre que há algo não salvo — tocar fora do cartão ou no botão
(que por isso deixou de se chamar "Cancelar" e passou a se chamar
"Fechar") tem o mesmo efeito de tocar em "Salvar". Abrir um item só para
conferir, sem mudar nada, continua fechando sem gravar nada novo, como
sempre foi.

Um cadastro criado ou alterado por engano continua desfazível depois, pela
exclusão normal (com a confirmação de sempre) — só deixou de ser possível
"jogar fora" uma edição não salva sem querer.

---

## 26/08/2026 12:48

**Causa real das fotos de máquinas recém-duplicadas sumindo, sem nenhum bug
de sincronização por trás: tocar fora do formulário descartava tudo em
silêncio.**

Achei o mecanismo: nos formulários de Projeto/Área/Máquina/Tarefa/Risco,
tocar **fora** do cartão (na borda escura) ou em "Cancelar" fechava a tela
IMEDIATAMENTE, mesmo com fotos tiradas segundos antes — e ainda apagava o
rascunho de emergência junto, como se fosse uma decisão consciente de
descartar. Num formulário grande, rolando a tela em campo, um toque sem
querer perto da borda bastava. A foto ia embora sem deixar rastro nenhum:
nunca chegou a ser salva em lugar nenhum, então não tinha ponto de
restauração, nem nuvem, nem marca de dano para "Devolver fotos" encontrar
depois — por isso a recuperação automática não achava nada para essas
máquinas específicas.

Agora, sair sem salvar (por fora do cartão ou pelo botão "Cancelar") só
fecha direto quando **nada mudou de verdade** desde a última vez que foi
salvo — igual à regra que já existia para decidir se o "Salvar" precisa
reenviar a foto para a nuvem. Havendo qualquer alteração não salva
(incluindo foto nova), aparece uma pergunta antes de descartar. Abrir um
item só para conferir, sem mudar nada, continua fechando na hora, sem
perguntar.

**Aviso:** as fotos já perdidas por este motivo, antes desta correção, não
têm como voltar — nunca chegaram a ser gravadas em nenhum lugar recuperável.
A partir de agora, esse motivo específico de perda deixa de existir.

---

## 26/08/2026 12:20

**"Devolver fotos" não confere mais na nuvem, de novo, um item que já foi
checado há pouco tempo.**

Achado em campo: um projeto com 218 itens marcados como danificados
continuava mostrando 218 a cada nova rodada, mesmo os que a rodada anterior
já tinha confirmado sem nada na nuvem — nada registrava "isto aqui já foi
conferido", então cada toque no botão refazia as mesmas centenas de
chamadas de rede.

Agora, quando um item é checado e a nuvem não tem nada para ele, isso fica
registrado por 24 horas — nas próximas rodadas desse período, ele é pulado
sem gastar rede, e a mensagem final avisa quantos foram pulados por esse
motivo. Passadas as 24h, volta a ser conferido normalmente (para o caso de
a foto aparecer na nuvem depois, vinda de outro aparelho). Assim que algo é
encontrado, essa marca sai — a foto recuperada é tratada normalmente.

---

## 26/08/2026 10:07

**Novo botão: "Copiar lista dos itens que ainda precisam de foto".**

Depois de rodar "Devolver fotos" e saber QUANTOS itens são perda de
verdade, faltava saber QUAIS — para planejar a revisita em campo em vez de
caçar máquina por máquina na tela. Este botão (Configurações → Backup,
logo abaixo de "Devolver fotos") copia para a área de transferência a
lista completa, com o caminho de cada item (empresa › área › máquina ›
tarefa › risco), pronta para colar onde precisar.

A lista reflete o estado atual do aparelho — não precisa ter acabado de
rodar a recuperação para usá-la. Item duplicado (mesmo id em duas posições
da árvore) entra uma vez só, mesma lógica já aplicada na busca da nuvem.

---

## 26/08/2026 09:24

**A busca de fotos na nuvem não baixa mais o mesmo pacote duas vezes quando
o item está duplicado na árvore.**

Sugestão de quem estava acompanhando a recuperação em campo: se o mesmo
item existe em duas posições da árvore (duplicata ainda não resolvida) e as
duas cópias estão marcadas como danificadas, é o **mesmo** item perdido, não
dois — baixar o pacote da nuvem duas vezes gastava rede à toa e inflava o
número mostrado na barra de progresso.

Agora conta e baixa cada id uma única vez; a mensagem final avisa quantos
itens foram ignorados por esse motivo e recomenda resolver com "Juntar
duplicatas" antes de rodar de novo — que aí sim junta as duas cópias em
uma só, permanentemente.

---

## 26/08/2026 09:12

**"Devolver fotos" ganhou barra de progresso de verdade, com botão "Parar"
seguro, em vez do aviso piscando a cada item.**

Com projetos grandes (um caso real teve 580 itens para conferir), o aviso
reaparecendo e sumindo a cada item não dava noção nenhuma de quanto faltava,
nem tinha como interromper de forma controlada. Agora aparece um painel com
barra, porcentagem, contagem "X de Y", tempo decorrido e estimativa do que
falta — igual ao que já existe na geração de textos da IA e nas exportações.

O botão "Parar" é seguro: para de pegar itens novos, mas não desfaz nada do
que já tinha voltado até aquele momento (isso já estava garantido pela
gravação a cada poucos segundos da correção anterior). Tocar em "Devolver
fotos" de novo depois continua exatamente de onde parou.

---

## 26/08/2026 08:26

**Correção urgente na recuperação de fotos da nuvem publicada há pouco: ela
parava no meio, sem terminar, em projetos com muitos itens danificados.**

O recurso publicado minutos atrás ("Devolver fotos" também buscando na
nuvem) baixava um item de cada vez e só gravava tudo no disco no final do
processo inteiro. Num projeto com centenas de itens marcados (um caso real
chegou a 580), isso demorava tempo suficiente para a tela do celular apagar
sozinha no meio — e, como nada tinha sido salvo ainda, qualquer foto já
recuperada até ali se perdia de novo, sem aviso nenhum.

Agora: baixa até 3 itens ao mesmo tempo (mais rápido), grava no aparelho a
cada poucos segundos durante o processo (não só no final) e tenta manter a
tela acesa enquanto roda. Se mesmo assim for interrompido, o que já tinha
sido recuperado continua salvo — e tocar em "Devolver fotos" de novo
continua exatamente de onde parou, sem repetir trabalho.

---

## 26/08/2026 08:13

**O botão "Devolver fotos" agora também procura direto na nuvem, não só nos
pontos de restauração deste aparelho.**

Antes, esse botão só olhava dentro dos pontos de restauração salvos neste
celular. Se o próprio ponto de restauração já não tivesse mais a foto (o
arquivo original também sumiu do aparelho), não havia mais o que fazer por
ali — mesmo que a foto ainda existisse, intacta, na nuvem.

Agora, ao tocar em qualquer um dos dois botões, o app tenta as duas fontes
em sequência, sem precisar tocar duas vezes: primeiro os pontos de
restauração (mais rápido), depois a nuvem para o que sobrar. No fim, a
mensagem diz exatamente quantos itens vieram de cada fonte e quantos não
tinham nada em nenhuma das duas — esses últimos são perda de verdade, sem
mais nenhum lugar automático para procurar; só refotografando.

Continua com a mesma garantia de sempre: só preenche o que está vazio,
nunca substitui foto boa, e não mexe em mais nada do cadastro.

---

## 26/08/2026 07:49

**Causa real de fotos de máquina sumindo mesmo depois da correção de ontem
(Abacus 02, Cuba Lumialza 100 e outras).**

Achei o mecanismo rodando o código de verdade contra o cenário real: quando a
mesma máquina existe, por engano, em **duas posições diferentes** da árvore
local (resquício de uma duplicação antiga, ainda não resolvida pelo botão
"Juntar duplicatas" do Diagnóstico), a sincronização automática confundia o
endereço de uma cópia com o "endereço antigo" da outra — e apagava da nuvem a
cópia boa, com foto, mesmo sem ninguém tocar em nada além de "Sincronizar
agora". É diferente de tudo que já tinha sido corrigido antes: não precisa de
nenhum botão, nenhuma ação especial — só precisa da duplicata existir.

Duas correções:

1. Enquanto o mesmo item existir duplicado na árvore, a sincronização
   automática **para de enviar qualquer uma das cópias** até a duplicata ser
   resolvida — em vez de arriscar apagar a boa.
2. O botão "Juntar duplicatas" (Configurações → Diagnóstico da
   sincronização) agora **preserva a foto da cópia descartada** ao juntar —
   antes, só as tarefas/riscos filhos eram levados adiante; uma foto que só
   existisse na cópia "perdedora" (a que não foi editada por último) se
   perdia em silêncio.

Se você tem máquinas com foto faltando desde hoje de manhã, o caminho mais
rápido para recuperar é **Configurações → Backup → Recuperar fotos
perdidas → "só o que foi criado nos últimos 7 dias"** — ele procura nos
pontos de restauração automáticos deste aparelho e só preenche o que está
vazio, nunca substitui foto boa.

---

## 26/08/2026 00:24

**A Categoria (NBR 14153) parou de aparecer junto do PLr.**

No formulário do risco e no laudo impresso, o resultado da classificação
mostrava duas informações juntas: o PLr exigido (nível de desempenho,
NBR ISO 13849-1) e a Categoria estrutural preferencial (NBR 14153). A
segunda parou de ser exibida.

Motivo: a tabela de correspondência entre PLr e Categoria vem de uma figura
que é imagem dentro do PDF da NBR 14153, e não foi possível confirmar
célula a célula com a norma até agora — é a única parte dessa tabela que
segue com o aviso "A CONFERIR" no código. Já o PLr, que vem do Anexo A da
NBR ISO 13849-1, foi conferido e continua aparecendo normalmente.

Enquanto essa conferência não acontece, citar a Categoria para um cliente
é uma afirmação técnica que este projeto ainda não pode garantir. O cálculo
continua existindo por trás — só a exibição saiu da tela e do PDF. Nada no
Módulo Completo (a parte congelada do app) foi tocado.

---

## 25/08/2026 22:49

**A causa real da fila que nunca termina.**

Rodei o código de sincronização de verdade contra uma cópia da sua nuvem real
— não um cenário inventado. Achei: **60 riscos existindo, ao mesmo tempo, em
duas tarefas diferentes**. Não é arquivo corrompido nem pasta duplicada (isso
já foi corrigido hoje mais cedo) — é o mesmo risco, com o mesmo identificador,
morando em duas tarefas de verdade, distintas. Provavelmente um risco movido
de uma tarefa para outra em algum momento, cuja cópia antiga nunca foi
removida da nuvem.

O mecanismo: a sincronização, ao olhar uma dessas tarefas, só pergunta "este
risco está *aqui*?" — não sabe que ele já existe em outro lugar. Propõe
baixar de novo. Uma parte do código já sabia recusar essa duplicata — mas
recusar não deixava nenhum rastro, e na sincronização seguinte tudo era
esquecido. Resultado: os mesmos itens voltando para a fila, ciclo após
ciclo, sem nunca zerar.

Agora, quando um risco é recusado por já existir em outro lugar, isso fica
registrado. Enquanto o arquivo da nuvem daquele local específico não mudar de
tamanho, ele não volta a ser proposto — e volta a ser conferido se um dia
mudar de verdade (a chance de um "foi movido de verdade, desta vez" ser
aceito, como já acontece hoje).

Uma nota técnica para registro: o app já tinha uma proteção parecida, só que
ligada em apenas 2 dos 6 pontos que recebem itens da nuvem — a fila de
notificações em tempo real (que reage a cada edição feita em outro aparelho)
era o ponto que ficava desprotegido. A correção de hoje mora dentro da função
que TODOS os 6 pontos compartilham, então protege todos de uma vez.

Validado rodando o código publicado contra a árvore real do seu OneDrive, do
zero: antes da correção, a simulação nunca zerava; depois, chega a zero em
poucas voltas.

## 25/08/2026 20:08

**A última trava antes de reconectar: nunca trocar um arquivo da nuvem por um
muito menor.**

A proteção da versão das 13:45 impede que um item com foto perdida sobrescreva
o arquivo da nuvem. Mas ela depende de o app ter **flagrado** a foto sumindo —
e ele só consegue flagrar uma vez: na leitura seguinte já não há referência
nenhuma, só um vazio, indistinguível de "aqui nunca teve foto".

Num aparelho onde o estrago já tinha sido gravado **antes** dessa versão
existir — que é o caso do seu — a marca nunca é criada, e a proteção não
protege nada.

Esta trava não depende de o app ter percebido coisa alguma. Ela olha o fato
bruto: **o tamanho do arquivo**. Nos arquivos no formato antigo, a foto vai
embutida no próprio arquivo do item — centenas de KB. Se o que este aparelho
vai enviar é uma fração disso, alguma coisa está faltando aqui, e regravar por
cima apagaria a última cópia que existe.

Duas condições, as duas necessárias: o arquivo de lá tem de ser **4 vezes
maior** e a diferença tem de passar de **100 KB**. Assim uma edição de texto
comum — apagar um parágrafo longo — continua subindo normalmente, e só a
diferença que só uma foto explica é barrada.

Quando barra, **o motivo fica escrito no histórico de transferências** —
não some em silêncio.

O preço: apagar fotos de propósito deixa de propagar sozinho, e o item fica
parado com um aviso visível. É um preço pequeno; o contrário, apagar em
silêncio o acervo da nuvem, foi o que custou um dia de trabalho.

## 25/08/2026 19:15

**A frase do risco ficou em português de laudo.**

O nome e a descrição do risco são montados a partir de **Evento, Componente,
Local e Parte do corpo**. O defeito era de fundo: o componente entrava sempre
como *lugar* — "Amputação **na** lâmina" — quando a amputação não acontece na
lâmina, é a lâmina que a causa. E a parte do corpo vinha solta no fim ("com
lesão na mão"), redundante quando o próprio evento já é a lesão.

Nos riscos reais do levantamento:

| Antes | Agora |
|---|---|
| Amputação na lâmina, na tampa de inspeção, com lesão na mão | Amputação **da mão** na lâmina, na tampa de inspeção |
| Esmagamento na tampa, na tampa superior, com lesão no braço | Esmagamento **do braço** na tampa superior |
| Queda de material no rodapé, na escada, com lesão na cabeça | Queda de material **do rodapé da escada**, com lesão na cabeça |
| Agarramento nos botões, nos botões, com lesão no corpo inteiro | Agarramento nos botões, com lesão no corpo inteiro |
| Arrastamento na correia, na transmissão de potência, com lesão nas mãos | Arrastamento **das mãos** na correia da transmissão de potência |

O que passou a ser levado em conta:

- **A relação do componente com o evento.** Contato (a lâmina que amputa),
  origem (o material que cai do rodapé) ou lugar (a queda no acesso).
- **A preposição da parte do corpo muda com o evento**: amputação **da** mão,
  mas corte **no** pé.
- **Componente que repete o local é descartado** — "na tampa, na tampa
  superior" virava ruído.
- **"Corpo inteiro" nunca cola no evento** ("Amputação do corpo inteiro" não
  é português de laudo) — volta para o fim como complemento.
- **Locais que são posição** ("inferior", "início", "lateral") não aceitam o
  encadeamento: "na esteira, no início", não "na esteira do início".
- **Gênero de palavra feminina terminada em "-e"**: "**nas** partes móveis",
  não "nos partes móveis".
- **A descrição passou a derivar do nome.** Eram duas montagens paralelas para
  os mesmos quatro campos, e qualquer ajuste numa precisava ser espelhado na
  outra à mão.
- Evento não classificado (digitado em "Outro") continua com a montagem de
  sempre — a mudança nunca deixa nada pior do que era.

**Para os riscos que já existem:** Configurações → Backup → **"Reescrever as
frases dos riscos"**. Mostra quantos serão afetados e pede confirmação.
**Frase que você digitou por cima nunca é tocada** — só as que o próprio app
tinha montado. Se houver outra pessoa no mesmo projeto, **sincronize antes**:
reescrever altera o carimbo de data, e edições que ainda não chegaram ao
aparelho seriam passadas por cima.

## 25/08/2026 16:28

**Sincronização: o app parou de se confundir com pastas duplicadas na nuvem.**

Ao olhar a pasta real do OneDrive, encontrei o projeto Corteva existindo em
**três pastas ao mesmo tempo**, todas com o mesmo identificador `c268c7`:

| Pasta na nuvem | Áreas dentro |
|---|---|
| `Corteva (c268c7)` | 26 |
| `Corteva A (c268c7)` | 0 (vazia) |
| `Corteva Agriscience (c268c7)` | 34 |

É o mesmo projeto, renomeado ao longo do tempo. Cada renomeação criava uma
pasta nova **sem remover a antiga** — o defeito de endereço corrigido hoje mais
cedo. O estrago histórico já estava lá: **25 das 70 áreas duplicadas, 1.226
arquivos a mais** para o app listar e avaliar a cada ciclo.

E não era só desperdício. A marca que diz "já vi este arquivo, ele tem tanto de
tamanho" é guardada **uma só por item** — a mesma para todas as cópias. Cada
cópia sobrescrevia a marca deixada pela outra, e na varredura seguinte as duas
pareciam ter mudado.

Agora um item tem **um endereço**: entre pastas irmãs de mesmo identificador, o
app escolhe uma e ignora as outras. A escolha é pelo nome que ele calcularia
hoje para o item; não achando, pela pasta com mais arquivos dentro.

**Nada é apagado da nuvem.** As cópias antigas continuam lá, intactas — apenas
param de ser lidas. Isso é de propósito: 75 arquivos existem só nelas (44 com
foto) e 79 são maiores que os da pasta atual. Antes de qualquer limpeza, esse
conteúdo precisa ser conferido.

## 25/08/2026 14:26

**Correção dos carimbos de versão.**

O número da versão existe para uma coisa só: conferir, olhando o rodapé de
Configurações, qual versão um aparelho está rodando. Nas publicações de hoje
entre 12:20 e 15:35 esse número foi escrito de cabeça em vez de lido do
relógio, e foi ficando cada vez mais adiantado — até 74 minutos. Na prática
isso tirou do número a única serventia que ele tem.

Nada no funcionamento do app mudou nesta versão. O carimbo volta a ser a hora
real, e a tabela acima faz a correspondência para quem estiver com um número
antigo na tela.

---

## 25/08/2026 15:35

**Recuperação por partes, e pontos de restauração protegidos.**

Duas mudanças, as duas nascidas da mesma pergunta: *"se der errado, dá para
voltar?"*

**1. Devolver as fotos em duas etapas.** Agora há dois botões: **"só o que foi
criado nos últimos 7 dias"** e **"o projeto inteiro"**. Numa operação que mexe
em centenas de itens de uma vez, poder testar num pedaço pequeno, conferir na
tela que as fotos voltaram certas, e só então soltar o resto vale mais do que
a pressa.

**2. O app parou de descartar pontos de restauração enquanto houver foto
perdida.** Um ponto não é só uma cópia de segurança: ele é a **única coisa que
segura as fotos que sumiram do resto do aparelho** — a limpeza de órfãs nunca
remove foto referenciada por um ponto. Só que o teto normal é de 8 pontos, e o
app cria um sozinho a cada abertura depois de 4 horas. Bastavam algumas
aberturas do app para os pontos mais antigos — as fontes das perdas mais
antigas — irem embora em silêncio, no exato momento em que eram mais
necessários. Enquanto houver item marcado com foto perdida, o teto sobe para
20 e nenhum ponto antigo é descartado. Volta ao normal sozinho quando as
fotos forem recuperadas. Custa quase nada: cada ponto guarda **referências**
às fotos, não as fotos.

## 25/08/2026 15:05

**Recuperação de fotos agora trabalha em lotes.**

A versão 14:30 carregava, de uma vez só na memória, os arquivos de **todas** as
fotos citadas em **todos** os pontos de restauração — num acervo de campo, algo
como 2 GB de imagem na memória de um celular. É exatamente o mesmo erro que
travou o Safari na exportação do backup pela manhã: corrigi o sintoma lá e
repeti a causa aqui.

O que mudou:

- **A prévia não carrega foto nenhuma.** Ela usa o índice de chaves do banco
  (só os identificadores, sem os arquivos) para responder "esta foto ainda
  existe aqui?". Fica instantânea e não pesa nada, mesmo com milhares de fotos.
- **A devolução processa 20 itens por vez.** Cada lote lê só os seus próprios
  arquivos, grava e libera antes do seguinte. O pico de memória deixa de
  crescer com o tamanho do acervo — e, se algo interromper no meio, **o que já
  voltou está gravado**.
- A tela mostra o andamento ("Devolvendo fotos… 120 de 486 itens").

Também ficou explícito um comportamento que estava implícito: **quando não há
nada para devolver, o quadro vermelho permanece.** Apagar o espaço vazio
deixaria o cartão bonito e a perda invisível — que é exatamente o silêncio que
fez este problema demorar semanas para aparecer. Só se limpa o que sobra
depois de uma recuperação de verdade.

## 25/08/2026 14:30

**Recuperar fotos perdidas, sem desfazer nada.**

A faxina defeituosa apagava as fotos que o app (lido num instante errado) não
reconhecia como suas — **mas nunca apagou foto protegida por um ponto de
restauração**. Ou seja: boa parte das fotos que sumiram da tela continua
dentro do aparelho, presa nos pontos, sem nenhuma tela que as mostre.

Restaurar um ponto inteiro traria as fotos de volta e **levaria junto todo o
trabalho feito depois dele**. A recuperação faz o contrário: entra nos pontos,
pega **só as fotos** e devolve aos espaços vazios.

Em **Configurações → Backup → "Procurar e devolver fotos perdidas"**. Antes de
mexer em qualquer coisa ela mostra quantas fotos encontrou e pede confirmação.

Três garantias:

- **Nunca substitui uma foto que já está boa.**
- **Nunca reduz** a quantidade de fotos que o item já tem.
- **Não toca no carimbo de data.** Isso importa quando duas pessoas trabalham
  no mesmo projeto: o carimbo é o que decide quem vence na sincronização, e
  mexer nele faria a versão do celular passar por cima do texto que a outra
  pessoa está editando no escritório. Para as fotos recuperadas subirem, o
  app marca apenas "fotos pendentes" — sobe o pacote de fotos, o texto fica
  onde está.

Se alguma foto não puder voltar (o arquivo também sumiu do aparelho), o item
continua marcado e **não sobe** — assim o arquivo que está na nuvem, que ainda
pode ter essa foto embutida, não é regravado por cima.

## 25/08/2026 13:45

**Urgente: o aparelho que perdeu fotos parava de destruir a cópia da nuvem.**

As fotos que sumiram do celular **continuam existindo na nuvem**, embutidas
dentro dos próprios arquivos de texto de cada item (formato antigo,
monolítico). Só que o app estava apagando essa última cópia sozinho, por duas
portas:

1. **Regravando o arquivo.** Ao sincronizar um item cuja foto local virou
   vazia, o app subia a versão de agora — sem foto — por cima do arquivo da
   nuvem que ainda tinha a foto dentro.
2. **Contaminando o outro aparelho.** Uma lista de fotos danificada mantém o
   *tamanho* e perde o *conteúdo*: vira `[vazio, vazio]`. O app testava só o
   tamanho ("tem 2, então tem foto") e mandava esse pacote vazio substituir as
   fotos **boas** de quem recebesse. O aparelho danificado apagava as fotos do
   aparelho saudável — justamente a cópia de onde elas podem voltar.

O que mudou:

- Ao ler os dados, o app **marca os itens cuja foto não foi encontrada**, no
  único momento em que isso ainda é visível (antes de a referência virar
  vazio). A marca é só do aparelho e nunca vai para a nuvem.
- **Item marcado não sobe.** O arquivo da nuvem fica intacto, com a foto
  dentro, esperando a recuperação. O preço é uma edição de texto demorar a
  chegar ao outro aparelho; o preço do contrário é foto de campo apagada para
  sempre.
- **A marca não se apaga sozinha** — só sai quando as fotos voltarem de fato.
- **Um pacote de fotos nunca reduz** a quantidade de fotos reais de quem
  recebe. Pode acrescentar ou trocar por fotos de verdade; não pode esvaziar.
  Isso também destrava a recuperação: uma lista só de espaços vazios agora
  conta zero fotos reais, então aceita as fotos de volta.

## 25/08/2026 13:10

**Sincronização: renomear um item reenviava a árvore inteira, sem parar.**

O endereço de cada arquivo na nuvem é montado com o **nome legível** de cada
nível. O nome do equipamento, por sua vez, sai de "nome, ou descrição se o
nome estiver vazio" — ou seja, muda quando qualquer um dos dois é preenchido
ou corrigido.

Quando o nome mudava, o endereço calculado deixava de bater com o endereço
gravado. O app concluía "este item mudou de lugar", **apagava a cópia antiga
na nuvem e subia tudo de novo** — o item e todos os filhos dele. Com dois
aparelhos, isso nunca terminava: cada um recalculava o nome com o que sabia,
via o endereço do outro como errado, apagava e reenviava; o outro fazia o
mesmo de volta no ciclo seguinte.

Era isso que aparecia no histórico como o mesmo arquivo subindo duas vezes no
mesmo minuto (uma linha sem tamanho, que é a cópia antiga sendo apagada, e
outra logo abaixo com o tamanho real), em equipamentos que ninguém tinha
tocado — e é uma das causas da fila de sincronização que nunca zerava.

Agora os endereços são comparados pelo **identificador**, não pelo nome.
Mesmo identificador = mesmo lugar, só o rótulo mudou: o arquivo fica onde
está e nada é reenviado. Mudança de pai de verdade (mover um equipamento de
área) continua movendo o arquivo, como antes.

O único efeito colateral é a pasta na nuvem manter o nome antigo depois de
uma renomeação. Isso é cosmético: o app sempre localizou as pastas pelo
identificador, nunca pelo texto.

## 25/08/2026 12:20

**Correção: no iPhone, as fotos nunca subiam sozinhas.**

Para decidir se podia enviar fotos, o app perguntava ao navegador em que tipo
de rede o aparelho estava. **O Safari do iPhone nunca responde essa pergunta**
— a Apple não implementa essa função, e não é algo que este app possa
contornar. O código tratava o "não sei" como "não é Wi-Fi".

Na prática, no iPhone a foto só subia quando alguém tocava em "Sincronizar
agora". Um dia inteiro de levantamento com o aparelho no Wi-Fi terminava com
todas as fotos paradas no celular — e nada na tela dizia que estavam
bloqueadas. Junto com o defeito da faxina (versão anterior), foi assim que um
dia de trabalho se perdeu: as fotos nunca saíram do aparelho, e no aparelho
estavam sendo apagadas.

O que mudou:

- **Enviar:** foto agora segue a mesma regra do texto — sobe em qualquer
  conexão, sem depender de o app adivinhar o tipo de rede. Trabalho de campo
  sem cópia na nuvem é trabalho que pode se perder; entre gastar alguns MB de
  dados e arriscar o levantamento do dia, o app envia.
- **Receber** continua exigindo a chave "Estou no Wi-Fi agora": receber é
  comodidade, não proteção de trabalho, e são dezenas de MB de uma vez.
- O aviso de consumo de dados na sincronização manual **parou de aparecer em
  toda sincronização** (no iPhone ele aparecia sempre, inclusive no Wi-Fi do
  escritório, porque se baseava naquela mesma pergunta sem resposta). Agora só
  aparece acima de 20 MB, e não afirma mais em que rede o aparelho está — o
  app não tem como saber isso.
- A tela de Backup foi reescrita para dizer a verdade: o que depende da chave
  de Wi-Fi (receber) e o que não depende (enviar).

## 25/08/2026 11:35

**Correção urgente: fotos de campo podiam ser apagadas sozinhas.**

Cada foto é guardada em duas partes dentro do aparelho: o cadastro (que sabe
que existe uma foto ali) e o arquivo da foto em si, guardado à parte. De
tempos em tempos o app faz uma faxina que apaga arquivos de foto que não
pertencem mais a nenhum item — fotos de coisas excluídas, que só ocupariam
espaço.

Essa faxina decidia o que apagar olhando os dados **que estavam na tela
naquele instante**. Só que ela roda em segundo plano e demora alguns
instantes para terminar. Nesse intervalo, os dados da tela podem ter sido
trocados inteiros — é o que acontece toda vez que o app abre (ele começa
vazio e só se enche quando termina de ler o aparelho), ao voltar para o app
pelo histórico do navegador, e ao restaurar um ponto. Pegando esse instante
vazio, **todas** as fotos pareciam não pertencer a nada — e eram apagadas de
vez.

As fotos mais antigas escapavam por estarem em algum ponto de restauração.
As tiradas **depois do último ponto** — ou seja, as do dia de trabalho em
campo — não tinham proteção nenhuma. Foi assim que fotos de levantamento se
perderam.

O que mudou:

- A faxina passa a conferir os dados **gravados no aparelho**, que nunca
  estão pela metade, em vez dos dados da tela. Continua somando tudo mais que
  possa segurar uma foto: os dados da tela, os pontos de restauração e o
  formulário ainda não salvo.
- **Na dúvida, não apaga.** Se não conseguir ler os dados gravados, a faxina
  inteira desiste e fica para a próxima.
- **Disjuntor:** se de uma vez só quase todo o banco de fotos parecer
  descartável, a faxina se cancela — isso nunca é normal.
- **Foto que não abre passa a se identificar na tela**, com moldura vermelha
  e o aviso "Foto não encontrada neste aparelho — refotografe". Antes virava
  um quadro cinza vazio, que em campo se confunde com "ainda não fotografei
  aqui" — por isso o problema só aparecia semanas depois, no escritório,
  quando já não dava para voltar ao local.

## 22/08/2026 16:51

Importar dados de plaqueta lidos fora do app.

Modelo, marca, nº de série, ano de fabricação, capacidade e tensão não são
preenchidos em campo — normalmente são lidos da foto da plaqueta, no
escritório. O app já lê isso por IA de visão (botão "Ler dados da plaqueta
com IA", dentro do cadastro do equipamento). Agora, em **Laudo → IA**,
existe também **"Importar dados de plaqueta (.json)"**, para quando essa
leitura for feita fora do app.

Mesma garantia do botão que já existia: **só preenche o que estiver vazio**
no cadastro. Campo que já tem valor — preenchido em campo ou lido antes —
nunca é sobrescrito.

## 21/08/2026 12:15

Escopo do equipamento passa a identificar a máquina com os campos rotulados.

No cartão **Escopo do equipamento** aparecia uma linha só de texto. Numa
máquina cadastrada apenas com a tag (por exemplo "QD-NDC-02"), não dava para
saber se aquilo era o nome, o código ou a descrição — nem o que faltava
preencher. Agora aparece assim:

> **Equipamento**
> Nome: QD-NDC-02
> Descrição: *não preenchido em campo*
> Tipo: *não preenchido em campo*

O que está em branco é dito em branco, em vez de simplesmente não aparecer —
é assim que se enxerga, na hora de revisar, que a máquina foi cadastrada só
com a tag e por isso a IA não tem do que escrever o escopo. Um botão
**Editar equipamento** leva direto ao cadastro, sem sair do laudo. O texto que
vai para o laudo continua sendo nome + descrição, como antes.

**Corrigido junto:** os atalhos "Editar tarefa" (no alerta de Frequência/Nº de
pessoas) e "Editar a tarefa"/"Editar a máquina" (no menu ⋮) podiam não abrir
nada, sem mensagem nenhuma. As telas de cadastro só localizam o item dentro do
projeto "atual", e a aba Laudo nunca definia isso — bastava entrar direto no
Laudo para o botão ficar mudo. Agora todos os atalhos passam pelo mesmo ponto,
que acerta isso antes de abrir.

## 21/08/2026 12:06

Importar textos do laudo gerados fora do app.

Num projeto grande, a geração dos textos pelo provedor de IA não termina: são
centenas de chamadas e os planos gratuitos cortam por limite de requisições e
cota diária muito antes do fim. Não é defeito do app — é volume.

Agora, em **Laudo → IA**, existe **"Importar textos do laudo (.json)"**. Ele
carrega textos escritos fora do app e os coloca no campo certo de cada
equipamento, tarefa e risco.

Três regras que fazem disso uma ajuda e não um risco:

- Os textos entram como **sugestão aguardando sua decisão**, exatamente como
  os que a IA gera. Nada vai para o laudo sem você aprovar na tela de revisão.
- Campo que você **já aplicou, editou ou recusou nunca é tocado**. Importar o
  mesmo arquivo duas vezes não duplica nem sobrescreve nada.
- A importação não encosta em **nenhum dado de campo** — nome, descrição,
  fotos e HRN ficam como estão.

Ao final, a tela informa quantos textos entraram, quantos foram pulados por já
terem sua decisão e quantos não têm item correspondente neste aparelho.

## 21/08/2026 11:36

Escopo do equipamento passa a mostrar o nome da máquina.

Na revisão do laudo, o campo **Escopo do equipamento** mostrava em "Seu texto
de campo" apenas a *Descrição (opcional)* da máquina — que em campo é usada
para o código do ativo, tipo "CNV-002". Um código sozinho não diz que
equipamento é, e era ele que ia para o laudo enquanto a IA não tivesse gerado
o texto.

Agora aparece o **nome da máquina** (o primeiro campo que você preenche no
cadastro) com a descrição como complemento:

> Mesa que alimenta a CV-3404 — CNV-002

Quando a máquina não tem descrição, vale só o nome; quando os dois são a
mesma coisa, não se repete. **Nada do que foi preenchido em campo muda:** o
texto do escopo tem coluna própria e não sobrescreve a Descrição da máquina,
que continua indo para a coluna do inventário como sempre.

A IA já recebia nome e descrição juntos na hora de gerar — quem estava
desencontrado era a tela e o texto que ia para o laudo.

## 21/08/2026 09:40

Corrigido: risco excluído num aparelho voltava a aparecer — e chegava a
reaparecer sozinho na nuvem.

Relatado como "riscos excluídos em outro dispositivo ficando duplicados".
Havia uma causa só, com três efeitos encadeados: quando você apagava um
risco, a marca de "apaguei isto de propósito" ficava **somente no aparelho
que apagou**. Nos outros:

1. o risco continuava lá, porque eles nunca ficavam sabendo da exclusão;
2. pior — cada um deles tem uma rotina que confere se o que ele já enviou
   continua na nuvem, para reenviar o que porventura tenha falhado. Essa
   rotina não sabia distinguir "meu envio falhou" de "outro aparelho apagou
   isto", e nos dois casos reenviava. O risco excluído **voltava para a
   nuvem**;
3. dali em diante, qualquer aparelho novo recebia o risco excluído como se
   fosse normal.

Agora a marca de exclusão viaja junto com o resto: quando você apaga algo,
os outros aparelhos removem aquele item na sincronização seguinte, e a
rotina de reenvio deixou de ressuscitar o que foi apagado.

**Suas exclusões antigas também são limpas.** O aparelho onde você apagou
guarda essas marcas por 120 dias — assim que ele sincronizar depois desta
atualização, os outros se acertam sozinhos, sem você precisar apagar de
novo. O que foi apagado há mais de 120 dias, ou com o OneDrive
desconectado, não tem registro em lugar nenhum: nesses casos basta apagar
uma vez mais e agora fica.

### Três travas para nada ser perdido no caminho

Como esta correção **remove** itens, ela foi construída em torno de não
apagar trabalho de ninguém:

- **Quem editou depois da exclusão vence.** Se alguém apagou um risco mas
  você escreveu nele depois, o seu texto fica — e volta a valer inclusive
  no aparelho que tinha apagado.
- **Um item salvo salva o ramo inteiro.** Se apagaram uma área e havia um
  único risco lá dentro editado depois, a área inteira (com máquina e
  tarefa) sobrevive. Laudo em andamento não vai junto.
- **Exclusão grande não acontece sozinha.** Se chegar uma exclusão que
  limparia boa parte do projeto, a sincronização automática não obedece:
  ela avisa e espera você conferir em "Sincronizar agora".

Toda remoção feita por esse caminho fica registrada no histórico de
sincronização, com o motivo — dá para conferir depois o que saiu e por quê.

## 20/08/2026 22:32

Corrigido: nome digitado em "Outra tarefa (especificar)" sumia da revisão do laudo.

Reportado pelo usuário: ao criar uma tarefa e digitar um nome próprio em
"Outra tarefa (especificar)" (por exemplo "Realizar o teste de
plantabilidade"), sem preencher também a "Descrição (opcional)" da tarefa,
a Descrição da tarefa na revisão do laudo aparecia como "(nada escrito em
campo)" — como se nada tivesse sido informado, mesmo o nome já dizendo o
que a tarefa é.

Agora, quando a nota de campo (opcional) está vazia, "Seu texto de campo"
usa o nome da tarefa como foi digitado ou escolhido — vale tanto para
"Outra tarefa (especificar)" quanto para as tarefas da lista fixa. Se você
escrever alguma coisa na nota de campo, ela continua valendo por cima do
nome, como sempre foi.

## 20/08/2026 13:31

Dá para editar área, equipamento, tarefa e risco sem sair da página do Laudo.

Antes, se faltasse algo — por exemplo Frequência ou Nº de pessoas na tarefa,
que entram direto na conta do HRN — a tela só avisava em vermelho e dizia
"edite a tarefa para preencher". Não havia como agir dali: era preciso sair
do Laudo, voltar ao cadastro em campo, achar a tarefa certa e só depois
retornar para conferir se o número mudou.

Agora:

- Cada alerta vermelho de Frequência ou Nº de pessoas ganhou um botão
  **Editar tarefa** — abre a mesma tela de edição usada no cadastro em
  campo, você preenche e salva sem sair do Laudo. O HRN recalcula na hora.
- O menu "⋮" de cada linha do Laudo (o mesmo que já tinha "Editar o risco",
  "Copiar" e "Excluir") ganhou três opções novas: **Editar a tarefa**,
  **Editar a máquina/ativo** e **Editar a área**. Cobre o pedido de poder
  mexer em qualquer nível — área, equipamento, tarefa ou risco — direto da
  revisão do laudo.

Nenhum formulário foi duplicado: os atalhos abrem exatamente as mesmas
telas de edição do cadastro em campo, então tudo que já funciona lá (fotos,
sugestão de tipo de equipamento, geração de descrição com IA) continua
valendo igual quando aberto a partir do Laudo.

## 19/08/2026 19:02

Chave de IA por provedor, com troca automática quando o limite de uso acaba,
e link direto para gerar a chave.

Antes, o app guardava **uma única chave de IA**, sempre a do provedor
selecionado no momento. Ao trocar de provedor (por exemplo, do Google Gemini
para o Groq) a chave anterior se perdia da tela — era preciso ir ao site do
provedor, copiar a chave de novo e colar no app toda vez que fosse alternar.

Agora:

- **Cada provedor guarda a própria chave.** Dá para configurar Google Gemini,
  Groq, OpenAI, Claude (Anthropic) e Personalizado todos de uma vez — trocar
  de provedor no seletor não apaga nem mistura nenhuma chave. Um aviso na
  tela ("Chaves salvas: ✓ Google Gemini · — Groq · ...") mostra de relance
  quais já estão configuradas.
- **Quando o provedor atual esgota o limite de uso (erro 429), o app troca
  sozinho** para outro provedor que já tenha chave salva, e retoma o mesmo
  pedido nele — sem precisar perceber o erro, abrir Configurações e trocar à
  mão. A troca fica valendo (não volta a insistir no provedor esgotado) até
  ele também esgotar.
  - Por segurança, **só entra na troca automática por causa de limite de
    uso (429)** — chave recusada ou pedido inválido não trocam de provedor
    sozinhos, porque trocar não resolveria e esconderia um erro de
    configuração que precisa ser corrigido na chave.
  - **Por padrão, só alterna entre provedores gratuitos** (Google Gemini e
    Groq) — o app nunca passa a gastar dinheiro do seu bolso sem avisar.
    Incluir os provedores pagos (OpenAI, Claude) na troca automática é opção
    explícita, com interruptor próprio em Configurações → IA, desligado até
    você ligar.
- **O link "onde gerar esta chave" agora é clicável** — abre o site do
  provedor direto numa aba nova, em vez de precisar copiar o endereço à mão
  para o navegador.

A configuração continua sincronizando pelo OneDrive entre seus aparelhos,
agora com um cuidado a mais: a chave (e o carimbo de "quando foi salva") de
cada provedor viaja separadamente, então salvar a chave do Gemini num
aparelho e a do Groq em outro não faz uma apagar a outra quando os dois
sincronizarem.

## 19/08/2026 12:43

Montador de risco alinhado aos nomes novos do Grau do Dano.

Na entrega anterior, dois graus passaram a ter nome mais descritivo. Isso
deixou uma incoerência à vista no montador de risco: as palavras
"Laceração" e "Contusão" passaram a aparecer no nome dos graus **mais
leves**, mas os eventos com esses mesmos nomes continuavam sugerindo
"Fratura osso menor". Quem escolhesse o evento "Laceração" recebia como
sugestão um grau que nem menciona laceração, enquanto outro menciona.

Corrigido:

| Evento escolhido | Grau sugerido antes | Grau sugerido agora |
|---|---|---|
| Laceração | Fratura osso menor (2) | Corte / Laceração (0,5) |
| Contusão | Fratura osso menor (2) | Arranhão / Escoriação / Contusão (0,1) |

**Isso muda a pontuação sugerida, e só vale para risco novo.** Risco já
preenchido continua exatamente com o grau que você avaliou — o app só
preenche esse campo quando ele está em branco, então nada foi
reclassificado para trás.

Os agravamentos por parte do corpo continuam funcionando igual: laceração
ou contusão nos olhos continuam puxando para "Perda de membro, visão ou
audição", como antes.

---

## 19/08/2026 10:29

Grau do Dano com descrição mais completa, sem mexer em nenhum risco já
preenchido.

Dois graus passaram a ter o nome mais descritivo:

| Antes | Agora | Pontuação |
|---|---|---|
| Arranhão | Arranhão / Escoriação / Contusão | 0,1 (a mesma) |
| Corte | Corte / Laceração | 0,5 (a mesma) |

Os outros cinco continuam iguais, e a escala de pontuação não mudou em
nada: 0,1 · 0,5 · 2 · 4 · 6 · 10 · 15.

**Por que isso exigia cuidado.** O texto do grau não é só um rótulo na
tela: é ele que fica gravado dentro de cada risco e é por ele que o app
acha a pontuação. Trocar o texto na tabela faria todo risco já preenchido
apontar para um grau que não existe mais — o HRN cairia para "não
preenchido" e o seletor apareceria em branco em mais de mil riscos.

Reescrever o campo em cada risco resolveria, mas marcaria todos como
alterados e jogaria a árvore inteira de volta na fila de sincronização —
caro e arriscado, ainda mais agora. Então o app passou a **aceitar o nome
antigo e mostrar o novo**, convertendo no momento da leitura. Nada é
gravado: o dado no aparelho e na nuvem continua exatamente como está, e o
nome antigo some sozinho na próxima vez que você escolher o grau naquele
risco.

**Onde o texto novo já aparece:** no seletor do cadastro em campo, no
seletor da revisão do laudo, na Avaliação HRN, na sugestão automática do
montador de risco, na severidade do Nível de desempenho requerido (PLr) e
nas exportações de Excel e impressão.

**Montador de risco.** Os eventos "Corte" e "Projeção de partículas"
passaram a sugerir "Corte / Laceração" — a mesma pontuação de antes (0,5),
só com o nome atualizado.

---

## 19/08/2026 09:39

Corrigido um segundo cronômetro de segurança — o que fazia a sincronização
falhar **mesmo com a página aberta**.

Existiam dois. O primeiro (corrigido às 08:41) mede tempo sem avanço. O
segundo, que eu não tinha visto, media o **tempo total** desde o início e
encerrava qualquer sincronização com mais de 50 segundos assim que a aba
voltasse para a frente. Num projeto de mais de mil itens e dezenas de MB,
passar de 50 segundos é o normal — então bastava alternar de aba um instante
e voltar para matar uma sincronização perfeitamente saudável.

Pior: a correção anterior tornou isso mais frequente. Como a sincronização
deixou de ser morta em segundo plano, ela passou a durar mais — e a cair
nesta segunda trava com mais frequência. Foi por isso que a impressão foi de
piora.

Agora este cronômetro também mede **tempo sem avanço**. O que ele existe para
resolver (o congelamento do aparelho, em que a execução para de verdade)
continua sendo detectado, porque nesse caso o avanço também para. Uma
sincronização longa e saudável não é mais interrompida.

A mensagem também mudou: ela afirmava "o aparelho ficou em segundo plano",
o que era informação errada para quem estava com a página aberta o tempo
todo. Agora diz apenas que a sincronização parou de responder.

**Sobre a correção anterior (09:17).** Ela funcionou. No diagnóstico seguinte,
as falhas por limite de requisições foram a zero, a fila da nuvem esvaziou, e
as 22 correções automáticas registradas foram todas no mesmo instante — o
acúmulo antigo se resolvendo de uma vez. A sincronização seguinte, cinco
minutos depois, não gerou nenhuma correção nova.

---

## 19/08/2026 09:17

Encontrada e corrigida a causa da sincronização que nunca terminava.

**O que estava acontecendo.** Para saber o que já está salvo na nuvem, o app
lista as pastas do OneDrive. Quando a listagem de uma pasta falhava — limite
de requisições da Microsoft, oscilação de rede, sessão — o app anotava
**"pasta vazia"**, que é indistinguível de uma pasta que realmente não tem
nada. Ou seja: "não consegui ver" virava "não tem nada lá".

Em seguida, a conferência automática percorria os itens do aparelho, não
encontrava os arquivos daquelas pastas na foto que tinha em mãos, e concluía
o oposto da verdade: *"faltava na nuvem — reenvio agendado"*. Ela então
apagava o registro de envio daqueles itens, e eles voltavam para a fila como
se nunca tivessem subido.

O reenvio gerava mais requisições, que geravam mais recusas por limite, que
faziam mais pastas voltarem "vazias", que geravam mais reenvios. **Um ciclo
que se alimenta sozinho** — por isso a sincronização nunca terminava, num
notebook onde ninguém cria itens novos, e por isso o histórico mostrava
equipamentos antigos subindo de novo e o mesmo arquivo enviado duas vezes
em poucos segundos.

**O que mudou.** Toda falha de listagem agora é registrada como falha, não
como pasta vazia. E quem tira conclusões a partir da foto da nuvem passou a
exigir uma foto completa: com a varredura furada, a conferência não apaga
registro nenhum — espera a próxima, que costuma vir inteira. O índice da
nuvem também deixou de ser guardado quando a varredura falha (antes, uma
falha momentânea contaminava as decisões pelas 24 horas seguintes).

A autocura de verdade continua existindo: se um arquivo realmente sumiu da
nuvem, ele continua sendo reenviado. O que mudou é que agora ela só age com
a informação completa na mão.

---

## 19/08/2026 08:41

Sincronização deixa de ser interrompida quando você troca de aplicativo — e
o que já baixou não precisa mais ser refeito.

**O que estava acontecendo.** Havia um cronômetro de segurança: se a
sincronização passasse 90 segundos sem nenhum avanço, o app concluía que
tinha travado e a interrompia. Isso existe para o caso de a conexão morrer
de vez. Só que, quando a janela do app sai da frente (você troca de
aplicativo ou minimiza), o navegador passa a segurar os temporizadores da
página — as pausas de 0,2 segundo entre um item e outro viram quase um
minuto cada. A sincronização continuava andando, só que devagar; passava
dos 90 segundos sem avanço aparente e era morta pelo próprio cronômetro
de segurança. Não era falha de rede: era o vigia disparando à toa.

Agora, com a janela fora da frente, o cronômetro fica de sobreaviso em vez
de desistir — ele volta a valer assim que você retorna ao app. Travamento
de verdade continua sendo detectado normalmente.

**O que já baixou não é mais refeito.** A lista de pacotes de fotos que
faltam encolhia só na memória e só era gravada no disco no fim do lote
inteiro. Fechar o app no meio de um lote de 18 pacotes fazia reabrir com os
18 de volta na fila — as fotos já estavam salvas, mas o app não sabia
disso e baixava tudo outra vez. Agora essa lista é gravada durante o lote,
no máximo a cada 4 segundos.

**Correção da barra de progresso.** Na fase de recebimento o app não sabe
de antemão quantos itens virão (cada passada descobre uma camada nova).
A barra aparecia cheia nessa fase, dando a impressão de "concluído mas
travado". Voltou a ser a barra animada de "andando", que é o que a fase
realmente é.

---

## 19/08/2026 08:09

Página de Backup reorganizada: um painel só, com o que falta em tamanho e
em tempo, e o erro à vista quando houver.

**O problema.** A página tinha nove seções que ficavam alternando de
assunto — Sincronização, Backup, Sincronização, Backup — com "Aparência"
no meio, sem pertencer a nenhum dos dois. E, dentro da parte de
sincronização, havia **quatro** blocos de informação empilhados, cada um
criado numa investigação diferente e nenhum removido depois. Sobrava
informação e faltava resposta: nenhum deles dizia direto "falta muito?".

**O que mudou.** Os blocos viraram **um cartão só**, no topo, respondendo
na ordem em que a pergunta aparece:

1. está fazendo alguma coisa agora? (com barra e porcentagem)
2. quanto falta — em itens, em MB e em **tempo**
3. deu erro? qual foi, em qual arquivo e quando

A estimativa de tempo é nova. Ela usa a velocidade **medida neste
aparelho, nesta rede** — a diferença entre o Wi-Fi do escritório e o 4G da
fazenda é grande demais para chutar. Enquanto o app ainda não tiver medido
nada, ele mostra só o tamanho e não inventa um tempo.

O erro também é novo ali: antes era preciso abrir o diagnóstico para
descobrir o motivo de uma falha. Agora ele aparece no próprio cartão, com
a frase que explica que o item continua na fila e nada foi perdido.

**Reorganização.** As seções agora vêm agrupadas por assunto: primeiro
tudo de **Sincronização** (situação, botão, fotos e dados, conta), depois
tudo de **Backup** (pasta, arquivo .json, pontos de restauração), e por
último **Dados**. "Alto contraste" foi para a tela de Configurações.

**Nada foi removido.** O histórico de transferências e o diagnóstico
detalhado continuam iguais — só passaram a ficar recolhidos, a um toque de
distância, em vez de ocupar a tela o tempo todo. Também foi corrigido um
detalhe antigo: tamanhos pequenos apareciam como "0.0 MB" e agora aparecem
em KB.

---

## 19/08/2026 07:51

Correção de um detalhe da entrega anterior, encontrado ao investigar o
conflito de posição.

Quando o mesmo item é movido para lugares diferentes em dois aparelhos, a
nuvem fica com duas cópias dele, em endereços diferentes. A anotação nova
criada ontem procurava o item pela árvore inteira — então, ao ler o arquivo
da cópia abandonada, ela encontrava o item (no endereço certo) e anotava o
endereço **errado**. Agora a busca desce pelo caminho que o próprio arquivo
informa: a cópia abandonada simplesmente não é reconhecida, que é o
comportamento correto.

Sem efeito visível no uso normal — é uma correção de precisão em quem só
tem duas cópias do mesmo item na nuvem.

---

## 18/08/2026 22:10

Corrigido o defeito de fundo da sincronização: aparelho que não criou nada
reenviando tudo para o OneDrive.

**O que estava acontecendo.** O app tinha duas memórias separadas
respondendo à mesma pergunta. Na hora de receber, ele perguntava "eu já
tenho este arquivo?". Na hora de enviar, perguntava "eu já enviei este
arquivo?" — e consultava outro lugar. Quando as duas discordavam, dava o
pior resultado possível: o recebimento via o arquivo, concluía "já tenho,
pulo" e ia embora **sem anotar nada**; o envio olhava o mesmo item, não
achava anotação nenhuma, concluía "nunca mandei isto" e mandava a árvore
inteira de volta para a nuvem — com fotos, gastando dados móveis, num
aparelho onde ninguém tinha criado nada.

**Quando isso acontecia.** Sempre que o aparelho tinha os dados mas perdia
o caderno de anotações: ao restaurar um backup (o caderno é de propósito
deixado de fora do backup, por ser de cada aparelho), ao limpar os dados do
navegador, ao reinstalar, ou ao trocar de navegador.

**Por que as tentativas anteriores não pegaram.** Já existiam quatro
proteções para isso, mas todas dependiam de um índice da nuvem que também
fica de fora do backup, vence em 24 horas e só é montado pela sincronização
**manual**. O ciclo automático — o que dispara sozinho dois minutos depois
de abrir o app — não tinha nenhuma delas. A proteção chegava depois do
estrago.

**O que mudou.** Quando não há anotação sobre um arquivo, o app deixa de
tratar isso como "não mudou" e passa a tratar como o que realmente é: "não
sei". Aí ele confere o arquivo de texto (poucos KB — as fotos viajam à
parte e não entram nessa conta) e, se estiver igual ao que já existe aqui,
**anota e pronto: nada é enviado**. O caderno se reconstrói sozinho, de
graça. Além disso, enquanto a primeira conferência não termina, o envio
automático espera — para não sair mandando coisa antes de saber o que já
está na nuvem.

**Proteção contra perder trabalho de campo.** O app nunca considera um item
sincronizado só porque o tamanho do arquivo bateu: dois textos diferentes
podem ocupar exatamente os mesmos bytes. Se este aparelho tiver uma edição
mais nova que a da nuvem, ela é preservada e continua na fila para subir —
isso está travado por teste automático.

**O que esta entrega não resolve.** Continua valendo a limitação já
conhecida: quando o mesmo item é movido para lugares diferentes em dois
aparelhos, a sincronização não sabe decidir sozinha qual posição vale.

---

## 18/08/2026 15:00

Geração de textos pela IA mais rápida: descrição do risco, mitigação
existente e solução agora são pedidas ao mesmo tempo, não uma atrás da
outra.

Até agora, para cada risco, o app pedia a descrição do risco, depois
esperava a resposta pra pedir a mitigação existente, e só depois disso
pedia a solução — três idas e voltas sequenciais. Como nenhum desses
textos depende do que os outros vão gerar (cada um parte só do que foi
preenchido em campo), os 3 passam a ser pedidos juntos, do mesmo jeito
que o app já fazia para o nome e o escopo do equipamento. Na prática,
esperar as 3 respostas ao mesmo tempo é bem mais rápido do que esperar
uma de cada vez — o ganho é maior quanto mais riscos o laudo tiver.

O restante continua igual: o que já tinha sido aprovado antes é
reaproveitado na hora, sem gastar uma chamada nova, e a parada automática
depois de falhas seguidas (da entrega anterior) continua funcionando do
mesmo jeito.

---

## 18/08/2026 14:50

Geração de textos pela IA: quando a chave bate no limite de uso (ou a IA
para de responder por qualquer outro motivo), o app agora para sozinho e
avisa na hora, em vez de continuar tentando os campos um por um até o
fim.

Um usuário relatou que a IA tinha estourado o limite de uso pouco antes
de clicar em "Gerar o que falta", e não tinha certeza se estava
funcionando ou não. O que estava acontecendo: cada campo já tentava até
5 vezes antes de desistir, e o app seguia assim, campo após campo, sem
dar nenhum sinal de que estava tudo falhando — só no final, minutos
depois, é que aparecia o aviso do motivo.

Agora, quando duas tentativas seguidas falham (cada uma já passou pelas
5 tentativas internas de sempre), o app entende que não é um problema
passageiro e para o lote sozinho — o painel de progresso já mostra o
motivo (por exemplo, "limite de uso da IA atingido") enquanto ainda está
rodando, não só depois de tudo terminar. O que já tinha sido gerado até
ali continua salvo normalmente. Uma falha isolada (um soluço de rede,
por exemplo) não aciona essa parada — o app segue tentando os campos
seguintes normalmente.

---

## 18/08/2026 14:30

Cabeçalho do risco, na tela ampla (computador/tablet deitado): fotos
maiores e os 4 selos de campo aplicado.

Nas telas largas (a partir de 900px, o mesmo ponto em que o laudo já
passa a usar duas colunas), as miniaturas de foto do equipamento e do
risco, no topo da revisão de cada risco, ficam com o dobro do tamanho
anterior — mais fáceis de reconhecer sem precisar abrir a galeria. Ao
lado do nome do risco também passam a aparecer 4 selinhos **E T R S**
(Escopo, Tarefa, Risco, Solução) — os mesmos que já apareciam nos
cartões da lista, agora também aqui dentro: verde quando aquele texto
já foi aplicado ao laudo, e nas outras cores de sempre quando ainda
falta gerar, está aguardando decisão ou foi editado. No celular nada
muda — os selos ficam escondidos e as fotos continuam do tamanho de
sempre, para não apertar a tela pequena.

---

## 18/08/2026 12:10

Menu de opções (três pontinhos) nos riscos do laudo: Visualizar, Copiar e
Excluir.

Cada cartão de risco, na lista de revisão do laudo, ganhou um botão de
três pontinhos no canto superior direito. Ele abre um menu com três
opções: **Visualizar / editar o risco** (abre o cadastro do risco, com
botão para voltar sem alterar nada), **Copiar risco** (duplica o risco
dentro da mesma tarefa e já abre a cópia na revisão do laudo, pronta para
editar) e **Excluir risco** (pede confirmação antes de apagar). O mesmo
botão e o mesmo menu também foram colocados dentro da tela de revisão de
cada risco, ao lado dos botões "Gerar" e da galeria de fotos.

Ao testar antes de publicar, as três ações apareciam mas falhavam
silenciosamente quando a pessoa entrava na aba Laudo sem antes passar por
Área → Máquina → Tarefa no cadastro em campo (o caminho normal de quem só
está revisando o laudo, sem editar nada em campo naquela sessão). A causa:
essas ações foram reaproveitadas do menu que já existia no cadastro em
campo, e esse menu original depende de qual projeto/área/máquina/tarefa
está "em aberto" na tela — algo que a aba Laudo nunca precisou marcar até
agora. Corrigido: ao abrir o menu de um risco pela aba Laudo, o app agora
identifica e marca sozinho o projeto/área/máquina/tarefa daquele risco
antes de abrir as opções, então elas funcionam normalmente não importa por
onde a pessoa entrou.

---

## 18/08/2026 11:40

Corrigido o resto do problema da página pulando para o topo ao digitar.

A entrega anterior parou o redesenho que acontecia a CADA TECLA digitada
na descrição da mitigação existente — mas o problema continuava
aparecendo, bem mais raro. A causa que sobrava era diferente: uma
varredura de fundo que roda a cada 2 minutos (sincronização automática,
estimativa de pendente para baixar, estatística de espaço ocupado)
redesenha a tela sozinha quase toda vez que roda, mesmo sem nada
relevante ter mudado. Rodando a cada 2 minutos, é raro coincidir
exatamente com alguém digitando — mas, coincidindo, o campo em que a
pessoa está escrevendo é reconstruído do mesmo jeito, derrubando o
cursor.

Agora, sempre que esse redesenho de fundo aconteceria com o cursor dentro
de uma caixa de texto, ele é adiado — o dado já foi gravado, só a tela
espera até a pessoa sair do campo para se atualizar. Nenhuma ação que
você mesmo faz (aplicar, gerar, salvar) foi afetada — essas continuam
redesenhando na hora, como sempre.

---

## 18/08/2026 10:55

Três mudanças na revisão do laudo, todas sobre os dados preenchidos em
campo aparecerem por completo para a avaliação final do engenheiro.

**Tipo de equipamento e Manual de operação agora aparecem no laudo.**
Esses dois campos são preenchidos no cadastro da máquina, mas não
apareciam em nenhum lugar da revisão — só no inventário (Excel e
impressão). Agora entram no cartão "Plaqueta do equipamento", junto com
Modelo, Marca, Nº de série, Ano, Capacidade e Tensão — o contador passou
de "X/6" para "X/8 campos".

**Frequência e Nº de pessoas sem preenchimento na tarefa ficam em
vermelho.** Existia uma estimativa silenciosa (o app calculava um valor
mesmo sem a tarefa ter frequência ou número de pessoas informado). Agora,
quando falta esse dado, o campo aparece com borda e fundo vermelhos na
Avaliação HRN, com uma frase dizendo o que fazer — sem precisar de nenhum
botão, o vermelho já é o aviso.

**Frequência e Nº de pessoas passam a ser sempre da tarefa, sem exceção.**
Existia uma opção de escolher um valor diferente para UM risco específico,
sobrepondo o da tarefa. Um teste revelou dois riscos da mesma tarefa com
número de pessoas diferente — o app estava se comportando como projetado,
mas não era o que fazia sentido: se dois riscos são da mesma tarefa, o
número de pessoas exposto é o mesmo para os dois. Essa opção foi removida.
O que continua ajustável risco a risco é o **Nível de desempenho
requerido** (PLr/Categoria) — assunto e tabela diferentes.

---

## 18/08/2026 10:10

Corrigida a própria data do número de versão, que tinha ficado errada na
entrega anterior.

O número que aparece no rodapé de Configurações (e nesta lista) é escrito
à mão a cada entrega, com o horário de Brasília. Na virada da meia-noite
de 17 para 18/08, a entrega seguinte foi escrita ainda com a data de
17/08 — publicada de manhã em 18/08, mas com o carimbo do dia anterior.

Sem efeito em nenhuma funcionalidade — só o número mostrado estava errado.
O registro da entrega anterior, logo abaixo, já está com a data corrigida.

---

## 18/08/2026 09:57

Corrigido: digitar na descrição da mitigação existente rolava a página
sozinha.

A caixa "Descrição da mitigação existente (editável)", que virou editável
nesta mesma sessão junto com o checklist, redesenhava a tela inteira a
cada letra digitada. Isso destruía e recriava a própria caixa de texto em
que a pessoa estava escrevendo — derrubando o foco e o cursor, e é isso
que aparecia como a página pulando para baixo sozinha.

Os outros campos de texto do laudo (nome da empresa, cidade, dados da
plaqueta) nunca tiveram esse problema, porque nunca precisaram redesenhar
a tela a cada tecla — só a caixa nova tinha esse comportamento, e só
nela.

O texto continua sendo gravado a cada letra digitada, normalmente — só
não força mais um redesenho da tela inteira para isso.

---

## 17/08/2026 21:25

O checklist de Mitigação Existente agora abre em grupos recolhidos, em vez
de mostrar os cinco grupos inteiros de uma vez.

Proteção física, Dispositivos de segurança, Elétrica e energia, Acesso e
altura e Organizacional — cada um trazia todas as suas opções abertas na
tela o tempo todo, o que deixava a revisão de um risco só bem extensa,
principalmente quando pouca coisa daquele grupo se aplicava.

Agora cada grupo começa fechado, com uma seta. Fechado, mostra só o que já
foi marcado em campo — se nada do grupo foi marcado, ele fica praticamente
invisível, só o nome. Tocar no grupo abre a lista inteira, para marcar mais
opções ou tirar alguma marcada.

---

## 17/08/2026 20:45

"Gerar o que falta" passa a respeitar os filtros de área, equipamento e
tarefa.

O botão já mostrava o número certo — "Gerar o que falta (6)" quando havia
um equipamento escolhido no filtro — mas o clique ignorava esse filtro e
gerava para o laudo inteiro, todas as áreas incluídas na exportação. O
número no botão e o que ele fazia de verdade não batiam: por isso o painel
de progresso apareceu com "de 250" e mostrando uma máquina de outra área,
mesmo com o filtro em uma única máquina.

Agora os dois usam a mesma base. Com um filtro ativo, só o que está
contado no número do botão é gerado. Sem filtro nenhum, continua cobrindo
o laudo inteiro, como sempre foi.

O botão **"Refazer sugestões"** não mudou — ele já avisa no próprio texto
de confirmação que reescreve "todas as linhas", então não tinha a mesma
confusão.

---

## 17/08/2026 20:15

"Pedir um ajuste à IA" agora mostra que está trabalhando, em vez de deixar
você sem saber se funcionou.

O botão "Refazer esta sugestão" só mostrava um aviso rápido ("Pedindo à
IA… aguarde") que passa e some sozinho. Se a resposta demorasse mais que
esse aviso — o que acontece — não sobrava nenhum sinal na tela: parecia
que não tinha acontecido nada.

Agora o próprio botão muda enquanto espera: fica desabilitado, ganha um
ícone girando e conta os segundos — "Pensando… 4s", "Pensando… 5s" — até a
resposta chegar. Funciona nos cinco campos que têm esse recurso (Escopo,
Tarefa, Descrição do risco, Mitigação Existente e Solução).

Não coloquei uma barra de porcentagem: cada pedido desses é uma única
pergunta à IA, não várias etapas — uma porcentagem aqui seria só decoração,
sem nada de real por trás. O contador de segundos é a informação verdadeira
que existe: quanto tempo já se passou.

---

## 17/08/2026 19:20

Cartão "Nível de desempenho requerido" passou a ficar sempre logo abaixo
da "Avaliação HRN", em vez de cair perto de um cartão qualquer.

A tela organiza os cartões da revisão numa grade (2 ou 3 colunas,
conforme a largura da tela). Como HRN e Nível de desempenho eram dois
cartões soltos na mesma grade dos textos maiores, a posição de cada um
dependia de quantos cartões vinham antes — às vezes ficavam lado a lado,
às vezes o Nível de desempenho caía sozinho numa linha, longe do HRN.
Agora os dois viajam grudados: contam como uma única posição na grade, um
embaixo do outro, sempre juntos.

---

## 17/08/2026 18:50

Mitigação Existente ganha as mesmas ferramentas de IA da Solução, e o
checklist agora é editável direto na revisão do laudo.

Antes, para mudar o que está marcado como existente na máquina (que
proteção tem, se atende à norma, o que falta), era preciso sair do laudo e
editar o risco em outro lugar. E não havia nenhuma ajuda da IA nesse
cartão — só em Solução.

Agora o cartão de Mitigação Existente tem:

- O mesmo checklist de sempre (marcar proteções, acrescentar outras,
  dizer se atende à norma, o que falta) — só que editável ali mesmo, sem
  precisar sair da tela;
- Sugestão da IA, com o mesmo texto final, aprovar, editar, copiar de
  outro item e aplicar em vários — os mesmos botões da Solução;
- "Pedir um ajuste à IA", igual à Solução.

A IA aqui tem uma instrução diferente da Solução: ela descreve o que já
existe, sem propor nada novo — é sempre a Solução que propõe a ação. E só
escreve quando há algo marcado; máquina sem nenhuma proteção registrada
não gera texto à toa.

O texto final, uma vez aprovado, vai para o mesmo lugar de sempre no
laudo, no Word e no Excel — nada de coluna nova. E o botão **"Aplicar N"**
no topo do cartão de risco continua contando só os 4 campos de sempre;
para aplicar a sugestão da Mitigação Existente, use o botão dentro do
próprio cartão dela (ou gere tudo de uma vez pela aba IA).

---

## 17/08/2026 16:35

Mitigação existente e Solução agora são dois cartões separados na revisão.

Os dois viviam dentro do mesmo cartão "Solução / Mitigação" — o quadro
cinza do que já existe na máquina, seguido logo abaixo do que você propôs,
da sugestão da IA e do texto final. Na tela pequena do celular, sem uma
separação forte entre os dois, dava a impressão de ser uma coisa só.

Agora são dois cartões brancos distintos, um depois do outro: primeiro
**Mitigação existente na máquina** (só leitura — para alterar, ainda é no
cadastro do risco), depois **Solução**, com tudo que já existia ali: o que
você escreveu em campo, a sugestão da IA, o texto que vai para o laudo, a
biblioteca de medidas e o pedido de ajuste à IA.

O nome do campo também mudou de "Solução / Mitigação" para só **Solução**
— no cartão, nos dois atalhos (Aplicar em vários / Copiar de outro) e no
laudo impresso. Faz mais sentido agora que a Mitigação tem endereço
próprio.

Nada de conteúdo mudou — só a organização visual.

---

## 17/08/2026 15:20

Ícone de informação nos quatro campos do HRN, na revisão do laudo.

O cadastro do risco em campo já tinha um ícone (i) ao lado de "Probabilidade",
que abre uma caixa explicando o que significa cada opção. Na tela de revisão
do laudo — onde os quatro campos (Probabilidade, Frequência, Grau do dano e
Nº de pessoas) podem ser ajustados — não havia nada parecido.

Agora os quatro têm o mesmo ícone. Tocando nele, abre uma caixa com cada
opção e uma frase curta explicando o que ela quer dizer — por exemplo, em
Grau do dano, "Fratura osso maior" ganha a nota "Fratura em braço, perna ou
costela, por exemplo". Frequência e Nº de pessoas, que antes não tinham
nenhum texto de apoio, também passaram a ter.

Esse texto é só ajuda de tela — não entra no laudo impresso nem em nenhuma
exportação.

---

## 17/08/2026 14:10

Corrigido: com mitigação existente marcada, a Solução podia sair errada no
laudo, no Excel e no Word.

Ao investigar por que "Mitigação existente" e "O que você propôs em campo"
apareciam com o mesmo texto na revisão, achei a causa: sempre que qualquer
mitigação era marcada como existente na máquina, o app trocava — em
silêncio — o texto da sua proposta de solução pela descrição do que já
existe. Mesmo que você tivesse escrito uma solução de verdade.

Isso não era só uma confusão na tela. Se ninguém clicasse em Gerar ou
Aplicar naquele item, o texto trocado ia para o laudo, para o Excel e —
neste último caso, de um jeito ainda pior — **o Word já sofria mesmo depois
de aprovado**: ele lê o campo certo, mas o app estava GRAVANDO a solução
aprovada no campo errado, então o Word saía com a proposta antiga, sem a
revisão da IA nem a sua edição.

Agora a Solução é sempre a sua proposta (com ou sem edição/IA), em todos os
lugares. A descrição da mitigação existente só entra como texto da Solução
no caso em que não sobra outra opção: quando nada foi proposto — e nesse
caso a tela já avisa, não esconde.

Nenhuma máquina que já foi exportada precisa ser reaberta por causa disto —
mas se algum laudo já assinado tinha mitigação existente marcada, vale
conferir se o texto da Solução saiu correto.

---

## 17/08/2026 12:40

A caixa "Editar" do laudo não perde mais o que você está digitando.

Ao editar um texto na revisão e a sincronização com o OneDrive chegar em
segundo plano (o app confere a nuvem a cada 2 minutos), a tela era
redesenhada e a caixa voltava para o último texto salvo — o que tinha sido
digitado e ainda não salvo sumia.

Agora o que está sendo digitado fica guardado enquanto a caixa está aberta e
sobrevive a esse redesenho. Só some de fato ao **Salvar**, **Cancelar**, ou
trocar de campo ou de item.

---

## 15/08/2026 17:05

A barra de progresso da IA passa a contar campos, não itens.

Gerando os textos de **um** equipamento com **um** risco, a tela mostrava
"0 de 1" do começo ao fim, virando "1 de 1" só no último instante. Parecia
travado — mas estava escrevendo quatro textos, um por vez, com pausa entre
eles.

Agora a conta é por campo. O mesmo caso mostra **de 4**, andando a cada texto
pronto, e a linha de cima diz o que está sendo escrito naquele momento:
*"Debulhador — descrição do risco"*.

O total é levantado antes de começar, com as mesmas regras da geração: o
escopo sai uma vez por equipamento, a descrição da tarefa uma vez por tarefa,
e risco e solução por linha. Nada que já esteja pronto entra na conta.

Exemplo com dois equipamentos de dois riscos cada: **12 campos** — dois
escopos, duas tarefas e oito textos de risco e solução. Antes mostraria
"de 4", contando só as linhas.

---

## 15/08/2026 16:20

Apagar da nuvem passa a aparecer no histórico de sincronização.

Enviar e receber já ficavam registrados. **Apagar não.** Quando arquivos sumiam
do OneDrive, não havia dentro do app nenhuma forma de saber o que tinha sido
apagado, quando, nem por quê.

Agora cada exclusão entra no histórico com marca própria (**✕**, em vermelho),
o caminho do arquivo e **o motivo**, que diz qual dos dois caminhos foi:

- *exclusão confirmada no aparelho* — alguém excluiu o item no app, e a
  sincronização levou a exclusão para a nuvem;
- *sumiu do aparelho, confirmado na sincronização* — o item desapareceu do
  aparelho sem registro de exclusão, e alguém confirmou na pergunta que a
  sincronização manual faz.

O diagnóstico também passou a nomear a exclusão corretamente, em vez de
chamá-la de "falha ao receber".

**Nada mudou na regra de segurança**, que continua a mesma: a sincronização
automática **nunca** apaga em massa sozinha — ela só avisa. Apagar vários itens
de uma vez exige sincronização manual e confirmação na tela.

---

## 13/08/2026 18:00

Exportar Excel agora pergunta o que você quer.

O botão **Exportar Excel** deixou de gerar direto. Ele abre um modal com duas
escolhas.

### O que vai no arquivo

| Opção | Arquivo | Macro |
|---|---|---|
| **Todos** | .xlsm oficial completo | funciona |
| **Laudo** | .xlsm oficial, com tudo menos o Resumo preenchido | funciona |
| **Só Base Completa** | .xlsx limpo, uma aba | sem macro |
| **Só Resumo** | .xlsx limpo, só a tabela dos riscos | sem macro |

As duas de aba única saem sempre em `.xlsx`, **mesmo com o modelo da Corteva
enviado**. É de propósito: para uma aba só não há motivo para mexer no arquivo
do cliente, e assim nenhuma macro corre risco.

No **Laudo**, a aba Resumo continua existindo no arquivo — ela só não é
preenchida. Apagar aba de planilha com macro pode quebrar VBA que a
referencie, e isso não teria como ser testado sem o modelo original em mãos.

### Como separar

- **Um arquivo por área** — o de sempre; havendo mais de uma, vêm num `.zip`.
- **Um arquivo só, com todas as áreas juntas**.

### Sobre o tamanho

Marcando uma aba só, o arquivo cai de 37 KB para 26–28 KB no teste — e abre
sem nenhum aviso de reparo, o que era o ponto delicado: a planilha guarda o
filtro de cada aba pelo **índice** dela na lista, não pelo nome. Tirando a
Base Completa da frente, o Resumo passa a ser a primeira, e esse índice
precisa ser recalculado. A aba oculta que alimenta as fórmulas de HRN nunca
sai, em nenhuma das opções.

---

## 13/08/2026 16:10

Dois defeitos da versão anterior.

### A legenda da figura aparecia duas vezes

A imagem do fluxograma **já traz a legenda desenhada dentro dela**, e o app
acrescentava outra por baixo. Tirei a do app. Quem trocar a figura precisa
mandar uma que já tenha a própria legenda — o modal passou a avisar isso.

### Meia página em branco antes da tabela de ações

A tabela "AÇÕES EM FUNÇÃO DO RISCO" ficava grudada no parágrafo anterior, e os
dois desciam juntos quando não cabiam — deixando o resto da página vazio.
Agora tabelas e fórmulas são unidades próprias e se movem sozinhas.

O aproveitamento das páginas da metodologia foi de 77/75/70% para 77/75/70/73%,
sem nenhuma tabela partida ao meio.

---

## 13/08/2026 15:20

Figura do processo já vem no app, texto do laudo maior e metodologia mais
compacta.

### A figura do processo não precisa mais ser enviada

O fluxograma da apreciação de riscos passou a vir **dentro do app**. Nada a
fazer: ele aparece na metodologia de todo laudo. Quem quiser trocar continua
podendo, em Laudo → Imprimir → Figura, e o botão **Remover** volta para a
figura padrão em vez de deixar a página vazia.

### O texto do laudo ficou maior

A prosa do laudo estava em **8,6 pt** — apertada para leitura impressa e mais
fina que o seu documento de referência. Passou para **10 pt**. Vale para os
parágrafos, títulos e listas; tabelas e cartões de risco têm tamanho próprio e
não mudaram.

### Quebra de página natural na metodologia

Cada seção era um bloco indivisível: não cabendo no que restava da página, ela
descia inteira e deixava meia folha em branco. Agora **cada parágrafo é uma
unidade**, então o texto escorre de uma página para a outra.

O título nunca fica sozinho no pé da página — ele acompanha o primeiro
parágrafo. Tabelas e a figura continuam inteiras.

Resultado medido: o aproveitamento das páginas da metodologia subiu de
66/46/55% para 75/64/79%, e o laudo **manteve o mesmo número de páginas mesmo
com a fonte 16% maior**.

### Coluna PLr conferida

As oito células da coluna PLr foram conferidas na Figura A.1 da ISO
13849-1:2023, uma a uma, e todas conferem. Com isso a tabela do gráfico de
risco está **inteira verificada** — a coluna Categoria já tinha sido conferida
na NBR 14153 em 11/08 (quando foram achados os dois erros).

---

## 11/08/2026 22:10

Frequência semanal, mensal e afins passam a responder a exposição também.

Na versão anterior, só "1x por turno" e "Mais de 2x por turno" alimentavam o
campo Exposição à zona de perigo. As demais continuavam sendo pedidas.

Agora **Diário, Semanal, Quinzenal, Mensal e Esporádico** caem em "Menos de 1x
por turno", que é **F1** no gráfico. Uma tarefa semanal é, por definição, menos
de uma entrada por turno. A NBR 14153, item B.2.2, respalda: *"se o acesso
somente for necessário de tempo em tempo, pode-se selecionar F1"*.

**Uma ressalva que o app agora lembra na tela.** O parâmetro F depende de duas
coisas, não uma: a norma fala em "frequente a contínuo **e/ou** tempo de
exposição longo". Uma tarefa semanal que mantenha a pessoa horas dentro da zona
de perigo é F2, não F1. Por isso a herança é ponto de partida, não veredito — o
aviso no campo passou a dizer isso, e trocar ali continua valendo.

**"1 Turno" e "2 Turnos" continuam sem dedução, de propósito.** Elas dizem que
a tarefa ocupa o turno, não quantas vezes se entra na zona de perigo. Deduzir
F1 subestimaria o risco e F2 o exageraria — nesse caso o campo continua sendo
pedido.

---

## 11/08/2026 21:15

A frequência da tarefa passa a responder pela exposição do PLr.

### Duas opções novas na frequência da tarefa

Entraram **"1x por turno"** e **"Mais de 2x por turno"**, no topo da lista.
Diferente das outras, elas contam repetições **dentro do turno**, e não
periodicidade — e é justamente isso que o gráfico de risco da NBR 14153 quer
saber.

As opções antigas (1 Turno, 2 Turnos, Diário, Semanal, Quinzenal, Mensal,
Esporádico) continuam ali; nada que você já cadastrou mudou.

### A exposição do PLr vem sozinha

Escolhendo uma das duas na tarefa, o campo **Exposição à zona de perigo (F)**
do PLr já vem respondido em todos os riscos daquela tarefa — não precisa
preencher de novo, risco por risco.

| Frequência da tarefa | Exposição | Parâmetro |
|---|---|---|
| 1x por turno | 1x por turno | F1 |
| Mais de 2x por turno | Mais de 2x por turno | F2 |

O campo mostra "Da tarefa: …" e explica de onde o valor saiu. **Escolher algo
ali continua valendo**, e vale só para aquele risco — a escolha manual sempre
vence a herança.

Com as frequências de periodicidade (Semanal, Mensal, Diário…) nada é
deduzido, e o campo continua sendo pedido: de "Semanal" não dá para saber
quantas vezes por turno a pessoa entra na zona de perigo.

### PLr: um valor só

Fica decidido que o app mostra **apenas o PLr exigido**, sem "antes e depois".
O PLr é o nível que a função de segurança precisa atingir, derivado do risco
encontrado — não é resultado de medida. Afirmar o PL alcançado exigiria MTTFd,
DC e CCF dos componentes instalados, que é dado de projeto, não de inspeção.
O que tem antes e depois é o risco, pelo HRN.

---

## 11/08/2026 19:40

O texto sugerido não aparece mais duas vezes.

Nos quadros **Solução** e **Mitigação existente**, o mesmo texto era mostrado
em dois lugares: num quadro de leitura e no campo editável logo abaixo.

A duplicação era real. Ao escolher a medida na lista, o app **já preenche o
campo editável sozinho** — então o quadro de cima passava a exibir exatamente a
mesma frase, sem nem oferecer botão.

Agora o quadro do texto sugerido só aparece **quando ele difere do que está no
campo**, que é justamente quando serve para alguma coisa: você editou o texto à
mão e quer ver o sugerido, ou voltar para ele. Nessa situação ele vem com
rótulo — "Texto sugerido pela medida escolhida" — e com o botão de aplicar.

Na tela de revisão do laudo vale a mesma regra: o quadro some quando o texto da
medida já é igual ao que está em "Vai para o laudo".

---

## 11/08/2026 18:30

Metodologia completa, quadro do PLr numa linha, zoom até 200% e a prévia parou
de voltar para a primeira página.

### A prévia voltava para a página 1

A correção anterior tratou a rolagem da **janela**. Só que a pré-visualização
do laudo tem rolagem **própria** — ela rola por dentro do quadro cinza. Trocar
o conteúdo da tela zerava essa segunda rolagem, e era isso que jogava o
documento de volta para a primeira página. Agora as duas são devolvidas.

### Zoom até 200%

Os passos passaram a ser 30%, 40%, 50%, 65%, 80%, 100%, 125%, 150% e 200%.

### Quadro do PLr numa linha só

"Função de segurança (PLr)" estava quebrando em duas linhas. A coluna foi de
118 px para 156 px, e o espaço saiu das cinco colunas do HRN, que ficaram com
106 px cada — conferido que nenhuma delas corta ou quebra o texto.

### Metodologia: duas páginas que faltavam

- **Página com os itens da NR-12**: quando a ABNT NBR ISO 12100:2013 foi
  publicada, o que é apreciação de riscos, e os itens 12.1.9 e 12.1.1 da NR-12.
- **Página da figura do processo**, com a legenda "Figura 1: Representação
  esquemática do processo de apreciação de riscos".
- No método HRN entrou o parágrafo sobre o **risco residual** — nova estimativa
  após as medidas, e medidas adicionais quando o residual continuar acima do
  aceitável.

**A figura você envia uma vez**, em Laudo → Imprimir → **Figura**. Ela fica
guardada no aparelho e sincroniza, igual ao logotipo. Enquanto não for enviada,
a página sai com um aviso no lugar dela em vez de sair em branco.

O motivo de a figura não vir pronta dentro do app: o aplicativo é publicado num
repositório **público**, e essa figura é adaptada de uma norma ABNT, que é
paga. Deixá-la embutida no arquivo seria distribuí-la. É a mesma razão pela
qual as normas em PDF também não ficam no repositório.

---

## 11/08/2026 15:05

Aba Imprimir mais enxuta, controles dentro da visualização, e a página parou
de subir sozinha.

### A página que voltava ao topo enquanto você lia

`render()` reconstrói a tela inteira, e isso zera a rolagem. Como a
sincronização redesenha a tela de tempos em tempos por conta própria, a página
pulava para o topo no meio da leitura, sem ninguém ter pedido.

Agora a regra é: **continuando na mesma tela, a rolagem é devolvida**; tendo
mudado de tela, começa do topo, que é o certo. A correção ficou dentro do
próprio `render()`, então vale para os 132 pontos do app que redesenham.

### Controles dentro da visualização

**Imprimir**, **aumentar** e **diminuir zoom** saíram da barra do topo e viraram
botões redondos flutuando sobre a pré-visualização, com ícone de lupa e o
percentual do zoom ao lado. Antes era preciso rolar a página inteira de volta
ao topo só para dar um zoom.

### O logotipo virou uma linha

A caixa grande do logotipo, que ocupava meia tela toda vez que se abria a aba,
virou um **botão** que abre um modal. No lugar dela ficou uma linha discreta
com a miniatura e a ficha do arquivo: **nome, tamanho e data** do que está
anexado.

### Texto do rodapé configurável

Botão **Rodapé** novo na barra. Você escreve o que quiser no canto direito do
rodapé antes de gerar o laudo — uma linha por linha escrita. Deixando em
branco, o app usa os dados do responsável cadastrados em Configurações, como
sempre fez.

### Ajustes no laudo

- A numeração agora diz **"Página X de Y"**.
- **O selo do HRN saiu do cabeçalho do cartão** — ele já aparece na tabela do
  rodapé do próprio cartão. No lugar dele, o rótulo **"Evidência do risco"**
  subiu para a linha do nome, liberando altura para a foto.
- O rótulo do PLr virou **"Função de segurança (PLr)"**.
- **O texto do cartão ficou maior**: de 8,5 px para 10 px, que no papel é de
  6,4 pt para 7,5 pt.
- **A faixa vermelha da tarefa não fecha mais a página** com os riscos dela na
  página seguinte. O paginador passou a medir o bloco seguinte junto antes de
  decidir onde quebrar.

---

## 11/08/2026 12:45

Correção de uma Categoria errada no gráfico de risco, e a página do risco do
laudo passa a ser um cartão.

### Categoria de segurança: dois valores estavam errados

A tabela que converte Severidade, Frequência e Possibilidade de evitar em PLr
e Categoria trazia **Categoria B** para o caso *S1·F1·P1* e **Categoria 2**
para *S1·F2·P2*. Os dois estavam errados. O certo é **Categoria 1** nos dois.

A Figura B.1 da ABNT NBR 14153:2022 foi lida direto da imagem do PDF e tem
**cinco saídas, não oito**: o ramo S1 (ferimento leve) vai direto para a
Categoria 1, sem se dividir em Frequência e Possibilidade de evitar. Só o
ramo S2 se ramifica.

| Caminho | Categoria preferencial |
|---|---|
| S1 | 1 |
| S2 · F1 · P1 | 2 |
| S2 · F1 · P2 | 3 |
| S2 · F2 · P1 | 3 |
| S2 · F2 · P2 | 4 |

A origem do erro: o gráfico da ISO 13849-1, que gera o PLr, tem oito saídas
porque nele o S1 *se divide*. Esse gráfico acabou aplicado também à coluna de
Categoria, que segue outra norma. **As duas colunas não podem ser derivadas
uma da outra** — a própria NR-12 registra que a correlação entre PL e
Categoria "não é linear", e a ISO 13849-1 confirma que um PL "c" pode ser
atingido por Categoria 1, 2 ou 3.

O aviso "TABELA A CONFERIR ANTES DE ASSINAR" que estava no código saiu: a
conferência foi feita, e no lugar dele ficou registrado de qual norma e de
qual figura vem cada coluna.

**Laudos já emitidos podem ter saído com a Categoria errada** nos riscos de
ferimento leve. Vale reconferir os que classificaram algum risco como
Categoria B.

### A página do risco virou um cartão

No lugar da linha de tabela, cada risco agora é um bloco:

- **Cabeçalho** com o número, o nome do risco e o selo do HRN.
- **Corpo em duas colunas**: descrição, mitigação existente e solução à
  esquerda; evidência à direita.
- **Rodapé** com a tabela do HRN na horizontal (PO, FE, GPD, NP e o nível).

**A mitigação existente passou a aparecer no laudo**, com o julgamento
(atende / atende em parte / não atende). Antes ela ficava só no app.

**O PLr exigido e a Categoria** ficam num bloco estreito à direita da tabela
do HRN, de forma discreta. Quando a medida é mecânica e não depende do
sistema de comando, ele diz "Não aplicável" em vez de ficar em branco.

### Duas fotos por risco

Havendo duas, entram a **foto principal do risco** e a **primeira foto
extra**, uma sobre a outra. Havendo uma só, ela ocupa a coluna inteira. Sem
foto nenhuma, a coluna nem é desenhada. Nenhuma das fotos leva legenda, então
o caso de uma foto é visualmente igual ao de duas — nada sugere que esteja
faltando alguma coisa.

As fotos ficaram maiores: 173 px cada, contra 150 px para as duas juntas no
formato anterior.

---

## 10/08/2026 22:05

Logotipo do rodapé centralizado e dedução do tipo do equipamento corrigida.

**O logotipo do rodapé estava 76 px à esquerda do centro.** O rodapé é uma
linha com três blocos — número da página (5 px), logotipo e dados do
engenheiro (158 px) — e o bloco do meio se centralizava no espaço que sobrava,
não na página. A diferença era exatamente (158 − 5) ÷ 2. Agora os dois lados
têm a mesma largura e o logotipo cai no centro real, tanto na página em pé
quanto na deitada.

**A dedução do tipo do equipamento cortava letra que faz par.** "Esteira do
Descarte mesa A e B" virava "Esteira do Descarte mesa A e", com a conjunção
solta. Agora a letra do fim só é cortada quando não faz par com outra — "A e
B" e "A ou B" ficam inteiros. As demais deduções seguem iguais.

---

## 10/08/2026 21:10

Inventário de máquinas passa a sair em página deitada (paisagem), como no
modelo em Excel.

### O ganho

| | Largura útil |
|---|---|
| Página em pé | 688 px |
| Página deitada | 1017 px |

São 48% mais largura. As colunas passaram de Modelo 50 px, Marca 50, Nº Série
54, Ano 28, Capacidade 40 e Tensão 34 para 78, 78, 85, 40, 66 e 70 — e Nome foi
a 150, Descrição a 140, Imagem a 120. Com dados reais, cada campo agora cabe em
uma linha só ("SN-2021-10137", "Kepler Weber", "380V") em vez de quebrar em
três.

Conferido na prévia: as 12 colunas somam exatos 1017 px, ficam idênticas entre
o cabeçalho e todas as linhas, e a tabela não passa da borda da página. Cabem
até 14 máquinas por página deitada.

### Como funciona

Só a seção do inventário vira. O laudo continua em pé do começo ao fim, e a
troca de orientação abre página nova automaticamente dos dois lados — não
existe meia página deitada.

Ao imprimir, **deixe a orientação em Retrato** na janela do navegador. O
inventário já sai deitado sozinho; forçar Paisagem ali viraria o laudo inteiro.
O próprio app passou a avisar isso no quadro de instruções.

### Coluna Local corrigida

Área e Local saíam com o mesmo texto. A tabela impressa estava lendo o **nome
da área** na coluna Local, enquanto o Excel lia o campo Local da área — por
isso o Excel mostrava "Despalha 100" e o laudo repetia "Seleção manual 100".
Agora os dois leem o mesmo campo.

---

## 10/08/2026 20:05

Barra de progresso com tempo e botão de parar nas exportações.

### O problema

Ao exportar, o app mostrava um aviso ("Gerando Excel…") que dura 2,2 segundos e
some. Como ele era reemitido a cada item, ficava aceso o tempo todo — parecendo
travado sem estar. E não dizia quanto faltava, nem tinha como cancelar: quem
tocasse no botão sem querer ficava esperando o fim.

A demora é real e tem explicação: para cada risco sem texto, a IA é chamada até
quatro vezes, e cada chamada que falha é repetida com espera crescente (2s, 5s,
12s, 25s). Com muitos riscos, isso passa de meia hora.

### O que mudou

Agora aparece um painel com:

- a etapa (Escrevendo textos da IA → Gerando Excel) e o item da vez;
- barra de progresso e **porcentagem**;
- contagem (**12 de 48**);
- **tempo decorrido** e **estimativa do que falta**;
- botão **Parar**.

A estimativa só aparece depois do segundo item: o primeiro carrega o índice de
casos aprovados e demoraria mais que os outros, dando um número irreal logo de
cara.

### Parar é seguro

Cada texto gerado é gravado no item antes de o próximo começar. Parar não
descarta nada: o que já ficou pronto continua valendo, e a próxima exportação
recomeça de onde parou, porque ela só procura o que ainda não tem sugestão.

A parada respeita a chamada em andamento — o app sai do laço antes de disparar
a próxima, nunca no meio de uma, para não deixar texto pela metade. E
exportação parada **não gera arquivo incompleto**: nada é baixado.

Vale para o Excel e para o Word, que tinham o mesmo comportamento.

---

## 10/08/2026 19:15

Inventário de máquinas: colunas alinhadas e coluna Descrição enxuta.

### Por que a tabela saía deformada

Não era estética, era estrutura. O inventário é montado em **várias tabelas** —
uma para o cabeçalho e uma por máquina — porque cada máquina precisa poder cair
sozinha numa página. Só que tabela HTML calcula a largura das colunas pelo
conteúdo **dela mesma**: cada linha decidia larguras diferentes, nenhuma
batendo com o cabeçalho. Como a coluna Descrição recebia o parágrafo inteiro da
máquina, ela engolia a linha e espremia Modelo, Marca, Nº Série, Ano,
Capacidade e Tensão até virarem tiras.

Agora as larguras são fixas e as mesmas em todas as tabelas, somando exatamente
a área útil da página A4 (688 px = 210 mm menos as margens). Conferido: as 12
colunas do cabeçalho e de todas as linhas ficam idênticas ao pixel.

### Coluna Descrição = tipo do equipamento

A coluna passa a trazer o **tipo** em duas ou três palavras — "Mesa de seleção
manual", "Esteira transportadora", "Vision sorter" — que é o que cabe numa
célula de tabela. O parágrafo descritivo continua existindo e continua indo
para o corpo do laudo; ele só saiu da tabela.

Para isso, o cadastro da máquina ganhou o campo **Tipo do equipamento**, com
lista pronta de 28 tipos do beneficiamento de sementes e grãos (mesa de
seleção, esteira, elevador de canecas, despalhador, debulhador, mesa
densimétrica, vision sorter, secador, ciclone, painel elétrico e outros) e
opção de escrever o que não estiver na lista.

**Máquina cadastrada antes deste campo não fica com a coluna em branco:** o
app deduz o tipo do próprio nome, tirando o identificador do fim ("Mesa de
seleção manual B" → "Mesa de seleção manual"; "Elevador de Canecas 01" →
"Elevador de Canecas"). É só uma sugestão de exibição — nada é gravado sozinho,
e o que você escolher no campo sempre manda.

Vale para os dois lados: o laudo em A4 e a aba Inventário do Excel.

### Logotipo da capa

Confirmado que continua saindo **todo branco** na capa, como você pediu. A capa
aplica um filtro que pinta o logotipo inteiro de branco; com o PNG transparente
da correção anterior, só o desenho fica branco e o fundo continua vazio. Nas
demais posições o logotipo sai nas cores originais do arquivo enviado.

---

## 10/08/2026 18:40

Duas correções: o quadro verde do "Aplicar em vários" e o logotipo do laudo.

### O texto de origem aparece inteiro no "Aplicar em vários"

O quadro verde que mostra o texto que vai ser copiado estava sendo espremido
a uma linha só. A folha é montada em coluna e, quando o conteúdo passava da
altura da tela, **tudo** encolhia junto — inclusive o quadro.

Agora só a lista encolhe (ela rola por dentro, que é o esperado de uma
lista). O quadro mostra o texto inteiro, com teto de 30% da altura da tela
para nunca engolir a lista; passando disso, rola por dentro do próprio
quadro. Em tela baixa o teto cai para 22%.

A mesma correção valeu para a folha **Copiar de outro**, que tinha a mesma
estrutura e o mesmo defeito à espera.

### Logotipo do laudo: fundo transparente de volta

**O que acontecia.** Ao enviar o logotipo, o app convertia a imagem para
JPEG. JPEG não tem canal de transparência: todo pixel transparente do PNG
original virava **preto**. Daí o fundo preto no rodapé. Na capa era pior — lá
o logotipo leva um filtro que inverte as cores, então o retângulo preto virava
um retângulo branco por cima da capa azul.

**A correção.** O logotipo passa a ser salvo em PNG, que guarda a
transparência. Foto continua em JPEG, que é o certo para foto (arquivo bem
menor) — mudou só o logotipo. Como PNG não tem controle de qualidade, o
tamanho é contido reduzindo a imagem quando necessário; logotipo é desenho de
poucas cores e costuma passar direto no tamanho cheio.

**Dava para enviar, mas não para trocar.** O painel do logotipo só aparecia
enquanto não houvesse logotipo nenhum. Depois do primeiro envio ele sumia — e
com ele, qualquer forma de corrigir. Agora o painel fica sempre visível, com:

- **prévia sobre fundo quadriculado**, que mostra a olho nu onde o logotipo é
  transparente e onde tem fundo sólido;
- **Trocar logotipo** e **Remover**;
- **aviso automático** quando o logotipo guardado está no formato antigo (sem
  transparência), explicando o que houve e pedindo o reenvio do PNG original.

Trocar ou remover carimba a alteração para os outros aparelhos e limpa as
páginas já montadas, para a prévia não continuar mostrando o logotipo velho.

**O que fazer:** abra Laudo → Imprimir. Se aparecer o aviso amarelo, toque em
**Trocar logotipo** e envie o PNG original de novo. Uma vez só — sincroniza
para os outros aparelhos.

---

## 07/08/2026 23:45

Mitigação existente separada da Solução, caixas de texto que abrem em tela
cheia, Aplicar item por item com revisão de português, e aplicar o mesmo
texto em vários itens de uma vez.

### Mitigação existente: marque tudo que a máquina já tem

No cadastro do risco, o que existe na máquina deixou de ser **uma escolha só**
numa lista suspensa. Agora é uma **lista de botões para marcar**, agrupada por
família (proteção física, bloqueio de energia, acesso e altura, comando e
parada). Pode marcar quantos quiser, e o que não estiver na lista você escreve
e acrescenta.

O texto da descrição é montado sozinho a partir de tudo que foi marcado, com a
citação de norma de cada item, sem repetir a mesma norma duas vezes. Enquanto
você não editar esse texto à mão, ele continua acompanhando as marcações; a
partir do momento em que você escrever alguma coisa ali, o app nunca mais
mexe.

Medidas que só fazem sentido como proposta (adequar o vão da proteção,
eliminar arestas, projeto habilitado, categoria de segurança, entre outras)
foram tiradas dessa lista — elas continuam disponíveis no quadro **Solução**.
Foi acrescentada **cerca de proteção**.

### Na revisão de textos, dois quadros distintos

No campo **Solução** da aba Revisão, aparece primeiro um quadro só de leitura
com **o que já existe na máquina**: as proteções marcadas, o julgamento
(atende / atende em parte / não atende), a ressalva e a base normativa. Abaixo
dele vem a solução.

Quando não há nada registrado, o quadro diz isso com todas as letras — “a
máquina não tem proteção para este risco; a solução parte do zero”.

**A IA passou a receber os dois.** Antes, havendo mitigação existente, a IA
recebia só a descrição dela e acabava reescrevendo o que já existe em vez de
propor o que fazer. Agora ela recebe a sua proposta como assunto principal e o
que já existe como contexto, com a instrução de **complementar ou corrigir**,
nunca repetir.

O texto que sai no laudo (coluna AT do Excel) não mudou de regra nesta
versão — o ajuste do layout do laudo para mostrar os dois quadros fica para a
próxima.

### Caixa de texto que abre em tela cheia

Toda caixa de texto do app ganhou um **botão no canto superior direito**. Um
toque e ela abre ocupando a tela inteira, na frente do formulário — dá para
escrever um parágrafo longo sem enxergar três linhas por vez. Fecha tocando
fora, no mesmo botão ou na tecla Esc.

**O formulário fica exatamente onde estava.** Ao fechar, você volta para o
mesmo ponto da rolagem, sem ter que procurar de novo onde estava digitando.

### Aplicar item por item

Cada um dos quatro textos da revisão agora tem seu próprio **Aplicar**:

- **Aplicar sugestão** — quando há sugestão da IA aguardando decisão;
- **Aplicar este texto** — quando o que vai para o laudo é o seu texto de
  campo ou um texto que você editou.

Aplicado, **a letra daquele item fica verde no cartão** — é o sinal de que
aquele texto está validado. O botão Aprovar (os quatro de uma vez) continua
existindo.

### Revisão de português automática, com trava

Sempre que um texto é aplicado, a IA revisa o português dele — e, no campo do
risco, também o **título do risco**. É correção de grafia, acento,
concordância e pontuação, não reescrita.

Para garantir que seja só isso, a resposta da IA passa por uma conferência
antes de valer:

- **nenhum número pode mudar** — item de norma, medida, quantidade;
- o texto não pode ganhar nem perder mais de uma palavra;
- o texto tem de continuar quase o mesmo letra a letra.

Reprovando em qualquer uma delas, a correção é descartada em silêncio e vale
o seu texto, exatamente como você escreveu. Sem IA configurada ou sem
internet, nada acontece — o texto aplicado é o seu.

### Aplicar o mesmo texto em vários itens

Depois de aplicar um texto, aparece o botão **Aplicar este texto em vários
itens**. Abre uma lista com seleção múltipla de tudo que está no aparelho.

- **Agrupar por projeto, área, máquina ou tarefa** — ou sem agrupar. Cada
  grupo abre, fecha e tem “Marcar todos”. Trocar o agrupamento não perde o
  que já estava marcado.
- **Filtro por texto** para achar o item rápido.
- **Trava de segurança:** texto de escopo só enxerga máquina, texto de tarefa
  só enxerga tarefa, risco e solução só enxergam risco. Não existe caminho na
  tela que leve um texto de tarefa para dentro de uma máquina.
- Itens que **já têm texto** aparecem com aviso de que serão substituídos, e
  mostrando o que será perdido.

Os itens que receberem o texto já ficam com a letra verde.

---

## 07/08/2026 17:20

Montagem do risco: nome completo, na posição certa, e explicação de cada
evento.

**O nome do risco passa a usar os quatro itens**, em frase corrida com a
concordância certa — as preposições já vêm cadastradas nas listas, e para
item digitado à mão o app deduz pelo termo:

- *Agarramento na correia, na transmissão de potência, com lesão nas mãos*
- *Queda na plataforma*
- *Enroscamento nos roletes, com lesão nos braços*

**O campo do nome desceu para logo abaixo do quadro de montagem.** Assim você
monta, vê o nome que saiu e ajusta se quiser — em vez de preencher o nome
antes de ter escolhido qualquer coisa.

**Cada item de "O que pode acontecer?" ganhou uma explicação curta**, no ícone
de informação ao lado do rótulo. Vários são parecidos no nome e diferentes na
consequência — agarramento, enroscamento e arrastamento, por exemplo — e a
escolha muda o Grau do Dano e, por consequência, o HRN.

**Correção de texto:** sem componente, a frase deixa de ter uma vírgula
sobrando. Era *"Risco de queda, na plataforma da máquina"*; agora é *"Risco de
queda na plataforma da máquina"*. Vale para o nome e para a descrição, que
seguem a mesma regra.

Como sempre: o que você escrever por cima não é mais mexido, e riscos já
cadastrados não são renomeados.

---

## 07/08/2026 16:30

**A barra inferior não fica mais no meio da tela ao digitar no celular.**

A barra de opções (Projetos · Riscos · Laudo · Configurações) é fixada no
"fundo da tela". No iPhone, esse fundo é o da janela **antes** do teclado
subir — e o sistema não avisa a página quando o teclado aparece. Resultado: ao
digitar um texto no laudo, a barra ficava flutuando no meio, por cima do que
estava sendo escrito.

Agora o app percebe o teclado pelo tamanho da área realmente visível e
**esconde a barra enquanto se digita** — o que ainda devolve espaço de tela.
Ao fechar o teclado, ela volta. Os botões flutuantes seguem a mesma regra.

No computador nada muda.

---

## 07/08/2026 15:45

Ajustes no cadastro de risco em campo.

**A tela não volta mais ao topo.** A cada escolha dentro do formulário de risco
— um seletor, um botão de situação, marcar "há medidas" — o modal era
redesenhado inteiro e a rolagem saltava para o começo. Era preciso procurar de
novo onde você estava preenchendo, toda vez. Agora a posição é guardada e
devolvida.

**Os seletores couberam no modal.** Os seletores de medida existente e de
solução ficavam mais largos que a janela, porque estavam fora dos campos
normais e não pegavam a regra de largura — esticavam até o tamanho da opção
mais longa. Também estavam sem estilo (sem borda e sem a setinha). Corrigido.

**"Mitigação proposta" passou a se chamar "Solução"**, para ficar mais direto
para quem preenche.

**O nome do risco passa a incluir o componente.** Antes ficava só o evento
("Agarramento"); agora fica "Agarramento na correia transportadora", que
distingue de verdade numa lista com dezenas de riscos. Continua valendo a
regra de sempre: o que você digitar por cima nunca é sobrescrito.

Riscos **já cadastrados não são renomeados** — a composição vale para os
próximos. Mudar nome de risco em laudo já feito seria alteração retroativa.

---

## 07/08/2026 15:00

**Dá para conferir, na tela, o que a IA recebe das normas.**

Com nove PDFs somando mais de um megabyte de texto, é razoável duvidar que
tudo esteja sendo usado. Em vez de pedir confiança, o app agora mostra.

Em **Configurações → IA → Base de Normas**, o botão **"Conferir o que a IA
recebe destas normas"** abre um campo onde você escreve uma descrição de risco
como escreveria em campo. Ele mostra quais normas entrariam naquele pedido,
quanto de cada uma, e os primeiros trechos escolhidos com o percentual de
semelhança. É o **mesmo cálculo** que a geração usa — não uma simulação
parecida.

**Como os trechos são escolhidos agora.** Antes eu repartia o espaço em partes
iguais entre as normas ativas; com nove normas, cada uma levava um pedaço
pequeno mesmo quando os melhores trechos estavam todos na NR-12. Agora os
trechos de todas as normas **disputam entre si** e entram os melhores, venham
de onde vierem.

**Norma que não tem relação com o risco não aparece naquele pedido** — e isso é
o certo, não um defeito. Encher o espaço com texto sem relação só atrapalharia
a sugestão. Ela volta a entrar quando o assunto for dela.

**Não vale a pena reduzir a quantidade de PDFs.** Quanto mais normas
cadastradas, maior a chance de existir um trecho pertinente para cada risco. O
app escolhe; você não paga por ter normas a mais.

---

## 07/08/2026 14:10

**As normas em PDF passam a servir de verdade para a IA.**

Ao conferir se os PDFs eram usados em todas as sugestões, encontrei um limite
que na prática os anulava. O orçamento de texto era gasto por ordem de lista:
a primeira norma consumia tudo (a NR-12 sozinha é muito maior que o orçamento
inteiro) e as demais não entravam. E dela iam os **primeiros** caracteres —
capa, sumário, definições. Ou seja: as normas eram anexadas em todas as
chamadas, mas o conteúdo enviado quase nunca tinha relação com o risco que
estava sendo descrito.

Agora cada norma é dividida em trechos, e entram os trechos **mais
relacionados ao texto que está sendo escrito**. O orçamento é repartido entre
as normas ativas, então toda norma cadastrada contribui — e foi aumentado de
12 mil para 60 mil caracteres.

Em teste com três normas e um risco de correia: antes só a NR-12 entrava, e só
o sumário; agora entram as três, com os trechos sobre proteção fixa em zona de
perigo e sobre agarramento em elementos móveis.

**Correção nas checagens de validação.** As checagens estruturais das cinco
entregas anteriores (juntar duplicatas, reparo x falha, coerência do
diagnóstico, endereço da API e este item) não haviam sido gravadas de fato — o
script que as adicionava falhava em silêncio. Os testes automatizados sempre
foram reais; o que faltava eram essas checagens. Foram escritas e conferidas:
o arquivo passou de 97 para 125 verificações, todas passando.

---

## 07/08/2026 13:20

**Correção: a IA voltou a funcionar.**

O teste de conexão falhava no computador e no celular, mesmo no 4G — o que já
descartava problema de rede. A mensagem nova, publicada há pouco, mostrou a
causa ao exibir o endereço que estava sendo usado:

`https://generativelanguage.googleapis.com/v1beta/openai`

O endereço correto do Gemini termina em `/v1beta`. O `/openai` sobrando fazia
o app chamar um caminho que não existe; o Google responde a esse caminho sem
os cabeçalhos que o navegador exige, e o erro chegava como "Failed to fetch" —
com cara de falha de internet, quando na verdade era o endereço.

Esse endereço errado ficou guardado (provavelmente de quando o modo
Personalizado esteve ativo), continuou valendo depois da troca de provedor e
ainda viajou para os outros aparelhos pela sincronização.

Agora **provedor da lista usa sempre o endereço dele**; só o modo
Personalizado usa endereço digitado. A configuração se conserta sozinha ao ser
lida — não é preciso fazer nada além de atualizar o app e testar de novo.

---

## 07/08/2026 12:40

**Correção:** o diagnóstico dizia "Nada pendente" enquanto a linha logo acima
mostrava itens para receber.

Os dois números vinham de fontes diferentes. A linha de cima usa a **última
verificação da nuvem** — o que existe lá e ainda não veio para cá. O
diagnóstico usava só a **fila local de download**, que guarda apenas itens
grandes e pacotes de foto esperando Wi-Fi; item de texto pequeno é aplicado na
hora e nunca passa por essa fila. Com a fila local vazia, o diagnóstico dava
"tudo em dia" ignorando o que faltava receber.

Agora o diagnóstico lê **as duas fontes**. Só diz "nada pendente" quando as
duas estão zeradas, e mostra uma linha nova — **"Encontrado na nuvem, ainda
não recebido"** — com a hora em que essa contagem foi feita, deixando claro
que é uma foto de um momento e não um número recalculado a cada toque.

Também: registros de correção automática gravados **antes** da versão anterior
ficaram no histórico marcados como falha e continuavam sujando o placar. Agora
são reconhecidos pelo próprio texto e classificados corretamente, sem esperar
o histórico rodar.

---

## 07/08/2026 12:05

Três acertos vindos do diagnóstico em uso real.

**Correção automática deixou de aparecer como erro.** Quando o app percebe que
um arquivo que ele julgava enviado não está na nuvem, ele reagenda o envio —
isso é o sistema funcionando, não um defeito. Só que era registrado como
falha: o diagnóstico mostrava "65 envios com sucesso, 15 falhas" e escondia o
aviso de que estava tudo bem. Agora essas correções aparecem numa seção
própria, **"Correções automáticas (não são erros)"**, e não entram no placar.

**Fila da nuvem: botão para limpar.** Arquivos de projetos que você já excluiu
deste aparelho continuam na nuvem e ficam esperando para sempre um "pai" que
não vai chegar — chegaram a mais de 300. Não atrapalham o envio, mas poluem.
Quando a fila passa de 30, aparece o botão **"Limpar a fila da nuvem"**.
Limpar é seguro: só a lista de avisos é descartada, nenhum dado do app é
tocado, e a verificação completa que roda a cada 30 minutos redescobre o que
ainda for necessário.

**Teste de conexão da IA: mensagem correta e útil.** A mensagem antiga dizia
"falha de rede ou bloqueio de CORS" sem dizer qual provedor nem o que fazer. E
havia um aviso, no app, de que a OpenAI bloquearia chamadas do navegador —
**isso estava errado**: em teste, a OpenAI respondeu normalmente. A mensagem
agora nomeia o provedor e o endereço testados e explica a diferença que
importa: se a chave estivesse errada, o provedor responderia com um erro
explicando; quando aparece essa mensagem, o navegador **não conseguiu sequer
alcançar o endereço** — é internet, endereço da API errado, ou a rede/antivírus
barrando a saída. Sugere testar no 4G do celular para separar as duas coisas.

---

## 07/08/2026 11:15

**A sincronização que não terminava: causa encontrada e conserto disponível.**

O diagnóstico apontou o problema com precisão. Os 80 itens presos na fila
tinham **todos** a mesma marca: "trocando de endereço na nuvem a cada ciclo".
E os endereços revelaram o que estava acontecendo — dois itens trocando de
lugar **entre si**, ida e volta, sem parar.

**A causa.** Existiam itens duplicados: o mesmo equipamento, tarefa ou risco
gravado em dois lugares da árvore ao mesmo tempo. Isso sobrou de antes da
correção de 03/08, quando mover um item de lugar fazia o outro aparelho criar
uma segunda cópia em vez de movê-lo.

O registro de envio é guardado por item. Com duas cópias do mesmo item, elas
disputam o mesmo registro: o app envia a primeira e anota o endereço dela;
depois processa a segunda, vê que o endereço anotado é outro, conclui que o
item "mudou de lugar", **apaga a primeira da nuvem** e envia a segunda. No
ciclo seguinte, o contrário. Para sempre — e sempre com sucesso, e é por isso
que o histórico mostrava 80 envios bem-sucedidos e nenhuma falha, enquanto a
fila não saía de 80.

**O conserto.** Em Configurações → OneDrive → Diagnóstico da sincronização,
quando houver duplicatas aparece um aviso vermelho com o botão **"Juntar as
duplicatas"**. De cada par fica a versão alterada por último, e tudo que
existir só na outra cópia (tarefas, riscos) é trazido junto — **nada é
descartado**. Uma cópia de segurança é criada antes, então dá para voltar
atrás. Depois de juntar, sincronize: a fila deve zerar.

Novas duplicatas não acontecem mais desde 03/08. Este botão limpa o que
ficou para trás.

---

## 07/08/2026 10:25

**Correção:** a versão mostrada no app agora é a mesma registrada aqui.

O número que aparecia em Configurações era calculado da hora em que o GitHub
publicou o arquivo — não do que estava escrito no código. Publicado às 13:11
GMT, o aparelho mostrava 10:11, enquanto a entrega estava registrada como
10:30. Na prática, não dava para responder "você está na versão X?", porque o
X da tela nunca era o X do histórico.

Agora a versão é um texto fixo: o mesmo no código, nesta lista e na tela do
aparelho. Continua servindo para saber se o aparelho já atualizou — quando o
arquivo é antigo, tudo nele é antigo, inclusive esse texto.

---

## 07/08/2026 10:30

O diagnóstico passa a mostrar **os dois carimbos** de cada item pendente e a
**troca de endereço na nuvem**.

O diagnóstico anterior revelou uma situação que ninguém esperava: **todos os
envios dão certo, zero falhas — e a fila continua no mesmo número**. Também
apareceram, no histórico, envios de "0 byte", que só acontecem quando o app
apaga a cópia antiga de um item que mudou de endereço na nuvem.

Um item é considerado pendente quando o carimbo de alteração dele é diferente
do carimbo registrado no último envio. Ver só um dos dois números não diz
nada. Agora cada linha mostra **os dois**, e mais:

- **"ENDEREÇO MUDOU"**, com o endereço antigo e o novo, quando o caminho
  calculado agora não bate com o que ficou registrado. Se isso se repete a
  cada ciclo, o app fica apagando e reenviando o mesmo item para sempre — o
  envio "dá certo" e a fila nunca baixa.
- **"REGISTRO MAIS NOVO QUE O ITEM"**, quando o registro do envio está à
  frente do próprio item — sinal de relógio fora de hora ou de registro
  sobrescrito por outro aparelho.

Dois avisos em destaque contam quantos itens estão em cada situação.

Isto ainda é instrumentação, não a correção: serve para identificar a causa
com precisão antes de mexer no motor de sincronização.

---

## 07/08/2026 09:40

O diagnóstico passa a mostrar **por que** o envio não conclui.

Ele dizia o que estava pendente, mas não por que a fila não andava — e sem
isso não dá para distinguir "fila grande, só demorando" de "envio batendo
sempre no mesmo erro". O app já registrava cada tentativa com o motivo da
falha; faltava onde ver.

Agora o diagnóstico mostra, além da lista de pendentes:

- **Falhas recentes**, com o motivo registrado (sessão expirada, limite de
  requisições, erro de rede, arquivo recusado etc.) e a hora da tentativa;
- **Últimas tentativas**, com sucesso ou falha;
- **Um placar**: quantos envios deram certo e quantos falharam no histórico
  guardado;
- **Um veredito em destaque**: se nenhum envio concluiu, avisa que a fila não
  vai diminuir sozinha; se os envios estão funcionando, avisa que é só volume
  e orienta a deixar o app aberto no Wi-Fi.

Continua sendo só leitura — não envia, não apaga, não altera nada.

---

## 06/08/2026 20:45

O diagnóstico da sincronização passa a abrir **na própria tela**.

Ele só existia dentro de uma janela sobreposta, e num aparelho ela não abriu —
o toque não produziu nada e não houve nem mensagem de erro, justamente no
recurso que existe para dar informação. Agora o diagnóstico é um bloco que
abre e fecha na própria tela de Configurações → OneDrive, sem janela nenhuma
para falhar. E se algo der errado ao montá-lo, o erro **aparece escrito** em
vez de simplesmente não acontecer nada.

A versão em janela foi removida, para não existirem dois caminhos fazendo a
mesma coisa.

---

## 06/08/2026 19:30

**Diagnóstico da sincronização.** Em Configurações → OneDrive, o botão
"Diagnóstico da sincronização" mostra **item por item** o que está pendente e o
motivo de cada um: "nunca subiu", "editado aqui depois do último envio",
"faltam as fotos (esperando Wi-Fi)", "esperando o item pai", "arquivo ilegível
na nuvem". Também há um botão para copiar tudo como texto.

Serve para responder de forma objetiva à sensação de que a sincronização não
termina. Se a lista sair vazia, o selo "sincronizando" que aparece de vez em
quando é apenas o ciclo automático de 2 em 2 minutos conferindo a nuvem — não
há trabalho parado. Se a lista trouxer itens, ela diz exatamente quais e por
quê. O diagnóstico é só leitura: não envia, não apaga, não altera nada.

**Chave de API compartilhada.** A chave já viajava entre os aparelhos, mas só
a partir do momento em que fosse digitada de novo. Quem já tinha a chave antes
da atualização nunca a compartilhava. Agora uma chave já existente é
reconhecida e enviada aos outros aparelhos sozinha. Aparelho que nunca teve
chave continua sem apagar a de ninguém.

**Confirmação ao restaurar as instruções da IA.** O botão "Restaurar
instruções padrão" apagava todo o texto personalizado dos 5 campos num toque
só — e a mudança ia para todos os aparelhos. Agora pede confirmação e avisa
disso antes.

---

## 05/08/2026 22:30

Botão para recuperar normas em PDF que sumiram.

Normas que estavam cadastradas desapareceram da aba IA. A causa foi o defeito
corrigido na versão de 05/08 17:30: até ali, a configuração de IA sincronizava
como bloco único, e um aparelho **sem** normas podia sobrescrever o arquivo da
nuvem, apagando as normas de todo mundo. A correção impede que isso volte a
acontecer, mas não desfaz o que já tinha sido apagado.

Em **Configurações → Inteligência Artificial → Base de Normas** existe agora
**"Recuperar normas de uma cópia salva"**. Ele procura nas cópias de segurança
guardadas no aparelho (as mesmas usadas para restaurar dados) e traz de volta
**apenas a base de normas** — projetos, áreas, máquinas, tarefas e riscos
ficam exatamente como estão. Restaurar uma cópia inteira desfaria o trabalho
dos laudos; este botão não.

Normas recuperadas são reenviadas automaticamente para os outros aparelhos.

Se as cópias deste aparelho também estiverem sem as normas, tente em outro
aparelho da equipe. Vale também procurar na lixeira do OneDrive, na pasta
`Apps/APR_Campo_NR12/Backup/Config`, por arquivos `ia_*.json` apagados.

---

## 05/08/2026 21:40

**Correção importante:** a revisão do laudo não chegava nos outros aparelhos.

Aprovar uma sugestão, recusar, editar o texto ou receber uma sugestão nova da
IA gravava tudo corretamente **no aparelho de quem fez** — e parava por aí. A
alteração não era marcada como pendente de envio, então nunca subia para a
nuvem. Na prática: o item aparecia "Aplicado" para quem decidiu e continuava
"Aguardando sua decisão" para o outro, indefinidamente. Dois inspetores
revisando o mesmo laudo refaziam o trabalho um do outro sem perceber.

Agora toda decisão marca o item para sincronizar, no nível certo: escopo marca
o equipamento, descrição da tarefa marca a tarefa, risco e solução marcam o
risco.

**O que isso muda no dia a dia.** Duas pessoas passam a poder revisar o mesmo
laudo: o que um decide aparece para o outro na sincronização seguinte (no
máximo 2 minutos com o app aberto e internet). O contador de "prontas" na aba
Revisão passa a refletir o trabalho dos dois somado.

**O que ainda não é.** Isto não é edição simultânea ao vivo. A tela não muda
sozinha no instante em que a outra pessoa decide — ela atualiza no próximo
ciclo de sincronização. E se as duas pessoas editarem **o mesmo campo do mesmo
risco** antes de sincronizar, vale a última alteração; a outra se perde sem
aviso. Para trabalhar em paralelo com segurança, o combinado continua sendo
dividir por área ou por equipamento.

---

## 05/08/2026 19:05

A IA passa a aprender com os laudos que você já aprovou.

**Como era.** Cada texto nascia do zero. A IA recebia a instrução configurada,
os trechos das normas em PDF e a anotação que o inspetor escreveu naquele item
— nada mais. Dois riscos de correia idênticos, em laudos diferentes, podiam
sair redigidos de formas diferentes, e uma correção feita à mão no laudo
passado não influenciava em nada o laudo seguinte.

**Como ficou.** Ao gerar um texto, o app procura nos laudos deste aparelho os
casos parecidos em que você já **aplicou** ou **editou** a sugestão, e envia
os mais próximos como exemplo. A IA passa a escrever no padrão já consolidado
pela engenharia em vez de começar do zero.

- A semelhança considera, nesta ordem de peso: o texto do próprio campo, o
  risco, a tarefa e o equipamento.
- No máximo 3 casos entram em cada pedido — os mais parecidos.
- Campos **recusados** ficam de fora de propósito: ali o texto que valeu foi o
  do inspetor, e usá-lo como exemplo ensinaria a IA a repetir a anotação em
  vez de redigi-la.
- Tarefa e equipamento iguais **não bastam**: se o assunto não tem relação, o
  caso não entra. Sem essa trava, um risco de choque elétrico num painel
  puxaria como exemplo um risco de agarramento em correia, só por estarem na
  mesma tarefa de limpeza.

**Rastreabilidade.** Cada sugestão mostra na tela de revisão em quais casos ela
se baseou, com o percentual de semelhança. O laudo é assinado com ART: se um
texto antigo tiver um erro, é preciso conseguir descobrir por onde ele se
propagou. A etapa de aprovação continua igual — nada é aplicado sozinho.

**Onde ligar ou desligar.** Configurações → Inteligência Artificial, em
"Aprender com os laudos já aprovados". Nasce ligado e mostra quantos casos
aprovados já existem. Desligado, tudo volta a funcionar como antes.

Todo o cálculo de semelhança é feito dentro do aparelho, comparando palavras.
Não há serviço externo nem treinamento de modelo, e nada é enviado à IA além
do que já era enviado antes.

---

## 05/08/2026 17:30

Instruções da IA e normas em PDF deixam de se perder entre aparelhos.

**O problema.** A configuração de IA (chave, instruções e normas em PDF) já
viajava entre os aparelhos, mas como um bloco único: o pacote mais recente
substituía o outro **inteiro**. Na prática, se uma pessoa subisse uma norma no
celular enquanto a outra subia outra norma no computador, quem sincronizasse
por último **apagava a da outra** — e o mesmo valia para as instruções
personalizadas. Com quatro aparelhos em uso, isso acontecia com facilidade.

**A correção.** Cada parte passa a ser mesclada separadamente:

- **Normas em PDF** — união por documento. As duas aparecem, nenhuma se perde.
  Remover uma norma continua funcionando e a remoção viaja para os outros
  aparelhos (ela não volta sozinha).
- **Instruções (prompts)** — cada instrução tem seu próprio registro de
  alteração. Editar a instrução de Risco num aparelho e a de Escopo em outro
  mantém as duas.
- **Chave de API** — ganhou registro próprio. Antes, um aparelho que nunca
  tinha recebido a chave podia apagar a chave dos outros ao sincronizar.

Quando um aparelho percebe que tem uma norma ou instrução que ainda não está
na nuvem, ele reenvia a versão completa automaticamente — então nada fica só
num aparelho.

---

## 03/08/2026 20:35

Correções no motor de sincronização e na lista de inspetores.

**Sincronização — item movido de lugar.** Mover uma máquina para outra área
(ou uma tarefa para outra máquina, ou um risco para outra tarefa) não saía do
aparelho: o app não marcava a mudança, o arquivo nunca subia para o endereço
novo e nos outros aparelhos o item continuava no lugar antigo. Quando a
mudança chegava por outro caminho, o item virava **duas cópias com o mesmo
código**, em dois lugares ao mesmo tempo. As duas cópias disputavam o mesmo
registro de sincronização, e por isso um aparelho que só tinha **recebido**
dados passava a ter itens “para enviar” indefinidamente — a sincronização
nunca terminava. Os quatro níveis (área, máquina, tarefa e risco) passam a
mover o item de verdade, levando junto o que está dentro dele.

**Sincronização — relógio do aparelho errado.** Quem vence um conflito é a
edição com o carimbo de hora maior. Um aparelho com a data atrasada (celular
que ficou sem bateria, data ajustada à mão) tinha todas as suas edições
descartadas em silêncio pelos outros. Agora cada carimbo novo é sempre maior
que qualquer carimbo já visto, inclusive os que chegaram da nuvem: quem editou
por último vence, mesmo com a data do aparelho errada. Fuso horário e horário
de verão nunca influenciaram — o carimbo sempre foi contado em horário global.

**Inspetores — padrão e código fixo.** O app passa a vir com dois inspetores
cadastrados: Daniel Costa Gonçalves (Técnico Mecânico) e Luiz Hermelino Araujo
(Engenheiro Mecânico). Antes, o inspetor padrão nascia com um código sorteado
em cada aparelho — o mesmo Daniel era uma pessoa diferente no celular e no
computador, e por isso a capa do laudo saía com “Nome Inspetor” e “Cargo
Inspetor” em branco no aparelho que não tinha cadastrado. Aparelhos que já
usam o app são convertidos automaticamente, sem duplicar ninguém.

**Inspetores — compartilhados entre aparelhos.** A lista de inspetores e os
dados da MecSete (CREA, endereço, telefone, responsável técnico) agora
sincronizam pelo OneDrive. Quem for cadastrado num aparelho aparece nos
demais. Dois cadastros feitos ao mesmo tempo em aparelhos diferentes somam-se;
não se sobrescrevem. Remoção também viaja — quem for apagado não volta.

**Inspetores — o laudo nunca sai em branco.** O nome e o cargo ficam gravados
dentro do próprio projeto. Mesmo num aparelho que ainda não recebeu a lista, o
laudo imprime o inspetor correto.

**Aba Projeto.** Ao lado do seletor de Inspetor, o botão **+** cadastra um nome
novo e o botão de lápis corrige ou remove o que está escolhido, sem sair da
tela. Corrigir um nome atualiza também os laudos que já citavam a pessoa. Se o
inspetor do projeto veio de outro aparelho e a lista ainda não chegou, a tela
avisa em vez de deixar o campo vazio.

**Central do Laudo.** As abas passam a seguir a ordem do trabalho:
Projeto · Áreas · IA · Revisão · Exportar · Imprimir. A aba que abre continua
sendo Revisão.

---

## 31/07/2026 23:55

Versão que estava em teste e não chegou a ser publicada — entrou junto com a
de 03/08/2026. Traz a Central do Laudo: revisão dos textos gerados pela IA,
escolha das áreas do escopo, aba Projeto com os dados administrativos, HRN
editável por risco, plaqueta do equipamento, montador de risco em campo,
biblioteca de medidas de mitigação, classificação PLr/Categoria e o módulo de
impressão do laudo em A4.

---

## Versões anteriores

Publicadas pela interface web do GitHub, sem descrição registrada na época.

| Versão (APP_BUILD) | Publicada em     |
|--------------------|------------------|
| 29/07/2026 08:44   | 29/07/2026 08:49 |
| 26/07/2026 14:48   | 26/07/2026 14:56 |
| 26/07/2026 14:05   | 26/07/2026 14:37 |
| 26/07/2026 12:20   | 26/07/2026 12:32 |
| 26/07/2026 00:59   | 26/07/2026 10:50 |
| 26/07/2026 00:32   | 26/07/2026 00:36 |
| 25/07/2026 23:54   | 26/07/2026 00:08 |
| 25/07/2026 23:08   | 25/07/2026 23:21 |
| 25/07/2026 18:09   | 25/07/2026 18:38 |
| 24/07/2026 12:19   | 24/07/2026 14:58 |

---

## Como manter este arquivo

A cada versão publicada, acrescentar uma seção nova **no topo** da lista (logo
abaixo do aviso), com o mesmo `APP_BUILD` gravado no `index.html`, descrevendo
o que mudou em relação à versão anterior — em linguagem de quem usa o app, não
de quem programa. Manter pelo menos as 10 últimas.

O histórico completo, com o código linha a linha, fica nos commits do próprio
repositório: <https://github.com/Mecsete/NR12/commits/main>
