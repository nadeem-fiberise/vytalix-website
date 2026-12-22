export const CAREER_DEPARTMENTS = [
  "Purchase Department",
  "Store Department",
  "Accounts & Finance Department",
  "Production Department",
  "Embedded Department",
  "PCB Design Department",
  "Software Department",
  "Admin Department",
  "Logistics Department",
  "Marketing Department",
  "Service Engineer",
  "Quality Department",
  "Others",
] as const;

export type CareerDepartment = (typeof CAREER_DEPARTMENTS)[number];

export function isCareerDepartment(value: string): value is CareerDepartment {
  return (CAREER_DEPARTMENTS as readonly string[]).includes(value);
}

export function isNoticeDays(value: string) {
  return /^\d{1,2}$/.test(value);
}

export function isInHandSalary(value: string) {
  return /^\d{1,8}$/.test(value) && Number(value) > 0;
}

export function isPincode(value: string) {
  return /^[1-9]\d{5}$/.test(value);
}
