import { z } from "zod";
import { requiredText } from "./required-text.js";
import { SESSION_LIMITS } from "./sessions.js";

export const saveJobDescriptionInputSchema = z.object({
  description: requiredText
    .max(SESSION_LIMITS.jobDescriptionMaxLength)
    .describe("The job description as the user pasted it, word for word"),
});

export type SaveJobDescriptionInput = z.infer<
  typeof saveJobDescriptionInputSchema
>;
