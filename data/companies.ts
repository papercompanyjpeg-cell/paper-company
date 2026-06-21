export type CompanyStatus =
  | "preparing"
  | "now-hiring"
  | "in-operation"
  | "filing-bankruptcy"
  | "bankrupt"
  | "archived";

export type Company = {
  id: string;
  name: string;
  status: CompanyStatus;
  bankruptcyReasonJa: string;
  bankruptcyReasonEn: string;
  tagline?: string;
  dropTitle?: string;
  date?: string;
  industry?: string;
  industryJa?: string;
  employeeCount?: string;
  founded?: string;
  dissolved?: string;
  dropId?: string;
};

export const companies: Company[] = [
  {
    id: "co-001",
    name: "Paper Company Inc.",
    status: "filing-bankruptcy",
    tagline: "This Company Does Not Exist.",
    dropTitle: "This Company Does Not Exist",
    bankruptcyReasonEn:
      "The company was unable to confirm its own legal existence. Bankruptcy proceedings initiated as a precautionary measure.",
    bankruptcyReasonJa:
      "会社は自社の法的な存在を確認できませんでした。予防的措置として倒産手続きを開始しました。",
    industry: "Apparel / Corporate Fiction",
    industryJa: "アパレル / 架空法人",
    employeeCount: "Undisclosed",
    founded: "2024",
    dissolved: "TBD",
    date: "2024-01-01",
    dropId: "drop-001",
  },
];

export const archivedCompanies: Company[] = [
  {
    id: "co-archive-001",
    name: "Definitely Real Holdings Ltd.",
    status: "bankrupt",
    tagline: "Trusted. Established. Gone.",
    dropTitle: "The Farewell Collection",
    bankruptcyReasonEn:
      "The company was found to be 'definitely real' by third-party auditors. This was deemed inconsistent with the company's founding mission. Voluntary dissolution filed immediately.",
    bankruptcyReasonJa:
      "第三者監査機関により会社が「確かに実在する」と認定されました。これは創業理念と相容れないと判断し、即時自主解散を申請しました。",
    industry: "Holdings / Fiduciary Ambiguity",
    industryJa: "持株会社 / 受託曖昧性",
    employeeCount: "3–5 (Estimated)",
    founded: "2023",
    dissolved: "2023",
    date: "2023-11-15",
  },
  {
    id: "co-archive-002",
    name: "Tomorrow Corp.",
    status: "archived",
    tagline: "We'll get to it.",
    dropTitle: "Perpetual Pending",
    bankruptcyReasonEn:
      "Operations were perpetually scheduled for 'tomorrow.' After 365 consecutive tomorrows, the company was declared bankrupt by a majority vote of imaginary shareholders.",
    bankruptcyReasonJa:
      "業務は永遠に「明日」に予定されていました。365回連続した明日の後、架空の株主の過半数決議により倒産が宣告されました。",
    industry: "Strategic Deferral",
    industryJa: "戦略的先送り",
    employeeCount: "0 (All positions pending hire)",
    founded: "2022",
    dissolved: "2023",
    date: "2023-06-30",
  },
  {
    id: "co-archive-003",
    name: "Global Local Micro Macro Inc.",
    status: "bankrupt",
    tagline: "Think everything. Do nothing.",
    dropTitle: "The Pivot Collection",
    bankruptcyReasonEn:
      "The company attempted to pivot four times in one fiscal quarter. The fourth pivot pointed back to the original direction. The board voted to pivot a fifth time into bankruptcy.",
    bankruptcyReasonJa:
      "1四半期に4回のピボットを試みました。4回目のピボットは元の方向に戻っていました。取締役会は5回目のピボットとして倒産を選択しました。",
    industry: "Disruption / Disruption of Disruption",
    industryJa: "ディスラプション / ディスラプションのディスラプション",
    employeeCount: "12 (7 were growth hackers)",
    founded: "2021",
    dissolved: "2022",
    date: "2022-03-01",
  },
];
