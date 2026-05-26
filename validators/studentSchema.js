import { z } from 'zod';

export const studentSchema = z.object({
  studentName: z.string().min(3, 'Student name is required'),
  usn: z.string().min(5, 'USN is required'),
  cgpa: z.number().min(0).max(10),
  department: z.string()
});

export function validateStudent(data) {
  return studentSchema.safeParse(data);
}
