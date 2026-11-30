// function loadSidebar() {
//     fetch('asidebar.html')
//         .then(response => response.text())
//         .then(html => {
//             document.getElementById('sidebar-container').innerHTML = html;

//             // ✅ Wait for OverlayScrollbars to load before applying it
//             if (typeof $.fn.overlayScrollbars !== 'undefined') {
//                 $('.sidebar').overlayScrollbars({
//                     className: "os-theme-light", // Light theme scrollbar
//                     resize: "none",
//                     scrollbars: { autoHide: "leave" }
//                 });
//                 console.log("OverlayScrollbars initialized successfully.");
//             } else {
//                 console.error("OverlayScrollbars not found. Check script loading order.");
//             }

//             // ✅ Reinitialize AdminLTE dropdowns
//             $.getScript("../dist/js/adminlte.js", function () {
//                 console.log("AdminLTE reinitialized");
//             });

//             // ✅ Reattach dropdown click event listeners
//             document.querySelectorAll('.nav-item.has-treeview > a').forEach(item => {
//                 item.addEventListener('click', function (e) {
//                     e.preventDefault();
//                     const parent = item.parentElement;
//                     const isOpen = parent.classList.contains('menu-open');

//                     // Close other dropdowns
//                     document.querySelectorAll('.nav-item.has-treeview').forEach(el => el.classList.remove('menu-open'));

//                     // Toggle current dropdown
//                     if (!isOpen) parent.classList.add('menu-open');
//                 });
//             });

//             console.log("Sidebar loaded successfully.");
//         })
//         .catch(error => {
//             console.error('Error loading sidebar:', error);
//         });
// }

let sidebarLoaded = false;

function highlightActiveMenu() {
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-sidebar a.nav-link').forEach(function (a) {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    if (href.split('/').pop() === current) {
      a.classList.add('active');
      const parent = a.closest('li.has-treeview');
      if (parent) {
        parent.classList.add('menu-open');
        const pl = parent.querySelector(':scope > a.nav-link');
        if (pl) pl.classList.add('active');
      }
    }
  });
}

// One click handler for the whole page (works for the dynamically loaded sidebar)
document.addEventListener('click', function (e) {
  const link = e.target.closest('.main-sidebar .nav-sidebar .nav-link');
  if (!link) return;

  const submenu = link.nextElementSibling;
  if (!submenu || !submenu.classList.contains('nav-treeview')) return; // normal link: just navigate

  e.preventDefault();
  e.stopPropagation(); // stops AdminLTE from toggling the menu a second time

  const item = link.parentElement;
  const wasOpen = item.classList.contains('menu-open');

  // Close other dropdowns (accordion). Delete these 3 lines to allow several open at once.
  document.querySelectorAll('.main-sidebar .nav-item.has-treeview.menu-open').forEach(function (el) {
    el.classList.remove('menu-open');
  });

  if (!wasOpen) item.classList.add('menu-open');
}, true);

function loadSidebar() {
  if (sidebarLoaded) return;          // never load twice
  const box = document.getElementById('sidebar-container');
  if (!box) return;
  sidebarLoaded = true;

  fetch('asidebar.html')
    .then(function (response) { return response.text(); })
    .then(function (html) {
      box.innerHTML = html;
      highlightActiveMenu();
    })
    .catch(function (err) {
      sidebarLoaded = false;
      console.error('Sidebar failed to load:', err);
    });
}

// Works whether the page calls loadSidebar() itself or not
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadSidebar);
} else {
  loadSidebar();
}
