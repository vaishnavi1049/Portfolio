import React, {useState} from "react";
import {motion} from "framer-motion";

function App() {
    const [darkMode, setDarkMode] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className={darkMode ? "bg-gray-900 text-white" : "bg-white text-black"}>
            {/* Navbar */}
            <nav className="flex justify-between items-center px-6 py-4 bg-white/10 backdrop-blur-md sticky top-0 z-50">
                <h1 className="font-bold text-lg">Vaishnavi Gajbar</h1>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-6">
                    <a href="#about">About</a>
                    <a href="#experience">Experience</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>
                </div>

                {/* Right Controls */}
                <div className="flex items-center gap-4">
                    {/* Dark Mode Toggle */}
                    <button onClick={() => setDarkMode(!darkMode)}>{darkMode ? "🌙" : "☀️"}</button>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
                        ☰
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden flex flex-col items-center bg-gray-800 py-4 space-y-4">
                    <a href="#about">About</a>
                    <a href="#experience">Experience</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>
                </div>
            )}

            {/* Hero */}
            <motion.section
                initial={{opacity: 0, y: 50}}
                animate={{opacity: 1, y: 0}}
                className="min-h-screen flex flex-col justify-center items-center text-center px-4"
            >
                <h2 className="text-4xl md:text-6xl font-bold">
                    Hi, I'm <span className="text-blue-500">Vaishnavi Gajbar</span> 👋
                </h2>

                <p className="mt-6 text-lg max-w-2xl">Software Developer | React.js | Node.js | AWS</p>

                <div className="mt-6 flex gap-4">
                    <a href="#projects">
                        <button className="px-6 py-2 bg-blue-500 rounded">Projects</button>
                    </a>
                </div>
            </motion.section>

            {/* Experience */}
            <motion.section id="experience" initial={{opacity: 0}} whileInView={{opacity: 1}} className="p-10">
                <h2 className="text-3xl text-center">Experience</h2>

                <div className="mt-6 space-y-6 max-w-3xl mx-auto">
                    <div className="p-5 bg-white/10 rounded">
                        <h3>Software Developer</h3>
                        <p>Dvijtech Global Solution</p>
                        <ul className="list-disc ml-5 mt-2">
                            <li>React & Node apps</li>
                            <li>REST APIs</li>
                        </ul>
                    </div>

                    <div className="p-5 bg-white/10 rounded">
                        <h3>Senior Operation Executive</h3>
                        <p>FORSTU Edutech</p>
                        <ul className="list-disc ml-5 mt-2">
                            <li>Data management</li>
                            <li>Automation</li>
                        </ul>
                    </div>
                </div>
            </motion.section>

            <motion.section
                id="skills"
                initial={{opacity: 0, y: 40}}
                whileInView={{opacity: 1, y: 0}}
                transition={{duration: 0.5}}
                className="py-20 px-6 text-center"
            >
                <h2 className="text-3xl font-semibold">Technical Skills</h2>

                <div className="mt-10 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
                    {["React.js", "Node.js", "JavaScript", "Python", "SQL", "MongoDB", "AWS", "Docker"].map(
                        (skill, i) => (
                            <div
                                key={i}
                                className="bg-white/10 backdrop-blur-md border border-gray-700 p-4 rounded-xl hover:bg-blue-500 hover:text-white transition"
                            >
                                {skill}
                            </div>
                        )
                    )}
                </div>
            </motion.section>

            {/* Projects with Images */}
            <section id="projects" className="p-10">
                <h2 className="text-3xl text-center">Projects</h2>

                <div className="grid md:grid-cols-2 gap-6 mt-6">
                    <div className="bg-white/10 rounded overflow-hidden">
                        <img src="/project1.png" alt="project" className="w-full h-40 object-cover" />
                        <div className="p-4">
                            <h3>PMPML System</h3>
                            <p className="text-sm">React, Node, PostgreSQL</p>
                        </div>
                    </div>

                    <div className="bg-white/10 rounded overflow-hidden">
                        <img src="/project2.png" alt="project" className="w-full h-40 object-cover" />
                        <div className="p-4">
                            <h3>Gram Panchayat Website</h3>
                            <p className="text-sm">React, Tailwind</p>
                        </div>
                    </div>
                </div>
            </section>

            <motion.section
                id="certifications"
                initial={{opacity: 0, y: 40}}
                whileInView={{opacity: 1, y: 0}}
                transition={{duration: 0.5}}
                className="py-20 px-6 text-center"
            >
                <h2 className="text-3xl font-semibold">Certifications</h2>

                <div className="mt-10 max-w-3xl mx-auto space-y-6">
                    <div className="bg-white/10 backdrop-blur-md border border-gray-700 p-5 rounded-xl">
                        <h3 className="text-lg font-semibold">AWS Certified Cloud Practitioner</h3>
                        <p className="text-gray-400 text-sm">Amazon Web Services</p>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md border border-gray-700 p-5 rounded-xl">
                        <h3 className="text-lg font-semibold">Python Bootcamp</h3>
                        <p className="text-gray-400 text-sm">Udemy</p>
                    </div>
                </div>
            </motion.section>

            {/* Contact */}
            <section id="contact" className="p-10 text-center">
                <h2 className="text-3xl">Contact</h2>
                <p className="mt-4">vaishnavigajbar104@gmail.com</p>
            </section>
        </div>
    );
}

export default App;
