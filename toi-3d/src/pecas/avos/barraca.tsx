import React from "react";
/** A BARRACA DA ROSQUINHA, no eixo dela (chão da frente em y 0, +z = rua), já na escala do filme, SEM a rosquinha. Mesmas props da `Barraca7` do filme (`src/tp7/ladeira7.tsx`, ramo cnv/tp7): `nos` = tamanho do nó e riscos na lousa; `fios` 0..2 barbantes; `solto` 0..1 abre o gancho; `arrebenta` = segundos desde o plim de cada fio; `puxa` 0..1 estica o fio */
export const Barraca: React.FC<{ t: number; nos?: number; fios?: number; solto?: number; arrebenta?: (number | undefined)[]; puxa?: number }> = () => null;
