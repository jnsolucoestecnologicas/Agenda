# Treinos IA: guia para continuar o projeto

Leia também `LEIA-ME.md` (endereços e banco) e `CREDITOS.md` (licenças das imagens antigas).
O repositório é público: nunca coloque aqui senhas, e-mails, dados pessoais ou chaves privadas.

## Regras do dono do app
- Fale em português simples, sem termos técnicos. Ele usa só o celular e não quer fazer configuração.
- Antes de uma mudança de tela ou função nova, mostre uma amostra e espere a aprovação. Ajuste pedido de forma direta pode ser feito.
- GIF do personagem enviado para incluir vai direto para o exercício. Se ele só pediu para ver, não coloque no app.
- Use as imagens dele exatamente como são. Só se completa a borda com a mesma cor do fundo.
- Não use imagens de outros aplicativos.
- Não retire nada do app sem ele pedir. Não mexa nos outros sites deste repositório.
- Nunca peça nem digite senhas.
- Mudanças em um lugar só por vez, para uma não atrapalhar a outra.

## Como o app é feito
- HTML, CSS e JavaScript puros, sem etapa de montagem.
- `app.js`: telas e regras. `exercicios.js`: `window.EXS`, com todos os exercícios. `corpo.js`: mapa de músculos. `sw.js`: uso sem internet e atualização.
- Dados no Supabase, tabela `registros` (`user_id, tipo, id, dados, apagado, atualizado`). `tipo='days'` são os treinos da ficha; `tipo='state'` guarda `active` (treino em andamento), `prefs` e `subs` (trocas só de hoje).
- Aviso do fim do descanso: o app pede ao servidor (`banco/funcoes/descanso`), que envia pela Apple. O `sw.js` mede quanto cada aviso atrasou e o app adianta o próximo pedido (`avMede`, `carga:avadi`).
- Lembrete de treino: o banco chama `banco/funcoes/lembrete` a cada 10 minutos (pg_cron `lembrete-de-treino`); a decisão fica toda em `regra.ts` (sem rede, dá para simular). No app: `lbConf`, `lbLiga`, `lbCampo`, `carga:lemb`. Tabela `lembretes`. Pedido com `x-interno` e `{acao:'rodar',simula:true,em}` só mostra o que faria.
- Análise (4ª aba da Evolução, versões 75 e 81): `anTempo` divide a duração em série (estimada pelas repetições), descanso previsto, troca, a mais e cardio, pela hora do ✓ (`t`) e pelo descanso previsto (`p`). `hbBusca`/`hbTudo` leem os batimentos da própria conta e `anBat` guarda o resumo no treino (`hb` v3; o formato está no comentário acima de `anBat`). Desde a versão 86 (pedido do dono: minimalista e mais detalhada) a tela é: `anTopo` (esforço = minutos por faixa x peso 1 a 5, comparado com a média dos últimos 6 treinos do mesmo tipo), `anCg` (curva pela cor da faixa; `anToca`/`anLe` leem cada momento ao deslizar) e quatro partes (`V.as`): Geral (`anNum` compara com o último treino de mesmo nome), Por exercício, Coração (`anFol` e faixas) e Tempo. Versão 87: `anDiz` escreve a conclusão (peso e ritmo contra o último treino de mesmo nome, `anPv`; com batimentos parciais compara só o mesmo pedaço, `anMt`), `anRit` compara o ritmo suavizado dos dois treinos (a curva crua por trás foi testada e descartada: vira ruído), `anEvo` mostra a evolução com 3 ou mais treinos medidos, os números sob a curva abrem o exercício, e `anBat` acha o pico quando o ✓ é tocado tarde. Se os batimentos chegam só até certo ponto, `hbP`/`anS` mostram o que veio sem gravar, e a busca continua. `anGr` junta por exercício ou bi-set e dá o veredito: comece antes, descanse mais, foi o músculo, no ponto; `anExDlg` mostra série por série (`prefs.d2`, da versão 81, ainda é lido por `restDe`). `descCor` ajusta sozinho o cronômetro do descanso para o momento em que o coração costuma ficar pronto naquela carga (versão 82; a pedido do dono, sem marca nem botão), pelos últimos 3 treinos, com piso de 60 s ou 90 s nos compostos; desde a versão 83 `descBase` se calibra sozinho com os treinos já medidos e `descNota` mostra na Análise quanto acertou, sem depender de o dono avisar; `prefs.semCor` desliga em Ajustes. Cardio (`u:'min'`) é separado e tem as próprias faixas; as faixas vêm da idade (`prefs.nasc`, Ajustes). Os batimentos só chegam no fim do treino: nada aqui é ao vivo. O envio não roda com o iPhone bloqueado; depois de 2 min de espera, `atHtml` mostra o botão Buscar batimentos, que abre o atalho pelo nome (`ATALHO`; o de cada pessoa precisa ter esse mesmo nome). A tela Treino feito não muda, a pedido do dono.
- Boneco animado da tela Hoje (versão 77; feminino na 78): `bnPlano` escolhe os músculos e as vistas, `window.Boneco` (fim de `corpo.js`, WebGL) desenha. Imagens em `boneco/`, feitas por `ferramentas/boneco/` a partir de `original.webp`. Panturrilha entra sempre que o treino tiver. Treino de perna usa as vistas `fp`/`cp`, com a coxa à mostra. Sem WebGL, aparece o mapa antigo (`corpoDe`). Se trocar as imagens, mude também o nome dos arquivos, porque o celular guarda por nome. No artefato, vão em `pacotes/boneco.json`. Feminino: arquivos `mul-*`, feitos por `ferramentas/boneco/feminino/` (`sep.py` separa as figuras, `assets.py` marca os músculos; a imagem de origem não fica aqui). Treino de baixo usa top e short (`fp`/`cp`), os outros top e legging. Mostra até 5 músculos. O dono escolheu que todas as contas femininas vejam essa personagem. No glúteo, a luz segue a forma do músculo, não o recorte da roupa.
- Troca de versão sozinha (`VOLTA`, `reabre` no app.js e o script do index.html): fora do treino, a qualquer hora; no treino, só logo ao voltar para o app e antes de tocar na tela. A tela volta ao mesmo ponto.
- Existe também uma cópia como artefato no Claude, com as imagens em `pacotes/*.json` (`window.claude` indica esse modo). O `index.html` de lá é diferente: não envie o daqui por cima.

