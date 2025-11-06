export const metadata = {
  title: 'Viral Topic Agent',
  description: 'Generates platform-ready social content from top news topics'
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
