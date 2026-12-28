import axios from '../helpers/http';
import type { Student } from '../student-summary';

export const fetchStudents = async (): Promise<Student[]> => {
  const response = await axios.get('/students');
  return response.data;
};
