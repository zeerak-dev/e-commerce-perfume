import WishlistPageView from "../components/WishlistPageView";

export const metadata = {
    title: "Wishlist | Scabo Scents",
};

export default function WishlistPage() {
    return (
        <main className="inner-page">
            <div className="container">
                <WishlistPageView />
            </div>
        </main>
    );
}