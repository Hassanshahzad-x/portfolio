# Outersuite: The Bid Starts Before Anyone Measures

**From first call to signed proposal in one system.** Outersuite connects sales, property intelligence, construction takeoffs, estimating and proposal generation in one workflow for commercial contractors bidding multifamily and commercial projects.

---

## Executive summary

Every commercial bid starts the same way. An opportunity comes in, and someone has to work out what the job actually is: how many square feet of flooring, how many linear feet of corridor wall, how many balconies on each elevation, how many light fixtures on the electrical plan. That work is slow, it is manual, and if it is wrong the margin is lost before the job begins.

Outersuite is a preconstruction platform built with a multifamily contracting group that bids interior renovation, exterior renovation, roofing, painting and capital improvement work. It does four things. It reads the construction drawings. It measures the property from aerial imagery, street-level imagery and public elevation data. It carries those quantities into scope and cost. And it produces the proposal from the same record the sales team works from.

The point is not to remove the estimator. The point is to change the estimator's job. Today the estimator measures everything. With Outersuite, the system proposes every quantity it can support, says where each number came from and how confident it is, and the estimator reviews, corrects and decides.

On a real 34-sheet construction drawing set, the plan reader put a quantity on 69 of the 87 lines in the company's delivered bid, and it invented none of them. All 13 fixture counts on the electrical lighting plan matched the estimator's figures exactly. The platform is in active development, with beta use by the contractor's team planned for December 2026. The results in this document come from internal evaluations, not from production bidding.

---

## The problem: estimating capacity is the ceiling on growth

A commercial contractor can only bid what its estimators can take off. That makes estimating capacity one of the quiet limits on how fast a contracting business can grow.

Look at what a single bid involves today. A plan set arrives, often dozens of sheets of architectural, electrical and finish drawings. An estimator works through it sheet by sheet, tracing rooms, measuring wall runs and counting symbols. For exterior work, someone either drives to the property or pieces it together from aerial photos: how tall the buildings are, how many balconies sit on each face, where the corridors run, what is on the roof. The quantities go into a spreadsheet or a cost board. The pricing logic lives in someone's workbook. The proposal is assembled in yet another tool. Meanwhile the CRM, which is supposed to show leadership what is in the pipeline, falls behind because nobody has time to update it.

The consequences are familiar to anyone who runs a contracting business:

- **Estimator hours go into measuring, not judgment.** Skilled people spend their days interpreting drawings and counting things, when their real value is deciding how to price risk, scope and labor.
- **Missed scope becomes lost margin.** A wall finish overlooked on one sheet, or a balcony count that is off by a stack, does not show up until the job is underway, when it can no longer be priced.
- **Every handoff loses information.** Sales knows the client's priorities. The estimator knows the assumptions behind the numbers. Operations knows what the field will actually find. When those live in separate systems, the bid reflects only part of what the company knows.
- **Growth means hiring.** If every new bid needs the same manual hours, the only way to pursue more work is to add estimators, and good estimators are hard to find.

The contractor behind Outersuite put the stakes plainly: accuracy is what wins work. A fast bid with wrong quantities is not an advantage. Any system that helps has to be trustworthy first and fast second.

---

## The Outersuite approach: one record from opportunity to proposal

Outersuite treats a bid as a single record that moves through stages, instead of a set of files passed between people and tools.

1. **The opportunity enters through the sales pipeline.** Leads, accounts and deals stay in step with the company's Salesforce org in both directions, so sales and estimating look at the same information.
2. **The property and the drawings are gathered.** When a request for proposal is approved, the platform starts one automated pass. It maps the buildings, reads the plan sets the estimator selected, and identifies surfaces and exterior features.
3. **The property is measured.** Building footprints come from mapping data and aerial imagery. Heights and roof pitch come from public USGS LiDAR elevation data. Parcel lines define which buildings belong to the bid. AI-assisted reading of oblique and street-level imagery counts balconies per wall and places corridors.
4. **Every quantity is proposed with its source.** Each number carries a class that says how it was reached, a confidence level and a link back to the sheet or image it came from.
5. **Quantities flow into scope and cost.** Measurements are filed into scope groups and priced through the company's own estimating assemblies, with labor, material, equipment and markup.
6. **The team reviews and adjusts.** Estimators confirm, correct or strike each line. The system flags rates that look unusual against the company's history. Scope, RFIs and submittal requirements can be drafted with AI and then edited.
7. **The proposal is produced from the record.** The client-ready document is rendered from the estimate in the company's own proposal layout, so the numbers in the proposal are the numbers in the estimate.

