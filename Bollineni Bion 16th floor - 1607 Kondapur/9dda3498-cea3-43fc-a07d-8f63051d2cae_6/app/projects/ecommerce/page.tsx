import Link from 'next/link';
import ProjectDetail from './ProjectDetail';

export async function generateStaticParams() {
  return [
    { slug: 'ecommerce' },
  ];
}

export default function EcommercePage() {
  return <ProjectDetail />;
}