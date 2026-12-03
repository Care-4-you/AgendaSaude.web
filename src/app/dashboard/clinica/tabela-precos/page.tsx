import React from "react";

import { PageTitle } from "@/components/layout/page-title";
import { PricingTable } from "@/components/pricing-feature/PricingTable";
import { IPricingItem } from "@/shared/interfaces/IPricing";

const INITIAL_MOCK_DATA: IPricingItem[] = [
  {
    id: "1",
    procedimento: "Consulta geral",
    especialidade: "Clínica Geral",
    cobertura: "Sim",
    valor: 120.0
  },
  {
    id: "2",
    procedimento: "Ortopédica",
    especialidade: "Ortopedista",
    cobertura: "Sim",
    valor: 140.0
  }
];

const CLINIC_SPECIALTIES = ["Clínica Geral", "Cardiologia", "Ortopedista"];

export default function TabelaPrecosPage() {
  return (
    <div className="flex  w-full flex-1 flex-col  items-start  p-8 ">
      {/* Header Info */}
      <div className="mx-auto mb-8 w-full  ">
        <PageTitle backHref="/dashboard/clinica" className="mb-1">
          Tabela de Preços
        </PageTitle>
      </div>

      <div className="mx-auto flex w-full  flex-col  pb-12">
        {/* Main Content Area - Dark Blue Card */}
        <div className="min-h-[600px] w-full rounded-md bg-[#0B2149] p-4 shadow-lg sm:p-8 md:p-14">
          <PricingTable
            initialItems={INITIAL_MOCK_DATA}
            specialtiesOptions={CLINIC_SPECIALTIES}
          />
        </div>
      </div>
    </div>
  );
}
