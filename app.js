// External Links
const LINK_DATABASE = "https://docs.google.com/spreadsheets/d/1u-H6iUJVIyKnURdGkSfDS042zHK0B3_xuVdl1sE3L9Y/edit?gid=0#gid=0";
const LINK_GOOGLE_FORM = "https://docs.google.com/spreadsheets/d/14vz7BeyjiJWsIgJ76jSB2y6mRRTg-RLmjQAMlBPZzsQ/edit?resourcekey=&gid=835707632#gid=835707632";
const LINK_FOLDER_DATABASE = "https://drive.google.com/drive/u/7/folders/1zxW6q7Q7UEp7bvcQteaFzD4ttR95CNLE0c9ISOVpG6pXSJ9DgrU623V61ipFpIQPy3jATDi-";

// Mock Data for fallback and initial preview
const MOCK_DATA = [
  {
    id: 1,
    timestamp: "2026-07-06T10:15:00.000Z",
    nama: "Fajar Nugraha",
    nim: "1202190012",
    fileUrl: "https://drive.google.com/open?id=15z4x9cyljRsKPoIOdA5ac6hrrsL2rsxN",
    bimbinganKe: 2,
    jenisBimbingan: "Skripsi",
    status: "menunggu",
    tanggalUpdate: ""
  },
  {
    id: 2,
    timestamp: "2026-07-06T09:30:00.000Z",
    nama: "Andini Lestari",
    nim: "1202190088",
    fileUrl: "https://drive.google.com/open?id=1A2B3C4D5E6F7G8H9I0J",
    bimbinganKe: 1,
    jenisBimbingan: "Proposal",
    status: "Revisi",
    tanggalUpdate: "2026-07-06T09:45:00.000Z"
  },
  {
    id: 3,
    timestamp: "2026-07-05T14:20:00.000Z",
    nama: "Budi Santoso",
    nim: "1202190045",
    fileUrl: "https://drive.google.com/open?id=2B3C4D5E6F7G8H9I0J1K",
    bimbinganKe: 2,
    jenisBimbingan: "Hasil",
    status: "Siap Cetak",
    tanggalUpdate: "2026-07-06T08:00:00.000Z"
  },
  {
    id: 4,
    timestamp: "2026-07-04T08:00:00.000Z",
    nama: "Siti Rahma",
    nim: "1202190110",
    fileUrl: "https://drive.google.com/open?id=3C4D5E6F7G8H9I0J1K2L",
    bimbinganKe: 1,
    jenisBimbingan: "Proposal",
    status: "menunggu",
    tanggalUpdate: ""
  },
  {
    id: 5,
    timestamp: "2026-07-03T11:45:00.000Z",
    nama: "Fajar Nugraha",
    nim: "1202190012",
    fileUrl: "https://drive.google.com/open?id=4D5E6F7G8H9I0J1K2L3M",
    bimbinganKe: 1,
    jenisBimbingan: "Skripsi",
    status: "Siap Cetak",
    tanggalUpdate: "2026-07-03T13:00:00.000Z"
  },
  {
    id: 6,
    timestamp: "2026-07-02T15:10:00.000Z",
    nama: "Dewi Lestari",
    nim: "1202190022",
    fileUrl: "https://drive.google.com/open?id=5E6F7G8H9I0J1K2L3M4N",
    bimbinganKe: 1,
    jenisBimbingan: "Hasil",
    status: "Revisi & Print",
    linkRevisi: "https://docs.google.com/document/d/5E6F7G8H9I0J1K2L3M4N/edit",
    tanggalUpdate: "2026-07-02T16:30:00.000Z"
  },
  {
    id: 7,
    timestamp: "2026-07-01T09:00:00.000Z",
    nama: "Budi Santoso",
    nim: "1202190045",
    fileUrl: "https://drive.google.com/open?id=6F7G8H9I0J1K2L3M4N5O",
    bimbinganKe: 1,
    jenisBimbingan: "Skripsi",
    status: "Siap Cetak",
    tanggalUpdate: "2026-07-01T10:00:00.000Z"
  }
];

// Helper functions
const renderStatusBadge = (status) => {
  const cleanStatus = (status || "menunggu").toLowerCase().trim();
  if (cleanStatus === "revisi & print" || cleanStatus === "revisi &amp; print" || cleanStatus === "revisi and print" || cleanStatus === "revisi & cetak") {
    return <span className="badge badge-revisi-print"><i className="fa-solid fa-print"></i> Revisi &amp; Print</span>;
  }
  if (cleanStatus === "revisi") return <span className="badge badge-danger"><i className="fa-solid fa-triangle-exclamation"></i> Revisi</span>;
  if (cleanStatus === "siap cetak") return <span className="badge badge-success"><i className="fa-solid fa-check-double"></i> Siap Cetak</span>;
  return <span className="badge badge-warning"><i className="fa-solid fa-clock"></i> Menunggu</span>;
};

const renderJenisBadge = (jenis) => {
  const j = (jenis || "").trim();
  if (j === "Proposal") return <span className="badge badge-info"><i className="fa-solid fa-file-circle-plus"></i> Proposal</span>;
  if (j === "Hasil")    return <span className="badge badge-primary"><i className="fa-solid fa-file-chart-column"></i> Hasil</span>;
  if (j === "Skripsi")  return <span className="badge" style={{ background: "rgba(139,92,246,0.1)", color: "#7c3aed", border: "1px solid rgba(139,92,246,0.25)" }}><i className="fa-solid fa-graduation-cap"></i> Skripsi</span>;
  return j ? <span className="badge badge-info">{j}</span> : <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>—</span>;
};
const formatDate = (isoString) => {
  if (!isoString) return "-";
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch (e) {
    return isoString;
  }
};

