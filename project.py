#!/usr/bin/env python3
"""
PRISM TAPE // Generador de contexto completo del proyecto
Escanea carpetas, subcarpetas, assets y código fuente para exportar un único
archivo PROJECT_CONTEXT.md optimizado como contexto para otros chats de IA.
"""

import argparse
import os
import struct
from datetime import datetime
from pathlib import Path

IGNORE_DIRS = {
    ".git",
    ".vscode",
    ".idea",
    "__pycache__",
    "node_modules",
    "dist",
    "build",
    ".venv",
    "venv",
}

IGNORE_FILES = {
    "project.py",
    "PROJECT_CONTEXT.md",
    "package-lock.json",
    "yarn.lock",
    ".DS_Store",
    "Thumbs.db",
}

BINARY_EXTS = {
    ".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp", ".ico",
    ".mp4", ".webm", ".mov", ".avi",
    ".mp3", ".wav", ".ogg", ".flac",
    ".zip", ".7z", ".rar", ".tar", ".gz",
    ".ttf", ".otf", ".woff", ".woff2",
    ".pdf", ".exe", ".dll", ".bin",
}

LANG_MAP = {
    ".html": "html",
    ".htm": "html",
    ".css": "css",
    ".js": "javascript",
    ".mjs": "javascript",
    ".cjs": "javascript",
    ".ts": "typescript",
    ".tsx": "tsx",
    ".jsx": "jsx",
    ".json": "json",
    ".glsl": "glsl",
    ".vert": "glsl",
    ".frag": "glsl",
    ".wgsl": "wgsl",
    ".ps1": "powershell",
    ".py": "python",
    ".md": "markdown",
    ".svg": "xml",
    ".xml": "xml",
    ".yml": "yaml",
    ".yaml": "yaml",
    ".txt": "text",
}


def format_size(num_bytes):
    if num_bytes < 1024:
        return f"{num_bytes} B"
    if num_bytes < 1024 * 1024:
        return f"{num_bytes / 1024:.1f} KB"
    return f"{num_bytes / (1024 * 1024):.2f} MB"


def get_png_dimensions(path):
    try:
        with path.open("rb") as f:
            header = f.read(24)
        if len(header) >= 24 and header[:8] == b"\x89PNG\r\n\x1a\n":
            w, h = struct.unpack(">II", header[16:24])
            return f"{w}x{h} px"
    except OSError:
        pass
    return "-"


def is_binary_file(path):
    if path.suffix.lower() in BINARY_EXTS:
        return True
    try:
        with path.open("rb") as f:
            chunk = f.read(4096)
        return b"\x00" in chunk
    except OSError:
        return True


def should_skip_file(path, output_name):
    return path.name in IGNORE_FILES or path.name == output_name


def build_tree(root, output_name):
    lines = [f"{root.name}/"]

    def walk(directory, prefix=""):
        try:
            entries = sorted(
                directory.iterdir(),
                key=lambda p: (not p.is_dir(), p.name.lower()),
            )
        except PermissionError:
            return

        visible = []
        for entry in entries:
            if entry.is_dir() and entry.name in IGNORE_DIRS:
                continue
            if entry.is_file() and should_skip_file(entry, output_name):
                continue
            visible.append(entry)

        for idx, entry in enumerate(visible):
            is_last = idx == len(visible) - 1
            connector = "└── " if is_last else "├── "
            if entry.is_dir():
                lines.append(f"{prefix}{connector}{entry.name}/")
                walk(entry, prefix + ("    " if is_last else "│   "))
            else:
                size_str = format_size(entry.stat().st_size)
                lines.append(f"{prefix}{connector}{entry.name} ({size_str})")

    walk(root)
    return lines


def make_fence(content):
    fence = "```"
    while fence in content:
        fence += "`"
    return fence


