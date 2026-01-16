export const slugMaker = (text: string) =>
  text.toLowerCase().replaceAll(' ', '-');
