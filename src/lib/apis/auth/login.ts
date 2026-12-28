import axios from '../../helpers/http';
import type { LoginSchema } from "../../schema";
import type { z } from "zod";

export const fetchLogin = async (formData: z.infer<typeof LoginSchema>) => {
  const response = await axios.post('/login', formData);
  return response.data;
};