It helps to be precise about what is automated and what is not. Reading vector drawings, pulling elevation data and running the cost formulas are automated. Counting balconies from imagery, placing corridors, filing shapes into scope and drafting scope language are AI-assisted, and their output is a proposal for review. Deciding what to bid, how to price it and whether a quantity is right remains the estimator's call. Site visits do not disappear: buildings hidden by trees, walls no camera can see and conditions only the field can judge still need people on the ground.

---

## What makes it different

Plenty of tools do one part of this. Takeoff software measures drawings. Aerial measurement services measure roofs. CRMs track opportunities. Outersuite's difference is that it connects these steps in one workflow, and that it is built around a commitment that matters more in construction than in most industries: a number with no source has no place in a bid.

### Construction drawing intelligence

**Today,** an estimator opens each sheet and measures by hand, room by room and fixture by fixture. On a 34-sheet set that is days of work, and the quality depends on how tired the estimator is by sheet 28.

**Outersuite** reads the whole plan set in the background. It finds rooms, walls, finish tags, door and fixture schedules, and hatched floor areas, and it proposes a quantity for every line on the bid it can support. The real drawing is shown under the system's line work in the browser, so the estimator sees exactly what was measured. A symbol search lets the estimator box a single fixture and find every copy across the set, including rotated ones.

**The workflow changes** from measuring everything to reviewing a proposed takeoff. The estimator spends their time on the lines the system flags as uncertain.

**Commercially,** this is where estimating hours go, so it is where capacity can be recovered. The plan reader works by rules applied to the drawing's exact geometry and calls no AI model, so each read costs server time only.

### Property intelligence from imagery and elevation data

**Today,** exterior scope means a site visit or hours with aerial photos: counting balconies on each elevation, estimating building heights, judging corridor lengths.

**Outersuite** combines aerial imagery, street-level imagery, parcel boundaries and public LiDAR elevation data to outline the buildings, measure height and roof pitch, and work out a floor-to-floor height. That height drives balcony and corridor wall areas. AI-assisted readers count balconies per wall and place corridors. Each reading is repeated and the results are voted on, so a single bad reading does not add or remove a balcony.

**The workflow changes** from gathering raw measurements to checking a measured property. Site visits can focus on what imagery cannot show.

**Commercially,** for a contractor bidding apartment communities with dozens of buildings, this is where exterior scope is most often missed or miscounted. The capability is also earlier in its maturity than the plan reader, as the evidence section explains.

### Connected estimating

**Today,** quantities are retyped into cost boards and spreadsheets, and the pricing logic lives in formulas only a few people understand.

**Outersuite** carries measurements straight into scope groups and cost breakdowns. The cost engine reproduces the formulas from the contractor's existing estimating boards, so the numbers match what the team already trusts. The company's assembly library now lives in the platform, and rates that are far from what the company normally charges for that work are flagged for a second look.

**The workflow changes** from retyping quantities and rebuilding formulas to adjusting a priced draft. When measurements change after pricing starts, the estimate asks to update instead of silently drifting.

**Commercially,** this gives consistency. Two estimators pricing the same scope start from the same assemblies and the same rules, and leadership can see why a number is what it is.

### Human-reviewed AI

**Today,** AI tools in estimating often present a number with no way to tell whether it was measured, guessed or copied from somewhere else. An estimator either trusts it blindly or redoes the work.

**Outersuite** puts every quantity into one of five classes. **Measured** means read off the drawing as drawn. **Derived** means computed from measured geometry by a stated rule. **Scheduled** means read or counted from a schedule table. **Assumed** means filled by a named company convention, such as a standard wall height. **Needs Estimator** means the drawings do not support the number, so it is flagged for a person to decide. Each also carries a confidence level. Estimators confirm, correct or strike each line, a correction records what the system originally proposed, and those decisions survive when the set is read again.

