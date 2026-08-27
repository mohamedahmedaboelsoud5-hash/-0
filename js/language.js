/* =====================================================
   مطعم الشيف حسن — Language / i18n System
   Supports: Arabic (RTL), English (LTR), French (LTR)
   ===================================================== */

window.ChefHassan = window.ChefHassan || {};

ChefHassan.Lang = (function() {
  const translations = {
    ar: {
      // Nav
      nav_home: 'الرئيسية', nav_menu: 'قائمة الطعام', nav_order: 'اطلب الآن',
      nav_reviews: 'التعليقات', nav_favorites: 'المفضلة', nav_location: 'الموقع', nav_contact: 'تواصل معنا',
      // Hero
      hero_slogan: 'عندما تريد الأفضل', hero_subtitle: 'أشهى المأكولات المصرية الأصيلة — مشويات، فطير، حواوشي وأكثر',
      hero_map: 'رابط وموقع مطعم الشيف حسن', hero_whatsapp: 'تواصل معنا عبر واتساب', hero_call: 'اتصل بنا الآن',
      // Status
      open_now: '🟢 مفتوح الآن', closed_now: '🔴 مغلق الآن', opens_at: 'يفتح المطعم الساعة',
      // Menu
      menu_title: 'قائمة الطعام', search_placeholder: 'ابحث عن وجبتك المفضلة...',
      all_categories: 'الكل', no_results: 'لم نجد هذه الوجبة', add_to_order: 'أضف للطلب',
      add_note: 'ملاحظة', badge_new: 'جديد', badge_featured: 'مميز', badge_popular: 'الأكثر طلبًا', badge_spicy: '🌶 حار',
      unavailable: 'غير متاح حالياً',
      // Cart
      cart_title: 'طلبك', cart_empty: 'لا توجد عناصر في طلبك بعد', cart_total: 'الإجمالي',
      cart_checkout: 'إتمام الطلب', item_note_placeholder: 'مثال: بدون بصل، حار جداً...',
      delivery_fee: 'رسوم التوصيل', final_total: 'الإجمالي النهائي', free: 'مجاني',
      // Checkout
      checkout_title: 'تفاصيل الطلب', full_name: 'الاسم الكامل', phone_number: 'رقم الهاتف',
      address: 'العنوان', delivery_method: 'طريقة الاستلام',
      delivery_home: 'توصيل الطلب إلى المكان المحدد', pickup: 'سوف آتي لاستلام الطلب من المطعم',
      location: 'موقعك', detect_location: 'حدد موقعي الحالي', location_detected: 'تم تحديد موقعك',
      location_failed: 'تعذر تحديد موقعك. أدخل عنوانك يدوياً.',
      order_notes: 'ملاحظات إضافية', confirm_order: 'تأكيد وإرسال عبر واتساب',
      order_success: 'تم تجهيز طلبك بنجاح!', order_redirect: 'سيتم تحويلك الآن إلى واتساب لإرسال الطلب.',
      field_required: 'هذا الحقل مطلوب', invalid_phone: 'رقم الهاتف غير صحيح',
      cart_empty_checkout: 'طلبك فارغ! أضف وجبات أولاً.',
      // Reviews
      reviews_title: 'آراء عملائنا', ratings_title: 'التقييمات',
      write_review: 'اكتب تعليقاً', your_name: 'اسمك', your_review: 'تعليقك',
      your_rating: 'تقييمك', submit_review: 'إرسال التعليق',
      review_pending: 'شكراً! تعليقك قيد المراجعة وسيظهر قريباً.',
      no_reviews: 'لا توجد تعليقات حتى الآن. كن أول من يعلق!',
      no_ratings: 'لا توجد تقييمات حتى الآن', load_more: 'عرض المزيد',
      rating_dist: 'توزيع التقييمات', avg_rating: 'متوسط التقييم',
      // Favorites
      favorites_title: 'المفضلة ❤️', favorites_empty: 'لا توجد وجبات في المفضلة بعد. ابدأ بإضافة ما تحب!',
      add_favorite: 'تمت الإضافة للمفضلة ❤️', remove_favorite: 'تمت الإزالة من المفضلة',
      // Location Section
      location_title: 'موقعنا', location_address: 'البحيرة، أبو حمص، الشارع الكبير',
      open_maps: 'افتح الخريطة',
      // Contact
      contact_title: 'تواصل معنا', whatsapp_us: 'واتساب', call_us: 'اتصل بنا',
      // Footer
      footer_rights: '© 2026 مطعم الشيف حسن — جميع الحقوق محفوظة',
      // Toasts
      toast_added: 'تمت إضافة الوجبة إلى الطلب ✓',
      toast_removed: 'تم حذف الوجبة من الطلب',
      toast_qty_updated: 'تم تحديث الكمية',
      toast_fav_added: 'تم حفظ الوجبة في المفضلة ❤️',
      toast_fav_removed: 'تمت إزالة الوجبة من المفضلة',
      toast_review_sent: 'تم إرسال تعليقك بنجاح ✓',
      toast_copied: 'تم نسخ الرابط ✓',
      toast_shared: 'تمت المشاركة ✓',
      // Misc
      currency: 'ج.م', order_ref: 'رقم الطلب',
      repeat_order: 'إعادة الطلب', order_history: 'سجل الطلبات', no_history: 'لا توجد طلبات سابقة',
      share: 'مشاركة', close: 'إغلاق', confirm: 'تأكيد', cancel: 'إلغاء',
      loading: 'جاري التحميل...', error: 'حدث خطأ، حاول مرة أخرى',
      pwa_install: 'تثبيت التطبيق', pwa_install_msg: 'أضف مطعم الشيف حسن لشاشتك الرئيسية',
      offline_msg: 'أنت غير متصل بالإنترنت. بعض الميزات قد لا تعمل.',
      // Admin (loaded only on admin page)
      admin_title: 'لوحة إدارة مطعم الشيف حسن',
      admin_login: 'تسجيل الدخول', admin_password: 'كلمة المرور', admin_logout: 'تسجيل الخروج',
      admin_wrong_pass: 'كلمة المرور غير صحيحة', admin_menu: 'إدارة القائمة',
      admin_orders: 'الطلبات', admin_reviews: 'التعليقات', admin_settings: 'الإعدادات',
    },
    en: {
      nav_home: 'Home', nav_menu: 'Menu', nav_order: 'Order Now',
      nav_reviews: 'Reviews', nav_favorites: 'Favorites', nav_location: 'Location', nav_contact: 'Contact',
      hero_slogan: 'When You Want the Best', hero_subtitle: 'Authentic Egyptian cuisine — grills, fateer, hawawshi and more',
      hero_map: 'Chef Hassan Restaurant Location', hero_whatsapp: 'Contact Us on WhatsApp', hero_call: 'Call Us Now',
      open_now: '🟢 Open Now', closed_now: '🔴 Closed Now', opens_at: 'Opens at',
      menu_title: 'Our Menu', search_placeholder: 'Search for your favorite dish...',
      all_categories: 'All', no_results: 'No dishes found', add_to_order: 'Add to Order',
      add_note: 'Note', badge_new: 'New', badge_featured: 'Featured', badge_popular: 'Most Popular', badge_spicy: '🌶 Spicy',
      unavailable: 'Currently Unavailable',
      cart_title: 'Your Order', cart_empty: 'No items in your order yet', cart_total: 'Total',
      cart_checkout: 'Checkout', item_note_placeholder: 'e.g. No onions, extra spicy...',
      delivery_fee: 'Delivery Fee', final_total: 'Final Total', free: 'Free',
      checkout_title: 'Order Details', full_name: 'Full Name', phone_number: 'Phone Number',
      address: 'Address', delivery_method: 'Delivery Method',
      delivery_home: 'Deliver to my location', pickup: 'I\'ll pick up from the restaurant',
      location: 'Your Location', detect_location: 'Detect My Location', location_detected: 'Location detected',
      location_failed: 'Could not detect location. Enter your address manually.',
      order_notes: 'Additional Notes', confirm_order: 'Confirm & Send via WhatsApp',
      order_success: 'Your order is ready!', order_redirect: 'You will now be redirected to WhatsApp to send your order.',
      field_required: 'This field is required', invalid_phone: 'Invalid phone number',
      cart_empty_checkout: 'Your cart is empty! Add items first.',
      reviews_title: 'Customer Reviews', ratings_title: 'Ratings',
      write_review: 'Write a Review', your_name: 'Your Name', your_review: 'Your Review',
      your_rating: 'Your Rating', submit_review: 'Submit Review',
      review_pending: 'Thank you! Your review is pending approval.',
      no_reviews: 'No reviews yet. Be the first to review!',
      no_ratings: 'No ratings yet', load_more: 'Load More',
      rating_dist: 'Rating Distribution', avg_rating: 'Average Rating',
      favorites_title: 'Favorites ❤️', favorites_empty: 'No favorites yet. Start adding dishes you love!',
      add_favorite: 'Added to favorites ❤️', remove_favorite: 'Removed from favorites',
      location_title: 'Our Location', location_address: 'Al Buhaira, Abu Hums, Main Street',
      open_maps: 'Open Map',
      contact_title: 'Contact Us', whatsapp_us: 'WhatsApp', call_us: 'Call Us',
      footer_rights: '© 2026 Chef Hassan Restaurant — All Rights Reserved',
      toast_added: 'Item added to order ✓', toast_removed: 'Item removed from order',
      toast_qty_updated: 'Quantity updated', toast_fav_added: 'Added to favorites ❤️',
      toast_fav_removed: 'Removed from favorites', toast_review_sent: 'Review submitted ✓',
      toast_copied: 'Link copied ✓', toast_shared: 'Shared ✓',
      currency: 'EGP', order_ref: 'Order #',
      repeat_order: 'Reorder', order_history: 'Order History', no_history: 'No past orders',
      share: 'Share', close: 'Close', confirm: 'Confirm', cancel: 'Cancel',
      loading: 'Loading...', error: 'An error occurred, please try again',
      pwa_install: 'Install App', pwa_install_msg: 'Add Chef Hassan to your home screen',
      offline_msg: 'You are offline. Some features may not work.',
      admin_title: 'Chef Hassan Admin Dashboard',
      admin_login: 'Login', admin_password: 'Password', admin_logout: 'Logout',
      admin_wrong_pass: 'Incorrect password', admin_menu: 'Menu Management',
      admin_orders: 'Orders', admin_reviews: 'Reviews', admin_settings: 'Settings',
    },
    fr: {
      nav_home: 'Accueil', nav_menu: 'Menu', nav_order: 'Commander',
      nav_reviews: 'Avis', nav_favorites: 'Favoris', nav_location: 'Localisation', nav_contact: 'Contact',
      hero_slogan: 'Quand Vous Voulez le Meilleur', hero_subtitle: 'Cuisine égyptienne authentique — grillades, fateer, hawawshi et plus',
      hero_map: 'Localisation du Restaurant Chef Hassan', hero_whatsapp: 'Nous Contacter sur WhatsApp', hero_call: 'Appelez-Nous',
      open_now: '🟢 Ouvert Maintenant', closed_now: '🔴 Fermé', opens_at: 'Ouvre à',
      menu_title: 'Notre Menu', search_placeholder: 'Rechercher votre plat favori...',
      all_categories: 'Tout', no_results: 'Aucun plat trouvé', add_to_order: 'Ajouter',
      add_note: 'Note', badge_new: 'Nouveau', badge_featured: 'Vedette', badge_popular: 'Le Plus Populaire', badge_spicy: '🌶 Épicé',
      unavailable: 'Actuellement Indisponible',
      cart_title: 'Votre Commande', cart_empty: 'Aucun article dans votre commande', cart_total: 'Total',
      cart_checkout: 'Commander', item_note_placeholder: 'Ex: Sans oignons, très épicé...',
      delivery_fee: 'Frais de Livraison', final_total: 'Total Final', free: 'Gratuit',
      checkout_title: 'Détails de la Commande', full_name: 'Nom Complet', phone_number: 'Numéro de Téléphone',
      address: 'Adresse', delivery_method: 'Mode de Livraison',
      delivery_home: 'Livraison à mon adresse', pickup: 'Je viendrai chercher au restaurant',
      location: 'Votre Position', detect_location: 'Détecter Ma Position', location_detected: 'Position détectée',
      location_failed: 'Impossible de détecter. Entrez votre adresse manuellement.',
      order_notes: 'Notes Supplémentaires', confirm_order: 'Confirmer & Envoyer via WhatsApp',
      order_success: 'Votre commande est prête!', order_redirect: 'Vous allez être redirigé vers WhatsApp.',
      field_required: 'Ce champ est requis', invalid_phone: 'Numéro de téléphone invalide',
      cart_empty_checkout: 'Votre panier est vide! Ajoutez des articles d\'abord.',
      reviews_title: 'Avis Clients', ratings_title: 'Évaluations',
      write_review: 'Écrire un Avis', your_name: 'Votre Nom', your_review: 'Votre Avis',
      your_rating: 'Votre Note', submit_review: 'Soumettre l\'Avis',
      review_pending: 'Merci! Votre avis est en attente d\'approbation.',
      no_reviews: 'Aucun avis. Soyez le premier!',
      no_ratings: 'Aucune évaluation', load_more: 'Charger Plus',
      rating_dist: 'Distribution des Notes', avg_rating: 'Note Moyenne',
      favorites_title: 'Favoris ❤️', favorites_empty: 'Aucun favori. Commencez à ajouter vos plats!',
      add_favorite: 'Ajouté aux favoris ❤️', remove_favorite: 'Retiré des favoris',
      location_title: 'Notre Localisation', location_address: 'Al Buhaira, Abu Hums, Rue Principale',
      open_maps: 'Ouvrir la Carte',
      contact_title: 'Contactez-Nous', whatsapp_us: 'WhatsApp', call_us: 'Appeler',
      footer_rights: '© 2026 Restaurant Chef Hassan — Tous droits réservés',
      toast_added: 'Article ajouté ✓', toast_removed: 'Article supprimé',
      toast_qty_updated: 'Quantité mise à jour', toast_fav_added: 'Ajouté aux favoris ❤️',
      toast_fav_removed: 'Retiré des favoris', toast_review_sent: 'Avis soumis ✓',
      toast_copied: 'Lien copié ✓', toast_shared: 'Partagé ✓',
      currency: 'EGP', order_ref: 'Commande N°',
      repeat_order: 'Recommander', order_history: 'Historique', no_history: 'Aucune commande passée',
      share: 'Partager', close: 'Fermer', confirm: 'Confirmer', cancel: 'Annuler',
      loading: 'Chargement...', error: 'Une erreur est survenue',
      pwa_install: 'Installer l\'App', pwa_install_msg: 'Ajouter Chef Hassan à votre écran d\'accueil',
      offline_msg: 'Vous êtes hors ligne. Certaines fonctionnalités peuvent ne pas fonctionner.',
      admin_title: 'Tableau de Bord Admin Chef Hassan',
      admin_login: 'Connexion', admin_password: 'Mot de Passe', admin_logout: 'Déconnexion',
      admin_wrong_pass: 'Mot de passe incorrect', admin_menu: 'Gestion du Menu',
      admin_orders: 'Commandes', admin_reviews: 'Avis', admin_settings: 'Paramètres',
    }
  };

  let currentLang = localStorage.getItem('ch_lang') || 'ar';

  function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || translations['ar'][key] || key;
  }

  function setLang(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('ch_lang', lang);
    applyDir();
    applyTranslations();
    document.dispatchEvent(new CustomEvent('langChanged', { detail: { lang } }));
  }

  function getLang() { return currentLang; }

  function applyDir() {
    const isRTL = currentLang === 'ar';
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.classList.toggle('rtl', isRTL);
    document.documentElement.classList.toggle('ltr', !isRTL);
  }

  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const attr = el.getAttribute('data-i18n-attr');
      if (attr) { el.setAttribute(attr, t(key)); }
      else { el.textContent = t(key); }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
  }

  function init() {
    applyDir();
    applyTranslations();
    // Lang switcher buttons
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        setLang(btn.getAttribute('data-lang'));
        document.querySelectorAll('[data-lang]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
      if (btn.getAttribute('data-lang') === currentLang) btn.classList.add('active');
    });
  }

  // Expose getItem for current language on multilingual objects
  function item(obj) {
    return obj[currentLang] || obj['ar'] || '';
  }

  return { t, setLang, getLang, init, applyTranslations, item };
})();
