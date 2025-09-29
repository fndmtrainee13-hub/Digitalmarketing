import ProjectDetail from './ProjectDetail';

export async function generateStaticParams() {
  return [
    { slug: 'portfolio3d' },
  ];
}

export default function Portfolio3DPage() {
  return <ProjectDetail />;
}