import { site } from '../site.mjs';
import { html, heading, icon } from '../layout.mjs';

export default {
  path: 'contact/',
  title: 'Contact',
  shareTitle: 'Contact Ogden Colon Hydrotherapy',
  description: `Call ${site.phone} or send a message to ask a question or request an appointment. ${site.street}, ${site.city}, ${site.state} ${site.zip}.`,
  script: 'form.js',
  content: ({ root }) => html`
${heading(root, 'Contact', 'Ask a question or request an appointment. Calling is the quickest way to reach Lori.')}
<div class="wrap contact">
  <div class="reach">
    <a class="big-call" href="${site.phoneLink}">${icon('phone')}<span>Call Lori<strong>${site.phone}</strong></span></a>
    <p>If she cannot pick up, leave a message with the best time to call you back.</p>
    <h2>Hours</h2>
    <dl class="hours">${site.hours.map(([day, time]) => html`<div><dt>${day}</dt><dd>${time}</dd></div>`)}</dl>
    <h2>Address</h2>
    <address>${site.name}, ${site.shortName}<br>${site.street}<br>${site.city}, ${site.state} ${site.zip}</address>
    <p><a class="button outline" href="${site.directions}">${icon('pin')}Get directions</a></p>
  </div>
  <form id="form" class="form" action="${site.form}" method="post">
    <h2>Send a message</h2>
    <p class="hint">Fields marked "required" must be filled in. Please leave out medical details. Lori can go over those with you on the phone.</p>
    <div class="field"><label for="name">Your name <span>(required)</span></label><input id="name" name="name" autocomplete="name" required></div>
    <div class="field"><label for="email">Email <span>(required)</span></label><input id="email" name="email" type="email" autocomplete="email" required></div>
    <div class="field"><label for="phone">Phone</label><input id="phone" name="phone" type="tel" autocomplete="tel"></div>
    <div class="field"><label for="service">Service</label><select id="service" name="service">
      <option value="">Choose one, if you like</option>
      <option>Colon Hydrotherapy</option>
      <option>Asyra Bioenergetic Feedback</option>
      <option>Ionic Foot Bath</option>
      <option>Multiple Services</option>
      <option>General Inquiry</option>
    </select></div>
    <div class="field"><label for="message">Message <span>(required)</span></label><textarea id="message" name="message" rows="5" required aria-describedby="message-hint"></textarea><p id="message-hint" class="hint">For an appointment, say which days and times suit you.</p></div>
    <div class="trap" aria-hidden="true"><label for="company">Leave this empty</label><input id="company" name="_gotcha" tabindex="-1" autocomplete="off"></div>
    <button class="button solid" type="submit">${icon('mail')}<span>Send message</span></button>
    <p class="status" role="status"></p>
    <p class="hint">This is a request, not a booking. Your appointment is set once Lori confirms it. <a href="${root}privacy/">How your message is handled</a></p>
  </form>
</div>
<div class="wrap"><p class="note">New here? Please read <a href="${root}before-you-book/">Before you book</a> first. In an emergency, call 911.</p></div>`,
};
