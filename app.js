:root {
  --bg-body: #12141a;
  --bg-card: #1c202a;
  --bg-input: #252a37;
  --bg-hover: #262b38;
  --border-color: #2f3646;
  --text-main: #e6e9f0;
  --text-muted: #9aa3b5;
  --accent: #7c6df2;
  --accent-hover: #6858e0;
  --danger: #e05260;
  --danger-hover: #c93e4c;
  --success: #38b27b;
  --warning: #d99b26;
  --radius: 10px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Hiragino Kaku Gothic ProN", "Noto Sans JP", sans-serif;
  background-color: var(--bg-body);
  color: var(--text-main);
  line-height: 1.6;
  padding: 24px 16px 64px;
}

.container {
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.hidden {
  display: none !important;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}

/* Gate Lock Screen */
.gate-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background-color: rgba(12, 14, 20, 0.92);
  backdrop-filter: blur(6px);
}

.gate-box {
  width: 100%;
  max-width: 400px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  padding: 24px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
}

.gate-box h2 {
  font-size: 1.15rem;
  margin-bottom: 6px;
  color: #fff;
}

.gate-desc {
  font-size: 0.86rem;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.gate-form {
  display: flex;
  gap: 8px;
}

.gate-form input {
  flex: 1;
}

/* Header */
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.title-group h1 {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.subtitle {
  font-size: 0.85rem;
  color: var(--text-muted);
}

/* Cards & Panels */
.card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  padding: 20px;
}

.admin-panel {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px rgba(124, 109, 242, 0.2);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.section-header h2 {
  font-size: 1.15rem;
}

.hint-text {
  font-size: 0.82rem;
  color: var(--text-muted);
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 16px;
  font-size: 0.9rem;
  font-weight: 600;
  border-radius: 6px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.15s ease;
  color: var(--text-main);
  background: transparent;
}

.btn-primary {
  background-color: var(--accent);
  color: #fff;
}
.btn-primary:hover {
  background-color: var(--accent-hover);
}

.btn-secondary {
  background-color: var(--bg-input);
  border-color: var(--border-color);
}
.btn-secondary:hover {
  background-color: var(--bg-hover);
}

.btn-danger {
  background-color: rgba(224, 82, 96, 0.15);
  color: #ff8591;
  border-color: rgba(224, 82, 96, 0.4);
  padding: 4px 10px;
  font-size: 0.8rem;
}
.btn-danger:hover {
  background-color: var(--danger);
  color: #fff;
}

/* Badges */
.badge {
  display: inline-block;
  padding: 3px 10px;
  font-size: 0.78rem;
  font-weight: 600;
  border-radius: 999px;
}

.badge-system {
  background-color: var(--bg-input);
  color: #cbd5e1;
  border: 1px solid var(--border-color);
  font-weight: 500;
}

.badge-locked {
  background-color: rgba(154, 163, 181, 0.08);
  color: var(--text-muted);
  border: 1px solid var(--border-color);
  font-size: 0.75rem;
}

/* Forms */
.grid-form {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.span-2 {
  grid-column: span 2;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 500;
}

.required {
  color: var(--danger);
}

input[type="text"],
input[type="password"],
input[type="date"],
select {
  width: 100%;
  padding: 9px 12px;
  background-color: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  color: var(--text-main);
  font-size: 0.92rem;
  outline: none;
}

input:focus,
select:focus {
  border-color: var(--accent);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 4px;
}

.error-text {
  color: #ff8591;
  font-size: 0.85rem;
  margin-top: 8px;
}

.success-text {
  color: var(--success);
  font-size: 0.85rem;
  font-weight: 600;
}

.divider {
  border: 0;
  border-top: 1px solid var(--border-color);
  margin: 20px 0;
}

.git-export-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.export-buttons {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* Stats Bar */
.stats-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.stat-chip {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 8px 14px;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 8px;
}

.stat-chip strong {
  color: #fff;
  font-size: 1rem;
}

.stat-chip.total {
  border-color: rgba(124, 109, 242, 0.5);
  background-color: rgba(124, 109, 242, 0.08);
}

/* Filter Bar */
.filter-bar {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 12px;
  padding: 14px 16px;
}

/* Table */
.table-wrapper {
  padding: 0;
  overflow-x: auto;
}

.session-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 0.92rem;
}

.session-table th,
.session-table td {
  padding: 13px 16px;
  border-bottom: 1px solid var(--border-color);
  vertical-align: middle;
}

.session-table th {
  background-color: rgba(255, 255, 255, 0.02);
  color: var(--text-muted);
  font-weight: 600;
  font-size: 0.82rem;
  white-space: nowrap;
}

.session-table tbody tr:hover {
  background-color: var(--bg-hover);
}

.session-table tbody tr:last-child td {
  border-bottom: none;
}

.col-date {
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.col-scenario {
  font-weight: 600;
  color: #fff;
}

.col-memo {
  color: var(--text-muted);
  font-size: 0.86rem;
}

.action-cell {
  white-space: nowrap;
}

.empty-state {
  padding: 40px 20px;
  text-align: center;
  color: var(--text-muted);
}

/* Mobile Cards */
.session-cards {
  display: none;
  flex-direction: column;
  gap: 12px;
}

.session-card-item {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.card-date {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.card-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: #fff;
}

.card-meta {
  font-size: 0.88rem;
  color: var(--text-main);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.card-meta span {
  color: var(--text-muted);
}

.card-memo {
  font-size: 0.84rem;
  color: var(--text-muted);
  background-color: var(--bg-input);
  padding: 6px 10px;
  border-radius: 6px;
}

.card-footer {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-top: 8px;
  border-top: 1px solid var(--border-color);
}

@media (max-width: 768px) {
  .grid-form {
    grid-template-columns: 1fr;
  }
  .span-2 {
    grid-column: span 1;
  }
  .filter-bar {
    grid-template-columns: 1fr;
  }
  .table-wrapper {
    display: none;
  }
  .session-cards {
    display: flex;
  }
}
