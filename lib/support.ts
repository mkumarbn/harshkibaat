// Contribution details shown on /contribute and the homepage support band.
// The QR image is Harsh's own UPI QR (cropped from ../Extra/QRCode.jpeg). It decodes to
// upi://pay?pa=harsh.ntimes-1@okaxis&pn=Harsh%20Kumar, so keep UPI_ID and UPI_PAYEE_NAME
// in step with it if the QR is ever replaced. Leave UPI_ID empty to hide the UPI card.
export const UPI_ID = "harsh.ntimes-1@okaxis";
export const UPI_PAYEE_NAME = "Harsh Kumar";
export const UPI_QR_IMAGE = "/upi-qr.png";
export const PAYPAL_URL = "https://paypal.me/harshkibaat";
export const WHATSAPP_CHANNEL_URL = "https://whatsapp.com/channel/0029Va8no0142DcmHeE13N1u";

// Standard UPI deep link: opens GPay, PhonePe, Paytm, BHIM etc. with the payee filled in
// and the amount left for the supporter to choose. It carries the same pa and pn as
// Harsh's QR code. The "@" stays unencoded and there is no note (tn), because some UPI
// apps reject an encoded "@" or extra fields on payments to a personal UPI ID.
export function upiPaymentLink() {
  if (!UPI_ID) return null;
  return `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_PAYEE_NAME)}&cu=INR`;
}
