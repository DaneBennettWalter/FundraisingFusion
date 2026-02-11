import { Link } from "wouter";
import { useLanguage } from "@/hooks/useLanguage";
import { CONTACT_INFO } from "@/lib/contactInfo";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-[var(--primary-blue)] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h5 className="text-white font-semibold mb-4">{t.common.organizationName}</h5>
            <p className="mb-4">
              {t.footer.description}
            </p>
            <div className="flex space-x-3">
              <a href={CONTACT_INFO.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href={CONTACT_INFO.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href={CONTACT_INFO.socialMedia.youtube} target="_blank" rel="noopener noreferrer" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                <i className="fab fa-youtube"></i>
              </a>
              <a href={CONTACT_INFO.socialMedia.twitter} target="_blank" rel="noopener noreferrer" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4">{t.footer.quickLinks}</h5>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/mission" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                  {t.nav.mission}
                </Link>
              </li>
              <li>
                <Link href="/donate" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                  {t.nav.donate}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4">{t.footer.ministry}</h5>
            <ul className="space-y-2">
              <li>
                <Link href="/mission#worship" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                  {t.footer.worshipServices}
                </Link>
              </li>
              <li>
                <Link href="/mission#food-pantry" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                  {t.footer.foodPantry}
                </Link>
              </li>
              <li>
                <Link href="/mission#counseling" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                  {t.footer.counseling}
                </Link>
              </li>
              <li>
                <Link href="/mission#education" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                  {t.footer.educationPrograms}
                </Link>
              </li>
              <li>
                <Link href="/mission#shelter" className="text-white hover:text-[var(--warm-gold)] transition-colors">
                  {t.footer.emergencyShelter}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4">{t.footer.contactInfo}</h5>
            <ul className="space-y-2">
              <li className="flex items-center">
                <i className="fas fa-map-marker-alt mr-2"></i>
                <span>
                  <strong>{t.footer.location}:</strong><br />
                  {CONTACT_INFO.address.full}
                </span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-phone mr-2"></i>
                <span>
                  <strong>{t.footer.phone}:</strong><br />
                  {CONTACT_INFO.mainPhone}
                </span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-envelope mr-2"></i>
                <span>
                  <strong>{t.footer.email}:</strong><br />
                  {CONTACT_INFO.mainEmail}
                </span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-pray mr-2"></i>
                <span>
                  <strong>{t.footer.prayerLine}:</strong><br />
                  {t.footer.available247}
                </span>
              </li>
            </ul>
            <p className="mt-4 text-sm">
              <strong>{CONTACT_INFO.organization.nonprofit}</strong><br />
              Tax ID: {CONTACT_INFO.organization.taxId}
            </p>
          </div>
        </div>

        <hr className="my-8 border-gray-600" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p>{t.common.copyright} {t.footer.allRightsReserved}</p>
          <p className="mt-4 md:mt-0">{t.footer.builtWithLove}</p>
        </div>
      </div>
    </footer>
  );
}
