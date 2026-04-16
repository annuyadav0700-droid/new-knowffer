import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.main}>

      {/* ═══════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════ */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroBlob1} />
          <div className={styles.heroBlob2} />
          <div className={styles.heroBlob3} />
          <div className={styles.heroGrid} />
        </div>

        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroBadge}>
            <span className={styles.heroBadgeDot} />
            Now live in Bangalore · Join 500+ local businesses
          </div>

          <h1 className={styles.heroTitle}>
            The smartest<br />
            <span className={styles.gradientText}>loyalty platform</span><br />
            for local businesses
          </h1>

          <p className={styles.heroSubtitle}>
            Knowffer turns one-time visitors into lifelong regulars. Stamp cards, fraud-proof QR verification, real-time analytics — all in one beautiful app.
          </p>

          <div className={styles.heroCtas}>
            <a href="/onboarding" className={styles.ctaPrimary}>
              Start Free Trial
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a href="#how-it-works" className={styles.ctaSecondary}>
              See How It Works
            </a>
          </div>

          <div className={styles.heroStats}>
            {[
              { value: '500+', label: 'Local Shops' },
              { value: '25K+', label: 'Happy Customers' },
              { value: '1M+', label: 'Stamps Issued' },
              { value: '98%', label: 'Fraud Blocked' },
            ].map((s, i) => (
              <div key={i} className={styles.heroStat}>
                <div className={styles.heroStatValue}>{s.value}</div>
                <div className={styles.heroStatLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          LOGOS / TRUST BAR
      ═══════════════════════════════════════════ */}
      <section className={styles.trustBar}>
        <div className="container">
          <p className={styles.trustLabel}>Trusted by 500+ businesses across India</p>
          <div className={styles.trustLogos}>
            {['☕ Bean & Brew Co.', '🍛 Spice Garden', '💪 FitFuel Gym', '📚 Bookworm Corner', '💈 Glow Salon', '🍕 Pizza Prime'].map((b, i) => (
              <span key={i} className={styles.trustLogo}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          HOW IT WORKS
      ═══════════════════════════════════════════ */}
      <section id="how-it-works" className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.sectionTag}>How It Works</div>
            <h2 className={styles.sectionTitle}>Simple for customers.<br />Powerful for businesses.</h2>
            <p className={styles.sectionSubtitle}>Four steps is all it takes to turn a first-time visitor into a loyal regular.</p>
          </div>

          <div className={styles.stepsGrid}>
            {[
              { step: '01', icon: '🏬', title: 'Walk Into a Knowffer Shop', desc: 'Look for the Knowffer sticker at any registered local business near you.', color: '#3b82f6' },
              { step: '02', icon: '📷', title: 'Scan the Counter QR', desc: 'Open Knowffer, tap Scan, and point at the physical QR on the checkout counter.', color: '#8b5cf6' },
              { step: '03', icon: '🛡️', title: 'GPS Verifies Your Visit', desc: 'Our geofence technology confirms you are physically at the shop — zero fraud possible.', color: '#06b6d4' },
              { step: '04', icon: '🎁', title: 'Collect Stamps & Win Rewards', desc: 'Fill your digital stamp card and redeem free coffees, discounts, desserts and more!', color: '#10b981' },
            ].map((step, i) => (
              <div key={i} className={styles.stepCard} style={{ '--step-color': step.color } as any}>
                <div className={styles.stepNumber}>{step.step}</div>
                <div className={styles.stepIcon}>{step.icon}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
                {i < 3 && <div className={styles.stepArrow}>→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FEATURES — FOR BUSINESSES
      ═══════════════════════════════════════════ */}
      <section className={`${styles.section} ${styles.sectionDark}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.sectionTag} style={{ color: '#60a5fa', borderColor: '#1d4ed8' }}>For Business Owners</div>
            <h2 className={styles.sectionTitle} style={{ color: 'white' }}>Everything you need to<br /><span className={styles.gradientText}>grow customer loyalty</span></h2>
          </div>

          <div className={styles.featuresGrid}>
            {[
              { icon: '🏪', title: 'Instagram-Style Profile', desc: 'Build a beautiful shop profile with cover photo, bio, timing and location that customers discover.', tag: 'Branding' },
              { icon: '📲', title: 'Static Printable QR', desc: 'Get a unique QR code to laminate and place on your counter. No app needed for customers at the counter.', tag: 'Setup' },
              { icon: '✅', title: 'Real-Time Scan Approval', desc: 'When a customer scans your QR, you get an instant notification to approve or reject the stamp request.', tag: 'Control' },
              { icon: '📍', title: 'GPS Geofence Protection', desc: "Set your own radius. Only customers physically at your shop can earn stamps — you decide the distance.", tag: 'Security' },
              { icon: '📢', title: 'Daily Offer Publishing', desc: 'Push time-limited offers to all your loyalty customers. Drive footfall on slow days with a single tap.', tag: 'Marketing' },
              { icon: '📊', title: 'Customer Analytics', desc: 'See total visits, daily footfall, most loyal customers, and stamps issued — all in a clean dashboard.', tag: 'Insights' },
            ].map((f, i) => (
              <div key={i} className={styles.featureCard}>
                <div className={styles.featureTag}>{f.tag}</div>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SOCIAL PROOF / TESTIMONIALS
      ═══════════════════════════════════════════ */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.sectionTag}>Testimonials</div>
            <h2 className={styles.sectionTitle}>Loved by shop owners<br />and their customers</h2>
          </div>

          <div className={styles.testimonialsGrid}>
            {[
              { quote: "Since adding Knowffer, 60% of my customers come back within 7 days. The stamp card creates a real habit.", name: "Arjun Mehta", role: "Owner, Local Bean Cafe ☕", stars: 5 },
              { quote: "The geofence feature gives me peace of mind. I know every single stamp was earned by someone who actually visited.", name: "Priya Nair", role: "Owner, Spice Garden 🍛", stars: 5 },
              { quote: "I earned a free dessert after just 3 visits! The app is so smooth and the notifications remind me to go back.", name: "Rahul Sharma", role: "Customer, Spice Garden", stars: 5 },
            ].map((t, i) => (
              <div key={i} className={styles.testimonialCard}>
                <div className={styles.testimonialStars}>{'⭐'.repeat(t.stars)}</div>
                <p className={styles.testimonialQuote}>"{t.quote}"</p>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar}>{t.name[0]}</div>
                  <div>
                    <div className={styles.testimonialName}>{t.name}</div>
                    <div className={styles.testimonialRole}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          PRICING
      ═══════════════════════════════════════════ */}
      <section id="pricing" className={`${styles.section} ${styles.sectionAlt}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className={styles.sectionTag}>Pricing</div>
            <h2 className={styles.sectionTitle}>Simple, transparent pricing<br />for every size of business</h2>
            <p className={styles.sectionSubtitle}>Start free for 14 days. No credit card required.</p>
          </div>

          <div className={styles.pricingGrid}>
            {[
              {
                name: 'Starter', price: '₹999', period: '/month',
                desc: 'Perfect for small shops and solo owners',
                color: '#3b82f6', popular: false,
                features: ['Up to 200 customers/month', '1 Shop Profile', 'Static QR Code', 'Basic Analytics', 'Daily Offer Publishing', 'Email Support'],
              },
              {
                name: 'Growth', price: '₹2,499', period: '/month',
                desc: 'For growing businesses with loyal regulars',
                color: '#8b5cf6', popular: true,
                features: ['Unlimited customers', '3 Shop Profiles', 'Printable QR + Campaign QR', 'Advanced Analytics', 'Push Notifications', 'GPS Geofencing Controls', 'Priority Support'],
              },
            ].map((plan, i) => (
              <div key={i} className={`${styles.pricingCard} ${plan.popular ? styles.pricingCardPopular : ''}`} style={{ '--plan-color': plan.color } as any}>
                {plan.popular && <div className={styles.popularBadge}>⭐ Most Popular</div>}
                <h3 className={styles.pricingName}>{plan.name}</h3>
                <p className={styles.pricingDesc}>{plan.desc}</p>
                <div className={styles.pricingPrice}>
                  <span className={styles.pricingAmount} style={{ color: plan.color }}>{plan.price}</span>
                  <span className={styles.pricingPeriod}>{plan.period}</span>
                </div>
                <ul className={styles.pricingFeatures}>
                  {plan.features.map((f, j) => (
                    <li key={j} className={styles.pricingFeatureItem}>
                      <span style={{ color: plan.color }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <a href="/onboarding" className={styles.pricingCta} style={{ background: plan.popular ? plan.color : 'transparent', color: plan.popular ? 'white' : plan.color, borderColor: plan.color }}>
                  Get Started Free
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          BOTTOM CTA BANNER
      ═══════════════════════════════════════════ */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaBannerBlob} />
        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
          <h2 className={styles.ctaBannerTitle}>Ready to grow your loyal customer base?</h2>
          <p className={styles.ctaBannerSubtitle}>Join 500+ local businesses already using Knowffer. Setup takes less than 5 minutes.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/onboarding" className={styles.ctaPrimary}>Start 14-Day Free Trial →</a>
            <a href="#how-it-works" className={styles.ctaSecondary} style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>Learn More</a>
          </div>
        </div>
      </section>

    </div>
  );
}
