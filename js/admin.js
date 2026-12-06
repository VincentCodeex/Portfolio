/**
 * WayneTech Ops // Portfolio Management System
 * Admin CMS Core Client JavaScript
 */

let currentUser = null;
let currentView = 'dashboard';

// Media upload staging state
let stagedFiles = [];
let uploadTarget = null; // null for general library, or { type: 'edu'|'extra', id: null }

// Media picker state
let pickerTarget = null; // 'edu' | 'extra'
let pickerSelectedMediaIds = new Set();
let allMediaLibraryItems = [];

// Form state for content items
let currentContentAttachedMedia = {
    edu: [],    // array of media objects
    extra: [],  // array of media objects
    campus: []  // array of media objects
};

/* =========================================================
   INITIALIZATION & AUTHENTICATION
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    initAuth();
    initDropZone();
    window.addEventListener('hashchange', handleHashChange);
});

async function initAuth() {
    try {
        const res = await fetch('/api/auth/me', {
            headers: { 'Accept': 'application/json' }
        });
        if (res.ok) {
            const data = await res.json();
            if (data.authenticated && data.user) {
                currentUser = data.user;
                onAuthenticated();
                return;
            }
        }
    } catch (e) {
        console.warn('Auth check error:', e);
    }
    showLoginModal();
}

function showLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.remove('hidden');
}

function hideLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.add('hidden');
}

function setDemoCredentials(email, pass) {
    document.getElementById('login-email').value = email;
    document.getElementById('login-password').value = pass;
}

document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const remember = document.getElementById('login-remember').checked;
    const btn = document.getElementById('login-btn');

    btn.disabled = true;
    btn.innerHTML = `<svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-black" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Authenticating...`;

    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ email, password, remember })
        });
        const data = await res.json();
        if (res.ok && data.success) {
            currentUser = data.user;
            showToast('Authenticated successfully. Welcome back!', 'success');
            hideLoginModal();
            onAuthenticated();
        } else {
            showToast(data.message || (data.errors ? Object.values(data.errors).flat().join(' ') : 'Authentication failed.'), 'error');
        }
    } catch (err) {
        showToast('Network error while authenticating.', 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = `<span>Authenticate Session</span><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>`;
    }
});

function onAuthenticated() {
    document.getElementById('user-display-name').textContent = currentUser.name || 'Administrator';
    document.getElementById('user-display-email').textContent = currentUser.email || 'vincentanthony.delacruz8@gmail.com';

    const initialHash = window.location.hash.replace('#', '') || 'dashboard';
    navigate(initialHash);
}

async function handleLogout() {
    try {
        await fetch('/api/auth/logout', {
            method: 'POST',
            headers: { 'Accept': 'application/json' }
        });
    } catch (e) {}
    currentUser = null;
    showToast('Session terminated.', 'info');
    showLoginModal();
}

/* =========================================================
   NAVIGATION & ROUTING
========================================================= */
function handleHashChange() {
    const view = window.location.hash.replace('#', '') || 'dashboard';
    navigate(view, false);
}

function navigate(viewName, updateHash = true) {
    currentView = viewName;
    if (updateHash) {
        window.location.hash = viewName;
    }

    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.remove('bg-batGold/15', 'text-batGold', 'font-semibold', 'border-l-2', 'border-batGold');
        el.classList.add('text-slate-300');
    });
    const activeNav = document.getElementById(`nav-${viewName}`);
    if (activeNav) {
        activeNav.classList.add('bg-batGold/15', 'text-batGold', 'font-semibold', 'border-l-2', 'border-batGold');
        activeNav.classList.remove('text-slate-300');
    }

    const views = ['dashboard', 'education', 'extracurricular', 'campus-life', 'media', 'settings'];
    views.forEach(v => {
        const el = document.getElementById(`view-${v}`);
        if (el) el.classList.toggle('hidden', v !== viewName);
    });

    const pageTitle = document.getElementById('page-title');
    const pageBadge = document.getElementById('page-badge');
    const actionBtn = document.getElementById('page-action-btn');
    const actionText = document.getElementById('page-action-text');

    actionBtn.onclick = null;
    actionBtn.classList.remove('hidden');

    switch (viewName) {
        case 'dashboard':
            pageTitle.textContent = 'Dashboard Overview';
            pageBadge.textContent = 'SYSTEM ACTIVE';
            actionText.textContent = '+ Upload Media';
            actionBtn.onclick = () => openMediaUploadModal();
            loadDashboardData();
            break;
        case 'education':
            pageTitle.textContent = 'Education Management';
            pageBadge.textContent = 'ACADEMIC TIMELINE';
            actionText.textContent = '+ Add Education';
            actionBtn.onclick = () => openEducationModal();
            loadEducationData();
            break;
        case 'extracurricular':
            pageTitle.textContent = 'Extracurricular Activities';
            pageBadge.textContent = 'DYNAMIC CHRONICLES';
            actionText.textContent = '+ Add Activity';
            actionBtn.onclick = () => openExtracurricularModal();
            loadExtracurricularData();
            break;
        case 'campus-life':
            pageTitle.textContent = 'Campus Life Management';
            pageBadge.textContent = 'STUDENT ACTIVITIES';
            actionText.textContent = '+ Add Campus Activity';
            actionBtn.onclick = () => openCampusLifeModal();
            loadCampusLifeData();
            break;
        case 'media':
            pageTitle.textContent = 'Central Media Library';
            pageBadge.textContent = 'ASSET STORAGE';
            actionText.textContent = '+ Upload Files';
            actionBtn.onclick = () => openMediaUploadModal();
            loadMediaLibraryData();
            break;
        case 'settings':
            pageTitle.textContent = 'System Settings & Architecture';
            pageBadge.textContent = 'CONFIGURATION';
            actionBtn.classList.add('hidden');
            loadSettingsData();
            break;
        default:
            navigate('dashboard');
    }
}

