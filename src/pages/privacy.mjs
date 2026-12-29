import { site } from '../site.mjs';
import { html, heading, invitation } from '../layout.mjs';

export default {
  path: 'privacy/',
  title: 'Privacy',
  description: 'What happens to a message you send from this site, and what the site does and does not collect.',
  content: ({ root }) => html`
${heading(root, 'Privacy', 'What this site collects, and what happens to a message you send.')}
<div class="wrap prose">
  <h2>The contact form</h2>
  <p>What you type is sent to Formspree, a form service, which passes it on by email. It is ordinary email, so please leave out medical details. To talk about your health, call <a href="${site.phoneLink}">${site.phone}</a>.</p>
  <h2>Cookies and tracking</h2>
  <p>This site sets no cookies and has no ads or visitor tracking. If you pick light or dark colors, your browser remembers that on your own device, and it is not sent to us.</p>
  <h2>Hosting</h2>
  <p>The site is hosted by GitHub, which records visitors' IP addresses for security.</p>
  <h2>Links</h2>
  <p>Links to other sites, such as maps and health information, open pages with their own privacy rules.</p>
</div>
${invitation(root)}`,
};
