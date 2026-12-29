import { html, heading, invitation } from '../layout.mjs';
import { sourceList } from '../sources.mjs';

export default {
  path: 'services/asyra-feedback/',
  title: 'Asyra bioenergetic feedback',
  description:
    'What happens during an Asyra session in Ogden, Utah: you hold sensors while the device reads your skin response. It is painless and is not a medical test.',
  content: ({ root }) => html`
${heading(root, 'Asyra bioenergetic feedback', "A painless reading of your skin's electrical response, taken while you hold sensors.", ['services/', 'Services'])}
<div class="wrap article">
  <div class="article-side"><img class="article-art" src="${root}images/sensors.svg" alt="" width="800" height="520"></div>
  <div class="prose">
    <h2>What happens</h2>
    <p>You hold sensors while the Asyra takes its readings. Nothing breaks the skin, and it does not hurt. Lori then goes through the readout with you.</p>
    <p>If you want one, a homeopathic preparation can be made for you on site while you wait.</p>

    <h2>What it can and cannot do</h2>
    <p>The Asyra measures galvanic skin response, which is how well your skin carries a tiny electrical signal. The FDA cleared it in 2003 as a device that takes that measurement. Being cleared is not the same as being approved, and it does not make the readings a medical test.</p>
    <p>The readings cannot tell you whether you have a disease, an infection, an allergy or a nutritional deficiency. If you are worried about any of these, please see your doctor, who can order the right test.</p>

    <h2>About homeopathic preparations</h2>
    <p>The FDA has not approved any homeopathic product, and has not reviewed them for safety or effectiveness. Tell Lori about your allergies and medicines, and ask your doctor or pharmacist before you take a preparation.</p>
    <p class="alert"><strong>Do not stop or delay</strong> a prescribed medicine or treatment because of a reading or a preparation.</p>
  </div>
</div>
${invitation(root, 'Questions about the Asyra?')}
${sourceList('asyra', 'allergy', 'homeopathy')}`,
};
