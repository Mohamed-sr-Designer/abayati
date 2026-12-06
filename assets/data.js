/* Abayati — store content. Prices and copy come from the live store (abayatiworld.com). */
window.AB = (function () {
  var CDN = 'https://files.easy-orders.net/';
  var img = function (id, ext) { return CDN + id + '.' + (ext || 'png'); };

  var IMG = {
    logo: img('1795178084588124260'),
    hero: img('1795266757405221528'),        // Layan, full length, living room
    noirLife: img('1795181207109956255'),    // Noir, full length, curtains
    layanStudio: img('1795266777521633818'), // Layan, studio white
    embroidery: img('1796419269848950505'),  // sleeve embroidery close-up
    sleeve: img('1795184545326495464'),      // satin cuff close-up
    ugc1: img('1795201495980546855', 'jpeg'),
    ugc2: img('1795201525453132277', 'jpeg'),
    banner: img('1796293711993413905'),
    /* Section imagery generated with Google Flow (mood only, not product shots) */
    secHero: 'images/hero.jpg', secHeroM: 'images/hero-m.jpg', secNile: 'images/nile.jpg', secCraft: 'images/craft.jpg?v=4', secAtelier: 'images/atelier.jpg?v=4'
  };

  var products = [
    {
      id: 'layan', slug: 'layan-embroidered-abaya',
      name: { ar: 'عباية ليان المطرّزة', en: 'Layan Embroidered Abaya' },
      tag: { ar: 'تطريز على الأكمام والطرحة', en: 'Embroidered sleeves & tarha' },
      price: 2300, compare: 2700,
      ratings: [4, 5, 5, 4, 4, 5],
      reviews: [{ n: 'سلمى عبدالله', r: 5 }, { n: 'ابتسام', r: 4 }, { n: 'رندا علي', r: 4 }],
      images: [IMG.hero, IMG.layanStudio, IMG.embroidery],
      sizes: ['M', 'L', 'XL'],
      short: {
        ar: 'عباية كريب سعودي فاخر بتطريز أنيق على الأكمام والطرحة. تصميم محتشم وراقٍ يناسب مناسباتك.',
        en: 'Luxury Saudi crepe abaya with refined embroidery on the sleeves and tarha. Modest, elegant, made for your occasions.'
      },
      story: {
        ar: 'اكتشفي الأناقة الكلاسيكية مع عباية ليان، بتصميم راقٍ ومقفول من الأمام يمنحك إطلالة محتشمة تجمع بين البساطة والفخامة. وزنها الإجمالي 1 كجم يمنحها قوامًا مميزًا وانسيابية أنيقة أثناء الحركة.',
        en: 'Classic elegance in a refined, front-closed cut that pairs simplicity with luxury. Its 1 kg weight gives the abaya real body and a graceful drape as you move.'
      }
    },
    {
      id: 'noir', slug: 'noir-essential-abaya',
      name: { ar: 'عباية نوار الأساسية', en: 'Noir Essential Abaya' },
      tag: { ar: 'أكمام ساتان بقصّة واسعة', en: 'Wide satin-cuff sleeves' },
      price: 1800, compare: 2200,
      ratings: [4, 4, 5, 4],
      reviews: [{ n: 'ندى ناصر', r: 4, c: 'خامتها تحفة بس ياريت تعملوا موديلات تانية' }, { n: 'صباح زغلول', r: 4, c: 'شكرًا على سرعة التوصيل، العباية جميلة' }, { n: 'منى ع.', r: 5, c: 'تحفة يا جماعة' }],
      images: [IMG.noirLife, IMG.sleeve],
      sizes: ['M', 'L', 'XL'],
      short: {
        ar: 'العباية السوداء التي تحتاجينها كل يوم: كريب سعودي فاخر، قصّة مقفولة من الأمام، وأكمام بلمسة ساتان.',
        en: 'The black abaya you reach for every day: luxury Saudi crepe, a front-closed cut and sleeves finished in satin.'
      },
      story: {
        ar: 'تصميم عملي وأنيق يناسب إطلالاتك اليومية ومناسباتك، ويمنحك حرية التنسيق مع مختلف الإكسسوارات. كريب سعودي معروف بجودته وملمسه المميز، بوزن 1 كجم.',
        en: 'Practical and polished for every day and every occasion, and easy to style with any accessory. Saudi crepe known for its quality and hand, at 1 kg.'
      }
    }
  ];

  var specs = [
    { k: { ar: 'الخامة', en: 'Fabric' }, v: { ar: 'كريب سعودي فاخر', en: 'Luxury Saudi crepe' } },
    { k: { ar: 'الوزن', en: 'Weight' }, v: { ar: '1 كجم', en: '1 kg' } },
    { k: { ar: 'التصميم', en: 'Cut' }, v: { ar: 'مقفول من الأمام (الصدر)', en: 'Front-closed (chest)' } },
    { k: { ar: 'الستايل', en: 'Style' }, v: { ar: 'كلاسيكي أنيق ومحتشم', en: 'Classic, elegant, modest' } }
  ];

  var reviews = [
    { q: { ar: 'العباية أجمل من الصور بجد، الخامة ممتازة وناعمة والتقفيل شيك جدًا. أكيد مش آخر تعامل.', en: 'Honestly prettier than the photos. The fabric is soft and excellent and the finishing is so neat. Definitely ordering again.' }, n: { ar: 'سارة — القاهرة', en: 'Sara — Cairo' }, img: 'ugc2' },
    { q: { ar: 'كنت قلقة من الطلب أونلاين، لكن العباية وصلت زي ما توقعت بالظبط، والمقاس مظبوط والخامة تحفة.', en: 'I was nervous ordering online, but it arrived exactly as I expected. The size was right and the fabric is gorgeous.' }, n: { ar: 'منة — الجيزة', en: 'Menna — Giza' }, img: 'ugc1' }
  ];

  var governorates = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القليوبية', 'الشرقية', 'الدقهلية', 'الغربية', 'المنوفية', 'البحيرة', 'كفر الشيخ', 'دمياط', 'بورسعيد', 'الإسماعيلية', 'السويس', 'الفيوم', 'بني سويف', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'البحر الأحمر', 'مطروح', 'الوادي الجديد', 'شمال سيناء', 'جنوب سيناء'];

  /* White Friday offer end — set the real date here. The countdown hides itself once it passes. */
  var saleEnds = new Date('2026-12-12T23:59:59+02:00').getTime();

  var t = {
    ar: {
      announce: ['الجمعة البيضاء في عبايتي — خصم حتى 18%', 'شحن مجاني لجميع محافظات مصر', 'كريب سعودي فاخر · وزن 1 كجم'],
      nav_home: 'الرئيسية', nav_shop: 'العبايات', nav_craft: 'الخامة', nav_reviews: 'آراء العميلات', nav_about: 'عن عبايتي',
      search: 'بحث', saved: 'المفضلة', bag: 'الحقيبة', lang: 'EN', menu: 'القائمة', close: 'إغلاق',
      hero_kicker: 'مجموعة الجمعة البيضاء', hero_t1: 'فخامة', hero_t2: 'تُرى في التفاصيل', hero_p: 'عبايات من الكريب السعودي الفاخر، بقصّات محتشمة وتطريز هادئ. صُمّمت لتليق بكِ في كل يوم وكل مناسبة.',
      hero_cta: 'تسوّقي العبايات', hero_cta2: 'اكتشفي الخامة', scroll: 'اكتشفي',
      trust1: 'شحن مجاني', trust1b: 'لجميع محافظات مصر', trust2: 'كريب سعودي', trust2b: 'خامة فاخرة بوزن 1 كجم', trust3: 'الدفع عند الاستلام', trust3b: 'ادفعي لما تستلمي', trust4: 'تقييمات حقيقية', trust4b: 'من عميلاتنا في مصر',
      sale_k: 'الجمعة البيضاء', sale_t: 'الخصم ينتهي خلال', d: 'يوم', h: 'ساعة', m: 'دقيقة', s: 'ثانية',
      new_k: 'وصل حديثًا', new_t: 'العبايات', view_all: 'عرض الكل',
      craft_k: 'الخامة والتفاصيل', craft_t: 'تطريز هادئ، وخامة تتكلم عن نفسها', craft_p: 'نختار الكريب السعودي لملمسه المميز وانسيابيته. وزن 1 كجم يمنح العباية قوامًا ثابتًا لا يلتصق ولا يفقد شكله، والتطريز على الأكمام والطرحة يضيف لمسة لا تحتاج إلى مبالغة.',
      bleed_k: 'من القاهرة', bleed_t: 'صُمّمت لإيقاع يومك', bleed_p: 'من مشوار الصبح لعزومة المساء، عباية واحدة بقصّة هادئة وخامة تتحرك معكِ بخفة.',
      ugc_k: 'عبايتي عليكِ', ugc_t: 'من عميلاتنا', reviews_t: 'ماذا تقول عميلاتنا',
      club_t: 'كوني أول من يعرف', club_p: 'تصميمات جديدة وعروض خاصة تصلك قبل الجميع.', club_ph: 'رقم الموبايل أو البريد الإلكتروني', club_btn: 'اشتركي', club_ok: 'تم الاشتراك. شكرًا لكِ!',
      foot_tag: 'لأن أناقتك تستحق التميز.', foot_shop: 'تسوّقي', foot_help: 'مساعدة', foot_ship: 'الشحن والتوصيل', foot_returns: 'الاستبدال والاسترجاع', foot_size: 'دليل المقاسات', foot_contact: 'تواصلي معنا', rights: 'جميع الحقوق محفوظة',
      shop_t: 'عبايات سوداء', shop_p: 'كريب سعودي فاخر بقصّات محتشمة. اختاري تصميمك.', items: 'تصميم', sort: 'ترتيب', sort_new: 'الأحدث', sort_low: 'السعر: من الأقل', sort_high: 'السعر: من الأعلى', size_f: 'المقاس', all: 'الكل',
      egp: 'ج.م', off: 'خصم', add: 'أضيفي للحقيبة', added: 'أُضيفت للحقيبة', buy: 'اطلبي الآن', choose_size: 'اختاري المقاس', size_guide: 'دليل المقاسات', qty: 'الكمية', reviews_n: '{n} تقييمات موثّقة', reviews_h: 'تقييمات العميلات',
      acc_details: 'تفاصيل المنتج', acc_ship: 'الشحن والدفع', acc_care: 'العناية بالعباية', ship_txt: 'شحن مجاني لجميع محافظات مصر. الدفع نقدًا عند الاستلام.', care_txt: 'يُفضّل الغسيل على البارد أو التنظيف الجاف، والكي على حرارة منخفضة من الداخل للحفاظ على التطريز.',
      related: 'قد يعجبكِ أيضًا', save: 'أضيفي للمفضلة', unsave: 'إزالة من المفضلة',
      bag_t: 'حقيبتك', bag_empty: 'حقيبتك فارغة', bag_empty_p: 'ابدئي باختيار عبايتك المفضلة.', subtotal: 'المجموع', shipping: 'الشحن', free: 'مجاني', total: 'الإجمالي', checkout: 'إتمام الطلب', remove: 'إزالة', continue: 'متابعة التسوق', you_save: 'وفّرتِ',
      saved_t: 'المفضلة', saved_empty: 'لا توجد قطع في المفضلة بعد.',
      co_t: 'إتمام الطلب', co_contact: 'بيانات التواصل', co_name: 'الاسم بالكامل', co_phone: 'رقم الموبايل', co_phone2: 'رقم إضافي (اختياري)', co_address: 'العنوان', co_gov: 'المحافظة', co_area: 'المنطقة / المدينة', co_street: 'الشارع ورقم العمارة والشقة', co_notes: 'ملاحظات (اختياري)', co_pay: 'طريقة الدفع', co_cod: 'الدفع عند الاستلام', co_place: 'تأكيد الطلب', co_summary: 'ملخص الطلب', co_err: 'من فضلك أكملي الحقول المطلوبة.', co_phone_err: 'رقم الموبايل غير صحيح.',
      ty_t: 'شكرًا لكِ، تم استلام طلبك', ty_p: 'رقم الطلب {id}. سنتواصل معكِ قريبًا لتأكيد الطلب وموعد التوصيل.', ty_btn: 'العودة للرئيسية',
      search_ph: 'ابحثي عن عباية…', search_none: 'لا توجد نتائج.',
      about_k: 'عن عبايتي', about_t: 'لأن أناقتك تستحق التميز', about_p1: 'عبايتي علامة مصرية للعبايات النسائية، نؤمن أن الاحتشام والأناقة لا يتعارضان. نصمم قطعًا قليلة بعناية، ونختار لها الكريب السعودي الفاخر لأنه يعيش معكِ طويلًا.', about_p2: 'كل عباية تصلك بشحن مجاني لأي محافظة في مصر، وتدفعين عند الاستلام.',
      sg_t: 'دليل المقاسات', sg_note: 'المقاسات تقريبية. لو محتارة بين مقاسين، تواصلي معنا ونساعدك.', sg_size: 'المقاس', sg_height: 'الطول المناسب', sg_len: 'طول العباية',
      toast_saved: 'أُضيفت للمفضلة', toast_unsaved: 'أُزيلت من المفضلة', back: 'رجوع'
    },
    en: {
      announce: ['White Friday at Abayati — up to 18% off', 'Free shipping to every governorate in Egypt', 'Luxury Saudi crepe · 1 kg weight'],
      nav_home: 'Home', nav_shop: 'Abayas', nav_craft: 'Fabric', nav_reviews: 'Reviews', nav_about: 'About',
      search: 'Search', saved: 'Saved', bag: 'Bag', lang: 'ع', menu: 'Menu', close: 'Close',
      hero_kicker: 'The White Friday Edit', hero_t1: 'Luxury', hero_t2: 'you can see in the details', hero_p: 'Abayas in luxury Saudi crepe, with modest cuts and quiet embroidery. Made to suit you every day and every occasion.',
      hero_cta: 'Shop abayas', hero_cta2: 'Discover the fabric', scroll: 'Discover',
      trust1: 'Free shipping', trust1b: 'to every governorate', trust2: 'Saudi crepe', trust2b: 'luxury fabric, 1 kg', trust3: 'Cash on delivery', trust3b: 'pay when it arrives', trust4: 'Real reviews', trust4b: 'from customers across Egypt',
      sale_k: 'White Friday', sale_t: 'The offer ends in', d: 'days', h: 'hrs', m: 'min', s: 'sec',
      new_k: 'Just in', new_t: 'The abayas', view_all: 'View all',
      craft_k: 'Fabric & detail', craft_t: 'Quiet embroidery, a fabric that speaks for itself', craft_p: 'We choose Saudi crepe for its hand and its drape. At 1 kg the abaya keeps its shape without clinging, and embroidery on the sleeves and tarha adds a touch that never needs to shout.',
      bleed_k: 'From Cairo', bleed_t: 'Made for the rhythm of your day', bleed_p: 'From the morning errand to the evening gathering, one abaya with a quiet cut and a fabric that moves lightly with you.',
      ugc_k: 'Abayati on you', ugc_t: 'From our customers', reviews_t: 'What our customers say',
      club_t: 'Be the first to know', club_p: 'New designs and private offers, before anyone else.', club_ph: 'Mobile number or email', club_btn: 'Join', club_ok: 'You are in. Thank you!',
      foot_tag: 'Because your elegance deserves to stand out.', foot_shop: 'Shop', foot_help: 'Help', foot_ship: 'Shipping & delivery', foot_returns: 'Exchanges & returns', foot_size: 'Size guide', foot_contact: 'Contact us', rights: 'All rights reserved',
      shop_t: 'Black abayas', shop_p: 'Luxury Saudi crepe in modest cuts. Choose your design.', items: 'designs', sort: 'Sort', sort_new: 'Newest', sort_low: 'Price: low to high', sort_high: 'Price: high to low', size_f: 'Size', all: 'All',
      egp: 'EGP', off: 'off', add: 'Add to bag', added: 'Added to bag', buy: 'Order now', choose_size: 'Choose a size', size_guide: 'Size guide', qty: 'Quantity', reviews_n: '{n} verified reviews', reviews_h: 'Customer reviews',
      acc_details: 'Product details', acc_ship: 'Shipping & payment', acc_care: 'Care', ship_txt: 'Free shipping to every governorate in Egypt. Cash on delivery.', care_txt: 'Wash cold or dry clean. Iron on low heat, inside out, to protect the embroidery.',
      related: 'You may also like', save: 'Save', unsave: 'Remove from saved',
      bag_t: 'Your bag', bag_empty: 'Your bag is empty', bag_empty_p: 'Start by choosing your abaya.', subtotal: 'Subtotal', shipping: 'Shipping', free: 'Free', total: 'Total', checkout: 'Checkout', remove: 'Remove', continue: 'Continue shopping', you_save: 'You save',
      saved_t: 'Saved', saved_empty: 'Nothing saved yet.',
      co_t: 'Checkout', co_contact: 'Contact', co_name: 'Full name', co_phone: 'Mobile number', co_phone2: 'Second number (optional)', co_address: 'Address', co_gov: 'Governorate', co_area: 'Area / city', co_street: 'Street, building and flat', co_notes: 'Notes (optional)', co_pay: 'Payment', co_cod: 'Cash on delivery', co_place: 'Place order', co_summary: 'Order summary', co_err: 'Please complete the required fields.', co_phone_err: 'That mobile number looks wrong.',
      ty_t: 'Thank you, your order is in', ty_p: 'Order {id}. We will call you shortly to confirm the order and delivery time.', ty_btn: 'Back to home',
      search_ph: 'Search abayas…', search_none: 'No results.',
      about_k: 'About Abayati', about_t: 'Because your elegance deserves to stand out', about_p1: 'Abayati is an Egyptian abaya label. We believe modesty and elegance belong together. We design a few pieces with care, in luxury Saudi crepe, because it lasts.', about_p2: 'Every abaya ships free to any governorate in Egypt, and you pay on delivery.',
      sg_t: 'Size guide', sg_note: 'Sizes are approximate. Between two sizes? Message us and we will help.', sg_size: 'Size', sg_height: 'Best for height', sg_len: 'Abaya length',
      toast_saved: 'Saved', toast_unsaved: 'Removed from saved', back: 'Back'
    }
  };

  var sizeGuide = [
    { s: 'M', h: '155 – 162', l: '140' },
    { s: 'L', h: '162 – 168', l: '145' },
    { s: 'XL', h: '168 – 175', l: '150' }
  ];

  return { IMG: IMG, products: products, specs: specs, reviews: reviews, governorates: governorates, saleEnds: saleEnds, t: t, sizeGuide: sizeGuide };
})();
