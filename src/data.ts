import { Disease, Category, ClinicalCase } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'acute_disease',
    name: 'Acute Respiratory Disease',
    color: 'emerald',
    iconName: 'Activity',
    description: 'Disorders induced by rapid atmospheric changes, pressure shifts, or severe systemic insults causing acute alveolar-capillary damage.'
  },
  {
    id: 'congenital_malformations',
    name: 'Lower Tract Congenital Malformations',
    color: 'indigo',
    iconName: 'Baby',
    description: 'Structural lung anomalies occurring during embryonic branch morphogenesis, leading to cysts or hypoplasia.'
  },
  {
    id: 'infections',
    name: 'Lower Respiratory Infections',
    color: 'rose',
    iconName: 'ShieldAlert',
    description: 'Inflammatory and infectious conditions of the trachea, bronchi, bronchioles, and alveoli caused by viral or bacterial pathogens.'
  },
  {
    id: 'obstructive',
    name: 'Obstructive Lung Disease',
    color: 'amber',
    iconName: 'Wind',
    description: 'Conditions characterized by obstruction of airflow, increased airway resistance, and air-trapping.'
  },
  {
    id: 'perinatal',
    name: 'Perinatal Respiratory Disorders',
    color: 'violet',
    iconName: 'Sparkles',
    description: 'Acute respiratory syndromes manifesting in newborns and infants immediately following birth or in early development.'
  },
  {
    id: 'pleural',
    name: 'Pleura & Pleural Space',
    color: 'cyan',
    iconName: 'Layers',
    description: 'Pathologies affecting the pleural membranes and pleural cavity, involving abnormal fluid or air collections.'
  },
  {
    id: 'vascular',
    name: 'Pulmonary Vascular Disease',
    color: 'red',
    iconName: 'HeartPulse',
    description: 'Disorders impairing pulmonary hemodynamics, blood flow, or hydrostatic pressures within the pulmonary vasculature.'
  },
  {
    id: 'tumors',
    name: 'Respiratory Tumors',
    color: 'slate',
    iconName: 'Flame',
    description: 'Malignant or benign neoplasms arising from epithelial or neuroendocrine cells lining the respiratory tracts and pleura.'
  },
  {
    id: 'restrictive',
    name: 'Restrictive Lung Disease',
    color: 'orange',
    iconName: 'Combine',
    description: 'Inflammatory and fibrotic disorders of the parenchyma that restrict lung expansion and reduce compliance.'
  },
  {
    id: 'sleep_related',
    name: 'Sleep-Related Respiratory Disease',
    color: 'sky',
    iconName: 'Moon',
    description: 'Disorders affecting the respiratory drive, upper airway stability, or oxygenation during sleep.'
  },
  {
    id: 'upper_tract',
    name: 'Upper Respiratory Tract Disorders',
    color: 'teal',
    iconName: 'Headphones', // mapped later
    description: 'Inflammatory, infectious, and mechanical obstructions of the upper airway (nasal cavity, sinuses, larynx, epiglottis).'
  },
  {
    id: 'upper_congenital',
    name: 'Upper Tract Congenital Malformations',
    color: 'fuchsia',
    iconName: 'Heart',
    description: 'Congenital structural defects of the upper respiratory passages, presenting with neonatal stridor or distress.'
  }
];

