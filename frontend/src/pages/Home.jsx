import {Login} from "./Login.jsx";
import { useNavigate } from 'react-router-dom';

export const Home = () => {
    let navigate = useNavigate();
    return (
        <div className="page page--home">
            <div className="container">
                <section className="hero card">
                    <h1 className="heroTitle">Professional hiring, streamlined</h1>
                    <p className="heroSub">
                        A clean job portal experience for candidates, companies, and admins—built for fast
                        browsing, confident applications, and clear reviews.
                    </p>

                    <div className="grid grid--3" style={{ marginTop: 16 }}>
                        <article className="card pageCard" style={{ padding: 18 }}>
                            <h2 style={{ margin: 0, fontSize: 18, letterSpacing: 0.15 }}>Candidate</h2>
                            <p className="mutedSmall" style={{ marginTop: 8 }}>
                                Apply to roles, track applications, and manage your profile.
                            </p>
                            <div className="cardActions" style={{ marginTop: 14 }}>
                                <button
                                    className="btn btn--primary"
                                    type="button"
                                    onClick={() => navigate('/registerCandidate')}
                                >
                                    Register as Candidate
                                </button>
                            </div>
                        </article>

                        <article className="card pageCard" style={{ padding: 18 }}>
                            <h2 style={{ margin: 0, fontSize: 18, letterSpacing: 0.15 }}>Company</h2>
                            <p className="mutedSmall" style={{ marginTop: 8 }}>
                                Post jobs, review applications, and manage your pipeline.
                            </p>
                            <div className="cardActions" style={{ marginTop: 14 }}>
                                <button
                                    className="btn btn--primary"
                                    type="button"
                                    onClick={() => navigate('/registerCompany')}
                                >
                                    Register as Company
                                </button>
                            </div>
                        </article>

                        <article className="card pageCard" style={{ padding: 18 }}>
                            <h2 style={{ margin: 0, fontSize: 18, letterSpacing: 0.15 }}>Returning?</h2>
                            <p className="mutedSmall" style={{ marginTop: 8 }}>
                                Sign in to access your dashboard and actions.
                            </p>
                            <div className="cardActions" style={{ marginTop: 14 }}>
                                <button
                                    className="btn btn--ghost"
                                    type="button"
                                    onClick={() => navigate('/login')}
                                >
                                    Go to Login
                                </button>
                            </div>
                        </article>
                    </div>
                </section>
            </div>
        </div>
    )
}
