// ... existing code ...
// 6. Hidden Admin Mode (?edit=true) — Full MS Word-Style Visual Page Builder
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('edit') === 'true') {
    // Top MS Word-Style Formatting & Builder Toolbar
    const wordToolbar = document.createElement('div');
    wordToolbar.className = 'admin-ui-element fixed top-16 left-0 right-0 z-50 bg-slate-900 text-white border-b border-slate-700 px-4 py-2.5 shadow-xl flex flex-wrap items-center justify-between gap-2 text-xs';
    wordToolbar.innerHTML = `
        <div class="flex flex-wrap items-center gap-1.5">
            <span class="px-2.5 py-1 rounded-lg bg-brand-600 text-white font-bold flex items-center gap-1.5 mr-1">
                <span class="w-2 h-2 rounded-full bg-white animate-ping"></span> Word Editor
            </span>
            <button type="button" data-cmd="bold" title="Bold" class="fmt-btn px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 font-extrabold">B</button>
            <button type="button" data-cmd="italic" title="Italic" class="fmt-btn px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 italic font-serif">I</button>
            <button type="button" data-cmd="underline" title="Underline" class="fmt-btn px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 underline">U</button>
            <button type="button" id="fmt-font-inc" title="Increase Text Size" class="px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 font-bold">A+</button>
            <button type="button" id="fmt-font-dec" title="Decrease Text Size" class="px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 font-bold">A-</button>
            <input type="color" id="fmt-color" value="#059669" title="Text Color" class="w-7 h-7 rounded bg-slate-800 border border-slate-600 cursor-pointer p-0.5">
            <button type="button" data-cmd="insertUnorderedList" title="Bullet List" class="fmt-btn px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700">• List</button>
            <button type="button" id="insert-subhead-btn" title="Add Sub-headline" class="px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 font-semibold text-amber-300">+ Sub-Headline</button>
            <button type="button" id="insert-photo-btn" title="Insert New Photo Anywhere" class="px-2.5 py-1.5 rounded bg-emerald-700 hover:bg-emerald-600 font-semibold text-white">+ Add Photo</button>
        </div>
        <div class="flex items-center gap-2">
            <button type="button" id="admin-save-html" class="px-4 py-1.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold shadow-md transition cursor-pointer">
                💾 Save & Download index.html
            </button>
        </div>
    `;
    document.body.appendChild(wordToolbar);

    // Rich Text Formatting Commands
    wordToolbar.querySelectorAll('.fmt-btn').forEach(btn => {
        btn.addEventListener('mousedown', (e) => {
            e.preventDefault();
            document.execCommand(btn.getAttribute('data-cmd'), false, null);
        });
    });

    document.getElementById('fmt-color').addEventListener('input', (e) => {
        document.execCommand('foreColor', false, e.target.value);
    });

    let currentFontSize = 4;
    document.getElementById('fmt-font-inc').addEventListener('mousedown', (e) => {
        e.preventDefault();
        if (currentFontSize < 7) currentFontSize++;
        document.execCommand('fontSize', false, currentFontSize);
    });
    document.getElementById('fmt-font-dec').addEventListener('mousedown', (e) => {
        e.preventDefault();
        if (currentFontSize > 1) currentFontSize--;
        document.execCommand('fontSize', false, currentFontSize);
    });

    // Insert Sub-Headline inside active section
    document.getElementById('insert-subhead-btn').addEventListener('click', () => {
        const activeSection = document.querySelector('.page-section:not(.hidden)') || document.querySelector('main');
        const sub = document.createElement('div');
        sub.className = 'my-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 relative';
        sub.innerHTML = `
            <h3 contenteditable="true" class="font-display font-bold text-lg text-slate-900 dark:text-white">New Sub-Headline (Click to Edit)</h3>
            <p contenteditable="true" class="text-sm text-slate-600 dark:text-slate-300 mt-1">Write your detailed description or notes here just like MS Word...</p>
        `;
        activeSection.appendChild(sub);
        attachAdminControls(sub);
        showToast('New Sub-Headline added! Click inside to edit.');
    });

    // File Input for Photo Replacement or Insertion
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.className = 'admin-ui-element hidden';
    document.body.appendChild(fileInput);

    let activeImg = null;
    let insertNewPhotoMode = false;

    document.getElementById('insert-photo-btn').addEventListener('click', () => {
        insertNewPhotoMode = true;
        activeImg = null;
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            if (insertNewPhotoMode) {
                const activeSection = document.querySelector('.page-section:not(.hidden)') || document.querySelector('main');
                const gridContainer = activeSection.querySelector('.grid') || activeSection;
                const fig = document.createElement('figure');
                fig.className = 'group relative overflow-hidden rounded-3xl bg-slate-200 dark:bg-slate-800 aspect-[4/3] border border-slate-200/80 dark:border-slate-800 my-3';
                fig.innerHTML = `
                    <img src="${event.target.result}" alt="New Photo" class="editable-img w-full h-full object-cover">
                    <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-5 text-white">
                        <p contenteditable="true" class="text-xs font-medium text-brand-300">Location • Date (Click to edit)</p>
                        <p contenteditable="true" class="font-display font-bold text-sm mt-0.5">Photo Caption (Click to edit)</p>
                    </figcaption>
                `;
                gridContainer.appendChild(fig);
                setupImageControls(fig.querySelector('img'));
                attachAdminControls(fig);
                insertNewPhotoMode = false;
                showToast('New photo added! Click "Save & Download index.html" to keep.');
            } else if (activeImg) {
                activeImg.src = event.target.result;
                showToast('Photo replaced! Click "Save & Download index.html" to keep.');
            }
        };
        reader.readAsDataURL(file);
        fileInput.value = '';
    });

    function setupImageControls(img) {
        img.style.cursor = 'pointer';
        img.title = 'Click to replace this photo';
        img.classList.add('ring-2', 'ring-brand-500', 'ring-offset-2');
        img.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            insertNewPhotoMode = false;
            activeImg = img;
            fileInput.click();
        });
    }

    function makeTextEditable(root) {
        root.querySelectorAll('h1, h2, h3, p, li, span, figcaption').forEach(el => {
            if (el.closest('.admin-ui-element')) return;
            if (el.children.length === 0 || ['P', 'H1', 'H2', 'H3', 'LI'].includes(el.tagName)) {
                el.setAttribute('contenteditable', 'true');
                el.classList.add('hover:ring-1', 'hover:ring-brand-500/50', 'rounded');
            }
        });
    }

    function attachAdminControls(box) {
        if (box.closest('button') || box.closest('a') || box.closest('.admin-ui-element')) return;
        box.style.position = 'relative';

        const ctrlWrap = document.createElement('div');
        ctrlWrap.className = 'admin-ui-element absolute -top-3 right-2 z-40 flex items-center gap-1';

        // Duplicate / Add New Item Button
        const dupBtn = document.createElement('button');
        dupBtn.type = 'button';
        dupBtn.innerHTML = '+ Add Copy';
        dupBtn.title = 'Create another item like this';
        dupBtn.className = 'px-2 py-0.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-[10px] font-bold shadow cursor-pointer';
        dupBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const cloneBox = box.cloneNode(true);
            cloneBox.querySelectorAll('.admin-ui-element').forEach(ui => ui.remove());
            box.parentNode.insertBefore(cloneBox, box.nextSibling);
            makeTextEditable(cloneBox);
            cloneBox.querySelectorAll('img').forEach(setupImageControls);
            attachAdminControls(cloneBox);
            showToast('New option/card created! Click inside to edit.');
        });

        // Delete Box/Photo Button
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.innerHTML = '✕ Delete';
        delBtn.title = 'Delete this box or photo completely';
        delBtn.className = 'px-2 py-0.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold shadow cursor-pointer';
        delBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            box.remove();
            showToast('Deleted! Click "Save & Download index.html" to keep changes.');
        });

        ctrlWrap.appendChild(dupBtn);
        ctrlWrap.appendChild(delBtn);
        box.appendChild(ctrlWrap);
    }

    makeTextEditable(document.querySelector('main'));
    makeTextEditable(document.querySelector('footer'));
    document.querySelectorAll('main img').forEach(setupImageControls);
    document.querySelectorAll('main .rounded-3xl, main .rounded-2xl, main .rounded-xl, main figure, main article').forEach(attachAdminControls);

    // Save & Download Clean HTML
    document.getElementById('admin-save-html').addEventListener('click', () => {
        const clone = document.documentElement.cloneNode(true);
        clone.querySelectorAll('.admin-ui-element').forEach(el => el.remove());
        clone.querySelectorAll('[contenteditable]').forEach(el => {
            el.removeAttribute('contenteditable');
            el.classList.remove('hover:ring-1', 'hover:ring-brand-500/50', 'rounded');
        });
        clone.querySelectorAll('img').forEach(img => {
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
        showToast('Saved! Upload the downloaded index.html to GitHub.');
    });
}
