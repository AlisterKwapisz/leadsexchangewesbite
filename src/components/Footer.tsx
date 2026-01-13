const Footer = () => {
  const links = [
    { name: "How It Works", href: "#lead-details" },
    { name: "FAQ", href: "#faq" },
    { name: "Limited Offer", href: "#limited-offer" },
    { name: "Privacy", href: "/privacy" },
  ];


  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl py-16 lg:py-20">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Leads<span className="text-accent">Exchange</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              Add mortgage enquiries without adding admin. Self-service platform with genuine UK leads, automated follow-up, and proper organisation.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-medium text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} LeadsExchange. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;