/* =========================================================
   VIEW 1: DASHBOARD
========================================================= */
async function loadDashboardData() {
    const container = document.getElementById('view-dashboard');
    container.innerHTML = `<div class="text-center py-16 text-slate-400 font-mono text-sm animate-pulse">Loading dashboard telemetry...</div>`;

    try {
        const res = await fetch('/api/admin/dashboard/stats', { headers: { 'Accept': 'application/json' } });
        const data = await res.json();
        if (!data.success) throw new Error(data.message);

        const { stats, recent_uploads, recent_contents } = data;

        container.innerHTML = `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <div class="bg-batCard border border-white/10 rounded-2xl p-5 relative overflow-hidden group hover:border-batGold/40 transition">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-mono text-slate-400 uppercase">Education Records</span>
                        <div class="p-2 rounded-xl bg-batGold/10 text-batGold">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"></path></svg>
                        </div>
                    </div>
                    <div class="mt-3 flex items-baseline gap-2">
                        <span class="text-3xl font-bold font-heading text-white">${stats.education_count}</span>
                        <span class="text-xs text-emerald-400 font-mono">active</span>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-1">Timeline qualifications</p>
                </div>

                <div class="bg-batCard border border-white/10 rounded-2xl p-5 relative overflow-hidden group hover:border-batGold/40 transition">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-mono text-slate-400 uppercase">Extracurricular</span>
                        <div class="p-2 rounded-xl bg-batGold/10 text-batGold">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>
                        </div>
                    </div>
                    <div class="mt-3 flex items-baseline gap-2">
                        <span class="text-3xl font-bold font-heading text-white">${stats.extracurricular_count}</span>
                        <span class="text-xs text-emerald-400 font-mono">${stats.published_count} published</span>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-1">Mountaineering, sports, ministry</p>
                </div>

                <div class="bg-batCard border border-white/10 rounded-2xl p-5 relative overflow-hidden group hover:border-batGold/40 transition">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-mono text-slate-400 uppercase">Campus Life</span>
                        <div class="p-2 rounded-xl bg-batGold/10 text-batGold">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                        </div>
                    </div>
                    <div class="mt-3 flex items-baseline gap-2">
                        <span class="text-3xl font-bold font-heading text-white">${stats.campus_life_count || 0}</span>
                        <span class="text-xs text-emerald-400 font-mono">activities</span>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-1">Collaborative coding, defense, lab</p>
                </div>

                <div class="bg-batCard border border-white/10 rounded-2xl p-5 relative overflow-hidden group hover:border-batGold/40 transition">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-mono text-slate-400 uppercase">Media Assets</span>
                        <div class="p-2 rounded-xl bg-batGold/10 text-batGold">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        </div>
                    </div>
                    <div class="mt-3 flex items-baseline gap-2">
                        <span class="text-3xl font-bold font-heading text-white">${stats.total_media}</span>
                        <span class="text-xs text-batGold font-mono">${stats.photo_count} photos, ${stats.video_count} videos</span>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-1">Laravel Storage (${stats.total_storage_formatted})</p>
                </div>

                <div class="bg-batCard border border-white/10 rounded-2xl p-5 relative overflow-hidden group hover:border-batGold/40 transition">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-mono text-slate-400 uppercase">Database Status</span>
                        <div class="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                    </div>
                    <div class="mt-3 flex items-baseline gap-2">
                        <span class="text-2xl font-bold font-heading text-white">PostgreSQL 18</span>
                        <span class="text-xs text-emerald-400 font-mono">:5432</span>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-1">Database 'portfolio' synchronized</p>
                </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button onclick="openEducationModal()" class="p-4 bg-batCard hover:bg-batCardHover border border-white/10 hover:border-batGold/40 rounded-2xl flex items-center gap-4 transition text-left group">
                    <div class="w-12 h-12 rounded-xl bg-batGold/10 text-batGold flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                    </div>
                    <div>
                        <div class="font-semibold text-white text-sm">Add New Education</div>
                        <div class="text-xs text-slate-400">Add qualification, academic period & subjects</div>
                    </div>
                </button>

                <button onclick="openExtracurricularModal()" class="p-4 bg-batCard hover:bg-batCardHover border border-white/10 hover:border-batGold/40 rounded-2xl flex items-center gap-4 transition text-left group">
                    <div class="w-12 h-12 rounded-xl bg-batGold/10 text-batGold flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>
                    </div>
                    <div>
                        <div class="font-semibold text-white text-sm">Add Extracurricular Feat</div>
                        <div class="text-xs text-slate-400">Upload expedition photos, story & location</div>
                    </div>
                </button>

                <button onclick="openCampusLifeModal()" class="p-4 bg-batCard hover:bg-batCardHover border border-white/10 hover:border-batGold/40 rounded-2xl flex items-center gap-4 transition text-left group">
                    <div class="w-12 h-12 rounded-xl bg-batGold/10 text-batGold flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                    </div>
                    <div>
                        <div class="font-semibold text-white text-sm">Add Campus Life</div>
                        <div class="text-xs text-slate-400">Collaborative coding, defense, lab sessions</div>
                    </div>
                </button>

                <button onclick="openMediaUploadModal()" class="p-4 bg-batCard hover:bg-batCardHover border border-white/10 hover:border-batGold/40 rounded-2xl flex items-center gap-4 transition text-left group">
                    <div class="w-12 h-12 rounded-xl bg-batGold/10 text-batGold flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                    </div>
                    <div>
                        <div class="font-semibold text-white text-sm">Bulk Media Upload</div>
                        <div class="text-xs text-slate-400">Multi-file drag-and-drop up to 50MB per file</div>
                    </div>
                </button>
            </div>

            <div class="bg-batCard border border-white/10 rounded-2xl p-5">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center gap-2">
                        <span class="w-2 h-2 rounded-full bg-batGold"></span>
                        <h3 class="font-heading font-bold text-white text-sm uppercase tracking-wide">Recent Media Uploads</h3>
                    </div>
                    <button onclick="navigate('media')" class="text-xs text-batGold hover:underline font-mono">View All Media &rarr;</button>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3">
                    ${recent_uploads.map(m => `
                        <div onclick="openPreviewModal(${JSON.stringify(m).replace(/"/g, '&quot;')})"
                            class="aspect-square rounded-xl bg-batNavy border border-white/10 overflow-hidden relative group cursor-pointer hover:border-batGold/50 transition">
                            ${m.media_type === 'video' 
                                ? `<div class="w-full h-full flex flex-col items-center justify-center bg-batNavy text-batGold"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span class="text-[9px] font-mono mt-1">MP4</span></div>` 
                                : `<img src="${m.url}" alt="${m.caption || m.file_name}" class="w-full h-full object-cover group-hover:scale-110 transition duration-300">`
                            }
                            <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center p-1 text-center">
                                <span class="text-[10px] text-white line-clamp-2">${m.caption || m.file_name}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="bg-batCard border border-white/10 rounded-2xl p-5">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center gap-2">
                        <span class="w-2 h-2 rounded-full bg-batGold"></span>
                        <h3 class="font-heading font-bold text-white text-sm uppercase tracking-wide">Recent Content Items</h3>
                    </div>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left text-xs">
                        <thead>
                            <tr class="border-b border-white/10 text-slate-400 font-mono uppercase">
                                <th class="pb-3 font-medium">Record Title</th>
                                <th class="pb-3 font-medium">Section</th>
                                <th class="pb-3 font-medium">Category</th>
                                <th class="pb-3 font-medium">Period / Year</th>
                                <th class="pb-3 font-medium">Status</th>
                                <th class="pb-3 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-white/5">
                            ${recent_contents.map(c => `
                                <tr class="hover:bg-white/[0.02] transition">
                                    <td class="py-3 font-medium text-white">${c.title}</td>
                                    <td class="py-3 font-mono capitalize text-slate-300">${c.section}</td>
                                    <td class="py-3"><span class="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-batGold border border-batGold/20">${c.category || 'GENERAL'}</span></td>
                                    <td class="py-3 text-slate-400 font-mono">${c.academic_year || '—'}</td>
                                    <td class="py-3">
                                        <span class="px-2 py-0.5 rounded-full text-[10px] font-mono ${c.is_published ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}">
                                            ${c.is_published ? 'PUBLISHED' : 'DRAFT'}
                                        </span>
                                    </td>
                                    <td class="py-3 text-right">
                                        <button onclick="navigate('${c.section}')" class="text-batGold hover:underline font-mono">Manage &rarr;</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    } catch (err) {
        container.innerHTML = `<div class="p-6 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-400 text-sm">Failed to load dashboard telemetry: ${err.message}</div>`;
    }
}

/* =========================================================
   VIEW 2: EDUCATION MANAGEMENT
========================================================= */
async function loadEducationData(search = '', category = '', published = '') {
    const container = document.getElementById('view-education');
    container.innerHTML = `
        <div class="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div class="flex items-center gap-2 w-full sm:w-auto flex-wrap">
                <input type="text" id="edu-search-input" value="${search}" placeholder="Search education title or subjects..."
                    class="px-4 py-2 bg-batCard border border-white/10 rounded-xl text-white text-xs w-full sm:w-64 focus:outline-none focus:border-batGold">
                <select id="edu-category-filter" class="px-3 py-2 bg-batCard border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
                    <option value="">All Categories</option>
                    <option value="COLLEGE" ${category === 'COLLEGE' ? 'selected' : ''}>College</option>
                    <option value="HIGH_SCHOOL" ${category === 'HIGH_SCHOOL' ? 'selected' : ''}>High School</option>
                    <option value="ELEMENTARY" ${category === 'ELEMENTARY' ? 'selected' : ''}>Elementary</option>
                    <option value="AWARDS" ${category === 'AWARDS' ? 'selected' : ''}>College Awards</option>
                </select>
                <select id="edu-status-filter" class="px-3 py-2 bg-batCard border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
                    <option value="">All Statuses</option>
                    <option value="true" ${published === 'true' ? 'selected' : ''}>Published Only</option>
                    <option value="false" ${published === 'false' ? 'selected' : ''}>Drafts Only</option>
                </select>
                <button onclick="filterEducation()" class="px-3 py-2 bg-batGold/10 border border-batGold/30 text-batGold text-xs rounded-xl hover:bg-batGold/20 transition">Filter</button>
            </div>
            <button onclick="openEducationModal()" class="px-4 py-2 bg-gradient-to-r from-batGold to-batAmber text-black font-semibold text-xs rounded-xl hover:opacity-95 transition flex items-center gap-1.5 shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                <span>Add Education Record</span>
            </button>
        </div>

        <div id="edu-records-list" class="space-y-4">
            <div class="text-center py-16 text-slate-400 font-mono text-sm animate-pulse">Loading academic records...</div>
        </div>
    `;

    try {
        let url = '/api/admin/education';
        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (category) params.append('category', category);
        if (published) params.append('published', published);
        if (params.toString()) url += `?${params.toString()}`;

        const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
        const json = await res.json();
        const records = json.data.data || json.data;

        const listEl = document.getElementById('edu-records-list');
        if (!records || records.length === 0) {
            listEl.innerHTML = `
                <div class="p-12 text-center bg-batCard border border-white/10 rounded-2xl">
                    <p class="text-sm text-slate-400">No education records found.</p>
                    <button onclick="openEducationModal()" class="mt-3 px-4 py-1.5 bg-batGold text-black font-semibold text-xs rounded-xl">Add First Record</button>
                </div>
            `;
            return;
        }

        const getCategoryBadgeClass = (cat) => {
            const c = (cat || '').toUpperCase();
            if (c.includes('HIGH') || c.includes('SECONDARY')) return 'bg-sky-500/10 text-sky-400 border-sky-500/20';
            if (c.includes('ELEM') || c.includes('PRIMARY')) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
            if (c.includes('AWARD') || c.includes('HONOR')) return 'bg-pink-500/10 text-pink-400 border-pink-500/20';
            return 'bg-batGold/10 text-batGold border-batGold/20';
        };

        listEl.innerHTML = records.map(r => `
            <div class="bg-batCard border border-white/10 hover:border-batGold/30 rounded-2xl p-5 transition space-y-4">
                <div class="flex flex-col sm:flex-row items-start justify-between gap-4">
                    <div class="flex items-start gap-4">
                        <div class="w-14 h-14 rounded-2xl bg-batNavy border border-white/10 overflow-hidden shrink-0 flex items-center justify-center">
                            ${r.primary_media 
                                ? `<img src="${r.primary_media.url}" alt="${r.title}" class="w-full h-full object-contain p-1.5">` 
                                : (r.media && r.media.length > 0 
                                    ? `<img src="${r.media[0].url}" alt="${r.title}" class="w-full h-full object-contain p-1.5">` 
                                    : `<svg class="w-7 h-7 text-batGold/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"></path></svg>`)
                            }
                        </div>
                        <div>
                            <div class="flex items-center gap-2 flex-wrap">
                                <span class="px-2 py-0.5 rounded font-mono text-[10px] border font-bold ${getCategoryBadgeClass(r.category)}">${r.category || 'COLLEGE'}</span>
                                <span class="text-xs text-slate-400 font-mono">${r.academic_year || 'Current'}</span>
                                ${r.location ? `<span class="text-xs text-slate-500 font-mono">&bull; ${r.location}</span>` : ''}
                            </div>
                            <h3 class="text-base font-bold text-white mt-1">${r.title}</h3>
                            <h4 class="text-xs text-slate-300 font-medium">${r.subtitle || ''}</h4>
                            ${r.description ? `<p class="text-xs text-slate-400 mt-2 line-clamp-2">${r.description}</p>` : ''}
                        </div>
                    </div>

                    <div class="flex items-center gap-2 self-end sm:self-start">
                        <button onclick="togglePublishEducation(${r.id})" 
                            class="px-2.5 py-1 rounded-lg text-xs font-mono transition ${r.is_published ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-slate-700/50 text-slate-400 border border-white/10'}">
                            ${r.is_published ? 'PUBLISHED' : 'DRAFT'}
                        </button>
                        <button onclick="editEducation(${r.id})" class="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition" title="Edit">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                        </button>
                        <button type="button" data-id="${r.id}" data-title="${escAttr(r.title)}" onclick="confirmDeleteEducation(this.dataset.id, this.dataset.title)" class="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 transition" title="Delete">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                    </div>
                </div>

                ${r.highlights && r.highlights.length > 0 ? `
                    <div class="flex items-center gap-1.5 flex-wrap pt-2 border-t border-white/5">
                        <span class="text-[10px] font-mono text-slate-500 uppercase mr-1">Study Focus / Milestones:</span>
                        ${r.highlights.map(h => `<span class="px-2 py-0.5 rounded-md bg-white/5 text-[11px] text-slate-300 font-mono">${h}</span>`).join('')}
                    </div>
                ` : ''}

                ${r.media && r.media.length > 0 ? `
                    <div class="flex items-center gap-2 overflow-x-auto pt-2 border-t border-white/5">
                        <span class="text-[10px] font-mono text-slate-500 uppercase shrink-0">Media (${r.media.length}):</span>
                        ${r.media.map(m => `
                            <div onclick="openPreviewModal(${JSON.stringify(m).replace(/"/g, '&quot;')})" 
                                class="w-10 h-10 rounded-lg bg-batNavy border border-white/10 overflow-hidden shrink-0 cursor-pointer hover:border-batGold transition relative" title="${m.caption || m.file_name}">
                                ${m.media_type === 'video' 
                                    ? `<div class="w-full h-full flex items-center justify-center text-batGold"><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>`
                                    : `<img src="${m.url}" class="w-full h-full object-cover">`
                                }
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `).join('');
    } catch (err) {
        document.getElementById('edu-records-list').innerHTML = `<div class="p-6 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-400 text-sm">Failed to load education records: ${err.message}</div>`;
    }
}

function filterEducation() {
    const search = document.getElementById('edu-search-input').value.trim();
    const category = document.getElementById('edu-category-filter').value;
    const published = document.getElementById('edu-status-filter').value;
    loadEducationData(search, category, published);
}

/* =========================================================
   VIEW 3: EXTRACURRICULAR MANAGEMENT
========================================================= */
async function loadExtracurricularData(search = '', category = '', published = '') {
    const container = document.getElementById('view-extracurricular');
    container.innerHTML = `
        <div class="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div class="flex items-center gap-2 w-full sm:w-auto flex-wrap">
                <input type="text" id="extra-search-input" value="${search}" placeholder="Search activities, locations, stories..."
                    class="px-4 py-2 bg-batCard border border-white/10 rounded-xl text-white text-xs w-full sm:w-64 focus:outline-none focus:border-batGold">
                <select id="extra-category-filter" class="px-3 py-2 bg-batCard border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
                    <option value="">All Categories</option>
                    <option value="MOUNTAINEERING" ${category === 'MOUNTAINEERING' ? 'selected' : ''}>Mountaineering</option>
                    <option value="OUTDOOR" ${category === 'OUTDOOR' ? 'selected' : ''}>Outdoor Adventure</option>
                    <option value="LITURGICAL" ${category === 'LITURGICAL' ? 'selected' : ''}>Liturgical Ministry</option>
                    <option value="SPORTS" ${category === 'SPORTS' ? 'selected' : ''}>Sports</option>
                    <option value="COMMUNITY" ${category === 'COMMUNITY' ? 'selected' : ''}>Community Outreach</option>
                    <option value="AGRICULTURE" ${category === 'AGRICULTURE' ? 'selected' : ''}>Agriculture & Farm</option>
                </select>
                <select id="extra-status-filter" class="px-3 py-2 bg-batCard border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
                    <option value="">All Statuses</option>
                    <option value="true" ${published === 'true' ? 'selected' : ''}>Published Only</option>
                    <option value="false" ${published === 'false' ? 'selected' : ''}>Drafts Only</option>
                </select>
                <button onclick="filterExtracurricular()" class="px-3 py-2 bg-batGold/10 border border-batGold/30 text-batGold text-xs rounded-xl hover:bg-batGold/20 transition">Filter</button>
            </div>
            <button onclick="openExtracurricularModal()" class="px-4 py-2 bg-gradient-to-r from-batGold to-batAmber text-black font-semibold text-xs rounded-xl hover:opacity-95 transition flex items-center gap-1.5 shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                <span>Add Extracurricular Activity</span>
            </button>
        </div>

        <div id="extra-records-list" class="space-y-4">
            <div class="text-center py-16 text-slate-400 font-mono text-sm animate-pulse">Loading activities...</div>
        </div>
    `;

    try {
        let url = '/api/admin/extracurricular';
        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (category) params.append('category', category);
        if (published) params.append('published', published);
        if (params.toString()) url += `?${params.toString()}`;

        const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
        const json = await res.json();
        const records = json.data.data || json.data;

        const listEl = document.getElementById('extra-records-list');
        if (!records || records.length === 0) {
            listEl.innerHTML = `
                <div class="p-12 text-center bg-batCard border border-white/10 rounded-2xl">
                    <p class="text-sm text-slate-400">No extracurricular activities found.</p>
                    <button onclick="openExtracurricularModal()" class="mt-3 px-4 py-1.5 bg-batGold text-black font-semibold text-xs rounded-xl">Add First Activity</button>
                </div>
            `;
            return;
        }

        listEl.innerHTML = records.map(r => `
            <div class="bg-batCard border border-white/10 hover:border-batGold/30 rounded-2xl p-5 transition space-y-4">
                <div class="flex flex-col sm:flex-row items-start justify-between gap-4">
                    <div class="flex items-start gap-4">
                        <div class="w-16 h-16 rounded-2xl bg-batNavy border border-white/10 overflow-hidden shrink-0 relative group">
                            ${r.primary_media 
                                ? (r.primary_media.media_type === 'video' 
                                    ? `<div class="w-full h-full flex flex-col items-center justify-center text-batGold"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span class="text-[8px] font-mono">VIDEO</span></div>` 
                                    : `<img src="${r.primary_media.url}" alt="${r.title}" class="w-full h-full object-cover">`)
                                : (r.media && r.media.length > 0 
                                    ? `<img src="${r.media[0].url}" alt="${r.title}" class="w-full h-full object-cover">` 
                                    : `<div class="w-full h-full flex items-center justify-center text-slate-600"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg></div>`)
                            }
                        </div>
                        <div>
                            <div class="flex items-center gap-2 flex-wrap">
                                <span class="px-2 py-0.5 rounded bg-batGold/10 text-batGold font-mono text-[10px] border border-batGold/20 font-bold">${r.category}</span>
                                <span class="text-xs text-slate-400 font-mono">${r.academic_year || 'Event'}</span>
                                ${r.location ? `<span class="text-xs text-slate-400 font-mono flex items-center gap-1"><svg class="w-3 h-3 text-batGold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>${r.location}</span>` : ''}
                            </div>
                            <h3 class="text-base font-bold text-white mt-1">${r.title}</h3>
                            <h4 class="text-xs text-slate-300 font-medium">${r.subtitle || ''}</h4>
                            ${r.description ? `<p class="text-xs text-slate-400 mt-2 line-clamp-2">${r.description}</p>` : ''}
                        </div>
                    </div>

                    <div class="flex items-center gap-2 self-end sm:self-start">
                        <button onclick="togglePublishExtracurricular(${r.id})" 
                            class="px-2.5 py-1 rounded-lg text-xs font-mono transition ${r.is_published ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-slate-700/50 text-slate-400 border border-white/10'}">
                            ${r.is_published ? 'PUBLISHED' : 'DRAFT'}
                        </button>
                        <button onclick="editExtracurricular(${r.id})" class="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition" title="Edit">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                        </button>
                        <button type="button" data-id="${r.id}" data-title="${escAttr(r.title)}" onclick="confirmDeleteExtracurricular(this.dataset.id, this.dataset.title)" class="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 transition" title="Delete">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                    </div>
                </div>

                ${r.highlights && r.highlights.length > 0 ? `
                    <div class="flex items-center gap-1.5 flex-wrap pt-2 border-t border-white/5">
                        <span class="text-[10px] font-mono text-slate-500 uppercase mr-1">Milestones:</span>
                        ${r.highlights.map(h => `<span class="px-2 py-0.5 rounded-md bg-white/5 text-[11px] text-slate-300 font-mono">${h}</span>`).join('')}
                    </div>
                ` : ''}

                ${r.media && r.media.length > 0 ? `
                    <div class="flex items-center gap-2 overflow-x-auto pt-2 border-t border-white/5">
                        <span class="text-[10px] font-mono text-slate-500 uppercase shrink-0">Gallery (${r.media.length}):</span>
                        ${r.media.map(m => `
                            <div onclick="openPreviewModal(${JSON.stringify(m).replace(/"/g, '&quot;')})" 
                                class="w-12 h-12 rounded-lg bg-batNavy border border-white/10 overflow-hidden shrink-0 cursor-pointer hover:border-batGold transition relative" title="${m.caption || m.file_name}">
                                ${m.media_type === 'video' 
                                    ? `<div class="w-full h-full flex flex-col items-center justify-center text-batGold"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span class="text-[7px] font-mono">VIDEO</span></div>`
                                    : `<img src="${m.url}" class="w-full h-full object-cover">`
                                }
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `).join('');
    } catch (err) {
        document.getElementById('extra-records-list').innerHTML = `<div class="p-6 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-400 text-sm">Failed to load activities: ${err.message}</div>`;
    }
}

function filterExtracurricular() {
    const search = document.getElementById('extra-search-input').value.trim();
    const category = document.getElementById('extra-category-filter').value;
    const published = document.getElementById('extra-status-filter').value;
    loadExtracurricularData(search, category, published);
}

/* =========================================================
   VIEW 3B: CAMPUS LIFE MANAGEMENT
========================================================= */
async function loadCampusLifeData(search = '', category = '', published = '') {
    const container = document.getElementById('view-campus-life');
    container.innerHTML = `
        <div class="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div class="flex items-center gap-2 w-full sm:w-auto flex-wrap">
                <input type="text" id="campus-search-input" value="${search}" placeholder="Search campus activities, lab, defense..."
                    class="px-4 py-2 bg-batCard border border-white/10 rounded-xl text-white text-xs w-full sm:w-64 focus:outline-none focus:border-batGold">
                <select id="campus-category-filter" class="px-3 py-2 bg-batCard border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
                    <option value="">All Categories</option>
                    <option value="COLLABORATIVE CODING" ${category === 'COLLABORATIVE CODING' ? 'selected' : ''}>Collaborative Coding</option>
                    <option value="SYSTEM DEFENSE" ${category === 'SYSTEM DEFENSE' ? 'selected' : ''}>System Defense</option>
                    <option value="SYSTEM PAPER WORKS" ${category === 'SYSTEM PAPER WORKS' ? 'selected' : ''}>System Paper Works</option>
                    <option value="SYSTEM DOCUMENTATION" ${category === 'SYSTEM DOCUMENTATION' ? 'selected' : ''}>System Documentation</option>
                    <option value="IT LABORATORY" ${category === 'IT LABORATORY' ? 'selected' : ''}>IT Laboratory</option>
                </select>
                <select id="campus-status-filter" class="px-3 py-2 bg-batCard border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-batGold">
                    <option value="">All Statuses</option>
                    <option value="true" ${published === 'true' ? 'selected' : ''}>Published Only</option>
                    <option value="false" ${published === 'false' ? 'selected' : ''}>Drafts Only</option>
                </select>
                <button onclick="filterCampusLife()" class="px-3 py-2 bg-batGold/10 border border-batGold/30 text-batGold text-xs rounded-xl hover:bg-batGold/20 transition">Filter</button>
            </div>
            <button onclick="openCampusLifeModal()" class="px-4 py-2 bg-gradient-to-r from-batGold to-batAmber text-black font-semibold text-xs rounded-xl hover:opacity-95 transition flex items-center gap-1.5 shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                <span>Add Campus Activity</span>
            </button>
        </div>

        <div id="campus-records-list" class="space-y-4">
            <div class="text-center py-16 text-slate-400 font-mono text-sm animate-pulse">Loading campus activities...</div>
        </div>
    `;

    try {
        let url = '/api/admin/campus-life';
        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (category) params.append('category', category);
        if (published) params.append('published', published);
        if (params.toString()) url += `?${params.toString()}`;

        const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
        const json = await res.json();
        const records = json.data.data || json.data;

        const listEl = document.getElementById('campus-records-list');
        if (!records || records.length === 0) {
            listEl.innerHTML = `
                <div class="p-12 text-center bg-batCard border border-white/10 rounded-2xl">
                    <p class="text-sm text-slate-400">No campus life activities found.</p>
                    <button onclick="openCampusLifeModal()" class="mt-3 px-4 py-1.5 bg-batGold text-black font-semibold text-xs rounded-xl">Add First Campus Activity</button>
                </div>
            `;
            return;
        }

        listEl.innerHTML = records.map(r => `
            <div class="bg-batCard border border-white/10 hover:border-batGold/30 rounded-2xl p-5 transition space-y-4">
                <div class="flex flex-col sm:flex-row items-start justify-between gap-4">
                    <div class="flex items-start gap-4">
                        <div class="w-16 h-16 rounded-2xl bg-batNavy border border-white/10 overflow-hidden shrink-0 relative group">
                            ${r.primary_media 
                                ? (r.primary_media.media_type === 'video' 
                                    ? `<div class="w-full h-full flex flex-col items-center justify-center text-batGold"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span class="text-[8px] font-mono">VIDEO</span></div>` 
                                    : `<img src="${r.primary_media.url}" alt="${r.title}" class="w-full h-full object-cover">`)
                                : (r.media && r.media.length > 0 
                                    ? `<img src="${r.media[0].url}" alt="${r.title}" class="w-full h-full object-cover">` 
                                    : `<div class="w-full h-full flex items-center justify-center text-slate-600"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg></div>`)
                            }
                        </div>
                        <div>
                            <div class="flex items-center gap-2 flex-wrap">
                                <span class="px-2 py-0.5 rounded bg-batGold/10 text-batGold font-mono text-[10px] border border-batGold/20 font-bold">${r.category}</span>
                                <span class="text-xs text-slate-400 font-mono">${r.academic_year || 'Academic Year'}</span>
                                ${r.location ? `<span class="text-xs text-slate-400 font-mono flex items-center gap-1"><svg class="w-3 h-3 text-batGold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>${r.location}</span>` : ''}
                            </div>
                            <h3 class="text-base font-bold text-white mt-1">${r.title}</h3>
                            <h4 class="text-xs text-slate-300 font-medium">${r.subtitle || ''}</h4>
                            ${r.description ? `<p class="text-xs text-slate-400 mt-2 line-clamp-2">${r.description}</p>` : ''}
                        </div>
                    </div>

                    <div class="flex items-center gap-2 self-end sm:self-start">
                        <button onclick="togglePublishCampusLife(${r.id})" 
                            class="px-2.5 py-1 rounded-lg text-xs font-mono transition ${r.is_published ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-slate-700/50 text-slate-400 border border-white/10'}">
                            ${r.is_published ? 'PUBLISHED' : 'DRAFT'}
                        </button>
                        <button onclick="editCampusLife(${r.id})" class="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition" title="Edit">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                        </button>
                        <button type="button" data-id="${r.id}" data-title="${escAttr(r.title)}" onclick="confirmDeleteCampusLife(this.dataset.id, this.dataset.title)" class="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 transition" title="Delete">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                    </div>
                </div>

                ${r.highlights && r.highlights.length > 0 ? `
                    <div class="flex items-center gap-1.5 flex-wrap pt-2 border-t border-white/5">
                        <span class="text-[10px] font-mono text-slate-500 uppercase mr-1">Highlights:</span>
                        ${r.highlights.map(h => `<span class="px-2 py-0.5 rounded-md bg-white/5 text-[11px] text-slate-300 font-mono">${h}</span>`).join('')}
                    </div>
                ` : ''}

                ${r.media && r.media.length > 0 ? `
                    <div class="flex items-center gap-2 overflow-x-auto pt-2 border-t border-white/5">
                        <span class="text-[10px] font-mono text-slate-500 uppercase shrink-0">Slides (${r.media.length}):</span>
                        ${r.media.map(m => `
                            <div onclick="openPreviewModal(${JSON.stringify(m).replace(/"/g, '&quot;')})" 
                                class="w-12 h-12 rounded-lg bg-batNavy border border-white/10 overflow-hidden shrink-0 cursor-pointer hover:border-batGold transition relative" title="${m.caption || m.file_name}">
                                ${m.media_type === 'video' 
                                    ? `<div class="w-full h-full flex flex-col items-center justify-center text-batGold"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span class="text-[7px] font-mono">VIDEO</span></div>`
                                    : `<img src="${m.url}" class="w-full h-full object-cover">`
                                }
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `).join('');
    } catch (err) {
        document.getElementById('campus-records-list').innerHTML = `<div class="p-6 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-400 text-sm">Failed to load campus activities: ${err.message}</div>`;
    }
}

function filterCampusLife() {
    const search = document.getElementById('campus-search-input').value.trim();
    const category = document.getElementById('campus-category-filter').value;
    const published = document.getElementById('campus-status-filter').value;
    loadCampusLifeData(search, category, published);
}

/* =========================================================
   VIEW 4: MEDIA LIBRARY
========================================================= */
let mediaLibraryFilter = 'all';
let mediaLibrarySearch = '';
let mediaLibraryUnused = false;

async function loadMediaLibraryData() {
    const container = document.getElementById('view-media');
    container.innerHTML = `
        <div class="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div class="flex items-center gap-2 w-full sm:w-auto flex-wrap">
                <input type="text" id="media-search-input" value="${mediaLibrarySearch}" placeholder="Search file name or caption..."
                    class="px-4 py-2 bg-batCard border border-white/10 rounded-xl text-white text-xs w-full sm:w-64 focus:outline-none focus:border-batGold">
                <div class="flex bg-batCard p-1 rounded-xl border border-white/10 text-xs font-mono">
                    <button onclick="setMediaFilter('all')" class="px-3 py-1 rounded-lg transition ${mediaLibraryFilter === 'all' ? 'bg-batGold text-black font-semibold' : 'text-slate-300 hover:text-white'}">All</button>
                    <button onclick="setMediaFilter('image')" class="px-3 py-1 rounded-lg transition ${mediaLibraryFilter === 'image' ? 'bg-batGold text-black font-semibold' : 'text-slate-300 hover:text-white'}">Images</button>
                    <button onclick="setMediaFilter('video')" class="px-3 py-1 rounded-lg transition ${mediaLibraryFilter === 'video' ? 'bg-batGold text-black font-semibold' : 'text-slate-300 hover:text-white'}">Videos</button>
                </div>
                <label class="flex items-center gap-2 cursor-pointer text-xs text-slate-300 px-2">
                    <input type="checkbox" id="media-unused-chk" onchange="toggleMediaUnused(this.checked)" ${mediaLibraryUnused ? 'checked' : ''} class="rounded border-white/20 bg-batNavy text-batGold focus:ring-0">
                    <span>Unlinked Only</span>
                </label>
                <button onclick="applyMediaFilters()" class="px-3 py-2 bg-batGold/10 border border-batGold/30 text-batGold text-xs rounded-xl hover:bg-batGold/20 transition">Apply</button>
            </div>

            <button onclick="openMediaUploadModal()" class="px-4 py-2 bg-gradient-to-r from-batGold to-batAmber text-black font-semibold text-xs rounded-xl hover:opacity-95 transition flex items-center gap-1.5 shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                <span>Upload New Files</span>
            </button>
        </div>

        <div id="media-grid-container" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div class="col-span-full text-center py-16 text-slate-400 font-mono text-sm animate-pulse">Scanning media library...</div>
        </div>
    `;

    try {
        let url = '/api/admin/media?per_page=60';
        if (mediaLibrarySearch) url += `&search=${encodeURIComponent(mediaLibrarySearch)}`;
        if (mediaLibraryFilter !== 'all') url += `&type=${mediaLibraryFilter}`;
        if (mediaLibraryUnused) url += `&unassigned=1`;

        const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
        const json = await res.json();
        const items = json.data.data || json.data;

        const grid = document.getElementById('media-grid-container');
        if (!items || items.length === 0) {
            grid.innerHTML = `
                <div class="col-span-full p-12 text-center bg-batCard border border-white/10 rounded-2xl">
                    <p class="text-sm text-slate-400">No media assets found matching the criteria.</p>
                    <button onclick="openMediaUploadModal()" class="mt-3 px-4 py-1.5 bg-batGold text-black font-semibold text-xs rounded-xl">Upload New Media</button>
                </div>
            `;
            return;
        }

        grid.innerHTML = items.map(m => `
            <div class="bg-batCard border border-white/10 hover:border-batGold/50 rounded-2xl overflow-hidden group transition flex flex-col">
                <div onclick="openPreviewModal(${JSON.stringify(m).replace(/"/g, '&quot;')})"
                    class="aspect-video sm:aspect-square bg-batNavy relative cursor-pointer overflow-hidden flex items-center justify-center">
                    ${m.media_type === 'video'
                        ? `<div class="flex flex-col items-center justify-center text-batGold p-3 text-center"><svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span class="text-[9px] font-mono mt-1 font-bold">VIDEO</span></div>`
                        : `<img src="${m.url}" alt="${m.caption || m.file_name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">`
                    }
                    <div class="absolute top-2 left-2">
                        <span class="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${m.media_type === 'video' ? 'bg-purple-600/80 text-white' : 'bg-batGold/90 text-black'}">${m.media_type}</span>
                    </div>
                    <div class="absolute bottom-2 right-2">
                        <span class="px-1.5 py-0.5 rounded text-[9px] font-mono bg-black/70 text-slate-300">${m.formatted_size}</span>
                    </div>
                </div>

                <div class="p-3 flex-1 flex flex-col justify-between">
                    <div>
                        <div class="text-xs font-medium text-white truncate" title="${m.caption || m.file_name}">${m.caption || m.file_name}</div>
                        <div class="text-[10px] text-slate-500 font-mono truncate mt-0.5" title="${m.file_name}">${m.file_name}</div>
                        ${m.content ? `
                            <div class="mt-1 flex items-center gap-1 text-[10px] text-batGold font-mono truncate" title="Linked to: ${m.content.title}">
                                <span class="w-1.5 h-1.5 rounded-full bg-batGold"></span>
                                <span class="truncate">${m.content.title}</span>
                            </div>
                        ` : `
                            <div class="mt-1 text-[10px] text-slate-500 font-mono italic">Unassigned</div>
                        `}
                    </div>

                    <div class="pt-2 mt-2 border-t border-white/5 flex items-center justify-between">
                        <button type="button" data-id="${m.id}" data-caption="${escAttr(m.caption || '')}" onclick="promptEditCaption(this.dataset.id, this.dataset.caption)" class="text-[11px] text-slate-400 hover:text-white transition">Edit Caption</button>
                        <button type="button" data-id="${m.id}" data-filename="${escAttr(m.file_name)}" onclick="confirmDeleteMedia(this.dataset.id, this.dataset.filename)" class="text-[11px] text-rose-400 hover:underline transition">Delete</button>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (err) {
        document.getElementById('media-grid-container').innerHTML = `<div class="col-span-full p-6 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-400 text-sm">Failed to load media library: ${err.message}</div>`;
    }
}

