import { html, heading, invitation } from '../layout.mjs';

// These are the clients' own words. Never reword one. Leave a sentence out only
// whole, with "[...]" at a gap, and only when what is left keeps the client's
// meaning. The page tells visitors that these come from longer reviews.
const reviews = {
  angie: {
    name: 'Angie Godfrey',
    place: 'Ogden, Utah',
    text: 'Lori Underwood is a highly competent colon hydro-therapist. [...] Her easygoing personality puts you at ease immediately and she has the ability to make a potentially uncomfortable situation and experience seem almost normal. I truly admire that about her. Spending time with Lori makes you feel good all over.',
  },
  kt: {
    name: 'K.T.',
    place: 'Ogden, Utah',
    text: 'Lori is very professional and knowledgeable and I find the environment at Inside Tract very comfortable and clean.',
  },
  nancy: {
    name: 'Nancy Porter',
    place: 'Client',
    text: 'I have been going to the Inside Track for over 9 years. [...] I must say at first I was a little leary, but it is such a simple procedure.',
  },
};

export const quote = (key) => {
  const { name, place, text } = reviews[key];
  return html`<figure class="quote"><blockquote><p>${text}</p></blockquote><figcaption><strong>${name}</strong><br>${place}</figcaption></figure>`;
};

export default {
  path: 'reviews/',
  title: 'Reviews',
  description: 'What clients say about their visits with Lori Underwood at Ogden Colon Hydrotherapy, Inside Tract, in Ogden, Utah.',
  content: ({ root }) => html`
${heading(root, 'Reviews', 'What clients say about Lori and their visits, in their own words.')}
<div class="wrap quotes review-page">
  ${quote('angie')}
  ${quote('kt')}
  ${quote('nancy')}
  <p class="note">These are whole sentences from longer reviews, and [...] marks a gap between them. They describe a visit, and they are not a promise about anyone's health.</p>
</div>
${invitation(root)}`,
};
