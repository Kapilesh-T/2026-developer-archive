# 2026 Developer Archive — Kapilesh

A personal, responsive archive of my 2026 developer journey: learning milestones, projects, an adversarial machine-learning experiment, lessons, and goals for 2027.

![2026 Developer Archive cover](assets/2026-archive-cover.svg)

**Live site:** https://kapilesh-t.github.io/2026-developer-archive/

## Built with

- HTML5
- CSS3
- Vanilla JavaScript
- GitHub Pages

No framework, build step, backend, or paid hosting is required.

## Project structure

```text
2026-developer-archive/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Kapilesh-T/2026-developer-archive.git
   ```
2. Open the project folder.
3. Open `index.html` in a browser.

For a local development server, you can use the VS Code Live Server extension or Python's built-in server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Open the repository's **Settings**.
2. Select **Pages** in the sidebar.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/(root)` folder.
5. Save and wait for GitHub Pages to publish the site.
6. Confirm that the published URL matches the **Live site** link above.

## Featured work

- [JAX Model Inference & Robustness](https://github.com/Kapilesh-T/jax-model-inference-benchmark)
- [Linux Projects](https://github.com/Kapilesh-T/Linux-Projects)
- [Main portfolio](https://kapilesh-t.github.io/Kapilesh-T/)
- [Live 2026 archive](https://kapilesh-t.github.io/2026-developer-archive/)

The JAX experiment records 93.89% mean clean accuracy and 5.22% mean accuracy under the tested PGD configuration (epsilon 0.20), across five experimental seeds. At epsilon 0.10, mean PGD accuracy is 60.00%. The results are means over seeds 42–46 for a small classifier on scikit-learn’s 8×8 digits. The recorded experiment environment used JAX 0.12.1 and NumPy 2.5.5; the current project dependency pin may be newer. These values describe this specific experiment and configuration; they are not general claims about model robustness. See [the full robustness report](https://github.com/Kapilesh-T/jax-model-inference-benchmark/blob/main/docs/ROBUSTNESS.md) for the full table, threat model and limitations.

## AI assistance and attribution

AI tools assisted parts of the development, review, debugging and documentation workflow. The project owner is responsible for reviewing the implementation, running and interpreting the experiments, and verifying the published claims. The JAX experiment is educational and uses established attack methods; it does not claim a novel attack or defense.

## What broke and what I changed

During the responsive-layout review, the hero section became cramped and its content overlapped at several tablet and mobile viewport widths. The original two-column layout was not adapting cleanly to narrower screens. I changed the responsive breakpoint so the hero stacks into one column and adjusted the aside spacing and height. This was a useful reminder that a layout that looks correct on a desktop is not automatically usable on a phone. The CSS change is in the responsive rules; it still needs a final check on real devices and across browsers.

## Accuracy and attribution

This archive is a personal record. Milestone dates are kept broad where exact dates have not been verified. Course completions and learning pathways are described as learning achievements, not professional certifications. Project links point to their original repositories.

## License

No license has been added. Unless a license is added, standard copyright applies and reuse is not automatically granted.