function setMediaFilter(type) {
    mediaLibraryFilter = type;
    loadMediaLibraryData();
}

function toggleMediaUnused(checked) {
    mediaLibraryUnused = checked;
    loadMediaLibraryData();
}

function applyMediaFilters() {
    mediaLibrarySearch = document.getElementById('media-search-input').value.trim();
    loadMediaLibraryData();
}

async function promptEditCaption(id, currentCaption) {
    const newCaption = prompt("Update caption / description for this media item:", currentCaption);
    if (newCaption === null) return;

    try {
        const res = await fetch(`/api/admin/media/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ caption: newCaption })
        });
        const data = await res.json();
        if (res.ok && data.success) {
            showToast('Caption updated.', 'success');
            loadMediaLibraryData();
        } else {
            showToast(data.message || 'Failed to update caption.', 'error');
        }
    } catch (e) {
        showToast('Network error.', 'error');
    }
}

/* =========================================================
   VIEW 5: SETTINGS & SYSTEM ARCHITECTURE
========================================================= */
function loadSettingsData() {
    const container = document.getElementById('view-settings');
    container.innerHTML = `
        <div class="max-w-4xl space-y-6">
            <div class="bg-batCard border border-white/10 rounded-2xl p-6 space-y-4">
                <div class="flex items-center gap-3">
                    <div class="p-2.5 rounded-xl bg-batGold/10 text-batGold">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                    </div>
                    <div>
                        <h3 class="font-heading font-bold text-white text-base">Backend & Database Infrastructure</h3>
                        <p class="text-xs text-slate-400 font-mono">Real-time status of PostgreSQL, Laravel Storage, and APIs</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                    <div class="p-4 bg-batNavy/60 rounded-xl border border-white/5 space-y-2">
                        <div class="text-slate-400 uppercase text-[11px]">Database Connection</div>
                        <div class="flex items-center justify-between text-white">
                            <span>Engine:</span>
                            <span class="text-emerald-400 font-bold">PostgreSQL 18.6</span>
                        </div>
                        <div class="flex items-center justify-between text-white">
                            <span>Host & Port:</span>
                            <span>127.0.0.1:5432</span>
                        </div>
                        <div class="flex items-center justify-between text-white">
                            <span>Database:</span>
                            <span class="text-batGold font-bold">portfolio</span>
                        </div>
                        <div class="flex items-center justify-between text-white">
                            <span>Driver:</span>
                            <span>pgsql (PDO)</span>
                        </div>
                    </div>

                    <div class="p-4 bg-batNavy/60 rounded-xl border border-white/5 space-y-2">
                        <div class="text-slate-400 uppercase text-[11px]">Storage & Filesystem</div>
                        <div class="flex items-center justify-between text-white">
                            <span>Storage Disk:</span>
                            <span class="text-batGold font-bold">public</span>
                        </div>
                        <div class="flex items-center justify-between text-white">
                            <span>Root Path:</span>
                            <span class="text-[11px]">storage/app/public/media</span>
                        </div>
                        <div class="flex items-center justify-between text-white">
                            <span>Symlink:</span>
                            <span class="text-emerald-400">public/storage &rarr; ACTIVE</span>
                        </div>
                        <div class="flex items-center justify-between text-white">
                            <span>Max Upload:</span>
                            <span>50MB (JPG/PNG/WEBP/MP4)</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="bg-batCard border border-white/10 rounded-2xl p-6 space-y-4">
                <div class="flex items-center gap-3">
                    <div class="p-2.5 rounded-xl bg-batGold/10 text-batGold">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                    </div>
                    <div>
                        <h3 class="font-heading font-bold text-white text-base">Security & Authentication Policies</h3>
                        <p class="text-xs text-slate-400 font-mono">Role-based protection & MIME type verification</p>
                    </div>
                </div>

                <div class="space-y-2 text-xs text-slate-300">
                    <div class="flex items-start gap-2">
                        <span class="text-emerald-400">&bull;</span>
                        <span><strong>MIME Verification:</strong> All uploaded files undergo server-side MIME type inspection to strictly prevent executable or malicious scripts.</span>
                    </div>
                    <div class="flex items-start gap-2">
                        <span class="text-emerald-400">&bull;</span>
                        <span><strong>Draft Isolation:</strong> Any education or extracurricular record with <code>is_published = false</code> is completely invisible to public API visitors.</span>
                    </div>
                    <div class="flex items-start gap-2">
                        <span class="text-emerald-400">&bull;</span>
                        <span><strong>Storage Cleanup:</strong> When a media record is deleted, Eloquent deleting hooks automatically purge the physical binary from disk to avoid orphaned files.</span>
                    </div>
                </div>
            </div>

            <div class="bg-batCard border border-white/10 rounded-2xl p-6 space-y-3">
                <h3 class="font-heading font-bold text-white text-sm uppercase tracking-wide">Configured Admin Accounts</h3>
                <div class="space-y-2 font-mono text-xs">
                    <div class="flex items-center justify-between p-3 bg-batNavy/60 rounded-xl border border-white/5">
                        <div>
                            <span class="text-white font-semibold">vincentanthony.delacruz8@gmail.com</span>
                            <span class="text-slate-500 block text-[11px]">Primary Administrator</span>
                        </div>
                        <span class="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px]">ACTIVE</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

/* =========================================================
   REUSABLE MEDIA UPLOAD SYSTEM
========================================================= */
function triggerFileInput(type) {
    const input = document.getElementById(`${type}-file-input`);
    if (input) {
        input.click();
    }
}

function initDropZone() {
    // Prevent default drag/drop on entire window to stop browser from opening dropped files as tabs
    window.addEventListener('dragover', (e) => e.preventDefault());
    window.addEventListener('drop', (e) => e.preventDefault());

    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('media-file-input');

    if (dropZone && fileInput) {
        dropZone.addEventListener('click', () => {
            fileInput.click();
        });

        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.add('border-batGold', 'bg-batNavy/80');
        });

        dropZone.addEventListener('dragleave', (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.remove('border-batGold', 'bg-batNavy/80');
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.remove('border-batGold', 'bg-batNavy/80');
            if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                handleFilesSelected(Array.from(e.dataTransfer.files));
            }
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files.length > 0) {
                handleFilesSelected(Array.from(e.target.files));
                fileInput.value = '';
            }
        });
    }

    // Initialize in-modal direct drag & drop zones for Education, Extracurricular, Campus Life
    setupDirectContentUpload('edu');
    setupDirectContentUpload('extra');
    setupDirectContentUpload('campus');
}

