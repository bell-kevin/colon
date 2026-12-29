import { site } from '../site.mjs';
import { html, heading, invitation } from '../layout.mjs';
import { quote } from './reviews.mjs';

export default {
  path: 'about/',
  title: 'About Lori Underwood',
  description:
    'Lori Underwood is a certified colon hydrotherapist with more than 20 years of experience. She runs Ogden Colon Hydrotherapy, Inside Tract, in Ogden, Utah.',
  content: ({ root }) => html`
${heading(root, 'About Lori Underwood', 'A certified colon hydrotherapist with more than 20 years of experience.')}
<div class="wrap about">
  <div class="prose">
    <p>Lori runs ${site.name}, also known as ${site.shortName}, at ${site.street} in Ogden.</p>
    <h2>How she came to this work</h2>
    <p>Lori's interest began with her own health. She had severe migraines from early childhood, and 25 years of treatment did not bring her lasting relief. A few family members used alternative practices, and what she learned from them led her to train and become a certified colon hydrotherapist.</p>
    <p>She knows what it is like to live with a health problem for years, and she brings that compassion to her clients.</p>
    <h2>What to expect from her</h2>
    <p>Lori will answer your questions, respect your privacy and keep you comfortable. She does not diagnose or treat medical conditions, so please keep seeing your doctor for those.</p>
  </div>
  <aside class="aside-quote">${quote('angie')}</aside>
</div>
${invitation(root)}`,
};
