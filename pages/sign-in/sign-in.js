/* pages/sign-in/sign-in.js
   Sign In: validación al salir de cada campo, comités sin repetir y envío a Google Sheets (Apps Script).
   Cargado por: pages/sign-in/sign-in.html. No hace nada si el formulario no existe. */
(() => {
  const form = document.getElementById('signin-form');
  if (!form) return;

  // Pega aquí la URL de la aplicación web de Apps Script (termina en /exec)
  const ENDPOINT = 'https://script.google.com/macros/s/AKfycbwwbh6N0En-LIjkMYzwB3RTuVPbFDLnTEJs2DS09HwYsFzYom0NWt3blb1DtQoJGnF14g/exec';
// ID de implementación: AKfycbwwbh6N0En-LIjkMYzwB3RTuVPbFDLnTEJs2DS09HwYsFzYom0NWt3blb1DtQoJGnF14g
  const fields = [...form.querySelectorAll('.field__control')];
  const committees = fields.filter((f) => f.name.startsWith('committee'));
  const submit = form.querySelector('[type="submit"]');
  const status = document.getElementById('signin-status');
  const success = document.getElementById('signin-success');

  const MESSAGES = {
    lastNames: 'Enter your last names.',
    firstNames: 'Enter your first names.',
    school: 'Enter your school.',
    grade: 'Select your grade.',
    email: 'Enter a valid email, like name@example.com.',
    phone: 'Enter a phone number with 10 digits.',
    committee1: 'Select your 1st committee option.',
    committee2: 'Select your 2nd committee option.',
    committee3: 'Select your 3rd committee option.'
  };

  const isValid = (field) => {
    const value = field.value.trim();
    if (!value) return false;
    if (field.name === 'phone') {
      const digits = value.replace(/\D/g, '');
      return digits.length >= 10 && digits.length <= 13;   // 10 dígitos, o con lada +52
    }
    return field.checkValidity();
  };

  /* UX 3: el mensaje aparece junto al campo y se anuncia a lectores de pantalla (aria-invalid + aria-describedby) */
  const validate = (field) => {
    const ok = isValid(field);
    const error = document.getElementById(`${field.id}-error`);
    if (ok) field.removeAttribute('aria-invalid');
    else field.setAttribute('aria-invalid', 'true');
    error.textContent = ok ? '' : MESSAGES[field.name];
    error.hidden = ok;
    return ok;
  };

  /* UX 4: una opción elegida en un comité se deshabilita en los otros dos */
  const syncCommittees = () => {
    const chosen = committees.map((s) => s.value);
    committees.forEach((select) => {
      [...select.options].forEach((option) => {
        option.disabled = option.value === '' || (chosen.includes(option.value) && option.value !== select.value);
      });
    });
  };
  // La opción vacía ("Select…") queda deshabilitada como sugerencia, pero sigue seleccionada al inicio.

  /* UX 3: se valida al salir del campo (solo si ya escribieron algo o ya tenía error), no letra por letra */
  form.addEventListener('focusout', (e) => {
    if (!fields.includes(e.target)) return;
    if (e.target.value.trim() || e.target.hasAttribute('aria-invalid')) validate(e.target);
  });
  form.addEventListener('input', (e) => {
    if (fields.includes(e.target) && e.target.hasAttribute('aria-invalid')) validate(e.target);
  });
  form.addEventListener('change', (e) => {
    if (committees.includes(e.target)) {
      syncCommittees();
      if (e.target.hasAttribute('aria-invalid')) validate(e.target);
    }
  });

  const setSending = (sending) => {
    submit.disabled = sending;
    submit.textContent = sending ? 'Sending…' : 'Sign In';
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.elements.website.value) return;                // honeypot: un bot lo llenó, se descarta
    status.textContent = '';

    const invalid = fields.filter((f) => !validate(f));
    if (invalid.length) {
      invalid[0].focus();                                   // UX 3: el foco va al primer error
      status.textContent = 'Please correct the fields marked below.';
      return;
    }
    if (ENDPOINT.startsWith('PASTE')) {
      status.textContent = 'The form is not connected yet. Please try again later.';
      return;
    }

    setSending(true);                                       // UX 6: botón bloqueado y con texto "Sending…"
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);   // si Google no responde en 20 s, se considera fallo
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        body: new URLSearchParams(new FormData(form)),
        signal: controller.signal
      });
      const result = await res.json();                      // si Google devuelve una página de error, esto falla y va al catch
      if (!result.ok) throw new Error(result.error || 'unknown');

      document.getElementById('signin-name').textContent = form.elements.firstNames.value.trim();
      form.hidden = true;
      success.hidden = false;
      success.focus();                                      // UX 6: el mensaje de éxito recibe el foco
    } catch (err) {
      // Solo se llega aquí si NO hay confirmación de que se guardó. Lo escrito se conserva.
      const rejected = { missing: 'Some fields are empty.', email: 'The email does not look valid.', duplicates: 'Each committee can only be chosen once.' };
      status.textContent = rejected[err.message]
        ? `We could not save your sign-in: ${rejected[err.message]} Please check the form and try again.`
        : 'We could not confirm that your sign-in was saved. Please try again in a moment, or contact us on Instagram @munio.official.';
      setSending(false);
    } finally {
      clearTimeout(timer);
    }
  });

  syncCommittees();
})();
