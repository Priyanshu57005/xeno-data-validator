import { useState } from "react";
import { uploadCSV } from "../services/api";
import ValidationSummary from "./ValidationSummary";
import DownloadButtons from "./DownloadButtons";

function FileUpload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    try {
      const res = await uploadCSV(file);
      setResult(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <input
        type="file"
        accept=".csv"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
      />

      <button onClick={handleUpload}>
        Validate CSV
      </button>

      {result && (
        <>
          <ValidationSummary result={result} />
          <DownloadButtons />
        </>
      )}
    </div>
  );
}

export default FileUpload;