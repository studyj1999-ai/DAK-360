export function ageOnDate(dobValue: string, asOf = new Date()) {
  if (!dobValue) return null;
  const dob = new Date(`${dobValue}T00:00:00`);
  if (Number.isNaN(dob.getTime()) || dob > asOf) return null;
  let age = asOf.getFullYear() - dob.getFullYear();
  const birthdayReached = asOf.getMonth() > dob.getMonth() || (asOf.getMonth() === dob.getMonth() && asOf.getDate() >= dob.getDate());
  if (!birthdayReached) age -= 1;
  return age;
}

export function scssAgeScreen(age: number) {
  if (age >= 60) return "passed" as const;
  if (age >= 55) return "retirement-conditional" as const;
  if (age >= 50) return "defence-conditional" as const;
  return "not-met" as const;
}

export function sukanyaAgeScreen(age: number) {
  return age < 10 ? "guardian-conditional" as const : "not-met" as const;
}
