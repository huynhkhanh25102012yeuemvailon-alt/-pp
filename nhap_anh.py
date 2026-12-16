"""Lấy ảnh trong file Word yêu cầu và đặt đúng tên vào assets/images/.

Cách dùng (tại thư mục dự án):
    python tools/nhap_anh.py "đường dẫn/CLB_KET_NOI_Yeu_Cau_Website.docx"
"""
import sys, zipfile, posixpath
import xml.etree.ElementTree as ET
from pathlib import Path

# Thứ tự ảnh trong tài liệu: 6 bảng tin (gồm mã QR), 25 trang sáng tác, 1 ảnh hoạt động
NAMES = ([f"bang-tin-{i:02}" for i in range(1, 7)]
         + [f"sang-tac-{i:02}" for i in range(1, 26)]
         + ["hoat-dong-01"])
A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
V = "{urn:schemas-microsoft-com:vml}"


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    out = Path(__file__).resolve().parent.parent / "assets" / "images"
    out.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(sys.argv[1]) as z:
        rels = {r.get("Id"): r.get("Target")
                for r in ET.fromstring(z.read("word/_rels/document.xml.rels"))}
        images = []
        for node in ET.fromstring(z.read("word/document.xml")).iter():
            rid = (node.get(R + "embed") if node.tag == A + "blip"
                   else node.get(R + "id") if node.tag == V + "imagedata" else None)
            if rid and rid in rels:
                target = rels[rid]
                path = target.lstrip("/") if target.startswith("/") else posixpath.normpath("word/" + target)
                images.append(path)
        print(f"Tìm thấy {len(images)} ảnh (cần {len(NAMES)}).")
        if len(images) != len(NAMES):
            print("CHÚ Ý: số ảnh không khớp, hãy mở trang web và kiểm tra lại thứ tự.")
        for name, path in zip(NAMES, images):
            ext = Path(path).suffix.lower()
            if ext not in (".jpg", ".jpeg", ".png", ".webp"):
                print(f"  Bỏ qua {path}: hãy lưu thủ công thành {name}.jpg")
                continue
            for old in out.glob(name + ".*"):
                old.unlink()
            (out / (name + ext)).write_bytes(z.read(path))
            print(f"  {path} -> {name}{ext}")


if __name__ == "__main__":
    main()
