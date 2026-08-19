export type ReaderMode = "reading" | "listening";

export type RootTabParamList = {
  Home: undefined;
  Reader: { mode?: ReaderMode } | undefined;
  Thesaurus: undefined;
  AIContext: undefined;
};