def scan_project(root, output_path, max_file_kb):
    code_files = []
    binary_files = []
    skipped_large = []

    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = sorted(d for d in dirnames if d not in IGNORE_DIRS)
        for fname in sorted(filenames):
            fpath = Path(dirpath) / fname
            if should_skip_file(fpath, output_path.name):
                continue

            rel = fpath.relative_to(root).as_posix()
            size = fpath.stat().st_size

            if is_binary_file(fpath):
                dims = get_png_dimensions(fpath) if fpath.suffix.lower() == ".png" else "-"
                binary_files.append((rel, size, dims))
                continue

            if size > max_file_kb * 1024:
                skipped_large.append((rel, size))
                continue

            text = fpath.read_text(encoding="utf-8", errors="replace")
            line_count = text.count("\n") + (1 if text and not text.endswith("\n") else 0)
            lang = LANG_MAP.get(fpath.suffix.lower(), "")
            code_files.append({
                "rel": rel,
                "size": size,
                "lines": line_count,
                "lang": lang,
                "content": text,
            })

    total_lines = sum(f["lines"] for f in code_files)
    tree_lines = build_tree(root, output_path.name)

    out = []
    out.append(f"# CONTEXTO DEL PROYECTO: {root.name}")
    out.append("")
    out.append(f"- **Ruta:** `{root}`")
    out.append(f"- **Generado:** {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    out.append(f"- **Archivos de código/texto:** {len(code_files)} ({total_lines:,} líneas totales)")
    out.append(f"- **Assets / binarios:** {len(binary_files)}")
    if skipped_large:
        out.append(f"- **Omitidos por tamaño (> {max_file_kb} KB):** {len(skipped_large)}")
    out.append("")

    out.append("## 1. Estructura de carpetas y archivos")
    out.append("")
    out.append("```text")
    out.extend(tree_lines)
    out.append("```")
    out.append("")

    out.append("## 2. Índice de código fuente")
    out.append("")
    out.append("| Archivo | Líneas | Tamaño |")
    out.append("| :--- | ---: | ---: |")
    for f in code_files:
        out.append(f"| `{f['rel']}` | {f['lines']} | {format_size(f['size'])} |")
    out.append("")

    if binary_files:
        out.append("## 3. Assets y archivos binarios")
        out.append("")
        out.append("| Archivo | Tamaño | Dimensiones |")
        out.append("| :--- | ---: | :---: |")
        for rel, size, dims in binary_files:
            out.append(f"| `{rel}` | {format_size(size)} | {dims} |")
        out.append("")

    if skipped_large:
        out.append("## Archivos de texto omitidos por tamaño")
        out.append("")
        for rel, size in skipped_large:
            out.append(f"- `{rel}` ({format_size(size)})")
        out.append("")

    out.append("## 4. Código completo de los archivos")
    out.append("")
    for f in code_files:
        fence = make_fence(f["content"])
        out.append(f"### `{f['rel']}` ({f['lines']} líneas | {format_size(f['size'])})")
        out.append("")
        out.append(f"{fence}{f['lang']}")
        out.append(f["content"].rstrip("\n"))
        out.append(fence)
        out.append("")

    final_text = "\n".join(out)
    output_path.write_text(final_text, encoding="utf-8", newline="\n")

    approx_tokens = len(final_text) // 4
    print(f"[OK] Contexto generado: {output_path}")
    print(f"     Archivos de codigo : {len(code_files)} ({total_lines:,} lineas)")
    print(f"     Assets / binarios  : {len(binary_files)}")
    print(f"     Tamano final       : {format_size(len(final_text.encode('utf-8')))} (~{approx_tokens:,} tokens aprox.)")


def main():
    parser = argparse.ArgumentParser(description="Escanea el proyecto y genera PROJECT_CONTEXT.md")
    parser.add_argument(
        "path",
        nargs="?",
        default=str(Path(__file__).resolve().parent),
        help="Ruta del proyecto a escanear (por defecto la carpeta donde esta project.py)",
    )
    parser.add_argument(
        "-o", "--output",
        default="PROJECT_CONTEXT.md",
        help="Nombre del archivo de salida (por defecto PROJECT_CONTEXT.md)",
    )
    parser.add_argument(
        "--max-kb",
        type=int,
        default=300,
        help="Tamano maximo por archivo de texto en KB (por defecto 300)",
    )
    args = parser.parse_args()

    root = Path(args.path).resolve()
    if not root.is_dir():
        raise SystemExit(f"[ERROR] No existe la carpeta: {root}")

    output_path = root / args.output
    scan_project(root, output_path, args.max_kb)


if __name__ == "__main__":
    main()