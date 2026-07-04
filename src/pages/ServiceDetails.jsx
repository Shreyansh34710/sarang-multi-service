import { useParams } from "react-router-dom";

export default function ServiceDetails() {
  const { slug } = useParams();

  return (
    <div className="container">
      <h1>{slug}</h1>
    </div>
  );
}