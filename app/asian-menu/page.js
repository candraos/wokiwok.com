import RestaurantMenuPage from "@/components/restaurant-menu-page";
import { asianMenuSections } from "@/data/asian-menu-data";

export const metadata = {
  title: "Asian Menu",
};

export default function AsianMenuPage() {
  return (
    <RestaurantMenuPage
      eyebrow="Asian menu"
      title="WokiWok Asian menu."
      description="Explore our diverse Asian menu featuring soups, starters, and more."
      image="/image/food3.jpg"
      sections={asianMenuSections}
      sourceLabel="asian_menu.html"
    />
  );
}
