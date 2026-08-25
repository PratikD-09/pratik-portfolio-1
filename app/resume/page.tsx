import { redirect } from "next/navigation";
import { SITE } from "@/lib/constants";

export default function ResumePage() {
  redirect(SITE.resumePath);
}
