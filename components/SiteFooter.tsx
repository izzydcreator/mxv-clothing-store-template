import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { brandConfig } from '@/lib/brand-config';
export default function SiteFooter() {
  const whatsappHref = `https://wa.me/${brandConfig.contact.whatsappNumber}?text=${encodeURIComponent(brandConfig.contact.whatsappMessage)}`;
  const emailHref = `mailto:${brandConfig.contact.email}?subject=${encodeURIComponent(`${brandConfig.name} enquiry`)}`;
  return <footer className="site-footer"><div className="site-footer-inner">
    <small className="site-footer-copyright">© {new Date().getFullYear()} {brandConfig.name}. All rights reserved.</small>
    <nav className="site-footer-socials" aria-label="Contact and social links">
      <a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${brandConfig.name} on WhatsApp`} title="WhatsApp"><MessageCircle aria-hidden="true" /></a>
      <a href={emailHref} aria-label={`Email ${brandConfig.name}`} title="Email"><Mail aria-hidden="true" /></a>
      {brandConfig.contact.instagramUrl ? <a href={brandConfig.contact.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`${brandConfig.name} on Instagram`} title="Instagram"><Instagram aria-hidden="true" /></a> : <span className="site-footer-instagram" role="img" aria-label="Instagram coming soon" title="Instagram coming soon"><Instagram aria-hidden="true" /></span>}
    </nav>
  </div></footer>;
}
