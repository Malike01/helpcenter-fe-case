import { redirect } from "next/navigation";

/**
 * Legacy help-center route redirect.
 * Redirects to the new /yardim-merkezi route.
 */
export default function HelpCenterRedirect() {
  redirect("/yardim-merkezi");
}
