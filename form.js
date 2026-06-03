/* ================================================
   TryFirst — form.js
   Contact form validation & submit
================================================ */
(function () {
  'use strict';

  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const submit  = document.getElementById('formSubmit');

  if (!form) return;

  const fields = {
    name:    { el: document.getElementById('formName'),    err: document.getElementById('nameError') },
    email:   { el: document.getElementById('formEmail'),   err: document.getElementById('emailError') },
    message: { el: document.getElementById('formMessage'), err: document.getElementById('messageError') },
  };

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setError(field, msg) {
    field.el.classList.add('error');
    field.err.textContent = msg;
  }

  function clearError(field) {
    field.el.classList.remove('error');
    field.err.textContent = '';
  }

  function validateAll() {
    let valid = true;

    if (!fields.name.el.value.trim()) {
      setError(fields.name, 'სახელი სავალდებულოა'); valid = false;
    } else if (fields.name.el.value.trim().length < 2) {
      setError(fields.name, 'სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს'); valid = false;
    } else {
      clearError(fields.name);
    }

    if (!fields.email.el.value.trim()) {
      setError(fields.email, 'ელ-ფოსტა სავალდებულოა'); valid = false;
    } else if (!validateEmail(fields.email.el.value.trim())) {
      setError(fields.email, 'ელ-ფოსტის ფორმატი არასწორია'); valid = false;
    } else {
      clearError(fields.email);
    }

    if (!fields.message.el.value.trim()) {
      setError(fields.message, 'შეტყობინება სავალდებულოა'); valid = false;
    } else if (fields.message.el.value.trim().length < 10) {
      setError(fields.message, 'შეტყობინება უნდა შეიცავდეს მინიმუმ 10 სიმბოლოს'); valid = false;
    } else {
      clearError(fields.message);
    }

    return valid;
  }

  // Real-time validation on blur
  Object.values(fields).forEach(field => {
    field.el.addEventListener('blur', () => validateAll());
    field.el.addEventListener('input', () => {
      if (field.el.classList.contains('error')) validateAll();
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    // Simulate async submit
    submit.disabled = true;
    submit.querySelector('.form-submit-text').textContent = 'იგზავნება...';

    setTimeout(() => {
      form.reset();
      Object.values(fields).forEach(clearError);
      success.hidden = false;
      submit.disabled = false;
      submit.querySelector('.form-submit-text').textContent = 'გაგზავნა';

      setTimeout(() => { success.hidden = true; }, 5000);
    }, 1500);
  });

})();
