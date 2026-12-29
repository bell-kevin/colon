import { html, heading, invitation } from '../layout.mjs';
import { sourceList } from '../sources.mjs';

export default {
  path: 'before-you-book/',
  title: 'Before you book',
  description:
    'Who should not have colon hydrotherapy, who should ask a doctor first, and the warning signs that need medical care instead of a session.',
  content: ({ root }) => html`
${heading(root, 'Before you book', 'Colon hydrotherapy is not safe for everyone. Please read this page first, and call if you have a question.')}
<div class="wrap checks">
  <section class="check stop">
    <h2>Do not book unless your doctor says it is safe for you</h2>
    <p>if any of these is true:</p>
    <ul>
      <li>You have Crohn's disease, ulcerative colitis, another kind of colitis, or diverticulitis</li>
      <li>You have, or have had, colon or rectal cancer</li>
      <li>You have had surgery on your colon or rectum, or recent surgery on your belly</li>
      <li>You have a blocked bowel, a hernia, a fistula, or a known problem with the shape of your colon</li>
      <li>You have kidney disease, are on dialysis, or have heart disease or heart failure</li>
      <li>You have high blood pressure that is not under control, or severe anemia</li>
      <li>You have rectal bleeding, or severe or inflamed hemorrhoids</li>
      <li>You are pregnant</li>
      <li>You have or have had an eating disorder, or are very underweight</li>
      <li>The visit is for a child</li>
    </ul>
    <p>This list cannot cover everything. If you are not sure, ask your own doctor.</p>
  </section>
  <section class="check ask">
    <h2>Ask your doctor or pharmacist first</h2>
    <p>if any of these is true:</p>
    <ul>
      <li>You have diabetes</li>
      <li>You take any prescribed medicine, above all water pills, heart or blood pressure medicine, or steroids</li>
      <li>You have had a bowel or prostate biopsy, keyhole surgery or radiation to your belly in the last few months</li>
      <li>You are being treated for cancer</li>
      <li>You have an anal fissure or sore hemorrhoids</li>
      <li>You have low blood pressure, or often feel faint</li>
    </ul>
  </section>
  <section class="check see">
    <h2>See a doctor instead of booking</h2>
    <p>if you have any of these, because they need a proper check:</p>
    <ul>
      <li>Blood in or on your stool</li>
      <li>A change in your bowel habits</li>
      <li>Diarrhea or constipation that keeps going, or a feeling that your bowel does not empty</li>
      <li>Belly pain or cramps that will not go away</li>
      <li>Weight loss you cannot explain</li>
    </ul>
    <p>Colon hydrotherapy is not a colon cancer check. The national advice is for most adults to start screening at 45, and some people need to start sooner. Please do not skip or delay it.</p>
  </section>
</div>
<section class="band tint">
  <div class="wrap split even">
    <div>
      <h2>Before your session</h2>
      <p>Tell Lori about every condition, surgery and medicine, even if it seems small. Do not stop a prescribed medicine to have a session.</p>
      <p>You are welcome to ask how the equipment is cleaned, which parts are used only once, and about her training.</p>
    </div>
    <div>
      <h2>After your session</h2>
      <p class="alert"><strong>Get medical help right away</strong> if you have severe belly pain, fever, chills, vomiting or bleeding. If it is an emergency, call 911, and tell them you have had a colon hydrotherapy session.</p>
    </div>
  </div>
</section>
${invitation(root, 'Not sure about something?', 'Call Lori and ask. If it is about your health, call your doctor first.')}
${sourceList('cleveland', 'mayo', 'nccih', 'cnhc', 'perforation', 'cdc')}`,
};
