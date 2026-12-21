export const MAX_PHOTO_BYTES = 1024 * 1024;
const allowed = new Set(["image/jpeg", "image/png", "image/webp"]);
function read(file, method) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Lecture de la photo impossible."));
    reader.onload = () => resolve(reader.result);
    reader[method](file);
  });
}
export async function readProductImage(file) {
  if (!file || !allowed.has(file.type))
    throw new Error(
      "Choisissez une photo JPG, PNG ou WebP. Les fichiers SVG ne sont pas acceptés.",
    );
  if (!file.size || file.size > MAX_PHOTO_BYTES)
    throw new Error("La photo doit peser au maximum 1 Mo.");
  const bytes = new Uint8Array(
    await read(file.slice(0, 16), "readAsArrayBuffer"),
  );
  const png = [137, 80, 78, 71, 13, 10, 26, 10].every(
    (value, index) => bytes[index] === value,
  );
  const jpeg = bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  const webp =
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
  if (!(
    (file.type === "image/png" && png) ||
    (file.type === "image/jpeg" && jpeg) ||
    (file.type === "image/webp" && webp)
  ))
    throw new Error(
      "Le contenu du fichier ne correspond pas à une photo valide.",
    );
  return read(file, "readAsDataURL");
}
