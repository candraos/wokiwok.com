import SushiMenuView from "@/components/sushi-menu-page";
import { sushiMenuSections } from "@/data/sushi-menu-data";

export const metadata = {
  title: "Sushi Menu",
};

export default function SushiMenuPage() {
  return <SushiMenuView sections={sushiMenuSections} />;
}
