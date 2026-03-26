/**
 * Sample documents for testing the alphaloop agentic retrieval loop.
 * A mix of topics: technology, philosophy, history, science, and literature.
 */
export const SAMPLE_DOCUMENTS = [
  // Technology
  {
    id: "tech-1",
    text: "The development of the transistor at Bell Labs in 1947 marked the beginning of the semiconductor revolution. William Shockley, John Bardeen, and Walter Brattain created a device that would replace vacuum tubes and eventually enable modern computing.",
    metadata: { category: "technology", era: "1940s" },
  },
  {
    id: "tech-2",
    text: "Moore's Law, proposed by Gordon Moore in 1965, predicted that the number of transistors on a microchip would double approximately every two years. This observation held remarkably true for decades, driving exponential growth in computing power.",
    metadata: { category: "technology", era: "1960s" },
  },
  {
    id: "tech-3",
    text: "The ARPANET, established in 1969, was the first network to implement the TCP/IP protocol suite. It connected four university computers and laid the groundwork for what would become the internet, fundamentally changing how humans communicate.",
    metadata: { category: "technology", era: "1960s" },
  },
  {
    id: "tech-4",
    text: "Tim Berners-Lee invented the World Wide Web in 1989 while working at CERN. His proposal for a hypertext system built on top of the internet created a new paradigm for sharing information, enabling anyone to publish and access content globally.",
    metadata: { category: "technology", era: "1980s" },
  },
  {
    id: "tech-5",
    text: "The rise of cloud computing in the 2000s shifted the paradigm from local computation to distributed services. Companies like Amazon Web Services pioneered the rental of computing resources, enabling startups to scale without massive infrastructure investment.",
    metadata: { category: "technology", era: "2000s" },
  },

  // Philosophy
  {
    id: "phil-1",
    text: "Socrates believed that the unexamined life is not worth living. Through his method of persistent questioning, he sought to expose contradictions in people's thinking and guide them toward deeper understanding of truth and virtue.",
    metadata: { category: "philosophy", era: "ancient" },
  },
  {
    id: "phil-2",
    text: "Immanuel Kant's categorical imperative asks us to act only according to rules we could will to become universal laws. This deontological framework judges the morality of actions by their adherence to duty rather than their consequences.",
    metadata: { category: "philosophy", era: "18th century" },
  },
  {
    id: "phil-3",
    text: "Existentialism, championed by Jean-Paul Sartre, asserts that existence precedes essence. Humans are not born with a predetermined purpose but must create meaning through their choices and actions in an inherently meaningless universe.",
    metadata: { category: "philosophy", era: "20th century" },
  },
  {
    id: "phil-4",
    text: "The Buddhist concept of impermanence teaches that all conditioned phenomena are transient. Suffering arises from attachment to things that inevitably change. Liberation comes through accepting this fundamental nature of reality.",
    metadata: { category: "philosophy", era: "ancient" },
  },
  {
    id: "phil-5",
    text: "John Rawls proposed the 'veil of ignorance' as a thought experiment for designing just societies. If you didn't know your position in society, what rules would you create? This leads to principles that protect the least advantaged members.",
    metadata: { category: "philosophy", era: "20th century" },
  },

  // Science
  {
    id: "sci-1",
    text: "Darwin's theory of evolution by natural selection explains how species change over time. Organisms with traits better suited to their environment are more likely to survive and reproduce, passing those advantageous traits to their offspring.",
    metadata: { category: "science", era: "19th century" },
  },
  {
    id: "sci-2",
    text: "Einstein's general theory of relativity describes gravity not as a force, but as a curvature of spacetime caused by mass and energy. This revolutionary framework predicted phenomena like gravitational waves, confirmed a century later.",
    metadata: { category: "science", era: "20th century" },
  },
  {
    id: "sci-3",
    text: "The discovery of DNA's double helix structure by Watson and Crick in 1953 unlocked the molecular basis of heredity. This finding enabled the fields of molecular biology and genetics, eventually leading to genome sequencing and gene editing.",
    metadata: { category: "science", era: "1950s" },
  },
  {
    id: "sci-4",
    text: "Quantum mechanics reveals that at the subatomic level, particles exist in superpositions of states until measured. This probabilistic nature of reality challenges our classical intuitions and has led to technologies like quantum computing.",
    metadata: { category: "science", era: "20th century" },
  },
  {
    id: "sci-5",
    text: "The human brain contains approximately 86 billion neurons, each connected to thousands of others through synapses. This vast network gives rise to consciousness, memory, emotion, and all aspects of human cognition and experience.",
    metadata: { category: "science", era: "modern" },
  },
  {
    id: "sci-6",
    text: "Climate change driven by greenhouse gas emissions is altering weather patterns, melting ice caps, and raising sea levels. The scientific consensus is clear: human activity since the industrial revolution is the primary driver of global warming.",
    metadata: { category: "science", era: "modern" },
  },

  // History
  {
    id: "hist-1",
    text: "The printing press, invented by Johannes Gutenberg around 1440, democratized knowledge by making books affordable. It fueled the Renaissance, the Reformation, and the Scientific Revolution by enabling rapid dissemination of ideas.",
    metadata: { category: "history", era: "15th century" },
  },
  {
    id: "hist-2",
    text: "The French Revolution of 1789 overthrew the monarchy and established principles of liberty, equality, and fraternity. Its radical reforms and subsequent Reign of Terror demonstrated both the promise and peril of revolutionary change.",
    metadata: { category: "history", era: "18th century" },
  },
  {
    id: "hist-3",
    text: "The Industrial Revolution transformed agrarian societies into industrial ones through mechanization. Beginning in Britain in the late 18th century, it brought unprecedented economic growth but also harsh working conditions and environmental degradation.",
    metadata: { category: "history", era: "18th century" },
  },
  {
    id: "hist-4",
    text: "The fall of the Berlin Wall in 1989 symbolized the end of the Cold War and the collapse of Soviet communism. It reunited families separated for decades and ushered in a new era of European integration and global geopolitics.",
    metadata: { category: "history", era: "1980s" },
  },
  {
    id: "hist-5",
    text: "The Silk Road connected East and West for centuries, facilitating trade in goods, ideas, religions, and technologies. This network of trade routes shaped civilizations from China to Rome and fostered cultural exchange on an unprecedented scale.",
    metadata: { category: "history", era: "ancient-medieval" },
  },

  // Literature and arts
  {
    id: "lit-1",
    text: "Shakespeare's works explore universal themes of love, power, jealousy, and mortality. His plays continue to resonate across cultures because they capture fundamental aspects of the human condition with unmatched linguistic brilliance.",
    metadata: { category: "literature", era: "16th century" },
  },
  {
    id: "lit-2",
    text: "The stream of consciousness technique, pioneered by writers like Virginia Woolf and James Joyce, attempts to capture the flow of thoughts as they occur in the mind. This literary innovation blurred the line between interior experience and narrative.",
    metadata: { category: "literature", era: "20th century" },
  },
  {
    id: "lit-3",
    text: "Oral storytelling traditions predate written literature by millennia. From Homer's epics to African griots, these traditions preserved history, moral lessons, and cultural identity through the power of spoken word and communal memory.",
    metadata: { category: "literature", era: "ancient" },
  },
  {
    id: "lit-4",
    text: "The novel emerged as a dominant literary form in the 18th century, offering intimate access to characters' inner lives. Works like Don Quixote and Robinson Crusoe established conventions of narrative fiction that persist to this day.",
    metadata: { category: "literature", era: "18th century" },
  },

  // Cross-cutting themes
  {
    id: "cross-1",
    text: "The relationship between technology and society is bidirectional. Technology shapes how we live and think, but cultural values and social structures also determine which technologies are developed and how they are deployed.",
    metadata: { category: "cross-cutting", era: "modern" },
  },
  {
    id: "cross-2",
    text: "Throughout history, paradigm shifts occur when accumulated evidence overwhelms existing explanatory frameworks. Thomas Kuhn described this process in 'The Structure of Scientific Revolutions,' showing how scientific progress is often discontinuous.",
    metadata: { category: "cross-cutting", era: "20th century" },
  },
  {
    id: "cross-3",
    text: "The tension between individual freedom and collective responsibility has been a central theme in political philosophy. From Hobbes's social contract to modern debates about surveillance, societies constantly negotiate this fundamental trade-off.",
    metadata: { category: "cross-cutting", era: "modern" },
  },
  {
    id: "cross-4",
    text: "Information revolutions—writing, printing, telegraph, internet—each transformed civilization by changing how knowledge is created, stored, and shared. Each revolution brought both democratization of knowledge and new forms of power and control.",
    metadata: { category: "cross-cutting", era: "multi-era" },
  },
  {
    id: "cross-5",
    text: "The concept of progress itself is contested. While material conditions have improved for many, questions of meaning, purpose, and happiness remain as complex as ever. Technological advancement does not automatically lead to human flourishing.",
    metadata: { category: "cross-cutting", era: "modern" },
  },
];