function setupDirectContentUpload(type) {
    const dropZone = document.getElementById(`${type}-drop-zone`);
    const fileInput = document.getElementById(`${type}-file-input`);

    if (!dropZone || !fileInput) return;

    dropZone.addEventListener('click', () => {
        fileInput.click();
    });

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropZone.classList.add('border-batGold', 'bg-batNavy/80');
    });

    dropZone.addEventListener('dragleave', () => {
        e.preventDefault();
        e.stopPropagation();
        dropZone.classList.remove('border-batGold', 'bg-batNavy/80');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropZone.classList.remove('border-batGold', 'bg-batNavy/80');
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleDirectContentUpload(type, Array.from(e.dataTransfer.files));
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length > 0) {
            handleDirectContentUpload(type, Array.from(e.target.files));
            fileInput.value = '';
        }
    });
}

function handleDirectContentUpload(type, files) {
    const allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'mp4', 'webm'];
    const validFiles = [];

    files.forEach(file => {
        const ext = file.name.split('.').pop().toLowerCase();
        if (!allowedExts.includes(ext)) {
            showToast(`Skipped "${file.name}": only JPG, PNG, WEBP, MP4, and WEBM are allowed.`, 'warning');
            return;
        }
        const isVideo = ['mp4', 'webm'].includes(ext);
        const maxBytes = isVideo ? 50 * 1024 * 1024 : 15 * 1024 * 1024;
        if (file.size > maxBytes) {
            showToast(`Skipped "${file.name}": exceeds ${isVideo ? '50MB' : '15MB'} size limit.`, 'warning');
            return;
        }
        validFiles.push(file);
    });

    if (validFiles.length === 0) return;

    const progressContainer = document.getElementById(`${type}-upload-progress`);
    const progressBar = document.getElementById(`${type}-progress-bar`);
    const progressPercent = document.getElementById(`${type}-progress-percent`);
    const progressStatus = document.getElementById(`${type}-progress-status`);

    if (progressContainer) progressContainer.classList.remove('hidden');
    if (progressBar) progressBar.style.width = '0%';
    if (progressPercent) progressPercent.textContent = '0%';
    if (progressStatus) progressStatus.textContent = `Uploading ${validFiles.length} file(s)...`;

    const formData = new FormData();
    validFiles.forEach(file => {
        formData.append('files[]', file);
    });

    const contentIdInput = document.getElementById(`${type}-id`);
    if (contentIdInput && contentIdInput.value) {
        formData.append('portfolio_content_id', contentIdInput.value);
    }

    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/admin/media/upload', true);
    xhr.setRequestHeader('Accept', 'application/json');

    xhr.upload.onprogress = (e) => {
        if (e.lengthComputable && progressBar && progressPercent) {
            const percent = Math.round((e.loaded / e.total) * 100);
            progressBar.style.width = percent + '%';
            progressPercent.textContent = percent + '%';
        }
    };

    xhr.onload = () => {
        if (progressContainer) progressContainer.classList.add('hidden');
        if (xhr.status >= 200 && xhr.status < 300) {
            try {
                const response = JSON.parse(xhr.responseText);
                if (response.data && response.data.length > 0) {
                    attachMediaToActiveForm(type, response.data);
                    showToast(`Successfully uploaded ${response.data.length} photo(s) to this record!`, 'success');
                }
            } catch (err) {
                showToast('Files uploaded successfully.', 'success');
            }
        } else {
            let msg = 'Upload failed.';
            try {
                const errJson = JSON.parse(xhr.responseText);
                msg = errJson.message || msg;
            } catch (e) {}
            showToast(msg, 'error');
        }
    };

    xhr.onerror = () => {
        if (progressContainer) progressContainer.classList.add('hidden');
        showToast('Network error during file upload.', 'error');
    };

    xhr.send(formData);
}

