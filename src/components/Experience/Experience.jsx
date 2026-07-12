import { motion } from "framer-motion";

const timeline = [
  {
    year: "2024",
    title: "Started B.Tech",
    desc: "Started my Computer Science & Engineering journey at Geethanjali College of Engineering and Technology.",
  },
  {
    year: "2024",
    title: "Frontend Development",
    desc: "Learned HTML, CSS, JavaScript and started building responsive websites.",
  },
  {
    year: "2025",
    title: "Java Development",
    desc: "Strengthened my Java, SQL, Object-Oriented Programming and Data Structures knowledge.",
  },
  {
    year: "Present",
    title: "Full stack Developer",
    desc: "Building modern React applications and continuously improving my development skills.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6 bg-[#0B1120]">
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          className="text-4xl md:text-5xl font-extrabold text-center"
        >
          My <span className="text-blue-500">Journey</span>
        </motion.h2>

        <p className="text-center text-gray-400 mt-5 mb-20">
          My learning journey as a developer.
        </p>

        <div className="relative border-l border-blue-500 ml-6">

          {timeline.map((item,index)=>(

            <motion.div
              key={index}
              initial={{ opacity:0,x:-40 }}
              whileInView={{ opacity:1,x:0 }}
              transition={{ delay:index*.2 }}
              className="mb-16 ml-10 relative"
            >

              <div className="absolute -left-[53px] top-2 w-5 h-5 rounded-full bg-blue-500 border-4 border-[#0B1120]" />

              <span className="text-blue-400 font-bold">
                {item.year}
              </span>

              <div className="mt-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="text-gray-400 mt-4 leading-7">
                  {item.desc}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}