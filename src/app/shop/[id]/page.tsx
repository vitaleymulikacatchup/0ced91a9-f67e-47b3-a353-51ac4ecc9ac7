"use client";

import { use, useCallback } from "react";
import { useRouter } from "next/navigation";
import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import ProductDetailCard from "@/components/ecommerce/productDetail/ProductDetailCard";
import ProductCart from "@/components/ecommerce/cart/ProductCart";
import { useProductDetail } from "@/hooks/useProductDetail";
import { useCart } from "@/hooks/useCart";
import { useCheckout } from "@/hooks/useCheckout";

interface ProductPageProps {
    params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
    const { id } = use(params);
    const router = useRouter();

    const {
        product,
        isLoading,
        images,
        meta,
        variants,
        quantityVariant,
        selectedQuantity,
        createCartItem,
    } = useProductDetail(id);

    const {
        items: cartItems,
        isOpen: cartOpen,
        setIsOpen: setCartOpen,
        addItem,
        updateQuantity,
        removeItem,
        total: cartTotal,
        getCheckoutItems,
    } = useCart();

    const { buyNow, checkout, isLoading: isCheckoutLoading } = useCheckout();

    const handleAddToCart = useCallback(() => {
        const item = createCartItem();
        if (item) {
            addItem(item);
        }
    }, [createCartItem, addItem]);

    const handleBuyNow = useCallback(() => {
        if (product) {
            buyNow(product, selectedQuantity);
        }
    }, [product, selectedQuantity, buyNow]);

    const handleCheckout = useCallback(async () => {
        if (cartItems.length === 0) return;

        const currentUrl = new URL(window.location.href);
        currentUrl.searchParams.set("success", "true");

        await checkout(getCheckoutItems(), { successUrl: currentUrl.toString() });
    }, [cartItems, checkout, getCheckoutItems]);

    if (isLoading) {
        return (
            <ThemeProvider
                defaultButtonVariant="elastic-effect"
                defaultTextAnimation="entrance-slide"
                borderRadius="pill"
                contentWidth="mediumLarge"
                sizing="largeSmall"
                background="aurora"
                cardStyle="inset"
                primaryButtonStyle="flat"
                secondaryButtonStyle="glass"
                headingFontWeight="medium"
            >
                <ReactLenis root>
                    <div id="navbar" data-section="navbar">
                        <NavbarStyleApple
                            brandName="Bee"
                            navItems={[
                                {"name":"Home","id":"/"},
                                {"name":"About","id":"about"},
                                {"name":"Services","id":"services"},
                                {"name":"Gallery","id":"gallery"},
                                {"name":"Testimonials","id":"testimonials"},
                                {"name":"Contact","id":"contact"},
                                {"name":"Shop","id":"/shop"}
                            ]}
                            button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                        />
                    </div>
                    <main className="min-h-screen flex items-center justify-center pt-20">
                        <p className="text-foreground">Loading product...</p>
                    </main>
                    <div id="footer" data-section="footer">
                        <FooterBaseReveal
                            columns={[
                                {"title":"Explore","items":[{"label":"Gallery","href":"gallery"},{"label":"Services","href":"services"},{"label":"About","href":"about"},{"label":"Testimonials","href":"testimonials"}]},
                                {"title":"Connect","items":[{"label":"Contact Us","href":"contact"},{"label":"Email","href":"mailto:hello@beeflowers.com"},{"label":"Instagram","href":"https://instagram.com"},{"label":"Newsletter","href":"contact"}]},
                                {"title":"Support","items":[{"label":"FAQ","href":"#"},{"label":"Delivery Info","href":"#"},{"label":"Care Guide","href":"#"},{"label":"Policies","href":"#"}]}
                            ]}
                            copyrightText="© 2025 Bee Flowers Studio. All rights reserved. Crafted with love and petals."
                        />
                    </div>
                </ReactLenis>
            </ThemeProvider>
        );
    }