function openMediaUploadModal(target = null) {
    uploadTarget = target;
    clearStaging();
    document.getElementById('media-upload-modal').classList.remove('hidden');
}

function closeMediaUploadModal() {
    document.getElementById('media-upload-modal').classList.add('hidden');
    clearStaging();
}

function handleFilesSelected(files) {
    const allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'mp4', 'webm'];
    const maxBytes = 50 * 1024 * 1024; // 50MB

    files.forEach(file => {
        const ext = file.name.split('.').pop().toLowerCase();
        if (!allowedExts.includes(ext)) {
            showToast(`Skipped ${file.name}: unsupported file type.`, 'warning');
            return;
        }
        if (file.size > maxBytes) {
            showToast(`Skipped ${file.name}: exceeds 50MB limit.`, 'warning');
            return;
        }
        stagedFiles.push(file);
    });

    renderStagingGrid();
}

function renderStagingGrid() {
    const grid = document.getElementById('staging-grid');
    const countEl = document.getElementById('staging-count');
    const clearBtn = document.getElementById('clear-staging-btn');
    const startBtn = document.getElementById('start-upload-btn');

    countEl.textContent = stagedFiles.length;
    clearBtn.classList.toggle('hidden', stagedFiles.length === 0);
    startBtn.disabled = stagedFiles.length === 0;

    grid.innerHTML = stagedFiles.map((file, idx) => {
        const isVideo = file.type.startsWith('video/') || ['mp4', 'webm'].includes(file.name.split('.').pop().toLowerCase());
        const previewUrl = URL.createObjectURL(file);

        return `
            <div class="relative bg-batNavy rounded-xl border border-white/10 overflow-hidden group">
                <div class="aspect-square bg-black/40 flex items-center justify-center overflow-hidden">
                    ${isVideo 
                        ? `<video src="${previewUrl}" class="w-full h-full object-cover"></video>` 
                        : `<img src="${previewUrl}" class="w-full h-full object-cover">`
                    }
                </div>
                <div class="p-2">
                    <div class="text-[11px] font-medium text-white truncate" title="${file.name}">${file.name}</div>
                    <div class="text-[9px] text-slate-400 font-mono">${(file.size / 1024 / 1024).toFixed(2)} MB &bull; ${isVideo ? 'VIDEO' : 'IMAGE'}</div>
                </div>
                <button onclick="removeStagedFile(${idx})" class="absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition shadow">&times;</button>
            </div>
        `;
    }).join('');
}

