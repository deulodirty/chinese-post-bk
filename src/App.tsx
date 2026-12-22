import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

const paths = {
  post: "M3 7h18v11H3z M3 7l9 6 9-6 M3 18l6-7m12 7-6-7",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-9 12a3 3 0 0 0 6 0",
  scan: "M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M7 12h10",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 1 1 4 2.8c-.7.3-1 1-1 2.2m0 3h.01",
  wallet:
    "M20 8V5a2 2 0 0 0-2-2L5 6a2 2 0 0 0-2 2m0 0a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm18 3h-5a2.5 2.5 0 0 0 0 5h5m-5-2.5h.01",
  card: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 5h20M6 15h4",
  eye: "M2 12s3.7-6 10-6 10 6 10 6-3.7 6-10 6-10-6-10-6Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  off: "m3 3 18 18M10 6.2a12 12 0 0 1 2-.2c6.3 0 10 6 10 6a17 17 0 0 1-3 3.4M6.2 7.7A17 17 0 0 0 2 12s3.7 6 10 6a11 11 0 0 0 4.3-.9",
  right: "m9 6 6 6-6 6",
  left: "m15 6-6 6 6 6",
  down: "m6 9 6 6 6-6",
  cash: "M3 5h18v14H3zM7 9h10m-2 5h-4m0 0 2-2m-2 2 2 2",
  history: "M4 8a9 9 0 1 1-1 8M3 3v6h6m3-2v5l3 2",
  plus: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 8v8m-4-4h8",
  swap: "M3 7h17m0 0-4-4m4 4-4 4m5 6H4m0 0 4-4m-4 4 4 4",
  receipt:
    "M5 3l2 2 2-2 3 2 3-2 2 2 2-2v18l-2-2-2 2-3-2-3 2-2-2-2 2Zm4 6h6m-6 4h6",
  box: "m12 3 9 5v8l-9 5-9-5V8l9-5ZM3 8l9 5 9-5m-9 5v8M7.5 5.5l9 5",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  shield: "m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5l8-3Zm-3 10 2 2 4-4",
  check: "m5 12 4 4L19 6",
  close: "m6 6 12 12M6 18 18 6",
  search: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-2 4 6 6",
  key: "M15.5 15a6.5 6.5 0 1 0-6.2-8.4L3 13v5h5v-3h3l1.6-1.6M17 8h.01",
  settings:
    "m10 3-.7 2.5-1.8 1-2.5-.7L3 9l1.8 1.8v2.4L3 15l2 3.2 2.5-.7 1.8 1L10 21h4l.7-2.5 1.8-1 2.5.7 2-3.2-1.8-1.8v-2.4L21 9l-2-3.2-2.5.7-1.8-1L14 3z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
} as const;
type IconName = keyof typeof paths;

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === "more" ? 3.5 : 1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={paths[name]} />
    </svg>
  );
}

const nav = [
  { id: "home", label: "帳戶", icon: "account" },
  { id: "transfer", label: "轉帳", icon: "transfer" },
  { id: "bills", label: "繳費", icon: "bill" },
  { id: "mail", label: "郵務", icon: "mail" },
  { id: "more", label: "更多", icon: "more" },
] as const;
type NavIconName = (typeof nav)[number]["icon"];

function NavIcon({ name }: { name: NavIconName }) {
  const shared = "fill-current";
  if (name === "account") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 36" className="h-8 w-10">
        <path
          className={shared}
          d="M6 7h28a6 6 0 0 1 6 6v17a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V13a6 6 0 0 1 6-6Z"
        />
        <path
          d="M7 3h25a5 5 0 0 1 5 4H7a4 4 0 0 1 0-4Z"
          fill="currentColor"
          opacity=".72"
        />
        <path d="M6 7.5h31" stroke="white" strokeWidth="1.5" opacity=".8" />
        <text
          x="20"
          y="28"
          textAnchor="middle"
          fill="white"
          fontSize="18"
          fontWeight="700"
        >
          $
        </text>
      </svg>
    );
  }
  if (name === "transfer") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 36" className="h-8 w-10">
        <path
          className={shared}
          d="M6 3h18a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5H14l-7 7 1-7H6a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z"
          opacity=".86"
        />
        <path
          className={shared}
          d="M25 14h14a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-5l-6 4 1-4h-4a5 5 0 0 1-5-5v-4h1a8 8 0 0 0 8-8v-2Z"
          stroke="#faf8e9"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <text
          x="15"
          y="19"
          textAnchor="middle"
          fill="white"
          fontSize="15"
          fontWeight="700"
        >
          $
        </text>
      </svg>
    );
  }
  if (name === "bill") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 36" className="h-8 w-10">
        <rect className={shared} x="6" y="1" width="35" height="35" rx="6" />
        <rect
          x="17"
          y="9"
          width="14"
          height="12"
          rx="1"
          fill="white"
          opacity=".95"
        />
        <path d="M24 11v8M20 15h8" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="16" cy="28" r="3" fill="white" />
        <circle cx="25" cy="28" r="3" fill="white" />
        <circle cx="34" cy="28" r="3" fill="white" />
      </svg>
    );
  }
  if (name === "mail") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 36" className="h-8 w-10">
        <path className={shared} d="m4 11 8-7h7l5-4 5 4h7l8 7v23H4V11Z" />
        <path
          d="m5 14 19 13 19-13"
          fill="none"
          stroke="white"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M14 10h20v9H14z" fill="white" />
        <path
          d="M18 13.5h12M18 17h9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 48 36" className="h-8 w-10">
      <circle cx="10" cy="18" r="6" className={shared} />
      <circle cx="24" cy="18" r="6" className={shared} />
      <circle cx="38" cy="18" r="6" className={shared} />
    </svg>
  );
}
type View =
  | (typeof nav)[number]["id"]
  | "savings"
  | "visa"
  | "notices"
  | "login";
type ModalType =
  | "help"
  | "scan"
  | "cash"
  | "edit"
  | "promo"
  | "visa-settings"
  | null;
