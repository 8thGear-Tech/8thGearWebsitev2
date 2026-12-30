import type { ImpactReport } from "./types";

const img = (name: string) => `/images/reports/2026-impact-report/${name}.webp`;
const logo = (name: string, file: string) => ({ name, src: img(`partners/${file}`) });

export const impactReport2026: ImpactReport = {
  slug: "2026-impact-report",
  year: "2026",
  title: "Impact Report",
  tagline: "Building alongside MSMEs, founders and young talent across Lagos and the South-West",
  description:
    "How 8thGear Hub & Venture Studio worked with MSMEs, founders and young talent in 2026: 12,000+ entrepreneurs trained, 167 internships and more than ₦62 million in funding unlocked.",
  cover: img("cover"),
  ogImage: "/images/reports/2026-impact-report/og.jpg",
  heroImage: img("collage"),
  yearArt: {
    width: 1700,
    height: 560,
    digits: [
      { src: img("year-1"), x: 0, y: 1, width: 392, height: 551 },
      { src: img("year-2"), x: 396, y: 0, width: 486, height: 560 },
      { src: img("year-3"), x: 889, y: 1, width: 392, height: 551 },
      { src: img("year-4"), x: 1280, y: 9, width: 420, height: 551 },
    ],
  },
  pdf: { href: "/pdfs/8thgear-2026-impact-report.pdf", size: "14 MB" },

  welcome: {
    image: { src: img("ceo"), alt: "Damilola Obidairo, CEO of 8thGear Hub & Venture Studio" },
    lead: "When we opened our doors in Lagos, we made a promise to every business owner who walked in: we do not advise from the sidelines. We build with our clients and stay in. In 2026, that promise came alive at a scale we are proud of.",
    body: [
      "This year, 12,000 learners built core business skills on the Development Bank of Nigeria’s learning platform, and 43 entrepreneurs stepped onto our pitch stages in Akure and Lagos. In our studio, early-stage founders and university researchers turned ideas into ventures, and five research teams won equity investment at FUTA. Through the LSETF/GIZ Employability Support Programme, 199 young people completed training and 167 moved into internships with employers across Lagos. Our free Thursday MSME Clinic welcomed business owners with no appointment and no fee.",
      "Most of all, we celebrate what our founders achieved. Through our programmes and our Business Accountability & Mentorship (BAM) support, more than ₦62 million, €25,000 and US$8,500 in grants and catalytic funding was unlocked for MSMEs and founders. Behind every figure is a business owner, a founder or a graduate taking a real next step.",
      "None of it happens alone. Thank you to our funders and partners, including the Development Bank of Nigeria, LSETF, GIZ, LEAP Africa, Meristem and FUTA, and to our facilitators, mentors and Entrepreneurs in Residence (EIRs) who give their time and expertise.",
      "We envision an Africa, starting right here in Lagos, where every young person with the hunger, ambition and fire to succeed has the means to make it happen. In 2026, we moved closer. In 2027, we are going further.",
    ],
    name: "Damilola Obidairo",
    role: "CEO, 8thGear Hub & Venture Studio",
  },

  about: {
    image: { src: img("team"), alt: "The 8thGear team in branded T-shirts in front of an 8thGear backdrop" },
    body: [
      "8thGear Hub & Venture Studio is an enterprise and innovation platform based in Lagos, Nigeria. We work with micro, small and medium-sized enterprises (MSMEs), early-stage founders, young talent, universities and ecosystem partners to strengthen businesses and support the development of new ventures.",
      "Our work connects three functions. Through the Hub, we provide business development support, skills, networks and access to opportunities. Through the Venture Studio, we work alongside founders and research teams to validate ideas, develop solutions and build ventures. Through ecosystem partnerships, we connect businesses, talent, institutions, funders and technical partners around shared development goals.",
    ],
    mission:
      "To create a safe space for entrepreneurs to test innovations, build value-adding solutions and facilitate sustainable, impact-driven initiatives across Africa.",
    clinic: {
      title: "A practical point of entry for MSMEs",
      time: "Free MSME Clinic, Thursdays, 9:00 a.m. to 3:00 p.m.",
      body: [
        "Providing business owners diagnostics and consultation.",
        "The clinic supports businesses across sectors including agribusiness and processing, logistics, healthcare, light manufacturing and retail.",
      ],
    },
    stats: [
      { value: "960+", label: "MSMEs in our community" },
      { value: "400+", label: "Employers in our network" },
      { value: "9", label: "Venture Studio startups" },
    ],
    accreditations: [
      "NBTE Accredited Skills Training Centre",
      "Cisco Networking Academy",
      "GIZ/EU DigiPlus Alliance Digital Innovation Hub",
      "AfriLabs",
      "Innovation Support Network (ISN)",
    ],
  },

  glance: {
    outcomes: [
      { value: "11", label: "Programmes & masterclasses delivered", note: "Across MSME readiness, venture incubation and talent tracks" },
      { value: "12,000+", label: "MSMEs & entrepreneurs trained", note: "Across digital learning and in-person readiness workshops" },
      { value: "360", label: "Youth & tech talents trained", note: "Across employability, deep-tech and innovation programmes" },
      { value: "37", label: "Businesses mentored", note: "Through BAM, with 5 partner organisations" },
      { value: "167", label: "Internship placements enabled", note: "With employers across Lagos" },
      { value: "₦37.14M", label: "Learner cash & data incentives", note: "₦15.54M cash and ₦21.6M data for the Development Bank of Nigeria (DBN)" },
    ],
    capital: { value: "₦62M+, €25,000 and US$8,500", label: "in grants and catalytic funding unlocked for MSMEs and founders" },
    inclusion: [
      { value: "52%+", label: "Women’s participation & leadership", note: "Majority-female representation across our core cohorts and 70% of DBN top-five grant winners" },
      { value: "18–45", label: "Age range reached", note: "Young talent aged 18–35 and growth-stage MSME founders up to 45", still: true },
      { value: "5%", label: "Persons with disabilities", note: "Supported through accessible venues, plain-language materials and transport stipends" },
      { value: "18 LGAs · 3 states", label: "Geographic footprint", note: "Lagos, Ondo & Kano", still: true },
    ],
    goals: [
      { number: 8, title: "Decent work and economic growth", color: "#a21942" },
      { number: 9, title: "Industry, innovation and infrastructure", color: "#c2410c" },
      { number: 4, title: "Quality education", color: "#c5192d" },
      { number: 17, title: "Partnerships for the goals", color: "#19486a" },
    ],
    hiring: {
      value: "~20%",
      title: "MSMEs we trained are now hiring our talent",
      text: "of LSETF/GIZ ESP graduates hosted as interns by MSMEs in our community",
    },
  },

  voices: {
    intro: "The best measure of our work is what founders and learners say, and what they go on to do.",
    image: { src: img("alumnus"), alt: "Portrait of Abdulkareem Abaniwonda" },
    label: "Alumni long-term impact · 2024 alumnus",
    quote: {
      text: "The training and experience I gained, particularly in content creation and video editing, have been more valuable to me than I can fully express. It has genuinely contributed to my personal growth and opened doors for me in ways I did not expect... It is amazing to see how the knowledge and skills I gained at Innkeeper continue to create opportunities for me even after my time there.",
      name: "Abdulkareem Abaniwonda",
      role: "Innkeeper/8thGear alumnus. Trained in 2024 and now works remotely as a video editor for a US-based content creator.",
    },
    ratings: [
      { value: 90, text: "of DBN ETP Lagos participants rated the workshop Good or Excellent" },
      { value: 92.9, text: "said it helped them build useful networks and partnerships" },
      { value: 93, text: "rated our facilitators Good or Excellent" },
      { value: 100, text: "of iDICE founders rated their 8thGear Hub experience Excellent or Very Good, and all want to keep building with us" },
    ],
  },

  vision: "An Africa where everyone with the drive to succeed has access to the resources they need to do so.",

  pillars: [
    {
      id: "pillar-1",
      navLabel: "Marketplace",
      title: "MSME Marketplace & Enabling Environment",
      summary: "One front door: free Thursday advisory, business centre access, legal, finance, and digital tools.",
      intro: "One front door for every MSME: free advice every Thursday, 9:00 a.m. to 3:00 p.m.",
      highlights: [
        { value: "960+", label: "MSMEs in our community" },
        { value: "10%", label: "member discount on selected 8thGear services" },
      ],
      tone: "green",
      image: img("pillar-1"),
      stories: [
        {
          id: "msme-clinic",
          eyebrow: "MSME Marketplace & Enabling Environment",
          title: "A front door for every MSME",
          body: [
            "Every journey with 8thGear can start with a conversation. Our free MSME Clinic at 41 CMD Road, Magodo, opens every Thursday from 9:00 a.m. to 3:00 p.m., with no appointment and no fee. From there, businesses step into an enabling environment built around what they need next: advice to grow, a place to work, people to hire and the tools to run better.",
            "Members also get a 10% discount on selected 8thGear services, including Zoho Books and CRM setup, website and Frontstore development, trademark services and business registration.",
          ],
          image: { src: img("clinic"), alt: "A business owner in conversation with an 8thGear adviser at the MSME Clinic" },
          stats: [],
          cards: [
            { title: "Growth Advisory", text: "Access to information and access to finance" },
            { title: "Co-working", text: "Access to infrastructure and access to community" },
            { title: "MSME Marketplace", text: "Access to talent, access to technology and access to market" },
          ],
        },
      ],
    },
    {
      id: "pillar-2",
      navLabel: "Investment",
      title: "Investment Readiness & Accountability",
      summary: "Sharpening business models, pitching for catalytic grants, and structured accountability for growth.",
      intro: "Getting businesses ready for customers, capital and growth, and staying beside them as they grow.",
      highlights: [
        { value: "₦26M", label: "in grants won by 9 founders at the MORE pitch competition" },
        { value: "37", label: "businesses mentored through BAM" },
        { value: "₦37.14M", label: "in learner incentives disbursed on behalf of DBN" },
      ],
      tone: "magenta",
      image: img("pillar-2"),
      stories: [
        {
          id: "mire",
          eyebrow: "Market & Investment Readiness for Entrepreneurs (MIRE)",
          title: "Getting MSMEs investment-ready",
          body: [
            "Investment readiness is where ambition meets capital. With Meristem Securities, we delivered MIRE for MORE Green Lagos: six weeks of blended learning covering the Business Model Canvas, cash-flow statements, investor engagement, due diligence and pitching.",
            "The results spoke for themselves. At the MORE pitch competition, 9 founders won ₦26,000,000 in grants, with top awards of ₦10 million, ₦6 million and ₦4 million.",
            "Then we stayed in. Every grant winner joined our Business Accountability and Mentorship (BAM) programme for 6 months of hands-on mentorship, so the funding turned into growth.",
          ],
          image: { src: img("mire"), alt: "MORE by Meristem participants and facilitators standing together at the hub" },
          stats: [
            { value: "₦26M", label: "in grants won by 9 founders at the MORE pitch competition" },
            { value: "222", label: "applications and 19 entrepreneurs trained at ASEW Build to Last" },
            { value: "25", label: "attended the Debt Financing Masterclass" },
          ],
          cards: [
            {
              eyebrow: "ASEW with Sustaining Impact Summit",
              title: "Build to Last masterclass",
              text: "On 29 August 2026, we hosted the ASEW Lagos Masterclass at our hub. Facilitated by our CEO, Damilola Obidairo, it showed founders how to design business models that scale, sustain and attract investment.",
            },
            {
              eyebrow: "Debt finance",
              title: "Debt Financing Masterclass",
              text: "Not every business should raise equity. Our masterclass showed entrepreneurs the loans open to them, such as the LSETF 9% loan, and how to prepare to qualify.",
            },
          ],
          quote: {
            text: "Before now I did not know how to get the numbers to do a projection because public data is limited. From the sessions I learned how to estimate numbers based on prevailing industry assumptions.",
            name: "Edidiong Udoh",
            role: "MORE by Meristem 2026 participant",
          },
        },
        {
          id: "bam",
          eyebrow: "Business Accountability & Mentorship (BAM)",
          title: "Staying in after the programme ends",
          body: [
            "Most support ends when the programme does. Ours keeps going. BAM is how we stay in: structured post-programme accountability, milestone tracking and growth mentorship for founders ready to scale. Each business works to clear milestones and receives six hours of mentorship every quarter, half of it in peer group sessions, so grants and training turn into lasting growth.",
            "In 2026, BAM mentored 37 businesses across five partner organisations, including PAC Foundation, IshK Tolaram Foundation and Meristem, and MORE Green Lagos grant winners moved straight into BAM after the pitch competition.",
            "Alongside BAM, our GearUp Incubation Programme with Bridge for Billions and Conecta Africa (August 2025 to early 2026) trained 23 tech-enabled MSMEs, with 65% female participation, through more than 800 hours of capacity building and 12 mentors across 29 mentoring pairings. Our alumni then went on to win on the international stage, from European grants and a global pitch prize to a global climate partnership.",
          ],
          image: { src: img("bam"), alt: "A BAM group mentorship session around a meeting table" },
          stats: [
            { value: "37", label: "businesses supported through BAM" },
            { value: "5", label: "partner organisations" },
            { value: "€25,000", label: "in international grants won by BAM alumni" },
          ],
          winners: {
            title: "Alumni going global",
            items: [
              { award: "€13,000 grant", name: "Eco Heroes" },
              { award: "€12,000 grant", name: "Leovia Farms" },
              { award: "US$1,500 global pitch prize", name: "Noella", detail: "Utunyange Health Initiative · 2nd place, GearUp" },
              { award: "Global partnership", name: "Eco Sisters", detail: "Partnership with 350.org" },
            ],
          },
        },
        {
          id: "idice",
          eyebrow: "iDICE Startup Bridge: Founders Lab",
          title: "Founders built for the market",
          body: [
            "Great ideas need structure before they need funding. Through the iDICE Startup Bridge Founders Lab, 8thGear was one of about 50 partner hubs nationwide, supporting a programme that drew more than 7,000 applications. Five founders joined our local cohort, four of them women.",
            "From May to August 2026, they worked through a 15-week framework of digital modules, milestones and bi-weekly group and one-to-one advisory sessions at our hub, covering market validation, MVP development, funding readiness and governance.",
            "Every founder completed the programme, and the results followed. RivHeal was named a Top 10 national winner, and DIDACTIK MEDIA won a local grant, with both ventures receiving AWS Cloud Credits to keep building.",
          ],
          image: { src: img("idice"), alt: "The iDICE Founders Lab cohort at 8thGear Hub" },
          stats: [
            { value: "5 of 5", label: "founders completed (100%)" },
            { value: "80%", label: "rated their 8thGear Hub experience “Excellent”" },
          ],
          insights: [
            { label: "Insight", text: "100% of founders said they want to keep collaborating with 8thGear on future ecosystem initiatives." },
            {
              label: "The cohort",
              text: "RivHeal, Joanna Oladele (HealthTech) · DIDACTIK MEDIA, Emem Attah (MediaTech) · VitalMama, Adelaja Marvellous (HealthTech) · GenAura / Lab Lumiere Ltd, Timothy Idowu (EdTech) · Ternkonnect, Taiwo Joseph (EdTech)",
            },
          ],
          winners: {
            title: "Winner spotlight",
            items: [
              { award: "Top 10 national winner · US$7,000 in grants", name: "RivHeal", detail: "Founded by Joanna Oladele · HealthTech" },
              { award: "Local grant · ₦1,000,000", name: "DIDACTIK MEDIA", detail: "Founded by Emem Attah · MediaTech · plus AWS Cloud Credits" },
            ],
          },
        },
        {
          id: "ydos",
          eyebrow: "YDOS 2026 with LEAP Africa",
          title: "Young problem-solvers, real ventures",
          body: [
            "What problem in your community could you solve? That was the challenge YDOS 2026 put to young Lagosians, with our headline partner LEAP Africa. Fifty participants aged 18 to 35 took on a virtual bootcamp in the Sustainable Development Goals, design thinking, digital skills and entrepreneurship.",
            "Twenty moved on to in-person pitch coaching, and on 24 September 2026, ten finalists pitched their SDG ventures at the Open Innovation Challenge at our Magodo hub. The top five received venture-building support, including business vouchers, coworking space and structured BAM mentorship.",
            "The momentum did not stop there. With BAM support, three finalists went on to win ₦3.51 million to ₦3.55 million in follow-on grants.",
          ],
          image: { src: img("ydos"), alt: "YDOS 2026 winners holding their award cheques" },
          stats: [
            { value: "50", label: "young people selected" },
            { value: "10", label: "finalists at the Open Innovation Challenge" },
            { value: "₦3.55M", label: "in follow-on grants enabled" },
          ],
          insights: [
            {
              label: "Insight",
              text: "Participants were selected for problem relevance, SDG alignment and innovation potential. The programme is aligned to SDG 8 (core) and SDG 9.",
            },
          ],
          quote: {
            text: "I appreciate how interactive the sessions were. The facilitators weren’t just teaching, they carried everyone along, asked questions during the session, and answered all questions raised.",
            name: "Endurance Obikpi",
            role: "Dovarx Limited · ₦500,000 follow-on grant winner",
          },
          winners: {
            title: "Follow-on grant winners",
            items: [
              { award: "₦3,000,000 · 2nd place at YDOS 2026", name: "Serielle Health", detail: "Micheal Sunmoni" },
              { award: "₦500,000 through Launch-Pad", name: "Dovarx Limited", detail: "Endurance Obikpi" },
              { award: "Through the Amplifier Business Clinic", name: "Babs Cake & Events", detail: "Bashiru Barakat" },
            ],
          },
        },
        {
          id: "dbn-akure",
          eyebrow: "DBN Entrepreneurship Training Programme, Cohort 1 (Akure)",
          title: "From learning platform to pitch stage in Akure",
          body: [
            "The DBN Entrepreneurship Training Programme starts online and finishes on the pitch stage. In 2026, 12,000 learners built business skills on the Development Bank of Nigeria’s learning platform, and the most engaged were invited to our three-day workshops.",
            "In June, our first 2026 cohort gathered in Akure, Ondo State. Across five modules, including Sales and Marketing, Advanced Money Management, Protecting Your Business Legally and Investment Readiness, entrepreneurs sharpened their plans alongside our facilitators and partner banks WEMA Bank and FCMB.",
            "On the final day, 19 entrepreneurs pitched for funding and 15 walked away with grants from ₦150,000 to ₦3,000,000. Three of the top five winners were female-led businesses.",
          ],
          image: { src: img("akure"), alt: "Participants of the DBN workshop in Akure in a group photo" },
          stats: [
            { value: "12,000", label: "learners trained on the DBN learning platform" },
            { value: "19", label: "entrepreneurs pitched, 15 won grants" },
          ],
          quote: {
            text: "Through the sessions, I learned how to present my business idea clearly, identify challenges, and develop practical strategies for expansion. The knowledge gained increased my confidence in managing Temmy Medicine and Supermarket Stores and exposed me to opportunities for funding and networking.",
            name: "Temmy Medicine and Supermarket Stores",
            role: "DBN ETP Cohort 1, Akure (2026)",
          },
          winners: {
            title: "Top winners",
            items: [
              { award: "₦3,000,000", name: "Garden in a Box", amount: 3_000_000 },
              { award: "₦1,500,000", name: "The Ayaba Creations", amount: 1_500_000 },
              { award: "₦1,000,000", name: "The Orb Workspace", amount: 1_000_000 },
            ],
          },
        },
        {
          id: "dbn-lagos",
          eyebrow: "DBN Entrepreneurship Training Programme, Cohort 2 (Lagos)",
          title: "Lagos entrepreneurs pitch for growth",
          body: [
            "In November, the DBN workshop came home to our hub in Magodo. From 3 to 5 November 2026, MSME operators and founders from across the South-West came together for two days of training and a day of pitching.",
            "Funding was the challenge on everyone’s mind, so we went straight at it. Facilitators from 8thGear, Lex & Rex Advisory and Meristem Securities led five modules, from Sales and Marketing to Investment Readiness.",
            "On Day 3, 24 entrepreneurs pitched in three batches to judges from SMEDAN Lagos, DBN and 8thGear. Fifteen won grants, and four of the top five were female-led businesses. Participants left with funding, sharper plans and new partnerships.",
          ],
          image: { src: img("lagos"), alt: "Participants of the DBN workshop in Lagos in a group photo at the hub" },
          stats: [
            { value: "24", label: "entrepreneurs pitched, 15 won grants" },
            { value: "90%", label: "rated the workshop Good or Excellent" },
          ],
          insights: [
            {
              label: "Before the workshop",
              text: "78% named funding as their biggest business challenge. Only 44% had accessed funding before, but 90% already kept financial records.",
            },
            {
              label: "After the workshop",
              text: "93% rated the facilitators Good or Excellent, and 92.9% said the workshop helped them build useful networks and partnerships.",
            },
          ],
          quote: {
            text: "Running Nutraboom taught me a lot through experience, but the workshop gave me a better understanding of building a sustainable business, making informed decisions and putting the right structures in place for growth.",
            name: "Oluwakemi Olaniyan",
            role: "Founder, ATAS Nutraboom Nutrition (Nutrova) · 1st place, ₦3M grant",
          },
          winners: {
            title: "Top winners",
            items: [
              { award: "₦3,000,000", name: "ATAS Nutraboom Nutrition", amount: 3_000_000 },
              { award: "₦1,500,000", name: "Estrogine Enterprises", amount: 1_500_000 },
              { award: "₦1,000,000", name: "Zorenco Global Ltd", amount: 1_000_000 },
            ],
          },
        },
        {
          id: "dbn-incentives",
          eyebrow: "DBN Biz/Aid learner incentives",
          title: "Rewarding every step of learning",
          body: [
            "Learning works best when learners keep showing up, so we made showing up rewarding. From March to November 2026, the Development Bank of Nigeria (DBN) entrusted us with disbursing its Biz/learner incentives nationwide to business owners and aspiring entrepreneurs on the DBN learning platform.",
            "Across 16 payment periods, 777 learners selected by DBN received ₦20,000 cash rewards, totalling ₦15.54 million. Another 10,800 learners received mobile data to stay online and keep learning, worth ₦21.6 million. Every reward reached a unique learner.",
            "Payments followed each two-week period, so rewards tracked real learning activity. Together, we delivered ₦37.14 million on DBN’s behalf to entrepreneurs across Nigeria as they built the skills to grow their businesses.",
          ],
          image: { src: img("incentives"), alt: "Campaign flyer: Learn and win up to ₦900K, for the 30 top performing MSMEs" },
          stats: [
            { value: "₦37.14M", label: "in learner incentives disbursed nationwide on behalf of DBN" },
            { value: "777", label: "unique learners awarded ₦20,000 cash rewards" },
            { value: "10,800", label: "unique learners supported with mobile data" },
          ],
        },
      ],
    },
    {
      id: "pillar-3",
      navLabel: "Ventures",
      title: "Incubation, Acceleration & Ecosystem Building",
      summary: "Turning early-stage ideas and university research into scalable, market-ready ventures.",
      intro:
        "Building ventures alongside founders, from the research lab to the market, and connecting the ecosystem that helps them grow.",
      highlights: [
        { value: "20", label: "research teams incubated with FUTA" },
        { value: "₦15M", label: "in equity investment for the top five" },
      ],
      tone: "purple",
      image: img("pillar-3"),
      stories: [
        {
          id: "r2m",
          eyebrow: "Research-to-Market (R2M) at FUTA",
          title: "From research lab to market",
          body: [
            "Nigerian universities hold research that could transform industries. Research-to-Market (R2M) helps it reach the people who need it. With the DigiPlus Alliance and the Federal University of Technology, Akure (FUTA), we took 20 research teams through a six-week incubation in commercialisation and intellectual property, customer validation, business modelling, prototyping, legal essentials, financial modelling and go-to-market strategy.",
            "Before Demo Day, every pitch was sharpened against a 40-point scorecard. On 20 August 2026, ten finalists took the stage at TechPIC, FUTA, and the top five ventures raised equity investment totalling ₦15,000,000. These teams are now turning research into ventures.",
          ],
          image: { src: img("r2m"), alt: "Research-to-Market teams and partners at FUTA TechPIC" },
          stats: [
            { value: "10", label: "Demo Day finalists" },
            { value: "5", label: "prototype grant winners" },
            { value: "₦15M", label: "in equity investment" },
          ],
          insights: [
            {
              label: "Insight",
              text: "Every team was assessed on a 40-point pre-Demo Day scorecard, so the winners reached the stage pitch-ready.",
            },
          ],
          quote: {
            text: "I learned how important execution is after having ideas, and how vital it is to validate the market before starting a business to confirm how painful the problem you are solving truly is.",
            name: "Animasahun Sofiyat Busola",
            role: "EduLink",
          },
          winners: {
            title: "Equity grant winners",
            items: [
              { award: "₦5,000,000", name: "ZikFash", amount: 5_000_000 },
              { award: "₦2,500,000", name: "Edge Sentinel", amount: 2_500_000 },
              { award: "₦2,000,000", name: "Easely", amount: 2_000_000 },
            ],
          },
        },
        {
          id: "digiplus",
          eyebrow: "DigiPlus Digital Innovation Hub and ecosystem",
          title: "Growing the ecosystem that grows MSMEs",
          body: [
            "Strong ecosystems grow strong businesses. Since January 2024, 8thGear has hosted the DigiPlus Alliance Digital Innovation Hub, established with GIZ/EU support and designated as a hub under the Digital Transformation Centre Nigeria (DTC Nigeria). Together with consortium partners FUTA, Sterling Bank, SMEDAN and Innkeeper Talent Accelerator, DigiPlus helps non-tech MSMEs across South-West Nigeria in retail, logistics, education and hospitality go digital.",
            "Its five core programmes are the DigiPlus Starter Kit, Digital Skills for Entrepreneurs, Needs Analysis and Field Studies, ecosystem coordination within the Innovation Support Network, and Research-to-Market.",
          ],
          image: { src: img("omniverse"), alt: "Two panellists in the Digital Transformation Room at Omniverse Summit 2026" },
          stats: [
            { value: "5", label: "core DigiPlus programmes" },
            { value: "4", label: "consortium partners" },
            { value: "Since 2024", label: "hosting DigiPlus DIH at 8thGear", still: true },
          ],
          cards: [
            {
              eyebrow: "Omniverse Summit 2026 · Digital Transformation Room",
              title: "From Surviving to Thriving: How Digital Tools Are Transforming MSMEs in Nigeria",
              text: "Organised by DigiPlus DIH in partnership with DTC Nigeria, bringing MSMEs, solution providers and government voices together. Panellists: Mr Sukanmi (DigiPlus DIH), Miss Bioku (digital solutions provider), Ife Martins (government and enabling environment) and a past Digital Skills for Entrepreneurs participant.",
            },
          ],
        },
      ],
    },
    {
      id: "pillar-4",
      navLabel: "Employability",
      title: "Talent & Youth Employability",
      summary: "Training young digital talent and placing job-ready graduates inside growing MSMEs.",
      intro:
        "Money and operations alone don’t grow a business. MSMEs grow through people: skilled hands who can market, analyse, create and build. That is why we train young talent for MSMEs, and why the businesses we support are now hosting the young people we train.",
      highlights: [
        { value: "199 of 202", label: "completed employability training" },
        { value: "167", label: "internship placements" },
        { value: "108", label: "deep-tech learners trained" },
      ],
      tone: "green",
      image: img("pillar-4"),
      stories: [
        {
          id: "esp",
          eyebrow: "LSETF/GIZ Employability Support Programme",
          title: "From training room to workplace",
          body: [
            "Lagos is full of talented young people looking for their first step into work. With the Lagos State Employment Trust Fund (LSETF) and GIZ, we gave 202 of them that step. Across two cohorts that completed in February 2026, participants trained in four in-demand tracks: Data Analysis, Digital Marketing, Content Creation and Web Design. Four weeks of intensive, blended learning, including entrepreneurship, employability and AI fundamentals, led into a three-month internship.",
            "The commitment was remarkable: 199 participants completed training, and average attendance reached 97%. Then came the leap into work, with 167 graduates placed in internships across Lagos. Participants came from 18 local government areas, from Kosofe and Alimosho to Ikorodu and Ikeja.",
          ],
          image: { src: img("esp"), alt: "Employability Support Programme participants in white T-shirts" },
          stats: [
            { value: "199 of 202", label: "completed training (99%)" },
            { value: "97%", label: "average attendance" },
            { value: "167", label: "internship placements" },
          ],
          bars: {
            title: "Enrolment by track",
            items: [
              { label: "Data Analysis", value: 87 },
              { label: "Digital Marketing", value: 45 },
              { label: "Content Creation", value: 39 },
              { label: "Web Design", value: 31 },
            ],
            note: "Cohort 1 launched July 2025 with 99 participants. Cohort 2 launched November 2025 with 103 participants.",
          },
          insights: [
            { label: "Insight", text: "Data Analysis was the most in-demand track, with the strongest demand and placement outcomes." },
          ],
        },
        {
          id: "deeptech",
          eyebrow: "3MTT DeepTech Ready with DSN, Cohort 3",
          title: "Building Nigeria’s deep-tech talent",
          body: [
            "Nigeria’s digital economy is growing fast, and it needs young people with deep-tech skills. In 2026, 8thGear delivered Cohort 3 of the 3MTT DeepTech Ready programme with Data Science Nigeria (DSN), training 108 learners. Over six months, from March to August, we ran hybrid training that blended online learning with hands-on support at our hub in Magodo.",
            "Learners trained across every Cohort 3 specialisation track except No-Code Machine Learning (Microsoft Azure), gaining practical technical skills for the jobs of tomorrow. The cohort builds on our 3MTT partnership since 2025 and strengthens the talent pipeline that our studio and partner employers draw on.",
          ],
          image: { src: img("deeptech"), alt: "Learners in a DeepTech Ready class at the Magodo hub" },
          stats: [
            { value: "108", label: "learners trained" },
            { value: "6 months", label: "of hybrid hub and online delivery, March to August 2026" },
          ],
        },
      ],
    },
  ],

  more: {
    intro: "Some of our proudest moments happened outside our flagship programmes.",
    features: [
      {
        eyebrow: "Young entrepreneurs",
        title: "Financial literacy challenge",
        text: "Primary and secondary school students learned money basics, wrote business plans and pitched them. Each winner received ₦50,000 in an ARM account.",
        caption: "Newfield School and Treasured Beginnings",
        stats: [
          { value: "2", label: "schools" },
          { value: "23", label: "students" },
          { value: "4", label: "winners" },
          { value: "₦200,000", label: "in ARM accounts" },
        ],
        image: { src: img("literacy"), alt: "Pupils holding their financial literacy challenge certificates" },
      },
      {
        title: "Get to Know Your Trybe",
        text: "Community events that brought our founders, MSMEs and young talent together.",
        caption: "iDICE Founders Lab, August 2026",
        image: { src: img("trybe"), alt: "Community members gathered outdoors at a Get to Know Your Trybe event" },
      },
    ],
    gallery: [
      { src: img("more-1"), alt: "Five speakers on stage at an enterprise support event" },
      { src: img("more-2"), alt: "A panellist speaking into a microphone at a conference" },
      { src: img("more-3"), alt: "Flyer for Ikorodu, Let’s Talk Business, 27 June 2026" },
      { src: img("more-4"), alt: "Two panellists seated at a conference table" },
      { src: img("more-5"), alt: "Voices of Innovation speaker poster" },
      { src: img("more-6"), alt: "Flyer for IMC 2.0, Where Innovation Meets Sustainability" },
      { src: img("more-7"), alt: "Five people standing together after a session at the hub" },
    ],
  },

  next: {
    intro: "Growth doesn’t end when a programme does. Here is what 2026 taught us, and where we are taking it in 2027.",
    lesson: {
      title: "Accountability turns grants into growth.",
      text: "Winning a grant is the start, not the finish. When someone holds founders accountable for how they use their funding, they spend it better and grow faster. That is what BAM does: milestones, quarterly mentorship and someone in their corner.",
      example: "One MORE Green Lagos grant winner, Joshua of Buyscrap, has since expanded to Mauritius.",
    },
    clinic: {
      title: "Business owners want it done for them.",
      text: "Many owners who come to our MSME Clinic don’t just want advice. They want hands-on help to get the work done.",
    },
    plans: [
      {
        title: "More founders in BAM",
        text: "We are opening Business Accountability & Mentorship (BAM) to more founders, funders and grant programmes, so every grant comes with someone in the founder’s corner.",
      },
      {
        title: "A more hands-on MSME Clinic",
        text: "Our free Thursday Clinic stays open, with more done-for-you support through the MSME Marketplace for owners who need the work done, not just the advice.",
      },
      {
        title: "New partners, new programmes",
        text: "We are ready to launch new programmes with funders, corporates, universities and ecosystem builders who share our vision.",
      },
    ],
  },

  thanks: {
    intro: "Every result in this report was built together. To everyone who built 2026 with us:",
    image: { src: img("eirs"), alt: "Portraits of 8thGear’s four Entrepreneurs in Residence" },
    groups: [
      {
        title: "Our Entrepreneurs in Residence (EIRs)",
        text: "For the time, expertise and honest feedback you gave our founders, through our BAM.",
        names: "Ms Titilayo Edundayo, Mr Sunkanmi Olanrewaju, Dr Betty Adepoju, Princess Edokpayi",
      },
      { title: "Our mentors and facilitators", text: "For showing up cohort after cohort, and holding our founders to the goals they set." },
      {
        title: "Our funders and partners",
        text: "From the Development Bank of Nigeria, LSETF and GIZ to LEAP Africa, Meristem and FUTA. You widened the door for everyone we serve.",
      },
      { title: "Our founders, MSMEs and young talent", text: "For trusting us with your growth. You are the reason we do this work." },
    ],
    signOff: "The 8thGear Hub & Venture Studio team",
  },

  partners: [
    {
      group: "Funding & development",
      logos: [
        logo("Google", "google"),
        logo("Lagos State Employment Trust Fund", "lsetf"),
        logo("Development Bank of Nigeria", "dbn"),
        logo("IshK Tolaram Foundation", "ishk-tolaram"),
        logo("German Cooperation", "german-cooperation"),
        logo("European Union", "eu"),
        logo("GIZ", "giz"),
        logo("Digital Transformation Center Nigeria", "dtc-nigeria"),
        logo("SMEDAN", "smedan"),
        logo("PAC Foundation", "pac-foundation"),
        logo("Bank of Industry", "boi"),
        logo("UNDP", "undp"),
        logo("Lagos Innovates", "lagos-innovates"),
        logo("iDICE", "idice"),
      ],
    },
    {
      group: "Delivery",
      logos: [
        logo("DigiPlus Alliance", "digiplus"),
        logo("Dow, YDOS and LEAP Africa", "leap-ydos"),
        logo("MORE by Meristem", "more"),
        logo("Federal University of Technology, Akure", "futa"),
        logo("Ventures Platform", "ventures-platform"),
        logo("Bridge for Billions", "bridge-for-billions"),
        logo("Conecta Africa", "conecta"),
        logo("Sustaining Impact Summit", "sustaining-impact"),
        logo("Data Science Nigeria", "dsn"),
      ],
    },
    {
      group: "Tech, financial & corporate",
      logos: [
        logo("Sterling", "sterling"),
        logo("MTN", "mtn"),
        logo("Cisco", "cisco"),
        logo("Zoho", "zoho"),
        logo("Microsoft", "microsoft"),
        logo("Trade Lenda", "trade-lenda"),
      ],
    },
    {
      group: "Networks",
      logos: [logo("AfriLabs", "afrilabs"), logo("ISN Hubs", "isn"), logo("Impact Investors Foundation", "iif")],
    },
    {
      group: "8thGear portfolio",
      logos: [
        logo("Trulance", "trulance"),
        logo("Legal Mo", "legal-mo"),
        logo("Haven Edu-Services", "haven"),
        logo("FinaMo", "finamo"),
        logo("TalenMo", "talenmo"),
      ],
    },
  ],

  closing: {
    image: { src: img("community"), alt: "The 8thGear community in traditional dress on the hub lawn" },
    title: "Build the next chapter with us",
    text: "Partner with us on BAM, a new programme or our MSME Clinic.",
    email: "info@8thgearpartners.com",
  },
};