function removeStagedFile(idx) {
    stagedFiles.splice(idx, 1);
    renderStagingGrid();
}

function clearStaging() {
    stagedFiles = [];
    renderStagingGrid();
    document.getElementById('upload-progress-container').classList.add('hidden');
    document.getElementById('upload-progress-bar').style.width = '0%';
    document.getElementById('upload-progress-percent').textContent = '0%';
}

function executeUpload() {
    if (stagedFiles.length === 0) return;

    const progressContainer = document.getElementById('upload-progress-container');
    const progressBar = document.getElementById('upload-progress-bar');
    const progressPercent = document.getElementById('upload-progress-percent');
    const progressStatus = document.getElementById('upload-progress-status');
    const startBtn = document.getElementById('start-upload-btn');

    progressContainer.classList.remove('hidden');
    startBtn.disabled = true;

    const formData = new FormData();
    stagedFiles.forEach(file => {
        formData.append('files[]', file);
    });

    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/admin/media/upload', true);
    xhr.setRequestHeader('Accept', 'application/json');

    xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
            const percent = Math.round((e.loaded / e.total) * 100);
            progressBar.style.width = percent + '%';
            progressPercent.textContent = percent + '%';
            progressStatus.textContent = `Uploading ${stagedFiles.length} file(s)...`;
        }
    };

    xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
            try {
                const response = JSON.parse(xhr.responseText);
                showToast(`Success: ${response.message || 'Media uploaded.'}`, 'success');

                if (uploadTarget && uploadTarget.type && response.data) {
                    attachMediaToActiveForm(uploadTarget.type, response.data);
                }

                closeMediaUploadModal();

                if (currentView === 'media') {
                    loadMediaLibraryData();
                } else if (currentView === 'dashboard') {
                    loadDashboardData();
                }
            } catch (err) {
                showToast('Upload succeeded.', 'info');
                closeMediaUploadModal();
            }
        } else {
            let msg = 'Upload failed.';
            try {
                const errJson = JSON.parse(xhr.responseText);
                msg = errJson.message || msg;
            } catch (e) {}
            showToast(msg, 'error');
            startBtn.disabled = false;
        }
    };

    xhr.onerror = () => {
        showToast('Network error during file upload.', 'error');
        startBtn.disabled = false;
    };

    xhr.send(formData);
}

function triggerDirectUploadForContent(type) {
    openMediaUploadModal({ type });
}

function attachMediaToActiveForm(type, mediaArray) {
    if (!currentContentAttachedMedia[type]) currentContentAttachedMedia[type] = [];
    mediaArray.forEach(m => {
        if (!currentContentAttachedMedia[type].some(existing => existing.id === m.id)) {
            currentContentAttachedMedia[type].push(m);
        }
    });
    renderAttachedMedia(type);
}

/* =========================================================
   CENTRAL MEDIA PICKER MODAL (ATTACH TO EDU / EXTRA)
========================================================= */
async function openMediaPickerFor(type) {
    pickerTarget = type;
    pickerSelectedMediaIds.clear();

    if (currentContentAttachedMedia[type]) {
        currentContentAttachedMedia[type].forEach(m => pickerSelectedMediaIds.add(m.id));
    }

    document.getElementById('picker-selected-count').textContent = pickerSelectedMediaIds.size;
    document.getElementById('media-picker-modal').classList.remove('hidden');

    try {
        const res = await fetch('/api/admin/media?per_page=100', { headers: { 'Accept': 'application/json' } });
        const json = await res.json();
        allMediaLibraryItems = json.data.data || json.data || [];
        renderPickerGrid(allMediaLibraryItems);
    } catch (e) {
        showToast('Failed to load library media.', 'error');
    }
}

function closeMediaPickerModal() {
    document.getElementById('media-picker-modal').classList.add('hidden');
}

function renderPickerGrid(items) {
    const grid = document.getElementById('picker-grid');
    if (!items || items.length === 0) {
        grid.innerHTML = `<div class="col-span-full py-8 text-center text-xs text-slate-400 font-mono">No media in library yet.</div>`;
        return;
    }

    grid.innerHTML = items.map(m => {
        const isSelected = pickerSelectedMediaIds.has(m.id);
        return `
            <div onclick="togglePickerSelect(${m.id})" id="picker-item-${m.id}"
                class="aspect-square rounded-xl bg-batNavy border ${isSelected ? 'border-batGold ring-2 ring-batGold/50' : 'border-white/10'} overflow-hidden relative cursor-pointer group hover:border-batGold/50 transition">
                ${m.media_type === 'video'
                    ? `<div class="w-full h-full flex flex-col items-center justify-center text-batGold p-1"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span class="text-[8px] font-mono">VIDEO</span></div>`
                    : `<img src="${m.url}" class="w-full h-full object-cover">`
                }
                <div class="absolute top-1 right-1 w-5 h-5 rounded-full ${isSelected ? 'bg-batGold text-black' : 'bg-black/60 text-white'} flex items-center justify-center text-xs font-bold">
                    ${isSelected ? '&#10003;' : '+'}
                </div>
                <div class="absolute inset-x-0 bottom-0 bg-black/70 p-1 text-[9px] text-white font-mono truncate text-center">
                    ${m.caption || m.file_name}
                </div>
            </div>
        `;
    }).join('');
}

function togglePickerSelect(mediaId) {
    if (pickerSelectedMediaIds.has(mediaId)) {
        pickerSelectedMediaIds.delete(mediaId);
    } else {
        pickerSelectedMediaIds.add(mediaId);
    }
    document.getElementById('picker-selected-count').textContent = pickerSelectedMediaIds.size;

    const el = document.getElementById(`picker-item-${mediaId}`);
    if (el) {
        const isSelected = pickerSelectedMediaIds.has(mediaId);
        el.className = `aspect-square rounded-xl bg-batNavy border ${isSelected ? 'border-batGold ring-2 ring-batGold/50' : 'border-white/10'} overflow-hidden relative cursor-pointer group hover:border-batGold/50 transition`;
        const icon = el.querySelector('div.absolute.top-1.right-1');
        if (icon) {
            icon.className = `absolute top-1 right-1 w-5 h-5 rounded-full ${isSelected ? 'bg-batGold text-black' : 'bg-black/60 text-white'} flex items-center justify-center text-xs font-bold`;
            icon.innerHTML = isSelected ? '&#10003;' : '+';
        }
    }
}

