/* Historical course structure from supplied NRBS 3260 Fall 2025 syllabus. */
const pharmCourse = {
  code:'NRBS 3260', title:'Pharmacology', term:'Fall 2025',
  weeks:[
    {number:1,title:'Foundations & medication safety',status:'draft'},
    {number:2,title:'Lifespan, culture & calculations'},
    {number:3,title:'Cardiovascular medications'},
    {number:4,title:'Hematopoietic medications'},
    {number:5,title:'Respiratory medications'},
    {number:6,title:'Renal medications & IV therapy'},
    {number:7,title:'Digestive medications & intake/output'},
    {number:8,title:'Endocrine medications & insulin',note:'Midterm review: Weeks 1–8 in the Fall 2025 syllabus.'},
    {number:9,title:'Immune system, infection & inflammation'},
    {number:10,title:'Nervous system medications · Part 1'},
    {number:11,title:'Nervous system medications · Part 2'},
    {number:12,title:'Eye, ear & skin medications'},
    {number:13,title:'Reproductive health'},
    {number:14,title:'Thanksgiving holiday',status:'holiday'},
    {number:15,title:'Course review'},
    {number:16,title:'Final exam',note:'The Fall 2025 syllabus lists Weeks 9–14 for final review.'}
  ]
};

// Supplemental videos are added here only after source and content review.
const pharmVideos = [
  {week:2,id:'6E-apx-b4eU',title:'Pediatric Safe Dosage Calculation',creator:'RegisteredNurseRN',duration:'3:49',description:'Work through a weight-based safe-dose range and compare it with an example order.',note:'This is a fictional calculation exercise, not a dosing recommendation. Use the specific medication reference, prescribed plan and course rounding rules.'},
  {week:5,id:'UNBHDOLf-TA',title:'Corticosteroids, Leukotriene Antagonists & Antitussives',creator:'Level Up RN',duration:'5:30',description:'A concise overview of respiratory medication classes and patient teaching.',note:'The video does not discuss the FDA boxed warning for serious mental health effects with montelukast. Inhaler timing and other directions depend on the specific product and care plan.',noteUrl:'https://www.fda.gov/drugs/drug-safety-communications/fda-requires-boxed-warning-about-serious-mental-health-side-effects-asthma-and-allergy-drug'},
  {week:7,id:'eknCAJ0ik8c',title:'Laxatives: Gastrointestinal Pharmacology',creator:'Level Up RN',duration:'6:12',description:'Compare stool softeners and bulk-forming, stimulant and osmotic laxatives.',note:'Fluid advice and medication precautions depend on the patient and product. Magnesium-containing laxatives need particular care when kidney function is impaired.'},
  {week:7,id:'_vFU5Q_4tRo',title:'Calculating Intake & Output',creator:'Level Up RN',duration:'5:53',description:'Follow a worked example of oral and IV intake, output and fluid balance.',note:'The video uses 30 mL per fluid ounce as a study approximation and counts ice chips at half their measured volume; follow your course or facility method.'}
];
