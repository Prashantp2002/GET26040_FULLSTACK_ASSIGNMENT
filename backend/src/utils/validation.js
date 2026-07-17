export const calculateAge = (dateOfBirth) => {
  const birthDate = new Date(dateOfBirth);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDifference =
    today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 &&
      today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

export const validateCustomer = (data) => {
  const errors = {};

  if (!data.fullName?.trim()) {
    errors.fullName = "Customer name is required";
  }

  if (!data.dateOfBirth) {
    errors.dateOfBirth = "Date of birth is required";
  } else {
    const birthDate = new Date(data.dateOfBirth);

    if (Number.isNaN(birthDate.getTime())) {
      errors.dateOfBirth = "Invalid date of birth";
    } else {
      const age = calculateAge(data.dateOfBirth);

      if (age < 18 || age > 65) {
        errors.dateOfBirth =
          "Customer age must be between 18 and 65 years";
      }
    }
  }

  if (!data.mobile) {
    errors.mobile = "Mobile number is required";
  } else if (!/^[6-9]\d{9}$/.test(String(data.mobile))) {
    errors.mobile =
      "Mobile number must be 10 digits and start with 6, 7, 8, or 9";
  }

  if (!data.aadhaar) {
    errors.aadhaar = "Aadhaar number is required";
  } else if (!/^\d{12}$/.test(String(data.aadhaar))) {
    errors.aadhaar = "Aadhaar number must be exactly 12 digits";
  }

  if (
    data.pan &&
    !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(
      String(data.pan).toUpperCase()
    )
  ) {
    errors.pan = "Invalid PAN format";
  }

  if (!data.address?.trim()) {
    errors.address = "Address is required";
  }

  return errors;
};

export const validatePolicy = (data, customer) => {
  const errors = {};

  const allowedTerms = [10, 15, 20, 25, 30];

  const allowedFrequencies = [
    "Monthly",
    "Quarterly",
    "Half-Yearly",
    "Yearly",
  ];

  const premium = Number(data.premium);
  const policyTerm = Number(data.policyTerm);

  if (
    data.premium === undefined ||
    data.premium === null ||
    data.premium === "" ||
    Number.isNaN(premium)
  ) {
    errors.premium = "Premium is required";
  } else if (premium < 5000) {
    errors.premium = "Minimum premium is ₹5,000";
  }

  if (!allowedTerms.includes(policyTerm)) {
    errors.policyTerm =
      "Policy term must be one of 10, 15, 20, 25, or 30 years";
  }

  if (!allowedFrequencies.includes(data.premiumFrequency)) {
    errors.premiumFrequency =
      "Premium frequency must be Monthly, Quarterly, Half-Yearly, or Yearly";
  }

  if (!data.startDate) {
    errors.startDate = "Policy start date is required";
  } else {
    const startDate = new Date(data.startDate);

    if (Number.isNaN(startDate.getTime())) {
      errors.startDate = "Invalid policy start date";
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      startDate.setHours(0, 0, 0, 0);

      if (startDate < today) {
        errors.startDate =
          "Policy start date cannot be in the past";
      }
    }
  }

  if (premium > 50000 && !customer?.pan) {
    errors.pan =
      "PAN is mandatory when premium is greater than ₹50,000";
  }

  if (!data.nominee?.name?.trim()) {
    errors.nomineeName = "Nominee name is required";
  } else if (
    customer?.fullName &&
    data.nominee.name.trim().toLowerCase() ===
      customer.fullName.trim().toLowerCase()
  ) {
    errors.nomineeName =
      "Nominee cannot be the same person as the policyholder";
  }

  if (!data.nominee?.relationship?.trim()) {
    errors.nomineeRelationship =
      "Nominee relationship is required";
  }

  return errors;
};