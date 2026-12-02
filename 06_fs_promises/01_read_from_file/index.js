import fs from "fs/promises";
import path from "path";
const __filename = import.meta.filename;
const __dirname = path.dirname(__filename);
const log_full_path = path.join(__dirname, "my_logs.log");

const readFromFile = async () => {
  try {
    const data = await fs.readFile(log_full_path, "utf-8");
    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
};

readFromFile();
