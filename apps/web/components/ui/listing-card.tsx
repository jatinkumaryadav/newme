'use client';

import { motion } from 'framer-motion';
import { Heart, Star } from 'lucide-react';

type Props = {
  title: string;
  location: string;
  price: number;
  rating: number;
};

export function ListingCard({ title, location, price, rating }: Props) {
  return (
    <motion.article whileHover={{ y: -4 }} className="glass p-4">
      <div className="mb-3 h-40 rounded-xl bg-gradient-to-br from-cyan-500/30 to-purple-600/30" />
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{title}</h3>
        <button aria-label="Favorite">
          <Heart size={16} />
        </button>
      </div>
      <p className="text-sm text-slate-300">{location}</p>
      <div className="mt-3 flex items-center justify-between text-sm">
        <span>${price}/night</span>
        <span className="inline-flex items-center gap-1"><Star size={14} /> {rating.toFixed(1)}</span>
      </div>
    </motion.article>
  );
}
