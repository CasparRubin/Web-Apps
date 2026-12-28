import { describe, expect, it } from "vitest";

import { readJpegOrientation } from "./jpeg-orientation";

/** Minimal JPEG header: an APP0 segment, then EXIF with one orientation entry. */
function jpegWithOrientation(orientation: number, littleEndian: boolean) {
  const view = new DataView(new ArrayBuffer(46));
  view.setUint16(0, 0xffd8);
  view.setUint32(2, 0xffe00004); // APP0 with two empty payload bytes
  view.setUint32(8, 0xffe10022); // APP1
  view.setUint32(12, 0x45786966); // "Exif"
  view.setUint16(18, littleEndian ? 0x4949 : 0x4d4d);
  view.setUint16(20, 42, littleEndian);
  view.setUint32(22, 8, littleEndian);
  view.setUint16(26, 1, littleEndian);
  view.setUint16(28, 0x0112, littleEndian);
  view.setUint16(30, 3, littleEndian);
  view.setUint32(32, 1, littleEndian);
  view.setUint16(36, orientation, littleEndian);
  view.setUint16(44, 0xffda);
  return view.buffer;
}

describe("readJpegOrientation", () => {
  it.each([true, false])("reads the tag (little endian: %s)", (endian) => {
    expect(readJpegOrientation(jpegWithOrientation(6, endian))).toBe(6);
  });

  it("falls back to 1 for other, truncated or invalid data", () => {
    const jpeg = jpegWithOrientation(6, true);
    expect(readJpegOrientation(new ArrayBuffer(0))).toBe(1);
    expect(readJpegOrientation(new ArrayBuffer(32))).toBe(1);
    expect(readJpegOrientation(jpeg.slice(0, 30))).toBe(1);
    expect(readJpegOrientation(jpegWithOrientation(9, true))).toBe(1);
  });
});
