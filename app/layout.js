import './globals.css';

export const metadata = {
  title: 'Salon Reminder Assistant',
  description: 'Create short, friendly salon reminders',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
