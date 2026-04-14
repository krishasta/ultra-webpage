export default function Curved() {
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      {/* Top section with curve cut at bottom */}
      <div style={{ background: "#", position: "relative" }}>
        <h1 style={{ padding: "50px", textAlign: "center" }}>Top Section</h1>

        {/* Curve cut-out */}
        <svg
          style={{
            display: "block",
            position: "absolute",
            bottom: "0",
            left: "0",
          }}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 150"
        >
          <path
            fill="#" // This is the bottom color showing through
            d="M0,100 C480,180 960,20 1440,100 L1440,0 L0,0 Z"
          ></path>
        </svg>
      </div>

      {/* Bottom section background */}
      <div style={{ background: "#ffffff", height: "300px" }}>
        <h1 style={{ padding: "50px", textAlign: "center" }}>Bottom Section</h1>
      </div>
    </div>
  );
}
