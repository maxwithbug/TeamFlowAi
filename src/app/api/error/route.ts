import { createApiErrorResponse } from "@/lib/errors/api";

export async function GET() {
  try {
    throw new Error("Example API error");
  } catch (error) {
    return createApiErrorResponse(error, { status: 500, message: "Unable to process request" });
  }
}
