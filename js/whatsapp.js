/* =====================================================
   مطعم الشيف حسن — WhatsApp Order Formatting
   ===================================================== */

window.ChefHassan = window.ChefHassan || {};

ChefHassan.WhatsApp = (function() {
  const WA_NUMBER = '201016424710';

  function generateOrderNumber() {
    const orders = JSON.parse(localStorage.getItem('ch_orders') || '[]');
    const num = orders.length + 1;
    return 'CH-2026-' + String(num).padStart(5, '0');
  }

  function formatOrderMessage(orderData) {
    const { orderNum, customer, address, deliveryMethod, items, deliveryFee, total, location, notes } = orderData;
    const t = ChefHassan.Lang.t.bind(ChefHassan.Lang);
    const currency = ChefHassan.settings.currency;
    const lang = ChefHassan.Lang.getLang();

    const itemLines = items.map(item => {
      const name = item.name[lang] || item.name.ar;
      let line = `• ${name} × ${item.qty} = ${item.price * item.qty} ${currency}`;
      if (item.note) line += `\n  📝 ${item.note}`;
      return line;
    }).join('\n');

    const deliveryLabel = deliveryMethod === 'delivery'
      ? (lang === 'ar' ? 'توصيل' : lang === 'fr' ? 'Livraison' : 'Delivery')
      : (lang === 'ar' ? 'استلام من المطعم' : lang === 'fr' ? 'Retrait' : 'Pickup');

    const finalTotal = total + (deliveryMethod === 'delivery' ? deliveryFee : 0);

    let msg = `🍽️ *مطعم الشيف حسن*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `📋 *رقم الطلب:* ${orderNum}\n`;
    msg += `👤 *اسم العميل:* ${customer.name}\n`;
    msg += `📞 *رقم الهاتف:* ${customer.phone}\n`;
    if (address) msg += `📍 *العنوان:* ${address}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `🛒 *الطلبات:*\n${itemLines}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `💰 *الإجمالي:* ${total} ${currency}\n`;
    if (deliveryMethod === 'delivery') {
      msg += `🚗 *رسوم التوصيل:* ${deliveryFee === 0 ? 'مجاني' : deliveryFee + ' ' + currency}\n`;
    }
    msg += `✅ *الإجمالي النهائي:* ${finalTotal} ${currency}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `🚚 *طريقة الاستلام:* ${deliveryLabel}\n`;
    if (location && location.url) msg += `📌 *لوكيشن العميل:* ${location.url}\n`;
    else if (location && location.text) msg += `📌 *موقع العميل:* ${location.text}\n`;
    if (notes) msg += `📝 *ملاحظات:* ${notes}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `⏰ ${new Date().toLocaleString('ar-EG')}\n`;
    msg += `\n_شكراً لطلبك من مطعم الشيف حسن_ 🙏`;

    return msg;
  }

  function sendOrder(orderData) {
    const msg = formatOrderMessage(orderData);
    const encoded = encodeURIComponent(msg);
    const url = `https://wa.me/${WA_NUMBER}?text=${encoded}`;
    window.open(url, '_blank');
  }

  function sendReviewToWhatsApp(name, comment, rating) {
    const stars = '⭐'.repeat(rating);
    let msg = `🍽️ *مطعم الشيف حسن*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `💬 *تعليق جديد*\n`;
    msg += `👤 *اسم العميل:* ${name}\n`;
    msg += `${stars} *التقييم:* ${rating}/5\n`;
    msg += `📝 *التعليق:* ${comment}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `⏰ ${new Date().toLocaleString('ar-EG')}`;
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${WA_NUMBER}?text=${encoded}`, '_blank');
  }

  function saveOrderToHistory(orderData) {
    try {
      const orders = JSON.parse(localStorage.getItem('ch_orders') || '[]');
      orders.unshift({ ...orderData, timestamp: new Date().toISOString(), status: 'جديد' });
      if (orders.length > 20) orders.pop(); // keep last 20
      localStorage.setItem('ch_orders', JSON.stringify(orders));
    } catch(e) {}
  }

  function getOrderHistory() {
    try { return JSON.parse(localStorage.getItem('ch_orders') || '[]'); } catch(e) { return []; }
  }

  return { generateOrderNumber, sendOrder, sendReviewToWhatsApp, saveOrderToHistory, getOrderHistory };
})();
