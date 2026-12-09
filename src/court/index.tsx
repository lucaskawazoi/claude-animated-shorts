// Entrada só do piloto do estudo do Ricks Clips: salão do trono (BridgeShort) e boca do dragão (DragonShot).
import React from "react";
import { Composition, registerRoot } from "remotion";
import { CourtShort, DragonShort } from "./Court";
import { TOTAL } from "./court";
import { DRAGON_TOTAL } from "./dragon";

const Root: React.FC = () => (
  <>
    <Composition id="BridgeShort" component={CourtShort} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DragonShot" component={DragonShort} durationInFrames={DRAGON_TOTAL} fps={30} width={1080} height={1920} />
  </>
);
registerRoot(Root);
