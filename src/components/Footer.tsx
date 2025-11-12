const Footer = () => {
  const links = [
    { name: "Work", href: "#work" },
    { name: "Proof", href: "#proof" },
    { name: "Contact", href: "#contact" },
    { name: "Privacy", href: "/privacy" },
  ];


  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl py-16 lg:py-20">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-4">Wiwy Consulting</h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              Transforming businesses through custom AI automation solutions. Save time, scale operations, and focus on what matters most.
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
            © {new Date().getFullYear()} Wiwy Consulting. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;