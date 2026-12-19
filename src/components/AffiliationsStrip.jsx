const AFFILIATIONS = [
  { name: "The Arogí Foundation", logo: "/assets/base44/arogi-new-logo.png" },
  { name: "AviationAI", logo: "/assets/base44/5d8e8a4ad_AviationAI.png" },
  { name: "CloudAngles", logo: "/assets/base44/b434a1150_cloudangles-11.png" },
  {
    name: "Learn With Bhargav",
    logo: "/assets/base44/c292545a0_LearnWithBhargav.png",
  },
  {
    name: "Omega Chi Sigma",
    logo: "/assets/base44/f15f981d2_OmegaChiSigma.png",
  },
  {
    name: "Penn State",
    logo: "/assets/base44/b0e3ee36b_Penn-State-University-Logo-2015-present.png",
    logoDark: "/assets/base44/PennState-DarkMode.png",
  },
  { name: "VerRes", logo: "/assets/projects/verres.png" },
];
const LOOP = [...AFFILIATIONS, ...AFFILIATIONS];
const ALL = [...LOOP, ...LOOP];

export default function AffiliationsStrip() {
  return (
    <section className="affiliations-strip py-12 overflow-hidden border-y border-border">
      <div className="relative">
        <div
          className="flex gap-10 pr-10 sm:gap-16 sm:pr-16 lg:gap-24 lg:pr-24 will-change-transform"
          style={{
            width: "max-content",
            animation: "scroll-x 36s linear infinite",
          }}
        >
          {ALL.map((aff, i) => (
            <div
              key={i}
              aria-hidden={i >= AFFILIATIONS.length}
              className="flex w-36 sm:w-44 md:w-52 lg:w-56 items-center justify-center whitespace-nowrap cursor-default select-none hover:scale-105 transition-transform duration-200"
            >
              {aff.logoDark ? (
                <>
                  <img
                    src={aff.logo}
                    alt={aff.name}
                    className="h-14 sm:h-20 md:h-24 lg:h-28 w-full object-contain dark:hidden"
                  />
                  <img
                    src={aff.logoDark}
                    alt={aff.name}
                    className="hidden h-14 sm:h-20 md:h-24 lg:h-28 w-full object-contain dark:block"
                  />
                </>
              ) : (
                <img
                  src={aff.logo}
                  alt={aff.name}
                  className="h-14 sm:h-20 md:h-24 lg:h-28 w-full object-contain "
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll-x {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
