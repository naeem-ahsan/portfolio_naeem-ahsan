import { fieldNames, validateEnquiry, type FieldErrors } from '../data/enquiry';

export function setupEnquiry(form: HTMLFormElement) {
  const service = form.querySelector<HTMLSelectElement>('#enquiry-service')!;
  const email = document.querySelector<HTMLAnchorElement>('#direct-email')!;
  const whatsapp = document.querySelector<HTMLAnchorElement>('#enquiry-whatsapp')!;
  const mailto = email.href;
  const chat = whatsapp.href;
  const fieldset = form.querySelector('fieldset')!;
  const submit = form.querySelector('button')!;
  const status = form.querySelector<HTMLElement>('#enquiry-status')!;
  let preselected = false;

  function updateLinks() {
    const title = service.value && service.selectedOptions[0]?.text;
    email.href = title ? `${mailto}?subject=${encodeURIComponent('Project enquiry: ' + title)}` : mailto;
    const url = new URL(chat);
    if (title) url.searchParams.set('text', `Hi Naeem, I’d like to discuss a project: ${title}. Can we talk about the next steps?`);
    whatsapp.href = url.href;
  }

  function selectFromHash() {
    const prefix = '#contact/';
    if (!location.hash.startsWith(prefix) && !(preselected && location.hash === '#contact')) return;
    const id = location.hash.slice(prefix.length);
    preselected = Boolean(id) && Array.from(service.options).some(option => option.value === id);
    service.value = preselected ? id : '';
    service.dispatchEvent(new Event('input', { bubbles: true }));
    updateLinks();
  }

  function displayErrors(errors: FieldErrors) {
    let first: HTMLElement | undefined;
    for (const name of fieldNames) {
      const control = form.querySelector<HTMLElement>(`#enquiry-${name}`)!;
      const error = form.querySelector<HTMLElement>(`#${name}-error`)!;
      error.textContent = errors[name] ?? '';
      error.hidden = !errors[name];
      if (errors[name]) {
        control.setAttribute('aria-invalid', 'true');
        first ??= control;
      } else {
        control.removeAttribute('aria-invalid');
      }
    }
    first?.focus();
    return Boolean(first);
  }

  function announce(state: string, message: string) {
    status.dataset.state = state;
    status.textContent = message;
    if (message && !form.closest('[inert]') && !form.querySelector('[aria-invalid]') &&
        (state === 'sending' || (submit.getBoundingClientRect().top > 0 && submit.getBoundingClientRect().top < innerHeight))) {
      status.scrollIntoView({ block: 'nearest' });
    }
  }

  form.addEventListener('input', event => {
    const control = event.target as HTMLInputElement;
    if (control.hasAttribute('aria-invalid')) {
      control.removeAttribute('aria-invalid');
      const error = form.querySelector<HTMLElement>(`#${control.name}-error`)!;
      error.hidden = true;
      error.textContent = '';
    }
    if (!submit.disabled) announce('', '');
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const data = Object.fromEntries(new FormData(form));
    const { errors } = validateEnquiry(data);
    if (displayErrors(errors)) {
      announce('error', 'Please check the highlighted fields.');
      return;
    }

    fieldset.disabled = submit.disabled = true;
    announce('sending', 'Sending your enquiry…');
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
        redirect: 'error',
      });
      if (response.status === 429) {
        announce('error', 'Too many attempts. Wait a minute or contact me by email or WhatsApp.');
      } else if (response.status === 503) {
        announce('error', 'The form is unavailable. Please use Email or WhatsApp above.');
      } else if (response.status === 422) {
        fieldset.disabled = false;
        displayErrors((await response.json()).errors);
        announce('error', 'Please check the highlighted fields.');
      } else if (response.ok && (await response.json()).accepted === true) {
        form.reset();
        updateLinks();
        announce('success', 'Thank you. Your enquiry has been sent.');
      } else {
        throw new Error();
      }
    } catch {
      announce('error', 'I couldn’t confirm your enquiry was sent. Your draft is still here. Please try again or use Email or WhatsApp above.');
    } finally {
      fieldset.disabled = submit.disabled = false;
    }
  });

  service.addEventListener('change', () => {
    preselected = false;
    updateLinks();
  });
  window.addEventListener('hashchange', selectFromHash);
  window.addEventListener('chapter:history-update', selectFromHash);
  selectFromHash();
  updateLinks();
  form.noValidate = true;
  form.hidden = false;
}
