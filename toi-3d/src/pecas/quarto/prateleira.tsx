// PRATELEIRA com os tesouros, LUSTRE, DESENHOS DELA (arte 2)
import React from "react";
import * as V from "./velho";
export const LustreQ: React.FC<React.ComponentProps<typeof V.Lustre>> = (p) => <V.Lustre {...p} />;
export const RabiscoQ: React.FC<React.ComponentProps<typeof V.Rabisco>> = (p) => <V.Rabisco {...p} />;
/** origem no meio da tábua */
export const PrateleiraQ: React.FC<{ ano?: 0 | 1 }> = () => null;
