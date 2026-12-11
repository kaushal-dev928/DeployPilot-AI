
import prisma from "../config/database.js";
import { extractDocumentText } from "../services/document-extraction.service.js";

export const extractDocumentTextController = async (req, res) => {
  try {
    const { documentId } = req.params;

    if (!documentId) {
      return res.status(400).json({
        success: false,
        message: "Document ID is required",
      });
    }

    // Find document belonging to the logged-in organization
    const document = await prisma.requirementDocument.findFirst({
      where: {
        id: documentId,
        requirement: {
          organizationId: req.organizationId,
        },
      },
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found in your organization",
      });
    }

    // Extract document text
    const extraction = await extractDocumentText(document);

    // Save extracted text in PostgreSQL
    const updatedDocument = await prisma.requirementDocument.update({
      where: {
        id: document.id,
      },
      data: {
        extractedText: extraction.text,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Document text extracted successfully",
      data: {
        documentId: updatedDocument.id,
        originalName: updatedDocument.originalName,
        characterCount: extraction.characterCount,
        extractedText: updatedDocument.extractedText,
      },
    });

  } catch (error) {
    console.error("Document extraction controller error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to extract document text",
    });
  }
};
