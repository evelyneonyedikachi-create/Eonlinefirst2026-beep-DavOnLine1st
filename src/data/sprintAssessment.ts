// Curriculum-aligned, non-grading assessment evidence checklist.
// These indicators require observation and educator judgement before any verified credential.
export interface ReviewCriterion {
  id:string;
  label:string;
  evidence:string;
  verifier:"learner demonstration"|"educator review"|"manual link verification";
}
export interface SprintAssessment {
  sprintId:string;
  project:string;
  criteria:ReviewCriterion[];
  safetyNote:string;
}
export const SPRINT_ASSESSMENT: SprintAssessment[]=[
  {
    sprintId:"sprint-1",project:"Stock & market predictor",
    criteria:[
      {id:"code",label:"Original Python source",evidence:"Runnable Python file or notebook, with data source named",verifier:"educator review"},
      {id:"data",label:"Reproducible dataset and chart",evidence:"Dataset source, time window and plotted output",verifier:"learner demonstration"},
      {id:"test",label:"Evidence of independent test",evidence:"Comparison against a baseline and explanation of misleading predictive confidence",verifier:"educator review"},
      {id:"custom",label:"Learner customization",evidence:"A parameter changed plus an explanation of what happened",verifier:"learner demonstration"},
    ],
    safetyNote:"For learning only, not real investment recommendations. Predictions and confidence figures must be treated as unverified until tested."
  },
  {
    sprintId:"sprint-2",project:"Interactive AI web app",
    criteria:[
      {id:"app",label:"Functional personal web app",evidence:"Demo link and at least one original interaction",verifier:"manual link verification"},
      {id:"secret",label:"Secret handling",evidence:"No API key exposed in public code or a screenshot",verifier:"educator review"},
      {id:"input",label:"Prompt and output tests",evidence:"At least two input cases and observed output limitations",verifier:"learner demonstration"},
      {id:"custom",label:"Learner-designed persona",evidence:"One self-authored persona with a description",verifier:"learner demonstration"},
    ],
    safetyNote:"Only original creative text, respectful responses and age-appropriate examples. Model output may be inaccurate."
  },
  {
    sprintId:"sprint-3",project:"Real-time computer vision",
    criteria:[
      {id:"code",label:"OpenCV and model integration",evidence:"Own code with camera/model setup instructions",verifier:"educator review"},
      {id:"privacy",label:"Camera privacy",evidence:"Consent, privacy-safe frame handling and a local-only option",verifier:"educator review"},
      {id:"test",label:"Detector accuracy evaluation",evidence:"Example false positives and observed speed on real hardware",verifier:"learner demonstration"},
      {id:"custom",label:"Original alert rule",evidence:"Explain trigger criteria and demonstrate detection",verifier:"learner demonstration"},
    ],
    safetyNote:"Do not record uninvolved people without permission. No surveillance, identity recognition or unsupported 60 FPS guarantee."
  },
  {
    sprintId:"sprint-4",project:"Browser-based deal monitoring",
    criteria:[
      {id:"code",label:"Own automation script",evidence:"Runnable script and description of data source",verifier:"educator review"},
      {id:"ethics",label:"Respect websites and users",evidence:"Respect terms, rate limits and public information; no credential bypass or anti-bot evasion",verifier:"educator review"},
      {id:"alert",label:"Deduplicated notification",evidence:"Demonstrated sample alert and fallback when a website changes",verifier:"learner demonstration"},
      {id:"custom",label:"Original selection filter",evidence:"A personal filter with test evidence",verifier:"learner demonstration"},
    ],
    safetyNote:"No real purchasing, unauthorized access, personal-data scraping or age-restricted offers."
  },
  {
    sprintId:"sprint-5",project:"Portfolio & Kaggle capstone",
    criteria:[
      {id:"portfolio",label:"Working portfolio links",evidence:"Four portfolio project links checked manually",verifier:"manual link verification"},
      {id:"kaggle",label:"Real Kaggle evidence",evidence:"Submission record, not an invented ranking",verifier:"manual link verification"},
      {id:"docs",label:"Reproducible project README",evidence:"Methods, setup, test outcomes and limitations for each project",verifier:"educator review"},
      {id:"privacy",label:"Privacy and originality",evidence:"No personal school details, credentials or copyrighted material",verifier:"educator review"},
    ],
    safetyNote:"Portfolio badges reflect self-study milestones, not accreditation, certified grades or guaranteed career outcomes."
  }
];
