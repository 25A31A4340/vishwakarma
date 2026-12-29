"""
Static integrity, trust-metadata, import, and secret checks for Version 1.
Uses Python standard library only (zero external packages).

Run:
    python scripts/validate.py
"""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
ERRORS: list[str] = []
WARNINGS: list[str] = []


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def check_es_imports() -> None:
    """Verify every relative ES module import resolves to an existing file."""
    import_re = re.compile(r"""from\s+["'](\.[^"']+)["']""")
    src_files = list((ROOT / "src").rglob("*.js")) + list((ROOT / "data").rglob("*.js"))
    checked = 0
    for f in src_files:
        text = read_text(f)
        for rel in import_re.findall(text):
            target = (f.parent / rel).resolve()
            checked += 1
            if not target.exists():
                ERRORS.append(f"Broken import in {f.relative_to(ROOT)}: {rel}")
    print(f"[OK] Checked {checked} relative ES module imports across {len(src_files)} JS files.")


def check_html_assets() -> None:
    html = read_text(ROOT / "index.html")
    refs = re.findall(r"""(?:src|href)=["'](\./[^"']+)["']""", html)
    for rel in refs:
        clean_rel = rel.split("?", 1)[0].split("#", 1)[0]
        target = (ROOT / clean_rel).resolve()
        if not target.exists():
            ERRORS.append(f"Missing asset referenced in index.html: {rel}")
    if re.search(r"""href=["']#["']""", html):
        ERRORS.append("Dead href='#' found in index.html")
    print(f"[OK] Checked {len(refs)} local asset references in index.html.")


def check_dead_links_and_xss_patterns() -> None:
    code_files = list((ROOT / "src").rglob("*.js")) + [ROOT / "index.html"]
    for f in code_files:
        text = read_text(f)
        if re.search(r"""href=["']#["']""", text):
            ERRORS.append(f"Dead href='#' placeholder found in {f.relative_to(ROOT)}")
        if re.search(r"""\sonclick\s*=""", text, re.IGNORECASE):
            ERRORS.append(f"Inline onclick handler found in {f.relative_to(ROOT)}")
        if re.search(r"""window\.(alert|confirm|prompt)\(""", text):
            ERRORS.append(f"Blocking browser dialog found in {f.relative_to(ROOT)}")
    print("[OK] Checked for dead href='#', inline onclick, and blocking browser dialogs.")


def check_no_secrets() -> None:
    patterns = [
        ("Google API key", re.compile(r"AIza[0-9A-Za-z\-_]{20,}")),
        ("OpenAI-style key", re.compile(r"sk-[0-9A-Za-z]{20,}")),
        ("GitHub token", re.compile(r"gh[pousr]_[0-9A-Za-z]{20,}")),
        ("Private key block", re.compile(r"BEGIN (?:RSA |EC )?PRIVATE KEY")),
    ]
    files = (
        list((ROOT / "src").rglob("*.js"))
        + list((ROOT / "data").rglob("*.js"))
        + list((ROOT / "api").rglob("*.js"))
        + list((ROOT / "cloudflare-worker").rglob("*.js"))
        + [ROOT / "index.html", ROOT / "server.py", ROOT / "README.md", ROOT / ".env.example"]
    )
    for f in files:
        if not f.exists():
            continue
        text = read_text(f)
        for label, rx in patterns:
            if rx.search(text):
                ERRORS.append(f"Potential secret ({label}) detected in {f.relative_to(ROOT)}")
    print("[OK] Checked all source and doc files for hard-coded secrets.")


