export interface DraftProfile {
  fullName: string;
  email: string;
  age: string;
  city: string;
  state: string;
  country: string;
  avatar?: string;

}

export interface Profile extends DraftProfile {
  id: string;
}
