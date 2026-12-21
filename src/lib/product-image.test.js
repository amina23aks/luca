import { it, expect } from "vitest";
import { readProductImage, MAX_PHOTO_BYTES } from "./product-image";
it("rejects executable image formats, oversized files and mislabeled file content", async () => {
  await expect(
    readProductImage(
      new File(["<svg/>"], "image.svg", { type: "image/svg+xml" }),
    ),
  ).rejects.toThrow(/SVG/);
  await expect(
    readProductImage(
      new File([new Uint8Array(MAX_PHOTO_BYTES + 1)], "big.png", {
        type: "image/png",
      }),
    ),
  ).rejects.toThrow(/1 Mo/);
  await expect(
    readProductImage(
      new File(["not an image"], "photo.png", { type: "image/png" }),
    ),
  ).rejects.toThrow(/contenu/);
});
it("reads a small PNG photo as a local data URL without uploading it", async () => {
  const bytes = Uint8Array.from(
    atob(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jGNsAAAAASUVORK5CYII=",
    ),
    (c) => c.charCodeAt(0),
  );
  const result = await readProductImage(
    new File([bytes], "photo.png", { type: "image/png" }),
  );
  expect(result).toMatch(/^data:image\/png;base64,/);
});

it("recognizes a raster image without MIME metadata and still rejects an unknown payload", async () => {
  const bytes = Uint8Array.from(
    atob(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jGNsAAAAASUVORK5CYII=",
    ),
    (c) => c.charCodeAt(0),
  );
  await expect(
    readProductImage(new File([bytes], "photo-without-extension")),
  ).resolves.toMatch(/^data:image\/png;base64,/);
  await expect(
    readProductImage(new File(["<svg/>"], "opaque-file")),
  ).rejects.toThrow(/contenu/);
});
