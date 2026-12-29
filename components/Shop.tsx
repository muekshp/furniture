import panelImages from "../panels.json";
import { panelLabels, panelTargets } from "../data";
import Head from "next/head";
import React, { useState, useEffect, createContext, useContext } from "react";
import {
  Menu,
  Search,
  ShoppingCart,
  CircleUserRound,
  Heart,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  ArrowRight,
  TrendingUp,
  Wallet,
  Video,
  Truck,
  LayoutGrid,
  Tag,
  Trash2,
  Package,
  Phone,
  Mail,
  X,
  MapPin,
  Maximize,
  Share2,
  Pencil,
  ShieldCheck,
  Calendar,
  User,
  SlidersHorizontal,
  LogOut,
  MoreVertical,
  MessageCircle,
  Plus,
  Ruler,
  Droplet,
  Layers,
  Scissors,
  RotateCcw,
} from "lucide-react";
import {
  Product,
  products,
  gingham,
  wardPath,
  login,
  category,
  cats,
  cards,
  cardCats,
  nav,
  cols,
  detail,
  img,
  money,
  sub,
  mattresses,
} from "../data";
type Line = { id: string; label: string; qty: number };
type Session = {
  pin: string;
  fav: string[];
  cart: Line[];
  recent: string[];
  orders: number[];
};
const empty: Session = { pin: "", fav: [], cart: [], recent: [], orders: [] };
const C = createContext({
  data: empty,
  update: (change: Partial<Session>) => {},
  open: (what: string) => {},
  say: (msg: string) => {},
  pop: "",
  path: "",
  query: new URLSearchParams(),
});
const useShop = () => useContext(C);
const find = (id: string) => products.find((p) => p.id === id) || gingham;
function Pic({
  id,
  alt = "",
  className = "",
}: {
  id: string;
  alt?: string;
  className?: string;
}) {
  return <img src={img(id)} alt={alt} className={className} />;
}
function Logo({ mini = false }) {
  return (
    <a
      href="/"
      aria-label="Wakefit"
      className={"logo " + (mini ? "mini" : "")}
    />
  );
}
export default function Shop({ path }: { path: string }) {
  const [data, set] = useState(empty),
    [pop, open] = useState(""),
    [msg, say] = useState(""),
    [query, setQuery] = useState(new URLSearchParams());
  const update = (change: Partial<Session>) => {
    const next = { ...data, ...change };
    set(next);
    try {
      localStorage.setItem("wf-preview", JSON.stringify(next));
    } catch {}
  };
  useEffect(() => {
    let saved = empty;
    try {
      saved = JSON.parse(localStorage.getItem("wf-preview") || "null") || empty;
    } catch {}
    const qs = new URLSearchParams(location.search);
    setQuery(qs);
    if (path === wardPath || path === "product") {
      const id = path === wardPath ? "gingham" : find(qs.get("id") || "").id;
      saved = {
        ...saved,
        recent: [id, ...saved.recent.filter((x) => x !== id)].slice(0, 12),
      };
    }
    set(saved);
    try {
      localStorage.setItem("wf-preview", JSON.stringify(saved));
    } catch {}
  }, [path]);
  useEffect(() => {
    if (!msg) return;
    let h = setTimeout(() => say(""), 2400);
    return () => clearTimeout(h);
  }, [msg]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") open(pop === "browse" ? "menu" : "");
    };
    document.addEventListener("keydown", esc);
    document.body.style.overflow = pop ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [pop]);
  const product = path === wardPath ? gingham : find(query.get("id") || "");
  return (
    <C.Provider value={{ data, update, pop, open, say, path, query }}>
      <Head>
        <title>
          {(path === wardPath ? gingham.name : path || "Furniture Online") +
            " | Wakefit Demo"}
        </title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <svg className="absolute w-0 h-0" aria-hidden>
        <filter id="logo" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 .94 0 0 0 0 .51 0 0 0 0 .49 1.55 0 0 0 -.5"
          />
        </filter>
      </svg>
      {path === "login" ? (
        <Login />
      ) : (
        <>
          {path.startsWith("account/") ? (
            <AccountHeader />
          ) : path === "cart" || path === "checkout" ? (
            <CartHeader />
          ) : (
            <Header />
          )}
          <main>
            {!path ? (
              <Home />
            ) : path === "all-products" ? (
              <Directory />
            ) : path === wardPath || path === "product" ? (
              <ProductPage key={product.id} p={product} />
            ) : [
                "mattress",
                "wardrobes",
                "bed",
                "chair",
                "bedding",
                "sofa-set",
                "category",
                "search",
                "wishlist",
              ].includes(path) ? (
              <Listing key={query.toString()} />
            ) : path.startsWith("account/") ? (
              <Account />
            ) : (
              <Other />
            )}
          </main>
          <Footer />
        </>
      )}
      {pop && pop !== "zoom" && (
        <div
          className={"shade " + pop}
          onMouseDown={(e) => {
            if (e.currentTarget === e.target) open("");
          }}
        >
          <div
            className="window"
            role="dialog"
            aria-modal="true"
            aria-label={pop}
          >
            {!["menu", "browse", "search"].includes(pop) && (
              <button
                className="close"
                aria-label="Close"
                onClick={() => open("")}
              >
                <X size={15} />
              </button>
            )}
            {pop === "search" ? (
              <SearchBox />
            ) : pop === "menu" || pop === "browse" ? (
              <Drawer />
            ) : pop === "pin" ? (
              <Pin />
            ) : pop.startsWith("categories-") ? (
              <CategoryBox />
            ) : pop === "filters" ? (
              <div id="filter-modal" />
            ) : (
              <Info />
            )}
          </div>
        </div>
      )}
      {msg && <div className="toast">{msg}</div>}
    </C.Provider>
  );
}
function Header() {
  const { open, path, data } = useShop(),
    [active, show] = useState(-1),
    [small, shrink] = useState(false),
    [word, rotate] = useState(0);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") show(-1);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  const pd = path === wardPath || path === "product",
    all = path === "all-products";
  useEffect(() => {
    let fn = () => shrink(scrollY > 80);
    window.addEventListener("scroll", fn);
    let timer = setInterval(() => rotate((x) => (x + 1) % 6), 3000);
    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", fn);
    };
  }, []);
  const toolbar = (
    <>
      <button aria-label="Menu" onClick={() => open("menu")}>
        <Menu size={26} strokeWidth={1.6} />
      </button>
      <Logo mini={!!path || small} />
      <button
        className="searchBtn"
        aria-label="Search"
        onClick={() => open("search")}
      >
        <Search size={20} />
        {!path && !small && (
          <span>
            Search for{" "}
            {
              ["Mattress", "Bed", "Sofa", "Pillow", "Wardrobe", "Protector"][
                word
              ]
            }
          </span>
        )}
      </button>
    </>
  );
  const cart = (
    <a aria-label="Cart" className="relative" href="/cart">
      <ShoppingCart size={21} fill="currentColor" />
      {!!data.cart.length && (
        <small className="absolute -right-2 -top-2 bg-orange-500 px-1 rounded-full">
          {data.cart.reduce((n, x) => n + x.qty, 0)}
        </small>
      )}
    </a>
  );
  return (
    <header
      className={
        (pd ? "pd " : all ? "directory " : "") +
        (path ? "inner" : small ? "inner scrolled" : "homehead")
      }
      onMouseLeave={() => show(-1)}
    >
      {!pd && (
        <a href="/alloffers" className="promo">
          Use code <b>LIVING (till 17th Dec)</b> to Get up to 59% off +
          Additional 11% off with bank offers.
        </a>
      )}
      {!path && !small && (
        <div className="toolbar" onMouseEnter={() => show(-1)}>
          {toolbar}
          <a aria-label="Account" href="/account/profile">
            <CircleUserRound size={21} />
          </a>
          {cart}
        </div>
      )}
      {
        <div className="navBar">
          {(path || small) && toolbar}
          <nav>
            {(all
              ? [
                  "Zense",
                  "Mattress",
                  "Bedroom",
                  "Living",
                  "Dining",
                  "Study",
                  "Furnishing",
                  "Kitchen",
                  "Decor",
                  "Essentials",
                  "Kids",
                  "Plus Series",
                  "Offers",
                ]
              : nav
            ).map((n, k) => {
              const i = all ? [0, 1, 3, 4, 6, 5, 8, 6, 7, 2, 9, 1, 0][k] : k;
              return (
                <button
                  key={n}
                  className={active === k ? "over" : ""}
                  onMouseEnter={() => {
                    if (window.matchMedia("(hover:hover)").matches) show(k);
                  }}
                  onFocus={() => show(k)}
                  onClick={() => {
                    if (all && k >= 12) open(n);
                    else show(k);
                  }}
                >
                  {!k && <small>{all ? "New" : "Sleep Tech"}</small>}
                  {n}
                </button>
              );
            })}
          </nav>
          {pd && <a href="/alloffers">Offers</a>}
          {(path || small) && cart}
          {active >= 0 && (
            <div
              className="mega"
              style={{
                left: active < 4 ? 0 : undefined,
                right: active >= 4 ? 0 : undefined,
              }}
            >
              {cols[
                all
                  ? [0, 1, 3, 4, 6, 5, 8, 6, 7, 2, 9, 1, 0][active]
                  : active
              ].map(([c, title, ...options]) => (
                <div key={title}>
                  <a href={category(+c)}>{title}</a>
                  {options.map((x) => (
                    <a key={x} href={sub(c, x, title)}>
                      {x}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      }
    </header>
  );
}
function Drawer() {
  let { pop, open, data } = useShop(),
    [idx, set] = useState(1),
    [section, toggle] = useState("");
  if (pop === "browse")
    return (
      <>
        <button
          className="flex items-center gap-4 h-[74px] px-7 text-lg font-semibold"
          onClick={() => open("menu")}
        >
          <ArrowLeft /> Categories
        </button>
        <div className="flex bg-[#eee] min-h-screen text-xs">
          <div className="w-[76px] shrink-0 border-r">
            {nav.map(
              (n, i) =>
                i > 0 && (
                  <button
                    key={n}
                    onClick={() => set(i)}
                    className={
                      "block w-full h-[85px] border-b " +
                      (idx === i
                        ? "bg-white border-r-2 border-r-violet-700"
                        : "")
                    }
                  >
                    <Pic
                      id={
                        [
                          "a20",
                          "n1",
                          "a28",
                          "a21",
                          "a24",
                          "a23",
                          "a27",
                          "a28",
                          "a30",
                          "a31",
                          "23-0",
                        ][i]
                      }
                      className="w-10 h-10 mx-auto rounded-md mb-1"
                    />
                    {n}
                  </button>
                ),
            )}
          </div>
          <div className="flex-1">
            {cols[idx].map(([c, n, ...options]) => (
              <div key={n}>
                <button
                  className="p-4 border-b border-neutral-300 text-left w-full font-medium"
                  onClick={() => toggle(section === n ? "" : n)}
                >
                  {n}
                </button>
                {section === n && (
                  <div className="p-4 grid gap-4 bg-white">
                    <a href={category(+c)}>View All</a>
                    {options.map((x) => (
                      <a key={x} href={sub(c, x, n)}>
                        {x}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </>
    );
  return (
    <>
      <div className="flex items-center bg-[#f1edf9] gap-2 text-[#382568] h-[72px] px-4">
        <CircleUserRound size={38} />
        <a href={login} className="mr-auto font-medium">
          My Account
          <br />
          <u>Log in</u>
        </a>
        <button onClick={() => open("pin")}>
          <MapPin className="inline" /> {data.pin || "Enter Pincode"}
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 px-3 mt-8 mb-4 text-[#382568]">
        {[<ShoppingCart />, <Package />, <Wallet />].map((icon, i) => (
          <a
            key={i}
            className="bg-[#f1edf9] p-2 flex flex-col items-center rounded gap-2"
            href={["/cart", login, login][i]}
          >
            {icon}
            {["My Cart", "My Orders", "Wallet"][i]}
          </a>
        ))}
      </div>
      {[
        "Browse Categories",
        "Zense - AI Sleep Solutions",
        "Live Shop",
        "Offers",
        "Bulk Orders",
        "Wishlist",
        "Blog",
        "Contact Us",
        "FAQs",
        "All Products",
      ].map((x, i) => {
        const Icon = [
          LayoutGrid,
          Package,
          Video,
          Tag,
          Package,
          Heart,
          Mail,
          Phone,
          Mail,
          LayoutGrid,
        ][i];
        return (
          <button
            key={x}
            className="flex items-center px-5 gap-3 h-12 w-full hover:bg-violet-50"
            onClick={() => {
              let route = [
                "",
                category(5),
                "",
                "/alloffers",
                "",
                "/wishlist",
                "",
                "",
                "/help",
                "/all-products",
              ][i];
              if (route) location.href = route;
              else open(!i ? "browse" : x);
            }}
          >
            <Icon size={20} />
            {x}
          </button>
        );
      })}
    </>
  );
}
function search(q: string) {
  return products.filter((p) =>
    (p.name + " " + cats[p.c]).toLowerCase().includes(
      q
        .trim()
        .toLowerCase()
        .replace(/^wakefit */, ""),
    ),
  );
}
function SearchBox() {
  const { open } = useShop(),
    [q, set] = useState(""),
    [more, reveal] = useState(false);
  return (
    <>
      <form className="flex items-center gap-2" action="/search">
        <button type="button" aria-label="Back" onClick={() => open("")}>
          <ArrowLeft size={18} />
        </button>
        <input
          autoFocus
          placeholder="Search for"
          className="min-w-0 flex-1 bg-[#e3dcfc] h-11 rounded border border-[#5439ad] px-4"
          name="q"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
        <button
          aria-label="Search products"
          className="bg-[#5132a9] text-white p-3 rounded ml-2"
        >
          <Search size={18} />
        </button>
      </form>
      <div className="grid md:grid-cols-[60%_40%] mt-12">
        <div className="md:pr-12 md:border-r">
          {!q && (
            <>
              <h3>Trending Searches</h3>
              <div className="flex flex-wrap gap-3 mt-4">
                {[
                  "Wardrobe",
                  "Sofa cum bed",
                  "Sofa",
                  "Office Chair",
                  "Mattress",
                  "Beds",
                  "Study Table",
                  "Curtain",
                ]
                  .slice(0, more ? 8 : 4)
                  .map((x) => (
                    <button
                      className="chip flex gap-2 items-center"
                      onClick={() => set(x)}
                      key={x}
                    >
                      <TrendingUp size={14} />
                      {x}
                    </button>
                  ))}
              </div>
              <button
                className="mt-4 mb-10 text-violet-600"
                onClick={() => reveal(!more)}
              >
                Show {more ? "Less" : "More"}...
              </button>
            </>
          )}
          <h3>{q ? "Search Results" : "Popular Products"}</h3>
          {(q
            ? search(q).slice(0, 8)
            : [find("s0"), find("p10"), gingham, mattresses[1], find("p4")]
          ).map((p) => (
            <a
              className="flex gap-3 p-3 items-center border rounded-lg bg-[#faf9ff] mt-3"
              key={p.id}
              href={detail(p)}
            >
              <Pic id={p.photo} className="w-16 h-16 object-cover rounded-md" />
              <span className="line-clamp-2">Wakefit {p.name}</span>
              <ArrowRight
                size={20}
                className="bg-violet-700 text-white rounded-full shrink-0 p-1 ml-auto"
              />
            </a>
          ))}
          {q && !search(q).length && (
            <p className="py-5">No matching products</p>
          )}
        </div>
        <div className="md:pl-9 bg-gradient-to-b from-white via-red-50 to-white">
          <h3>Popular Categories</h3>
          {["Mattress", "Beds", "Sofas", "Wardrobes"].map((n, i) => (
            <div className="mt-5" key={n}>
              <b>{n}</b>
              <div className="grid grid-cols-4 gap-3 text-center">
                {[
                  [
                    "Wakefit Mattress",
                    "Wakefit Plus Mattress",
                    "Mattress Protector",
                    "Dual Comfort Mattress",
                  ],
                  [
                    "Engineered Wood Bed",
                    "Sheesham Wood Bed",
                    "Teak Bed",
                    "Metal Bed",
                  ],
                  ["3 Seater", "2 Seater", "L Shape", "Recliner"],
                  ["4 Door", "3 Door", "2 Door", "With Mirror"],
                ][i].map((label, j) => {
                  const p = products.filter((x) => x.c === [0, 1, 3, 7][i])[j];
                  return (
                    <a key={label} href={detail(p)}>
                      <Pic
                        id={p.photo}
                        className="rounded-xl aspect-square object-cover mb-2"
                      />
                      {label}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
function Pin() {
  const { data, update, open, say } = useShop(),
    [v, set] = useState(data.pin);
  return (
    <>
      <Pic id="a36" className="w-full" />
      <form
        className="px-6 md:px-10 pt-4 pb-6"
        onSubmit={(e) => {
          e.preventDefault();
          update({ pin: v });
          open("");
          say("Delivery pincode updated");
        }}
      >
        <p className="text-base">
          <b>Enter your pincode</b> to check fastest
          <br />
          delivery option
        </p>
        <input
          type="text"
          inputMode="numeric"
          className="field mt-6"
          value={v}
          maxLength={6}
          placeholder="Pincode"
          onChange={(e) => set(e.target.value.replace(/\D/g, ""))}
        />
        <p className="text-xs m-4">We deliver across 12000+ cities</p>
        <button className="btn w-full" disabled={!/^[1-9]\d{5}$/.test(v)}>
          Confirm pincode
        </button>
      </form>
    </>
  );
}

function Hero() {
  let [n, set] = useState(0),
    [pause, hold] = useState(false);
  useEffect(() => {
    if (!pause) {
      let h = setInterval(() => set((x) => (x + 1) % 9), 6500);
      return () => clearInterval(h);
    }
  }, [pause]);
  return (
    <div
      className="hero"
      onMouseEnter={() => hold(true)}
      onMouseLeave={() => hold(false)}
    >
      <a
        href={
          [
            "/alloffers",
            "/mattress",
            "/bed",
            "/chair",
            "/sofa-set",
            category(14),
            category(16),
            "/wardrobes",
            category(5),
          ][n]
        }
      >
        <Pic id={"a" + n} alt="Living Made Easy Sale" />
      </a>
      <Arrows move={(d) => set((n + d + 9) % 9)} />
      <div className="absolute bottom-2 flex gap-2 justify-center w-full">
        {Array.from({ length: 9 }, (_, i) => (
          <button
            aria-label={"Banner " + (i + 1)}
            key={i}
            className={
              "rounded-full w-2 h-2 " + (i === n ? "bg-indigo-900" : "bg-white")
            }
            onClick={() => set(i)}
          />
        ))}
      </div>
    </div>
  );
}
function Arrows({ move }: { move: (d: number) => void }) {
  return (
    <>
      {[ChevronLeft, ChevronRight].map((I, i) => (
        <button
          key={i}
          aria-label={i ? "Next" : "Previous"}
          className={"arrow " + (i ? "right-4" : "left-4")}
          onClick={() => move(i ? 1 : -1)}
        >
          <I size={19} />
        </button>
      ))}
    </>
  );
}
function Countdown() {
  let [t, set] = useState(0);
  useEffect(() => {
    let tick = () =>
      set(
        Math.max(
          0,
          Math.floor(
            (Date.parse("2026-12-18T00:00:00+05:30") - Date.now()) / 1000,
          ),
        ),
      );
    tick();
    let h = setInterval(tick, 1000);
    return () => clearInterval(h);
  }, []);
  return (
    <div className="text-center">
      <strong className="text-lg font-semibold">Sale Ends In:</strong>
      <div className="flex gap-2 mt-1 items-baseline">
        {[86400, 3600, 60, 1].map((s, i) => (
          <React.Fragment key={s}>
            {i > 0 && <b className="text-red-600">:</b>}
            <div>
              <strong className="text-[#cb483c] text-2xl font-semibold">
                {String(Math.floor(t / s) % [100, 24, 60, 60][i]).padStart(
                  2,
                  "0",
                )}
              </strong>
              <div className="text-xs">
                {["Days", "Hrs", "Mins", "Secs"][i]}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
function Rail({ children }: { children: React.ReactNode }) {
  let ref = React.useRef<HTMLDivElement>(null);
  return (
    <div className="rail">
      <div ref={ref} className="strip">
        {children}
      </div>
      <Arrows
        move={(d) =>
          ref.current?.scrollBy({
            left: d * ref.current.clientWidth * 0.75,
            behavior: "smooth",
          })
        }
      />
    </div>
  );
}
function CategoryBox() {
  const { pop } = useShop();
  let i = Number(pop.split("-")[1]) || 0;
  return (
    <div className="panel">
      <h2>{cards[i]}</h2>
      <div>
        {panelLabels[i].map((n, j) => {
          let url = category(panelTargets[i][j]);
          if (!i && j > 0 && j < 6)
            url = "/mattress?series=" + [0, 5, 1, 2, 3, 4][j];
          return (
            <a key={n} href={url}>
              <Pic id={panelImages[i][j]} />
              {n}
            </a>
          );
        })}
      </div>
    </div>
  );
}
function Arrivals() {
  let [access, change] = useState(false),
    [tab, select] = useState(0);
  const tabs = access
    ? ["Bedsheets", "Pillows", "Curtains", "Decor"]
    : ["Sofas & Seating", "Dining", "Side Table", "Beds", "Coffee Table"];
  const group = access ? [4, 14, 8, 16] : [3, 18, 13, 1, 12];
  return (
    <section className="fresh">
      <div className="wrap">
        <div className="text-3xl md:text-5xl font-bold text-black">
          New Arrivals
        </div>
        <p className="my-6 md:text-base">
          Explore the latest furniture and home essentials.
        </p>
        <div className="flex gap-3 md:gap-10 mb-7">
          {["Furniture", "Accessory"].map((x, i) => (
            <button
              key={x}
              className={access === !!i ? "on" : ""}
              onClick={() => {
                change(!!i);
                select(0);
              }}
            >
              {x}
            </button>
          ))}
        </div>
        <div className="strip bg-white rounded-full mb-8">
          {tabs.map((x, i) => (
            <button
              key={x}
              className={tab === i ? "chosen" : ""}
              onClick={() => select(i)}
            >
              {x}
            </button>
          ))}
        </div>
        <Rail>
          {products
            .filter(
              (p) =>
                p.c === group[tab] &&
                (!(!access && !tab) || p.id.startsWith("new")),
            )
            .map((p) => (
              <Card key={p.id} p={p} />
            ))}
        </Rail>
      </div>
    </section>
  );
}
function Home() {
  const { data, open } = useShop(),
    [group, select] = useState(0);
  return (
    <>
      <Hero />
      <section className="bg-[#fff1e6] py-3 md:py-6">
        <div className="wrap grid md:grid-cols-2 gap-2">
          <a href="/alloffers" className="saleBox">
            <Pic id="a9" className="w-[14%]" />
            <Countdown />
            <div className="banks border-l pl-4 h-2/3 flex items-center gap-1">
              {[15, 16, 17, 18].map((n) => (
                <Pic key={n} id={"a" + n} className="w-6" />
              ))}
            </div>
            <div>
              Flat
              <br />
              <b className="text-teal-600 text-lg">10% OFF</b> »
            </div>
          </a>
          <div className="saleBox text-center text-neutral-500">
            <Pic id="a10" className="w-[20%] mr-2" />
            {[
              <>
                25 Lakhs+
                <br />
                Customers
              </>,
              "Free Shipping",
              <>
                Free
                <br />
                Installation
              </>,
              "Best Warranty",
            ].map((x, i) => (
              <div key={i} className="self-start pt-1">
                <Pic id={"a" + (11 + i)} className="mx-auto w-12 mb-1" />
                {x}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        style={{ background: "linear-gradient(white,#fceaea,#fff)" }}
        className="flow-root"
      >
        <div className="wrap">
          <h2 className="!mt-[38px] !mb-8">Shop By Categories</h2>
          <div className="catGrid">
            {cards.map((x, i) => (
              <button key={x} onClick={() => open("categories-" + i)}>
                <Pic id={"a" + (20 + i)} />
                {x}
              </button>
            ))}
          </div>
        </div>
      </section>
      <Arrivals />
      <div className="wrap">
        <h2>Bank Offers</h2>
        <Rail>
          {[
            "ICICI Bank",
            "Canara Bank",
            "RBL Bank",
            "Axis Bank",
            "ICICI EMI",
            "Canara EMI",
            "RBL EMI",
            "Axis EMI",
            "ICICI Cards",
          ].map((n, i) => (
            <button
              className="bank"
              key={n}
              onClick={() => open("Bank Offers")}
            >
              <Pic id={"a" + (15 + (i % 4))} />
              {n}
              <b>10% OFF</b>
              <small>View offer ›</small>
            </button>
          ))}
        </Rail>
        <h2>Shop By Rooms</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-5 text-center text-base font-medium">
          {["Bedroom", "Living", "Kitchen", "Dining", "Study", "Kids"].map(
            (x, i) => (
              <a href={category([1, 3, 9, 18, 6, 20][i])} key={x}>
                <Pic
                  className="aspect-square rounded-lg object-cover mb-2"
                  id={"n" + (40 + i)}
                />
                {x}
              </a>
            ),
          )}
        </div>
        {data.recent.length > 0 && (
          <>
            <h2>Recently Viewed Products</h2>
            <Rail>
              {data.recent.map((id) => (
                <Card key={id} p={find(id)} />
              ))}
            </Rail>
          </>
        )}
        <a href={category(24)}>
          <Pic id="a19" className="rounded-lg my-8" />
        </a>
        <a href="/all-products" className="float-right text-violet-700">
          View All ›
        </a>
        <h2>Top Selling Products</h2>
        <Rail>
          {[
            gingham,
            find("p4"),
            mattresses[1],
            find("s0"),
            find("p10"),
            find("s1"),
          ].map((p) => (
            <Card p={p} key={p.id} />
          ))}
        </Rail>
        <a href="/alloffers">
          <Pic id="n53" className="my-8" />
        </a>
        <h2>Furnitures</h2>
        <div className="strip">
          {[
            "Sofa",
            "Beds",
            "Sheesham Wood Furnitures",
            "Engineered Wood Furnitures",
            "Chair & Seating",
            "Coffee Table",
            "Dining Furniture",
          ].map((n, i) => (
            <button
              key={n}
              className={
                "shrink-0 py-3 " +
                (i === group
                  ? "border-b-2 border-violet-700 text-violet-700"
                  : "")
              }
              onClick={() => select(i)}
            >
              {n}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 text-center gap-4 mt-5">
          {products
            .filter((p) => p.c === [3, 1, 18, 7, 2, 12, 18][group])
            .slice(0, 6)
            .map((p, i) => (
              <a href={detail(p)} key={p.id}>
                <Pic
                  id={p.photo}
                  className="aspect-square object-cover rounded-lg mb-2"
                />
                {group
                  ? p.name
                  : [
                      "L Shape Sofa",
                      "Leatherette Sofa",
                      "3 Seater Sofa",
                      "Sofa Cum Bed",
                      "Recliners",
                      "All Sofa Sets",
                    ][i]}
              </a>
            ))}
        </div>
        <button className="w-full" onClick={() => open("Live Shop")}>
          <Pic id="n54" className="my-8 w-full" />
        </button>
        <div className="flex items-center justify-around bg-violet-50 rounded-xl p-5">
          <div>
            Hostels . Enterprise . Hotels . Office<h2>Wakefit for Business</h2>
            <p>Special Pricing &amp; Custom Solutions</p>
            <button className="btn mt-5" onClick={() => open("Bulk Orders")}>
              Place Bulk Order
            </button>
          </div>
          <Pic id="n55" className="w-2/5" />
        </div>
        <h2>Wakefit - Make the Most of Every Indian Home</h2>
        <p>
          Explore mattresses, storage beds and furniture for your living room,
          dining space or home office. Compare sizes, finishes and materials, or
          try your favourites at a nearby store.
        </p>
      </div>
    </>
  );
}
function Fav({ p }: { p: Product }) {
  const { data, update, say } = useShop(),
    yes = data.fav.includes(p.id);
  return (
    <button
      aria-label="Wishlist"
      className="heart"
      onClick={() => {
        update({
          fav: yes ? data.fav.filter((x) => x !== p.id) : [...data.fav, p.id],
        });
        say(yes ? "Removed from wishlist" : "Saved to wishlist");
      }}
    >
      <Heart size={19} fill={yes ? "#ec686d" : "none"} />
    </button>
  );
}
const sizes = ["Single", "Diwan", "Queen", "King", "Custom"];
const rate = (s: string) => [1, 1.23, 1.6, 1.88, 2][sizes.indexOf(s)] || 1;
function Price({ p, f = 1 }: { p: Product; f?: number }) {
  return (
    <div className="price">
      <strong>{money(Math.round(p.price * f))}</strong>{" "}
      {p.price !== p.mrp && (
        <>
          <s>
            {p === gingham ? "MRP " : ""}
            {money(Math.round(p.mrp * f))}
          </s>
          <span>{Math.round(100 - (p.price / p.mrp) * 100)}% off</span>
        </>
      )}
    </div>
  );
}
function Card({
  p,
  full = false,
  size = "Single",
}: {
  p: Product;
  full?: boolean;
  size?: string;
}) {
  let [chosen, set] = useState(size),
    i = mattresses.indexOf(p),
    features =
      i === 3
        ? [
            "Pocket Spring + Memory Foam",
            "Hotel-like bouncy comfort",
            "Medium soft",
          ]
        : i >= 4 && i < 8
          ? [
              "Natural Cooling Latex",
              "Distributed Pressure Relief",
              "Firm Comfort",
            ]
          : i === 2
            ? [
                "New Memory Foam layer for deeper support",
                "Perfect Back Support",
                "Medium Firm",
              ]
            : [
                i ? "Perfect Back Support" : "Good Back Support",
                "Naturally aligns your spine",
                "Medium Firm Comfort",
              ];
  const url = detail(p) + (p.c === 0 ? "&size=" + chosen : "");
  return (
    <article className="card">
      <div className="relative">
        <a href={url}>
          <Pic
            id={p.photo}
            alt={p.name}
            className="aspect-square w-full object-cover"
          />
          {p.tag && <small>{p.tag}</small>}
          <span className="rating">
            {p.stars} <b>★</b> | {p.count}
          </span>
        </a>
        <Fav p={p} />
      </div>
      <div className="desc">
        <a className="line-clamp-2 h-10" href={url}>
          {p.name}
          {!full && p.c === 0 ? " (72x36x6 inch)" : ""}
        </a>
        {full && p.c === 0 && (
          <>
            <div className="features">
              {features.map((x, j) => {
                const Icon = [Calendar, ShieldCheck, User][j];
                return (
                  <p key={j}>
                    <Icon size={14} />
                    {x}
                  </p>
                );
              })}
            </div>
            <div className="strip !gap-2 mt-10 mb-5">
              {sizes.slice(0, [1, 3, 5].includes(i) ? 5 : 4).map((x) => (
                <button
                  key={x}
                  onClick={() => set(x)}
                  className={"size " + (chosen === x ? "chosen" : "")}
                >
                  {x}
                </button>
              ))}
            </div>
          </>
        )}
        <Price p={p} f={rate(chosen)} />
      </div>
    </article>
  );
}
function SimCard({ p }: { p: Product }) {
  const { data, update, open } = useShop(),
    label = p.c === 0 ? "Single" : "Standard";
  const add = () => {
    const match = data.cart.find((l) => l.id === p.id && l.label === label);
    update({
      cart: match
        ? data.cart.map((l) => (l === match ? { ...l, qty: l.qty + 1 } : l))
        : [...data.cart, { id: p.id, label, qty: 1 }],
    });
    open("Added to cart");
  };
  return (
    <article className="scard">
      <div className="sImg">
        <a href={detail(p)}>
          <Pic id={p.photo} alt={p.name} />
        </a>
        <Fav p={p} />
        <span className="sBadge">
          <RotateCcw size={14} />
          100 Days
          <br />
          Free Return
        </span>
        <button className="sAdd" onClick={add}>
          Add
        </button>
      </div>
      <a className="sBrand" href={detail(p)}>
        Wakefit {cats[p.c]}
      </a>
      <a className="sName" href={detail(p)}>
        {p.name}
      </a>
      <Price p={p} />
    </article>
  );
}
function SimRail({ children }: { children: React.ReactNode }) {
  let ref = React.useRef<HTMLDivElement>(null);
  return (
    <div className="rail srail">
      <div ref={ref} className="strip">
        {children}
      </div>
      <Arrows
        move={(d) =>
          ref.current?.scrollBy({
            left: d * ref.current.clientWidth * 0.75,
            behavior: "smooth",
          })
        }
      />
    </div>
  );
}
function Directory() {
  return (
    <div className="directoryRows">
      {["Mattress", "Sofa Set", "Bed", "Wardrobes", "Bedding", "Chair"].map(
        (x, i) => {
          let c = [0, 3, 1, 7, 4, 2][i];
          return (
            <section key={x}>
              <a className="float-right text-violet-700" href={category(c)}>
                VIEW ALL
              </a>
              <h3>{x}</h3>
              <Rail>
                {products
                  .filter((p) => p.c === c)
                  .slice(0, 8)
                  .map((p) => (
                    <Card key={p.id} p={p} />
                  ))}
              </Rail>
            </section>
          );
        },
      )}
    </div>
  );
}

function Listing() {
  let { path, query, data } = useShop(),
    c =
      path === "category"
        ? Number(query.get("c"))
        : [
            "mattress",
            "bed",
            "chair",
            "sofa-set",
            "bedding",
            "",
            "",
            "wardrobes",
          ].indexOf(path),
    mat = path === "mattress";
  let [price, setPrice] = useState([818, 78151]),
    [range, setRange] = useState([0, 100000]),
    [size, setSize] = useState(query.get("size") || "All"),
    [type, setType] = useState(
      Math.max(0, Math.min(7, Number(query.get("series")) || 0)),
    ),
    [sort, order] = useState(0),
    [check, tick] = useState<string[]>([]),
    [mobile, show] = useState(false);
  const reset = () => {
    setRange([0, 100000]);
    setPrice([818, 78151]);
    setSize("All");
    setType(0);
    tick([]);
    order(0);
  };
  let title = mat
    ? "Mattress"
    : path === "wishlist"
      ? "Wishlist"
      : path === "search"
        ? "Search results for “" + (query.get("q") || "") + "”"
        : cats[c] || "Products";
  const comforts = ["Bouncy", "Firm", "Medium Firm", "Soft"],
    heights = ["5", "6", "8", "10"],
    types = [
      "All",
      "Memory Foam Series",
      "Latex Series",
      "Grid Series",
      "Dual Comfort Series",
      "Plus Series",
      "Pocket Spring Series",
      "Essentials Series",
    ];
  const series = [
    [],
    [0, 1, 2, 3, 21],
    [4, 5, 6, 7, 20],
    [8, 9, 10, 11, 19],
    [13, 14],
    [14, 19, 20, 21],
    [3, 7, 11],
    [0, 4, 8],
  ];
  const list = (
    path === "wishlist"
      ? data.fav.map(find)
      : path === "search"
        ? search(query.get("q") || "")
        : products.filter((p) => p.c === c)
  )
    .filter((p) => {
      const i = mattresses.indexOf(p),
        v = p.price * rate(size);
      if (v < range[0] || v > range[1]) return false;
      if (!mat) return true;
      return (
        (!type || series[type].includes(i)) &&
        (!check.some((x) => comforts.includes(x)) ||
          check.includes(
            comforts[
              [
                2, 2, 2, 0, 2, 1, 1, 0, 3, 2, 1, 0, 1, 3, 2, 2, 3, 3, 3, 2, 3,
                3,
              ][i]
            ],
          )) &&
        (!check.some((x) => heights.includes(x)) ||
          check.includes(heights[i % 4])) &&
        (size !== "Custom" || [1, 3, 5, 9, 13].includes(i)) &&
        (size === "All" || i !== 17 || size === "Single")
      );
    })
    .sort((a, b) =>
      sort === 0
        ? 0
        : sort === 1
          ? a.price - b.price
          : sort === 2
            ? b.price - a.price
            : +b.stars - +a.stars,
    );
  return (
    <div className="listing">
      <aside className={mobile ? "mobileOpen" : ""}>
        <div className="flex justify-between !text-base">
          Filters
          <button className="text-violet-800 text-sm" onClick={reset}>
            Reset
          </button>
          <button className="md:hidden" onClick={() => show(false)}>
            Done
          </button>
        </div>
        <div>
          Price Range :
          <p className="mt-4 text-neutral-600 font-normal">
            {money(price[0])} - {money(price[1])}
          </p>
          <div className="slider">
            {[0, 1].map((i) => (
              <input
                aria-label={i ? "Maximum price" : "Minimum price"}
                key={i}
                type="range"
                min={818}
                max={78151}
                value={price[i]}
                onChange={(e) =>
                  setPrice(
                    i
                      ? [price[0], Math.max(+e.target.value, price[0])]
                      : [Math.min(+e.target.value, price[1]), price[1]],
                  )
                }
              />
            ))}
          </div>
          <div className="flex justify-between px-3">
            <button
              className="btn !h-7"
              onClick={() => {
                setRange(price);
                show(false);
              }}
            >
              Apply
            </button>
            <button
              onClick={() => {
                setRange([0, 100000]);
                setPrice([818, 78151]);
              }}
            >
              Reset
            </button>
          </div>
        </div>
        {mat &&
          [comforts, heights].map((a, j) => (
            <div key={j}>
              {j ? "Height ( In Inches)" : "Comfort"}
              {a.map((x) => (
                <label key={x}>
                  <input
                    type="checkbox"
                    checked={check.includes(x)}
                    onChange={() =>
                      tick(
                        check.includes(x)
                          ? check.filter((y) => y !== x)
                          : [...check, x],
                      )
                    }
                  />
                  {x}
                </label>
              ))}
            </div>
          ))}
      </aside>
      <section className="min-w-0 p-3">
        <select
          aria-label="Sort By"
          className="float-right border p-2 rounded"
          value={sort}
          onChange={(e) => order(+e.target.value)}
        >
          {[
            "Popularity",
            "Price Low to High",
            "Price High to Low",
            "Ratings",
          ].map((x, j) => (
            <option key={x} value={j}>
              Sort By: {x}
            </option>
          ))}
        </select>
        <button
          onClick={() => show(true)}
          className="md:hidden flex gap-2 py-2"
        >
          <SlidersHorizontal size={18} />
          Filters
        </button>
        <div className="listingtitle">
          <h1>{title}</h1> ({list.length}
          {mat && list.length === 22 ? "+" : ""} Products Available)
        </div>
        {mat &&
          [["All", "King", "Queen", "Diwan", "Single", "Custom"], types].map(
            (a, j) => (
              <div key={j} className="options">
                <span>{j ? "Type" : "Size"} :</span>
                <Rail>
                  {a.map((x, i) => (
                    <button
                      key={x}
                      className={
                        (j ? type === i : size === x) ? "selected" : ""
                      }
                      onClick={() => (j ? setType(i) : setSize(x))}
                    >
                      {x}
                    </button>
                  ))}
                </Rail>
              </div>
            ),
          )}
        <div className="productGrid">
          {list.map((p, i) => (
            <React.Fragment key={p.id}>
              {mat && (i === 4 || i === 8) && (
                <button
                  className="col-span-full"
                  onClick={() => {
                    if (i === 4) setType(1);
                    else location.href = "/alloffers";
                  }}
                >
                  <Pic id={i === 4 ? "n51" : "n52"} className="w-full" />
                </button>
              )}
              <Card
                key={size + p.id}
                size={size === "All" ? "Single" : size}
                full
                p={p}
              />
            </React.Fragment>
          ))}
        </div>
        {!list.length && (
          <div className="p-12 text-center">
            No products to display.
            <br />
            <button className="btn my-4" onClick={reset}>
              Reset filters
            </button>
            <br />
            <a href="/all-products">Browse all products</a>
          </div>
        )}
      </section>
    </div>
  );
}
const configs = [
  ["Door", "2 Door", "3 Door", "4 Door"],
  ["Drawer", "With Drawer"],
  ["Mirror", "With Mirror", "Without Mirror"],
  ["Loft", "With Loft", "Without Loft"],
  ["Hanging", "1 Hanging Area"],
  [
    "Color",
    "Dark Brown",
    "Columbia Walnut",
    "Frosty White",
    "Urban Teak",
    "Wenge",
  ],
];
const baseChoice = [
  "4 Door",
  "With Drawer",
  "With Mirror",
  "Without Loft",
  "1 Hanging Area",
  "Columbia Walnut",
];
const variantImg: Record<string, string> = {
  "Dark Brown": "13-2",
  "Columbia Walnut": "n22",
  "Frosty White": "13-1",
  "Urban Teak": "13-3",
  Wenge: "13-5",
};
function ProductPage({ p }: { p: Product }) {
  const { open, pop, query, data, update } = useShop(),
    ward = p === gingham;
  const start = ward
    ? baseChoice
    : p.c === 0
      ? [query.get("size") || "Single"]
      : ["Standard"];
  const [choice, choose] = useState(start),
    [index, show] = useState(0),
    [expanded, toggle] = useState(false),
    [more, setMore] = useState(false);
  const photos = ward
    ? Array.from({ length: 10 }, (_, i) => "n" + (22 + i))
    : p.id === "p4"
      ? [p.photo, "a39", "a40", "a41"]
      : [p.photo];
  function move(d: number) {
    show((index + d + photos.length) % photos.length);
  }
  const put = () => {
    let label = choice.join(", "),
      match = data.cart.find((l) => l.id === p.id && l.label === label);
    update({
      cart: match
        ? data.cart.map((l) => (l === match ? { ...l, qty: l.qty + 1 } : l))
        : [...data.cart, { id: p.id, label, qty: 1 }],
    });
  };
  const add = () => {
    put();
    open("Added to cart");
  };
  const buy = () => {
    put();
    location.href = "/checkout";
  };
  const options = ward
    ? configs
    : p.c === 0
      ? [["Size", ...sizes]]
      : [["Design", "Standard"]];
  const highlights = [
    {
      icon: <Ruler size={19} />,
      label: "Dimensions",
      value: ward ? "160 x 45.8 x 182.4 cm" : "43 x 35.5 x 53 cm",
    },
    {
      icon: <Layers size={19} />,
      label: "Primary Material",
      value: ward ? "Engineered Wood" : "Solid Sheesham Wood",
    },
    {
      icon: <Droplet size={19} />,
      label: "Finish",
      value: (ward ? choice[choice.length - 1] : "Natural") + " Finish",
    },
    {
      icon: <ShieldCheck size={19} />,
      label: "Warranty",
      value: "36 Months",
    },
  ];
  const perks = [
    { icon: <Truck size={26} />, title: "Free Shipping", sub: "" },
    {
      icon: <Package size={26} />,
      title: "10-day Replacement",
      sub: "For manufacturing defects/wrong items. Refunds not applicable",
    },
    {
      icon: <Scissors size={26} />,
      title: "Do-It-Yourself (DIY)",
      sub: "DIY assembly with tools and instructions included. No carpenter visit required",
    },
    {
      icon: <ShieldCheck size={26} />,
      title: "1 Years Manufacturer Warranty",
      sub: "",
    },
  ];
  const recent = data.recent
    .map((id) =>
      id === gingham.id ? gingham : products.find((x) => x.id === id),
    )
    .filter((x): x is Product => !!x)
    .slice(0, 14);
  return (
    <>
      <div className="detail">
        <div className="gallery">
          <div className="thumbs">
            {photos.map((id, i) => (
              <button
                key={id}
                className={i === index ? "current" : ""}
                onClick={() => show(i)}
              >
                <Pic id={id} alt={"View " + (i + 1)} />
              </button>
            ))}
          </div>
          <div className="photo">
            <button className="w-full" onClick={() => open("zoom")}>
              <Pic
                id={photos[index]}
                className="w-full object-cover aspect-square"
                alt={p.name}
              />
            </button>
            {photos.length > 1 && <Arrows move={move} />}
            <button className="zoomBtn" onClick={() => open("zoom")}>
              <Maximize size={15} /> Zoom
            </button>
            <div className="absolute bottom-4 right-4 flex gap-3 items-center">
              <Fav p={p} />
              <button
                aria-label="Share"
                className="text-white bg-black/40 p-2 rounded-full"
                onClick={() => open("Share")}
              >
                <Share2 size={17} />
              </button>
            </div>
          </div>
        </div>
        <div className="info">
          <h3>Wakefit {p.name}</h3>
          <button
            className="text-neutral-600 mt-3 flex items-center gap-1 text-left"
            onClick={() => toggle(!expanded)}
          >
            {choice.join(", ")}
            <ChevronDown size={17} className="rounded-full bg-gray-200" />
          </button>
          {expanded && (
            <p className="mt-2">
              {ward
                ? "Engineered wood · 12 storage compartments · Internal and external drawers"
                : cats[p.c]}
            </p>
          )}
          <div className="flex gap-5 my-[22px] text-xs">
            <button className="pill" onClick={() => open("Ratings")}>
              <b>
                {p.stars} <span className="text-teal-600">★</span>
              </b>{" "}
              | {p.count}
            </button>
            <span className="pill">
              <ShoppingCart size={15} />
              <b>400+</b> added to the cart past week
            </span>
            <span className="pill topBadge">
              <RotateCcw size={15} />
              100 Days Free Return
            </span>
          </div>
          <div className="saleFlag">
            <Pic id="a9" className="w-8 h-8 mr-5" />
            <b>LIVING SALE</b> ENDS ON{" "}
            <span className="text-black">17th Dec</span>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <Price p={p} f={rate(choice[0])} />
            <small>(Incl of all Taxes)</small>
          </div>
          {options
            .map(([title, ...choices], j) => ({ title, choices, j }))
            .filter(({ title, choices }) => title === "Color" && choices.length > 1)
            .map(({ title, choices, j }) => (
              <div key={title} className="vGroup">
                <h4>{title}</h4>
                <div className="vCards">
                  {choices.map((x) => (
                    <button
                      type="button"
                      key={x}
                      className={"vCard " + (choice[j] === x ? "picked" : "")}
                      onClick={() =>
                        choose(choice.map((v, i) => (i === j ? x : v)))
                      }
                    >
                      <Pic
                        id={variantImg[x] || p.photo}
                        className="vImg"
                        alt={x}
                      />
                      <span>{x}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          <div className="mt-[30px] grid grid-cols-2 gap-4">
            <button className="btn !h-[50px] !rounded-xl" onClick={add}>
              <ShoppingCart size={18} fill="white" /> Add To Cart
            </button>
            <button className="btn !h-[50px] !rounded-xl" onClick={buy}>
              Buy Now
            </button>
          </div>
          {ward && choice.join() !== baseChoice.join() && (
            <p className="mt-3 text-xs">
              Variant preview · Images and price show the original
              configuration.
            </p>
          )}
          <div className="delivery">
            <button onClick={() => open("pin")}>
              <Truck size={22} />
              Get it by <b className="chip !p-1">Dec 31</b> <MapPin size={20} />
              <strong>{data.pin || "Enter Pincode"}</strong>
              <Pencil size={14} />
            </button>
          </div>
          <h4>Save Extra with Below Offers</h4>
          <div className="strip py-5">
            {["Lowest Price", "Card Offer", "UPI-Snapmint", "No Cost EMI"].map(
              (n, i) => (
                <button
                  className="offer"
                  key={n}
                  onClick={() => open("Bank Offers")}
                >
                  <span>{n}</span>
                  {i === 2
                    ? money(Math.ceil(p.price / 4)) + "/month"
                    : "Get it for " +
                      money(Math.max(1, p.price - [2000, 1500, 0, 1000][i]))}
                  <br />
                  <u>See details</u>
                </button>
              ),
            )}
          </div>
          <div className="hlCard">
            <h4>Product Highlights</h4>
            <div className="hlGrid">
              {highlights.map((h) => (
                <div className="hlItem" key={h.label}>
                  <span className="hlIco">{h.icon}</span>
                  <div>
                    <span className="hlLabel">{h.label}</span>
                    <span className="hlVal">{h.value}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="hlMore" onClick={() => setMore(!more)}>
              {more ? "Less Product Details" : "More Product Details"}
              <ChevronDown
                size={17}
                style={{ transform: more ? "rotate(180deg)" : "" }}
              />
            </button>
          </div>
          {more &&
            [
              "Product Details",
              "Dimensions",
              "Delivery & Installation",
              "Warranty",
              "Ratings & Reviews",
            ].map((n, i) => (
              <details key={n}>
                <summary>{n}</summary>
                {
                  [
                    ward
                      ? "Columbia Walnut finish, 18 mm engineered wood construction and 12 storage compartments."
                      : p.name,
                    ward ? <Pic id="n24" /> : choice[0],
                    "Free standard delivery and installation on eligible items.",
                    "Warranty depends on the selected model.",
                    p.stars + " out of 5 · " + p.count + " ratings",
                  ][i]
                }
              </details>
            ))}
        </div>
      </div>
      <div className="fwrap">
        <div className="fbStrip">
          {perks.map((x) => (
            <div className="fbCard" key={x.title}>
              <span className="fbIco">{x.icon}</span>
              <div className="fbTxt">
                <strong>{x.title}</strong>
                {x.sub && <small>{x.sub}</small>}
              </div>
            </div>
          ))}
        </div>
        <h2>Similar Products</h2>
        <SimRail>
          {products
            .filter((x) => x.c === p.c && x !== p)
            .map((x) => (
              <SimCard key={x.id} p={x} />
            ))}
        </SimRail>
        <h2>Customers Also Viewed</h2>
        <SimRail>
          {products
            .filter((x) => x.c !== p.c)
            .slice(0, 14)
            .map((x) => (
              <SimCard key={x.id} p={x} />
            ))}
        </SimRail>
        {recent.length > 0 && (
          <>
            <h2>Recently Viewed</h2>
            <SimRail>
              {recent.map((x) => (
                <SimCard key={x.id} p={x} />
              ))}
            </SimRail>
          </>
        )}
      </div>
      {pop === "zoom" && (
        <div
          className="shade local zoom"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) open("");
          }}
        >
          <div className="window" role="dialog" aria-modal="true">
            <button
              className="close"
              aria-label="Close"
              onClick={() => open("")}
            >
              <X size={15} />
            </button>
            <Pic id={photos[index]} className="max-h-[94vh] mx-auto" />
            <Arrows move={move} />
          </div>
        </div>
      )}
    </>
  );
}

function Login() {
  let [wa, set] = useState(true),
    { open } = useShop();
  return (
    <main className="loginPage">
      <Logo />
      <div className="loginCard">
        <h3>Login/Signup</h3>
        <p className="text-gray-500 text-base my-3">Enter mobile number</p>
        <button
          className="flex items-center border rounded w-full gap-2 text-gray-500 h-12"
          onClick={() => open("Demo login")}
        >
          <span className="bg-black text-white h-full flex items-center px-3">
            +91
          </span>
          Mobile Number
        </button>
        <label className="flex gap-2 items-center my-6 text-base font-semibold">
          <input
            type="checkbox"
            className="w-5 h-5 accent-green-600"
            checked={wa}
            onChange={() => set(!wa)}
          />
          Get OTP via WhatsApp
        </label>
        <button
          className="h-14 bg-gray-100 text-gray-400 w-full rounded"
          onClick={() => open("Demo login")}
        >
          Get OTP
        </button>
        <p className="text-xs my-7">
          By continuing, I agree to{" "}
          <button
            onClick={() => open("Terms")}
            className="text-[#463180] font-semibold"
          >
            Wakefit's Terms &amp; Conditions
          </button>{" "}
          &amp;{" "}
          <button
            onClick={() => open("Privacy")}
            className="text-[#463180] font-semibold"
          >
            Privacy Policy
          </button>
        </p>
        <div className="flex items-center gap-5 mb-3 text-xl text-neutral-300">
          <hr className="flex-1" />
          or
          <hr className="flex-1" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          {["Google", "Email"].map((x, i) => (
            <button
              onClick={() => open("Demo login")}
              className="border rounded flex gap-4 px-3 h-12 items-center text-base"
              key={x}
            >
              {i ? (
                <Mail color="#59b8d7" />
              ) : (
                <b className="text-blue-600 text-xl">G</b>
              )}
              <span className="pl-4 border-l">{x}</span>
            </button>
          ))}
        </div>
      </div>
      <a
        className="block text-center text-gray-500 mt-4 text-xs"
        href="/account/orders"
      >
        Frontend demo · Preview orders without signing in
      </a>
    </main>
  );
}
const accountTabs = [
  ["profile", "Profile"],
  ["orders", "Orders"],
  ["wallet", "Wallet"],
  ["wishlist", "Wishlist"],
] as const;
const accountNav: [string, string | null][] = [
  ["Zense", "/all-products"],
  ["Mattress", "/mattress"],
  ["Bedroom", "/bed"],
  ["Living", "/sofa-set"],
  ["Dining", "/category?c=18"],
  ["Study", "/category?c=6"],
  ["Furnishing", "/bedding"],
  ["Kitchen", "/category?c=9"],
  ["Decor", "/category?c=8"],
  ["Essentials", "/all-products"],
  ["Kids", "/category?c=20"],
  ["Plus Series", "/all-products"],
  ["Offers", "/alloffers"],
];
const accountFaqs: [string, string][] = [
  [
    "How do I sign up with Wakefit?",
    "Sign up with your mobile number and OTP verification, then start shopping.",
  ],
  [
    "How can I track my order?",
    "Open the Orders tab to view live delivery status and tracking details.",
  ],
  [
    "What is the return policy?",
    "Most products include a 100-day free trial with easy no-hassle returns.",
  ],
];
const topSelling = [
  "Aqua Bedsheet",
  "Frasier TV Unit",
  "Cloud Pillow",
  "Gravita Office Chair",
]
  .map((n) => products.find((p) => p.name === n))
  .filter((p): p is Product => !!p)
  .map((p) => ({ ...p, tag: "Best Seller" }));
function AccountHeader() {
  const { open, data } = useShop();
  const count = data.cart.reduce((n, x) => n + x.qty, 0);
  return (
    <header className="accHead">
      <p className="accPromo">
        Use code <b>UPGRADE (till 31st Dec)</b> to Get up to 59% off +
        Additional 11% off with bank offers.
      </p>
      <div className="accBar">
        <button
          className="accBurger"
          aria-label="Menu"
          onClick={() => open("menu")}
        >
          <Menu size={22} />
        </button>
        <Logo />
        <button className="accSearch" onClick={() => open("search")}>
          <Search size={18} />
          <span>Search for</span>
        </button>
        <div className="accTools">
          <a href="/alloffers">Bulk Orders</a>
          <button aria-label="Call" onClick={() => open("Contact")}>
            <Phone size={19} />
          </button>
          <a className="accIco" aria-label="Wishlist" href="/wishlist">
            <Heart size={19} />
            {!!data.fav.length && <small>{data.fav.length}</small>}
          </a>
          <a className="accIco" aria-label="Cart" href="/cart">
            <ShoppingCart size={19} />
            {!!count && <small>{count}</small>}
          </a>
          <span className="accCoin">₹0</span>
        </div>
      </div>
      <nav className="accNav">
        {accountNav.map(([n, href]) =>
          href ? (
            <a key={n} href={href}>
              {n}
            </a>
          ) : (
            <button key={n} onClick={() => open(n)}>
              {n}
            </button>
          ),
        )}
      </nav>
    </header>
  );
}
function Account() {
  const { path, data, open, say } = useShop();
  const [tab, setTab] = useState<string>(
      path === "account/orders" ? "orders" : "profile",
    ),
    [editing, edit] = useState(false),
    [faq, setFaq] = useState(-1),
    [form, setForm] = useState({
      name: "Mukesh P",
      email: "mukeshprajaapat4@gmail.com",
      phone: "+91 9521045443",
      age: "--",
      gender: "--",
      house: "--",
    });
  useEffect(() => {
    setTab(path === "account/orders" ? "orders" : "profile");
    edit(false);
  }, [path]);
  const rows: [keyof typeof form, string][] = [
    ["name", "Name"],
    ["email", "Email"],
    ["phone", "Phone no"],
    ["age", "Age"],
    ["gender", "Gender"],
    ["house", "House Type"],
  ];
  return (
    <div className="accPage">
      <div className="accWrap">
        <div className="accGrid">
          <aside className="accSide">
            {accountTabs.map(([key, label]) => (
              <button
                key={key}
                className={tab === key ? "on" : ""}
                onClick={() => setTab(key)}
              >
                {label}
              </button>
            ))}
          </aside>
          <div className="accMain">
            {tab === "profile" ? (
              <>
                <div className="accCard">
                  <button className="accEdit" onClick={() => edit(!editing)}>
                    <Pencil size={14} /> {editing ? "Cancel" : "Edit"}
                  </button>
                  <div className="accRows">
                    {rows.map(([k, label]) => (
                      <div className="accRow" key={k}>
                        <span className="accKey">{label}:</span>
                        {editing ? (
                          <input
                            className="accInput"
                            value={form[k]}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                [k]: e.target.value,
                              } as typeof form)
                            }
                          />
                        ) : (
                          <span className="accVal">{form[k]}</span>
                        )}
                      </div>
                    ))}
                  </div>
                  {editing && (
                    <button
                      className="accSave"
                      onClick={() => {
                        edit(false);
                        say("Profile updated");
                      }}
                    >
                      Save
                    </button>
                  )}
                </div>
                <div className="accCard">
                  <h4 className="accHead4">
                    <MapPin size={18} /> Address
                  </h4>
                  <div className="accAddr">
                    <button className="accDots" aria-label="Address options">
                      <MoreVertical size={18} />
                    </button>
                    <p className="accAddrName">
                      <b>Home</b> <span>(Default)</span>
                    </p>
                    <p>Floor - 3, dfsffsdfdfsd</p>
                    <p>Bengaluru, Karnataka - 560001</p>
                    <p>Phone No: +91 9521045443</p>
                  </div>
                  <button
                    className="accOutline"
                    onClick={() => open("Add Address")}
                  >
                    + Add New Address
                  </button>
                </div>
                <div className="accCard">
                  <h4 className="accFaqHead">FAQ's</h4>
                  {accountFaqs.map(([q, a], i) => (
                    <div className="accFaqItem" key={q}>
                      <button onClick={() => setFaq(faq === i ? -1 : i)}>
                        <Plus size={16} />
                        {q}
                      </button>
                      {faq === i && <p className="accFaqA">{a}</p>}
                    </div>
                  ))}
                </div>
              </>
            ) : tab === "orders" ? (
              <div className="accCard">
                <h4 className="accHead4">
                  <Package size={18} /> My Orders
                </h4>
                {data.orders.length ? (
                  data.orders.map((v, i) => (
                    <div className="accOrder" key={i}>
                      <Package size={26} strokeWidth={1.5} />
                      <div>
                        <h4>Demo order {data.orders.length - i}</h4>
                        <p className="accMuted">{money(v)} · Delivered</p>
                      </div>
                      <button
                        className="accChip"
                        onClick={() => open("Added to cart")}
                      >
                        Reorder
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="accEmpty">
                    <Package size={34} strokeWidth={1.4} />
                    <p>You have not placed any orders yet.</p>
                    <a className="accSave" href="/all-products">
                      Start Shopping
                    </a>
                  </div>
                )}
              </div>
            ) : tab === "wallet" ? (
              <div className="accCard">
                <h4 className="accHead4">
                  <Wallet size={18} /> Wallet
                </h4>
                <p className="accMuted">Wakefit Cash Balance</p>
                <h3 className="accBalance">₹0</h3>
                <p className="accMuted">0 Points available</p>
              </div>
            ) : (
              <div className="accCard">
                <h4 className="accHead4">
                  <Heart size={18} /> Wishlist
                </h4>
                {data.fav.length ? (
                  <div className="accProducts accProductsFull">
                    {data.fav
                      .map((id) => find(id))
                      .map((p) => (
                        <Card key={p.id} p={p} />
                      ))}
                  </div>
                ) : (
                  <div className="accEmpty">
                    <Heart size={34} strokeWidth={1.4} />
                    <p>Your wishlist is empty.</p>
                    <a className="accSave" href="/all-products">
                      Explore Products
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
          <aside className="accRail">
            <h3 className="accRailTitle">Top Selling Products</h3>
            <div className="accProducts">
              {topSelling.map((p) => (
                <Card key={p.id} p={p} />
              ))}
            </div>
          </aside>
        </div>
      </div>
      <button className="accChat" aria-label="Chat with us">
        <MessageCircle size={26} />
      </button>
    </div>
  );
}
function Info() {
  let { pop, open, say, query } = useShop();
  return (
    <div className="p-7">
      <h3 className="mb-5">{pop}</h3>
      {pop === "Demo login" ? (
        <>
          <p>This preview does not collect phone numbers or send OTPs.</p>
          <a href="/account/orders" className="btn mt-5">
            Continue as guest
          </a>
        </>
      ) : pop === "Added to cart" ? (
        <div className="flex gap-3">
          <button className="chip" onClick={() => open("")}>
            Continue Shopping
          </button>
          <a className="btn" href="/cart">
            View Cart
          </a>
        </div>
      ) : pop === "Share" ? (
        <button
          className="btn"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(location.href);
              say("Link copied");
            } catch {
              say("Copy the link from your address bar");
            }
            open("");
          }}
        >
          Copy link
        </button>
      ) : pop === "Ratings" ? (
        <p>Customer ratings are shown for preview. Reviews are not live.</p>
      ) : pop === "Bank Offers" || pop === "Offers" ? (
        <>
          <p className="mb-4">
            Apply LIVING in your demo cart to preview a 10% discount. Bank
            eligibility and prices are illustrative.
          </p>
          <a className="btn" href="/alloffers">
            All Offers
          </a>
        </>
      ) : pop === "Live Shop" ? (
        <>
          <Pic id="n54" />
          <a href="/all-products" className="btn mt-5">
            Explore Products
          </a>
        </>
      ) : pop === "Terms" || pop === "Privacy" ? (
        <p>
          This is an independent frontend demo. Cart, wishlist, pincode and demo
          orders stay on your device. No live checkout or login is connected.
        </p>
      ) : (
        <>
          <p className="mb-5">
            Browse our furniture collections or find a store for assistance.
          </p>
          <a href="/all-products" className="btn">
            Browse Products
          </a>
        </>
      )}
    </div>
  );
}
function CartHeader() {
  const { open, data } = useShop();
  const count = data.cart.reduce((n, x) => n + x.qty, 0);
  return (
    <header className="ckHead">
      <button
        className="ckBurger"
        aria-label="Menu"
        onClick={() => open("menu")}
      >
        <Menu size={22} />
      </button>
      <Logo />
      <div className="ckTitle">Review Cart</div>
      <div className="ckHeadIco">
        <a href="/wishlist" aria-label="Wishlist">
          <Heart size={20} />
          {!!data.fav.length && <small>{data.fav.length}</small>}
        </a>
        <a href="/cart" aria-label="Cart">
          <ShoppingCart size={20} />
          {!!count && <small>{count}</small>}
        </a>
      </div>
    </header>
  );
}
function SuggArrivals() {
  const [access, change] = useState(false);
  const groups: [string, number][] = access
    ? [
        ["Bedsheets", 4],
        ["Curtains", 8],
        ["Decor", 16],
      ]
    : [
        ["Dining", 18],
        ["Coffee Table", 12],
        ["Sofas & Seating", 3],
      ];
  return (
    <section className="anSec">
      <div className="wrap">
        <div className="anTitle">
          <b>NEW</b> Arrivals
        </div>
        <p className="anSub">
          Be the first to explore our newest furniture and home essentials,
          crafted for modern homes.
        </p>
        <div className="anTabs">
          {["Furniture", "Accessory"].map((x, i) => (
            <button
              key={x}
              className={access === !!i ? "on" : ""}
              onClick={() => change(!!i)}
            >
              {x}
            </button>
          ))}
        </div>
        {groups.map(([name, c]) => {
          const list = products.filter((p) => p.c === c).slice(0, 4);
          if (!list.length) return null;
          return (
            <div className="anGroup" key={name}>
              <h3>{name}</h3>
              <div className="anGrid">
                {list.map((p) => (
                  <Card key={p.id} p={p} />
                ))}
              </div>
              <div className="anMore">
                <a href={category(c)}>View More</a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
function Other() {
  let { path, data, update, open } = useShop(),
    [discount, apply] = useState(false),
    [step, next] = useState(0);
  let total = data.cart.reduce(
      (s, l) => s + Math.round(find(l.id).price * rate(l.label)) * l.qty,
      0,
    ),
    mrpTotal = data.cart.reduce(
      (s, l) => s + Math.round(find(l.id).mrp * rate(l.label)) * l.qty,
      0,
    ),
    due = discount ? Math.round(total * 0.9) : total;
  function qty(i: number, d: number) {
    update({
      cart: data.cart
        .map((l, j) => (j === i ? { ...l, qty: l.qty + d } : l))
        .filter((l) => l.qty > 0),
    });
  }
  if (path === "cart" || path === "checkout") {
    const del = new Date(Date.now() + 2 * 864e5).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      }),
      quick = products.filter((p) => p.c === 4).slice(0, 2);
    return (
      <div className="ckPage">
        {!total ? (
          <div className="ckBody ckEmpty">
            <p className="mb-5">
              {step === 2
                ? "Demo order complete. No payment was taken."
                : "Your cart is empty."}
            </p>
            <a
              href={step === 2 ? "/account/orders" : "/all-products"}
              className="btn"
            >
              {step === 2 ? "My Orders" : "Continue Shopping"}
            </a>
          </div>
        ) : step ? (
          <div className="ckBody">
            <div className="ckPayWrap">
              <h2>Checkout</h2>
              <div className="ckSide">
                <p>
                  Guest · Sample delivery address · {data.pin || "560001"}
                </p>
                <p className="my-3">Cash on Delivery · Demo only</p>
                <div className="ckRow ckTot">
                  <span>Total Amount</span>
                  <b>{money(due)}</b>
                </div>
                <button
                  className="ckPay"
                  onClick={() => {
                    update({ orders: [due, ...data.orders], cart: [] });
                    next(2);
                  }}
                >
                  Finish demo order
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="ckBody">
            <div className="ckGrid">
              <div className="ckLeft">
                {data.cart.map((l, i) => {
                  const p = find(l.id);
                  return (
                    <div className="ckItem" key={i}>
                      <h3 className="ckItemCat">{cats[p.c]}</h3>
                      <div className="ckItemRow">
                        <Pic id={p.photo} className="ckItemImg" />
                        <div className="ckItemInfo">
                          <a href={detail(p)}>
                            <Price p={p} f={rate(l.label)} />
                          </a>
                          <p className="ckItemVar">{l.label}</p>
                          <div className="ckItemCtrl">
                            <span className="ckStepper">
                              <button onClick={() => qty(i, -1)}>−</button>
                              <b>{l.qty}</b>
                              <button onClick={() => qty(i, 1)}>+</button>
                            </span>
                            <button
                              className="ckDel"
                              aria-label="Remove"
                              onClick={() => qty(i, -l.qty)}
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      </div>
                      <p className="ckFree">
                        <Truck size={16} /> FREE Delivery by {del}
                      </p>
                    </div>
                  );
                })}
                <div className="ckQuick">
                  <h4>
                    Quick Add <span>Save more with your added item</span>
                  </h4>
                  <div className="ckQuickGrid">
                    {quick.map((p) => (
                      <div className="ckQuickCard" key={p.id}>
                        <Pic id={p.photo} />
                        <p className="ckQuickName">{p.name}</p>
                        <Price p={p} />
                        <button
                          className="ckAdd"
                          onClick={() =>
                            update({
                              cart: [
                                ...data.cart,
                                { id: p.id, label: "Single", qty: 1 },
                              ],
                            })
                          }
                        >
                          + Add Item
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="ckCashback">
                  <p>
                    Bigger Carts, Better Rewards!
                    <span>Get Assured Cashback rewards on every purchase</span>
                  </p>
                </div>
              </div>
              <aside className="ckRight">
                <div className="ckSide">
                  <div className="ckAddr">
                    <MapPin size={18} />
                    <div>
                      <b>Delivering to Home - O/D</b>
                      <span>7000..., Bengaluru, Karnataka</span>
                    </div>
                    <button onClick={() => next(1)}>change</button>
                  </div>
                  <p className="ckViewAll">View All Addresses ›</p>
                </div>
                <div className="ckSide">
                  <div className="ckOffer">
                    <b>
                      {discount
                        ? "UPGRADE — OFFER APPLIED"
                        : "Apply Coupon & Save"}
                    </b>
                    <button onClick={() => apply(!discount)}>
                      {discount ? "Remove" : "Apply"}
                    </button>
                  </div>
                  <p className="ckOfferMeta">
                    Offer value {money(mrpTotal - total)} by 31st December 2025
                  </p>
                  <p className="ckOfferMeta">+ 5 more coupons available</p>
                  <p className="ckViewAll">View All Coupons ›</p>
                </div>
                <div className="ckSide">
                  <h4 className="ckSideTitle">
                    Price Details ({data.cart.length} item)
                  </h4>
                  <div className="ckRow">
                    <span>Cart Total</span>
                    <b>{money(mrpTotal)}</b>
                  </div>
                  <div className="ckRow">
                    <span>Coupon Discount</span>
                    <b className="ckGreen">- {money(mrpTotal - due)}</b>
                  </div>
                  <div className="ckWallet">
                    <span>Use Wallet Credit Points</span>
                    <em>(available ₹0)</em>
                    <button>Redeem</button>
                  </div>
                  <div className="ckRow">
                    <span>Delivery Charges</span>
                    <b className="ckGreen">Free</b>
                  </div>
                  <div className="ckRow ckTot">
                    <span>
                      Total Amount
                      <em>(Inclusive of all taxes)</em>
                    </span>
                    <b>{money(due)}</b>
                  </div>
                  <button className="ckPay" onClick={() => next(1)}>
                    Proceed to Pay
                  </button>
                  <p className="ckDonate">
                    You are donating ₹1 with Feeding India · Know More ›
                  </p>
                </div>
              </aside>
            </div>
            <SuggArrivals />
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="wrap min-h-[50vh] pt-1">
      {path === "alloffers" ? (
        <>
          <h2>Offers</h2>
          <Pic id="a0" />
          <button className="btn my-5" onClick={() => open("Bank Offers")}>
            Explore Bank Offers
          </button>
        </>
      ) : (
        <>
          <h2>FAQs</h2>
          {[
            "Where are my orders?",
            "How do I change my pincode?",
            "How do I apply my coupon?",
          ].map((x, i) => (
            <details key={i}>
              <summary>{x}</summary>
              {
                [
                  "Open My Orders to see saved demo orders.",
                  "Choose Enter Pincode in the left menu.",
                  "Select Apply LIVING in My Cart.",
                ][i]
              }
            </details>
          ))}
        </>
      )}
    </div>
  );
}
function Footer() {
  const { open } = useShop();
  return (
    <footer>
      <div className="wrap">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            ["Explore", "All Products", "Offers"],
            ["Account", "My Orders", "Wishlist", "Cart", "Login"],
            ["Policies", "FAQs", "Terms", "Privacy", "Contact Us"],
            ["Shop By Rooms", "Bedroom", "Living", "Study", "Dining"],
          ].map(([n, ...a], i) => (
            <div key={n}>
              <h4>{n}</h4>
              {a.map((x, j) => {
                let href = [
                  ["/all-products", "/alloffers"],
                  [login, "/wishlist", "/cart", "/login"],
                  ["/help"],
                  ["/bed", "/sofa-set", category(6), category(18)],
                ][i][j];
                return href ? (
                  <a className="block my-2" key={x} href={href}>
                    {x}
                  </a>
                ) : (
                  <button
                    className="block my-2"
                    key={x}
                    onClick={() => open(x)}
                  >
                    {x}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <h4 className="mt-7">Shop By Popular Categories</h4>
        <div className="my-4 text-xs leading-7">
          {cats.map((x, i) => (
            <a key={x} href={category(i)}>
              {x} &nbsp;|&nbsp;{" "}
            </a>
          ))}
        </div>
        <small>
          Independent frontend demo · Sample prices, delivery dates and ratings
          · No transactions
        </small>
      </div>
    </footer>
  );
}
