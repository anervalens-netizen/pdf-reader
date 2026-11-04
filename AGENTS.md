

<!-- portfolio-review:start -->
## Development review

For application changes, the development agent requests/reuses both Codex Connector and DSH reviews of the current PR head, resolves confirmed findings, and checks required CI before normal merge/deploy. The owner does not coordinate mentions. Reuse requests on retries; record both review URLs, SHAs and dispositions in the active ContextKeep task. Status/read-only/trivial formatting work needs no worker. Incident restoration may precede review with a recorded follow-up. DSH reports must not mention other bots or request their own review. Use the concise shared workflow: https://github.com/anervalens-netizen/astancu-website/blob/master/ops/dsh-integration/DEVELOPMENT-WORKFLOW.md .

## Code Review Rules

- Preserve the original document and page/text correspondence; malformed/encrypted inputs must produce explicit errors without corrupting saved work.
- Check untrusted document input boundaries and resource growth for large documents; avoid accidental document-content disclosure.
<!-- portfolio-review:end -->
