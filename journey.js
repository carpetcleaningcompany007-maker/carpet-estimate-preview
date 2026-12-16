(() => {
  const names = { standard: 'Standard wand clean', vlm: 'Low-moisture machine clean', deep: 'Professional deep clean' };
  const rates = { standard: 3, vlm: 3.5, deep: 4 };
  const money = n => `£${Number(n).toFixed(2)}`;
  const cleaningIntro = document.querySelector('.section-head');
  cleaningIntro.querySelector('h2').textContent = 'Not sure which clean you need?';
  cleaningIntro.querySelector('p').innerHTML = '<strong>Looking for the lowest price or our most thorough clean? We offer both.</strong> From an in-tank detergent wand clean to low-moisture rotary encapsulation and hot-water extraction, we’ll help you find the right option for your carpets and budget.';
  const cards = [...document.querySelectorAll('.cards .card')];
  const priceText = [
    ['£3 per m²', 'Wand clean with detergent rinse. £80 minimum booking.'],
    ['£3.50 per m²', 'Low-moisture machine clean with pre-spray and mechanical scrubbing. £80 minimum booking.'],
    ['£4 per m²', 'Pre-spray, machine scrub and hot-water extraction. £80 minimum booking.']
  ];
  cards.forEach((card, i) => {
    const top = card.querySelector('.card-top');
    const displayNames = ['Standard wand clean', 'Low-moisture clean', 'Professional deep clean'];
    const tags = ['The Internet Special', 'For faster drying', 'Most recommended'];
    const introductions = [
      'The budget-friendly wand clean you often see advertised online. Please vacuum the carpets before we arrive.',
      'Machine cleaning designed for quicker drying and suitable for low-profile carpet and carpet tiles.',
      'A thorough clean with pre-spray, machine agitation and hot-water extraction.'
    ];
    top.querySelector('h3').textContent = displayNames[i];
    top.querySelector('.num').textContent = tags[i];
    top.querySelector('.tag').textContent = introductions[i];
    const price = top.querySelector('.price');
    const priceValues = ['£3', '£3.50', '£4'];
    price.innerHTML = `<strong>${priceValues[i]}</strong><span>per m²</span>`;
    const description = price.nextElementSibling;
    if (description && !description.classList.contains('offer')) description.remove();
    top.querySelectorAll('.offer').forEach(el => el.remove());
    const list = card.querySelector('ul');
    if (list) {
      const items = [
        ['The basic wand clean often advertised on the internet', 'Please vacuum the carpets before we arrive', 'Detergent is added to the machine’s tank. The wand sprays the solution into the carpet and extracts it straight away.', 'The detergent is designed to remain in the carpet after cleaning.'],
        ['Designed for a quicker drying time', 'Professional low-moisture machine cleaning', 'Suitable for low-profile carpets and carpet tiles'],
        ['Professional pre-spray', 'CRB machine agitation to loosen dirt', 'Hot-water extraction, heated up to 220°F where suitable']
      ];
      list.replaceChildren(...items[i].map(item => { const li = document.createElement('li'); li.textContent = item; return li; }));
      const details = document.createElement('details'); details.className = 'clean-details';
      const summary = document.createElement('summary'); summary.textContent = 'See what is included';
      list.before(details); details.append(summary, list);
    }
    const button = card.querySelector('[data-plan]');
    if (button) { const fresh = button.cloneNode(true); fresh.textContent = ['Choose standard clean →', 'Choose low-moisture clean →', 'Choose deep clean →'][i]; button.replaceWith(fresh); }
  });
  const reviewsSection = document.createElement('section');
  reviewsSection.className = 'appolo-review-section';
  reviewsSection.setAttribute('aria-labelledby', 'appolo-reviews-title');
  reviewsSection.innerHTML = `<div class="appolo-review-intro"><span>FEEDBACK FOR APPOLO CLEANING SERVICES</span><h3 id="appolo-reviews-title">What Appolo’s customers say</h3><p>A selection of customer reviews for Pedro’s Appolo Cleaning Services.</p></div><div class="appolo-review-grid"><blockquote><p>“My carpets look amazing after the professional deep clean — fresh, clean and completely transformed.”</p><footer><strong>Jenifer Soares</strong><span>Google review · excerpt</span></footer></blockquote><blockquote><p>“Excellent carpet cleaning service, very professional and flexible with scheduling. The carpets came up spotless.”</p><footer><strong>Rayane Zanoli</strong><span>Google review · excerpt</span></footer></blockquote><blockquote><p>“He has done a fantastic job, I feel so much better now knowing that the carpets have been cleaned to a high standard.”</p><footer><strong>Nadine Ryan</strong><span>Google review · excerpt</span></footer></blockquote></div><a href="https://www.google.com/maps/search/?api=1&amp;query=Appolo+Cleaning+services+Asquith+Rd+Rose+Hill+Oxford+OX4+4RN" target="_blank" rel="noopener noreferrer">Find Appolo on Google ↗</a>`;
  document.querySelector('.cards').after(reviewsSection);
  const faqSection = document.createElement('section');
  faqSection.className = 'cleaning-faq';
  faqSection.setAttribute('aria-labelledby', 'cleaning-faq-title');
  faqSection.innerHTML = `<div class="cleaning-faq-header"><span>HELP WITH YOUR CHOICE</span><h3 id="cleaning-faq-title">Questions about your clean?</h3><p>Here’s what to expect from each option. If you’re still unsure, just ask us.</p></div><div class="cleaning-faq-list">
    <details><summary>What’s the difference between the three cleans?</summary><div><p><strong>Standard wand clean:</strong> the lower-cost option. An in-tank detergent solution is sprayed and extracted with a wand. Please vacuum the carpets before we arrive.</p><p><strong>Low-moisture clean:</strong> a machine clean designed for quicker drying and often suitable for low-profile carpets or carpet tiles. We’ll check suitability first.</p><p><strong>Professional deep clean:</strong> our most thorough option, combining pre-spray, machine agitation to loosen dirt and hot-water extraction. The right method depends on the carpet.</p></div></details>
    <details><summary>What is the “Internet Special” standard wand clean?</summary><div><p>It’s the straightforward wand clean often advertised online. Detergent is added to the machine’s tank; the wand sprays the solution into the carpet and extracts it straight away. The detergent is designed to remain in the carpet after cleaning.</p><p>Please vacuum the carpets before we arrive. We’ll check the carpet and confirm the method before starting.</p></div></details>
    <details><summary>When might I choose the low-moisture clean?</summary><div><p>Consider it if you want a quicker drying time or have low-profile carpet or carpet tiles. It uses a machine and a low-moisture method; drying time still varies with the carpet, room conditions and ventilation. We’ll check the fibres and condition before recommending it.</p></div></details>
    <details><summary>What happens during a professional deep clean?</summary><div><p>We assess the carpet and use a suitable pre-spray, then agitate with a CRB machine to help loosen dirt before hot-water extraction. The equipment can heat water up to 220°F where suitable. The actual temperature and method are chosen for the carpet; not every fibre or condition is suitable for the same treatment.</p></div></details>
    <details><summary>Which clean is right for my carpet?</summary><div><p>That depends on its fibre, pile, condition and how much soiling it has, as well as your budget and drying-time needs. The estimate calculator lets you compare prices. If you’re unsure, send us a description or photos and we’ll help you choose.</p></div></details>
    <details><summary>How long will my carpets take to dry?</summary><div><p>There isn’t one drying time for every carpet. Fibre, pile, ventilation, temperature and the method used all make a difference. Low-moisture cleaning is designed for quicker drying; we can advise you on what to expect for your carpets.</p></div></details>
    <details><summary>Will every stain come out?</summary><div><p>We’ll assess any stains and choose an appropriate treatment, but we can’t promise that every mark will disappear. Some stains or changes to the carpet’s colour may be permanent. Please tell us about anything you’re concerned about before the clean.</p></div></details>
    <details><summary>How do I measure rooms and stairs?</summary><div><p>Measure each room’s length and width in metres and multiply them to get square metres. You can add rooms one by one in the calculator. No tape measure? The calculator can use your walking steps for a rough guide; actual step lengths vary. Count carpeted stairs individually, and add hallways and landings as areas.</p></div></details>
    <details><summary>Is the calculator price a final quote?</summary><div><p>It’s an estimate based on the areas, stairs and cleaning method you enter. An £80 minimum booking charge applies. Measurements, fibre, condition and treatment required can affect the final quote, which we’ll confirm with you before booking.</p></div></details>
    <details><summary>What do I need to do before you arrive?</summary><div><p>For the standard wand clean, please vacuum the carpets first. Let us know about stains, delicate fibres or any access questions. If you’re unsure how to prepare for another type of clean, ask us when you enquire.</p></div></details>
    </div><div class="cleaning-faq-contact"><div><strong>Still have a question?</strong><p>Tell us what you’d like to know and we’ll be happy to help.</p></div><a href="https://wa.me/447802563213?text=Hello%2C%20I%20have%20a%20question%20about%20carpet%20cleaning.%20" target="_blank" rel="noopener noreferrer">Ask us on WhatsApp ↗</a></div>`;
  reviewsSection.after(faqSection);
})();
