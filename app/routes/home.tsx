import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import ResumeCard from "~/components/ResumeCard";
import {resumes} from "../../constants";
import {usePuterStore} from "~/lib/puter";
import {useNavigate} from "react-router";
import {useEffect} from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resuming" },
    { name: "description", content: "Smart feedback for your dream job!!" },
  ];
}

export default function Home() {


  const {  auth } = usePuterStore();
  const navigate = useNavigate();

  useEffect(() => {
    if(!auth.isAuthenticated) navigate('/auth?next=/');
  }, [auth.isAuthenticated])

  return  <main className="bg-[url('/images/bg-main.svg')] bg-cover" >
    <Navbar />
    <section className="main-section">
      <div className="page-heading py-16  ">
        <h1>Track your Application & resume Ratings</h1>
        <h2>Review your submissions and check AI-Powered Feedback.</h2>
      </div>
      {resumes.length > 0 && (
          <div className="resume-section ">
            {resumes.map((resume) => (
                <div className="p-1">
                  <ResumeCard key={resume.id} resume={resume}    />
                </div>
            ))}
          </div>
      )}
    </section>

  </main>
}
