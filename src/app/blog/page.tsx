import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Paragraph } from "@/components/Paragraph";
import { getAllBlogs } from "../../../lib/getAllBlogs";
import { Blogs } from "@/components/Blogs";
import { Metadata } from "next";

const title = "Articles | Andrew Akyampong";
const description =
  "Research essays on AI safety, mathematics, machine learning and the changing work of software engineers.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
  twitter: { title, description },
};

export default async function Blog() {
  const blogs = await getAllBlogs();

  return (
    <Container>
      <Heading className="mb-4">Articles</Heading>
      <Paragraph className="mb-10">{description}</Paragraph>
      <Blogs blogs={blogs as any} />
    </Container>
  );
}
