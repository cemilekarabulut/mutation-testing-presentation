# Mutants

A mutant is a copy of the code with a small change.

```text
Original    return price > 100;
Mutant      return price >= 100;
```

**Rule**  The discount applies only above 100.

---

# Mutation analysis

```java
assertFalse(hasDiscount(90));
assertTrue(hasDiscount(110));
```

| Price | Original | Mutant |
| --- | --- | --- |
| 90 | false | false |
| 110 | true | true |
| **100** | false | **true** |

**Survived** if all tests pass. **Killed** if a test fails.
