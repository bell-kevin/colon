import { html, heading, invitation, icon } from '../layout.mjs';

const row = (root, path, picture, title, text) => html`
<article class="service-row">
  <img src="${root}images/${picture}.svg" alt="" width="800" height="520"${picture === 'water' ? '' : ' loading="lazy"'}>
  <div>
    <h2>${title}</h2>
    ${text}
    <p><a class="more" href="${root}services/${path}/">About ${title === 'Asyra bioenergetic feedback' ? 'Asyra feedback' : title.toLowerCase().replace(/^ionic/, 'the ionic')} ${icon('arrow')}</a></p>
  </div>
</article>`;

export default {
  path: 'services/',
  title: 'Services',
  description:
    'Colon hydrotherapy, ionic foot baths and Asyra feedback with Lori Underwood in Ogden, Utah: what each one is and what a visit involves.',
  content: ({ root }) => html`
${heading(root, 'Services', 'What each service is, what happens during it, and what to know before you come.')}
<div class="wrap service-rows">
${row(root, 'colon-hydrotherapy', 'water', 'Colon hydrotherapy', '<p>Filtered water is used to rinse the large intestine, through a series of fills and releases. You may also hear it called a colonic or colonic irrigation. This is the main service here.</p>')}
${row(root, 'ionic-foot-bath', 'foot-bath', 'Ionic foot bath', '<p>Rest your feet in water with Himalayan pink salt for about 30 minutes, then enjoy an aromatherapy foot rub. People come for it to relax.</p>')}
${row(root, 'asyra-feedback', 'sensors', 'Asyra bioenergetic feedback', "<p>You hold sensors while a device reads small changes in your skin's electrical response. It is painless, and it is not a medical test.</p>")}
</div>
<section class="band tint">
  <div class="wrap">
    <h2>Also offered</h2>
    <p class="lead">Call to ask what these involve and when they are available.</p>
    <dl class="also">
      <div><dt>Migun thermal massage bed</dt><dd>A table with heat and built-in massage that you lie back on.</dd></div>
      <div><dt>B.E.F.E. (Bio-Electric Field Enhancement)</dt><dd>Sessions with the B.E.F.E. device. Tell Lori first if you have a pacemaker or any other implanted electrical device.</dd></div>
      <div><dt>Nutrition and juice fasting guidance</dt><dd>A conversation about food and habits, not medical nutrition therapy. Fasting is not safe for everyone, so ask your doctor before you change how you eat.</dd></div>
    </dl>
  </div>
</section>
${invitation(root)}`,
};
