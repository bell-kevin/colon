import { html, heading, invitation } from '../layout.mjs';
import { sourceList } from '../sources.mjs';

export default {
  path: 'services/ionic-foot-bath/',
  title: 'Ionic foot bath',
  description:
    'A relaxing 30-minute ionic foot bath with Himalayan pink salt, followed by an aromatherapy foot rub, in Ogden, Utah. What to expect and who should ask a doctor first.',
  content: ({ root }) => html`
${heading(root, 'Ionic foot bath', 'A quiet half hour with your feet in salted water, followed by a foot rub.', ['services/', 'Services'])}
<div class="wrap article">
  <div class="article-side"><img class="article-art" src="${root}images/foot-bath.svg" alt="" width="800" height="520"></div>
  <div class="prose">
    <h2>What happens</h2>
    <p>You rest your feet in a bath of water with Himalayan pink salt while a low electrical current runs through the water. It takes about 30 minutes.</p>
    <p>Afterward comes an aromatherapy foot rub. Many clients describe the visit as deeply relaxing and say they leave feeling refreshed.</p>

    <h2>What it can and cannot do</h2>
    <p>We offer the foot bath for relaxation. It does not test for toxins or heavy metals or draw them out of the body, and it is not a treatment for any condition.</p>
    <p>The water often changes color. That comes from the current acting on what is in the water and on the metal parts of the bath. It can happen with no feet in the water at all.</p>

    <h2>Talk to your doctor first if you have</h2>
    <ul>
      <li>A pacemaker or any other implanted electrical device</li>
      <li>Open sores or wounds on your feet</li>
      <li>Diabetes, or less feeling in your feet than usual</li>
      <li>A pregnancy</li>
    </ul>
  </div>
</div>
${invitation(root, 'Book a foot bath')}
${sourceList('footDetox', 'footStudy')}`,
};
