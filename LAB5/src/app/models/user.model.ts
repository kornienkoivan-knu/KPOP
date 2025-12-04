export interface User {
  name: {
    first: string;
    last: string;
  };
  gender: string;
  dob: {
    date: string;
    age: number;
  };
}