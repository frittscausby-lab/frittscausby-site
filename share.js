/* Share buttons: copy link, and Instagram (which has no web share link).
   On phones and tablets, Instagram opens the device share sheet, where Instagram is listed.
   On a computer, Instagram can't receive a shared link, so the button copies the link and says so. */
(function () {
  function note(bar, text) {
    var n = bar.querySelector('.share-note');
    if (n) { n.textContent = text; clearTimeout(n._t); n._t = setTimeout(function () { n.textContent = ''; }, 9000); }
  }
  function copy(url) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(url);
    var t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(t); return Promise.resolve();
  }
  var touch = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-share]');
    if (!b) return;
    var bar = b.closest('.share-bar'), url = bar.getAttribute('data-url') || location.href, title = bar.getAttribute('data-title') || document.title;
    if (b.getAttribute('data-share') === 'copy') {
      copy(url).then(function () { note(bar, 'Link copied.'); }, function () { note(bar, 'Copy the link from the address bar.'); });
    } else if (b.getAttribute('data-share') === 'instagram') {
      if (touch && navigator.share) {
        navigator.share({ title: title, url: url }).catch(function () {});
      } else {
        var msg = 'Instagram only shares links from its phone app: add this link to a story with the link sticker, or to your bio.';
        copy(url).then(function () { note(bar, 'Link copied. ' + msg); }, function () { note(bar, msg); });
      }
    }
  });
})();

/* Article sidebars: articles on this site on the left; The Pinnacle and Copacetic Marketing on the right.
   Edit the lists below to add or remove links. */
