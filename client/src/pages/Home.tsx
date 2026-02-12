
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="flex flex-col items-center">
            {/* Hero Section */}
            <section className="w-full bg-indigo-600 text-white rounded-xl shadow-lg overflow-hidden my-8">
                <div className="container mx-auto px-6 py-16 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">
                        Find Your New Best Friend
                    </h1>
                    <p className="text-lg md:text-xl mb-8 text-indigo-100">
                        Browse our diverse collection of pets waiting for a loving home.
                    </p>
                    <Link
                        to="/pets"
                        className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100 transition shadow-md"
                    >
                        Adopt Now
                    </Link>
                </div>
            </section>

            {/* Featured Section (Placeholder) */}
            <section className="container mx-auto my-12 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Why Adopt?</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold mb-2">Save a Life</h3>
                        <p className="text-gray-600">
                            By adopting, you give a second chance to a pet in need.
                        </p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold mb-2">Unconditional Love</h3>
                        <p className="text-gray-600">
                            Pets bring immense joy and companionship to your life.
                        </p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold mb-2">Support Shelters</h3>
                        <p className="text-gray-600">
                            Adoption supports animal shelters and their mission.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
