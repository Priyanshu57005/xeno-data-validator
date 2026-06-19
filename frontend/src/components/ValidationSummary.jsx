function ValidationSummary({ result }) {
  return (
    <div>
      <h3>Total Rows: {result.totalRows}</h3>
      <h3>Valid Rows: {result.validRows}</h3>
      <h3>Invalid Rows: {result.invalidRows}</h3>
    </div>
  );
}

export default ValidationSummary;