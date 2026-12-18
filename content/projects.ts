import type { ResearchProject } from "./types";

export const mastersThesis: ResearchProject = {
  id: "thesis",
  title: "Bounds for the Quantum State Fidelity after Entanglement Swapping",
  description:
    "Entanglement swapping connects two quantum systems that have never interacted directly. My MSc thesis studied how closely the resulting state can match the intended quantum state.",
  status: "Master's thesis",
  period: "2025",
  institution: "Pulchowk Campus, Tribhuvan University",
};

export const processorProject: ResearchProject = {
  id: "processor",
  title: "16-bit Microprocessor Design",
  description:
    "I designed and implemented a custom 16-bit microprocessor in VHDL on FPGA. The bachelor's capstone project received the Best Project Award at the 2018 National FPGA Competition, organised by Logitronix Nepal.",
  status: "Bachelor's capstone · Award-winning project",
  period: "October 2017 – December 2018",
  institution: "Nepal Engineering College, Pokhara University",
};

export const spaceSchoolProject: ResearchProject = {
  id: "space-school",
  title: "Winter Space School – Pico Satellite Design",
  description:
    "I attended Winter Space School in Russia as system design lead for a pico satellite project. I designed subsystems for a payload carried by a stratospheric balloon.",
  status: "System design lead · Winter Space School",
  period: "January 2020",
  institution: "Skolkovo Institute of Science and Technology, Russia",
};

export const researchProjects = [
  mastersThesis,
  processorProject,
  spaceSchoolProject,
];
