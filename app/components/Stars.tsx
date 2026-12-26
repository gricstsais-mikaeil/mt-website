const star = "polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)";
// fixed pseudo-random numbers, identical on server and browser
const rand = (n: number) => {
  const v = Math.sin(n * 12.9898) * 43758.5453;
  return Number((v - Math.floor(v)).toFixed(3));
};

export default function Stars() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0">
      <style>{`@keyframes twinkle{50%{opacity:.15;transform:scale(.6) rotate(20deg)}}`}</style>
      {Array.from({ length: 60 }, (_, i) => {
        const size = 6 + rand(i + 1) * 16;
        return (
          <span key={i} className="absolute bg-[#E9C56A] opacity-70 motion-safe:animate-[twinkle_4s_ease-in-out_infinite]"
            style={{ left: `${rand(i + 100) * 100}%`, top: `${rand(i + 200) * 100}%`, width: size, height: size, clipPath: star, animationDelay: `${rand(i + 300) * 4}s` }} />
        );
      })}
    </div>
  );
}
