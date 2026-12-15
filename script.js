
const downloadBtn = document.getElementById("downloadBtn");
const downloadStatus = document.getElementById("downloadStatus");

downloadBtn.addEventListener("click", async () => {
    if (typeof JSZip === "undefined") {
        downloadStatus.textContent =
            "ZIP library failed to load. Check your internet connection.";
        downloadStatus.className = "download-status error";
        return;
    }

    downloadBtn.disabled = true;
    downloadBtn.innerHTML = "Preparing ZIP...";
    downloadStatus.textContent = "Collecting theme files...";

    try {
        const cssResponse = await fetch(
            "./Puzzle-Lab-DC-Style.css",
            { cache: "no-store" }
        );

        if (!cssResponse.ok) {
            throw new Error(
                "Theme CSS not found. Upload Puzzle-Lab-DC-Style.css to the repository root."
            );
        }

        const css = await cssResponse.text();

        if (!css.trim()) {
            throw new Error("The theme CSS file is empty.");
        }

        const zip = new JSZip();

        zip.file("Puzzle-Lab-DC-Style.css", css);

        const readme = `
PUZZLE LAB DC STYLE
===================

Thank you for downloading Puzzle Lab DC Style!

INSTALLATION
------------

1. Extract this ZIP file.
2. Open your Discord QuickCSS editor.
3. Open Puzzle-Lab-DC-Style.css.
4. Copy its contents into QuickCSS.
5. Save your changes.

THEME
-----

Name: Puzzle Lab DC Style
Format: CSS
License: See the project's GitHub repository.

PROJECT
-------

https://github.com/RealAmirPlaysGD/Puzzle-Lab-Theme

Enjoy your new Discord theme!

- Puzzle Lab
`;

        zip.file("README.txt", readme);

        downloadStatus.textContent = "Building your ZIP...";

        const blob = await zip.generateAsync({
            type: "blob",
            compression: "DEFLATE",
            compressionOptions: {
                level: 6
            }
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "Puzzle-Lab-DC-Style.zip";

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

        downloadStatus.textContent =
            "Your ZIP has been generated successfully!";

        downloadStatus.className = "download-status success";

    } catch (error) {
        console.error("Puzzle Lab download error:", error);

        downloadStatus.textContent = error.message;
        downloadStatus.className = "download-status error";

    } finally {
        downloadBtn.disabled = false;
        downloadBtn.innerHTML = "<span>↓</span> Download ZIP";
    }
});

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});
