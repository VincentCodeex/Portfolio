<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>WayneTech Ops // Portfolio Management System</title>
  <script>
    // Environment auto-detection: If accessed via static dev server (Five Server port 5500 / file://),
    // automatically redirect to active Laravel Herd CMS host where PostgreSQL & file upload APIs run.
    (function() {
      var p = window.location.port;
      if (p === '5500' || window.location.protocol === 'file:') {
        window.location.replace('http://my-portfolio.test/admin' + window.location.hash);
      }
    })();
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            batDark: '#060709',
            batNavy: '#0b0e14',
            batCard: '#0e121a',
            batCardHover: '#161c28',
            batBorder: 'rgba(245, 158, 11, 0.22)',
            batGold: '#ffd700',
            batAmber: '#f59e0b',
          },
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
            heading: ['Space Grotesk', 'sans-serif'],
          }
        }
      }
    }
  </script>
  <style>
    body {
      background-color: #060709;
      color: #f8fafc;
      font-family: 'Inter', sans-serif;
    }
    .custom-scrollbar::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: #0b0e14;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(255, 215, 0, 0.25);
      border-radius: 3px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: #ffd700;
    }
    .glow-gold {
      box-shadow: 0 0 20px rgba(255, 215, 0, 0.15);
    }
    .glow-gold-border {
      box-shadow: 0 0 0 1px #ffd700, 0 0 15px rgba(255, 215, 0, 0.25);
    }
    .hud-grid {
      background-size: 30px 30px;
      background-image: 
        linear-gradient(to right, rgba(255, 215, 0, 0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 215, 0, 0.03) 1px, transparent 1px);
    }
  </style>
