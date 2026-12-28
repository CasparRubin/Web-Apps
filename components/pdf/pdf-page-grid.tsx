"use client";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import * as React from "react";

import { usePageDragDrop } from "@/hooks/pdf/use-page-drag-drop";
import { createPageActions } from "@/lib/pdf/page-actions";
import { addOklchAlpha } from "@/lib/pdf/pdf-colors";
import {
  createPageMap,
  createFileMap,
  createFileUrlMap,
} from "@/lib/pdf/pdf-lookup-utils";
import { computeEffectiveRotation } from "@/lib/pdf/pdf-rotation-math";

import { PdfActionButtons } from "./pdf-action-buttons";
import { PageErrorBoundary } from "./pdf-page-error-boundary";
import { PdfPageThumbnail } from "./pdf-page-thumbnail";

import type { PdfFile, UnifiedPage } from "@/lib/pdf/types";

/** Props for the page grid: files, order, actions, and layout. */
interface PdfPageGridProps {
  readonly pdfFiles: ReadonlyArray<PdfFile>;
  readonly unifiedPages: ReadonlyArray<UnifiedPage>;
  readonly pageOrder: ReadonlyArray<number>;
  readonly deletedPages: ReadonlySet<number>;
  readonly pageRotations: Readonly<Record<number, number>>;
  readonly onReorder: (newOrder: number[]) => void;
  readonly onToggleDelete: (unifiedPageNumber: number) => void;
  readonly onRotate: (unifiedPageNumber: number, angle: number) => void;
  readonly onResetRotation: (unifiedPageNumber: number) => void;
  readonly onExtract: (unifiedPageNumber: number) => void;
  readonly isProcessing: boolean;
  readonly columns?: number;
}

