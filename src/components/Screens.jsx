import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ease } from "./ui";

/* Rebuilt interfaces of the restaurant management system, drawn with demo data.
   Each screen is laid out at a fixed design size and scaled to fit its slot. */

export function Scaled({ width, height, children, className = "" }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={ref} className={`relative w-full ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width, height, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

function VegMark({ veg = true }) {
  return (
    <span
      className={`inline-flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-[3px] border-[1.5px] ${
        veg ? "border-[#2f8a4c]" : "border-[#b5442f]"
      }`}
      aria-hidden="true"
    >
      <span className={`h-[6px] w-[6px] rounded-full ${veg ? "bg-[#2f8a4c]" : "bg-[#b5442f]"}`} />
    </span>
  );
}

/* ---------------- Guest QR menu (phone) ---------------- */
export function GuestScreen() {
  const items = [
    { name: "Paneer Tikka", note: "Smoky, mint chutney", price: 280, qty: 2, veg: true },
    { name: "Hara Bhara Kebab", note: "Spinach and peas", price: 220, qty: 0, veg: true },
    { name: "Chicken 65", note: "Curry leaves, chilli", price: 320, qty: 0, veg: false },
    { name: "Masala Papad", note: "Onion, tomato", price: 90, qty: 1, veg: true },
  ];
  return (
    <div className="flex h-full w-full flex-col bg-rms-ivory font-sans text-rms-ink">
      <div className="flex items-center justify-between px-5 pb-3 pt-7">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rms-forest font-display text-[15px] font-semibold text-rms-ivory">
            D
          </span>
          <div className="leading-tight">
            <div className="text-[15px] font-semibold">Demo Kitchen</div>
            <div className="text-[11px] text-rms-mute">Dine in</div>
          </div>
        </div>
        <span className="rounded-full bg-rms-forest px-3 py-1 text-[12px] font-medium text-rms-ivory">Table 7</span>
      </div>

      <div className="mx-5 flex h-9 items-center gap-2 rounded-xl bg-rms-paper px-3 text-[12px] text-rms-mute ring-1 ring-rms-rule">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        Search the menu
      </div>

      <div className="mt-3 flex gap-2 px-5 text-[12px]">
        {["Starters", "Mains", "Breads", "Drinks"].map((c, i) => (
          <span
            key={c}
            className={`rounded-full px-3 py-1.5 ${i === 0 ? "bg-rms-ink text-rms-ivory" : "bg-rms-paper text-rms-ink ring-1 ring-rms-rule"}`}
          >
            {c}
          </span>
        ))}
      </div>

      <div className="mx-5 mt-3 rounded-2xl bg-rms-terracotta px-4 py-3 text-rms-paper">
        <div className="text-[11px] opacity-90">Tonight&apos;s special</div>
        <div className="font-display text-[17px] font-semibold leading-tight">Dal Makhani, slow-cooked overnight</div>
      </div>

      <motion.ul className="mt-2 flex-1 px-5" variants={list} initial="hidden" animate="show">
        {items.map((it) => (
          <motion.li key={it.name} variants={item} className="flex items-center gap-3 border-b border-rms-rule py-3">
            <VegMark veg={it.veg} />
            <div className="min-w-0 flex-1 leading-tight">
              <div className="text-[14px] font-medium">{it.name}</div>
              <div className="text-[11px] text-rms-mute">{it.note}</div>
              <div className="mt-1 text-[13px] font-medium tabular">₹{it.price}</div>
            </div>
            {it.qty ? (
              <span className="flex items-center gap-2.5 rounded-lg bg-rms-forest px-2.5 py-1 text-[13px] font-medium text-rms-ivory tabular">
                <span>−</span>
                {it.qty}
                <span>+</span>
              </span>
            ) : (
              <span className="rounded-lg px-3 py-1 text-[12px] font-semibold text-rms-forest ring-1 ring-rms-forest">Add</span>
            )}
          </motion.li>
        ))}
      </motion.ul>

      <div className="mx-5 mb-3 flex items-center gap-2 rounded-xl bg-rms-paper px-3 py-2 text-[11px] ring-1 ring-rms-rule">
        <span className="h-2 w-2 rounded-full bg-[#d99a2b]" aria-hidden="true" />
        <span className="font-medium">Paneer Tikka</span>
        <span className="text-rms-mute">is being prepared</span>
      </div>

      <motion.div
        className="mx-4 mb-6 flex items-center justify-between rounded-2xl bg-rms-forest px-4 py-3.5 text-rms-ivory"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease, delay: 0.5 }}
      >
        <div className="leading-tight">
          <div className="text-[11px] opacity-80">3 items</div>
          <div className="text-[16px] font-semibold tabular">₹650</div>
        </div>
        <span className="rounded-xl bg-rms-ivory px-4 py-2 text-[13px] font-semibold text-rms-forest">Place order</span>
      </motion.div>
    </div>
  );
}

/* ---------------- Kitchen display (TV) ---------------- */
function useTicker(start) {
  const [s, setS] = useState(start);
  useEffect(() => {
    const id = setInterval(() => setS((v) => v + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function Ticket({ table, kind, start, state, items, fresh }) {
  const time = useTicker(start);
  const tone = {
    ok: { head: "bg-[#2e6b45]", ring: "ring-[#2e6b45]" },
    warn: { head: "bg-[#a77a1f]", ring: "ring-[#a77a1f]" },
    late: { head: "bg-[#a63d2e]", ring: "ring-[#a63d2e]" },
  }[state];
  return (
    <motion.div
      variants={item}
      className={`flex flex-col overflow-hidden rounded-xl bg-[#1d2a20] ring-1 ${tone.ring} ${fresh ? "shadow-[0_0_0_3px_rgba(242,193,78,0.35)]" : ""}`}
    >
      <div className={`flex items-center justify-between px-3.5 py-2.5 text-white ${tone.head}`}>
        <div className="leading-tight">
          <div className="text-[18px] font-bold">{table}</div>
          <div className="text-[11px] opacity-85">{kind}</div>
        </div>
        <div className={`font-mono text-[18px] font-medium tabular ${state === "late" ? "ticket-late" : ""}`}>{time}</div>
      </div>
      <ul className="flex-1 space-y-2 px-3.5 py-3 text-[14px] text-[#e8eee9]">
        {items.map((it) => (
          <li key={it.n} className="flex items-start gap-2">
            <span className="w-6 font-semibold tabular text-[#f2c14e]">{it.q}×</span>
            <span className="flex-1">
              {it.n}
              {it.note && <span className="block text-[11px] text-[#9fb3a4]">{it.note}</span>}
            </span>
            {it.done && <span className="text-[11px] text-[#7fd69a]">ready</span>}
          </li>
        ))}
      </ul>
      <div className="grid grid-cols-2 gap-2 px-3.5 pb-3.5">
        <span className="rounded-lg bg-[#2a3a2e] py-2 text-center text-[12px] font-semibold text-[#e8eee9]">Start all</span>
        <span className="rounded-lg bg-[#e8eee9] py-2 text-center text-[12px] font-semibold text-[#142017]">Ready</span>
      </div>
    </motion.div>
  );
}

export function KitchenScreen() {
  return (
    <div className="flex h-full w-full flex-col bg-rms-deep p-5 font-sans text-[#e8eee9]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-[22px] font-semibold">Kitchen</span>
          <span className="text-[13px] text-[#9fb3a4]">Main station</span>
        </div>
        <div className="flex items-center gap-2 text-[12px]">
          <span className="rounded-full bg-[#2a3a2e] px-3 py-1">New 1</span>
          <span className="rounded-full bg-[#2a3a2e] px-3 py-1">Preparing 3</span>
          <span className="rounded-full bg-[#2a3a2e] px-3 py-1">Ready 2</span>
          <span className="ml-2 font-mono text-[14px] tabular text-[#9fb3a4]">8:42 PM</span>
        </div>
      </div>
      <motion.div className="grid flex-1 grid-cols-4 gap-3" variants={list} initial="hidden" animate="show">
        <Ticket
          table="T7"
          kind="Dine in"
          start={14}
          state="ok"
          fresh
          items={[
            { q: 2, n: "Paneer Tikka", note: "Less spicy" },
            { q: 1, n: "Masala Papad" },
          ]}
        />
        <Ticket
          table="T3"
          kind="Dine in"
          start={412}
          state="warn"
          items={[
            { q: 1, n: "Dal Makhani" },
            { q: 4, n: "Butter Naan", done: true },
            { q: 1, n: "Jeera Rice" },
          ]}
        />
        <Ticket
          table="Parcel"
          kind="Counter, #18"
          start={835}
          state="late"
          items={[
            { q: 2, n: "Veg Biryani" },
            { q: 1, n: "Raita" },
          ]}
        />
        <Ticket
          table="T11"
          kind="Rooftop"
          start={96}
          state="ok"
          items={[
            { q: 1, n: "Chicken 65" },
            { q: 2, n: "Fresh Lime Soda", note: "One sweet, one salted" },
          ]}
        />
      </motion.div>
    </div>
  );
}

/* ---------------- Waiter app (phone) ---------------- */
export function WaiterScreen() {
  const tables = [
    { t: "T1", s: "free" },
    { t: "T2", s: "seated" },
    { t: "T3", s: "seated" },
    { t: "T4", s: "free" },
    { t: "T5", s: "bill" },
    { t: "T6", s: "free" },
    { t: "T7", s: "ready" },
    { t: "T8", s: "seated" },
    { t: "T9", s: "free" },
    { t: "T10", s: "calling" },
    { t: "T11", s: "seated" },
    { t: "T12", s: "free" },
  ];
  const style = {
    free: "bg-rms-paper text-rms-mute ring-1 ring-rms-rule",
    seated: "bg-rms-sage/40 text-rms-ink",
    ready: "bg-rms-terracotta text-rms-paper",
    bill: "bg-rms-gold text-rms-ink",
    calling: "bg-rms-forest text-rms-ivory",
  };
  const label = { free: "Free", seated: "Seated", ready: "Food ready", bill: "Bill asked", calling: "Calling" };
  return (
    <div className="relative flex h-full w-full flex-col bg-rms-ivory font-sans text-rms-ink">
      <div className="px-5 pb-3 pt-7">
        <div className="text-[11px] text-rms-mute">Hi Ravi</div>
        <div className="font-display text-[22px] font-semibold leading-tight">Your floor</div>
        <div className="mt-3 flex gap-2 text-[12px]">
          <span className="rounded-full bg-rms-ink px-3 py-1.5 text-rms-ivory">Ground floor</span>
          <span className="rounded-full bg-rms-paper px-3 py-1.5 ring-1 ring-rms-rule">Rooftop</span>
        </div>
      </div>

      <motion.div
        className="mx-4 rounded-2xl bg-rms-forest p-4 text-rms-ivory shadow-[0_12px_30px_-12px_rgba(20,32,23,0.6)]"
        initial={{ y: -40, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.35 }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-rms-gold">Order ready</span>
          <span className="text-[11px] opacity-70">just now</span>
        </div>
        <div className="mt-1 text-[17px] font-semibold">Table 7, ground floor</div>
        <div className="text-[12px] opacity-80">2 Paneer Tikka, 1 Masala Papad</div>
        <div className="mt-3 flex gap-2">
          <span className="flex-1 rounded-lg bg-rms-ivory py-2 text-center text-[12px] font-semibold text-rms-forest">Picked up</span>
          <span className="rounded-lg px-3 py-2 text-[12px] ring-1 ring-rms-ivory/40">Later</span>
        </div>
      </motion.div>

      <motion.div className="mt-4 grid grid-cols-3 gap-2.5 px-4" variants={list} initial="hidden" animate="show">
        {tables.map(({ t, s }) => (
          <motion.div
            key={t}
            variants={item}
            className={`flex h-[66px] flex-col justify-between rounded-xl p-2.5 ${style[s]}`}
          >
            <span className="text-[15px] font-semibold">{t}</span>
            <span className="text-[10px] font-medium leading-tight">{label[s]}</span>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-auto grid grid-cols-4 border-t border-rms-rule bg-rms-paper px-2 pb-5 pt-2 text-center text-[10px] text-rms-mute">
        {["Floor", "Orders", "Alerts", "Me"].map((n, i) => (
          <span key={n} className={i === 0 ? "font-semibold text-rms-forest" : ""}>
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Owner dashboard (laptop) ---------------- */
function QR({ size = 84 }) {
  // A decorative QR-like matrix (not scannable): finder squares plus a seeded pattern.
  const n = 21;
  const cells = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const inFinder = (x, y) => (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!inFinder(x, y) && rnd() > 0.52) cells.push([x, y]);
  const finder = (x, y) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="currentColor" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="rgb(var(--rms-paper))" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="currentColor" />
    </g>
  );
  return (
    <svg viewBox={`0 0 ${n} ${n}`} width={size} height={size} className="text-rms-ink" shapeRendering="crispEdges" aria-hidden="true">
      {cells.map(([x, y]) => (
        <rect key={`${x}.${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
      ))}
      {finder(0, 0)}
      {finder(14, 0)}
      {finder(0, 14)}
    </svg>
  );
}

export function OwnerScreen() {
  const bars = [12, 18, 9, 7, 14, 26, 38, 44, 35, 22];
  const hours = ["12", "1", "2", "3", "5", "7", "8", "9", "10", "11"];
  const max = Math.max(...bars);
  return (
    <div className="flex h-full w-full bg-rms-ivory font-sans text-rms-ink">
      <aside className="flex w-[168px] flex-col bg-rms-forest px-3 py-5 text-[12.5px] text-rms-ivory/80">
        <div className="mb-6 flex items-center gap-2 px-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rms-ivory font-display text-[13px] font-semibold text-rms-forest">
            D
          </span>
          <span className="font-semibold text-rms-ivory">Demo Kitchen</span>
        </div>
        {["Overview", "Live orders", "Menu", "Tables", "Bookings", "QR cards", "Reports", "Customers", "Staff", "Settings"].map((n, i) => (
          <span key={n} className={`rounded-lg px-2.5 py-2 ${i === 0 ? "bg-rms-ivory/10 font-medium text-rms-ivory" : ""}`}>
            {n}
          </span>
        ))}
      </aside>

      <div className="flex flex-1 gap-4 p-5">
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[12px] text-rms-mute">Today, so far</div>
              <div className="font-display text-[24px] font-semibold leading-tight">Good evening</div>
            </div>
            <span className="rounded-full bg-rms-paper px-3 py-1.5 text-[11px] ring-1 ring-rms-rule">Business day ends 4 AM</span>
          </div>

          <motion.div className="grid grid-cols-4 gap-3" variants={list} initial="hidden" animate="show">
            {[
              ["Sales", "₹48,250"],
              ["Orders", "62"],
              ["Average bill", "₹778"],
              ["Live tables", "9 of 14"],
            ].map(([k, v]) => (
              <motion.div key={k} variants={item} className="rounded-xl bg-rms-paper p-3 ring-1 ring-rms-rule">
                <div className="text-[11px] text-rms-mute">{k}</div>
                <div className="mt-1 text-[18px] font-semibold tabular">{v}</div>
              </motion.div>
            ))}
          </motion.div>

          <div className="flex-1 rounded-xl bg-rms-paper p-4 ring-1 ring-rms-rule">
            <div className="mb-3 flex items-center justify-between text-[12px]">
              <span className="font-medium">Sales by hour</span>
              <span className="text-rms-mute">Demo data</span>
            </div>
            <div className="flex h-[170px] items-end gap-2.5">
              {bars.map((b, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                  <motion.div
                    className={`w-full origin-bottom rounded-t-md ${i === 7 ? "bg-rms-terracotta" : "bg-rms-forest/80"}`}
                    style={{ height: `${(b / max) * 150}px` }}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.8, ease, delay: 0.2 + i * 0.04 }}
                  />
                  <span className="text-[10px] text-rms-mute tabular">{hours[i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          className="flex w-[230px] flex-col rounded-xl bg-rms-paper p-4 text-[12px] ring-1 ring-rms-rule"
          initial={{ x: 24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease, delay: 0.3 }}
        >
          <div className="text-center">
            <div className="font-display text-[15px] font-semibold">Demo Kitchen</div>
            <div className="text-[10px] text-rms-mute">GSTIN 08ABCDE1234F1Z5</div>
          </div>
          <div className="my-2.5 flex justify-between border-y border-dashed border-rms-rule py-1.5 text-[10.5px] text-rms-mute">
            <span>Bill 2026-0412</span>
            <span>Table 7</span>
          </div>
          {[
            ["2 Paneer Tikka", "560"],
            ["1 Masala Papad", "90"],
            ["1 Dal Makhani", "340"],
          ].map(([n, p]) => (
            <div key={n} className="flex justify-between py-0.5">
              <span>{n}</span>
              <span className="tabular">{p}</span>
            </div>
          ))}
          <div className="mt-2 space-y-0.5 border-t border-dashed border-rms-rule pt-2 text-[11px] text-rms-mute">
            <div className="flex justify-between">
              <span>CGST 2.5%</span>
              <span className="tabular">24.75</span>
            </div>
            <div className="flex justify-between">
              <span>SGST 2.5%</span>
              <span className="tabular">24.75</span>
            </div>
          </div>
          <div className="mt-1.5 flex justify-between text-[15px] font-semibold">
            <span>Total</span>
            <span className="tabular">₹1,040</span>
          </div>
          <div className="mt-3 flex flex-col items-center gap-1">
            <QR size={78} />
            <span className="text-[10px] text-rms-mute">Pay by UPI</span>
          </div>
          <span className="mt-auto rounded-lg bg-[#1f7a46] py-2 text-center text-[12px] font-semibold text-white">Send on WhatsApp</span>
        </motion.div>
      </div>
    </div>
  );
}

export const screens = {
  guest: { Component: GuestScreen, w: 340, h: 700, device: "phone" },
  kitchen: { Component: KitchenScreen, w: 960, h: 540, device: "tv" },
  waiter: { Component: WaiterScreen, w: 340, h: 700, device: "phone" },
  owner: { Component: OwnerScreen, w: 960, h: 600, device: "laptop" },
};

/** A screen in a plain frame: rounded bezel only, no drawn browser or OS chrome. */
export function DeviceFrame({ k, className = "" }) {
  const { Component, w, h, device } = screens[k];
  const phone = device === "phone";
  return (
    <div className={className}>
      <div
        className={`overflow-hidden bg-[#050505] p-[6px] ring-1 ring-line-strong shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ${
          phone ? "rounded-[40px] p-[8px]" : "rounded-[18px]"
        }`}
      >
        <div className={`overflow-hidden ${phone ? "rounded-[32px]" : "rounded-[12px]"}`}>
          <Scaled width={w} height={h}>
            <Component />
          </Scaled>
        </div>
      </div>
    </div>
  );
}
