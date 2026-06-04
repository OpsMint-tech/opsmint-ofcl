'use client'

import React from 'react';
import Button from '../button/Button';
import { updateUserAgreement } from '@/services/chatApi';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';


const FrameWorkDocument = () => {
    const router = useRouter();
    const user = Cookies.get('user') ? JSON.parse(Cookies.get('user')!) : null;
    const email = user?.email;
    const isAgreementAgreed = user?.is_agreement_agreed;

    const handleAccept = async () => {
        if (!email) {
            alert('User email not found');
            return;
        }
        try {
            const response = await updateUserAgreement({
                email,
                is_agreement_agreed: Number(isAgreementAgreed) || 1,
            });

            if (response.ok) {
                alert('Agreement accepted successfully');
                Cookies.set("is_agreement_agreed", JSON.stringify(1), { expires: 7 });
                router.replace('/chat');
            } else {
                alert('Failed to accept agreement');
            }
        } catch (error) {
            console.error(error, "Failed")
            alert('An error occurred while accepting the agreement');
        }
    };
    return (
        <div className="relative w-full md:px-[10rem] px-4 py-[2.25rem] bg-gray-50">
            <div className="relative flex flex-col h-[50.875rem] md:max-w-[70rem] w-full pb-5 mb-10 rounded-[1rem] bg-white text-neutral-800 dark:text-gray-700 md:max-w-full sm:p-4 p-4 z-50 overflow-y-auto custom-scrollbar">
                <h1 className="text-3xl font-bold text-center mb-4">Data Womb Organizational Management Process Framework</h1>
                <p className="text-sm text-gray-600 text-center mb-6">Version 1.0</p>

                <section className="mb-8">
                    <p className="text-gray-700 leading-relaxed">
                        Welcome to the Data Womb Organizational Management Process Framework. This guide
                        provides a clear, this guide acts a practical pathway to managing a project through
                        segmenting work into small, manageable bits, done by specialized teams, all aligned
                        towards a single shared goal. It will help small teams in high-quality step by step
                        progression by planning clear, communicating frequently, and improving continually.
                        Every aspect of our process ensures that every action is forward looking toward the
                        overall vision in being transparent, ethical, and efficient.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4">Who Needs This Framework?</h2>
                    <p className="mb-4">The Data Womb Organizational Management Process Framework is designed for teams
                        and organizations that want a clear, efficient, and sustainable way to manage projects. </p>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-semibold mb-2">1. Small Freelance & Part-Time Teams</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Ideal for groups with limited resources.</li>
                                <li>Breaks down complex projects into manageable tasks.</li>
                                <li>Empowers individuals to work independently while staying aligned with a common goal.</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">2. Startups & Emerging Businesses</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Provides a robust structure for early-stage project planning and execution.</li>
                                <li>Facilitates rapid iteration and agile responsiveness.</li>
                                <li>Helps maintain focus on strategic objectives while keeping costs low.</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold mb-2">3. Software Development Teams</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Streamlines the process of turning high-level requirements into quality code</li>
                                <li>Supports iterative development with continuous feedback and improvement.</li>
                                <li>Enhances coordination among decentralized team members.</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold mb-2">4. Hardware Production & Engineering</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Adapts well to iterative enhancements in production processes.</li>
                                <li>Ensures rigorous quality control and smooth integration of new technologies.</li>
                                <li>Optimizes operational workflows and reduces waste.</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">5. Professional Services & Business Management</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Improves overall operational efficiency and decision-making.</li>
                                <li>Provides a clear structure to manage diverse projects and responsibilities.</li>
                                <li>Aligns team efforts with broader business objectives.</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">6. Organizations Focused on Continuous Improvement</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Embraces regular feedback loops to refine processes.</li>
                                <li>Promotes transparency and accountability across all levels.</li>
                                <li>Works for any group aiming to boost productivity and quality over time.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4">Core Principles</h2>
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-semibold mb-2">1. Integrity and Transparency</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Decisions are made openly</li>
                                <li>Full accountability is maintained</li>
                                <li>Clear documentation at every step</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold mb-2">2. Agility and Adaptability</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Iterative cycles allow rapid learning</li>
                                <li>Flexibility to adjust based on feedback</li>
                                <li>Short work increments drive quick results</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">3. Decentralized Empowerment with Central Alignment</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Specialized units (COPs) work independently</li>
                                <li>Central oversight ensures unified direction</li>
                                <li>Autonomy balanced with coordinated progress</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">4. Sustainability and Cost-Effectiveness</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Lean processes reduce overhead</li>
                                <li>Use of efficient, affordable tools</li>
                                <li>Resource optimization is prioritized</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">5. Continuous Improvement</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Regular feedback loops are in place</li>
                                <li>Iterative refinement is integral</li>
                                <li>Processes are continually upgraded</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">6. Single Principle Driven Process</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Every action must contribute to the overall strategic goal</li>
                                <li>Decisions are guided by one unifying objective</li>
                                <li>Consistency and streamlined execution throughout</li>
                            </ul>
                        </div>
                    </div>
                </section>
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4">Structural Components</h2>
                    <h3 className="text-xl font-semibold mb-4">Federated Centres of Practice (COPs)</h3>

                    <div className="space-y-6">
                        <div>
                            <h4 className="text-lg font-semibold mb-2">1. Intent COP (Data & Requirements)</h4>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Gathers market insights</li>
                                <li>Defines clear requirements</li>
                                <li>Led by the Intent Analyst</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-lg font-semibold mb-2">2. Infrastructure COP (Deployment & Operations)</h4>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Builds and maintains technical foundations</li>
                                <li>Converts strategic needs into deployable tasks</li>
                                <li>Led by the Infrastructure Analyst</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-lg font-semibold mb-2">3. Security COP (Risk & Compliance)</h4>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Manages risks and ensures compliance</li>
                                <li>Establishes robust safeguards</li>
                                <li>Led by the Security Analyst</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-lg font-semibold mb-2">4. Intelligence COP (Logic, Algorithms & AI)</h4>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Enhances functionality with data-driven improvements</li>
                                <li>Develops measurable technical enhancements</li>
                                <li>Led by the Intelligence Analyst</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-lg font-semibold mb-2">5. Interface COP (UI/UX & API Design)</h4>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Creates engaging, intuitive interfaces</li>
                                <li>Translates user insights into design</li>
                                <li>Led by the Interface Analyst</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-lg font-semibold mb-2">6. Interaction COP (User Experience & Communication)</h4>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Optimizes end-user interactions</li>
                                <li>Streamlines communication channels</li>
                                <li>Led by the Interaction Analyst</li>
                            </ul>
                        </div>

                        <div className="mt-8 bg-gray-50 p-6 rounded-lg">
                            <h4 className="text-lg font-semibold mb-2">Central Process COP</h4>
                            <p className="mb-2 font-medium">Role and Responsibilities:</p>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Defines the overarching global goal</li>
                                <li>Coordinates daily progress across COPs</li>
                                <li>Integrates all outputs into a cohesive product</li>
                            </ul>
                        </div>
                    </div>
                </section>
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4">The Six-Stage Impact Cycle</h2>
                    <p className="mb-6 text-gray-700">
                        Each COP follows a consistent six-stage process—the Impact Cycle—that converts the
                        central goal into tangible outputs:
                    </p>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-semibold mb-2">1. Goal Definition</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Receive the central goal</li>
                                <li>Interpret it in domain-specific terms</li>
                                <li>Articulate a clear impact statement</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">2. Detailed Planning</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Decompose the goal into smaller tasks</li>
                                <li>Prioritize and schedule work units</li>
                                <li>Prepare a roadmap of actionable items</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">3. Execution</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Implement tasks in short, focused iterations</li>
                                <li>Deliver incremental outputs</li>
                                <li>Maintain strict focus on measurable results</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">4. Quality Assurance</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Test each output against set criteria</li>
                                <li>Verify that deliverables meet high-quality standards</li>
                                <li>Address any discrepancies immediately</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">5. Review & Feedback</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Hold daily progress meetings</li>
                                <li>Discuss challenges and adjust plans</li>
                                <li>Integrate feedback into subsequent cycles</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">6. Integration & Deployment</h3>
                            <ul className="list-disc pl-6 space-y-1">
                                <li>Merge outputs from all COPs under central oversight</li>
                                <li>Ensure consistency and unified product delivery</li>
                                <li>Finalize a high-quality, market-ready product increment</li>
                            </ul>
                        </div>
                    </div>
                </section>
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4">Communication & Work Item Segregation</h2>
                    <p className="mb-6 text-gray-700">
                        To ensure clarity and seamless collaboration, work is segregated into distinct item types
                        that flow sequentially:
                    </p>

                    <div className="space-y-4">
                        <div>
                            <p className="font-semibold">• Intent:</p>
                            <p className="pl-4">Establishes the overall purpose and sets the direction for the project</p>
                        </div>
                        <div>
                            <p className="font-semibold">• Problem:</p>
                            <p className="pl-4">Identifies the specific challenges or gaps and documents issues arising from the Intent</p>
                        </div>
                        <div>
                            <p className="font-semibold">• Solution:</p>
                            <p className="pl-4">Proposes methods to resolve the identified Problems and outlines actionable remedies and approaches</p>
                        </div>
                        <div>
                            <p className="font-semibold">• Goal:</p>
                            <p className="pl-4">Refines the Problem/Solution analysis into a measurable target and represents what the COP must achieve</p>
                        </div>
                        <div>
                            <p className="font-semibold">• Action Item:</p>
                            <p className="pl-4">Breaks down the Goal into micro tasks and are executed by individual team members in short iterations</p>
                        </div>
                        <div>
                            <p className="font-semibold">• Defect:</p>
                            <p className="pl-4">Captures any deviations or issues during execution and Promptly addressed to ensure quality is maintained</p>
                        </div>
                    </div>
                </section>
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4">Operational Flow</h2>
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-semibold mb-2">1. Central Goal Communication</h3>
                            <p className="pl-4">
                                The Central Process COP sets and communicates the global goal to all COPs.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">2. Problem and Solution Identification</h3>
                            <p className="pl-4">
                                Each COP&apos;s analyst reviews the Intent, separately documenting Problems and
                                proposing corresponding Solutions.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">3. Goal Formation</h3>
                            <p className="pl-4">
                                Based on the Problem/Solution analysis, each COP refines a specific,
                                measurable Goal aligned with the central objective.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">4. Derivation of Action Items</h3>
                            <p className="pl-4">
                                The Goal is segmented into discrete Action Items—small tasks for individual
                                execution.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">5. Defect Tracking</h3>
                            <p className="pl-4">
                                Any issues identified during task execution are recorded as Defects and resolved
                                promptly.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-2">6. Daily Coordination and Integration</h3>
                            <p className="pl-4">
                                Analysts from all COPs meet daily to report progress, discuss Action Items and
                                Defects, and ensure that all outputs are aligned. The Central Process COP then
                                integrates these outputs into the final product increment.
                            </p>
                        </div>
                    </div>
                </section>
                <section className="mt-8 border-t pt-6">
                    <h2 className="text-2xl font-semibold mb-4">Conclusion</h2>
                    <p className="text-gray-700 leading-relaxed">
                        The Data Womb Organizational Management Process Framework provides a unified, single-principle approach to development that is ethical, agile, and sustainable. By segregating work into defined communication types (Intent, Problem, Solution, Goal, Action Item, and Defect) and guiding each specialized Centre of Practice through a disciplined six-stage Impact Cycle, this framework empowers small teams to deliver high-quality outcomes. It combines decentralized execution with centralized oversight, ensuring that every micro task contributes to our overarching strategic goal.
                    </p>
                    <p className="mt-4 text-gray-700 leading-relaxed">
                        This Charter is the authoritative standard for our community, and its principles shall govern all our development cycles to ensure transparency, continuous improvement, and sustainable success.
                    </p>
                </section>
            </div>
            <div className="text-center mt-6">
                <Button variant="default" onClick={handleAccept} text={'Accept'} />
            </div>

        </div>
    );
};

export default FrameWorkDocument;