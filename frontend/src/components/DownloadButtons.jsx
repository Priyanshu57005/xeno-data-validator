function DownloadButtons() {
  return (
    <div>
      <a
        href="http://localhost:5000/api/download/cleaned"
        target="_blank"
      >
        <button>Download Clean CSV</button>
      </a>

      <a
        href="http://localhost:5000/api/download/errors"
        target="_blank"
      >
        <button>Download Error CSV</button>
      </a>
    </div>
  );
}

export default DownloadButtons;