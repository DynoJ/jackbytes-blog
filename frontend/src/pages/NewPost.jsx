// src/pages/NewPost.jsx
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import MarkdownIt from "markdown-it";
import MdEditor from "react-markdown-editor-lite";
import "react-markdown-editor-lite/lib/index.css";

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

  const onChangeField = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };
  
  const onEditorChange = ({ text }) => {
    setForm((f) => ({ ...f, content: text }));
  };
  
  const handleFileUploadClick = () => fileInputRef.current.click();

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

    e.target.value = null;
  };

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
    <main className="bg-[var(--bg-darker)] min-h-screen py-16 px-4 flex justify-center items-start">
      <article className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl 
                        shadow-[0_20px_60px_rgba(0,0,0,0.3)] max-w-[800px] w-full p-10">
        <h1 className="mb-6 text-3xl font-bold text-center text-[var(--text-primary)] tracking-tight">
          New Post
        </h1>
        
        <form onSubmit={onSubmit} className="grid gap-6">
          <label className="flex flex-col text-xs text-[var(--text-muted)] font-semibold uppercase tracking-wider">
            Title
            <input
              name="title"
              value={form.title}
              onChange={onChangeField}
              placeholder="Your headline…"
              required
              className="mt-2 py-3 px-4 border border-[var(--border)] rounded-md text-base 
                       bg-black/50 text-[var(--text-primary)] transition-all duration-200
                       placeholder:text-[var(--text-muted)] placeholder:opacity-50
                       focus:outline-none focus:border-[var(--rust)] focus:bg-black/60"
            />
          </label>
          
          <label className="flex flex-col text-xs text-[var(--text-muted)] font-semibold uppercase tracking-wider">
            Category
            <select
              name="category"
              value={form.category}
              onChange={onChangeField}
              className="mt-2 py-3 px-4 border border-[var(--border)] rounded-md text-base 
                       bg-black/50 text-[var(--text-primary)] transition-all duration-200
                       focus:outline-none focus:border-[var(--rust)] focus:bg-black/60"
            >
              <option value="projects">Projects</option>
              <option value="work">Work</option>
              <option value="personal">Personal</option>
            </select>
          </label>
          
          <div className="relative [&_.rc-md-editor]:border [&_.rc-md-editor]:border-[var(--border)] 
              [&_.rc-md-editor]:rounded-lg [&_.rc-md-editor]:overflow-hidden 
              [&_.rc-md-editor]:bg-[var(--bg-card)]
              [&_.rc-md-navigation]:!bg-black/60 [&_.rc-md-navigation]:!border-b 
              [&_.rc-md-navigation]:!border-[var(--border)] [&_.rc-md-navigation]:p-2
              [&_.rc-md-navigation_.button-wrap_button]:!text-[var(--text-muted)] 
              [&_.rc-md-navigation_.button-wrap_.button]:!text-[var(--text-muted)]
              [&_.rc-md-navigation_.button-wrap_i]:!text-[var(--text-muted)]
              [&_.rc-md-navigation_.button-wrap_button:hover]:!text-[var(--rust)]
              [&_.rc-md-navigation_.button-wrap_.button:hover]:!text-[var(--rust)]
              [&_.rc-md-navigation_.button-wrap_i:hover]:!text-[var(--rust)]
              [&_.section-container]:!bg-[var(--bg-card)]
              [&_.sec-md]:!bg-[var(--bg-card)] [&_.sec-html]:!bg-[var(--bg-card)]
              [&_textarea]:!bg-[var(--bg-card)] [&_textarea]:!text-[var(--text-primary)]
              [&_textarea]:min-h-[400px] [&_textarea]:p-4 [&_textarea]:text-base 
              [&_textarea]:!border-0 [&_textarea]:!shadow-none [&_textarea]:!outline-none
              [&_textarea::placeholder]:text-[var(--text-muted)] [&_textarea::placeholder]:opacity-50
              [&_.input]:!bg-[var(--bg-card)] [&_.input]:!text-[var(--text-primary)]
              [&_.input]:!border-0 [&_.input]:!shadow-none
              [&_.editor-container]:!bg-[var(--bg-card)]
              [&_.editor-container_*]:!bg-transparent
              [&_.custom-html-style]:!bg-[var(--bg-card)] [&_.custom-html-style]:!p-4 
              [&_.custom-html-style]:!text-[var(--text-primary)] [&_.custom-html-style]:!border-0
              [&_.html-wrap]:!bg-[var(--bg-card)] [&_.html-wrap]:!p-4 
              [&_.html-wrap]:!text-[var(--text-primary)] [&_.html-wrap]:!border-0
              [&_.html-wrap_*]:!bg-transparent [&_.html-wrap_*]:!border-0
              [&_.custom-html-style_*]:!text-[var(--text-primary)] [&_.custom-html-style_*]:!bg-transparent
              [&_.custom-html-style_p]:!bg-transparent [&_.custom-html-style_p]:!border-0
              [&_.rc-md-splitter]:cursor-ew-resize [&_.rc-md-splitter]:bg-[var(--border)] 
              [&_.rc-md-splitter]:w-[2px]">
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
            ref={fileInputRef}
            onChange={onFileSelected}
            className="hidden"
          />
          
          <div className="flex justify-between mt-6 gap-4">
            <button
              type="button"
              className="py-3.5 px-8 border border-[var(--border)] rounded-md text-base font-semibold 
                       cursor-pointer transition-all duration-200 bg-white/5 text-[var(--text-muted)]
                       hover:bg-white/10 hover:text-[var(--text-primary)] hover:-translate-y-0.5"
              onClick={handleFileUploadClick}
            >
              Upload
            </button>
            <button 
              type="submit" 
              className="py-3.5 px-8 border border-[var(--rust)] rounded-md text-base font-semibold 
                       cursor-pointer transition-all duration-200 bg-[var(--rust)] text-white
                       hover:bg-[#c36f5c] hover:-translate-y-0.5
                       disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              Publish
            </button>
          </div>
        </form>
        
        {msg && (
          <p className={`mt-4 text-center py-3 px-4 rounded-md ${
            msg.startsWith("✅") 
              ? "text-[var(--sage)] bg-[rgba(139,158,122,0.15)] border border-[rgba(139,158,122,0.3)]"
              : "text-[var(--rust)] bg-[rgba(212,129,107,0.15)] border border-[rgba(212,129,107,0.3)]"
          }`}>
            {msg}
          </p>
        )}
      </article>
    </main>
  );
}
