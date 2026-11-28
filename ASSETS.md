# Basitix — 3D & Visual Assets Registry (`ASSETS.md`)

## 1. Anatomical Human Brain 3D Model (`public/models/brain.glb`)

- **File:** `public/models/brain.glb` (and surface-sampled point-cloud buffer `public/models/brain-cloud.bin`)
- **Anatomical Source:** BodyParts3D / Anatomography Archive (Database Center for Life Science, Research Organization of Information and Systems, Japan), web-optimized glTF 2.0 binary distribution via `organui/brain-3d`.
- **Source URL:** `https://github.com/organui/brain-3d/blob/main/public/models/brain.glb`
- **License:** Creative Commons Attribution 4.0 International (**CC BY 4.0**) / BodyParts3D CC BY-SA 2.1 JP compatible attribution.
- **Attribution:** *"BodyParts3D, © The Database Center for Life Science licensed under CC Attribution."*
- **Anatomical Nodes Included (FMA Ontology Mapped):**
  1. **Prefrontal / Frontal Cortex (`logic` — Logic Core):** `left-frontal` (`FMA72970`), `right-frontal` (`FMA72969`)
  2. **Hippocampus (`memory` — Memory Core):** `left-hippocampus` (`FMA74036`), `right-hippocampus` (`FMA74035`), inner limbic ventricular structures
  3. **Temporal Lobe (`comms` — Comms Core):** `left-temporal` (`FMA72974`), `right-temporal` (`FMA72973`)
  4. **Occipital Lobe (`canvas` — Canvas Core):** `left-occipital` (`FMA72976`), `right-occipital` (`FMA72975`)
  5. **Parietal Lobe (`input` — Input Core):** `left-parietal` (`FMA72972`), `right-parietal` (`FMA72971`)
  6. **Cerebellum (`flow` — Flow Core):** `cerebellum` (`FMA67944`)
  7. **Brainstem (`pulse` — Pulse Core):** `midbrain` (`FMA62001`), `pons` (`FMA67943`), `medulla` (`FMA62004`)

## 2. Static Fallback Renders (`public/images/basitix-brain-architecture.avif` & `.webp`)

- Pre-rendered directly from the 32,000-point surface cloud sampled from `public/models/brain.glb` with identical studio Fresnel rim lighting, depth fade, and transparent alpha channel.
