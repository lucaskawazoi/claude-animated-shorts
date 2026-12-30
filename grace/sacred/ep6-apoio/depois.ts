// bun depois.ts <videoId> [--ler]  — depois de público: idioma inglês (EUA), etiquetas e a playlist do canal. Não toca em título, descrição nem visibilidade.
// Molde: ../../fourth-watch/api.ts (sessão 765e3790, 27/12), que fez o mesmo nos episódios 1 a 3.
const CE = "/home/lucaskawazoi/development/content-engine";
const { google } = await import(`${CE}/node_modules/googleapis`);
const { getAuthClient } = await import(`${CE}/src/youtube/auth.ts`);
const UC = "UC81X1UzjJUKxnnD0G5go9iQ", LISTA = "Nikola Tesla and the Bible: Stories for the Fourth Watch of the Night";
const TAGS = ["nikola tesla", "nikola tesla dog", "what dogs see", "why dogs stare at nothing", "dogs see angels", "animals in the bible", "nikola tesla pigeon", "nikola tesla bible", "dog and god", "guide dog story", "christian stories",
  "elisha chariots of fire"];
const [id, modo] = process.argv.slice(2), ler = modo === "--ler";
const yt = google.youtube({ version: "v3", auth: await getAuthClient("raised-in-church") });
const pega = async () => (await yt.videos.list({ part: ["snippet", "status"], id: [id] })).data.items?.[0];
const v = await pega(); if (v?.snippet?.channelId !== UC) throw new Error(`vídeo ${id} não é do canal`);
const s = v.snippet!;
if (!ler) await yt.videos.update({ part: ["snippet"], requestBody: { id, snippet: { title: s.title, description: s.description, categoryId: s.categoryId, tags: s.tags?.length ? s.tags : TAGS, defaultLanguage: "en", defaultAudioLanguage: "en-US" } } });
const pl = (await yt.playlists.list({ part: ["snippet"], mine: true, maxResults: 50 })).data.items!.find((p: any) => p.snippet.title === LISTA)?.id;
if (!pl) throw new Error("playlist não achada");
const itens = async () => ((await yt.playlistItems.list({ part: ["contentDetails"], playlistId: pl, maxResults: 50 })).data.items ?? []).map((i: any) => i.contentDetails.videoId);
if (!ler && !(await itens()).includes(id)) await yt.playlistItems.insert({ part: ["snippet"], requestBody: { snippet: { playlistId: pl, resourceId: { kind: "youtube#video", videoId: id } } } });
if (!ler) await new Promise(r => setTimeout(r, 8000));
const d = await pega(), n = d!.snippet!;
const ok = n.title === s.title && n.description === s.description && !!n.defaultAudioLanguage?.startsWith("en") && (n.tags?.length ?? 0) > 0 && (await itens()).includes(id);
console.log(ok ? "OK" : "FALTA", n.defaultLanguage, n.defaultAudioLanguage, n.tags?.length, "etiquetas", d!.status!.privacyStatus, "|", n.title);
process.exit(ok ? 0 : 1);
