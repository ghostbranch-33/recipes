/* ============================================================
   Shared interactive shopping-list / checklist behavior.

   Powers every <input type="checkbox"> on the site:
     - Kramdown's GFM task-list output (which emits a `disabled`
       attribute on each checkbox) - we strip the disabled attr
       so users can interact.
     - Legacy `.grocery-cat` checkboxes in meal-plan.html, which
       have explicit IDs (e.g. `grocery-0`). We preserve those
       IDs as storage keys so existing user state survives the
       migration to a Jekyll-rendered site.

   State persists in localStorage, scoped per page when no ID
   is present.
   ============================================================ */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var pageKey = 'recipes:' + location.pathname;
    var boxes = document.querySelectorAll('input[type="checkbox"]');

    boxes.forEach(function (cb, i) {
      // Kramdown emits `disabled` on task-list checkboxes - re-enable.
      if (cb.hasAttribute('disabled')) {
        cb.removeAttribute('disabled');
      }

      // Prefer the existing id (legacy meal-plan IDs) so saved state
      // survives the migration. Fall back to a per-page index key.
      var key = cb.id ? cb.id : pageKey + ':cb:' + i;

      // Restore prior state.
      if (localStorage.getItem(key) === 'true') {
        cb.checked = true;
        var li = cb.closest('li');
        if (li) {
          li.classList.add('checked');
        }
      }

      // Persist on change and toggle the parent <li>'s strikethrough.
      cb.addEventListener('change', function () {
        var li = cb.closest('li');
        if (li) {
          li.classList.toggle('checked', cb.checked);
        }
        localStorage.setItem(key, cb.checked ? 'true' : 'false');
      });
    });
  });
})();
