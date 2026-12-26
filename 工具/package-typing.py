from pathlib import Path
import hashlib
import sys
import zipfile

source = (Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).parent.parent).resolve(strict=True)
archive = (Path(sys.argv[2]) if len(sys.argv) > 2 else source / '发布包' / '指尖练习室.zip').resolve()
runtime_names = ('index.html', 'style.css', 'engine.js', 'app.js', '启动练习.cmd', '使用说明.txt')
files = [source / name for name in runtime_names]
for path in files:
    if not path.is_file():
        raise FileNotFoundError(path)
archive.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(archive, 'w', compression=zipfile.ZIP_DEFLATED) as z:
    for path in files:
        z.write(path, Path(source.name) / path.relative_to(source))
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    for path in files:
        name = (Path(source.name) / path.relative_to(source)).as_posix()
        assert hashlib.sha256(z.read(name)).digest() == hashlib.sha256(path.read_bytes()).digest()
print(f'Archive verified: {len(files)} files, {archive.stat().st_size} bytes')
