"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./christmas.module.css";
import {
  audienceGroups,
  bundleDeliverables,
  christmasFaqItems,
  christmasProductConfig,
  gameCategories,
  howItWorksSteps,
  problemPoints,
  solutionPoints,
} from "@/config/christmas-product";
import {
  trackChristmasCheckoutClick,
  trackChristmasCtaClick,
  trackChristmasPageView,
} from "./analytics";
import {
  ArrowRightIcon,
  CategoryIcon,
  CheckIcon,
  SnowflakeIcon,
  StepIcon,
} from "./ChristmasIcons";

export interface DetectedPreviewAsset {
  src: string;
  title: string;
  category: string;
  description: string;
  formatTag: string;
}

interface ChristmasLandingViewProps {
  coverSrc: string | null;
  previews: DetectedPreviewAsset[];
}

export function ChristmasLandingView({
  coverSrc,
  previews,
}: ChristmasLandingViewProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showStickyMobileBar, setShowStickyMobileBar] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxItem, setLightboxItem] =
    useState<DetectedPreviewAsset | null>(null);

  useEffect(() => {
    trackChristmasPageView();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 18);
      setShowStickyMobileBar(y > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  const checkoutUrl = christmasProductConfig.checkoutUrl;

  const previewCategories = [
    "All",
    ...Array.from(new Set(previews.map((item) => item.category))),
  ];

  const filteredPreviews =
    activeCategory === "All"
      ? previews
      : previews.filter((item) => item.category === activeCategory);

  const heroSideSheets = previews.slice(0, 2);

  return (
    <>
      {/* Storefront Header (Isolated from Portfolio Navigation) */}
      <header
        className={`${styles.topBar} ${isScrolled ? styles.topBarScrolled : ""}`}
      >
        <div className={styles.container}>
          <div className={styles.topBarInner}>
            <a
              href="#top"
              className={styles.brandLockup}
              aria-label="The Great Christmas Game Night — Back to top"
            >
              <span className={styles.brandEmblem}>
                <SnowflakeIcon size={18} />
              </span>
              <span className={styles.brandText}>
                <span className={styles.brandTitle}>
                  The Great Christmas Game Night
                </span>
                <span className={styles.brandSub}>
                  50 Printable Party Games
                </span>
              </span>
            </a>

            <nav className={styles.topNav} aria-label="Page sections">
              <a href="#whats-included" className={styles.topNavLink}>
                What&apos;s Inside
              </a>
              <a href="#previews" className={styles.topNavLink}>
                Previews
              </a>
              <a href="#how-it-works" className={styles.topNavLink}>
                How It Works
              </a>
              <a href="#faq" className={styles.topNavLink}>
                FAQ
              </a>
            </nav>

            <a
              href={checkoutUrl}
              rel="noopener noreferrer"
              onClick={() => trackChristmasCheckoutClick("header")}
              className={`${styles.ctaPrimary} ${styles.ctaPrimaryCompact}`}
            >
              <span>Get Bundle – $5</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* ============================================================
            SECTION 1: HERO SECTION
            ============================================================ */}
        <section className={styles.heroSection} aria-labelledby="hero-heading">
          <div className={styles.snowflakeAccentLeft}>
            <SnowflakeIcon size={120} />
          </div>
          <div className={styles.snowflakeAccentRight}>
            <SnowflakeIcon size={96} />
          </div>

          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div>
                <div className={styles.heroEyebrow}>
                  <SnowflakeIcon size={14} />
                  <span>Instant Digital Download • Printable PDFs</span>
                </div>

                <h1 id="hero-heading" className={styles.heroTitle}>
                  Make This Christmas Unforgettable!
                </h1>

                <p className={styles.heroSubtitle}>
                  50 Fun Christmas Party Games to Bring Everyone Together.
                </p>

                <p className={styles.heroDesc}>
                  Turn your Christmas gathering into an unforgettable
                  celebration with 50 printable games, quizzes, puzzles, and
                  festive challenges. Download instantly, print, and start
                  playing!
                </p>

                <div className={styles.heroPriceRow}>
                  <div className={styles.priceBadge}>
                    <span className={styles.priceAmount}>
                      {christmasProductConfig.price}
                    </span>
                    <span className={styles.priceCurrency}>
                      {christmasProductConfig.currency}
                    </span>
                  </div>
                  <span className={styles.deliveryPill}>
                    <CheckIcon size={16} />
                    <span>
                      Instant Digital Download (No physical item shipped)
                    </span>
                  </span>
                </div>

                <div className={styles.heroCtaGroup}>
                  <a
                    href={checkoutUrl}
                    rel="noopener noreferrer"
                    onClick={() => trackChristmasCheckoutClick("hero_primary")}
                    className={styles.ctaPrimary}
                  >
                    <span>GET ALL 50 GAMES – $5</span>
                    <ArrowRightIcon size={18} />
                  </a>

                  <a
                    href="#whats-included"
                    onClick={() => trackChristmasCtaClick("hero_secondary")}
                    className={styles.ctaSecondary}
                  >
                    <span>See What&apos;s Inside</span>
                  </a>
                </div>

                <p className={styles.reassuranceLine}>
                  <span>Digital Download</span>
                  <span aria-hidden="true">|</span>
                  <span>Print at Home</span>
                  <span aria-hidden="true">|</span>
                  <span>Instant Access</span>
                </p>
              </div>

              {/* Right Column: 3D Product Cover Mockup + Worksheet Previews */}
              <div className={styles.mockupStage}>
                <div className={styles.mockupGlow} aria-hidden="true" />
                <div className={styles.mockupComposition}>
                  {/* Fanned Left Paper Accent */}
                  <div className={styles.sheetBackLeft} aria-hidden="true">
                    {!coverSrc && (
                      <div className={styles.sheetPlaceholderInner}>
                        <span className={styles.sheetPlaceholderBadge}>
                          US Letter
                        </span>
                        <span className={styles.sheetPlaceholderTitle}>
                          8.5 × 11&quot;
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Fanned Right Paper Accent */}
                  <div className={styles.sheetBackRight} aria-hidden="true">
                    {!coverSrc && (
                      <div
                        className={styles.sheetPlaceholderInner}
                        style={{ alignItems: "flex-end", textAlign: "right" }}
                      >
                        <span
                          className={styles.sheetPlaceholderBadge}
                          style={{ alignSelf: "flex-end" }}
                        >
                          A4 + Keys
                        </span>
                        <span className={styles.sheetPlaceholderTitle}>
                          Host PDF
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Center 3D Product Cover */}
                  <div
                    className={`${styles.coverFrame3d} ${
                      coverSrc ? styles.coverFrame3dSquare : ""
                    }`}
                  >
                    <div className={styles.coverSpine} aria-hidden="true" />
                    {coverSrc ? (
                      <Image
                        src={coverSrc}
                        alt="The Great Christmas Game Night — 50 Printable Christmas Party Games Bundle cover"
                        fill
                        priority
                        sizes="(max-width: 768px) 84vw, 360px"
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <div className={styles.coverEditorialFallback}>
                        <div
                          className={styles.coverInnerBorder}
                          aria-hidden="true"
                        />
                        <div>
                          <div className={styles.coverTopRibbon}>
                            50 Printable Party Games
                          </div>
                          <div className={styles.coverMainTitle}>
                            The Great Christmas Game Night
                          </div>
                          <p className={styles.coverSubLabel}>
                            Trivia, Word Puzzles, Charades, Pictionary, Bingo,
                            Scavenger Hunts &amp; More
                          </p>
                        </div>

                        <div className={styles.coverBottomMeta}>
                          <span className={styles.coverChip}>US Letter PDF</span>
                          <span className={styles.coverChip}>A4 PDF</span>
                          <span className={styles.coverChip}>Answer Keys</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {heroSideSheets.length > 0 && (
                  <div className={styles.heroPreviewStrip}>
                    {heroSideSheets.map((sheet) => (
                      <button
                        key={sheet.src}
                        type="button"
                        onClick={() => setLightboxItem(sheet)}
                        className={styles.heroPreviewThumb}
                        aria-label={`Preview ${sheet.title}`}
                      >
                        <div className={styles.heroPreviewImgWrap}>
                          <Image
                            src={sheet.src}
                            alt={sheet.title}
                            fill
                            sizes="(max-width: 768px) 45vw, 200px"
                            style={{ objectFit: "contain" }}
                          />
                        </div>
                        <span className={styles.heroPreviewLabel}>
                          {sheet.formatTag} • Zoom
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                <div className={styles.mockupCaption}>
                  <span className={styles.formatMiniTag}>
                    US Letter Printable PDF
                  </span>
                  <span className={styles.formatMiniTag}>A4 Printable PDF</span>
                  <span className={styles.formatMiniTag}>
                    Separate Host Answer Keys
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 2: THE PROBLEM AND SOLUTION
            ============================================================ */}
        <section
          className={`${styles.section} ${styles.sectionPaper}`}
          aria-labelledby="problem-solution-heading"
        >
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionEyebrow}>
                <span>Stress-Free Holiday Hosting</span>
              </div>
              <h2
                id="problem-solution-heading"
                className={styles.sectionTitle}
              >
                Running Out of Ideas for Christmas Entertainment?
              </h2>
              <p className={styles.sectionLead}>
                Organizing holiday entertainment is hard when everyone wants
                something different. Instead of spending hours hunting down
                mismatched games, get one ready-to-print collection that makes
                hosting effortless.
              </p>
            </div>

            <div className={styles.splitGrid}>
              <div className={styles.problemCard}>
                <div className={`${styles.cardColumnLabel} ${styles.labelProblem}`}>
                  <span>The Holiday Hosting Challenge</span>
                </div>
                <ul className={styles.pointList}>
                  {problemPoints.map((item) => (
                    <li key={item.title} className={styles.pointItem}>
                      <span
                        className={`${styles.pointIconWrap} ${styles.pointIconProblem}`}
                        aria-hidden="true"
                      >
                        ✕
                      </span>
                      <div>
                        <h3 className={styles.pointTitle}>{item.title}</h3>
                        <p className={styles.pointText}>{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.solutionCard}>
                <div className={`${styles.cardColumnLabel} ${styles.labelSolution}`}>
                  <span>The Ready-to-Play Solution</span>
                </div>
                <ul className={styles.pointList}>
                  {solutionPoints.map((item) => (
                    <li key={item.title} className={styles.pointItem}>
                      <span
                        className={`${styles.pointIconWrap} ${styles.pointIconSolution}`}
                        aria-hidden="true"
                      >
                        <CheckIcon size={16} />
                      </span>
                      <div>
                        <h3 className={styles.pointTitle}>{item.title}</h3>
                        <p className={styles.pointText}>{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 3: WHAT'S INCLUDED
            ============================================================ */}
        <section
          id="whats-included"
          className={`${styles.section} ${styles.sectionCream}`}
          aria-labelledby="whats-included-heading"
        >
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionEyebrow}>
                <span>Inside The Bundle</span>
              </div>
              <h2 id="whats-included-heading" className={styles.sectionTitle}>
                50 Christmas Games. Endless Holiday Fun.
              </h2>
              <p className={styles.sectionLead}>
                A balanced mix of sit-down quizzes, cozy puzzles, creative
                challenges, and lively group games—complete with separate host
                answer guides.
              </p>
            </div>

            <div className={styles.categoryGrid}>
              {gameCategories.map((category) => (
                <article key={category.id} className={styles.categoryCard}>
                  <div className={styles.categoryIcon}>
                    <CategoryIcon iconKey={category.iconKey} />
                  </div>
                  <h3 className={styles.categoryTitle}>{category.title}</h3>
                  <p className={styles.categoryDesc}>{category.description}</p>
                </article>
              ))}
            </div>

            <div className={styles.includedStrip}>
              <span className={styles.includedStripItem}>
                <CheckIcon size={17} />
                <span>50 Unique Games &amp; Activities</span>
              </span>
              <span className={styles.includedStripItem}>
                <CheckIcon size={17} />
                <span>US Letter Printable PDF</span>
              </span>
              <span className={styles.includedStripItem}>
                <CheckIcon size={17} />
                <span>A4 Printable PDF</span>
              </span>
              <span className={styles.includedStripItem}>
                <CheckIcon size={17} />
                <span>Separate Host Answer Key PDFs</span>
              </span>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 4: PRODUCT PREVIEW GALLERY
            ============================================================ */}
        <section
          id="previews"
          className={`${styles.section} ${styles.sectionPaper}`}
          aria-labelledby="previews-heading"
        >
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionEyebrow}>
                <span>Printable Editions &amp; Previews</span>
              </div>
              <h2 id="previews-heading" className={styles.sectionTitle}>
                See the Printable Editions &amp; Included PDFs
              </h2>
              <p className={styles.sectionLead}>
                {previews.length > 0
                  ? "Browse real previews of the printable game sheets, trivia pages, puzzles, host answer guides, and US Letter / A4 formats."
                  : "Every purchase includes print-ready PDF editions formatted cleanly for home and office printers, with separate host answer key PDFs."}
              </p>
            </div>

            {previews.length > 0 ? (
              <>
                <div
                  className={styles.filterRow}
                  role="tablist"
                  aria-label="Filter product previews"
                >
                  {previewCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`${styles.filterBtn} ${
                        activeCategory === cat ? styles.filterBtnActive : ""
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div
                  className={`${styles.galleryGrid} ${
                    filteredPreviews.length === 5 ? styles.galleryGridFeatured : ""
                  }`}
                >
                  {filteredPreviews.map((preview, idx) => (
                    <article key={preview.src} className={styles.previewCard}>
                      <button
                        type="button"
                        onClick={() => setLightboxItem(preview)}
                        className={styles.previewImageButton}
                        aria-label={`Zoom preview: ${preview.title}`}
                      >
                        <Image
                          src={preview.src}
                          alt={`${preview.title} — ${preview.description}`}
                          fill
                          sizes={
                            filteredPreviews.length === 5 && idx < 2
                              ? "(max-width: 640px) 100vw, 50vw"
                              : "(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                          }
                          style={{ objectFit: "contain" }}
                        />
                      </button>
                      <div className={styles.previewCardBody}>
                        <div className={styles.previewTagRow}>
                          <span className={styles.previewTag}>
                            {preview.category}
                          </span>
                          <span className={styles.previewFormatPill}>
                            {preview.formatTag}
                          </span>
                        </div>
                        <h3 className={styles.previewTitle}>{preview.title}</h3>
                        <p className={styles.previewDesc}>
                          {preview.description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              /* Honest format & deliverable overview when real preview images have not been uploaded yet */
              <div className={styles.editionCardsGrid}>
                <article className={styles.editionCard}>
                  <div className={styles.editionHeader}>
                    <span className={styles.editionBadge}>Edition 01</span>
                    <span className={styles.editionSize}>8.5 × 11 in</span>
                  </div>
                  <h3 className={styles.previewTitle}>
                    US Letter Printable PDF
                  </h3>
                  <p className={styles.previewDesc}>
                    Full 50-game collection formatted specifically for standard
                    North American Letter paper—including trivia rounds, word
                    puzzles, Charades, Pictionary, Bingo, and scavenger hunts.
                  </p>
                </article>

                <article className={styles.editionCard}>
                  <div className={styles.editionHeader}>
                    <span className={styles.editionBadge}>Edition 02</span>
                    <span className={styles.editionSize}>210 × 297 mm</span>
                  </div>
                  <h3 className={styles.previewTitle}>A4 Printable PDF</h3>
                  <p className={styles.previewDesc}>
                    Identical 50-game collection laid out natively for A4 paper
                    so printers across the UK, Europe, India, Australia, and
                    beyond print cleanly without resizing.
                  </p>
                </article>

                <article className={styles.editionCard}>
                  <div className={styles.editionHeader}>
                    <span className={styles.editionBadge}>Host Files</span>
                    <span className={styles.editionSize}>Answer Keys</span>
                  </div>
                  <h3 className={styles.previewTitle}>
                    Separate Host Answer Guide PDFs
                  </h3>
                  <p className={styles.previewDesc}>
                    Dedicated answer key PDFs kept separate from player sheets,
                    covering trivia quizzes, riddles, emoji challenges, word
                    puzzles, and observation games.
                  </p>
                </article>
              </div>
            )}
          </div>
        </section>

        {/* ============================================================
            SECTION 5: HOW IT WORKS
            ============================================================ */}
        <section
          id="how-it-works"
          className={`${styles.section} ${styles.sectionIvory}`}
          aria-labelledby="how-it-works-heading"
        >
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionEyebrow}>
                <span>Fast &amp; Simple</span>
              </div>
              <h2 id="how-it-works-heading" className={styles.sectionTitle}>
                Your Christmas Game Night Starts in 3 Simple Steps
              </h2>
            </div>

            <div className={styles.stepsGrid}>
              {howItWorksSteps.map((step, index) => (
                <article key={step.step} className={styles.stepCard}>
                  <div className={styles.stepNumberRow}>
                    <span className={styles.stepNumber}>Step {step.step}</span>
                    <span className={styles.stepIconCircle}>
                      <StepIcon index={index} />
                    </span>
                  </div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 6: WHO IS IT FOR?
            ============================================================ */}
        <section
          className={`${styles.section} ${styles.sectionPaper}`}
          aria-labelledby="who-is-it-for-heading"
        >
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionEyebrow}>
                <span>Made For Every Gathering</span>
              </div>
              <h2 id="who-is-it-for-heading" className={styles.sectionTitle}>
                Who Is The Great Christmas Game Night For?
              </h2>
              <p className={styles.sectionLead}>
                Whether you&apos;re hosting a cozy living-room evening or a
                full-room holiday celebration, pick the games that match your
                group.
              </p>
            </div>

            <div className={styles.audienceGrid}>
              {audienceGroups.map((group) => (
                <article key={group.title} className={styles.audienceCard}>
                  <h3 className={styles.audienceTitle}>
                    <span className={styles.audienceDot} aria-hidden="true" />
                    <span>{group.title}</span>
                  </h3>
                  <p className={styles.audienceDesc}>{group.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 7: PRODUCT VALUE AND OFFER
            ============================================================ */}
        <section
          className={`${styles.section} ${styles.sectionGreen}`}
          aria-labelledby="offer-heading"
        >
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div
                className={`${styles.sectionEyebrow} ${styles.sectionEyebrowGold}`}
              >
                <SnowflakeIcon size={14} />
                <span>Complete Printable Bundle</span>
              </div>
              <h2
                id="offer-heading"
                className={`${styles.sectionTitle} ${styles.sectionTitleLight}`}
              >
                Everything You Need for an Amazing Christmas Game Night!
              </h2>
            </div>

            <div className={styles.offerCard}>
              <div>
                <h3
                  className={styles.serifHeading}
                  style={{
                    fontSize: "1.6rem",
                    fontWeight: 800,
                    color: "var(--xmas-green-deep)",
                    margin: "0 0 6px",
                  }}
                >
                  50 Christmas Games Bundle
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "var(--xmas-muted)",
                    fontSize: "0.96rem",
                  }}
                >
                  The Great Christmas Game Night — Instant Digital Download
                </p>

                <ul className={styles.offerChecklist}>
                  {bundleDeliverables.map((item) => (
                    <li key={item} className={styles.offerCheckItem}>
                      <span
                        style={{
                          color: "var(--xmas-green)",
                          flexShrink: 0,
                          marginTop: "2px",
                        }}
                      >
                        <CheckIcon size={18} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.offerPricePanel}>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--xmas-red)",
                  }}
                >
                  One-Time Purchase
                </span>
                <div className={styles.offerBigPrice}>
                  {christmasProductConfig.price}
                </div>
                <span
                  style={{
                    fontSize: "0.84rem",
                    fontWeight: 600,
                    color: "var(--xmas-muted)",
                  }}
                >
                  USD • Instant PDF Download
                </span>

                <a
                  href={checkoutUrl}
                  rel="noopener noreferrer"
                  onClick={() => trackChristmasCheckoutClick("offer_box")}
                  className={styles.ctaPrimary}
                  style={{ width: "100%" }}
                >
                  <span>GET INSTANT ACCESS – $5</span>
                </a>

                <span
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--xmas-muted)",
                  }}
                >
                  Secure checkout via SuperProfile
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 8: FAQ
            ============================================================ */}
        <section
          id="faq"
          className={`${styles.section} ${styles.sectionIvory}`}
          aria-labelledby="faq-heading"
        >
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionEyebrow}>
                <span>Questions &amp; Answers</span>
              </div>
              <h2 id="faq-heading" className={styles.sectionTitle}>
                Frequently Asked Questions
              </h2>
              <p className={styles.sectionLead}>
                Everything you need to know about downloading, printing, and
                hosting your Christmas party games.
              </p>
            </div>

            <div className={styles.faqList}>
              {christmasFaqItems.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className={`${styles.faqItem} ${
                      isOpen ? styles.faqItemOpen : ""
                    }`}
                  >
                    <button
                      type="button"
                      className={styles.faqTrigger}
                      aria-expanded={isOpen}
                      aria-controls={`xmas-faq-panel-${idx}`}
                      id={`xmas-faq-btn-${idx}`}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    >
                      <span>{item.question}</span>
                      <span
                        className={`${styles.faqChevron} ${
                          isOpen ? styles.faqChevronOpen : ""
                        }`}
                        aria-hidden="true"
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m6 9 6 6 6-6"
                          />
                        </svg>
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={`xmas-faq-panel-${idx}`}
                        role="region"
                        aria-labelledby={`xmas-faq-btn-${idx}`}
                        className={styles.faqPanel}
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 9: FINAL CTA
            ============================================================ */}
        <section
          className={`${styles.section} ${styles.sectionGreen}`}
          aria-labelledby="final-cta-heading"
        >
          <div className={styles.container}>
            <div className={styles.finalCtaBox}>
              <div className={styles.finalPricePill}>
                <span>{christmasProductConfig.price}</span>
                <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                  {christmasProductConfig.currency}
                </span>
              </div>

              <h2
                id="final-cta-heading"
                className={`${styles.sectionTitle} ${styles.sectionTitleLight}`}
                style={{ marginBottom: 0 }}
              >
                Make This Christmas One to Remember!
              </h2>

              <p
                className={`${styles.sectionLead} ${styles.sectionLeadLight}`}
              >
                Bring everyone together with 50 fun-filled Christmas activities.
              </p>

              <a
                href={checkoutUrl}
                rel="noopener noreferrer"
                onClick={() => trackChristmasCheckoutClick("final_cta")}
                className={styles.ctaPrimaryGold}
              >
                <span>GET ALL 50 CHRISTMAS GAMES – $5</span>
                <ArrowRightIcon size={18} />
              </a>

              <p
                style={{
                  margin: 0,
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  color: "var(--xmas-gold-light)",
                }}
              >
                Instant Digital Download
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Isolated Storefront Footer */}
      <footer className={styles.storeFooter}>
        <div className={styles.container}>
          <div className={styles.storeFooterInner}>
            <p style={{ margin: 0 }}>
              The Great Christmas Game Night — Digital Printable Bundle (PDF) •
              No physical item shipped
            </p>
            <div className={styles.storeFooterLinks}>
              <Link href="/privacy" className={styles.storeFooterLink}>
                Privacy Policy
              </Link>
              <Link href="/terms" className={styles.storeFooterLink}>
                Terms of Service
              </Link>
              <a
                href={`mailto:${christmasProductConfig.supportEmail}`}
                className={styles.storeFooterLink}
              >
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Non-obstructive Sticky Mobile Purchase Bar */}
      {showStickyMobileBar && (
        <div className={styles.mobileStickyBar} role="region" aria-label="Quick purchase bar">
          <div className={styles.mobileStickyPrice}>
            <span className={styles.mobileStickyPriceVal}>
              {christmasProductConfig.price}
            </span>
            <span className={styles.mobileStickyPriceSub}>
              50 Games • Instant PDF
            </span>
          </div>
          <a
            href={checkoutUrl}
            rel="noopener noreferrer"
            onClick={() => trackChristmasCheckoutClick("mobile_sticky")}
            className={`${styles.ctaPrimary} ${styles.ctaPrimaryCompact}`}
          >
            <span>GET ALL 50 GAMES – $5</span>
          </a>
        </div>
      )}

      {/* Lightbox Modal for Real Preview Images */}
      {lightboxItem && (
        <div
          className={styles.lightboxOverlay}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className={styles.lightboxDialog}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.lightboxClose}
              aria-label="Close preview"
              onClick={() => setLightboxItem(null)}
            >
              ✕
            </button>
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "4 / 3",
                backgroundColor: "var(--xmas-cream)",
              }}
            >
              <Image
                src={lightboxItem.src}
                alt={lightboxItem.title}
                fill
                sizes="(max-width: 820px) 100vw, 820px"
                style={{ objectFit: "contain" }}
              />
            </div>
            <div style={{ padding: "16px 20px" }}>
              <h3 className={styles.previewTitle}>{lightboxItem.title}</h3>
              <p className={styles.previewDesc}>{lightboxItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
