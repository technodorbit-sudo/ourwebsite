import { FOOTER_BRAND } from "@/lib/closing";

export interface ContactPhoneItem {
  readonly number: string;
  readonly href: string;
}

const FALLBACK_CONTACT_PHONES: readonly ContactPhoneItem[] = [
  { number: "+91 96875 67294", href: "tel:+919687567294" },
  { number: "+91 94089 60797", href: "tel:+919408960797" },
];

/**
 * Safely returns configured contact phone numbers even during partial HMR
 * or cached Next.js dev module reloads where `FOOTER_BRAND.phones` may be unset.
 */
export function getContactPhones(): readonly ContactPhoneItem[] {
  const brand = FOOTER_BRAND as typeof FOOTER_BRAND & {
    phones?: readonly ContactPhoneItem[];
  };
  if (Array.isArray(brand?.phones) && brand.phones.length > 0) {
    return brand.phones;
  }
  if (brand?.phone && brand?.secondaryPhone) {
    return [
      { number: brand.phone, href: brand.phoneHref ?? "tel:+919687567294" },
      {
        number: brand.secondaryPhone,
        href: brand.secondaryPhoneHref ?? "tel:+919408960797",
      },
    ];
  }
  return FALLBACK_CONTACT_PHONES;
}
