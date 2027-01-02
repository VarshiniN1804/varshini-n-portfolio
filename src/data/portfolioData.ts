import researchClinicalImg from '../assets/images/research_clinical_pharmacy_1796459371341.jpg';
import type { PortfolioData } from '../types/portfolio';

/**
 * Central Portfolio Content Configuration — Dr. Varshini N., Pharm.D
 * ------------------------------------------------------------------
 * All provided personal details are populated below. Sections awaiting
 * additional documents/records remain clearly marked as placeholders.
 */
export const portfolioData: PortfolioData = {
  profile: {
    brandWordmark: 'Dr. Varshini N.',
    fullName: 'Dr. Varshini N.',
    credentials: 'Pharm.D',
    designation: 'Pharm.D Graduate · Clinical Research, Clinical Pharmacy & Pharmacovigilance',
    location: 'Mangaluru, Karnataka, India',
    availabilityNote: 'Focused on Clinical Research, Clinical Pharmacy & Pharmacovigilance',
    introduction:
      'Pharm.D graduate from Srinivas College of Pharmacy, Mangaluru, combining hospital-based clinical pharmacy experience with scientific writing across original research, review articles, and case-based publications. Experienced in prescription auditing, medication chart review, drug–drug interaction assessment, ADR identification and reporting, and clinical data analysis—dedicated to advancing clinical research and drug safety through rigorous documentation and evidence-based care.',
    portraitUrl: './assets/aistudio/WhatsApp_Image_2026-12-05_at_17.20.41_7b48a224.jpeg',
    portraitAlt: 'Portrait of Dr. Varshini N., Pharm.D',
    cvPath: './assets/aistudio/VarshiniN_CV_134e7a43.pdf',
    cvFileName: 'Dr_Varshini_N_PharmD_CV.pdf',
    email: 'nvarshini02@gmail.com',
  },

  highlights: [
    {
      label: 'Qualification',
      value: 'Pharm.D',
      detail: 'Srinivas College of Pharmacy, Mangaluru',
    },
    {
      label: 'Designation',
      value: 'Pharm.D Graduate',
      detail: 'Hospital-Based Clinical Pharmacy Exposure',
    },
    {
      label: 'Research & Writing',
      value: 'Scientific Publications',
      detail: 'Original Research, Reviews & Case Reports',
    },
    {
      label: 'Professional Interests',
      value: 'Clinical Research',
      detail: 'Clinical Pharmacy & Pharmacovigilance',
    },
  ],

  about: {
    heading: 'Evidence-based clinical pharmacy, drug safety, and clinical research.',
    paragraphs: [
      'I am Dr. Varshini N., a Pharm.D graduate from Srinivas College of Pharmacy, Mangaluru, with hospital-based clinical pharmacy experience and an active interest in clinical research and pharmacovigilance.',
      'My clinical exposure encompasses prescription auditing, medication chart review, drug–drug interaction assessment, adverse drug reaction (ADR) identification and reporting, clinical documentation, and clinical data collection and analysis.',
      'Alongside bedside clinical training, my research involvement includes scientific writing and contributions to review articles, original research, and case-based publications. I aim to support clinical research activities and drug-safety initiatives through careful documentation, evidence-based assessment, and effective collaboration.',
    ],
    clinicalInterests: [
      'Clinical Research & Clinical Data Analysis',
      'Clinical Pharmacy & Medication Chart Review',
      'Pharmacovigilance & Adverse Drug Reaction Reporting',
      'Prescription Auditing & Drug–Drug Interaction Assessment',
      'Scientific Writing & Evidence-Based Publications',
    ],
    practicePhilosophy:
      'Supporting clinical research activities and drug-safety work through careful documentation, evidence-based assessment, and effective collaboration.',
  },

  education: [
    {
      id: 'edu-1',
      degree: 'Doctor of Pharmacy (Pharm.D)',
      institution: 'Srinivas College of Pharmacy, Mangaluru',
      university: 'Rajiv Gandhi University',
      location: 'Mangaluru, Karnataka, India',
      period: '2020 – 2026',
      status: 'Completed',
      focus: 'Clinical Pharmacy, Clinical Research & Pharmacovigilance',
      highlights: [
        'Completed hospital-based clinical pharmacy training covering prescription auditing, medication chart review, drug–drug interaction assessment, and ADR identification and reporting.',
        'Engaged in clinical documentation, clinical data collection and analysis, and scientific writing across review articles, original research, and case-based publications.',
      ],
    },
  ],

  experience: [
    {
      id: 'exp-1',
      role: 'Clinical Pharmacy Intern',
      organization: 'Srinivas Institute of Medical Sciences and Research Centre, Mangalore',
      location: 'Mangalore',
      period: 'Mar 2026 – Nov 2026',
      responsibilities: [
        'Reviewing patient medication profiles to assess therapeutic appropriateness and support safe medication practices.',
        'Monitoring treatment regimens for potential medication-related problems, including dosing discrepancies and clinically significant drug interactions.',
        'Contributing to pharmacovigilance activities through adverse event identification, documentation, and patient-specific medication monitoring.',
        'Completed pharmacy postings involving prescription dispensing, medication selection, and stock verification to ensure availability and accurate supply of prescribed medicines.',
      ],
    },
    {
      id: 'exp-2',
      role: 'Clinical Pharmacy Intern',
      organization: 'Narayana Health, Bangalore',
      location: 'Bangalore',
      period: 'Nov 2025 – Feb 2026',
      responsibilities: [
        'Conducted prescription audits for therapy appropriateness, dose accuracy and drug–drug interactions.',
        'Participated in ADR monitoring and submitted documented adverse drug reaction reports through VigiFlow, while supporting antimicrobial stewardship activities and reviewing OPD and inpatient medication charts.',
        'Assisted in nursing education programs related to medication safety.',
      ],
    },
  ],

  skills: [
    {
      id: 'skill-clinical',
      category: 'Clinical Pharmacy Practice',
      description: 'Hospital-based clinical medication review and patient safety documentation.',
      items: [
        'Prescription Auditing',
        'Medication Chart Review',
        'Drug–Drug Interaction Assessment',
        'Clinical Documentation',
      ],
    },
    {
      id: 'skill-pv',
      category: 'Pharmacovigilance & Clinical Data',
      description: 'Drug-safety surveillance and structured clinical data handling.',
      items: [
        'Adverse Drug Reaction (ADR) Identification',
        'ADR Reporting & Drug-Safety Support',
        'Clinical Data Collection',
        'Clinical Data Analysis',
      ],
    },
    {
      id: 'skill-research',
      category: 'Clinical Research & Scientific Writing',
      description: 'Evidence-based writing and collaborative publication contributions.',
      items: [
        'Scientific Writing',
        'Original Research Contributions',
        'Review Articles',
        'Case-Based Publications',
        'Evidence-Based Assessment & Collaboration',
      ],
    },
  ],

  researchProjects: [
    {
      id: 'proj-1',
      title:
        'A Prospective Study of Sepsis in Chronic Diseases: The Role of Demographics, Comorbidities and Antibiotic Resistance',
      category: 'Pharm.D Research',
      period: 'Jan 2025 – Jun 2025',
      highlights: [
        'Extracted and analyzed clinical data using Microsoft Excel and SPSS.',
        'Assessed clinical outcomes and performed statistical analysis using validated scoring systems.',
      ],
      imageUrl: researchClinicalImg,
      imageAlt: 'Clinical pharmacy research workspace',
    },
  ],

  publications: [
    {
      id: 'pub-1',
      title: 'Exploring the Novel Norovirus: A Comprehensive Study and Overview',
      publicationType: 'Review Article',
      journal: 'Indian Journal of Pharmacy & Drug Studies',
      year: '2023',
      dateLabel: 'Accepted: March 15, 2023',
      focusLabel: 'Review Focus',
      status: 'Accepted',
      abstract:
        "Synthesizes literature on norovirus (Caliciviridae, positive-sense single-stranded non-enveloped RNA virus) across definition and history (since the 1972 Norwalk, Ohio outbreak), global epidemiology, transmission routes (foodborne/waterborne, close contact, fomites/surfaces, and occasional aerosolized droplets), intestinal pathophysiology (enterocytes, M cells/Peyer's patches, B cells, dendritic cells, macrophages, gut flora interactions, and prolonged viral shedding), diagnostic approaches (electron microscopy, ELISA, RT-PCR, and POL-gene phylogenetic analysis), management (oral rehydration therapy per WHO/AAP, IV fluids in severe dehydration, antiemetics such as ondansetron, avoiding routine antibiotics, and vaccine development status), prevention/hygiene (48-hour symptom-free isolation, bleach/effective surface disinfection, safe food/shellfish handling), and high-risk prognosis (elderly, neonates/necrotizing enterocolitis risk, and immunocompromised patients).",
      externalUrl:
        'https://www.researchgate.net/publication/369253814_Varshini_N_et_al_A_Comprehensive_Study_and_Overview_Online_First_Indian_J_Pharm_Drug_Studies_1_Exploring_the_Novel_Norovirus_A_Comprehensive_Study_and_Overview/link/6411e924315dfb4cce80d3de/download?_tp=eyJjb250ZXh0Ijp7ImZpcnN0UGFnZSI6InB1YmxpY2F0aW9uIiwicGFnZSI6InB1YmxpY2F0aW9uIn19',
    },
    {
      id: 'pub-2',
      title: "Pharmacogenomic Approaches in Alzheimer's Disease: A Comprehensive Review",
      publicationType: 'Review Article',
      journal: 'International Journal of Pharmaceutical and Phytopharmacological Research',
      year: '2023',
      dateLabel: 'Accepted: 07 August 2023',
      focusLabel: 'Review Focus',
      status: 'Accepted',
      abstract:
        "Synthesizes literature on pharmacogenomics in Alzheimer's disease (AD) across disease pathogenesis (amyloid-beta accumulation, abnormal tau aggregation, and astrocyte/microglial neuroinflammation), genetic variants (early-onset APP, PSEN1, and PSEN2 mutations and late-onset risk/susceptibility genes including APOE ε4, TREM2, ABCA7, CLU, BIN1, INPP5D, and PICALM, alongside non-genetic factors), drug metabolism and treatment response (cytochrome P450 / CYP2D6 variations affecting donepezil, cholinesterase inhibitors—donepezil, rivastigmine, and galantamine—and memantine, plus BCHE and GRIN2B variants), pharmacogenomic products and targeted therapies (APOE4, CYP2D6, and BChEK testing/panels, companion diagnostics, and amyloid-directed agents such as aducanumab, gantenerumab, BAN2401, and ALZ-801), personalized care strategies (early biomarker/imaging detection, tailored dosing, precision nutrition, lifestyle and cognitive programs, caregiver support, and wearable/digital monitoring), and clinical, economic, and ethical challenges (limited large-scale evidence, multifactorial etiology, cost and access barriers, privacy, bias, and stigma).",
      externalUrl:
        "https://www.researchgate.net/publication/375844788_Pharmacogenomic_Approaches_in_Alzheimer's_Disease_A_Comprehensive_Review/link/65667e8d3fa26f66f43577b6/download?_tp=eyJjb250ZXh0Ijp7ImZpcnN0UGFnZSI6InB1YmxpY2F0aW9uIiwicGFnZSI6InB1YmxpY2F0aW9uIn19",
    },
    {
      id: 'pub-3',
      title: 'Emerging Frontiers and Future Directions in Nanomedicine: A Comprehensive Review',
      publicationType: 'Review Article',
      journal: 'International Journal of Current Research in Physiology and Pharmacology',
      year: '2024',
      dateLabel: 'Accepted: Mar 11, 2024',
      focusLabel: 'Review Focus',
      status: 'Accepted',
      abstract:
        'Synthesizes literature on nanomedicine and nanoscale drug delivery (typically 1–100 nm) across pharmaceutical nanocarrier types (nano-emulsions, polymeric nanoparticles, solid-lipid nanoparticles, quantum dots, colloidal gold, dendrimers, nanocrystals, liposomes, and carbon nanotubes), targeted delivery strategies (surface functionalization/ligands, active targeting, passive EPR targeting, responsive/stimuli-triggered release, cellular internalization/controlled release, immune evasion, and reduced systemic toxicity), broad biomedical applications (oncology, diagnostic imaging—MRI, CT, PET—regenerative medicine, vaccines, gene therapy, antimicrobials, personalized medicine, blood-brain barrier/CNS and neurological disorders, wound healing, transplantation, combination therapy, theranostics, cardiovascular disease, and image-guided surgery), globally marketed nanomedicines and regulatory approvals (FDA and EMA milestones, inorganic vs. organic carriers, and examples such as Doxil, Abraxane, and Onivyde), and key challenges and future directions (limited payload capacity, off-target/targeting variability, biodegradation/toxicity, cost, regulatory/ethical considerations, and emerging nanorobots, nanosensors, and AI integration).',
      externalUrl:
        'https://www.researchgate.net/publication/378869698_Emerging_Frontiers_and_Future_Directions_in_Nanomedicine_A_Comprehensive_Review',
    },
    {
      id: 'pub-4',
      title: 'Tigecycline-Associated Acute Pancreatitis and Hypersensitivity Reaction: A Case Series',
      publicationType: 'Case Series',
      journal: 'Journal Of Advance And Future Research',
      year: '2026',
      dateLabel: 'Published: October 2026',
      focusLabel: 'Case Series Focus',
      status: 'Published',
      abstract:
        'Presents three suspected tigecycline-associated adverse drug reactions—two pediatric cases of acute pancreatitis during sepsis therapy (an 11-year-old male with serum lipase 1125 U/L and amylase 201 U/L, and a 15-year-old male with lipase 1948 U/L and amylase 271 U/L) and one adult case of hypersensitivity reaction during Klebsiella infection therapy (a 54-year-old female with generalized pruritic erythema and eosinophilia)—all showing resolution/recovery after tigecycline discontinuation (plus supportive care in Case 3) without rechallenge, alongside comparison with prior literature and pharmacovigilance data, clinical vigilance for abdominal/pancreatic enzyme or cutaneous signs, and limitations regarding incomplete clinical records and non-definitive causality.',
      externalUrl:
        'https://zenodo.org/records/23468913?token=eyJhbGciOiJIUzUxMiJ9.eyJpZCI6IjFjZmMyZDRkLTI2ZjEtNDA1ZC05MjU2LTBiYzdmNzYwMmJlNiIsImRhdGEiOnt9LCJyYW5kb20iOiJmYjE3YmJjYjk1MTdmZWVhMGJiMmIyNDMxOTg0ZjkxNSJ9.0VfUFM6e-zoH5dQLMOuYoZYBhs24LVSYeWbaG87XGjJ6NEcZn4azddqZbj7jMcPvXYunMYZKhyBjYGWJuxEEkQ',
    },
    {
      id: 'pub-5',
      title:
        'Acute Kidney Injury Secondary to Amikacin Induced Acute Tubular Necrosis in Critically Ill Patients: A Case Series',
      publicationType: 'Case Series',
      journal: 'Journal Of Advance And Future Research',
      year: '2026',
      dateLabel: 'Published: October 2026',
      focusLabel: 'Case Series Focus',
      status: 'Published',
      abstract:
        'Presents three critically ill male patients (acute myeloid leukaemia with febrile neutropenia and Citrobacter urinary infection, relapsed acute promyelocytic leukaemia with febrile neutropenia/subarachnoid haemorrhage on concurrent amphotericin, and post-craniectomy ICU care following massive intracranial haemorrhage on twice-daily amikacin) who developed non-oliguric acute kidney injury with "Probable" Naranjo causality scores and serum creatinine trajectories before and after amikacin withdrawal, alongside mechanisms of proximal tubular acute tubular necrosis (megalin/cubilin uptake, lysosomal phospholipidosis/myeloid bodies, mitochondrial/ROS injury, tubular obstruction/backleak/reduced GFR), non-oliguric/electrolyte manifestations, compounding risk factors (divided dosing, synergistic nephrotoxins, hemodynamic instability), and prompt discontinuation for renal recovery.',
      externalUrl: 'https://doi.org/10.5281/zenodo.25203819',
    },
    {
      id: 'pub-6',
      title:
        'Rituximab-Associated Grade IV Pneumonitis in Patients With Primary Central Nervous System Lymphoma: A Three-Case Retrospective Case Series',
      publicationType: 'Case Series',
      journal: 'Journal Of Advance And Future Research',
      year: '2026',
      dateLabel: 'Published: October 2026',
      focusLabel: 'Case Series Focus',
      status: 'Published',
      abstract:
        'Presents a retrospective review of three VigiFlow pharmacovigilance cases from a tertiary hospital in Mangaluru involving patients aged 56, 58, and 62 years with primary central nervous system diffuse large B-cell lymphoma receiving methotrexate-based chemotherapy who developed Grade IV pneumonitis/drug-induced lung injury shortly after rituximab exposure, with positive dechallenge and resolution following rituximab withdrawal, no rechallenge, and "Probable" Naranjo causality assessments, alongside pharmacovigilance context, clinical vigilance during therapy, and retrospective/documentation limitations.',
      externalUrl: 'https://zenodo.org/records/23253736',
    },
    {
      id: 'pub-7',
      title:
        'Emerging CNS-Targeted Therapeutic Strategies for Pediatric Neurometabolic Disorders: From Enzyme Replacement to Genome Editing',
      publicationType: 'Review Article',
      journal: 'Journal Of Advance And Future Research',
      year: '2026',
      dateLabel: 'Published: October 2026',
      focusLabel: 'Review Focus',
      status: 'Published',
      abstract:
        'Synthesizes literature on inherited pediatric neurometabolic disorders and CNS-directed therapies across established modalities and the CNS delivery gap (intravenous enzyme replacement therapy and immunogenicity/anti-drug antibodies, substrate reduction therapy and RNA/oligonucleotide approaches, pharmacological chaperones such as migalastat, hematopoietic stem cell transplantation and ex vivo lentiviral HSPC gene therapy), gene and genome therapies (AAV vectors including AAV9, intravenous vs. intrathecal vs. intracerebroventricular delivery, CRISPR-Cas9, base and prime editing, and durability/safety considerations), blood-brain barrier strategies (receptor-mediated transcytosis targeting transferrin receptors such as pabinafusp alfa, synthetic nanocarriers/LNPs, focused ultrasound with microbubbles, and extracellular vesicles), and clinical translation across representative conditions (MPS I, II, III, and VII, Krabbe disease, MLD, LAL-D, and NCL/CLN5), highlighting early/presymptomatic diagnosis, patient-centered outcomes, combination regimens, computational/AI tools, and long-term safety and health-system access.',
      externalUrl: 'https://doi.org/10.5281/zenodo.25222826',
    },
    {
      id: 'pub-8',
      title:
        'Tividenofusp Alfa (DNL310): A Critical Synthesis of Brain-Penetrant Enzyme Replacement Therapy for Mucopolysaccharidosis Type II',
      publicationType: 'Review Article',
      journal: 'Journal Of Advance And Future Research',
      year: '2026',
      dateLabel: 'Published: October 2026',
      focusLabel: 'Review Focus',
      status: 'Published',
      abstract:
        'Synthesizes literature and clinical trial/registry data through July 2026 on tividenofusp alfa (DNL310) for mucopolysaccharidosis type II (Hunter syndrome) across disease pathophysiology and clinical manifestations (IDS gene/iduronate-2-sulfatase deficiency, dermatan and heparan sulfate accumulation, TLR4-driven neuroinflammation, dysostosis multiplex, cardiorespiratory involvement, and progressive neuronopathic decline) and limitations of conventional intravenous ERT and HSCT, molecular engineering and pharmacodynamics (Enzyme Transport Vehicle / ETV platform fusing iduronate-2-sulfatase to an engineered Fc domain for transferrin receptor-1 / TfR1 receptor-mediated transcytosis across the BBB followed by mannose-6-phosphate uptake), clinical efficacy and target engagement (Phase 1/2 open-label findings including 91% CSF and 88% urinary heparan sulfate reductions, serum NfL declines, and cognitive/hearing/adaptive signals alongside ongoing Phase 2/3 COMPASS / NCT05371613), safety and immunogenicity (mild-to-moderate adverse events, absence of observed neurotoxicity or TfR1/iron disruption, and anti-drug antibody observations without apparent loss of biomarker activity), and future perspectives (translating biomarker clearance into long-term neurocognitive outcomes via ambispective studies and newborn screening).',
      externalUrl: 'https://doi.org/10.5281/zenodo.25223241',
    },
    {
      id: 'pub-9',
      title:
        'Topical Corticosteroid Misuse: Behavioural Drivers, Clinical Consequences, And Opportunities For Safer Use',
      publicationType: 'Review Article',
      journal: 'Journal Of Advance And Future Research',
      year: '2026',
      dateLabel: 'Published: October 2026',
      focusLabel: 'Review Focus',
      status: 'Published',
      abstract:
        'Synthesizes literature on topical corticosteroid (TCS) misuse across behavioural and access-related drivers (self-medication, informal/non-specialist advice including advertisements, pharmacists, local practitioners, family/friends, beauticians/barbers, and reuse of prior prescriptions, alongside cosmetic and affordability/access factors), product and application patterns (potent agents such as clobetasol, fixed-dose combination products, indications like acne, melasma, depigmentation, and fungal infections, anatomical sites including face/flexures/genitals, duration, frequency, and prescription documentation gaps), cutaneous and potential systemic adverse effects (steroid acne, rosacea-like and perioral dermatitis, telangiectasia, atrophy, striae, pigmentary changes, hypertrichosis/hirsutism, infantile gluteal granuloma, and tinea incognito), and multi-stakeholder prevention and research priorities (prescriber, pharmacist/dispenser, patient counselling/fingertip unit, public-health/regulatory, and pharmacovigilance actions, plus standardized definitions and study designs).',
      externalUrl: 'https://doi.org/10.5281/zenodo.25223604',
    },
    {
      id: 'pub-10',
      title:
        'Free Bilirubin–Guided Risk Stratification to Optimize Phototherapy in Neonatal Hyperbilirubinemia: Implications for Clinical Outcomes and Patient Safety - An Ambispective Study',
      publicationType: 'Original Research',
      journal: 'International Journal of Research Publication and Reviews',
      year: '2026',
      dateLabel: 'Accepted: 31 December 2026',
      focusLabel: 'Study Focus',
      status: 'Accepted',
      abstract:
        "Evaluates an ambispective observational cohort of 20 neonates (≥ 35 weeks gestation) at a tertiary care hospital to compare clinical icterus (Kramer's scale) and standard Total Serum Bilirubin (TSB)-based phototherapy decisions against the potential role of free bilirubin-guided risk stratification, reporting clinical jaundice in 90% of neonates (55% moderate, 20% severe), a mean TSB of 12.8 ± 3.4 mg/dL across the 70% with available labs, a moderate positive TSB–icterus correlation (r = 0.68), 35% clinical-biochemical discordance, phototherapy in 65% of neonates (Phototherapy Appropriateness Index 65%, mean duration 26 ± 8 hours, 25–30% serial TSB reduction), comorbidities in 60% (mean Comorbidity Impact Score 3.2 ± 1.1), 30% missing TSB data, and no cases of acute bilirubin encephalopathy or kernicterus.",
      externalUrl: 'https://doi.org/10.5281/zenodo.25857911',
    },
    {
      id: 'pub-11',
      title:
        'Unlocking the potential of Neuroregeneration: CRISPR/Cas9 Assisted Stem Cell therapy in managing of Parkinson’s disease',
      publicationType: 'Review Article',
      journal: 'Journal Of Advance And Future Research',
      year: '2026',
      dateLabel: 'Accepted: October 19, 2026',
      focusLabel: 'Review Focus',
      status: 'Accepted',
      abstract:
        "Reviews preclinical, translational, and early-stage evidence on combining CRISPR/Cas9 gene editing with stem cell therapy (particularly iPSCs) for Parkinson's disease, highlighting correction of PD-associated mutations (SNCA, LRRK2, PINK1, PRKN/PARK2), improved survival, differentiation, and host integration of stem cell-derived dopaminergic neurons with motor recovery in models, dual cell-replacement and gene-correction benefits, and key barriers including off-target effects, blood–brain barrier delivery, immunogenicity, tumorigenesis, ethical/regulatory hurdles, and limited clinical translation.",
      externalUrl: 'https://doi.org/10.5281/zenodo.23469206',
    },
    {
      id: 'pub-12',
      title:
        'Predictive Determinants and Therapeutic Resolution Trajectories of Transient Tachypnea of the Newborn (TTNB): An Ambispective Analysis of Management Protocols and Stabilization Outcomes in Term Neonates',
      publicationType: 'Original Research',
      journal: 'Journal Of Advance And Future Research',
      year: '2026',
      dateLabel: 'Accepted: December, 2026',
      focusLabel: 'Study Focus',
      status: 'Accepted',
      abstract:
        'Evaluates an ambispective observational cohort of 15 term neonates (≥ 37 weeks gestation) with TTNB at a tertiary care hospital to assess perinatal predictors, diagnostic findings, respiratory/feeding management protocols, and stabilization outcomes, reporting a mean gestational age of 38.1 ± 1.0 weeks, mean birth weight of 3.01 ± 0.48 kg, 60% male infants, cesarean or instrumental deliveries in 66.7%, meconium-stained amniotic fluid in 33.3%, tachypnea in 100% (mean 74 ± 8 cycles/min), oxygen therapy in 73.3% (mean 28 ± 9 hours), a strong positive correlation between respiratory rate severity and stabilization duration (r = 0.81), mean NICU stay of 3.4 ± 1.2 days, initial NPO in 40%, and 100% transition to direct breastfeeding with complete clinical recovery.',
      externalUrl: 'https://doi.org/10.5281/zenodo.25867684',
    },
    {
      id: 'pub-13',
      title:
        'Semaglutide and Other GLP-1 Receptor Agonists: Clinical Efficacy and its Safety Review',
      publicationType: 'Review Article',
      journal: 'Journal Of Advance And Future Research',
      year: '2026',
      dateLabel: 'Accepted: 05 October, 2026',
      focusLabel: 'Review Focus',
      status: 'Accepted',
      abstract:
        "Reviews the mechanisms, clinical efficacy, and safety profile of semaglutide alongside other GLP-1 receptor agonists across obesity, type 1 and type 2 diabetes, cardiovascular disease, and exploratory neurodegenerative applications (including Parkinson's disease), highlighting incretin-mediated glycemic control, delayed gastric emptying, meta-analytic weight-loss outcomes with 2.4 mg weekly subcutaneous semaglutide (11.80% body weight, 4.5 kg/m² BMI, and 9.5 cm waist circumference reductions), cardiovascular risk reductions (SUSTAIN-6, PIONEER-6, and REWIND for dulaglutide), predominantly mild/self-limiting GI adverse events, contraindications (pancreatitis, medullary thyroid carcinoma, hypersensitivity), and needs for longer-term safety and access research.",
      externalUrl: 'https://doi.org/10.5281/zenodo.22606790',
    },
  ],

  achievements: [
    {
      id: 'ach-1',
      title: 'Pharmacogenomics approaches for treatment of Alzheimer’s disease',
      issuer: '5th National Conference on IPCTPS 2023',
      date: '2023',
      category: 'Poster Presentation · Third Place',
      description:
        'Third place for poster presentation titled “Pharmacogenomics approaches for treatment of Alzheimer’s disease” at 5th National Conference on IPCTPS 2023.',
    },
    {
      id: 'ach-2',
      title:
        'Topical Corticosteroid misuse among Patients: A Systematic Review to Evaluate Patterns of Abuse and Adverse Events.',
      issuer: '6th National Conference on IPCTPS 2024',
      date: '2024',
      category: 'Poster Presentation · Third Place',
      description:
        'Third place for poster presentation titled “Topical Corticosteroid misuse among Patients: A Systematic Review to Evaluate Patterns of Abuse and Adverse Events.” at the 6th National Conference on IPCTPS 2024.',
    },
    {
      id: 'ach-3',
      title:
        'Tividenofusp Alfa (DNL310): A Critical Synthesis of Brain-Penetrant Enzyme Replacement Therapy for Mucopolysaccharidosis Type II',
      issuer: '7th National Conference on IPCTPS 2025',
      date: '2025',
      category: 'National Conference',
      description:
        '“Tividenofusp Alfa (DNL310): A Critical Synthesis of Brain-Penetrant Enzyme Replacement Therapy for Mucopolysaccharidosis Type II” at the 7th National Conference on IPCTPS 2025.',
    },
    {
      id: 'ach-4',
      title: '8th National Conference on IPCTPS 2026',
      issuer: '8th National Conference on IPCTPS 2026',
      date: '2026',
      category: 'Organizing Committee',
      description:
        'Organized the 8th National Conference on IPCTPS 2026 as a member of the organizing committee.',
    },
  ],

  certifications: [
    {
      id: 'cert-1',
      title: 'Regulatory Affairs',
      issuer: 'Researium Labs',
      scope: '1-month hands-on training program',
    },
    {
      id: 'cert-2',
      title: 'Clinical Research, Clinical Data Management & Medical Coding',
      issuer: 'Researium Labs',
      scope: '1-month hands-on training program',
    },
    {
      id: 'cert-3',
      title: 'Introduction to Good Manufacturing Practices (GMP)',
      issuer: 'Pharm Uni',
    },
    {
      id: 'cert-4',
      title: 'Introduction to Pharmaceutical Regulatory Affairs',
      issuer: 'Pharma lesson',
    },
    {
      id: 'cert-5',
      title: 'Introduction to Pharmaceutical Quality Assurance',
      issuer: 'Pharma lesson',
    },
    {
      id: 'cert-6',
      title: 'Application of ICH Q9 to Pharmaceutical Quality System',
      issuer: 'Pharma lesson',
    },
    {
      id: 'cert-7',
      title: 'Basics of Hospital Pharmacy Practice',
      issuer: 'Pharma lesson',
    },
    {
      id: 'cert-8',
      title: 'Good Clinical Practice (GCP)',
      issuer: 'NIDA Clinical Trials Network',
    },
  ],

  socialLinks: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/varshini-n-ab4719340/',
      handle: 'linkedin.com/in/varshini-n-ab4719340',
    },
    {
      id: 'orcid',
      label: 'ORCID',
      href: 'https://orcid.org/0009-0007-2202-2031',
      handle: 'orcid.org/0009-0007-2202-2031',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:nvarshini02@gmail.com',
      handle: 'nvarshini02@gmail.com',
    },
  ],
};
