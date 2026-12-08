import { Link } from 'react-router-dom';

// Placeholders in [brackets] must be filled in before launch.
const UPDATED = '[effective date]';
const CONTACT = '[contact email]';
const IG = 'https://ig.me/m/trisha_bakes';

function Doc({ title, children }) {
  return (
    <article className="legal">
      <span className="eyebrow">last updated {UPDATED}</span>
      <h1 className="h1-76">{title}</h1>
      {children}
      <p className="muted legal-foot">questions? email {CONTACT} or <a href={IG}>message @trisha_bakes</a>. see also: <Link to="/privacy">privacy</Link> · <Link to="/terms">terms</Link> · <Link to="/sms">text messages</Link></p>
    </article>
  );
}

export function Privacy() {
  return (
    <Doc title="privacy policy">
      <p className="lead">trisha bakes is a small home bakery in fremont, california. this explains what information the site collects and what happens to it.</p>
      <h2>what i collect</h2>
      <ul>
        <li><strong>your name, mobile number and instagram handle</strong>, which you enter when you order.</li>
        <li><strong>your order</strong>: what you bought, pickup day and time, payment method, and any notes you add (for example allergies).</li>
        <li><strong>payment details</strong> are entered on stripe's checkout page. i never see or store your card number.</li>
        <li>basic technical information your browser sends to any website (like ip address and browser type) may appear in my hosting provider's server logs. i don't use analytics, advertising trackers or tracking cookies.</li>
      </ul>
      <h2>why i collect it</h2>
      <ul>
        <li>to make, confirm and hand over your order.</li>
        <li>to text you about that order (confirmation, cash reminders, pickup updates). see <Link to="/sms">text messages</Link>.</li>
        <li>to prevent spam and fake orders (phone verification and rate limits).</li>
      </ul>
      <h2>who it's shared with</h2>
      <p>only the services needed to run the shop, and only for that purpose:</p>
      <ul>
        <li><strong>stripe</strong> — card and apple pay payments.</li>
        <li><strong>twilio</strong> — phone verification and order texts.</li>
        <li><strong>google</strong> — your order is saved in a private google sheet that only i can access.</li>
        <li><strong>vercel</strong> — hosts this website.</li>
      </ul>
      <p><strong>i do not sell or share your personal information</strong>, and your phone number is never used for marketing by anyone else.</p>
      <h2>how long i keep it</h2>
      <p>order records are kept for up to [12 months] for bookkeeping, then deleted. you can ask me to delete your information sooner at any time.</p>
      <h2>your choices</h2>
      <ul>
        <li>reply <strong>STOP</strong> to any text to stop messages.</li>
        <li>email {CONTACT} or message me on instagram to see, correct or delete your information. i'll respond within 30 days.</li>
      </ul>
      <h2>kids</h2>
      <p>this site isn't meant for children under 13, and i don't knowingly collect information from them. if you think a child under 13 has given me information, contact me and i'll delete it.</p>
      <h2>changes</h2>
      <p>if this policy changes, the new version will be posted here with a new date.</p>
    </Doc>
  );
}

export function Terms() {
  return (
    <Doc title="terms + refunds">
      <p className="lead">by placing an order you agree to these terms. they're short, i promise.</p>
      <h2>who you're buying from</h2>
      <p>trisha bakes, a home bakery in fremont, california, operating as a cottage food operation registered with alameda county (registration no. [CFO number]). all items are made in a home kitchen.</p>
      <h2>pre-orders + pickup</h2>
      <ul>
        <li>everything is made to order. orders close at 5pm (pacific time) the day before your pickup day.</li>
        <li>pickup is only at the time and place shown at checkout. i can't deliver or meet anywhere else.</li>
        <li>if you can't make your pickup, message me as early as possible.</li>
      </ul>
      <h2>paying</h2>
      <ul>
        <li><strong>apple pay / card:</strong> charged at checkout through stripe.</li>
        <li><strong>cash:</strong> your order is only confirmed once you reply YES to my text by 5pm the day before pickup. unconfirmed cash orders won't be made. please bring exact change.</li>
        <li>if a cash order isn't picked up without a heads-up, future orders may require apple pay.</li>
      </ul>
      <h2>cancellations + refunds</h2>
      <ul>
        <li><strong>before the order deadline</strong> (5pm the day before pickup): cancel for a full refund.</li>
        <li><strong>after the deadline:</strong> your order is already being made, so it can't be refunded, unless i'm the one who cancels.</li>
        <li><strong>if i have to cancel</strong> (illness, emergency, school closure), you'll get a full refund or the option to move your order.</li>
        <li><strong>something wrong with your order?</strong> message me the same day and i'll make it right with a replacement or refund.</li>
        <li>refunds go back to your original payment method; card refunds can take 5–10 business days to appear.</li>
      </ul>
      <h2>allergens</h2>
      <p>every item lists its known allergens, but everything is made in a home kitchen that handles all major allergens (milk, eggs, wheat, soy, peanuts, tree nuts, fish, shellfish and sesame), so cross-contact is possible with any item. if you have a food allergy, please message me before ordering and decide carefully whether to buy.</p>
      <h2>prices</h2>
      <p>prices are shown in us dollars on the menu and confirmed at checkout. the price you're charged is the one calculated at checkout.</p>
      <h2>the fine print</h2>
      <p>these terms are governed by california law. nothing here limits rights you have under california consumer protection law.</p>
    </Doc>
  );
}

export function Sms() {
  return (
    <Doc title="text messages">
      <p className="lead">when you order, you give your mobile number so i can text you about that order.</p>
      <h2>what you'll get</h2>
      <ul>
        <li>a one-time verification code when you check out.</li>
        <li>your order confirmation and order number.</li>
        <li>for cash orders: a request to reply YES to confirm, and a reminder before the 5pm deadline.</li>
        <li>pickup updates or changes about your order.</li>
      </ul>
      <p>texts are about your order only — <strong>no marketing</strong>. expect about 1–4 messages per order.</p>
      <h2>the details</h2>
      <ul>
        <li><strong>message and data rates may apply</strong>, depending on your phone plan.</li>
        <li>reply <strong>STOP</strong> at any time to stop messages. you'll get one final message confirming you've opted out.</li>
        <li>reply <strong>HELP</strong> for help, or email {CONTACT}.</li>
        <li>if you opt out of texts, cash orders can't be confirmed — please pay with apple pay instead.</li>
        <li>carriers aren't liable for delayed or undelivered messages.</li>
      </ul>
      <p>your number is never sold or shared for marketing. mobile numbers and text opt-in consent are not shared with third parties or affiliates for marketing purposes. see the <Link to="/privacy">privacy policy</Link>.</p>
    </Doc>
  );
}
