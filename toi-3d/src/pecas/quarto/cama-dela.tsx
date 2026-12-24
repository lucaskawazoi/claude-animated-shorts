// CAMA DA LIA e BERÇO (arte 2)
import React from "react";
import * as V from "./velho";
export const CamaDaLia: React.FC<React.ComponentProps<typeof V.CamaLia>> = (p) => <V.CamaLia {...p} />;
export const BercoQ: React.FC<React.ComponentProps<typeof V.Berco>> = (p) => <V.Berco {...p} />;
/** móbile do berço; origem no gancho do teto. `gira` em rad */
export const MobileQ: React.FC<{ gira?: number; bal?: number }> = () => null;
