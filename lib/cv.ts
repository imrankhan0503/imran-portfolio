import fs from "fs";
import path from "path";

export function getCvInfo() {
  try {
    const bytes = fs.statSync(path.join(process.cwd(), "public", "Imran_Khan_CV.pdf")).size;
    return { size: `${Math.round(bytes / 1024)} KB` };
  } catch {
    return { size: "PDF" };
  }
}
