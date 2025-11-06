import { toast } from "sonner";

const downloadResume = () => {
  try {
    const resumePath = "/assets/resume.pdf";

    const link = document.createElement("a");
    link.href = resumePath;

    link.download = "Sahedul Islam's Resume.pdf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("Resume downloaded successfully!");
  } catch (error) {
    toast.error("Failed to download resume. Please try again.");
    console.error("Download error:", error);
  }
};
