# Scoring specification — v1.0

## Purpose and status

A preliminary, descriptive ordinal maturity model for the proposed IERP-AI framework. All items have equal numerical weight. The scores are not empirical risk probabilities, performance measures or regulatory conformity percentages. The model and anchors require expert review and validation.

## Requirements

| Dimension | Operational requirements |
|---|---|
| D1 — Clinical Safety | D1.1 Local validation; D1.2 Commissioning; D1.3 Continuous QA; D1.4 Failure mode identification; D1.5 Performance monitoring; D1.6 Clinical supervision |
| D2 — Radiation Protection | D2.1 Justification; D2.2 Dose optimization; D2.3 OAR protection; D2.4 Target coverage; D2.5 Dosimetric uncertainty; D2.6 Unintended exposure prevention |
| D3 — Bioethical Responsibility | D3.1 Autonomy; D3.2 Clinical benefit; D3.3 Avoidable harm prevention; D3.4 Fairness; D3.5 Patient communication; D3.6 Accountability |
| D4 — Transparency & Explainability | D4.1 Model documentation; D4.2 Meaningful explanations; D4.3 Decision traceability; D4.4 Uncertainty communication; D4.5 Human override; D4.6 Version traceability |
| D5 — Regulatory Governance | D5.1 Regulatory classification; D5.2 Risk management; D5.3 Data governance; D5.4 Institutional accountability; D5.5 Surveillance; D5.6 Lifecycle management |

## Preliminary five-level scale (0–4)

| Score | Level | Illustrative general anchor |
|---:|---|---|
| 0 | Absent | No documented implementation. |
| 1 | Initial | Initial or ad hoc implementation, with limited evidence. |
| 2 | Developing | Partial implementation, with formalization or evidence still incomplete. |
| 3 | Established | Documented implementation and routine application. |
| 4 | Optimized | Documented, maintained and systematically improved implementation. |
| N/A | Not applicable | A requirement is demonstrably inapplicable; written justification is required. |
| Unrated | Incomplete | No score or applicability decision yet. |

Anchors are generic and not validated item-specific rubrics. Do not treat inadequate evidence as N/A.

## Calculation

For a complete assessment, let A be the set of scored, applicable items. Let s_i be the assigned integer score in {0, 1, 2, 3, 4}, and n = |A|.

```text
Points = sum(s_i for i in A)
Maximum points = 4 × n
Maturity index (%) = 100 × Points / Maximum points, if n > 0
```

The same calculation is applied to each dimension's applicable requirements. The overall index is based on all applicable items combined, not the unweighted mean of dimension percentages. Thus each scored item has equal weight; a dimension's contribution to the overall index depends on how many items are applicable.

- A justified N/A contributes neither points nor maximum points.
- An unrated item or an N/A without justification makes the associated dimension and the overall index **Incomplete**. A partial scored-points subtotal may still be shown; progress bars show the current scored subset, not a finalized result.
- If all requirements in a completed scope are justified N/A, the result is **N/A**, not zero or 100%.
- Valid percentages are displayed to one decimal place.

## Independent critical-deficiency flag

The manually declared flag is independent of the maturity calculation. It neither changes the score nor automatically detects risk. When selected, the status calls for formal multidisciplinary reassessment and corrective action regardless of score. A clear flag does not establish safety or authorize clinical use. No maturity threshold automatically grants clinical approval.

## Worked examples — hypothetical

| Scenario | Expected calculation / display |
|---|---|
| All 30 items scored 3 | 90 / 120 = 75.0%; every dimension 18 / 24 = 75.0%. |
| All 30 items scored 4 | 120 / 120 = 100.0%; not clinical approval. |
| All 30 items scored 0 | 0 / 120 = 0.0%. |
| 29 items scored 3; 1 justified N/A | 87 / 116 = 75.0%. |
| 1 item unrated | Overall Incomplete; corresponding dimension Incomplete. |
| 1 unjustified N/A | Overall Incomplete until justification is supplied or a score is assigned. |
| All 30 items justified N/A | Overall N/A. |
| All 30 items scored 4 and critical flag selected | 100.0% remains; formal multidisciplinary reassessment and corrective action required. |

## Validation needs

The equal weighting, five-level scale, item-level evidence anchors, aggregation approach and safety flag require expert consensus, inter-rater reliability, usability, scoring sensitivity, formal software verification and prospective clinical-context evaluation. The focused code-level checks included here are not clinical or regulatory validation.
