# How Google develops heuristics

Reviewers can flag a finding as **“Not useful”**.

Engineers look for recurring patterns and write suppression rules.

```text
log.info("Discount applied");   →   removed
```

```text
items.size() == 0   →   items.size() <= 0
```

---

# Arid nodes in the abstract syntax tree

```java
if (eligible) {
    log.info("OK");
    applyDiscount();
}
```

- if (eligible)
    - Body
        - log.info("OK") — arid
        - **applyDiscount()**

A compound node is arid if and only if all its children are arid.
