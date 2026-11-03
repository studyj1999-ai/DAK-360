export type PostalCalculatorCode = "RD" | "TD" | "MIS" | "SCSS" | "NSC" | "KVP" | "PPF" | "SSY" | "SB" | "MSSC";

export interface PostalCalculatorInput {
  code: PostalCalculatorCode;
  interestRate: number;
  compounding: string;
  principal: number;
  monthlyDeposit: number;
  months: number;
}

export interface PostalCalculationResult {
  maturityValue: number;
  interestEarned: number;
  periodicPayout: number;
  totalInvestment: number;
}

export function formatTenure(months: number): string {
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (years === 0) return `${months} ${months === 1 ? "month" : "months"}`;
  if (remainingMonths === 0) return `${years} ${years === 1 ? "year" : "years"}`;
  return `${years} ${years === 1 ? "year" : "years"} ${remainingMonths} ${remainingMonths === 1 ? "month" : "months"}`;
}

export function getTenureOptions(code: PostalCalculatorCode): number[] | null {
  return code === "TD" ? [12, 24, 36, 60] : null;
}

export function calculateAgeFromDob(dateOfBirth: string, today = new Date()): number | null {
  const [year, month, day] = dateOfBirth.split("-").map(Number);
  const dob = new Date(year, month - 1, day);

  if (
    !dateOfBirth ||
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day) ||
    dob.getFullYear() !== year ||
    dob.getMonth() !== month - 1 ||
    dob.getDate() !== day ||
    dob > today
  ) {
    return null;
  }

  let age = today.getFullYear() - year;
  const birthdayHasPassed =
    today.getMonth() > month - 1 ||
    (today.getMonth() === month - 1 && today.getDate() >= day);

  if (!birthdayHasPassed) age -= 1;
  return age;
}

export function findPremiumAgeBand(age: number | null, ageBands: string[]): string | null {
  if (age === null) return null;

  return ageBands.find((ageBand) => {
    const [minimumAge, maximumAge] = ageBand.split("-").map(Number);
    return age >= minimumAge && age <= maximumAge;
  }) ?? null;
}

export function isRpliEntryAgeEligible(age: number | null): boolean | null {
  if (age === null) return null;
  return age >= 19 && age <= 55;
}

export function calculatePostalProjection({
  code,
  interestRate,
  compounding,
  principal,
  monthlyDeposit,
  months,
}: PostalCalculatorInput): PostalCalculationResult | null {
  if ((code === "RD" && monthlyDeposit <= 0) || (code !== "RD" && principal <= 0)) return null;

  const rate = interestRate / 100;
  let maturityValue = 0;
  let interestEarned = 0;
  let periodicPayout = 0;
  let totalInvestment = principal;

  if (code === "RD") {
    const quarterlyRate = rate / 4;
    totalInvestment = monthlyDeposit * months;
    maturityValue = Array.from({ length: months }, (_, index) => {
      const monthsInvested = months - index;
      return monthlyDeposit * Math.pow(1 + quarterlyRate, monthsInvested / 3);
    }).reduce((sum, contribution) => sum + contribution, 0);
    interestEarned = maturityValue - totalInvestment;
  } else if (code === "SB") {
    interestEarned = principal * rate * (months / 12);
    maturityValue = principal + interestEarned;
  } else if (code === "MIS") {
    periodicPayout = (principal * rate) / 12;
    interestEarned = periodicPayout * months;
    maturityValue = principal;
  } else if (code === "SCSS") {
    periodicPayout = (principal * rate) / 4;
    interestEarned = periodicPayout * (months / 3);
    maturityValue = principal;
  } else if (code === "KVP") {
    maturityValue = principal * Math.pow(2, months / 115);
    interestEarned = maturityValue - principal;
  } else if (code === "PPF") {
    const years = Math.floor(months / 12);
    totalInvestment = principal * years;
    maturityValue = 0;
    for (let year = 0; year < years; year += 1) {
      maturityValue = (maturityValue + principal) * (1 + rate);
    }
    interestEarned = maturityValue - totalInvestment;
  } else if (code === "SSY") {
    const depositYears = Math.min(15, months / 12);
    const totalYears = months / 12;
    totalInvestment = principal * depositYears;
    let balance = 0;
    for (let year = 0; year < depositYears; year += 1) {
      balance = (balance + principal) * (1 + rate);
    }
    for (let year = depositYears; year < totalYears; year += 1) {
      balance *= 1 + rate;
    }
    maturityValue = balance;
    interestEarned = maturityValue - totalInvestment;
  } else {
    const frequency = compounding === "half-yearly" ? 2 : compounding === "quarterly" ? 4 : 1;
    maturityValue = principal * Math.pow(1 + rate / frequency, frequency * (months / 12));
    interestEarned = maturityValue - principal;
  }

  return {
    maturityValue: Math.round(maturityValue),
    interestEarned: Math.round(interestEarned),
    periodicPayout: Math.round(periodicPayout),
    totalInvestment: Math.round(totalInvestment),
  };
}
