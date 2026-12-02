from pathlib import Path
import base64
import sys


ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"


def image_data_uri(path: Path) -> str:
    mime = {
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".webp": "image/webp",
        ".gif": "image/gif",
    }.get(path.suffix.lower())
    if not mime:
        raise ValueError(f"Unsupported image extension: {path.suffix}")
    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{encoded}"


def main() -> None:
    shell = (SRC / "shell.html").read_text(encoding="utf-8")
    css = (SRC / "style.css").read_text(encoding="utf-8")

    js_files = sorted((SRC / "js").glob("*.js"))
    if not js_files:
        raise SystemExit("No JS modules found in src/js")

    js_parts = []
    for file in js_files:
        js_parts.append(f"/* ==== {file.name} ==== */\n" + file.read_text(encoding="utf-8"))
    js = "\n\n".join(js_parts)

    def find_asset(key):
        candidates = [ROOT / "assets" / f"{key}{ext}" for ext in (".png", ".jpg", ".jpeg", ".webp", ".gif")]
        # Небольшая хитрость: сначала точное имя, потом вариант с дефисом.
        for candidate in candidates:
            if candidate.exists():
                return candidate
        return None

    faces = {}
    for key in ("guts", "griffith"):
        portrait = find_asset(key)
        face = find_asset(f"{key}-face")
        if portrait:
            faces[key] = image_data_uri(portrait)
            faces[f"{key}Face"] = image_data_uri(face) if face else faces[key]
        elif face:
            faces[key] = image_data_uri(face)
            faces[f"{key}Face"] = faces[key]
    faces_js = "{ " + ", ".join(f'{key}: "{value}"' for key, value in faces.items()) + " }"

    html = (
        shell
        .replace("/*__CSS__*/", css)
        .replace("/*__FACES__*/", faces_js)
        .replace("/*__GAME__*/", js)
    )

    output = ROOT / "index.html"
    output.write_text(html, encoding="utf-8")

    size_mb = output.stat().st_size / (1024 * 1024)
    print(f"Built {output} ({size_mb:.2f} MB)")
    if faces:
        print(f"Embedded portraits: {', '.join(sorted(faces))}")
    else:
        print("Embedded portraits: none (procedural portraits will be drawn in game)")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"Build failed: {exc}", file=sys.stderr)
        sys.exit(1)
