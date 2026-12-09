"""Packs each sample skill folder here into <name>.zip, with the folder at the top of the ZIP."""
import pathlib
import zipfile

HERE = pathlib.Path(__file__).resolve().parent

for folder in sorted(p for p in HERE.iterdir() if p.is_dir() and (p / "SKILL.md").is_file()):
    target = HERE / f"{folder.name}.zip"
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(folder.rglob("*")):
            if f.is_file():
                z.write(f, f.relative_to(HERE).as_posix())
    print(f"{target.name}: {target.stat().st_size} bytes")
