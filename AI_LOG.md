# AI Prompt-and-Diff Log

## 2026-12-01 — Reconcile the published coursework and CrowPanel app

The operator requested updates to both repositories according to their respective requirements. Codex brought the existing M7 refactor and M8 observability commits into the main branch and linked their evidence in the README. The README identifies the corresponding private firmware revision and the flow-to-liquid-reference workflow. The public implementation remains the desktop HTTP and SQLite coursework.

Local verification used Node 24 and the committed dependency lock. The production build, 23 Vitest cases, 27 M6 acceptance and unit tests, and two Playwright browser tests passed. The historical M7 evidence verifier also passed on the M7 evidence revision.

## 2026-10-01 - M5 walking skeleton and CI evidence

**Input:** Three user-supplied IAP M5 screenshots requiring a real request-to-storage slice, successful CI build/test run, working screenshots, repository URL, and prompt-and-diff log.

**Tool:** OpenAI Codex assisted with implementation, tests, docs, and publication; Playwright captured the running browser UI. No separate AI elicitation was required.

**Baseline:** Synced public main to `7468b91`, preserving prior work. No serial device was detected. The user was asked about board availability; work proceeded with a disclosed desktop developer path. The full private application was not copied.

| Task / decision | Resulting diff |
| --- | --- |
| Implement a narrow real record lifecycle | Added `src/run-history.js` for validation, creation, cancellation, and recovery. A developer recovery record does not authorize a pump. |
| Store actual requests and return committed reads | Added `src/sqlite-history.js`: SQLite file, transactions, one-pending constraint, stable IDs, terminal protection, and 50-outcome retention. |
| Expose a working edge | Added HTTP server and browser form/history, with real errors and explicitly unavailable measurements. |
| Build and test the desktop layers | Added esbuild build, 11 database tests alongside 12 calculator tests, and 2 browser tests against the built server. |
| Capture deliberate evidence | Browser test directly queries SQLite, kills/restarts the server twice, and captures Pending, recovered, rejected, and cancelled states. Saved four PNGs and observed JSON under `docs/evidence/m5/`. |
| Run meaningful CI | Added pinned Actions workflow: Node 24, locked install, production build, tests, Chromium, and browser/restart tests with artifact upload. |
| Explain the scope | Added ADR-002, README commands, and M5 submission guide. Embedded integration remains separately unverified. |

**Local verification:** Build succeeded; all 23 calculator/database tests and 2 end-to-end tests passed. A real failed SQLite write was tested using query-only mode. Screenshots came from actual UI operations and process restarts, and were checked against saved row evidence. CI success is reported only after a completed remote run is verified and linked.

