

<!-- portfolio-review:start -->
## Development review

For application changes, the development agent requests/reuses both Codex Connector and DSH reviews of the current PR head, resolves confirmed findings, and checks required CI before normal merge/deploy. The owner does not coordinate mentions. Finish a stable, locally validated candidate before requesting reviewers. Use the shared review-cycle.py helper to reuse requests and publish explicit, version-bound dispositions; read back closure of the grouped ContextKeep review task. A merge alone does not close review work. Verify deployed read-only contracts for cross-application changes. Attribute developer decisions to the development agent, not to the owner. Reuse requests on retries; record both review URLs, SHAs and dispositions in the active ContextKeep task. Status/read-only/trivial formatting work needs no worker. Incident restoration may precede review with a recorded follow-up. DSH reports must not mention other bots or request their own review. Use the concise shared workflow: https://github.com/anervalens-netizen/astancu-website/blob/master/ops/dsh-integration/DEVELOPMENT-WORKFLOW.md .

## Code Review Rules

- Preserve the original document and page/text correspondence; malformed/encrypted inputs must produce explicit errors without corrupting saved work.
- Check untrusted document input boundaries and resource growth for large documents; avoid accidental document-content disclosure.
<!-- portfolio-review:end -->
