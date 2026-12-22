const PORTAL_ID = '149836635';
const FORM_ID = 'd501af57-bf6e-4476-bab0-84f0e9c2ec3b';

// HubSpot property types: 0-1 is the contact, 0-2 is their company
const FIELDS = [
  { input: 'name', objectTypeId: '0-1', name: 'firstname' },
  { input: 'email', objectTypeId: '0-1', name: 'email' },
  { input: 'website', objectTypeId: '0-2', name: 'website' },
  { input: 'craft_version', objectTypeId: '0-1', name: 'craft_version' },
];

/**
 * Sends an enquiry to HubSpot. FIELDS must match the fields on the HubSpot form.
 * The form has no field for the type of request, so that goes in the page name,
 * which HubSpot shows with each submission.
 */
async function submit(data: FormData) {
  const text = (name: string) => String(data.get(name) ?? '').trim();

  const response = await fetch(
    `https://api-eu1.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${FORM_ID}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: FIELDS.map(({ input, objectTypeId, name }) => ({ objectTypeId, name, value: text(input) }))
          .filter(({ value }) => value),
        context: {
          pageUri: location.origin + location.pathname,
          pageName: `MODE Care: ${text('request')}`,
        },
      }),
    },
  );
  if (!response.ok) throw new Error(`HubSpot returned ${response.status}: ${await response.text()}`);
}

export function connect(form: HTMLFormElement) {
  const button = form.querySelector('button')!;
  const error = form.querySelector<HTMLElement>('[data-error]')!;
  const done = form.parentElement!.querySelector<HTMLElement>('[data-done]')!;
  const label = button.textContent;
  button.disabled = false;
  form.noValidate = true;

  const inputs = [...form.querySelectorAll<HTMLInputElement>('input[required]')];
  const check = (input: HTMLInputElement) => {
    const message = document.getElementById(input.getAttribute('aria-describedby')!)!;
    const ok = input.checkValidity() && input.value.trim() !== '';
    message.hidden = ok;
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  };
  inputs.forEach((input) =>
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') check(input);
    }),
  );

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const wrong = inputs.filter((input) => !check(input));
    if (wrong.length) return wrong[0].focus();
    error.hidden = true;
    button.disabled = true;
    button.textContent = 'Sending…';
    try {
      await submit(new FormData(form));
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch (reason) {
      console.error(reason);
      error.hidden = false;
      button.disabled = false;
      button.textContent = label;
    }
  });
}
