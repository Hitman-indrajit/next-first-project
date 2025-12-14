export type LoginUser = {
  loginUI: string;
};

export type LoginError = {
  userName?: string;
  password?: string;
  unAuthorize?: boolean;
};
