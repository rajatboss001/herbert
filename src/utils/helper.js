import checklist_icon from "../assets/images/svg/checklist_icon.svg";
import forms_icon from "../assets/images/svg/forms_icon.svg";
import language_icon from "../assets/images/svg/language_icon.svg";

export const SWIPER_DATA = [
  {
    img: checklist_icon,
    title: "Interactive Forms",
    para: "Simplify visa application forms",
  },

  {
    img: forms_icon,
    title: "Document Checklist",
    para: "Personalized document preparation",
  },

  {
    img: language_icon,
    title: "Language Assistance",
    para: "German language skills assessment",
  },
];

export const FEATURES = [
  {
    img: `<svg width="7" height="20" viewBox="0 0 7 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.808 19.44V3.84C2.664 3.92 2.464 4.008 2.208 4.104C1.968 4.184 1.704 4.28 1.416 4.392C1.128 4.488 0.856 4.584 0.6 4.68C0.344 4.76 0.144 4.832 0 4.896V2.16C0.192 2.064 0.448 1.936 0.768 1.776C1.104 1.616 1.456 1.44 1.824 1.248C2.192 1.056 2.536 0.848001 2.856 0.624001C3.192 0.400001 3.448 0.192 3.624 0H6.504V19.44H2.808Z" fill="white"/>
</svg>
`,
    title: "Find out which visa you might want",
  },

  {
    img: `<svg width="13" height="19" viewBox="0 0 13 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 18.312V16.492C0.504 15.4093 1.16667 14.4387 1.988 13.58C2.80933 12.7027 3.70533 11.8347 4.676 10.976C5.404 10.3227 6.00133 9.78133 6.468 9.352C6.93467 8.92267 7.29867 8.54 7.56 8.204C7.82133 7.868 8.008 7.52267 8.12 7.168C8.232 6.81333 8.288 6.37467 8.288 5.852C8.288 4.116 7.18667 3.248 4.984 3.248C4.23733 3.248 3.49067 3.332 2.744 3.5C2.016 3.64933 1.316 3.85467 0.644 4.116V0.784C1.35333 0.541333 2.17467 0.354667 3.108 0.224C4.06 0.0746668 4.96533 0 5.824 0C7.91467 0 9.48267 0.522667 10.528 1.568C11.592 2.59467 12.124 3.99467 12.124 5.768C12.124 7 11.816 8.05467 11.2 8.932C10.6027 9.79067 9.81867 10.64 8.848 11.48C8.08267 12.152 7.35467 12.8053 6.664 13.44C5.97333 14.056 5.39467 14.7093 4.928 15.4H12.292V18.312H0Z" fill="white"/>
</svg>`,
    title: "Receive a checklist with all necessary documents",
  },

  {
    img: `<svg width="13" height="19" viewBox="0 0 13 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.376 18.592C4.83467 18.592 4.228 18.5547 3.556 18.48C2.884 18.4053 2.23067 18.3027 1.596 18.172C0.961333 18.0413 0.429333 17.892 0 17.724V14.42C0.765333 14.7373 1.55867 14.9707 2.38 15.12C3.22 15.2693 4.032 15.344 4.816 15.344C6.14133 15.344 7.12133 15.1667 7.756 14.812C8.40933 14.4387 8.736 13.7667 8.736 12.796C8.736 11.9933 8.44667 11.424 7.868 11.088C7.308 10.752 6.496 10.584 5.432 10.584H2.604L2.884 7.812H5.236C6.31867 7.812 7.112 7.63467 7.616 7.28C8.12 6.90667 8.372 6.328 8.372 5.544C8.372 4.76 8.08267 4.18133 7.504 3.808C6.944 3.416 6.03867 3.22 4.788 3.22C3.98533 3.22 3.18267 3.304 2.38 3.472C1.596 3.64 0.905333 3.85467 0.308 4.116V0.896C0.905333 0.634667 1.67067 0.42 2.604 0.252C3.556 0.084 4.49867 0 5.432 0C7.672 0 9.36133 0.466667 10.5 1.4C11.6387 2.33333 12.208 3.53733 12.208 5.012C12.208 5.88933 12.0027 6.72 11.592 7.504C11.2 8.26933 10.584 8.82933 9.744 9.184C10.7147 9.48267 11.424 9.98667 11.872 10.696C12.3387 11.3867 12.572 12.2173 12.572 13.188C12.572 14.42 12.264 15.4373 11.648 16.24C11.0507 17.0427 10.2107 17.64 9.128 18.032C8.064 18.4053 6.81333 18.592 5.376 18.592Z" fill="white"/>
</svg>`,
    title: "Write your CV / Motivation Letter with Herbert",
  },
];

