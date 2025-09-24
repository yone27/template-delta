import * as yup from "yup";
import { validationMessages } from "../../../../../../../shared";
import { BanksEntities } from "../../../../../../../Entities";

export const validationSchemaCTS = yup.object({
  bankingEntityId: yup
    .array()
    .min(
      1,
      validationMessages.required(
        "Debe seleccionar al menos un operador cambiario"
      )
    )
    .required(
      validationMessages.required("El operador cambiario es obligatorio")
    ),
  top: yup
    .string()
    .required(validationMessages.required("El top es obligatorio"))
});

export const validationSchemaCTD = yup.object({
  bankingEntityId: yup
    .array()
    .min(
      1,
      validationMessages.required(
        "Debe seleccionar al menos un operador cambiario"
      )
    )
    .required(
      validationMessages.required("El operador cambiario es obligatorio")
    ),
  currencyId: yup
    .string()
    .required(validationMessages.required("La moneda es obligatoria")),
  agreementTypeId: yup
    .array()
    .min(
      1,
      validationMessages.required("Debe seleccionar al menos un tipo de pacto")
    )
    .required(validationMessages.required("El tipo de pacto es obligatorio"))
});

export const validationSchemaEID = yup.object({
  bankingEntityId: yup
    .array()
    .min(
      1,
      validationMessages.required(
        "Debe seleccionar al menos un operador cambiario"
      )
    )
    .required(
      validationMessages.required("El operador cambiario es obligatorio")
    ),
  currencyId: yup.string().required(validationMessages.required("moneda"))
});

export const validationSchemaEIS = yup.object({
  bankingEntityId: yup
    .array()
    .min(
      1,
      validationMessages.required(
        "Debe seleccionar al menos un operador cambiario"
      )
    )
    .required(
      validationMessages.required("El operador cambiario es obligatorio")
    ),
  currencyId: yup.string().required(validationMessages.required("moneda"))
});

export const getFilteredBanks = (
  banks: BanksEntities[] | undefined,
  sectorId?: string
) => {
  if (!banks) return [];

  let filteredBanks = banks.filter(
    (b) =>
      b.bankingEntityTypeId === "1" ||
      b.bankingEntityTypeId === "2" ||
      b.bankingEntityTypeId === "21" ||
      b.bankingEntityTypeId === "19"
  );

  if (sectorId) {
    filteredBanks = filteredBanks.filter((b) => b.bankingSectorId === sectorId);
  }

  // solo bancos activos
  return filteredBanks
    .filter((b) => b.statusId === "12")
    .filter((b) => b.bankingEntityId !== "1018");
};

type PactType = {
  pactId: string;
  pactType: string;
  description: string;
  transactionTypeId: string;
  pactClassificationId: string;
};

type Pact = {
  pactClassificationId: string;
  description: string;
  pactType: PactType;
};

export type OptionAggrementType = {
  label: string;
  value: string;
};

export const filterByTransactionType = (
  pacts: Pact[],
  transactionTypeId: string
): OptionAggrementType[] => {
  const grouped: Record<string, string[]> = {};

  pacts.forEach((pact) => {
    if (pact.pactType.transactionTypeId === transactionTypeId) {
      if (!grouped[pact.description]) {
        grouped[pact.description] = [];
      }
      grouped[pact.description].push(pact.pactType.pactId);
    }
  });

  return Object.entries(grouped).map(([label, values]) => ({
    label,
    value: values.join(",")
  }));
};

export const getAllPactsByTransactionType = (
  pacts: Pact[],
  transactionTypeId: string
): OptionAggrementType[] => {
  const filteredPacts = pacts
    .filter((pact) => pact.pactType.transactionTypeId === transactionTypeId)
    .map((pact) => pact.pactType.pactId);

  return filteredPacts.length > 0
    ? [{ label: "all", value: filteredPacts.join(",") }]
    : [];
};

// Función para comparar objetos de forma profunda
export const deepEqual = (obj1: any, obj2: any): boolean => {
  if (obj1 === obj2) return true;
  if (
    typeof obj1 !== "object" ||
    typeof obj2 !== "object" ||
    obj1 === null ||
    obj2 === null
  ) {
    return false;
  }

  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) return false;

  for (const key of keys1) {
    // ✅ Usamos Object.prototype.hasOwnProperty.call() de forma segura
    if (
      !Object.prototype.hasOwnProperty.call(obj2, key) ||
      !deepEqual(obj1[key], obj2[key])
    ) {
      return false;
    }
  }

  return true;
};
