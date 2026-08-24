function HomePage() {
  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div>
          <p style={styles.badge}>QUICKBITE</p>

          <h1 style={styles.heading}>
            Delicious food,
            <br />
            delivered to you.
          </h1>

          <p style={styles.description}>
            Discover great restaurants, choose your favorite meals,
            and enjoy quick and easy food ordering.
          </p>

          <div style={styles.buttons}>
            <a href="/restaurants" style={styles.primaryButton}>
              Browse Restaurants
            </a>

            <a href="/order" style={styles.secondaryButton}>
              Place an Order
            </a>
          </div>
        </div>

        <div style={styles.foodIcon}>
          🍔
        </div>
      </section>

      <section style={styles.features}>
        <div style={styles.featureCard}>
          <div style={styles.icon}>🍽️</div>
          <h3>Great Restaurants</h3>
          <p>Explore restaurants and different cuisines.</p>
        </div>

        <div style={styles.featureCard}>
          <div style={styles.icon}>⚡</div>
          <h3>Quick Ordering</h3>
          <p>Place your order easily with just a few clicks.</p>
        </div>

        <div style={styles.featureCard}>
          <div style={styles.icon}>🚚</div>
          <h3>Fast Delivery</h3>
          <p>Get your favorite food delivered to your door.</p>
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 60px)",
    padding: "40px 8%",
  },

  hero: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "60px",
    borderRadius: "24px",
    background: "linear-gradient(135deg, #fff4e6, #ffe0b2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "40px",
  },

  badge: {
    color: "#e85d04",
    fontWeight: "bold",
    letterSpacing: "2px",
    marginBottom: "15px",
  },

  heading: {
    fontSize: "48px",
    lineHeight: "1.1",
    margin: "0 0 20px",
    color: "#222",
  },

  description: {
    maxWidth: "550px",
    fontSize: "18px",
    lineHeight: "1.6",
    color: "#555",
  },

  buttons: {
    display: "flex",
    gap: "15px",
    marginTop: "30px",
  },

  primaryButton: {
    background: "#e85d04",
    color: "white",
    padding: "13px 22px",
    borderRadius: "8px",
    fontWeight: "bold",
  },

  secondaryButton: {
    background: "white",
    color: "#e85d04",
    padding: "13px 22px",
    borderRadius: "8px",
    fontWeight: "bold",
    border: "1px solid #e85d04",
  },

  foodIcon: {
    fontSize: "130px",
  },

  features: {
    maxWidth: "1100px",
    margin: "40px auto 0",
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
  },

  featureCard: {
    background: "white",
    padding: "25px",
    borderRadius: "14px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
  },

  icon: {
    fontSize: "32px",
  },
};

export default HomePage;