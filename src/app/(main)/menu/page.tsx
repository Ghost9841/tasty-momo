import MomoShowcase from "./MomoShowCaseView";
import MenuSections from "./MenuSections";
import { getHeroDishes, getMenu } from "@/db/queries";

// Server component: reads the menu from Neon. After an admin edit, call
// revalidatePath("/menu") so this page rebuilds with the new data.
export default async function MenuPage() {
  const [dishes, sections] = await Promise.all([getHeroDishes(), getMenu()]);

  return (
    <main>
      <MomoShowcase dishes={dishes} />
      <MenuSections sections={sections} />
    </main>
  );
}