**Remote verification:** [CI run 36926306691](https://github.com/treybarrett1/liquid-dispensing-iap/actions/runs/36926306691) completed successfully on October 1 for implementation commit `1bbf5e459a592b4744cb05e1c825948d9ba94a42`. Production build, 23 calculator/database tests, 2 end-to-end tests, and screenshot/report upload passed. A follow-up documentation-only commit adds this exact run link to the submission evidence.

**Exact diff:** `git diff 7468b91..HEAD -- .github .gitignore package.json package-lock.json scripts src web test playwright.config.js README.md AI_LOG.md docs/M5_SUBMISSION.md docs/adr/ADR-002-desktop-storage-slice.md docs/evidence/m5`.

**Limits:** Desktop persistence/recovery is implemented; physical control, calibration, additions, and the complete app are not. One server process owns a database. Process restart is not a flash power-cut test. No course-site submission is performed.

## 2026-09-22 - M4 ADR-001

**User prompt:** "Do as you did before", accompanied by two screenshots of IAP M4 - ADR-001. The assignment requires a real architecture decision, context, an unambiguous decision, at least two genuine alternatives with rejection reasons, consequences naming what becomes harder, committed markdown, a repository/file URL, and a prompt-and-diff log.

**Tool:** OpenAI Codex assisted with selecting a documented decision, drafting the ADR, checking consistency, and repository publication. No separate AI-draft experiment was required or conducted for M4.

**Baseline and evidence:** Synced the local public checkout to `a77426d`, preserving the existing M3 critique and hand-drawn diagram. The decision comes from the already committed M3 model: one durable `RunRecord` spanning Pending and terminal states, owning addition values, with transient `FillSession` state. The first AI draft and M3 critique document the alternative of separate marker/outcome objects. The append-only event-history option was evaluated while writing this ADR on September 22, not represented as an earlier implementation or benchmark.

**Prompt-and-diff sequence:**

| Input / decision | Resulting diff |
| --- | --- |
| Use an architecture choice evidenced in M3 rather than inventing an unrelated decision | Added `docs/adr/ADR-001-durable-run-record.md`, with links to the actual M2/M3 evidence. |
| Compare one logical run record with separate marker/outcome objects and an append-only domain-event stream | Wrote explicit benefits, reasons for rejection, and what is lost by rejecting each alternative; distinguished logical records from physical storage/journaling. |
| Give consequences equal weight to benefits | Documented crash-safe update and eviction complexity, write cost, schema validation, lost event detail, bounded history, and concurrency limits, plus conditions for reconsidering. |
| Make submission evidence accessible | Added `docs/M4_SUBMISSION.md`, the direct ADR link and rubric mapping, and README links. |

**Verification:** Checked the four required ADR sections, two named alternatives, relative links, consistency with M2/M3, markdown whitespace, and the documentation-only diff. Existing app code, dependencies, tests, prior milestone artifacts, and toolchain-check source are unchanged. No runtime, firmware, power-interruption, or physical performance results are claimed for this documentation change; no new unit tests were added. After pushing, verify public visibility, remote `main`, and file hashes against the local commit.

**Exact diff:** `git diff a77426d..HEAD -- README.md AI_LOG.md docs/M4_SUBMISSION.md docs/adr/ADR-001-durable-run-record.md`. This entry records the M4 request and changes only.

**Boundary:** Accepted design is distinct from implemented persistence. Publishing the repository evidence is distinct from submitting it to the course website.

## 2026-09-20 - M3 domain model and AI critique

**User prompt:** "next assignment", accompanied by the IAP M3 Domain Model and AI Critique assignment. It requires an AI model drafted from M2 and saved before revision, a revised class/ER diagram image and source, a specific structural critique, and this prompt-and-diff log.

**Tools and authorship:** One independent Codex agent drafted the initial model from the exact M2 requirements. The main Codex session assisted with the revised model and critique. Mermaid CLI 11.17.0 rendered the diagram through an existing local Chromium executable. No unaided student authorship is claimed. The separate session returned no independent model-version identifier.

**Baseline:** Synced public `main` to `d836675660876fc5fea90688d79d65f282563501`. M2 requirements were unchanged. The [exact AI prompt](docs/ai/M3_DOMAIN_PROMPT.txt) permitted reading only `docs/M2_REQUIREMENTS.md` and requested a Mermaid class diagram, relationship explanation, traceability, and open questions. No competing model or desired critique findings were supplied. The [first completed answer](docs/ai/M3_DOMAIN_FIRST_DRAFT.md) was preserved unchanged and committed as `63ed81fbe1d2f656462e44a1b8e0c12de60acdc7` before revision began. [Provenance](docs/ai/M3_DOMAIN_CONTEXT.md) records the input/output hashes and collection method.

**Prompt-and-diff sequence:**

| Step | Input / decision | Resulting change |
| --- | --- | --- |
| 1 | Ask for a domain model from the existing M2 requirements | Added the exact request, full unchanged first answer, and provenance; saved these in their own evidence commit. |
| 2 | Inspect the AI's 13 ordinary classes and three enums against M2 | Identified unnecessary request/preparation/gesture objects, ambiguous runtime-versus-durable ownership, repeated counters, and an unsupported historical calibration association. Findings are grounded in the saved answer, not the assignment's generic warning about User/Role entities. |
| 3 | Separate current interaction from durable evidence | Added a seven-class Mermaid model: FillSession, BottleSpec, Calibration, SensorFrame, RunRecord, ManualAddition, LocalHistory. Pending and terminal states share one run identity; retained addition values have one durable owner. |
| 4 | Make behavioral and capacity constraints explicit | Added a model explanation with one traceability row per class, state/type definitions, multiplicities, pending-to-terminal recovery, the 50-terminal-plus-one-pending constraint, and remaining integration decisions. |
| 5 | Compare the two structures | Added the written critique covering over-modelling, under-modelling, guessed relationships, correct choices, and reasons for each revision. |
| 6 | Export and inspect the image | Added PNG/SVG outputs and renderer configuration. Shortened wrapped attribute labels and used a left-to-right layout after inspecting the export; domain semantics were unchanged. Added the retention invariant directly to the image. |
| 7 | Package submission evidence | Added `docs/M3_SUBMISSION.md`, reproduction commands and rubric mapping; linked M3 from README and updated this log. |

**Validation:** Parsed/rendered the Mermaid source successfully with CLI 11.17.0, inspected the exported image, checked relative document links and M2 traceability, and checked hashes proving the initial AI answer and M2 requirements remain unchanged. The documentation-only diff leaves the application source, dependencies, tests, and toolchain-check source at their previous versions. No new behavior was implemented, so no new unit tests or firmware/hardware tests were added or claimed. M2's prior 12 passing calculator tests remain historical evidence for unchanged code. Publication is checked after push against remote visibility, `main`, and file hashes.

**Review exact edits:** `git diff d836675660876fc5fea90688d79d65f282563501..HEAD -- README.md AI_LOG.md docs`. The first-draft collection commit is followed by a separate revision/evidence commit. The AI response contains an intentional Markdown two-space line break; it is retained verbatim rather than altered to satisfy a trailing-whitespace check. The remaining authored files pass normal whitespace checks.

**Limits:** The model does not establish physical fit, calibration, timing compliance, crash-safe storage, or pump behavior. The repository package is prepared for course submission; no course-site submission is performed.

## 2026-09-20 - M2 requirements and AI elicitation audit

**Tool:** OpenAI Codex for repository work, project-specific requirements, and audit drafting; one separate Codex agent session for elicitation, with no shared conversation history. The exact model identifier was not independently returned by the agent tool. All new M2 prose is AI-assisted; no unaided student authorship or invented personal reflection is claimed.

**User prompt:** "okay lets go back to the public iap, see what the current status and make sure the local reflects the status from last changes 2 week ago then complete this assignment." The attached IAP M2 rubric calls for 6-8 consistently formatted stories with acceptance criteria, exactly three falsifiable NFRs, a separate retained AI elicitation response, an audit of omissions/inventions/useful insights with a judgment, the repository URL, and a prompt-and-diff log.

**Starting point:** Live GitHub `main` was verified at `f32e6a0655424dafbc6408624b239a97434a1397`, committed September 4 in America/Chicago (September 5 UTC). It contained the calculation prototype and dependency-only ESP32 compilation check. Newer local application work was preserved separately and in a named local stash before restoring this checkout to the public baseline. No app source, simulator, or dispenser firmware was added to this milestone.

**Separate elicitation prompt and result:** [Exact concept prompt](docs/ai/M2_ELICITATION_PROMPT.txt), [additional operational constraint and provenance](docs/ai/M2_ELICITATION_CONTEXT.md), and [unedited first response](docs/ai/M2_ELICITATION_RESPONSE.md). The project-specific requirements file was saved before the elicitation run; its pre-run hash is recorded in provenance. The response was not coached to invent unwanted features or omit requirements.

**Prompt-and-diff sequence:**

| Step | Input / decision | Resulting diff |
| --- | --- | --- |
| 1 | User's M2 assignment and September 4 scope | Added `docs/M2_REQUIREMENTS.md`: eight stories with Given/When/Then criteria, exactly three measurable NFRs, traceability, and unresolved hardware/calibration decisions. |
| 2 | Separate concept prompt, then a no-file-access evidence constraint | Added the exact prompt, unchanged AI response, and provenance under `docs/ai/`. No generated requirements were silently substituted for the project-specific draft. |
| 3 | Compare generated text with scope and requirements | Added `docs/M2_AI_ELICITATION_AUDIT.md`: six omission findings, five unrequested/ambiguous proposal findings, useful insights, and accept/reject/clarify decisions. |
| 4 | Preserve the one-tap workflow and fresh-confirmation recovery rule | Rejected the AI's alternate entered-volume top-up and post-Stop addition recovery; clarified that a completed tap is authorization, not a required extra modal dialog. These decisions are recorded in the audit; app code was not changed. |
| 5 | Make the submission navigable | Added `docs/M2_SUBMISSION.md`; added M2 links/status to README and this log entry. |

**Verification:** Reinstalled from the baseline lockfile with `npm ci --no-audit --no-fund` and ran `npm test`: 12 tests passed. Those tests exercise only the existing calculator and validation module. Reviewed story/NFR counts, retained AI-response integrity, document links, documentation-only diff, and staged whitespace checks. No browser, embedded build, or physical tests were claimed for this documentation change. Remote publication is verified after pushing by checking repository visibility, `main` commit, and file hashes against the local commit.

**Review the actual diff:** `git diff f32e6a0655424dafbc6408624b239a97434a1397..HEAD -- README.md AI_LOG.md docs`. `git diff f32e6a0655424dafbc6408624b239a97434a1397..HEAD -- src test tools package.json package-lock.json .gitignore .vscode` must be empty for this milestone. This log gives the rationale; Git retains the exact edits.

**Limitations:** New timing, durability, and retention thresholds are proposed requirements, not measured results. Existing hardware questions remain open. Useful ideas are compared against the recorded plan, not falsely attributed to the student's private thoughts. The repository evidence is prepared for submission; no course-site submission is performed.

## 2026-09-04 — Initial milestone completion

**Tool:** OpenAI Codex

**Prompt:** "finish what we need in the current folder opened," accompanied by the milestone requirements for a repository, concept-and-stack README, working toolchain, AI-tool verification, at least one commit, and submission evidence.

**Resulting changes:**

- Replaced the dispensing-time pseudocode with executable JavaScript.
- Added validation for positive, finite numeric measurements.
- Added Vitest coverage for normal, decimal, and invalid inputs.
- Added the concept brief, declared stack, setup, usage, and evidence commands to the README.
- Added repository ignore rules and aligned Vitest with the declared Node.js 18+ runtime.

**Verification:** Codex ran the runtime, package-manager, test-runner, and Git commands in the project environment. The final command results are summarized in the completion handoff; they can be reproduced using the README commands.

## 2026-09-04 — Clarify the display application scope

**Tool:** OpenAI Codex

**Prompt:** "i am using this indivial app project to make the display for a another course the junior design eece 4991", accompanied by a dispenser and touchscreen workflow sketch.

**Resulting changes:** Updated the README title and concept brief to describe the individual touchscreen application for the EECE 4991 dispenser. Documented the sketched screen flow, distinguished implemented calculation code from planned display and controller work, and identified the display stack and hardware behavior that still need confirmation.

**Verification:** Reviewed the documentation diff against the supplied sketch. No executable code changed.

## 2026-09-04 — Identify the target touchscreen

**Tool:** OpenAI Codex

**Prompt summary:** User identified the ELECROW ESP32-S3 Advanced 5-inch 800 x 480 IPS HMI with 8 MB PSRAM and 16 MB flash.

**Resulting changes:** Documented the CrowPanel Advance display, proposed C++/Arduino/LVGL with PlatformIO for the embedded application, and clarified that the existing Node.js/Vitest toolchain verifies the desktop calculation prototype. Added official hardware references and identified PCB revision and controller architecture as remaining implementation details.

**Verification:** Checked ELECROW's product information and revision-specific wiki, and ran `git diff --check`. No firmware was built or flashed; no executable code changed.

## 2026-09-04 — Include sensor and pump control

**Tool:** OpenAI Codex

**Prompt:** "also it has to operate the logic for the sensors and the pump to run it"

**Resulting changes:** Expanded the README concept and title to cover the full embedded dispenser control application on the display's ESP32-S3. Added planned sensor processing, dispensing states, motor-driver control, stop/fault behavior, bounded manual additions, calibration needs, and hardware verification requirements. Removed the unresolved separate-controller architecture from the current scope.

**Verification:** Reviewed the documentation for consistency with the clarified scope and ran `git diff --check`. No executable code changed, and sensor or pump operation has not been implemented or tested.

## 2026-09-04 — Record purchased components

**Tool:** OpenAI Codex

**Prompt summary:** User supplied order screenshots showing the Kamoer KPHM600-SW3B17 pump, MTDELE BTS7960 motor driver, break-beam sensors, load-cell kits, ELECROW display, power components, fuse holders, and Grove cables.

**Resulting changes:** Added the selected hardware inventory and sensor-to-controller-to-driver control path to the README. Recorded listing ratings as unverified product information and left truncated sensor specifications, amplifier identity, board revision, and GPIO assignments unresolved.

**Verification:** Matched inventory entries to visible screenshot text and ran `git diff --check`. No wiring, firmware, or hardware operation was tested.

## 2026-09-04 — Identify sensor specifications

**Tool:** OpenAI Codex

**Prompt summary:** User provided expanded product screenshots for the MELIFE 5 V NPN normally-open IR break-beam sensors and Diitao 5 kg load-cell kits with HX711 boards.

**Resulting changes:** Updated the README inventory with the visible sensor specifications and replaced the unresolved amplifier identity and load-cell capacity with HX711 and 5 kg. Retained wiring, signal compatibility, mounting, and calibration as unverified implementation details.

**Verification:** Matched the revised inventory against the supplied screenshots and ran `git diff --check`. No executable code changed or hardware tests were performed.

## 2026-09-04 — Install the embedded development tools

**Tool:** OpenAI Codex

**Prompt:** "lets install all needed tools to do this project"

**Resulting changes:** Installed the PlatformIO IDE extension, an isolated Python 3.11 environment, and the PlatformIO Core tools. Added the Core commands to the user PATH. Used the ESP32 platform and display-library versions from ELECROW's current V1.2/V1.3 example and added the HX711 library. Created `tools/esp32-check` as a small compile-only C++ installation check, added setup documentation and extension recommendations, and ignored generated `.pio` directories. The check does not implement the dispenser or assign hardware pins.

**Installation troubleshooting:** The VS Code extension's automatic Core installer overlapped with the manual installation and reported a missing `pip` module. Verified the completed environment's `pip` and Core commands before continuing. No antivirus settings were changed.

**Verification:** The existing 12 JavaScript tests pass. The ESP32-S3 installation check compiled and linked successfully with Arduino-ESP32, LVGL, LovyanGFX, TAMC_GT911, and HX711. The platform installer added pioarduino Core dependencies; aligned Uvicorn to 0.40.0 and Click to 8.3.3 to satisfy the installed tools. Versions and reproduction commands are recorded in `tools/esp32-check/README.md`. No serial device was detected, no board was flashed, and physical display, sensor, and pump behavior has not been tested. The PCB revision remains unconfirmed.

## October 21, 2026 — M6 effectiveness tests on Individual App Project

- Responsible member: Charles Barrett; AI tool: ChatGPT GPT-6.
- **Correct repository:** `treybarrett1/liquid-dispensing-iap` (not the unrelated team ticket project).
- [Verbatim prompts, correction, file diffs, outcomes and verification](docs/m6/PROMPT_AND_DIFF_LOG.md).
- [M6 submission evidence index](docs/m6/SUBMISSION.md).
- New real HTTP/SQLite acceptance tests plus behavioral unit tests and CI source-coverage report.
- Observed CI sequence: [27 green](https://github.com/treybarrett1/liquid-dispensing-iap/actions/runs/39696050680) -> [3 fail, 24 pass on injected fault](https://github.com/treybarrett1/liquid-dispensing-iap/actions/runs/39696150480) -> [27 green after restoration](https://github.com/treybarrett1/liquid-dispensing-iap/actions/runs/39696222298). Existing 23 Vitest and 2 Playwright tests also green on restored commit.
- Measured coverage: 98.41% lines, 98.08% branches, 100% functions in four imported application source modules. Server source, ESP32 and physical pump/sensor behavior are not included in the coverage claim.
- No fabricated test output, team-project evidence substitution, hardware verification, or course-site submission claimed.
