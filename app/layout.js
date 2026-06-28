import "./globals.css";

export const metadata = {
  title: "Ghulam Rasool | Graphic & Digital Designer",
  description:
    "Professional one-page portfolio for Ghulam Rasool, graphic and digital designer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
