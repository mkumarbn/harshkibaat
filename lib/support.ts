// Contribution details shown on /contribute and the homepage support band.
// UPI_ID is the only value needed for UPI: the QR code and the "Pay with UPI app"
// button are generated from it. Leave it empty to hide UPI until it is confirmed.
export const UPI_ID = "";
export const UPI_PAYEE_NAME = "Harsh Kumar";
export const PAYPAL_URL = "https://paypal.me/harshkibaat";
export const WHATSAPP_CHANNEL_URL = "https://whatsapp.com/channel/0029Va8no0142DcmHeE13N1u";

// Standard UPI deep link: opens GPay, PhonePe, Paytm, BHIM etc. with the payee filled in
// and the amount left for the supporter to choose.
export function upiPaymentLink() {
  if (!UPI_ID) return null;
  const params = new URLSearchParams({ pa: UPI_ID, pn: UPI_PAYEE_NAME, cu: "INR", tn: "Support Harsh ki Baat" });
  return `upi://pay?${params.toString().replace(/\+/g, "%20")}`;
}
