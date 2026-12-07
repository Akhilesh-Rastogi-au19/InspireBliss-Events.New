const images = import.meta.glob(
  "../assets/banners/events/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// Automatically match event folder names
const getEventImages = (folderName) => {
  return Object.entries(images)
    .filter(([path]) => {
      const actualFolder = path
        .replace("../assets/banners/events/", "")
        .split("/")[0]
        .toLowerCase()
        .trim();

      return (
        actualFolder === folderName.toLowerCase() ||
        actualFolder.startsWith(
          folderName.toLowerCase() + " -"
        )
      );
    })
    .map(([, image]) => image);
};

const events = [
  {
    id: 1,
    title: "Arora Magic Event",
    category: "Live Events",
    images: getEventImages("Arora magic event"),
  },
  {
    id: 2,
    title: "Medanta Neuro Conclave",
    category: "Conferences",
    images: getEventImages("Medanta neuro conclave"),
  },
  {
    id: 3,
    title: "Mercedes Benz",
    category: "Corporate Events",
    images: getEventImages("Mercedes Benz"),
  },
  {
    id: 4,
    title: "UP Japan",
    category: "Corporate Events",
    images: getEventImages("Up Japan"),
  },
  {
    id: 5,
    title: "Women's Pro Volleyball League",
    category: "Sports Events",
    images: getEventImages("Womens pro vollyball league"),
  },
  {
    id: 6,
    title: "WPVL",
    category: "Sports Events",
    images: getEventImages("Wpvl"),
  },
  {
    id: 7,
    title: "WPVL Season 1",
    category: "Sports Events",
    images: getEventImages("Wpvl season 1"),
  },
];

console.log("Total Imported Images:", Object.keys(images).length);

console.table(
  events.map((event) => ({
    Event: event.title,
    Category: event.category,
    Photos: event.images.length,
  }))
);

export default events;