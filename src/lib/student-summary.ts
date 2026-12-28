export interface Student {
  id: string;
  name: string;
  gender: string;
  email: string;
}

export interface StudentSummary {
  total: number;
  male: number;
  female: number;
  other: number;
}

export function getStudentSummary(students: Student[]): StudentSummary {
  return students.reduce<StudentSummary>(
    (summary, student) => {
      summary.total += 1;
      const gender = student.gender.trim().toLowerCase();

      if (gender === "male") {
        summary.male += 1;
      } else if (gender === "female") {
        summary.female += 1;
      } else {
        summary.other += 1;
      }

      return summary;
    },
    { total: 0, male: 0, female: 0, other: 0 }
  );
}
