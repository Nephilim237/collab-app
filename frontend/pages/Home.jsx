import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Home() {
    const { isAuthenticated } = useAuth();

    return (
        <div className="min-h-screen bg-green-50 flex flex-col justify-center items-center p-4">
            <div className="max-w-4xl w-full text-center">
                <header className="mb-10">
                    <h1 className="text-5xl font-heading font-extrabold mb-6 text-dark-500">
                        Bienvenue sur La Plateforme <br />
                        <span className="text-green-500">C</span>.
                        <span className="text-yellow-500">D</span>.
                        <span className="text-green-500">C</span>
                    </h1>
                    <h3 className="text-2xl text-dark-700 font-extrabold">

                        <span className="text-green-500">Gestion</span> -
                        <span className="text-yellow-500">Liaison</span> -
                        <span className="text-green-500">Collaboration</span>
                    </h3>

                    <p className="text-lg text-dark-500">Lorem ipsum dolor sit amet, consectetur adipisicing elit. A sit nesciunt eos, labore at autem.</p>
                </header>

                <main className="mb-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                        {/*  Carateristique 1 */}
                        <div className="p-6 bg-green-100 shadow-lg rounded-lg border-t-4 border-green-500">
                            <h3 className="text-xl font-semibold text-dark-300 uppercase mb-2">Gestion de Membres</h3>
                            <p className="text-dark-500">
                                Creez des projets, assignez des responsables et gerer les memebres d'equipes efficacement
                            </p>
                        </div>
                        {/*  Carateristique 2 */}
                        <div className="p-6 bg-yellow-100 shadow-lg rounded-lg border-t-4 border-yellow-500">
                            <h3 className="text-xl font-semibold text-dark-300 uppercase mb-2">Suivi des Taches</h3>
                            <p className="text-dark-500">
                                COrganiser les taches par statut (To-Do, En Cours, Fait, Terminees) et par priorite
                            </p>
                        </div>
                        {/*  Carateristique 3 */}
                        <div className="p-6 bg-green-100 shadow-lg rounded-lg border-t-4 border-green-500">
                            <h3 className="text-xl font-semibold text-dark-300 uppercase mb-2">Collaboration securisee</h3>
                            <p className="text-dark-500">
                                seuls les membres autorises peuvent acceder et modifier des donnees du projet
                            </p>
                        </div>
                    </div>
                </main>

                {/* CTA Section */}
                <footer className="mt-10">
                    {isAuthenticated ? (
                        <Link
                            to="/dashboard"
                            className="inline-block btn btn-green rounded-full"
                        >
                            Acceder au tableau de bord
                        </Link>
                    ) : (
                        <div className="space-x-4">
                            <Link
                                to="/login"
                                className="inline-block btn btn-green rounded-full"
                            >
                                Se connecter
                            </Link>
                            <Link
                                to="/register"
                                className="inline-block btn btn-yellow rounded-full"
                            >
                                S'inscrire
                            </Link>

                        </div>
                    )}
                </footer>
            </div>
        </div>
    )
}