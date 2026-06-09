from pathlib import Path

lines = Path("index.html").read_text(encoding="utf-8").splitlines()
start = 1542
end = 2065
for i in range(start, min(end, len(lines))):
    print(f"{i+1:6}: {lines[i]}")
