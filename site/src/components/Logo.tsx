import { Link } from "react-router-dom";
import egoLogo from "../assets/ego-logo.png";
import { company } from "../data/site";

interface LogoProps {
  className: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <Link to="/" aria-label={`${company.wordmark} 홈`} className="inline-flex shrink-0 cursor-pointer">
      <img src={egoLogo} width={196} height={110} alt="" className={`w-auto ${className}`} />
    </Link>
  );
}
