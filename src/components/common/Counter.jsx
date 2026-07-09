import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function Counter({
  end,
  title,
  suffix = "+",
}) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });

  return (
    <div ref={ref}>
      <h2 className="text-4xl font-bold text-gray-900">
        {inView && (
          <CountUp
            start={0}
            end={end}
            duration={2.5}
          />
        )}
        {suffix}
      </h2>

      <p className="text-gray-600 mt-2">
        {title}
      </p>
    </div>
  );
}