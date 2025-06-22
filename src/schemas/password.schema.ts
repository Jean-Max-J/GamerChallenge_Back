import z from 'zod';

const passwordSchema = z
  .string()
  .min(8, { message: 'Le mot de passe doit contenir au moins 8 caractères' })
  .max(32, { message: 'Le mot de passe doit contenir au maximum 32 caractères' })
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[ !"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])[A-Za-z\d !"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]{8,}$/,
    {
      message:
        'Le mot de passe doit contenir au moins une majuscule, une minuscule, un chiffre et un caractere special',
    },
  );

export default passwordSchema;

//Doit contenir au moins une minuscule
// (?=.*[a-z])
//Doit contenir au moins une majuscule
// (?=.*[A-Z])
//Doit contenir au moins un chiffre
// (?=.*\d)
//Doit contenir au moins un caractere special parmis @$!%*?&
// (?=.*[@$!%*?&])
// Doit contenir au moins 8 caractères parmis A-Za-z\d@$!%*?&
// [A-Za-z\d@$!%*?&]{8,}$
