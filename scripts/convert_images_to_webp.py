"""Convert every image in a folder to WebP, then delete all non-WebP files.

Usage:
    python convert_images_to_webp.py [folder]
"""
import os
import sys
from PIL import Image

IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".gif", ".bmp", ".tiff", ".tif",
              ".webp", ".avif", ".ico"}

def convert_one(src_path, folder):
    name, ext = os.path.splitext(os.path.basename(src_path))
    ext = ext.lower()
    if ext == ".webp":
        return None
    if ext not in IMAGE_EXTS:
        return None
    out_path = os.path.join(folder, name + ".webp")
    i = 1
    base = name
    while os.path.exists(out_path):
        out_path = os.path.join(folder, "{}_{}.webp".format(base, i))
        i += 1
    with Image.open(src_path) as im:
        if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
            im = im.convert("RGBA")
        else:
            im = im.convert("RGB")
        im.save(out_path, "WEBP", quality=90, method=6)
    return os.path.basename(out_path)

def main():
    folder = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.getcwd(), "images")
    folder = os.path.abspath(folder)
    if not os.path.isdir(folder):
        print("ERROR: folder not found:", folder)
        sys.exit(1)

    print("Working folder:", folder)
    print()

    converted = 0
    failed = 0
    files = sorted(f for f in os.listdir(folder)
                   if os.path.isfile(os.path.join(folder, f)))
    for f in files:
        src = os.path.join(folder, f)
        try:
            out_name = convert_one(src, folder)
            if out_name:
                converted += 1
                print("Converted:", f, "->", out_name)
        except Exception as e:
            failed += 1
            print("FAILED:", f, "-", e)

    print()
    print("Converted {} file(s). {} failed.".format(converted, failed))

    deleted = 0
    for f in os.listdir(folder):
        path = os.path.join(folder, f)
        if os.path.isfile(path) and not f.lower().endswith(".webp"):
            try:
                os.remove(path)
                deleted += 1
                print("Deleted:", f)
            except Exception as e:
                print("Could not delete:", f, "-", e)

    print()
    print("Deleted {} non-WebP file(s).".format(deleted))
    print("Done. Only .webp images remain in:", folder)

if __name__ == "__main__":
    main()