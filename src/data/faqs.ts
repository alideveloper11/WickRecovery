export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    id: "information-required",
    question: "What information should I provide when requesting recovery?",
    answer:
      "Share your exact location (What3Words, live GPS pin, or motorway marker post), vehicle registration, make/model, transmission type (AWD, EV, manual, automatic), whether the wheels roll freely, and your preferred destination garage or address.",
  },
  {
    id: "covered-areas",
    question: "Which areas does Wick Recovery cover?",
    answer:
      "We operate across Greater London, the M25 corridor, Surrey, Kent, and surrounding regional motorway junctions, with scheduled long-distance and intercity vehicle transport available nationwide.",
  },
  {
    id: "vehicle-types",
    question: "What types of vehicles can you recover and transport?",
    answer:
      "Our fleet handles everyday hatchbacks, SUVs, vans, electric vehicles (EVs), lowered performance cars, classics, and non-runners using tilt-and-slide flatbeds, wheel skates, and low-angle loading ramps.",
  },
  {
    id: "destination-options",
    question: "Can my vehicle be transported to a chosen garage or address?",
    answer:
      "Yes. Once loaded, we can deliver directly to your preferred workshop, dealership, auction hub, or home address with transit protection and live status updates.",
  },
  {
    id: "arrival-time",
    question: "How quickly can a flatbed arrive at my breakdown location?",
    answer:
      "Dispatch routing assigns the nearest available recovery unit immediately. Typical ETAs are ~20–45 minutes depending on traffic conditions, motorway congestion, and your exact corridor.",
  },
];