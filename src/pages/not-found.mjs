import { html, heading, invitation } from '../layout.mjs';

export default {
  path: '404.html',
  title: 'Page not found',
  description: 'This page does not exist.',
  hidden: true,
  content: ({ root }) => html`
${heading(root, 'This page is not here', 'It may have moved. Try the menu, or go back to the home page.')}
<div class="wrap prose"><p><a class="button solid" href="${root}">Go to the home page</a></p></div>
${invitation(root)}`,
};
