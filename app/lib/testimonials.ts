export type Testimonial = { quote: string; name: string; role: string; sourceUrl?: string };

// Publish only feedback a real customer has agreed to share. While this list is
// empty, the testimonials section stays hidden on the home page.
export const testimonials: Testimonial[] = [];
