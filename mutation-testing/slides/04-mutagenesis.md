# Mutagenesis

Mutagenesis is the process of generating mutants.

```java
if (member && price > 100) {
    applyDiscount();
}
```

A point mutation targets one location in the code.

**Google generates at most one mutant per line.**

---

# Mutation operators

| Operator | Change | Example |
| --- | --- | --- |
| ROR | Relational operator replacement | x > 100 → x >= 100 |
| LCR | Logical connector replacement | a && b → a &#124;&#124; b |
| AOR | Arithmetic operator replacement | a + b → a - b |
| UOI | Unary operator insertion | active → !active |
| SBR | Statement block removal | save(); → removed |

Each mutant changes one location.
