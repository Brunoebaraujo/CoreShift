import { addMinutes, differenceInMinutes } from "date-fns";
import type { AdjustmentType,FastingAdjustmentInput,FastingAdjustmentResult } from "./types";

export function calculateFastingAdjustment(input:FastingAdjustmentInput):FastingAdjustmentResult {
  if(input.plannedDurationMinutes<600||input.plannedDurationMinutes>960) throw new RangeError("A duração deve ficar entre 10 e 16 horas.");
  if(!input.timezone) throw new Error("Fuso horário obrigatório.");
  const delayMinutes=Math.max(0,differenceInMinutes(input.actualStartAt,input.plannedStartAt));
  const preserveDurationEndAt=addMinutes(input.actualStartAt,input.plannedDurationMinutes);
  const preserveRoutineDurationMinutes=Math.max(0,differenceInMinutes(input.routineEndAt,input.actualStartAt));
  const preferred:AdjustmentType=input.preference==="PRESERVE_DURATION"?"PRESERVE_DURATION":input.preference==="PRESERVE_ROUTINE"?"PRESERVE_ROUTINE":"PRESERVE_DURATION";
  return {
    delayMinutes,preserveDurationEndAt,preserveRoutineDurationMinutes,
    options:[
      {type:"PRESERVE_DURATION",endAt:preserveDurationEndAt,durationMinutes:input.plannedDurationMinutes,description:"Manter a duração e ajustar o término."},
      {type:"PRESERVE_ROUTINE",endAt:input.routineEndAt,durationMinutes:preserveRoutineDurationMinutes,description:"Manter o horário habitual e registrar a duração real."},
      {type:"RESUME_NEXT_CYCLE",endAt:input.plannedEndAt,durationMinutes:Math.max(0,differenceInMinutes(input.plannedEndAt,input.actualStartAt)),description:"Ajustar este ciclo e retomar a rotina no próximo."},
    ],
    recommendedOption:preferred,
    requiresConfirmation:delayMinutes>0,
  };
}

export function adherencePercentage(actualMinutes:number,plannedMinutes:number){
  if(plannedMinutes<=0) throw new RangeError("Duração planejada deve ser positiva.");
  return Math.round(Math.min(Math.max(actualMinutes,0)/plannedMinutes,1)*100);
}
