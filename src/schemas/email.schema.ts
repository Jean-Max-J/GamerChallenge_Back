import z from 'zod';
import { isFakeEmail } from 'fakefilter';

const emailSchema = z
  .string()
  .email({ message: 'Email invalide' })
  .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, {
    message: 'Email invalide, caracteres speciaux non autorises',
  })
  .refine((email) => !isFakeEmail(email), { message: 'Email invalide' });

export default emailSchema;
