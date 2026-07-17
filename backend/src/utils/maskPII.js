export const maskAadhaar = (aadhaar) => {
  if (!aadhaar) return null;

  const value = String(aadhaar);

  return `XXXX-XXXX-${value.slice(-4)}`;
};

export const maskPAN = (pan) => {
  if (!pan) return null;

  const value = String(pan).toUpperCase();

  if (value.length !== 10) {
    return value;
  }

  return `${value.slice(0, 3)}XX${value.slice(5, 7)}XX${value.slice(9)}`;
};

export const maskMobile = (mobile) => {
  if (!mobile) return null;

  const value = String(mobile);

  return `${value.slice(0, 2)}XXXXXX${value.slice(-2)}`;
};

export const maskCustomerPII = (customer) => {
  const customerData =
    typeof customer.toObject === "function"
      ? customer.toObject()
      : { ...customer };

  return {
    ...customerData,
    aadhaar: maskAadhaar(customerData.aadhaar),
    pan: maskPAN(customerData.pan),
    mobile: maskMobile(customerData.mobile),
  };
};