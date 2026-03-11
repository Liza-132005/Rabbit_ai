import { useState } from "react";

function UploadForm() {

  const [file, setFile] = useState(null);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {

    e.preventDefault();

    const formData = new FormData();
    formData.append("file", file);
    formData.append("email", email);

    setLoading(true);

    const res = await fetch("http://localhost:8000/upload", {
      method: "POST",
      body: formData
    });

    const data = await res.json();

    setLoading(false);

    alert(data.message);

  };

  return (

    <form onSubmit={handleSubmit}>

      <h2>Upload Sales Data</h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br/>

      <input
        type="email"
        placeholder="Recipient Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br/>

      <button type="submit">
        {loading ? "Generating..." : "Generate Summary"}
      </button>

    </form>

  );
}

export default UploadForm;