import { describe,expect,it } from "vitest";
import { adherencePercentage,calculateFastingAdjustment } from "./adjustment";
import { assertTransition,canTransition } from "./state-machine";
const d=(iso:string)=>new Date(iso);
describe("motor adaptativo",()=>{
  it("calcula atraso e oferece preservar duração ou rotina",()=>{
    const result=calculateFastingAdjustment({plannedDurationMinutes:840,plannedStartAt:d("2026-07-20T23:00:00Z"),actualStartAt:d("2026-07-21T00:00:00Z"),plannedEndAt:d("2026-07-21T13:00:00Z"),routineEndAt:d("2026-07-21T13:00:00Z"),timezone:"America/Sao_Paulo",preference:"ASK_ALWAYS"});
    expect(result.delayMinutes).toBe(60); expect(result.preserveDurationEndAt).toEqual(d("2026-07-21T14:00:00Z")); expect(result.preserveRoutineDurationMinutes).toBe(780); expect(result.requiresConfirmation).toBe(true);
  });
  it("nunca pontua acima de 100%",()=>expect(adherencePercentage(900,840)).toBe(100));
  it("calcula término antecipado",()=>expect(adherencePercentage(795,840)).toBe(95));
  it("valida limites do protocolo",()=>expect(()=>calculateFastingAdjustment({plannedDurationMinutes:1000,plannedStartAt:d("2026-01-01"),actualStartAt:d("2026-01-01"),plannedEndAt:d("2026-01-02"),routineEndAt:d("2026-01-02"),timezone:"UTC",preference:"ASK_ALWAYS"})).toThrow());
});
describe("máquina de estados",()=>{it("permite concluir jejum",()=>expect(canTransition("fasting","completed")).toBe(true));it("bloqueia ciclo concluído voltando a jejum",()=>expect(()=>assertTransition("completed","fasting")).toThrow("Transição inválida"));});
