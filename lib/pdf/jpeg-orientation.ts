const EXIF_ORIENTATION_TAG = 0x0112;

/** Reads the EXIF orientation (1 to 8) of a JPEG; 1 when missing or unreadable. */
export function readJpegOrientation(buffer: ArrayBuffer): number {
  const view = new DataView(buffer);
  try {
    if (view.getUint16(0) !== 0xffd8) return 1;

    let offset = 2;
    // Metadata segments all come before the start of scan (0xffda).
    while (
      view.getUint8(offset) === 0xff &&
      view.getUint8(offset + 1) !== 0xda
    ) {
      const isExif =
        view.getUint8(offset + 1) === 0xe1 &&
        view.getUint32(offset + 4) === 0x45786966; // "Exif"
      if (isExif) return readTiffOrientation(view, offset + 10);
      offset += 2 + view.getUint16(offset + 2);
    }
  } catch (error) {
    // Truncated or malformed metadata points outside the file.
    if (!(error instanceof RangeError)) throw error;
  }
  return 1;
}

function readTiffOrientation(view: DataView, start: number): number {
  const littleEndian = view.getUint16(start) === 0x4949; // "II"
  const directory = start + view.getUint32(start + 4, littleEndian);
  const entryCount = view.getUint16(directory, littleEndian);

  for (let index = 0; index < entryCount; index++) {
    const entry = directory + 2 + index * 12;
    if (view.getUint16(entry, littleEndian) === EXIF_ORIENTATION_TAG) {
      const orientation = view.getUint16(entry + 8, littleEndian);
      return orientation >= 1 && orientation <= 8 ? orientation : 1;
    }
  }
  return 1;
}
