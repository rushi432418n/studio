export type WorldHeritageSite = {
  id: string;
  name: string;
  location: string;
  description: string;
  longDescription: string;
  imageId: string;
};

export type Report = {
  siteId: string;
  description: string;
  file?: File;
};
