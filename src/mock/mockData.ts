import helpCenterData from "./helpCenterData.json";
import type { HelpCenterData } from "@/types";

const data = helpCenterData as HelpCenterData;

export const CATEGORIES = data.categories;