def check_data_cross_refs_and_trust() -> None:
    concepts_files = [
        ROOT / "data" / "concepts.js",
        ROOT / "data" / "conceptsAi.js",
        ROOT / "data" / "conceptsFoundations.js",
        ROOT / "data" / "conceptsInterview.js",
    ]
    concepts_txt = "\n".join(read_text(p) for p in concepts_files)
    companies_txt = read_text(ROOT / "data" / "companies.js")
    roadmap_files = [
        ROOT / "data" / "roadmaps.js",
        ROOT / "data" / "roadmapsRolesA.js",
        ROOT / "data" / "roadmapsRolesB.js",
        ROOT / "data" / "roadmapsSkillsA.js",
        ROOT / "data" / "roadmapsSkillsB.js",
        ROOT / "data" / "roadmapsBestPractices.js",
    ]
    all_roadmaps_txt = "\n".join(read_text(p) for p in roadmap_files)
    models_txt = read_text(ROOT / "data" / "models.js")

    concept_ids = set(re.findall(r'^\s{2}\{\s*\n\s{4}id:\s*"([^"]+)"', concepts_txt, re.MULTILINE))
    company_ids = set(re.findall(r'^\s{2}\{\s*\n\s{4}id:\s*"([^"]+)"', companies_txt, re.MULTILINE))
    roadmaps_txt = read_text(ROOT / "data" / "roadmaps.js")
    roadmap_ids = set(re.findall(r'^\s{2}\{\s*\n\s{4}id:\s*"([^"]+)"', roadmaps_txt, re.MULTILINE))
    roadmap_ids |= set(re.findall(r'makeRoadmap\("([^"]+)"', all_roadmaps_txt))
    bench_block = models_txt.split("export const BENCHMARKS", 1)[1].split("export const MODEL_ENTRIES", 1)[0]
    benchmark_ids = set(re.findall(r'^\s{4}id:\s*"([^"]+)"', bench_block, re.MULTILINE))

    if len(concept_ids) < 8:
        ERRORS.append(f"Expected >= 8 concepts, found {len(concept_ids)}")
    if len(company_ids) < 5:
        ERRORS.append(f"Expected >= 5 companies, found {len(company_ids)}")
    if not {"ai-engineer", "ml-engineer", "data-scientist"}.issubset(roadmap_ids):
        ERRORS.append(f"Missing core flagship roadmap IDs from: {sorted(roadmap_ids)[:10]}")

    # Check required requested concept keywords are present
    required_concepts = {
        "rag",
        "embeddings",
        "fine-tuning",
        "tokens",
        "context-windows",
        "model-evaluation",
        "agents",
        "mcp",
    }
    missing_concepts = required_concepts - concept_ids
    if missing_concepts:
        ERRORS.append(f"Missing required concept IDs: {sorted(missing_concepts)}")

    # Check duplicate concept IDs across merged concept files
    all_concept_id_list = re.findall(r'^\s{2}\{\s*\n\s{4}id:\s*"([^"]+)"', concepts_txt, re.MULTILINE)
    if len(all_concept_id_list) != len(set(all_concept_id_list)):
        dups = sorted({x for x in all_concept_id_list if all_concept_id_list.count(x) > 1})
        ERRORS.append(f"Duplicate concept IDs across data/concepts*.js: {dups}")

    # Validate cross-referenced IDs in all arrays
    for name, text in [("concepts.js", concepts_txt), ("companies.js", companies_txt), ("roadmaps.js", roadmaps_txt)]:
        for block in re.findall(r'relatedConceptIds:\s*\[([^\]]*)\]', text):
            for cid in re.findall(r'"([^"]+)"', block):
                if cid not in concept_ids:
                    ERRORS.append(f"{name}: unknown relatedConceptId '{cid}'")
        for block in re.findall(r'relatedRoadmapIds:\s*\[([^\]]*)\]', text):
            for rid in re.findall(r'"([^"]+)"', block):
                if rid not in roadmap_ids:
                    ERRORS.append(f"{name}: unknown relatedRoadmapId '{rid}'")
        for block in re.findall(r'relatedCompanyIds:\s*\[([^\]]*)\]', text):
            for coid in re.findall(r'"([^"]+)"', block):
                if coid not in company_ids:
                    ERRORS.append(f"{name}: unknown relatedCompanyId '{coid}'")

    # Ensure model benchmark IDs match
    for bid in re.findall(r'benchmarkId:\s*"([^"]+)"', models_txt):
        if bid not in benchmark_ids:
            ERRORS.append(f"models.js: unknown benchmarkId '{bid}'")

    # Ensure no non-comment record claims verified without a real ISO date
    for name, text in [
        ("concepts.js", concepts_txt),
        ("companies.js", companies_txt),
        ("roadmaps.js", all_roadmaps_txt),
        ("models.js", models_txt),
    ]:
        no_comments = re.sub(r"/\*[\s\S]*?\*/", "", text)
        no_comments = re.sub(r"//[^\n]*", "", no_comments)
        for m in re.finditer(r'reviewStatus:\s*"verified"', no_comments):
            window = no_comments[m.start() : m.start() + 180]
            if not re.search(r'lastCheckedDate:\s*"\d{4}-\d{2}-\d{2}"', window):
                ERRORS.append(f"{name}: contains reviewStatus='verified' without an ISO lastCheckedDate")
        for url in re.findall(r'https?://[^\s"\'`,)]+', no_comments):
            if "example.com" in url.lower():
                WARNINGS.append(f"{name}: placeholder example.com URL found: {url}")
            if any(bad in url for bad in ["<", ">", "{", "}"]):
                ERRORS.append(f"{name}: malformed URL '{url}'")

    # Count roadmap steps
    step_ids = re.findall(r'id:\s*"(?:ai|ml|ds)-s\d+-\d+"', roadmaps_txt)
    if len(step_ids) != len(set(step_ids)):
        ERRORS.append("Duplicate roadmap step IDs detected!")

    # Validate Version 2 & Version 3 data files
    news_txt = read_text(ROOT / "data" / "news.js")
    papers_txt = read_text(ROOT / "data" / "papers.js")
    interns_txt = read_text(ROOT / "data" / "internships.js")
    algos_txt = read_text(ROOT / "data" / "algorithms.js")
    visions_txt = read_text(ROOT / "data" / "visions.js")
    movies_txt = read_text(ROOT / "data" / "movies.js")

    for name, text in [
        ("news.js", news_txt),
        ("papers.js", papers_txt),
        ("internships.js", interns_txt),
        ("algorithms.js", algos_txt),
        ("visions.js", visions_txt),
        ("movies.js", movies_txt),
    ]:
        for cid in re.findall(r'companyId:\s*"([^"]+)"', text):
            if cid not in company_ids:
                ERRORS.append(f"{name}: unknown companyId '{cid}' (must exist in Dream Companies)")
        for block in re.findall(r'relatedRoadmapIds:\s*\[([^\]]*)\]', text):
            for rid in re.findall(r'"([^"]+)"', block):
                if rid not in roadmap_ids:
                    ERRORS.append(f"{name}: unknown relatedRoadmapId '{rid}'")
        for block in re.findall(r'relatedConceptIds:\s*\[([^\]]*)\]', text):
            for ccid in re.findall(r'"([^"]+)"', block):
                if ccid not in concept_ids:
                    ERRORS.append(f"{name}: unknown relatedConceptId '{ccid}'")
        for m in re.finditer(r'reviewStatus:\s*"verified"', text):
            window = text[m.start() : m.start() + 180]
            if not re.search(r'lastCheckedDate:\s*"\d{4}-\d{2}-\d{2}"', window):
                ERRORS.append(f"{name}: contains reviewStatus='verified' without an ISO lastCheckedDate")

    news_count = len(re.findall(r'^\s{4}id:\s*"([^"]+)"', news_txt, re.MULTILINE))
    paper_count = len(re.findall(r'^\s{4}id:\s*"([^"]+)"', papers_txt, re.MULTILINE))
    intern_count = len(re.findall(r'^\s{4}id:\s*"([^"]+)"', interns_txt, re.MULTILINE))
    algo_count = len(re.findall(r'^\s{4}id:\s*"([^"]+)"', algos_txt, re.MULTILINE))
    vision_count = len(re.findall(r'^\s{4}id:\s*"([^"]+)"', visions_txt, re.MULTILINE))
    movie_count = len(re.findall(r'^\s{4}id:\s*"([^"]+)"', movies_txt, re.MULTILINE))

    print(
        f"[OK] Validated data graph: {len(roadmap_ids)} roadmaps ({len(step_ids)} steps), "
        f"{len(benchmark_ids)} benchmarks, {len(company_ids)} companies, {len(concept_ids)} concepts, "
        f"{news_count} news records, {paper_count} papers, {intern_count} internship records, "
        f"{algo_count} algorithms, {vision_count} vision journeys, {movie_count} movies/series."
    )


