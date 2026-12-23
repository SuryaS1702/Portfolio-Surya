import { motion } from "framer-motion";
import { SectionWrapper } from "../../hoc";
import { textVariant } from "../../utils/motion";
import { styles } from "../../constants/styles";
import { Reveal } from "../Reveal";
const achievements = [
 { title: "NPTEL Elite Certification – Programming in Java", description: "IIT Kharagpur · Jul–Oct 2026 · 12-week course · 84% consolidated score · 4 recommended credits." },
 { title: "Mission LiFE 2028 Drawing Competition", description: "Participated in the drawing competition." },
];
const Achievements = () => <div><motion.div variants={textVariant()}><p className={styles.sectionSubText}>Certifications & activities</p><h2 className={styles.sectionHeadText}>Highlights.</h2></motion.div><div className="mt-10 grid gap-5 sm:grid-cols-2">{achievements.map((item, i) => <Reveal key={item.title} delay={i * 100}><article className="premium-card h-full rounded-2xl p-6"><h3 className="text-lg font-semibold text-white">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-secondary">{item.description}</p></article></Reveal>)}</div></div>;
export default SectionWrapper(Achievements, "achievements");
