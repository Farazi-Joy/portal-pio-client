import BackgroundDesign from "../components/BackgroundDesign";
import img1 from "../assets/joy.jpg";
import img2 from "../assets/2nd_man.jpg";

const Support = () => {
  return (
    <div>
      {/* Background Design */}
      <div>
        <BackgroundDesign />
      </div>

      {/* Main Content */}
      <div className="relative z-10 p-6">
        <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">
          Supported By
        </h1>

        {/* Cards Container */}
        <div className="flex flex-col sm:flex-row sm:justify-center sm:gap-6 md:flex-row md:justify-center md:gap-8 lg:flex-row lg:justify-center lg:gap-10">
          <div className="bg-white p-4 rounded-lg shadow-md text-center w-full max-w-xs mx-auto mb-6 sm:mb-0">
            <img
              src={img1}
              alt="Joy"
              className="w-full h-48 object-cover rounded-t-lg"
            />
            <h2 className="text-lg font-semibold mt-2">Al-Amin Farazi Joy</h2>
            <p className="text-gray-600">
              Dedicated to helping students achieve their goals.
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-md text-center w-full max-w-xs mx-auto">
            <img
              src={img2}
              alt=""
              className="w-full h-48 object-contain rounded-t-lg"
            />
            <h2 className="text-lg font-semibold mt-2">Mohammad Imran Shah</h2>
            <p className="text-gray-600">
              Committed to providing resources for learning.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
