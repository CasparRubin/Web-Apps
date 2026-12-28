/**
 * File processing utilities for handling PDF and image file operations.
 * Extracted from hooks to improve code organization and reusability.
 */

// External libraries

// Internal utilities
import { logger } from "@/lib/logger";
import { PDF_MAX_PAGES_PER_FILE } from "@/lib/config";

import { yieldToBrowser } from "./batch-processing";
import { safeRevokeObjectURL } from "./blob-url-utils";
import { PROCESSING } from "./constants";
import { ERROR_TEMPLATES } from "./error-formatting";
import { shouldYieldToBrowser } from "./memory-utils";
import { getPdfColor } from "./pdf-colors";
import { createPdfErrorInfo, PdfErrorType } from "./pdf-errors";
import { loadFileWithPreview } from "./pdf-utils";
import { determineFileType } from "./validation-utils";

// Types
import type { PdfFile, ProcessFileResult } from "./types";

/**
 * Generates a collision-resistant file ID.
 *
 * @returns A unique identifier string
 */
function generateFileId(): string {
  return crypto.randomUUID();
}

/**
 * Processes a single file (PDF or image) and creates a PdfFile object.
 * Handles file loading and error handling.
 *
 * Browser yielding:
 * - Yields to browser before processing large files
 * - Yields more frequently on mobile devices
 * - Adapts yielding based on memory pressure
 *
 * @param file - The file to process
 * @param fileIndex - The index of the file (used for color assignment)
 * @param isMobile - Whether the device is mobile (default: false)
 * @returns Object containing the processed PdfFile or an error message
 *
 * @example
 * ```typescript
 * import { logger } from "@/lib/logger"
 * const result = await processFile(file, 0, true)
 * if ('error' in result) {
 *   logger.logUnexpectedError("Processing failed", result.error)
 * } else {
 *   logger.log('File processed:', result.pdfFile.id)
 * }
 * ```
 *
 * @example
 * ```typescript
 * // Process multiple files
 * for (let i = 0; i < files.length; i++) {
 *   const result = await processFile(files[i], i, isMobile)
 *   if ('pdfFile' in result) {
 *     pdfFiles.push(result.pdfFile)
 *   }
 * }
 * ```
 */
export async function processFile(
  file: File,
  fileIndex: number,
  isMobile: boolean = false
): Promise<ProcessFileResult> {
  // Validate inputs
  if (!file || !(file instanceof File)) {
    return { error: "Invalid file provided. Expected a File object." };
  }

  if (!Number.isInteger(fileIndex) || fileIndex < 0) {
    return {
      error: `Invalid file index: ${fileIndex}. Must be a non-negative integer.`,
    };
  }

  const isPdf = determineFileType(file) === "pdf";
  let url: string | null = null;

  try {
    // Yield to browser before processing large files or if memory pressure is high
    const fileSize = file.size;
    const isLargeFile = fileSize > PROCESSING.LARGE_FILE_THRESHOLD;
    const shouldYield =
      isMobile || isLargeFile || shouldYieldToBrowser(fileSize);

    if (shouldYield) {
      const yieldInterval = isMobile
        ? PROCESSING.MOBILE_YIELD_INTERVAL
        : PROCESSING.YIELD_INTERVAL;
      await yieldToBrowser(yieldInterval);
    }

    const {
      pdf,
      url: previewUrl,
      fileType,
      inherentRotations,
    } = await loadFileWithPreview(file, isPdf);
    url = previewUrl;

    if (!url) {
      return {
        error: ERROR_TEMPLATES.ACTION_FAILED(
          "Create preview URL",
          `'${file.name}' could not create a preview URL`
        ),
      };
    }

    const count = pdf.getPageCount();

    if (count === 0) {
      safeRevokeObjectURL(url);
      return { error: `'${file.name}' has no pages.` };
    }

    if (count > PDF_MAX_PAGES_PER_FILE) {
      safeRevokeObjectURL(url);
      return {
        error: `'${file.name}' has ${count} pages. Maximum is ${PDF_MAX_PAGES_PER_FILE} pages per file.`,
      };
    }

    const color = getPdfColor(fileIndex);

    const pdfFile: PdfFile = {
      id: generateFileId(),
      file,
      url,
      pageCount: count,
      color,
      type: fileType,
      // Only include inherentRotations if there are any non-zero rotations
      ...(Object.keys(inherentRotations).length > 0 && { inherentRotations }),
    };

    url = null;

    return { pdfFile };
  } catch (err) {
    safeRevokeObjectURL(url);

    const errorInfo = createPdfErrorInfo(err, `Can't load '${file.name}':`);
    if (
      errorInfo.type === PdfErrorType.CORRUPTED ||
      errorInfo.type === PdfErrorType.INVALID_FORMAT
    ) {
      logger.logUnexpectedError("File validation error", errorInfo);
    }

    return { error: errorInfo.message };
  }
}
