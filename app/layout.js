import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { StoreProvider } from "./providers/StoreProvider";

export const metadata = {
    title: "Scabo Scents",
    description:
        "Luxury perfume ecommerce frontend crafted for a premium online shopping experience.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <StoreProvider>
                    <Navbar />
                    {children}
                    <Footer />
                </StoreProvider>
            </body>
        </html>
    );
}