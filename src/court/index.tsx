// Entrada só do piloto do estudo do Ricks Clips (salão do trono).
import React from "react";
import { Composition, registerRoot } from "remotion";
import { CourtShort } from "./Court";
import { TOTAL } from "./court";

const Root: React.FC = () => <Composition id="BridgeShort" component={CourtShort} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />;
registerRoot(Root);
