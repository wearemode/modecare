const PORTAL_ID = '149836635';
const FORM_ID = import.meta.env.PUBLIC_HUBSPOT_FORM_ID;

/**
 * Sends an enquiry to HubSpot. The HubSpot form needs these contact fields:
 * firstname, email, website and message.
 */
async function submit(data: FormData) {
  if (!FORM_ID) throw new Error('PUBLIC_HUBSPOT_FORM_ID is not set');

  const text = (name: string) => String(data.get(name) ?? '').trim();
  const version = text('craft_version');
  const values = {
    firstname: text('name'),
    email: text('email'),
    website: text('website'),
    message: `Asked for: ${text('request')}${version ? `\nCraft version: ${version}` : ''}`,
  };

  const response = await fetch(
    `https://api-eu1.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${FORM_ID}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: Object.entries(values)
          .filter(([, value]) => value)
          .map(([name, value]) => ({ objectTypeId: '0-1', name, value })),
        context: { pageUri: location.origin + location.pathname, pageName: document.title },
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