## Imagens dos exercícios
- Campos: `i` nome do arquivo, `f` quantidade, `l:2` imagem do personagem do dono, `bg` cor da borda.
- `fm:{...,l:3}` é a versão feminina. Aparece quando `prefs.corpo=='f'` (Ajustes, "Quem mostra os exercícios"). Sem ela, aparece a masculina.
- Alguns nomes da ficha são apelidos (`ALIAS` em `app.js`), e `NOME` diz qual nome antigo vira qual na tela. O dono escolheu: Puxada frontal, Voador (peck deck), Tríceps na polia com barra, Leg press 45° e Crossover na polia alta (original: Crossover na polia). Em `incluir_imagem.py` use o nome original.
- Ao trocar uma imagem, use um nome de arquivo novo (`-seu2`): o celular guarda as antigas pelo nome.
- Antes de incluir, veja vários quadros do GIF para confirmar exercício, pegada e músculo em vermelho.

## Ferramentas (`ferramentas/`)
Precisam de Python com Pillow e numpy, Node e, nos testes, Playwright com Chrome.
1. `python3 ferramentas/incluir_imagem.py "Nome do exercício" arquivo.gif nome-curto [f]`: inclui a imagem (`f` = feminina). Nomes usados: `...-seu` e `...-fem`.
2. `bash ferramentas/lancar.sh "mensagem" "Exercício 1" "Exercício 2"`: sobe a versão, testa e **envia para o ar**.
3. `python3 ferramentas/gerar_pacotes.py`: refaz os pacotes de imagem do artefato em `/tmp/pacotes` (ou na pasta da variável `PACOTES`).
4. `teste_descanso.py` e `teste_imagens.py`: testes no navegador, com contas de mentira (`servidor_teste.py`).

