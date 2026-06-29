import categoriesData from "../../data/categories.json";
import type { Category } from "../../types";
import { CategoryCard } from "../cards/CategoryCard";
import { SectionHeading } from "../ui/Card";
import { Reveal } from "../ui/Reveal";

const categories = categoriesData as Category[];

export function CategoriesSection() {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Popular categories"
          title="Whatever needs fixing, someone here can fix it"
          description="Browse by trade and see verified professionals ready to take the job, with real ratings from real Kigali households."
        />
      </Reveal>

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((cat, i) => (
          <Reveal key={cat.id} delay={i * 40}>
            <CategoryCard category={cat} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
