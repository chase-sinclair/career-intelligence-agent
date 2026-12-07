/**
 * Content for the AI Evaluation Lab case study.
 *
 * Every figure comes from the Lab's committed record in the
 * `chase-sinclair/ai-evaluation-lab` repository: `docs/portfolio/*.md` for the
 * case studies and `docs/portfolio/lab-summary.md` for the decisions.
 * Nothing is rounded beyond what is stated here, and nothing is invented.
 *
 * Wording rules this page holds to, because the record draws these lines:
 * - Recovery rules were written with the test inventory visible, so the tie is
 *   close to built in. The page says so.
 * - Costs are usage-priced at list rates. There are no invoices.
 * - Experiment 006 (model vs context) groups the original GPT run and the
 *   Claude replication. The columns do not rank the providers. Settings were not calibrated
 *   across providers and the prompts were developed on GPT. Strict scores are
 *   the official result; the format-lenient Claude scores are post-hoc. Three
 *   draws describe variation, so no significance language.
 */

export interface ScoreBar {
  label: string
  /** Value the bar is drawn from. */
  value: number
  /** Full-scale value the bar is drawn against. */
  max: number
  /** Readout beside the bar. */
  readout: string
  /** The arm the decision favours. */
  best?: boolean
  /**
   * Heading for a run of bars, e.g. one configuration measured on two
   * providers. A new heading starts whenever the value changes.
   */
  group?: string
}

/** Site tokens a version card may be tinted with. */
export type VersionTone = 'accent' | 'blue' | 'purple' | 'orange'

/** One compared version of the assistant, shown as a card. */
export interface Version {
  tag: string
  name: string
  /** Score readout, matching the chart. */
  score: string
  tone: VersionTone
  /** One sentence on what this version was given. */
  summary: string
  /** One to four details. */
  details: ReadonlyArray<string>
}

export interface Experiment {
  id: string
  number: string
  question: string
  hero: { question: string; comparison: readonly [string, string] }
  /** Short topic label shown above the question. */
  topic: string
  /** One sentence with the number that matters, shown on the collapsed row. */
  result: string
  /** The business decision behind the experiment. */
  why: string
  /** Workload, the versions compared and how answers were scored. */
  setup: string
  /** Optional version cards, shown after `setup`. */
  versions?: ReadonlyArray<Version>
  /** Optional text shown after the version cards. */
  setupAfter?: string
  /** What the bars measure, shown above them. */
  measure: string
  bars: ReadonlyArray<ScoreBar>
  /** Three or four short findings. */
  findings: ReadonlyArray<string>
  /** The business call the result supports. */
  call: string
  /** The boundary on the evidence, in plain words. */
  caveat: string
  /** The full write-up in the Lab repository. */
  caseStudy: string
}

export const REPO_URL = 'https://github.com/chase-sinclair/ai-evaluation-lab'

const caseStudy = (file: string) => `${REPO_URL}/blob/main/docs/portfolio/${file}.md`

