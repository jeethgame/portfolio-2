import React from 'react';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import ProjectFlipCard from './ProjectFlipCard'; // Import FlipCard
import { portfolioData } from '../../mock/portfolioData';

const BentoGrid = ({ projects: propProjects }) => {
    const { projects: initialProjects } = portfolioData;
    const projects = propProjects || initialProjects;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 50 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(350px,auto)]"
        >
            {projects.map((project, idx) => (
                <motion.div
                    key={project.id}
                    variants={item}
                    className={`${idx === 0 || idx === 3 ? 'md:col-span-2' : 'col-span-1'} h-full min-h-[350px]`}
                >
                    <ProjectFlipCard project={project} />
                </motion.div>
            ))}
        </motion.div>
    );
};

export default BentoGrid;
