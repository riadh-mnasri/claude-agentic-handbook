# 15. Nouveautés

Mise à jour du 24 décembre 2026. Sources officielles : [changelog Claude](https://claude.com/changelog), [changelog Claude Code](https://code.claude.com/docs/en/changelog), [blog MCP](https://blog.modelcontextprotocol.io/).

## Semaine du 17 au 24 décembre 2026

- **Claude Opus 5.6 et Claude Sonnet 5.6** (21 décembre) : nouveaux modèles Opus et Sonnet, identifiants `claude-opus-5-6` et `claude-sonnet-5-6`, au même prix que la gamme 5.5. Sur Enterprise, ils sont désactivés par défaut. [Annonce](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6).
- **À vérifier avant de migrer** : sur ces deux modèles, les sorties structurées et `strict: true` ne garantissent plus le respect du schéma. Une réponse non conforme se termine par `schema_enforcement_failed` (erreur 400 sur Amazon Bedrock). Voir le [chapitre 4](04-agent-loop-and-tools.md). [Détails](https://claude.com/changelog/structured-outputs-v2).
- **Réflexion** : elle est toujours active sur Sonnet 5.6, et `thinking.type: "between_tools"` renvoie une erreur 400. Les résumés de réflexion arrivent en un bloc, sans streaming, sur les deux modèles. [Détails](https://claude.com/changelog/claude-sonnet-5-6-thinking-always-on).
- **MCP** : les Skills fournis par un serveur MCP sont en GA (18 décembre). Le connecteur MCP de l'API Messages transmet les images renvoyées par un outil (bêta, en-tête `mcp-client-2026-11-21`). Voir le [chapitre 8](08-mcp.md).
- **Claude Code 2.1.349 à 2.1.358** : `/code-review --stack` pour une pile de branches, règles deny et ask sur un paramètre d'outil MCP, jusqu'à 64 sous-agents en parallèle, effort Medium par défaut sur Opus 5.6 et Sonnet 5.6. Voir le [chapitre 9](09-claude-code.md).
- **Fichiers et connecteurs** en GA (18 décembre) : Claude envoie un fichier à une application connectée ou enregistre celui qu'elle propose.
- **Échéances** : l'advisor expérimental de Claude Code se désactive le 5 janvier 2027. Le mode auto exigera Claude Code 2.1.345 ou plus récent à partir du 16 février 2027. [Détails](https://claude.com/changelog/auto-mode-changes-february-16).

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

La gamme actuelle : Fable 5.2 et Mythos 5.2 (9 novembre), Opus 5.6 et Sonnet 5.6 (21 décembre), Haiku 5.5. Opus 5.5 et Sonnet 5.5 restent disponibles. Claude Sonnet 4.5 a été retiré le 30 novembre.

## Dans l'écosystème

- Prochaine révision de la spécification MCP visée pour le 30 mars 2027, puis un rythme semestriel (fin mars, fin septembre).
- Le 7 décembre, OpenAI, Microsoft, NVIDIA et Notion ont signé une lettre ouverte « Interoperable Context » en faveur de MCP, AGENTS.md et Agent Skills. C'est un engagement, pas encore une spécification.

Retour au [parcours d'apprentissage](00-learning-path.md).