**The workflow changes** from "trust the AI or redo it" to "check the lines the system tells you to check".

**Commercially,** this is risk management. A wrong quantity in a bid has a dollar cost. Making every number explainable is what lets an estimator rely on the system without giving up control. AI operating costs are also bounded: model use runs under a shared daily budget, and when it is spent only the AI features pause while the rest of the platform keeps working.

### Sales-to-proposal workflow

**Today,** the CRM, the takeoff, the cost board and the proposal tool are separate, so information is copied by hand at every step and the pipeline view is always a little out of date.

**Outersuite** keeps the opportunity, the property, the estimate and the proposal on one record. Salesforce stays in sync both ways, with each change written under the person's own login so the audit trail stays accurate. The sales side adds AI-assisted lead research, follow-up rules that flag leads going cold, and pipeline dashboards, alongside connections to email, prospecting data and job-site photos.

**The workflow changes** from moving information between systems to working in one place.

**Commercially,** the contractor is already retiring some of the tools its current process depends on. One system of record means less re-entry, fewer handoff gaps and a pipeline that reflects what estimating is actually doing.

---

## Evidence from a real evaluation

The strongest evidence comes from a single-set evaluation of the plan reader. The system read a real 34-sheet, 90% construction-documents set for a multifamily interior renovation. Its quantities were then compared, line by line, with the bid board the company's senior estimator had delivered for the same job.

| Result | What it means for an estimator |
|---|---|
| 34-sheet construction set read in full | A real pricing set with architectural, finish, reflected ceiling and electrical sheets, not a demo drawing. |
| 69 of 87 bid lines received a quantity (79%) | This is **coverage**: the share of the estimator's lines where the system offered a number. It is not a measure of accuracy. |
| 36 of 87 lines within 10% of the estimator's figure | This is **accuracy**, measured against the delivered board. A further 10 were within 10 to 25%, and 23 were more than 25% off. |
| 0 invented quantities | Every number carries its class and its source. "Not invented" does not mean "correct". It means every figure can be traced and challenged. |
| 13 of 13 fixture counts exact | On the electrical lighting plan, every fixture count matched the estimator's board. Counting is the reader's strongest area. |
| 18 lines with no quantity | 9 were not on the drawings at all, 6 were identified from a schedule without a measurable quantity, and 3 were missed. |

Read together, the numbers show where the system already earns its keep and where it does not yet. Counts and scheduled items are strong. Floor areas are mixed. Wall finishes and ceilings are the gap, and many of the large misses come from estimating conventions rather than geometry: carpet under casework, ceilings priced by room, or a finish an addendum later changed. Some of those conventions are now built in as named, adjustable assumptions. Others are facts about the bid that no drawing contains, and they stay with the estimator.

The limits matter as much as the results. The reader's rules were developed on this set, so it is a best case. The room geometry underneath has not yet been independently checked against a hand measurement. When the reader ran on a second phase of the same project, which no rule had been tuned on, its first score was 24 of 75 lines within 10%. That rose to 38 after the issues it exposed were fixed. That gap is the honest measure of how much a plan reader has to learn from each new architect's drafting style.

The team has set its own bar before the senior estimator runs a formal acceptance test. The reader must be tested on at least three sets from different architects, put a number on at least 85% of bid lines, have at least 65% within 10%, and keep invented quantities at zero.

### Early property-measurement results

Aerial measurement is earlier in its development, and an internal evaluation across six deals shows why human review stays in the loop. On one mid-rise building, the AI-placed corridor centreline was within 11.4% of the estimator's measured run, and the 293 unit entry doors read from the project documents matched exactly. The same evaluation also caught real errors. Corridor wall area was overstated by 35% because the full story height was used instead of the paintable height, and some measurements were filed against the wrong scope lines. Balcony detection from overhead imagery alone found only a quarter of the balconies, which is why the platform reads balconies from oblique and street-level views instead. The contractor also questioned LiDAR-derived floor heights on at least one property.

