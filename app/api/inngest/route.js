import { serve } from "inngest/next";
import { asyncUserCreation, asyncUserDeletion, inngest, syncUserUpdation } from "@/config/inngest";

// Create an API that serves zero functions
export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    asyncUserCreation,
    asyncUserDeletion,
    syncUserUpdation
  ],
});