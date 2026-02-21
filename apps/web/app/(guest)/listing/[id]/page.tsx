export default function ListingDetailsPage({ params }: { params: { id: string } }) {
  return <section className="glass p-6">Listing {params.id}: gallery, amenities, reviews, calendar, checkout CTA.</section>;
}
