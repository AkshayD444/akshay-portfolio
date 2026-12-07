import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Award } from 'lucide-react'

const education = {
  degree: 'B.Tech in Computer Science and Engineering (AI)',
  institution: 'TKM College of Engineering',
  location: 'Kollam, Kerala',
  detail:
    'Currently pursuing my bachelor&apos;s degree with a focus on artificial intelligence, software systems, and how computing works at every layer.',
}

const experience = [
  {
    icon: Briefcase,
    title: 'IBM SkillsBuild Internship',
    role: 'Gen AI and Cloud Computing Internship',
    org: 'IBM SkillsBuild',
    status: 'Completed',
    location: 'Remote',
    period: '2025',
    description:
      'Completed an internship in Generative AI and Cloud Computing, covering AI fundamentals, cloud services, and applied generative AI concepts.',
  },
]

const certifications = [
  {
    icon: Award,
    title: 'The Joy of Computing Using Python',
    org: 'NPTEL',
    location: 'Online',
    description:
      'NPTEL certification covering programming fundamentals and problem-solving using Python.',
  },
]

const activities = [
  { name: 'BitQuest', event: 'Athena 26\'', type: 'Competition' },
  { name: 'Relay Coding 2.0', event: 'Hestia 26\'', type: 'Competition' },
  { name: 'Hestia 26\' CS Stall', event: 'Hestia 26\'', type: 'Participant' },
  { name: 'IEI CSE', event: 'Member', type: 'Membership' },
  { name: 'CSI', event: 'Member', type: 'Membership' },
]

const TimelineItem = ({ item, index, type }) => {
  const ref = useRef(null)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{ opacity: 1, y: 0 }}
      className={`p-8 rounded-2xl border border-white/10 bg-surface/50 backdrop-blur-sm transition-all duration-500 hover:border-accent/30`}
    >
      <div className="flex items-start gap-4 mb-4">
        {item.icon && (
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${type === 'education' ? 'bg-accent/10 text-accent border border-accent/20' : 'bg-surface/50 text-secondary border border-border'}`}>
            <item.icon size={18} />
          </div>
        )}
        <div>
          <h4 className="font-bold text-text">{item.title}</h4>
          <p className="text-sm text-text-secondary">{item.role || item.org}</p>
        </div>
      </div>

      {type === 'education' && (
        <div className="space-y-3 mb-4">
          <p className="text-accent font-medium">{item.institution}</p>
          <p className="text-text-muted text-sm">{item.location}</p>
        </div>
      )}

      {type === 'internship' && (
        <div className="space-y-3 mb-4">
          <p className="text-accent font-medium">{item.org}</p>
          <p className="text-text-muted text-sm">{item.period} · {item.location}</p>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium border border-accent/50 text-accent/80 bg-accent/5">
            {item.status}
          </span>
        </div>
      )}

      {type === 'certification' && (
        <div className="space-y-3 mb-4">
          <p className="text-accent font-medium">{item.org}</p>
          <p className="text-text-muted text-sm">{item.location}</p>
        </div>
      )}

      {type === 'activity' && (
        <p className="text-text-muted text-sm">{item.event} — {item.type}</p>
      )}
    </motion.div>
  )
}

const Experience = () => {
  const { scrollYProgress } = useScroll()
  const timelineProgress = useTransform(scrollYProgress, [0.2, 0.8], [0, 100])

  return (
    <section
      id="experience"
      className="section relative overflow-hidden bg-background"
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/10 w-[600px] h-[600px] rounded-full glow-green opacity-30" />
        <div className="absolute bottom-1/4 right-1/10 w-[500px] h-[500px] rounded-full glow-teal opacity-30" />
      </div>

      <div className="container relative z-10">
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border text-xs font-medium text-accent mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Background
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-text mb-6 leading-none tracking-tighter font-serif"
          >
            Experience &amp; Education
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-secondary leading-relaxed"
          >
            My education, a completed internship, certifications, and college
            activities — presented without inflated titles.
          </motion.p>
        </div>

        {/* Scroll-connected timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-4 lg:mx-0"
        >
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-border/50 lg:left-[calc(50%-1px)] hidden lg:block" />
          <motion.div
            className="absolute left-1/2 top-0 bottom-[40%] w-[2px] bg-gradient-to-b from-accent via-accent/60 to-transparent lg:left-[calc(50%-1px)]"
            style={{ height: timelineProgress }}
          />

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Education */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute left-1/2 top-3 -translate-x-1/2 w-3 h-3 rounded-full bg-accent border-2 border-background lg:left-[calc(50%+1px)]" />
                <TimelineItem
                  item={education}
                  index={0}
                  type="education"
                />
              </motion.div>
            </div>

            {/* Internship */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative"
              >
                <div className="absolute right-1/2 top-3 -translate-x-1/2 w-3 h-3 rounded-full bg-accent border-2 border-background lg:right-[calc(50%+1px)]" />
                <TimelineItem
                  item={experience[0]}
                  index={1}
                  type="internship"
                />
              </motion.div>
            </div>

            {/* Certification */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative"
              >
                <div className="absolute left-1/2 top-3 -translate-x-1/2 w-3 h-3 rounded-full bg-accent border-2 border-background lg:left-[calc(50%+1px)]" />
                <TimelineItem
                  item={certifications[0]}
                  index={2}
                  type="certification"
                />
              </motion.div>
            </div>

            {/* Activities */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="relative space-y-3"
              >
                <div className="absolute right-1/2 top-0 -translate-x-1/2 w-3 h-3 rounded-full bg-accent border-2 border-background lg:right-[calc(50%+1px)]" />
                <h3 className="text-lg font-bold text-text mb-4">College Activities</h3>
                <div className="grid grid-cols-2 gap-3">
                  {activities.map((activity, i) => (
                    <motion.span
                      key={activity.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.6 + i * 0.05 }}
                      className="px-4 py-3 rounded-lg border border-border text-sm text-secondary bg-surface/50 hover:bg-surface/80 hover:border-accent/40 transition-all"
                    >
                      <div className="text-xs text-accent/60 font-medium mb-1">{activity.type}</div>
                      <div className="font-medium text-text">{activity.name}</div>
                      <div className="text-text-muted text-[10px]">{activity.event}</div>
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
