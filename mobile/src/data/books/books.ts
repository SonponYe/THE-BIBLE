export type Testament = "old" | "new";

export interface BookSummary {
  id: string;
  name: string;
  shortName: string;
  chapters: number;
  testament: Testament;
}

const book = (
  name: string,
  shortName: string,
  chapters: number,
  testament: Testament
): BookSummary => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name,
  shortName,
  chapters,
  testament,
});

export const OLD_TESTAMENT_BOOKS: BookSummary[] = [
  book("Genesis", "Genesis", 50, "old"),
  book("Exodus", "Exodus", 40, "old"),
  book("Leviticus", "Leviticus", 27, "old"),
  book("Numbers", "Numbers", 36, "old"),
  book("Deuteronomy", "Deut.", 34, "old"),
  book("Joshua", "Joshua", 24, "old"),
  book("Judges", "Judges", 21, "old"),
  book("Ruth", "Ruth", 4, "old"),
  book("1 Samuel", "1 Samuel", 31, "old"),
  book("2 Samuel", "2 Samuel", 24, "old"),
  book("1 Kings", "1 Kings", 22, "old"),
  book("2 Kings", "2 Kings", 25, "old"),
  book("1 Chronicles", "1 Chron.", 29, "old"),
  book("2 Chronicles", "2 Chron.", 36, "old"),
  book("Ezra", "Ezra", 10, "old"),
  book("Nehemiah", "Nehemiah", 13, "old"),
  book("Esther", "Esther", 10, "old"),
  book("Job", "Job", 42, "old"),
  book("Psalms", "Psalms", 150, "old"),
  book("Proverbs", "Proverbs", 31, "old"),
  book("Ecclesiastes", "Eccles.", 12, "old"),
  book("Song of Solomon", "Song of Sol.", 8, "old"),
  book("Isaiah", "Isaiah", 66, "old"),
  book("Jeremiah", "Jeremiah", 52, "old"),
  book("Lamentations", "Lament.", 5, "old"),
  book("Ezekiel", "Ezekiel", 48, "old"),
  book("Daniel", "Daniel", 12, "old"),
  book("Hosea", "Hosea", 14, "old"),
  book("Joel", "Joel", 3, "old"),
  book("Amos", "Amos", 9, "old"),
  book("Obadiah", "Obadiah", 1, "old"),
  book("Jonah", "Jonah", 4, "old"),
  book("Micah", "Micah", 7, "old"),
  book("Nahum", "Nahum", 3, "old"),
  book("Habakkuk", "Habakkuk", 3, "old"),
  book("Zephaniah", "Zeph.", 3, "old"),
  book("Haggai", "Haggai", 2, "old"),
  book("Zechariah", "Zech.", 14, "old"),
  book("Malachi", "Malachi", 4, "old"),
];

export const NEW_TESTAMENT_BOOKS: BookSummary[] = [
  book("Matthew", "Matthew", 28, "new"),
  book("Mark", "Mark", 16, "new"),
  book("Luke", "Luke", 24, "new"),
  book("John", "John", 21, "new"),
  book("Acts", "Acts", 28, "new"),
  book("Romans", "Romans", 16, "new"),
  book("1 Corinthians", "1 Cor.", 16, "new"),
  book("2 Corinthians", "2 Cor.", 13, "new"),
  book("Galatians", "Galatians", 6, "new"),
  book("Ephesians", "Ephesians", 6, "new"),
  book("Philippians", "Phil.", 4, "new"),
  book("Colossians", "Colossians", 4, "new"),
  book("1 Thessalonians", "1 Thess.", 5, "new"),
  book("2 Thessalonians", "2 Thess.", 3, "new"),
  book("1 Timothy", "1 Tim.", 6, "new"),
  book("2 Timothy", "2 Tim.", 4, "new"),
  book("Titus", "Titus", 3, "new"),
  book("Philemon", "Philemon", 1, "new"),
  book("Hebrews", "Hebrews", 13, "new"),
  book("James", "James", 5, "new"),
  book("1 Peter", "1 Peter", 5, "new"),
  book("2 Peter", "2 Peter", 3, "new"),
  book("1 John", "1 John", 5, "new"),
  book("2 John", "2 John", 1, "new"),
  book("3 John", "3 John", 1, "new"),
  book("Jude", "Jude", 1, "new"),
  book("Revelation", "Revelation", 22, "new"),
];

export const ALL_BOOKS = [...OLD_TESTAMENT_BOOKS, ...NEW_TESTAMENT_BOOKS];
