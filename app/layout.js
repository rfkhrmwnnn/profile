import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "./globals.css";
import ClientLayout from "./ClientLayout";

export const metadata = {
  title: {
    default: "Rifki Hermawan · Full-stack Developer",
    template: "%s | Rifki Hermawan",
  },
  description:
    "Portofolio Rifki Hermawan di Cirebon. Aplikasi web, otomasi WhatsApp, dan riset machine learning untuk pendidikan.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{const t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch{}',
          }}
        />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
