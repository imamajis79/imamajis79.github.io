export const siteConfig = {
  name: "PT Anugerah Urip Tehnik 88",
  shortName: "AUT 88 Karoseri",
  url: "https://www.anugerahuriptehnik88.com",
  domainDisplay: "www.anugerahuriptehnik88.com",
  phoneDisplay: "0813-8035-9999",
  whatsapp: "6281380359999",
  marketingContacts: [
    {
      label: "Marketing 1",
      phoneDisplay: "0813-8022-6423",
      whatsapp: "6281380226423"
    },
    {
      label: "Marketing 2",
      phoneDisplay: "0851-5944-7286",
      whatsapp: "6285159447286"
    }
  ],
  email: "anugerahuriptehnik88@gmail.com",
  address: "Jl. Borneo Raya No.226, RT.5/RW.010, Mustikasari, Kec. Mustika Jaya, Kota Bks, Jawa Barat 17157",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15862.71997196264!2d106.993887!3d-6.305708!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6993a92ee0f169%3A0x1f9a5cf2a0198358!2sAnugerah%20Urip%20Tehnik!5e0!3m2!1sid!2sid!4v1780753045824!5m2!1sid!2sid",
  tagline: "Karoseri kendaraan komersial untuk armada yang bekerja lebih tangguh."
};

export function whatsappUrl(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function whatsappDirectUrl(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path = "") {
  return `${siteConfig.url}${path}`;
}
