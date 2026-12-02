import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ALL_FACADE_SOLUTIONS,
  FACADE_SOLUTION_DETAILS,
  REFERENCE_PROJECTS,
  SPEC_MATRIX_ROWS,
} from '@/lib/bialine-data';
import { SolutionDetailView } from '@/components/SolutionDetailView';

interface SolutionPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ALL_FACADE_SOLUTIONS.map((sol) => ({ slug: sol.id }));
}

export async function generateMetadata({
  params,
}: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = ALL_FACADE_SOLUTIONS.find((s) => s.id === slug);

  if (!solution) {
    return {
      title: 'Çözüm Bulunamadı | Bialine Cephe Sistem Çözümleri',
    };
  }

  return {
    title: `${solution.title} | Bialine Cephe Sistem Çözümleri`,
    description: solution.shortDesc,
  };
}

export default async function SolutionDetailPage({ params }: SolutionPageProps) {
  const { slug } = await params;
  const solution = ALL_FACADE_SOLUTIONS.find((s) => s.id === slug);
  const detail = FACADE_SOLUTION_DETAILS[slug];

  if (!solution || !detail) {
    notFound();
  }

  const specRow = SPEC_MATRIX_ROWS.find((row) => row.code === solution.code);
  const relatedProjects = REFERENCE_PROJECTS.filter((proj) =>
    detail.relatedCategories.includes(proj.category)
  );
  const otherSolutions = ALL_FACADE_SOLUTIONS.filter((s) => s.id !== slug);

  return (
    <SolutionDetailView
      solution={solution}
      detail={detail}
      specRow={specRow}
      relatedProjects={relatedProjects}
      otherSolutions={otherSolutions}
    />
  );
}
