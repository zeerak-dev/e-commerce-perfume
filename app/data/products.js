export const products = [
    {
        slug: "oud-royale",
        name: "Oud Royale",
        shortLabel: "OUD",
        price: 82,
        category: "oud",
        size: "100ml",
        badges: ["Best Seller"],
        description:
            "A rich oud composition with warm spices, dry woods, and an elegant smoky finish.",
        notes: ["Saffron", "Agarwood", "Amber", "Dry Cedar"],
        image: "https://discountstore.pk/cdn/shop/files/41ZVGx8EEUL.jpg?v=1719916931",
        bottle: {
            colors: ["#7b3f0f", "#3f1f0c"],
            cap: "#2b1a10",
        },
    },
    {
        slug: "rose-noire",
        name: "Rose Noire",
        shortLabel: "ROSE",
        price: 68,
        category: "floral",
        size: "90ml",
        badges: ["Best Seller"],
        description:
            "A velvet rose fragrance elevated by dark amber, soft musk, and luxurious depth.",
        notes: ["Rose Petals", "Amber", "White Musk", "Patchouli"],
        image: "https://scentsnstories.pk/cdn/shop/files/Living_Floral_-_Best_perfume_for_women_in_Pakistan.webp?v=1759130104&width=900",
        bottle: {
            colors: ["#b23b53", "#5b1225"],
            cap: "#b57072",
        },
    },
    {
        slug: "vanilla-silk",
        name: "Vanilla Silk",
        shortLabel: "VAN",
        price: 62,
        category: "amber",
        size: "100ml",
        badges: ["Best Seller"],
        description:
            "Creamy vanilla wrapped in cashmere woods for a soft and refined signature scent.",
        notes: ["Vanilla", "Tonka", "Cashmere Wood", "Soft Amber"],
        image: "https://scentseduce.com/cdn/shop/files/MITTI_KI_KHUSHBOO_PERFUME_IN_PAKISTAN.jpg?v=1735946870",
        bottle: {
            colors: ["#d6b78d", "#a57c53"],
            cap: "#4a3728",
        },
    },
    {
        slug: "citrus-bloom",
        name: "Citrus Bloom",
        shortLabel: "CITRUS",
        price: 58,
        category: "fresh",
        size: "85ml",
        badges: ["New"],
        description:
            "A bright floral-citrus perfume with sparkling freshness and clean modern elegance.",
        notes: ["Bergamot", "Neroli", "Orange Blossom", "Clean Musk"],
        image: "https://rjfragrances.pk/wp-content/uploads/2024/03/Diplomat-rjfragranecs-mango-teak-wood-300x300.png",
        bottle: {
            colors: ["#88dbc9", "#3fa7a0"],
            cap: "#d6be77",
        },
    },
    {
        slug: "amber-noir",
        name: "Amber Noir",
        shortLabel: "AMBER",
        price: 74,
        category: "amber",
        size: "100ml",
        badges: ["Best Seller"],
        description:
            "Dark amber layered with incense and polished woods for a bold and luxurious profile.",
        notes: ["Amber Resin", "Incense", "Sandalwood", "Benzoin"],
        image: "https://bavari.pk/cdn/shop/products/armani-code.png?v=1757315867",
        bottle: {
            colors: ["#4d3627", "#251812"],
            cap: "#5f4a35",
        },
    },
    {
        slug: "musk-velour",
        name: "Musk Velour",
        shortLabel: "MUSK",
        price: 60,
        category: "floral",
        size: "100ml",
        badges: [],
        description:
            "A clean musk fragrance softened by powdery florals and luminous white woods.",
        notes: ["White Musk", "Iris", "Lily", "Blonde Woods"],
        bottle: {
            colors: ["#efe9df", "#cec6ba"],
            cap: "#c89b7a",
        },
    },
    {
        slug: "de-blue",
        name: "DE-BLUE Perfume for Men",
        shortLabel: "DE-BLUE",
        price: 75,
        category: "fresh",
        size: "100ml",
        badges: ["New"],
        description:
            "A fresh and sophisticated fragrance designed for the modern man.",
        notes: ["Blue Notes", "Citrus", "Musk", "Amber"],
        image: "https://coswin.pk/cdn/shop/files/DE-BLUE-01.webp?v=1697202649",
        bottle: {
            colors: ["#1e3a8a", "#0f2847"],
            cap: "#2563eb",
        },
    },
    {
        slug: "rose-vanilla",
        name: "Rose Vanilla",
        shortLabel: "ROSE-VAN",
        price: 70,
        category: "floral",
        size: "100ml",
        badges: ["New"],
        description:
            "A luxurious blend of delicate rose with creamy vanilla, creating an elegant and romantic fragrance.",
        notes: ["Rose Petals", "Vanilla", "Amber", "Musk"],
        image: "https://coswin.pk/cdn/shop/files/Rose-vanilla-perfume-1.webp?v=1697431708",
        bottle: {
            colors: ["#d4a76a", "#b8956a"],
            cap: "#6b5d52",
        },
    },
    {
        slug: "wadi-al-oud",
        name: "Wadi Al Oud",
        shortLabel: "WAD-OUD",
        price: 85,
        category: "oud",
        size: "100ml",
        badges: ["New"],
        description:
            "An exquisite oud perfume capturing the essence of Arabian elegance with rich woody notes.",
        notes: ["Oud", "Amber", "Sandalwood", "Rose"],
        image: "https://cdn.shopify.com/s/files/1/0264/9243/6565/files/Wadi_Al_Oud_perfume.webp?v=1736342882",
        bottle: {
            colors: ["#8b5a3c", "#5d3a1f"],
            cap: "#3e2415",
        },
    },
];

export function getProductBySlug(slug) {
    return products.find((item) => item.slug === slug);
}