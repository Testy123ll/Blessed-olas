/**
 * Calculate the recommended system size based on total wattage.
 * @param {number} totalWatts 
 * @returns {string} Recommended System Kit
 */
export const calculateSystemSize = (totalWatts) => {
  if (totalWatts < 1000) return '1kVA Kit';
  if (totalWatts < 3000) return '3.5kVA Hybrid';
  if (totalWatts > 5000) return '10kVA Industrial';
  return 'Custom Recommendation';
};

/**
 * Generate a WhatsApp link for checkout.
 * @param {Array} cart Items in the cart
 * @returns {string} WhatsApp URL
 */
export const generateWhatsAppLink = (cart) => {
  if (!cart || cart.length === 0) return '#';
  
  const itemsList = cart.map(item => `[${item.name}]`).join(' and ');
  const message = `I want to buy ${itemsList}`;
  const encodedMessage = encodeURIComponent(message);
  
  // Using a placeholder number as requested in prompt "234..."
  return `https://wa.me/2348000000000?text=${encodedMessage}`;
};
