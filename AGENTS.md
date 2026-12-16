# Project architecture rules

- Keep bundled editorial translations as a resilient fallback beneath published CMS content, because public pages must remain readable when the content service is unavailable.
- Keep reference identities canonical in one registry and localize only their display text, because citations must resolve to the same scholarly work in every language.
- Store specialized rebuttal translations separately from their shared route rendering and canonical source registry, because new languages should reuse the same citation and trust presentation without duplicating page logic.
- Keep bundled guidance translations and their pending-review notes in a separate data module consumed by the existing translation resolver, because CMS precedence and provenance must stay consistent without duplicating routes.
- Keep the patience reading page separate from the steadfastness checklist and link between them, because translations of guidance must not replace interactive progress tracking.
- Use the canonical reference registry for admin page suggestions and external source URL validation; persist confirmed page associations with the reference so trust badges reuse the same links without implying review approval.
- For reviewed guidance, persist review evidence with the exact CMS text per language and validate it on save and display; reference associations alone never confer human or scholarly approval.
- Treat legacy Latin-script Arabic URLs as aliases of the Arabic edition and use its published CMS content and review identity, so obsolete links cannot display divergent text or approval.
- Reuse one editorial workbench for translation editing and dedicated review approval, so both screens save the same per-language CMS text and review evidence.
- Keep publisher trust identity separate from review status, so a branded marker cannot imply human or scholarly approval.
- Add language reading editions through the shared translation registry and page shell, so language menus and content stay aligned.
- Derive public approval lists from published exact-text review evidence using the shared review validator, never bundled reviewer names or reference associations, so directory counts match the reading pages.
- Keep first-visit entry paths visible without automatically opening the persona dialog, so visitors can begin reading without an interruption.
- Keep original book chapters in a shared browser-safe catalog, with independent reader routes and per-book pending provenance; this keeps navigation, source counts and reading content aligned without conferring approval.
- Keep the list of focus languages in one browser-safe constant and have every language menu split on it, so unreviewed draft editions stay reachable but folded away consistently.
