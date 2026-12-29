import { site } from '../site.mjs';
import { html, icon, callButton, askButton, invitation } from '../layout.mjs';
import { quote } from './reviews.mjs';

export default {
  path: '',
  title: 'Colon hydrotherapy in Ogden, Utah | Inside Tract',
  shareTitle: 'Ogden Colon Hydrotherapy, Inside Tract',
  description:
    'Private colon hydrotherapy sessions in Ogden, Utah with Lori Underwood, a colon hydrotherapist for more than 20 years. Call (801) 479-5616 for an appointment.',
  content: ({ root }) => html`
<section class="hero">
  <img class="hero-art" src="${root}images/hero.svg" alt="" width="2000" height="1000" fetchpriority="high">
  <div class="wrap hero-text">
    <h1>Private, comfortable colon hydrotherapy in Ogden</h1>
    <p class="lead">Lori Underwood has been a colon hydrotherapist for more than 20 years. Your comfort and privacy come first at every visit.</p>
    <div class="buttons">${callButton()}${askButton(root)}</div>
  </div>
  <div class="hero-facts">
    <ul class="wrap">
      <li>${icon('clock')}<span><strong>Monday to Friday, 9 AM to 5 PM</strong><br>Saturday by appointment</span></li>
      <li>${icon('pin')}<span><strong>${site.street}</strong><br><a href="${site.directions}">Directions to ${site.city}, ${site.state} ${site.zip}</a></span></li>
      <li>${icon('phone')}<span><strong><a href="${site.phoneLink}">${site.phone}</a></strong><br>Call any time, or leave a message</span></li>
    </ul>
  </div>
</section>

<section class="band">
  <div class="wrap split">
    <div>
      <h2>What a visit is like</h2>
      <p class="lead">If you have never had a session, it is normal to feel a little nervous. Here is how it goes.</p>
      <p><a class="more" href="${root}services/colon-hydrotherapy/">More about a session ${icon('arrow')}</a></p>
    </div>
    <ol class="steps">
      <li><h3>Call or send a message</h3><p>Ask anything you like. Lori will answer your questions and find a time with you.</p></li>
      <li><h3>Fill in a health form</h3><p>Before your first session you answer questions about your general health. List every condition, surgery and medicine, so it is clear whether you should see your doctor first.</p></li>
      <li><h3>Settle into a private room</h3><p>Sessions take place in a private, comfortable setting with modern, sanitary equipment.</p></li>
      <li><h3>Take it at your pace</h3><p>Ask questions as you go. If you want to pause or stop, just say so.</p></li>
    </ol>
  </div>
</section>

<section class="band tint">
  <div class="wrap">
    <h2>Services</h2>
    <div class="cards">
      <article class="card feature">
        <img src="${root}images/water.svg" alt="" width="800" height="520" loading="lazy">
        <div><h3><a href="${root}services/colon-hydrotherapy/">Colon hydrotherapy</a></h3>
        <p>The main service here. Filtered water is used to rinse the large intestine, in a private room.</p></div>
      </article>
      <article class="card">
        <img src="${root}images/foot-bath.svg" alt="" width="800" height="520" loading="lazy">
        <div><h3><a href="${root}services/ionic-foot-bath/">Ionic foot bath</a></h3>
        <p>About 30 minutes with your feet in salted water, then an aromatherapy foot rub.</p></div>
      </article>
      <article class="card">
        <img src="${root}images/sensors.svg" alt="" width="800" height="520" loading="lazy">
        <div><h3><a href="${root}services/asyra-feedback/">Asyra feedback</a></h3>
        <p>A painless reading of your skin's electrical response while you hold sensors. It is not a medical test.</p></div>
      </article>
    </div>
  </div>
</section>

<section class="band deep">
  <div class="wrap split even">
    <div>
      <h2>It is not right for everyone</h2>
      <p class="lead">Some health conditions make colon hydrotherapy unsafe. Please look through the list before you book, and talk to your doctor if anything on it applies to you.</p>
      <p><a class="button light" href="${root}before-you-book/">Read before you book</a></p>
    </div>
    <div>
      <h3>Talk to your doctor first about</h3>
      <ul class="ticks">
        <li>Crohn's disease, colitis or diverticulitis</li>
        <li>Kidney or heart disease</li>
        <li>Past colon surgery, or a hernia</li>
        <li>Rectal bleeding or severe hemorrhoids</li>
        <li>Pregnancy</li>
      </ul>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap quotes">
    <h2>What clients say about Lori</h2>
    ${quote('angie')}
    ${quote('kt')}
    <p><a class="more" href="${root}reviews/">Read the reviews ${icon('arrow')}</a></p>
  </div>
</section>

${invitation(root)}`,
};
