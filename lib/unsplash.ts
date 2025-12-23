export type UnsplashPhoto = {
  id: string;
  urls: {
    small: string;
    regular: string;
  };
  alt_description: string | null;
};
