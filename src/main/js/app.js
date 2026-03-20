document.addEventListener('DOMContentLoaded', () => {
    // Banner Logic
    const banner = document.getElementById('announcementBanner');
    const bannerCloseBtn = document.querySelector('.banner-close');

    if (bannerCloseBtn && banner) {
        bannerCloseBtn.addEventListener('click', () => {
            banner.style.display = 'none';
        });
    }

    // =========================================
    // Extended Mock Data for Tenders (12 tenders)
    // =========================================
    const tenders = [
        {
            id: 't-1',
            title: "Smart City Infrastructure Development",
            description: "Implementation of IoT sensors, smart lighting, and unified public dashboard for metropolitan area.",
            value: "$12.5M",
            category: "Technology",
            deadline: "14 days left",
            agency: "Dept. of Urban Planning",
            location: "ny"
        },
        {
            id: 't-2',
            title: "National Healthcare Database Migration",
            description: "Secure migration of encrypted patient records to a cloud-native unified distributed database system.",
            value: "$8.2M",
            category: "Technology",
            deadline: "5 days left",
            agency: "Ministry of Health",
            location: "ca"
        },
        {
            id: 't-3',
            title: "Next-Gen Defense Logistics Software",
            description: "Provide comprehensive supply chain visualization tools with predictive machine learning capabilities.",
            value: "$45.0M",
            category: "Defense",
            deadline: "30 days left",
            agency: "Department of Defense",
            location: "tx"
        },
        {
            id: 't-4',
            title: "Public Transit Mobile App Redesign",
            description: "Complete UI/UX overhaul of the existing public transit mobile application focusing on accessibility.",
            value: "$450K",
            category: "Design",
            deadline: "12 days left",
            agency: "City Transit Authority",
            location: "ny"
        },
        {
            id: 't-5',
            title: "Renewable Energy Grid Assessment",
            description: "Consultancy services for evaluating the integration of solar and wind inputs into the national grid.",
            value: "$2.1M",
            category: "Consulting",
            deadline: "8 days left",
            agency: "Energy Commission",
            location: "ca"
        },
        {
            id: 't-6',
            title: "Campus-Wide Wi-Fi 6 Upgrade",
            description: "Hardware provisioning and installation of enterprise-grade Wi-Fi 6 access points across 4 campuses.",
            value: "$1.8M",
            category: "Technology",
            deadline: "3 days left",
            agency: "State University",
            location: "tx"
        },
        {
            id: 't-7',
            title: "Interstate Highway Bridge Rehabilitation",
            description: "Structural assessment and rehabilitation of 12 aging highway bridges including seismic retrofit work.",
            value: "$34.0M",
            category: "Construction",
            deadline: "21 days left",
            agency: "Federal Highway Administration",
            location: "fl"
        },
        {
            id: 't-8',
            title: "Municipal Water Treatment Plant Upgrade",
            description: "Design-build upgrade of city water treatment facility to handle increased capacity and new EPA standards.",
            value: "$18.5M",
            category: "Construction",
            deadline: "18 days left",
            agency: "City Public Works Dept.",
            location: "ny"
        },
        {
            id: 't-9',
            title: "County Fleet Vehicle Maintenance Contract",
            description: "Comprehensive preventive and corrective maintenance services for a fleet of 200+ county vehicles.",
            value: "$3.2M",
            category: "Maintenance",
            deadline: "10 days left",
            agency: "County Fleet Management",
            location: "fl"
        },
        {
            id: 't-10',
            title: "School District HVAC System Overhaul",
            description: "Replace and upgrade HVAC systems across 15 school buildings to improve energy efficiency and air quality.",
            value: "$7.8M",
            category: "Maintenance",
            deadline: "16 days left",
            agency: "Regional School District",
            location: "tx"
        },
        {
            id: 't-11',
            title: "Financial Audit & Advisory Services",
            description: "Annual independent financial audit and advisory services for state government agencies and departments.",
            value: "$1.5M",
            category: "Consulting",
            deadline: "7 days left",
            agency: "State Comptroller Office",
            location: "ca"
        },
        {
            id: 't-12',
            title: "Park & Recreation Facility Construction",
            description: "New construction of community recreation center including indoor pool, gym, and multi-purpose courts.",
            value: "$22.0M",
            category: "Construction",
            deadline: "25 days left",
            agency: "Parks & Recreation Dept.",
            location: "fl"
        }
    ];

    // =========================================
    // Supabase Initialization
    // =========================================
    const SUPABASE_URL = 'https://upthgeczooqjlzgzhnnw.supabase.co';
    const SUPABASE_ANON_KEY = 'sb_publishable_zDc3iJWAiGfnb-PBpQCldQ_CrdO0cP4';
    let supabase;
    try {
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    } catch (e) {
        console.warn('Supabase SDK not loaded. Auth features will be unavailable.', e);
    }

    // =========================================
    // Toast Notification System
    // =========================================
    function showToast(message, type = 'info', duration = 3500) {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const icons = {
            success: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
            error: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
            info: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
            warning: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>'
        };

        toast.innerHTML = `
            <span class="toast-icon">${icons[type] || icons.info}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close" onclick="this.parentElement.remove()">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6L18 18"></path></svg>
            </button>
        `;

        container.appendChild(toast);
        // Trigger animation
        requestAnimationFrame(() => toast.classList.add('toast-show'));

        setTimeout(() => {
            toast.classList.remove('toast-show');
            toast.classList.add('toast-hide');
            setTimeout(() => toast.remove(), 400);
        }, duration);
    }

    // Make showToast globally available
    window.showToast = showToast;

    // =========================================
    // SPA Application Logic
    // =========================================
    window.app = {
        state: {
            user: null,
            myBids: JSON.parse(localStorage.getItem('tenderBids')) || [],
            savedTenders: JSON.parse(localStorage.getItem('tenderSaved')) || [],
            currentTender: null,
            notifications: [
                { id: 'n1', text: 'New tender matching your profile: "Smart City Infrastructure"', time: '2 min ago', read: false },
                { id: 'n2', text: 'Your bid for "Public Transit App" has been received.', time: '1 hour ago', read: false },
                { id: 'n3', text: 'Deadline reminder: "Campus Wi-Fi Upgrade" closes in 3 days.', time: '3 hours ago', read: true },
                { id: 'n4', text: 'Welcome to MJ Bid\'s Tender! Complete your profile to get started.', time: '1 day ago', read: true }
            ]
        },

        async init() {
            this.bindEvents();
            if (supabase) {
                await this.checkAuth();
                this.setupAuthListener();
            }
            this.renderLandingTenders();
            
            // Set initial view based on current page
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            if (currentPage === 'dashboard.html' && this.state.user) {
                this.navigate('view-dashboard');
            } else if (currentPage === 'dashboard.html' && !this.state.user) {
                // Demo mode: enter dashboard access even without auth
                this.state.user = { email: 'demo@example.com', user_metadata: { company_name: 'Demo Company' } };
                this.updateUserProfileUI();
                this.navigate('view-dashboard');
            } else if (currentPage === 'login.html') {
                this.navigate('view-login');
            } else if (currentPage === 'index.html' || currentPage === '') {
                this.navigate('view-landing');
            }

            // Make body visible (handles FOUC prevention on dashboard)
            document.body.classList.add('auth-checked');

            // Restore search from sessionStorage if on dashboard search
            if (currentPage === 'dashboard.html') {
                const savedSearch = sessionStorage.getItem('heroSearch');
                const savedCategory = sessionStorage.getItem('heroCategory');
                if (savedSearch || savedCategory) {
                    const searchInput = document.getElementById('appSearchInput');
                    const catFilter = document.getElementById('appCategoryFilter');
                    if (searchInput && savedSearch) searchInput.value = savedSearch;
                    if (catFilter && savedCategory) catFilter.value = savedCategory;
                    sessionStorage.removeItem('heroSearch');
                    sessionStorage.removeItem('heroCategory');
                    // Navigate to tender search view
                    this.navigate('view-tender-list');
                    // Update sidebar active state
                    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
                    const searchNav = document.querySelector('.nav-item[data-target="view-tender-list"]');
                    if (searchNav) searchNav.classList.add('active');
                }
            }
        },

        setupAuthListener() {
            if (!supabase) return;
            let hasBeenSignedIn = false;
            supabase.auth.onAuthStateChange((event, session) => {
                const currentPage = window.location.pathname.split('/').pop() || 'index.html';
                if (event === 'SIGNED_IN') {
                    hasBeenSignedIn = true;
                    this.state.user = session.user;
                    this.updateUserProfileUI();
                    if (currentPage !== 'dashboard.html') {
                        window.location.href = 'dashboard.html';
                    }
                } else if (event === 'SIGNED_OUT' && hasBeenSignedIn) {
                    // Only redirect if user was actually signed in and then signed out
                    this.state.user = null;
                    if (currentPage === 'dashboard.html') {
                        window.location.href = 'login.html';
                    }
                }
                // Ignore initial SIGNED_OUT events — demo mode handles dashboard access
            });
        },

        updateUserProfileUI() {
            if (!this.state.user) return;
            
            const email = this.state.user.email;
            const initials = email ? email.substring(0, 2).toUpperCase() : 'US';
            const name = this.state.user.user_metadata?.company_name || 'User';

            // Update Sidebar
            const sidebarAvatar = document.querySelector('.user-avatar');
            const sidebarName = document.querySelector('.user-name');
            if (sidebarAvatar) sidebarAvatar.textContent = initials;
            if (sidebarName) sidebarName.textContent = name;

            // Update Profile Page
            const profileInitials = document.getElementById('profileInitials');
            const profileName = document.getElementById('profileName');
            const profileEmail = document.getElementById('profileEmail');
            const profileCompany = document.getElementById('profileCompanyName');
            
            if (profileInitials) profileInitials.textContent = initials;
            if (profileName) profileName.textContent = name;
            if (profileEmail) profileEmail.textContent = email;
            if (profileCompany) profileCompany.value = name;
            
            // Update Welcome banner
            const welcomeBanner = document.querySelector('.welcome-banner h2');
            if (welcomeBanner) welcomeBanner.textContent = `Welcome back, ${name}! 👋`;

            // Update bid form pre-fill
            const bidCompany = document.getElementById('bidCompanyName');
            const bidContact = document.getElementById('bidContactPerson');
            if (bidCompany) bidCompany.value = name;
            if (bidContact) bidContact.value = name;
        },

        bindEvents() {
            // =========================================
            // Landing Page Events
            // =========================================
            
            // Nav Buttons
            const navLoginBtn = document.getElementById('navLoginBtn');
            const navRegisterBtn = document.getElementById('navRegisterBtn');
            if (navLoginBtn) navLoginBtn.addEventListener('click', () => window.location.href = 'login.html');
            if (navRegisterBtn) navRegisterBtn.addEventListener('click', () => window.location.href = 'login.html');

            // Hero Search
            const heroSearchBtn = document.getElementById('heroSearchBtn');
            if (heroSearchBtn) {
                heroSearchBtn.addEventListener('click', () => this.handleHeroSearch());
            }
            // Allow Enter key on hero search input
            const heroSearchInput = document.getElementById('heroSearchInput');
            if (heroSearchInput) {
                heroSearchInput.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') this.handleHeroSearch();
                });
            }

            // Category cards on landing page
            document.querySelectorAll('.category-card[data-category]').forEach(card => {
                card.addEventListener('click', (e) => {
                    e.preventDefault();
                    const category = card.getAttribute('data-category');
                    sessionStorage.setItem('heroCategory', category);
                    window.location.href = 'dashboard.html';
                });
            });

            // View All Active Bids
            const viewAllBidsBtn = document.getElementById('viewAllBidsBtn');
            if (viewAllBidsBtn) {
                viewAllBidsBtn.addEventListener('click', () => window.location.href = 'dashboard.html');
            }

            // CTA Register button
            const ctaRegisterBtn = document.getElementById('ctaRegisterBtn');
            if (ctaRegisterBtn) {
                ctaRegisterBtn.addEventListener('click', () => window.location.href = 'login.html');
            }

            // Feature section buttons
            const featureRegVendor = document.getElementById('featureRegisterVendorBtn');
            if (featureRegVendor) {
                featureRegVendor.addEventListener('click', () => window.location.href = 'login.html');
            }
            const featureLearnBuyer = document.getElementById('featureLearnBuyerBtn');
            if (featureLearnBuyer) {
                featureLearnBuyer.addEventListener('click', () => window.location.href = 'contact.html');
            }

            // Pricing signup buttons
            document.querySelectorAll('.pricing-signup-btn').forEach(btn => {
                btn.addEventListener('click', () => window.location.href = 'login.html');
            });

            // =========================================
            // Login / Register Page Events
            // =========================================
            
            // Login Form
            const loginForm = document.getElementById('loginForm');
            if (loginForm) {
                loginForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleLogin();
                });
            }

            // View Toggles (Login <-> Register)
            const goToRegisterBtn = document.getElementById('goToRegisterBtn');
            const goToLoginBtn = document.getElementById('goToLoginBtn');
            
            if (goToRegisterBtn) {
                goToRegisterBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.navigate('view-register');
                });
            }
            if (goToLoginBtn) {
                goToLoginBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.navigate('view-login');
                });
            }

            // Register Form
            const registerForm = document.getElementById('registerForm');
            if (registerForm) {
                registerForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleRegister();
                });
            }

            // =========================================
            // Dashboard Events
            // =========================================

            // Sidebar Navigation
            document.querySelectorAll('.nav-item[data-target]').forEach(item => {
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
                    e.currentTarget.classList.add('active');
                    this.navigate(e.currentTarget.getAttribute('data-target'));
                });
            });

            // Logout
            const logoutBtn = document.getElementById('sidebarLogoutBtn');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.handleLogout();
                });
            }

            // Mobile Menu
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const sidebar = document.querySelector('.sidebar');
            if (mobileMenuBtn && sidebar) {
                mobileMenuBtn.addEventListener('click', () => {
                    sidebar.classList.toggle('open');
                });
                // Close sidebar when clicking outside on mobile
                document.addEventListener('click', (e) => {
                    if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target !== mobileMenuBtn && !mobileMenuBtn.contains(e.target)) {
                        sidebar.classList.remove('open');
                    }
                });
            }

            // Search Tenders Filter
            const searchInput = document.getElementById('appSearchInput');
            const catFilter = document.getElementById('appCategoryFilter');
            if (searchInput) searchInput.addEventListener('input', () => this.renderAppTenders());
            if (catFilter) catFilter.addEventListener('change', () => this.renderAppTenders());

            // Bid Form
            const bidForm = document.getElementById('bidForm');
            if (bidForm) {
                bidForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.submitBid();
                });
            }
            
            const cancelBidBtn = document.getElementById('cancelBidBtn');
            if (cancelBidBtn) {
                cancelBidBtn.addEventListener('click', () => this.navigate('view-tender-detail'));
            }

            const backToDetailBtn = document.getElementById('backToDetailBtn');
            if (backToDetailBtn) {
                backToDetailBtn.addEventListener('click', () => this.navigate('view-tender-detail'));
            }

            // Detail Page Actions
            const applyBtn = document.getElementById('applyBtn');
            if (applyBtn) {
                applyBtn.addEventListener('click', () => {
                    if (this.state.currentTender) {
                        document.getElementById('applyTenderTitle').textContent = this.state.currentTender.title;
                        this.navigate('view-apply');
                    }
                });
            }

            const saveTenderBtn = document.getElementById('saveTenderBtn');
            if (saveTenderBtn) {
                saveTenderBtn.addEventListener('click', () => {
                    this.toggleSaveCurrentTender();
                });
            }

            // Notification Bell
            const notifBtn = document.querySelector('.btn-icon-notif');
            if (notifBtn) {
                notifBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.toggleNotificationDropdown();
                });
                // Close dropdown when clicking outside
                document.addEventListener('click', () => {
                    const dropdown = document.getElementById('notifDropdown');
                    if (dropdown) dropdown.classList.add('hidden');
                });
            }

            // Profile Save
            const profileSaveBtn = document.getElementById('profileSaveBtn');
            if (profileSaveBtn) {
                profileSaveBtn.addEventListener('click', () => {
                    this.saveProfile();
                });
            }

            // File upload zone
            const fileZone = document.querySelector('.file-upload-zone');
            if (fileZone) {
                const fileInput = document.createElement('input');
                fileInput.type = 'file';
                fileInput.className = 'file-input';
                fileInput.accept = '.pdf,.zip,.doc,.docx,.xlsx';
                fileInput.multiple = true;
                fileInput.addEventListener('change', (e) => {
                    this.handleFileUpload(e.target.files);
                });
                fileZone.appendChild(fileInput);

                // Drag and drop
                fileZone.addEventListener('dragover', (e) => {
                    e.preventDefault();
                    fileZone.style.borderColor = 'var(--primary-main)';
                    fileZone.style.background = 'rgba(59, 130, 246, 0.05)';
                });
                fileZone.addEventListener('dragleave', () => {
                    fileZone.style.borderColor = '';
                    fileZone.style.background = '';
                });
                fileZone.addEventListener('drop', (e) => {
                    e.preventDefault();
                    fileZone.style.borderColor = '';
                    fileZone.style.background = '';
                    this.handleFileUpload(e.dataTransfer.files);
                });
            }
        },

        handleHeroSearch() {
            const searchVal = document.getElementById('heroSearchInput')?.value || '';
            const categoryVal = document.getElementById('heroCategoryFilter')?.value || '';
            
            if (searchVal) sessionStorage.setItem('heroSearch', searchVal);
            if (categoryVal) sessionStorage.setItem('heroCategory', categoryVal);
            
            window.location.href = 'dashboard.html';
        },

        handleFileUpload(files) {
            const fileZone = document.querySelector('.file-upload-zone');
            if (!fileZone || !files.length) return;

            // Show selected files
            let fileList = fileZone.querySelector('.file-list');
            if (!fileList) {
                fileList = document.createElement('div');
                fileList.className = 'file-list';
                fileList.style.cssText = 'margin-top: 16px; text-align: left;';
                fileZone.appendChild(fileList);
            }
            fileList.innerHTML = '';

            Array.from(files).forEach(file => {
                const item = document.createElement('div');
                item.style.cssText = 'display: flex; align-items: center; gap: 8px; padding: 8px 0; color: var(--text-primary); font-size: 0.9rem;';
                const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
                item.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                    <span>${file.name} (${sizeMB} MB)</span>
                `;
                fileList.appendChild(item);
            });
            showToast(`${files.length} file(s) selected successfully.`, 'success');
        },

        toggleNotificationDropdown() {
            let dropdown = document.getElementById('notifDropdown');
            if (!dropdown) {
                // Create dropdown
                dropdown = document.createElement('div');
                dropdown.id = 'notifDropdown';
                dropdown.className = 'notif-dropdown';
                document.querySelector('.header-actions')?.appendChild(dropdown);
            }

            if (dropdown.classList.contains('hidden') || !dropdown.innerHTML) {
                this.renderNotifications(dropdown);
                dropdown.classList.remove('hidden');
            } else {
                dropdown.classList.add('hidden');
            }
        },

        renderNotifications(dropdown) {
            const unread = this.state.notifications.filter(n => !n.read).length;
            
            dropdown.innerHTML = `
                <div class="notif-header">
                    <h4>Notifications</h4>
                    <button class="btn btn-ghost btn-sm" id="markAllReadBtn" style="padding: 4px 8px; font-size: 0.75rem;">Mark all read</button>
                </div>
                <div class="notif-list">
                    ${this.state.notifications.map(n => `
                        <div class="notif-item ${n.read ? '' : 'notif-unread'}" data-notif-id="${n.id}">
                            <div class="notif-dot-wrapper">
                                ${n.read ? '' : '<span class="notif-dot"></span>'}
                            </div>
                            <div class="notif-content">
                                <p>${n.text}</p>
                                <small>${n.time}</small>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="notif-footer">
                    <span>${unread} unread notification${unread !== 1 ? 's' : ''}</span>
                </div>
            `;

            // Mark all read button
            dropdown.querySelector('#markAllReadBtn')?.addEventListener('click', (e) => {
                e.stopPropagation();
                this.state.notifications.forEach(n => n.read = true);
                this.renderNotifications(dropdown);
                this.updateNotifBadge();
                showToast('All notifications marked as read.', 'info');
            });

            // Mark individual as read on click
            dropdown.querySelectorAll('.notif-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const id = item.getAttribute('data-notif-id');
                    const notif = this.state.notifications.find(n => n.id === id);
                    if (notif) notif.read = true;
                    this.renderNotifications(dropdown);
                    this.updateNotifBadge();
                });
            });
        },

        updateNotifBadge() {
            const badge = document.querySelector('.notif-badge');
            const unread = this.state.notifications.filter(n => !n.read).length;
            if (badge) {
                if (unread > 0) {
                    badge.textContent = unread;
                    badge.style.display = 'flex';
                } else {
                    badge.style.display = 'none';
                }
            }
        },

        saveProfile() {
            const company = document.getElementById('profileCompanyName')?.value;
            const regNum = document.getElementById('profileRegNum')?.value;
            
            // Save to localStorage
            const profileData = {
                companyName: company,
                registrationNumber: regNum,
                savedAt: new Date().toISOString()
            };
            localStorage.setItem('tenderProfile', JSON.stringify(profileData));
            showToast('Profile updated successfully!', 'success');
        },

        async checkAuth() {
            if (!supabase) return;
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            try {
                const { data: { session } } = await supabase.auth.getSession();
                if (session) {
                    this.state.user = session.user;
                    this.updateUserProfileUI();
                    if (currentPage !== 'dashboard.html') {
                        window.location.href = 'dashboard.html';
                    }
                }
                // If no session, we let init() handle demo mode fallback
            } catch (error) {
                console.warn("Auth session check failed (demo mode will be used):", error);
                // Don't redirect to login on error — let init() handle demo mode
            }
        },

        async handleLogin() {
            const email = document.getElementById('username').value;
            const pass = document.getElementById('password').value;
            const errorEl = document.getElementById('loginError');
            const btn = document.querySelector('#loginForm button[type="submit"]');

            errorEl.classList.add('hidden');
            btn.textContent = 'Logging in...';
            btn.disabled = true;

            if (!supabase) {
                // Demo mode without Supabase
                this.state.user = { email: email, user_metadata: { company_name: 'Demo User' } };
                showToast('Logged in successfully! (Demo Mode)', 'success');
                setTimeout(() => window.location.href = 'dashboard.html', 1000);
                return;
            }

            try {
                const { data, error } = await supabase.auth.signInWithPassword({
                    email: email,
                    password: pass,
                });

                if (error) throw error;
                document.getElementById('loginForm').reset();
                showToast('Login successful! Redirecting...', 'success');
            } catch (error) {
                errorEl.textContent = error.message || 'Invalid credentials. Please try again.';
                errorEl.classList.remove('hidden');
            } finally {
                btn.textContent = 'Login to Account';
                btn.disabled = false;
            }
        },

        async handleRegister() {
            const email = document.getElementById('regEmail').value;
            const pass = document.getElementById('regPassword').value;
            const company = document.getElementById('regCompany').value;
            
            const errorEl = document.getElementById('registerError');
            const successEl = document.getElementById('registerSuccess');
            const btn = document.querySelector('#registerForm button[type="submit"]');

            errorEl.classList.add('hidden');
            successEl.classList.add('hidden');
            btn.textContent = 'Creating Account...';
            btn.disabled = true;

            if (!supabase) {
                // Demo mode
                successEl.textContent = 'Registration successful! (Demo Mode) You can now log in.';
                successEl.classList.remove('hidden');
                document.getElementById('registerForm').reset();
                showToast('Account created successfully! (Demo Mode)', 'success');
                btn.textContent = 'Create Account';
                btn.disabled = false;
                return;
            }

            try {
                const { data, error } = await supabase.auth.signUp({
                    email: email,
                    password: pass,
                    options: {
                        data: {
                            company_name: company
                        },
                        emailRedirectTo: window.location.origin + '/verify.html'
                    }
                });

                if (error) throw error;
                
                successEl.classList.remove('hidden');
                document.getElementById('registerForm').reset();
                
                if (data.user && data.session) {
                    // Auto signed in
                    showToast('Account created & signed in!', 'success');
                } else {
                    successEl.textContent = 'Registration successful! Please check your email to confirm your account before logging in.';
                    showToast('Check your email to verify your account.', 'info');
                }
            } catch (error) {
                errorEl.textContent = error.message || 'Registration failed. Please try again.';
                errorEl.classList.remove('hidden');
            } finally {
                btn.textContent = 'Create Account';
                btn.disabled = false;
            }
        },

        async handleLogout() {
            try {
                if (supabase) {
                    await supabase.auth.signOut();
                } else {
                    this.state.user = null;
                    window.location.href = 'login.html';
                }
                showToast('Logged out successfully.', 'info');
            } catch (error) {
                console.error('Error logging out:', error);
            }
        },

        navigate(viewId) {
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';

            // Close mobile sidebar if open
            const sidebar = document.querySelector('.sidebar');
            if (sidebar && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }

            // MPA Redirects
            if (viewId === 'view-landing') {
                if (currentPage !== 'index.html' && currentPage !== '') {
                    window.location.href = 'index.html';
                    return;
                }
            } else if (viewId === 'view-login' || viewId === 'view-register') {
                if (currentPage !== 'login.html') {
                    window.location.href = 'login.html';
                    return;
                }
            } else {
                if (currentPage !== 'dashboard.html') {
                    window.location.href = 'dashboard.html';
                    return;
                }
            }

            // Safe DOM manipulations for current page
            document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
            document.querySelectorAll('.app-view').forEach(v => v.classList.add('hidden'));

            const layout = document.getElementById('app-layout');
            if (layout && (viewId === 'view-landing' || viewId === 'view-login' || viewId === 'view-register')) {
                layout.classList.add('hidden');
            } else if (layout) {
                layout.classList.remove('hidden');
            }

            const targetView = document.getElementById(viewId);
            if (targetView) targetView.classList.remove('hidden');

            const landingView = document.getElementById('view-landing');
            if (landingView && viewId !== 'view-landing') landingView.classList.add('hidden');

            // Update Page Title
            const titles = {
                'view-dashboard': 'Dashboard',
                'view-tender-list': 'Search Tenders',
                'view-tender-detail': 'Tender Details',
                'view-apply': 'Submit Proposal',
                'view-my-bids': 'My Bids',
                'view-saved-tenders': 'Saved Tenders',
                'view-profile': 'Company Profile'
            };
            
            const pageTitleEl = document.getElementById('currentPageTitle');
            if (pageTitleEl && titles[viewId]) {
                pageTitleEl.textContent = titles[viewId];
            }

            // Trigger render functions
            if (viewId === 'view-dashboard') this.renderDashboard();
            if (viewId === 'view-tender-list') this.renderAppTenders();
            if (viewId === 'view-my-bids') this.renderMyBids();
            if (viewId === 'view-saved-tenders') this.renderSavedTenders();
        },

        openTenderDetails(id) {
            const tender = tenders.find(t => t.id === id);
            if (!tender) return;
            
            this.state.currentTender = tender;
            
            document.getElementById('detailTitle').textContent = tender.title;
            document.getElementById('detailCategory').textContent = tender.category;
            document.getElementById('detailDeadline').textContent = tender.deadline;
            document.getElementById('detailValue').textContent = tender.value;
            document.getElementById('detailAgency').textContent = tender.agency;
            document.getElementById('detailDesc').textContent = tender.description;

            // Update Save Button status
            const saveBtn = document.getElementById('saveTenderBtn');
            if (this.state.savedTenders.includes(tender.id)) {
                saveBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" class="mr-2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg> Saved';
                saveBtn.style.color = 'var(--primary-main)';
                saveBtn.style.borderColor = 'var(--primary-main)';
            } else {
                saveBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mr-2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg> Save for Later';
                saveBtn.style.color = '';
                saveBtn.style.borderColor = '';
            }

            this.navigate('view-tender-detail');
        },

        toggleSaveCurrentTender() {
            if (!this.state.currentTender) return;
            const tid = this.state.currentTender.id;
            const index = this.state.savedTenders.indexOf(tid);
            
            if (index > -1) {
                this.state.savedTenders.splice(index, 1);
                showToast('Tender removed from saved list.', 'info');
            } else {
                this.state.savedTenders.push(tid);
                showToast('Tender saved for later!', 'success');
            }
            
            localStorage.setItem('tenderSaved', JSON.stringify(this.state.savedTenders));
            this.openTenderDetails(tid);
        },

        submitBid() {
            if (!this.state.currentTender) return;
            
            const amount = document.getElementById('bidAmount').value;
            
            if (!amount || parseFloat(amount) <= 0) {
                showToast('Please enter a valid bid amount.', 'error');
                return;
            }

            const newBid = {
                id: 'b-' + Date.now().toString(36),
                tenderId: this.state.currentTender.id,
                tenderTitle: this.state.currentTender.title,
                amount: amount,
                submittedAt: new Date().toLocaleDateString(),
                status: 'Pending'
            };
            
            this.state.myBids.push(newBid);
            localStorage.setItem('tenderBids', JSON.stringify(this.state.myBids));
            
            document.getElementById('bidForm').reset();
            // Clear file list
            const fileList = document.querySelector('.file-list');
            if (fileList) fileList.innerHTML = '';
            
            showToast(`Bid submitted successfully for "${this.state.currentTender.title}"!`, 'success');
            this.navigate('view-my-bids');
        },

        // =========================================
        // Render Functions
        // =========================================
        
        renderLandingTenders() {
            const list = document.getElementById('tendersList');
            if (!list) return;
            list.innerHTML = '';
            
            tenders.slice(0, 6).forEach((tender, index) => {
                const card = this.createTenderCardHTML(tender, index, true);
                list.appendChild(card);
            });
        },

        renderDashboard() {
            // Update Stats
            const savedCount = document.getElementById('dashboardSavedCount');
            const activeBids = document.getElementById('dashboardActiveBids');
            const wonContracts = document.getElementById('dashboardWonContracts');
            const pendingReviews = document.getElementById('dashboardPendingReviews');
            
            if (savedCount) savedCount.textContent = this.state.savedTenders.length;
            if (activeBids) activeBids.textContent = this.state.myBids.filter(b => b.status === 'Pending').length;
            if (wonContracts) wonContracts.textContent = this.state.myBids.filter(b => b.status === 'Accepted').length;
            if (pendingReviews) pendingReviews.textContent = this.state.myBids.filter(b => b.status === 'Pending').length;
            
            // Render mini list (latest 3)
            const list = document.getElementById('dashboardTendersList');
            if (!list) return;
            list.innerHTML = '';
            
            tenders.slice(0, 3).forEach(tender => {
                const item = document.createElement('div');
                item.className = 'doc-item';
                item.style.cursor = 'pointer';
                item.innerHTML = `
                    <div style="flex-grow: 1;">
                        <h4 style="color: var(--text-primary); margin-bottom: 4px;">${tender.title}</h4>
                        <span style="font-size: 0.8rem;">${tender.agency} • <span style="color: var(--warning)">${tender.deadline}</span></span>
                    </div>
                    <button class="btn btn-ghost btn-sm">View</button>
                `;
                item.addEventListener('click', () => this.openTenderDetails(tender.id));
                list.appendChild(item);
            });

            // Update notif badge
            this.updateNotifBadge();
        },

        renderAppTenders() {
            const grid = document.getElementById('appTendersGrid');
            if (!grid) return;
            
            const search = (document.getElementById('appSearchInput')?.value || '').toLowerCase();
            const filter = document.getElementById('appCategoryFilter')?.value || 'all';
            
            grid.innerHTML = '';
            
            let count = 0;
            tenders.forEach((tender) => {
                const matchSearch = tender.title.toLowerCase().includes(search) || 
                                   tender.description.toLowerCase().includes(search) ||
                                   tender.agency.toLowerCase().includes(search);
                const matchCat = filter === 'all' || tender.category === filter;
                
                if (matchSearch && matchCat) {
                    const card = this.createTenderCardHTML(tender, count, false);
                    grid.appendChild(card);
                    count++;
                }
            });

            if (count === 0) {
                grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">No tenders found matching your criteria.</div>';
            }
        },

        renderMyBids() {
            const tbody = document.getElementById('myBidsTableBody');
            const noRow = document.getElementById('noBidsRow');
            if (!tbody || !noRow) return;
            
            // Clear existing data rows
            Array.from(tbody.children).forEach(row => {
                if (row.id !== 'noBidsRow') tbody.removeChild(row);
            });
            
            if (this.state.myBids.length === 0) {
                noRow.style.display = 'table-row';
            } else {
                noRow.style.display = 'none';
                
                this.state.myBids.forEach(bid => {
                    const tr = document.createElement('tr');
                    const statusClass = bid.status === 'Accepted' ? 'status-accepted' : 'status-pending';
                    tr.innerHTML = `
                        <td style="font-weight: 500; color: var(--text-primary);">${bid.tenderTitle}</td>
                        <td>$${parseFloat(bid.amount).toLocaleString()}</td>
                        <td>${bid.submittedAt}</td>
                        <td><span class="status-badge ${statusClass}">${bid.status}</span></td>
                        <td>
                            <button class="btn btn-ghost" style="padding: 4px 8px; font-size: 0.8rem;" onclick="app.openTenderDetails('${bid.tenderId}')">View Tender</button>
                        </td>
                    `;
                    tbody.appendChild(tr);
                });
            }
        },

        renderSavedTenders() {
            const grid = document.getElementById('savedTendersGrid');
            const noMsg = document.getElementById('noSavedMessage');
            if (!grid || !noMsg) return;
            
            // Clear existing cards, keep the noMsg element
            Array.from(grid.children).forEach(child => {
                if (child.id !== 'noSavedMessage') grid.removeChild(child);
            });
            
            if (this.state.savedTenders.length === 0) {
                noMsg.classList.remove('hidden');
            } else {
                noMsg.classList.add('hidden');
                
                this.state.savedTenders.forEach((tid, i) => {
                    const tender = tenders.find(t => t.id === tid);
                    if (tender) {
                        const card = this.createTenderCardHTML(tender, i, false);
                        grid.appendChild(card);
                    }
                });
            }
        },

        // Helper
        createTenderCardHTML(tender, index, isLanding = false) {
            const delay = index * 100;
            const card = document.createElement('div');
            card.className = 'tender-card';
            if (isLanding) card.classList.add('animate-on-scroll');
            card.style.transitionDelay = `${delay}ms`;

            card.innerHTML = `
                <div class="tender-meta">
                    <span class="tender-tag">${tender.category}</span>
                    <span class="tender-value">${tender.value}</span>
                </div>
                <h3 class="tender-title">${tender.title}</h3>
                <p class="tender-desc">${tender.description}</p>
                <div class="tender-footer">
                    <span class="tender-deadline">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                            <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                        ${tender.deadline}
                    </span>
                    <button class="btn btn-ghost" style="padding: 4px 8px; font-size: 0.875rem;">View Details &rarr;</button>
                </div>
            `;
            
            card.addEventListener('click', () => {
                const currentPage = window.location.pathname.split('/').pop() || 'index.html';
                if (currentPage === 'dashboard.html') {
                    this.openTenderDetails(tender.id);
                } else {
                    // From landing page — redirect to dashboard and store tender to open
                    sessionStorage.setItem('openTenderId', tender.id);
                    window.location.href = 'dashboard.html';
                }
            });

            return card;
        }
    };

    // Initialize SPA
    app.init();

    // Check if we need to open a specific tender after redirect
    const openTenderId = sessionStorage.getItem('openTenderId');
    if (openTenderId) {
        sessionStorage.removeItem('openTenderId');
        app.openTenderDetails(openTenderId);
    }

    // Intersection Observer for scroll animations (Landing Page)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll, .category-card, .feature-column, .pricing-card, .testimonial-card').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });

    // Add scroll animation styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .animate-on-scroll.is-visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                navbar.style.background = 'rgba(3, 7, 18, 0.95)';
                navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
            } else {
                navbar.style.background = 'var(--bg-base)';
                navbar.style.boxShadow = 'none';
            }
        });
    }
});
