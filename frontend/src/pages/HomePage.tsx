import { RelationshipGraph } from '../components/graph/RelationshipGraph';
import { motion } from 'framer-motion';

export function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full"
    >
      <RelationshipGraph />
    </motion.div>
  );
}
