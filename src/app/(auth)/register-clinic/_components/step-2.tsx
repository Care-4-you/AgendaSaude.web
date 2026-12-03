import { useEffect } from "react";
import { SubmitHandler, useWatch } from "react-hook-form";

import { navButtonClassName } from "@/components/layout/page-title";
import { RHFInput } from "@/components/RHFInput";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import cn from "@/lib/cn";
import { useClinicStore } from "@/lib/store/clinic-store";
import { ArrowRight } from "lucide-react";

import { useCreateClinic } from "../_hook/useCreateClinic";
import { StepTwoFormData } from "../_schemas/clinic-schema";
import { UseSearchCep } from "../../../../Api/UseSearchCep";
import { RHFCheckBox } from "../../../../components/RHFCheckBox";
import { noMask } from "../../../../hooks/useMask";

export function StepTwo() {
  const { formData, updateFormData, nextStep, prevStep } = useClinicStore();

  const { StepTwoForm } = useCreateClinic({
    stepTwoInitialValues: {
      zipcode: formData.zipcode,
      state: formData.state,
      city: formData.city,
      neighborhood: formData.neighborhood,
      address: formData.address,
      addressComplement: formData.addressComplement
    }
  });

  const cep = noMask(
    useWatch({ control: StepTwoForm.control, name: "zipcode" })
  );
  const hasNumberChecked = useWatch({
    control: StepTwoForm.control,
    name: "hasNumber"
  });

  const { CepData } = UseSearchCep({ cep });

  const onSubmit: SubmitHandler<StepTwoFormData> = (data) => {
    updateFormData(data);
    nextStep();
  };

  useEffect(() => {
    if (CepData) {
      StepTwoForm.setValue("state", CepData.estado);
      StepTwoForm.setValue("address", CepData.logradouro);
      StepTwoForm.setValue("city", CepData.localidade);
      StepTwoForm.setValue("neighborhood", CepData.bairro);
    }
    if (cep === "") {
      StepTwoForm.setValue("state", "");
      StepTwoForm.setValue("address", "");
      StepTwoForm.setValue("city", "");
      StepTwoForm.setValue("neighborhood", "");
      return;
    }
  }, [CepData, cep, StepTwoForm]);

  useEffect(() => {
    if (hasNumberChecked) {
      StepTwoForm.setValue("houseNumber", "", {
        shouldDirty: true,
        shouldValidate: true
      });
    }
  }, [hasNumberChecked, StepTwoForm]);

  return (
    <form
      id="form-rhf-step-2"
      onSubmit={StepTwoForm.handleSubmit(onSubmit)}
      noValidate
    >
      <FieldGroup className="grid grid-cols-6 gap-4 ">
        <RHFInput<StepTwoFormData>
          id="zipcode"
          type="text"
          name="zipcode"
          className="col-span-3 "
          placeholder="CEP"
          mask="CEP"
          label="Cep*"
          control={StepTwoForm.control}
        />
        <RHFInput<StepTwoFormData>
          id="state"
          type="text"
          name="state"
          className="col-span-3 "
          placeholder="Estado"
          label="Estado*"
          control={StepTwoForm.control}
        />
        <RHFInput<StepTwoFormData>
          id="address"
          type="text"
          name="address"
          className="col-span-6 lg:col-span-4"
          placeholder="Logradouro"
          label="Logradouro*"
          control={StepTwoForm.control}
        />
        <RHFInput<StepTwoFormData>
          id="houseNumber"
          type="text"
          name="houseNumber"
          className="col-span-3 lg:col-span-1"
          placeholder="Número"
          label="Nº*"
          disabled={hasNumberChecked}
          control={StepTwoForm.control}
        />
        <RHFCheckBox<StepTwoFormData>
          id="isWhatsapp"
          name="hasNumber"
          className="col-span-3 flex items-center justify-start lg:col-span-1 "
          label={<p className="text-xs">S/N</p>}
          control={StepTwoForm.control}
        />
        <RHFInput<StepTwoFormData>
          id="city"
          type="text"
          name="city"
          className="col-span-3 "
          placeholder="Cidade"
          label="Cidade*"
          control={StepTwoForm.control}
        />
        <RHFInput<StepTwoFormData>
          id="neighborhood"
          type="text"
          name="neighborhood"
          className="col-span-3 "
          placeholder="Bairro"
          label="Bairro*"
          control={StepTwoForm.control}
        />
        <RHFInput<StepTwoFormData>
          id="addressComplement"
          type="text"
          name="addressComplement"
          className="col-span-6 "
          placeholder="Complemento"
          label="Complemento"
          control={StepTwoForm.control}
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
          disabled={StepTwoForm.formState.isSubmitting}
        >
          Continuar
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
