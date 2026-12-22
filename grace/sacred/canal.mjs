// Chamado por studio.sh (que abre a janela, o túnel e segura a trava).
//   studio.sh canal.mjs ler
//   studio.sh canal.mjs listar   (vídeos do canal, com id, visibilidade e data)
//   studio.sh canal.mjs renomear "<nome>" "<handle sem @>" <arquivo-descricao.txt>
//   studio.sh canal.mjs nao-listar
//   studio.sh canal.mjs avatar|faixa <imagem no notebook> [--ensaio]   (copie a imagem antes para o MESMO caminho no notebook)
// Cópia de videos/raised-in-church/ferramentas/canal.mjs (18/12): o canal UC81X1UzjJUKxnnD0G5go9iQ virou «The Fourth Watch» (@FourthWatchStories), escolha do Lucas na Ilha GRLP1.
// 05/12/2026 00h04). Troca o canal ativo da janela e devolve ao que estava (o mesmo jeito do fixar-comentario-youtube.mjs).
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire('/home/lucaskawazoi/.local/lib/node_modules/');
const { chromium } = require('playwright-core');

const CANAL = 'UC81X1UzjJUKxnnD0G5go9iQ';
const [, , cdp, modo, ...resto] = process.argv;
const b = await chromium.connectOverCDP(cdp);
const ctx = b.contexts()[0];
const linha = (e) => e.message.split('\n')[0];
const dorme = (p, ms) => p.waitForTimeout(ms);

