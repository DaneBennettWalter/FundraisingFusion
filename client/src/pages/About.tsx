import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/useLanguage";

export default function About() {
  const { t } = useLanguage();
  return (
    <div className="pt-20">
      <section className="py-20 bg-[var(--neutral-light)]">
        <div className="container mx-auto px-4">
          <h2 className="section-title">{t.about.title}</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-center mb-12 text-gray-700">
              {t.about.description}
            </p>

            {/* Timeline */}
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-content">
                  <h4 className="text-xl font-semibold mb-4">{t.about.timeline.item1.title}</h4>
                  <p className="text-gray-600">
                    {t.about.timeline.item1.description}
                  </p>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-content">
                  <h4 className="text-xl font-semibold mb-4">{t.about.timeline.item2.title}</h4>
                  <p className="text-gray-600">
                    {t.about.timeline.item2.description}
                  </p>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-content">
                  <h4 className="text-xl font-semibold mb-4">{t.about.timeline.item3.title}</h4>
                  <p className="text-gray-600">
                    {t.about.timeline.item3.description}
                  </p>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-content">
                  <h4 className="text-xl font-semibold mb-4">{t.about.timeline.item4.title}</h4>
                  <p className="text-gray-600">
                    {t.about.timeline.item4.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="section-title">{t.about.timelineTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-24 h-24 rounded-full bg-[var(--warm-gold)] flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-user text-3xl text-white"></i>
                </div>
                <h4 className="text-xl font-semibold mb-2">{t.about.joelGarza}</h4>
                <p className="text-[var(--warm-gold)] mb-4">{t.about.joelRole}</p>
                <p className="text-gray-600">
                  {t.about.joelDescription}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-24 h-24 rounded-full bg-[var(--warm-gold)] flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-user text-3xl text-white"></i>
                </div>
                <h4 className="text-xl font-semibold mb-2">{t.about.daneWalter}</h4>
                <p className="text-[var(--warm-gold)] mb-4">{t.about.daneRole}</p>
                <p className="text-gray-600">
                  {t.about.daneDescription}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission Alignment */}
      <section className="py-20 bg-[var(--neutral-light)]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="section-title">{t.about.missionAlignment}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <i className="fas fa-bible text-4xl text-[var(--warm-gold)]"></i>
                <h4 className="text-xl font-semibold">{t.about.scriptureBased}</h4>
                <p className="text-gray-600">
                  {t.about.scriptureBasedDescription}
                </p>
              </div>
              
              <div className="space-y-4">
                <i className="fas fa-handshake text-4xl text-[var(--warm-gold)]"></i>
                <h4 className="text-xl font-semibold">{t.about.communityCentered}</h4>
                <p className="text-gray-600">
                  {t.about.communityCenteredDescription}
                </p>
              </div>
              
              <div className="space-y-4">
                <i className="fas fa-heart text-4xl text-[var(--warm-gold)]"></i>
                <h4 className="text-xl font-semibold">{t.about.loveDriven}</h4>
                <p className="text-gray-600">
                  {t.about.loveDrivenDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
