// Static markup of the EventVerse Event Planner page. public/planner.js fills it in on the client.
export const plannerMarkup = String.raw`
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <linearGradient id="foil" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#8f6c2c"/><stop offset=".4" stop-color="#ecd8a2"/><stop offset=".6" stop-color="#c9a45c"/><stop offset=".8" stop-color="#f1e0b0"/><stop offset="1" stop-color="#9a7633"/></linearGradient>
  <symbol id="ornament" viewBox="0 0 150 18"><path d="M0 9H52M98 9H150" stroke="#c9a45c" stroke-width="1"/><path d="M75 1 L83 9 L75 17 L67 9Z" fill="none" stroke="#c9a45c"/><circle cx="75" cy="9" r="2.4" fill="#c9a45c"/><circle cx="60" cy="9" r="1.8" fill="#c9a45c"/><circle cx="90" cy="9" r="1.8" fill="#c9a45c"/></symbol>
  <symbol id="corner" viewBox="0 0 46 46"><path d="M2 44V20C2 10 10 2 20 2H44" fill="none" stroke="#c9a45c" stroke-width="1.5"/><path d="M10 44V24C10 16 16 10 24 10H44" fill="none" stroke="#c9a45c" stroke-opacity=".5"/><circle cx="10" cy="10" r="3.5" fill="#c9a45c"/></symbol>
</defs></svg>

<header class="top"><div class="wrap">
  <a class="logo" href="#home"><svg width="30" height="30" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18.5" fill="none" stroke="url(#foil)" stroke-width="1.5"/><g fill="none" stroke="url(#foil)" stroke-width="1.5"><ellipse cx="20" cy="12" rx="4.5" ry="7.5"/><ellipse cx="20" cy="28" rx="4.5" ry="7.5"/><ellipse cx="12" cy="20" rx="7.5" ry="4.5"/><ellipse cx="28" cy="20" rx="7.5" ry="4.5"/></g><circle cx="20" cy="20" r="3" fill="#c9a45c"/></svg>EventVerse</a>
  <nav class="nav" aria-label="Main"><a href="#events">Events</a><a href="#packages">Packages</a><a href="#vendors">Vendors</a><a href="#guests">Invites &amp; tickets</a><a href="#planner">Planner</a><a href="#partners">For vendors</a></nav>
  <button class="btn gold sm" data-concierge>Talk to a planner</button>
</div></header>

<main id="home">
<section class="hero" aria-labelledby="hero-h">
  <svg class="toran" id="toran" viewBox="0 0 1200 100" preserveAspectRatio="xMidYMin slice" aria-hidden="true"></svg>
  <div class="hin">
    <div>
      <h1 id="hero-h">Every event, from a roka to a sold-out concert, in one planner</h1>
      <svg class="orn" aria-hidden="true"><use href="#ornament"/></svg>
      <p class="lead" id="heroLead"></p>
      <div class="htabs" id="htabs" role="group" aria-label="Kind of event"></div>
      <div class="acts"><a class="btn gold" href="#packages">See packages</a><a class="btn line" href="#vendors">Browse vendors</a></div>
    </div>
    <div class="stage" id="stage">
      <svg viewBox="0 0 520 440" preserveAspectRatio="xMidYMax meet" role="img" aria-label="A gilded stage with garlands and diyas">
        <defs><radialGradient id="glow"><stop offset="0" stop-color="#f1d58f" stop-opacity=".42"/><stop offset="1" stop-color="#f1d58f" stop-opacity="0"/></radialGradient><linearGradient id="can" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7a1a2e"/><stop offset="1" stop-color="#3f0a16"/></linearGradient></defs>
        <circle cx="260" cy="250" r="235" fill="url(#glow)"/>
        <rect x="40" y="372" width="440" height="20" fill="#b48c43"/><rect x="18" y="392" width="484" height="28" fill="#5b3f14"/>
        <rect x="84" y="152" width="30" height="220" fill="#c9a45c"/><rect x="406" y="152" width="30" height="220" fill="#c9a45c"/>
        <path d="M58 162 C118 74 196 42 260 40 C324 42 402 74 462 162 Z" fill="url(#can)" stroke="#c9a45c" stroke-width="3"/>
        <path d="M260 284 C240 306 242 330 260 338 C278 330 280 306 260 284Z" fill="#e0892a"/>
      </svg>
      <p class="hint"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4" fill="none" stroke="#c9a45c" stroke-width="1.6"/></svg>Drag to turn the stage</p>
    </div>
  </div>
  <div class="search"><form id="sform" aria-label="Search vendors">
    <label>Event<select id="sEv"></select></label>
    <label>Service<select id="sCat"></select></label>
    <label>City<select id="sCity"></select></label>
    <label>Date<input type="date" id="sDate"></label>
    <label>Guests<input type="number" id="sGuests" min="10" step="10" value="300" inputmode="numeric"></label>
    <button class="btn gold" type="submit">Search vendors</button>
  </form></div>
</section>

<section class="band" id="events" aria-labelledby="ev-h"><div class="wrap">
  <div class="head"><div><h2 id="ev-h">Each event asks for different hands</h2><p>A haldi needs a dhol, a conference needs an LED wall and a registration desk. Choose an event and we show only the vendors it usually needs.</p></div></div>
  <div class="tabs" id="etabs" role="group" aria-label="Kind of event"></div>
  <div class="fns" id="fns"></div>
</div></section>

<section class="band wine" id="packages" aria-labelledby="pk-h"><div class="wrap">
  <div class="head"><div><h2 id="pk-h">Curated packages, priced up front</h2><svg class="orn" aria-hidden="true"><use href="#ornament"/></svg><p>Three starting points for each kind of event. Pick one to set your budget, then change any vendor you like.</p></div><p class="note">Package prices are sample figures for this demo.</p></div>
  <div class="tabs" id="ptabs" role="group" aria-label="Kind of event"></div>
  <div class="pk" id="pk"></div>
</div></section>

<section class="band" id="vendors" aria-labelledby="v-h"><div class="wrap">
  <div class="head"><div><h2 id="v-h">Vendors for your event</h2><p id="vsum"></p></div><p class="note">Vendors and prices are sample data for this demo.</p></div>
  <div class="vbar">
    <div class="chips" id="cchips" role="group" aria-label="Filter by service"></div>
    <div class="chips"><select id="vCity" aria-label="City"></select><button class="chip" id="likeOnly" aria-pressed="false">Shortlist (0)</button></div>
  </div>
  <div class="vgrid" id="vgrid"></div>
</div></section>

<section class="band alt" id="guests" aria-labelledby="g-h"><div class="wrap">
  <div class="head"><div><h2 id="g-h">Invites, tickets and gate passes</h2><p>Set up your event once. The card changes with the kind of event, and every guest or ticket buyer gets a QR pass that is scanned once at the gate.</p></div><p class="note">Guests and ticket sales are sample data. Changes stay in this browser only.</p></div>
  <div class="gg">
    <div>
      <div class="card" id="card" data-tilt="6">
        <svg class="ctor" id="ctor" viewBox="0 0 600 76" preserveAspectRatio="xMidYMin slice" aria-hidden="true"></svg>
        <svg class="cor" style="left:26px;bottom:26px;transform:scaleY(-1)" aria-hidden="true"><use href="#corner"/></svg>
        <svg class="cor" style="right:26px;bottom:26px;transform:scale(-1,-1)" aria-hidden="true"><use href="#corner"/></svg>
        <p class="dev" id="cDev"></p>
        <p class="csm" id="cIntro"></p>
        <p class="cfn" id="cFn"></p>
        <p class="csm" id="cJoin"></p>
        <p class="cnm" id="cNames"></p>
        <svg class="orn" style="margin:14px auto 0" aria-hidden="true"><use href="#ornament"/></svg>
        <div class="cwh"><span id="cDate"></span><span id="cTime"></span></div>
        <p class="cvn" id="cVenue"></p>
        <span class="cmode" id="cMode"></span>
      </div>
      <form class="iform" id="iform" aria-label="Event details">
        <label class="full">Event<select id="iFn"></select></label>
        <label class="full">Names or event title<input id="iNames" maxlength="60"></label>
        <label class="full">Hosted by<input id="iHost" maxlength="60"></label>
        <label>Date<input type="date" id="iDate"></label>
        <label>Time<input type="time" id="iTime"></label>
        <label>City<input id="iCity" maxlength="40"></label>
        <label>Entry<select id="iMode"><option value="invite">Guest list and invites</option><option value="tickets">Tickets on sale</option></select></label>
        <label class="full">Venue<input id="iVenue" maxlength="80"></label>
        <button type="button" class="btn line full" id="copyInv">Copy invite text for WhatsApp</button>
      </form>
    </div>
    <div>
      <div class="tally" id="tally"></div>
      <div class="tix" id="tix" hidden>
        <h3 class="sub">Ticket tiers</h3>
        <div class="scroll"><table class="stack"><thead><tr><th>Tier</th><th class="num">Price</th><th>Sold</th><th class="num">Revenue</th><th class="num">Sell</th></tr></thead><tbody id="tbody"></tbody></table></div>
        <form class="addt" id="addt" aria-label="Add a ticket tier">
          <label>New tier<input id="tName" maxlength="30" placeholder="Fan pit" required></label>
          <label>Price (₹)<input id="tPrice" type="number" min="0" step="50" value="1499" inputmode="numeric"></label>
          <label>Seats<input id="tQty" type="number" min="1" step="10" value="100" inputmode="numeric"></label>
          <button class="btn dark" type="submit">Add tier</button>
        </form>
      </div>
      <h3 class="sub" id="glh">Guest list</h3>
      <form class="addg" id="addg" aria-label="Add a guest">
        <label>Guest or family<input id="gName" maxlength="60" placeholder="Saxena family" required></label>
        <label>Group<select id="gSide"><option>Ladki wale</option><option>Ladke wale</option><option>Family</option><option>Friends</option><option>Colleagues</option><option>VIP</option><option>Press</option></select></label>
        <label>People<input id="gHeads" type="number" min="1" max="30" value="2" inputmode="numeric"></label>
        <button class="btn dark" type="submit">Add guest</button>
      </form>
      <div class="scroll"><table class="stack"><thead><tr><th>Guest</th><th>Group</th><th class="num">People</th><th>RSVP</th><th class="num">Pass</th></tr></thead><tbody id="gbody"></tbody></table></div>
    </div>
  </div>
</div></section>

<section class="band" id="planner" aria-labelledby="p-h"><div class="wrap">
  <div class="head"><div><h2 id="p-h"></h2><p id="psub"></p></div></div>
  <div class="pg">
    <ol class="sched" id="sched"></ol>
    <div><div class="budtop" id="budtop"></div><div id="bud"></div><div class="blist" id="blist"></div></div>
  </div>
</div></section>

<section class="band alt" id="how" aria-labelledby="h-h"><div class="wrap">
  <div class="head"><div><h2 id="h-h">From the first booking to the last guest at the gate</h2></div></div>
  <ol class="steps">
    <li><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="35" fill="none" stroke="#c9a45c"/><path d="M18 54V30Q36 10 54 30V54M28 54V38Q36 30 44 38V54M14 54H58" fill="none" stroke="#c9a45c" stroke-width="1.6"/></svg><h3>Choose your vendors</h3><p>Compare venues, caterers, sound and stage, anchors and decorators by city and price, or start from a package.</p></li>
    <li><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="35" fill="none" stroke="#c9a45c"/><rect x="18" y="22" width="36" height="28" fill="none" stroke="#c9a45c" stroke-width="1.6"/><path d="M18 24 L36 39 L54 24" fill="none" stroke="#c9a45c" stroke-width="1.6"/></svg><h3>Invite or sell tickets</h3><p>Send a card for private events, or open ticket tiers for public ones. RSVPs, headcounts and sales land in one list.</p></li>
    <li><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="35" fill="none" stroke="#c9a45c"/><g fill="none" stroke="#c9a45c" stroke-width="1.6"><rect x="20" y="20" width="12" height="12"/><rect x="40" y="20" width="12" height="12"/><rect x="20" y="40" width="12" height="12"/><path d="M40 40h5v5h-5zM47 47h5v5h-5z"/></g></svg><h3>Scan at the gate</h3><p>Each pass or ticket is scanned once. You see live how many people have arrived, by group or by tier.</p></li>
  </ol>
</div></section>

<section class="band wine" id="partners" aria-labelledby="pa-h"><div class="wrap part">
  <div><h2 id="pa-h">Run a venue, kitchen, studio or sound company? Join the collection</h2><svg class="orn" aria-hidden="true"><use href="#ornament"/></svg><p style="color:#cdb99c;margin-top:12px">Receive enquiries with the event type, date and headcount already filled in.</p><button class="btn gold" id="listBtn" style="margin-top:24px">Apply to list my business</button></div>
  <ul>
    <li><b>A page that does you justice</b><span>Photographs, packages, per-plate or per-day pricing and the events you cover.</span></li>
    <li><b>Enquiries ready to quote</b><span>Event, date, city and headcount arrive with every request, so you reply once.</span></li>
    <li><b>One calendar of dates</b><span>Block the dates you are booked for, from saaya dates to conference season.</span></li>
    <li><b>Advances by UPI or card</b><span>Take the advance online and see what is still due before the day.</span></li>
  </ul>
</div></section>

<section class="band wine cta" aria-labelledby="c-h" style="background-color:var(--wine2)"><div class="wrap">
  <div><h2 id="c-h">Let a planner shape the whole event with you</h2><p>Tell us the event, city, date and roughly how many guests. A planner calls back with venues and a first budget.</p></div>
  <div class="acts" style="margin-top:0"><button class="btn gold" data-concierge>Talk to a planner</button><a class="btn line" href="#guests">Set up my event</a></div>
</div></section>
</main>

<footer><div class="wrap">
  <div><p style="font-family:'Cormorant Garamond',serif;font-weight:700;font-size:26px;color:var(--gold2)">EventVerse</p><p style="max-width:48ch;margin-top:6px">Vendors, packages, invites, tickets and QR passes for weddings, parties, corporate events, concerts and pujas across India. This page is a product demo with sample data.</p><p class="nw" style="margin-top:10px">hello@eventverse.in · +91 98765 43210 (sample contact)</p></div>
  <ul><li><a href="#events">Events</a></li><li><a href="#packages">Packages</a></li><li><a href="#vendors">Vendors</a></li><li><a href="#guests">Invites &amp; tickets</a></li><li><a href="#planner">Planner</a></li><li><a href="#partners">For vendors</a></li></ul>
</div></footer>

<dialog id="bookDlg" aria-labelledby="bk-h"><form id="bform">
  <div class="dh"><div><p class="vt" id="bkCat"></p><h3 id="bk-h"></h3></div><button type="button" class="x" data-close aria-label="Close">×</button></div>
  <div class="db">
    <div class="two"><label>Event<select id="bFn"></select></label><label>Date<input type="date" id="bDate" required></label></div>
    <div class="two"><label>Guests<input type="number" id="bGuests" min="1" inputmode="numeric" required></label><label>Your name<input id="bName" maxlength="60" required></label></div>
    <label>Phone<input id="bPhone" type="tel" inputmode="tel" maxlength="14" placeholder="98xxxxxx10"></label>
    <p class="est" id="bEst"></p>
    <button class="btn gold" type="submit">Add booking to my planner</button>
    <p class="note">Demo: no request is sent to the vendor.</p>
  </div>
</form></dialog>

<dialog id="conDlg" aria-labelledby="cn-h"><form id="cform">
  <div class="dh"><div><p class="vt">Personal event planner</p><h3 id="cn-h">Request a callback</h3></div><button type="button" class="x" data-close aria-label="Close">×</button></div>
  <div class="db">
    <div class="two"><label>Your name<input id="cName" maxlength="60" required></label><label>City<select id="cCity"></select></label></div>
    <div class="two"><label>Event<select id="cEv"></select></label><label>Date<input type="date" id="cDateIn"></label></div>
    <div class="two"><label>Guests<input type="number" id="cGuests" min="10" step="10" value="300" inputmode="numeric"></label><label>Best time to call<select id="cTimeIn"><option>10 am to 1 pm</option><option>1 pm to 5 pm</option><option>5 pm to 8 pm</option></select></label></div>
    <button class="btn gold" type="submit">Request a callback</button>
    <p class="note">Demo: no request is sent and nobody will call.</p>
  </div>
</form></dialog>

<dialog id="passDlg" aria-labelledby="ps-h"><div class="db">
  <div class="pass"><p id="psFn"></p><h3 id="ps-h"></h3><p id="psHeads"></p><div class="qr" id="qr"></div><p id="psWhen"></p><p class="note" style="color:#cdb99c" id="psId"></p></div>
  <div class="two"><button class="btn gold" id="psIn">Mark checked in</button><button class="btn line" data-close>Close</button></div>
</div></dialog>

<div id="toast" role="status" aria-live="polite" hidden><span id="tmsg"></span><button id="tundo" hidden>Undo</button></div>
`;
