import {
  calculateAge,
  validateCustomer,
  validatePolicy,
} from "../utils/validation.js";

describe("Customer Business Rules", () => {
  test("should reject customer younger than 18", () => {
    const customer = {
      fullName: "Young Customer",
      dateOfBirth: "2015-01-01",
      mobile: "9876543210",
      aadhaar: "123456789012",
      address: "Mumbai",
    };

    const errors = validateCustomer(customer);

    expect(errors.dateOfBirth).toBe(
      "Customer age must be between 18 and 65 years"
    );
  });

  test("should reject customer older than 65", () => {
    const customer = {
      fullName: "Old Customer",
      dateOfBirth: "1950-01-01",
      mobile: "9876543210",
      aadhaar: "123456789012",
      address: "Mumbai",
    };

    const errors = validateCustomer(customer);

    expect(errors.dateOfBirth).toBe(
      "Customer age must be between 18 and 65 years"
    );
  });

  test("should reject invalid mobile number", () => {
    const customer = {
      fullName: "Test Customer",
      dateOfBirth: "1995-01-01",
      mobile: "1234567890",
      aadhaar: "123456789012",
      address: "Mumbai",
    };

    const errors = validateCustomer(customer);

    expect(errors.mobile).toBe(
      "Mobile number must be 10 digits and start with 6, 7, 8, or 9"
    );
  });

  test("should reject invalid Aadhaar number", () => {
    const customer = {
      fullName: "Test Customer",
      dateOfBirth: "1995-01-01",
      mobile: "9876543210",
      aadhaar: "12345",
      address: "Mumbai",
    };

    const errors = validateCustomer(customer);

    expect(errors.aadhaar).toBe(
      "Aadhaar number must be exactly 12 digits"
    );
  });

  test("should reject invalid PAN format", () => {
    const customer = {
      fullName: "Test Customer",
      dateOfBirth: "1995-01-01",
      mobile: "9876543210",
      aadhaar: "123456789012",
      pan: "INVALIDPAN",
      address: "Mumbai",
    };

    const errors = validateCustomer(customer);

    expect(errors.pan).toBe(
      "Invalid PAN format"
    );
  });

  test("should accept valid customer data", () => {
    const customer = {
      fullName: "Amit Kumar",
      dateOfBirth: "1995-01-01",
      mobile: "9876543210",
      aadhaar: "123456789012",
      pan: "ABCDE1234F",
      address: "Mumbai",
    };

    const errors = validateCustomer(customer);

    expect(errors).toEqual({});
  });
});

describe("Policy Business Rules", () => {
  const customerWithPAN = {
    fullName: "Amit Kumar",
    pan: "ABCDE1234F",
  };

  const customerWithoutPAN = {
    fullName: "Rohit Sharma",
  };

  test("should reject premium below 5000", () => {
    const policy = {
      premium: 3000,
      premiumFrequency: "Monthly",
      policyTerm: 20,
      startDate: "2099-01-01",
      nominee: {
        name: "Sunita Kumar",
        relationship: "Mother",
      },
    };

    const errors = validatePolicy(
      policy,
      customerWithPAN
    );

    expect(errors.premium).toBe(
      "Minimum premium is ₹5,000"
    );
  });

  test("should reject invalid policy term", () => {
    const policy = {
      premium: 25000,
      premiumFrequency: "Monthly",
      policyTerm: 12,
      startDate: "2099-01-01",
      nominee: {
        name: "Sunita Kumar",
        relationship: "Mother",
      },
    };

    const errors = validatePolicy(
      policy,
      customerWithPAN
    );

    expect(errors.policyTerm).toBe(
      "Policy term must be one of 10, 15, 20, 25, or 30 years"
    );
  });

  test("should reject invalid premium frequency", () => {
    const policy = {
      premium: 25000,
      premiumFrequency: "Weekly",
      policyTerm: 20,
      startDate: "2099-01-01",
      nominee: {
        name: "Sunita Kumar",
        relationship: "Mother",
      },
    };

    const errors = validatePolicy(
      policy,
      customerWithPAN
    );

    expect(errors.premiumFrequency).toBe(
      "Premium frequency must be Monthly, Quarterly, Half-Yearly, or Yearly"
    );
  });

  test("should reject past policy start date", () => {
    const policy = {
      premium: 25000,
      premiumFrequency: "Monthly",
      policyTerm: 20,
      startDate: "2020-01-01",
      nominee: {
        name: "Sunita Kumar",
        relationship: "Mother",
      },
    };

    const errors = validatePolicy(
      policy,
      customerWithPAN
    );

    expect(errors.startDate).toBe(
      "Policy start date cannot be in the past"
    );
  });

  test("should require PAN for premium greater than 50000", () => {
    const policy = {
      premium: 60000,
      premiumFrequency: "Yearly",
      policyTerm: 20,
      startDate: "2099-01-01",
      nominee: {
        name: "Ravi Sharma",
        relationship: "Father",
      },
    };

    const errors = validatePolicy(
      policy,
      customerWithoutPAN
    );

    expect(errors.pan).toBe(
      "PAN is mandatory when premium is greater than ₹50,000"
    );
  });

  test("should allow premium exactly 50000 without PAN", () => {
    const policy = {
      premium: 50000,
      premiumFrequency: "Yearly",
      policyTerm: 20,
      startDate: "2099-01-01",
      nominee: {
        name: "Ravi Sharma",
        relationship: "Father",
      },
    };

    const errors = validatePolicy(
      policy,
      customerWithoutPAN
    );

    expect(errors.pan).toBeUndefined();
  });

  test("should reject nominee same as policyholder", () => {
    const policy = {
      premium: 25000,
      premiumFrequency: "Monthly",
      policyTerm: 20,
      startDate: "2099-01-01",
      nominee: {
        name: "Amit Kumar",
        relationship: "Self",
      },
    };

    const errors = validatePolicy(
      policy,
      customerWithPAN
    );

    expect(errors.nomineeName).toBe(
      "Nominee cannot be the same person as the policyholder"
    );
  });

  test("should accept valid policy data", () => {
    const policy = {
      premium: 25000,
      premiumFrequency: "Monthly",
      policyTerm: 20,
      startDate: "2099-01-01",
      nominee: {
        name: "Sunita Kumar",
        relationship: "Mother",
      },
    };

    const errors = validatePolicy(
      policy,
      customerWithPAN
    );

    expect(errors).toEqual({});
  });
});