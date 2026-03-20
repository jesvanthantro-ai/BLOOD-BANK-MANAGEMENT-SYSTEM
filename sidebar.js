// Inject sidebar into any page
function injectSidebar(activePage) {
  const role  = sessionStorage.getItem('role')  || 'admin';
  const user  = sessionStorage.getItem('user')  || 'admin@lifeflow.org';
  const names = { admin:'Admin User', donor:'Donor User', hospital:'Hospital Staff' };
  const roles = { admin:'Administrator', donor:'Donor', hospital:'Hospital Staff' };

  const html = `
  <aside class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-icon" style="background:var(--red);display:flex;align-items:center;justify-content:center;font-size:18px;">🩸</div>
      <div class="logo-text">LifeFlow</div>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section">
        <div class="nav-label">Overview</div>
        <a href="dashboard.html" class="nav-item ${activePage==='dashboard'?'active':''}"><span class="nav-icon">📊</span> Dashboard</a>
      </div>
      <div class="nav-section">
        <div class="nav-label">Management</div>
        <a href="admin.html"     class="nav-item ${activePage==='admin'?'active':''}"><span class="nav-icon">🛡️</span> Admin</a>
        <a href="donors.html"    class="nav-item ${activePage==='donors'?'active':''}"><span class="nav-icon">🧑‍🤝‍🧑</span> Donors</a>
        <a href="hospitals.html" class="nav-item ${activePage==='hospitals'?'active':''}"><span class="nav-icon">🏥</span> Hospitals</a>
      </div>
      <div class="nav-section">
        <div class="nav-label">Medical</div>
        <a href="medical.html"  class="nav-item ${activePage==='medical'?'active':''}"><span class="nav-icon">💉</span> Medical Details</a>
        <a href="reports.html"  class="nav-item ${activePage==='reports'?'active':''}"><span class="nav-icon">📋</span> Reports</a>
      </div>
    </nav>
    <div class="sidebar-user">
      <div class="user-avatar">${(names[role]||'A')[0]}</div>
      <div style="flex:1">
        <div class="user-name">${names[role]||'Admin User'}</div>
        <div class="user-role">${roles[role]||'Administrator'}</div>
      </div>
      <button class="logout-btn" onclick="logout()" title="Logout">⏻</button>
    </div>
  </aside>`;

  document.getElementById('sidebarMount').innerHTML = html;
}
