export interface ContactItem {
  address: string;
  whatsapp: string;
  email: string;
  maps: string;
  embedMap: string;
  hours: string[];
  linkWhatsappMagang: string;
  linkWhatsappTg: string;
  message: string;
}

export const contact: ContactItem = {
  address:
    "Jl. Arjuna - Kp. Pulo No.9-7, Sumberjaya, Kec. Tambun Sel., Kabupaten Bekasi, Jawa Barat 17510",

  whatsapp: "6281283246286",

  email: "info@kaidou.co.id",

  maps: "https://maps.app.goo.gl/weAQEo3kdZzWnPds8",

  embedMap:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3093.4907299392!2d107.06975597499046!3d-6.226951593761164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698e3592d58d01%3A0x8e0c329ea4303ca2!2sLPK%20Kaidou%20Gakuin!5e1!3m2!1sen!2sid!4v1781768038011!5m2!1sen!2sid",

  hours: [
    "Monday - Friday : 08.00 - 17.00",
    "Saturday - Sunday : Closed",
  ],

  linkWhatsappMagang: "https://wa.me/6281283246286",

  linkWhatsappTg: "https://wa.me/6281286805676",

  message:
    "Halo SO Kaidou Gakuin, saya ingin bertanya mengenai Program Magang dan Tokutei Ginou.",
};