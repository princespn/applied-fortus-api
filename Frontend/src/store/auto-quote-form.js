import { defineStore } from "pinia";
import { v4 as uuidv4 } from "uuid";

export const useAutoQuoteStore = defineStore("auto-quote", {
  state: () => ({
    vehicles: [
      {
        year: "",
        make: "",
        model: "",
        vinNum: "",
        fId: uuidv4(),
        vehicleDataId: null,
        financing: "",
        purchaseMonth: "",
        purchaseYear: "",
        parkingLocation: "",
        primaryUse: "",
        dailyKm: "",
        annualKm: "",
        comprehensiveCoverage: true,
        collisionCoverage: true,
      },
    ],
    drivers: [
      {
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        gender: "",
        fVehId: "",
        link: "", // prn || occ
        occupationalStatus: "",
        licenseType: "",
        ageWhenLicensed: "",
        validLicense: "",
        licenseMonth: "",
        licenseYear: "",
        hasCancellations: "no",
        cancellations: [],
        suspensions: "none",
        suspensionReason: "",
        suspensionStartMonth: "",
        suspensionStartYear: "",
        suspensionEndMonth: "",
        suspensionEndYear: "",
        accidentCount: "0",
        accidents: [],
        ticketCount: "0",
        tickets: [],
        primaryVehicle: "",
      },
    ],

    discounts: {
      isBundlePolicyApplied: true,
      bundlePolicesType: "Homeowner",
      isCAAMember: true,
      willInstallAppOnPhone: false,
      isGraduatedCAFromUniversity: true,
      universityName: "",
    },
    email: "",
    phone: "",
    policyStartDate: "",
    agreeTerms: false,
    currentStep: 0,
  }),
});
