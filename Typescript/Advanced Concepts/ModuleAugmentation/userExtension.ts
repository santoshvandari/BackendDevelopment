import "./userModule";

declare module "./userModule" {
  interface User {
    email: string; // Extend the user to have email too
  }
}
