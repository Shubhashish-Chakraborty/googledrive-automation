import express from "express";
import cors from "cors";
import { google } from "googleapis";
import XLSX from "xlsx";
import fs from "fs";

const app = express();
app.use(cors());

const auth = new google.auth.GoogleAuth({
  keyFile: "credentials.json",
  scopes: ["https://www.googleapis.com/auth/drive.readonly"],
});

const drive = google.drive({ version: "v3", auth });

// Replace with your Google Drive file ID
const EXCEL_FILE_ID = "1dE9-2ParZoEkkn4qZ0UaJwL-JSUzFjAV";

// Route: GET /students
app.get("/students", async (req, res) => {
  try {
    // 1. Download excel file from drive
    const response = await drive.files.get(
      { fileId: EXCEL_FILE_ID, alt: "media" },
      { responseType: "stream" }
    );

    // 2. Write file temporarily
    const filePath = "./students.xlsx";
    const dest = fs.createWriteStream(filePath);

    response.data.pipe(dest);

    dest.on("finish", () => {
      // 3. Read excel → JSON
      const workbook = XLSX.readFile(filePath);
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(sheet);

      res.json(data);
    });
  } catch (error) {
    res.status(500).json({ error: "Error fetching data" });
  }
});

app.listen(3001, () => {
  console.log("Server running at http://localhost:3001");
});
