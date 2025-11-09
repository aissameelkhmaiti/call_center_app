import React, { useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../redux/actions/authAction';
import { useNavigate, Link } from "react-router-dom";

const RegisterPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "agent",
  });

  const [errorMessage, setErrorMessage] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const error = useSelector(state => state.auth.error);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errorMessage) setErrorMessage('');
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      setErrorMessage("Veuillez remplir tous les champs.");
      return;
    }

    try {
      await dispatch(register(form, navigate));
    } catch {
      setErrorMessage("Échec de l'inscription. Veuillez réessayer.");
    }

    console.log("Formulaire d'inscription soumis :", form);
  };

  return (
    <section className="min-h-screen bg-neutral-200 dark:bg-neutral-700">
      <div className="container h-full py-10">
        <div className="flex h-full flex-wrap items-center justify-center text-neutral-800 dark:text-neutral-200">
          <div className="w-full max-w-4xl">
            <div className="rounded-lg bg-white shadow-lg dark:bg-neutral-800 overflow-hidden lg:flex">
              {/* Colonne gauche */}
              <div className="w-full lg:w-1/2 px-6 py-12 md:px-12">
                <div className="text-center mb-12">
                  <img
                    className="mx-auto w-32"
                    src="https://media.licdn.com/dms/image/v2/D4E0BAQGJ2U49i6C8Kg/company-logo_200_200/company-logo_200_200/0/1697031851609/2ca_business_logo?e=2147483647&v=beta&t=VTHri0ZYKxaNMHk3Lh4km77aZPnkUlaKL81tGeHKHyQ"
                    alt="logo"
                  />
                  <h4 className="mt-4 text-xl font-semibold">
                    Créez votre compte
                  </h4>
                </div>

                <form onSubmit={handleRegister}>
                  {/* Message d'erreur */}
                  {(error || errorMessage) && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4 text-center">
                      {error || errorMessage}
                    </div>
                  )}

                  {/* Nom complet */}
                  <div className="mb-4">
                    <label htmlFor="name" className="block text-sm font-medium mb-1">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-900 dark:border-neutral-600 dark:text-white"
                    />
                  </div>

                  {/* Email */}
                  <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-medium mb-1">
                      Adresse e-mail
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-900 dark:border-neutral-600 dark:text-white"
                    />
                  </div>

                  {/* Mot de passe */}
                  <div className="mb-4">
                    <label htmlFor="password" className="block text-sm font-medium mb-1">
                      Mot de passe
                    </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      required
                      className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-900 dark:border-neutral-600 dark:text-white"
                    />
                  </div>

                  {/* Rôle */}
                  <div className="mb-6">
                    <label htmlFor="role" className="block text-sm font-medium mb-1">
                      Rôle
                    </label>
                    <select
                      id="role"
                      name="role"
                      value={form.role}
                      onChange={handleChange}
                      required
                      className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-900 dark:border-neutral-600 dark:text-white"
                    >
                      <option value="agent">Agent</option>
                      <option value="superviseur">Superviseur</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded px-6 py-2 text-xs font-medium uppercase text-white shadow-md transition duration-150 ease-in-out hover:shadow-lg focus:outline-none"
                    style={{
                      background:
                        "linear-gradient(to right, #b82906ff, #d8363a, #321b99ff, #1d079cff)",
                    }}
                  >
                    S'inscrire
                  </button>

                  <div className="mt-6 text-center text-sm">
                    Vous avez déjà un compte ?{" "}
                    <Link
                      to="/login"
                      className="text-danger hover:underline font-medium"
                    >
                      Connectez-vous
                    </Link>
                  </div>
                </form>
              </div>

              {/* Colonne droite */}
              <div
                className="hidden lg:flex lg:w-1/2 items-center justify-center px-8 py-12 text-white"
                style={{
                  background:
                    "linear-gradient(to right, #b82906ff, #d8363a, #321b99ff, #1d079cff)",
                }}
              >
                <div>
                  <h4 className="mb-4 text-xl font-semibold">
                    Rejoignez notre équipe Call Center
                  </h4>
                  <p className="text-sm leading-relaxed">
                    Les agents gèrent les appels et créent des tickets, tandis que les superviseurs suivent et organisent les opérations. Commencez dès maintenant en créant votre compte et en choisissant votre rôle.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegisterPage;
