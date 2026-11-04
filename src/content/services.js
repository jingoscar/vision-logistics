import {
  TruckIcon,
  DocumentCheckIcon,
  CubeTransparentIcon,
  BeakerIcon,
} from '@heroicons/react/24/outline'

// Draft copy for the new services — confirm wording with Vision before launch.
export const EXTRA_SERVICES = [
  {
    slug: 'transport-distribution',
    name: 'Transport & Distribution',
    icon: TruckIcon,
    summary: 'Road transportation and distribution across Peninsular Malaysia, connected to our Klang warehouse.',
    subtitle: 'Moving your cargo by road from our warehouse to your customers across Peninsular Malaysia.',
    intro: [
      'Through Vision Integrated, our transportation arm, we provide road haulage and distribution services that connect our Klang distribution centre to your customers and partners.',
      'Combine transport with our warehousing and freight services for a single, coordinated supply chain managed by one team.',
    ],
    points: [
      'Road haulage across Peninsular Malaysia',
      'Distribution from our Klang warehouse',
      'Door-to-door delivery',
      'Inbound & outbound logistics',
    ],
    features: [
      { title: 'Scheduled Deliveries', desc: 'Planned delivery runs that fit your order and replenishment cycles.' },
      { title: 'Warehouse Integration', desc: 'Pick, pack and dispatch directly from our distribution centre.' },
      { title: 'Door to Door', desc: 'Collection and delivery handled end to end by our team.' },
      { title: 'One Point of Contact', desc: 'A single team coordinating transport, storage and freight.' },
    ],
  },
  {
    slug: 'customs-brokerage',
    name: 'Customs Brokerage',
    icon: DocumentCheckIcon,
    summary: 'Customs clearance and documentation handled by our experienced team.',
    subtitle: 'Let our team manage customs clearance, documentation and duties on your behalf.',
    intro: [
      'Our logistics-certified team manages the complexities of imported and exported goods, preparing documentation and handling customs clearance so your cargo keeps moving.',
      'Customs brokerage can be booked on its own or together with our sea freight, air freight and warehousing services.',
    ],
    points: [
      'Import & export customs clearance',
      'Preparation of shipping documentation',
      'Duties & taxes handling',
      'Coordination with ports and agents',
    ],
    features: [
      { title: 'Clearance', desc: 'Customs declarations prepared and submitted for import and export cargo.' },
      { title: 'Documentation', desc: 'Commercial and shipping documents checked before your cargo moves.' },
      { title: 'Duties & Taxes', desc: 'Guidance on applicable duties and handling of payments.' },
      { title: 'Agent Network', desc: 'Trusted local agents in Sabah and Sarawak for East Malaysia clearance.' },
    ],
  },
  {
    slug: 'project-logistics',
    name: 'Project Logistics',
    icon: CubeTransparentIcon,
    summary: 'Planned, end-to-end logistics for large, complex or time-critical project cargo.',
    subtitle: 'Planning and coordination for large, complex and time-critical cargo movements.',
    intro: [
      'Project cargo needs careful planning. We work with you from the start to plan routes, transport modes and timelines for complex shipments.',
      'Our team coordinates every party involved — from collection to final delivery — and keeps you updated at each stage.',
    ],
    points: [
      'Shipment planning & route assessment',
      'Multi-modal sea, air and road coordination',
      'Dedicated project coordination',
      'Delivery scheduling to site',
    ],
    features: [
      { title: 'Planning', desc: 'Routes, modes and timelines agreed before your cargo moves.' },
      { title: 'Coordination', desc: 'One team managing carriers, agents and documentation.' },
      { title: 'Visibility', desc: 'Regular updates at every stage of the project.' },
      { title: 'Flexibility', desc: 'Solutions adapted to the size and timing of each project.' },
    ],
  },
  {
    slug: 'reefer',
    name: 'Reefer',
    icon: BeakerIcon,
    summary: 'Temperature-controlled LCL & FCL shipping for frozen and chilled cargo to East Malaysia.',
    subtitle: 'Temperature-controlled shipping for frozen and chilled cargo between West and East Malaysia.',
    intro: [
      'Through Vision Cold Chain, we offer LCL and FCL reefer services for temperature-sensitive cargo shipped from Peninsular Malaysia to Sabah and Sarawak.',
      'Check our Frozen & Chill and FCL Reefer & Chill sailing schedules for upcoming departures.',
    ],
    points: [
      'LCL Reefer to East Malaysia',
      'FCL Reefer to East Malaysia',
      'Frozen & chilled cargo',
      'Customs clearance & documentation',
    ],
    features: [
      { title: 'LCL Reefer', desc: 'Share temperature-controlled container space for smaller shipments.' },
      { title: 'FCL Reefer', desc: 'Dedicated reefer containers for larger volumes.' },
      { title: 'Frozen & Chilled', desc: 'Containers set to the temperature your cargo requires.' },
      { title: 'Regular Sailings', desc: 'Scheduled departures to Sabah and Sarawak.' },
    ],
  },
]

export const ENQUIRY_SERVICE_OPTIONS = [
  'Sea Freight – LCL',
  'Sea Freight – FCL',
  'Air Freight',
  'Warehousing',
  ...EXTRA_SERVICES.map((s) => s.name),
  'General Enquiry',
]
