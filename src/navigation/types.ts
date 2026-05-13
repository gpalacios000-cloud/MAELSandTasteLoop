export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
};

export type RootStackParamList = {
  Home: undefined;
  Explore: undefined;
  ExperienceDetail: { id: string };
  Booking: { experienceId: string };
  Profile: undefined;
};
