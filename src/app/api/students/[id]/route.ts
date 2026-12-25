import { students } from "@/services/students";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  return students(request, (await params).id);
}
export const DELETE = GET,
  PUT = GET,
  PATCH = GET;
