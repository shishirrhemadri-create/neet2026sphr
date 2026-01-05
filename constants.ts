import { Subject } from './types';

// Estimated NEET 2026 Date: First Sunday of May 2026
export const NEET_DATE = new Date('2026-05-03T09:00:00');

export const SYLLABUS: Subject[] = [
  {
    id: 'physics',
    title: 'Physics',
    chapters: [
      {
        id: 'phy-1',
        title: 'Unit 1: Physics and Measurement',
        weightage: 4,
        subtopics: [
          { id: 'phy-1-1', title: 'Units and Measurements, SI Units' },
          { id: 'phy-1-2', title: 'Errors in measurement' },
          { id: 'phy-1-3', title: 'Dimensions and applications' }
        ]
      },
      {
        id: 'phy-2',
        title: 'Unit 2: Kinematics',
        weightage: 3,
        subtopics: [
          { id: 'phy-2-1', title: 'Motion in a straight line' },
          { id: 'phy-2-2', title: 'Scalars and Vectors' },
          { id: 'phy-2-3', title: 'Motion in a plane (Projectile & Circular)' }
        ]
      },
      {
        id: 'phy-3',
        title: 'Unit 3: Laws of Motion',
        weightage: 3,
        subtopics: [
          { id: 'phy-3-1', title: 'Newtons Laws & Inertia' },
          { id: 'phy-3-2', title: 'Friction' },
          { id: 'phy-3-3', title: 'Dynamics of uniform circular motion' }
        ]
      },
      {
        id: 'phy-4',
        title: 'Unit 4: Work, Energy, and Power',
        weightage: 4,
        subtopics: [
          { id: 'phy-4-1', title: 'Work, Kinetic & Potential Energy' },
          { id: 'phy-4-2', title: 'Collisions in one and two dimensions' }
        ]
      },
      {
        id: 'phy-5',
        title: 'Unit 5: Rotational Motion',
        weightage: 5,
        subtopics: [
          { id: 'phy-5-1', title: 'Centre of Mass' },
          { id: 'phy-5-2', title: 'Torque & Angular Momentum' },
          { id: 'phy-5-3', title: 'Moment of Inertia' },
          { id: 'phy-5-4', title: 'Rolling Motion' }
        ]
      },
      {
        id: 'phy-6',
        title: 'Unit 6: Gravitation',
        weightage: 2,
        subtopics: [
          { id: 'phy-6-1', title: 'Universal Law & Acceleration due to gravity' },
          { id: 'phy-6-2', title: 'Keplers Laws' },
          { id: 'phy-6-3', title: 'Satellites & Escape Velocity' }
        ]
      },
      {
        id: 'phy-7',
        title: 'Unit 7: Properties of Solids and Liquids',
        weightage: 3,
        subtopics: [
          { id: 'phy-7-1', title: 'Elasticity (Hookes Law)' },
          { id: 'phy-7-2', title: 'Fluid Mechanics (Pascals Law, Bernoulli)' },
          { id: 'phy-7-3', title: 'Viscosity & Surface Tension' },
          { id: 'phy-7-4', title: 'Thermal Properties & Calorimetry' },
          { id: 'phy-7-5', title: 'Heat Transfer' }
        ]
      },
      {
        id: 'phy-8',
        title: 'Unit 8: Thermodynamics',
        weightage: 9,
        subtopics: [
          { id: 'phy-8-1', title: 'Laws of Thermodynamics' },
          { id: 'phy-8-2', title: 'Processes (Isothermal, Adiabatic)' }
        ]
      },
      {
        id: 'phy-9',
        title: 'Unit 9: Kinetic Theory of Gases',
        weightage: 3,
        subtopics: [
          { id: 'phy-9-1', title: 'Ideal Gas Equation & Assumptions' },
          { id: 'phy-9-2', title: 'Degrees of Freedom & Specific Heats' }
        ]
      },
      {
        id: 'phy-10',
        title: 'Unit 10: Oscillations and Waves',
        weightage: 3,
        subtopics: [
          { id: 'phy-10-1', title: 'SHM & Simple Pendulum' },
          { id: 'phy-10-2', title: 'Wave Motion & Superposition' },
          { id: 'phy-10-3', title: 'Standing Waves & Beats' }
        ]
      },
      {
        id: 'phy-11',
        title: 'Unit 11: Electrostatics',
        weightage: 9,
        subtopics: [
          { id: 'phy-11-1', title: 'Electric Charges & Coulombs Law' },
          { id: 'phy-11-2', title: 'Electric Field & Flux (Gauss Law)' },
          { id: 'phy-11-3', title: 'Electric Potential & Capacitance' }
        ]
      },
      {
        id: 'phy-12',
        title: 'Unit 12: Current Electricity',
        weightage: 8,
        subtopics: [
          { id: 'phy-12-1', title: 'Electric Current & Ohms Law' },
          { id: 'phy-12-2', title: 'Resistance & Combinations' },
          { id: 'phy-12-3', title: 'Kirchhoffs Laws & Instruments' }
        ]
      },
      {
        id: 'phy-13',
        title: 'Unit 13: Magnetic Effects of Current',
        weightage: 5,
        subtopics: [
          { id: 'phy-13-1', title: 'Biot-Savart & Amperes Law' },
          { id: 'phy-13-2', title: 'Force on moving charge & conductor' },
          { id: 'phy-13-3', title: 'Magnetism & Matter' }
        ]
      },
      {
        id: 'phy-14',
        title: 'Unit 14: EMI and AC',
        weightage: 8,
        subtopics: [
          { id: 'phy-14-1', title: 'Electromagnetic Induction (Faradays Law)' },
          { id: 'phy-14-2', title: 'Alternating Currents (LCR Circuits)' }
        ]
      },
      {
        id: 'phy-15',
        title: 'Unit 15: Electromagnetic Waves',
        weightage: 5,
        subtopics: [
          { id: 'phy-15-1', title: 'EM Waves Characteristics & Spectrum' }
        ]
      },
      {
        id: 'phy-16',
        title: 'Unit 16: Optics',
        weightage: 10,
        subtopics: [
          { id: 'phy-16-1', title: 'Ray Optics (Mirrors, Lenses, Prisms)' },
          { id: 'phy-16-2', title: 'Optical Instruments' },
          { id: 'phy-16-3', title: 'Wave Optics (Interference, Diffraction, Polarization)' }
        ]
      },
      {
        id: 'phy-17',
        title: 'Unit 17: Dual Nature of Matter',
        weightage: 6,
        subtopics: [
          { id: 'phy-17-1', title: 'Photoelectric Effect' },
          { id: 'phy-17-2', title: 'Matter Waves' }
        ]
      },
      {
        id: 'phy-18',
        title: 'Unit 18: Atoms and Nuclei',
        weightage: 3,
        subtopics: [
          { id: 'phy-18-1', title: 'Bohr Model & Hydrogen Spectrum' },
          { id: 'phy-18-2', title: 'Nucleus Composition & Radioactivity' }
        ]
      },
      {
        id: 'phy-19',
        title: 'Unit 19: Electronic Devices',
        weightage: 9,
        subtopics: [
          { id: 'phy-19-1', title: 'Semiconductors & Diodes' },
          { id: 'phy-19-2', title: 'Logic Gates' }
        ]
      },
      {
        id: 'phy-20',
        title: 'Unit 20: Experimental Skills',
        weightage: 2,
        subtopics: [
          { id: 'phy-20-1', title: 'Vernier Calipers & Screw Gauge' },
          { id: 'phy-20-2', title: 'Simple Pendulum & Others' }
        ]
      }
    ]
  },
  {
    id: 'chemistry',
    title: 'Chemistry',
    chapters: [
      {
        id: 'chem-1',
        title: 'Unit 1: Some Basic Concepts',
        weightage: 2,
        subtopics: [
          { id: 'chem-1-1', title: 'Mole Concept & Stoichiometry' }
        ]
      },
      {
        id: 'chem-2',
        title: 'Unit 2: Atomic Structure',
        weightage: 3,
        subtopics: [
          { id: 'chem-2-1', title: 'Bohr Model & Quantum Mechanical Model' },
          { id: 'chem-2-2', title: 'Electronic Configuration' }
        ]
      },
      {
        id: 'chem-3',
        title: 'Unit 3: Chemical Bonding',
        weightage: 9,
        subtopics: [
          { id: 'chem-3-1', title: 'Ionic & Covalent Bonding' },
          { id: 'chem-3-2', title: 'VSEPR & Hybridization' },
          { id: 'chem-3-3', title: 'MOT & Hydrogen Bonding' }
        ]
      },
      {
        id: 'chem-4',
        title: 'Unit 4: Chemical Thermodynamics',
        weightage: 8,
        subtopics: [
          { id: 'chem-4-1', title: 'First Law & Enthalpy' },
          { id: 'chem-4-2', title: 'Second Law & Spontaneity' }
        ]
      },
      {
        id: 'chem-5',
        title: 'Unit 5: Solutions',
        weightage: 5,
        subtopics: [
          { id: 'chem-5-1', title: 'Concentration Terms' },
          { id: 'chem-5-2', title: 'Raoults Law & Colligative Properties' }
        ]
      },
      {
        id: 'chem-6',
        title: 'Unit 6: Equilibrium',
        weightage: 6,
        subtopics: [
          { id: 'chem-6-1', title: 'Chemical Equilibrium (Kp, Kc)' },
          { id: 'chem-6-2', title: 'Ionic Equilibrium (pH, Buffers)' }
        ]
      },
      {
        id: 'chem-7',
        title: 'Unit 7: Redox & Electrochemistry',
        weightage: 4,
        subtopics: [
          { id: 'chem-7-1', title: 'Redox Reactions' },
          { id: 'chem-7-2', title: 'Conductance & Kohlrauschs Law' },
          { id: 'chem-7-3', title: 'Cells & Nernst Equation' }
        ]
      },
      {
        id: 'chem-8',
        title: 'Unit 8: Chemical Kinetics',
        weightage: 3,
        subtopics: [
          { id: 'chem-8-1', title: 'Rate of Reaction & Rate Law' },
          { id: 'chem-8-2', title: 'Arrhenius Equation' }
        ]
      },
      {
        id: 'chem-9',
        title: 'Unit 9: Classification of Elements',
        weightage: 3,
        subtopics: [
          { id: 'chem-9-1', title: 'Periodic Trends' }
        ]
      },
      {
        id: 'chem-10',
        title: 'Unit 10: p-Block Elements',
        weightage: 6,
        subtopics: [
          { id: 'chem-10-1', title: 'Group 13 to 18 Trends & Properties' }
        ]
      },
      {
        id: 'chem-11',
        title: 'Unit 11: d- and f- Block Elements',
        weightage: 4,
        subtopics: [
          { id: 'chem-11-1', title: 'Transition Elements (d-block)' },
          { id: 'chem-11-2', title: 'Lanthanoids & Actinoids (f-block)' }
        ]
      },
      {
        id: 'chem-12',
        title: 'Unit 12: Co-ordination Compounds',
        weightage: 4,
        subtopics: [
          { id: 'chem-12-1', title: 'Nomenclature & Isomerism' },
          { id: 'chem-12-2', title: 'Bonding (VBT, CFT)' }
        ]
      },
      {
        id: 'chem-13',
        title: 'Unit 13: Purification & Characterisation',
        weightage: 2,
        subtopics: [
          { id: 'chem-13-1', title: 'Purification Techniques' },
          { id: 'chem-13-2', title: 'Qualitative & Quantitative Analysis' }
        ]
      },
      {
        id: 'chem-14',
        title: 'Unit 14: Basic Principles of Organic Chem',
        weightage: 6,
        subtopics: [
          { id: 'chem-14-1', title: 'Nomenclature & Isomerism' },
          { id: 'chem-14-2', title: 'Electronic Effects (Inductive, Resonance)' },
          { id: 'chem-14-3', title: 'Reaction Mechanisms' }
        ]
      },
      {
        id: 'chem-15',
        title: 'Unit 15: Hydrocarbons',
        weightage: 6,
        subtopics: [
          { id: 'chem-15-1', title: 'Alkanes, Alkenes, Alkynes' },
          { id: 'chem-15-2', title: 'Aromatic Hydrocarbons' }
        ]
      },
      {
        id: 'chem-16',
        title: 'Unit 16: Haloalkanes & Haloarenes',
        weightage: 2,
        subtopics: [
          { id: 'chem-16-1', title: 'Preparation & Properties' },
          { id: 'chem-16-2', title: 'Substitution Mechanisms' }
        ]
      },
      {
        id: 'chem-17',
        title: 'Unit 17: Oxygen Containing Compounds',
        weightage: 4,
        subtopics: [
          { id: 'chem-17-1', title: 'Alcohols, Phenols, Ethers' },
          { id: 'chem-17-2', title: 'Aldehydes & Ketones' },
          { id: 'chem-17-3', title: 'Carboxylic Acids' }
        ]
      },
      {
        id: 'chem-18',
        title: 'Unit 18: Nitrogen Containing Compounds',
        weightage: 2,
        subtopics: [
          { id: 'chem-18-1', title: 'Amines & Diazonium Salts' }
        ]
      },
      {
        id: 'chem-19',
        title: 'Unit 19: Biomolecules',
        weightage: 3,
        subtopics: [
          { id: 'chem-19-1', title: 'Carbohydrates & Proteins' },
          { id: 'chem-19-2', title: 'Vitamins & Nucleic Acids' }
        ]
      },
      {
        id: 'chem-20',
        title: 'Unit 20: Practical Chemistry',
        weightage: 2,
        subtopics: [
          { id: 'chem-20-1', title: 'Detection of Elements & Functional Groups' },
          { id: 'chem-20-2', title: 'Titrimetric & Salt Analysis' }
        ]
      }
    ]
  },
  {
    id: 'biology',
    title: 'Biology',
    chapters: [
      {
        id: 'bio-1',
        title: 'Unit 1: Diversity in Living World',
        weightage: 14,
        subtopics: [
          { id: 'bio-1-1', title: 'The Living World & Taxonomy' },
          { id: 'bio-1-2', title: 'Biological Classification' },
          { id: 'bio-1-3', title: 'Plant Kingdom' },
          { id: 'bio-1-4', title: 'Animal Kingdom' }
        ]
      },
      {
        id: 'bio-2',
        title: 'Unit 2: Structural Organisation',
        weightage: 5,
        subtopics: [
          { id: 'bio-2-1', title: 'Morphology & Anatomy of Plants' },
          { id: 'bio-2-2', title: 'Animal Tissues & Frog' }
        ]
      },
      {
        id: 'bio-3',
        title: 'Unit 3: Cell Structure and Function',
        weightage: 9,
        subtopics: [
          { id: 'bio-3-1', title: 'Cell Theory & Organelles' },
          { id: 'bio-3-2', title: 'Biomolecules' },
          { id: 'bio-3-3', title: 'Cell Cycle & Division' }
        ]
      },
      {
        id: 'bio-4',
        title: 'Unit 4: Plant Physiology',
        weightage: 6,
        subtopics: [
          { id: 'bio-4-1', title: 'Photosynthesis' },
          { id: 'bio-4-2', title: 'Respiration in Plants' },
          { id: 'bio-4-3', title: 'Plant Growth & Development' }
        ]
      },
      {
        id: 'bio-5',
        title: 'Unit 5: Human Physiology',
        weightage: 20,
        subtopics: [
          { id: 'bio-5-1', title: 'Breathing & Exchange of Gases' },
          { id: 'bio-5-2', title: 'Body Fluids & Circulation' },
          { id: 'bio-5-3', title: 'Excretory Products' },
          { id: 'bio-5-4', title: 'Locomotion & Movement' },
          { id: 'bio-5-5', title: 'Neural Control & Coordination' },
          { id: 'bio-5-6', title: 'Chemical Coordination' }
        ]
      },
      {
        id: 'bio-6',
        title: 'Unit 6: Reproduction',
        weightage: 9,
        subtopics: [
          { id: 'bio-6-1', title: 'Sexual Reproduction in Flowering Plants' },
          { id: 'bio-6-2', title: 'Human Reproduction' },
          { id: 'bio-6-3', title: 'Reproductive Health' }
        ]
      },
      {
        id: 'bio-7',
        title: 'Unit 7: Genetics and Evolution',
        weightage: 18,
        subtopics: [
          { id: 'bio-7-1', title: 'Principles of Inheritance & Variation' },
          { id: 'bio-7-2', title: 'Molecular Basis of Inheritance' },
          { id: 'bio-7-3', title: 'Evolution' }
        ]
      },
      {
        id: 'bio-8',
        title: 'Unit 8: Biology and Human Welfare',
        weightage: 9,
        subtopics: [
          { id: 'bio-8-1', title: 'Human Health & Disease' },
          { id: 'bio-8-2', title: 'Microbes in Human Welfare' }
        ]
      },
      {
        id: 'bio-9',
        title: 'Unit 9: Biotechnology',
        weightage: 4,
        subtopics: [
          { id: 'bio-9-1', title: 'Principles & Processes' },
          { id: 'bio-9-2', title: 'Applications' }
        ]
      },
      {
        id: 'bio-10',
        title: 'Unit 10: Ecology and Environment',
        weightage: 6,
        subtopics: [
          { id: 'bio-10-1', title: 'Organisms & Populations' },
          { id: 'bio-10-2', title: 'Ecosystem' },
          { id: 'bio-10-3', title: 'Biodiversity & Conservation' }
        ]
      }
    ]
  }
];

export const REVISION_LEVELS = ['R1', 'R2', 'R3', 'R4', 'R5'];