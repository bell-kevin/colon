import { html, heading, invitation } from '../layout.mjs';
import { quote } from './reviews.mjs';
import { sourceList } from '../sources.mjs';

export default {
  path: 'services/colon-hydrotherapy/',
  title: 'Colon hydrotherapy',
  description:
    'What happens during a colon hydrotherapy session in Ogden, Utah, how clients describe it, possible side effects, and who should talk to a doctor first.',
  content: ({ root }) => html`
${heading(root, 'Colon hydrotherapy', 'Filtered water is used to rinse the large intestine. You may also hear it called a colonic or colonic irrigation.', ['services/', 'Services'])}
<div class="wrap article">
  <div class="article-side"><img class="article-art" src="${root}images/water.svg" alt="" width="800" height="520">${quote('kt')}</div>
  <div class="prose">
    <h2>What happens</h2>
    <p>Before your first session you fill in a health questionnaire. Sessions take place in a private, comfortable room with modern, sanitary equipment.</p>
    <p>Filtered water flows into the colon by gravity, pressure or both, through a tube placed in the rectum. It softens waste, and the colon's own muscle movement, called peristalsis, carries it out. A session is a series of these fills and releases.</p>
    <p>Many clients describe their sessions as relaxing. If you feel pain or want to stop, tell Lori right away.</p>

    <h2>What it can and cannot do</h2>
    <p>Doctors use colon cleansing to prepare for some exams. As a wellness service, it is a personal choice. There is no good medical evidence that it removes toxins, treats a condition or improves general health, and your body clears waste on its own.</p>
    <p>We do not offer it as a treatment for any illness, and it does not replace care from your doctor or cancer screening.</p>

    <h2>Possible side effects</h2>
    <p>Cramping, bloating, diarrhea, nausea and vomiting can happen. More serious problems are possible too: dehydration, a change in the body's salts that can be dangerous with kidney or heart disease, infection, and a tear in the bowel.</p>
    <p class="alert"><strong>Get medical help right away</strong> if you have severe belly pain, fever, chills, vomiting or bleeding after a session. If it is an emergency, call 911.</p>
    <p><a class="button solid" href="${root}before-you-book/">Who should ask a doctor first</a></p>

    <h2>Common questions</h2>
    <div class="questions">
      <details><summary>How is it different from an enema?</summary><p>An enema puts a small amount of fluid into the lower part of the bowel, and people often use one at home. Colon hydrotherapy is done by a therapist with equipment that controls the water, over several fills. Colonic irrigation is another name for colon hydrotherapy.</p></details>
      <details><summary>Is it safe?</summary><p>Not for everyone. Some conditions, surgeries and medicines raise the risk. Please read <a href="${root}before-you-book/">Before you book</a>, and check with your doctor if you are unsure.</p></details>
      <details><summary>How many sessions will I need?</summary><p>There is no medically recommended number. Lori will talk with you about what you are looking for, and you can stop at any time.</p></details>
      <details><summary>How do I get ready, and what does it cost?</summary><p>Call Lori and ask. She will tell you how to prepare, including food and drink, and what a session costs.</p></details>
    </div>
  </div>
</div>
${invitation(root, 'Questions about a session?')}
${sourceList('mayo', 'cleveland', 'nccih', 'perforation')}`,
};
