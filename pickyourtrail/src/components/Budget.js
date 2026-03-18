import React from "react";
import './Budget.css';

const BudgetSection = () => {
  const budgetItems = [
    {
      href: "packages/international-tour-packages-under-50000",
      src: "https://images.pickyourtrail.com/50k_min_72202d8f0f.png?w=135&h=135&format=auto&dpr=2&q=20",
      alt: "International tour packages under 50,000",
    },
    {
      href: "packages/international-tour-packages-under-75000",
      src: "https://images.pickyourtrail.com/75k_min_af4c2e15ca.png?w=135&h=135&format=auto&dpr=2&q=20",
      alt: "International tour packages under 75,000",
    },
    {
      href: "honeymoon-packages/international-honeymoon-packages-under-1lakh",
      src: "https://images.pickyourtrail.com/Group_3918_min_362f522e99.png?w=135&h=135&format=auto&dpr=2&q=20",
      alt: "Honeymoon packages under 1 lakh",
    },
    {
      href: "honeymoon-packages/international-honeymoon-packages-under-2lakhs",
      src: "https://images.pickyourtrail.com/2l_min_601aaeda02.png?w=135&h=135&format=auto&dpr=2&q=20",
      alt: "Honeymoon packages under 2 lakhs",
    },
    {
      href: "packages/international-tour-packages-under-3lakhs",
      src: "https://images.pickyourtrail.com/1lakh_min_1_733522cc63.png?w=135&h=135&format=auto&dpr=2&q=20",
      alt: "International tour packages under 3 lakhs",
    },
  ];

  return (
    <section className="py-10 bg-[rgb(252,243,233)] m-5 rounded-lg">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center ">Holidays for Every</h2>
        <h2 className="text-3xl text-red-500 text-center mb-8">Budget</h2>

        <div className="flex flex-wrap justify-center gap-6">
          {budgetItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
              style={{ textDecoration: "none", background: "transparent" }}
            >
              <div className="w-32 h-32 rounded-lg overflow-hidden shadow-lg transition-transform transform group-hover:scale-105">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  style={{ borderRadius: "12px 12px 0 0" }}
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BudgetSection;
