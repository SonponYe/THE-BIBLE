export interface ThesaurusReference {
  ref: string;
  snippet: string;
}

export type ThesaurusWord = "grace" | "faith" | "peace";

export const THESAURUS_WORDS: ThesaurusWord[] = ["grace", "faith", "peace"];

// KJV (public domain) — placeholder entries until the full thesaurus dataset is wired up.
export const THESAURUS_ENTRIES: Record<ThesaurusWord, ThesaurusReference[]> = {
  grace: [
    {
      ref: "Ephesians 2:8",
      snippet:
        "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God",
    },
    {
      ref: "John 1:16",
      snippet: "And of his fulness have all we received, and grace for grace.",
    },
    {
      ref: "Romans 3:24",
      snippet:
        "Being justified freely by his grace through the redemption that is in Christ Jesus",
    },
    {
      ref: "2 Corinthians 12:9",
      snippet:
        "My grace is sufficient for thee: for my strength is made perfect in weakness.",
    },
  ],
  faith: [
    {
      ref: "Hebrews 11:1",
      snippet:
        "Now faith is the substance of things hoped for, the evidence of things not seen.",
    },
    {
      ref: "Romans 10:17",
      snippet: "So then faith cometh by hearing, and hearing by the word of God.",
    },
    {
      ref: "James 2:26",
      snippet:
        "For as the body without the spirit is dead, so faith without works is dead also.",
    },
    {
      ref: "Mark 11:22",
      snippet: "And Jesus answering saith unto them, Have faith in God.",
    },
  ],
  peace: [
    {
      ref: "John 14:27",
      snippet:
        "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you.",
    },
    {
      ref: "Philippians 4:7",
      snippet:
        "And the peace of God, which passeth all understanding, shall keep your hearts and minds.",
    },
    {
      ref: "Isaiah 26:3",
      snippet:
        "Thou wilt keep him in perfect peace, whose mind is stayed on thee: because he trusteth in thee.",
    },
    {
      ref: "Romans 5:1",
      snippet:
        "Therefore being justified by faith, we have peace with God through our Lord Jesus Christ.",
    },
  ],
};
