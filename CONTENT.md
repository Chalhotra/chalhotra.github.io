# Content provenance and remaining inputs

Audited 27 November 2026. This file is editorial documentation, not visitor-facing content.

## Sources

- Identity, project dates, descriptions, and contribution summaries: owner’s task brief, cross-checked against the supplied resume `23323039_SDE_2026-10-30_19_13_45.pdf`.
- Resume copied unchanged to `public/resume/soumil-malhotra.pdf`. Its embedded contact details are part of the original document; no email or phone link has been added to the website.
- StudyPortal: local sibling `../studyportal/StudyPortal-Mobile-Backend`, including `mix.exs`, README, domain modules, Ecto queries, and S3 storage integration. Git remote identifies `sdslabs/StudyPortal-Mobile-Backend`, but public GitHub API verification returned 404; backend link omitted. The Flutter frontend link was verified through the owner’s public repository list. The MCP extension and Flutter app remain in development. Campus-scale concurrency is a design target, not a measured result.
- Ray tracer: local sibling `../ray-tracer/main.cpp`, `vec3.h`, `color.h`, `ray.h`, and `CMakeLists.txt`. Current output is a gradient; the unfinished ray class is not used by main. No intersections, camera, materials, or lighting claimed. `image2.png` copied unchanged as the actual output. No Git remote exists in the local directory and no matching public repository was returned by GitHub search.
- Monumento: GitHub API search for `author:Chalhotra repo:AOSSIE-Org/Monumento type:pr`. Merged PRs #213, #230, #253, and #198 are linked directly. PR #218 was closed without merging and is not claimed as merged.
- Semantic recommender: public repository and local `../semantic-book-recommender/gradio_dashboard.py`. Verified sentence embeddings, Chroma similarity search, ISBN join, and Gradio gallery. Tutorial origin is explicit. Category/tone controls exist but filtering is not implemented in the retrieval function; no filtering claim is made.
- Krypto, neural translation, and time series: supplied descriptions and resume. Sources were not found in the accessible workspace/public repository listing; no unverified extra technologies or quantitative results added.
- Research: https://arxiv.org/abs/2610.18039 and https://arxiv.org/html/2610.18039v3, accessed 27 November 2026. Latest arXiv title is **Prune-and-Merge: Training-Free Scaling of Vision Transformers**. The supplied workshop title remains visible as context. Author order, co-author role, workshop acceptance, and methodology follow the paper. No author-specific contribution is inferred. BibTeX is a minimal arXiv citation constructed from the verified record. OpenReview forum content was unavailable to the browsing tool; original supplied links are retained. The arXiv record confirms workshop acceptance.
- C++, Dart, Python verified by resume/source; Elixir, Phoenix, Ecto, PostgreSQL, S3 verified in StudyPortal. Git verified by local/public repositories. Skills do not list every dependency.

## Inputs still useful

1. Public/shareable repository URLs for StudyPortal backend, From Neurons to Transformers, Krypto, Time Series Forecasting Analysis, and Ray Tracer. Replace the `https://github.com/` placeholders in `data/projects.mjs` with the respective repository URLs. StudyPortal already includes its verified Flutter frontend link.
2. Real screenshots for StudyPortal and other applications, if you want them included. None were invented. Source-backed workflow diagrams provide context in the meantime.
3. Confirm an email address if you want a separate contact link. No email is displayed in site text.

## Preserved material

The two original sample Markdown posts, original profile image, original Omega SVG/favicon, legacy CSS modules, and date/post utilities remain available. The sample articles are not publicly generated. Initial modifications to `package-lock.json` and `yarn.lock` were preserved, and the root resume PDF was not edited or moved.
