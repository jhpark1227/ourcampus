export const FACILITY_CATEGORIES = [
  { value: "STUDY", label: "스터디" },
  { value: "SEMINAR", label: "세미나" },
  { value: "SPORTS", label: "체육시설" },
  { value: "CULTURE", label: "문화공간" },
  { value: "PRINT_PC", label: "프린터/PC" },
] as const;

export type FacilityCategoryValue = typeof FACILITY_CATEGORIES[number]["value"];

/** URL path → category 매핑 (Study 페이지용) */
export const FACILITY_CATEGORY_PATH_MAP: Record<
  string,
  { value: FacilityCategoryValue; label: string }
> = {
  "/study": { value: "STUDY", label: "스터디" },
  "/semina": { value: "SEMINAR", label: "세미나" },
  "/sportfacilities": { value: "SPORTS", label: "체육시설" },
  "/culturespace": { value: "CULTURE", label: "문화공간" },
  "/printerpc": { value: "PRINT_PC", label: "프린터/PC" },
};