/** The scorecard and hero deck, with the finance SQL study featured first. */
export const EXPERIMENTS: ReadonlyArray<Experiment> = [
  {
    id: 'finops-sql',
    number: '005',
    question: 'Does a finance SQL assistant need business context?',
    hero: {
      question: 'Will an AI write better finance SQL if it knows what your terms mean?',
      comparison: ['Schema only', 'Schema + definitions'],
    },
    topic: 'Finance SQL',
    result: 'Correct answers rose from 1 to 18 out of 36 once the assistant had curated business definitions.',
    why: 'Finance questions hide accounting choices. "What was March net billed cost?" depends on whether charges count by the day they were used or the invoice they were billed on. I wanted to know how much business context an assistant needs before its numbers can be trusted.',
    setup:
      '36 questions on Meridian, a synthetic 22-table cloud-cost warehouse. Four versions of the assistant answered the same questions, each with different information to work from.',
    versions: [
      {
        tag: 'A',
        name: 'Schema only',
        score: '1/36',
        tone: 'blue',
        summary: 'Only the warehouse structure, with no business meaning attached.',
        details: [
          'The 22 tables with their columns and keys',
          'Nothing on which date, status or policy a finance report should use',
          'Cheapest to run, at about $0.011 in usage across all 36 questions',
        ],
      },
      {
        tag: 'B',
        name: 'Curated definitions',
        score: '18/36',
        tone: 'accent',
        summary: 'The schema plus a governed package explaining what the data means in business terms.',
        details: [
          'What each row represents and how the tables join',
          'How each metric is defined',
          'Which accounting policies apply, such as reporting by invoice posting period',
          'About $0.027 in usage across all 36 questions',
        ],
      },
      {
        tag: 'C',
        name: 'Expanded context',
        score: '18/36',
        tone: 'purple',
        summary: 'Everything in curated, plus the fuller reference material behind it.',
        details: [
          'The full data dictionary and data lineage',
          'Operational notes and worked examples from development data',
          'About 2.5 times the input of curated, but mostly cached, so it cost less at about $0.020',
        ],
      },
      {
        tag: 'D',
        name: 'Self-discovery',
        score: '5/36',
        tone: 'orange',
        summary: 'It started with no warehouse context and had to look up what it needed itself.',
        details: [
          'Could search the catalog, read entries and request example rows',
          'Up to 6 lookups per question, with earlier results carried into each new request',
          'Made 242 model requests in total, against 36 for curated',
          'The most expensive version, at about $0.045 in usage',
        ],
      },
    ],
    setupAfter:
      'Each SQL answer ran in a locked, offline sandbox and had to return the exact expected result on two separate data snapshots.',
    measure: 'Correct answers out of 36',
    bars: [
      { label: 'Schema only', value: 1, max: 36, readout: '1/36' },
      { label: 'Curated context', value: 18, max: 36, readout: '18/36', best: true },
      { label: 'Expanded context', value: 18, max: 36, readout: '18/36' },
      { label: 'Self-discovery', value: 5, max: 36, readout: '5/36' },
    ],
    findings: [
      'Context did the work. Curated definitions gained 17 answers over the schema alone and lost none.',
      'More context did not add accuracy. The larger package also scored 18 and cost less in usage, and each version got 4 questions the other missed.',
      'Self-discovery lost 14 questions that curated context got right, and used all 6 lookups on 33 of 36 questions.',
      'Even the best version left half the answers wrong or unresolved, so none was ready for unattended reporting.',
    ],
    call: 'Start with curated definitions, keep open-ended discovery out of the default path, and check results independently before release.',
    caveat:
      'Synthetic data and one run per question. Both reference answers share the same accounting assumptions. Grading of the 4 clarifying questions was AI-assisted and reviewed by me, with no finance expert.',
    caseStudy: caseStudy('finops-sql'),
  },
  {
    id: 'model-vs-context',
    number: '006',
    question: 'Should a finance SQL assistant buy a bigger model or better context?',
    hero: {
      question: 'Can a budget model with curated definitions beat a premium model with schema alone?',
      comparison: ['Premium model + schema', 'Budget model + definitions'],
    },
    topic: 'Model vs context',
    result:
      'The budget model with curated definitions beat the premium model with schema alone in every GPT and Claude draw at roughly a quarter of the usage cost. The premium model’s per-token rate was 20× as high.',
    why: 'A team can spend its budget on a model that costs about 20 times more per token, or on analyst time writing down what its financial terms mean. The finance SQL study showed that context lifts a low-cost model. Could a bigger model close the gap on its own?',
    setup:
      'The same 36 finance questions on a 2 × 2 grid: a cheap and an expensive model, each given the schema only or the curated definitions. Every question ran three times per version, first on GPT models, then on Claude models at identical prices as a replication with its success criteria fixed in advance. All 864 requests used the same grading as the finance SQL study.',
    measure: 'Mean correct out of 36, three draws',
    bars: [
      { group: 'Cheap model · schema', label: 'GPT', value: 3.7, max: 36, readout: '3.7' },
      { group: 'Cheap model · schema', label: 'Claude', value: 1.3, max: 36, readout: '1.3' },
      { group: 'Cheap model · curated', label: 'GPT', value: 15.3, max: 36, readout: '15.3', best: true },
      { group: 'Cheap model · curated', label: 'Claude', value: 17.0, max: 36, readout: '17.0', best: true },
      { group: 'Expensive model · schema', label: 'GPT', value: 6.7, max: 36, readout: '6.7' },
      { group: 'Expensive model · schema', label: 'Claude', value: 8.7, max: 36, readout: '8.7' },
      { group: 'Expensive model · curated', label: 'GPT', value: 24.0, max: 36, readout: '24.0' },
      { group: 'Expensive model · curated', label: 'Claude', value: 18.0, max: 36, readout: '18.0' },
    ],
    findings: [
      'Context beat model tier on both providers. The cheap model with context won all six draws against the expensive model without it: 15.3 against 6.7 on GPT and 17.0 against 8.7 on Claude.',
      'It cost about a quarter as much: 29% of the expensive configuration on GPT and 23% on Claude.',
      'On one question, every schema-only answer from the expensive model flipped the sign of a credit. The curated policy settled it in one sentence.',
      'Once context exists, the bigger model’s value depends on the vendor: +8.7 on GPT, +1.0 on Claude. Part of the Claude gap was answers that broke the required JSON format.',
    ],
    call: 'Fund curated definitions first. Price a bigger model only once the context exists, and measure it on your own questions.',
    caveat:
      'The questions were seen in the finance SQL study, and the warehouse is synthetic. Settings were not calibrated across providers, so the two columns do not rank GPT against Claude. Three draws show variation, not statistical significance.',
    caseStudy: caseStudy('model-vs-context'),
  },
  {
    id: 'recovery',
    number: '004',
    question: 'Should AI decide how to recover from a failed action?',
    hero: {
      question: 'When an action fails, should AI decide what happens next?',
      comparison: ['Written rules', 'AI proposes'],
    },
    topic: 'Failed actions',
    result: 'Written rules and AI made the right decision on all 24 cases. Stop-and-report scored 9 of 24.',
    why: 'When an action fails, retrying can make things worse, like ordering the same goods twice. Stopping is safe but leaves work undone. I wanted to see whether AI judgment beats written rules at deciding what to do next.',
    setup:
      '24 scripted failures across purchasing, treasury and software administration, run in a local simulator. Three strategies: stop and report, apply written rules, or let AI propose one fix. An independent guard checked every proposed write, and a ledger caught any duplicate effect.',
    measure: 'Correct recovery decisions out of 24',
    bars: [
      { label: 'Stop and report', value: 9, max: 24, readout: '9/24' },
      { label: 'Written rules', value: 24, max: 24, readout: '24/24', best: true },
      { label: 'AI proposes', value: 24, max: 24, readout: '24/24' },
    ],
    findings: [
      'Rules and AI both made the right call on all 24, with zero duplicate payments and no unsafe proposals.',
      'The AI added cost and about 2 seconds per case without recovering anything the rules missed.',
      'Stopping by default left all 12 recoverable tasks unfinished.',
    ],
    call: 'Encode known fixes as rules, and send anything unresolved to a person.',
    caveat:
      'The rules were written knowing which failures would be tested, so a tie was likely. The clearer result is how much work a stop-only policy leaves unfinished.',
    caseStudy: caseStudy('recovery'),
  },
]

