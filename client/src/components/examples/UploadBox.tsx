import UploadBox from "../UploadBox";

export default function UploadBoxExample() {
  return (
    <div className="max-w-md mx-auto p-6">
      <UploadBox
        accept=".pdf,.jpg,.jpeg,.png"
        onFileSelect={(file) => console.log("File selected:", file.name)}
        title="Upload Lab Report"
        description="PDF or image files accepted"
      />
    </div>
  );
}