These are small samples and they are not production results. They are the kind of findings that turn into fixed measurement rules, and the reason every aerial quantity reaches the estimator as a proposal rather than a final number.

---

## Business implications

None of the outcomes below has been measured in production yet. They are the potential the evidence points to, and the platform is being built to test them.

**Estimator capacity.** If the system proposes most quantities and the estimator reviews rather than measures, the same team could take on more bids. On the evaluated set, counts and scheduled items were already close to the estimator's own figures. Those are the tedious lines, and they are the first hours to win back.

**Bid consistency.** Shared assemblies, the company's own cost formulas, named conventions and rate flags mean bids are priced the same way regardless of who builds them. That makes the output easier to review and easier to defend to a client.

**Risk visibility.** The five quantity classes give leadership a view of how much of a bid is measured and how much is assumed. That distinction is invisible in a spreadsheet, and it is exactly what a contractor needs to know before committing to a price.

**Workflow continuity.** One record from lead to proposal removes the manual transfers where information gets lost, and it keeps the CRM current as a by-product of doing the work.

**Operational scalability.** Growth becomes less tied to hiring estimators one for one. The value grows with the company's own bid history, because every past bid scored against a fresh reading shows the system what to fix next.

---

## Where it stands and the larger opportunity

Outersuite is being built alongside the contractor's existing system and replaces it one workspace at a time, so the business keeps operating while the new platform takes over. The sales workspace, estimating and the proposal flow are running on the new platform in development, connected to the company's live Salesforce data. Staff beta use is planned for December 2026. The full path from opportunity to proposal has been exercised in stages but not yet on a live bid. Sending proposals from the platform and a calibration run against a real past bid are still ahead.

The larger opportunity is a preconstruction workflow that runs on data instead of re-keyed effort. Every bid a contractor prices leaves behind drawings, quantities, rates and outcomes. Today that history sits in disconnected files and is rarely used again. In a connected system, it becomes the ground truth that makes the next takeoff more accurate, the next estimate more consistent and the next proposal faster. The same approach of property intelligence, traceable quantities and connected pricing applies to any contractor who bids work they have not yet seen in person.

For construction technology builders, Outersuite is also a case study in how to apply AI where errors cost money. The design choices are deliberate. The plan reader uses deterministic rules where the drawing's geometry can be read exactly. AI is used where judgment from imagery is needed. Every output is classified, sourced and reviewed. Success is scored against what a senior estimator actually delivered, not against a demo.

---

## Closing

Commercial contractors do not lose bids because they lack software. They lose them, or win them at the wrong price, because the knowledge behind a bid is scattered: in drawings no one had time to read twice, in measurements taken by hand, in pricing logic locked in one person's workbook, and in a CRM that does not reflect what is happening in the field.

Outersuite is built to put that knowledge in one place and make every number in a bid answerable to a source. The system does the measuring it can support and says plainly what it could not. The estimator spends their judgment where it matters. That is how a contractor bids more work without betting the margin on it.

---

## Appendix: how the design supports the business (optional)

This appendix is for technical readers. The case study above does not depend on it.

- **Source-linked quantities give auditability.** Every proposed quantity stores its class, its confidence and the sheet or image it came from. Any figure in a bid can be traced back to its sheet.
- **Deterministic drawing reading gives predictable cost and behavior.** The plan reader works from the exact vector geometry in CAD-exported PDFs and does not call an AI model. Scanned, image-only sets are a known limitation and are planned for a separate reader.
- **Budgeted AI gives predictable operating cost.** All model calls pass through one shared daily budget that stops AI spend when it is reached, and the rest of the platform keeps working. Purchases of paid street-level imagery are capped.
- **Per-user CRM writes give a clean audit trail.** Changes reach Salesforce under the person who made them. Test environments cannot write to the production org.
- **Incremental replacement gives business continuity.** The new platform takes over the legacy system screen by screen instead of in a single cutover.
- **Benchmark-style scoring gives honest progress tracking.** Reader changes are scored against delivered estimator boards for coverage, accuracy bands and bias, so an improvement on one set cannot hide a loss on another.