    if (!product) {
        return (
            <ThemeProvider
                defaultButtonVariant="elastic-effect"
                defaultTextAnimation="entrance-slide"
                borderRadius="pill"
                contentWidth="mediumLarge"
                sizing="largeSmall"
                background="aurora"
                cardStyle="inset"
                primaryButtonStyle="flat"
                secondaryButtonStyle="glass"
                headingFontWeight="medium"
            >
                <ReactLenis root>
                    <div id="navbar" data-section="navbar">
                        <NavbarStyleApple
                            brandName="Bee"
                            navItems={[
                                {"name":"Home","id":"/"},
                                {"name":"About","id":"about"},
                                {"name":"Services","id":"services"},
                                {"name":"Gallery","id":"gallery"},
                                {"name":"Testimonials","id":"testimonials"},
                                {"name":"Contact","id":"contact"},
                                {"name":"Shop","id":"/shop"}
                            ]}
                            button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                        />
                    </div>
                    <main className="min-h-screen flex items-center justify-center pt-20">
                        <div className="text-center">
                            <p className="text-foreground mb-4">Product not found</p>
                            <button
                                onClick={() => router.push("/shop")}
                                className="primary-button px-6 py-2 rounded-theme"
                            >
                                Back to Shop
                            </button>
                        </div>
                    </main>
                    <div id="footer" data-section="footer">
                        <FooterBaseReveal
                            columns={[
                                {"title":"Explore","items":[{"label":"Gallery","href":"gallery"},{"label":"Services","href":"services"},{"label":"About","href":"about"},{"label":"Testimonials","href":"testimonials"}]},
                                {"title":"Connect","items":[{"label":"Contact Us","href":"contact"},{"label":"Email","href":"mailto:hello@beeflowers.com"},{"label":"Instagram","href":"https://instagram.com"},{"label":"Newsletter","href":"contact"}]},
                                {"title":"Support","items":[{"label":"FAQ","href":"#"},{"label":"Delivery Info","href":"#"},{"label":"Care Guide","href":"#"},{"label":"Policies","href":"#"}]}
                            ]}
                            copyrightText="© 2025 Bee Flowers Studio. All rights reserved. Crafted with love and petals."
                        />
                    </div>
                </ReactLenis>
            </ThemeProvider>
        );
    }

    return (
        <ThemeProvider
            defaultButtonVariant="elastic-effect"
            defaultTextAnimation="entrance-slide"
            borderRadius="pill"
            contentWidth="mediumLarge"
            sizing="largeSmall"
            background="aurora"
            cardStyle="inset"
            primaryButtonStyle="flat"
            secondaryButtonStyle="glass"
            headingFontWeight="medium"
        >
            <ReactLenis root>
                <div id="navbar" data-section="navbar">
                    <NavbarStyleApple
                        brandName="Bee"
                        navItems={[
                            {"name":"Home","id":"/"},
                            {"name":"About","id":"about"},
                            {"name":"Services","id":"services"},
                            {"name":"Gallery","id":"gallery"},
                            {"name":"Testimonials","id":"testimonials"},
                            {"name":"Contact","id":"contact"},
                            {"name":"Shop","id":"/shop"}
                        ]}
                        button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                    />
                </div>
                <div id="productDetailCard" data-section="productDetailCard">
                    <ProductDetailCard
                        layout="page"
                        name={product.name}
                        price={product.price}
                        salePrice={meta.salePrice}
                        rating={product.rating || 0}
                        description={product.description}
                        images={images}
                        variants={variants.length > 0 ? variants : undefined}
                        quantity={quantityVariant}
                        ribbon={meta.ribbon}
                        inventoryStatus={meta.inventoryStatus}
                        inventoryQuantity={meta.inventoryQuantity}
                        sku={meta.sku}
                        buttons={[
                            { text: "Add To Cart", onClick: handleAddToCart },
                            { text: "Buy Now", onClick: handleBuyNow },
                        ]}
                    />
                </div>
                <div id="productCart" data-section="productCart">
                    <ProductCart
                        isOpen={cartOpen}
                        onClose={() => setCartOpen(false)}
                        items={cartItems}
                        onQuantityChange={updateQuantity}
                        onRemove={removeItem}
                        total={`$${cartTotal}`}
                        buttons={[
                            {
                                text: isCheckoutLoading ? "Processing..." : "Check Out",                                onClick: handleCheckout,
                            },
                        ]}
                    />
                </div>
                <div id="footer" data-section="footer">
                    <FooterBaseReveal
                        columns={[
                            {"title":"Explore","items":[{"label":"Gallery","href":"gallery"},{"label":"Services","href":"services"},{"label":"About","href":"about"},{"label":"Testimonials","href":"testimonials"}]},
                            {"title":"Connect","items":[{"label":"Contact Us","href":"contact"},{"label":"Email","href":"mailto:hello@beeflowers.com"},{"label":"Instagram","href":"https://instagram.com"},{"label":"Newsletter","href":"contact"}]},
                            {"title":"Support","items":[{"label":"FAQ","href":"#"},{"label":"Delivery Info","href":"#"},{"label":"Care Guide","href":"#"},{"label":"Policies","href":"#"}]}
                        ]}
                        copyrightText="© 2025 Bee Flowers Studio. All rights reserved. Crafted with love and petals."
                    />
                </div>
            </ReactLenis>
        </ThemeProvider>
    );
}