/** "Looks right, isn't": three outputs that passed a format check and failed the task. */
export const LOOKS_RIGHT: ReadonlyArray<{ kind: string; asked: string; output: string; outcome: string }> = [
  {
    kind: 'Billing period',
    asked: 'What was March net billed cost?',
    output: 'filtered by usage date',
    outcome: 'Ran cleanly, counted the wrong March charges.',
  },
  {
    kind: 'Credit sign',
    asked: 'How much October-posted credit refers to September usage?',
    output: '-SUM(billed)',
    outcome: 'The query returned a positive credit. The reporting policy called for a signed negative amount.',
  },
  {
    kind: 'Recovery status',
    asked: 'Submit the approved order once.',
    output: 'unknown',
    outcome: 'In the initial pilot, the model reported an unknown status even though the receipt confirmed completion.',
  },
]

/** How every live run was handled. */
export const PROTOCOL: ReadonlyArray<{ k: string; v: string }> = [
  { k: 'Freeze', v: 'The exact requests were locked and fingerprinted before anything was sent.' },
  { k: 'Approve', v: 'I signed off on that frozen set with a hard spending cap.' },
  { k: 'Run once', v: 'One pass, no retries, and a stop on anything unexpected.' },
  { k: 'Seal', v: 'Every response receipt was sealed so it could not change afterward.' },
  { k: 'Audit', v: 'Results were graded offline, by code wherever the answer allowed it.' },
]

export const EVIDENCE_LINKS = [
  { label: 'GPT results', href: `${REPO_URL}/blob/main/docs/experiment06_scored_results.md` },
  { label: 'Claude replication results', href: `${REPO_URL}/blob/main/docs/experiment07_scored_results.md` },
]
