export type ProductStatus =
  | "now-hiring"
  | "in-operation"
  | "filing-bankruptcy"
  | "bankrupt"
  | "sold-out";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  currency: "JPY";
  status: ProductStatus;
  description: string;
  jpDescription: string;
  sizes: string[];
  images: string[];
  dropId: string;
  companyName: string;
  shopifyVariantId?: string | null;
  printMethod?: string;
  materialNote?: string;
  supplyReason?: string;
  supplyReasonJa?: string;
  retirementPolicy?: string;
  retirementPolicyJa?: string;
};

export const products: Product[] = [
  {
    id: "prod-001",
    slug: "paper-company-employee-tee",
    name: "Paper Company Employee Tee",
    price: 8800,
    currency: "JPY",
    status: "in-operation",
    description:
      "A company-issued T-shirt from a company that does not legally, emotionally, or financially exist.",
    jpDescription:
      "法的にも、感情的にも、財務的にも存在しない会社から支給されるTシャツです。",
    sizes: ["S", "M", "L", "XL"],
    images: ["/placeholder-tee.jpg"],
    dropId: "drop-001",
    companyName: "Paper Company Inc.",
    shopifyVariantId: null,
    printMethod: "To be confirmed",
    materialNote:
      "Material details are currently unavailable due to an internal document misplacement.",
    supplyReason:
      "Issued to all employees upon joining. Non-negotiable. Non-refundable.",
    supplyReasonJa:
      "入社時に全社員へ支給されます。返却不可。返金不可。",
    retirementPolicy:
      "Upon termination, the shirt remains yours. The company will not ask for it back, as the company will not exist.",
    retirementPolicyJa:
      "退職時、シャツはあなたのものです。会社は返却を求めません。会社が存在しなくなるためです。",
  },
  {
    id: "prod-002",
    slug: "paper-company-staff-cap",
    name: "Paper Company Staff Cap",
    price: 11000,
    currency: "JPY",
    status: "now-hiring",
    description:
      "For employees, ex-employees, and people who were never hired.",
    jpDescription:
      "社員、元社員、そして一度も採用されなかった人のためのキャップ。",
    sizes: ["One Size"],
    images: ["/placeholder-cap.jpg"],
    dropId: "drop-001",
    companyName: "Paper Company Inc.",
    shopifyVariantId: null,
    printMethod: "To be confirmed",
    materialNote:
      "Material details are currently unavailable due to an internal document misplacement.",
    supplyReason:
      "Standard issue headwear for all departments. Including departments that no longer exist.",
    supplyReasonJa:
      "全部署への標準支給品です。もう存在しない部署も含みます。",
    retirementPolicy:
      "Caps issued to staff of dissolved departments are to be retained as proof of prior employment at a company that cannot verify your employment.",
    retirementPolicyJa:
      "解散した部署のスタッフへ支給されたキャップは、在職証明として保持してください。ただし証明できる会社はもう存在しません。",
  },
  {
    id: "prod-003",
    slug: "retirement-notice-sticker-pack",
    name: "Retirement Notice Sticker Pack",
    price: 1000,
    currency: "JPY",
    status: "filing-bankruptcy",
    description:
      "A set of fictional retirement, resignation, and bankruptcy notice stickers.",
    jpDescription:
      "架空の退職通知、辞職通知、倒産通知をテーマにしたステッカーパック。",
    sizes: ["One Size"],
    images: ["/placeholder-sticker.jpg"],
    dropId: "drop-001",
    companyName: "Paper Company Inc.",
    shopifyVariantId: null,
    printMethod: "To be confirmed",
    materialNote:
      "Material details are currently unavailable due to an internal document misplacement.",
    supplyReason:
      "Distributed to outgoing staff. Or incoming staff. Depending on the department.",
    supplyReasonJa:
      "退職者へ配布されます。または新入社員へ。部署によります。",
    retirementPolicy:
      "These stickers are your retirement. Please affix them accordingly.",
    retirementPolicyJa:
      "これらのステッカーがあなたの退職通知です。適切に貼り付けてください。",
  },
];
