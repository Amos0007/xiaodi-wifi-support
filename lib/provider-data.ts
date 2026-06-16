export type Audience = "home" | "business";

export type OfferPlan = {
  name: string;
  price: string;
  label?: string;
  subprice?: string;
  features: string[];
  highlight?: string;
};

export type OfferSection = {
  id: string;
  title: string;
  audience: Audience;
  badge?: string;
  summary: string;
  image: string;
  gallery?: string[];
  plans: OfferPlan[];
  notes?: string[];
};

export type ProviderItem = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  logo?: string;
  theme: string;
  sections: OfferSection[];
};

export const providers: ProviderItem[] = [
  {
    slug: "unifi",
    name: "TM Unifi",
    short: "Home fibre, business fibre, TV/iPad add-on and Netflix bundle.",
    intro:
      "Unifi provides home and business fibre broadband plans with WiFi 6 router, free month promotions, device add-ons, Netflix bundle options and business connectivity packages.",
    logo: "/providers/unifi-logo.png",
    theme: "orange",
    sections: [
      {
        id: "unifi-home-main",
        title: "Unifi Home Fibre",
        audience: "home",
        badge: "Home Package",
        summary:
          "Unifi Home Fibre package for household users. Suitable for browsing, streaming, online classes, gaming and multi-device home usage.",
        image: "/plans/UnifiHome.jpg",
        plans: [
          {
            name: "100Mbps",
            price: "RM89",
            label: "Home Basic",
            features: [
              "Free 3 months promotion",
              "24 months contract",
              "Certified WiFi 6 router",
              "Voice standard rate: Mobile / All Fixed Line 20 sen/min",
            ],
          },
          {
            name: "300Mbps",
            price: "RM129",
            label: "Recommended",
            highlight: "Free 3 Months",
            features: [
              "Free 3 months broadband waiver",
              "24 months contract",
              "Certified WiFi 6 router",
              "Free 600 minutes to fixed and mobile",
              "TM fixed line call rate: FREE",
              "Other fixed line: 10 sen/min",
            ],
          },
          {
            name: "500Mbps",
            price: "RM149",
            label: "Family / Gaming",
            highlight: "Free 3 Months",
            features: [
              "Free 3 months broadband waiver",
              "24 months contract",
              "Certified WiFi 6 router",
              "Better for streaming, gaming and many devices",
              "Free 600 minutes to fixed and mobile",
            ],
          },
        ],
        notes: [
          "Best for normal home fibre customers.",
          "Use this section when customers ask for basic Unifi home package.",
        ],
      },
      {
        id: "unifi-home-addon",
        title: "Unifi Home + TV / iPad Add-on",
        audience: "home",
        badge: "Device Add-on",
        summary:
          "Unifi home campaign with optional device add-on. Customers can choose TV or iPad add-on together with selected fibre plans.",
        image: "/plans/winback-unifi.jpg",
        plans: [
          {
            name: "300Mbps",
            price: "RM129",
            label: "Device Add-on",
            features: [
              "Samsung / Sharp 43-inch TV add-on from RM10/month",
              "Free 600 minutes to fixed and mobile",
              "WiFi 6 Combo Box",
              "36 months contract shown in reference image",
            ],
          },
          {
            name: "500Mbps",
            price: "RM149",
            label: "TV / iPad Option",
            highlight: "Popular",
            features: [
              "Sharp 55-inch TV add-on from RM10/month",
              "iPad 11-inch A16 128GB add-on from RM10/month",
              "Samsung / Sharp 65-inch TV add-on from RM20/month",
              "WiFi 6 Combo Box",
              "36 months contract shown in reference image",
            ],
          },
          {
            name: "1Gbps",
            price: "RM249",
            label: "Premium Device Bundle",
            features: [
              "Samsung / Sharp 65-inch TV add-on from RM10/month",
              "Samsung / Sharp 75-inch TV add-on from RM20/month",
              "WiFi 7 Combo Box shown for high speed plan",
              "36 months contract shown in reference image",
            ],
          },
        ],
      },
      {
        id: "unifi-home-netflix",
        title: "Unifi Home + Netflix Plan",
        audience: "home",
        badge: "Netflix Bundle",
        summary:
          "Unifi broadband plan bundled with Netflix. Suitable for customers who want fibre internet and entertainment in one package.",
        image: "/plans/unifi-netflix.jpg",
        plans: [
          {
            name: "100Mbps + Netflix",
            price: "RM118.90",
            features: [
              "Netflix Basic 720p HD",
              "WiFi 6 Combo Box",
              "Suitable for light streaming",
              "After 24 months price shown in visual: RM125.90",
            ],
          },
          {
            name: "300Mbps + Netflix",
            price: "RM142",
            highlight: "Best Value",
            features: [
              "Netflix Basic 720p HD",
              "WiFi 6 Combo Box",
              "Good for family entertainment",
              "After 24 months price shown in visual: RM165.90",
            ],
          },
          {
            name: "500Mbps + Netflix",
            price: "RM203.90",
            features: [
              "Netflix Standard 1080p Full HD",
              "WiFi 6 Combo Box",
              "Better for multiple users and streaming",
            ],
          },
          {
            name: "1Gbps + Netflix",
            price: "RM293.90",
            features: [
              "Netflix Standard 1080p Full HD",
              "High speed home entertainment plan",
              "Suitable for large home usage",
            ],
          },
          {
            name: "2Gbps + Netflix",
            price: "RM363.90",
            features: [
              "Netflix Standard 1080p Full HD",
              "Highest home broadband bundle in this section",
              "Suitable for heavy users",
            ],
          },
        ],
      },
      {
        id: "unifi-business-main",
        title: "Unifi Business Fibre Plans",
        audience: "business",
        badge: "Business Fibre",
        summary:
          "Business fibre plans focused on consistent stability, fast office connectivity and WiFi 6 features for business use.",
        image: "/plans/unifi-business.jpg",
        plans: [
          {
            name: "100Mbps Business",
            price: "RM99",
            features: [
              "Upload 50Mbps",
              "Free calls worth RM50",
              "Add-on Mesh WiFi from as low as RM15/month",
              "Suitable for small office",
            ],
          },
          {
            name: "300Mbps Business",
            price: "RM139",
            highlight: "Recommended",
            features: [
              "Upload 50Mbps",
              "Free calls worth RM50",
              "WiFi 6 Certified Router",
              "WiFi 6 Certified Mesh",
              "Good for office daily use",
            ],
          },
          {
            name: "500Mbps Business",
            price: "RM179",
            features: [
              "Upload 100Mbps",
              "Free calls worth RM70",
              "WiFi 6 Certified Router",
              "WiFi 6 Certified Mesh",
              "Suitable for medium business usage",
            ],
          },
          {
            name: "1Gbps Business",
            price: "RM319",
            features: [
              "Upload 500Mbps",
              "Free calls worth RM70",
              "WiFi 6 Certified Combo Box",
              "WiFi 6 Certified Mesh",
            ],
          },
          {
            name: "2Gbps Business",
            price: "RM369",
            features: [
              "Upload 1Gbps",
              "Free calls worth RM70",
              "WiFi 6 Certified Combo Box",
              "WiFi 6 Certified Mesh",
              "Suitable for bigger office and heavy usage",
            ],
          },
        ],
        notes: [
          "Business section highlights stability, 24-hour commitment and faster connection.",
          "Use this section when customer is applying for office or company use.",
        ],
      },
      {
        id: "unifi-business-campaign",
        title: "Unifi Business Campaign Offerings",
        audience: "business",
        badge: "Business Campaign",
        summary:
          "Campaign packages for businesses that want smart device or Business Shield bundle together with Unifi Biz fibre.",
        image: "/plans/winbackunifibizz.jpg",
        plans: [
          {
            name: "Smart Device 300Mbps",
            price: "RM149",
            features: [
              "Download 300Mbps / Upload 50Mbps",
              "Combo Box RG-BTU + Mesh WiFi 6",
              "Smart TV 43-inch campaign device",
              "36 months contract",
            ],
          },
          {
            name: "Smart Device 500Mbps",
            price: "RM189",
            features: [
              "Download 500Mbps / Upload 100Mbps",
              "Combo Box RG-BTU + Mesh WiFi 6",
              "Smart TV 55-inch or Apple iPad 11-inch A16 WiFi 128GB option",
              "36 months contract",
            ],
          },
          {
            name: "Business Shield 300Mbps",
            price: "RM139",
            features: [
              "Download 300Mbps / Upload 50Mbps",
              "Combo Box RG-BTU + Mesh WiFi 6",
              "Business Shield Standard",
              "Smart app, indoor camera, solar outdoor camera and sensors shown",
            ],
          },
          {
            name: "Business Shield 500Mbps",
            price: "RM179",
            features: [
              "Download 500Mbps / Upload 100Mbps",
              "Combo Box RG-BTU + Mesh WiFi 6",
              "Business Shield Plus",
              "More cameras and sensors shown in campaign visual",
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "time",
    name: "TIME Fibre",
    short: "Home fibre with WiFi 7, installation and device benefits.",
    intro:
      "TIME provides high-speed home fibre packages with WiFi 7 router options, free installation and simple monthly pricing.",
    logo: "/providers/time-logo.png",
    theme: "pink",
    sections: [
      {
        id: "time-home-main",
        title: "TIME Home Fibre with WiFi 7",
        audience: "home",
        badge: "Home Fibre",
        summary:
          "TIME home fibre package with WiFi 7 campaign. Suitable for users who want bigger bandwidth and strong home WiFi performance.",
        image: "/plans/Time-24month.jpg",
        plans: [
          {
            name: "200Mbps",
            price: "RM99/month",
            label: "First Month Free",
            features: [
              "Free device and installation",
              "WiFi 6 router",
              "Upgrade to WiFi 7 router at RM99 shown in visual",
              "24 months contract",
            ],
          },
          {
            name: "600Mbps",
            price: "RM139/month",
            subprice: "RM99 for first 6 months",
            highlight: "Best Value",
            features: [
              "Limited time offer",
              "Free device and installation",
              "WiFi 7 router",
              "24 months contract",
            ],
          },
          {
            name: "1Gbps",
            price: "RM199/month",
            features: [
              "Free devices and installation",
              "WiFi 7 Router + Mesh WiFi",
              "Suitable for heavy streaming and gaming",
              "24 months contract",
            ],
          },
          {
            name: "2Gbps",
            price: "RM379/month",
            features: [
              "Free devices and installation",
              "High-performance WiFi router",
              "2x Mesh WiFi",
              "Best for large home or heavy users",
            ],
          },
        ],
      },
      {
        id: "time-home-complete",
        title: "TIME Complete Package",
        audience: "home",
        badge: "Complete Package",
        summary:
          "Simple TIME package option with free installation and WiFi 6 router included. Good for customers who want a shorter contract term.",
        image: "/plans/time-12month.jpg",
        plans: [
          {
            name: "200Mbps",
            price: "RM119/month",
            features: [
              "Free installation",
              "Comes with WiFi 6 router",
              "12 months contract term",
            ],
          },
          {
            name: "600Mbps",
            price: "RM159/month",
            highlight: "Popular Speed",
            features: [
              "Free installation",
              "Comes with WiFi 6 router",
              "12 months contract term",
            ],
          },
          {
            name: "1Gbps",
            price: "RM219/month",
            features: [
              "Free installation",
              "Comes with WiFi 6 router",
              "12 months contract term",
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "maxis",
    name: "Maxis Home Fibre",
    short: "Home fibre with Free 3 months promo and WiFi 6E router.",
    intro:
      "Maxis Home Fibre packages focus on strong home WiFi coverage, free 3 months promotion, WiFi 6 / WiFi 6E router options and Maxperts support.",
    logo: "/providers/maxis-logo.png",
    theme: "green",
    sections: [
      {
        id: "maxis-home-main",
        title: "Maxis Home Fibre",
        audience: "home",
        badge: "Home Fibre",
        summary:
          "Maxis home fibre package with Free 3 months promotion for selected plans and WiFi 6E router support for high speed options.",
        image: "/plans/Maxis.jpg",
        plans: [
          {
            name: "100Mbps",
            price: "RM89",
            features: [
              "New price shown in package visual",
              "Suitable for basic home use",
              "Next Gen WiFi 6 router ecosystem",
              "Maxperts installation and after sales support shown in poster",
            ],
          },
          {
            name: "300Mbps",
            price: "RM129",
            highlight: "Free 3 Months",
            features: [
              "FREE 3 months promotion shown",
              "New customer offer shown in reference image",
              "Good for family usage and streaming",
              "Router coverage support",
            ],
          },
          {
            name: "500Mbps",
            price: "RM149",
            highlight: "Free 3 Months",
            features: [
              "FREE 3 months promotion shown",
              "Good for work, entertainment and many devices",
              "Better WiFi coverage package positioning",
            ],
          },
          {
            name: "1Gbps",
            price: "RM249",
            features: [
              "High speed home fibre",
              "Suitable for heavy users",
              "Router and Maxperts support highlighted in image",
            ],
          },
          {
            name: "2Gbps",
            price: "RM319",
            features: [
              "Comes with WiFi 6E router shown in visual",
              "Highest Maxis home package in this section",
              "Best for bigger homes and heavy device usage",
            ],
          },
        ],
        notes: [
          "Poster highlights Next Gen WiFi 6 Router, low monthly fee with Maxis Zerolution and Maxperts installation / after sales service.",
        ],
      },
    ],
  },

  {
    slug: "umobile",
    name: "U Mobile",
    short: "U Home 5G package with SIM + router or SIM only option.",
    intro:
      "U Mobile U Home 5G is suitable for customers who prefer 5G home internet without fibre installation. It has SIM + 5G router and SIM-only options.",
    logo: "/providers/umobile-logo.png",
    theme: "teal",
    sections: [
      {
        id: "umobile-home-5g",
        title: "U Home 5G",
        audience: "home",
        badge: "Home 5G",
        summary:
          "U Home 5G gives unlimited high-speed data with 5G and 4G connectivity. Good for homes where fibre installation is not preferred or not available.",
        image: "/plans/Umobile.jpg",
        plans: [
          {
            name: "SIM + 5G Router",
            price: "RM68/month",
            subprice: "RRP RM78",
            highlight: "Router Included",
            features: [
              "Unlimited high-speed data",
              "5G & 4G connectivity",
              "FREE WiFi 6 5G Router RRP RM699",
              "No installation required",
              "Plug-and-play activation",
              "Router covered by 2-year warranty",
              "Supports multiple 5G bands",
            ],
          },
          {
            name: "SIM Only",
            price: "RM68/month",
            subprice: "RRP RM78",
            features: [
              "Unlimited high-speed data",
              "5G & 4G connectivity",
              "No device included",
              "Suitable for customers who already have a compatible device",
            ],
          },
        ],
      },
    ],
  },

  {
    slug: "freshtel",
    name: "Freshtel",
    short: "Affordable home broadband with contract and no-contract options.",
    intro:
      "Freshtel home broadband packages focus on affordable pricing, flexible contract terms, deposit notes and installation options.",
    logo: "/providers/freshtel-logo.png",
    theme: "red",
    sections: [
      {
        id: "freshtel-home-main",
        title: "Freshtel Home Fibre Broadband Internet Package",
        audience: "home",
        badge: "Home Package",
        summary:
          "Freshtel provides 100Mbps, 300Mbps and 500Mbps home packages with different contract terms, installation notes and selected router / mesh options.",
        image: "/plans/freshtel.jpg",
        plans: [
          {
            name: "100Mbps",
            price: "RM69",
            subprice: "24 Months",
            features: [
              "12 months: RM79",
              "No contract: RM99",
              "No contract installation fee RM150 + RM150 deposit for highrise",
              "Landed installation fee RM300 shown",
            ],
          },
          {
            name: "300Mbps",
            price: "RM99",
            subprice: "24 / 30 Months",
            highlight: "Best Value",
            features: [
              "12 months: RM119",
              "24 months: RM99",
              "30 months: RM99",
              "Mesh router included on selected package shown",
              "FOC installation shown",
            ],
          },
          {
            name: "500Mbps",
            price: "RM129",
            subprice: "24 Months",
            features: [
              "12 months: RM149",
              "For selected location only",
              "FOC installation shown",
              "Mesh router included note shown in visual",
            ],
          },
        ],
        notes: [
          "Foreigner passport holder remark shown: RM500 deposit option or one/two years advance payment option.",
          "Use this page for customers asking for budget fibre alternatives.",
        ],
      },
    ],
  },

  {
    slug: "celcomdigi",
    name: "CelcomDigi",
    short: "Business fibre and business 5G WiFi for offices.",
    intro:
      "CelcomDigi business packages are designed for office connectivity, including business fibre and business 5G WiFi options with router, MiFi and outdoor CPE choices.",
    logo: "/providers/celcomdigi-logo.png",
    theme: "blue",
    sections: [
      {
        id: "celcomdigi-business-fibre",
        title: "CelcomDigi Business Fibre Plan",
        audience: "business",
        badge: "Business Fibre",
        summary:
          "Business fibre plan for reliable high-speed office connectivity. Suitable for companies, small offices and work-from-home business use.",
        image: "/plans/celcomdigi.jpg",
        plans: [
          {
            name: "100Mbps",
            price: "RM89",
            subprice: "RRP RM99",
            features: [
              "Unlimited internet",
              "WiFi 6 router",
              "Good for 1–3 users",
            ],
          },
          {
            name: "300Mbps",
            price: "RM89",
            subprice: "RRP RM139",
            highlight: "Promo",
            features: [
              "Unlimited internet",
              "WiFi 6 router",
              "Good for 3–5 users",
              "Get FREE 5G MiFi for mobility from 300Mbps plan and above",
            ],
          },
          {
            name: "500Mbps",
            price: "RM109",
            subprice: "RRP RM159",
            features: [
              "Unlimited internet",
              "WiFi 6 router",
              "Good for 5–8 users",
              "Mesh node included",
            ],
          },
          {
            name: "1Gbps",
            price: "RM189",
            subprice: "RRP RM249",
            features: [
              "Unlimited internet",
              "WiFi 6 router",
              "Good for 8+ users",
              "Mesh node included",
            ],
          },
        ],
      },
      {
        id: "celcomdigi-business-5g",
        title: "CelcomDigi Business 5G WiFi",
        audience: "business",
        badge: "Business 5G",
        summary:
          "Flexible 5G business internet for offices that require mobility, better indoor coverage or a non-fibre option.",
        image: "/plans/celcomdigi.jpg",
        plans: [
          {
            name: "Plan + Outdoor CPE + Router",
            price: "RM149",
            subprice: "RRP RM199",
            features: [
              "Promo price shown for existing customers",
              "RM50 x 24 months shown in visual",
              "For offices that require better indoor connectivity",
            ],
          },
          {
            name: "Plan + Router",
            price: "RM89",
            subprice: "RRP RM149",
            highlight: "Popular",
            features: [
              "RM60 x 24 months shown in visual",
              "WiFi 7 certified router",
              "For offices with good indoor coverage",
            ],
          },
          {
            name: "Plan + MiFi",
            price: "RM69",
            subprice: "RRP RM99",
            features: [
              "RM30 x 24 months shown in visual",
              "For stable internet outside the office",
              "Portable MiFi option",
            ],
          },
          {
            name: "Plan Only",
            price: "RM79",
            subprice: "RRP RM99",
            features: [
              "RM20 x 24 months shown in visual",
              "No device included",
              "Flexible option for business users",
            ],
          },
        ],
      },
    ],
  },
];

export const getProvider = (slug: string) =>
  providers.find((item) => item.slug === slug);
