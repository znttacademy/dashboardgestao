import { Link2 } from "lucide-react";
import { MotionItem, MotionPage } from "@/components/motion/MotionContainer";
import { RDIntegrationCard } from "@/components/settings/RDIntegrationCard";
import { RDFunnelsSection } from "@/components/settings/RDFunnelsSection";
import { UTMConventionCard } from "@/components/settings/UTMConventionCard";
import { UTMMappingCard } from "@/components/settings/UTMMappingCard";
import { PlatformRulesSection } from "@/components/settings/PlatformRulesSection";
import { RDHealthCheckCard } from "@/components/settings/RDHealthCheckCard";
import { RDObservabilityCard } from "@/components/settings/RDObservabilityCard";
import { RDUTMDiagnosticsCard } from "@/components/settings/RDUTMDiagnosticsCard";

export default function Integrations() {
  return (
    <MotionPage className="space-y-6 w-full max-w-7xl mx-auto">
      <MotionItem>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Link2 className="h-6 w-6 text-primary" />
            Integrações
          </h1>
          <p className="text-sm text-muted-foreground">
            Gerencie as conexões com Meta Ads, RD Station, UTMs e regras de atribuição sem alterar os dados já sincronizados.
          </p>
        </div>
      </MotionItem>

      <MotionItem>
        <div id="rd-integration">
          <RDIntegrationCard />
        </div>
      </MotionItem>

      <MotionItem>
        <div id="rd-funnels">
          <RDFunnelsSection />
        </div>
      </MotionItem>

      <MotionItem>
        <RDHealthCheckCard />
      </MotionItem>

      <MotionItem>
        <RDUTMDiagnosticsCard />
      </MotionItem>

      <MotionItem>
        <RDObservabilityCard />
      </MotionItem>

      <MotionItem>
        <UTMConventionCard />
      </MotionItem>

      <MotionItem>
        <UTMMappingCard />
      </MotionItem>

      <MotionItem>
        <PlatformRulesSection />
      </MotionItem>
    </MotionPage>
  );
}
