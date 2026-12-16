# 15. Nouveautés

Mise à jour du 16 décembre 2026. Sources officielles : [changelog Claude](https://claude.com/changelog), [changelog Claude Code](https://code.claude.com/docs/en/changelog), [blog MCP](https://blog.modelcontextprotocol.io/).

## Semaine du 9 au 16 décembre 2026

- **Outils asynchrones en GA** (API, 9 décembre) : Claude continue pendant qu'un outil long tourne et reçoit le résultat plus tard. **Mode auto pour les outils personnalisés** de Managed Agents en bêta. Voir le [chapitre 10](10-agent-sdk-and-managed-agents.md).
- **OpenTelemetry pour Claude Platform en GA** et **SDK Rust en bêta publique** (16 décembre). Voir le [chapitre 13](13-production.md).
- **Événements MCP** dans Claude Code (bêta, 15 décembre) : l'agent réagit aux événements d'un serveur MCP. **Tunnels MCP** en GA sur Claude Enterprise (16 décembre) pour joindre des serveurs dans un réseau privé. Voir le [chapitre 8](08-mcp.md).
- **Claude Code 2.1.346 à 2.1.348** : `/eval-builder` (bêta) pour évaluer `/code-review`, refus des `rm` dangereux, pièces jointes dans le hook `UserPromptSubmit`, `sandbox.allowNewRepositories` sur macOS. Voir le [chapitre 9](09-claude-code.md).
- **Conversations vocales dans Claude Code** (bêta) et **sessions SSH en GA** dans l'onglet Code de Claude Desktop (15 décembre).
- **Claude Duet** sort de la preview (10 décembre) : agent de travail proactif sur Pro, Max, Ultra et Team.
- **Sign in with Claude** (bêta, 16 décembre) : se connecter aux plugins pris en charge avec son compte Claude.
- **Routeur automatique de modèle** (bêta Enterprise, 14 décembre) : choisit le modèle et l'effort de chaque nouvelle conversation.

## Semaine du 1er au 8 décembre 2026

- **Managed Agents sur Amazon Bedrock** (bêta, 1er décembre) et **provider Terraform Anthropic** (bêta, 3 décembre).
- **Computer use dans Claude Code** (bêta Team et Enterprise, 4 décembre). Voir le [chapitre 4](04-agent-loop-and-tools.md).
- **Workload Authorization Grant** (bêta, 8 décembre) : des identifiants courts propres à chaque agent. Voir le [chapitre 11](11-guardrails-and-security.md).
- `lockedEffortLevel` pour verrouiller l'effort dans une organisation (2.1.340) ; les commandes en bac à sable ne lisent plus les identifiants SSH et cloud (2.1.341).
- **Claude Tag dans Slack** en GA sur Team et Enterprise (8 décembre).

## Modèles

Aucun nouveau modèle Claude en décembre. La gamme reste Fable 5.2 et Mythos 5.2 (9 novembre), Opus 5.5, Sonnet 5.5 et Haiku 5.5. Claude Sonnet 4.5 a été retiré le 30 novembre.

## Dans l'écosystème

- Prochaine révision de la spécification MCP visée pour le 30 mars 2027, puis un rythme semestriel (fin mars, fin septembre).
- Le 7 décembre, OpenAI, Microsoft, NVIDIA et Notion ont signé une lettre ouverte « Interoperable Context » en faveur de MCP, AGENTS.md et Agent Skills. C'est un engagement, pas encore une spécification.

Retour au [parcours d'apprentissage](00-learning-path.md).
