export interface Disease {
  id: string;
  name: string;
  category: string;
  description: string;
  pathology: string[];
  symptoms: string[];
  diagnostics: string[];
  treatment: string[];
  mnemonic?: {
    phrase: string;
    description: string;
  };
  highYieldFact: string;
}

export interface Category {
  id: string;
  name: string;
  color: string; // Tailwind color class for nodes (e.g., 'blue', 'emerald', 'amber', etc.)
  iconName: string; // Lucide icon mapping
  description: string;
}

export interface Node {
  id: string;
  label: string;
  type: 'category' | 'disease' | 'symptom' | 'cause' | 'diagnostic' | 'treatment';
  category?: string;
  diseaseId?: string;
  x: number;
  y: number;
  color?: string;
  isLocked?: boolean;
}

export interface Link {
  source: string;
  target: string;
  isCorrect?: boolean;
}

export interface ClinicalCase {
  id: string;
  patientName: string;
  age: string;
  gender: 'Male' | 'Female' | 'Neonate' | 'Infant' | 'Child' | 'Adult' | 'Elderly';
  presentation: string; // Clinical presentation text
  history: string;      // Medical history clues
  vitals: {
    temp?: string;
    hr?: string;
    rr?: string;
    bp?: string;
    spO2?: string;
  };
  clues: string[];      // Individual symptoms / physical findings
  correctDiseaseId: string;
  correctTreatmentNodeId: string; // ID of correct treatment node
  explanation: string;
}
