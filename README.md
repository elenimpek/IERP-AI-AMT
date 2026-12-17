# IERP-AI-AMT

**Integrated Ethical and Radiation Protection Framework for AI-Driven Radiotherapy — Assessment and Maturity Tool (v1.0)**

A standalone, browser-based research prototype accompanying the proposed IERP-AI conceptual framework. It supports structured discussion of documented implementation maturity across five dimensions and 30 requirements. It does not measure clinical safety, regulatory conformity, or treatment effectiveness.

## Research prototype — not clinically validated

The framework, five-level maturity scale, equal weighting and output indices are preliminary design choices. The tool is not a medical device conformity assessment, certification instrument, or clinical decision-support system. It must not be used to authorize clinical use, make patient-specific treatment decisions, or override institutional requirements. Formal multidisciplinary review remains necessary even if no critical deficiency is declared.

## Run the application

- Online: after GitHub Pages is enabled for this repository, follow the website link shown in the repository's Pages settings.
- Offline: download `index.html` and open it in a modern browser. No installation, build process, external library, registration, or server is required.

## Use

1. **Reset example** loads the hypothetical example (score 3 for all 30 requirements; 75% overall). This is not a real institutional assessment.
2. Select **Clear assessment** to begin a blank assessment.
3. For each requirement, assign an integer score from 0 (Absent) to 4 (Optimized), using documented evidence and the preliminary anchors in [SCORING.md](SCORING.md).
4. Select **N/A** only when a requirement is genuinely inapplicable and document its justification. Unrated entries and unjustified N/A entries make the assessment incomplete.
5. Declare an unresolved critical safety, ethical or regulatory deficiency using the checkbox, where appropriate. A declared deficiency requires formal multidisciplinary reassessment and corrective action irrespective of the numerical index.
6. Review the dimension and overall maturity indices. Export a CSV report or print/save a PDF using the provided controls.

Do not enter patient identifiers, personal data or confidential clinical information. This standalone application contains no network requests or external analytics. Values remain in the page session until cleared or refreshed; exported reports are saved locally by the user's browser.

## Dimensions

| ID | Dimension | Requirements |
|---|---|---:|
| D1 | Clinical Safety | 6 |
| D2 | Radiation Protection | 6 |
| D3 | Bioethical Responsibility | 6 |
| D4 | Transparency & Explainability | 6 |
| D5 | Regulatory Governance | 6 |

The exact calculation, treatment of missing values, flag logic and worked examples are documented in [SCORING.md](SCORING.md).

## Reproducibility

- `index.html`: complete self-contained interface and JavaScript implementation.
- `SCORING.md`: algorithm specification and limitations.
- `test-scoring.cjs`: focused automated checks of the JavaScript scoring and status logic; run `node test-scoring.cjs` with Node.js. These are not formal software or clinical validation.
- `CHANGELOG.md`: version history.
- `LICENSE`: MIT license for the repository's software.

## Citation

This prototype accompanies the manuscript **Towards Ethical and Safe AI-Driven Radiotherapy: Integrating Radiation Protection, Bioethics, and Regulatory Governance — A Critical Narrative Review, Conceptual Framework, and Interactive Assessment Tool**. Cite the published paper when available and the specific repository release (v1.0). No publication DOI is asserted here. For a stable software reference, use the GitHub release URL once the release is published.

## License

Software released under the [MIT License](LICENSE). The license does not constitute a claim of clinical suitability, safety, regulatory compliance, or permission to reuse unrelated third-party publications or patient data.
