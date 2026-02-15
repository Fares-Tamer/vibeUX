import * as zod from "zod" 

export const schema = zod.object({
  name: zod.string().nonempty("Name is Required").min(3, "Name must be at least 3 characters").max(20, "Name must be at most 20 characters"),
  email: zod.string().nonempty('Email is Required').regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Email is Invalid"),
  password: zod.string().nonempty('Password is Required').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/, "It must contain: a capital letter, a lowercase letter, a number, a special symbol, and at least 8 characters"),
  rePassword: zod.string().nonempty('RePassword is Required'),
  
}).refine((data) => data.password === data.rePassword, { path: ['rePassword'], message: 'Password and RePassword do not match' }) 