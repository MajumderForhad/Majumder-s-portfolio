if (typeof lucide !== 'undefined') lucide.createIcons();

        // Tabbed Single-Page Navigation (Show one section at a time)
        const pageSections = document.querySelectorAll('.page-section');
        const navTabLinks = document.querySelectorAll('.nav-tab-link');

        function activateTab(tabId) {
            const targetId = document.getElementById(tabId) ? tabId : 'home';
            pageSections.forEach(sec => {
                if (sec.id === targetId) {
                    sec.classList.remove('hidden');
                } else {
                    sec.classList.add('hidden');
                }
            });

            navTabLinks.forEach(link => {
                if (!link.closest('header')) return;
                if (link.getAttribute('data-tab') === targetId) {
                    link.classList.add('bg-brand-600', 'text-white', 'font-semibold');
                    link.classList.remove('text-slate-600', 'dark:text-slate-300');
                } else {
                    link.classList.remove('bg-brand-600', 'text-white', 'font-semibold');
                    link.classList.add('text-slate-600', 'dark:text-slate-300');
                }
            });
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        navTabLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const tabId = link.getAttribute('data-tab');
                if (tabId) {
                    history.replaceState(null, '', '#' + tabId);
                    activateTab(tabId);
                }
            });
        });

        const logoLink = document.querySelector('header a[href="#home"]');
        if (logoLink) {
            logoLink.addEventListener('click', (e) => {
                e.preventDefault();
                history.replaceState(null, '', '#home');
                activateTab('home');
            });
        }

        // Load initial tab from URL hash or default to 'home'
        const initialHash = window.location.hash.replace('#', '') || 'home';
        activateTab(initialHash);

        // Dark / Light Theme
        const themeToggleBtn = document.getElementById('theme-toggle');
        const htmlEl = document.documentElement;
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            htmlEl.classList.add('dark');
        }
        if (themeToggleBtn) {
            themeToggleBtn.addEventListener('click', () => {
                htmlEl.classList.toggle('dark');
                localStorage.theme = htmlEl.classList.contains('dark') ? 'dark' : 'light';
            });
        }

        // Mobile Menu
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const menuIconOpen = document.getElementById('menu-icon-open');
        const menuIconClose = document.getElementById('menu-icon-close');

        function toggleMobileMenu() {
            const isHidden = mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden');
            menuIconOpen.classList.toggle('hidden', isHidden);
            menuIconClose.classList.toggle('hidden', !isHidden);
        }
        if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMobileMenu);
        document.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (!mobileMenu.classList.contains('hidden')) toggleMobileMenu();
            });
        });

        // Toast & Copy Email
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toast-message');
        function showToast(msg) {
            if (!toast || !toastMessage) return;
            toastMessage.textContent = msg;
            toast.classList.remove('translate-y-20', 'opacity-0');
            setTimeout(() => toast.classList.add('translate-y-20', 'opacity-0'), 2800);
        }

        const copyEmailBtn = document.getElementById('copy-email-btn');
        if (copyEmailBtn) {
            copyEmailBtn.addEventListener('click', () => {
                const tempInput = document.createElement('input');
                tempInput.value = 'mf.majumder@gmail.com';
                document.body.appendChild(tempInput);
                tempInput.select();
                try {
                    document.execCommand('copy');
                    showToast('Email copied: mf.majumder@gmail.com');
                } catch (err) {
                    showToast('Contact: mf.majumder@gmail.com');
                }
                document.body.removeChild(tempInput);
            });
        }

        // Workshop Filter
        const filterButtons = document.querySelectorAll('.workshop-filter');
        const workshopCards = document.querySelectorAll('.workshop-card');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');
                filterButtons.forEach(b => {
                    b.classList.remove('bg-brand-600', 'text-white', 'shadow-xs');
                    b.classList.add('bg-white', 'text-slate-600', 'dark:bg-slate-900', 'dark:text-slate-300');
                });
                btn.classList.remove('bg-white', 'text-slate-600', 'dark:bg-slate-900', 'dark:text-slate-300');
                btn.classList.add('bg-brand-600', 'text-white', 'shadow-xs');
                workshopCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });

        // Thoughts Modal
        const essays = [
            {
                meta: "HR Operations • 4 min read",
                title: "Data Integrity & Empathy in Managing 350+ Employee Records",
                paragraphs: [
                    "Behind every row in an ERP or HRIS system is an individual relying on accurate attendance logs, timely leave approvals, and error-free payroll verification. When managing records for over 350 employees, operational precision directly translates into employee trust.",
                    "Combining structured digital record-keeping with open, responsive communication—especially when coordinating with distributed field sales teams—ensures that policies are not merely documented, but clearly understood and fairly applied."
                ]
            },
            {
                meta: "Workplace Compliance • 5 min read",
                title: "Proactive Grievance Handling Under Bangladesh Labour Law",
                paragraphs: [
                    "Effective HR compliance goes beyond checklist audits; it is rooted in proactive listening and fair dispute resolution aligned with Bangladesh Labour Law and factory compliance guidelines.",
                    "When employees have a clear, respectful channel to raise inquiries and grievances early, organizations prevent minor misunderstandings from escalating and cultivate a safer, more productive workplace culture."
                ]
            },
            {
                meta: "Development Economics • 6 min read",
                title: "Dignity at Work: Lessons from Grassroots Inclusion Programs",
                paragraphs: [
                    "My academic training in Development Economics at the University of Dhaka taught me how labor markets shape human well-being. Volunteering with Democracywatch's ProHuRI program brought those principles into sharp focus.",
                    "Facilitating yard meetings and medical camps for women domestic workers underscored a universal truth across both social initiatives and corporate HR: workplace safety, healthcare awareness, and dignity are foundational to sustainable human development."
                ]
            }
        ];

        const articleModal = document.getElementById('article-modal');
        function openArticleModal(index) {
            const essay = essays[index];
            if (!essay || !articleModal) return;
            document.getElementById('modal-meta').textContent = essay.meta;
            document.getElementById('modal-title').textContent = essay.title;
            document.getElementById('modal-body').innerHTML = essay.paragraphs.map(p => `<p>${p}</p>`).join('');
            articleModal.classList.remove('hidden');
            articleModal.classList.add('flex');
        }
        function closeArticleModal() {
            if (!articleModal) return;
            articleModal.classList.add('hidden');
            articleModal.classList.remove('flex');
        }
        if (articleModal) {
            articleModal.addEventListener('click', (e) => {
                if (e.target === articleModal) closeArticleModal();
            });
        }

        // Visual Live Edit Mode
        let isEditMode = false;
        let activeImageTarget = null;
        const toggleEditBtn = document.getElementById('toggle-edit-btn');
        const editBtnText = document.getElementById('edit-btn-text');
        const imageUploadInput = document.getElementById('image-upload-input');

        if (toggleEditBtn) {
            toggleEditBtn.addEventListener('click', () => {
                isEditMode = !isEditMode;
                const editableText = document.querySelectorAll('main h1, main h2, main h3, main p, main li, main span, main figcaption p');
                const editableImages = document.querySelectorAll('.editable-img');

                if (isEditMode) {
                    editBtnText.textContent = 'Finish Editing';
                    editableText.forEach(el => {
                        el.setAttribute('contenteditable', 'true');
                        el.classList.add('outline-dashed', 'outline-1', 'outline-brand-400/70', 'rounded');
                    });
                    editableImages.forEach(img => {
                        img.classList.add('cursor-pointer', 'ring-4', 'ring-brand-500');
                        img.title = 'Click to replace photo';
                    });
                    showToast('Edit Mode ON: Click any text or photo to edit.');
                } else {
                    editBtnText.textContent = 'Edit Website';
                    editableText.forEach(el => {
                        el.removeAttribute('contenteditable');
                        el.classList.remove('outline-dashed', 'outline-1', 'outline-brand-400/70', 'rounded');
                    });
                    editableImages.forEach(img => {
                        img.classList.remove('cursor-pointer', 'ring-4', 'ring-brand-500');
                        img.removeAttribute('title');
                    });
                    showToast('Edits saved! Use the top download buttons to save your files.');
                }
            });
        }

        document.querySelectorAll('.editable-img').forEach(img => {
            img.addEventListener('click', () => {
                if (!isEditMode) return;
                activeImageTarget = img;
                imageUploadInput.click();
            });
        });

        if (imageUploadInput) {
            imageUploadInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (!file || !activeImageTarget) return;
                const reader = new FileReader();
                reader.onload = (event) => {
                    activeImageTarget.src = event.target.result;
                    showToast('Photo updated!');
                };
                reader.readAsDataURL(file);
                imageUploadInput.value = '';
            });
        }

        // Direct Separate File Downloads (index.html, style.css, script.js)
        function triggerBlobDownload(filename, content, mimeType) {
            const blob = new Blob([content], { type: mimeType });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }

        function downloadSeparateFile(type) {
            if (isEditMode && toggleEditBtn) toggleEditBtn.click();

            const cssContent = `/* Custom Portfolio Styles — Mohammad Forhad Hossan Mojumder */
html { scroll-behavior: smooth; }
body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
h1, h2, h3, .font-display { font-family: 'Plus Jakarta Sans', sans-serif; }
::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background-color: rgba(100, 116, 139, 0.35); border-radius: 9999px; }
[contenteditable="true"]:focus { outline: 2px solid #059669; background-color: rgba(16, 185, 129, 0.08); padding: 2px 4px; }`;

            const inlineScriptEl = document.querySelector('body > script:last-of-type');
            const jsContent = inlineScriptEl ? inlineScriptEl.textContent.trim() : '';

            if (type === 'css') {
                triggerBlobDownload('style.css', cssContent, 'text/css');
                showToast('Downloaded: style.css');
            } else if (type === 'js') {
                triggerBlobDownload('script.js', jsContent, 'application/javascript');
                showToast('Downloaded: script.js');
            } else {
                const cloneDoc = document.documentElement.cloneNode(true);
                const styleTag = cloneDoc.querySelector('head > style');
                if (styleTag) styleTag.remove();
                const lastScript = cloneDoc.querySelector('body > script:last-of-type');
                if (lastScript) {
                    const scriptTag = document.createElement('script');
                    scriptTag.src = 'script.js';
                    lastScript.replaceWith(scriptTag);
                }
                triggerBlobDownload('index.html', '<!DOCTYPE html>\n' + cloneDoc.outerHTML, 'text/html');
                showToast('Downloaded: index.html');
            }
        }