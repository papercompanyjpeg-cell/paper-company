import Disclaimer from "@/components/Disclaimer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Paper Company™",
  description: "Paper Company is a fictional company-themed apparel project.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">

      <div className="mb-12">
        <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-4">
          Company Overview — CONFIDENTIAL
        </p>
        <h1 className="text-3xl md:text-4xl font-serif leading-snug">
          About Paper Company™
        </h1>
      </div>

      <div className="space-y-12">

        <section className="border-l-2 border-gray-200 pl-6">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
            Executive Summary
          </p>
          <p className="text-sm leading-relaxed text-gray-700">
            Paper Company is a fictional company-themed apparel concept project.
            We make real clothing inspired by imaginary companies, corporate mythology,
            and the absurdity of institutional existence.
          </p>
          <p className="text-xs font-mono text-gray-400 mt-3 leading-relaxed">
            Paper Companyは、架空会社をテーマにしたアパレル・コンセプトプロジェクトです。
            実在しない会社の物語をもとに、現実に着られる服を作ります。
          </p>
        </section>

        <section className="border-l-2 border-gray-200 pl-6">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
            Operational Structure — 1 Drop, 1 Company
          </p>
          <p className="text-sm leading-relaxed text-gray-700 mb-4">
            Each Drop introduces a new fictional company. That company produces a collection,
            sells it, and then files for bankruptcy. The bankruptcy log becomes an archive.
            The archive becomes the brand.
          </p>
          <div className="space-y-3">
            {[
              { step: "01", label: "Company Incorporation", sub: "会社設立（フィクション）" },
              { step: "02", label: "Guerrilla Sales — EC Only", sub: "ゲリラ販売・ECのみ" },
              { step: "03", label: "Bankruptcy Filing", sub: "倒産報告・ブランドのフィナーレ" },
              { step: "04", label: "Next Incorporation", sub: "次の会社設立へ" },
            ].map(({ step, label, sub }) => (
              <div key={step} className="flex gap-4">
                <span className="text-[10px] font-mono text-gray-300 w-6 shrink-0">{step}</span>
                <div>
                  <p className="text-xs font-mono text-gray-700 uppercase tracking-widest">{label}</p>
                  <p className="text-[11px] font-mono text-gray-400">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-l-2 border-gray-200 pl-6">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
            Design Philosophy
          </p>
          <p className="text-sm leading-relaxed text-gray-700">
            Products are company-issued goods, not branded merchandise. Every item looks like
            it came from the supply room, not the sales floor. Front: presentable.
            Back: honest.
          </p>
          <p className="text-xs font-mono text-gray-400 mt-3 leading-relaxed">
            商品は「ブランドグッズ」ではなく「会社支給品」として設計されます。
            オモテ面はまとも。ウラ面は真実。
          </p>
        </section>

        <section className="border-l-2 border-gray-200 pl-6">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
            Important Notice
          </p>
          <p className="text-sm leading-relaxed text-gray-700">
            The products are real. The company settings are fiction.
            Paper Company is not a real corporation. No actual bankruptcy proceedings
            are or have been filed. All corporate drama is performed for entertainment
            and commercial purposes.
          </p>
          <p className="text-xs font-mono text-gray-400 mt-3 leading-relaxed">
            商品は実際に販売されます。会社設定はフィクションです。
            Paper Companyは実在する法人ではありません。
          </p>
        </section>

        <section>
          <Disclaimer />
        </section>

        <section className="text-center py-8 border-t border-gray-200">
          <p className="text-xl font-serif text-gray-700 mb-2">
            See you at the next company.
          </p>
          <p className="text-sm font-mono text-gray-400">
            次のブランドで会いましょう。
          </p>
        </section>

      </div>
    </div>
  );
}
