# Mutation testing pipeline

![Google's mutation testing pipeline](./images/pipeline.png)

**Before testing**  Check coverage, filter candidates and select operators.

**After testing**  Report selected survivors in code review.

---

# Code review in Critique

![A surviving mutant in Critique](./images/critique.png)

Google runs the relevant tests in parallel on separate versions.

**Review limit**

7 × total files in the changelist

3 files allow up to 21 findings.
