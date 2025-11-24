"use client";

import React, { useState } from "react";
import Header from "../components/Header";

type Datos = {
  nombre: string;
  correo: string;
  mensaje: string;
};

export default function ContactPage() {
  const [info, setInfo] = useState<Datos | null>(null);

  const [datos, setDatos] = useState<Datos>({
    nombre: "",
    correo: "",
    mensaje: "",
  });

  const actualizar = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const field = name as keyof Datos;
    setDatos((prev) => ({ ...prev, [field]: value }));
  };

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    setInfo(datos);
  };

  return (
    <>
      <Header />

      <main className="w-full px-10 py-12">
        <h1 className="text-5xl font-bold text-fuchsia-400 mb-10 tracking-tight">
          Contacto
        </h1>

        <section className="max-w-3xl">

          <form
            onSubmit={enviar}
            className="bg-[#18191c] border border-[#2d2e33] rounded-xl p-8 shadow-2xl backdrop-blur-md"
          >
            <h2 className="text-2xl font-semibold text-gray-200 mb-6">
              Déjanos tu mensaje
            </h2>

            <div className="mb-6">
              <label className="block text-sm text-gray-400 mb-1">
                Tu nombre completo
              </label>
              <input
                type="text"
                name="nombre"
                value={datos.nombre}
                onChange={actualizar}
                placeholder="Ejemplo: Kimberly Cordova"
                className="w-full bg-[#202124] text-white px-4 py-3 rounded-lg shadow-inner border border-transparent focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-600 outline-none transition-all"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm text-gray-400 mb-1">
                Correo electrónico
              </label>
              <input
                type="email"
                name="correo"
                value={datos.correo}
                onChange={actualizar}
                placeholder="nombre@correo.com"
                className="w-full bg-[#202124] text-white px-4 py-3 rounded-lg shadow-inner border border-transparent focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-600 outline-none transition-all"
                required
              />
            </div>

            <div className="mb-8">
              <label className="block text-sm text-gray-400 mb-1">
                Mensaje o consulta
              </label>
              <textarea
                name="mensaje"
                value={datos.mensaje}
                onChange={actualizar}
                rows={5}
                placeholder="Escribe aquí tu mensaje..."
                className="w-full bg-[#202124] text-white px-4 py-3 rounded-lg shadow-inner border border-transparent focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-600 outline-none resize-none transition-all"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-fuchsia-600 hover:bg-fuchsia-700 active:scale-95 px-6 py-3 rounded-lg text-white font-semibold shadow-lg cursor-pointer transition-all"
            >
              Enviar mensaje
            </button>
          </form>

          {info && (
            <div className="mt-10 p-8 bg-[#121315] border border-[#2d2e33] rounded-xl shadow-xl">
              <h3 className="text-2xl font-semibold text-fuchsia-400 mb-4">
                Información recibida
              </h3>

              <p className="text-gray-300 mb-2">
                <span className="font-bold text-gray-100">Nombre:</span>{" "}
                {info.nombre}
              </p>

              <p className="text-gray-300 mb-2">
                <span className="font-bold text-gray-100">Correo:</span>{" "}
                {info.correo}
              </p>

              <p className="text-gray-300">
                <span className="font-bold text-gray-100">Mensaje:</span>{" "}
                {info.mensaje}
              </p>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
