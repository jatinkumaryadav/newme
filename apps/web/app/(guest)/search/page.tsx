import { ListingCard } from '@/components/ui/listing-card';

const demo = [
  { title: 'Oceanview Villa', location: 'Miami, US', price: 340, rating: 4.9 },
  { title: 'Alpine Cabin', location: 'Aspen, US', price: 260, rating: 4.8 }
];

export default function SearchPage() {
  return (
    <div className="space-y-4">
      <section className="glass p-4">Mapbox/Leaflet map + advanced filters section.</section>
      <section className="grid gap-4 md:grid-cols-2">{demo.map((item) => <ListingCard key={item.title} {...item} />)}</section>
    </div>
  );
}