/** Renders the list of page thumbnails with drag-drop reorder, actions, and accessibility. */
export function PdfPageGrid({
  pdfFiles,
  unifiedPages,
  pageOrder,
  deletedPages,
  pageRotations,
  onReorder,
  onToggleDelete,
  onRotate,
  onResetRotation,
  onExtract,
  isProcessing,
  columns,
}: PdfPageGridProps): React.JSX.Element | null {
  // Track error boundary retry keys for each page
  const [errorRetryKeys, setErrorRetryKeys] = React.useState<
    ReadonlyMap<number, number>
  >(new Map());

  // Use drag-and-drop hook for cleaner code organization
  const dragDrop = usePageDragDrop({
    pageOrder,
    onReorder,
    announcementId: "page-reorder-announcement",
  });

  // Shared swap logic for moving pages up/down
  const swapPages = React.useCallback(
    (index: number, direction: "up" | "down"): void => {
      const targetIndex = direction === "up" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= pageOrder.length) return;

      const newOrder = [...pageOrder];
      // Bounds already validated above, safe to assert non-null
      [newOrder[index], newOrder[targetIndex]] = [
        newOrder[targetIndex]!,
        newOrder[index]!,
      ];
      onReorder(newOrder);
    },
    [pageOrder, onReorder]
  );

  const handleMoveUp = React.useCallback(
    (index: number): void => {
      swapPages(index, "up");
    },
    [swapPages]
  );

  const handleMoveDown = React.useCallback(
    (index: number): void => {
      swapPages(index, "down");
    },
    [swapPages]
  );

  // Create memoized maps for O(1) lookups instead of O(n) Array.find()
  const pageInfoMap = React.useMemo(
    () => createPageMap(unifiedPages),
    [unifiedPages]
  );
  const fileInfoMap = React.useMemo(() => createFileMap(pdfFiles), [pdfFiles]);
  const fileUrlMap = React.useMemo(
    () => createFileUrlMap(pdfFiles),
    [pdfFiles]
  );

  // Memoize final page number calculations to avoid recalculating on every render
  const finalPageNumberMap = React.useMemo(() => {
    const map = new Map<number, number | null>();
    let finalPageNum = 0;
    pageOrder.forEach((unifiedPageNumber) => {
      if (!deletedPages.has(unifiedPageNumber)) {
        finalPageNum++;
        map.set(unifiedPageNumber, finalPageNum);
      } else {
        map.set(unifiedPageNumber, null);
      }
    });
    return map;
  }, [pageOrder, deletedPages]);

  // Memoize lookup functions to avoid recreating them on every render
  // These are stable as long as the maps don't change (which is controlled by dependencies)
  const getPageInfo = React.useCallback(
    (unifiedPageNumber: number) => {
      return pageInfoMap.get(unifiedPageNumber);
    },
    [pageInfoMap]
  );

  const getFileUrl = React.useCallback(
    (fileId: string) => {
      return fileUrlMap.get(fileId);
    },
    [fileUrlMap]
  );

  const getFileInfo = React.useCallback(
    (fileId: string) => {
      return fileInfoMap.get(fileId);
    },
    [fileInfoMap]
  );

  const getFinalPageNumber = React.useCallback(
    (unifiedPageNumber: number): number | null => {
      return finalPageNumberMap.get(unifiedPageNumber) ?? null;
    },
    [finalPageNumberMap]
  );

  // Memoize grid style and className to avoid recalculating
  const gridStyle = React.useMemo(() => {
    return columns
      ? {
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          marginTop: 0,
          paddingTop: 0,
        }
      : { marginTop: 0, paddingTop: 0 };
  }, [columns]);

  const gridClassName = "grid gap-6";

  // Virtual scrolling optimization is handled by intersection observer in PdfPageThumbnail

  if (pageOrder.length === 0) {
    return null;
  }

  return (
    <>
      {/* Live region for drag-and-drop and reordering feedback */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
        id="page-reorder-announcement"
      />
      <div
        className={gridClassName}
        style={gridStyle}
        role="list"
        aria-label="PDF pages grid"
      >
        {pageOrder.map((unifiedPageNumber, index) => {
          // All items are rendered; PdfPageThumbnail uses an intersection observer
          // to unmount off-screen thumbnails for memory management
          const page = getPageInfo(unifiedPageNumber);
          if (!page) return null;

          const fileUrl = getFileUrl(page.fileId);
          if (!fileUrl) return null;

          const fileInfo = getFileInfo(page.fileId);
          if (!fileInfo) return null;
          const isDeleted = deletedPages.has(unifiedPageNumber);
          // Combine inherent metadata rotation with user adjustments for thumbnail display.
          const inherentRotation =
            fileInfo.inherentRotations?.[page.originalPageNumber] ?? 0;
          const userRotation = pageRotations[unifiedPageNumber] ?? 0;
          const effectiveRotation = computeEffectiveRotation(
            inherentRotation,
            userRotation
          );
          // User has rotated if they've applied any rotation different from 0
          const hasUserRotation = userRotation !== 0;
          const finalPageNumber = getFinalPageNumber(unifiedPageNumber);

          // Create actions using utility function
          const actions = createPageActions({
            index,
            unifiedPageNumber,
            totalPages: pageOrder.length,
            isDeleted,
            hasRotation: hasUserRotation,
            isProcessing,
            onMoveUp: handleMoveUp,
            onMoveDown: handleMoveDown,
            onMoveLeft: handleMoveUp,
            onMoveRight: handleMoveDown,
            onToggleDelete,
            onRotate,
            onResetRotation,
            onExtract,
          });

          const containerStyle = fileInfo?.color
            ? {
                backgroundColor: addOklchAlpha(fileInfo.color, 0.15),
              }
            : undefined;

          const pageDescriptionId = `page-${unifiedPageNumber}-description`;
          const pageLabel = `Page ${unifiedPageNumber}${fileInfo.file.name ? ` from ${fileInfo.file.name}` : ""}${isDeleted ? " (deleted)" : ""}${effectiveRotation !== 0 ? ` (orientation ${effectiveRotation}°)` : ""}. Use arrow keys to move page up, down, left, or right. Press Tab to access action buttons.`;

          return (
            <article
              key={page.id}
              draggable
              role="listitem"
              tabIndex={0}
              aria-label={pageLabel}
              aria-describedby={pageDescriptionId}
              onDragStart={(e) => dragDrop.handleDragStart(index, e)}
              onDragOver={(e) => dragDrop.handleDragOver(e, index)}
              onDragLeave={dragDrop.handleDragLeave}
              onDrop={(e) => dragDrop.handleDrop(e, index)}
              onDragEnd={dragDrop.handleDragEnd}
              onKeyDown={(e: React.KeyboardEvent<HTMLElement>) => {
                if (e.target !== e.currentTarget) return;

                // Helper function to announce page reordering to screen readers
                const announceReorder = (
                  direction: string,
                  newPosition: number
                ): void => {
                  const announcement = document.getElementById(
                    "page-reorder-announcement"
                  );
                  if (announcement) {
                    announcement.textContent = `Page ${unifiedPageNumber} moved ${direction} to position ${newPosition} of ${pageOrder.length}`;
                  }
                };

                // Arrow key navigation for reordering
                if (e.key === "ArrowUp" && index > 0) {
                  e.preventDefault();
                  handleMoveUp(index);
                  announceReorder("up", index);
                } else if (
                  e.key === "ArrowDown" &&
                  index < pageOrder.length - 1
                ) {
                  e.preventDefault();
                  handleMoveDown(index);
                  announceReorder("down", index + 2);
                } else if (e.key === "ArrowLeft" && index > 0) {
                  e.preventDefault();
                  handleMoveUp(index);
                  announceReorder("left", index);
                } else if (
                  e.key === "ArrowRight" &&
                  index < pageOrder.length - 1
                ) {
                  e.preventDefault();
                  handleMoveDown(index);
                  announceReorder("right", index + 2);
                }
              }}
              className={cn(
                "group border-border relative flex gap-4 border p-4 transition-all [contain-intrinsic-size:auto_280px] [content-visibility:auto]",
                "focus:ring-primary focus:ring-2 focus:ring-offset-2 focus:outline-none",
                dragDrop.draggedIndex === index && "opacity-50",
                dragDrop.dragOverIndex === index &&
                  "ring-primary ring-2 ring-offset-2",
                isDeleted && "opacity-50"
              )}
              style={containerStyle}
            >
              <div className="min-w-0 flex-1">
                <PageErrorBoundary
                  retryKey={errorRetryKeys.get(unifiedPageNumber) ?? 0}
                  onError={() => {
                    setErrorRetryKeys((previous) => {
                      const next = new Map(previous);
                      next.set(
                        unifiedPageNumber,
                        (previous.get(unifiedPageNumber) ?? 0) + 1
                      );
                      return next;
                    });
                  }}
                >
                  <PdfPageThumbnail
                    fileUrl={fileUrl}
                    fileData={
                      fileInfo.type === "pdf" ? fileInfo.file : undefined
                    }
                    pageNumber={page.originalPageNumber}
                    rotation={effectiveRotation}
                    pdfColor={fileInfo.color}
                    pdfFileName={fileInfo.file.name}
                    finalPageNumber={finalPageNumber}
                    fileType={fileInfo.type}
                    totalPages={pageOrder.length}
                  />
                </PageErrorBoundary>
                <div id={pageDescriptionId} className="sr-only">
                  {`Page ${page.originalPageNumber} of ${fileInfo.file.name}. ${isDeleted ? "Marked for deletion. " : ""}${effectiveRotation !== 0 ? `Displayed at ${effectiveRotation} degrees. ` : ""}${finalPageNumber !== null ? `Will be page ${finalPageNumber} in final PDF.` : ""}`}
                </div>
                <div
                  className="mt-2 flex flex-wrap justify-center gap-1"
                  aria-hidden="true"
                >
                  {isDeleted && (
                    <Badge variant="destructive" className="text-xs">
                      Deleted
                    </Badge>
                  )}
                  {hasUserRotation && (
                    <Badge variant="default" className="text-xs">
                      {userRotation}°
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex-shrink-0">
                <PdfActionButtons actions={actions} showGrip={true} />
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
