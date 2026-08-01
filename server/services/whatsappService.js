import axios from "axios";

export const sendWhatsAppMessage = async ({
  symbol,
  price,
  capital,
  quantity,
}) => {
  const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN;
  const PHONE = process.env.WHATSAPP_TO_NUMBER;

  const message = `BUY Order Placed

Symbol: ${symbol}
Price: ₹${price}
Capital: ₹${capital}
Quantity: ${quantity}`;

  try {
    const response = await axios.post(
      `https://graph.facebook.com/v23.0/${PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: "whatsapp",
        to: PHONE,
        type: "text",
        text: {
          body: message,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
      },
    );

    return response.data;
  } catch (error) {
    console.error(
      "WhatsApp Error:",
      error.response?.status,
      error.response?.data || error.message,
    );
    throw error;
  }
};