export const DISEASES: Disease[] = [
  {
    id: 'ards',
    name: 'Acute Respiratory Distress Syndrome (ARDS)',
    category: 'acute_disease',
    description: 'Acute lung condition characterized by widespread diffuse inflammation, increased vascular permeability, and fluid-flooded alveoli with high mortality.',
    pathology: [
      'Alveolar barrier cells damaged -> alveolar sacs flood -> impaired gas exchange',
      'Pro-inflammatory cytokines (TNF, IL-1, IL-6, IL-8) trigger neutrophil activation',
      'Neutrophils release reactive oxygen species (ROS) -> alveolar and capillary damage',
      'Loss of oncotic gradient -> fluid accumulation in interstitium',
      'Damaged Type II pneumocytes -> surfactant layer malfunction and atelectasis',
      'Abnormal extravascular fibrin deposition -> pink hyaline membranes in alveolar spaces'
    ],
    symptoms: [
      'Refractory hypoxemia (does not respond to high-flow oxygen)',
      'Severe dyspnea and rapid tachypnea',
      'Tachycardia and diaphoresis',
      'Diffuse crackles on lung auscultation',
      'Cyanosis (blue skin coloration)'
    ],
    diagnostics: [
      'Chest X-ray: Bilateral alveolar infiltrate and opacities ("ground-glass appearance") with no cardiovascular cause',
      'PaO2/FiO2 ratio < 300 mmHg (Mild: 201-300, Moderate: 101-200, Serious: < 100)',
      'Arterial Blood Gas (ABG): Initial respiratory alkalosis progressing to respiratory acidosis',
      'Lung Ultrasound: Subpleural consolidations, pleural line irregularities, absent lung gliding'
    ],
    treatment: [
      'Mechanical ventilation with high PEEP (Positive End-Expiratory Pressure) to keep alveoli open',
      'Fluid management using Diuretics to manage fluid output',
      'Broad-spectrum Antibiotic therapy if triggered by infection or sepsis',
      'Extracorporeal Membrane Oxygenation (ECMO) in serious refractory cases'
    ],
    highYieldFact: 'Refractory hypoxemia paired with bilateral "ground-glass" chest X-ray opacities and a normal heart (noncardiogenic pulmonary edema).'
  },
  {
    id: 'altitude_sickness',
    name: 'Altitude Sickness / Acute Mountain Sickness',
    category: 'acute_disease',
    description: 'Reaction to low oxygen concentrations at high altitudes due to decreased atmospheric pressure.',
    pathology: [
      'High altitude -> decreased barometric pressure (Pb) -> decreased inspired oxygen (PiO2) and alveolar oxygen (PAO2)',
      'Hypoxemia -> hyperventilation -> increased expiration of CO2 -> decreased PaCO2 -> respiratory alkalosis',
      'Renal compensation: within several days, kidneys excrete HCO3- to lower pH and stimulate breathing',
      'Erythropoietin (EPO) production increases to boost red blood cell count',
      'Increased 2,3-BPG synthesis -> decreases hemoglobin affinity for O2 -> increases O2 release to tissues',
      'Severe cases cause hypoxic cerebral vasoconstriction breakdown (HACE) and pulmonary vasoconstriction (HAPE)'
    ],
    symptoms: [
      'Headache, dizziness, and fatigue (onset within 6-12 hours of ascent)',
      'Nausea, vomiting, and loss of appetite',
      'Sleep disturbance',
      'HACE: Confusion, ataxia (neurological deficits), altered mental state',
      'HAPE: Dry cough, severe dyspnea, crackles'
    ],
    diagnostics: [
      'Arterial Blood Gas (ABG): Low PaO2, low PaCO2, and elevated pH (respiratory alkalosis)',
      'Chest X-ray (HAPE): Acute patchy alveolar infiltrates and pulmonary edema (usually asymmetric)',
      'Clinical history of recent ascent above 1.5km (5,000 ft) to 2.4km (8,000 ft)'
    ],
    treatment: [
      'Acclimatization (descending or pausing ascent to allow adaptive mechanisms)',
      'Carbonic anhydrase inhibitor: Acetazolamide (increases renal bicarbonate excretion to stimulate ventilation)',
      'Symptom relief: Analgesics for headache, antiemetics for nausea',
      'Immediate descent and high-flow Supplemental Oxygen for HACE or HAPE emergencies'
    ],
    highYieldFact: 'Acetazolamide treats altitude sickness by inducing a mild metabolic acidosis, which drives the respiratory center to hyperventilate.'
  },
  {
    id: 'decompression_sickness',
    name: 'Decompression Sickness (DCS)',
    category: 'acute_disease',
    description: 'Gas embolism occurring when an individual experiences a rapid decrease in ambient pressure, causing dissolved gases to form bubbles in blood and tissues.',
    pathology: [
      'Henry\'s Law: gas solubility in liquid is directly proportional to partial pressure',
      'High pressure (e.g., deep sea diving) -> nitrogen dissolves in blood and body tissues',
      'Rapid ascent -> pressure drops too quickly -> nitrogen comes out of solution as gas bubbles',
      'Bubbles block blood vessels, compress tissues, and activate the clotting cascade and inflammation'
    ],
    symptoms: [
      'Type I (Mild): "The Bends" - deep joint/muscle pain (classic Grecian bend posture), skin itching, and lymphatic rashes',
      'Type II (Severe): "The Chokes" - dyspnea, dry cough, chest pain, and hemoptysis',
      'Type II Neurological: Paresthesia, amnesia, weakness, paralysis, or spinal cord damage',
      'Caisson Disease: chronic form affecting tunnel workers, leading to multifocal aseptic bone necrosis'
    ],
    diagnostics: [
      'Clinical presentation and history of diving, underwater construction, or flying in unpressurized aircraft',
      'Diagnosis is confirmed if symptoms resolve or improve after recompression'
    ],
    treatment: [
      'Hyperbaric Oxygen Therapy in a recompression chamber (forces nitrogen bubbles back into solution)',
      'Supplemental oxygen (100% O2) immediately upon surfacing',
      'Intravenous fluid hydration to support microcirculation'
    ],
    highYieldFact: '"The Bends" refers to deep joint pain (Type I), while "The Chokes" describes the dry cough and respiratory distress (Type II) from pulmonary gas bubbles.'
  },
  {
    id: 'cpam',
    name: 'Congenital Pulmonary Airway Malformation (CPAM)',
    category: 'congenital_malformations',
    description: 'A congenital cystic adenomatoid malformation of the lung where a lobe is replaced by non-functional cysts of varying sizes.',
    pathology: [
      'Abnormalities in branching morphogenesis during embryonic lung development',
      'Lung tissue replaced by multiple non-functional cysts',
      'CPAM Type 0: rare, lethal multiple small cartilage-containing cysts',
      'CPAM Type 1: most common (70%), large multiloculated cysts (> 2cm), good prognosis',
      'CPAM Type 2: small uniform cysts, associated with other congenital anomalies (poor prognosis)',
      'CPAM Type 3: large solid-appearing mass of microcysts, communicates with surrounding parenchyma',
      'CPAM Type 4: rare large peripheral cysts, risk of malignant change (pleuropulmonary blastoma)'
    ],
    symptoms: [
      '75% of individuals are asymptomatic at birth',
      '25% present with neonatal cyanosis, respiratory distress, and grunting',
      'Recurrent pulmonary infections in childhood',
      'Asymmetrical chest expansion and hyperresonance on percussion'
    ],
    diagnostics: [
      'Prenatal Ultrasound: Echogenic mass in the fetal chest with mediastinal shift',
      'Fetal MRI or Postnatal CT Scan: Well-defined multi-cystic lung lesions',
      'Definitive diagnosis requires histopathological evaluation after surgical resection'
    ],
    treatment: [
      'Minimally invasive surgical resection (thoracoscopy or lobectomy)',
      'In utero placement of a Harrison thoracoamniotic shunt for large fluid-filled cysts in distress',
      'EXIT (Ex Utero Intrapartum Treatment) procedure for severe cases at birth'
    ],
    highYieldFact: 'CPAM represents a failure of normal bronchial branching, presenting on CT as multiple non-functional lung cysts that fill with fluid in utero and air after birth.'
  },
  {
    id: 'pulmonary_hypoplasia',
    name: 'Pulmonary Hypoplasia',
    category: 'congenital_malformations',
    description: 'Underdevelopment of the lungs resulting in an abnormally low number and size of bronchopulmonary segments and alveoli, often secondary to oligohydramnios.',
    pathology: [
      'Underdevelopment occurring during embryonic or pseudoglandular stages',
      'Primary: idiopathic, rare, not associated with other anomalies',
      'Secondary: most common, driven by decreased amniotic fluid (oligohydramnios)',
      'Potter Sequence: Bilateral renal agenesis -> no fetal urine -> severe oligohydramnios -> decreased fetal lung expansion and mechanical stretching -> pulmonary hypoplasia',
      'Congenital Diaphragmatic Hernia (CDH): abdominal contents compress developing lung -> severe hypoplasia'
    ],
    symptoms: [
      'Small, narrow, bell-shaped chest',
      'Severe respiratory distress, apnea, and cyanosis immediately at birth',
      'Decreased or absent breath sounds bilaterally or unilaterally',
      'Potter features: low-set ears, flattened nose, recessed chin, clubbed feet'
    ],
    diagnostics: [
      'Prenatal 3D Ultrasound: Decreased lung volume measurement',
      'Doppler Ultrasound: Lack of pulmonary blood flow',
      'Postnatal Chest X-ray: Tiny lung fields, bell-shaped rib cage, and elevated diaphragms',
      'Arterial Blood Gas: Severe hypoxemia, hypercapnia, and mixed acidosis'
    ],
    treatment: [
      'Amnioinfusion (instilling saline in amniotic cavity) or Amniopatch to seal leaks in utero',
      'Mechanical ventilation (gentle high-frequency oscillatory ventilation) and surfactant therapy',
      'In utero fetal tracheal occlusion (FETO) for diaphragmatic hernia cases to stimulate lung growth'
    ],
    highYieldFact: 'Pulmonary hypoplasia is classic for the Potter sequence, where renal agenesis causes severe oligohydramnios, starving the lungs of mechanical stretch.'
  },
  {
    id: 'bacterial_tracheitis',
    name: 'Bacterial Tracheitis',
    category: 'infections',
    description: 'A rare, potentially life-threatening exudative bacterial infection of the trachea, often secondary to viral croup.',
    pathology: [
      'Infection of the tracheal mucosa leading to ulceration and thick purulent exudates',
      'Exudative sloughing and edema can form a tracheal pseudomembrane, risking complete airway obstruction',
      'Most common pathogens: Staphylococcus aureus, Moraxella catarrhalis, Streptococcus pneumoniae',
      'Usually preceded by a viral respiratory infection (croup/laryngotracheitis)'
    ],
    symptoms: [
      'Acute onset of high fever, sore throat, and hoarseness',
      'Productive, "barky" cough with copious, thick, purulent secretions',
      'Inspiratory and expiratory stridor, progressive respiratory distress',
      'Rapidly decreasing level of consciousness as hypoxia develops'
    ],
    diagnostics: [
      'Anteroposterior Chest X-ray: "Steeple Sign" (narrowing of the subglottic trachea) and irregular shadows of tracheal pseudomembranes',
      'Endoscopic Laryngoscopy: direct visualization of subglottic edema, slough, pus, and friable tracheal mucosa',
      'CBC: Leukocytosis with a significant left shift (neutrophilia)'
    ],
    treatment: [
      'Airway management: early endotracheal intubation (often required due to thick plugging)',
      'Intravenous broad-spectrum Antibiotics covering S. aureus (including MRSA)',
      'Tracheal debridement via bronchoscopy to clear thick pseudomembranes',
      'Humidified supplemental oxygen and fluid resuscitation'
    ],
    highYieldFact: 'Bacterial tracheitis presents like severe croup but the patient is toxic-appearing with a high fever and thick, purulent tracheal secretions that cause plugging.'
  },
  {
    id: 'bronchiolitis',
    name: 'Bronchiolitis',
    category: 'infections',
    description: 'A common viral lower respiratory tract infection of the small airways (bronchioles) in infants and young children (< 2 years old).',
    pathology: [
      'Viral infection of bronchiolar epithelial cells leads to necrosis and sloughing',
      'Inflammatory response causing submucosal edema and increased mucus production',
      'Dead cells and thick mucus form plugs that obstruct small airways',
      'Air-trapping and distal airway collapse (atelectasis) result',
      'Primary pathogen: Respiratory Syncytial Virus (RSV) (75% of cases), occurring during winter'
    ],
    symptoms: [
      'Initial cold symptoms: nasal congestion, runny nose, sore throat, mild fever',
      'Progresses to tachypnea, expiratory wheezing, and dynamic crackles',
      'Intercostal/subcostal retractions, nasal flaring, and grunting',
      'Severe: central apnea (brief breathing pauses), poor feeding, and cyanosis'
    ],
    diagnostics: [
      'Clinical diagnosis based on age (< 2 years), wheezing presentation, and season',
      'Chest X-ray: Hyperinflation of lungs, flattened diaphragms, and patchy atelectasis',
      'Nasopharyngeal Swab: Rapid viral testing (RT-PCR) positive for RSV'
    ],
    treatment: [
      'Supportive care: heated, humidified high-flow nasal cannula (HFNC) or CPAP',
      'Frequent nasal suctioning of secretions and maintain hydration',
      'Immunoprophylaxis: Palivizumab (monoclonal antibody against RSV) given monthly to high-risk infants (premature, chronic lung/heart disease)',
      'Avoid routinely using bronchodilators or systemic corticosteroids as they are ineffective'
    ],
    highYieldFact: 'RSV-induced bronchiolitis is the single most common cause of wheezing and hospitalization in infants under one year of age.'
  },
  {
    id: 'cap',
    name: 'Community-Acquired Pneumonia (CAP)',
    category: 'infections',
    description: 'An acute infection of the lung parenchyma acquired outside of a hospital or healthcare setting, showing lobar or interstitial patterns.',
    pathology: [
      'Inhalation of droplets or microaspiration of pathogens into alveoli',
      'Lobes undergo distinct stages: Congestion (days 1-2, vascular congestion, fluid in alveoli); Red Hepatization (days 3-4, exudate of RBCs, neutrophils, fibrin solidifying lung); Gray Hepatization (days 5-7, RBCs break down, lung remains firm/gray); Resolution (day 8+, enzymes digest exudate, macrophages clear debris)',
      'Typical pathogens: Streptococcus pneumoniae (most common), Haemophilus influenzae',
      'Atypical pathogens: Mycoplasma pneumoniae, Chlamydia pneumoniae, Legionella pneumophila'
    ],
    symptoms: [
      'Typical: High fever, productive cough with rust-colored or purulent sputum, pleuritic chest pain, tachypnea, tachycardia, crackles, and dullness to percussion',
      'Atypical: Moderate fever, nonproductive dry cough, prominent systemic symptoms (headache, myalgia, diarrhea, confusion)'
    ],
    diagnostics: [
      'Chest X-ray: Lobar consolidation (typical) vs. bilateral diffuse interstitial infiltrates (atypical)',
      'Pulse Oximetry: Low oxygen saturation',
      'Sputum Gram stain & Culture, Urinary antigen test for S. pneumoniae and Legionella'
    ],
    treatment: [
      'Empiric Antibiotics: Macrolides (azithromycin) or Doxycycline for atypical; beta-lactams (amoxicillin) for typical; Respiratory Fluoroquinolones (levofloxacin) for comorbidities',
      'Supplemental oxygen and IV fluids for hydration',
      'Prevention: 23-valent pneumococcal vaccine (Pneumovax) and 13-valent conjugate vaccine (Prevnar)'
    ],
    highYieldFact: 'Streptococcus pneumoniae is the classic cause of lobar pneumonia with rust-colored sputum, presenting with red and gray hepatization on biopsy.'
  },
  {
    id: 'croup',
    name: 'Croup (Laryngotracheobronchitis)',
    category: 'infections',
    description: 'A common pediatric viral respiratory condition causing subglottic inflammation and narrowing of the larynx and trachea.',
    pathology: [
      'Viral infection (primarily Parainfluenza virus Type 1) of the upper airway',
      'Causes swelling and edema of the subglottic vocal cords and trachea',
      'Narrowing of the airway lumen leads to turbulent airflow during inspiration'
    ],
    symptoms: [
      'Prodromal runny nose, coryza, congestion, and low-grade fever',
      'Classic, loud "barking" cough (resembling a seal)',
      'Inspiratory stridor, hoarse voice, and subcostal retractions',
      'Symptoms typically worsen at night and during agitation'
    ],
    diagnostics: [
      'Anteroposterior Neck X-ray: "Steeple Sign" due to subglottic tracheal narrowing',
      'Westley Scoring System (0-17) based on stridor, retractions, cyanosis, air entry, and level of consciousness'
    ],
    treatment: [
      'Corticosteroid: Single dose of Oral or IM Dexamethasone (reduces laryngeal edema)',
      'Severe distress: Nebulized L-epinephrine or Racemic Epinephrine (induces local vasoconstriction to rapidly shrink mucosa)',
      'Humidified supplemental oxygen, cool mist, and keeping the child calm'
    ],
    highYieldFact: 'The combination of a seal-like barking cough, inspiratory stridor, and a subglottic "steeple sign" on X-ray is diagnostic for croup.'
  },
  {
    id: 'a1at_deficiency',
    name: 'Alpha-1 Antitrypsin (A1AT) Deficiency',
    category: 'obstructive',
    description: 'An autosomal co-dominant genetic disorder leading to a protease-antiprotease imbalance, causing panlobular emphysema in the lungs and cirrhosis in the liver.',
    pathology: [
      'Mutation in the SERPINA1 gene (located on chromosome 14) encoding A1AT',
      'Pi*M is the normal allele; Pi*Z is the most common mutated allele (PiZZ is homozygous disease)',
      'Lungs: A1AT inhibits neutrophil elastase. Absence of A1AT -> elastase breaks down elastin unchecked -> alveoli lose elastic recoil -> panlobular emphysema',
      'Liver: mutated Pi*Z protein misfolds and aggregates inside the endoplasmic reticulum of hepatocytes -> triggers apoptosis, inflammation -> liver cirrhosis and hepatocellular carcinoma'
    ],
    symptoms: [
      'COPD symptoms: early-onset shortness of breath, wheezing, and chronic cough (often in 30s-40s, accelerated by smoking)',
      'Liver symptoms: jaundice, ascites, esophageal varices, portal hypertension, and hepatic encephalopathy'
    ],
    diagnostics: [
      'Low serum Alpha-1 Antitrypsin levels',
      'Liver Biopsy: PAS (Periodic acid-Schiff) stain shows diastase-resistant pink globular inclusions in periportal hepatocytes',
      'Chest CT: Panlobular emphysema showing lower-lobe destruction (as opposed to smoking-induced centriacinar upper-lobe emphysema)',
      'Genetic testing for Pi alleles'
    ],
    treatment: [
      'Intravenous augmentation therapy with purified human A1AT protein (slows progression)',
      'COPD management: inhaled bronchodilators, inhaled corticosteroids, and supplemental oxygen',
      'Lactulose for hepatic encephalopathy; Liver transplant for liver failure, Lung transplant'
    ],
    highYieldFact: 'A1AT deficiency is a dual-organ disease: misfolded proteins kill hepatocytes (cirrhosis), while their absence in the lungs allows elastase to destroy alveoli (emphysema).'
  },
  {
    id: 'asthma',
    name: 'Asthma',
    category: 'obstructive',
    description: 'A chronic inflammatory airway hyperresponsiveness disorder characterized by reversible airflow obstruction and bronchial spasms.',
    pathology: [
      'Type I hypersensitivity reaction driven by helper T cells (Th2) and cytokines (IL-4, IL-5, IL-13)',
      'IL-4 stimulates IgE class switching; IL-5 recruits and activates eosinophils',
      'Inhaled allergens bind to IgE on mast cells -> release histamine and leukotrienes (C4, D4, E4)',
      'Bronchoconstriction (smooth muscle spasm), increased vascular permeability (edema), and mucus plug obstruction',
      'Chronic airway remodeling: subepithelial basement membrane thickening, smooth muscle hypertrophy, goblet cell hyperplasia'
    ],
    symptoms: [
      'Recurrent episodes of wheezing, coughing (worse at night/early morning)',
      'Shortness of breath, tachypnea, and chest tightness',
      'Prolonged expiratory phase with whistling',
      'Severe: "Silent chest" (no wheezing due to critical air-trapping/low air movement, an emergency)'
    ],
    diagnostics: [
      'Spirometry: FEV1/FVC < 70%, showing reversibility (FEV1 increases > 12% following albuterol inhalation)',
      'Sputum Analysis: Curschmann Spirals (coiled mucus plugs) and Charcot-Leyden Crystals (needle-shaped eosinophil breakdown products)',
      'Methacholine challenge test (triggers bronchospasm in hyperresponsive airways)'
    ],
    treatment: [
      'Rescue Inhaler: Short-Acting Beta-2 Agonist (SABA) (e.g., Albuterol) for immediate bronchodilation',
      'Controller: Low-to-high dose Inhaled Corticosteroid (ICS) (e.g., Fluticasone) to suppress inflammation',
      'Combination: Long-Acting Beta-2 Agonist (LABA) (e.g., Salmeterol) paired with ICS',
      'Leukotriene Receptor Antagonist (LTRA) (e.g., Montelukast) especially for aspirin-exacerbated asthma'
    ],
    highYieldFact: 'Asthma diagnosis relies on spirometry proving reversible airway obstruction, while sputum microscopy reveals classic Curschmann spirals and Charcot-Leyden crystals.'
  },
  {
    id: 'bronchiectasis',
    name: 'Bronchiectasis',
    category: 'obstructive',
    description: 'A condition of permanent, abnormal dilation of bronchi and bronchioles caused by chronic necrotizing inflammation and recurrent infections.',
    pathology: [
      'Cycle of airway obstruction and chronic infection damaging bronchial walls',
      'Destruction of elastic fibers and muscular supportive tissue of bronchi',
      'Associated with Cystic Fibrosis (most common in US) and Kartagener syndrome (primary ciliary dyskinesia - dynein arm defect)',
      'Loss of mucociliary clearance leads to stagnant pooling of copious, foul secretions, which are colonized by Pseudomonas aeruginosa'
    ],
    symptoms: [
      'Chronic cough with abundant, foul-smelling, purulent sputum',
      'Hemoptysis (due to bleeding from dilated, tortuous bronchial arteries)',
      'Expiratory wheezing, basilar crackles, and dyspnea',
      'Digital clubbing (clubbed fingernails from chronic hypoxia)'
    ],
    diagnostics: [
      'High-Resolution CT Scan (Gold Standard): Bronchial dilation exceeding adjacent pulmonary artery ("signet ring sign") and lack of bronchial tapering ("tram-track sign")',
      'Spirometry: Obstructive pattern with decreased FEV1 and decreased FEV1/FVC ratio',
      'Sputum Culture: frequently grows Pseudomonas aeruginosa or Aspergillus (aspergilloma colonizing cavities)'
    ],
    treatment: [
      'Airway clearance: Chest Physiotherapy (percussion and postural drainage)',
      'Inhaled Bronchodilators and Inhaled Corticosteroids for airflow obstruction',
      'Antibiotics to treat acute exacerbations and suppress Pseudomonas (nebulized tobramycin)',
      'Surgical resection for localized disease or lung transplantation'
    ],
    highYieldFact: 'Kartagener syndrome presents with the triad of bronchiectasis, situs inversus, and sinusitis, caused by a congenital defect in ciliary dynein arms.'
  },
  {
    id: 'chronic_bronchitis',
    name: 'Chronic Bronchitis',
    category: 'obstructive',
    description: 'A subset of COPD characterized by chronic productive cough due to goblet cell hyperplasia and mucous gland hypertrophy, clinically termed "blue bloaters".',
    pathology: [
      'Chronic inhalation of irritants (primarily cigarette smoke) triggers mucosal inflammation',
      'Hyperplasia and hypertrophy of mucous-secreting glands in the trachea and bronchi',
      'Reid Index: ratio of mucous gland thickness to the total thickness of the bronchial wall. Elevated to > 40% (normal < 40%)',
      'Thick mucus plugs block the small bronchioles, leading to air-trapping, hypoxemia, and hypercapnia'
    ],
    symptoms: [
      'Productive, mucinous cough for at least 3 months over 2 consecutive years',
      'Significant dyspnea and wheezing',
      'Cyanosis ("blue bloaters") due to severe V/Q mismatching and hypoxemia',
      'Signs of right-sided heart failure (peripheral edema, elevated JVP) secondary to cor pulmonale'
    ],
    diagnostics: [
      'Clinical history of smoking and chronic productive cough',
      'Spirometry: Decreased FEV1/FVC ratio (< 70%) that is NOT reversible',
      'Arterial Blood Gas (ABG): Chronic respiratory acidosis with hypoxia (PaO2 < 60) and hypercapnia (PaCO2 > 45, HCO3 > 30)',
      'Chest X-ray: Increased bronchovascular markings and cardiomegaly'
    ],
    treatment: [
      'Smoking cessation (the single most effective intervention to slow decline)',
      'Inhaled Bronchodilators: LAMA (tiotropium) or LABA (salmeterol)',
      'Supplemental oxygen (if PaO2 < 55 mmHg or SaO2 < 88%)',
      'Prophylactic pneumococcal and annual influenza vaccinations'
    ],
    highYieldFact: 'Chronic bronchitis is defined clinically by a persistent cough, pathologically by a Reid Index > 40%, and visually by cyanotic "blue bloater" features.'
  },
  {
    id: 'cystic_fibrosis',
    name: 'Cystic Fibrosis (CF)',
    category: 'obstructive',
    description: 'An autosomal recessive multi-system disorder causing abnormal chloride transport, leading to thick, dehydrated secretions in the lungs, pancreas, and sweat glands.',
    pathology: [
      'Mutations in the CFTR gene on chromosome 7, most commonly deletion of Phe508 (F508del)',
      'CFTR is an ATP-gated chloride channel. Defect -> impaired chloride transport',
      'Lungs & Pancreas: chloride is not secreted -> sodium and water are hyper-reabsorbed from mucus -> thick, dehydrated, sticky secretions block ducts and airways',
      'Sweat Glands: chloride cannot be reabsorbed -> high salt concentration in sweat',
      'Airway plugging -> bronchiectasis, chronic Pseudomonas infections',
      'Pancreatic duct plugging -> enzyme retention, fibrosis, pancreatic insufficiency, steatorrhea, and CF-related diabetes'
    ],
    symptoms: [
      'Recurrent, productive cough with thick green sputum, wheezing, and dyspnea',
      'Foul, greasy stools (steatorrhea) and failure to thrive in infancy',
      'Recurrent sinopulmonary infections (Pseudomonas aeruginosa and S. aureus)',
      'Nasal polyps and digital clubbing',
      'Male infertility due to congenital bilateral absence of vas deferens (CBAVD)'
    ],
    diagnostics: [
      'Newborn screening: elevated immunoreactive trypsinogen (IRT)',
      'Pilocarpine Sweat Chloride Test (Gold Standard): Sweat chloride concentration > 60 mEq/L on two separate occasions',
      'Genetic testing showing CFTR mutation alleles',
      'Chest X-ray/CT: Severe bronchiectasis, upper-lobe hyperinflation, and mucus plugging'
    ],
    treatment: [
      'CFTR Modulators: Elexacaftor/Tezacaftor/Ivacaftor (Trikafta) (corrects protein folding and opening)',
      'Airway clearance: Chest Physiotherapy, inhaled hypertonic saline, and recombinant human DNase (dornase alfa) to thin mucus',
      'Pancreatic enzyme replacement therapy (PERT) with meals, and fat-soluble vitamin supplementation (A, D, E, K)',
      'Inhaled tobramycin to manage chronic Pseudomonas colonization'
    ],
    highYieldFact: 'CFTR dysfunction leads to thick, dehydrated mucus that plugs the lungs (bronchiectasis) and pancreas, while sweat glands present with abnormally high salt.'
  },
  {
    id: 'emphysema',
    name: 'Emphysema',
    category: 'obstructive',
    description: 'An obstructive lung disease characterized by the permanent destruction of alveolar walls and enlargement of air spaces, clinically termed "pink puffers".',
    pathology: [
      'Protease-antiprotease imbalance: excess elastase (from neutrophils) destroys alveolar elastin',
      'Loss of alveolar walls and capillary beds -> decreases surface area for gas exchange',
      'Loss of radial traction/elastic recoil -> bronchioles collapse during expiration, causing severe air-trapping',
      'Centriacinar Emphysema: affects respiratory bronchioles sparing distal alveoli. Strongly linked to cigarette smoking; upper lobes of lungs',
      'Panacinar Emphysema: uniformly affects the entire acinus. Linked to Alpha-1 Antitrypsin deficiency; lower lobes of lungs',
      'Paraseptal Emphysema: affects distal alveoli near the pleura, risk of bullae rupture causing pneumothorax'
    ],
    symptoms: [
      'Severe, progressive dyspnea on exertion with a minimal, dry cough',
      'Classic "pink puffers": thin, hyperventilating, cachectic-appearing (weight loss from high work of breathing)',
      'Barrel chest (due to chronic air-trapping and hyperinflation of the lungs)',
      'Exhaling slowly through pursed lips to increase airway pressure and prevent bronchiole collapse',
      'Tripod positioning (leaning forward when sitting)'
    ],
    diagnostics: [
      'Chest X-ray: Hyperinflated lung fields, flattened diaphragms, increased retrosternal airspace, and narrow vertical heart',
      'PFTs: Decreased FEV1/FVC ratio (< 70%), elevated Total Lung Capacity (TLC) and Residual Volume (RV) from air-trapping, and markedly decreased DLCO (diffusing capacity of CO)',
      'Spirometry shows irreversible obstruction'
    ],
    treatment: [
      'Smoking cessation (stops acceleration of lung damage)',
      'Inhaled Bronchodilators (LAMA and LABA) to maximize airway clearance',
      'Supplemental oxygen and pulmonary rehabilitation',
      'Lung volume reduction surgery or bullectomy to remove non-functional overdistended air spaces'
    ],
    highYieldFact: 'Smoking causes centriacinar emphysema in the upper lobes, whereas A1AT deficiency causes panacinar emphysema in the lower lobes.'
  },
  {
    id: 'mas',
    name: 'Meconium Aspiration Syndrome (MAS)',
    category: 'perinatal',
    description: 'Severe neonatal respiratory distress occurring when a term or post-term infant aspirates meconium-stained amniotic fluid during labor or delivery.',
    pathology: [
      'Fetal distress/hypoxia -> increases vagal stimulation -> hyperperistalsis and anal sphincter relaxation -> release of meconium (fetal stool) into amniotic fluid',
      'Fetal gasping in utero or first breath -> draws meconium into the lungs',
      'Mechanical airway obstruction: ball-valve effect -> air enters but cannot escape -> alveolar hyperinflation, rupture, and pneumothorax',
      'Chemical pneumonitis: bile pigments and enzymes cause severe mucosal inflammation and edema',
      'Surfactant deactivation: meconium proteins displace surfactant, causing diffuse atelectasis and V/Q mismatch',
      'Persistent Pulmonary Hypertension of the Newborn (PPHN) often develops secondary to hypoxia'
    ],
    symptoms: [
      'Green-yellow staining of the amniotic fluid, umbilical cord, and skin at birth',
      'Immediate, severe respiratory distress: tachypnea, grunting, nasal flaring, and deep chest retractions',
      'Barrel-shaped chest due to significant air-trapping',
      'Auscultation: coarse rales and crackles'
    ],
    diagnostics: [
      'Laryngoscopy showing meconium below the vocal cords at birth',
      'Chest X-ray: Patchy, asymmetric coarse infiltrates, hyperinflation, and possible pneumothorax or air leaks',
      'ABG: Severe hypoxemia, hypercapnia, and mixed respiratory-metabolic acidosis'
    ],
    treatment: [
      'Supportive: warm environment, suctioning of airway ONLY if infant is non-vigorous',
      'Exogenous surfactant therapy to reverse deactivation',
      'High-frequency oscillatory ventilation (HFOV) or mechanical ventilation',
      'Inhaled Nitric Oxide (iNO) to treat secondary PPHN by vasodilating pulmonary vessels',
      'ECMO in severe, refractory cases'
    ],
    highYieldFact: 'MAS occurs in term/post-term neonates following fetal distress, presenting with meconium-stained skin and patchy coarse chest X-ray consolidations.'
  },
  {
    id: 'nrds',
    name: 'Neonatal Respiratory Distress Syndrome (NRDS)',
    category: 'perinatal',
    description: 'A disease of premature neonates caused by developmental deficiency of pulmonary surfactant, leading to widespread alveolar collapse.',
    pathology: [
      'Premature birth -> immature Type II pneumocytes fail to synthesize surfactant (primarily dipalmitoylphosphatidylcholine)',
      'Lack of surfactant -> elevated alveolar surface tension -> lung compliance decreases -> alveoli collapse upon expiration (atelectasis)',
      'Intrapulmonary and extrapulmonary right-to-left shunting (via patent ductus arteriosus)',
      'Severe hypoxia, acidosis -> damages alveolar capillaries -> exudation of fibrin -> forms pink hyaline membranes lining alveoli',
      'Risk factors: prematurity, maternal diabetes (insulin inhibits fetal surfactant synthesis), Cesarean delivery'
    ],
    symptoms: [
      'Onset immediately at birth or within the first few hours',
      'Tachypnea (> 60/min), nasal flaring, and expiratory grunting (attempt to self-PEEP)',
      'Severe intercostal and subcostal chest wall retractions',
      'Cyanosis that does not resolve with standard supplemental oxygen'
    ],
    diagnostics: [
      'Chest X-ray: Low lung volumes, bilateral diffuse granular "ground-glass" opacities, and air bronchograms',
      'Prenatal amniocentesis: lecithin-to-sphingomyelin (L/S) ratio < 1.5 indicates immature lungs (ratio > 2.0 is mature)',
      'ABG: Respiratory acidosis, severe hypoxemia'
    ],
    treatment: [
      'Antenatal Prevention: administer Corticosteroids (e.g., Dexamethasone or Betamethasone) to the mother at risk of preterm delivery (accelerates surfactant production)',
      'Postnatal: Exogenous Surfactant administration directly into the trachea via endotracheal tube (INSURE technique: Intubate-SUrfactant-Extubate)',
      'Continuous Positive Airway Pressure (CPAP) to keep alveoli open without mechanical injury'
    ],
    highYieldFact: 'NRDS is caused by surfactant deficiency in premature infants; maternal diabetes increases risk because fetal insulin blocks cortisol-induced surfactant synthesis.'
  },
  {
    id: 'pleural_effusion',
    name: 'Pleural Effusion',
    category: 'pleural',
    description: 'An abnormal accumulation of fluid in the pleural space, classified as transudative or exudative based on physiological properties.',
    pathology: [
      'Fluid dynamics governed by Starling forces across intact or damaged pleura',
      'Transudative Pleural Effusion: driven by pressure imbalances. Elevated hydrostatic pressure (CHF) or decreased oncotic pressure (Liver Cirrhosis, Nephrotic Syndrome). Fluid is protein-poor and clear',
      'Exudative Pleural Effusion: driven by local inflammation or capillary damage. Leaky membranes allow protein and cells to leak into the pleural space. Causes: Pneumonia (parapneumonic effusion), Malignancy, Pulmonary Infarction'
    ],
    symptoms: [
      'Asymptomatic if small',
      'Pleuritic chest pain (sharp, worsens with deep inspiration or coughing)',
      'Dyspnea, orthopnea (difficulty breathing when lying flat)',
      'Dullness to percussion ("stony dullness"), decreased breath sounds, and decreased tactile vocal fremitus over the effusion'
    ],
    diagnostics: [
      'Light\'s Criteria: Exudative if at least one is met: (1) Pleural fluid protein / serum protein ratio > 0.5; (2) Pleural fluid LDH / serum LDH ratio > 0.6; (3) Pleural fluid LDH > 2/3 the upper limit of normal serum LDH',
      'Chest X-ray: Blunting of costophrenic angles on upright film, and fluid tracking along the chest wall on lateral decubitus film',
      'Thoracentesis: needle insertion at the 5th-8th intercostal space midaxillary line to draw and analyze fluid'
    ],
    treatment: [
      'Therapeutic aspiration (Thoracentesis) to relieve severe dyspnea',
      'Insertion of an intercostal chest drain for large or infected effusions',
      'Chemical pleurodesis (using talc or doxycycline) to obliterate the pleural space in recurrent malignant effusions',
      'Treat the underlying cause (e.g., diuretics for CHF, antibiotics for pneumonia)'
    ],
    highYieldFact: 'Light\'s criteria differentiate transudative and exudative effusions: exudates are protein/LDH rich, indicating local pleural inflammation or cancer.'
  },
  {
    id: 'pneumothorax',
    name: 'Pneumothorax',
    category: 'pleural',
    description: 'An abnormal collection of air in the pleural cavity leading to partial or complete collapse of the lung.',
    pathology: [
      'Air enters the pleural space, disrupting the negative intrapleural pressure that keeps the lung expanded',
      'Primary Spontaneous Pneumothorax: rupture of subpleural apical blebs, classic in tall, thin young males who smoke; no underlying lung disease',
      'Secondary Spontaneous Pneumothorax: occurs in patients with pre-existing lung diseases (COPD/emphysema, TB)',
      'Tension Pneumothorax: life-threatening emergency. A damaged tissue flap acts as a one-way valve: air enters the pleural space during inspiration but cannot escape during expiration -> pressure builds up, compressing the lung, mediastinum, and vena cava -> decreases venous return, causing shock'
    ],
    symptoms: [
      'Sudden onset of sharp, unilateral (one-sided) chest pain',
      'Severe dyspnea, tachycardia, and anxiety',
      'Hyperresonance to percussion, and absent/diminished breath sounds on the affected side',
      'Tension: Tracheal deviation AWAY from the affected side, hypotension, distended neck veins, and jugular venous distention'
    ],
    diagnostics: [
      'Chest X-ray: Lucent/dark lung field with absent lung markings and a visible pleural line. Mediastinal shift in tension cases',
      'Lung Ultrasound: Absence of lung sliding, and presence of a classic "lung point" sign'
    ],
    treatment: [
      'Small Spontaneous: Observation and Supplemental Oxygen (accelerates air reabsorption)',
      'Large or Secondary: Chest tube insertion connected to a water-seal drainage system',
      'Tension Pneumothorax: EMERGENCY needle chest decompression (large-bore catheter needle inserted into the 2nd intercostal space, midclavicular line) followed immediately by chest tube'
    ],
    highYieldFact: 'Tension pneumothorax presents with hypotension, tracheal deviation *away* from the affected side, and is treated immediately with needle decompression.'
  },
  {
    id: 'pulmonary_embolism',
    name: 'Pulmonary Embolism (PE)',
    category: 'vascular',
    description: 'An obstruction of a pulmonary artery by a thrombus or embolus, most commonly originating from a lower extremity deep vein thrombosis (DVT).',
    pathology: [
      'Virchow\'s Triad: endothelial injury, stasis of blood flow, hypercoagulability',
      'DVT clot dislodges from deep leg veins (above the knee, e.g., femoral or iliac veins) and embolizes through the right heart to the pulmonary arteries',
      'Airway obstruction/Regional decrease in lung perfusion -> V/Q mismatch -> hypoxemia and tachypnea',
      'Increased pulmonary vascular resistance -> right ventricular strain -> cor pulmonale and cardiogenic shock (saddle embolism)'
    ],
    symptoms: [
      'Sudden onset of severe dyspnea and pleuritic chest pain',
      'Unexplained tachypnea, tachycardia, and dry cough/hemoptysis',
      'Syncope and signs of DVT (unilateral leg pain, swelling, and warmth)',
      'Loud P2 sound (pulmonic valve closure) and low-grade fever'
    ],
    diagnostics: [
      'Wells\' Score to assess probability (Score > 4: PE likely, proceed to imaging)',
      'CT Pulmonary Angiography (CTPA) (Gold Standard): visualizes filling defects in pulmonary arteries',
      'D-Dimer: high negative predictive value (a negative result rules out PE in low-risk patients)',
      'ECG: Sinus tachycardia (most common), Right Bundle Branch Block (RBBB), and the classic but rare S1Q3T3 pattern (deep S in I, Q in III, inverted T in III)',
      'Ventilation-Perfusion (V/Q) scan if CTPA is contraindicated (e.g., renal failure, pregnancy)'
    ],
    treatment: [
      'Immediate Anticoagulation: intravenous Unfractionated Heparin or low-molecular-weight heparin, followed by oral warfarin or Direct Oral Anticoagulants (DOACs)',
      'Thrombolysis (Tissue Plasminogen Activator - tPA) for massive PE causing hemodynamic instability/shock',
      'Surgical Pulmonary Embolectomy in refractory cases',
      'Inferior Vena Cava (IVC) filter if anticoagulation is strictly contraindicated'
    ],
    highYieldFact: 'CTPA is the definitive test for PE, but in hemodynamically unstable patients with right heart strain, bedside echocardiography or thrombolysis is indicated.'
  },
  {
    id: 'pulmonary_hypertension',
    name: 'Pulmonary Hypertension',
    category: 'vascular',
    description: 'An abnormal elevation of mean pulmonary arterial pressure (mPAP) above 25 mmHg (normal ~15 mmHg), causing right ventricular strain and failure.',
    pathology: [
      'Group 1: Pulmonary Arterial Hypertension (PAH) - primary vascular remodeling, endothelial cell dysfunction, increased endothelin-1 and decreased nitric oxide/prostacyclin. BMPR2 gene mutation',
      'Group 2: Secondary to left heart disease (heart failure, mitral valve pathology) - back pressure in pulmonary veins',
      'Group 3: Secondary to lung disease/hypoxia (COPD, IPF, sleep apnea) - hypoxic vasoconstriction',
      'Group 4: Chronic thromboembolic pulmonary hypertension (CTEPH) - unresolved blood clots',
      'Over time, increased arteriolar resistance leads to right ventricular hypertrophy, dilatation, and right-sided heart failure (cor pulmonale)'
    ],
    symptoms: [
      'Progressive dyspnea on exertion, syncope, and profound fatigue',
      'Chest pain and poor effort tolerance',
      'Signs of right heart failure: elevated jugular venous distention (JVD), hepatomegaly, ascites, and lower extremity pitting edema',
      'Loud pulmonic component of the second heart sound (P2)'
    ],
    diagnostics: [
      'Right Heart Catheterization (Gold Standard): demonstrates mean PAP > 25 mmHg at rest',
      'Echocardiogram: shows right ventricular hypertrophy, dilated pulmonary artery, and bulging of the septum',
      'ECG: Right axis deviation, right ventricular strain pattern (T-wave inversion in V1-V4), and P pulmonale (tall peaked P waves)'
    ],
    treatment: [
      'Group 1 (PAH): vasodilators including Endothelin Receptor Antagonists (Bosentan), PDE-5 Inhibitors (Sildenafil), and Prostanoids (Epoprostenol)',
      'Group 2: optimize left ventricular function, cautiously use Diuretics (to reduce preload)',
      'Group 3: oxygen therapy and treating underlying COPD/fibrosis',
      'Group 4: anticoagulants or Pulmonary Thromboendarterectomy (surgical removal of fibrotic clots)'
    ],
    highYieldFact: 'Right heart catheterization is required to definitively diagnose pulmonary hypertension, proving mPAP > 25 mmHg.'
  },
  {
    id: 'mesothelioma',
    name: 'Mesothelioma',
    category: 'tumors',
    description: 'A highly aggressive malignant neoplasm arising from the mesothelial cells lining the pleural cavities, strongly associated with chronic asbestos exposure.',
    pathology: [
      'Inhalation of asbestos fibers (jagged, mineral fibers used in construction and insulation)',
      'Fibers are phagocytosed by macrophages but cannot be cleared -> chronic inflammation, pleural irritation, and ROS release',
      'DNA damage to mesothelial cells -> uncontrolled division and plaque formation',
      'Pleural plaques cover the visceral and parietal pleura, encasing the lung in a thick, dense rind',
      'Long latency period (usually 20-40 years after initial exposure)'
    ],
    symptoms: [
      'Gradual onset of progressive, non-pleuritic chest pain',
      'Severe dyspnea due to recurrent pleural effusions and lung encasement',
      'Significant weight loss, fever, weakness, and cachexia',
      'Cough and blood-tinged sputum'
    ],
    diagnostics: [
      'Chest X-ray/CT: Nodular pleural thickening, pleural effusions, and pleural plaques. Encasement of the lung',
      'Pleural Biopsy (VATS): histopathology reveals tumor cells with a "fried egg" appearance',
      'Immunohistochemistry: Calretinin-positive staining (distinguishes mesothelioma from pulmonary adenocarcinoma)'
    ],
    treatment: [
      'Surgical resection: extrapleural pneumonectomy or pleurectomy/decortication (rarely curative, prognosis is poor)',
      'Combination Chemotherapy (Cisplatin + Pemetrexed) and radiation therapy to manage symptoms',
      'Repeated thoracentesis or chemical pleurodesis to control recurrent effusions'
    ],
    highYieldFact: 'Calretinin-positive immunohistochemistry on pleural biopsy is highly specific for mesothelioma, distinguishing it from adenocarcinoma.'
  },
  {
    id: 'sarcoidosis',
    name: 'Sarcoidosis',
    category: 'restrictive',
    description: 'A multi-system inflammatory disease of unknown etiology characterized by the formation of noncaseating granulomas in multiple organs, primarily the lungs (> 90%).',
    pathology: [
      'Exaggerated immune response to an unknown environmental antigen in genetically predisposed individuals',
      'Accumulation of CD4+ T helper cells, macrophages, and epithelioid cells forming noncaseating granulomas',
      'Macrophages aggregate to form multinucleated giant cells containing asteroid bodies and Schaumann calcifications',
      'Increased production of inflammatory cytokines (TNF-alpha, IFN-gamma) causing tissue remodeling and fibrosis',
      'Pulmonary: bilateral hilar lymphadenopathy and interstitial granulomas along bronchovascular bundles'
    ],
    symptoms: [
      'Dry cough, progressive exertional dyspnea, and vague chest pain',
      'Systemic: fatigue (not relieved by sleep), moderate weight loss, fever, and arthralgia',
      'Skin: Erythema Nodosum (painful red nodules on shins) and Lupus Pernio (violaceous skin plaques on cheeks/nose)',
      'Ocular: Anterior Uveitis (causes photophobia, blurred vision, risk of blindness)'
    ],
    diagnostics: [
      'Chest X-ray: Bilateral hilar lymphadenopathy (Stage I), progressing to interstitial infiltrates (Stage II & III), and pulmonary fibrosis (Stage IV)',
      'Lab Results: Elevated Serum ACE (angiotensin-converting enzyme), hypercalcemia, and hypercalciuria (due to granulomas converting vitamin D to its active form)',
      'Bronchoscopy with Bronchoalveolar Lavage (BAL): CD4/CD8 T cell ratio > 3.5',
      'Biopsy of affected tissue (lymph node or lung): reveals noncaseating granulomas with giant cells'
    ],
    treatment: [
      'Observation: many asymptomatic cases resolve spontaneously over several years',
      'Systemic Corticosteroids (e.g., Prednisone) are the first-line treatment for symptomatic, progressive pulmonary, ocular, cardiac, or neurological disease',
      'Immunosuppressants (Methotrexate, Azathioprine) or anti-TNF agents (Infliximab) for steroid-resistant disease'
    ],
    highYieldFact: 'Bilateral hilar lymphadenopathy, erythema nodosum, high serum ACE, and hypercalcemia point to a diagnosis of sarcoidosis.'
  },
  {
    id: 'epiglottitis',
    name: 'Bacterial Epiglottitis',
    category: 'upper_tract',
    description: 'A rapidly progressive, life-threatening bacterial infection of the epiglottis and supraglottic structures, risking complete airway occlusion.',
    pathology: [
      'Invasion of the epiglottic mucosa by bacterial pathogens',
      'Rapid fluid and inflammatory-cell accumulation causes swelling and edema of the epiglottis',
      'The epiglottis curls posteriorly, acting as a ball-valve that obstructs the laryngeal inlet',
      'Pathogens: Haemophilus influenzae Type b (Hib) is the classic cause (incidence decreased due to vaccine), followed by Streptococcus pneumoniae'
    ],
    symptoms: [
      'Sudden onset of high fever and severe, rapidly worsening sore throat',
      'The classic "3Ds": Dysphagia (difficulty swallowing), Drooling (due to painful swallowing), and Distress (anxiety, labored breathing)',
      'Tripod posture: sitting upright, leaning forward, chin hyperextended to maximize airway diameter',
      'Muffled "hot potato" voice, inspiratory stridor, and severe retractions'
    ],
    diagnostics: [
      'Lateral Neck X-ray: "Thumb Sign" representing the enlarged, swollen epiglottis and ballooning of the hypopharynx',
      'DO NOT examine the pharynx with a tongue depressor or swab as it can trigger laryngospasm and immediate, fatal airway arrest',
      'Direct Laryngoscopy (ONLY performed in the operating room with intubation ready): reveals a cherry-red, swollen epiglottis'
    ],
    treatment: [
      'First Priority: secure the airway via endotracheal intubation in a controlled OR setting (tracheostomy equipment must be at bedside)',
      'Intravenous third-generation Cephalosporins (e.g., Ceftriaxone) covering Hib',
      'Humidified supplemental oxygen, fluids, and keeping the patient completely calm',
      'Prevention: active immunization with the Hib vaccine in infancy'
    ],
    highYieldFact: 'Epiglottitis is a pediatric emergency presenting with drooling, the tripod posture, and the "thumb sign" on lateral neck X-ray.'
  },
  {
    id: 'laryngomalacia',
    name: 'Laryngomalacia',
    category: 'upper_congenital',
    description: 'The most common congenital laryngeal anomaly, characterized by floppy supraglottic cartilage that collapses inward during inspiration, causing stridor.',
    pathology: [
      'Congenital malformation of the larynx with hypotonicity or weakness of the laryngeal muscle tone',
      'Short aryepiglottic folds cause the epiglottis to fold on itself into a characteristic "omega shape" (Ω)',
      'Redundant, enlarged arytenoid cartilages flop into the airway during inspiration, causing turbulent airflow and stridor'
    ],
    symptoms: [
      'High-pitched, musical inspiratory stridor, starting in the first weeks of life',
      'Stridor is highly dynamic: worsens when lying supine, crying, feeding, or during agitation, and improves when prone',
      'Mild cases have normal feeding, while severe cases present with feeding difficulties, coughing, and choking',
      'Gastroesophageal reflux (GERD) is commonly associated'
    ],
    diagnostics: [
      'Flexible Fiberoptic Laryngoscopy (Confirmative): direct visualization of an omega-shaped epiglottis that prolapses into the laryngeal inlet, and floppy arytenoids',
      'History of dynamic stridor starting in early infancy that improves with prone positioning'
    ],
    treatment: [
      'Observation and reassurance: 90% of cases resolve spontaneously by age two as laryngeal muscles and cartilage strengthen',
      'Medical management: aggressive therapy for associated gastroesophageal reflux (H2 blockers or PPIs)',
      'Surgical intervention: Supraglottoplasty (releasing the short aryepiglottic folds) or tracheostomy for severe cases with hypoxia, retractions, or failure to thrive'
    ],
    highYieldFact: 'Laryngomalacia is the most common cause of congenital stridor, characterized by an omega-shaped epiglottis that collapses on inspiration.'
  }
];

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'case_1',
    patientName: 'David Miller',
    age: '55',
    gender: 'Male',
    presentation: 'A 55-year-old male is admitted to the ICU with severe, worsening dyspnea and extreme fatigue. He was treated for severe aspiration pneumonia 3 days ago, which has deteriorated. He is on high-flow oxygen but his breathing remains extremely labored.',
    history: 'History of stroke with dysphagia, leading to aspiration pneumonia. No history of heart failure or kidney disease.',
    vitals: {
      temp: '38.8 °C (101.8 °F)',
      hr: '115 bpm',
      rr: '32 breaths/min',
      bp: '105/70 mmHg',
      spO2: '82% on 100% Non-rebreather mask'
    },
    clues: [
      'Refractory hypoxemia (SpO2 remains at 82% despite maximum high-flow 100% oxygen)',
      'Severe respiratory distress with accessory muscle use',
      'Diffuse bilateral crackles in all lung fields',
      'Chest X-ray shows diffuse, bilateral, coalescent alveolar infiltrates resembling "ground glass" with a normal heart size (noncardiogenic edema)'
    ],
    correctDiseaseId: 'ards',
    correctTreatmentNodeId: 'ARDS_treatment_PEEP',
    explanation: 'The patient presents with classic Acute Respiratory Distress Syndrome (ARDS) secondary to aspiration pneumonia. Key diagnostics are refractory hypoxemia (low SpO2 that fails to correct with 100% oxygen) and bilateral chest X-ray opacities with no cardiovascular cause. The primary treatment is mechanical ventilation with high PEEP (Positive End-Expiratory Pressure) to prevent alveolar collapse and maintain gas exchange.'
  },
  {
    id: 'case_2',
    patientName: 'Sophia Chen',
    age: '28',
    gender: 'Female',
    presentation: 'A 28-year-old female presents to the clinic with severe headache, dizziness, nausea, and vomiting. She arrived yesterday at a mountain resort located at 3,000m (9,800 ft) for a ski trip. She feels extremely fatigued and has difficulty sleeping.',
    history: 'Fit and active, no chronic medical conditions, no previous episodes of high-altitude travel.',
    vitals: {
      temp: '37.0 °C (98.6 °F)',
      hr: '98 bpm',
      rr: '24 breaths/min',
      bp: '115/75 mmHg',
      spO2: '90% on room air'
    },
    clues: [
      'Onset of severe headache, dizziness, and nausea within 12 hours of climbing a high altitude',
      'Hyperventilation (respiratory rate of 24) and mild tachycardia',
      'Arterial Blood Gas shows respiratory alkalosis (high pH, low PaCO2)',
      'Symptoms improve with rest and do not include ataxia or dry cough'
    ],
    correctDiseaseId: 'altitude_sickness',
    correctTreatmentNodeId: 'Altitude_sickness_treatment_Acetazolamide',
    explanation: 'This patient is suffering from Acute Mountain Sickness (Altitude Sickness) due to a rapid ascent above 2.4km. The low inspired oxygen triggers hyperventilation and a resulting respiratory alkalosis. The medication of choice is Acetazolamide, a carbonic anhydrase inhibitor that blocks bicarbonate reabsorption in the kidneys, creating a mild metabolic acidosis which stimulates the brain to hyperventilate and self-correct oxygenation.'
  },
  {
    id: 'case_3',
    patientName: 'Liam O\'Connor',
    age: '2',
    gender: 'Child',
    presentation: 'A 2-year-old boy is brought to the emergency department at 2 AM by his anxious parents. He has a loud, unusual cough that sounds like a seal barking, hoarseness, and noisy breathing when he breathes in. The symptoms began suddenly tonight after a mild cold.',
    history: 'Up to date with all pediatric vaccinations. No history of asthma or foreign body aspiration.',
    vitals: {
      temp: '37.9 °C (100.2 °F)',
      hr: '120 bpm',
      rr: '28 breaths/min',
      bp: '90/60 mmHg',
      spO2: '95% on room air'
    },
    clues: [
      'Inspiratory stridor heard when the child is crying or agitated',
      'Classic, seal-like barking cough and hoarse voice',
      'Westley Croup score evaluates to moderate severity',
      'Anteroposterior neck X-ray demonstrates subglottic narrowing known as the "Steeple Sign"'
    ],
    correctDiseaseId: 'croup',
    correctTreatmentNodeId: 'Croup_treatment_Dexamethasone',
    explanation: 'This pediatric patient has Croup (viral laryngotracheobronchitis), most commonly caused by the Parainfluenza virus. The seal-like barking cough, inspiratory stridor, and the subglottic "Steeple Sign" on neck X-ray are pathognomonic. The cornerstone of management is corticosteroids, specifically oral or intramuscular Dexamethasone, which reduces laryngeal edema. If severe, nebulized epinephrine is added.'
  },
  {
    id: 'case_4',
    patientName: 'Robert Vance',
    age: '42',
    gender: 'Male',
    presentation: 'A 42-year-old male presents with slowly progressive exertional dyspnea, wheezing, and a mild chronic cough. He notes that over the past year, he has also developed mild yellowing of his eyes and a dull ache in his right upper abdomen. He is a life-long non-smoker.',
    history: 'His father died of early-onset lung and liver disease at age 48. No history of occupational dust exposures.',
    vitals: {
      temp: '36.8 °C (98.2 °F)',
      hr: '85 bpm',
      rr: '20 breaths/min',
      bp: '125/80 mmHg',
      spO2: '92% on room air'
    },
    clues: [
      'Early-onset emphysema in a young, non-smoker',
      'Unexplained elevated liver enzymes and mild scleral icterus (jaundice)',
      'Liver biopsy stained with PAS (Periodic acid-Schiff) reveals diastase-resistant pink globular aggregates inside hepatocytes',
      'Chest CT shows panlobular emphysema concentrated in the lower lobes of the lungs'
    ],
    correctDiseaseId: 'a1at_deficiency',
    correctTreatmentNodeId: 'A1AT_treatment_Augmentation',
    explanation: 'The patient presents with Alpha-1 Antitrypsin (A1AT) Deficiency (homozygous PiZZ genotype). The lack of A1AT allows neutrophil elastase to destroy lower lobe alveoli causing panlobular emphysema. Mutated aggregated proteins accumulate inside hepatocytes, causing liver injury, visible as diastase-resistant PAS-positive globules. The specific treatment is intravenous A1AT augmentation therapy.'
  },
  {
    id: 'case_5',
    patientName: 'Emma Watson',
    age: '16',
    gender: 'Female',
    presentation: 'A 16-year-old female is rushed to the clinic during a high school track meet. She is gasping for air, wheezing loudly, and holding her chest. She is unable to complete a full sentence due to breathlessness. Her symptoms began after sprinting 400 meters in cold, dusty conditions.',
    history: 'History of atopic dermatitis (eczema) and seasonal allergic rhinitis. Uses an albuterol inhaler occasionally.',
    vitals: {
      temp: '36.7 °C (98.1 °F)',
      hr: '118 bpm',
      rr: '30 breaths/min',
      bp: '110/70 mmHg',
      spO2: '91% on room air'
    },
    clues: [
      'Gasping, chest tightness, and a high-pitched expiratory wheeze heard bilaterally',
      'History of atopic triad (asthma, eczema, allergic rhinitis)',
      'Sputum microscopy reveals Curschmann spirals (mucus plugs) and needle-shaped Charcot-Leyden crystals',
      'Airway obstruction is highly reversible with a bronchodilator'
    ],
    correctDiseaseId: 'asthma',
    correctTreatmentNodeId: 'Asthma_treatment_Albuterol',
    explanation: 'The patient is experiencing an acute Asthma exacerbation triggered by exercise and cold air. She exhibits the classic atopic triad and reversible airway obstruction. Sputum findings of Curschmann spirals and Charcot-Leyden crystals (from eosinophil granules) support the diagnosis. The immediate treatment is a rescue short-acting beta-2 agonist (SABA) like Albuterol to induce rapid bronchodilation.'
  },
  {
    id: 'case_6',
    patientName: 'Michael Chang',
    age: '24',
    gender: 'Male',
    presentation: 'A 24-year-old tall, thin male presents with sudden, sharp, stabbing left-sided chest pain that began while he was sitting at his computer. The pain worsens with deep breaths and is accompanied by immediate shortness of breath. He is a regular tobacco smoker.',
    history: 'No history of trauma or previous lung infections. No history of cardiovascular conditions.',
    vitals: {
      temp: '37.0 °C (98.6 °F)',
      hr: '110 bpm',
      rr: '26 breaths/min',
      bp: '120/75 mmHg',
      spO2: '93% on room air'
    },
    clues: [
      'Sudden, severe, stabbing unilateral (one-sided) chest pain',
      'Tall, thin body habitus (ectomorphic asthenic type) and smoking history',
      'Physical exam shows left-sided hyperresonance to percussion and absent breath sounds on the left side',
      'Lung ultrasound shows absence of lung sliding, and chest X-ray confirms a dark left hemithorax with a visible pleural line'
    ],
    correctDiseaseId: 'pneumothorax',
    correctTreatmentNodeId: 'Pneumothorax_treatment_ChestTube',
    explanation: 'The patient has a Primary Spontaneous Pneumothorax, caused by the rupture of subpleural apical blebs. This typically occurs in tall, thin young males who smoke, causing a sudden loss of intrapleural negative pressure. Hyperresonance and absent breath sounds on the affected side are key. Since it is large and symptomatic, it is treated with a chest tube connected to a water-seal drainage system.'
  },
  {
    id: 'case_7',
    patientName: 'Amanda Ross',
    age: '68',
    gender: 'Female',
    presentation: 'A 68-year-old female is brought to the emergency room with sudden, severe shortness of breath and sharp, right-sided chest pain. She returned yesterday from a 14-hour trans-pacific flight. Her right calf is also swollen, red, and tender.',
    history: 'History of knee replacement surgery 3 weeks ago. Active smoker.',
    vitals: {
      temp: '37.4 °C (99.3 °F)',
      hr: '122 bpm',
      rr: '32 breaths/min',
      bp: '112/70 mmHg',
      spO2: '86% on room air'
    },
    clues: [
      'Sudden onset of dyspnea and pleuritic chest pain after long-duration immobilization (flight and surgery)',
      'Unilateral right lower extremity edema, tenderness, and warmth (DVT)',
      'ECG shows sinus tachycardia and the classic S1Q3T3 pattern (deep S in I, Q in III, inverted T in III)',
      'CT pulmonary angiography (CTPA) shows a filling defect blocking the right main pulmonary artery'
    ],
    correctDiseaseId: 'pulmonary_embolism',
    correctTreatmentNodeId: 'PE_treatment_Heparin',
    explanation: 'This patient has a Pulmonary Embolism (PE) originating from a deep vein thrombosis (DVT) in her swollen right leg. Her risk factors fit Virchow\'s Triad (immobility, surgical trauma). Key findings are the sudden dyspnea, calf swelling, S1Q3T3 ECG pattern, and a CTPA showing a filling defect. The immediate treatment is anticoagulation with Heparin (low-molecular-weight or unfractionated heparin) to prevent clot expansion.'
  },
  {
    id: 'case_8',
    patientName: 'Timothy Vance',
    age: '4',
    gender: 'Child',
    presentation: 'A 4-year-old boy is brought to the emergency department in severe distress. He has a high fever, is sitting upright leaning forward with his head hyperextended, and is drooling continuously. He refusing to lie down and looks extremely anxious.',
    history: 'Parents refused standard childhood vaccinations. No history of choking or food allergies.',
    vitals: {
      temp: '39.6 °C (103.3 °F)',
      hr: '140 bpm',
      rr: '35 breaths/min',
      bp: '95/65 mmHg',
      spO2: '92% on room air'
    },
    clues: [
      'Abrupt onset of high fever, dyspnea, and continuous drooling (due to severe dysphagia)',
      'Tripod posture (sitting upright, leaning forward, jaw forward to open airway)',
      'Lateral neck X-ray shows an enlarged, swollen epiglottis known as the "Thumb Sign"',
      'Do NOT attempt to examine his throat in the clinic due to the high risk of trigger laryngospasm'
    ],
    correctDiseaseId: 'epiglottitis',
    correctTreatmentNodeId: 'Epiglottitis_treatment_Intubation',
    explanation: 'This patient has Bacterial Epiglottitis, a life-threatening airway emergency classic in unvaccinated children, caused by Haemophilus influenzae Type b (Hib). Symptoms include high fever, drooling, dysphagia, distress (the 3Ds), and the tripod posture. The "thumb sign" on lateral neck X-ray is classic. The absolute first priority is to secure the airway via controlled endotracheal intubation in the OR.'
  }
];
