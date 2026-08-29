from __future__ import annotations

import re
import unittest
import math
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
GUIDE = ROOT / "docs" / "index.html"


class MilkyWayGuideTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.html = GUIDE.read_text(encoding="utf-8")

    def test_required_sections_are_present(self) -> None:
        for text in (
            "장소 탐색",
            "NPF",
            "RN20",
            "캘리브레이션",
            "Sequator",
            "Siril",
            "GraXpert",
            "StarNet",
            "Lightroom",
            "Photoshop",
            "문제 해결",
        ):
            self.assertIn(text, self.html)

    def test_guide_is_offline_and_uses_local_images(self) -> None:
        self.assertNotIn("<script src=", self.html)
        self.assertNotIn("dcinside.com", self.html.lower())
        self.assertNotRegex(self.html, r"<a\b")
        self.assertNotRegex(self.html, r"\bhref=")
        image_paths = re.findall(r'<img\s+src="([^"]+)"', self.html)
        self.assertGreaterEqual(len(image_paths), 12)
        for relative_path in image_paths:
            self.assertFalse(relative_path.startswith(("http://", "https://")))
            self.assertTrue((GUIDE.parent / relative_path).is_file(), relative_path)

    def test_npf_calculator_is_present(self) -> None:
        for marker in (
            'id="sensor-w"',
            'id="pixels-w"',
            'id="focal"',
            'id="aperture"',
            'id="npf-result"',
            'id="declination"',
            'id="npf-simple"',
            'id="plate-scale"',
            'id="rn20-result"',
            'id="plan-frames"',
            "16.856 * aperture",
            "13.713 * pitch",
            "35 * aperture + 30 * pitch",
            "factor * readNoise ** 2 / skyRate",
        ):
            self.assertIn(marker, self.html)

    def test_interactive_study_tools_are_present(self) -> None:
        for marker in (
            'id="guide-search"',
            'id="image-lightbox"',
            'id="comparison-range"',
            'id="glossary"',
            'id="print-plan"',
        ):
            self.assertIn(marker, self.html)

    def test_original_61mp_exposure_example(self) -> None:
        pitch = 35.9 / 9504 * 1000
        npf = (16.856 * 2.8 + 0.0997 * 24 + 13.713 * pitch) / (
            24 * math.cos(0)
        )
        rn20 = 20 * 1.4**2 / 8.54
        self.assertAlmostEqual(4.22, npf, places=2)
        self.assertAlmostEqual(4.59, rn20, places=2)

    def test_internal_anchors_resolve(self) -> None:
        ids = set(re.findall(r'\bid="([^"]+)"', self.html))
        for target in re.findall(r'href="#([^"]+)"', self.html):
            self.assertIn(target, ids, target)

    def test_ids_are_unique(self) -> None:
        ids = re.findall(r'\bid="([^"]+)"', self.html)
        duplicates = sorted({item for item in ids if ids.count(item) > 1})
        self.assertEqual([], duplicates)

    def test_every_image_has_alt_text(self) -> None:
        images = re.findall(r"<img\s+[^>]+>", self.html)
        self.assertGreaterEqual(len(images), 12)
        for image in images:
            self.assertRegex(image, r'alt="[^"]+"')

    def test_launcher_targets_bundled_html(self) -> None:
        launcher = (ROOT / "src" / "main.py").read_text(encoding="utf-8")
        self.assertIn('Path(sys._MEIPASS) / "docs" / "index.html"', launcher)
        self.assertIn('subprocess.Popen(["open", str(path)])', launcher)


if __name__ == "__main__":
    unittest.main()
