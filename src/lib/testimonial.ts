export const studentPractices = ["regular", "prenatal", "postnatal"] as const;

export type Testimonial = {
  name: string;
  city: string;
  practice: string;
  words: string;
  consent: boolean;
};
export type TestimonialErrors = Partial<Record<keyof Testimonial, string>>;

const plain = (value: string, max: number) =>
  value.length > 0 && value.length <= max && !/[\u0000-\u001f]/.test(value);

export function validateTestimonial(data: Testimonial): TestimonialErrors {
  // In the order of the form, so focus goes to the first problem.
  const errors: TestimonialErrors = {};
  if (data.words.length < 20 || data.words.length > 1200)
    errors.words = "Write between 20 and 1,200 characters.";
  if (!plain(data.name, 60))
    errors.name = "Enter your first name, using 60 characters or fewer.";
  if (!plain(data.city, 80)) errors.city = "Enter the city you live in.";
  if (!(studentPractices as readonly string[]).includes(data.practice))
    errors.practice = "Choose the practice you took with Girija.";
  if (!data.consent)
    errors.consent = "Tick the box if you’re happy for this to be published.";
  return errors;
}
