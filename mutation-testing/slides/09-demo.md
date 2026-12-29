<h1 style="margin-top:24px;font-size:58px">PIT configuration in pom.xml</h1>

| Setting | What it controls | Demo value |
| --- | --- | --- |
| `targetClasses` | Classes PIT mutates | `dev.demo.CheckoutService` |
| `targetTests` | Tests PIT runs | `dev.demo.CheckoutTest` |
| `mutators` | Mutation operators | `DEFAULTS` or `CONDITIONALS_BOUNDARY` |
| `outputFormats` | Report formats | `HTML`, `XML` |
