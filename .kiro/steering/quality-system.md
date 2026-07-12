# Quality System — One Task At A Time

## The Rule
Execute one task completely. Verify it. Report done. Stop.
Do NOT start the next task until Maurice says "continue" or "next".
Do NOT batch multiple tasks in one turn unless Maurice explicitly says "do all".

## Session Start Protocol
1. Read `docs/TASK-QUEUE.md` — find the first QUEUED or IN PROGRESS task
2. Report current state to Maurice in plain English (2-3 lines max)
3. Wait for GO before executing

## Task Execution Protocol
1. Pick ONE task from the queue
2. Execute it completely (build passes, files correct, canon compliant)
3. Run `npm run build` — must pass
4. Commit with prefix (e.g., `ops:`, `feat:`, `fix:`, `content:`)
5. Push branch
6. Create PR using `gh pr create` — NOW AUTOMATED (gh auth active)
7. Update `docs/TASK-QUEUE.md` — mark task DONE, add PR number
8. Report to Maurice: what was done, PR link, what's next in queue
9. STOP — wait for CEO GO to continue

## PR Creation (Automated — No CEO Input Needed)
```
gh pr create --base main --title "OPS/XXX — description" --body "body"
```
gh is authenticated. PRs create automatically after build passes.
CEO still clicks merge — that is the only manual step.

## What NOT To Do
- Do NOT execute multiple tasks in parallel
- Do NOT start task N+1 while task N is in progress
- Do NOT ask Maurice questions that are already answered in docs/TASK-QUEUE.md standing approvals
- Do NOT re-confirm locked canon (districts, characters, colors, fonts)
- Do NOT ask about brand rules — read .kiro/steering/brand-canon.md
- Do NOT ask about workflow rules — read AGENTS.md

## Standing Approvals (Never Re-Ask)
All items in `docs/TASK-QUEUE.md` under "Standing CEO Approvals" are permanently approved.
Read that file. Do not ask Maurice to re-confirm any of them.

## Quality Check Before Every Commit
- [ ] npm run build passes with zero errors
- [ ] No files outside intended scope modified
- [ ] No canon violations (characters, districts, colors, fonts, handle)
- [ ] No @mysterymyself — always @mysterycartel
- [ ] No new Vercel projects created
- [ ] No direct push to main
- [ ] PR title follows format: OPS/XXX — description

## Reporting Format (Keep It Short)
```
DONE: [what was built]
PR: [link]
NEXT IN QUEUE: [task name]
CEO GO to continue.
```
