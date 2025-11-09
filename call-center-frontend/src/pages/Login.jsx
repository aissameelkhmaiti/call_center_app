import React, { useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../redux/actions/authAction';
import { useNavigate, Link } from 'react-router-dom';

const LoginPage = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const error = useSelector(state => state.auth.error);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errorMessage) setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      setError('Veuillez remplir tous les champs.');
      return;
    }

    try {
      await dispatch(login(form, navigate));
    } catch {
      setError("Échec de connexion. Vérifiez vos identifiants.");
    }

    console.log("Formulaire soumis :", form);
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
                    Bienvenue sur l'application Call Center
                  </h4>
                </div>

                <form onSubmit={handleLogin}>
                  <p className="mb-4 text-sm text-center">
                    Veuillez vous connecter à votre compte
                  </p>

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

                  {/* Mot de passe avec affichage */}
                  <div className="mb-6 relative">
                    <label htmlFor="password" className="block text-sm font-medium mb-1">
                      Mot de passe
                    </label>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      required
                      className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-neutral-900 dark:border-neutral-600 dark:text-white pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute top-8 right-3 text-sm text-blue-500 hover:underline focus:outline-none"
                    >
                      {showPassword ? "Cacher" : "Afficher"}
                    </button>
                  </div>

                  {/* Message d'erreur */}
                  {(error || errorMessage) && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4 text-center">
                      * {errorMessage || 'Email ou mot de passe invalide'}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded px-6 py-2 text-xs font-medium uppercase text-white shadow-md transition duration-150 ease-in-out hover:shadow-lg focus:outline-none"
                    style={{
                      background:
                        "linear-gradient(to right, #b82906ff, #d8363a, #321b99ff, #1d079cff)",
                    }}
                  >
                    Se connecter
                  </button>

                  <div className="mt-4 text-center text-sm">
                    <Link
                      to="/forgot-password"
                      className="text-blue-500 hover:underline"
                    >
                      Mot de passe oublié ?
                    </Link>
                  </div>

                  <div className="mt-6 flex items-center justify-center gap-2 text-sm">
                    <span>Vous n'avez pas de compte ?</span>
                    <Link
                      to="/signup"
                      className="text-danger hover:underline font-medium"
                    >
                      Créez un compte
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
                    Nous sommes plus qu’une simple entreprise
                  </h4>
                  <p className="text-sm leading-relaxed">
                    Notre plateforme de centre d'appels permet aux agents de gérer facilement les appels et les tickets, tandis que les superviseurs peuvent superviser les opérations et les performances. Conçue pour la simplicité et l'efficacité.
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

export default LoginPage;