function filterPickerMedia() {
    const q = document.getElementById('picker-search').value.toLowerCase().trim();
    const type = document.getElementById('picker-type-filter').value;

    let filtered = allMediaLibraryItems;
    if (type !== 'all') {
        filtered = filtered.filter(m => m.media_type === type);
    }
    if (q) {
        filtered = filtered.filter(m => (m.file_name && m.file_name.toLowerCase().includes(q)) || (m.caption && m.caption.toLowerCase().includes(q)));
    }
    renderPickerGrid(filtered);
}

function confirmMediaPickerSelection() {
    if (!pickerTarget) return;

    const selectedObjects = allMediaLibraryItems.filter(m => pickerSelectedMediaIds.has(m.id));
    currentContentAttachedMedia[pickerTarget] = selectedObjects;
    renderAttachedMedia(pickerTarget);
    closeMediaPickerModal();
}

function renderAttachedMedia(type) {
    const container = document.getElementById(`${type}-attached-media`);
    if (!container) return;

    const list = currentContentAttachedMedia[type] || [];
    if (list.length === 0) {
        container.innerHTML = `<div class="col-span-full py-4 text-center text-xs text-slate-500 font-mono">No photos or videos attached yet.</div>`;
        return;
    }

    container.innerHTML = list.map((m, idx) => `
        <div class="bg-batNavy rounded-xl border border-white/10 p-1.5 relative group flex flex-col">
            <div class="aspect-square bg-black/30 rounded-lg overflow-hidden flex items-center justify-center relative">
                ${m.media_type === 'video'
                    ? `<div class="flex flex-col items-center justify-center text-batGold"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span class="text-[8px] font-mono">VIDEO</span></div>`
                    : `<img src="${m.url}" class="w-full h-full object-cover">`
                }
                ${idx === 0 ? `<span class="absolute top-1 left-1 px-1.5 py-0.5 rounded text-[8px] font-mono bg-batGold text-black font-bold">PRIMARY</span>` : ''}
            </div>
            <div class="mt-1 flex items-center justify-between text-[10px]">
                <span class="text-slate-400 font-mono truncate" title="${m.file_name}">${m.file_name}</span>
                <button type="button" onclick="detachMedia('${type}', ${m.id})" class="text-rose-400 hover:text-rose-300 ml-1">&times;</button>
            </div>
            ${idx !== 0 ? `
                <button type="button" onclick="makePrimaryMedia('${type}', ${m.id})" class="text-[9px] text-batGold hover:underline text-left mt-0.5 font-mono">Set Primary</button>
            ` : ''}
        </div>
    `).join('');
}

function detachMedia(type, mediaId) {
    currentContentAttachedMedia[type] = currentContentAttachedMedia[type].filter(m => m.id !== mediaId);
    renderAttachedMedia(type);
}

function makePrimaryMedia(type, mediaId) {
    const list = currentContentAttachedMedia[type];
    const targetIdx = list.findIndex(m => m.id === mediaId);
    if (targetIdx > -1) {
        const item = list.splice(targetIdx, 1)[0];
        list.unshift(item);
        renderAttachedMedia(type);
    }
}

/* =========================================================
   EDUCATION MODAL & CRUD
========================================================= */
function normalizeEducationCategory(cat) {
    if (!cat) return 'COLLEGE';
    const c = String(cat).toUpperCase();
    if (c.includes('ELEM') || c.includes('PRIMARY') || c.includes('GRADE')) return 'ELEMENTARY';
    if (c.includes('HIGH') || c.includes('SECONDARY') || c.includes('STRAND') || c.includes('SHS') || c.includes('JHS') || c.includes('GAS')) return 'HIGH_SCHOOL';
    if (c.includes('AWARD') || c.includes('HONOR') || c.includes('DEAN') || c.includes('MEDAL') || c.includes('ACHIEVE')) return 'AWARDS';
    return 'COLLEGE';
}

function openEducationModal(editRecord = null) {
    const modal = document.getElementById('education-modal');
    const form = document.getElementById('education-form');
    form.reset();
    document.getElementById('edu-id').value = '';
    currentContentAttachedMedia.edu = [];

    if (editRecord) {
        document.getElementById('education-modal-title').textContent = 'Edit Education Record';
        document.getElementById('edu-id').value = editRecord.id;
        document.getElementById('edu-title').value = editRecord.title || '';
        document.getElementById('edu-subtitle').value = editRecord.subtitle || '';
        document.getElementById('edu-year').value = editRecord.academic_year || '';
        document.getElementById('edu-location').value = editRecord.location || '';
        document.getElementById('edu-category').value = normalizeEducationCategory(editRecord.category);
        document.getElementById('edu-desc').value = editRecord.description || '';
        document.getElementById('edu-highlights').value = (editRecord.highlights || []).join('\n');
        document.getElementById('edu-published').checked = editRecord.is_published;
        currentContentAttachedMedia.edu = (editRecord.media || []).slice();
    } else {
        document.getElementById('education-modal-title').textContent = 'Add Education Record';
        document.getElementById('edu-category').value = 'COLLEGE';
        document.getElementById('edu-published').checked = true;
    }

    renderAttachedMedia('edu');
    modal.classList.remove('hidden');
}

function closeEducationModal() {
    document.getElementById('education-modal').classList.add('hidden');
}

async function editEducation(id) {
    try {
        const res = await fetch(`/api/admin/education/${id}`, { headers: { 'Accept': 'application/json' } });
        const json = await res.json();
        if (json.success && json.data) {
            openEducationModal(json.data);
        }
    } catch (e) {
        showToast('Failed to load education record.', 'error');
    }
}

async function handleEducationSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('edu-id').value;
    const isEdit = !!id;

    const title = document.getElementById('edu-title').value.trim();
    const subtitle = document.getElementById('edu-subtitle').value.trim();
    const academic_year = document.getElementById('edu-year').value.trim();
    const location = document.getElementById('edu-location').value.trim();
    const category = document.getElementById('edu-category').value.trim();
    const description = document.getElementById('edu-desc').value.trim();
    const highlights = document.getElementById('edu-highlights').value
        .split('\n')
        .map(h => h.trim())
        .filter(h => h.length > 0);
    const is_published = document.getElementById('edu-published').checked;

    const media_ids = (currentContentAttachedMedia.edu || []).map(m => m.id);
    const primary_media_id = media_ids[0] || null;

    const payload = {
        title,
        subtitle,
        academic_year,
        location,
        category,
        description,
        highlights,
        is_published,
        media_ids,
        primary_media_id
    };

    const url = isEdit ? `/api/admin/education/${id}` : '/api/admin/education';
    const method = isEdit ? 'PUT' : 'POST';

    try {
        const res = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (res.ok && data.success) {
            showToast(data.message || 'Education record saved.', 'success');
            closeEducationModal();
            loadEducationData();
        } else {
            showToast(data.message || 'Failed to save record.', 'error');
        }
    } catch (err) {
        showToast('Network error while saving.', 'error');
    }
}

async function togglePublishEducation(id) {
    try {
        const res = await fetch(`/api/admin/education/${id}/toggle-publish`, {
            method: 'PATCH',
            headers: { 'Accept': 'application/json' }
        });
        const data = await res.json();
        if (res.ok && data.success) {
            showToast(data.message, 'success');
            loadEducationData();
        }
    } catch (e) {
        showToast('Error toggling publish state.', 'error');
    }
}

function confirmDeleteEducation(id, title) {
    showConfirmModal(
        'Delete Education Record',
        `Are you sure you want to permanently delete "${title}" and all its attached media?`,
        async () => {
            try {
                const res = await fetch(`/api/admin/education/${id}`, {
                    method: 'DELETE',
                    headers: { 'Accept': 'application/json' }
                });
                const data = await res.json();
                if (res.ok && data.success) {
                    showToast(data.message, 'success');
                    loadEducationData();
                } else {
                    showToast(data.message || 'Delete failed.', 'error');
                }
            } catch (e) {
                showToast('Network error.', 'error');
            }
        }
    );
}

/* =========================================================
   EXTRACURRICULAR MODAL & CRUD
========================================================= */
function openExtracurricularModal(editRecord = null) {
    const modal = document.getElementById('extracurricular-modal');
    const form = document.getElementById('extra-form');
    form.reset();
    document.getElementById('extra-id').value = '';
    currentContentAttachedMedia.extra = [];

    if (editRecord) {
        document.getElementById('extra-modal-form-title').textContent = 'Edit Extracurricular Activity';
        document.getElementById('extra-id').value = editRecord.id;
        document.getElementById('extra-title').value = editRecord.title || '';
        document.getElementById('extra-subtitle').value = editRecord.subtitle || '';
        document.getElementById('extra-category').value = editRecord.category || 'MOUNTAINEERING';
        document.getElementById('extra-year').value = editRecord.academic_year || '';
        document.getElementById('extra-location').value = editRecord.location || '';
        document.getElementById('extra-desc').value = editRecord.description || '';
        document.getElementById('extra-highlights').value = (editRecord.highlights || []).join('\n');
        document.getElementById('extra-published').checked = editRecord.is_published;
        currentContentAttachedMedia.extra = (editRecord.media || []).slice();
    } else {
        document.getElementById('extra-modal-form-title').textContent = 'Add Extracurricular Activity';
        document.getElementById('extra-published').checked = true;
    }

    renderAttachedMedia('extra');
    modal.classList.remove('hidden');
}

function closeExtracurricularModal() {
    document.getElementById('extracurricular-modal').classList.add('hidden');
}

async function editExtracurricular(id) {
    try {
        const res = await fetch(`/api/admin/extracurricular/${id}`, { headers: { 'Accept': 'application/json' } });
        const json = await res.json();
        if (json.success && json.data) {
            openExtracurricularModal(json.data);
        }
    } catch (e) {
        showToast('Failed to load activity.', 'error');
    }
}

