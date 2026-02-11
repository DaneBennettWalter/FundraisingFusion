import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/hooks/useLanguage";

export default function Mission() {
  const { t } = useLanguage();
  return (
    <div className="pt-20">
      <section className="py-20 bg-[var(--neutral-light)]">
        <div className="container mx-auto px-4">
          <h2 className="section-title">{t.mission.title}</h2>
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4" defaultValue="item-1">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">
                  <div className="flex items-center">
                    <i className="fas fa-praying-hands text-[var(--warm-gold)] mr-4"></i>
                    <span>{t.mission.pillar1Title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-gray-600 leading-relaxed">
                    {t.mission.pillar1Description}
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">
                  <div className="flex items-center">
                    <i className="fas fa-utensils text-[var(--warm-gold)] mr-4"></i>
                    <span>{t.mission.pillar2Title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-gray-600 leading-relaxed">
                    {t.mission.pillar2Description}
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left">
                  <div className="flex items-center">
                    <i className="fas fa-heart text-[var(--warm-gold)] mr-4"></i>
                    <span>{t.mission.pillar3Title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-gray-600 leading-relaxed">
                    {t.mission.pillar3Description}
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left">
                  <div className="flex items-center">
                    <i className="fas fa-graduation-cap text-[var(--warm-gold)] mr-4"></i>
                    <span>{t.mission.pillar4Title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-gray-600 leading-relaxed">
                    {t.mission.pillar4Description}
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left">
                  <div className="flex items-center">
                    <i className="fas fa-home text-[var(--warm-gold)] mr-4"></i>
                    <span>{t.mission.pillar5Title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-gray-600 leading-relaxed">
                    {t.mission.pillar5Description}
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Impact Projection */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="section-title">{t.mission.communityImpact}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-[var(--warm-gold)] mb-2">500+</div>
                <h4 className="font-semibold mb-2">{t.mission.mealsServed}</h4>
                <p className="text-sm text-gray-600">{t.mission.mealsServedDescription}</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-[var(--warm-gold)] mb-2">100+</div>
                <h4 className="font-semibold mb-2">{t.mission.familiesSupported}</h4>
                <p className="text-sm text-gray-600">{t.mission.familiesSupportedDescription}</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-[var(--warm-gold)] mb-2">50+</div>
                <h4 className="font-semibold mb-2">{t.mission.studentsEducated}</h4>
                <p className="text-sm text-gray-600">{t.mission.studentsEducatedDescription}</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-[var(--warm-gold)] mb-2">24/7</div>
                <h4 className="font-semibold mb-2">{t.mission.crisisAssistance}</h4>
                <p className="text-sm text-gray-600">{t.mission.crisisAssistanceDescription}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Growth Timeline */}
      <section className="py-20 bg-[var(--neutral-light)]">
        <div className="container mx-auto px-4">
          <h2 className="section-title">{t.mission.missionGrowthTimeline}</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold">{t.mission.year1Title}</h4>
                <span className="text-sm text-gray-600">0-12 months</span>
              </div>
              <Progress value={100} className="h-2" />
              <p className="text-gray-600">
                {t.mission.year1Description}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold">{t.mission.year2Title}</h4>
                <span className="text-sm text-gray-600">12-24 months</span>
              </div>
              <Progress value={75} className="h-2" />
              <p className="text-gray-600">
                {t.mission.year2Description}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold">{t.mission.year3Title}</h4>
                <span className="text-sm text-gray-600">24-36 months</span>
              </div>
              <Progress value={50} className="h-2" />
              <p className="text-gray-600">
                {t.mission.year3Description}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold">{t.mission.year4Title}</h4>
                <span className="text-sm text-gray-600">36+ months</span>
              </div>
              <Progress value={25} className="h-2" />
              <p className="text-gray-600">
                {t.mission.year4Description}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
