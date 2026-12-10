import type { Metadata } from "next";
import { StaticPageLayout } from "@/components/ArchiveLayout";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "プライバシーポリシー",
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "プライバシーポリシー", url: `${BASE_URL}/privacy` }])} />
      <StaticPageLayout label="PRIVACY POLICY" title="プライバシーポリシー">
      <div className="prose-article">
      <p>
        特定非営利活動法人 玉野SDGsみらいづくりセンター（以下「当法人」）は、
        お客様の個人情報の保護を重要な責務と考え、以下のプライバシーポリシーを定めます。
      </p>

      <h2>1. 個人情報の収集について</h2>
      <p>
        当法人は、お問い合わせフォームやイベント申込み等を通じて、
        氏名・メールアドレス・電話番号等の個人情報をご提供いただく場合があります。
      </p>

      <h2>2. 個人情報の利用目的</h2>
      <p>収集した個人情報は、以下の目的のためにのみ使用します。</p>
      <ul>
        <li>お問い合わせへの回答・対応</li>
        <li>イベント・プログラムに関するご連絡</li>
        <li>活動報告・ニュースレターの送付（同意いただいた場合）</li>
      </ul>

      <h2>3. 個人情報の第三者提供</h2>
      <p>
        当法人は、法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に提供することはありません。
      </p>

      <h2>4. 個人情報の管理</h2>
      <p>
        当法人は、個人情報の漏洩・紛失・毀損を防ぐため、適切な安全管理措置を講じます。
      </p>

      <h2>5. 個人情報の開示・訂正・削除</h2>
      <p>
        ご本人からの個人情報の開示・訂正・削除等のご要望は、
        下記お問い合わせ窓口にてお受けします。
      </p>

      <h2>6. アクセス解析ツールについて</h2>
      <p>
        当法人のウェブサイトでは、利用状況を把握してサイトを改善するために、
        Google LLC が提供するアクセス解析ツール「Google アナリティクス」を利用しています。
      </p>
      <p>
        Google アナリティクスは Cookie を使用して、閲覧したページ、閲覧日時、
        ご利用の端末やブラウザ、おおよその地域などの情報を収集します。
        これらの情報に、氏名やメールアドレスなど個人を直接特定する情報は含まれません。
      </p>
      <p>
        収集を望まない場合は、ブラウザの設定で Cookie を無効にするか、
        <a
          href="https://tools.google.com/dlpage/gaoptout?hl=ja"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google アナリティクス オプトアウト アドオン
        </a>
        をご利用ください。Google によるデータの取り扱いについては、
        <a
          href="https://policies.google.com/technologies/partner-sites?hl=ja"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google のサービスを使用するサイトやアプリから収集した情報の Google による使用
        </a>
        をご確認ください。
      </p>

      <h2>7. プライバシーポリシーの変更</h2>
      <p>
        当法人は、必要に応じて本ポリシーを変更することがあります。
        変更後のポリシーは本ページにて公開します。
      </p>

      <h2>8. お問い合わせ</h2>
      <p>
        プライバシーポリシーに関するお問い合わせは、以下までご連絡ください。<br />
        E-mail: info@npo-tamano-mirai.com<br />
        TEL: 090-1356-3655（平日9:00〜18:00）
      </p>

        <p className="mt-8 text-[12px] text-ink-muted">
          制定日：2024年1月1日<br />
          改定日：2026年12月10日
        </p>
      </div>
    </StaticPageLayout>
    </>
  );
}
