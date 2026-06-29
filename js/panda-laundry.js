/* ===================================================================
   Panda Laundry — site-specific behaviour.
   This is a static HTML/CSS/JS frontend with no backend, so the four
   interactive forms (quick-quote sidebar, chat popup, order form,
   contact form, newsletter) are handled client-side: native HTML5
   `required` validation does its job, then we show a small
   confirmation toast and reset the form. Wire a real backend later
   by replacing the fetch() call in handleFormSubmit().
   =================================================================== */
(function () {
  "use strict";

  function showToast(message) {
    var existing = document.querySelector(".panda-toast");
    if (existing) existing.remove();

    var toast = document.createElement("div");
    toast.className = "panda-toast";
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(function () {
      toast.classList.add("show");
    });

    setTimeout(function () {
      toast.classList.remove("show");
      setTimeout(function () {
        toast.remove();
      }, 400);
    }, 4000);
  }

  function handleFormSubmit(form, successMessage) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Native required-field validation.
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      // No backend in this static build — swap this block for a real
      // fetch()/AJAX call to your booking/contact API when ready.
      showToast(successMessage);
      form.reset();

      // Re-sync niceSelect display after a native reset (niceSelect
      // caches the selected label separately from the underlying
      // <select>, so it needs a manual refresh).
      if (window.jQuery && jQuery(form).find(".nice-select").length) {
        jQuery(form).find("select").niceSelect("update");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".panda-quote-form").forEach(function (f) {
      handleFormSubmit(f, "Thanks! We've received your request and will get back to you shortly.");
    });

    document.querySelectorAll(".panda-order-form").forEach(function (f) {
      handleFormSubmit(f, "Your order request has been received! Bring your laundry in at your selected time.");
    });

    document.querySelectorAll(".panda-contact-form").forEach(function (f) {
      handleFormSubmit(f, "Thanks for reaching out! We'll reply to your message soon.");
    });

    document.querySelectorAll(".panda-newsletter-form").forEach(function (f) {
      handleFormSubmit(f, "You're subscribed! Look out for laundry tips & offers in your inbox.");
    });
  });
})();
