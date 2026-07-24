import type { CycleStatus } from "./types";
const transitions:Record<CycleStatus,readonly CycleStatus[]>={
  scheduled:["eating_window","fasting","missed","rest_day","cancelled"],
  eating_window:["fasting","cancelled"],
  fasting:["completed","completed_adjusted","ended_early","interrupted"],
  completed:[],completed_adjusted:[],ended_early:["eating_window"],interrupted:["eating_window","fasting"],missed:["scheduled"],rest_day:["scheduled"],cancelled:["scheduled"],
};
export function canTransition(from:CycleStatus,to:CycleStatus){return transitions[from].includes(to)}
export function assertTransition(from:CycleStatus,to:CycleStatus){if(!canTransition(from,to))throw new Error(`Transição inválida: ${from} → ${to}`)}