export const PlanData = [
    
  {
    id: 1,
    price: "$5/mo",
    name: "Basic",
    badge: "bg-black text-white",
    description:
      "Ideal for newcomers! Get quick and reliable answers to your basic questions about German immigration policies. Perfect for a brief introduction without long-term commitment.",
    messages: "10 messages",
    button: "Upgrade to Basic",
  },

  {
    id: 2,
    price: "$10/mo",
    name: "Standard",
    badge: "bg-[#FFDF55] text-black",
    description:
      "Your go-to resource for thorough visa application preparation. Ensure you have all the necessary information and answers to confidently navigate the German visa process.",
    messages: "25 messages",
    button: "Upgrade to Standard",
  },

  {
    id: 3,
    price: "$20/mo",
    name: "Premium",
    badge: "bg-[#FF492B] text-white",
    description:
      "Have Herbert accompany you throughout your entire visa application journey. With extensive message credits, you can ask questions whenever you need, ensuring a smooth and informed experience.",
    messages: "50 messages",
    button: "Upgrade to Premium",
  },
  
];

export const FEATURES_DATA = [
  {
    img: `<svg width="15" height="19" viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.736 18.032V14.252H0V11.676L9.212 0H12.516V11.2H14.28V14.252H12.516V18.032H8.736ZM3.612 11.34H9.38V4.172L3.612 11.34Z" fill="white"/>
</svg>`,
    title: "Help prepare for your visa interview",
  },

  {
    img: `<svg width="13" height="19" viewBox="0 0 13 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.32 18.312C4.77867 18.312 4.18133 18.2747 3.528 18.2C2.89333 18.144 2.268 18.0507 1.652 17.92C1.05467 17.7893 0.532 17.6307 0.0840001 17.444V14.168C0.737333 14.448 1.50267 14.672 2.38 14.84C3.276 14.9893 4.07867 15.064 4.788 15.064C6.05733 15.064 7 14.8587 7.616 14.448C8.25067 14.0373 8.568 13.3373 8.568 12.348C8.568 11.4707 8.35333 10.8267 7.924 10.416C7.51333 10.0053 6.68267 9.8 5.432 9.8H0V7.672L0.476 0H11.2L10.92 2.912H3.696L3.444 6.888H6.16C8.344 6.888 9.93067 7.364 10.92 8.316C11.9093 9.268 12.404 10.6587 12.404 12.488C12.404 14.2613 11.8067 15.68 10.612 16.744C9.436 17.7893 7.672 18.312 5.32 18.312Z" fill="white"/>
</svg>`,
    title: "Practice your German interactively with Herbert",
  },

  {
    img: `<svg width="15" height="19" viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.084 18.592C4.732 18.592 2.95867 18.0133 1.764 16.856C0.588 15.6987 0 13.916 0 11.508V7.644C0 6.15067 0.317333 4.83467 0.952 3.696C1.60533 2.53867 2.52933 1.63333 3.724 0.980001C4.91867 0.326667 6.328 0 7.952 0C8.88533 0 9.69733 0.0560004 10.388 0.168001C11.0787 0.280001 11.7413 0.448 12.376 0.672V3.92C11.2 3.45333 9.80933 3.22 8.204 3.22C6.67333 3.22 5.516 3.556 4.732 4.228C3.948 4.9 3.556 5.78667 3.556 6.888V7.756C4.15333 7.32667 4.85333 7.00933 5.656 6.804C6.45867 6.58 7.196 6.468 7.868 6.468C10.0147 6.468 11.592 6.99067 12.6 8.036C13.608 9.08133 14.112 10.556 14.112 12.46C14.112 13.6547 13.86 14.7187 13.356 15.652C12.8707 16.5667 12.1147 17.2853 11.088 17.808C10.0613 18.3307 8.72667 18.592 7.084 18.592ZM7.112 15.792C8.32533 15.792 9.23067 15.5027 9.828 14.924C10.4253 14.3453 10.724 13.5707 10.724 12.6C10.724 11.5547 10.4627 10.752 9.94 10.192C9.41733 9.632 8.49333 9.352 7.168 9.352C6.552 9.352 5.92667 9.464 5.292 9.688C4.65733 9.912 4.07867 10.2013 3.556 10.556V12.264C3.556 14.616 4.74133 15.792 7.112 15.792Z" fill="white"/>
</svg>`,
    title:
      "Let Herbert guide you through your fresh start in Germany once you get there.",
  },
];

export const navData = [
  {
    id: 1,
    title: "Herbert",
    path: "/",
  },
  {
    id: 2,
    title: "Sources",
    path: "/source",
  },
  {
    id: 3,
    title: "Our Vision",
    path: "/features",
  },
];

export default navData;


