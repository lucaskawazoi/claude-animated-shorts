import { Capas10, N_CAPAS10 } from "./tp10/capa";
import { Ep10 } from "./tp10/Ep";
import { FIM10 } from "./tp10/tempo";
import { FIMA, FolhaAdultos } from "./elenco/FolhaAdultos";
import { FIMP, Porta } from "./elenco/porta";
import { FIME, FolhaElenco } from "./elenco/Folha";
import { Capas2, N_CAPAS2 } from "./tp2b/capas";
import { EpB, FIMB } from "./tp2b/Ep";
import { FIMV, VooPonte } from "./tp2b/voo";
import { Mochila, QM } from "./tp2b/mochila";
import { ClipeDuda, FIMC } from "./elenco/ClipeDuda";
import { BANCAS, Bancada, FIMD } from "./elenco/Bancada";
import { ClipeTL, FIMTL } from "./elenco/TeoLia";
import { ElencoEx, FIMEX } from "./elenco/exemplo";
import { CAPAS, Capas } from "./v4/capa";
import React from "react";
import { Composition } from "remotion";
import { Beats, BEATS } from "./Beats";
import { Film, FPS, DURATION } from "./Film";
import { BonecosPose, BonecosCena } from "./Bonecos";
import { Emocoes, EMO_FPS, EMO_DUR } from "./Emocoes";
import { Cena, CENA_FPS, CENA_DUR } from "./Cena";
import { Ep1, EP1_FPS, EP1_DUR } from "./Ep1";
import { Bracos } from "./Bracos";
import { Folha } from "./v4/Folha";
import { V4_FIM, V4Filme } from "./v4/Filme";
import { EP_FIM, EpFilme } from "./v4/Ep";
import { Folha2, N_FOLHA2 } from "./tp2/Folha2";
import { UAU } from "./tp2/uau";
import { Ep2, FIM2 } from "./tp2/Ep";
import { Filme } from "./v4/palco";

const Uau: React.FC<{ leve?: boolean }> = ({ leve }) => <Filme planos={UAU} fim={18.2} leve={leve} />;

