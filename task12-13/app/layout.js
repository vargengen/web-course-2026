import './globals.css';

export const metadata = {
    title: 'Zen-Money',
    description: 'Финансовый трекер',
};

export default function RootLayout({ children }) {
    return (
        <html lang="ru">
            <body>{children}</body>
        </html>
    );
}