import * as zod from 'zod'

export const schema = zod.object({
    email:zod.string().nonempty('Email is Required').regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Email is Invalid") ,
    password:zod.string().nonempty("Password is a Required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/, "It must contain: a capital letter, a lowercase letter, a number, a special symbol, and at least 8 characters")
})