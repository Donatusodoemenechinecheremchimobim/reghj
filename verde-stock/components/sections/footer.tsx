export function Footer() {
  return (
    <footer className="border-t border-border py-20">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <div className="font-display text-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold" /> Verde Stock
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-[220px]">
              Concentrated capital management for families and institutions.
            </p>
          </div>
          <div>
            <h4 className="text-xs tracking-wide text-muted-foreground mb-4">Firm</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#approach" className="hover:text-gold">Approach</a></li>
              <li><a href="#performance" className="hover:text-gold">Performance</a></li>
              <li><a href="#" className="hover:text-gold">Team</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs tracking-wide text-muted-foreground mb-4">Access</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#access" className="hover:text-gold">Mandates</a></li>
              <li><a href="#contact" className="hover:text-gold">Apply</a></li>
              <li><a href="#" className="hover:text-gold">Investor login</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs tracking-wide text-muted-foreground mb-4">Legal</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-gold">Disclosures</a></li>
              <li><a href="#" className="hover:text-gold">Privacy</a></li>
              <li><a href="#" className="hover:text-gold">ADV</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-7 border-t border-border flex flex-col md:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <span>© 2026 Verde Stock Capital Management. All rights reserved.</span>
          <span>Past performance does not guarantee future results.</span>
        </div>
      </div>
    </footer>
  );
}
