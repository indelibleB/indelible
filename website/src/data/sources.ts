export interface Source {
    id: number;
    claim: string;
    source: string;
    title: string;
    url: string;
    year: number;
    note: string;
}

export const sources: Source[] = [
    {
        id: 1,
        claim: "People struggle to identify AI-generated content (approximately 51% accuracy)",
        source: "ACM Communications",
        title: "As Good as a Coin Toss: Human Detection of AI-Generated Content",
        url: "https://cacm.acm.org/research/as-good-as-a-coin-toss-human-detection-of-ai-generated-content/",
        year: 2025,
        note: "Study found people distinguish between AI-generated and human-authored content only 51% of the time—essentially a coin toss."
    },
    {
        id: 2,
        claim: "70% of researchers have failed to reproduce another scientist's experiments",
        source: "Nature",
        title: "1,500 scientists lift the lid on reproducibility",
        url: "https://www.nature.com/articles/533452a",
        year: 2016,
        note: "Landmark survey found that more than 70% of researchers have tried and failed to reproduce another scientist's experiments."
    },
    {
        id: 3,
        claim: "The global economic cost of misinformation is estimated at $78 billion annually",
        source: "Springer / University of Baltimore",
        title: "The Economic Cost of Bad Actors on the Internet",
        url: "https://link.springer.com/chapter/10.1007/978-981-95-3361-9_4",
        year: 2025,
        note: "Research indicates the global cost of misinformation and disinformation has reached approximately $78 billion per year."
    },
    {
        id: 4,
        claim: "Digital fraud costs companies globally",
        source: "TransUnion",
        title: "Fraud Costs Businesses Nearly 8% of Their Equivalent Revenue",
        url: "https://newsroom.transunion.com/h2-2025-global-fraud-report/",
        year: 2025,
        note: "Digital fraud cost companies $534bn in losses globally, with U.S. companies losing 9.8% of equivalent revenue"
    },
    {
        id: 5,
        claim: "Deepfake fraud financial impact approaching $1 billion",
        source: "Surfshark Research",
        title: "Deepfake fraud caused financial losses nearing $900 million",
        url: "https://surfshark.com/research/chart/deepfake-fraud-losses",
        year: 2025,
        note: "In the first half of 2025 alone, deepfake losses amounted to $410 million"
    },
    {
        id: 6,
        claim: "Global media market size: $2.9 trillion",
        source: "PwC",
        title: "Global Entertainment & Media Outlook 2025–2029",
        url: "https://www.pwc.com/gx/en/issues/business-model-reinvention/outlook/insights-and-perspectives.html",
        year: 2024,
        note: "Global E&M revenues reached $2.9 trillion in 2024"
    },
    {
        id: 7,
        claim: "Legal insurance market size",
        source: "Statista",
        title: "Legal Insurance - Worldwide Market Forecast",
        url: "https://www.statista.com/outlook/fmo/insurances/non-life-insurances/legal-insurance/worldwide",
        year: 2025,
        note: "Legal Insurance market projected to reach $77.54bn in 2025"
    },
    {
        id: 8,
        claim: "Creative industries: Photography market $105.2 billion",
        source: "Verified Market Reports",
        title: "Photography Industry Statistics: Key Facts and Trends",
        url: "https://greatbigphotographyworld.com/photography-statistics/",
        year: 2023,
        note: "Global photography market size valued at $105.2 billion in 2023"
    },
    {
        id: 9,
        claim: "Video production market growth",
        source: "Grand View Research",
        title: "Video Production Market Size, Share & Growth Report, 2030",
        url: "https://www.grandviewresearch.com/industry-analysis/video-production-market-report",
        year: 2022,
        note: "Global video production market estimated at $70.40 billion in 2022, projected to reach $746.88 billion by 2030"
    },
    {
        id: 10,
        claim: "Global construction market: $11.39 trillion to $16.11 trillion by 2030",
        source: "Deloitte",
        title: "Global Powers of Construction Report",
        url: "https://www.deloitte.com/global/en/about/press-room/deloitte-global-powers-of-construction-report.html",
        year: 2024,
        note: "Global construction market projected to grow from $11.39 trillion in 2024 to $16.11 trillion by 2030"
    },
    {
        id: 11,
        claim: "Visual Effects (VFX) market size",
        source: "Precedence Research",
        title: "Visual Effects (VFX) Market Size and Forecast 2025 to 2034",
        url: "https://www.precedenceresearch.com/visual-effects-market",
        year: 2024,
        note: "Global VFX market valued at $10.60 billion in 2024, projected to reach $20.29 billion by 2034"
    },
    {
        id: 12,
        claim: "Enterprise spending on battling misinformation",
        source: "Gartner",
        title: "Enterprise Spending on Battling Misinformation and Disinformation",
        url: "https://www.gartner.com/en/newsroom/press-releases/2025-10-21-gartner-predicts-enterprise-spending-on-battling-misinformation-and-disinformation-will-surpass-30-billion-dollars-by-2028",
        year: 2025,
        note: "By 2028, enterprise spending on battling misinformation will surpass $30 billion"
    },
    {
        id: 13,
        claim: "Walrus Protocol: Decentralized Storage Efficiency",
        source: "Mysten Labs",
        title: "Walrus: A Decentralized Blob Store using Sui for Coordination",
        url: "https://docs.wal.app/",
        year: 2024,
        note: "Walrus nodes provide specialized blob storage that separates storage costs from execution gas, reducing long-term archival costs by ~99% compared to on-chain storage."
    },
    {
        id: 14,
        claim: "Sui Blockchain: Parallel Execution Throughput",
        source: "Sui Foundation",
        title: "Sui: Mass Adoption Technology",
        url: "https://docs.sui.io/",
        year: 2024,
        note: "Sui's object-centric model and parallel execution allow for 297,000 transactions per second (TPS) with sub-second latency, essential for real-time verification."
    },
    {
        id: 15,
        claim: "Solana Seeker: Hardware-Backed Trust (TEEPIN)",
        source: "Solana Mobile",
        title: "Trusted Execution Environment Platform Infrastructure Network (TEEPIN)",
        url: "https://solanamobile.com/",
        year: 2026,
        note: "The Seeker device utilizes TEEPIN to provide 'Hardware Backed Trust', where the Trusted Execution Environment delivers tamper-resistant proofs of state for on-chain verification of content origin."
    },
    {
        id: 16,
        claim: "Public trust in mass media at historic low of 28%",
        source: "Gallup",
        title: "Trust in Media at New Low of 28% in U.S.",
        url: "https://news.gallup.com/poll/695762/trust-media-new-low.aspx",
        year: 2025,
        note: "Only 28% of Americans express a 'great deal' or 'fair amount' of trust in mass media, the lowest level in Gallup's polling history."
    },
    {
        id: 17,
        claim: "Insurance fraud costs $308.6 billion annually in the U.S.",
        source: "Coalition Against Insurance Fraud",
        title: "Insurance Fraud Stats: The Impact on Consumers",
        url: "https://insurancefraud.org/fraud-stats/",
        year: 2025,
        note: "Insurance fraud steals at least $308.6 billion every year from American consumers, costing the average family $400-$700 annually in hidden fraud-related costs."
    },
    {
        id: 18,
        claim: "85% of organizations experienced a deepfake attack in 2025",
        source: "Forbes Business Council",
        title: "AI Deepfakes Are Rewriting The Rules Of Corporate Risk",
        url: "https://www.forbes.com/councils/forbesbusinesscouncil/2026/03/03/ai-deepfakes-are-rewriting-the-rules-of-corporate-risk/",
        year: 2026,
        note: "85% of organizations experienced at least one deepfake attack in 2025, forcing a fundamental rethink of corporate risk frameworks."
    },
    {
        id: 19,
        claim: "8 million deepfakes projected to be shared in 2025",
        source: "World Economic Forum",
        title: "Global Risks Report 2026",
        url: "https://www.weforum.org/publications/global-risks-report-2026/",
        year: 2026,
        note: "8 million deepfakes projected to be shared in 2025, up from 500,000 in 2023, representing a 16x increase in two years."
    },
    {
        id: 20,
        claim: "$1.1 billion drained from U.S. corporate accounts via deepfakes",
        source: "Yahoo Finance",
        title: "What happens when your CEO gets deepfaked?",
        url: "https://finance.yahoo.com/news/boards-aren-t-ready-ai-090000805.html",
        year: 2026,
        note: "$1.1 billion drained from U.S. corporate accounts in 2025 through deepfake-enabled fraud targeting executive impersonation."
    },
    {
        id: 21,
        claim: "95% of insurance claims slip through without rigorous fraud analysis",
        source: "Risk and Insurance Magazine",
        title: "Insurance Fraud Reaches Billions as Traditional Detection Methods Miss Majority of Clues",
        url: "https://riskandinsurance.com/insurance-fraud-reaches-billions-as-traditional-detection-methods-miss-majority-of-clues/",
        year: 2025,
        note: "Only 5% of claims are analyzed for fraud using traditional detection methods, meaning 95% slip through without rigorous fraud analysis."
    },
    {
        id: 22,
        claim: "100 documented deepfake attacks on journalists across 27 countries",
        source: "Reporters Without Borders (RSF)",
        title: "RSF analysis of 100 deepfakes shows mounting threat to journalists, especially women",
        url: "https://rsf.org/en/rsf-analysis-100-deepfakes-shows-mounting-threat-journalists-especially-women",
        year: 2026,
        note: "RSF documented 100 deepfake attacks on journalists in 27 countries between December 2023 and December 2025. 74% of victims are women journalists."
    },
    {
        id: 23,
        claim: "Trust in news media declining across all age groups",
        source: "Pew Research Center",
        title: "How Americans' trust in information from news organizations and social media sites has changed over time",
        url: "https://www.pewresearch.org/short-reads/2025/10/29/how-americans-trust-in-information-from-news-organizations-and-social-media-sites-has-changed-over-time/",
        year: 2025,
        note: "Trust in both national and local news media is declining across all age groups, with no demographic showing improvement."
    },
    {
        id: 24,
        claim: "Sharp rise in AI-generated media used to defraud insurance claims systems",
        source: "Guidewire",
        title: "2026 P&C Insurance Trends: The Forces Reshaping the Industry",
        url: "https://www.guidewire.com/resources/blog/industry-trends/insurance-technology-trends",
        year: 2025,
        note: "The insurance industry is seeing a sharp rise in AI-generated and manipulated media used to defraud claims systems, including synthetic injury photos and cloned voice recordings."
    },
    {
        id: 25,
        claim: "$23.3 million insurance fraud scheme targeting Montana tribal communities",
        source: "Montana Commissioner of Securities and Insurance",
        title: "Montana State Auditor Exposes $23.3 Million Fraud Scheme Victimizing Tribal Communities",
        url: "https://csimt.gov/2026/01/21/montana-state-auditor-james-brown-saves-montana-insurance-company-and-their-customers-23-3-million-by-exposing-fraud-scheme-which-victimized-tribal-communities/",
        year: 2026,
        note: "A coordinated health insurance fraud scheme filed $54.7 million in unjustified claims targeting vulnerable Native American populations across Montana's tribal communities. $23.3 million was recovered."
    },
    {
        id: 26,
        claim: "Only 40% of people across 48 countries trust the news",
        source: "Reuters Institute / University of Oxford",
        title: "Digital News Report 2025",
        url: "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary",
        year: 2025,
        note: "Trust in news remains stable at around 40% globally across 48 countries, with significant variation by market. Declining trust is not just a U.S. phenomenon but a worldwide pattern."
    },
    {
        id: 27,
        claim: "Global financial fraud losses reached $442 billion in 2025",
        source: "INTERPOL",
        title: "Global Financial Fraud Threat Assessment 2026",
        url: "https://www.helpnetsecurity.com/2026/03/18/online-fraud-victims-losses-interpol-report/",
        year: 2026,
        note: "INTERPOL estimates global financial fraud losses reached $442 billion in 2025, affecting victims across every continent and representing a growing threat to economic stability worldwide."
    }
];
