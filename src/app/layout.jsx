import "../index.css";
import "../App.css";

export const metadata = {
  title: "  Investor Dashboard",
  description:
    "Investor and corporate analytics dashboard for private market opportunities.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
