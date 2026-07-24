export type AdjustmentPreference="ASK_ALWAYS"|"PRESERVE_DURATION"|"PRESERVE_ROUTINE";
export type AdjustmentType="PRESERVE_DURATION"|"PRESERVE_ROUTINE"|"RESUME_NEXT_CYCLE"|"RESTART_FROM_INTERRUPTION"|"MANUAL_CORRECTION";
export type CycleStatus="scheduled"|"eating_window"|"fasting"|"completed"|"completed_adjusted"|"ended_early"|"interrupted"|"missed"|"rest_day"|"cancelled";
export type AdjustmentOption={type:AdjustmentType;endAt:Date;durationMinutes:number;description:string};
export type FastingAdjustmentInput={plannedDurationMinutes:number;plannedStartAt:Date;actualStartAt:Date;plannedEndAt:Date;routineEndAt:Date;timezone:string;preference:AdjustmentPreference};
export type FastingAdjustmentResult={delayMinutes:number;preserveDurationEndAt:Date;preserveRoutineDurationMinutes:number;options:AdjustmentOption[];recommendedOption:AdjustmentType;requiresConfirmation:boolean};
