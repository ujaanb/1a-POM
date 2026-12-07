/* POM Study Hub — timetable data.
   Updated by the curator (via Cursor): goals once, then weekly schedules.
   Do not edit from the browser — the page only reads this file. */
window.POM_TIMETABLE = {
  meta: {
    deadline: "2026-12-26",
    timezone: "Europe/London",
    updated: "2026-12-07",
    status: "active"
  },

  assumptions: {
    weekdayStudyAfter: "",
    weekendStudyAfter: "",
    weekdayDefaultBlocks: [],
    weekendDefaultBlocks: [],
    rules: [
      "This is a day-by-day topic guide — no clock times. Study each day’s lectures whenever you can.",
      "Weekdays: usually two topic slots. Weekends: usually three.",
      "Companion lectures (I/II and close pairs) share a slot where useful.",
      "Christmas Day and the 26 Dec deadline are lighter.",
      "School lectures always take priority — reshape that week’s topics when they arrive.",
      "Plan starts 8 December. Finish notes by 26 December so one week remains for past papers / practice."
    ],
    notes:
      "Day-by-day topic study guide (no timings). Starts 8 December; notes deadline 26 December for a past-paper week after."
  },

  goals: [
    /* —— Cellular Biology (16) —— */
    { id: "cell-metabolism-i", name: "Cell Metabolism I", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/cell-metabolism-i.html" },
    { id: "cell-metabolism-ii", name: "Cell Metabolism II", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/cell-metabolism-ii.html" },
    { id: "epithelial-cells-and-tissues", name: "Epithelial Cells and Tissues", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/epithelial-cells-and-tissues.html" },
    { id: "creatine-kinase", name: "Creatine Kinase", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/creatine-kinase.html" },
    { id: "cholesterol", name: "Cholesterol", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/cholesterol.html" },
    { id: "integration-of-metabolism", name: "Integration of Metabolism", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/integration-of-metabolism.html" },
    { id: "cell-integrity", name: "Cell Integrity", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/cell-integrity.html" },
    { id: "cell-replication", name: "Cell Replication", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/cell-replication.html" },
    { id: "extracellular-matrix", name: "Extracellular Matrix", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/extracellular-matrix.html" },
    { id: "cell-signalling", name: "Cell Signalling", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/cell-signalling.html" },
    { id: "cell-fate-and-injury", name: "Cell Fate and Injury", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/cell-fate-and-injury.html" },
    { id: "fluid-compartments-and-solutes", name: "Fluid Compartments and Solutes", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/fluid-compartments-and-solutes.html" },
    { id: "inflammation", name: "Inflammation", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/inflammation.html" },
    { id: "enzyme-kinetics", name: "Enzyme Kinetics", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/enzyme-kinetics.html" },
    { id: "cancer", name: "Cancer", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/cancer.html" },
    { id: "histopathology", name: "Histopathology", topic: "cellular-biology", status: "pending", href: "topics/cellular-biology/histopathology.html" },
    /* —— Haematology (10) —— */
    { id: "red-blood-cells", name: "Red Blood Cells", topic: "haematology", status: "pending", href: "topics/haematology/red-blood-cells.html" },
    { id: "haemoglobin-spectrophotometry-and-electrophoresis", name: "Haemoglobin Spectrophotometry & Electrophoresis", topic: "haematology", status: "pending", href: "topics/haematology/haemoglobin-spectrophotometry-and-electrophoresis.html" },
    { id: "red-blood-cell-parameters", name: "Red Blood Cell Parameters", topic: "haematology", status: "pending", href: "topics/haematology/red-blood-cell-parameters.html" },
    { id: "tales-from-the-haematology-clinic-i", name: "Tales from the Haematology Clinic I", topic: "haematology", status: "pending", href: "topics/haematology/tales-from-the-haematology-clinic-i.html" },
    { id: "tales-from-the-haematology-clinic-ii", name: "Tales from the Haematology Clinic II", topic: "haematology", status: "pending", href: "topics/haematology/tales-from-the-haematology-clinic-ii.html" },
    { id: "white-blood-cells", name: "White Blood Cells", topic: "haematology", status: "pending", href: "topics/haematology/white-blood-cells.html" },
    { id: "diagnostic-role-of-the-blood-film", name: "Diagnostic Role of the Blood Film", topic: "haematology", status: "pending", href: "topics/haematology/diagnostic-role-of-the-blood-film.html" },
    { id: "haemostasis", name: "Haemostasis", topic: "haematology", status: "pending", href: "topics/haematology/haemostasis.html" },
    { id: "blood-transfusion", name: "Blood Transfusion", topic: "haematology", status: "pending", href: "topics/haematology/blood-transfusion.html" },
    { id: "plasma", name: "Plasma", topic: "haematology", status: "pending", href: "topics/haematology/plasma.html" },
    /* —— Immunity (15) —— */
    { id: "microbial-infection", name: "Microbial Infection", topic: "immunity", status: "pending", href: "topics/immunity/microbial-infection.html" },
    { id: "lymphoid-tissues", name: "Lymphoid Tissues", topic: "immunity", status: "pending", href: "topics/immunity/lymphoid-tissues.html" },
    { id: "antimicrobial-therapies", name: "Antimicrobial Therapies", topic: "immunity", status: "pending", href: "topics/immunity/antimicrobial-therapies.html" },
    { id: "diagnostic-bacteriology-i", name: "Diagnostic Bacteriology I", topic: "immunity", status: "pending", href: "topics/immunity/diagnostic-bacteriology-i.html" },
    { id: "diagnostic-bacteriology-ii", name: "Diagnostic Bacteriology II", topic: "immunity", status: "pending", href: "topics/immunity/diagnostic-bacteriology-ii.html" },
    { id: "lymphocytes", name: "Lymphocytes", topic: "immunity", status: "pending", href: "topics/immunity/lymphocytes.html" },
    { id: "immune-tolerance", name: "Immune Tolerance", topic: "immunity", status: "pending", href: "topics/immunity/immune-tolerance.html" },
    { id: "immune-evasion", name: "Immune Evasion", topic: "immunity", status: "pending", href: "topics/immunity/immune-evasion.html" },
    { id: "anaphylaxis", name: "Anaphylaxis", topic: "immunity", status: "pending", href: "topics/immunity/anaphylaxis.html" },
    { id: "anti-viral-agents", name: "Anti-Viral Agents", topic: "immunity", status: "pending", href: "topics/immunity/anti-viral-agents.html" },
    { id: "diagnostic-virology-i", name: "Diagnostic Virology I", topic: "immunity", status: "pending", href: "topics/immunity/diagnostic-virology-i.html" },
    { id: "diagnostic-virology-ii", name: "Diagnostic Virology II", topic: "immunity", status: "pending", href: "topics/immunity/diagnostic-virology-ii.html" },
    { id: "vaccination", name: "Vaccination", topic: "immunity", status: "pending", href: "topics/immunity/vaccination.html" },
    { id: "immune-response-to-infection", name: "Immune Response to Infection", topic: "immunity", status: "pending", href: "topics/immunity/immune-response-to-infection.html" },
    { id: "hypersensitivity", name: "Hypersensitivity", topic: "immunity", status: "pending", href: "topics/immunity/hypersensitivity.html" },
    /* —— Genetics (8) —— */
    { id: "modes-of-inheritance", name: "Modes of Inheritance", topic: "genetics", status: "pending", href: "topics/genetics/modes-of-inheritance.html" },
    { id: "chromosomal-abnormalities", name: "Chromosomal Abnormalities", topic: "genetics", status: "pending", href: "topics/genetics/chromosomal-abnormalities.html" },
    { id: "complex-disease-and-pharmacogenetics", name: "Complex Disease and Pharmacogenetics", topic: "genetics", status: "pending", href: "topics/genetics/complex-disease-and-pharmacogenetics.html" },
    { id: "brittle-bones", name: "Brittle Bones", topic: "genetics", status: "pending", href: "topics/genetics/brittle-bones.html" },
    { id: "cancer-genetics", name: "Cancer Genetics", topic: "genetics", status: "pending", href: "topics/genetics/cancer-genetics.html" },
    { id: "genetic-testing", name: "Genetic Testing", topic: "genetics", status: "pending", href: "topics/genetics/genetic-testing.html" },
    { id: "phenotypic-variability", name: "Phenotypic Variability", topic: "genetics", status: "pending", href: "topics/genetics/phenotypic-variability.html" },
    { id: "emerging-treatments", name: "Emerging Treatments", topic: "genetics", status: "pending", href: "topics/genetics/emerging-treatments.html" },
  ],

  weeks: [
    {
      id: "2026-W50",
      start: "2026-12-07",
      notes: "Starts Tuesday 8 Dec (Monday left free). Cellular Biology into early Haematology. No school lectures logged yet \u2014 paste via Weekly intake and I\u2019ll reshape the day list around them.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Tue", start: "", end: "", focus: "Cell Metabolism I + Cell Metabolism II", type: "notes", topicId: "cell-metabolism-i", href: "topics/cellular-biology/cell-metabolism-i.html" },
        { day: "Tue", start: "", end: "", focus: "Epithelial Cells and Tissues", type: "notes", topicId: "epithelial-cells-and-tissues", href: "topics/cellular-biology/epithelial-cells-and-tissues.html" },
        { day: "Wed", start: "", end: "", focus: "Creatine Kinase", type: "notes", topicId: "creatine-kinase", href: "topics/cellular-biology/creatine-kinase.html" },
        { day: "Wed", start: "", end: "", focus: "Cholesterol + Integration of Metabolism", type: "notes", topicId: "cholesterol", href: "topics/cellular-biology/cholesterol.html" },
        { day: "Thu", start: "", end: "", focus: "Cell Integrity", type: "notes", topicId: "cell-integrity", href: "topics/cellular-biology/cell-integrity.html" },
        { day: "Thu", start: "", end: "", focus: "Cell Replication", type: "notes", topicId: "cell-replication", href: "topics/cellular-biology/cell-replication.html" },
        { day: "Fri", start: "", end: "", focus: "Extracellular Matrix", type: "notes", topicId: "extracellular-matrix", href: "topics/cellular-biology/extracellular-matrix.html" },
        { day: "Fri", start: "", end: "", focus: "Cell Signalling", type: "notes", topicId: "cell-signalling", href: "topics/cellular-biology/cell-signalling.html" },
        { day: "Sat", start: "", end: "", focus: "Cell Fate and Injury", type: "notes", topicId: "cell-fate-and-injury", href: "topics/cellular-biology/cell-fate-and-injury.html" },
        { day: "Sat", start: "", end: "", focus: "Fluid Compartments and Solutes", type: "notes", topicId: "fluid-compartments-and-solutes", href: "topics/cellular-biology/fluid-compartments-and-solutes.html" },
        { day: "Sat", start: "", end: "", focus: "Inflammation", type: "notes", topicId: "inflammation", href: "topics/cellular-biology/inflammation.html" },
        { day: "Sun", start: "", end: "", focus: "Enzyme Kinetics", type: "notes", topicId: "enzyme-kinetics", href: "topics/cellular-biology/enzyme-kinetics.html" },
        { day: "Sun", start: "", end: "", focus: "Cancer", type: "notes", topicId: "cancer", href: "topics/cellular-biology/cancer.html" },
        { day: "Sun", start: "", end: "", focus: "Histopathology", type: "notes", topicId: "histopathology", href: "topics/cellular-biology/histopathology.html" },
      ]
    },
    {
      id: "2026-W51",
      start: "2026-12-14",
      notes: "Finish Haematology and push through core Immunity. Companion I/II pairs share a day slot. Still awaiting school lecture times.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Mon", start: "", end: "", focus: "Red Blood Cells", type: "notes", topicId: "red-blood-cells", href: "topics/haematology/red-blood-cells.html" },
        { day: "Mon", start: "", end: "", focus: "Haemoglobin Spectrophotometry & Electrophoresis", type: "notes", topicId: "haemoglobin-spectrophotometry-and-electrophoresis", href: "topics/haematology/haemoglobin-spectrophotometry-and-electrophoresis.html" },
        { day: "Tue", start: "", end: "", focus: "Red Blood Cell Parameters", type: "notes", topicId: "red-blood-cell-parameters", href: "topics/haematology/red-blood-cell-parameters.html" },
        { day: "Tue", start: "", end: "", focus: "Tales from the Haematology Clinic I + Tales from the Haematology Clinic II", type: "notes", topicId: "tales-from-the-haematology-clinic-i", href: "topics/haematology/tales-from-the-haematology-clinic-i.html" },
        { day: "Wed", start: "", end: "", focus: "White Blood Cells", type: "notes", topicId: "white-blood-cells", href: "topics/haematology/white-blood-cells.html" },
        { day: "Wed", start: "", end: "", focus: "Diagnostic Role of the Blood Film", type: "notes", topicId: "diagnostic-role-of-the-blood-film", href: "topics/haematology/diagnostic-role-of-the-blood-film.html" },
        { day: "Thu", start: "", end: "", focus: "Haemostasis", type: "notes", topicId: "haemostasis", href: "topics/haematology/haemostasis.html" },
        { day: "Thu", start: "", end: "", focus: "Blood Transfusion + Plasma", type: "notes", topicId: "blood-transfusion", href: "topics/haematology/blood-transfusion.html" },
        { day: "Fri", start: "", end: "", focus: "Microbial Infection", type: "notes", topicId: "microbial-infection", href: "topics/immunity/microbial-infection.html" },
        { day: "Fri", start: "", end: "", focus: "Lymphoid Tissues + Lymphocytes", type: "notes", topicId: "lymphoid-tissues", href: "topics/immunity/lymphoid-tissues.html" },
        { day: "Sat", start: "", end: "", focus: "Antimicrobial Therapies", type: "notes", topicId: "antimicrobial-therapies", href: "topics/immunity/antimicrobial-therapies.html" },
        { day: "Sat", start: "", end: "", focus: "Diagnostic Bacteriology I + Diagnostic Bacteriology II", type: "notes", topicId: "diagnostic-bacteriology-i", href: "topics/immunity/diagnostic-bacteriology-i.html" },
        { day: "Sat", start: "", end: "", focus: "Immune Tolerance + Immune Evasion", type: "notes", topicId: "immune-tolerance", href: "topics/immunity/immune-tolerance.html" },
        { day: "Sun", start: "", end: "", focus: "Anaphylaxis + Hypersensitivity", type: "notes", topicId: "anaphylaxis", href: "topics/immunity/anaphylaxis.html" },
        { day: "Sun", start: "", end: "", focus: "Anti-Viral Agents", type: "notes", topicId: "anti-viral-agents", href: "topics/immunity/anti-viral-agents.html" },
        { day: "Sun", start: "", end: "", focus: "Diagnostic Virology I + Diagnostic Virology II", type: "notes", topicId: "diagnostic-virology-i", href: "topics/immunity/diagnostic-virology-i.html" },
      ]
    },
    {
      id: "2026-W52",
      start: "2026-12-21",
      notes: "Holiday week \u2014 lighter Christmas Day and deadline Saturday. Finish Immunity then Genetics. Notes deadline remains 26 Dec so one week is free for past papers / practice.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Mon", start: "", end: "", focus: "Vaccination", type: "notes", topicId: "vaccination", href: "topics/immunity/vaccination.html" },
        { day: "Mon", start: "", end: "", focus: "Immune Response to Infection", type: "notes", topicId: "immune-response-to-infection", href: "topics/immunity/immune-response-to-infection.html" },
        { day: "Tue", start: "", end: "", focus: "Modes of Inheritance", type: "notes", topicId: "modes-of-inheritance", href: "topics/genetics/modes-of-inheritance.html" },
        { day: "Tue", start: "", end: "", focus: "Chromosomal Abnormalities", type: "notes", topicId: "chromosomal-abnormalities", href: "topics/genetics/chromosomal-abnormalities.html" },
        { day: "Wed", start: "", end: "", focus: "Complex Disease and Pharmacogenetics", type: "notes", topicId: "complex-disease-and-pharmacogenetics", href: "topics/genetics/complex-disease-and-pharmacogenetics.html" },
        { day: "Wed", start: "", end: "", focus: "Brittle Bones", type: "notes", topicId: "brittle-bones", href: "topics/genetics/brittle-bones.html" },
        { day: "Thu", start: "", end: "", focus: "Cancer Genetics", type: "notes", topicId: "cancer-genetics", href: "topics/genetics/cancer-genetics.html" },
        { day: "Thu", start: "", end: "", focus: "Genetic Testing", type: "notes", topicId: "genetic-testing", href: "topics/genetics/genetic-testing.html" },
        { day: "Fri", start: "", end: "", focus: "Phenotypic Variability", type: "notes \u2014 light Christmas Day", topicId: "phenotypic-variability", href: "topics/genetics/phenotypic-variability.html" },
        { day: "Sat", start: "", end: "", focus: "Emerging Treatments", type: "notes \u2014 deadline catch-up", topicId: "emerging-treatments", href: "topics/genetics/emerging-treatments.html" },
      ]
    },
  ]
};
