# Mutants per changelist

![Mutant counts by selection strategy](./images/evaluation.png)

| Strategy | Median mutants |
| --- | --- |
| All mutations | 820 |
| One per line | 77 |
| One per line after filtering | **7** |

Google compared three strategies across **5,000 randomly sampled changelists**.

---

# Targeted vs. random selection

![Relative gains by language and operator, with random selection at zero](./images/figure9.png)

| Outcome per generated mutant | Relative gain |
| --- | --- |
| Survived the tests | **Over 40%** |
| Received a “Please fix” request | **Almost 50%** |

Across the full study, reviewers marked **82%** of the 66,798 rated findings as useful.