const formatTimeAgo = (isoString) => {
  if (!isoString) return "";
  try {
    const diffMs = new Date() - new Date(isoString);
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "Baru saja";
    if (diffMins < 60) return `${diffMins} menit lalu`;
    if (diffHours < 24) return `${diffHours} jam lalu`;
    return `${diffDays} hari lalu`;
  } catch (e) {
    return "";
  }
};

const getDriveFileId = (url) => {
  if (!url) return null;
  const regId = /id=([^&]+)/;
  const match = url.match(regId);
  if (match) return match[1];
  
  const regPath = /\/d\/([^/]+)/;
  const matchPath = url.match(regPath);
  if (matchPath) return matchPath[1];
  
  return null;
};

// Mengkonversi URL Google Drive menjadi URL Google Docs agar langsung terbuka sebagai dokumen
const getDocsUrl = (url) => {
  if (!url) return url;
  const fileId = getDriveFileId(url);
  if (!fileId) return url;
  // Buka langsung di Google Docs viewer (mendukung semua format: .docx, .pdf, Google Docs)
  return `https://docs.google.com/document/d/${fileId}/edit`;
};

// Main App Component
function App() {
  const [data, setData] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [currentHash, setCurrentHash] = React.useState(window.location.hash || "#/");
  const DEFAULT_API_URL = "https://script.google.com/macros/s/AKfycbzW7QIyTU5ya5yXJzCokVdGjjufJLHkyDO0JTvB_Lugz1K-lvNbcrnel9vMpNIj9GTD/exec";
  const [apiUrl, setApiUrl] = React.useState(localStorage.getItem("gas_web_app_url") || DEFAULT_API_URL);
  const [isDemo, setIsDemo] = React.useState(!localStorage.getItem("gas_web_app_url") && !DEFAULT_API_URL);
  const [showSettings, setShowSettings] = React.useState(false);
  const [showUpdateModal, setShowUpdateModal] = React.useState(false);
  const [showSidebar, setShowSidebar] = React.useState(false);
  const [selectedRow, setSelectedRow] = React.useState(null);

  // Monitor window hash changes for routing
  React.useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || "#/");
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Fetch Data from Google Apps Script
  const fetchData = React.useCallback(async (targetUrl) => {
    setLoading(true);
    setError(null);
    
    if (!targetUrl) {
      // Simulate API call for skeleton loading UX even in mock mode
      setTimeout(() => {
        setData(MOCK_DATA);
        setIsDemo(true);
        setLoading(false);
      }, 1000);
      return;
    }

    try {
      const response = await fetch(targetUrl, {
        method: "GET",
        credentials: "omit",
        redirect: "follow"
      });
      if (!response.ok) throw new Error("Gagal mengambil data dari Google Apps Script.");
      
      const result = await response.json();
      if (result.status === "success" && Array.isArray(result.data)) {
        // Sort descending by timestamp
        const sortedData = result.data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setData(sortedData);
        setIsDemo(false);
      } else {
        throw new Error(result.message || "Struktur data tidak valid.");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Terjadi kesalahan saat memuat data.");
      // Fallback to mock data on error so UI doesn't crash
      setData(MOCK_DATA);
      setIsDemo(true);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleUpdateStatus = React.useCallback(async (rowId, newStatus, password, linkRevisi) => {
    setLoading(true);
    try {
      if (isDemo) {
        setData(prev => prev.map(item => {
          if (item.id === rowId) {
            const isRevisi = newStatus === "Revisi" || newStatus === "Revisi & Print";
            return { 
              ...item, 
              status: newStatus, 
              tanggalUpdate: new Date().toISOString(),
              linkRevisi: isRevisi ? linkRevisi : item.linkRevisi
            };
          }
          return item;
        }));
        return { success: true };
      }

      let url = `${apiUrl}?action=updateStatus&rowId=${rowId}&status=${encodeURIComponent(newStatus)}&password=${encodeURIComponent(password)}`;
      if ((newStatus === "Revisi" || newStatus === "Revisi & Print") && linkRevisi) {
        url += `&linkRevisi=${encodeURIComponent(linkRevisi)}`;
      }
      const response = await fetch(url, {
        method: "GET",
        credentials: "omit",
        redirect: "follow"
      });
      if (!response.ok) throw new Error("Gagal menghubungi Google Apps Script.");
      
      const result = await response.json();
      if (result.status === "success") {
        await fetchData(apiUrl);
        return { success: true };
      } else {
        return { success: false, message: result.message || "Gagal memperbarui status." };
      }
    } catch (err) {
      console.error(err);
      return { success: false, message: err.message || "Terjadi kesalahan koneksi." };
    } finally {
      setLoading(false);
    }
  }, [isDemo, apiUrl, fetchData]);

  React.useEffect(() => {
    fetchData(apiUrl);
  }, [apiUrl, fetchData]);

  // Handle saving Google Apps Script Web App URL
  const handleSaveSettings = (url) => {
    const cleanUrl = url.trim();
    if (cleanUrl) {
      localStorage.setItem("gas_web_app_url", cleanUrl);
      setApiUrl(cleanUrl);
    } else {
      localStorage.removeItem("gas_web_app_url");
      setApiUrl("");
    }
    setShowSettings(false);
  };

  // Route Parser
  const getRouteInfo = () => {
    const hash = currentHash;
    if (hash === "#/" || hash === "") return { name: "dashboard" };
    if (hash === "#/mahasiswa") return { name: "mahasiswa" };
    if (hash.startsWith("#/detail/")) {
      const nim = hash.replace("#/detail/", "");
      return { name: "detail", param: nim };
    }
    return { name: "dashboard" };
  };

  const route = getRouteInfo();

  // Collated Students Data for quick stats and listing
  const studentSummary = React.useMemo(() => {
    const studentsMap = {};
    data.forEach(item => {
      const nim = item.nim;
      if (!studentsMap[nim]) {
        studentsMap[nim] = {
          nim: nim,
          nama: item.nama,
          submissions: [],
          lastSubmission: item.timestamp
        };
      }
      studentsMap[nim].submissions.push(item);
      if (new Date(item.timestamp) > new Date(studentsMap[nim].lastSubmission)) {
        studentsMap[nim].lastSubmission = item.timestamp;
      }
    });
    return Object.values(studentsMap);
  }, [data]);

  return (
    <div className="app-container">
      {/* Header Bar */}
      <header className="app-header">
        <a href="#/" className="logo-section">
          <div className="logo-icon"><i className="fa-solid fa-graduation-cap"></i></div>
          <span className="logo-text">BIMBINGAN</span>
        </a>
        
        <nav className="nav-links">
          <a href="#/" className={`nav-item ${route.name === "dashboard" ? "active" : ""}`}>
            <i className="fa-solid fa-chart-line"></i> <span>Dashboard</span>
          </a>
          <a href="#/mahasiswa" className={`nav-item ${route.name === "mahasiswa" || route.name === "detail" ? "active" : ""}`}>
            <i className="fa-solid fa-users"></i> <span>Mahasiswa</span>
          </a>
        </nav>
        
        <div className="header-meta">
          <button className="btn-action btn-sidebar-toggle" onClick={() => setShowSidebar(true)} title="Buka Sidebar Dokumen & Database">
            <i className="fa-solid fa-folder-tree"></i>
            <span>Akses Dokumen</span>
            <span className="sidebar-pill">3</span>
          </button>

          <div className={`meta-status ${loading ? "loading" : ""}`}>
            <span className="dot"></span>
            <span>{loading ? "Sinkronisasi..." : isDemo ? "Mode Demo (Mock)" : "Terhubung"}</span>
          </div>
          <button className="btn-action btn-sm" onClick={() => setShowSettings(true)} title="Setelan API Backend">
            <i className="fa-solid fa-gear"></i> Setelan
          </button>
        </div>
      </header>

      {/* Main View Area */}
      <main className="app-content">
        {error && (
          <div style={{ background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.2)", borderRadius: "8px", padding: "1rem", marginBottom: "1.5rem", display: "flex", gap: "0.75rem", alignItems: "center" }}>
            <i className="fa-solid fa-triangle-exclamation" style={{ color: "var(--danger)", fontSize: "1.2rem" }}></i>
            <div style={{ flex: 1, fontSize: "0.85rem", color: "var(--text-secondary)" }}>
              <strong>Koneksi Gagal:</strong> {error}. Menampilkan data simulasi sebagai cadangan.
            </div>
            <button className="btn-action btn-sm" onClick={() => fetchData(apiUrl)}>Coba Lagi</button>
          </div>
        )}

        {/* View switching */}
        {route.name === "dashboard" && (
          <DashboardView 
            data={data} 
            studentSummary={studentSummary} 
            loading={loading} 
          />
        )}
        
        {route.name === "mahasiswa" && (
          <MahasiswaView 
            studentSummary={studentSummary} 
            loading={loading} 
          />
        )}
        
        {route.name === "detail" && (
          <DetailView 
            nim={route.param} 
            studentSummary={studentSummary} 
            loading={loading} 
            onOpenUpdateModal={(sub) => {
              setSelectedRow({ id: sub.id, nama: sub.nama, status: sub.status, fileUrl: sub.fileUrl, linkRevisi: sub.linkRevisi || "" });
              setShowUpdateModal(true);
            }}
          />
        )}
      </main>

      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal 
          currentUrl={apiUrl} 
          onSave={handleSaveSettings} 
          onClose={() => setShowSettings(false)} 
        />
      )}

      {/* Update Status Modal */}
      {showUpdateModal && selectedRow && (
        <UpdateStatusModal 
          item={selectedRow}
          onSave={async (newStatus, password, linkRevisi) => {
            const res = await handleUpdateStatus(selectedRow.id, newStatus, password, linkRevisi);
            if (res.success) {
              setShowUpdateModal(false);
              setSelectedRow(null);
            } else {
              alert(res.message);
            }
          }}
          onClose={() => {
            setShowUpdateModal(false);
            setSelectedRow(null);
          }}
        />
      )}

      {/* Floating Trigger Tab for Quick Access Slide Sidebar */}
      <button 
        className="floating-sidebar-tab" 
        onClick={() => setShowSidebar(true)} 
        title="Buka Sidebar Dokumen & Database"
      >
        <i className="fa-solid fa-folder-tree"></i>
        <span>Akses Dokumen</span>
        <span className="tab-badge">3</span>
      </button>

      {/* Quick Access Slide Sidebar Drawer */}
      <QuickAccessSidebar 
        isOpen={showSidebar} 
        onClose={() => setShowSidebar(false)} 
      />

      {/* Footer */}
      <footer className="app-footer">
        <p>&copy; 2026 Dashboard Bimbingan Mahasiswa. Powered by React CDN & Google Sheets.</p>
        <p style={{ marginTop: "0.25rem", fontSize: "0.75rem" }}>
          Backend API disajikan secara aman via Google Apps Script.
        </p>
      </footer>
    </div>
  );
}

// -------------------------------------------------------------
// Component: Dashboard View
// -------------------------------------------------------------
function DashboardView({ data, studentSummary, loading }) {
  if (loading && data.length === 0) {
    return <DashboardSkeleton />;
  }

  // Calculate statistics
  const totalSubmissions = data.length;
  const totalStudents = studentSummary.length;
  
  // Calculate average submissions per student
  const avgSubmissions = totalStudents > 0 ? (totalSubmissions / totalStudents).toFixed(1) : 0;
  
  // Get latest 10 activities
  const recentActivities = data.slice(0, 10);

  return (
    <div className="view-enter">
      {/* Welcome Card & Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon"><i className="fa-solid fa-file-invoice"></i></div>
          <div className="stat-info">
            <span className="stat-label">Total Bimbingan</span>
            <span className="stat-value">{loading ? <span className="skeleton" style={{width: "40px", height: "24px"}}></span> : totalSubmissions}</span>
          </div>
        </div>
        <div className="stat-card success">
          <div className="stat-icon"><i className="fa-solid fa-user-graduate"></i></div>
          <div className="stat-info">
            <span className="stat-label">Mahasiswa Bimbingan</span>
            <span className="stat-value">{loading ? <span className="skeleton" style={{width: "40px", height: "24px"}}></span> : totalStudents}</span>
          </div>
        </div>
        <div className="stat-card info">
          <div className="stat-icon"><i className="fa-solid fa-chart-simple"></i></div>
          <div className="stat-info">
            <span className="stat-label">Rata-Rata Bimbingan</span>
            <span className="stat-value">{loading ? <span className="skeleton" style={{width: "40px", height: "24px"}}></span> : `${avgSubmissions}x`}</span>
          </div>
        </div>
      </div>

      {/* Main Dashboard Layout */}
      <div className="panel-card">
        <div className="panel-header">
          <h2 className="panel-title"><i className="fa-solid fa-clock-rotate-left"></i> Riwayat Unggahan Terkini</h2>
          <a href="#/mahasiswa" className="panel-action">Lihat Semua Mahasiswa</a>
        </div>
        
        {loading ? (
          <TableSkeleton />
        ) : data.length === 0 ? (
          <div className="empty-state">
            <i className="fa-solid fa-folder-open"></i>
            <div className="empty-state-title">Belum Ada Data</div>
            <p>Belum ada rekaman bimbingan yang masuk dari Google Sheets.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Waktu Pengiriman</th>
                  <th>Nama Mahasiswa</th>
                  <th>NIM</th>
                  <th>Jenis Bimbingan</th>
                  <th>Status</th>
                  <th>Berkas Revisi</th>
                  <th>Detail</th>
                </tr>
              </thead>
              <tbody>
                {recentActivities.map((row) => (
                  <tr key={row.id}>
                    <td className="time-stamp">{formatDate(row.timestamp)}</td>
                    <td><span className="student-name">{row.nama}</span></td>
                    <td><code>{row.nim}</code></td>
                    <td>{renderJenisBadge(row.jenisBimbingan)}</td>
                    <td>{renderStatusBadge(row.status)}</td>
                    <td className="file-link-cell">
                      {((row.status || "").toLowerCase().trim().includes("revisi")) && row.linkRevisi ? (
                        <a href={row.linkRevisi} target="_blank" rel="noopener noreferrer" className="file-link" style={{ color: "var(--danger)" }}>
                          <i className="fa-solid fa-file-pen"></i> Buka Revisi
                        </a>
                      ) : (
                        <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>—</span>
                      )}
                    </td>
                    <td>
                      <a href={`#/detail/${row.nim}`} className="btn-action btn-sm">
                        <i className="fa-solid fa-circle-info"></i> Rincian
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Component: Mahasiswa View (Full Student Directory)
// -------------------------------------------------------------
function MahasiswaView({ studentSummary, loading }) {
  const [search, setSearch] = React.useState("");
  const [sortBy, setSortBy] = React.useState("name-asc");

  // Filter students based on search query
  const filteredStudents = React.useMemo(() => {
    let result = studentSummary.filter(student => 
      student.nama.toLowerCase().includes(search.toLowerCase()) || 
      student.nim.includes(search)
    );

    // Sort logic
    result.sort((a, b) => {
      if (sortBy === "name-asc") return a.nama.localeCompare(b.nama);
      if (sortBy === "name-desc") return b.nama.localeCompare(a.nama);
      if (sortBy === "count-desc") return b.submissions.length - a.submissions.length;
      if (sortBy === "date-desc") return new Date(b.lastSubmission) - new Date(a.lastSubmission);
      return 0;
    });

    return result;
  }, [studentSummary, search, sortBy]);

  return (
    <div className="panel-card view-enter">
      <div className="panel-header">
        <h2 className="panel-title"><i className="fa-solid fa-users"></i> Direktori Mahasiswa Bimbingan</h2>
        <span className="badge badge-primary">{filteredStudents.length} Mahasiswa Terdaftar</span>
      </div>

      {/* Filter and Search Controls */}
      <div className="controls-row">
        <div className="search-input-wrapper">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input 
            type="text" 
            placeholder="Cari berdasarkan nama atau NIM..." 
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <select 
          className="filter-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="name-asc">Nama (A - Z)</option>
          <option value="name-desc">Nama (Z - A)</option>
          <option value="count-desc">Bimbingan Terbanyak</option>
          <option value="date-desc">Aktivitas Terbaru</option>
        </select>
      </div>

      {loading ? (
        <TableSkeleton />
      ) : filteredStudents.length === 0 ? (
        <div className="empty-state">
          <i className="fa-solid fa-user-slash"></i>
          <div className="empty-state-title">Mahasiswa Tidak Ditemukan</div>
          <p>Coba gunakan kata kunci pencarian yang berbeda.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama Mahasiswa</th>
                <th>NIM</th>
                <th>Jumlah Bimbingan</th>
                <th>Aktivitas Terakhir</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.nim}>
                  <td>
                    <span className="student-name">{student.nama}</span>
                  </td>
                  <td><code>{student.nim}</code></td>
                  <td>
                    <span className="badge badge-info">
                      <i className="fa-solid fa-paperclip"></i> {student.submissions.length} Unggahan
                    </span>
                  </td>
                  <td className="time-stamp">{formatDate(student.lastSubmission)}</td>
                  <td>
                    <a href={`#/detail/${student.nim}`} className="btn-action btn-accent btn-sm">
                      <i className="fa-solid fa-arrow-right-to-bracket"></i> Rincian Timeline
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// -------------------------------------------------------------
// Component: Student Detail / Timeline View
// -------------------------------------------------------------

// Urutan hierarki jenis bimbingan
const JENIS_ORDER = { "Proposal": 1, "Hasil": 2, "Skripsi": 3 };

function TimelineCard({ sub, onOpenUpdateModal }) {
  return (
    <div className="timeline-item" key={sub.id}>
      <div className="timeline-dot"></div>
      <div className="timeline-card">
        <div className="timeline-header">
          <span className="timeline-title">Bimbingan Ke-{sub.bimbinganKe || sub.calculatedBimbinganKe}</span>
          <span className="timeline-time"><i className="fa-regular fa-calendar-days"></i> {formatDate(sub.timestamp)}</span>
          {renderJenisBadge(sub.jenisBimbingan)}
          {renderStatusBadge(sub.status)}
        </div>

        <div className="timeline-body">
          Diserahkan oleh mahasiswa dengan data kelengkapan berkas yang tercatat pada sistem Google Spreadsheet.
          {sub.tanggalUpdate && (
            <div style={{ marginTop: "0.55rem", fontSize: "0.75rem", color: "var(--text-muted)" }}>
              <i className="fa-solid fa-pen-to-square"></i> Diperbarui pada: {formatDate(sub.tanggalUpdate)}
            </div>
          )}
        </div>

        <div className="timeline-files">
          {sub.fileUrl ? (
            <a href={getDocsUrl(sub.fileUrl)} target="_blank" rel="noopener noreferrer" className="btn-action btn-sm btn-accent">
              <i className="fa-brands fa-google"></i> Buka Google Docs
            </a>
          ) : (
            <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>Tidak ada berkas yang dilampirkan</span>
          )}

          {sub.fileUrl && (
            <a href={sub.fileUrl} target="_blank" rel="noopener noreferrer" className="btn-action btn-sm" title="Buka di Google Drive">
              <i className="fa-brands fa-google-drive"></i> Google Drive
            </a>
          )}

          {sub.linkRevisi && (
            <a
              href={sub.linkRevisi}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action btn-sm"
              style={{ background: "rgba(239,68,68,0.1)", borderColor: "rgba(239,68,68,0.25)", color: "var(--danger)" }}
            >
              <i className="fa-solid fa-file-pen"></i> Buka Link Revisi
            </a>
          )}

          <button
            className="btn-action btn-sm"
            onClick={() => onOpenUpdateModal(sub)}
            style={{ marginLeft: "auto" }}
          >
            <i className="fa-solid fa-pen-to-square"></i> Update Status
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailView({ nim, studentSummary, loading, onOpenUpdateModal }) {
  const [showArchive, setShowArchive] = React.useState(false);

  const student = React.useMemo(() => {
    return studentSummary.find(s => s.nim === nim);
  }, [studentSummary, nim]);

  if (loading && !student) {
    return (
      <div className="detail-grid view-enter">
        <div className="profile-card">
          <div className="skeleton-circle skeleton" style={{marginBottom: "1rem"}}></div>
          <div className="skeleton-text skeleton" style={{width: "80%"}}></div>
          <div className="skeleton-text skeleton short" style={{width: "40%"}}></div>
        </div>
        <div className="panel-card">
          <div className="skeleton-text skeleton title"></div>
          <div className="skeleton-card skeleton"></div>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="panel-card empty-state view-enter">
        <i className="fa-solid fa-triangle-exclamation" style={{color: "var(--warning)"}}></i>
        <div className="empty-state-title">Detail Mahasiswa Tidak Ditemukan</div>
        <p>Mahasiswa dengan NIM <strong>{nim}</strong> tidak ada dalam database kami.</p>
        <a href="#/mahasiswa" className="btn-action"><i className="fa-solid fa-arrow-left"></i> Kembali ke Direktori</a>
      </div>
    );
  }

  // Sort submissions: terbaru dulu
  const submissions = [...student.submissions].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  // Tentukan jenis bimbingan tertinggi yang dimiliki mahasiswa
  const highestOrder = submissions.reduce((max, sub) => {
    const order = JENIS_ORDER[sub.jenisBimbingan] || 0;
    return order > max ? order : max;
  }, 0);

  // Pisah: saat ini vs arsip
  const currentSubmissions  = submissions.filter(sub => (JENIS_ORDER[sub.jenisBimbingan] || 0) === highestOrder);
  const archivedSubmissions = submissions.filter(sub => (JENIS_ORDER[sub.jenisBimbingan] || 0) < highestOrder);

  // Label jenis aktif
  const currentJenisLabel = Object.keys(JENIS_ORDER).find(k => JENIS_ORDER[k] === highestOrder) || "Bimbingan";

  return (
    <div className="view-enter">
      <div style={{ marginBottom: "1.5rem" }}>
        <a href="#/mahasiswa" className="btn-action btn-sm">
          <i className="fa-solid fa-arrow-left"></i> Kembali ke Direktori
        </a>
      </div>

      <div className="detail-grid">
        {/* Left: Profile */}
        <div className="profile-card">
          <div className="profile-avatar">{student.nama.charAt(0).toUpperCase()}</div>
          <h2 className="profile-name">{student.nama}</h2>
          <span className="profile-nim">NIM: {student.nim}</span>

          <div className="profile-stats">
            <div className="profile-stat-item">
              <span className="profile-stat-label">Total Bimbingan</span>
              <span className="profile-stat-val">{student.submissions.length}x</span>
            </div>
            <div className="profile-stat-item">
              <span className="profile-stat-label">Tahap Saat Ini</span>
              <span className="profile-stat-val" style={{ fontSize: "0.82rem" }}>{currentJenisLabel}</span>
            </div>
            <div className="profile-stat-item">
              <span className="profile-stat-label">Aktivitas Terakhir</span>
              <span className="profile-stat-val" style={{ fontSize: "0.75rem", color: "var(--primary-light)" }}>
                {formatTimeAgo(student.lastSubmission)}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Timeline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

          {/* === SAAT INI === */}
          <div className="panel-card">
            <div className="panel-header">
              <h2 className="panel-title">
                <i className="fa-solid fa-timeline"></i> Bimbingan {currentJenisLabel}
                <span style={{
                  marginLeft: "0.5rem", fontSize: "0.72rem", fontWeight: 500,
                  background: "rgba(37,99,235,0.1)", color: "var(--primary)",
                  border: "1px solid rgba(37,99,235,0.2)",
                  padding: "0.15rem 0.55rem", borderRadius: "50px"
                }}>Saat Ini</span>
              </h2>
            </div>
            {currentSubmissions.length === 0 ? (
              <div className="empty-state" style={{ padding: "1.5rem 0" }}>
                <p style={{ fontSize: "0.85rem" }}>Belum ada bimbingan aktif.</p>
              </div>
            ) : (
              <div className="timeline">
                {currentSubmissions.map(sub => (
                  <TimelineCard key={sub.id} sub={sub} onOpenUpdateModal={onOpenUpdateModal} />
                ))}
              </div>
            )}
          </div>

          {/* === ARSIP === (hanya tampil jika ada) */}
          {archivedSubmissions.length > 0 && (
            <div className="panel-card" style={{ borderColor: "rgba(148,163,184,0.2)" }}>
              {/* Accordion toggle */}
              <button
                onClick={() => setShowArchive(prev => !prev)}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  width: "100%", background: "none", border: "none", cursor: "pointer",
                  padding: 0, textAlign: "left"
                }}
              >
                <h2 className="panel-title" style={{ color: "var(--text-muted)" }}>
                  <i className="fa-solid fa-box-archive"></i> Arsip Riwayat Bimbingan
                  <span style={{
                    marginLeft: "0.5rem", fontSize: "0.72rem", fontWeight: 500,
                    background: "rgba(148,163,184,0.15)", color: "var(--text-muted)",
                    border: "1px solid rgba(148,163,184,0.25)",
                    padding: "0.15rem 0.55rem", borderRadius: "50px"
                  }}>{archivedSubmissions.length} entri</span>
                </h2>
                <i
                  className={`fa-solid fa-chevron-${showArchive ? "up" : "down"}`}
                  style={{ color: "var(--text-muted)", fontSize: "0.85rem", transition: "transform 0.2s" }}
                ></i>
              </button>

              {/* Konten arsip */}
              {showArchive && (
                <div style={{ marginTop: "1.25rem", animation: "fadeIn 0.25s ease-out" }}>
                  {/* Kelompokkan per jenis */}
                  {["Proposal", "Hasil", "Skripsi"]
                    .filter(jenis => archivedSubmissions.some(s => s.jenisBimbingan === jenis))
                    .map(jenis => (
                      <div key={jenis} style={{ marginBottom: "1.5rem" }}>
                        <div style={{
                          display: "flex", alignItems: "center", gap: "0.5rem",
                          marginBottom: "1rem", paddingBottom: "0.5rem",
                          borderBottom: "1px solid rgba(148,163,184,0.15)"
                        }}>
                          {renderJenisBadge(jenis)}
                          <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                            — {archivedSubmissions.filter(s => s.jenisBimbingan === jenis).length} sesi
                          </span>
                        </div>
                        <div className="timeline" style={{ opacity: 0.75 }}>
                          {archivedSubmissions
                            .filter(s => s.jenisBimbingan === jenis)
                            .map(sub => (
                              <TimelineCard key={sub.id} sub={sub} onOpenUpdateModal={onOpenUpdateModal} />
                            ))
                          }
                        </div>
                      </div>
                    ))
                  }
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}


// -------------------------------------------------------------
// Component: Settings Modal Dialog
// -------------------------------------------------------------
function SettingsModal({ currentUrl, onSave, onClose }) {
  const [url, setUrl] = React.useState(currentUrl);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(url);
  };

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
      backgroundColor: "rgba(3, 7, 18, 0.8)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
      padding: "1rem"
    }}>
      <div className="panel-card view-enter" style={{
        maxWidth: "500px", width: "100%", padding: "1.75rem",
        boxShadow: "var(--shadow-lg)", border: "1px solid rgba(255,255,255,0.1)"
      }}>
        <div className="panel-header" style={{ marginBottom: "1rem" }}>
          <h3 className="panel-title"><i className="fa-solid fa-gear"></i> Pengaturan Backend API</h3>
          <button onClick={onClose} style={{
            background: "none", border: "none", color: "var(--text-muted)",
            fontSize: "1.2rem", cursor: "pointer", transition: "var(--transition-fast)"
          }} onMouseOver={(e)=>e.target.style.color="white"} onMouseOut={(e)=>e.target.style.color="var(--text-muted)"}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "0.5rem", fontWeight: 500 }}>
              Google Apps Script Web App URL
            </label>
            <input 
              type="url" 
              placeholder="https://script.google.com/macros/s/.../exec"
              className="search-input"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              style={{ paddingLeft: "1rem" }}
            />
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginTop: "0.4rem" }}>
              Kosongkan input untuk kembali menggunakan data simulasi/demo mode.
            </span>
          </div>

          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1rem" }}>
            <button type="button" className="btn-action" onClick={onClose}>Batal</button>
            <button type="submit" className="btn-action btn-accent">Simpan Perubahan</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Component: Update Status Modal
// -------------------------------------------------------------
function UpdateStatusModal({ item, onSave, onClose }) {
  const [status, setStatus] = React.useState(item.status || "menunggu");
  const [password, setPassword] = React.useState("");
  const [isSaving, setIsSaving] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);

  // Auto-populate: gunakan linkRevisi yang sudah ada, atau generate dari fileUrl jika belum ada
  const defaultLinkRevisi = item.linkRevisi || (item.fileUrl ? getDocsUrl(item.fileUrl) : "");
  const [linkRevisi, setLinkRevisi] = React.useState(defaultLinkRevisi);

  const isRevisiStatus = status === "Revisi" || status === "Revisi & Print";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password.trim()) {
      alert("Masukkan password otentikasi!");
      return;
    }
    if (isRevisiStatus && !linkRevisi.trim()) {
      alert(`Masukkan Link Revisi (Google Dokumen) untuk status ${status}!`);
      return;
    }
    setIsSaving(true);
    try {
      await onSave(status, password, linkRevisi);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
      backgroundColor: "rgba(3, 7, 18, 0.8)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
      padding: "1rem"
    }}>
      <div className="panel-card view-enter" style={{
        maxWidth: "450px", width: "100%", padding: "1.75rem",
        boxShadow: "var(--shadow-lg)", border: "1px solid rgba(255,255,255,0.1)"
      }}>
        <div className="panel-header" style={{ marginBottom: "1rem" }}>
          <h3 className="panel-title"><i className="fa-solid fa-pen-to-square"></i> Update Status Bimbingan</h3>
          <button onClick={onClose} style={{
            background: "none", border: "none", color: "var(--text-muted)",
            fontSize: "1.2rem", cursor: "pointer"
          }}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div style={{ background: "rgba(255,255,255,0.02)", padding: "0.75rem", borderRadius: "6px", fontSize: "0.85rem", border: "1px solid rgba(255,255,255,0.03)" }}>
            Mahasiswa: <strong style={{ color: "white" }}>{item.nama}</strong>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "0.5rem", fontWeight: 500 }}>
              Status Bimbingan
            </label>
            <select 
              className="filter-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              style={{ width: "100%" }}
            >
              <option value="menunggu">Menunggu</option>
              <option value="Revisi">Revisi</option>
              <option value="Revisi & Print">Revisi &amp; Print</option>
              <option value="Siap Cetak">Siap Cetak</option>
            </select>
          </div>

          {/* Input Link Revisi — muncul saat status = Revisi atau Revisi & Print */}
          {isRevisiStatus && (
            <div style={{ animation: "fadeIn 0.2s ease-out" }}>
              <label style={{ display: "block", fontSize: "0.85rem", color: "var(--danger)", marginBottom: "0.5rem", fontWeight: 500 }}>
                <i className="fa-solid fa-file-pen"></i> Link Revisi (Google Dokumen) <span style={{ color: "var(--danger)" }}>*</span>
              </label>
              <input 
                type="url" 
                placeholder="https://docs.google.com/document/d/..."
                className="search-input"
                value={linkRevisi}
                onChange={(e) => setLinkRevisi(e.target.value)}
                style={{ 
                  paddingLeft: "1rem", 
                  width: "100%",
                  borderColor: "rgba(239,68,68,0.3)",
                  boxShadow: "0 0 0 1px rgba(239,68,68,0.15)"
                }}
              />
              {/* Info: link sudah diisi otomatis dari berkas mahasiswa */}
              {defaultLinkRevisi && (
                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginTop: "0.4rem", fontSize: "0.75rem", color: "#059669" }}>
                  <i className="fa-solid fa-circle-check"></i>
                  Link diisi otomatis dari berkas Google Docs mahasiswa. Anda bisa mengubahnya jika perlu.
                </div>
              )}
              {!defaultLinkRevisi && (
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginTop: "0.4rem" }}>
                  Masukkan link Google Dokumen berisi catatan revisi untuk mahasiswa.
                </span>
              )}
            </div>
          )}

          <div>
            <label style={{ display: "block", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "0.5rem", fontWeight: 500 }}>
              Password Admin
            </label>
            <div style={{ position: "relative" }}>
              <input 
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan password admin..."
                className="search-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ paddingLeft: "1rem", paddingRight: "2.75rem", width: "100%" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                title={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                style={{
                  position: "absolute",
                  right: "0.75rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: showPassword ? "var(--primary)" : "var(--text-muted)",
                  fontSize: "0.95rem",
                  padding: "0.25rem",
                  transition: "color 0.2s ease",
                  display: "flex",
                  alignItems: "center"
                }}
              >
                <i className={showPassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"}></i>
              </button>
            </div>
          </div>

          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1rem" }}>
            <button type="button" className="btn-action" onClick={onClose} disabled={isSaving}>Batal</button>
            <button
              type="submit"
              className="btn-action btn-accent"
              disabled={isSaving}
              style={{
                opacity: isSaving ? 0.85 : 1,
                transform: isSaving ? "scale(0.97)" : "scale(1)",
                transition: "all 0.2s ease",
                minWidth: "130px",
                justifyContent: "center"
              }}
            >
              {isSaving ? (
                <>
                  <i className="fa-solid fa-circle-notch" style={{ animation: "btn-spin 0.7s linear infinite", display: "inline-block" }}></i>
                  Menyimpan...
                </>
              ) : (
                <>
                  <i className="fa-solid fa-floppy-disk"></i>
                  Simpan Status
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Component: Quick Access Slide Sidebar Drawer
// -------------------------------------------------------------
function QuickAccessSidebar({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="sidebar-backdrop" onClick={onClose}>
      <div className="sidebar-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="sidebar-header">
          <div className="sidebar-title">
            <i className="fa-solid fa-folder-tree"></i>
            <span>Akses Dokumen & Data</span>
          </div>
          <button className="sidebar-close-btn" onClick={onClose} title="Tutup Sidebar">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="sidebar-body">
          <div className="sidebar-section-title">Dokumen & Spreadsheet Eksternal</div>

          <div className="sidebar-links-list">
            <a 
              href={LINK_DATABASE} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="sidebar-item database-item"
              title="Buka Spreadsheet Database Bimbingan"
            >
              <div className="sidebar-item-icon">
                <i className="fa-solid fa-table"></i>
              </div>
              <div className="sidebar-item-info">
                <div className="sidebar-item-header">
                  <h4>Database Bimbingan</h4>
                  <span className="badge badge-success">Sheets</span>
                </div>
                <p>Master data spreadsheet bimbingan mahasiswa</p>
              </div>
              <div className="sidebar-item-arrow">
                <i className="fa-solid fa-arrow-up-right-from-square"></i>
              </div>
            </a>

            <a 
              href={LINK_GOOGLE_FORM} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="sidebar-item form-item"
              title="Buka Spreadsheet Respon Google Form"
            >
              <div className="sidebar-item-icon">
                <i className="fa-solid fa-clipboard-list"></i>
              </div>
              <div className="sidebar-item-info">
                <div className="sidebar-item-header">
                  <h4>Google Form</h4>
                  <span className="badge" style={{ background: "rgba(124,58,237,0.1)", color: "#7c3aed", border: "1px solid rgba(124,58,237,0.25)" }}>Respon</span>
                </div>
                <p>Spreadsheet respon pengajuan form bimbingan</p>
              </div>
              <div className="sidebar-item-arrow">
                <i className="fa-solid fa-arrow-up-right-from-square"></i>
              </div>
            </a>

            <a 
              href={LINK_FOLDER_DATABASE} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="sidebar-item folder-item"
              title="Buka Folder Google Drive Database"
            >
              <div className="sidebar-item-icon">
                <i className="fa-solid fa-folder-open"></i>
              </div>
              <div className="sidebar-item-info">
                <div className="sidebar-item-header">
                  <h4>Folder Database</h4>
                  <span className="badge" style={{ background: "rgba(245,158,11,0.1)", color: "#d97706", border: "1px solid rgba(245,158,11,0.25)" }}>Drive</span>
                </div>
                <p>Direktori folder penyimpanan berkas bimbingan</p>
              </div>
              <div className="sidebar-item-arrow">
                <i className="fa-solid fa-arrow-up-right-from-square"></i>
              </div>
            </a>
          </div>
        </div>

        <div className="sidebar-footer">
          <i className="fa-solid fa-circle-info" style={{ color: "var(--primary)" }}></i>
          <span>Tautan akan terbuka di tab baru Google Docs / Drive.</span>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Skeleton Loading Sub-Components
// -------------------------------------------------------------
function DashboardSkeleton() {
  return (
    <div className="view-enter">
      <div className="stats-grid">
        <div className="stat-card primary"><div className="skeleton skeleton-card"></div></div>
        <div className="stat-card success"><div className="skeleton skeleton-card"></div></div>
        <div className="stat-card info"><div className="skeleton skeleton-card"></div></div>
      </div>
      <div className="dashboard-layout">
        <div className="panel-card"><TableSkeleton /></div>
        <div className="panel-card"><ActivitySkeleton /></div>
      </div>
    </div>
  );
}

function TableSkeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <div className="skeleton" style={{ width: "40%", height: "20px", borderRadius: "4px" }}></div>
      <div className="skeleton" style={{ width: "100%", height: "35px", borderRadius: "6px" }}></div>
      <div className="skeleton" style={{ width: "100%", height: "120px", borderRadius: "8px" }}></div>
    </div>
  );
}

function ActivitySkeleton() {
  return (
    <div className="activity-list">
      {[1, 2, 3].map(i => (
        <div className="activity-item" key={i}>
          <div className="activity-badge skeleton skeleton-circle" style={{ width: "32px", height: "32px" }}></div>
          <div className="activity-content" style={{ flex: 1 }}>
            <div className="skeleton skeleton-text" style={{ width: "90%" }}></div>
            <div className="skeleton skeleton-text short" style={{ width: "50%" }}></div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Render React Root
const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
