function loadSidebar() {
    fetch('asidebar.html')
        .then(response => response.text())
        .then(html => {
            document.getElementById('sidebar-container').innerHTML = html;

            // ✅ Wait for OverlayScrollbars to load before applying it
            if (typeof $.fn.overlayScrollbars !== 'undefined') {
                $('.sidebar').overlayScrollbars({
                    className: "os-theme-light", // Light theme scrollbar
                    resize: "none",
                    scrollbars: { autoHide: "leave" }
                });
                console.log("OverlayScrollbars initialized successfully.");
            } else {
                console.error("OverlayScrollbars not found. Check script loading order.");
            }

            // ✅ Reinitialize AdminLTE dropdowns
            $.getScript("../dist/js/adminlte.js", function () {
                console.log("AdminLTE reinitialized");
            });

            // ✅ Reattach dropdown click event listeners
            document.querySelectorAll('.nav-item.has-treeview > a').forEach(item => {
                item.addEventListener('click', function (e) {
                    e.preventDefault();
                    const parent = item.parentElement;
                    const isOpen = parent.classList.contains('menu-open');

                    // Close other dropdowns
                    document.querySelectorAll('.nav-item.has-treeview').forEach(el => el.classList.remove('menu-open'));

                    // Toggle current dropdown
                    if (!isOpen) parent.classList.add('menu-open');
                });
            });

            console.log("Sidebar loaded successfully.");
        })
        .catch(error => {
            console.error('Error loading sidebar:', error);
        });
}
