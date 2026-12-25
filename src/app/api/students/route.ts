import { students } from "@/services/students";
export function GET(request: Request) {
  return students(request);
}
export const POST = GET;
