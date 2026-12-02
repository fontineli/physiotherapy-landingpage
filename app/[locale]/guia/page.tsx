import type { Metadata } from "next"
import { Fragment, type CSSProperties, type ReactNode } from "react"
import { Archivo } from "next/font/google"
import { getTranslations } from "next-intl/server"
import { BuyLink } from "@/components/guia/buy-link"
import { VslVideo } from "@/components/guia/vsl-video"
import { PixelViewContent } from "@/components/guia/pixel-events"
import { GuiaEngagementTracker } from "@/components/guia/engagement-tracker"
import "@/components/guia/guia.css"

const BASE_URL = "https://doutorguilhermecarvalho.com"

const archivo = Archivo({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-archivo" })

type Testimonial = { quote: string; alt: string; source: string }
type TitleText = { title: string; text: string }
type Module = TitleText & { tag: string }
type Tried = { name: string; text: string }
type Stat = { value: string; label: string }
type CheckoutItem = { strong: string; text: string }
type Faq = { q: string; a: string }

// Ajustes visuais por depoimento (inclinação + defasagem da flutuação)
const SHOTS = [
  { img: "/guia/depoimento-1.jpg", style: { transform: "rotate(-1.5deg)" }, delay: "0s" },
  { img: "/guia/depoimento-2.jpg", style: { transform: "rotate(1.2deg)" }, delay: "-2s" },
  { img: "/guia/depoimento-3.jpg", style: { transform: "rotate(-1deg)" }, delay: "-3.5s" },
]
const EXERCISES = ["/guia/exercicio-1.jpg", "/guia/exercicio-2.jpg", "/guia/exercicio-3.jpg"]

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "guia.metadata" })
  const path = locale === "pt" ? "/guia" : `/${locale}/guia`

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `${BASE_URL}${path}`,
      languages: { "pt-BR": `${BASE_URL}/guia`, en: `${BASE_URL}/en/guia` },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `${BASE_URL}${path}`,
      siteName: "Dr. Guilherme Carvalho — Fisioterapeuta",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      type: "website",
      images: [{ url: `${BASE_URL}/guia/capa.jpg` }],
    },
  }
}

function Arrow() {
  return <span aria-hidden="true">→</span>
}

function ToOffer({ children, className = "cta" }: { children: ReactNode; className?: string }) {
  return (
    <a className={className} href="#oferta">
      {children} <Arrow />
    </a>
  )
}

