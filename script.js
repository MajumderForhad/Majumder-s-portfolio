/* ==========================================================================
   Portfolio Interactive Scripts — Mohammad Forhad Hossan Mojumder
   ========================================================================== */

if (typeof lucide !== 'undefined') lucide.createIcons();

// 0. Tabbed Single-Page Navigation (Show one section at a time)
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
        if (link.getAttribute('data-tab') === 'contact') return;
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

const initialHash = window.location.hash.replace('#', '') || 'home';
activateTab(initialHash);

// 1. Dark / Light Theme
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

// 2. Mobile Menu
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

// 3. Toast & Copy Email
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

// 4. Workshop Filter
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

// 5. Thoughts Modal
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

// 6. Hidden Admin Mode (?edit=true) — Direct Photo Upload & Live Text Editing
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('edit') === 'true') {
    const adminBar = document.createElement('div');
    adminBar.className = 'fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 z-50 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-700 dark:border-slate-200 flex flex-wrap items-center gap-3 text-xs font-semibold';
    adminBar.innerHTML = `
        <span class="flex items-center gap-1.5 text-brand-400 dark:text-brand-600">
            <span class="w-2.5 h-2.5 rounded-full bg-brand-500 animate-ping"></span>
            Admin Edit Mode Active
        </span>
        <span class="text-slate-300 dark:text-slate-600 hidden md:inline">| Click any text to edit or click any photo to upload a new one</span>
        <button id="admin-save-html" class="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-sm transition cursor-pointer">
            Save & Download index.html
        </button>
    `;
    document.body.appendChild(adminBar);

    // Make all text sections editable
    document.querySelectorAll('main h1, main h2, main h3, main p, main li, main span, main figcaption, footer p').forEach(el => {
        if (el.children.length === 0 || el.tagName === 'P' || el.tagName === 'H1' || el.tagName === 'LI') {
            el.setAttribute('contenteditable', 'true');
            el.classList.add('hover:ring-1', 'hover:ring-brand-500/50', 'rounded');
        }
    });

    // Enable click-to-upload photo replacement
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.className = 'hidden';
    document.body.appendChild(fileInput);

    let activeImg = null;
    document.querySelectorAll('img.editable-img').forEach(img => {
        img.style.cursor = 'pointer';
        img.title = 'Click to upload your photo from computer/phone';
        img.classList.add('ring-2', 'ring-brand-500', 'ring-offset-2');
        img.addEventListener('click', (e) => {
            e.preventDefault();
            activeImg = img;
            fileInput.click();
        });
    });

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file || !activeImg) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            activeImg.src = event.target.result;
            showToast('Photo updated! Click "Save & Download index.html" to keep changes.');
        };
        reader.readAsDataURL(file);
    });

    // Download clean updated index.html without admin bar
    document.getElementById('admin-save-html').addEventListener('click', () => {
        const clone = document.documentElement.cloneNode(true);
        const cloneAdminBar = clone.querySelector('#admin-save-html')?.closest('div');
        if (cloneAdminBar) cloneAdminBar.remove();
        clone.querySelectorAll('input[type="file"]').forEach(inp => inp.remove());
        clone.querySelectorAll('[contenteditable]').forEach(el => {
            el.removeAttribute('contenteditable');
            el.classList.remove('hover:ring-1', 'hover:ring-brand-500/50', 'rounded');
        });
        clone.querySelectorAll('img.editable-img').forEach(img => {
            img.removeAttribute('style');
            img.removeAttribute('title');
            img.classList.remove('ring-2', 'ring-brand-500', 'ring-offset-2');
        });

        const htmlContent = '<!DOCTYPE html>\n' + clone.outerHTML;
        const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'index.html';
        link.click();
        showToast('Updated index.html downloaded! Upload it to GitHub to publish.');
    });
}
