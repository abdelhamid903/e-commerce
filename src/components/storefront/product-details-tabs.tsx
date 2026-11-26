"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export type ProductTabsLabels = {
  detailsTab: string;
  reviewsTab: string;
  shippingTab: string;
  aboutProduct: string;
  productInformation: string;
  keyFeatures: string;
  category: string;
  subcategory: string;
  brand: string;
  itemsSold: string;
  authentic: string;
  quality: string;
  securePackaging: string;
  tested: string;
  shippingCopy: string;
  rating: string;
  noReviews: string;
};

export function ProductDetailsTabs({
  labels,
  description,
  category,
  subcategory,
  brand,
  sold,
  rating,
  reviews,
}: {
  labels: ProductTabsLabels;
  description: string;
  category: string;
  subcategory?: string;
  brand?: string;
  sold?: number;
  rating: string;
  reviews: string;
}) {
  const [activeTab, setActiveTab] = useState<
    "details" | "reviews" | "shipping"
  >("details");
  const tabs = [
    ["details", labels.detailsTab],
    ["reviews", labels.reviewsTab.replace("{count}", reviews)],
    ["shipping", labels.shippingTab],
  ] as const;

  return (
    <section className="mt-10 overflow-hidden rounded-xl border border-[#e7eaed] bg-white sm:mt-14">
      <div
        role="tablist"
        className="flex overflow-x-auto border-b border-[#e7eaed] px-4 sm:px-7"
      >
        {tabs.map(([key, title]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={activeTab === key}
            onClick={() => setActiveTab(key)}
            className={`shrink-0 border-b-2 px-4 py-4 text-sm font-semibold transition sm:px-6 ${activeTab === key ? "border-primary text-primary" : "border-transparent text-[#737d86] hover:text-[#263238]"}`}
          >
            {title}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="px-5 py-6 sm:px-7 sm:py-8">
        {activeTab === "details" && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-lg font-bold text-[#263238]">
                {labels.aboutProduct}
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#68727b]">
                {description}
              </p>
              <h3 className="mt-7 text-base font-semibold text-[#263238]">
                {labels.keyFeatures}
              </h3>
              <ul className="mt-3 grid gap-2 text-sm text-[#68727b] sm:grid-cols-2">
                {[
                  labels.quality,
                  labels.authentic,
                  labels.securePackaging,
                  labels.tested,
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check size={16} className="text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#263238]">
                {labels.productInformation}
              </h2>
              <dl className="mt-3 divide-y divide-[#edf0f2] rounded-lg border border-[#edf0f2] px-4">
                {[
                  [labels.category, category],
                  ...(subcategory ? [[labels.subcategory, subcategory]] : []),
                  ...(brand ? [[labels.brand, brand]] : []),
                  ...(typeof sold === "number"
                    ? [[labels.itemsSold, String(sold)]]
                    : []),
                ].map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between gap-4 py-3 text-sm"
                  >
                    <dt className="text-[#78818a]">{key}</dt>
                    <dd className="text-end font-medium text-[#36414a]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}
        {activeTab === "reviews" && (
          <div>
            <h2 className="text-lg font-bold text-[#263238]">
              {labels.reviewsTab.replace("{count}", reviews)}
            </h2>
            <p className="mt-3 text-sm text-[#68727b]">
              {rating} · {reviews}{" "}
              {labels.reviewsTab.replace("{count}", "").trim() ||
                labels.reviewsTab}
            </p>
            <p className="mt-4 rounded-lg bg-[#f7f9fa] p-4 text-sm text-[#68727b]">
              {labels.noReviews}
            </p>
          </div>
        )}
        {activeTab === "shipping" && (
          <div>
            <h2 className="text-lg font-bold text-[#263238]">
              {labels.shippingTab}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#68727b]">
              {labels.shippingCopy}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