</head>
<body class="bg-batDark text-slate-100 min-h-screen flex flex-col selection:bg-batGold selection:text-black">

  <!-- TOAST CONTAINER -->
  <div id="toast-container" class="fixed top-5 right-5 z-50 flex flex-col gap-2 pointer-events-none"></div>

  <!-- AUTH / LOGIN MODAL -->
  <div id="login-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md hidden">
    <div class="bg-batCard border border-batGold/40 rounded-2xl w-full max-w-md p-7 shadow-2xl relative overflow-hidden hud-grid">
      <div class="absolute -right-12 -top-12 w-32 h-32 bg-batGold/10 rounded-full blur-2xl pointer-events-none"></div>
      <div class="text-center mb-6">
        <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-batGold/10 border border-batGold/30 text-batGold mb-3">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
        </div>
        <h2 class="text-2xl font-bold font-heading text-white">WayneTech Security</h2>
        <p class="text-xs text-slate-400 font-mono mt-1">RESTRICTED ACCESS // PORTFOLIO CMS</p>
      </div>

      <form id="login-form" class="space-y-4">
        <div>
          <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Admin Email</label>
          <input type="email" id="login-email" required placeholder="vincentanthony.delacruz8@gmail.com" value="" autocomplete="username"
            class="w-full px-4 py-2.5 bg-batNavy/80 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-batGold transition text-sm">
        </div>
        <div>
          <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Passcode</label>
          <input type="password" id="login-password" required placeholder="Enter passcode" value="" autocomplete="current-password"
            class="w-full px-4 py-2.5 bg-batNavy/80 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-batGold transition text-sm">
        </div>
        <div class="flex items-center justify-between text-xs text-slate-400">
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" id="login-remember" checked class="rounded border-white/20 bg-batNavy text-batGold focus:ring-0">
            <span>Keep session active</span>
          </label>
          <span class="text-batGold/80 font-mono text-[11px]">Auth: PostgreSQL 18</span>
        </div>
        <button type="submit" id="login-btn"
          class="w-full py-3 bg-gradient-to-r from-batGold to-batAmber text-black font-semibold rounded-xl hover:opacity-95 transition shadow-lg shadow-batGold/20 flex items-center justify-center gap-2 text-sm mt-2">
          <span>Authenticate Session</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </button>
      </form>
    </div>
  </div>

  <!-- APP SHELL -->
  <div id="app-shell" class="flex-1 flex overflow-hidden">
    <!-- SIDEBAR -->
    <aside class="w-64 bg-batNavy border-r border-white/10 flex flex-col shrink-0">
      <!-- Brand -->
      <div class="p-5 border-b border-white/10 flex items-center gap-3">
        <div class="w-9 h-9 rounded-xl bg-batGold/15 border border-batGold/30 flex items-center justify-center text-batGold font-bold font-mono">
          VDC
        </div>
        <div>
          <div class="font-heading font-bold text-sm tracking-wide text-white">WAYNETECH CMS</div>
          <div class="text-[10px] font-mono text-batGold flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            SYSTEM ONLINE
          </div>
        </div>
      </div>

      <!-- Nav Links -->
      <nav class="flex-1 p-3 space-y-1 overflow-y-auto custom-scrollbar">
        <a href="#dashboard" onclick="navigate('dashboard')" id="nav-dashboard"
          class="nav-item flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition text-slate-300 hover:text-white hover:bg-white/5">
          <svg class="w-4 h-4 text-batGold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
          <span>Dashboard</span>
        </a>

        <a href="#education" onclick="navigate('education')" id="nav-education"
          class="nav-item flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition text-slate-300 hover:text-white hover:bg-white/5">
          <svg class="w-4 h-4 text-batGold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path></svg>
          <span>Education Management</span>
        </a>

        <a href="#extracurricular" onclick="navigate('extracurricular')" id="nav-extracurricular"
          class="nav-item flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition text-slate-300 hover:text-white hover:bg-white/5">
          <svg class="w-4 h-4 text-batGold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          <span>Extracurricular Activities</span>
        </a>

        <a href="#campus-life" onclick="navigate('campus-life')" id="nav-campus-life"
          class="nav-item flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition text-slate-300 hover:text-white hover:bg-white/5">
          <svg class="w-4 h-4 text-batGold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
          <span>Campus Life</span>
        </a>

        <a href="#media" onclick="navigate('media')" id="nav-media"
          class="nav-item flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition text-slate-300 hover:text-white hover:bg-white/5">
          <svg class="w-4 h-4 text-batGold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
          <span>Media Library</span>
        </a>

        <a href="#settings" onclick="navigate('settings')" id="nav-settings"
          class="nav-item flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition text-slate-300 hover:text-white hover:bg-white/5">
          <svg class="w-4 h-4 text-batGold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          <span>Settings</span>
        </a>
      </nav>

      <!-- Sidebar Footer -->
      <div class="p-3 border-t border-white/10 space-y-2">
        <a href="/" target="_blank" class="flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-mono text-slate-300 transition group">
          <span>View Live Portfolio</span>
          <svg class="w-3.5 h-3.5 text-batGold group-hover:translate-x-0.5 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
        </a>

        <div class="flex items-center justify-between px-3.5 py-2 rounded-xl bg-batCard/80 border border-white/5">
          <div class="truncate mr-2">
            <div id="user-display-name" class="text-xs font-medium text-white truncate">Administrator</div>
            <div id="user-display-email" class="text-[10px] text-slate-400 font-mono truncate">vincentanthony.delacruz8@gmail.com</div>
          </div>
          <button onclick="handleLogout()" title="Logout" class="text-slate-400 hover:text-rose-400 p-1.5 rounded-lg hover:bg-rose-500/10 transition">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          </button>
        </div>
      </div>
    </aside>

    <!-- MAIN CONTENT AREA -->
    <main class="flex-1 flex flex-col overflow-hidden bg-batDark">
      <!-- TOPBAR -->
      <header class="h-16 border-b border-white/10 bg-batNavy/60 backdrop-blur-md flex items-center justify-between px-6 shrink-0">
        <div class="flex items-center gap-3">
          <h1 id="page-title" class="font-heading font-bold text-lg text-white">Dashboard Overview</h1>
          <span id="page-badge" class="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-batGold/10 text-batGold border border-batGold/20">LIVE OPS</span>
        </div>

        <div class="flex items-center gap-3">
          <button onclick="openMediaUploadModal()" class="px-3 py-1.5 bg-batCard hover:bg-batCardHover border border-batGold/40 text-batGold text-xs font-medium rounded-xl transition flex items-center gap-2">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
            <span>Upload Media</span>
          </button>

          <button id="page-action-btn" class="px-3.5 py-1.5 bg-gradient-to-r from-batGold to-batAmber text-black font-semibold text-xs rounded-xl hover:opacity-95 transition shadow-md shadow-batGold/15 flex items-center gap-2">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
            <span id="page-action-text">Add Item</span>
          </button>
        </div>
      </header>

      <!-- SCROLLABLE VIEW CONTENT -->
      <div id="main-scroll-view" class="flex-1 overflow-y-auto p-6 custom-scrollbar">
        <!-- VIEWS WILL INJECT HERE -->
        <div id="view-dashboard" class="space-y-6"></div>
        <div id="view-education" class="space-y-6 hidden"></div>
        <div id="view-extracurricular" class="space-y-6 hidden"></div>
        <div id="view-campus-life" class="space-y-6 hidden"></div>
        <div id="view-media" class="space-y-6 hidden"></div>
        <div id="view-settings" class="space-y-6 hidden"></div>
      </div>
    </main>
  </div>

  <!-- REUSABLE MEDIA UPLOAD MODAL -->
  <div id="media-upload-modal" class="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md hidden">
    <div class="bg-batCard border border-batGold/40 rounded-2xl w-full max-w-2xl p-6 shadow-2xl relative max-h-[90vh] flex flex-col">
      <div class="flex items-center justify-between pb-4 border-b border-white/10">
        <div class="flex items-center gap-2">
          <div class="p-2 rounded-lg bg-batGold/10 text-batGold">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
          </div>
          <div>
            <h3 class="font-heading font-bold text-white text-base">Media Upload System</h3>
            <p class="text-xs text-slate-400 font-mono">JPG, JPEG, PNG, WEBP, MP4, WEBM (UP TO 50MB)</p>
          </div>
        </div>
        <button onclick="closeMediaUploadModal()" class="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition">&times;</button>
      </div>

      <div class="flex-1 overflow-y-auto py-4 space-y-4 custom-scrollbar">
        <!-- HIDDEN FILE INPUT -->
        <input type="file" id="media-file-input" multiple accept=".jpg,.jpeg,.png,.webp,.mp4,.webm" class="hidden">

        <!-- DRAG AND DROP ZONE -->
        <div id="drop-zone" onclick="document.getElementById('media-file-input').click()"
          class="border-2 border-dashed border-batGold/40 hover:border-batGold rounded-2xl p-8 text-center cursor-pointer transition bg-batNavy/40 hover:bg-batNavy/70 flex flex-col items-center justify-center group select-none">
          <div class="w-16 h-16 rounded-full bg-batGold/10 text-batGold flex items-center justify-center mb-3 group-hover:scale-110 transition pointer-events-none">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
          </div>
          <p class="text-sm font-semibold text-white group-hover:text-batGold transition pointer-events-none">Drag &amp; drop photos or videos here</p>
          <p class="text-xs text-slate-400 mt-1 pointer-events-none">or <span class="text-batGold underline font-semibold">click to open File Explorer</span></p>
          <p class="text-[11px] font-mono text-slate-500 mt-3 pointer-events-none">Auto-persisted via Laravel Storage &bull; Paths recorded in PostgreSQL</p>
        </div>

        <!-- UPLOAD PROGRESS -->
        <div id="upload-progress-container" class="space-y-2 hidden">
          <div class="flex justify-between text-xs font-mono text-slate-300">
            <span id="upload-progress-status">Uploading files...</span>
            <span id="upload-progress-percent">0%</span>
          </div>
          <div class="w-full h-2 bg-batNavy rounded-full overflow-hidden border border-white/10">
            <div id="upload-progress-bar" class="h-full bg-gradient-to-r from-batGold to-batAmber w-0 transition-all duration-200"></div>
          </div>
        </div>

        <!-- SELECTED FILES STAGING / PREVIEWS -->
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-mono text-slate-400 uppercase">Selected Files Staging (<span id="staging-count">0</span>)</span>
            <button onclick="clearStaging()" id="clear-staging-btn" class="text-xs text-rose-400 hover:underline hidden">Clear All</button>
          </div>
          <div id="staging-grid" class="grid grid-cols-2 sm:grid-cols-3 gap-3"></div>
        </div>
      </div>

      <div class="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
        <button onclick="closeMediaUploadModal()" class="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition">Cancel</button>
        <button onclick="executeUpload()" id="start-upload-btn" disabled
          class="px-5 py-2 rounded-xl bg-batGold text-black font-semibold text-xs hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2">
          <span>Upload Files to Storage</span>
        </button>
      </div>
    </div>
  </div>

  <!-- CENTRAL MEDIA LIBRARY PICKER MODAL (For Education & Extracurricular) -->
  <div id="media-picker-modal" class="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md hidden">
    <div class="bg-batCard border border-batGold/40 rounded-2xl w-full max-w-4xl p-6 shadow-2xl relative max-h-[90vh] flex flex-col">
      <div class="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h3 class="font-heading font-bold text-white text-base">Select from Central Media Library</h3>
          <p class="text-xs text-slate-400 font-mono">Reuse existing photos and videos without uploading duplicates</p>
        </div>
        <button onclick="closeMediaPickerModal()" class="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition">&times;</button>
      </div>

      <div class="py-3 flex items-center gap-3">
        <input type="text" id="picker-search" oninput="filterPickerMedia()" placeholder="Search library by file name or caption..."
          class="flex-1 px-4 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-batGold">
        <select id="picker-type-filter" onchange="filterPickerMedia()" class="px-3 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          <option value="all">All Types</option>
          <option value="image">Images Only</option>
          <option value="video">Videos Only</option>
        </select>
      </div>

      <div id="picker-grid" class="flex-1 overflow-y-auto grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 p-1 custom-scrollbar"></div>

      <div class="pt-4 border-t border-white/10 flex items-center justify-between">
        <span class="text-xs font-mono text-slate-400"><span id="picker-selected-count">0</span> items selected</span>
        <div class="flex gap-2">
          <button onclick="closeMediaPickerModal()" class="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition">Cancel</button>
          <button onclick="confirmMediaPickerSelection()" class="px-5 py-2 rounded-xl bg-batGold text-black font-semibold text-xs hover:opacity-90 transition">
            Attach Selected Media
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- PREVIEW LIGHTBOX / VIDEO PLAYER MODAL -->
  <div id="preview-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md hidden">
    <div class="relative max-w-4xl w-full bg-batCard border border-white/15 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
      <div class="p-4 border-b border-white/10 flex items-center justify-between bg-batNavy">
        <div class="flex items-center gap-2">
          <span id="preview-badge" class="px-2 py-0.5 rounded text-[10px] font-mono bg-batGold/15 text-batGold border border-batGold/30">PREVIEW</span>
          <h4 id="preview-title" class="font-medium text-sm text-white truncate max-w-md">Media Preview</h4>
        </div>
        <button onclick="closePreviewModal()" class="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition">&times;</button>
      </div>
      <div id="preview-body" class="p-6 flex items-center justify-center bg-black/50 min-h-[300px] max-h-[70vh] overflow-hidden">
        <!-- Dynamic img or video injected here -->
      </div>
      <div class="p-4 border-t border-white/10 bg-batNavy text-xs text-slate-300 flex items-center justify-between">
        <p id="preview-caption" class="italic">Caption here</p>
        <span id="preview-size" class="font-mono text-slate-400">0 MB</span>
      </div>
    </div>
  </div>

  <!-- EDUCATION RECORD MODAL (ADD / EDIT) -->
  <div id="education-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md hidden">
    <div class="bg-batCard border border-batGold/40 rounded-2xl w-full max-w-2xl p-6 shadow-2xl relative max-h-[92vh] flex flex-col">
      <div class="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h3 id="education-modal-title" class="font-heading font-bold text-white text-base">Add Education Record</h3>
          <p class="text-xs text-slate-400 font-mono">Manage academic credentials and associated media</p>
        </div>
        <button onclick="closeEducationModal()" class="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition">&times;</button>
      </div>

      <form id="education-form" onsubmit="handleEducationSubmit(event)" class="flex-1 overflow-y-auto py-4 space-y-4 custom-scrollbar pr-1">
        <input type="hidden" id="edu-id">

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Degree / Program Title *</label>
            <input type="text" id="edu-title" required placeholder="e.g. Bachelor of Science in Information Technology"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Institution / College *</label>
            <input type="text" id="edu-subtitle" required placeholder="e.g. Davao Del Sur State College (DSSC)"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Academic Year / Period *</label>
            <input type="text" id="edu-year" required placeholder="e.g. 2024 — PRESENT"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Location</label>
            <input type="text" id="edu-location" placeholder="e.g. Digos City, Davao del Sur"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Education Level / Category *</label>
            <select id="edu-category" required
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
              <option value="COLLEGE">College (Bachelor's Degree / Tertiary)</option>
              <option value="HIGH_SCHOOL">High School (Senior / Junior High)</option>
              <option value="ELEMENTARY">Elementary (Primary Education)</option>
              <option value="AWARDS">College Awards (Academic Honors / Dean's Lister)</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Description / Overview</label>
          <textarea id="edu-desc" rows="3" placeholder="Brief summary of studies, focus areas, and achievements..."
            class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold"></textarea>
        </div>

        <div>
          <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Relevant Subjects / Highlights (One per line)</label>
          <textarea id="edu-highlights" rows="3" placeholder="OOP in Java&#10;Database Systems (MySQL)&#10;Web Development"
            class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:border-batGold"></textarea>
        </div>

        <!-- ATTACHED MEDIA SECTION -->
        <div class="border-t border-white/10 pt-4">
          <div class="flex items-center justify-between mb-2">
            <div>
              <span class="text-xs font-mono text-slate-300 uppercase">Attached Photos &amp; Media</span>
              <p class="text-[11px] text-slate-500">First item is the school emblem/logo; extra photos appear in the gallery lightbox</p>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="triggerFileInput('edu')" class="px-2.5 py-1 bg-batGold hover:bg-batGold/90 text-black font-semibold text-xs rounded-lg transition flex items-center gap-1.5 shadow-sm">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                <span>Upload Photo</span>
              </button>
              <button type="button" onclick="openMediaPickerFor('edu')" class="px-2.5 py-1 bg-batNavy hover:bg-batNavy/80 border border-batGold/30 text-batGold text-xs rounded-lg transition flex items-center gap-1">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <span>Pick from Library</span>
              </button>
            </div>
          </div>

          <!-- HIDDEN FILE INPUT -->
          <input type="file" id="edu-file-input" multiple accept=".jpg,.jpeg,.png,.webp,.mp4,.webm" class="hidden">

          <!-- DIRECT IN-MODAL DRAG & DROP ZONE -->
          <div id="edu-drop-zone" onclick="triggerFileInput('edu')" class="border-2 border-dashed border-batGold/30 hover:border-batGold rounded-xl p-3 text-center cursor-pointer transition bg-batNavy/30 hover:bg-batNavy/60 flex items-center justify-center gap-3 my-2 group select-none">
            <div class="w-8 h-8 rounded-lg bg-batGold/10 text-batGold flex items-center justify-center shrink-0 group-hover:scale-110 transition pointer-events-none">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
            </div>
            <div class="text-left pointer-events-none">
              <p class="text-xs font-semibold text-white">Click or drag &amp; drop photos/videos here</p>
              <p class="text-[10px] text-slate-400 font-mono">JPG, PNG, WEBP, MP4 &bull; Max 15MB images, 50MB video</p>
            </div>
          </div>

          <!-- DIRECT UPLOAD PROGRESS -->
          <div id="edu-upload-progress" class="space-y-1 mb-2 hidden">
            <div class="flex justify-between text-[11px] font-mono text-batGold">
              <span id="edu-progress-status">Uploading files...</span>
              <span id="edu-progress-percent">0%</span>
            </div>
            <div class="w-full h-1.5 bg-batNavy rounded-full overflow-hidden border border-white/10">
              <div id="edu-progress-bar" class="h-full bg-gradient-to-r from-batGold to-batAmber w-0 transition-all duration-150"></div>
            </div>
          </div>

          <div id="edu-attached-media" class="grid grid-cols-2 sm:grid-cols-4 gap-2 min-h-[60px] p-2 bg-batNavy/40 rounded-xl border border-white/5"></div>
        </div>

        <div class="flex items-center justify-between pt-2">
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" id="edu-published" checked class="rounded border-white/20 bg-batNavy text-batGold focus:ring-0">
            <span class="text-xs font-mono text-slate-300">Publish immediately on public portfolio</span>
          </label>
        </div>

        <div class="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
          <button type="button" onclick="closeEducationModal()" class="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition">Cancel</button>
          <button type="submit" class="px-5 py-2 rounded-xl bg-batGold text-black font-semibold text-xs hover:opacity-90 transition">
            Save Education Record
          </button>
        </div>
      </form>
    </div>
  </div>

  <!-- EXTRACURRICULAR RECORD MODAL (ADD / EDIT) -->
  <div id="extracurricular-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md hidden">
    <div class="bg-batCard border border-batGold/40 rounded-2xl w-full max-w-2xl p-6 shadow-2xl relative max-h-[92vh] flex flex-col">
      <div class="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h3 id="extra-modal-form-title" class="font-heading font-bold text-white text-base">Add Extracurricular Activity</h3>
          <p class="text-xs text-slate-400 font-mono">Dynamic mountaineering, outdoor, liturgical & sports chronicles</p>
        </div>
        <button onclick="closeExtracurricularModal()" class="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition">&times;</button>
      </div>

      <form id="extra-form" onsubmit="handleExtracurricularSubmit(event)" class="flex-1 overflow-y-auto py-4 space-y-4 custom-scrollbar pr-1">
        <input type="hidden" id="extra-id">

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Activity Title *</label>
            <input type="text" id="extra-title" required placeholder="e.g. Mt. Apo Summit Trek"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Subtitle / Key Feat</label>
            <input type="text" id="extra-subtitle" placeholder="e.g. Reaching the highest peak at 2,720 MASL"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Category *</label>
            <input type="text" id="extra-category" required placeholder="MOUNTAINEERING, OUTDOOR..." value="MOUNTAINEERING"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Event Date / Period</label>
            <input type="text" id="extra-year" placeholder="e.g. March 2025"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Location</label>
            <input type="text" id="extra-location" placeholder="e.g. Mt. Apo, Davao del Sur"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
        </div>

        <div>
          <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Description & Story</label>
          <textarea id="extra-desc" rows="3" placeholder="Chronicle the journey, personal growth, team camaraderie..."
            class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold"></textarea>
        </div>

        <div>
          <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Highlights / Milestones (One per line)</label>
          <textarea id="extra-highlights" rows="3" placeholder="Peak Elevation: 2,720 MASL&#10;Route: Camp Gudi-Gudi & Lake Venado&#10;White Sand Peak Sunrise"
            class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:border-batGold"></textarea>
        </div>

        <!-- ATTACHED MEDIA SECTION -->
        <div class="border-t border-white/10 pt-4">
          <div class="flex items-center justify-between mb-2">
            <div>
              <span class="text-xs font-mono text-slate-300 uppercase">Attached Photos &amp; Videos</span>
              <p class="text-[11px] text-slate-500">Add multiple images/videos for the gallery and carousel</p>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="triggerFileInput('extra')" class="px-2.5 py-1 bg-batGold hover:bg-batGold/90 text-black font-semibold text-xs rounded-lg transition flex items-center gap-1.5 shadow-sm">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                <span>Upload Media</span>
              </button>
              <button type="button" onclick="openMediaPickerFor('extra')" class="px-2.5 py-1 bg-batNavy hover:bg-batNavy/80 border border-batGold/30 text-batGold text-xs rounded-lg transition flex items-center gap-1">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <span>Pick from Library</span>
              </button>
            </div>
          </div>

          <!-- HIDDEN FILE INPUT -->
          <input type="file" id="extra-file-input" multiple accept=".jpg,.jpeg,.png,.webp,.mp4,.webm" class="hidden">

          <!-- DIRECT IN-MODAL DRAG & DROP ZONE -->
          <div id="extra-drop-zone" onclick="triggerFileInput('extra')" class="border-2 border-dashed border-batGold/30 hover:border-batGold rounded-xl p-3 text-center cursor-pointer transition bg-batNavy/30 hover:bg-batNavy/60 flex items-center justify-center gap-3 my-2 group select-none">
            <div class="w-8 h-8 rounded-lg bg-batGold/10 text-batGold flex items-center justify-center shrink-0 group-hover:scale-110 transition pointer-events-none">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
            </div>
            <div class="text-left pointer-events-none">
              <p class="text-xs font-semibold text-white">Click or drag &amp; drop photos/videos here</p>
              <p class="text-[10px] text-slate-400 font-mono">JPG, PNG, WEBP, MP4 &bull; Max 15MB images, 50MB video</p>
            </div>
          </div>

          <!-- DIRECT UPLOAD PROGRESS -->
          <div id="extra-upload-progress" class="space-y-1 mb-2 hidden">
            <div class="flex justify-between text-[11px] font-mono text-batGold">
              <span id="extra-progress-status">Uploading files...</span>
              <span id="extra-progress-percent">0%</span>
            </div>
            <div class="w-full h-1.5 bg-batNavy rounded-full overflow-hidden border border-white/10">
              <div id="extra-progress-bar" class="h-full bg-gradient-to-r from-batGold to-batAmber w-0 transition-all duration-150"></div>
            </div>
          </div>

          <div id="extra-attached-media" class="grid grid-cols-2 sm:grid-cols-4 gap-2 min-h-[60px] p-2 bg-batNavy/40 rounded-xl border border-white/5"></div>
        </div>

        <div class="flex items-center justify-between pt-2">
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" id="extra-published" checked class="rounded border-white/20 bg-batNavy text-batGold focus:ring-0">
            <span class="text-xs font-mono text-slate-300">Publish immediately on public portfolio</span>
          </label>
        </div>

        <div class="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
          <button type="button" onclick="closeExtracurricularModal()" class="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition">Cancel</button>
          <button type="submit" class="px-5 py-2 rounded-xl bg-batGold text-black font-semibold text-xs hover:opacity-90 transition">
            Save Activity
          </button>
        </div>
      </form>
    </div>
  </div>

  <!-- CAMPUS LIFE RECORD MODAL (ADD / EDIT) -->
  <div id="campus-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md hidden">
    <div class="bg-batCard border border-batGold/40 rounded-2xl w-full max-w-2xl p-6 shadow-2xl relative max-h-[92vh] flex flex-col">
      <div class="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h3 id="campus-modal-form-title" class="font-heading font-bold text-white text-base">Add Campus Life Activity</h3>
          <p class="text-xs text-slate-400 font-mono">Manage student collaborations, software defenses, and documentation milestones</p>
        </div>
        <button onclick="closeCampusLifeModal()" class="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition">&times;</button>
      </div>

      <form id="campus-form" onsubmit="handleCampusLifeSubmit(event)" class="flex-1 overflow-y-auto py-4 space-y-4 custom-scrollbar pr-1">
        <input type="hidden" id="campus-id">

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Activity Title *</label>
            <input type="text" id="campus-title" required placeholder="e.g. Collaborative Coding"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Subtitle / Sub-headline</label>
            <input type="text" id="campus-subtitle" placeholder="e.g. Brainstorming software logic, peer programming"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Category *</label>
            <input type="text" id="campus-category" required placeholder="COLLABORATIVE CODING..." value="COLLABORATIVE CODING"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Academic Year / Term</label>
            <input type="text" id="campus-year" placeholder="e.g. 2024 — PRESENT"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
          <div>
            <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Location / Venue</label>
            <input type="text" id="campus-location" placeholder="e.g. DSSC IT Computer Laboratory"
              class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
          </div>
        </div>

        <div>
          <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Description & Context</label>
          <textarea id="campus-desc" rows="3" placeholder="Describe the activity, learning experience, or project defense..."
            class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold"></textarea>
        </div>

        <div>
          <label class="block text-xs font-mono text-slate-300 uppercase mb-1">Highlights / Takeaways (One per line)</label>
          <textarea id="campus-highlights" rows="3" placeholder="Peer Programming & Pair Debugging&#10;Algorithm Optimization Discussions&#10;Hands-on IDE Development"
            class="w-full px-3.5 py-2 bg-batNavy/90 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:border-batGold"></textarea>
        </div>

        <!-- ATTACHED MEDIA SECTION -->
        <div class="border-t border-white/10 pt-4">
          <div class="flex items-center justify-between mb-2">
            <div>
              <span class="text-xs font-mono text-slate-300 uppercase">Attached Photos &amp; Videos</span>
              <p class="text-[11px] text-slate-500">Each photo/video will become an interactive slide in the Campus Life gallery card</p>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="triggerFileInput('campus')" class="px-2.5 py-1 bg-batGold hover:bg-batGold/90 text-black font-semibold text-xs rounded-lg transition flex items-center gap-1.5 shadow-sm">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                <span>Upload Media</span>
              </button>
              <button type="button" onclick="openMediaPickerFor('campus')" class="px-2.5 py-1 bg-batNavy hover:bg-batNavy/80 border border-batGold/30 text-batGold text-xs rounded-lg transition flex items-center gap-1">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <span>Pick from Library</span>
              </button>
            </div>
          </div>

          <!-- HIDDEN FILE INPUT -->
          <input type="file" id="campus-file-input" multiple accept=".jpg,.jpeg,.png,.webp,.mp4,.webm" class="hidden">

          <!-- DIRECT IN-MODAL DRAG & DROP ZONE -->
          <div id="campus-drop-zone" onclick="triggerFileInput('campus')" class="border-2 border-dashed border-batGold/30 hover:border-batGold rounded-xl p-3 text-center cursor-pointer transition bg-batNavy/30 hover:bg-batNavy/60 flex items-center justify-center gap-3 my-2 group select-none">
            <div class="w-8 h-8 rounded-lg bg-batGold/10 text-batGold flex items-center justify-center shrink-0 group-hover:scale-110 transition pointer-events-none">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
            </div>
            <div class="text-left pointer-events-none">
              <p class="text-xs font-semibold text-white">Click or drag &amp; drop photos/videos here</p>
              <p class="text-[10px] text-slate-400 font-mono">JPG, PNG, WEBP, MP4 &bull; Max 15MB images, 50MB video</p>
            </div>
          </div>

          <!-- DIRECT UPLOAD PROGRESS -->
          <div id="campus-upload-progress" class="space-y-1 mb-2 hidden">
            <div class="flex justify-between text-[11px] font-mono text-batGold">
              <span id="campus-progress-status">Uploading files...</span>
              <span id="campus-progress-percent">0%</span>
            </div>
            <div class="w-full h-1.5 bg-batNavy rounded-full overflow-hidden border border-white/10">
              <div id="campus-progress-bar" class="h-full bg-gradient-to-r from-batGold to-batAmber w-0 transition-all duration-150"></div>
            </div>
          </div>

          <div id="campus-attached-media" class="grid grid-cols-2 sm:grid-cols-4 gap-2 min-h-[60px] p-2 bg-batNavy/40 rounded-xl border border-white/5"></div>
        </div>

        <div class="flex items-center justify-between pt-2">
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" id="campus-published" checked class="rounded border-white/20 bg-batNavy text-batGold focus:ring-0">
            <span class="text-xs font-mono text-slate-300">Publish immediately on public portfolio</span>
          </label>
        </div>

        <div class="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
          <button type="button" onclick="closeCampusLifeModal()" class="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition">Cancel</button>
          <button type="submit" class="px-5 py-2 rounded-xl bg-batGold text-black font-semibold text-xs hover:opacity-90 transition">
            Save Campus Activity
          </button>
        </div>
      </form>
    </div>
  </div>

  <!-- CONFIRM DELETE DIALOG -->
  <div id="confirm-modal" class="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md hidden">
    <div class="bg-batCard border border-rose-500/40 rounded-2xl w-full max-w-sm p-6 shadow-2xl relative text-center">
      <div class="w-12 h-12 rounded-full bg-rose-500/15 text-rose-400 mx-auto flex items-center justify-center mb-3">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
      </div>
      <h3 id="confirm-title" class="font-heading font-bold text-white text-base">Confirm Deletion</h3>
      <p id="confirm-message" class="text-xs text-slate-400 mt-2">Are you sure you want to delete this record? This action cannot be undone.</p>
      <div class="flex items-center justify-center gap-3 mt-6">
        <button onclick="closeConfirmModal()" class="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition">Cancel</button>
        <button id="confirm-action-btn" class="px-5 py-2 rounded-xl bg-rose-500 text-white font-semibold text-xs hover:bg-rose-600 transition">Delete</button>
      </div>
    </div>
  </div>

  <!-- ADMIN CORE CLIENT SCRIPT -->
  <script src="/js/admin.js?v=2.6"></script>
</body>
</html>

