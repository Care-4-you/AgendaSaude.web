import { SubmitHandler } from "react-hook-form";

import { navButtonClassName } from "@/components/layout/page-title";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import cn from "@/lib/cn";
import { useClinicStore } from "@/lib/store/clinic-store";
import { ArrowRight } from "lucide-react";

import { convenios } from "../../../../shared/utils";

import { useCreateClinic } from "../_hook/useCreateClinic";
import { StepThreeFormData } from "../_schemas/clinic-schema";
import { RHFSelect } from "../../../../components/RHFSelect";

export function StepThree() {
  const { formData, updateFormData, prevStep, nextStep } = useClinicStore();

  const { StepThreeForm } = useCreateClinic({
    stepThreeInitialValues: {
      healthInsurance: formData.healthInsurance
    }
  });

  const onSubmit: SubmitHandler<StepThreeFormData> = (data) => {
    updateFormData(data);
    nextStep();
  };

  return (
    <form
      id="form-rhf-step-3"
      onSubmit={StepThreeForm.handleSubmit(onSubmit)}
      noValidate
    >
      <FieldGroup className="gap-4">
        <RHFSelect<StepThreeFormData>
          options={convenios}
          isMulti={true}
          id="healthInsurance"
          name="healthInsurance"
          className="col-span-4 "
          placeholder="Convênio"
          label="Convênio*"
          control={StepThreeForm.control}
        />
      </FieldGroup>
      <div className="flex gap-3 pt-10">
        <Button
          type="button"
          variant="outline"
          className={cn(
            "inline-flex h-11 w-full items-center justify-center rounded-lg bg-white text-black hover:bg-white/90",
            navButtonClassName
          )}
          onClick={prevStep}
        >
          Voltar
        </Button>
        <Button
          type="submit"
          className={cn(
            "inline-flex h-11 w-full items-center justify-center rounded-lg bg-black hover:bg-black/80",
            navButtonClassName
          )}
          disabled={StepThreeForm.formState.isSubmitting}
        >
          Continuar
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
