"use client";

import { FormEvent, useState } from "react";
import { whatsappUrl } from "@/lib/site";

const MAX_NAME_LENGTH = 80;
const MAX_COMPANY_LENGTH = 80;
const MAX_PHONE_LENGTH = 25;
const MAX_CITY_LENGTH = 80;
const MAX_NEED_LENGTH = 1000;
const SUSPICIOUS_INPUT_PATTERN = /<\s*script|javascript:|data:text\/html|<[^>]+>/i;
const URL_PATTERN = /(https?:\/\/|www\.)/gi;
const PHONE_PATTERN = /^[0-9+()\-\s.]{6,25}$/;

function sanitizeInput(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function hasSuspiciousInput(value: string) {
  return SUSPICIOUS_INPUT_PATTERN.test(value);
}

function hasTooManyLinks(value: string) {
  const matches = value.match(URL_PATTERN);
  return (matches?.length ?? 0) > 2;
}

export function LeadForm({ defaultNeed = "", compact = false }: { defaultNeed?: string; compact?: boolean }) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [bodyType, setBodyType] = useState("");
  const [city, setCity] = useState("");
  const [need, setNeed] = useState(defaultNeed);
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (website) {
      return;
    }

    const normalizedName = sanitizeInput(name);
    const normalizedCompany = sanitizeInput(company);
    const normalizedPhone = sanitizeInput(phone);
    const normalizedCity = sanitizeInput(city);
    const normalizedNeed = need.trim();

    const fieldsToCheck = [normalizedName, normalizedCompany, normalizedPhone, normalizedCity, normalizedNeed].filter(Boolean);

    if (fieldsToCheck.some(hasSuspiciousInput)) {
      setError("Input mengandung karakter yang tidak diizinkan. Mohon periksa kembali isian Anda.");
      return;
    }

    if (hasTooManyLinks(normalizedNeed)) {
      setError("Catatan terlalu banyak link. Mohon kirim ringkasan kebutuhan secara singkat.");
      return;
    }

    if (normalizedName.length > MAX_NAME_LENGTH || normalizedCompany.length > MAX_COMPANY_LENGTH || normalizedPhone.length > MAX_PHONE_LENGTH || normalizedCity.length > MAX_CITY_LENGTH || normalizedNeed.length > MAX_NEED_LENGTH) {
      setError("Beberapa isian melebihi batas yang diizinkan. Mohon ringkas kembali data Anda.");
      return;
    }

    if (normalizedPhone && !PHONE_PATTERN.test(normalizedPhone)) {
      setError("Nomor HP hanya boleh berisi angka dan simbol umum seperti +, -, titik, atau tanda kurung.");
      return;
    }

    const message = [
      "Halo PT Anugerah Urip Tehnik 88, saya ingin konsultasi pembuatan karoseri.",
      normalizedName ? `Nama: ${normalizedName}` : "",
      normalizedCompany ? `Nama perusahaan: ${normalizedCompany}` : "",
      normalizedPhone ? `Nomor HP: ${normalizedPhone}` : "",
      bodyType ? `Jenis karoseri: ${bodyType}` : "",
      normalizedCity ? `Kota: ${normalizedCity}` : "",
      normalizedNeed ? `Kebutuhan / catatan: ${normalizedNeed}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={submit} className={`light-steel-panel grid shadow-premium ${compact ? "gap-3 p-4" : "gap-4 p-5"}`} noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>
      <div>
        <label htmlFor="name" className="text-sm font-semibold text-graphite">
          Nama
        </label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={`mt-2 w-full border border-black/10 px-3 text-sm outline-none focus:border-gold ${compact ? "py-2.5" : "py-3"}`}
          placeholder="Nama Anda"
          autoComplete="name"
          maxLength={MAX_NAME_LENGTH}
        />
      </div>
      <div>
        <label htmlFor="company" className="text-sm font-semibold text-graphite">
          Nama perusahaan
        </label>
        <input
          id="company"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          className={`mt-2 w-full border border-black/10 px-3 text-sm outline-none focus:border-gold ${compact ? "py-2.5" : "py-3"}`}
          placeholder="Nama perusahaan / instansi"
          autoComplete="organization"
          maxLength={MAX_COMPANY_LENGTH}
        />
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-semibold text-graphite">
          Nomor HP
        </label>
        <input
          id="phone"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className={`mt-2 w-full border border-black/10 px-3 text-sm outline-none focus:border-gold ${compact ? "py-2.5" : "py-3"}`}
          placeholder="Contoh: 0813-xxxx-xxxx"
          autoComplete="tel"
          inputMode="tel"
          maxLength={MAX_PHONE_LENGTH}
        />
      </div>
      <div>
        <label htmlFor="bodyType" className="text-sm font-semibold text-graphite">
          Jenis karoseri
        </label>
        <select
          id="bodyType"
          value={bodyType}
          onChange={(event) => setBodyType(event.target.value)}
          className={`mt-2 w-full border border-black/10 px-3 text-sm outline-none focus:border-gold ${compact ? "py-2.5" : "py-3"}`}
        >
          <option value="">Pilih jenis karoseri</option>
          <option value="Karoseri Tangki">Karoseri Tangki</option>
          <option value="Karoseri Box Besi & Aluminium">Karoseri Box Besi & Aluminium</option>
          <option value="Karoseri Dump Truck">Karoseri Dump Truck</option>
          <option value="Karoseri Self Loader">Karoseri Self Loader</option>
          <option value="Karoseri Crane Truck">Karoseri Crane Truck</option>
          <option value="Karoseri Wing Box">Karoseri Wing Box</option>
          <option value="Karoseri SkyLift">Karoseri SkyLift</option>
          <option value="Karoseri Towing Manual/Hidrolik">Karoseri Towing Manual/Hidrolik</option>
          <option value="Karoseri Water Truck Tambang">Karoseri Water Truck Tambang</option>
          <option value="Karoseri Fuel Truck Tambang">Karoseri Fuel Truck Tambang</option>
          <option value="Karoseri Bak Besi">Karoseri Bak Besi</option>
          <option value="Karoseri Mobil MBG">Karoseri Mobil MBG</option>
          <option value="Karoseri Custom">Karoseri Custom</option>
          <option value="Jasa Body Repair Truk">Jasa Body Repair Truk</option>
        </select>
      </div>
      <div>
        <label htmlFor="city" className="text-sm font-semibold text-graphite">
          Kota
        </label>
        <input
          id="city"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          className={`mt-2 w-full border border-black/10 px-3 text-sm outline-none focus:border-gold ${compact ? "py-2.5" : "py-3"}`}
          placeholder="Contoh: Bekasi"
          autoComplete="address-level2"
          maxLength={MAX_CITY_LENGTH}
        />
      </div>
      <div>
        <label htmlFor="need" className="text-sm font-semibold text-graphite">
          Kebutuhan / catatan
        </label>
        <textarea
          id="need"
          value={need}
          onChange={(event) => setNeed(event.target.value)}
          rows={compact ? 3 : 4}
          className={`mt-2 w-full border border-black/10 px-3 text-sm outline-none focus:border-gold ${compact ? "py-2.5" : "py-3"}`}
          placeholder="Contoh: Karoseri box untuk truk CDD, estimasi dimensi, jumlah unit, atau target penggunaan."
          maxLength={MAX_NEED_LENGTH}
        />
      </div>
      {error ? <p className="text-sm font-medium leading-6 text-[#8b1f1f]">{error}</p> : null}
      <button className="btn-cta w-full">
        Kirim ke WhatsApp
      </button>
    </form>
  );
}