(function () {
  var SITE = [
    ['airport-growth', 'Airport Growth'],
    ['artificial-reefs', 'Artificial Reefs: An Innovative, Cost-Effective Solution'],
    ['ncinoheadquartersarticle', 'Bringing it all Together'],
    ['brookgreen-gardens', 'Brookgreen Gardens: Forges Ahead'],
    ['culinary-collard-creations', 'Culinary Collard Creations'],
    ['elevating-the-art-of-baking', 'Elevating the Art of Baking'],
    ['coastal-home', 'Every Detail Tells a Story'],
    ['first-tee-charity-spotlight', 'First Tee Brings Character to the Fore'],
    ['copy-of-head-for-the-hills', 'Get Your Bike On, and Your Paddle, Too'],
    ['copy-of-first-tee-charity-spotlight', 'Head for the Hills'],
    ['heartseed-gardens', 'Heartseed Gardens: Carving a New Path'],
    ['kitchens-that-cook', 'Kitchens That Cook'],
    ['luxury-listings-lead-with-the-story', 'Luxury Listings Lead with the Story'],
    ['cybersecurity-1', 'Shore Up Your Cyber Defense'],
    ['anodetowinter', 'Surf’s Up. And So’s the Moon'],
    ['wanderlust-in-charleston', 'Wanderlust in Charleston'],
    ['exploring-wilson-north-carolina', 'Whirligigs and BBQ in Wilson, NC'],
    ['yachter-s-delight', 'Yachter’s Delight']
  ];
  var PINNACLE = [
    ['was-the-thomas-jefferson-wine-a-fake', 'Was the Thomas Jefferson Wine a Fake?'],
    ['villa-maggio-frank-sinatra-last-intact-estate', 'Villa Maggio: Frank Sinatra’s Last Intact Estate'],
    ['a-conversation-with-scott-brown', 'A Conversation with Scott Brown'],
    ['is-using-margin-ever-a-good-idea', 'Is Using Margin Ever a Good Idea?'],
    ['what-the-margin-data-is-telling-us', 'What the Margin Data Is Telling Us'],
    ['why-american-buyers-are-flocking-to-the-cotswolds', 'Why American Buyers Are Flocking to the Cotswolds'],
    ['spaceplanes-reaching-new-heights', 'Spaceplanes Reaching New Heights'],
    ['landmark-ray-kappe-house-up-for-sale', 'Ray Kappe House: An $11.5M Architectural Landmark'],
    ['female-power-players', 'Female Power Players'],
    ['true-wealth-the-story-of-lady-leslie-ridley-tree', 'True Wealth: The Story of Lady Leslie Ridley-Tree'],
    ['lady-leslie-s-montecito-estate-now-for-sale', 'Lady Leslie’s Montecito Estate'],
    ['the-netflix-origin-story', 'The Netflix Origin Story'],
    ['stocks-vs-real-estate', 'Stocks vs. Real Estate: How to Evaluate an Asset'],
    ['beyond-the-charts-how-i-use-tipranks-and-ibkr-to-filter-market-noise', 'Beyond the Charts: Filtering Market Noise'],
    ['the-story-of-xpo-logistics', 'The Story of XPO Logistics'],
    ['love-is-bald-charity-spotlight-supporting-cancer-warriors-in-north-carolina', 'Love is Bald Charity Spotlight'],
    ['timeless-john-lautner-designed-home-in-long-beach', 'Timeless John Lautner-Designed Home in Long Beach'],
    ['the-story-of-the-movie-bottle-shock', 'The Story of the Movie “Bottle Shock”'],
    ['legacy-yields-a-tale-of-two-buffetts', 'Legacy Yields: A Tale of Two Buffetts'],
    ['service-never-stops-veterans-memorial-reef-charity-spotlight', 'Service Never Stops'],
    ['trading-places-explained', 'Trading Places Explained']
  ];
  var COPACETIC = [
    ['why-top-agents-hire-a-real-estate-writer', 'Why Top Agents Hire a Real Estate Writer'],
    ['real-estate-articles-in-marketing', 'The Importance of Real Estate Articles in Marketing'],
    ['does-a-legal-writer-need-a-law-degree', 'Does a Legal Writer Need a Law Degree?'],
    ['how-to-start-working-with-a-ghostwriter', 'How to Start Working with a Ghostwriter'],
    ['the-role-of-a-linkedin-ghostwriter', 'The Role of a LinkedIn Ghostwriter'],
    ['copywriter-in-house-writer-or-ai', 'Professional Copywriter, In-House Writer, or AI Tool'],
    ['outsourcing-professional-writing', 'What a Business Gains by Outsourcing Professional Writing'],
    ['how-to-get-a-charity-event-covered-by-local-media', 'How to Get a Charity Event Covered by Local Media'],
    ['press-release-ideas-for-resorts-and-clubs', 'Press Release Ideas for Resorts and Clubs'],
    ['what-to-include-in-a-groundbreaking-or-ribbon-cutting-press-release', 'What to Include in a Groundbreaking Press Release'],
    ['charitable-initiatives-real-estate-development', 'Charitable Initiatives in Real Estate Development'],
    ['content-posting-rules-for-financial-advisors', 'Content Posting Rules for Financial Advisors'],
    ['how-to-repurpose-content-from-seminars-and-conferences', 'How to Repurpose Content from Seminars and Conferences'],
    ['how-to-create-extensive-member-content-from-a-conference', 'How to Create Member Content from a Conference'],
    ['content-after-the-real-estate-conference', 'Content after the Real Estate Conference'],
    ['conference-content-needs-a-human-in-the-loop', 'Why Conference Content Needs a Human in the Loop']
  ];
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function link(href, text) { var a = el('a', '', text); a.href = href; return a; }
  function section(title, titleHref, dek, items) {
    var s = el('section'); var h = el('h2');
    if (titleHref) h.appendChild(link(titleHref, title)); else h.textContent = title;
    s.appendChild(h);
    if (dek) s.appendChild(el('p', 'fc-dek', dek));
    var ul = el('ul');
    items.forEach(function (it) { var li = el('li'); li.appendChild(link(it[0], it[1])); ul.appendChild(li); });
    s.appendChild(ul);
    return s;
  }
  function build() {
    var main = document.querySelector('main.page');
    if (!main || !document.querySelector('.share-bar') || document.querySelector('.fc-side')) return;
    var here = location.pathname.replace(/^\/|\/$/g, '');
    var wrap = el('div', 'fc-layout');
    main.parentNode.insertBefore(wrap, main);
    var left = el('aside', 'fc-side fc-left'); left.setAttribute('aria-label', 'More articles by Fritts Causby');
    left.appendChild(section('More Articles', '', 'Features and stories by Fritts Causby.',
      SITE.filter(function (x) { return x[0] !== here; }).map(function (x) { return ['/' + x[0] + '/', x[1]]; })));
    var right = el('aside', 'fc-side fc-right'); right.setAttribute('aria-label', 'The Pinnacle and Copacetic Marketing');
    right.appendChild(section('The Pinnacle', 'https://thepinnacle.ink/',
      'A newsletter and website on luxury real estate, markets and an aspirational lifestyle.',
      PINNACLE.map(function (x) { return ['https://thepinnacle.ink/articles/' + x[0] + '.html', x[1]]; })));
    right.appendChild(section('Copacetic Marketing', 'https://copacetic.marketing/',
      'Press releases, ghostwriting and content for businesses nationwide.',
      COPACETIC.map(function (x) { return ['https://copacetic.marketing/blog/' + x[0] + '/', x[1]]; })));
    wrap.appendChild(left); wrap.appendChild(main); wrap.appendChild(right);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
