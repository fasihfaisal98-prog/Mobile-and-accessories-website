// Central place to configure the store's WhatsApp ordering number.
// Format: country code + number, no + sign, no spaces (e.g. Pakistan 92 3xx xxxxxxx)
export const WHATSAPP_NUMBER = "923353428993";

const formatPKR = (amount) => `Rs. ${Number(amount).toLocaleString("en-PK")}`;

export const buildWhatsAppUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const genericInquiryMessage = () =>
  "Hello Jugnu Web! I want to know more about your products.";

export const singleProductMessage = (product) =>
  `Hello Jugnu Web!\n\nI want to order this product:\n\nProduct: ${product.name}\nPrice: ${formatPKR(
    product.price
  )}\n\nPlease provide more details.`;

export const cartOrderMessage = (cartItems, total) => {
  const lines = cartItems
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.name}\nQuantity: ${item.quantity}\nPrice: ${formatPKR(item.price * item.quantity)}`
    )
    .join("\n\n");

  return `Hello Jugnu Web!\n\nI want to place an order.\n\nProducts:\n\n${lines}\n\nTotal: ${formatPKR(
    total
  )}\n\nPlease confirm my order.`;
};

export { formatPKR };
