# Renders the e-brochure (brochure.html -> PDF via headless Chrome), A4, 4 pages, into ../kartavya-technology-e-brochure.pdf
import subprocess, pathlib
here = pathlib.Path(__file__).parent
chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
out = here.parent / "kartavya-technology-e-brochure.pdf"
subprocess.run([chrome, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=4000",
                f"--print-to-pdf={out}", (here / "brochure.html").as_uri()], check=True, capture_output=True)
print(out)
