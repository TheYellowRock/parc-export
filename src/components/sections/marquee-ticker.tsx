const MARQUEE =
  "Volvo · Scania · DAF · Mercedes-Benz · MAN · Renault Trucks · Iveco · Volvo · Scania · DAF · ";

export function MarqueeTicker() {
  return (
    <section className="border-y border-[#222222] bg-[#0a0a0a] py-6">
      <div className="overflow-hidden whitespace-nowrap">
        <div className="marquee-track">
          <span className="font-heading px-8 text-2xl tracking-wide text-[#F5C400] uppercase">
            {MARQUEE}
          </span>
          <span className="font-heading px-8 text-2xl tracking-wide text-[#F5C400] uppercase">
            {MARQUEE}
          </span>
        </div>
      </div>
    </section>
  );
}
