import Disclaimer from "@/components/Disclaimer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ — Paper Company™",
  description: "Frequently asked questions. Answers may vary.",
};

const faqs = [
  {
    q: "Is Paper Company a real company?",
    qJa: "Paper Companyは本当に会社ですか？",
    a: "Paper Company is a fictional company-themed apparel and concept project. Products are real and available for purchase, but the corporate settings, bankruptcy narratives, and company lore are all fiction.",
    aJa: "Paper Companyは架空会社をテーマにしたアパレル・コンセプトプロジェクトです。商品は実際に販売されますが、サイト上の会社設定や倒産演出はフィクションです。",
  },
  {
    q: "Is the company actually going bankrupt?",
    qJa: "本当に倒産するんですか？",
    a: "Not in any legal sense. Each Drop ends with what we call a 'bankruptcy,' which is our way of signaling the end of that Drop's chapter. No real legal proceedings are involved.",
    aJa: "法的な意味での倒産ではありません。Dropごとの販売終了を、Paper Companyの世界観では「倒産」と表現しています。",
  },
  {
    q: "Will items be restocked?",
    qJa: "リストックはありますか？",
    a: "Please prepare for your next job hunt.",
    aJa: "次の就活を頑張ってください。",
  },
  {
    q: "Do you ship internationally?",
    qJa: "海外発送はありますか？",
    a: "International shipping is coming soon. We are planning to expand to the UK, France, and other regions. Please join the waitlist for updates.",
    aJa: "海外発送は近日対応予定です。UK、Franceをはじめとする海外販売を準備中です。ウェイトリストへの登録をお待ちしています。",
  },
  {
    q: "When will my order arrive?",
    qJa: "商品はいつ届きますか？",
    a: "Shipping timelines vary by item. Details will be provided at the time of purchase.",
    aJa: "発送時期は商品ごとに異なります。購入時にご案内いたします。",
  },
  {
    q: "What is included in the package?",
    qJa: "パッケージには何が同封されますか？",
    a: "Packages may include an employment notice or retirement notice, a CONFIDENTIAL label, and other company-issued materials. Contents may vary. A retirement notice may be enclosed without prior notice.",
    aJa: "入社通知書または退職通知書、CONFIDENTIALラベル、その他社内資料が同封される場合があります。内容物は予告なく変更される場合があります。退職通知は、予告なく同封される場合があります。",
  },
  {
    q: "Can I return or exchange items?",
    qJa: "返品・交換はできますか？",
    a: "Return and exchange policies will be published prior to sales launch. Please check back for updates.",
    aJa: "返品・交換ポリシーは販売開始前に公開予定です。今しばらくお待ちください。",
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">

      <div className="mb-12">
        <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
          Internal Reference Document
        </p>
        <h1 className="text-3xl font-serif">FAQ</h1>
        <p className="text-xs font-mono text-gray-400 mt-2">
          Frequently asked questions. Answers may vary.
        </p>
      </div>

      <div className="space-y-0 border-t border-gray-200">
        {faqs.map((item, i) => (
          <div key={i} className="border-b border-gray-200 py-6">
            <p className="text-sm font-serif text-black mb-1">{item.q}</p>
            {item.qJa && (
              <p className="text-xs font-mono text-gray-400 mb-4">{item.qJa}</p>
            )}
            <p className="text-sm text-gray-600 leading-relaxed">{item.a}</p>
            {item.aJa && (
              <p className="text-xs font-mono text-gray-400 mt-2 leading-relaxed">{item.aJa}</p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10">
        <Disclaimer />
      </div>

    </div>
  );
}
