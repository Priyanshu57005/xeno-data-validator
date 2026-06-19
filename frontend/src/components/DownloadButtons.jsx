function DownloadButtons() {
  const BASE_URL =
    "https://xeno-data-validator-mdmc.onrender.com/api";

  return (
    <div>
      <a
        href={`${BASE_URL}/download/cleaned`}
        target="_blank"
        rel="noreferrer"
      >
        <button>Download Clean CSV</button>
      </a>

      <a
        href={`${BASE_URL}/download/errors`}
        target="_blank"
        rel="noreferrer"
      >
        <button>Download Error CSV</button>
      </a>
    </div>
  );
}

export default DownloadButtons;