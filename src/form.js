// Sends the contact form without leaving the page. Without this script the
// form still works: Formspree then shows its own thank-you page.
const form = document.getElementById('form');
const button = form.querySelector('button');
const buttonText = button.querySelector('span');
const status = form.querySelector('.status');

const say = (text, bad) => {
  status.classList.toggle('bad', bad);
  status.textContent = text;
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const fields = Object.fromEntries(new FormData(form));
  button.disabled = true;
  buttonText.textContent = 'Sending';
  say('', false);
  try {
    const answer = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...fields,
        _replyto: fields.email,
        _subject: `New message from ${fields.name}, sent from the website`,
      }),
    });
    if (!answer.ok) throw new Error(String(answer.status));
    form.reset();
    say('Thank you. Your message was sent, and Lori will get back to you.', false);
  } catch {
    say('Your message was not sent. What you wrote is still here, so you can try again, or call (801) 479-5616.', true);
  }
  button.disabled = false;
  buttonText.textContent = 'Send message';
});
