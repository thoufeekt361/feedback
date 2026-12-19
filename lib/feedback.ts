
import { promises as fs } from "fs";
import path from "path";

export interface Feedback {
  id: string;
  name: string;
  message: string;
  rating: number;
  category: string;
  createdAt: string;
}

const ROOT_FILE = path.join(
  process.cwd(),
  "data",
  "feedback.json"
);

const APP_FILE = path.join(
  process.cwd(),
  "app",
  "data",
  "feedback.json"
);

async function getDataFile(): Promise<string> {
  for (const file of [ROOT_FILE, APP_FILE]) {
    try {
      await fs.access(file);
      return file;
    } catch {
      // Check the next existing location.
    }
  }

  throw new Error(
    "feedback.json was not found. No file was created."
  );
}

export async function getFeedback(): Promise<Feedback[]> {
  const file = await getDataFile();

  console.log("READING FEEDBACK FROM:", file);

  const content = await fs.readFile(file, "utf-8");
  const data = JSON.parse(content);

  if (!Array.isArray(data)) {
    throw new Error("Invalid feedback database.");
  }

  console.log(
    "AVAILABLE FEEDBACK IDS:",
    data.map((item: Feedback) => item.id)
  );

  return data;
}

export async function saveFeedback(
  feedback: Feedback[]
): Promise<void> {
  const file = await getDataFile();

  await fs.writeFile(
    file,
    JSON.stringify(feedback, null, 2),
    "utf-8"
  );

  console.log("FEEDBACK SAVED TO:", file);
}
