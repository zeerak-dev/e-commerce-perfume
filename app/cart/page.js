import CartPageView from "../components/CartPageView";

export const metadata = {
    title: "Cart | Scabo Scents",
};

export default function CartPage() {
    return (
        <main className="inner-page">
            <div className="container">
                <CartPageView />
            </div>
        </main>
    );
}