type Transaction = {
  id: string;
  title: string;
  date: Date;
  amount: number;
  detail: string;
  pending?: boolean;
};
type TransferMode = "臺幣轉帳" | "手機轉帳" | "預約紀錄";
const transferModes: TransferMode[] = ["臺幣轉帳", "手機轉帳", "預約紀錄"];
const noticeTabs = ["個人化", "系統", "優惠"] as const;
const formatMoney = (value: number) =>
  new Intl.NumberFormat("en-TW").format(value);
const dateOptions = { timeZone: "Asia/Taipei" } as const;
const dateLabel = (date: Date) =>
  new Intl.DateTimeFormat("zh-TW", {
    ...dateOptions,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
const monthLabel = (date: Date) =>
  new Intl.DateTimeFormat("zh-TW", {
    ...dateOptions,
    year: "numeric",
    month: "long",
  }).format(date);
const ago = (days: number) => new Date(Date.now() - days * 86400000);
const visaCycleDate = new Date(Date.UTC(2026, 11, 21));
const visaCardMask = "414720******2462";
const savingsAccountMask = "004101****2350";
const savingsRows: Transaction[] = [
  {
    id: "s2",
    title: "自動扣繳",
    date: ago(3),
    amount: -680,
    detail: "示範扣款・電信費",
  },
  {
    id: "s3",
    title: "郵局提款",
    date: ago(5),
    amount: -1000,
    detail: "示範提款・郵局 ATM",
  },
  {
    id: "s1",
    title: "跨行轉入",
    date: ago(1),
    amount: 3200,
    detail: "示範入帳・轉入帳戶末四碼 2350",
  },
];
const visaRows: Transaction[] = [
  {
    id: "v1",
    title: "PChome 24h 購物",
    date: visaCycleDate,
    amount: -680,
    detail: "示範交易・PChome 線上商城",
    pending: true,
  },
  {
    id: "v2",
    title: "家樂福量販",
    date: new Date(Date.UTC(2026, 11, 19)),
    amount: -527,
    detail: "示範交易・家樂福臺北門市",
  },
  {
    id: "v3",
    title: "IKEA 線上購物",
    date: new Date(Date.UTC(2026, 11, 15)),
    amount: -1108,
    detail: "示範交易・IKEA 線上商店",
  },
  {
    id: "v4",
    title: "蝦皮購物",
    date: new Date(Date.UTC(2026, 11, 11)),
    amount: -168,
    detail: "示範交易・蝦皮商城",
  },
  {
    id: "v5",
    title: "MUJI 無印良品",
    date: new Date(Date.UTC(2026, 11, 8)),
    amount: -249,
    detail: "示範交易・無印良品門市",
  },
  {
    id: "v6",
    title: "全聯福利中心",
    date: new Date(Date.UTC(2026, 11, 4)),
    amount: -196,
    detail: "示範交易・全聯臺北門市",
  },
  {
    id: "v7",
    title: "7-ELEVEN",
    date: new Date(Date.UTC(2026, 11, 1)),
    amount: -127,
    detail: "示範交易・便利商店採買",
  },
  {
    id: "v8",
    title: "誠品生活",
    date: new Date(Date.UTC(2026, 10, 28)),
    amount: -320,
    detail: "示範交易・誠品生活松菸店",
  },
  {
    id: "v9",
    title: "momo 購物網",
    date: new Date(Date.UTC(2026, 10, 20)),
    amount: -460,
    detail: "示範交易・momo 線上購物",
  },
  {
    id: "v10",
    title: "大潤發",
    date: new Date(Date.UTC(2026, 10, 12)),
    amount: -285,
    detail: "示範交易・大潤發臺北門市",
  },
  {
    id: "v11",
    title: "Nike 官方商店",
    date: new Date(Date.UTC(2026, 10, 3)),
    amount: -720,
    detail: "示範交易・Nike 線上商店",
  },
];
const notices = [
  ...visaRows.map((row) => ({
    id: `notice-${row.id}`,
    tab: "個人化",
    tag: "VISA",
    date: row.date,
    title: "郵政 VISA 金融卡消費通知",
    body: `您的 VISA 金融卡（末四碼 2462）於 ${row.title} 消費新臺幣 ${formatMoney(Math.abs(row.amount))} 元。`,
  })),
  ...savingsRows.map((row) => ({
    id: `notice-${row.id}`,
    tab: "個人化",
    tag: "存簿",
    date: row.date,
    title: row.amount > 0 ? "存簿帳戶入帳通知" : "存簿帳戶扣款通知",
    body:
      row.amount > 0
        ? `您的存簿帳戶（末四碼 2350）已收到新臺幣 ${formatMoney(row.amount)} 元。`
        : `您的存簿帳戶（末四碼 2350）已扣除新臺幣 ${formatMoney(Math.abs(row.amount))} 元。`,
  })),
  {
    id: "n-system",
    tab: "系統",
    tag: "公告",
    date: ago(2),
    title: "帳戶安全提醒",
    body: "請勿向他人提供您的密碼或驗證碼。本介面僅供操作示範。",
  },
  {
    id: "n-offer",
    tab: "優惠",
    tag: "資訊",
    date: ago(3),
    title: "認識郵局電子服務",
    body: "在行動郵局查看帳戶、消費明細及郵務服務。此訊息僅供示範。",
  },
];

const panel =
  "rounded-[5px] border border-line bg-white shadow-[0_3px_12px_#163d2110]";
const primary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-post px-5 py-2.5 font-bold text-white hover:bg-[#10522d]";

function IconButton({
  icon,
  label,
  onClick,
  pressed,
}: {
  icon: IconName;
  label: string;
  onClick: () => void;
  pressed?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      onClick={onClick}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-current/10"
    >
      <Icon name={icon} />
    </button>
  );
}

function Tile({
  icon,
  tone = "green",
}: {
  icon: IconName;
  tone?: "green" | "blue" | "gold";
}) {
  const colors = {
    green: "bg-[#e7f2e6] text-post",
    blue: "bg-[#e9eff7] text-[#234969]",
    gold: "bg-[#fbf0d8] text-[#775012]",
  };
  return (
    <span
      className={`grid size-11 shrink-0 place-items-center rounded-[13px] ${colors[tone]}`}
    >
      <Icon name={icon} />
    </span>
  );
}

function Shortcut({
  icon,
  label,
  subtitle,
  onClick,
  badge,
  compact = false,
}: {
  icon: IconName;
  label: string;
  subtitle?: string;
  onClick: () => void;
  badge?: string;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center px-4 text-left hover:bg-[#f6faf5] ${compact ? "min-h-[62px] gap-4 py-2.5" : "min-h-[68px] gap-3.5 py-3 sm:px-5"}`}
    >
      {compact ? (
        <span className="text-muted">
          <Icon name={icon} size={19} />
        </span>
      ) : (
        <Tile icon={icon} />
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-bold">{label}</span>
        {subtitle && (
          <span className="mt-0.5 block text-sm text-muted">{subtitle}</span>
        )}
      </span>
      {badge && (
        <span
          className={`px-2.5 py-1 text-xs font-bold ${compact ? "rounded-sm bg-linear-to-b from-[#d4e777] to-[#9db94e] text-[#253809]" : "rounded-full bg-[#e9f4cf] text-[#355415]"}`}
        >
          {badge}
        </span>
      )}
      {!compact && (
        <span className="text-muted">
          <Icon name="right" size={17} />
        </span>
      )}
    </button>
  );
}

function AccountCard({
  kind,
  total,
  hidden,
  toggle,
  open,
}: {
  kind: "savings" | "visa";
  total: number;
  hidden: boolean;
  toggle: () => void;
  open?: () => void;
}) {
  const visa = kind === "visa";
  return (
    <article
      className={`relative flex min-h-[76px] items-center gap-1.5 border border-[#e3e8df] bg-[#fefffc] pl-4 shadow-[0_2px_5px_#213e1e08] ${visa && open ? "rounded-[4px]" : "rounded-[11px]"} ${open ? "pr-1" : "pr-4"}`}
    >
      <h2 className="min-w-0 flex-1 text-[15px] font-extrabold">
        {visa ? "VISA" : "存簿"}
      </h2>
      <div className="shrink-0 text-right tabular-nums">
        <p className="text-sm font-semibold tracking-[.09em] text-muted">
          {visa ? visaCardMask : savingsAccountMask}
        </p>
        <div
          className={`flex items-center justify-end ${visa ? "text-[#8e4250]" : "text-post"}`}
        >
          <button
            type="button"
            aria-label={`${visa ? "本月消費" : "餘額"}顯示`}
            aria-pressed={!hidden}
            onClick={toggle}
            className="relative z-10 -my-2.5 flex size-11 shrink-0 items-center justify-end rounded-md pr-1.5"
          >
            <Icon name={hidden ? "off" : "eye"} size={18} />
          </button>
          <span className="text-xl leading-7 font-extrabold">
            {hidden ? "••••" : `$${formatMoney(total)}`}
          </span>
        </div>
      </div>
      {open && (
        <button
          type="button"
          aria-label={visa ? "查看 VISA 消費明細" : "查看存簿交易明細"}
          onClick={open}
          className="flex size-11 shrink-0 items-center justify-center rounded-sm text-post before:mr-2 before:h-9 before:w-px before:bg-line after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-post"
        >
          <Icon name="right" size={17} />
        </button>
      )}
    </article>
  );
}

function VisaSummary({
  total,
  hidden,
  toggle,
  settings,
}: {
  total: number;
  hidden: boolean;
  toggle: () => void;
  settings: () => void;
}) {
  const month = String(visaCycleDate.getUTCMonth() + 1).padStart(2, "0");
  return (
    <article className="flex min-h-[78px] items-center gap-1.5 rounded-[11px] border border-[#e3e8df] bg-[#fefffc] py-2 pl-4 pr-1 shadow-[0_2px_5px_#213e1e08]">
      <div className="mr-auto flex flex-col items-start">
        <h2 className="text-[15px] font-extrabold">VISA</h2>
        <span className="-ml-2.5 -mt-1 -mb-2 text-muted">
          <IconButton
            icon="settings"
            label="VISA 卡片設定"
            onClick={settings}
          />
        </span>
      </div>
      <div className="text-right text-sm leading-5 tabular-nums">
        <p className="font-bold tracking-[.09em]">{visaCardMask}</p>
        <p className="text-muted">{month}月消費金額</p>
        <p className="text-base leading-5 font-extrabold text-[#8e4250]">
          {hidden ? "••••" : formatMoney(total)}
        </p>
      </div>
      <div className="flex items-center text-post before:h-6 before:w-px before:bg-line">
        <IconButton
          icon={hidden ? "off" : "eye"}
          label="本月消費金額顯示"
          pressed={!hidden}
          onClick={toggle}
        />
      </div>
    </article>
  );
}

function PromoArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 155 104"
      className="pointer-events-none absolute -right-2 bottom-0 w-[115px] sm:right-2 sm:w-[150px]"
    >
      <circle cx="104" cy="57" r="48" fill="#d6e8bf" />
      <circle
        cx="104"
        cy="57"
        r="38"
        fill="none"
        stroke="#a8c797"
        strokeDasharray="3 5"
      />
      <path
        d="M67 73c-9-5-19-6-28-2m26 9c-12-5-22-3-30 1m36 7c-11-2-20 0-27 5m80-75 2-7m6 11 7-4"
        fill="none"
        stroke="#638d60"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <g transform="rotate(-12 99 54)">
        <rect x="74" y="17" width="48" height="76" rx="9" fill="#1f6843" />
        <rect x="78" y="21" width="40" height="67" rx="6" fill="#fbfff5" />
        <path
          d="M94 25h8"
          stroke="#1f6843"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="98" cy="54" r="14" fill="#dfeeca" />
        <path
          d="M89 49h18v11H89zm0 0 9 6 9-6"
          fill="none"
          stroke="#216844"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M91 76h14"
          stroke="#92b68c"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      <circle cx="125" cy="76" r="11" fill="#f4ce6e" />
      <path
        d="m121 76 3 3 5-6"
        fill="none"
        stroke="#405d33"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Dialog({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-[24px] border border-line bg-white p-0 text-ink shadow-2xl backdrop:bg-[#102d20]/55"
    >
      <div className="p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 id="dialog-title" className="text-xl font-bold">
            {title}
          </h2>
          <IconButton icon="close" label="關閉" onClick={close} />
        </div>
        {children}
      </div>
    </dialog>
  );
}

function Segments<T extends string>({
  values,
  selected,
  onChange,
  label,
}: {
  values: readonly T[];
  selected: T;
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex gap-1 border-b border-line px-[28px] pb-1.5"
    >
      {values.map((value) => (
        <button
          key={value}
          type="button"
          aria-pressed={selected === value}
          onClick={() => onChange(value)}
          className={`min-h-11 flex-1 border-b-[3px] px-1 text-sm font-bold ${value === selected ? "border-post text-post" : "border-transparent text-muted hover:text-post"}`}
        >
          {value}
        </button>
      ))}
    </div>
  );
}

function Details({
  kind,
  rows,
}: {
  kind: "savings" | "visa";
  rows: Transaction[];
}) {
  const [offset, setOffset] = useState(0);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [pendingOnly, setPendingOnly] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const visa = kind === "visa";
  const current = visaCycleDate;
  const picked = new Date(
    Date.UTC(current.getUTCFullYear(), current.getUTCMonth() + offset, 15),
  );
  const month =
    offset === 0
      ? "最近交易"
      : `${String(picked.getUTCMonth() + 1).padStart(2, "0")}月`;
  const transactionDate = (date: Date) => {
    if (!visa) return dateLabel(date);
    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const year = String(date.getUTCFullYear()).slice(-2);
    return `${day}/${month}/${year}`;
  };
  const visible = rows.filter(
    (row) =>
      (!visa || offset === 0 || monthLabel(row.date) === monthLabel(picked)) &&
      (!pendingOnly || row.pending) &&
      `${row.title} ${transactionDate(row.date)} ${dateLabel(row.date)} ${Math.abs(row.amount)}`.includes(
        query.trim(),
      ),
  );
  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);
  const columns = "grid-cols-[5.5rem_minmax(0,1fr)_auto] gap-2.5";
  return (
    <section
      aria-label="交易明細"
      className="rounded-[11px] border border-[#e3e8df] bg-[#fefffc]"
    >
      {visa ? (
        <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-1 rounded-t-[11px] bg-[#f3f7ee] px-2 py-1.5">
          <button
            ref={searchButton}
            type="button"
            aria-label="搜尋交易"
            aria-expanded={searchOpen}
            aria-controls="visa-transaction-search"
            className="grid size-11 place-items-center rounded-full text-post hover:bg-post/10"
            onClick={() => {
              setSearchOpen(!searchOpen);
              if (searchOpen) setQuery("");
            }}
          >
            <Icon name="search" size={21} />
          </button>
          <div className="flex items-center text-muted">
            <IconButton
              icon="left"
              label="上個月"
              onClick={() => setOffset((previous) => previous - 1)}
            />
            <span
              aria-live="polite"
              title={monthLabel(picked)}
              className="text-sm font-bold tabular-nums"
            >
              {month}
            </span>
            {offset < 0 && (
              <IconButton
                icon="right"
                label="下個月"
                onClick={() => setOffset((previous) => previous + 1)}
              />
            )}
          </div>
          <button
            type="button"
            aria-pressed={pendingOnly}
            onClick={() => setPendingOnly(!pendingOnly)}
            className="group min-h-11 rounded-full px-0.5 text-sm font-bold text-post"
          >
            <span
              className={`block rounded-full px-2 py-1 shadow-sm group-hover:bg-[#e2efdd] ${pendingOnly ? "bg-[#d5e9cf]" : "bg-[#fefffc]"}`}
            >
              未請款紀錄
            </span>
          </button>
        </div>
      ) : (
        <h2 className="px-4 pt-3 text-lg font-bold">交易明細</h2>
      )}
      <div
        id={visa ? "visa-transaction-search" : undefined}
        hidden={visa && !searchOpen}
        className="px-3 pt-2"
      >
        <label className="flex items-center gap-2 rounded-md border border-line bg-[#f8faf7] px-3 text-muted">
          <Icon name="search" size={19} />
          <input
            ref={searchRef}
            className="min-h-11 w-full min-w-0 text-sm text-ink"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (visa && event.key === "Escape") {
                setSearchOpen(false);
                setQuery("");
                searchButton.current?.focus();
              }
            }}
            placeholder="搜尋交易名稱、日期或金額"
            aria-label="搜尋交易"
          />
        </label>
      </div>
      <div
        className={`grid ${columns} px-3.5 py-3 text-sm font-bold text-muted`}
      >
        <span>交易日</span>
        <span>交易說明</span>
        <span className="pr-5">金額</span>
      </div>
      <div aria-label="交易列表">
        {visible.length ? (
          visible.map((row) => (
            <div key={row.id} className="border-b border-line last:border-0">
              <button
                type="button"
                aria-expanded={expanded === row.id}
                onClick={() => setExpanded(expanded === row.id ? null : row.id)}
                className={`grid min-h-14 w-full ${columns} items-center px-3.5 py-2 text-left text-sm hover:bg-[#f6faf5]`}
              >
                <span className="tabular-nums text-muted">
                  {transactionDate(row.date)}
                </span>
                <span className="font-bold">{row.title}</span>
                <span
                  className={`flex items-center gap-1 font-bold tabular-nums ${row.amount > 0 ? "text-post" : "text-[#8e4250]"}`}
                >
                  {!visa && (row.amount > 0 ? "+" : "−")}
                  {formatMoney(Math.abs(row.amount))}
                  <span
                    className={`text-post ${expanded === row.id ? "rotate-180" : ""}`}
                  >
                    <Icon name="down" size={15} />
                  </span>
                </span>
              </button>
              {expanded === row.id && (
                <p className="px-3.5 pb-3 text-sm text-muted">
                  {row.detail}
                  {row.pending ? "・未請款" : ""}
                </p>
              )}
            </div>
          ))
        ) : (
          <p className="py-8 text-center text-sm text-muted">
            沒有符合條件的交易。
          </p>
        )}
      </div>
    </section>
  );
}

type DemoTransfer = {
  amount: number;
  mode: TransferMode;
  recipient: string;
  date: string;
  scheduled: boolean;
};
const transferInput =
  "min-h-11 w-full min-w-0 rounded-[3px] border border-[#d2d9d0] bg-[#e9ede7] px-2.5 text-sm text-ink";

function TransferRow({
  id,
  label,
  children,
  note,
}: {
  id: string;
  label: string;
  children: ReactNode;
  note?: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <label
          htmlFor={id}
          className="w-[35%] shrink-0 text-sm font-semibold text-muted"
        >
          {label}
        </label>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
      {note && (
        <div className="ml-[calc(35%+0.5rem)] mt-1 text-sm text-muted">
          {note}
        </div>
      )}
    </div>
  );
}

function TransferSelect({
  id,
  children,
  value,
  onChange,
  describedBy,
}: {
  id: string;
  children: ReactNode;
  value?: string;
  onChange?: (value: string) => void;
  describedBy?: string;
}) {
  return (
    <div className="relative text-post">
      <select
        id={id}
        aria-describedby={describedBy}
        className={`${transferInput} appearance-none pr-8`}
        value={value}
        onChange={
          onChange ? (event) => onChange(event.target.value) : undefined
        }
      >
        {children}
      </select>
      <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
        <Icon name="down" size={17} />
      </span>
    </div>
  );
}

function Transfer({
  balance,
  onTransfer,
  scheduled,
  headingRef,
}: {
  balance: number;
  onTransfer: (transfer: DemoTransfer) => void;
  scheduled: DemoTransfer[];
  headingRef: React.Ref<HTMLHeadingElement>;
}) {
  const [mode, setMode] = useState<TransferMode>("臺幣轉帳");
  const [amount, setAmount] = useState("");
  const [step, setStep] = useState<"form" | "review" | "done">("form");
  const [error, setError] = useState("");
  const [recipient, setRecipient] = useState("0088");
  const [recipientPicker, setRecipientPicker] = useState(false);
  const [dateOffset, setDateOffset] = useState("0");
  const dateFor = (offset: string) => dateLabel(ago(-Number(offset)));
  const date = dateFor(dateOffset);
  const isScheduled = dateOffset !== "0";
  function review(event: FormEvent) {
    event.preventDefault();
    const amountValue = Number(amount);
    if (
      !Number.isSafeInteger(amountValue) ||
      amountValue < 1 ||
      amountValue > balance
    ) {
      setError("請輸入不超過可用餘額的正整數金額。");
      return;
    }
    setError("");
    setStep("review");
  }
  return (
    <section className="rounded-[5px] border border-[#dce3d9] bg-[#fefffc]">
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="px-4 pt-3 text-center text-base font-extrabold"
      >
        轉帳
      </h1>
      <Segments
        values={transferModes}
        selected={mode}
        label="轉帳類型"
        onChange={(value) => {
          setMode(value);
          setStep("form");
          setError("");
        }}
      />
      {mode === "預約紀錄" ? (
        scheduled.length ? (
          <ul className="divide-y divide-line px-4">
            {scheduled.map((item, index) => (
              <li
                key={`${item.date}-${index}`}
                className="flex flex-wrap justify-between gap-2 py-4 text-sm"
              >
                <span>
                  {item.date}・末四碼 {item.recipient}
                </span>
                <strong className="text-post">
                  NT$ {formatMoney(item.amount)}
                </strong>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-4 py-8 text-center text-sm text-muted">
            沒有示範預約紀錄。
          </p>
        )
      ) : step === "form" ? (
        <form className="space-y-3.5 p-4" onSubmit={review}>
          <TransferRow
            id="transfer-source"
            label="轉出帳號"
            note={
              <span id="transfer-balance">
                可用餘額：{formatMoney(balance)}
              </span>
            }
          >
            <TransferSelect id="transfer-source" describedBy="transfer-balance">
              <option>{savingsAccountMask}</option>
            </TransferSelect>
          </TransferRow>
          {mode === "臺幣轉帳" && (
            <TransferRow id="transfer-bank" label="轉入銀行">
              <input
                id="transfer-bank"
                className={transferInput}
                value="700 中華郵政"
                readOnly
              />
            </TransferRow>
          )}
          <TransferRow
            id="transfer-recipient"
            label={mode === "手機轉帳" ? "收款手機" : "轉入帳號"}
            note={
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setRecipientPicker(true)}
                  className="group flex min-h-11 items-center rounded-lg text-sm font-bold text-post"
                >
                  <span className="rounded-full bg-[#edf6e8] px-2.5 py-1 shadow-sm group-hover:bg-[#dcefd8]">
                    選擇常用／約定
                  </span>
                </button>
              </div>
            }
          >
            <input
              id="transfer-recipient"
              className={transferInput}
              value={
                mode === "手機轉帳"
                  ? `09•• •• ${recipient}`
                  : `000000000${recipient}`
              }
              readOnly
            />
          </TransferRow>
          <TransferRow id="transfer-amount" label="轉帳金額">
            <input
              id="transfer-amount"
              className={transferInput}
              inputMode="numeric"
              value={amount}
              onChange={(event) =>
                setAmount(event.target.value.replace(/\D/g, ""))
              }
              placeholder="輸入示範金額"
              required
            />
          </TransferRow>
          <TransferRow id="transfer-date" label="轉帳日期">
            <TransferSelect
              id="transfer-date"
              value={dateOffset}
              onChange={setDateOffset}
            >
              {["0", "1", "2"].map((offset) => {
                const [year, month, day] = dateFor(offset).split("/");
                return (
                  <option
                    key={offset}
                    value={offset}
                  >{`${Number(year) - 1911}/${month}/${day}(${offset === "0" ? "即時" : "預約"})`}</option>
                );
              })}
            </TransferSelect>
          </TransferRow>
          <p className="text-sm text-[#8e4250]">
            請確認收款帳號、姓名及轉帳金額是否正確。
          </p>
          {error && (
            <p role="alert" className="text-sm text-[#8e4250]">
              {error}
            </p>
          )}
          <button className={`${primary} w-full`} type="submit">
            下一步
          </button>
        </form>
      ) : step === "review" ? (
        <div className="space-y-4 p-4">
          <h2
            tabIndex={-1}
            ref={(node) => {
              node?.focus();
            }}
            className="text-lg font-bold"
          >
            確認示範轉帳
          </h2>
          <p>收款人：示範收款人（末四碼 {recipient}）</p>
          <p>
            轉帳日期：{date}（{isScheduled ? "預約" : "即時"}）
          </p>
          <p>
            轉帳金額：<strong>NT$ {formatMoney(Number(amount))}</strong>
          </p>
          <p className="text-sm text-muted">
            {isScheduled
              ? "預約只會加入本次預覽的紀錄，不會扣款。"
              : "此操作只會更新本次預覽的示範餘額。"}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className="min-h-12 rounded-xl border border-line font-bold text-post"
              onClick={() => setStep("form")}
            >
              返回修改
            </button>
            <button
              type="button"
              className={primary}
              onClick={() => {
                onTransfer({
                  amount: Number(amount),
                  mode,
                  recipient,
                  date,
                  scheduled: isScheduled,
                });
                setStep("done");
              }}
            >
              確認轉帳
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3 p-4 text-center">
          <div className="flex justify-center">
            <Tile icon="check" />
          </div>
          <h2 role="status" className="text-xl font-bold">
            {isScheduled ? "示範預約已建立" : "示範轉帳完成"}
          </h2>
          <p className="text-muted">
            {isScheduled
              ? "可在「預約紀錄」查看，尚未扣除示範餘額。"
              : `NT$ ${formatMoney(Number(amount))} 已從示範餘額扣除。`}
          </p>
          <button
            type="button"
            className={primary}
            onClick={() => {
              setStep("form");
              setAmount("");
            }}
          >
            再做一筆示範
          </button>
        </div>
      )}
      {recipientPicker && (
        <Dialog
          title="選擇常用／約定收款人"
          close={() => setRecipientPicker(false)}
        >
          <div className="space-y-2">
            {["0088", "0099"].map((number) => (
              <button
                key={number}
                type="button"
                aria-pressed={recipient === number}
                className="min-h-11 w-full rounded-md border border-line px-3 text-left text-sm font-bold text-post hover:bg-[#edf6e8]"
                onClick={() => {
                  setRecipient(number);
                  setRecipientPicker(false);
                }}
              >
                示範收款人・末四碼 {number}
              </button>
            ))}
          </div>
        </Dialog>
      )}
    </section>
  );
}

const titles: Record<View, string> = {
  home: "帳戶總覽",
  savings: "存簿儲金",
  visa: "VISA 金融卡",
  transfer: "轉帳",
  notices: "通知",
  bills: "繳費",
  mail: "郵務",
  more: "更多服務",
  login: "帳戶登入",
};

export default function App() {
  const [view, setView] = useState<View>("home");
  const [modal, setModal] = useState<ModalType>(null);
  const [hidden, setHidden] = useState({ savings: false, visa: false });
  const [transfers, setTransfers] = useState<Transaction[]>([]);
  const [scheduled, setScheduled] = useState<DemoTransfer[]>([]);
  const [noticeTab, setNoticeTab] =
    useState<(typeof noticeTabs)[number]>("個人化");
  const [read, setRead] = useState<string[]>([]);
  const [extras, setExtras] = useState<Array<"bills" | "mail">>([]);
  const [service, setService] = useState("");
  const titleRef = useRef<HTMLHeadingElement>(null);
  const initial = useRef(true);
  const balance = 453.45 + transfers.reduce((sum, row) => sum + row.amount, 0);
  const spend = -visaRows
    .filter(
      (row) =>
        row.date.getUTCFullYear() === visaCycleDate.getUTCFullYear() &&
        row.date.getUTCMonth() === visaCycleDate.getUTCMonth(),
    )
    .reduce((sum, row) => sum + row.amount, 0);
  const unread = notices.filter((notice) => !read.includes(notice.id)).length;
  const go = (next: View) => {
    setService("");
    setView(next);
  };
  useEffect(() => {
    if (initial.current) {
      initial.current = false;
      return;
    }
    window.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
  }, [view]);

  const renderAccount = (kind: "savings" | "visa") => (
    <AccountCard
      kind={kind}
      total={kind === "savings" ? balance : spend}
      hidden={hidden[kind]}
      toggle={() => setHidden({ ...hidden, [kind]: !hidden[kind] })}
      open={view === "home" ? () => go(kind) : undefined}
    />
  );
  const active =
    view === "savings" || view === "visa"
      ? "home"
      : view === "login"
        ? "more"
        : view;
  const modalTitles = {
    help: "使用說明",
    scan: "掃碼服務",
    cash: "無卡提款",
    edit: "加入功能",
    promo: "郵政數位服務",
    "visa-settings": "VISA 卡片設定",
  };

  return (
    <div
      className="min-h-dvh bg-[#e9eee7] sm:bg-[radial-gradient(ellipse_at_top,#dce9d9_0%,#edf1eb_60%)] sm:px-6 sm:pt-7"
      lang="zh-Hant-TW"
    >
      <div className="mx-auto flex h-dvh max-w-[420px] flex-col overflow-hidden bg-[#e9ede6] shadow-[0_10px_65px_#173d2822] sm:h-[calc(100dvh-28px)] sm:rounded-t-[18px]">
        <header className="relative isolate shrink-0 overflow-hidden border-b border-[#72a267] bg-linear-to-b from-[#226d27] to-[#287528] text-white sm:rounded-t-[18px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 560 180"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
          >
            <path
              d="M0 114c88 0 106 56 225 43 130-14 206-52 335-31v54H0Z"
              fill="#56992e"
              fillOpacity=".33"
            />
            <path
              d="M0 169c145-17 194 8 318-9 90-12 145-31 242-19v39H0Z"
              fill="#80aa37"
              fillOpacity=".18"
            />
          </svg>
          <div aria-hidden="true" className="h-7" />
          <div className="flex min-h-[54px] items-center justify-between gap-1 px-3">
            {view !== "home" ? (
              <IconButton
                icon="left"
                label="返回帳戶總覽"
                onClick={() => go("home")}
              />
            ) : null}
            <div className="ml-auto flex items-center">
              {(
                [
                  {
                    icon: "key",
                    label: "使用說明",
                    action: () => setModal("help"),
                  },
                  {
                    icon: "scan",
                    label: "掃碼服務",
                    action: () => setModal("scan"),
                  },
                  {
                    icon: "bell",
                    label: `通知，${unread} 則未讀`,
                    action: () => go("notices"),
                  },
                ] as const
              ).map(({ icon, label, action }) => (
                <button
                  key={icon}
                  type="button"
                  aria-label={label}
                  title={label}
                  onClick={action}
                  className="group relative grid size-11 place-items-center rounded-full"
                >
                  <span className="grid size-6 place-items-center rounded-full bg-[#f1f8df] text-[#26672b] group-hover:bg-white">
                    <Icon name={icon} size={16} />
                  </span>
                  {icon === "bell" && unread > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute right-[4px] bottom-[4px] grid min-w-4 h-4 place-items-center rounded-full border border-white bg-[#b34133] px-1 text-[9px] leading-none font-bold text-white"
                    >
                      {unread > 99 ? "99+" : unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </header>

        <main className="relative min-h-0 flex-1 space-y-4 overflow-y-auto px-4 pt-3 pb-5">
          {view !== "transfer" && (
            <h1
              tabIndex={-1}
              ref={titleRef}
              className={
                view === "home" || view === "visa" || view === "notices"
                  ? "sr-only"
                  : "px-1 text-center text-xl font-extrabold"
              }
            >
              {titles[view]}
            </h1>
          )}
          {view === "home" && (
            <>
              <section aria-label="我的帳戶" className="space-y-4">
                {renderAccount("savings")}
                {renderAccount("visa")}
              </section>
              <section aria-label="常用功能">
                <div className="divide-y divide-[#dce3d9] rounded-t-[4px] border border-[#dce3d9] bg-[#fefffc]">
                  <Shortcut
                    icon="settings"
                    label="無卡提款"
                    badge="最新功能"
                    compact
                    onClick={() => setModal("cash")}
                  />
                  <Shortcut
                    icon="settings"
                    label="交易紀錄"
                    compact
                    onClick={() => go("savings")}
                  />
                  {extras.map((extra) => (
                    <Shortcut
                      key={extra}
                      icon={extra === "bills" ? "receipt" : "box"}
                      label={titles[extra]}
                      compact
                      onClick={() => go(extra)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setModal("edit")}
                  className="mt-px flex min-h-[62px] w-full items-center gap-4 border border-dashed border-[#bacabc] bg-[#f6f9ef] px-4 text-sm font-bold text-muted hover:bg-[#fefffc]"
                >
                  <Icon name="plus" size={20} /> 加入功能
                </button>
              </section>
              <button
                type="button"
                onClick={() => setModal("promo")}
                className="relative isolate min-h-[66px] w-full overflow-hidden rounded-sm border border-[#d8e5cb] bg-linear-to-r from-[#f7f2c8] to-[#dceccc] py-2 pr-[100px] pl-4 text-left text-[#204c31] hover:border-post"
              >
                <span className="block text-xs font-extrabold tracking-[.17em]">
                  POST APP
                </span>
                <span className="mt-1 flex items-center gap-1 text-sm font-extrabold">
                  郵政服務，一手掌握 <Icon name="right" size={15} />
                </span>
                <PromoArt />
              </button>
            </>
          )}

          {view === "visa" && (
            <div>
              <div className="sticky top-0 z-10 -mx-4 bg-[#e9ede6] px-4 pt-3">
                <VisaSummary
                  total={spend}
                  hidden={hidden.visa}
                  toggle={() =>
                    setHidden((old) => ({ ...old, visa: !old.visa }))
                  }
                  settings={() => setModal("visa-settings")}
                />
                <div aria-hidden="true" className="grid h-9 place-items-center">
                  <span className="size-1.5 rounded-full bg-muted" />
                </div>
              </div>
              <Details kind="visa" rows={visaRows} />
            </div>
          )}
          {view === "savings" && (
            <>
              {renderAccount(view)}
              <Details kind="savings" rows={[...transfers, ...savingsRows]} />
            </>
          )}
          {view === "transfer" && (
            <Transfer
              balance={balance}
              headingRef={titleRef}
              scheduled={scheduled}
              onTransfer={({
                amount,
                mode,
                recipient,
                date,
                scheduled: isScheduled,
              }) => {
                if (isScheduled) {
                  setScheduled((rows) => [
                    { amount, mode, recipient, date, scheduled: true },
                    ...rows,
                  ]);
                  return;
                }
                setTransfers((rows) => [
                  {
                    id: `transfer-${rows.length}`,
                    title:
                      mode === "手機轉帳" ? "示範手機轉帳" : "示範臺幣轉帳",
                    date: new Date(),
                    amount: -amount,
                    detail: `示範收款人・末四碼 ${recipient}`,
                  },
                  ...rows,
                ]);
              }}
            />
          )}

          {view === "notices" && (
            <section
              aria-label="通知列表"
              className="rounded-[11px] border border-[#e3e8df] bg-[#fefffc] px-4 pb-1 pt-3"
            >
              <div className="mb-1 flex flex-col items-center gap-1 text-post">
                <Icon name="bell" size={20} />
                <p className="font-bold text-ink">通知</p>
              </div>
              <Segments
                values={noticeTabs}
                selected={noticeTab}
                onChange={setNoticeTab}
                label="通知分類"
              />
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="text-sm text-muted">{unread} 則未讀</span>
                <button
                  type="button"
                  onClick={() => setRead(notices.map((notice) => notice.id))}
                  disabled={!unread}
                  className="min-h-11 rounded-lg px-2 text-sm font-bold text-post hover:bg-[#eef3ec] disabled:text-muted"
                >
                  全部標為已讀
                </button>
              </div>
              <div className="divide-y divide-line border-t border-line">
                {notices
                  .filter((notice) => notice.tab === noticeTab)
                  .map((notice) => (
                    <article key={notice.id} className="py-4">
                      <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
                        <span className="rounded-md bg-[#fbf0d8] px-2 py-1 text-xs font-bold text-[#775012]">
                          {notice.tag}
                        </span>
                        {dateLabel(notice.date)}
                        {!read.includes(notice.id) && (
                          <span className="rounded-full bg-[#e7f2e6] px-2 py-1 text-xs font-bold text-post">
                            未讀
                          </span>
                        )}
                      </div>
                      <h2 className="mt-2 font-bold">{notice.title}</h2>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {notice.body}
                      </p>
                      {!read.includes(notice.id) && (
                        <button
                          type="button"
                          onClick={() => setRead((ids) => [...ids, notice.id])}
                          className="mt-1 min-h-11 rounded-lg px-2 text-sm font-bold text-post hover:bg-[#eef3ec]"
                        >
                          標為已讀
                        </button>
                      )}
                    </article>
                  ))}
              </div>
            </section>
          )}

          {view === "more" && (
            <section
              aria-label="更多服務選項"
              className={`${panel} divide-y divide-line overflow-hidden`}
            >
              <Shortcut
                icon="key"
                label="帳戶登入示範"
                onClick={() => go("login")}
              />
              <Shortcut
                icon="bell"
                label="通知中心"
                onClick={() => go("notices")}
              />
              <Shortcut
                icon="plus"
                label="管理常用功能"
                onClick={() => setModal("edit")}
              />
              <Shortcut
                icon="help"
                label="使用說明"
                onClick={() => setModal("help")}
              />
            </section>
          )}
          {view === "login" && (
            <section className={`${panel} space-y-4 p-5`}>
              <Tile icon="key" />
              <h2 className="text-lg font-bold">使用示範帳戶</h2>
              <p className="text-muted">
                不需要身分證字號、使用者代號或密碼。此介面不連接中華郵政。
              </p>
              <button
                type="button"
                className={primary}
                onClick={() => go("home")}
              >
                進入示範帳戶
              </button>
            </section>
          )}
          {(view === "bills" || view === "mail") && (
            <section
              className={`${panel} divide-y divide-line overflow-hidden`}
            >
              {(view === "bills"
                ? ["電費查詢", "水費查詢"]
                : ["郵件查詢", "郵局據點"]
              ).map((label) => (
                <Shortcut
                  key={label}
                  label={label}
                  icon={view === "bills" ? "receipt" : "box"}
                  onClick={() => setService(label)}
                />
              ))}
              {service && (
                <div role="status" className="space-y-1 bg-[#f6faf5] p-5">
                  <h2 className="font-bold">{service}｜示範</h2>
                  <p className="text-sm text-muted">
                    {service === "郵件查詢"
                      ? "示範郵件：配送中"
                      : service === "郵局據點"
                        ? "示範據點：臺北郵局"
                        : `示範帳單：NT$ ${service === "電費查詢" ? "680" : "240"}（未繳費）`}
                    。不會連線查詢或進行付款。
                  </p>
                </div>
              )}
            </section>
          )}
          {view !== "visa" && (
            <p className="flex items-start justify-center gap-1.5 px-1 text-center text-sm leading-snug text-muted">
              <Icon name="shield" size={17} />{" "}
              提醒您：請妥善保管帳戶、密碼及驗證碼，切勿提供予他人。
            </p>
          )}
        </main>

        <nav
          aria-label="主要導覽"
          className="z-20 shrink-0 grid grid-cols-5 border-t border-[#e2e3d4] bg-[#faf8e9] px-1 pt-1 pb-[max(6px,env(safe-area-inset-bottom))]"
        >
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={active === item.id ? "page" : undefined}
              onClick={() => go(item.id)}
              className={`flex min-h-[60px] flex-col items-center justify-center gap-0.5 rounded-xl text-sm font-bold hover:bg-[#f3f7f0] ${active === item.id ? "text-post" : "text-[#898887]"}`}
            >
              <span
                className={`grid h-7 w-11 place-items-center rounded-full ${active === item.id ? "bg-[#e2f0dc]" : ""}`}
              >
                <NavIcon name={item.icon} />
              </span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      {modal && (
        <Dialog title={modalTitles[modal]} close={() => setModal(null)}>
          {modal === "visa-settings" ? (
            <div className="space-y-3">
              <label className="flex min-h-12 items-center justify-between gap-3 rounded-md border border-line px-3 text-sm font-bold">
                顯示本月消費金額
                <input
                  type="checkbox"
                  className="size-5 accent-post"
                  checked={!hidden.visa}
                  onChange={(event) =>
                    setHidden((old) => ({
                      ...old,
                      visa: !event.target.checked,
                    }))
                  }
                />
              </label>
              <button
                type="button"
                className={primary}
                onClick={() => setModal(null)}
              >
                完成
              </button>
            </div>
          ) : modal === "edit" ? (
            <div className="space-y-3">
              <p className="text-sm text-muted">選擇要顯示在帳戶首頁的捷徑。</p>
              {(["bills", "mail"] as const).map((extra) => (
                <label
                  key={extra}
                  className="flex min-h-12 cursor-pointer items-center justify-between rounded-xl border border-line px-3 font-bold"
                >
                  {titles[extra]}
                  <input
                    type="checkbox"
                    className="size-5 accent-post"
                    checked={extras.includes(extra)}
                    onChange={() =>
                      setExtras((old) =>
                        old.includes(extra)
                          ? old.filter((item) => item !== extra)
                          : [...old, extra],
                      )
                    }
                  />
                </label>
              ))}
              <button
                type="button"
                className={primary}
                onClick={() => setModal(null)}
              >
                完成
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="leading-relaxed text-muted">
                {modal === "help"
                  ? "這是非官方互動原型。您可以查看示範存簿及 VISA 明細、模擬轉帳及管理通知。重新整理後，示範資料會恢復初始狀態。"
                  : modal === "scan"
                    ? "這是掃碼入口的介面示範，不會開啟相機，也不會讀取 QR Code。"
                    : modal === "cash"
                      ? "此頁展示無卡提款入口。原型不會產生提款序號，也不會連線到 ATM。"
                      : "您可以在同一個介面查看帳戶、模擬轉帳與瀏覽郵務服務。所有資料均為示範。"}
              </p>
              <button
                type="button"
                className={primary}
                onClick={() => {
                  if (modal === "promo") go("mail");
                  setModal(null);
                }}
              >
                {modal === "promo" ? "探索郵務服務" : "知道了"}
              </button>
            </div>
          )}
        </Dialog>
      )}
    </div>
  );
}
