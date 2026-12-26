document.getElementById("year").textContent = new Date().getFullYear();

const copyBtn = document.getElementById("copy-checksum");
const checksumEl = document.getElementById("checksum-value");

if (copyBtn && checksumEl) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(checksumEl.textContent.trim());
      copyBtn.textContent = "Copied";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1600);
    } catch {
      copyBtn.textContent = "Failed";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1600);
    }
  });
}
