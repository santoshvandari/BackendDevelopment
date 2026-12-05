// Zod Validation

import * as z from "zod";

const users = z.object({
    name: z.string()
});


export default users