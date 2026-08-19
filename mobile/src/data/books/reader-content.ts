export interface Verse {
  number: number;
  text: string;
}

export interface ChapterContent {
  book: string;
  chapter: number;
  totalVerses: number;
  verses: Verse[];
}

// KJV (public domain). Placeholder single chapter until a full text source is wired up —
// see root readme "Audio Bible Sources" / "Open Questions" for the text-source decision.
export const JOHN_3: ChapterContent = {
  book: "John",
  chapter: 3,
  totalVerses: 36,
  verses: [
    {
      number: 14,
      text: "And as Moses lifted up the serpent in the wilderness, even so must the Son of man be lifted up:",
    },
    {
      number: 15,
      text: "That whosoever believeth in him should not perish, but have eternal life.",
    },
    {
      number: 16,
      text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
    },
    {
      number: 17,
      text: "For God sent not his Son into the world to condemn the world; but that the world through him might be saved.",
    },
    {
      number: 18,
      text: "He that believeth on him is not condemned: but he that believeth not is condemned already, because he hath not believed in the name of the only begotten Son of God.",
    },
    {
      number: 19,
      text: "And this is the condemnation, that light is come into the world, and men loved darkness rather than light, because their deeds were evil.",
    },
    {
      number: 20,
      text: "For every one that doeth evil hateth the light, neither cometh to the light, lest his deeds should be reproved.",
    },
    {
      number: 21,
      text: "But he that doeth truth cometh to the light, that his deeds may be made manifest, that they are wrought in God.",
    },
  ],
};
