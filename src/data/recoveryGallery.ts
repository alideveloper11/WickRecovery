export interface RecoveryGalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  zoomLabel?: string;
}

export const recoveryGalleryData: RecoveryGalleryItem[] = [
  {
    id: "motorway-recovery-unit",
    title: "Motorway Recovery Unit",
    subtitle: "Rapid tilt-and-slide recovery bed.",
    image: "/images/gallery/motorway-recovery-unit.jpg",
    imageAlt: "Yellow recovery flatbed loading a silver car on the motorway",
  },
  {
    id: "wheel-securing-procedure",
    title: "Wheel Securing Procedure",
    subtitle: "Certified damage-free tie-downs.",
    image: "/images/gallery/wheel-securing-procedure.jpg",
    imageAlt: "Technician securing a blue hatchback wheel next to a recovery truck",
  },
  {
    id: "en-route-vehicle-transit",
    title: "En-Route Vehicle Transit",
    subtitle: "Long-distance and local transit.",
    image: "/images/gallery/en-route-vehicle-transit.jpg",
    imageAlt: "Recovery lorry transporting a grey SUV in motorway traffic",
  },
  {
    id: "workshop-delivery-bays",
    title: "Workshop Delivery Bays",
    subtitle: "Direct workshop handover.",
    image: "/images/gallery/workshop-delivery-bays.jpg",
    imageAlt: "Mechanics inspecting a blue hatchback on a workshop lift",
  },
];