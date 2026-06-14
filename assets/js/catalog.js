/* =========================================================================
   GreenHarvestFresh — produce catalog
   ========================================================================= */
(function (w) {
  const FRUITS = [
    ['apples','Apples','Crisp, hand-picked orchard apples with a clean snap.','PLU 4131','Mar–Aug','1·2·5·20kg'],
    ['oranges','Oranges','Sun-ripened citrus, sweet and high in juice content.','PLU 3107','May–Sep','2·5·10·20kg'],
    ['mangoes','Mangoes','Tree-ripened, fragrant and fibre-free at the centre.','PLU 4959','Nov–Feb','1·2·5kg'],
    ['bananas','Bananas','Cavendish bananas, cold-chain ripened to spec.','PLU 4011','Year-round','5·13·18kg'],
    ['grapes','Grapes','Seedless table grapes in tight, even bunches.','PLU 4022','Dec–Apr','500g·2·5kg'],
    ['avocados','Avocados','Hass avocados graded by oil content and firmness.','PLU 4225','Feb–Sep','1·2·4kg'],
    ['lemons','Lemons','Thin-skinned, high-acid lemons for trade and retail.','PLU 4033','Apr–Aug','2·5·10kg'],
    ['watermelons','Watermelons','Deep-red, low-seed melons; field-tested for sugar.','PLU 4032','Oct–Mar','Each·Bulk'],
  ];
  const VEG = [
    ['potatoes','Potatoes','Washed and field-graded; great for storage and trade.','PLU 4072','Year-round','2·5·10·50kg'],
    ['tomatoes','Tomatoes','Vine-ripened, firm and uniform for shelf life.','PLU 4664','Year-round','1·5·10kg'],
    ['carrots','Carrots','Sweet, topped carrots, washed and size-sorted.','PLU 4562','Year-round','1·5·10·25kg'],
    ['cabbage','Cabbage','Dense, heavy heads with tight outer leaves.','PLU 4069','Apr–Oct','Each·10·20kg'],
    ['spinach','Spinach','Dark, tender leaf; cut and bunched same day.','PLU 4090','Mar–Sep','Bunch·Box'],
    ['onions','Onions','Cured brown onions with strong skins for transit.','PLU 4082','Year-round','2·10·25·50kg'],
    ['lettuce','Lettuce','Crisphead and leaf varieties, hydro-cooled.','PLU 4640','Year-round','Each·Box'],
    ['peppers','Peppers','Sweet bell peppers in mixed and single colours.','PLU 4688','Sep–May','1·2·5kg'],
  ];

  /* Real produce photos — Wikimedia Commons (freely licensed), served via the
     stable Special:FilePath endpoint and scaled to width. If a photo fails to
     load (offline, URL change), we fall back to the built-in SVG illustration,
     so a thumbnail is never broken. */
  const PHOTOS = {
    apples:'Red Apple.jpg',
    oranges:'Orange-Fruit-Pieces.jpg',
    mangoes:'Mango and cross sections.jpg',
    bananas:'Banana and cross section.jpg',
    grapes:'Bunch of grapes (charas).jpg',
    avocados:'Avocado Hass - single and halved.jpg',
    lemons:'Lemon.jpg',
    watermelons:'Watermelon - 002.JPG',
    potatoes:'Patates.jpg',
    tomatoes:'Tomato-on-cuttingboard.jpg',
    carrots:'Carrots.JPG',
    cabbage:'Red cabbage.jpg',
    spinach:'Spinach leaves.jpg',
    onions:'Onion.jpg',
    lettuce:'Iceberg lettuce in SB.jpg',
    peppers:'Red capsicum and cross section.jpg',
  };
  const photoURL = (slug, width = 600) =>
    PHOTOS[slug]
      ? 'https://commons.wikimedia.org/wiki/Special:FilePath/' +
        encodeURIComponent(PHOTOS[slug]) + '?width=' + width
      : null;

  // Global fallback: swap a failed <img> for the matching SVG illustration.
  w.GHF_IMG_FALLBACK = function (img, slug) {
    const svg = w.GHF_ART.produce(slug);
    img.insertAdjacentHTML('afterend', svg);
    img.remove();
  };

  // Returns an <img> tag (with SVG fallback) or the SVG itself if no photo mapped.
  function photoTag(slug, alt, width) {
    const url = photoURL(slug, width);
    if (!url) return w.GHF_ART.produce(slug);
    return `<img src="${url}" alt="${alt || slug}" loading="lazy" ` +
      `referrerpolicy="no-referrer" onerror="GHF_IMG_FALLBACK(this,'${slug}')">`;
  }

  function card([slug, name, desc, plu, season, sizes], cat) {
    return `<article class="product reveal" data-cat="${cat}" data-name="${name.toLowerCase()}">
      <div class="thumb" data-art="${slug}"><span class="tag">${plu}</span></div>
      <div class="body">
        <h3>${name}</h3>
        <p class="desc">${desc}</p>
        <div class="meta">
          <span class="chip">${sizes}</span>
          <span class="chip chip--season">${season}</span>
        </div>
      </div>
    </article>`;
  }

  function fillArt(scope = document) {
    scope.querySelectorAll('.thumb[data-art]').forEach(t => {
      const slug = t.dataset.art;
      t.insertAdjacentHTML('afterbegin', photoTag(slug, slug));
    });
  }

  w.GHF_CATALOG = { FRUITS, VEG, card, fillArt, photoTag, photoURL, PHOTOS };
})(window);
