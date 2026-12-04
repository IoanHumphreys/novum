// Terms of Sale for paid plans. Plain English, like the privacy notice. A DRAFT written for the Dec 2026 launch plan:
// have it checked before charging anyone, and fill in SELLER below (UK consumer law requires the trader's name and a
// postal address to be given before someone buys).
import { html, openSheet, SheetBar } from './ui.js';

// Who's selling (UK consumer law: the trader's name and a geographic postal address, given before anyone buys).
// The address was taken off at the owner's request (4 Dec 2026): a business address goes here before launch, and
// Admin → Launch check stays red until it does.
export const SELLER = { name: 'Ioan Humphreys, trading as Renuvia', address: '' };
const UPDATED = '4 December 2026 (draft)';

export function openTerms() { openSheet((close) => html`<${Terms} close=${close} />`, { tall: true }); }

function Terms({ close }) {
  return html`
    <${SheetBar} title="Terms of Sale" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body privacy">
      <p class="pv-lead">These terms cover paying for Renuvia. Last updated ${UPDATED}.</p>
      <p>${SELLER.name ? `Renuvia is sold by ${SELLER.name}${SELLER.address ? `, ${SELLER.address}` : ' (postal address to follow before paid plans start)'}.` : 'The seller’s name and address will be shown here before paid plans start.'} Questions: <a href="mailto:hello@renuvia.app">hello@renuvia.app</a>.</p>

      <h3>Plans and prices</h3>
      <ul>
        <li><b>Free trial:</b> 7 days of everything, including 25 messages with Renu. No card needed, and nothing is charged when it ends.</li>
        <li><b>Renuvia:</b> £6.49 a month or £59.99 a year. Everything in the app, and up to 150 messages with Renu a month.</li>
        <li><b>Renuvia Plus:</b> £9.99 a month or £99.99 a year. Everything, and up to 400 messages with Renu a month.</li>
        <li>Each payment gives you a fresh set of Renu messages when your monthly plan renews. On yearly plans you can use up to your plan’s messages in any 30 days. Unused messages don’t carry over. In the first 14 days of a plan (while you can cancel for a refund) you get half your plan’s Renu messages (75 on Renuvia, 200 on Renuvia Plus); the full amount opens on day 15. If you’ve had a cooling-off refund in the last 30 days, a new payment doesn’t give a fresh set: the messages you used before the refund still count until they’re 30 days old.</li>
        <li><b>Top-ups:</b> on a paid plan you can buy 100 more messages with Renu for £2.49, paid once. They’re added straight away, on top of your plan’s, and last 30 days from when you buy them. Nothing renews.</li>
        <li>Renu allows up to 40 messages a day on any plan. A workout built or a letter written with Renu counts as one message. The app shows how many you’ve used and warns you before you run out.</li>
        <li>Prices include VAT where it applies. Payment is taken by Stripe; Renuvia never sees your card details.</li>
      </ul>

      <h3>Renewing and cancelling</h3>
      <ul>
        <li>Your plan starts as soon as you pay and renews automatically each month or year until you cancel. We’ll email you about a week before a yearly plan renews, with the amount.</li>
        <li>Cancel any time in Profile → Subscription → Cancel Plan. You keep your plan until the end of the period you’ve paid for, and it won’t renew after that.</li>
        <li>If a payment fails, Stripe will try again for a few days and you keep access meanwhile. If it still fails, your plan ends.</li>
        <li>When a plan or trial ends, your data stays in your account. SOS, crisis numbers, downloading your data and deleting your account always work, paid or not.</li>
      </ul>

      <h3>Your right to cancel (14 days)</h3>
      <p>When you first buy a plan, you have 14 days to change your mind. Because the plan starts straight away at your request, if you cancel in those 14 days you get back what you paid, minus a fair amount for what you’ve already had. That amount is whichever is larger of:</p>
      <ul>
        <li><b>the time you’ve had:</b> the share of your billing period that has passed, or</li>
        <li><b>the Renu messages you’ve used:</b> the share of your plan’s messages used since you paid (Renu is the part of Renuvia that costs us money each time you use it).</li>
      </ul>
      <p>For example, on Renuvia monthly (£6.49), cancelling after 3 days with 10 messages used gets £5.84 back; using all 75 messages of your first 14 days in those 3 days gets £3.24 back (half, as that’s half of the plan’s 150). To cancel and get your refund, tap Cancel and Get a Refund in Profile → Subscription: it shows the amount first, and the refund goes back to your card (it can take 5 to 10 days to arrive). You can do this in the app once; after that, or if anything goes wrong, email <a href="mailto:hello@renuvia.app">hello@renuvia.app</a>. The 14 days apply when you first subscribe, not to renewals. A top-up starts as soon as you pay, at your request: you can cancel it within 14 days for a full refund only if you haven’t used any of its messages yet. After 14 days, cancelling stops future payments but doesn’t refund the current period, unless the law says otherwise.</p>

      <h3>Price changes</h3>
      <p>If prices change, we’ll tell you at least 30 days before, and the new price only applies from your next renewal. You can cancel before then.</p>

      <h3>Renu</h3>
      <ul>
        <li>Renu is an AI coach for over-18s. It isn’t a doctor or a crisis service, and it can make mistakes. In an emergency call 999; for urgent advice call NHS 111.</li>
        <li>Please don’t use Renu to try to get around its limits or safety rules. We may pause Renu for an account that does, and we’ll tell you why.</li>
      </ul>

      <h3>If something goes wrong</h3>
      <p>If Renuvia isn’t working as it should, tell us and we’ll put it right or refund you fairly. If we ever have to close Renuvia or end your plan when it isn’t your fault, we’ll refund the unused part of your plan. Nothing here affects your legal rights as a consumer.</p>

      <p class="muted tiny">These terms are governed by the law of England and Wales. If you live elsewhere in the UK, you can also use your local courts.</p>
    </div>`;
}
