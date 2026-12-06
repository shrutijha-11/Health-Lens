const PAGE_LEAVES = [
  // Hero area
  { top: "5%", left: "3%", size: 32, rot: -25, type: "outline", anim: "leaf-anim-a", delay: "0s" },
  { top: "14%", left: "2%", size: 26, rot: 22, type: "outline", anim: "leaf-anim-b", delay: "0.8s" },
  { top: "26%", left: "4%", size: 34, rot: -35, type: "soft", anim: "leaf-anim-c", delay: "1.2s" },
  { top: "7%", left: "39%", size: 28, rot: 18, type: "outline", anim: "leaf-anim-b", delay: "0.4s" },
  { top: "4%", left: "46%", size: 30, rot: -18, type: "solid", anim: "leaf-anim-a", delay: "1.5s" },
  { top: "13%", left: "34%", size: 24, rot: 35, type: "soft", anim: "leaf-anim-c", delay: "0.6s" },
  { top: "8%", left: "54%", size: 26, rot: -15, type: "solid", anim: "leaf-anim-b", delay: "1.1s" },
  { top: "5%", right: "18%", size: 26, rot: 28, type: "outline", anim: "leaf-anim-a", delay: "0.3s" },
  { top: "7%", right: "6%", size: 36, rot: -20, type: "solid", anim: "leaf-anim-c", delay: "0.9s" },
  { top: "16%", right: "2%", size: 28, rot: 32, type: "outline", anim: "leaf-anim-b", delay: "1.4s" },
  { top: "23%", right: "5%", size: 32, rot: -28, type: "solid", anim: "leaf-anim-a", delay: "0.5s" },
  { top: "29%", right: "12%", size: 24, rot: 16, type: "outline", anim: "leaf-anim-c", delay: "1.7s" },
  // Features & How It Works area
  { top: "36%", left: "1.5%", size: 30, rot: 18, type: "solid", anim: "leaf-anim-b", delay: "0.5s" },
  { top: "43%", right: "2%", size: 28, rot: -22, type: "soft", anim: "leaf-anim-a", delay: "1.0s" },
  { top: "48%", left: "3%", size: 26, rot: -30, type: "outline", anim: "leaf-anim-c", delay: "0.3s" },
  { top: "51%", left: "42%", size: 24, rot: 24, type: "soft", anim: "leaf-anim-b", delay: "1.3s" },
  { top: "56%", right: "3.5%", size: 34, rot: 26, type: "solid", anim: "leaf-anim-a", delay: "0.7s" },
  { top: "62%", left: "2%", size: 32, rot: 15, type: "soft", anim: "leaf-anim-b", delay: "1.6s" },
  // Explore Nutrition & CTA area
  { top: "68%", right: "2.5%", size: 26, rot: -18, type: "outline", anim: "leaf-anim-c", delay: "0.4s" },
  { top: "73%", left: "4%", size: 28, rot: -26, type: "solid", anim: "leaf-anim-a", delay: "1.1s" },
  { top: "76%", left: "58%", size: 24, rot: 30, type: "outline", anim: "leaf-anim-b", delay: "0.9s" },
  { top: "82%", right: "4%", size: 32, rot: 20, type: "soft", anim: "leaf-anim-c", delay: "0.2s" },
  { top: "87%", left: "2.5%", size: 30, rot: 28, type: "outline", anim: "leaf-anim-b", delay: "1.4s" },
  { top: "92%", right: "3%", size: 34, rot: -24, type: "solid", anim: "leaf-anim-a", delay: "0.6s" },
  { top: "95%", left: "14%", size: 26, rot: -14, type: "soft", anim: "leaf-anim-c", delay: "1.2s" },
  { top: "96%", right: "18%", size: 28, rot: 19, type: "outline", anim: "leaf-anim-b", delay: "0.8s" },
];

export function FlyingLeaves() {
  return (
    <div className="flying-leaves-layer" aria-hidden="true">
      {PAGE_LEAVES.map((leaf, i) => (
        <div
          key={i}
          className={`flying-leaf ${leaf.anim}`}
          style={{
            top: leaf.top,
            left: leaf.left,
            right: leaf.right,
            animationDelay: leaf.delay,
          }}
        >
          <svg
            width={leaf.size}
            height={leaf.size}
            viewBox="0 0 36 36"
            style={{ transform: `rotate(${leaf.rot}deg)` }}
          >
            {leaf.type === "solid" ? (
              <>
                <path d="M6 28 C8 12, 20 6, 31 6 C30 19, 23 29, 6 28 Z" fill="#22c55e" />
                <path d="M8 26 Q18 17 29 8" stroke="#bbf7d0" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              </>
            ) : leaf.type === "soft" ? (
              <>
                <path
                  d="M6 28 C8 12, 20 6, 31 6 C30 19, 23 29, 6 28 Z"
                  fill="rgba(74, 222, 128, 0.38)"
                  stroke="#4ade80"
                  strokeWidth="1.4"
                />
                <path d="M8 26 Q18 17 29 8" stroke="#16a34a" strokeWidth="1.3" fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M6 28 C8 12, 20 6, 31 6 C30 19, 23 29, 6 28 Z" fill="none" stroke="#4ade80" strokeWidth="1.8" />
                <path d="M8 26 Q18 17 29 8" stroke="#4ade80" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              </>
            )}
          </svg>
        </div>
      ))}
    </div>
  );
}
