import { useState } from "react";

function App() {
  const [inputUrl, setInputUrl] = useState("");
  const [urlList, setUrlList] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  const makeCode = () => Math.random().toString(36).substring(2, 7);

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      new URL(inputUrl);
    } catch {
      setErrorMsg("Invalid URL format");
      return;
    }

    const code = makeCode();
    const shortUrl = `http://localhost:3000/${code}`;
    const newEntry = { code, longUrl: inputUrl, shortUrl, clicks: 0 };
    setUrlList([...urlList, newEntry]);

    setInputUrl("");
    setErrorMsg("");
  };

  const handleRedirect = (item) => {
    item.clicks += 1;
    window.open(item.longUrl, "_blank");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>My URL Shortener</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter long URL here"
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
          style={{ width: "300px", marginRight: "10px" }}
        />
        <button type="submit">Shorten</button>
      </form>

      {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}

      <h3>Shortened URLs</h3>
      <ul>
        {urlList.map((item, index) => (
          <li key={index}>
            Original: {item.longUrl} <br />
            Short:{" "}
            <a href="#!" onClick={() => handleRedirect(item)}>
              {item.shortUrl}
            </a>{" "}
            <br />
            Clicks: {item.clicks}
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
