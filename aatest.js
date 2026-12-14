cript>
    (function () {
      'use strict';

      let directClicks = 0;
      let delegatedClicks = 0;

      // Update the status banner with current click counts and mode
      function updateOutput(sourceLabel, count) {
        try {
          const box = document.getElementById('diagOutputBox');
          if (!box) return;

          box.className = 'rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-950';
          box.textContent = sourceLabel + ' fired! Total clicks on that button: ' + count + '.';
        } catch (err) {
          // Ignore unexpected DOM errors
        }
      }

      // Expose direct handler called by the inline onclick attribute
      window.__runInlineTest = function () {
        directClicks += 1;
        updateOutput('Direct inline onclick', directClicks);
      };

      // Attach document-level delegated listener for data-diag-action buttons
      document.addEventListener('click', function (event) {
        try {
          const target = event.target && event.target.closest ? event.target.closest('[data-diag-action="increment"]') : null;
          if (!target) return;

          delegatedClicks += 1;
          updateOutput('Delegated click listener', delegatedClicks);
        } catch (err) {
          // Ignore unexpected event errors
        }
      });
    })();
