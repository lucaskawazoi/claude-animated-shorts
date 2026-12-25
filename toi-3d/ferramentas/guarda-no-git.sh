#!/bin/bash
# guarda-no-git.sh "mensagem": copia as ferramentas (só texto), o catálogo e o medidor de multidão para o ramo pecas/materia e publica. A cópia que RODA é a de fora do git, nesta pasta.
A=~/.local/share/my-hub/topete-ep2/arte-primeiro; T=~/development/my-hub/repos/claude-animated-shorts--pecas/toi-3d
rsync -a --prune-empty-dirs --exclude __pycache__ --exclude node_modules --exclude feitos --exclude igual/ --exclude '*antes*' --exclude '*.novo.*' --include '*/' --include '*.py' --include '*.sh' --include '*.tsx' --include '*.ts' --include '*.mjs' --include '*.md' --exclude '*' $A/ferramentas/ $T/ferramentas/
cp $A/CATALOGO.md $T/src/pecas/CATALOGO.md
git -C $T add ferramentas src/pecas/CATALOGO.md && git -C $T commit -qm "$1

Co-Authored-By: Claude Code <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01RqTDLNN6aJyQLfHp1X9PnM" && git -C $T push -q origin pecas/materia; git -C $T log --oneline -1; git -C $T show --stat --format= HEAD | tail -45
