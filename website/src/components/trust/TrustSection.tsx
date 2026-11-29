
import {cards, str, image, link, type Fields} from "@/lib/indus-home";
import Image from "next/image";

const originalRegistrations = [
  {
    name: "SECP",
    category: "Company incorporation",
    image: "/images/trust/secp.png",
    alt: "Securities and Exchange Commission of Pakistan logo",
  },
  {
    name: "Gilgit Baltistan DTS",
    category: "Tourism registration",
    image: "/images/trust/dts.png",
    alt: "Gilgit Baltistan Directorate of Tourist Services logo",
  },
  {
    name: "FBR",
    category: "Tax registration",
    image: "/images/trust/fbr.jpg",
    alt: "Federal Board of Revenue Pakistan logo",
  },
];

export default function TrustSection({content}: {content?:Fields} = {}) {
  const registrations = cards<{name:string;category:string;image:string;alt:string}>(content, originalRegistrations, r=>({name:str(r.name),category:str(r.category),image:image(r.image),alt:str(r.alt,str(r.name))}));
  return (
    <section
      aria-labelledby="trust-section-title"
      className="w-full bg-[#f7f8f6] px-5 py-8 sm:px-8 sm:py-12"
     data-indus-clean-section="true">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7 text-center" data-indus-clean-header="true">
          
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#b18432] sm:text-xs">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#c39a43] align-middle" />
            Company Registration
          </p>
<h2
            id="trust-section-title"
            className="text-[clamp(26px,3vw,34px)] font-extrabold leading-tight tracking-[-0.04em] text-[#103448]"
           data-indus-clean-heading="true" data-indus-centered-title="true">
            {str(content?.title,"Travel With")} <span style={{ color: "#118f84" }}>{str(content?.highlight,"Confidence")}</span>
          </h2>
          
        </div>

        <div className="indus-trust-grid grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5" data-indus-registration-grid="true">
          {registrations.map((item) => (
            <article
              key={item.name}
              className="group flex min-h-[180px] flex-col items-center justify-center rounded-2xl border border-[#e1e7e4] bg-white px-4 py-4 text-center shadow-[0_5px_20px_rgba(12,38,48,0.045)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#1bb8a8] hover:shadow-[0_16px_34px_rgba(12,55,65,0.12)] motion-reduce:transform-none motion-reduce:transition-none"
            >
              <div className="flex h-[65px] w-full items-center justify-center">
                <Image
                  src={item.image || "/images/trust/secp.png"}
                  unoptimized={item.image.startsWith("/api/")}
                  alt={item.alt}
                  width={112}
                  height={82}
                  className="max-h-[60px] w-auto max-w-[150px] object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
                />
              </div>

              <h3 className="mt-2 text-[16px] font-extrabold tracking-[-0.02em] text-[#103448]">
                {item.name}
              </h3>
              <p className="mt-1.5 text-sm text-[#627985]">
                {item.category}
              </p>

              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#edf6f0] px-4 py-1.5 text-[12px] font-semibold text-[#167447] transition-colors duration-300 group-hover:bg-[#dff2e7]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4"
                >
                  <path
                    d="m4 10 4 4 8-8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Registered
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

