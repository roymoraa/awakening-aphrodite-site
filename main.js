/* ==========================================================================
   Awakening Aphrodite — Shared Client Interactions (main.js)
   - Mobile navigation toggle
   - Netlify AJAX form handling (collaborate & kauai-inquiry)
   - Mailchimp inline confirmation feedback
   - Print trigger for Kauaʻi vision PDF export
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Accessible Mobile Navigation Toggle */
  document.querySelectorAll('.menu').forEach(function (toggleBtn) {
    var navId = toggleBtn.getAttribute('aria-controls');
    var nav = navId ? document.getElementById(navId) : toggleBtn.nextElementSibling;
    if (!nav) return;

    function setOpen(isOpen) {
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      nav.classList.toggle('open', isOpen);
    }

    toggleBtn.addEventListener('click', function () {
      var currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setOpen(!currentlyOpen);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 860) {
          setOpen(false);
        }
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  });

  /* 2. Netlify Forms AJAX Enhancement (collaborate & kauai-inquiry) */
  document.querySelectorAll('form[data-status-target]:not([data-newsletter])').forEach(function (form) {
    var statusId = form.getAttribute('data-status-target');
    var statusEl = statusId ? document.getElementById(statusId) : null;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var submitBtn = form.querySelector('button[type="submit"]');
      var originalLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      var formData = new FormData(form);
      var params = new URLSearchParams();
      formData.forEach(function (value, key) {
        params.append(key, value);
      });

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString()
      })
        .then(function (response) {
          if (response.ok) {
            if (statusEl) {
              form.reset();
              if (form.id === 'collaborate-form') {
                form.hidden = true;
              }
              statusEl.hidden = false;
              statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
              window.location.href = form.getAttribute('action') || 'success.html';
            }
          } else {
            throw new Error('HTTP ' + response.status);
          }
        })
        .catch(function () {
          if (statusEl) {
            statusEl.hidden = false;
            statusEl.innerHTML =
              '<strong>Unable to submit directly right now.</strong> Please try again or email us directly at <a href="mailto:info@awakeningaphrodite.org">info@awakeningaphrodite.org</a>.';
          } else {
            alert('There was an issue sending your form. Please try again or email info@awakeningaphrodite.org.');
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel;
          }
        });
    });
  });

  /* 3. Mailchimp Newsletter Feedback (opens Mailchimp in new tab) */
  document.querySelectorAll('form[data-newsletter="mailchimp"]').forEach(function (form) {
    form.addEventListener('submit', function () {
      var noteId = form.getAttribute('data-status-target');
      var noteEl = noteId ? document.getElementById(noteId) : null;
      if (noteEl) {
        noteEl.hidden = false;
      }
    });
  });

  /* 4. Print / Save as PDF Button (Kauaʻi Pilot) */
  document.querySelectorAll('[data-print]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.print();
    });
  });
})();
