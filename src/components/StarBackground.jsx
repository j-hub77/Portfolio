import React, { useEffect, useState } from "react";

function StarBackbround() {
  const [stars, setStars] = useState([]);
  const [meteors, setMeteors] = useState([]);

  useEffect(() => {
    generateStars();
    generateMeteors();

    const handleResize = () => {
      generateStars();
      generateMeteors();
    };

    window.addEventListener("resize", handleResize);
    return ()=> window.removeEventListener("resize", handleResize)
  }, []);

  const generateStars = () => {
    const screenSize = (window.innerWidth * window.innerHeight) / 10000;
    const startArray = [];
    for (let i = 0; i < screenSize; i++) {
      startArray.push({
        id: i,
        size: Math.random() * 3 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.5 + 0.5,
        animationDuration: Math.random() * 4 + 2,
      });
    }
    setStars(startArray);
  };

  const generateMeteors = () => {
    const meteorsSize = 4;
    const meteorsArray = [];
    for (let i = 0; i < meteorsSize; i++) {
      meteorsArray.push({
        id: i,
        size: Math.random() * 1,
        x: Math.random() * 50,
        y: Math.random() * 100,
        delay: Math.random() * 15,
        animationDuration: Math.random() * 3 + 3,
      });
    }
    setMeteors(meteorsArray);
  };
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star animate-pulse-subtle"
          style={{
            width: star.size + "px",
            height: star.size + "px",
            top: star.x + "%",
            left: star.y + "%",
            opacity: star.opacity,
            animationDirection: star.animationDirection + "s",
          }}
        />
      ))}

      {meteors.map((meteor) => (
        <div
          key={meteor.id}
          className="meteor animate-meteor transition ease-all transform duration-300"
          style={{
            width: meteor.size * 20 + "px",
            height: meteor.size * 0.5 + "px",
            top: meteor.x + "%",
            left: meteor.y + "%",
            delay: meteor.delay,
            animationDirection: meteor.animationDirection + "s",
          }}
        />
      ))}
    </div>
  );
}

export default StarBackbround;
