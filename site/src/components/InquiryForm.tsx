import type { ReactNode } from "react";

export const inputCls =
  "w-full border border-line bg-paper px-3.5 py-3 text-[0.9375rem] text-ink outline-none transition-colors duration-150 placeholder:text-muted/60 focus:border-brand";

const labelCls = "mb-2 block text-[0.8125rem] font-semibold text-ink";

/** 라벨 + 필수 표시 래퍼 */
export function Field({
  id,
  label,
  required = false,
  className = "",
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  className?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label className={labelCls} htmlFor={id}>
        {label}
        {required && (
          <span className="ml-1 text-brand" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-[0.75rem] leading-[1.6] text-muted">{hint}</p>}
    </div>
  );
}

/** 개인정보 동의 체크박스 */
export function PrivacyConsent({
  id,
  label,
  desc,
}: {
  id: string;
  label: string;
  desc: string;
}) {
  return (
    <div className="border border-line bg-surface p-5" style={{ borderRadius: "3px" }}>
      <label className="flex items-start gap-3 text-[0.875rem] font-semibold text-ink">
        <input
          id={id}
          name={id}
          type="checkbox"
          required
          className="mt-[3px] h-4 w-4 shrink-0 accent-[#0a3d91]"
        />
        <span>
          {label}
          <span className="ml-1 text-brand" aria-hidden="true">
            *
          </span>
        </span>
      </label>
      <p className="mt-2.5 pl-7 text-[0.75rem] leading-[1.7] text-muted">{desc}</p>
    </div>
  );
}