def check_css_braces() -> None:
    for css_file in sorted((ROOT / "styles").glob("*.css")):
        txt = read_text(css_file)
        if txt.count("{") != txt.count("}"):
            ERRORS.append(f"Unbalanced braces in {css_file.relative_to(ROOT)}")
    print("[OK] Checked CSS brace balance across styles/*.css.")


def check_bundle_exists() -> None:
    bundle = ROOT / "app.bundle.js"
    if not bundle.exists() or bundle.stat().st_size == 0:
        ERRORS.append("Missing or empty app.bundle.js (run python scripts/bundle.py).")
    else:
        bundle_mtime = bundle.stat().st_mtime
        sources = list((ROOT / "src").rglob("*.js")) + list((ROOT / "data").rglob("*.js"))
        newer = [f.relative_to(ROOT) for f in sources if f.stat().st_mtime > bundle_mtime + 1]
        if newer:
            ERRORS.append(
                f"app.bundle.js is older than {', '.join(str(x) for x in newer)} — run python scripts/bundle.py."
            )
    print("[OK] Checked app.bundle.js exists and is up to date.")


def main() -> None:
    check_html_assets()
    check_es_imports()
    check_bundle_exists()
    check_dead_links_and_xss_patterns()
    check_no_secrets()
    check_data_cross_refs_and_trust()
    check_css_braces()

    for w in WARNINGS:
        print(f"[WARN] {w}")
    if ERRORS:
        for e in ERRORS:
            print(f"[FAIL] {e}", file=sys.stderr)
        sys.exit(1)
    print("\nAll static validation checks passed.")


if __name__ == "__main__":
    main()
