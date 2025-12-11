// src/pages/NewPost.jsx
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import MarkdownIt from "markdown-it";
import MdEditor from "react-markdown-editor-lite";
import "react-markdown-editor-lite/lib/index.css";
import "./NewPost.css";

const mdParser = new MarkdownIt();
const API_BASE = ""; // your proxy to /api

export default function NewPost() {
  const [form, setForm] = useState({
    title: "",
    category: "projects",
    content: "",
  });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);

  // handle field/type changes
  const onChangeField = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };
  const onEditorChange = ({ text }) => {
    setForm((f) => ({ ...f, content: text }));
  };
  const handleFileUploadClick = () => fileInputRef.current.click();

  // THE MAGIC: auto-detect ext or fallback to URL
  const onFileSelected = async (e) => {
    const files = e.target.files;
    if (!files.length) return;

    for (const file of files) {
      const filename = file.name;
      const data = new FormData();
      data.append("file", file);

      try {
        const res = await fetch(`${API_BASE}/api/uploads/file`, {
          method: "POST",
          body: data,
        });
        if (!res.ok) throw new Error("Upload failed");

        const payload = await res.json();
        const url     = payload.url;
        let   ext     = payload.ext;
        if (!ext) {
          // pull "jpeg", "png", "gif", "mp4", etc from the signed URL
          const parts = url.split(".");
          ext = parts[parts.length - 1].split("?")[0].toLowerCase();
        }

        let snippet = "";
        if (["mp4", "webm", "ogg"].includes(ext)) {
          snippet = `\n\n<video controls src="${url}"></video>\n\n`;
        } else if (/\b(jpe?g|png|gif)\b/.test(ext)) {
          snippet = `\n\n![${filename}](${url})\n\n`;
        } else if (ext === "pdf") {
          snippet = `\n\n[📄 ${filename}](${url})\n\n`;
        } else {
          snippet = `\n\n[🔗 ${filename}](${url})\n\n`;
        }

        editorRef.current.insertText(snippet);
      } catch (err) {
        console.error("Upload failed", err);
        alert(`Upload failed for ${filename}`);
      }
    }

    // allow re-uploading the same file
    e.target.value = null;
  };

  // submit everything
  async function onSubmit(e) {
    e.preventDefault();
    setMsg("");
    const token = localStorage.getItem("adminToken");
    if (!token) return setMsg("❌ You must be logged in to publish.");

    const payload = {
      title:       form.title,
      category:    form.category,
      content:     form.content,
      publishDate: new Date().toISOString(),
    };

    try {
      const resp = await fetch(`${API_BASE}/api/posts`, {
        method:  "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization:   `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      if (resp.status === 401) {
        return setMsg("❌ Unauthorized. Please log in again.");
      }
      if (!resp.ok) {
        const text = await resp.text();
        throw new Error(text || "Failed to create post");
      }

      localStorage.removeItem("adminToken");
      setMsg("✅ Published! Logging you out…");
      setTimeout(() => navigate("/", { replace: true }), 800);
    } catch (err) {
      console.error(err);
      setMsg(`❌ ${err.message}`);
    }
  }

  return (
    <main className="newpost-wrap">
      <article className="newpost-card">
        <h1>New Post</h1>
        <form onSubmit={onSubmit} className="newpost-form">
          <label>
            Title
            <input
              name="title"
              value={form.title}
              onChange={onChangeField}
              placeholder="Your headline…"
              required
            />
          </label>
          <label>
            Category
            <select
              name="category"
              value={form.category}
              onChange={onChangeField}
            >
              <option value="projects">Projects</option>
              <option value="work">Work</option>
              <option value="personal">Personal</option>
            </select>
          </label>
          <div className="editor-wrapper">
            <MdEditor
              ref={editorRef}
              value={form.content}
              style={{ height: "400px" }}
              renderHTML={(text) => mdParser.render(text)}
              onChange={onEditorChange}
            />
          </div>
          <input
            type="file"
            multiple
            accept="video/*,application/pdf,image/*"
            ref={fileInputRef}
            onChange={onFileSelected}
            style={{ display: "none" }}
          />
          <div className="newpost-footer">
            <button
              type="button"
              className="upload-btn"
              onClick={handleFileUploadClick}
            >
              Upload
            </button>
            <button type="submit" className="publish-btn">
              Publish
            </button>
          </div>
        </form>
        {msg && (
          <p
            style={{
              marginTop: "1rem",
              color: msg.startsWith("✅") ? "green" : "red",
            }}
          >
            {msg}
          </p>
        )}
      </article>
    </main>
  );
}