async function canais(para) {
  const p = await ctx.newPage();
  try {
    for (let i = 1; ; i++) {   // o menu às vezes não abre (22/12 19h51): até aqui nada mudou, repetir é seguro
      try {
        await p.goto('https://www.youtube.com/account', { waitUntil: 'domcontentloaded', timeout: 60000 });
        await p.click('button#avatar-btn', { timeout: 30000 });
        await p.locator('ytd-compact-link-renderer, yt-list-item-view-model', { hasText: /Switch account|Trocar de conta/ }).first().click({ timeout: 15000 });
        await p.waitForSelector('ytd-account-item-renderer', { timeout: 20000 });
        break;
      } catch (e) { console.log(`menu da conta, tentativa ${i}:`, linha(e)); if (i === 3) throw e; await dorme(p, 5000); }
    }
    await dorme(p, 1500);
    const lista = await p.evaluate(() => [...document.querySelectorAll('ytd-account-item-renderer')].map((e) => ({
      arroba: (e.innerText.match(/@\S+/) || [''])[0], nome: e.innerText.split('\n')[0], ativo: !!(e.data && e.data.isSelected) })));
    if (!para) return lista;
    const item = p.locator('ytd-account-item-renderer', { hasText: new RegExp(para.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(\\s|$)') });
    if ((await item.count()) !== 1) throw new Error(`esperava 1 canal ${para} na conta, achei ${await item.count()}`);
    await item.click();
    await dorme(p, 9000);
    return lista;
  } finally { await p.close().catch(() => {}); }
}
const ativo = async () => (await canais()).find((c) => c.ativo)?.arroba;

// {titulo, id} dos vídeos do canal, nas abas de longos e de Shorts (22/12: só a de Shorts era lida, e o longo «não existia»)
async function videos(p) {
  const achados = [];
  for (const aba of ['upload', 'short']) {
    await p.goto(`https://studio.youtube.com/channel/${CANAL}/videos/${aba}`, { waitUntil: 'domcontentloaded', timeout: 60000 }); await dorme(p, 10000);
    achados.push(...await p.evaluate(() => [...document.querySelectorAll('ytcp-video-row')].map((r) => ({
      titulo: r.innerText.replace(/\s+/g, ' '), id: (r.querySelector('a#video-title')?.href || '').match(/video\/([\w-]{11})/)?.[1] }))));
  }
  return achados;
}

async function campos(p) {
  return p.evaluate(() => [...document.querySelectorAll('input, textarea, [contenteditable="true"]')].filter((e) => e.offsetParent)
    .map((e) => ({ tag: e.tagName, id: e.id, aria: e.getAttribute('aria-label'), valor: (e.value ?? e.innerText ?? '').slice(0, 120) })));
}

let codigo = 1, antes, alvo;
if (modo === 'voltar') {   // studio.sh canal.mjs voltar @quiet-armor — põe a janela no canal dado e confere
  const para = resto[0];
  try { const ag = await ativo(); console.log('ativo:', ag); if (ag !== para) await canais(para); const d = await ativo(); console.log('agora:', d); codigo = d === para ? 0 : 3; }
  catch (e) { console.log('FALHOU:', linha(e)); codigo = 1; }
  if (process.env.ABRIU === 'sim') { const s = await b.newBrowserCDPSession(); await s.send('Browser.close').catch(() => {}); }
  await b.close().catch(() => {}); process.exit(codigo);
}
try {
  antes = await ativo();
  console.log('canal ativo ao chegar:', antes);
  const lista = await canais();
  console.log('canais da conta:', JSON.stringify(lista.map((c) => c.arroba)));
  alvo = lista.find((c) => /^@GraceRemainss$/i.test(c.arroba) || /^@RaisedInChurch$/i.test(c.arroba) || /^@FourthWatchStories$/i.test(c.arroba))?.arroba;
  if (!alvo) throw new Error('não achei @GraceRemainss, @RaisedInChurch nem @FourthWatchStories na conta');
  if (antes !== alvo) { await canais(alvo); const agora = await ativo(); if (agora !== alvo) throw new Error(`a troca para ${alvo} não pegou (ativo: ${agora})`); }

  const p = await ctx.newPage();
  try {
    if (modo === 'ler' || modo === 'renomear') {
      await p.goto(`https://studio.youtube.com/channel/${CANAL}/editing/profile`, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await dorme(p, 12000);
      console.log('url:', p.url());
      console.log('campos:', JSON.stringify(await campos(p), null, 1));
    }
    if (modo === 'listar') for (const v of await videos(p)) console.log('VIDEO', v.id, v.titulo.slice(0, 260));
    if (modo === 'renomear') {
      const [nome, handle, arqDesc] = resto;
      const desc = readFileSync(arqDesc, 'utf8').trim();
      const preencher = async (sel, valor) => {
        const el = p.locator(sel).first();
        await el.click({ timeout: 15000 });
        await p.keyboard.press('Control+A'); await p.keyboard.press('Delete');
        await p.keyboard.insertText(valor);
        await dorme(p, 1500);
      };
      // Na página de perfil, os campos visíveis são: busca, nome, @, …; confere o valor antes de mexer.
      const inp = p.locator('input:visible');
      const vNome = await inp.nth(1).inputValue(), vHandle = await inp.nth(2).inputValue();
      console.log('nome e @ atuais:', vNome, vHandle);
      if (!/^(Grace Remains|Raised in Church|The Fourth Watch)$/.test(vNome) || !/^(GraceRemainss|RaisedInChurch|FourthWatchStories)$/i.test(vHandle)) throw new Error('os campos não são os esperados; não mexi');
      const preencherEl = async (el, valor) => { await el.click({ timeout: 15000 }); await p.keyboard.press('Control+A'); await p.keyboard.press('Delete'); await p.keyboard.insertText(valor); await dorme(p, 1500); };
      await preencherEl(inp.nth(1), nome);
      await preencherEl(inp.nth(2), handle);
      await dorme(p, 8000);   // o Studio confere se o @ está livre
      console.log('texto em volta do @:', (await p.locator('body').innerText()).match(/.{0,80}(available|taken|not available|disponível|indisponível).{0,80}/i)?.[0] || '(nenhum aviso)');
      await preencherEl(p.locator('#textbox:visible').first(), desc);
      console.log('antes de publicar:', JSON.stringify(await campos(p), null, 1));
      const pubBt = p.locator('ytcp-button#publish-button:visible, #publish-button:visible').first();
      console.log('Publish desligado?', await pubBt.getAttribute('aria-disabled').catch(() => '?'), '| avisos:', ((await p.locator('body').innerText()).match(/.{0,90}(14 days|again on|can't change|cannot change|limit|twice|2 times|pending|under review).{0,90}/ig) || []).join(' || ').slice(0, 600));
      await pubBt.click({ timeout: 15000 });
      await dorme(p, 5000);
      console.log('após Publish:', ((await p.locator('body').innerText()).match(/.{0,90}(published|saved|error|went wrong|couldn't|can't|14 days|again on|review).{0,90}/ig) || []).join(' || ').slice(0, 600));
      // 18/12: a troca de NOME abre um diálogo próprio («change your name… 2 times in 14 days») que o seletor antigo não via;
      // a troca ficava pendente e o reload disparava o «Recarregar site?» na tela do Lucas. Agora: confirma qualquer diálogo
      // visível com botão de confirmação, e confere numa aba nova, sem recarregar a da edição.
      for (let volta = 0; volta < 3; volta++) {
        const dlg = p.locator('ytcp-confirmation-dialog:visible, tp-yt-paper-dialog:visible, ytcp-dialog:visible, [role="dialog"]:visible');
        if (!(await dlg.count())) break;
        console.log('diálogo:', (await dlg.first().innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 400));
        const bt = dlg.first().locator('ytcp-button, button, tp-yt-paper-button').filter({ hasText: /change name|confirm|continue|publish|save|alterar|confirmar|continuar|publicar|salvar/i });
        if (!(await bt.count())) { console.log('diálogo sem botão de confirmar; parei'); break; }
        console.log('cliquei:', (await bt.last().innerText()).trim()); await bt.last().click({ timeout: 10000 }); await dorme(p, 6000);
      }
      await dorme(p, 6000);
      const q = await ctx.newPage();
      await q.goto(`https://studio.youtube.com/channel/${CANAL}/editing/profile`, { waitUntil: 'domcontentloaded', timeout: 60000 }).catch((e) => console.log('conferir:', linha(e)));
      await dorme(q, 12000);
      console.log('depois:', JSON.stringify(await campos(q), null, 1));
      await p.close({ runBeforeUnload: false }).catch(() => {}); await q.close({ runBeforeUnload: false }).catch(() => {});
    }
    if (modo === 'ler' || modo === 'nao-listar') {
      await p.goto(`https://studio.youtube.com/channel/${CANAL}/videos/upload`, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await dorme(p, 12000);
      const videos = async () => p.evaluate(() => [...document.querySelectorAll('ytcp-video-row')].map((r) => r.innerText.replace(/\s+/g, ' ').slice(0, 160)));
      console.log('vídeos:', JSON.stringify(await videos(), null, 1));
      if (modo === 'nao-listar') {
        await p.locator('#selection-checkbox, ytcp-checkbox-lit#selection-checkbox').first().click({ timeout: 15000 });   // marca todos
        await dorme(p, 1500);
        await p.locator('ytcp-button, ytcp-select', { hasText: /^\s*Edit\s*$/ }).first().click({ timeout: 15000 });
        await dorme(p, 1500);
        await p.locator('tp-yt-paper-item:visible, ytcp-text-menu tp-yt-paper-item', { hasText: /^\s*Visibility\s*$/ }).first().click({ timeout: 15000 });
        await dorme(p, 2000);
        await p.locator('tp-yt-paper-radio-button:visible', { hasText: /Unlisted/ }).first().click({ timeout: 15000 });
        await p.locator('ytcp-button:visible', { hasText: /^\s*Update videos\s*$/ }).first().click({ timeout: 15000 });
        await dorme(p, 2000);
        const ok = p.locator('ytcp-checkbox-lit:visible').last();
        if (await ok.count()) await ok.click().catch(() => {});   // «I understand…»
        await p.locator('ytcp-button:visible', { hasText: /^\s*Update videos\s*$/ }).last().click({ timeout: 15000 });
        await dorme(p, 15000);
        await p.reload({ waitUntil: 'domcontentloaded' }); await dorme(p, 12000);
        console.log('depois:', JSON.stringify(await videos(), null, 1));
      }
    }
    if (modo === 'texto-nome') {   // 19/12: diagnóstico sem foto (aba de fundo não pinta): preenche só o nome, publica, lê o que o Studio diz
      const [nome] = resto;
      const f = await ctx.newPage();
      await f.goto(`https://studio.youtube.com/channel/${CANAL}/editing/profile`, { waitUntil: 'domcontentloaded', timeout: 60000 }); await dorme(f, 12000);
      const corpo = async () => (await f.locator('body').innerText()).replace(/\n+/g, ' | ');
      const antes = await corpo();
      const inp = f.locator('input:visible, textarea:visible');
      console.log('campo do nome antes:', await inp.nth(1).inputValue().catch(() => '?'), '| desligado?', await inp.nth(1).isDisabled().catch(() => '?'));
      await inp.nth(1).click(); await f.keyboard.press('Control+A'); await f.keyboard.insertText(nome); await dorme(f, 3000);
      console.log('campo do nome depois de digitar:', await inp.nth(1).inputValue().catch(() => '?'));
      const meio = await corpo();
      console.log('NOVO ao digitar:', meio.split(' | ').filter((x) => !antes.includes(x)).join(' || ').slice(0, 800));
      await f.locator('ytcp-button#publish-button:visible, #publish-button:visible').first().click({ timeout: 15000 }); await dorme(f, 7000);
      const depois = await corpo();
      console.log('NOVO após Publish:', depois.split(' | ').filter((x) => !meio.includes(x)).join(' || ').slice(0, 1200));
      console.log('avisos/toast:', await f.evaluate(() => [...document.querySelectorAll('tp-yt-paper-toast, ytcp-toast, yt-notification-action-renderer, [role=alert], [role=alertdialog], ytcp-dialog, tp-yt-paper-dialog')].map((e) => (e.innerText || '').replace(/\s+/g, ' ').slice(0, 200)).filter(Boolean)));
      await f.close({ runBeforeUnload: false }).catch(() => {});
    }
    if (modo === 'inspecionar' || modo === 'video-nao-listar') {
      for (const vid of resto) {
        // 18/12: uma aba por vídeo, fechada sem «Sair do site?» (o reload/goto com mudança pendente abria a janelinha na tela do Lucas)
        const p = await ctx.newPage();
        await p.goto(`https://studio.youtube.com/video/${vid}/edit`, { waitUntil: 'domcontentloaded', timeout: 60000 });
        await dorme(p, 12000);
        const vis = p.locator('ytcp-video-metadata-visibility, #visibility-container, ytcp-video-visibility-select').first();
        console.log(vid, 'visibilidade:', (await vis.count()) ? (await vis.innerText()).replace(/\s+/g, ' ').slice(0, 120) : '(não achei o bloco)');
        if (modo === 'inspecionar') {
          console.log(JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('ytcp-video-metadata-visibility, [id*="visibility"], ytcp-button#save, ytcp-button')].filter((e) => e.offsetParent)
            .map((e) => `${e.tagName.toLowerCase()}#${e.id} «${(e.innerText || '').replace(/\s+/g, ' ').slice(0, 50)}»`).slice(0, 40)), null, 1));
          continue;
        }
        await vis.click({ timeout: 15000 });
        await dorme(p, 2500);
        await p.locator('tp-yt-paper-radio-button:visible', { hasText: /^\s*Unlisted/ }).first().click({ timeout: 15000 });
        await dorme(p, 1000);
        await p.locator('ytcp-button:visible', { hasText: /^\s*Done\s*$/ }).first().click({ timeout: 15000 });
        await dorme(p, 2000);
        await p.locator('ytcp-button#save:visible').first().click({ timeout: 15000 });
        await dorme(p, 8000);
        await p.close({ runBeforeUnload: false }).catch(() => {});
        const q = await ctx.newPage();
        await q.goto(`https://studio.youtube.com/video/${vid}/edit`, { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {}); await dorme(q, 10000);
        console.log(vid, 'depois:', (await q.locator('ytcp-video-metadata-visibility, #visibility-container, ytcp-video-visibility-select').first().innerText().catch(() => '?')).replace(/\s+/g, ' ').slice(0, 120));
        await q.close({ runBeforeUnload: false }).catch(() => {});
      }
    }
    if (modo === 'avatar' || modo === 'faixa') {   // studio.sh canal.mjs avatar|faixa <imagem NO NOTEBOOK> [--ensaio] — a API não troca o avatar
      const [img, ensaio] = resto;
      await p.goto(`https://studio.youtube.com/channel/${CANAL}/editing/profile`, { waitUntil: 'domcontentloaded', timeout: 60000 }); await dorme(p, 12000);
      // três #replace-button/#upload-button na página (faixa, foto, marca d'água): pega o da seção certa pelo texto de ajuda dela
      const secoes = await p.evaluate(() => [...document.querySelectorAll('section')].filter((s) => s.querySelector('#replace-button, #upload-button'))
        .map((s) => s.innerText.replace(/\s+/g, ' ').slice(0, 110)));
      console.log('seções com imagem:', JSON.stringify(secoes, null, 1));
      const secao = modo === 'avatar'
        ? p.locator('section').filter({ hasText: /Your profile picture will appear/ }).filter({ hasNotText: /Banner image|Video watermark/ })
        : p.locator('section').filter({ hasText: /Banner image/ }).filter({ hasNotText: /Your profile picture will appear|Video watermark/ });
      if ((await secao.count()) !== 1) throw new Error(`esperava 1 seção de ${modo}, achei ${await secao.count()}`);
      if (ensaio) { console.log('ENSAIO: seção achada, nada mudou'); }
      else {
        const [chooser] = await Promise.all([p.waitForEvent('filechooser', { timeout: 20000 }),
          secao.locator('#replace-button, #upload-button').first().click({ timeout: 15000 })]);
        await chooser.setFiles(img); await dorme(p, 8000);   // abre o recorte; o padrão já é a área segura
        const tela = async (n) => { await p.screenshot({ path: `/tmp/rc-perfil/${modo}-${n}.png` }).catch(() => {});
          console.log(n, JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('ytcp-button, button, ytcp-dialog, tp-yt-paper-dialog')].filter((e) => e.offsetParent)
            .map((e) => `${e.tagName.toLowerCase()}#${e.id || '-'}:${e.innerText.trim().replace(/\s+/g, ' ').slice(0, 40)}`).slice(-20)))); };
        try {
          const dlg = p.locator('ytcp-dialog#editor-dialog, tp-yt-paper-dialog').filter({ hasText: /Done|Concluir/ });
          await dlg.first().waitFor({ timeout: 90000 }).catch(() => {});   // a faixa (2560×1440) demora mais que a foto a abrir o recorte
          console.log('diálogo:', (await p.locator('ytcp-dialog#editor-dialog').first().innerText().catch(() => '?')).replace(/\s+/g, ' ').slice(0, 200));
          const done = p.locator('ytcp-dialog#editor-dialog ytcp-button, tp-yt-paper-dialog ytcp-button', { hasText: /^\s*(Done|Concluir|Concluído)\s*$/ }).first();
          for (let i = 0; i < 30 && (await done.getAttribute('aria-disabled').catch(() => null)) === 'true'; i++) await dorme(p, 2000);   // fica desligado enquanto a imagem sobe
          console.log('Done:', JSON.stringify(await done.evaluate((e) => ({ id: e.id, dis: e.getAttribute('aria-disabled'), r: e.getBoundingClientRect().toJSON() })).catch((x) => linha(x))));
          await done.evaluate((e) => e.click()); await dorme(p, 3000);   // ponytail: o diálogo da faixa passa do fundo da janela do notebook e o clique normal não chega
          console.log('recorte confirmado');
          const pub = p.locator('ytcp-button#publish-button').first();   // a faixa segue subindo depois do recorte: o botão fica desligado
          for (let i = 0; i < 45 && (await pub.getAttribute('aria-disabled').catch(() => null)) === 'true'; i++) await dorme(p, 2000);
          console.log('Publish:', await pub.getAttribute('aria-disabled').catch(() => '?'));
          await pub.evaluate((e) => e.click()); await dorme(p, 12000);
          console.log('depois:', (await pub.getAttribute('aria-disabled').catch(() => '?')), (await p.locator('body').innerText()).match(/.{0,60}(published|Changes saved|salv).{0,40}/i)?.[0] || '(sem aviso)');
        } catch (e) { await tela('falha'); throw e; }
        console.log('publicado; conferir na página pública');
      }
    }
    if (modo === 'enviar') {   // studio.sh canal.mjs enviar <arquivo NO NOTEBOOK> <título> <descrição.txt> <HH:MM de Brasília | agora> [--ensaio]
      const [arq, titulo, arqDesc, hora, ensaio] = resto;
      const desc = readFileSync(arqDesc, 'utf8').trim();
      const jaTem = await videos(p);
      console.log('vídeos no Studio:', jaTem.length, JSON.stringify(jaTem.slice(0, 3).map((v) => [v.id, v.titulo.slice(0, 60)])));
      if (jaTem.some((v) => v.titulo.includes(titulo.slice(0, 35)))) throw new Error('o Studio já tem um vídeo com este título; não envio outro');
      await p.goto(`https://studio.youtube.com/channel/${CANAL}/videos/upload?d=ud`, { waitUntil: 'domcontentloaded', timeout: 60000 }); await dorme(p, 9000);
      const cdp = await ctx.newCDPSession(p);
      const { root } = await cdp.send('DOM.getDocument', { depth: 1 });
      const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: 'input[name=Filedata]' });
      if (!nodeId) throw new Error('Studio sem a janela de envio');
      await cdp.send('DOM.setFileInputFiles', { files: [arq], nodeId });
      console.log('arquivo entregue; esperando os detalhes');
      await p.locator('#title-textarea #textbox').waitFor({ timeout: 120000 }); await dorme(p, 1500);
      const escreve = async (sel, txt) => { await p.locator(sel).click(); await p.keyboard.press('Control+A'); await p.keyboard.insertText(txt); await dorme(p, 600); };
      await escreve('#title-textarea #textbox', titulo);
      await escreve('#description-textarea #textbox', desc);
      if (process.env.CAPA) {   // 18/12: capa personalizada (arquivo NO NOTEBOOK, mesmo caminho); canal sem verificação não tem o campo
        const { root: r2 } = await cdp.send('DOM.getDocument', { depth: 1 });
        const { nodeId: nc } = await cdp.send('DOM.querySelector', { nodeId: r2.nodeId, selector: 'input#file-loader' });
        if (nc) { await cdp.send('DOM.setFileInputFiles', { files: [process.env.CAPA], nodeId: nc }); await dorme(p, 8000); console.log('capa entregue'); }
        else console.log('sem campo de capa (canal sem verificação por telefone?)');
        console.log('avisos da capa:', ((await p.locator('body').innerText()).match(/.{0,80}(thumbnail|verify|verif).{0,80}/ig) || []).slice(0, 3).join(' || '));
      }
      console.log('avisos de duração:', ((await p.locator('body').innerText()).match(/.{0,80}(15 minutes|longer than|verify your).{0,80}/ig) || []).slice(0, 3).join(' || ') || '(nenhum)');
      await p.locator('[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]').click();
      await p.locator('#toggle-button').click(); await dorme(p, 2000);
      await p.locator('[name=VIDEO_HAS_ALTERED_CONTENT_YES]').click(); await dorme(p, 800);
      const marcas = await p.evaluate(() => ({ t: document.querySelector('#title-textarea #textbox').innerText, nk: document.querySelector('[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]').getAttribute('aria-checked'), ia: document.querySelector('[name=VIDEO_HAS_ALTERED_CONTENT_YES]').getAttribute('aria-checked') }));
      console.log('detalhes:', JSON.stringify(marcas));
      if (marcas.nk !== 'true' || marcas.ia !== 'true' || marcas.t.trim() !== titulo) throw new Error('detalhes não pegaram');
      for (let i = 0; i < 3; i++) { await p.locator('#next-button').click(); await dorme(p, 3000); }
      await p.locator('#second-container-expand-button').waitFor({ timeout: 30000 });
      for (let i = 0; i < 600 && !(await p.evaluate(() => document.body.innerText.includes('Checks complete'))); i++) await dorme(p, 3000);   // vídeo longo: até 30 min
      console.log('verificações:', (await p.evaluate(() => document.body.innerText.match(/Checks complete[^\n]*/)?.[0])) || 'sem «Checks complete»');
      if (hora === 'agora') {
        await p.locator('tp-yt-paper-radio-button[name=PUBLIC]').click(); await dorme(p, 1000);
        const rot = (await p.locator('#done-button').innerText()).trim();
        if (!/^publish$/i.test(rot)) throw new Error(`o botão final diz «${rot}»`);
        if (ensaio) { console.log('ENSAIO: parei antes de Publish (rascunho fica no Studio)'); }
        else { await p.locator('#done-button').click(); await p.waitForFunction(() => /Video published/.test(document.body.innerText), null, { timeout: 1800000 }); console.log('PUBLICADO'); }
      } else {
        const [HH, MM] = hora.split(':').map(Number);
        const h12 = `${((HH + 11) % 12) + 1}:${String(MM).padStart(2, '0')}`, ampm = HH >= 12 ? 'PM' : 'AM';
        await p.locator('#second-container-expand-button').click(); await dorme(p, 1500);
        await p.locator('#datepicker-trigger').click(); await dorme(p, 1500);
        await p.locator('ytcp-date-picker span.calendar-day.today').click(); await dorme(p, 1000);
        await p.locator('#time-of-day-container input').click(); await dorme(p, 1500);
        await p.locator('tp-yt-paper-item:visible').filter({ hasText: new RegExp(`^\\s*${h12}.?${ampm}\\s*$`) }).first().click(); await dorme(p, 1000);
        const cfg = await p.evaluate(() => ({ d: document.querySelector('#datepicker-trigger').innerText, t: document.querySelector('#time-of-day-container input').value }));
        console.log('programação:', JSON.stringify(cfg));
        if (!new RegExp(`^${h12}.?${ampm}$`).test(cfg.t.trim())) throw new Error('hora não pegou');
        if (ensaio) { console.log('ENSAIO: parei antes de Schedule (rascunho fica no Studio)'); }
        else { await p.locator('#done-button').click(); await p.waitForFunction(() => /Video scheduled/.test(document.body.innerText), null, { timeout: 90000 }); console.log('PROGRAMADO'); }
      }
      const id = (await videos(p)).find((v) => v.titulo.includes(titulo.slice(0, 35)))?.id;
      console.log('ID_YOUTUBE=' + (id || '?'));
    }
    codigo = 0;
  } finally { await p.close().catch(() => {}); }
} catch (e) { console.log('FALHOU:', linha(e)); codigo = 1; }

try {
  const agora = await ativo();
  if (antes && agora !== antes) { await canais(antes); const d = await ativo(); console.log('janela devolvida a:', d); if (d !== antes) { console.log(`ATENÇÃO: a janela ficou em ${d}, não em ${antes}`); codigo = codigo || 3; } }
} catch (e) { console.log('ATENÇÃO: não consegui devolver a janela a', antes, '-', linha(e)); codigo = codigo || 3; }
if (process.env.ABRIU === 'sim') { const s = await b.newBrowserCDPSession(); await s.send('Browser.close').catch(() => {}); console.log('janela fechada'); }
await b.close().catch(() => {});
process.exit(codigo);
