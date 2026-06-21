import Disclaimer from "@/components/Disclaimer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal — Paper Company™",
};

export default function LegalPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">

      <div className="mb-12">
        <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
          Legal / Terms / Privacy
        </p>
        <h1 className="text-3xl font-serif">Legal</h1>
      </div>

      <div className="space-y-10 text-sm text-gray-600 leading-relaxed">

        <section>
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
            特定商取引法に基づく表記
          </p>
          <div className="border border-gray-200 p-4 font-mono text-xs text-gray-400 space-y-1">
            <p>販売業者：[販売者情報を本番前に記入してください]</p>
            <p>代表者：[代表者名を記入]</p>
            <p>所在地：[住所を記入]</p>
            <p>電話番号：[電話番号を記入]</p>
            <p>メールアドレス：[メールアドレスを記入]</p>
            <p className="mt-2 text-red-400">
              ※ この情報は実販売前に必ず記入してください（特定商取引法）
            </p>
          </div>
        </section>

        <section>
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
            Terms of Service
          </p>
          <p>
            Terms of service will be published prior to the sales launch. By purchasing,
            you acknowledge that company-related content on this site is fictional.
          </p>
          <p className="text-xs font-mono text-gray-400 mt-2">
            利用規約は販売開始前に公開予定です。本サイトの会社関連コンテンツがフィクションであることをご了承の上でご購入ください。
          </p>
        </section>

        <section>
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
            Privacy Policy
          </p>
          <p>
            A full privacy policy will be published prior to the sales launch.
            We collect only information necessary to fulfill orders and do not sell
            personal data to third parties.
          </p>
          <p className="text-xs font-mono text-gray-400 mt-2">
            プライバシーポリシーは販売開始前に整備予定です。注文処理に必要な情報のみ収集し、第三者への販売は行いません。
          </p>
        </section>

        <section>
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
            Returns & Exchanges
          </p>
          <p>
            Return and exchange policies will be confirmed prior to sales launch.
            Please check back for the updated policy before purchasing.
          </p>
        </section>

        <section>
          <Disclaimer />
        </section>

      </div>
    </div>
  );
}
