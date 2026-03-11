import RestaurantMenuPage from "@/components/restaurant-menu-page";
import { menuSections } from "@/data/menu-data";

export const metadata = {
  title: "Wok Menu",
};

export default function WokMenuPage() {
  return (
    <RestaurantMenuPage
      eyebrow="Wok menu"
      title="The full WokiWok wok menu."
      image="/image/Food/wPT_Crispy%20aromatic%20Duck.jpg"
      sections={menuSections}
    />
  );
}


