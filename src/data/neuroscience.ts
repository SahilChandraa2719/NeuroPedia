export type Article = {
  slug: string;
  title: string;
  category: string;
  description: string;
  excerpt: string;
  readTime: string;
};

export const categories = [
  { name: "Neuroanatomy", slug: "neuroanatomy", icon: "Brain", count: 248, description: "Structure and organization of the nervous system", color: "blue" },
  { name: "Neurochemistry", slug: "neurochemistry", icon: "FlaskConical", count: 156, description: "Neurotransmitters, receptors and chemical signalling", color: "violet" },
  { name: "Cognitive Neuroscience", slug: "cognitive-neuroscience", icon: "Network", count: 194, description: "Neural mechanisms underlying cognition", color: "cyan" },
  { name: "Cellular Neuroscience", slug: "cellular-neuroscience", icon: "Microscope", count: 132, description: "Neurons, glia and molecular processes", color: "emerald" },
  { name: "Behavioural Neuroscience", slug: "behavioural-neuroscience", icon: "Activity", count: 117, description: "Links between behaviour and brain function", color: "amber" },
  { name: "Clinical Neuroscience", slug: "clinical-neuroscience", icon: "HeartPulse", count: 223, description: "Neurological and psychiatric disorders", color: "rose" },
];

export const articles: Article[] = [
  { slug: "hippocampus", title: "Hippocampus", category: "Neuroanatomy", description: "Memory formation and spatial navigation", excerpt: "The hippocampus is a paired structure within the medial temporal lobe that plays a central role in episodic memory formation and spatial cognition.", readTime: "12 min read" },
  { slug: "dopamine", title: "Dopamine", category: "Neurochemistry", description: "A key modulatory neurotransmitter", excerpt: "Dopamine is a catecholamine neurotransmitter involved in movement, motivation, reward learning and executive control.", readTime: "9 min read" },
  { slug: "working-memory", title: "Working Memory", category: "Cognitive Neuroscience", description: "Temporary storage and manipulation", excerpt: "Working memory is a limited-capacity system that temporarily maintains and manipulates information needed for ongoing cognition.", readTime: "11 min read" },
  { slug: "action-potential", title: "Action Potential", category: "Cellular Neuroscience", description: "The electrical basis of neural signalling", excerpt: "An action potential is a rapid, transient change in membrane voltage that enables long-distance neuronal communication.", readTime: "8 min read" },
  { slug: "prefrontal-cortex", title: "Prefrontal Cortex", category: "Neuroanatomy", description: "Executive function and decision making", excerpt: "The prefrontal cortex supports planning, inhibitory control, working memory and flexible goal-directed behaviour.", readTime: "10 min read" },
  { slug: "synaptic-plasticity", title: "Synaptic Plasticity", category: "Cellular Neuroscience", description: "Experience-dependent changes in synapses", excerpt: "Synaptic plasticity describes the ability of synaptic connections to strengthen or weaken in response to activity.", readTime: "13 min read" },
];

