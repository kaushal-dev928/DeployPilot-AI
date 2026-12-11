
import fs from "fs/promises";
import path from "path";
import mammoth from "mammoth";
import { PDFParse } from "pdf-parse";

export const extractDocumentText = async (document) => {
  const { filePath, mimeType, originalName } = document;

  const extension = path.extname(originalName).toLowerCase();

  try {
    let extractedText = "";

    // PDF extraction
    if (extension === ".pdf" && mimeType === "application/pdf") {
      const buffer = await fs.readFile(filePath);

      const parser = new PDFParse({
        data: buffer,
      });

      try {
        const result = await parser.getText();
        extractedText = result.text;
      } finally {
        await parser.destroy();
      }
    }

    // DOCX extraction
    else if (extension === ".docx") {
      const result = await mammoth.extractRawText({
        path: filePath,
      });

      extractedText = result.value;
    }

    // TXT extraction
    else if (extension === ".txt") {
      extractedText = await fs.readFile(filePath, "utf-8");
    }

    else {
      throw new Error("Unsupported document format");
    }

    extractedText = extractedText.trim();

    if (!extractedText) {
      throw new Error("No readable text found in document");
    }

    return {
      success: true,
      text: extractedText,
      characterCount: extractedText.length,
    };

  } catch (error) {
    console.error("Document extraction error:", error.message);
    throw error;
  }
};