export default async function GuiaPage() {
  const t = await getTranslations("guia")
  const hl = (chunks: ReactNode) => <span className="hl">{chunks}</span>

  const ticker = t.raw("ticker") as string[]
  const testimonials = t.raw("testimonials.items") as Testimonial[]
  const symptoms = t.raw("pains.symptoms") as string[]
  const pains = t.raw("pains.items") as TitleText[]
  const tried = t.raw("tried.items") as Tried[]
  const modules = t.raw("modules.items") as Module[]
  const exercises = t.raw("modules.exercises") as string[]
  const stats = t.raw("author.stats") as Stat[]
  const checkout = t.raw("checkout.items") as CheckoutItem[]
  const faqs = t.raw("faq.items") as Faq[]

  const shot = (i: number) => {
    const item = testimonials[i]
    return (
      <div key={i} className="stack" style={{ gap: 24, alignItems: "stretch" }}>
        <div className="quote">
          <span>“</span>
          {item.quote}”
        </div>
        <div className="float" style={{ animationDelay: SHOTS[i].delay }}>
          <div className="shot" style={SHOTS[i].style as CSSProperties}>
            <img src={SHOTS[i].img} alt={item.alt} loading="lazy" />
          </div>
        </div>
        <div className="small muted">{item.source}</div>
      </div>
    )
  }

  return (
    <div className={`hsd ${archivo.variable}`}>
      <PixelViewContent />
      <GuiaEngagementTracker />

      <header className="top">
        <div className="brand">{t("brand")}</div>
        <a href="#oferta">{t("navCta")}</a>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="h-txt">
            <div className="lbl rise">{t("hero.eyebrow")}</div>
            <h1 className="rise d1">{t.rich("hero.title", { hl })}</h1>
            <p className="rise d2 muted">{t("hero.lead")}</p>
          </div>
          <div className="h-vid rise d2">
            <VslVideo label={t("hero.videoLabel")} play={t("hero.play")} playAria={t("hero.playAria")} />
          </div>
          <div className="h-pan dark rise d3">
            <div className="pan-author">
              <img src="/guia/capa.jpg" alt={t("offer.coverAlt")} />
              <div>
                <b>{t("offer.author")}</b>
                <div className="small muted">{t("offer.crefito")}</div>
              </div>
            </div>
            <div className="price">
              <small>{t("offer.installments")}</small>
              <strong>{t("offer.price")}</strong>
              <div className="muted" style={{ fontSize: 16, marginTop: 10 }}>{t("offer.cash")}</div>
            </div>
            <div className="lifetime">{t.rich("offer.lifetime", { hl })}</div>
            <ToOffer className="cta split">{t("offer.cta")}</ToOffer>
            <div className="muted" style={{ fontSize: 13 }}>{t("offer.safe")}</div>
          </div>
        </section>

        {/* Faixa */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((k) => (
              <div key={k}>
                {ticker.map((item) => (
                  <Fragment key={item}>
                    <span>{item}</span>
                    <i>/</i>
                  </Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Depoimentos */}
        <section id="section-testimonials" className="section dark" style={{ paddingTop: 80, paddingBottom: 80 }}>
          <div className="inner stack" style={{ maxWidth: 1100, gap: 56, alignItems: "stretch" }}>
            <div className="t-head stack" style={{ gap: 14, maxWidth: 820 }}>
              <div className="lbl">{t("testimonials.eyebrow")}</div>
              <h2>{t.rich("testimonials.title", { hl })}</h2>
              <p className="muted" style={{ fontSize: 19 }}>{t("testimonials.lead")}</p>
            </div>
            <div className="t-grid">
              <div className="t-col">{shot(0)}</div>
              <div className="t-col">
                {shot(1)}
                {shot(2)}
              </div>
            </div>
            <div className="stack" style={{ gap: 14 }}>
              <ToOffer>{t("offer.cta")}</ToOffer>
              <p className="small muted" style={{ maxWidth: 640 }}>{t("testimonials.disclaimer")}</p>
            </div>
          </div>
        </section>

        {/* Dores */}
        <section id="section-pains" className="section">
          <div className="inner">
            <div className="pains-top">
              <div>
                <div className="lbl">{t("pains.eyebrow")}</div>
                <h2>{t("pains.title")}</h2>
                <ul className="symptoms">
                  {symptoms.map((s) => (
                    <li key={s} className="row">{s}</li>
                  ))}
                </ul>
              </div>
              <div className="sciatic">
                <video src="/guia/ciatico.mp4" autoPlay muted loop playsInline preload="metadata" aria-label={t("pains.videoLabel")} />
                <p className="muted" style={{ fontSize: 13, marginTop: 10 }}>{t("pains.videoCaption")}</p>
              </div>
            </div>
            <div>
              {pains.map((p) => (
                <div key={p.title} className="pain row">
                  <h3>{p.title}</h3>
                  <p className="muted">{p.text}</p>
                </div>
              ))}
              <div className="row" />
            </div>
            <div className="stack" style={{ gap: 24, paddingTop: 40 }}>
              <p className="statement">{t("pains.closing")}</p>
              <ToOffer>{t("offer.cta")}</ToOffer>
            </div>
          </div>
        </section>

        {/* Já tentou */}
        <section id="section-tried" className="section" style={{ paddingTop: 8 }}>
          <div className="inner">
            <div className="lbl" style={{ marginBottom: 16 }}>{t("tried.eyebrow")}</div>
            <h2 style={{ fontSize: "clamp(30px,4.2vw,52px)", marginBottom: 28, maxWidth: 780 }}>{t("tried.title")}</h2>
            <div>
              {tried.map((it) => (
                <div key={it.name} className="tried row">
                  <h3>{it.name}</h3>
                  <p className="muted">{it.text}</p>
                </div>
              ))}
              <div className="row" />
            </div>
            <p className="statement sm" style={{ marginTop: 28 }}>{t("tried.note")}</p>
          </div>
        </section>

        {/* Módulos */}
        <section id="section-modules" className="section" style={{ paddingBottom: 56 }}>
          <div className="inner" style={{ maxWidth: 1040 }}>
            <div style={{ marginBottom: 36 }}>
              <div className="lbl" style={{ marginBottom: 16 }}>{t("modules.eyebrow")}</div>
              <h2 style={{ fontSize: "clamp(32px,4.6vw,54px)", maxWidth: 720 }}>{t("modules.title")}</h2>
            </div>
            <div className="mod-grid">
              <ol className="mods">
                {modules.map((m, i) => (
                  <li key={m.title} className="mod row">
                    <span className="mod-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{m.title}</h3>
                      <p className="muted">{m.text}</p>
                    </div>
                    {m.tag && <span className="lbl tag">{m.tag}</span>}
                  </li>
                ))}
                <li className="row" aria-hidden="true" />
              </ol>
              <div className="phone">
                <div>
                  <div>
                    <img src="/guia/area-membros.jpg" alt={t("modules.phoneAlt")} loading="lazy" />
                  </div>
                </div>
                <p className="small muted" style={{ marginTop: 14, textAlign: "center" }}>{t("modules.phoneCaption")}</p>
              </div>
            </div>
            <div style={{ marginTop: 56 }}>
              <div className="lbl" style={{ marginBottom: 14 }}>{t("modules.equipEyebrow")}</div>
              <div className="exercises">
                {EXERCISES.map((src, i) => (
                  <img key={src} src={src} alt={exercises[i]} loading="lazy" />
                ))}
              </div>
              <p className="muted" style={{ fontSize: 16, marginTop: 14 }}>{t("modules.equipCaption")}</p>
            </div>
          </div>
        </section>

        {/* Aviso */}
        <div style={{ padding: "8px 24px 64px" }}>
          <div className="warning" role="note">
            <span className="lbl">{t("warning.label")}</span>
            <p>{t("warning.text")}</p>
          </div>
        </div>

        {/* Autor */}
        <section id="section-author" className="author">
          <div className="author-photo">
            <img src="/guia/autor.jpg" alt={t("author.photoAlt")} loading="lazy" />
          </div>
          <div className="author-txt">
            <div className="lbl">{t("author.eyebrow")}</div>
            <h2 style={{ fontSize: "clamp(34px,4.6vw,54px)" }}>{t("author.name")}</h2>
            <p className="muted">{t("author.bio")}</p>
            <ul className="stats row">
              {stats.map((s) => (
                <li key={s.label}>
                  <b>{s.value}</b>
                  <div className="small muted">{s.label}</div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Oferta */}
        <section id="oferta" className="section dark">
          <div id="section-price" className="checkout">
            <div>
              <div className="lbl">{t("checkout.eyebrow")}</div>
              <h2 style={{ fontSize: "clamp(34px,4.6vw,54px)" }}>{t("checkout.title")}</h2>
              <div className="price big">
                <small>{t("offer.installments")}</small>
                <strong>{t("offer.price")}</strong>
              </div>
              <div className="muted">{t("offer.cash")}</div>
              <img className="cover" src="/guia/capa.jpg" alt={t("offer.coverAlt")} loading="lazy" />
            </div>
            <div>
              <ul>
                {checkout.map((it) => (
                  <li key={it.text} className="row">
                    {it.strong && <b>{it.strong}</b>} {it.text}
                  </li>
                ))}
                <li className="row" aria-hidden="true" style={{ padding: 0 }} />
              </ul>
              <BuyLink label={t("checkout.cta")} />
              <div className="small muted">{t("checkout.note")}</div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="section-faq" className="faq">
          <h2 style={{ fontSize: "clamp(32px,4.6vw,54px)" }}>{t("faq.title")}</h2>
          <div>
            {faqs.map((f, i) => (
              <details key={f.q} name="guia-faq" className="row" open={i === 0}>
                <summary>{f.q}</summary>
                <p className="muted">{f.a}</p>
              </details>
            ))}
            <div className="row" />
          </div>
        </section>

        {/* Final */}
        <section id="section-final-cta" className="final">
          <div className="inner stack" style={{ maxWidth: 900, gap: 28 }}>
            <h2>{t("final.title")}</h2>
            <ToOffer className="cta light">{t("final.cta")}</ToOffer>
            <p>{t("final.note")}</p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <p>{t("footer.disclaimer")}</p>
        <p>{t("footer.credit")}</p>
      </footer>
    </div>
  )
}
