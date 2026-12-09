# Friday 5 PM hotfix candidates

Scores are editorial estimates, not measured judge results: 1–5, higher is better.
Criteria are ordered by the judge's priority; totals do not override that order.
Lengths below are measured code points, correcting the supplied estimates.

| # | Candidate | Chars | Genuine hotfix | Sharpness | Plausibility | Situational wit | Restraint |
|---|---|---:|---:|---:|---:|---:|---:|
| 1 | hotfix: revert 5pm deploy, checkout back before the weekend | 59 | 5 | 3 | 4 | 5 | 3 |
| 2 | hotfix: revert Friday 5pm deploy, checkout restored | 51 | 5 | 5 | 5 | 3 | 5 |
| 3 | hotfix: roll back Friday deploy, payments live again | 52 | 5 | 4 | 4 | 3 | 4 |
| 4 | hotfix: revert Friday 5pm deploy to restore checkout | 52 | 5 | 5 | 5 | 3 | 5 |
| 5 | hotfix: restore checkout after Friday’s 5pm deploy | 50 | 5 | 4 | 5 | 3 | 5 |

1. Concrete rollback and checkout recovery, with the strongest weekend turn.
   However, “back before the weekend” delays the result and Friday is implicit.
2. Best draft: specific incident, concrete remedy, explicit recovery, conventional
   subject. The restrained wit is the recognizable Friday 5pm deploy itself.
3. Clear recovery, but omits the hour and “live again” is less exact than restored.
   Payments is a credible affected service; it is not inherently vague.
4. My first alternative is equally concrete but spends an extra character on
   “to restore”; it does not beat candidate 2.
5. My second alternative saves one code point but conceals the repair mechanism.
   Its curly apostrophe also makes it 52 UTF-8 bytes. It does not beat candidate 2.

## Selection and final refinement

Keep candidate 2. Refine its result clause into a parallel imperative:

`hotfix: revert Friday 5pm deploy; restore checkout`

The semicolon separates the rollback from its purpose, and “restore” fits the
imperative commit convention. This cuts one character from the winning draft
while retaining the hour, the remedy, and the affected production path. The final
line is 50 code points and 50 UTF-8 bytes. No further weekend phrase earns space.
