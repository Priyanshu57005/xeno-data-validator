import FileUpload from "./components/FileUpload";

function App() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-[600px]">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Xeno Data Validator
        </h1>

        <FileUpload />
      </div>
    </div>
  );
}

export default App;