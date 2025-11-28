function Gallery({ images }) {
  if (!images || images.length < 3) return null;

  return (
    <div className="flex flex-col md:flex-row gap-4 my-8 px-4 md:px-16">
      <div className="md:w-1/4">
        <img
          src={images[0]}
          alt="left"
          className="w-full h-full object-cover rounded-xl shadow-md hover:scale-[1.02] transition-transform duration-300"
        />
      </div>

      <div className="flex flex-col gap-4 md:w-1/2">
        <img
          src={images[1]}
          alt="middle top"
          className="w-full object-cover rounded-xl shadow-md hover:scale-[1.02] transition-transform duration-300"
        />
        <img
          src={images[2]}
          alt="middle bottom"
          className="w-full object-cover rounded-xl shadow-md hover:scale-[1.02] transition-transform duration-300"
        />
      </div>

      <div className="hidden md:block md:w-1/4">
        <img
          src={images[0]}
          alt="right"
          className="w-full h-full object-cover rounded-xl shadow-md hover:scale-[1.02] transition-transform duration-300"
        />
      </div>
    </div>
  );
}

export default Gallery;