Toda mudança em `app.js`, `exercicios.js` ou `index.html` precisa subir a versão em `sw.js` e nos `?v=` do `index.html`.

## Situação em 01/01/2027 (versão 98)
- Imagens masculinas: todas as das fichas atuais prontas.
- Imagens femininas: 24 prontas (Cadeira adutora entrou na 88; Glúteo na polia na 96, com a pegada no puxador e o músculo com fibras; Elevação lateral sentado na 97; Desenvolvimento com halteres na 98). Faltam, das que ela usa: Cadeira abdutora, Crucifixo inverso. Masculinas que faltam: Stiff com barra (Rosca inversa entrou na 93; Tríceps na polia com corda na 94, montado a partir do Tríceps com barra e da corda do Tríceps francês, com a pilha da direita parada).
- Como fazer GIF novo sem inventar personagem (testado em 31/12/2026): o dono usa o Gemini no iPhone. Mandar 1 quadro da personagem e 1 quadro do aparelho (tirados dos GIFs do app) e pedir para trocar só a pessoa, mantendo rosto, roupa, aparelho, academia e câmera. O vídeo copia a pegada e a posição da foto, então a foto precisa estar certa antes de animar. Conferir quadro a quadro: pegada, vermelho, rosto e aparelho. Skill não gera imagem; o navegador da nuvem não abre o Gemini.
- Descanso alterado em um exercício vale para todos os treinos e para as próximas vezes.
- Análise por exercício (versão 92, pedido do dono: bem mais detalhada): `anCard` (cartão: força contra a última vez, pico por série, parou, ficou pronto, próximo treino) e `anExDlg` (página: curva, série a série, força, evolução, frases de `anFala`, faixas). Funciona sem batimentos (`anGs`). Bi-set com os dois ✓ seguidos não conta mais como "marcou tudo junto" (`anTempo`). Os batimentos chegam sozinhos 1 min depois do fim (confirmado no servidor em 31/12); o botão Buscar batimentos só aparece depois de 30 min sem eles.
- Imagem de exercício que só existe para um dos dois (homem `-seu`, mulher `fm`) aparece para ambos até a outra ser feita (`usaF`, versão 91). O nome do arquivo masculino precisa terminar em `-seu`.
- Descanso do bi-set (versão 90, regra do dono): média dos tempos já ajustados pelo coração de cada exercício (`descAj`) mais 30 s (`descBi`, `bsRest`). O coração não mexe nesse total, e esforço medido em bi-set não entra no ajuste individual (`descBase`).

### Imagens que vale refazer
- Masculinas: Tríceps com pegada supinada (palma para cima), Encolhimento por trás (braço esticado), Rosca alternada (vermelho no braço que sobe), Flexora ajoelhado e Mesa flexora (vermelho na parte de trás da coxa), Cadeira abdutora (vermelho na lateral do glúteo).
- Femininas: Supino reto (cabeça fora do banco), Cadeira extensora, Prancha e Corrida (vermelho).

