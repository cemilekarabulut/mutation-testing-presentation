# Random and targeted selection

```text
if (member && price > 100)   →   LCR or ROR?
```

| Strategy | Operator order |
| --- | --- |
| Random | Shuffle the operators. |
| Targeted | Rank operators using similar AST contexts. |

**Survivability** measures how often tests miss a mutant.

**Productivity** measures how often developers rate a mutant as useful.
