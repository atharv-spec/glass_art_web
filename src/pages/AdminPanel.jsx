import { useState, useEffect, useRef } from "react";
import "../assets/style/AdminPanel.css";

const ADMIN_PASSWORD = "glassart2001";

const defaultCategories = [
  { id: 1, name: "Toughened Glass", items: [] },
  { id: 2, name: "Railings", items: [] },
  { id: 3, name: "Shower Enclosures", items: [] },
  { id: 4, name: "Spider Glazing", items: [] },
  { id: 5, name: "Mirror Work", items: [] },
  { id: 6, name: "Slim Profile Sections", items: [] },
];

export default function AdminPanel({ onExit }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [categories, setCategories] = useState(defaultCategories);
  const [activeTab, setActiveTab] = useState(1);
  const [photoName, setPhotoName] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);  // ✅ NEW
  const [uploadMsg, setUploadMsg] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const fileRef = useRef();

  useEffect(() => {
    const saved = localStorage.getItem("tga_categories");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const merged = defaultCategories.map(def => {
          const found = parsed.find(p => p.id === def.id);
          return found ? { ...def, items: found.items || [] } : def;
        });
        setCategories(merged);
      } catch (e) { /* ignore */ }
    }
  }, []);

  const save = (updated) => {
    setCategories(updated);
    localStorage.setItem("tga_categories", JSON.stringify(updated));
  };

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Incorrect password. Please try again.");
    }
  };

  // ✅ NEW: Just store file when selected (don't upload yet)
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setSelectedFile(file);
    setUploadMsg(`📎 Selected: ${file.name}`);
  };

  // ✅ NEW: Separate Upload button
  const handleUpload = () => {
    if (!photoName.trim()) {
      setUploadMsg("⚠ Please enter a photo name first.");
      return;
    }
    if (!selectedFile) {
      setUploadMsg("⚠ Please select an image file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const newItem = { name: photoName.trim(), url: ev.target.result };
      const updated = categories.map(cat =>
        cat.id === activeTab
          ? { ...cat, items: [...cat.items, newItem] }
          : cat
      );
      save(updated);
      setPhotoName("");
      setSelectedFile(null);
      setUploadMsg(`✓ "${newItem.name}" uploaded successfully!`);
      if (fileRef.current) fileRef.current.value = "";
      setTimeout(() => setUploadMsg(""), 3000);
    };
    reader.onerror = () => {
      setUploadMsg("⚠ Error reading file. Please try again.");
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleDelete = (catId, idx) => {
    const updated = categories.map(cat =>
      cat.id === catId
        ? { ...cat, items: cat.items.filter((_, i) => i !== idx) }
        : cat
    );
    save(updated);
    setDeleteConfirm(null);
  };

  const activeCategory = categories.find(c => c.id === activeTab);

  if (!isLoggedIn) {
    return (
      <div className="admin-login">
        <div className="al-box">
          <div className="al-logo">⚙</div>
          <h1 className="al-title">Admin Panel</h1>
          <p className="al-sub">The Glass Art — Secure Access</p>
          <div className="al-form">
            <label className="al-label">Password</label>
            <input
              type="password"
              className="al-input"
              placeholder="Enter admin password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
              autoFocus
            />
            {loginError && <p className="al-error">{loginError}</p>}
            <button className="al-btn" onClick={handleLogin}>Login →</button>
          </div>
          <button className="al-back" onClick={onExit}>← Back to Website</button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="ap-header">
        <div className="ap-header-left">
          <span className="ap-badge">ADMIN</span>
          <div>
            <h1 className="ap-title">Content Manager</h1>
            <p className="ap-sub">The Glass Art — Upload & Manage Photos</p>
          </div>
        </div>
        <div className="ap-header-right">
          <button className="ap-exit" onClick={onExit}>← Exit to Website</button>
          <button className="ap-logout" onClick={() => setIsLoggedIn(false)}>Logout</button>
        </div>
      </div>

      <div className="ap-body">
        <aside className="ap-sidebar">
          <p className="ap-sidebar-label">Categories</p>
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`ap-tab ${activeTab === cat.id ? "ap-tab--active" : ""}`}
              onClick={() => setActiveTab(cat.id)}
            >
              <span>{cat.name}</span>
              <span className="ap-tab-count">{cat.items.length}</span>
            </button>
          ))}
        </aside>

        <main className="ap-main">
          <div className="ap-section-title">
            <h2>{activeCategory?.name}</h2>
            <span className="ap-count-badge">{activeCategory?.items.length} photos uploaded</span>
          </div>

          <div className="upload-box">
            <h3 className="ub-title">Upload New Photo</h3>
            <div className="ub-form">
              <div className="ub-field">
                <label className="ub-label">Photo Name / Caption *</label>
                <input
                  type="text"
                  className="ub-input"
                  placeholder="e.g. Toughened Glass — Sagar Group Office"
                  value={photoName}
                  onChange={e => setPhotoName(e.target.value)}
                />
              </div>
              <div className="ub-field">
                <label className="ub-label">Select Image File *</label>
                <div className="ub-file-wrap">
                  <input
                    type="file"
                    accept="image/*"
                    className="ub-file"
                    ref={fileRef}
                    onChange={handleFileSelect}
                  />
                  <div className="ub-file-overlay">
                    <span className="ub-file-icon">📁</span>
                    <span>
                      {selectedFile ? selectedFile.name : "Click to browse image"}
                    </span>
                    <span className="ub-file-hint">JPG / PNG / WEBP</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ✅ NEW: Upload Button */}
            <button className="ub-upload-btn" onClick={handleUpload}>
              ⬆ Upload Photo
            </button>

            {uploadMsg && (
              <p className={`ub-msg ${
                uploadMsg.startsWith("✓") ? "ub-msg--ok" :
                uploadMsg.startsWith("📎") ? "ub-msg--info" : "ub-msg--warn"
              }`}>
                {uploadMsg}
              </p>
            )}
          </div>

          <div className="photos-section">
            <h3 className="ps-title">Uploaded Photos ({activeCategory?.items.length})</h3>
            {activeCategory?.items.length === 0 ? (
              <div className="ps-empty">
                <p>No photos yet in this category.</p>
                <p>Upload your first photo using the form above.</p>
              </div>
            ) : (
              <div className="photos-grid">
                {activeCategory.items.map((item, idx) => (
                  <div key={idx} className="photo-manage-card">
                    <img src={item.url} alt={item.name} className="pm-img" />
                    <div className="pm-info">
                      <span className="pm-name">{item.name}</span>
                      {deleteConfirm === `${activeTab}-${idx}` ? (
                        <div className="pm-confirm">
                          <span>Delete?</span>
                          <button className="pm-yes" onClick={() => handleDelete(activeTab, idx)}>Yes</button>
                          <button className="pm-no" onClick={() => setDeleteConfirm(null)}>No</button>
                        </div>
                      ) : (
                        <button className="pm-delete" onClick={() => setDeleteConfirm(`${activeTab}-${idx}`)}>
                          🗑 Remove
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}