async function handleExtracurricularSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('extra-id').value;
    const isEdit = !!id;

    const title = document.getElementById('extra-title').value.trim();
    const subtitle = document.getElementById('extra-subtitle').value.trim();
    const category = document.getElementById('extra-category').value.trim();
    const academic_year = document.getElementById('extra-year').value.trim();
    const location = document.getElementById('extra-location').value.trim();
    const description = document.getElementById('extra-desc').value.trim();
    const highlights = document.getElementById('extra-highlights').value
        .split('\n')
        .map(h => h.trim())
        .filter(h => h.length > 0);
    const is_published = document.getElementById('extra-published').checked;

    const media_ids = (currentContentAttachedMedia.extra || []).map(m => m.id);
    const primary_media_id = media_ids[0] || null;

    const payload = {
        title,
        subtitle,
        category,
        academic_year,
        location,
        description,
        highlights,
        is_published,
        media_ids,
        primary_media_id
    };

    const url = isEdit ? `/api/admin/extracurricular/${id}` : '/api/admin/extracurricular';
    const method = isEdit ? 'PUT' : 'POST';

    try {
        const res = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (res.ok && data.success) {
            showToast(data.message || 'Extracurricular activity saved.', 'success');
            closeExtracurricularModal();
            loadExtracurricularData();
        } else {
            showToast(data.message || 'Failed to save activity.', 'error');
        }
    } catch (err) {
        showToast('Network error while saving.', 'error');
    }
}

async function togglePublishExtracurricular(id) {
    try {
        const res = await fetch(`/api/admin/extracurricular/${id}/toggle-publish`, {
            method: 'PATCH',
            headers: { 'Accept': 'application/json' }
        });
        const data = await res.json();
        if (res.ok && data.success) {
            showToast(data.message, 'success');
            loadExtracurricularData();
        }
    } catch (e) {
        showToast('Error toggling publish state.', 'error');
    }
}

function confirmDeleteExtracurricular(id, title) {
    showConfirmModal(
        'Delete Activity',
        `Are you sure you want to delete "${title}" and remove all attached media?`,
        async () => {
            try {
                const res = await fetch(`/api/admin/extracurricular/${id}`, {
                    method: 'DELETE',
                    headers: { 'Accept': 'application/json' }
                });
                const data = await res.json();
                if (res.ok && data.success) {
                    showToast(data.message, 'success');
                    loadExtracurricularData();
                } else {
                    showToast(data.message || 'Delete failed.', 'error');
                }
            } catch (e) {
                showToast('Network error.', 'error');
            }
        }
    );
}

/* =========================================================
   CAMPUS LIFE MODAL & CRUD
========================================================= */
function openCampusLifeModal(editRecord = null) {
    const modal = document.getElementById('campus-modal');
    const form = document.getElementById('campus-form');
    form.reset();
    document.getElementById('campus-id').value = '';
    currentContentAttachedMedia.campus = [];

    if (editRecord) {
        document.getElementById('campus-modal-form-title').textContent = 'Edit Campus Life Activity';
        document.getElementById('campus-id').value = editRecord.id;
        document.getElementById('campus-title').value = editRecord.title || '';
        document.getElementById('campus-subtitle').value = editRecord.subtitle || '';
        document.getElementById('campus-category').value = editRecord.category || 'COLLABORATIVE CODING';
        document.getElementById('campus-year').value = editRecord.academic_year || '';
        document.getElementById('campus-location').value = editRecord.location || '';
        document.getElementById('campus-desc').value = editRecord.description || '';
        document.getElementById('campus-highlights').value = (editRecord.highlights || []).join('\n');
        document.getElementById('campus-published').checked = editRecord.is_published;
        currentContentAttachedMedia.campus = (editRecord.media || []).slice();
    } else {
        document.getElementById('campus-modal-form-title').textContent = 'Add Campus Life Activity';
        document.getElementById('campus-published').checked = true;
    }

    renderAttachedMedia('campus');
    modal.classList.remove('hidden');
}

function closeCampusLifeModal() {
    document.getElementById('campus-modal').classList.add('hidden');
}

async function editCampusLife(id) {
    try {
        const res = await fetch(`/api/admin/campus-life/${id}`, { headers: { 'Accept': 'application/json' } });
        const json = await res.json();
        if (json.success && json.data) {
            openCampusLifeModal(json.data);
        }
    } catch (e) {
        showToast('Failed to load campus activity.', 'error');
    }
}

async function handleCampusLifeSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('campus-id').value;
    const isEdit = !!id;

    const title = document.getElementById('campus-title').value.trim();
    const subtitle = document.getElementById('campus-subtitle').value.trim();
    const category = document.getElementById('campus-category').value.trim();
    const academic_year = document.getElementById('campus-year').value.trim();
    const location = document.getElementById('campus-location').value.trim();
    const description = document.getElementById('campus-desc').value.trim();
    const highlights = document.getElementById('campus-highlights').value
        .split('\n')
        .map(h => h.trim())
        .filter(h => h.length > 0);
    const is_published = document.getElementById('campus-published').checked;

    const media_ids = (currentContentAttachedMedia.campus || []).map(m => m.id);
    const primary_media_id = media_ids[0] || null;

    const payload = {
        title,
        subtitle,
        category,
        academic_year,
        location,
        description,
        highlights,
        is_published,
        media_ids,
        primary_media_id
    };

    const url = isEdit ? `/api/admin/campus-life/${id}` : '/api/admin/campus-life';
    const method = isEdit ? 'PUT' : 'POST';

    try {
        const res = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (res.ok && data.success) {
            showToast(data.message || 'Campus activity saved.', 'success');
            closeCampusLifeModal();
            loadCampusLifeData();
        } else {
            showToast(data.message || 'Failed to save campus activity.', 'error');
        }
    } catch (err) {
        showToast('Network error while saving.', 'error');
    }
}

async function togglePublishCampusLife(id) {
    try {
        const res = await fetch(`/api/admin/campus-life/${id}/toggle-publish`, {
            method: 'PATCH',
            headers: { 'Accept': 'application/json' }
        });
        const data = await res.json();
        if (res.ok && data.success) {
            showToast(data.message, 'success');
            loadCampusLifeData();
        }
    } catch (e) {
        showToast('Error toggling publish state.', 'error');
    }
}

function confirmDeleteCampusLife(id, title) {
    showConfirmModal(
        'Delete Campus Activity',
        `Are you sure you want to delete "${title}" and remove all attached slides?`,
        async () => {
            try {
                const res = await fetch(`/api/admin/campus-life/${id}`, {
                    method: 'DELETE',
                    headers: { 'Accept': 'application/json' }
                });
                const data = await res.json();
                if (res.ok && data.success) {
                    showToast(data.message, 'success');
                    loadCampusLifeData();
                } else {
                    showToast(data.message || 'Delete failed.', 'error');
                }
            } catch (e) {
                showToast('Network error.', 'error');
            }
        }
    );
}

/* =========================================================
   MEDIA PREVIEW & DELETE MODALS
========================================================= */
function openPreviewModal(media) {
    const modal = document.getElementById('preview-modal');
    const titleEl = document.getElementById('preview-title');
    const badgeEl = document.getElementById('preview-badge');
    const bodyEl = document.getElementById('preview-body');
    const captionEl = document.getElementById('preview-caption');
    const sizeEl = document.getElementById('preview-size');

    titleEl.textContent = media.file_name;
    badgeEl.textContent = (media.media_type || 'MEDIA').toUpperCase();
    captionEl.textContent = media.caption || media.file_name;
    sizeEl.textContent = media.formatted_size || '';

    if (media.media_type === 'video') {
        bodyEl.innerHTML = `<video src="${media.url}" controls autoplay class="max-w-full max-h-[60vh] rounded-xl shadow"></video>`;
    } else {
        bodyEl.innerHTML = `<img src="${media.url}" alt="${media.caption || media.file_name}" class="max-w-full max-h-[60vh] object-contain rounded-xl shadow">`;
    }

    modal.classList.remove('hidden');
}

function closePreviewModal() {
    const modal = document.getElementById('preview-modal');
    modal.classList.add('hidden');
    const bodyEl = document.getElementById('preview-body');
    bodyEl.innerHTML = '';
}

function confirmDeleteMedia(id, filename) {
    showConfirmModal(
        'Delete Media File',
        `Permanently remove "${filename}" from PostgreSQL and Laravel Storage?`,
        async () => {
            try {
                const res = await fetch(`/api/admin/media/${id}`, {
                    method: 'DELETE',
                    headers: { 'Accept': 'application/json' }
                });
                const data = await res.json();
                if (res.ok && data.success) {
                    showToast(data.message, 'success');
                    loadMediaLibraryData();
                } else {
                    showToast(data.message || 'Delete failed.', 'error');
                }
            } catch (e) {
                showToast('Network error.', 'error');
            }
        }
    );
}

/* =========================================================
   CONFIRMATION MODAL & TOASTS
========================================================= */
let pendingConfirmAction = null;

function escAttr(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function showConfirmModal(title, message, onConfirm) {
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    pendingConfirmAction = onConfirm;
    document.getElementById('confirm-modal').classList.remove('hidden');

    document.getElementById('confirm-action-btn').onclick = () => {
        const action = pendingConfirmAction;
        closeConfirmModal();
        if (action) action();
    };
}

function closeConfirmModal() {
    document.getElementById('confirm-modal').classList.add('hidden');
    pendingConfirmAction = null;
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');

    const colors = {
        success: 'bg-emerald-950/90 border-emerald-500/40 text-emerald-300',
        error: 'bg-rose-950/90 border-rose-500/40 text-rose-300',
        warning: 'bg-amber-950/90 border-amber-500/40 text-amber-300',
        info: 'bg-batCard border-batGold/40 text-slate-100'
    };

    toast.className = `p-4 rounded-xl border shadow-xl flex items-center gap-3 text-xs max-w-sm pointer-events-auto backdrop-blur-md transition-all duration-300 transform translate-y-2 opacity-0 ${colors[type] || colors.info}`;
    toast.innerHTML = `
        <div class="flex-1">${message}</div>
        <button onclick="this.parentElement.remove()" class="text-slate-400 hover:text-white">&times;</button>
    `;

    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
    }, 10);

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-x-4');
        setTimeout(() => toast.remove(), 300);
    }, 4500);
}