### Combinado, ainda não feito
- Feminino ou Masculino no cadastro: feito na versão 61 (`sexo`, grava `prefs.corpo`). A boas-vindas usa o Agachamento livre dele.
- O app só funciona com conta (versão 62). Quem usava sem conta leva os treinos do aparelho ao criar uma ou entrar (`entrou`). Trocar senha fica em Ajustes.
- Esqueci a senha (versão 65): código por e-mail (`tokDlg`, `/auth/v1/recover` e `/verify`). O envio sai do Gmail da empresa por SMTP com senha de app, configurado no painel do Supabase; o texto do e-mail fica em Authentication, Emails, Reset password e usa `{{ .Token }}`. A alternativa por código guardado (`recu`, `codNovo`, função `recuperar`) está pronta e desligada no config.js.
- Painel da semana (`semD`, `semHtml`, `semCard`, versão 67): cartão no topo da aba Evolução e aviso na tela Hoje (`semAv`) quando a semana fecha.
- Semana leve (`cansaco`, `notaT`, `alivia`, `leveCard`, versão 68): sugerida após 3 treinos fracos seguidos; regras no comentário do app.js.
- Metas de carga (`mtRT`, `mtDe`, `metas`, `mtBateu`, `mtFim`, `mtDlg`, versão 73): todos os exercícios de peso, pelo ritmo de cada um; regras no comentário do app.js. Nada fica guardado, só o que a pessoa ajustar. No treino aparece só a meta, em dourado (`.our`), ao lado do descanso, e a sugestão em laranja espera a meta de repetições. Ele não quer preencher nada na academia.
- Evolução em três partes (`V.ev`: `r` Resumo, `c` Calendário, `e` Exercícios, versão 71). Calendário (`calHtml`, `calDlg`) e marcos (`marcos`, `seguidas`, `mkHtml`, `mkNovos`, `mkGuarda`): regras no comentário do app.js. Não aumente o Resumo: ele pediu para não sobrecarregar.
- Lista do dono, uma por vez, explicando e mostrando amostra antes: 1. Tenho pouco tempo (feito, versão 69); 2. meta de carga (feito, versão 72; falta a data prevista, para quando houver umas 4 semanas de treino); 3. onde foi o tempo do treino (feito, versão 75); 4. estou com dor (recusado pelo dono em 27/12/2026, não propor de novo) (aponta exercícios e oferece trocas); 5. lembrete inteligente (feito, versão 74); 6. calendário e marcos (feito, versão 71). Com os batimentos: 7. descanso sugerido por exercício (feito, versão 75); 8. batimentos do treino (feito, versão 75); 9. sinal a mais na semana leve. Ele deixou de lado por enquanto: desafio entre duas contas, aquecimento pronto, imagem para compartilhar, medidas do corpo.
- Atalho dos batimentos, corrigido em 30/12/2026: o filtro da Data de Início é "é hoje", com Limite desligado. Com "últimos 1 dia" ele puxava desde o começo do dia anterior; cerca de 2.500 amostras passaram e cerca de 3.000 deram "Houve um problema ao executar o atalho", sem chegar ao servidor. O campo Limite no iPhone é de + e −, não aceita digitar. Automação: Apple Watch, Qualquer Exercício, Termina, Executar Imediatamente, com o iPhone desbloqueado. Usar igual em qualquer atalho novo. Quando o envio sozinho for confirmado em um treino com cardio, tirar o botão "Buscar batimentos" (pedido do dono).
- Batimentos do Apple Watch (versão 70, em teste): o app Atalhos do iPhone lê o Saúde e envia para `banco/funcoes/batimentos`, com chave própria de cada pessoa; ficam na tabela `batimentos`. O treino salvo guarda em `t` a hora do ✓ de cada série, para cruzar os dois. Ainda não há tela: mostrar amostra antes.
- Tenho pouco tempo (`encurta`, `corta`, `encolhe`, `desfazCurto`, `doDia`, `ritmo`, `tmDlg`, versão 69): encurta só o treino do dia, na tela Hoje (`state/curto`) ou no meio do treino (`active.ct`). O registro guarda `ct` (exercícios que ficaram de fora, com prioridade na próxima vez) e, no exercício, `cl` (séries tiradas), para a vez seguinte partir das séries completas.
- Exercício parado (`parado`, `parados`, versão 63): 3 treinos ou mais sem passar do melhor; aparece no treino e na aba Evolução.
- Das seis ideias, entraram na versão 47: sugestão de carga (`suge`, `sugeH`; `poeSu`/`escada` já preenchem as séries, em laranja: desde a versão 79 a carga sobe em degraus parecidos até a sugerida, nunca de uma vez na última, e a cada ✓ o que falta se ajusta ao peso usado), gráfico por exercício (`graf`, `gfSec`), resumo ao terminar (`resumo`; desde a versão 57 traz a evolução do dia, `evoD`, que também abre a aba Evolução), recuperação muscular (`recup`) e peso do corpo (`pesoSec`, guardado em `state/peso`). O gráfico está em teste: o dono vai dizer se fica. A calculadora de anilhas ele não quis.
- Testar um cadastro real do começo ao fim e o app em um iPhone.
- Copiar os tempos de descanso de A, B e C para D, E e F: perguntado, sem resposta.
