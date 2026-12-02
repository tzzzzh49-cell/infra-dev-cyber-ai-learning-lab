# Secure AI Ops Learning Lab

This repository combines a secure infrastructure lab with verifiable GitHub
learning evidence. Its public claim is deliberately modest: **“I learn with
rigour.”**

It is the long-running project behind **AegisOps Twin**: a Secure AI Ops
platform progressively built to observe Linux, networks and PostgreSQL, then
produce evidence-backed hypotheses under human approval.

## Start here

**Start the campaign in your browser.** From GitHub, choose **Code → Download
ZIP** and extract the folder, or use your existing Git checkout. With Python 3.11 or later
and Make installed, run this command in the folder containing the `Makefile`.

```bash
make campagne
```

Open the personal link printed in the terminal. The ten-minute introduction
uses J007 to explore when a slow service deserves an alert. Compare two
settings on six fictional readings and try a fresh case on your own. Continue
with J001 afterwards. Your browser keeps your notebook for the next session.
[Campaign and notebook instructions in French](TUTORIEL.md#jouer-la-campagne).

**For free practice**, open the [workshop selector](curriculum/v3.0.0/ateliers/index.html)
in your extracted copy. Pick any day to practise or repeat an exercise offline.
[Local workshop instructions in French](TUTORIEL.md#pratiquer-lia-pendant-une-séance).

Each of the 370 main days budgets one hour for hands-on AI and one hour for
the technical topic. Working consolidation sessions use the same split.
Follow the steps below to work with the Codex tutor in the official course.

The walkthrough and the cockpit prompts are in French.

1. **[See my first session](TUTORIEL.md#10-exemple--commencer-j001)**. Preview the goal for J001, what appears in the terminal and the first journal entry you will write.
2. **[Prepare my workstation](TUTORIEL.md#2-ce-quil-faut-préparer)**. Gather the prerequisites, then open a terminal at the root of your checkout.
3. **Resume my day**. Run the same command each time you return.

```bash
make learn
```

The cockpit shows the active day's objective and safety guidance. When it
prompts you to complete a section, press **Enter** to open your journal in the
editor, or **c** to discuss the step with the Codex tutor. Write your own
observations, then run `make learn` again to continue.

## Find your way

| I want to… | Start here |
| --- | --- |
| see the learning plan | [Roadmap](learning/roadmap.md) |
| find a file in the repository | [Repository map](docs/repository-map.md) |
| understand the lab architecture | [Architecture](docs/architecture.en.md) |
| develop, test or operate the lab | `make help-dev` and the [technical documentation](docs/README.md) |

## Learning contract

- The versioned active guide under `curriculum/` is the sole teaching and
  assessment source.
- The France Compétences page is not a learning source.
- Only the learner writes `learner.md` and `Statut: Validé`.
- Outside help or a full demonstration makes the attempt training-only until it
  is reconstructed from a clean state using the guide alone.
- A day advances only after learner validation, conforming CI and a `ready`
  Codex review.
- Public progress is `conforming days / 390`; it is not a score,
  certification or claim of expertise.

Professor mode is enabled only through an explicit `$aegis-professor`
invocation. Ordinary Codex work remains ordinary development work.

## Lab and maintainer commands

To test the campaign after a change, run `make test-campagne` with Python 3.12 and
Node.js 22.7 or later. It checks local server access, the page and its assets,
the catalogue of 390 missions, workshop calculations, and notebook storage,
export and import.

The existing FastAPI, Docker Compose, diagnostics, Ansible, security CI, VPS,
mTLS, OIDC and Restic material remains available as lab support. Existing work
is mapped in [`learning/lab-map.yml`](learning/lab-map.yml) but receives no
automatic learning credit.

```bash
make help-dev
make check
```

Technical documentation is indexed in [`docs/README.md`](docs/README.md).
