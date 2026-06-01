import imagen from '../assets/Me.jpg';
export default function AboutMePage() {
    return (
        <section className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="max-w-3xl bg-white shadow-lg rounded-2xl p-8 text-center">

                {/* Imagen */}
                <div className="flex justify-center mb-4">
                    <img
                        src= {imagen}
                        alt="Profile"
                        className="w-32 h-32 rounded-full border-4 border-blue-500"
                    />
                </div>

                {/* Nombre */}
                <h1 className="text-2xl font-bold text-gray-800">
                    Samuel Salazar
                </h1>

                {/* Profesión */}
                <p className="text-gray-500 font-medium mt-1">
                    Estudiante de Ingeniería de Sistemas
                </p>

               

                {/* Botones */}
                <div className="mt-6 flex justify-center gap-4">
                    <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition">
                        Contacto
                    </button>
                    <button className="border border-black-500 text-black-500 px-4 py-2 rounded-lg hover:bg-gray-50 transition">
                        Ver proyectos
                    </button>
                </div>

            </div>
        </section>

    );
}