// ToiBeats: um quadro por batida (quadro N = batida N), para os quadros parados de conferência.
// V5Emocoes: o herói V5 passando por 6 emoções numa mini cena de 15 s (teste de expressão em movimento).
// ToiFilm: a abertura animada inteira, 1920×1080 a 25 quadros/s (o mesmo ritmo da referência), 515 quadros = 20,6 s.
export const Root: React.FC = () => (
  <>
    <Composition id="ToiBeats" component={Beats} durationInFrames={BEATS.length} fps={25} width={1280} height={720} />
    <Composition id="BonecosPose" component={BonecosPose} durationInFrames={5} fps={25} width={1920} height={1080} />
    <Composition id="BonecosCena" component={BonecosCena} durationInFrames={5} fps={25} width={1920} height={1080} />
    <Composition id="V5Emocoes" component={Emocoes} durationInFrames={EMO_DUR} fps={EMO_FPS} width={1920} height={1080} />
    {/* canal novo, etapa 2: a mesma cena em 3 tratamentos (A TOI fiel, B impacto nos picos, C anime em tudo) */}
    {(["A", "B", "C"] as const).map((k) => <Composition key={k} id={`CNVCena${k}`} component={Cena} defaultProps={{ trat: k }} durationInFrames={CENA_DUR} fps={CENA_FPS} width={1920} height={1080} />)}
    {/* canal novo, ep. 1: os primeiros ≈ 2 min 13 s (cenas 1–4), um plano por oração */}
    <Composition id="CNV1v4" component={V4Filme} defaultProps={{}} durationInFrames={Math.round(V4_FIM * 25)} fps={25} width={1920} height={1080} />
    <Composition id="CNV1v4leve" component={V4Filme} defaultProps={{ leve: true }} durationInFrames={Math.round(V4_FIM * 12)} fps={12} width={640} height={360} />
    <Composition id="CNV1ep" component={EpFilme} durationInFrames={Math.round(EP_FIM * 25)} fps={25} width={1920} height={1080} />
    <Composition id="CNV1epleve" component={EpFilme} defaultProps={{ leve: true }} durationInFrames={Math.round(EP_FIM * 12)} fps={12} width={640} height={360} />
    {/* fotos de conferência: um segundo do filme por quadro, em inputProps.lista */}
    <Composition id="CNV1lista" component={EpFilme} defaultProps={{ lista: [0] } as { leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} fps={25} width={1920} height={1080} />
    <Composition id="TP2B" component={EpB} defaultProps={{}} durationInFrames={Math.round(FIMB * 25)} fps={25} width={1920} height={1080} />
    <Composition id="TP2Bleve" component={EpB} defaultProps={{ leve: true }} durationInFrames={Math.round(FIMB * 12)} fps={12} width={640} height={360} />
    <Composition id="TP2Blista" component={EpB} defaultProps={{ lista: [0] } as { leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} fps={25} width={1920} height={1080} />
    {/* elenco do TOPETE: folha de conferência e as peças de cada pessoa */}
    <Composition id="ELENCO" component={FolhaElenco} defaultProps={{}} durationInFrames={FIME * 25} fps={25} width={1920} height={1080} />
    <Composition id="ELENCOlista" component={FolhaElenco} defaultProps={{ lista: [0] } as { leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} fps={25} width={1920} height={1080} />
    {/* «A porta pesada»: os quatro principais, cada um do seu jeito */}
    <Composition id="TP2M" component={Mochila} defaultProps={{}} durationInFrames={QM} fps={25} width={1920} height={1080} />
    <Composition id="TP2Mlista" component={Mochila} defaultProps={{ lista: [0] } as { leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} fps={25} width={1920} height={1080} />
    <Composition id="TP2V" component={VooPonte} defaultProps={{}} durationInFrames={Math.round(FIMV * 25)} fps={25} width={1920} height={1080} />
    <Composition id="TP2Vleve" component={VooPonte} defaultProps={{ leve: true }} durationInFrames={Math.round(FIMV * 12)} fps={12} width={640} height={360} />
    <Composition id="TP2Vlista" component={VooPonte} defaultProps={{ lista: [0] } as { leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} fps={25} width={1920} height={1080} />
    <Composition id="ADULTOS" component={FolhaAdultos} defaultProps={{}} durationInFrames={FIMA * 25} fps={25} width={1920} height={1080} />
    <Composition id="ADULTOSlista" component={FolhaAdultos} defaultProps={{ lista: [0] } as { leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} fps={25} width={1920} height={1080} />
    {(["antes", "depois"] as const).map((quem) => <React.Fragment key={quem}><Composition id={`DUDA${quem}`} component={ClipeDuda} defaultProps={{ quem }} durationInFrames={FIMC * 25} fps={25} width={960} height={1080} /><Composition id={`DUDA${quem}leve`} component={ClipeDuda} defaultProps={{ quem, leve: true }} durationInFrames={FIMC * 12} fps={12} width={480} height={540} /><Composition id={`DUDA${quem}lista`} component={ClipeDuda} defaultProps={{ quem, lista: [0] } as { quem: "antes" | "depois"; leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} fps={25} width={960} height={1080} /></React.Fragment>)}
    {(["antes", "depois"] as const).map((quem) => <React.Fragment key={quem}><Composition id={`TL${quem}`} component={ClipeTL} defaultProps={{ quem }} durationInFrames={Math.round(FIMTL * 25)} fps={25} width={960} height={1080} /><Composition id={`TL${quem}leve`} component={ClipeTL} defaultProps={{ quem, leve: true }} durationInFrames={Math.round(FIMTL * 12)} fps={12} width={480} height={540} /><Composition id={`TL${quem}lista`} component={ClipeTL} defaultProps={{ quem, lista: [0] } as { quem: "antes" | "depois"; leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} fps={25} width={960} height={1080} /></React.Fragment>)}
    {Object.keys(BANCAS).map((quem) => <React.Fragment key={quem}><Composition id={quem} component={Bancada} defaultProps={{ quem }} durationInFrames={FIMD * 25} fps={25} width={1920} height={1080} /><Composition id={`${quem}lista`} component={Bancada} defaultProps={{ quem, lista: [0] } as { quem: string; leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} fps={25} width={1920} height={1080} /></React.Fragment>)}
    <Composition id="ELENCOEX" component={ElencoEx} defaultProps={{}} durationInFrames={FIMEX * 25} fps={25} width={1920} height={1080} />
    <Composition id="ELENCOEXlista" component={ElencoEx} defaultProps={{ lista: [0] } as { leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} fps={25} width={1920} height={1080} />
    <Composition id="PORTA" component={Porta} defaultProps={{}} durationInFrames={Math.round(FIMP * 25)} fps={25} width={1920} height={1080} />
    <Composition id="PORTAleve" component={Porta} defaultProps={{ leve: true }} durationInFrames={Math.round(FIMP * 12)} fps={12} width={640} height={360} />
    <Composition id="PORTAlista" component={Porta} defaultProps={{ lista: [0] } as { leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} fps={25} width={1920} height={1080} />
    <Composition id="TP2Bcapa" component={Capas2} durationInFrames={N_CAPAS2} fps={25} width={1920} height={1080} />
    <Composition id="TP10capa" component={Capas10} durationInFrames={N_CAPAS10} fps={25} width={1920} height={1080} />
    <Composition id="TP10" component={Ep10} durationInFrames={Math.ceil(FIM10 * 25)} fps={25} width={1920} height={1080} />
    <Composition id="TP10lista" component={Ep10 as any} calculateMetadata={({ props }: { props: any }) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 1) })} durationInFrames={400} fps={25} width={1920} height={1080} />
    <Composition id="CNVcapa" component={Capas} durationInFrames={CAPAS.length} fps={25} width={1920} height={1080} />
    {/* canal novo, ep. 2 (TP2): folha do elenco e o plano único da janela */}
    <Composition id="TP2folha" component={Folha2} durationInFrames={N_FOLHA2} fps={25} width={1920} height={1080} />
    <Composition id="TP2" component={Ep2} defaultProps={{}} durationInFrames={Math.round(FIM2 * 25)} fps={25} width={1920} height={1080} />
    <Composition id="TP2leve" component={Ep2} defaultProps={{ leve: true }} durationInFrames={Math.round(FIM2 * 12)} fps={12} width={640} height={360} />
    <Composition id="TP2lista" component={Ep2} defaultProps={{ lista: [0] } as { leve?: boolean; lista?: number[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, (props.lista as number[] | undefined)?.length ?? 1) })} durationInFrames={1} fps={25} width={1920} height={1080} />
    <Composition id="TP2uau" component={Uau} defaultProps={{}} durationInFrames={455} fps={25} width={1920} height={1080} />
    <Composition id="V4Folha" component={Folha} durationInFrames={6} fps={25} width={1920} height={1080} />
    <Composition id="CNVBracos" component={Bracos} durationInFrames={1} fps={25} width={1920} height={1080} />
    <Composition id="CNVEp1Abertura" component={Ep1} durationInFrames={EP1_DUR} fps={EP1_FPS} width={1920} height={1080} />
    <Composition id="ToiFilm" component={Film} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
  </>
);
