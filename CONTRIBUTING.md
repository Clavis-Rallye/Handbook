# Contributing to the Clavis handbook

Thank you for your interest. The rules of [Clavis](https://github.com/Clavis-Rallye/Clavis/blob/main/CONTRIBUTING.md)
apply here too. This file holds what differs.

- **Issues** go to [`Clavis-Rallye/Clavis`](https://github.com/Clavis-Rallye/Clavis/issues).
- **A page exists twice.** Change the German page in `docs/` and the English page in `docs/en/` together.
- **A release page speaks only about the application.** `python3 scripts/check-public-register.py docs/releases docs/en/releases`
  checks that.
- **Before a pull request,** run `npm run docs:build`. It fails on a dead link.
- **Every commit** ends with a `Signed-off-by` line. `git commit -s` adds it.

By opening a pull request you agree that your contribution is licensed under the
[Clavis Public Licence 1.0](LICENSE).
