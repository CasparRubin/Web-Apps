/** Whether rendered PDF pages can be kept as ImageBitmaps in this browser. */
export function canUseWorkerRendering(): boolean {
  return (
    typeof Worker !== "undefined" &&
    typeof OffscreenCanvas !== "undefined" &&
    typeof ImageBitmap !== "undefined" &&
    typeof createImageBitmap !== "undefined" &&
    "transferControlToOffscreen" in HTMLCanvasElement.prototype
  );
}
