# Asking students for their words

Students write to Girija through a page made for it: **https://vagarthayoga.com/share**

The page is not linked from the site and asks search engines to stay away. Anyone who has the link can open it. What they write is emailed to vagarthayoga@gmail.com; nothing is stored or published by the site.

## The message to send

> Subject: A few words about your yoga classes?
>
> Namaste [name],
>
> We are giving Vagartha Yoga a new website, and I would love to include a few honest words from the people I have taught.
>
> If you have two minutes, tell me what our classes were like for you, in your own words: https://vagarthayoga.com/share
>
> Only your first name and city would appear with it, and only if you agree on the form. If you would rather not, that is completely fine.
>
> With thanks,
> Girija

## Putting a reply on the site

1. Check that the email says "Agreed to be quoted on the website: yes", and that the writer is someone Girija taught.
2. Add it to `testimonials` in `src/components/site/content.ts`, with the student's own wording:

```ts
{ words: "…", name: "…", city: "…", practice: "Prenatal yoga" },
```

The section "In their own words" appears by itself once there is at least one entry. If a student asks to have their words removed, delete the entry.

The form needs `RESEND_API_KEY` and `ENQUIRY_FROM` on the server, the same as the enquiry form. Send yourself a test before inviting anyone.
