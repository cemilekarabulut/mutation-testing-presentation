<h1 style="margin-top:24px;font-size:58px">PIT configuration in pom.xml</h1>

| Setting | What it controls | Demo value |
| --- | --- | --- |
| `targetClasses` | Classes PIT mutates | `dev.demo.CheckoutService` |
| `targetTests` | Tests PIT runs | `dev.demo.CheckoutTest` |
| `mutators` | Mutation operators | `DEFAULTS` or `CONDITIONALS_BOUNDARY` |
| `outputFormats` | Report formats | `HTML`, `XML` |

<pre>mvn test org.pitest:pitest-maven:mutationCoverage</pre>

<small>JUnit 5 · The boundary profile selects only CONDITIONALS_BOUNDARY. The after profile adds CheckoutExtraTest.</small>
