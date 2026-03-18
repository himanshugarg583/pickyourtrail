import React, { useState } from "react";

const PressSays = () => {
  const [hovered, setHovered] = useState(null);

  const pressDetails = [
    {
      id: 1,
      img: "https://images.pickyourtrail.com/ur_story_a76d0f6f20.png?w=120&h=40&format=auto&dpr=2&q=20",
      alt: "YourStory",
      text: `“Holidaywaale is also carving a niche for itself in this space and intends to become one-stop shop for personalised vacation”`,
      source: "YourStory",
      date: "Jun 08, 2019",
      link: "/",
    },
    {
      id: 2,
      img: "https://images.pickyourtrail.com/the_hindu_e79282de01.png?w=168&h=20&format=auto&dpr=2&q=20",
      alt: "The Hindu",
      text: `“With offbeat experiences and a platter-full of trending destinations, Holidaywaale is helping change the way people travel”`,
      source: "The Hindu",
      date: "Apr 22, 2019",
      link: "",
    },
    {
      id: 3,
      img: "https://images.pickyourtrail.com/nascom_4410ab7ded.png?w=168&h=20&format=auto&dpr=2&q=20",
      alt: "Nasscom",
      text: `“Tailor made to suit the needs of the travellers, Holidaywaale offers a much-needed respite from the packaged tours”`,
      source: "Nasscom",
      date: "May 30, 2019",
      link: "/",
    },
    {
      id: 4,
      img: "https://images.pickyourtrail.com/econmic_times_e82f6f9a0e.png?w=168&h=24&format=auto&dpr=2&q=20",
      alt: "Economic Times",
      text: `“Holidaywaale uses its unique matching algorithms and price comparison engine to help travellers create customised tour packages at competitive online prices.”`,
      source: "Economic Times",
      date: "Feb 18, 2019",
      link: "/",
    },
    {
      id: 5,
      img: "https://images.pickyourtrail.com/toi_6df4b20309.png?w=61&h=32&format=auto&dpr=2&q=20",
      alt: "The Times of India",
      text: `“Holidaywaale has helped book international vacations for over 10,000 travelers since 2014”`,
      source: "The Times of India",
      date: "Mar 04, 2019",
      link: "/",
    },
  ];

  return (
    <section className=" py-10">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-2xl font-semibold text-center mb-6">What the press says</h3>
        <div className="flex flex-wrap justify-center gap-8">
          {pressDetails.map((press) => (
            <div
              key={press.id}
              className="relative group"
              onMouseEnter={() => setHovered(press.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <img
                src={press.img}
                alt={press.alt}
                className={`w-40 h-10 transition-transform hover:scale-110 ${
                  hovered === press.id ? "filter invert-50" : "filter-none"
                }`}
              />
              {hovered === press.id && (
                <div
                  className="absolute top-16 left-1/2 transform -translate-x-1/2 bg-white p-4 rounded-lg shadow-lg z-10 w-80 flex flex-col items-center text-gray-800"
                >
                  <p className="font-semibold text-sm text-center leading-relaxed">
                    {press.text}
                  </p>
                  <div className="flex flex-col items-center mt-3 text-xs text-gray-500">
                    <span className="font-medium">{press.source}</span>
                    <span>{press.date}</span>
                  </div>
                  <a
                    href={press.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 text-sm hover:underline mt-2"
                  >
                    Read more on {press.source}
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PressSays;
