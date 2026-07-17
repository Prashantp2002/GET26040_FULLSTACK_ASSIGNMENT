import {
  maskAadhaar,
  maskPAN,
  maskMobile,
  maskCustomerPII,
} from "../utils/maskPII.js";

describe("PII Masking", () => {
  test("should mask Aadhaar correctly", () => {
    expect(
      maskAadhaar("123456789012")
    ).toBe("XXXX-XXXX-9012");
  });

  test("should mask PAN correctly", () => {
    expect(
      maskPAN("ABCDE1234F")
    ).toBe("ABCXX12XXF");
  });

  test("should mask mobile correctly", () => {
    expect(
      maskMobile("9876543210")
    ).toBe("98XXXXXX10");
  });

  test("should mask all customer PII", () => {
    const customer = {
      fullName: "Amit Kumar",
      aadhaar: "123456789012",
      pan: "ABCDE1234F",
      mobile: "9876543210",
    };

    const maskedCustomer =
      maskCustomerPII(customer);

    expect(maskedCustomer.aadhaar).toBe(
      "XXXX-XXXX-9012"
    );

    expect(maskedCustomer.pan).toBe(
      "ABCXX12XXF"
    );

    expect(maskedCustomer.mobile).toBe(
      "98XXXXXX10"
    );
  });
});