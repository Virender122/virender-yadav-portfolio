import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import portrait from "../../portfolioImage/Gemini_Generated_Image_rlepsxrlepsxrlep.png";

interface Portrait3DProps {
  /** Pointer position over the card, normalised to -0.5 … 0.5 (0 = centre). */
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}

const SPRING = { stiffness: 110, damping: 18, mass: 0.6 };

/**
 * Layered 3D portrait used as the profile card background.
 * Back to front: light source -> light rays -> photo -> rim light -> readability fade.
 * Each layer sits at a different depth, so tilting the stack gives real parallax.
 */
export default function Portrait3D({ pointerX, pointerY }: Portrait3DProps) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(pointerX, SPRING);
  const y = useSpring(pointerY, SPRING);

  const tilt = reduceMotion ? 0 : 1;
  const rotateY = useTransform(x, [-0.5, 0.5], [-14 * tilt, 14 * tilt]);
  const rotateX = useTransform(y, [-0.5, 0.5], [10 * tilt, -10 * tilt]);

  // The light source drifts opposite the pointer, like a lamp behind the subject.
  const lightX = useTransform(x, [-0.5, 0.5], ["62%", "38%"]);
  const lightY = useTransform(y, [-0.5, 0.5], ["30%", "18%"]);
  const imageX = useTransform(x, [-0.5, 0.5], [-14 * tilt, 14 * tilt]);
  const imageY = useTransform(y, [-0.5, 0.5], [-10 * tilt, 10 * tilt]);
  const rimX = useTransform(x, [-0.5, 0.5], ["30%", "70%"]);
  const rimLight = useMotionTemplate`radial-gradient(ellipse 55% 45% at ${rimX} 8%, color-mix(in srgb, var(--color-cyber-cyan) 45%, transparent), transparent 70%)`;

  return (
    <div className="portrait-stage absolute inset-0 pointer-events-none" aria-hidden="true">
      <motion.div className="portrait-rig absolute inset-0" style={{ rotateX, rotateY }}>
        {/* 1. Light source glowing from behind */}
        <motion.div className="portrait-backlight" style={{ left: lightX, top: lightY, z: -160 }} />

        {/* 2. Light rays spreading out from behind the head */}
        <motion.div className="portrait-rays-wrap" style={{ left: lightX, top: lightY, z: -90 }}>
          <div className="portrait-rays" />
        </motion.div>

        {/* 3. The photo itself, floating forward */}
        <motion.img
          src={portrait}
          alt=""
          draggable={false}
          className="portrait-image"
          style={{ x: imageX, y: imageY, z: 40 }}
        />

        {/* 4. Rim light that wraps the silhouette and follows the pointer */}
        <motion.div className="portrait-rim" style={{ background: rimLight, z: 60 }} />
      </motion.div>

      {/* 5. Light sweep + fade so the text on top stays readable */}
      <div className="portrait-sheen" />
      <div className="portrait-fade" />
    </div>
  );
}
