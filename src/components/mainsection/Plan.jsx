
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import checkmark from "../../assets/images/svg/checkmark.svg";
import { PlanData } from "../../utils/helper";


gsap.registerPlugin(ScrollTrigger);



const Plan = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const mediaQuery = gsap.matchMedia();

      mediaQuery.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const heading = section.querySelector(".pricing-heading");
          const intro = section.querySelector(".pricing-intro");
          const cards = section.querySelectorAll(".pricing-card");

          gsap.from([heading, intro], {
            autoAlpha: 0,
            y: 24,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 85%",
              once: true,
            },
          });

          gsap.from(cards, {
            autoAlpha: 0,
            y: 32,
            duration: 0.65,
            stagger: 0.16,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cards[0],
              start: "top 85%",
              once: true,
            },
          });
        }
      );

      return () => mediaQuery.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-lite-orange py-16 sm:py-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-297 px-6 ">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-297 text-center max-sm:mb-8">

          <h2 className="pricing-heading font-rubik font-semibold text-dark text-5xl max-md:text-4xl max-sm:text-2xl leading-119 max-sm:leading-117">
            Friendly Pricing <span className="text-orange-red"> Plans</span>
          </h2>

          <p className="pricing-intro mx-auto mt-4 max-sm:mt-3.75 leading-150 max-w-115 font-lato text-sm text-[#686868] sm:text-base">
            Lorem ipsum dolor sit amet consectetur adipiscing eli mattis sit
            phasellus mollis sit aliquam sit nullam.
          </p>

        </div>

        {/* Pricing Cards */}
        <div className="pricing-cards mx-auto grid w-full grid-cols-1 justify-items-center gap-y-10 md:grid-cols-2 md:gap-x-6 lg:grid-cols-3 lg:gap-x-27">

          {PlanData.map((plan, index) => (
            <div
              key={plan.id}
              className={`pricing-card relative flex min-h-87.5 w-full max-w-77 max-sm:max-w-full max-md:max-w-[80%] min-w-0 flex-col ${
                index === 1
                  ? "border-t border-[#D6D0CB] pt-8 md:border-t-0 md:pt-0 md:before:absolute md:before:-left-3 md:before:top-0 md:before:h-full md:before:w-px md:before:bg-[#D6D0CB] lg:before:-left-13.5"
                  : index === 2
                    ? "border-t border-[#D6D0CB] pt-8 lg:border-t-0 lg:pt-0 lg:before:absolute lg:before:-left-13.5 lg:before:top-0 lg:before:h-full lg:before:w-px lg:before:bg-[#D6D0CB]"
                    : ""
              }`}
            >

              {/* Price and Badge */}
              <div className="mb-3.75 flex w-full items-center justify-between gap-3">

                <h3 className="whitespace-nowrap font-rubik text-4xl font-semibold text-dark text-custom-4xl max-sm:text-2xl max-sm:leading-117 leading-119">
                  {plan.price}
                </h3>

                <span
                  className={`shrink-0 rounded-md px-2 py-1.5 font-lato text-sm font-normal leading-normal ${plan.badge}`}
                >
                  {plan.name}
                </span>

              </div>

              {/* Description */}
              <p className="font-lato text-base font-normal leading-normal text-charcoal">
                {plan.description}
              </p>

              {/* Included */}
              <h4 className="my-6 font-lato text-base font-bold text-dark">
                What's included?
              </h4>

              {/* Messages */}
              <div className="mb-6 flex items-center gap-1.5 font-lato text-sm leading-150 text-charcoal">

                <img
                  src={checkmark}
                  alt=""
                  className="size-4 shrink-0"
                />

                <span>{plan.messages}</span>

              </div>

              {/* Button */}
              <button
                type="button"
                className="group relative mt-auto flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-sandy-orange bg-sandy-orange px-4 py-3 font-rubik text-sm font-semibold leading-[1.2] text-white sm:text-base"
              >
                <span className="absolute inset-0 z-0 translate-x-[110%] bg-white transition-transform duration-500 ease-in-out group-hover:translate-x-0"></span>

                <span className="relative z-10 font-rubik font-semibold text-white transition-all duration-300 ease-in group-hover:text-sandy-orange">
                  {plan.button}
                </span>
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Plan;
